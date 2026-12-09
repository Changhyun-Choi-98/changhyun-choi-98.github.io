import { createRemoteJWKSet, errors, jwtVerify } from "jose";

const googleKeys = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const publicFields = "id, parent_id AS parentId, author, verified, owner, body, created";
const pageSize = 25;
// Names that only the owner's Google account may use, compared without case, spaces or punctuation.
const ownerNames = ["changhyunchoi", "choichanghyun"];

function problem(status, message) {
  return Response.json({ error: message }, { status });
}

function isOwnerName(name) {
  const key = name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  return ownerNames.some((reserved) => key.includes(reserved));
}

async function checkTurnstile(request, draft, env) {
  if (!env.TURNSTILE_SITE_KEY) return;
  if (!env.TURNSTILE_SECRET) throw new Error("TURNSTILE_SECRET is not set");
  const token = draft.turnstileToken;
  if (typeof token !== "string" || !token || token.length > 2048) {
    throw problem(400, "Wait for the bot check to finish, then post again.");
  }
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.append("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: form, signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Turnstile verification is unavailable");
  const result = await response.json();
  if (!result.success) throw problem(403, "The bot check failed or expired. Try posting again.");
}

function isCommentId(value) {
  return Number.isSafeInteger(value) && value > 0;
}

async function readDraft(request) {
  if (request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/json") {
    throw problem(415, "Send a JSON comment.");
  }
  const reader = request.body?.getReader();
  if (!reader) throw problem(400, "The comment is empty.");
  const buffer = new Uint8Array(16 * 1024);
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (length + value.length > buffer.length) {
      await reader.cancel();
      throw problem(413, "The comment is too long.");
    }
    buffer.set(value, length);
    length += value.length;
  }
  let draft;
  try {
    draft = JSON.parse(new TextDecoder().decode(buffer.subarray(0, length)));
  } catch {
    throw problem(400, "The comment could not be read.");
  }
  if (typeof draft?.body !== "string" || !draft.body.trim() || draft.body.length > 2000) {
    throw problem(400, "Write a comment of up to 2,000 characters.");
  }
  if (typeof draft.requestId !== "string" ||
      !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(draft.requestId)) {
    throw problem(400, "The comment is missing a submission ID.");
  }
  return draft;
}

async function commentAuthor(request, draft, env) {
  const clientId = env.GOOGLE_CLIENT_ID;
  const auth = request.headers.get("Authorization");
  if (!auth && draft.identity === "anonymous") return { name: "Anonymous", verified: 0, owner: 0 };
  if (!auth && draft.identity === "nickname") {
    const name = typeof draft.name === "string" && draft.name.trim();
    if (!name || name.length > 60 || /[\u0000-\u001f\u007f]/u.test(name)) {
      throw problem(400, "Enter a nickname of up to 60 characters.");
    }
    if (isOwnerName(name)) throw problem(400, "This name is reserved for the blog owner. Choose another nickname.");
    return { name, verified: 0, owner: 0 };
  }
  if (draft.identity !== "google") throw problem(400, "Choose how to post.");
  if (!clientId || !auth?.startsWith("Bearer ")) throw problem(401, "Sign in with Google first.");
  try {
    const { payload } = await jwtVerify(auth.slice(7), googleKeys, {
      algorithms: ["RS256"],
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: clientId,
      requiredClaims: ["exp", "sub"],
    });
    if (!payload.sub || payload.email_verified !== true) {
      throw problem(401, "Use a verified Google account.");
    }
    const name = typeof payload.name === "string" && payload.name.trim();
    const owner = Boolean(env.OWNER_EMAIL) && typeof payload.email === "string" &&
      payload.email.toLowerCase() === env.OWNER_EMAIL.toLowerCase();
    if (!owner && name && isOwnerName(name)) {
      throw problem(400, "This Google account name is reserved for the blog owner. Post anonymously or with a nickname.");
    }
    return { name: name ? name.slice(0, 100) : "Google user", verified: 1, owner: owner ? 1 : 0 };
  } catch (error) {
    if (error instanceof errors.JOSEError && !(error instanceof errors.JWKSTimeout)) {
      throw problem(401, "Your Google sign-in expired or could not be verified. Sign in again.");
    }
    throw error;
  }
}

async function notify(env, id) {
  // Atomically claim delivery so the immediate send and the retry job cannot race.
  const row = await env.DB.prepare(
    "UPDATE comments SET mail_due = unixepoch() + 600 WHERE id = ? AND mail_due <= unixepoch() " +
    "RETURNING author, verified, body, post_title, post_path, parent_id"
  ).bind(id).first();
  if (!row) return;
  try {
    const link = new URL(row.post_path, env.SITE_ORIGIN);
    link.hash = "comments";
    await env.MAIL.send({
      from: env.MAIL_FROM,
      to: env.NOTIFY_TO,
      subject: (row.parent_id === null ? "New comment on " : "New reply on ") + row.post_title,
      text: row.author + (row.verified ? " (Google account)" : "") + "\n\n" + row.body + "\n\n" + link.href,
    });
    await env.DB.prepare("UPDATE comments SET mail_due = NULL WHERE id = ?").bind(id).run();
  } catch (error) {
    console.error("Comment notification pending retry", id, error.code || error.name);
  }
}

async function handle(request, env, ctx) {
  const url = new URL(request.url);
  if (url.pathname !== "/comments") return problem(404, "Page not found.");
  const origin = request.headers.get("Origin");
  if ((origin || request.method === "POST") && origin !== env.SITE_ORIGIN) {
    return problem(403, "Open the blog post to comment.");
  }
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  const thread = url.searchParams.get("thread");
  if (!thread || thread.length > 250) return problem(400, "Choose a post.");

  if (request.method === "GET") {
    const before = Number(url.searchParams.get("before") ?? Number.MAX_SAFE_INTEGER);
    if (!isCommentId(before)) return problem(400, "Invalid comment page.");
    const parentId = url.searchParams.has("parentId") ? Number(url.searchParams.get("parentId")) : null;
    if (parentId !== null && !isCommentId(parentId)) return problem(400, "Invalid reply target.");
    const { results } = await env.DB.prepare(
      `SELECT ${publicFields}, (SELECT COUNT(*) FROM comments AS child ` +
      "WHERE child.thread = c.thread AND child.parent_id = c.id) AS replyCount " +
      "FROM comments AS c WHERE c.thread = ? AND c.parent_id IS ? AND c.id < ? ORDER BY c.id DESC LIMIT ?"
    ).bind(thread, parentId, before, pageSize + 1).all();
    const comments = results.slice(0, pageSize);
    return Response.json({
      comments,
      before: results.length > pageSize ? comments.at(-1).id : null,
      googleClientId: env.GOOGLE_CLIENT_ID || null,
      turnstileSiteKey: env.TURNSTILE_SITE_KEY || null,
    });
  }
  if (request.method !== "POST") return problem(405, "Method not supported.");
  const limit = await env.POST_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") || "local" });
  if (!limit.success) return problem(429, "Please wait a minute before posting again.");
  const draft = await readDraft(request);
  const parentId = draft.parentId ?? null;
  if (parentId !== null && !isCommentId(parentId)) return problem(400, "Invalid reply target.");
  const author = await commentAuthor(request, draft, env);
  await checkTurnstile(request, draft, env);
  const registry = await fetch(new URL("/assets/comments/threads.json", env.SITE_ORIGIN), {
    cf: { cacheEverything: true, cacheTtl: 60 },
    signal: AbortSignal.timeout(8000),
  });
  if (!registry.ok) return problem(503, "The post list is unavailable. Please try again.");
  const posts = await registry.json();
  if (!Object.hasOwn(posts, thread)) return problem(404, "This post is not open for comments.");
  const [title, path] = posts[thread];
  const body = draft.body.trim();
  const saved = await env.DB.prepare(
    "INSERT INTO comments (thread, request_id, author, verified, body, post_title, post_path, parent_id, owner) " +
    "SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9 WHERE ?8 IS NULL " +
    "OR EXISTS (SELECT 1 FROM comments WHERE thread = ?1 AND id = ?8) " +
    `ON CONFLICT (thread, request_id) DO NOTHING RETURNING ${publicFields}`
  ).bind(thread, draft.requestId, author.name, author.verified, body, title, path, parentId, author.owner).first();
  if (saved) {
    ctx.waitUntil(notify(env, saved.id));
    return Response.json(saved, { status: 201 });
  }
  const existing = await env.DB.prepare(
    `SELECT ${publicFields} FROM comments WHERE thread = ? AND request_id = ?`
  ).bind(thread, draft.requestId).first();
  if (!existing) return problem(404, "The comment you are replying to is unavailable.");
  if (existing.parentId !== parentId || existing.author !== author.name ||
      existing.verified !== author.verified || existing.owner !== author.owner || existing.body !== body) {
    return problem(409, "This submission ID was already used for another comment.");
  }
  return Response.json(existing);
}

export default {
  async fetch(request, env, ctx) {
    let response;
    try {
      response = await handle(request, env, ctx);
    } catch (error) {
      if (!(error instanceof Response)) console.error("Comment service error", error.code || error.name);
      response = error instanceof Response ? error : problem(503, "Comments are unavailable. Please try again.");
    }
    response.headers.set("Access-Control-Allow-Origin", env.SITE_ORIGIN);
    response.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Authorization, Content-Type");
    response.headers.set("Cache-Control", "no-store");
    return response;
  },

  async scheduled(_event, env) {
    const { results } = await env.DB.prepare(
      "SELECT id FROM comments WHERE mail_due <= unixepoch() ORDER BY mail_due LIMIT 20"
    ).all();
    for (const row of results) await notify(env, row.id);
  },
};

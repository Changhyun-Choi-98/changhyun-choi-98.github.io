import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import worker from "./worker.js";

const origin = "https://blog.example";
const recipient = "owner@example.test";
const clientId = "blog-test.apps.googleusercontent.com";

function setup(t, jwk) {
  const db = new DatabaseSync(":memory:");
  const migrations = new URL("./migrations/", import.meta.url);
  for (const file of readdirSync(migrations).sort()) {
    db.exec(readFileSync(new URL(file, migrations), "utf8"));
  }
  t.after(() => db.close());
  const prepare = (sql) => {
    const statement = db.prepare(sql);
    const bind = (...args) => ({
      first: () => statement.get(...args) || null,
      all: () => ({ results: statement.all(...args) }),
      run: () => statement.run(...args),
    });
    return { ...bind(), bind };
  };
  const sent = [];
  const env = {
    SITE_ORIGIN: origin, GOOGLE_CLIENT_ID: clientId, NOTIFY_TO: recipient, MAIL_FROM: "blog@example.test",
    OWNER_EMAIL: "Owner@Example.test", TURNSTILE_SITE_KEY: "turnstile-site", TURNSTILE_SECRET: "turnstile-secret",
    DB: { prepare }, POST_LIMIT: { limit: () => ({ success: true }) },
    MAIL: { send: (message) => { sent.push(message); } },
  };
  t.mock.method(globalThis, "fetch", async (url, init) => {
    if (String(url) === origin + "/assets/comments/threads.json") {
      return Response.json({ article: ["Example post", "/paper/example/"], another: ["Another post", "/another/"] });
    }
    if (String(url) === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
      assert.equal(init.body.get("secret"), "turnstile-secret");
      return Response.json({ success: init.body.get("response") === "human" });
    }
    assert.equal(String(url), "https://www.googleapis.com/oauth2/v3/certs");
    return Response.json({ keys: [jwk] });
  });
  async function request(query, data, headers = {}) {
    const pending = [];
    const input = new Request("https://comments.example/comments?" + query, {
      method: data ? "POST" : "GET", headers: { Origin: origin, "Content-Type": "application/json", ...headers },
      body: data ? JSON.stringify(data) : undefined,
    });
    const response = await worker.fetch(input, env, { waitUntil: (work) => pending.push(work) });
    await Promise.all(pending);
    return response;
  }
  return { db, env, sent, request };
}

const draft = (identity = "anonymous") => ({
  identity, body: "A comment", requestId: crypto.randomUUID(), turnstileToken: "human",
});

// The Worker caches Google's key set across requests, so every test signs with this one key.
const googleKey = generateKeyPair("RS256").then(async ({ publicKey, privateKey }) => ({
  jwk: { ...await exportJWK(publicKey), kid: "test", alg: "RS256" }, privateKey,
}));

test("guest identities, thread isolation, retrying a submission and recipient", async (t) => {
  const { request, sent } = setup(t);
  const data = { ...draft(), name: "Ignored", verified: true };
  const responses = await Promise.all([request("thread=article", data), request("thread=article", data)]);
  assert.deepEqual(responses.map((response) => response.status).sort(), [200, 201]);
  const first = await responses[0].json();
  assert.equal(first.author, "Anonymous");
  assert.equal(first.verified, 0);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, recipient);
  assert.match(sent[0].text, /A comment\n\nhttps:\/\/blog\.example\/paper\/example\/#comments$/);
  assert.equal((await request("thread=article", { ...data, body: "Changed" })).status, 409);
  const named = await request("thread=article", { ...draft("nickname"), name: "연구자", verified: true });
  assert.equal((await named.json()).author, "연구자");
  const list = await (await request("thread=article")).json();
  assert.deepEqual(list.comments.map((row) => [row.author, row.verified]), [["연구자", 0], ["Anonymous", 0]]);
  assert.deepEqual((await (await request("thread=another")).json()).comments, []);
});

test("verified names come from a signed Google credential for this blog", async (t) => {
  const { jwk, privateKey } = await googleKey;
  const { request, sent } = setup(t, jwk);
  const issue = (audience, expiration = "5m", verified = true) =>
    new SignJWT({ name: "Google reader", email_verified: verified })
      .setProtectedHeader({ alg: "RS256", kid: jwk.kid }).setSubject("test-reader")
      .setIssuer("https://accounts.google.com").setAudience(audience).setExpirationTime(expiration).sign(privateKey);
  const post = (token, parentId) => request("thread=article", { ...draft("google"), name: "Ignored", parentId }, {
    Authorization: "Bearer " + token,
  });
  const verified = await post(await issue(clientId));
  assert.equal(verified.status, 201);
  const root = await verified.json();
  assert.deepEqual([root.author, root.verified], ["Google reader", 1]);
  const reply = await (await post(await issue(clientId), root.id)).json();
  assert.deepEqual([reply.parentId, reply.verified], [root.id, 1]);
  for (const token of [await issue("other-app"), await issue(clientId, 1), await issue(clientId, "5m", false)]) {
    assert.equal((await post(token)).status, 401);
  }
  assert.equal((await request("thread=article", draft("google"))).status, 401);
  assert.equal(sent.length, 2);
});

test("only the owner's Google account gets the owner mark and the owner's name", async (t) => {
  const { jwk, privateKey } = await googleKey;
  const { request } = setup(t, jwk);
  const issue = (claims) => new SignJWT({ email_verified: true, ...claims })
    .setProtectedHeader({ alg: "RS256", kid: jwk.kid }).setSubject("test-reader")
    .setIssuer("https://accounts.google.com").setAudience(clientId).setExpirationTime("5m").sign(privateKey);
  const post = async (claims) => request("thread=article", draft("google"), {
    Authorization: "Bearer " + await issue(claims),
  });
  const owner = await post({ name: "Changhyun Choi", email: "owner@example.test" });
  assert.equal(owner.status, 201);
  const saved = await owner.json();
  assert.deepEqual([saved.author, saved.verified, saved.owner], ["Changhyun Choi", 1, 1]);
  const reader = await (await post({ name: "Reader", email: "reader@example.test" })).json();
  assert.deepEqual([reader.verified, reader.owner], [1, 0]);
  assert.equal((await post({ name: "Changhyun Choi", email: "someone@example.test" })).status, 400);
  for (const name of ["Changhyun Choi", "changhyun_choi98", "Choi Chang-hyun", "Ｃｈａｎｇｈｙｕｎ Ｃｈｏｉ"]) {
    assert.equal((await request("thread=article", { ...draft("nickname"), name })).status, 400, name);
  }
  const list = await (await request("thread=article")).json();
  assert.deepEqual(list.comments.map((row) => [row.author, row.owner]), [["Reader", 0], ["Changhyun Choi", 1]]);
});

test("posting needs a passed bot check while one is configured", async (t) => {
  const { env, request } = setup(t);
  assert.equal((await (await request("thread=article")).json()).turnstileSiteKey, "turnstile-site");
  const { turnstileToken, ...unchecked } = draft();
  assert.equal((await request("thread=article", unchecked)).status, 400);
  assert.equal((await request("thread=article", { ...draft(), turnstileToken: "bot" })).status, 403);
  assert.equal((await request("thread=article", draft())).status, 201);
  delete env.TURNSTILE_SITE_KEY;
  assert.equal((await (await request("thread=article")).json()).turnstileSiteKey, null);
  assert.equal((await request("thread=article", unchecked)).status, 201);
});

test("replies stay with their parent and post, including on retry", async (t) => {
  const { request, sent } = setup(t);
  const root = await (await request("thread=article", draft())).json();
  const data = { ...draft("nickname"), name: "Reader", parentId: root.id };
  const responses = await Promise.all([request("thread=article", data), request("thread=article", data)]);
  assert.deepEqual(responses.map((r) => r.status).sort(), [200, 201]);
  const reply = await responses[0].json();
  const nested = await (await request("thread=article", { ...draft(), parentId: reply.id })).json();
  const list = async (query) => (await (await request(query)).json()).comments.map(
    ({ id, parentId, replyCount }) => [id, parentId, replyCount]
  );
  assert.deepEqual(await list("thread=article"), [[root.id, null, 1]]);
  assert.deepEqual(await list("thread=article&parentId=" + root.id), [[reply.id, root.id, 1]]);
  assert.deepEqual(await list("thread=article&parentId=" + reply.id), [[nested.id, reply.id, 0]]);
  assert.deepEqual(await list("thread=another&parentId=" + root.id), []);
  assert.equal((await request("thread=another", { ...draft(), parentId: root.id })).status, 404);
  assert.equal((await request("thread=article", { ...draft(), parentId: 9999 })).status, 404);
  for (const parentId of [0, -1, 1.5, "1", false]) {
    assert.equal((await request("thread=article", { ...draft(), parentId })).status, 400);
  }
  assert.equal((await request("thread=article&parentId=bad")).status, 400);
  assert.equal((await request("thread=article", { ...data, parentId: null })).status, 409);
  assert.equal((await request("thread=article", { ...data, parentId: nested.id })).status, 409);
  assert.deepEqual(sent.map((mail) => mail.subject), ["New comment on Example post", "New reply on Example post", "New reply on Example post"]);
  assert.ok(sent.every((mail) => mail.to === recipient));
});

test("replies are paged independently of other branches and top-level comments", async (t) => {
  const { request } = setup(t);
  const root = await (await request("thread=article", draft())).json();
  const other = await (await request("thread=article", draft())).json();
  const ids = [];
  for (let i = 0; i < 27; i++) {
    ids.push((await (await request("thread=article", { ...draft(), parentId: root.id })).json()).id);
  }
  await request("thread=article", { ...draft(), parentId: other.id });
  const query = "thread=article&parentId=" + root.id;
  const first = await (await request(query)).json();
  const second = await (await request(query + "&before=" + first.before)).json();
  assert.equal(first.comments.length, 25);
  assert.equal(second.before, null);
  assert.deepEqual([...first.comments, ...second.comments].map((row) => row.id), ids.reverse());
  const roots = await (await request("thread=article")).json();
  assert.deepEqual(roots.comments.map((row) => [row.id, row.replyCount]), [[other.id, 1], [root.id, 27]]);
});

test("failed email is retried independently of the saved comment", async (t) => {
  const { db, env, request, sent } = setup(t);
  let available = false;
  const send = env.MAIL.send;
  env.MAIL.send = (message) => {
    if (!available) throw new Error("simulated outage");
    send(message);
  };
  t.mock.method(console, "error", () => {});
  assert.equal((await request("thread=article", draft())).status, 201);
  assert.equal((await (await request("thread=article")).json()).comments.length, 1);
  assert.ok(db.prepare("SELECT mail_due FROM comments").get().mail_due > 0);
  db.exec("UPDATE comments SET mail_due = 0");
  available = true;
  await Promise.all([worker.scheduled({}, env), worker.scheduled({}, env)]);
  await worker.scheduled({}, env);
  assert.equal(sent.length, 1);
  assert.equal(db.prepare("SELECT mail_due FROM comments").get().mail_due, null);
});

test("validation and cursor pagination", async (t) => {
  const { env, request, sent } = setup(t);
  assert.equal((await request("thread=article", { ...draft(), body: " " })).status, 400);
  assert.equal((await request("thread=article", { ...draft(), body: "a".repeat(2001) })).status, 400);
  assert.equal((await request("thread=article", draft("nickname"))).status, 400);
  assert.equal((await request("thread=missing", draft())).status, 404);
  assert.equal((await request("thread=article", draft(), { Origin: "https://other.example" })).status, 403);
  for (let n = 0; n < 26; n++) await request("thread=article", draft());
  const first = await (await request("thread=article")).json();
  const second = await (await request("thread=article&before=" + first.before)).json();
  assert.equal(first.comments.length, 25);
  assert.deepEqual(second.comments.map((row) => row.id), [1]);
  assert.equal(second.before, null);
  env.POST_LIMIT.limit = () => ({ success: false });
  assert.equal((await request("thread=article", draft())).status, 429);
  assert.equal(sent.length, 26);
});

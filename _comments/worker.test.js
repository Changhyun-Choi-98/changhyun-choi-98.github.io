import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import worker from "./worker.js";

const origin = "https://blog.example";
const recipient = "owner@example.test";
const clientId = "blog-test.apps.googleusercontent.com";

function setup(t, jwk) {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("./migrations/0001_comments.sql", import.meta.url), "utf8"));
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
    DB: { prepare }, POST_LIMIT: { limit: () => ({ success: true }) },
    MAIL: { send: (message) => { sent.push(message); } },
  };
  t.mock.method(globalThis, "fetch", async (url) => {
    if (String(url) === origin + "/assets/comments/threads.json") {
      return Response.json({ article: ["Example post", "/paper/example/"] });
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

const draft = (identity = "anonymous") => ({ identity, body: "A comment", requestId: crypto.randomUUID() });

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
  const { publicKey, privateKey } = await generateKeyPair("RS256");
  const jwk = { ...await exportJWK(publicKey), kid: "test", alg: "RS256" };
  const { request, sent } = setup(t, jwk);
  const issue = (audience, expiration = "5m", verified = true) =>
    new SignJWT({ name: "Google reader", email_verified: verified })
      .setProtectedHeader({ alg: "RS256", kid: jwk.kid }).setSubject("test-reader")
      .setIssuer("https://accounts.google.com").setAudience(audience).setExpirationTime(expiration).sign(privateKey);
  const post = (token) => request("thread=article", { ...draft("google"), name: "Ignored" }, {
    Authorization: "Bearer " + token,
  });
  const verified = await post(await issue(clientId));
  assert.equal(verified.status, 201);
  assert.deepEqual(await verified.json().then(({ author, verified }) => [author, verified]), ["Google reader", 1]);
  for (const token of [await issue("other-app"), await issue(clientId, 1), await issue(clientId, "5m", false)]) {
    assert.equal((await post(token)).status, 401);
  }
  assert.equal((await request("thread=article", draft("google"))).status, 401);
  assert.equal(sent.length, 1);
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

// Course site worker: serves the static site, plus a tiny progress API for signed-in learners.
//   GET  /api/config     -> { clientId }                       (public; lets the page show "Sign in with Google")
//   GET  /api/progress   -> the learner's saved progress       (needs: Authorization: Bearer <Google ID token>)
//   PUT  /api/progress   <- the learner's progress (JSON)      (same)
// Progress is stored in KV under "u:<Google account id>". Only the Google "sub" (an opaque id) is used as the key.
const JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const ISSUERS = ["https://accounts.google.com", "accounts.google.com"];
const MAX_BYTES = 256 * 1024;
let jwksCache = { at: 0, keys: [] };

const b64urlToBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

async function googleKeys() {
  if (Date.now() - jwksCache.at < 3600_000 && jwksCache.keys.length) return jwksCache.keys;
  const r = await fetch(JWKS_URL, { cf: { cacheTtl: 3600 } });
  const { keys } = await r.json();
  jwksCache = { at: Date.now(), keys };
  return keys;
}

async function verify(token, clientId) {
  const parts = (token || "").split(".");
  if (parts.length !== 3) throw new Error("bad token");
  const head = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
  const body = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  if (head.alg !== "RS256") throw new Error("bad alg");
  const jwk = (await googleKeys()).find((k) => k.kid === head.kid);
  if (!jwk) throw new Error("unknown key");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64urlToBytes(parts[2]), new TextEncoder().encode(parts[0] + "." + parts[1]));
  if (!ok) throw new Error("bad signature");
  const now = Math.floor(Date.now() / 1000);
  if (body.aud !== clientId || !ISSUERS.includes(body.iss) || !(body.exp > now - 60) || !body.sub) throw new Error("bad claims");
  return body.sub;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (url.pathname === "/api/config") return json({ clientId: env.GOOGLE_CLIENT_ID || "" });
    if (url.pathname !== "/api/progress") return json({ error: "not found" }, 404);
    if (!env.GOOGLE_CLIENT_ID || !env.PROGRESS) return json({ error: "sync not set up" }, 503);
    let sub;
    try { sub = await verify((request.headers.get("authorization") || "").replace(/^Bearer\s+/i, ""), env.GOOGLE_CLIENT_ID); }
    catch { return json({ error: "sign in again" }, 401); }
    const k = "u:" + sub;
    if (request.method === "GET") return json((await env.PROGRESS.get(k, "json")) || {});
    if (request.method === "PUT") {
      const text = await request.text();
      if (text.length > MAX_BYTES) return json({ error: "too large" }, 413);
      let data; try { data = JSON.parse(text); } catch { return json({ error: "bad json" }, 400); }
      if (typeof data !== "object" || data === null || Array.isArray(data)) return json({ error: "bad shape" }, 400);
      await env.PROGRESS.put(k, JSON.stringify({ ...data, savedAt: new Date().toISOString() }));
      return json({ ok: true });
    }
    return json({ error: "method not allowed" }, 405);
  },
};

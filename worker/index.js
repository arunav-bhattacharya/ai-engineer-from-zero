// Course site worker. Free to all: the landing page, the setup lesson and the whole map (and their media).
// Everything else (the full course file, other videos and audio) only for Google accounts on ALLOWED_EMAILS.
//   /login                      sign-in page (Google button)            public
//   GET  /api/config            { clientId }                           public
//   POST /api/session           body { credential: <Google ID token> } -> sets the session cookie if the email is allowed
//   POST /api/logout            clears the session cookie
//   GET  /api/me                { name, email, picture }               signed in
//   GET/PUT /api/progress       the learner's saved progress           signed in
const JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const ISSUERS = ["https://accounts.google.com", "accounts.google.com"];
const COOKIE = "aiez_s", DAYS = 30, MAX_BYTES = 256 * 1024;
let jwksCache = { at: 0, keys: [] }, hmacKey = null, publicMedia = null;

const enc = new TextEncoder(), dec = new TextDecoder();
const b64u = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...headers } });
const allowed = (env, email) => (env.ALLOWED_EMAILS || "").toLowerCase().split(/[\s,]+/).filter(Boolean).includes((email || "").toLowerCase());

async function googleKeys() {
  if (Date.now() - jwksCache.at < 3600_000 && jwksCache.keys.length) return jwksCache.keys;
  const { keys } = await (await fetch(JWKS_URL)).json();
  jwksCache = { at: Date.now(), keys };
  return keys;
}
async function verifyGoogle(token, clientId) {
  const p = (token || "").split(".");
  if (p.length !== 3) throw new Error("bad token");
  const head = JSON.parse(dec.decode(unb64u(p[0]))), body = JSON.parse(dec.decode(unb64u(p[1])));
  if (head.alg !== "RS256") throw new Error("bad alg");
  const jwk = (await googleKeys()).find((k) => k.kid === head.kid);
  if (!jwk) throw new Error("unknown key");
  const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, unb64u(p[2]), enc.encode(p[0] + "." + p[1])))) throw new Error("bad signature");
  if (body.aud !== clientId || !ISSUERS.includes(body.iss) || !(body.exp > Date.now() / 1000 - 60) || !body.sub || body.email_verified === false) throw new Error("bad claims");
  return body;
}
async function key(env) {          // signing key for session cookies, made once and kept in KV
  if (hmacKey) return hmacKey;
  let raw = await env.PROGRESS.get("cfg:session-key");
  if (!raw) { raw = b64u(crypto.getRandomValues(new Uint8Array(32))); await env.PROGRESS.put("cfg:session-key", raw); }
  hmacKey = await crypto.subtle.importKey("raw", unb64u(raw), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
  return hmacKey;
}
async function makeCookie(env, who) {
  const payload = b64u(enc.encode(JSON.stringify({ ...who, exp: Math.floor(Date.now() / 1000) + DAYS * 86400 })));
  const sig = b64u(await crypto.subtle.sign("HMAC", await key(env), enc.encode(payload)));
  return `${COOKIE}=${payload}.${sig}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;
}
async function session(request, env) {
  const m = (request.headers.get("cookie") || "").match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`));
  if (!m) return null;
  const [payload, sig] = m[1].split(".");
  if (!payload || !sig) return null;
  try {
    if (!(await crypto.subtle.verify("HMAC", await key(env), unb64u(sig), enc.encode(payload)))) return null;
    const s = JSON.parse(dec.decode(unb64u(payload)));
    if (!(s.exp > Date.now() / 1000) || !allowed(env, s.email)) return null;   // removed from the list -> signed out
    return s;
  } catch { return null; }
}

const LOGIN = (clientId) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sign in · AI Engineer from Zero</title><style>
:root{--bg:#0a0a0a;--fg:#ede8e0;--mute:#b5ada2;--acc:#e07a3a;--rule:#2c2c2c}
@media (prefers-color-scheme:light){:root{--bg:#e8dac0;--fg:#24262d;--mute:#50473a;--acc:#a2401a;--rule:#cbb48c}}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--fg);font:17px/1.5 Georgia,serif;padding:24px}
.card{max-width:420px;width:100%;text-align:center;display:grid;gap:18px;justify-items:center}
img{width:220px;height:220px;opacity:.95}h1{font-weight:400;font-size:40px;line-height:1.05;margin:0}h1 em{color:var(--acc)}
p{margin:0;color:var(--mute)}.err{color:#e0634b;min-height:1.5em;font:14px -apple-system,sans-serif}</style>
<script src="https://accounts.google.com/gsi/client" async></script></head><body><div class="card">
<img src="/art/orbits-dark.webp" alt="" onerror="this.remove()"><h1>AI Engineer,<br><em>from zero</em></h1>
<p>Sign in with an invited Google account to open every lesson.</p><p><a href="/" style="color:var(--acc)">Or keep browsing the free lessons</a></p>
<div id="g"></div><div class="err" id="err"></div></div>
<script>
async function done(r){const e=document.getElementById('err');e.textContent='Checking…';
 const x=await fetch('/api/session',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential:r.credential})});
 if(x.ok){let n=new URLSearchParams(location.search).get('next')||'/';if(!/^\/(?!\/)/.test(n))n='/';location.replace(n);}
 else{e.textContent=x.status===403?'This Google account is not invited. Ask the course owner to add it.':'Sign-in failed. Please try again.';}}
window.onload=function(){google.accounts.id.initialize({client_id:${JSON.stringify(clientId)},callback:done,auto_select:true});
 google.accounts.id.renderButton(document.getElementById('g'),{theme:matchMedia('(prefers-color-scheme: light)').matches?'outline':'filled_black',size:'large',shape:'pill',text:'signin_with'});
 google.accounts.id.prompt();};
</script></body></html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    const clientId = env.GOOGLE_CLIENT_ID || "";
    // public: the sign-in page, its picture, and the sign-in API
    if (path === "/login") return new Response(LOGIN(clientId), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    if (path === "/art/orbits-dark.webp" || path === "/art/orbits-light.webp") return env.ASSETS.fetch(request);
    if (path === "/api/config") return json({ clientId, gated: true });
    if (path === "/api/session" && request.method === "POST") {
      let who;
      try { const { credential } = await request.json(); who = await verifyGoogle(credential, clientId); }
      catch { return json({ error: "sign in again" }, 401); }
      if (!allowed(env, who.email)) return json({ error: "not invited" }, 403);
      const cookie = await makeCookie(env, { sub: who.sub, email: who.email, name: who.given_name || who.name || "", picture: who.picture || "" });
      return json({ ok: true }, 200, { "set-cookie": cookie });
    }
    if (path === "/api/logout") return json({ ok: true }, 200, { "set-cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` });

    // free: the page itself (it carries only the free lessons) and the free lessons' media
    if (path === "/" || path === "/index.html") {
      const res = await env.ASSETS.fetch(request), out = new Response(res.body, res);
      out.headers.set("cache-control", "no-cache"); return out;
    }
    if (!publicMedia) publicMedia = new Set((await (await env.ASSETS.fetch(new Request(url.origin + "/public-media.json"))).json()).map((x) => "/" + x));
    if (publicMedia.has(path)) return env.ASSETS.fetch(request);
    // everything else needs an allowed, signed-in learner
    const s = await session(request, env);
    if (!s) {
      if (path.startsWith("/api/")) return json({ error: "sign in" }, 401);
      return new Response("Sign in required", { status: 401, headers: { "cache-control": "no-store" } });
    }
    if (path === "/api/me") return json({ name: s.name, email: s.email, picture: s.picture });
    if (path === "/api/progress") {
      const k = "u:" + s.sub;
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
    }
    if (path.startsWith("/api/")) return json({ error: "not found" }, 404);
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set("cache-control", path === "/" || path.endsWith(".html") ? "private, no-cache" : "private, max-age=604800");
    return out;
  },
};

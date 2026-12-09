// Course site worker. Free to all: the landing page (/, from web/home/), the course app (/app, the old main page),
// the setup lesson, the whole map and the Python appendix
// (their media, and their new pages under /redo/ as listed in /redo/free.json).
// Everything else (the full course file, other videos and audio) only for Google accounts on ALLOWED_EMAILS.
//   /login                      sign-in page (Google button)            public
//   GET  /api/config            { clientId }                           public
//   POST /api/session           body { credential: <Google ID token> } -> sets the session cookie if the email is allowed
//   POST /api/logout            clears the session cookie
//   GET  /api/me                { name, email, picture }               signed in
//   GET/PUT /api/progress       the learner's saved progress           signed in
//   GET/PUT /api/highlights?lid=LID  the learner's highlights in one lesson's Theory  signed in
const JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const ISSUERS = ["https://accounts.google.com", "accounts.google.com"];
const COOKIE = "aiez_s", DAYS = 30, MAX_BYTES = 256 * 1024;
let jwksCache = { at: 0, keys: [] }, hmacKey = null, publicMedia = null, publicRedo = null;
const withCache = (res, cc) => { const out = new Response(res.body, res); out.headers.set("cache-control", cc); return out; };
// Static assets answer a Range request with the whole file (200), so an <audio> or <video> element cannot seek inside a
// file: each resync stalls and restarts it (the score stuttered under clean narration, which is fetched whole). This answers
// the asked bytes with 206, as a media element expects. The asset response carries no content-length inside the Worker,
// so a range request reads the file whole (the largest, a video, is about 20 MB).
async function ranged(request, res) {
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("range") || "").trim());
  const plain = () => { const out = new Response(res.body, res); if (res.status === 200) out.headers.set("accept-ranges", "bytes"); return out; };
  if (res.status !== 200 || request.method !== "GET" || !m || (!m[1] && !m[2])) return plain();
  const buf = await res.arrayBuffer(), size = buf.byteLength, h = new Headers(res.headers);
  h.set("accept-ranges", "bytes");
  const a = m[1] ? +m[1] : Math.max(0, size - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (a >= size || a > b) { h.set("content-range", `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
  h.set("content-range", `bytes ${a}-${b}/${size}`); h.delete("content-length");
  return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
}
const asset = async (env, request) => ranged(request, await env.ASSETS.fetch(request));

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
:root{--bg:#0a0a0a;--fg:#ede8e0;--mute:#b5ada2;--acc:#e07a3a}
:root.light{--bg:#ffffff;--fg:#24262d;--mute:#50473a;--acc:#a2401a}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--fg);font:17px/1.5 Georgia,serif;padding:24px}
.card{max-width:420px;width:100%;text-align:center;display:grid;gap:18px;justify-items:center}
.art{width:220px;height:220px}.art img{width:100%;height:100%}:root.light .d,:root:not(.light) .l{display:none}
h1{font-weight:400;font-size:40px;line-height:1.05;margin:0}h1 em{color:var(--acc)}
p{margin:0;color:var(--mute)}a{color:var(--acc)}#g{min-height:44px;display:grid;place-items:center}
.msg{min-height:1.5em;font:14px -apple-system,system-ui,sans-serif;color:var(--mute)}.msg.bad{color:#e0634b}</style>
<script>try{if((JSON.parse(localStorage.getItem('aiez-prefs-v2')||'{}').theme||'dark')==='light')document.documentElement.className='light'}catch(e){}</script>
</head><body><div class="card">
<div class="art"><img class="d" src="/art/orbits-dark.webp" alt=""><img class="l" src="/art/orbits-light.webp" alt=""></div>
<h1>AI Engineer,<br><em>from zero</em></h1>
<p>Sign in with an invited Google account to open every lesson.</p>
<div id="g"></div><div class="msg" id="msg">Loading Google sign-in…</div>
<p><a href="/">Or keep browsing the free lessons</a></p></div>
<script>
var msg=document.getElementById('msg');
function say(t,bad){msg.textContent=t;msg.className='msg'+(bad?' bad':'');}
async function done(r){say('Checking…');
 var x=await fetch('/api/session',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential:r.credential})});
 if(x.ok){var n=new URLSearchParams(location.search).get('next')||'/';if(n.charAt(0)!=='/'||n.charAt(1)==='/')n='/';location.replace(n);}
 else say(x.status===403?'This Google account is not invited. Ask the course owner to add it.':'Sign-in failed. Please try again.',true);}
function start(){
 var light=document.documentElement.className==='light';
 google.accounts.id.initialize({client_id:${JSON.stringify(clientId)},callback:done,auto_select:true,itp_support:true});
 google.accounts.id.renderButton(document.getElementById('g'),{theme:light?'outline':'filled_black',size:'large',shape:'pill',text:'signin_with',width:260});
 google.accounts.id.prompt();
 setTimeout(function(){if(document.querySelector('#g iframe, #g div[role=button]'))say('');else say('Google sign-in did not load. If this site was set up just now, Google can take up to a few hours to allow it. Please try again later.',true);},5000);}
</script>
<script src="https://accounts.google.com/gsi/client" async defer onload="start()" onerror="say('Could not reach Google. Check your connection and reload.',true)"></script>
</body></html>`;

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
    // the landing page lives in web/home/ and answers at /; its script sends old links such as /#w03d2 on to /app#w03d2
    if (path === "/") {
      const res = await env.ASSETS.fetch(new Request(url.origin + "/home/", request)), out = new Response(res.body, res);
      out.headers.set("cache-control", "no-cache"); return out;
    }
    if (path === "/home" || path === "/home/" || path === "/home/index.html") return Response.redirect(url.origin + "/", 301);
    // the course app (web/index.html): no trailing slash, so its relative links (api/, data/, redo/) stay at the root
    if (path === "/app/") return Response.redirect(url.origin + "/app" + url.search, 301);
    if (path === "/app" || path === "/index.html") {
      const res = await env.ASSETS.fetch(new Request(url.origin + "/", request)), out = new Response(res.body, res);
      out.headers.set("cache-control", "no-cache"); return out;
    }
    if (!publicMedia) publicMedia = new Set((await (await env.ASSETS.fetch(new Request(url.origin + "/public-media.json"))).json()).map((x) => "/" + x));
    if (publicMedia.has(path)) return asset(env, request);
    // free lessons' new pages (redo/free.json, written by redo/pipeline/live_index.py), with their media
    if (path === "/redo/free.json") return withCache(await env.ASSETS.fetch(request), "no-cache");
    // the search index of the free lessons only (redo/pipeline/search_index.py); /redo/search.json stays signed-in
    if (path === "/redo/search-free.json") return withCache(await env.ASSETS.fetch(request), "no-cache");
    if (!publicRedo) publicRedo = new Set(await (await env.ASSETS.fetch(new Request(url.origin + "/redo/free.json"))).json().catch(() => []));
    const lid = (path.match(/^\/redo\/([a-z0-9]+)(?:\/|$)/) || [])[1];
    if (lid && publicRedo.has(lid)) return withCache(await asset(env, request), path.endsWith("/") || path.endsWith(".html") ? "no-cache" : "public, max-age=604800");
    // everything else needs an allowed, signed-in learner
    const s = await session(request, env);
    if (!s) {
      if (path.startsWith("/api/")) return json({ error: "sign in" }, 401);
      // a page visit (a link from a free lesson to a locked one) goes to the sign-in page, then back here
      if (request.method === "GET" && (request.headers.get("accept") || "").includes("text/html"))
        return new Response(null, { status: 302, headers: { location: "/login?next=" + encodeURIComponent(path + url.search), "cache-control": "no-store" } });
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
    if (path === "/api/highlights") {
      // one KV value per learner and lesson: { items: [{ id, p, q, pre, suf, t }] } (redo/site/highlight.js)
      const lid = url.searchParams.get("lid") || "";
      if (!/^(w\d{2}(d\d{1,2}|s)?|pyd\d{1,2})$/.test(lid)) return json({ error: "bad lesson" }, 400);
      const k = "hl:" + s.sub + ":" + lid;
      if (request.method === "GET") return json((await env.PROGRESS.get(k, "json")) || { items: [] });
      if (request.method === "PUT") {
        const text = await request.text();
        if (text.length > 64 * 1024) return json({ error: "too large" }, 413);
        let data; try { data = JSON.parse(text); } catch { return json({ error: "bad json" }, 400); }
        const str = (v, n) => typeof v === "string" && v.length <= n;
        const ok = data && Array.isArray(data.items) && data.items.length <= 500 && data.items.every((h) =>
          h && str(h.id, 40) && str(h.p, 40) && str(h.q, 4000) && h.q.length > 0 && str(h.pre, 80) && str(h.suf, 80) && (h.t === undefined || Number.isFinite(h.t)));
        if (!ok) return json({ error: "bad shape" }, 400);
        const items = data.items.map((h) => ({ id: h.id, p: h.p, q: h.q, pre: h.pre, suf: h.suf, t: h.t || 0 }));
        if (items.length) await env.PROGRESS.put(k, JSON.stringify({ items, savedAt: new Date().toISOString() }));
        else await env.PROGRESS.delete(k);
        return json({ ok: true, n: items.length });
      }
      return json({ error: "method not allowed" }, 405);
    }
    if (path.startsWith("/api/")) return json({ error: "not found" }, 404);
    const out = await asset(env, request);
    out.headers.set("cache-control", path === "/" || path.endsWith(".html") ? "private, no-cache" : "private, max-age=604800");
    return out;
  },
};

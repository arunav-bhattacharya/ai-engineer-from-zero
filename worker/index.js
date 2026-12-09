// Course site worker. Free to all: the landing page (/, from web/home/), the course app (/app, the old main page),
// the setup lesson, the whole map and the Python appendix
// (their media, and their new pages under /redo/ as listed in /redo/free.json).
// Everything else (the full course file, other videos and audio) only for Google accounts on ALLOWED_EMAILS.
//   /login                      sign-in page (web/login/, the Google button)  public
//   GET  /api/config            { clientId }                           public
//   POST /api/session           body { credential: <Google ID token> } -> sets the session cookie if the email is allowed
//   POST /api/logout            clears the session cookie
//   GET  /api/me                { name, email, picture }               signed in
//   GET/PUT /api/progress       the learner's saved progress (the old course app at /app)  signed in
//   GET/PUT /api/highlights?lid=LID  the learner's highlights in one lesson's Theory  signed in
//   GET/POST /api/track         the learner's progress on the lesson pages (redo/site/track.js): POST merges  signed in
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

// Progress on the new lesson pages (/api/track). Same shape, clean and merge rules as redo/site/track.js:
//   { v: 1, lessons: { LID: { done, at } }, videos: { SLUG: { p, done, at } }, audio: { LID: { p, done, at } }, last: { lid, at } | null }
const LID_RE = /^(w\d{2}(d\d{1,2}|s)?|pyd\d{1,2})$/, SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/, TRACK_MAX = 3000;
const emptyTrack = () => ({ v: 1, lessons: {}, videos: {}, audio: {}, last: null });
const num = (x) => (typeof x === "number" && Number.isFinite(x) ? x : 0);
// keep only well-formed entries, at most TRACK_MAX in each map; an entry dated more than a day ahead (a wrong clock) is dropped
function cleanTrack(s) {
  const o = emptyTrack(), soon = Date.now() + 86400_000;
  if (!s || typeof s !== "object") return o;
  const take = (kind, re, entry) => {
    const m = s[kind] && typeof s[kind] === "object" ? s[kind] : {};
    let n = 0;
    for (const k of Object.keys(m)) {
      if (n >= TRACK_MAX) break;
      const e = m[k];
      if (re.test(k) && e && typeof e === "object" && num(e.at) <= soon) { o[kind][k] = entry(e); n++; }
    }
  };
  const played = (e) => ({ p: Math.max(0, Math.min(1, num(e.p))), done: !!e.done, at: num(e.at) });
  take("lessons", LID_RE, (e) => ({ done: !!e.done, at: num(e.at) }));
  take("videos", SLUG_RE, played);
  take("audio", LID_RE, played);
  const l = s.last;
  if (l && typeof l.lid === "string" && LID_RE.test(l.lid) && num(l.at) <= soon) o.last = { lid: l.lid, at: num(l.at) };
  return o;
}
// a lesson: the later at wins (so "not done" can undo "done"); a video or audio track: the larger p, done on either side,
// the later at; last: the later at. a and b are clean.
function mergeTrack(a, b) {
  const o = emptyTrack(), keys = (kind) => new Set([...Object.keys(a[kind]), ...Object.keys(b[kind])]);
  for (const k of keys("lessons")) { const x = a.lessons[k], y = b.lessons[k]; o.lessons[k] = !x ? y : !y ? x : y.at > x.at ? y : x; }
  for (const kind of ["videos", "audio"]) for (const k of keys(kind)) {
    const x = a[kind][k], y = b[kind][k];
    o[kind][k] = !x ? y : !y ? x : { p: Math.max(x.p, y.p), done: x.done || y.done, at: Math.max(x.at, y.at) };
  }
  o.last = !a.last ? b.last : !b.last ? a.last : b.last.at > a.last.at ? b.last : a.last;
  return o;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    const clientId = env.GOOGLE_CLIENT_ID || "";
    // public: the sign-in page (web/login/, built by redo/pipeline/login_page.py; the worker writes in the client id) and the sign-in API
    if (path === "/login") {
      const res = await env.ASSETS.fetch(new Request(url.origin + "/login/"));
      if (!res.ok) return new Response("The sign-in page is missing", { status: 500, headers: { "cache-control": "no-store" } });
      const page = (await res.text()).replace('"__GOOGLE_CLIENT_ID__"', () => JSON.stringify(clientId));
      return new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (path === "/login/" || path === "/login/index.html") return Response.redirect(url.origin + "/login" + url.search, 301);
    // the picture on the course app's front page (web/index.html, free at /app)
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
    if (path === "/api/track") {
      // one KV value per learner; POST sends all of the progress, the worker merges it with what it has and answers with the result
      if (request.method !== "GET" && request.method !== "POST") return json({ error: "method not allowed" }, 405);
      const k = "tr:" + s.sub, had = cleanTrack(await env.PROGRESS.get(k, "json").catch(() => null));
      if (request.method === "GET") return json(had);
      if (+(request.headers.get("content-length") || 0) > MAX_BYTES) return json({ error: "too large" }, 413);
      const buf = await request.arrayBuffer();
      if (buf.byteLength > MAX_BYTES) return json({ error: "too large" }, 413);
      let data; try { data = JSON.parse(dec.decode(buf)); } catch { return json({ error: "bad json" }, 400); }
      if (typeof data !== "object" || data === null || Array.isArray(data)) return json({ error: "bad shape" }, 400);
      const out = cleanTrack(mergeTrack(had, cleanTrack(data)));   // cleaned again: the merge can pass TRACK_MAX
      if (JSON.stringify(out) !== JSON.stringify(had)) await env.PROGRESS.put(k, JSON.stringify(out));   // no change, no write
      return json(out);
    }
    if (path.startsWith("/api/")) return json({ error: "not found" }, 404);
    const out = await asset(env, request);
    out.headers.set("cache-control", path === "/" || path.endsWith(".html") ? "private, no-cache" : "private, max-age=604800");
    return out;
  },
};

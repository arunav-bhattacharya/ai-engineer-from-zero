// Course site worker. Every page is public, with no sign-in. The pages are plain assets in web/: the lessons at
// /lessons/LID/ (web/lessons/LID/, hard links to redo/sample/LID), the site search (/lessons/search.json), /concepts/, /core/,
// /diagrams/ and the site pages. A learner's progress and highlights stay in their own browser (track.js, highlight.js).
// This worker runs only for the paths in wrangler.jsonc "run_worker_first":
// - "/" (the landing page lives in web/home/; its script sends an old /#LID on to /lessons/LID/),
// - old links: /home, the retired course app (/app, /index.html), the old sign-in (/login?next=PATH), the old account
//   API (/api/), the old lesson folder (/redo/ moves to /lessons/ for good), the old video page (/videos/ moves to /concepts/ for good),
//   and /lessons with no lesson,
// - the media (*.mp3, *.mp4), for Range requests.
// A path that is not in that list and has no asset comes here too (Cloudflare asks the worker before the 404 page).
// A missing address gets web/404.html with the status 404 (wrangler.jsonc not_found_handling "404-page").
const withCache = (res, cc) => { const out = new Response(res.body, res); out.headers.set("cache-control", cc); return out; };

// Static assets answer a Range request with the whole file (200), so an <audio> or <video> element cannot seek inside a
// file: each resync stalls and restarts it. This answers the asked bytes with 206, as a media element expects. It streams:
// it skips the bytes before the range, sends the range, and then stops the read, so a range never holds the file in
// memory and a range near the start never reads the rest. The size comes from the asset's content-length, or else from
// /lessons/sizes.json (live_index.py writes it); with neither, it reads the file once to count it (the old way).
let SIZES = null;   // path -> bytes, kept for the life of the isolate
async function known(env, url) {
  if (!SIZES) {
    try { const r = await env.ASSETS.fetch(new Request(url.origin + "/lessons/sizes.json")); SIZES = r.ok ? await r.json() : {}; }
    catch { SIZES = {}; }
  }
  return SIZES[decodeURIComponent(url.pathname)] ?? null;
}
async function sizeOf(env, url, res) {
  const cl = res.headers.get("content-length");
  if (cl && /^\d+$/.test(cl)) return +cl;
  const n = await known(env, url); return typeof n === "number" ? n : null;
}

const fixed = (s, n) => {   // a fixed length gives the response a content-length
  if (typeof FixedLengthStream !== "function") return s;
  const f = new FixedLengthStream(n); s.pipeTo(f.writable).catch(() => {}); return f.readable;
};
// Bytes a .. a+n-1 of the asset stream. A BYOB reader skips the start in 1 MB reads (a few calls, little CPU), then the
// range goes out in 256 KB reads, and the read stops after the last byte; a range to the end hands on the rest of the
// stream as it is. Without BYOB reads, a TransformStream does the same chunk by chunk.
// raw: without a fixed length, for a range that goes on in the next piece (two fixed lengths one after the other block each other).
async function slice(body, a, n, size, raw) {
  const end = raw ? (s) => s : fixed;
  let r;
  try { r = body.getReader({ mode: "byob" }); } catch { return sliceChunks(body, a, n, end); }
  if (typeof r.readAtLeast !== "function") { r.releaseLock(); return sliceChunks(body, a, n, end); }
  for (let skip = a; skip > 0;) {
    const len = Math.min(skip, 1 << 20), { value, done } = await r.readAtLeast(len, new Uint8Array(len));
    if (done || !value) break;
    skip -= value.byteLength;
  }
  if (a + n >= size) { r.releaseLock(); return end(body, n); }
  let left = n;
  return end(new ReadableStream({
    async pull(ctrl) {
      const len = Math.min(left, 1 << 18), { value, done } = await r.readAtLeast(len, new Uint8Array(len));
      if (done || !value || !value.byteLength) { ctrl.close(); r.cancel().catch(() => {}); return; }
      left -= value.byteLength; ctrl.enqueue(value);
      if (left <= 0) { ctrl.close(); r.cancel().catch(() => {}); }
    },
    cancel(why) { r.cancel(why).catch(() => {}); },
  }), n);
}

function sliceChunks(body, a, n, end = fixed) {
  let pos = 0, left = n;
  const out = body.pipeThrough(new TransformStream({
    transform(chunk, ctrl) {
      const s = pos; pos += chunk.byteLength;
      if (pos <= a || left <= 0) return;
      const from = Math.max(0, a - s), part = chunk.subarray(from, from + Math.min(left, chunk.byteLength - from));
      left -= part.byteLength; ctrl.enqueue(part);
      if (left <= 0) ctrl.terminate();   // cancels the rest of the asset read
    },
  }));
  return end(out, n);
}

async function ranged(request, env, url, res) {
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("range") || "").trim());
  const plain = () => { const out = new Response(res.body, res); if (res.status === 200) out.headers.set("accept-ranges", "bytes"); return out; };
  if (res.status !== 200 || request.method !== "GET" || !m || (!m[1] && !m[2])) return plain();
  const h = new Headers(res.headers); h.set("accept-ranges", "bytes"); h.delete("content-length"); h.delete("etag");
  let size = await sizeOf(env, url, res), body = res.body;
  if (size === null) { const buf = await res.arrayBuffer(); size = buf.byteLength; body = new Blob([buf]).stream(); }
  const a = m[1] ? +m[1] : Math.max(0, size - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (a >= size || a > b) { body.cancel(); h.set("content-range", `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
  h.set("content-range", `bytes ${a}-${b}/${size}`);
  return new Response(await slice(body, a, b - a + 1, size), { status: 206, headers: h });
}

// A film over 24 MiB is not one static file (Cloudflare takes 25 MiB at most): pieces.py cut it into SLUG.mp4.p00, .p01 ..., and
// sizes.json has the list of their sizes. This joins them: the browser asks for one mp4 and gets one mp4. It opens a piece
// only when the ones before it are sent, and only the pieces that the range touches.
async function joined(request, env, url, parts) {
  const size = parts.reduce((a, b) => a + b, 0), h = new Headers({ "content-type": "video/mp4", "accept-ranges": "bytes" });
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("range") || "").trim()), part = m && (m[1] || m[2]);
  const a = !part ? 0 : m[1] ? +m[1] : Math.max(0, size - +m[2]), b = part && m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (a >= size || a > b) { h.set("content-range", `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
  if (part) h.set("content-range", `bytes ${a}-${b}/${size}`);
  const status = part ? 206 : 200;
  if (request.method === "HEAD") { h.set("content-length", String(b - a + 1)); return new Response(null, { status, headers: h }); }
  const jobs = []; let at = 0;
  parts.forEach((n, i) => { const from = Math.max(a, at), to = Math.min(b, at + n - 1); if (from <= to) jobs.push([i, from - at, to - from + 1, n]); at += n; });
  const open = async ([i, from, n, whole]) => {
    const res = await env.ASSETS.fetch(new Request(`${url.origin}${url.pathname}.p${String(i).padStart(2, "0")}`));
    if (res.status !== 200) throw new Error("a piece is missing");
    return from === 0 && n === whole ? res.body : slice(res.body, from, n, whole, true);
  };
  let first; try { first = await open(jobs[0]); } catch { return new Response("not found", { status: 404 }); }
  if (jobs.length === 1) return new Response(fixed(first, b - a + 1), { status, headers: h });
  const pipe = typeof FixedLengthStream === "function" ? new FixedLengthStream(b - a + 1) : new TransformStream();
  (async () => {
    for (let i = 0; i < jobs.length; i++) await (i ? await open(jobs[i]) : first).pipeTo(pipe.writable, { preventClose: true });
    await pipe.writable.close();
  })().catch((e) => pipe.writable.abort(e).catch(() => {}));      // the viewer closed the page, or jumped to another place
  return new Response(pipe.readable, { status, headers: h });
}

// SLUG.voice.mp4 is the film without its background score (owner, 2026-12-25: a button for the score). It is no file: its pictures are
// the bytes of SLUG.mp4, and SLUG.voice.bin has only what is different, a new head and the voice in blocks of 2 seconds. SLUG.voice.json
// is the plan (quiet.py of the plugin concept-video): [n0, at1, n1, n2, at3, n3 ...], so n0 bytes from the .bin, then n1 bytes of the film
// from its byte at1, then n2 bytes from the .bin, and so on. Both sides only go forward, so this reads two streams and weaves them.
const PLANS = new Map();
class Tap {   // a stream that gives exactly the bytes that it is asked for. open(i) is its next part, or null
  constructor(open) { this.open = open; this.i = 0; this.r = null; this.rest = null; }
  async read(n) {   // 1 to n bytes
    if (this.rest) { const v = this.rest.subarray(0, n); this.rest = this.rest.byteLength > n ? this.rest.subarray(n) : null; return v; }
    for (;;) {
      if (!this.r) {
        const body = await this.open(this.i++); if (!body) throw new Error("the film ends too early");
        try { this.r = body.getReader({ mode: "byob" }); this.byob = typeof this.r.readAtLeast === "function"; if (!this.byob) { this.r.releaseLock(); this.r = body.getReader(); } }
        catch { this.byob = false; this.r = body.getReader(); }
      }
      const { value, done } = this.byob ? await this.r.readAtLeast(n, new Uint8Array(n)) : await this.r.read();
      if (value && value.byteLength) { if (value.byteLength <= n) return value; this.rest = value.subarray(n); return value.subarray(0, n); }
      if (done) this.r = null;
    }
  }
  stop() { if (this.r) this.r.cancel().catch(() => {}); }
}
async function voiced(request, env, url) {
  const stem = url.pathname.slice(0, -10), get = (p) => env.ASSETS.fetch(new Request(url.origin + p));
  let J = PLANS.get(stem);
  if (!J) { const res = await get(stem + ".voice.json"); if (res.status !== 200) return null; J = await res.json(); PLANS.set(stem, J); }
  const size = J.size, P = J.plan, h = new Headers({ "content-type": "video/mp4", "accept-ranges": "bytes" });
  const m = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get("range") || "").trim()), part = m && (m[1] || m[2]);
  const a = !part ? 0 : m[1] ? +m[1] : Math.max(0, size - +m[2]), b = part && m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (a >= size || a > b) { h.set("content-range", `bytes */${size}`); return new Response(null, { status: 416, headers: h }); }
  if (part) h.set("content-range", `bytes ${a}-${b}/${size}`);
  const status = part ? 206 : 200, all = b - a + 1;
  if (request.method === "HEAD") { h.set("content-length", String(all)); return new Response(null, { status, headers: h }); }
  // the place of byte a: in block k, `left` bytes of it are still to come. Even blocks are from the .bin, odd ones from the film
  const len = (k) => k === 0 ? P[0] : k % 2 ? P[(k - 1) / 2 * 3 + 2] : P[k / 2 * 3], blocks = 1 + (P.length - 1) / 3 * 2;
  let k = 0, pos = 0, own = 0, film = P.length > 1 ? P[1] : 0;
  while (pos + len(k) <= a) { pos += len(k); if (k % 2) film += len(k); else own += len(k); k++; }
  const into = a - pos; if (k % 2) film += into; else own += into;
  let left = len(k) - into, togo = all;
  const url2 = new URL(url); url2.pathname = stem + ".mp4"; const sizes = await known(env, url2), pieces = Array.isArray(sizes) ? sizes : [J.film];
  let first = 0, off = film; while (first < pieces.length - 1 && off >= pieces[first]) off -= pieces[first++];
  const cut = async (p, from, whole) => { const res = await get(p); if (res.status !== 200) throw new Error("a part is missing"); return from ? slice(res.body, from, whole - from, whole, true) : res.body; };
  const F = new Tap((i) => first + i < pieces.length ? cut(stem + ".mp4" + (Array.isArray(sizes) ? ".p" + String(first + i).padStart(2, "0") : ""), i ? 0 : off, pieces[first + i]) : null);
  const ownAll = P.reduce((s, x, i) => i % 3 ? s : s + x, 0), B = new Tap((i) => i ? null : cut(stem + ".voice.bin", own, ownAll));
  const out = new ReadableStream({
    async pull(ctrl) {
      while (left === 0 && k < blocks - 1) left = len(++k);
      const v = await (k % 2 ? F : B).read(Math.min(left, togo, 1 << 18));
      left -= v.byteLength; togo -= v.byteLength; ctrl.enqueue(v);
      if (togo <= 0) { ctrl.close(); F.stop(); B.stop(); }
    },
    cancel() { F.stop(); B.stop(); },
  });
  return new Response(fixed(out, all), { status, headers: h });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), path = url.pathname;
    // the landing page lives in web/home/ and answers at /; its script sends old links such as /#w03d2 on to /lessons/w03d2/
    if (path === "/") return withCache(await env.ASSETS.fetch(new Request(url.origin + "/home/", request)), "no-cache");
    if (path === "/home" || path === "/home/" || path === "/home/index.html") return Response.redirect(url.origin + "/", 301);
    // the retired course app: the browser keeps the hash over the redirect, so /app#w03d2 still reaches /lessons/w03d2/
    if (path === "/app" || path === "/app/" || path === "/index.html") return Response.redirect(url.origin + "/", 301);
    // the sign-in is gone: an old link to it (a bookmark, or a page built before) goes on to the page it was for
    if (path === "/login" || path.startsWith("/login/")) {
      let to = "/";
      try { const u = new URL(url.searchParams.get("next") || "/", url.origin); if (u.origin === url.origin) to = u.pathname + u.search + u.hash; } catch {}
      return new Response(null, { status: 302, headers: { location: url.origin + to, "cache-control": "no-store" } });
    }
    // the account API (sign-in, progress, highlights) is gone too: a page built before falls back to this browser's copy
    if (path.startsWith("/api/")) return new Response(JSON.stringify({ error: "not found" }), { status: 404, headers: { "content-type": "application/json", "cache-control": "no-store" } });
    // An old /redo/ link (a bookmark, a shared link, the search engines) moves to /lessons/ for good; the browser keeps the #step.
    if (path === "/redo" || path.startsWith("/redo/"))
      return new Response(null, { status: 301, headers: { location: url.origin + "/lessons" + path.slice(5) + url.search, "cache-control": "public, max-age=86400" } });
    // The page of the old short videos: the lesson videos took their place. The browser keeps the #hash.
    if (path === "/videos" || path.startsWith("/videos/"))
      return new Response(null, { status: 301, headers: { location: url.origin + "/concepts/" + url.search, "cache-control": "public, max-age=86400" } });
    if (path === "/lessons" || path === "/lessons/") return Response.redirect(url.origin + "/", 302);
    if (path.endsWith(".voice.mp4") && (request.method === "GET" || request.method === "HEAD")) {
      const out = await voiced(request, env, url);
      if (out) return out.ok ? withCache(out, "public, max-age=604800") : out;
    }
    if (path.endsWith(".mp4") && (request.method === "GET" || request.method === "HEAD")) {
      const parts = await known(env, url);
      if (Array.isArray(parts)) { const out = await joined(request, env, url, parts); return out.ok ? withCache(out, "public, max-age=604800") : out; }
    }
    // the media keeps for a week (a miss or a redirect is not kept: the file can come later); anything else that reaches
    // the worker is a miss, and the asset binding answers it with the 404 page
    const res = await env.ASSETS.fetch(request);
    if (!/\.(mp3|mp4)$/.test(path)) return res;
    const out = await ranged(request, env, url, res);
    return out.status === 200 || out.status === 206 ? withCache(out, "public, max-age=604800") : out;
  },
};

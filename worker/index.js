// Course site worker. Every page is public, with no sign-in. The pages are plain assets in web/: the lessons at
// /lessons/LID/ (web/lessons/LID/, hard links to redo/sample/LID), the site search (/lessons/search.json), /videos/,
// /diagrams/ and the site pages. A learner's progress and highlights stay in their own browser (track.js, highlight.js).
// This worker runs only for the paths in wrangler.jsonc "run_worker_first":
// - "/" (the landing page lives in web/home/; its script sends an old /#LID on to /lessons/LID/),
// - old links: /home, the retired course app (/app, /index.html), the old sign-in (/login?next=PATH), the old account
//   API (/api/), the old lesson folder (/redo/ moves to /lessons/ for good), and /lessons with no lesson,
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
async function sizeOf(env, url, res) {
  const cl = res.headers.get("content-length");
  if (cl && /^\d+$/.test(cl)) return +cl;
  if (!SIZES) {
    try { const r = await env.ASSETS.fetch(new Request(url.origin + "/lessons/sizes.json")); SIZES = r.ok ? await r.json() : {}; }
    catch { SIZES = {}; }
  }
  return SIZES[decodeURIComponent(url.pathname)] ?? null;
}

const fixed = (s, n) => {   // a fixed length gives the response a content-length
  if (typeof FixedLengthStream !== "function") return s;
  const f = new FixedLengthStream(n); s.pipeTo(f.writable).catch(() => {}); return f.readable;
};
// Bytes a .. a+n-1 of the asset stream. A BYOB reader skips the start in 1 MB reads (a few calls, little CPU), then the
// range goes out in 256 KB reads, and the read stops after the last byte; a range to the end hands on the rest of the
// stream as it is. Without BYOB reads, a TransformStream does the same chunk by chunk.
async function slice(body, a, n, size) {
  let r;
  try { r = body.getReader({ mode: "byob" }); } catch { return sliceChunks(body, a, n); }
  if (typeof r.readAtLeast !== "function") { r.releaseLock(); return sliceChunks(body, a, n); }
  for (let skip = a; skip > 0;) {
    const len = Math.min(skip, 1 << 20), { value, done } = await r.readAtLeast(len, new Uint8Array(len));
    if (done || !value) break;
    skip -= value.byteLength;
  }
  if (a + n >= size) { r.releaseLock(); return fixed(body, n); }
  let left = n;
  return fixed(new ReadableStream({
    async pull(ctrl) {
      const len = Math.min(left, 1 << 18), { value, done } = await r.readAtLeast(len, new Uint8Array(len));
      if (done || !value || !value.byteLength) { ctrl.close(); r.cancel().catch(() => {}); return; }
      left -= value.byteLength; ctrl.enqueue(value);
      if (left <= 0) { ctrl.close(); r.cancel().catch(() => {}); }
    },
    cancel(why) { r.cancel(why).catch(() => {}); },
  }), n);
}

function sliceChunks(body, a, n) {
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
  return fixed(out, n);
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
    if (path === "/lessons" || path === "/lessons/") return Response.redirect(url.origin + "/", 302);
    // the media keeps for a week (a miss or a redirect is not kept: the file can come later); anything else that reaches
    // the worker is a miss, and the asset binding answers it with the 404 page
    const res = await env.ASSETS.fetch(request);
    if (!/\.(mp3|mp4)$/.test(path)) return res;
    const out = await ranged(request, env, url, res);
    return out.status === 200 || out.status === 206 ? withCache(out, "public, max-age=604800") : out;
  },
};

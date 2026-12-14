// Course site worker. Every page is public, with no sign-in: the landing page (/, from web/home/) and every lesson page
// at /lessons/LID/ (files in web/redo/LID/), with their media and the site search (web/redo/search.json). A learner's progress and
// highlights stay in their own browser (redo/site/track.js and highlight.js).
// Old links still work: the retired course app (/app, /index.html, /#LID) and /home go to / (the landing page sends a
// lesson id in the hash on to /lessons/LID/), and the old sign-in page (/login?next=PATH) goes on to PATH.
// The worker runs first for every request (wrangler.jsonc), so that it can answer Range requests for the media.
// A missing address gets web/404.html with the status 404 (wrangler.jsonc not_found_handling "404-page"); the site pages
// /route/ and /glossary/ are plain assets, built by redo/pipeline/sitepages.py. About is a section of the home page (/#about).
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

export default {
  async fetch(request, env) {   // request is reassigned below for /lessons/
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
    // Lessons answer at /lessons/LID/. Their files stay in web/redo/ (the build's folder name, never shown). An old /redo/ link
    // (a bookmark, a shared link, the search engines) moves to /lessons/ for good; the browser keeps the #step over the move.
    if (path === "/redo" || path.startsWith("/redo/"))
      return new Response(null, { status: 301, headers: { location: url.origin + "/lessons" + path.slice(5) + url.search, "cache-control": "public, max-age=86400" } });
    if (path === "/lessons" || path === "/lessons/") return Response.redirect(url.origin + "/", 302);
    if (/^\/lessons\/[a-z0-9]+$/.test(path)) return Response.redirect(url.origin + path + "/" + url.search, 301);
    if (path.startsWith("/lessons/")) request = new Request(url.origin + "/redo/" + path.slice(9) + url.search, request);
    // pages and their small JSON files change at each go-live, so the browser asks again; the media keeps for a week
    // (a miss or a redirect is not kept: the file can come later)
    const out = await asset(env, request), media = (out.status === 200 || out.status === 206) && !/(\/|\.html|\.json)$/.test(path);
    return withCache(out, media ? "public, max-age=604800" : "no-cache");
  },
};

// Label check: on every step, each label card keeps a clear gap to every other label card and to every 3D object.
// usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/labelcheck.js LID [LID...]
//   CHECK_BASE: the site (default http://localhost:8767). GAP: the least gap in px of the stage (default 6).
//   SWAP=file,file: test this tree's copies of these site files on the served pages (their copies at SWAP_REF,
//   default HEAD, are swapped out of the page).
const pptr = require(process.env.PPTR), fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const BASE = process.env.CHECK_BASE || 'http://localhost:8767', GAP = +process.env.GAP || 6, ROOT = path.join(__dirname, '../..');
const PAIRS = (process.env.SWAP || '').split(',').filter(Boolean).map(f => [execSync(`git show ${process.env.SWAP_REF || 'HEAD'}:${f}`, { cwd: ROOT, maxBuffer: 1 << 26 }).toString(), fs.readFileSync(path.join(ROOT, f), 'utf8')]).filter(([a, b]) => a !== b);
if (process.env.SWAP_TEXT) process.env.SWAP_TEXT.split('||').forEach(x => PAIRS.push(x.split('=>')));   // old=>new||old=>new
const CODE = async (GAP) => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
  const steps = [...document.querySelectorAll('button[aria-label^="Step "]')];
  const M = window.AFZ && AFZ.shot ? [].concat(...Array.from({ length: AFZ.steps() }, (_, s) => Array.from({ length: AFZ.beats(s) }, (_, b) => [s, b]))) : steps.map((_, i) => [i, -1]), K = i => 'step ' + (M[i][0] + 1) + (M[i][1] >= 0 ? '.' + (M[i][1] + 1) : '');   // every beat of every step, drawn at rest
  for (let i = 0; i < M.length; i++) {
    if (M[i][1] < 0) { steps[i].click(); await sleep(6500); } else { AFZ.shot(M[i][0], M[i][1]); await sleep(1100); }
    const svg = document.querySelector('svg.ido-stage-svg'); if (!svg) continue;
    const vis = e => { for (let a = e; a && a !== svg; a = a.parentElement) if (+getComputedStyle(a).opacity < .5) return false; return true; };
    const box = e => { const r = e.getBoundingClientRect(); return { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom, t: e.textContent.trim().slice(0, 24) }; };
    const pills = [...svg.querySelectorAll('.ido-pill:not(.ido-cap)')].filter(vis).map(e => Object.assign(box(e.querySelector('rect') || e), { t: e.textContent.trim().slice(0, 24) }));
    const sc = svg.getBoundingClientRect().width / (svg.viewBox.baseVal.width || svg.getBoundingClientRect().width), g = GAP * sc;
    const objs = [...svg.querySelectorAll('.layer-ents > g')].filter(e => vis(e) && !e.querySelector('.ido-pill')).map(e => {
      // the object's solid body: its filled shapes, not its glow ring, shadow or labels
      let b = null; e.querySelectorAll('path,polygon,rect,ellipse,circle').forEach(s => { const c = getComputedStyle(s);
        if (c.fill === 'none' || s.getAttribute('filter') || s.closest('[filter]') || +c.opacity < .5 || s.getAttribute('fill-opacity') === '.85') return;
        const r = s.getBoundingClientRect(); if (!r.width) return; b = b ? { x0: Math.min(b.x0, r.left), y0: Math.min(b.y0, r.top), x1: Math.max(b.x1, r.right), y1: Math.max(b.y1, r.bottom) } : { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }; });
      return b && Object.assign(b, { t: (e.getAttribute('class') || '').split(' ').filter(c => c.startsWith('ido-') && c !== 'ido-ent' && c !== 'ido-enter')[0] || 'object' });
    }).filter(Boolean);
    const near = (a, b, d) => a.x0 < b.x1 + d && b.x0 < a.x1 + d && a.y0 < b.y1 + d && b.y0 < a.y1 + d;
    const bad = [];
    for (let a = 0; a < pills.length; a++) for (let b = a + 1; b < pills.length; b++) if (near(pills[a], pills[b], g)) bad.push(`"${pills[a].t}" ~ "${pills[b].t}"`);
    // a label may sit close under its object, but must not cover it: test the label's box shrunk by 1 px
    pills.forEach(p => objs.forEach(o => { if (near({ x0: p.x0 + 1, y0: p.y0 + 1, x1: p.x1 - 1, y1: p.y1 - 1 }, o, 0)) bad.push(`"${p.t}" on ${o.t}`); }));
    if (bad.length) out[K(i)] = bad;
  }
  return out;
};
(async () => {
  let n = 0;
  await require('./pagepool')(pptr, process.argv.slice(2), async p => {
    await p.setViewport({ width: 1400, height: 900 });
    if (PAIRS.length) { await p.setRequestInterception(true); p.on('request', async r => {
      if (r.resourceType() !== 'document') return r.continue();
      try { const res = await fetch(r.url()); let t = await res.text(); PAIRS.forEach(([a, b]) => { t = t.split(a).join(b); });
        r.respond({ status: res.status, contentType: 'text/html; charset=utf-8', body: t }); } catch (e) { r.continue(); } }); }
  }, async (p, l) => {
    await p.goto(`${BASE}/redo/${l}/?t=${Date.now()}`, { waitUntil: 'networkidle2' });
    const r = await p.evaluate(CODE, GAP), k = Object.keys(r), c = k.reduce((a, s) => a + r[s].length, 0); n += c;
    return l + ' ' + (c ? c + ' labels too close ' + JSON.stringify(r) : 'labels spaced');
  });
  process.exitCode = n ? 1 : 0;
})();

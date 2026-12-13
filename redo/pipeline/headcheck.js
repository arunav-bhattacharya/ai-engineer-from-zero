// Head check: an arrowhead must not sit under a 3D object. Steps through every step of each lesson and reports each
// arrowhead whose footprint (tip, two back corners, middle) touches the fill or the outline of an object.
// usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/headcheck.js LID [LID...]
//   CHECK_BASE: the site (default http://localhost:8767). BUNDLE=path: test a new bundle.js on the served pages
//   (the page's inline copy of OLD_BUNDLE, default redo/site/bundle.js at HEAD, is swapped for it).
const pptr = require(process.env.PPTR), fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const BASE = process.env.CHECK_BASE || 'http://localhost:8767';
const NEWB = process.env.BUNDLE && fs.readFileSync(process.env.BUNDLE, 'utf8');
const OLDB = NEWB && (process.env.OLD_BUNDLE ? fs.readFileSync(process.env.OLD_BUNDLE, 'utf8')
  : execSync('git show HEAD:redo/site/bundle.js', { cwd: path.join(__dirname, '../..'), maxBuffer: 1 << 26 }).toString());
// SWAP=file,file (and SWAP_TEXT=old=>new||...): swap this tree's copies of site files in, as labelcheck.js does (their copies at SWAP_REF)
const PAIRS = (process.env.SWAP || '').split(',').filter(Boolean).map(f => [execSync(`git show ${process.env.SWAP_REF || 'HEAD'}:${f}`, { cwd: path.join(__dirname, '../..'), maxBuffer: 1 << 26 }).toString(), fs.readFileSync(path.join(__dirname, '../..', f), 'utf8')]).filter(([a, b]) => a !== b);
if (process.env.SWAP_TEXT) process.env.SWAP_TEXT.split('||').forEach(x => PAIRS.push(x.split('=>')));
const CODE = async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
  const steps = [...document.querySelectorAll('button[aria-label^="Step "]')];
  const M = window.AFZ && AFZ.shot ? [].concat(...Array.from({ length: AFZ.steps() }, (_, s) => Array.from({ length: AFZ.beats(s) }, (_, b) => [s, b]))) : steps.map((_, i) => [i, -1]), K = i => 'step ' + (M[i][0] + 1) + (M[i][1] >= 0 ? '.' + (M[i][1] + 1) : '');   // every beat of every step, drawn at rest
  for (let i = 0; i < M.length; i++) {
    if (M[i][1] < 0) { steps[i].click(); await sleep(6500); } else { AFZ.shot(M[i][0], M[i][1]); await sleep(1100); }
    const svg = document.querySelector('svg.ido-stage-svg'), ents = svg && svg.querySelector('.layer-ents'); if (!ents) continue;
    const shapes = [...ents.querySelectorAll('path,polygon,rect,ellipse,circle')].filter(e => {
      const c = getComputedStyle(e); if (c.fill === 'none' && c.stroke === 'none') return false;
      if (e.closest('.ido-seq')) return false;
      if (e.hasAttribute('data-cn') || e.getAttribute('marker-end') || e.getAttribute('marker-start') || e.closest('.ido-link')) return false;   // a link, not an object   // a sequence diagram: its arrows end on the lifelines by design
      if (e.getAttribute('stroke') === '#9fca7f' && e.getAttribute('fill-opacity') === '.85') return false;   // a highlight ring
      for (let a = e; a && a !== ents; a = a.parentElement) { if (a.getAttribute('filter')) return false; if (+getComputedStyle(a).opacity < .5) return false; }
      return true;
    });
    const hit = (x, y) => { for (const s of shapes) { const q = new DOMPoint(x, y).matrixTransform(s.getScreenCTM().inverse());
      try { const c = getComputedStyle(s); if ((c.fill !== 'none' && +c.fillOpacity >= .3 && s.isPointInFill(q)) || (c.stroke !== 'none' && s.isPointInStroke(q))) return s; } catch (e) {} } return null; };
    const bad = [];
    svg.querySelectorAll('path[marker-end],path[marker-start]').forEach(p => {
      if (+getComputedStyle(p).opacity < .5) return;
      const L = p.getTotalLength(); if (L < 2) return; const M = p.getScreenCTM();
      const ends = []; if (p.getAttribute('marker-end')) ends.push([L, L - 1]); if (p.getAttribute('marker-start')) ends.push([0, 1]);
      ends.forEach(([a, b]) => {
        const P = p.getPointAtLength(a), Q = p.getPointAtLength(b), T = new DOMPoint(P.x, P.y).matrixTransform(M), B = new DOMPoint(Q.x, Q.y).matrixTransform(M);
        const n = Math.hypot(T.x - B.x, T.y - B.y) || 1, ux = (T.x - B.x) / n, uy = (T.y - B.y) / n, sc = Math.hypot(M.a, M.b);
        let s = null;   // a grid over the head triangle (tip at T, 9 units long, 8 wide at the back)
        for (let d = 0.6; d <= 9 && !s; d += 2.1) for (let j = -1; j <= 1 && !s; j++) { const w = j * 4 * d / 9 * sc; s = hit(T.x - ux * d * sc - uy * w, T.y - uy * d * sc + ux * w); }
        if (s) { const g = s.closest('g[class*="ido-"]'); bad.push(((g && g.getAttribute('class')) || '').split(' ').filter(c => c.startsWith('ido-') && c !== 'ido-ent').slice(0, 2).join(',') + ' ' + (g ? '"' + g.textContent.trim().slice(0, 18) + '"' : '')); }
      });
    });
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
    else if (NEWB) { await p.setRequestInterception(true); p.on('request', async r => {
      if (r.resourceType() !== 'document') return r.continue();
      try { const res = await fetch(r.url()); let t = await res.text(); if (t.includes(OLDB)) t = t.split(OLDB).join(NEWB); else t = t.replace('<head>', '<head><!--BUNDLE NOT SWAPPED-->');
        r.respond({ status: res.status, contentType: 'text/html; charset=utf-8', body: t }); } catch (e) { r.continue(); } }); }
  }, async (p, l) => {
    await p.goto(`${BASE}/redo/${l}/?t=${Date.now()}`, { waitUntil: 'networkidle2' });
    if (NEWB && (await p.content()).includes('BUNDLE NOT SWAPPED')) return l + ' NOT SWAPPED (the page has another bundle.js)';
    const r = await p.evaluate(CODE), k = Object.keys(r); n += k.reduce((a, s) => a + r[s].length, 0);
    return l + ' ' + (k.length ? k.reduce((a, s) => a + r[s].length, 0) + ' heads under objects ' + JSON.stringify(r) : 'all heads clear');
  });
  process.exitCode = n ? 1 : 0;
})();

// Text check: every label printed on a diagram object must sit inside the shape it is printed on, and no later
// shape may cover it. It clicks through every step of each lesson page and reports problems per step.
// usage: PPTR=$PWD/.tools/node_modules/puppeteer-core node redo/pipeline/textcheck.js LID [LID...]
//        (serve web/ on port 8767 first; set TEXTCHECK_URL to check another page, with {lid} for the lesson id)
const pptr = require(process.env.PPTR);
const CODE = `
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let SEEN = 0; const check = (root) => {
    const bad = [];
    root.querySelectorAll('svg text').forEach(t => {
      const obj = t.closest('g[class*="ido-"]'); if (!obj || !t.getBBox) return;
      if (!t.textContent.trim()) return;
      if (t.classList.contains('ido-t-who')) return;   // Say's "who": a small name above the bubble, outside it by design
      const cs = getComputedStyle(t); if (cs.visibility === 'hidden' || cs.display === 'none') return;
      let op = 1; for (let e = t; e && e.tagName !== 'svg'; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity);
      if (op < .2) return;
      const fs = parseFloat(t.getAttribute('font-size')) || parseFloat(cs.fontSize) || 10, bb = t.getBBox(), yb = parseFloat(t.getAttribute('y'));
      if (!bb.width) return; SEEN++;
      const xi = Math.min(.4, bb.width * .05), top = yb - .70 * fs, bot = yb + .10 * fs;
      const C = [[bb.x + xi, top], [bb.x + bb.width - xi, top], [bb.x + bb.width - xi, bot], [bb.x + xi, bot]];
      const M = t.getScreenCTM(), svg = t.ownerSVGElement; if (!M) return;
      const scr = C.map(p => { const q = svg.createSVGPoint(); q.x = p[0]; q.y = p[1]; return q.matrixTransform(M); });
      const cx = (scr[0].x + scr[2].x) / 2, cy = (scr[0].y + scr[2].y) / 2;
      const loc = (s, x, y) => { const q = svg.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(s.getScreenCTM().inverse()); };
      const filled = s => { if (s.closest('text')) return false; const c = getComputedStyle(s); return c.fill && c.fill !== 'none' && parseFloat(c.fillOpacity) >= .3; };
      const all = [...obj.querySelectorAll('rect,path,polygon,circle,ellipse')].filter(filled);
      const shapes = all.filter(s => t.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_PRECEDING);
      let host = null; for (let i = shapes.length - 1; i >= 0; i--) if (shapes[i].isPointInFill(loc(shapes[i], cx, cy))) { host = shapes[i]; break; }
      const name = (obj.getAttribute('class') || '').split(' ').filter(c => c.startsWith('ido-') && c !== 'ido-ent').join(',') + ' "' + t.textContent.trim().slice(0, 30) + '"';
      if (!host) { bad.push(name + ': no shape under it'); return; }
      const whole = obj.classList.contains('ido-block');
      const out = scr.filter(p => whole ? !shapes.some(h => h.isPointInFill(loc(h, p.x, p.y))) : !host.isPointInFill(loc(host, p.x, p.y))).length;
      if (out) bad.push(name + ': ' + out + ' corner(s) outside');
      const after = all.filter(s => t.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (after.some(s => scr.some(p => s.isPointInFill(loc(s, p.x, p.y))))) bad.push(name + ': covered');
    });
    return bad;
  };
  const steps = [...document.querySelectorAll('button[aria-label^="Step "]')];
  const res = {};
  const pause = document.querySelector('button[aria-label*="ause"]'); 
  const M = window.AFZ && AFZ.shot ? [].concat(...Array.from({ length: AFZ.steps() }, (_, s) => Array.from({ length: AFZ.beats(s) }, (_, b) => [s, b]))) : steps.map((_, i) => [i, -1]), K = i => 'step ' + (M[i][0] + 1) + (M[i][1] >= 0 ? '.' + (M[i][1] + 1) : '');   // every beat of every step, drawn at rest
  for (let i = 0; i < M.length; i++) {
    if (M[i][1] < 0) { steps[i].click(); await sleep(2200); } else { AFZ.shot(M[i][0], M[i][1]); await sleep(1100); }
    const stage = document.querySelector('.ido-stage') || document;
    const b = check(stage); if (b.length) res[K(i)] = [...new Set(b)];
  }
  return { steps: steps.length, seen: SEEN, problems: res };
})()
`;
(async () => {
  let fails = 0;
  await require('./pagepool')(pptr, process.argv.slice(2), p => p.setViewport({ width: 1400, height: 900, deviceScaleFactor: 1 }), async (p, l) => {
    const url = (process.env.TEXTCHECK_URL || (process.env.CHECK_BASE || 'http://localhost:8767') + '/lessons/{lid}/').replace('{lid}', l);
    await p.goto(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(), { waitUntil: 'networkidle2' });
    await p.evaluate(() => document.fonts.ready);
    const r = await p.evaluate(CODE);
    const k = Object.keys(r.problems); fails += k.length;
    return l + ' ' + r.steps + ' steps ' + r.seen + ' labels ' + (k.length ? JSON.stringify(r.problems) : 'all text inside');
  });
  process.exit(fails ? 1 : 0);
})();

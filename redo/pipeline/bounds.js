// Bounds check: steps through every tour step of each given lesson at 1400 px and prints "all inside" when no label
// leaves the stage. usage: PPTR=.tools/node_modules/puppeteer-core node redo/pipeline/bounds.js LID [LID...]  (golive-checked.sh runs it)
const pptr = require(process.env.PPTR);
(async () => {
  await require('./pagepool')(pptr, process.argv.slice(2), p => p.setViewport({ width: 1400, height: 900 }), async (p, l) => {
    await p.goto(`${process.env.CHECK_BASE || "http://localhost:8767"}/lessons/${l}/?t=${Date.now()}`, { waitUntil: 'networkidle2' });
    const r = await p.evaluate(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const steps = [...document.querySelectorAll('button[aria-label^="Step "]')];
      const M = window.AFZ && AFZ.shot ? [].concat(...Array.from({ length: AFZ.steps() }, (_, s) => Array.from({ length: AFZ.beats(s) }, (_, b) => [s, b]))) : steps.map((_, i) => [i, -1]), K = i => 'step ' + (M[i][0] + 1) + (M[i][1] >= 0 ? '.' + (M[i][1] + 1) : '');   // every beat of every step, drawn at rest
      for (let i = 0; i < M.length; i++) {
        if (M[i][1] < 0) { steps[i].click(); await sleep(6500); } else { AFZ.shot(M[i][0], M[i][1]); await sleep(1100); }
        const svg = document.querySelector('svg.ido-stage-svg'); if (!svg) continue;
        const vb = svg.viewBox.baseVal, bad = [];
        svg.querySelectorAll('g[class*=ido-]').forEach(g => {
          if (g.parentElement.closest('g[class*=ido-]')) return;
          let bb; try { bb = g.getBBox(); } catch (e) { return; } if (!bb.width) return;
          const M = g.getCTM(), S = svg.getCTM().inverse(), pts = [[bb.x, bb.y], [bb.x + bb.width, bb.y + bb.height], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y]].map(([x, y]) => { const q = svg.createSVGPoint(); q.x = x; q.y = y; return q.matrixTransform(M).matrixTransform(S); });
          const x0 = Math.min(...pts.map(q => q.x)), x1 = Math.max(...pts.map(q => q.x)), y0 = Math.min(...pts.map(q => q.y)), y1 = Math.max(...pts.map(q => q.y));
          if (x0 < vb.x + 3 || y0 < vb.y + 3 || x1 > vb.x + vb.width - 3 || y1 > vb.y + vb.height - 3) bad.push((g.getAttribute('class') || '').split(' ').filter(c => c.startsWith('ido-')).slice(0, 2).join(',') + ' ' + [x0, y0, x1, y1].map(Math.round).join(','));
        });
        if (bad.length) out[K(i)] = bad.slice(0, 4).concat(['vb ' + [vb.x, vb.y, vb.width, vb.height].join(',')]);
      }
      return out;
    });
    return l + ' ' + (Object.keys(r).length ? JSON.stringify(r) : 'all inside');
  });
})();

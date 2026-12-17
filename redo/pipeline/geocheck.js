// Geometry check of the lesson stages: replays scene(step, beat) for every beat of each given lesson and prints
// "clean" or the problems: OFFGRID (an object off the floor grid), BEND (a link with a bend: move the objects onto one
// axis line), HANDLINK (a hand-placed link off the axes), HIDDEN (an arrowhead under an object), GAP (an arrowhead that
// stops short of its object) and OFFCENTRE-X/Y (the last beat of a step leans in the stage: make the layout symmetrical
// about its hub). Reads the built pages on localhost:8767, like bounds.js. NEW=1 uses redo/site (bundle.js, library.js
// and scenes/LID.js) from this checkout instead of the built copies, to check an edit before the build.
// usage: PPTR=.tools/node_modules/puppeteer-core [NEW=1] node redo/pipeline/geocheck.js LID [LID...]
const pptr = require(process.env.PPTR), fs = require('fs'), SITE = process.env.SITE ? require('path').join(process.env.SITE, '/') : require('path').join(__dirname, '../site/');
(async () => {
  const b = await pptr.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: 1400, height: 900 });
  for (const l of process.argv.slice(2)) {
    try {
      await p.goto(`http://localhost:8767/lessons/${l}/?t=${Date.now()}`, { waitUntil: 'networkidle2' });
      await p.waitForFunction(() => window.LESSON_STAGE && window.IsoDiagram, { timeout: 8000 }); await p.evaluate(() => document.fonts.ready);
    } catch (e) { console.log(l, 'NO STAGE'); continue; }
    await p.addStyleTag({ content: '*, *::before, *::after { animation: none !important; transition: none !important; }' });
    if (process.env.NEW) {   // the sources on disk, not the ones built into the page
      const src = ['bundle.js', 'library.js', 'scenes/' + l + '.js'].map(f => fs.readFileSync(SITE + f, 'utf8')).join('\n;\n');
      await p.evaluate(src => { const keep = window.IsoDiagram && window.IsoDiagram.measure; window.LESSON_STAGE = null; (0, eval)(src); if (keep) window.IsoDiagram.measure = keep; }, src);   // keep the page's font measure: the fresh bundle resets it
    }
    const r = await p.evaluate(() => {
      const D = window.IsoDiagram, G = D.geo, L = window.LESSON_STAGE, out = [];
      const C0 = D.Connect, K0 = D.Link; let rec = [], hand = [], inC = 0;
      D.Connect = function (a, c, o) { inC++; try { const res = C0(a, c, o); const m = /data-cn="(\d+)"/.exec(res.svg); rec.push({ a, c, o: o || {}, pts: res.pts, cn: m && m[1] }); return res; } finally { inC--; } };
      D.Link = function (o) { if (!inC && o && o.from && o.to) hand.push(o); return K0.apply(this, arguments); };
      const box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-4000px;top:0;width:1000px;height:600px'; document.body.appendChild(box);
      const N = L.steps.length, seen = new Set();
      const add = (s, kind, msg) => { const k = s + kind + msg; if (seen.has(k)) return; seen.add(k); out.push(`s${s + 1} ${kind} ${msg}`); };
      const SIG = {}; Object.keys(G).forEach(k => { if (typeof G[k] !== 'function' || /^(box|dot|onGrid|snap|move|route|hull|pathAt|pathMid|under)$/.test(k)) return; try { const o = G[k](0, 0); if (o && typeof o === 'object' && o.x === 0) SIG[[o.a, o.t, o.r, o.hu, o.hv].join('|')] = SIG[[o.a, o.t, o.r, o.hu, o.hv].join('|')] || k; } catch (e) {} });
      const kind = o => SIG[[o.a, o.t, o.r, o.hu, o.hv].join('|')] || ('a' + o.a + 't' + o.t + (o.r != null ? 'r' + o.r : ''));
      const nm = o => kind(o) + '(' + Math.round(o.x) + ',' + Math.round(o.y) + ')';
      for (let s = 0; s < N; s++) {
        const nb = (L.beats && L.beats[s]) || 1;
        for (let bt = 0; bt < nb; bt++) {
          rec = []; hand = [];
          let sc; try { sc = L.scene(s, bt); } catch (e) { add(s, 'ERROR', e.message); continue; }
          if (sc.grid === false) continue;               // a flat step: not iso
          sc.viewBox = L.viewBox; D.Stage(box, sc);
          const svg = box.querySelector('svg'), vb = L.viewBox;
          rec.forEach(R => {
            [R.a, R.c].forEach(o => { if (!G.onGrid(o.x, o.y)) add(s, 'OFFGRID', nm(o)); });
            if (R.pts.length > 2) add(s, 'BEND', nm(R.a) + '->' + nm(R.c));
          });
          hand.forEach(h => {
            const dx = h.to[0] - h.from[0], dy = h.to[1] - h.from[1];
            if (Math.abs(dx) > 2 && Math.abs(Math.abs(dy / dx) - 0.5) > 0.03) add(s, 'HANDLINK', h.from.map(Math.round) + '->' + h.to.map(Math.round));
          });
          // arrow tips against the drawn objects
          const shapes = [...svg.querySelectorAll('.layer-ents path, .layer-ents polygon, .layer-ents rect, .layer-ents ellipse, .layer-ents circle')].filter(e => { const f = getComputedStyle(e).fill; if (!f || f === 'none' || getComputedStyle(e).fillOpacity === '0') return false; if (e.closest('[filter]')) return false; const op = e.getAttribute('opacity'); return !(op != null && +op < 0.5); });
          const S = svg.getScreenCTM();
          const inside = (x, y) => { const q = new DOMPoint(x, y).matrixTransform(S); return shapes.some(e => { const m = e.getScreenCTM(); if (!m) return false; const lp = new DOMPoint(q.x, q.y).matrixTransform(m.inverse()); try { return e.isPointInFill(lp); } catch (er) { return false; } }); };
          rec.forEach(R => {
            const h = R.o.heads || 'end'; if (h === 'none') return;
            const drawn = R.cn ? [...svg.querySelectorAll('[data-cn="' + R.cn + '"]')].flatMap(e => { const v = (e.getAttribute('d').match(/-?[\d.]+/g) || []).map(Number); const q = []; for (let i = 0; i + 1 < v.length; i += 2) q.push([v[i], v[i + 1]]); return q; }) : [];
            const fin = (T, B) => { let best = T, bd = 1e9; drawn.forEach(q => { const cr = Math.abs((q[0] - B[0]) * (T[1] - B[1]) - (q[1] - B[1]) * (T[0] - B[0])) / (Math.hypot(T[0] - B[0], T[1] - B[1]) || 1); const dd = Math.hypot(q[0] - T[0], q[1] - T[1]); if (cr < 0.5 && dd < bd && dd < 130) { bd = dd; best = q; } }); return best; };
            const ends = [[fin(R.pts[R.pts.length - 1], R.pts[R.pts.length - 2]), R.pts[R.pts.length - 2], R.c]]; if (h === 'both') ends.push([fin(R.pts[0], R.pts[1]), R.pts[1], R.a]);
            ends.forEach(([t, pr, o]) => {
              const d = Math.hypot(t[0] - pr[0], t[1] - pr[1]) || 1, ux = (t[0] - pr[0]) / d, uy = (t[1] - pr[1]) / d;
              if (inside(t[0] - ux * 2, t[1] - uy * 2)) add(s, 'HIDDEN', 'tip under an object at ' + nm(o));
              else if (!inside(t[0] + ux * 16, t[1] + uy * 16)) {
                let k = 16; while (k < 80 && !inside(t[0] + ux * k, t[1] + uy * k)) k += 2;
                add(s, 'GAP', (k >= 80 ? '80+' : k) + 'px to ' + nm(o));
              }
            });
          });
          // centring: everything drawn (objects, links, labels) against the viewBox
          const g = svg.querySelectorAll('.layer-ents, .layer-links, .layer-over'); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
          g.forEach(e => { const bb = e.getBBox(); if (!bb.width) return; x0 = Math.min(x0, bb.x); y0 = Math.min(y0, bb.y); x1 = Math.max(x1, bb.x + bb.width); y1 = Math.max(y1, bb.y + bb.height); });
          if (x1 > x0) {
            const lm = x0 - vb[0], rm = vb[0] + vb[2] - x1, tm = y0 - vb[1], bm = vb[1] + vb[3] - y1;
            if (Math.abs(lm - rm) > 56 && bt === nb - 1) add(s, 'OFFCENTRE-X', 'left ' + Math.round(lm) + ' right ' + Math.round(rm));
            if (Math.abs(tm - bm) > 42 && bt === nb - 1) add(s, 'OFFCENTRE-Y', 'top ' + Math.round(tm) + ' bottom ' + Math.round(bm));
          }
        }
      }
      D.Connect = C0; D.Link = K0; box.remove();
      return out;
    });
    console.log(l + ' ' + (r.length ? r.length + ' | ' + r.join(' ; ') : 'clean'));
  }
  await b.close();
})();

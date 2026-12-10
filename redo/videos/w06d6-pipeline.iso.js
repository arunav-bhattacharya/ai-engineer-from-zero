/* House 3D frames for "One turn through the new bot" (w06d6-pipeline).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', pain: 'All at once', line: 'An assembly line', turn: 'One turn', 'break': 'Where it breaks',
    name: 'One feature at a time', guard: 'Noise and cost', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -118 : -152), text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };
  function chat(text, tone, a, row) { return fade(Say({ x: 230, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 260 }), a); }
  var LX = -290, RX = 290, RY = 60, RX2 = 305;  // note columns, clear of every name pill

  // layouts (top-face centres on grid nodes)
  // P: the new bot. App hub: Customer -(-V, 8)-> App -(U, 8)-> LLM. Retrieval diamond: App -(-U, 7)-> Filter -(-V, 7)-> Search,
  // Search -(U, 7)-> Reranker -(V, 7)-> App (only with rerank on). The log book sits under the app.
  var PL = { cust: G.person(168, -56), app: G.app(56, 0), llm: G.model(168, 56), gate: G.gate(-42, -49), vdb: G.vdb(-140, 0),
    rr: G.funnel(-42, 49), log: G.ledger(56, 112), watch: G.stopwatch(294, 91) };
  var KP = { vdb: G.vdb(-224, -42), rr: G.funnel(0, -56), rw: G.model(224, -42), filt: G.gate(-224, 84), g1: G.gate(0, 84), g2: G.gate(224, 84) };
  var Y = { s1: G.chunker(-252, -70), s2: G.chunker(-140, -14), s3: G.chunker(-28, 42), meter: G.gauge(84, 98) };
  var T = { tbl: G.table(-140, 28, 3, 3), meter: G.gauge(196, 14) };

  // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it (in ents), over the ring
  function pipe(lt, o) {  // the new bot of layout P
    o = o || {}; var h = o.hi || {}, on = o.rr;
    var k = {
      ca: D.Connect(PL.cust, PL.app, { heads: 'both', variant: 'solid' }), al: D.Connect(PL.app, PL.llm, { heads: 'both', variant: 'solid' }),
      ag: D.Connect(PL.app, PL.gate, { heads: 'both', variant: 'solid' }), gv: D.Connect(PL.gate, PL.vdb, { heads: 'both', variant: 'solid' }),
      vr: D.Connect(PL.vdb, PL.rr, { variant: on ? 'solid' : 'off' }), ra: D.Connect(PL.rr, PL.app, { variant: on ? 'solid' : 'off' })
    };
    var ents = D.VectorDB({ x: PL.vdb.x, y: PL.vdb.y, highlight: h.vdb, hit: o.hit ? [o.hit] : null }) +
      D.Gate({ x: PL.gate.x, y: PL.gate.y, state: 'open', highlight: h.gate }) + k.ag.svg + k.gv.svg +
      D.Funnel({ x: PL.rr.x, y: PL.rr.y, in: on ? 7 : 5, out: o.out || 0, highlight: h.rr, dim: !on }) +
      D.App({ x: PL.app.x, y: PL.app.y, highlight: h.app }) +
      D.Ledger({ x: PL.log.x, y: PL.log.y, rows: o.rows == null ? 5 : o.rows, fresh: !!o.fresh, highlight: h.log }) +
      D.Model({ x: PL.llm.x, y: PL.llm.y, mat: o.mat || 'blue', highlight: h.llm, glow: h.llm }) +
      D.Person({ x: PL.cust.x, y: PL.cust.y, role: 'customer', face: 'left', highlight: h.cust });
    var over = name(PL.cust, 'Customer', 'user') + name(PL.app, 'Your app', 'server') + name(PL.llm, 'LLM', 'zap') +
      name(PL.gate, 'Filter by user', 'shield') + name(PL.vdb, 'Hybrid search', 'database') + name(PL.rr, 'Reranker', 'zap', on ? 'plain' : 'plain') +
      name(PL.log, 'Log', 'file');
    var links = Object.keys(k).map(function (x) { return x === 'ag' || x === 'gv' ? '' : k[x].svg; }).join('');  // gate links go in ents
    return { k: k, links: links, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E2) {
      var show = function (i) { return inA(lt, L[0] + i * .35); }, pass = function (i) { return lt >= L[1] + i * .45; };
      var ents = fade(D.VectorDB({ x: KP.vdb.x, y: KP.vdb.y }), show(0)) + fade(D.Funnel({ x: KP.rr.x, y: KP.rr.y }), show(1)) +
        fade(D.Model({ x: KP.rw.x, y: KP.rw.y }), show(2)) + fade(D.Gate({ x: KP.filt.x, y: KP.filt.y, state: 'open' }), show(5)) +
        fade(D.Gate({ x: KP.g1.x, y: KP.g1.y, state: 'closed' }), show(3)) + fade(D.Gate({ x: KP.g2.x, y: KP.g2.y, state: 'closed' }), show(4));
      var nm = function (o, i, text) { return fade(name(o, text, pass(i) ? 'check' : 'zap', pass(i) ? 'mint' : 'plain'), show(i)); };
      var over = nm(KP.vdb, 0, 'Hybrid search') + nm(KP.rr, 1, 'Reranker') + nm(KP.rw, 2, 'Rewrite') + nm(KP.filt, 5, 'Filter by user') +
        nm(KP.g1, 3, 'Gate 1') + nm(KP.g2, 4, 'Gate 2');
      over += rail('six pieces, each tested alone', 'sand', inA(lt, L[0]), 0);
      over += rail('If each piece works, does the whole bot work?', 'ink', inA(lt, L[2]), 2);
      return { links: '', ents: ents, packets: '', over: over };
    },
    pain: function (lt, L, E2) {
      var all = lt >= L[1];
      var p = pipe(lt, { rr: all, out: all ? 2 : 0, mat: all ? 'orange' : 'blue', hi: { vdb: !all, llm: all && lt < L[2] } });
      var over = p.over;
      over += pill(LX, -60, 'one piece, one demo: fine', 'mint', inA(lt, L[0]) * outA(lt, L[1]));
      over += rail('every piece on at once', 'sand', inA(lt, L[1]), 0);
      over += pill(RX2, RY, 'the answers get worse', 'danger', inA(lt, L[1] + 1));
      over += pill(LX, -60, 'the rewrite?', 'violet', inA(lt, L[2]));
      over += pill(LX, -26, 'the fusion?', 'violet', inA(lt, L[2] + .6));
      over += pill(LX, 8, 'the threshold?', 'violet', inA(lt, L[2] + 1.2));
      over += rail('Three changes at once: you cannot tell.', 'danger', inA(lt, L[3]), 2);
      var pk = loop(p.k.gv.pts, lt, L[0], L[1], 1.1, 'heavy', true);
      if (all) pk += loop(p.k.ca.pts, lt, L[1], 99, 1.4, 'req') + loop(p.k.ag.pts, lt, L[1] + .4, 99, 1.4, 'req') +
        loop(p.k.ra.pts, lt, L[1] + .8, 99, 1.4, 'heavy') + loop(p.k.al.pts, lt, L[1] + 1.1, 99, 1.4, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    line: function (lt, L, E2) {
      var a = D.Connect(Y.s1, Y.s2, { variant: 'solid' }), b = D.Connect(Y.s2, Y.s3, { variant: 'solid' }), c = D.Connect(Y.s3, Y.meter, { variant: 'solid' });
      var ok = function (i) { return lt >= L[1] + i * .5; }, run = lt >= L[2];
      var ents = D.Chunker({ x: Y.s1.x, y: Y.s1.y, highlight: ok(0) && !ok(1) }) + D.Chunker({ x: Y.s2.x, y: Y.s2.y, highlight: ok(1) && !ok(2) }) +
        D.Chunker({ x: Y.s3.x, y: Y.s3.y, highlight: ok(2) && lt < L[2] }) + D.Gauge({ x: Y.meter.x, y: Y.meter.y, value: run ? .3 + .4 * cl((lt - L[2]) / 3) : .05, highlight: run });
      var st = function (o, i) { return name(o, 'Station ' + (i + 1), ok(i) ? 'check' : 'zap', ok(i) ? 'mint' : 'plain'); };
      var over = st(Y.s1, 0) + st(Y.s2, 1) + st(Y.s3, 2) + name(Y.meter, 'Counter at the exit', 'eye', run ? 'mint' : 'plain');
      over += rail('An assembly line', 'ink', inA(lt, L[0]), 0);
      over += pill(220, -40, 'stations = the pieces of your bot', 'sand', inA(lt, L[3]));
      over += pill(220, -6, 'counter = a number that you measure', 'violet', inA(lt, L[3] + 1.4));
      var pk = loop(a.pts, lt, L[2], 99, 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[2] + .5, 99, 1.1, 'msg', false, 'rect') +
        loop(c.pts, lt, L[2] + 1, 99, 1.1, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    turn: function (lt, L, E2) {
      var on = lt >= L[4], hi = {};
      if (lt < L[1]) hi.cust = true; else if (lt < L[2]) hi.llm = true; else if (lt < L[3]) { hi.gate = lt < L[2] + 1.5; hi.vdb = lt >= L[2] + 1.5; }
      else if (lt < L[4]) hi.app = true; else if (lt < L[5]) hi.rr = true; else { hi.llm = true; hi.log = lt >= L[5] + 2; }
      var p = pipe(lt, { rr: on, out: lt >= L[4] + 1.6 ? 2 : 0, hi: hi, rows: lt >= L[5] + 2 ? 6 : 5, fresh: lt >= L[5] + 2, hit: hi.vdb ? '#9fd28f' : null });
      var over = p.over;
      over += chat('and on weekends?', 'ask', inA(lt, L[0]));
      over += rail('search: "Do payments made on weekends post the same day?"', 'mint', inA(lt, L[1] + .8), 0);
      over += pill(LX, -60, 'only chunks this user can read', 'sand', inA(lt, L[2]));
      over += rail('gate 1: nothing close? refuse', 'violet', inA(lt, L[3]), 1);
      over += pill(LX, 110, 'rerank on: 20 in, best 4 out', 'mint', inA(lt, L[4]));
      over += pill(RX, 140, 'cited ids, then gate 2', 'mint', inA(lt, L[5]));
      var pk = ride(p.k.ca.pts, lt, L[0] + .3, .9, 'req') +
        ride(p.k.al.pts, lt, L[1] + .1, .8, 'msg', false, 'rect') + ride(p.k.al.pts, lt, L[1] + 1, .8, 'back', true) +
        ride(p.k.ag.pts, lt, L[2] + .1, .8, 'req') + ride(p.k.gv.pts, lt, L[2] + .9, .8, 'req') + ride(p.k.gv.pts, lt, L[2] + 1.8, .8, 'heavy', true) +
        ride(p.k.ag.pts, lt, L[2] + 2.6, .8, 'heavy', true) +
        ride(p.k.vr.pts, lt, L[4] + .2, .9, 'heavy') + ride(p.k.ra.pts, lt, L[4] + 1.3, .9, 'heavy') +
        ride(p.k.al.pts, lt, L[5] + .1, .8, 'msg', false, 'rect') + ride(p.k.al.pts, lt, L[5] + 1, .8, 'back', true) + ride(p.k.ca.pts, lt, L[5] + 1.9, .9, 'back', true);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    'break': function (lt, L, E2) {
      var bad = lt >= L[2], hi = { llm: lt >= L[2] && lt < L[3], vdb: lt >= L[4] && lt < L[5] };
      var p = pipe(lt, { hi: hi, hit: lt >= L[4] ? '#e8a39a' : null });
      var over = p.over;
      over += rail('Where the picture breaks', 'ink', inA(lt, L[0]) * outA(lt, L[2]), 0);
      over += pill(LX + 20, -60, 'a station changes the next input', 'sand', inA(lt, L[1]) * outA(lt, L[2]));
      over += chat('and on weekends?', 'ask', inA(lt, L[2]));
      over += rail('search: "How do I close my account on weekends?"', 'danger', inA(lt, L[2] + 1.2), 0);
      over += rail('Which station shows the error first?', 'ink', inA(lt, L[3]) * outA(lt, L[4]), 2);
      over += pill(LX, -60, 'good chunks, wrong question', 'danger', inA(lt, L[4]));
      over += rail('A bad rewrite changes what search sees.', 'mint', inA(lt, L[5]), 2);
      var pk = ride(p.k.ca.pts, lt, L[2] + .2, .9, 'req') + ride(p.k.al.pts, lt, L[2] + 1, .8, 'msg', false, 'rect') +
        (bad ? loop(p.k.ag.pts, lt, L[4], 99, 1.2, 'poison') + loop(p.k.gv.pts, lt, L[4] + .6, 99, 1.2, 'poison') : '');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    name: function (lt, L, E2) {
      var ents = D.Table({ x: T.tbl.x, y: T.tbl.y, rows: 3, cols: 3, highlight: lt >= L[1] && lt < L[3], hl: lt >= L[2] && lt < L[3] ? [Math.floor((lt - L[2]) / .8) % 3] : [] }) +
        D.Gauge({ x: T.meter.x, y: T.meter.y, value: .6, highlight: lt >= L[1] });
      var over = name(T.tbl, 'compare.py', 'file') + name(T.meter, 'Counter at the exit', 'eye', lt >= L[1] ? 'mint' : 'plain');
      over += pill(-140, -44, 'hit rate at 4 · MRR', 'sand', inA(lt, L[1]));
      over += pill(20, -10, 'v1 vector', 'plain', inA(lt, L[1] + .5));
      over += pill(20, 24, 'v2 hybrid', 'plain', inA(lt, L[1] + .9));
      over += pill(20, 58, 'v2 rerank', 'plain', inA(lt, L[1] + 1.3));
      over += pill(-140, 140, 'same questions, after each change', 'violet', inA(lt, L[2]));
      over += pill(160, 140, 'moved the numbers: keep it', 'mint', inA(lt, L[3]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L, E2) {
      var p = pipe(lt, { rr: true, out: 2, hi: { vdb: lt < L[2] } });
      var ents = p.ents + (lt >= L[2] ? D.Stopwatch({ x: PL.watch.x, y: PL.watch.y, value: cl((lt - L[2]) / 4) * .6 + .1, highlight: true }) : '');
      var over = p.over + (lt >= L[2] ? fade(name(PL.watch, 'seconds', 'clock', 'mint'), inA(lt, L[2])) : '');
      over += pill(LX, -60, 'six questions: a smoke test', 'sand', inA(lt, L[0]));
      over += pill(LX, -26, 'one question can be noise', 'danger', inA(lt, L[1]));
      over += pill(LX, 8, 'read every miss', 'mint', inA(lt, L[1] + 1.2));
      over += rail('A slow step can cost more than a small gain.', 'violet', inA(lt, L[2] + 1.4), 2);
      var pk = loop(p.k.ca.pts, lt, 0, 99, 1.4, 'req') + loop(p.k.ra.pts, lt, .7, 99, 1.4, 'heavy');
      return { links: p.links, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var p = pipe(lt, { rr: true, out: 2, hi: { log: lt >= L[3] }, rows: lt >= L[3] ? 6 : 5, fresh: lt >= L[3] });
      var over = p.over;
      over += rail('If each piece works, does the whole bot work?', 'ink', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('Only a run of the whole line can tell you.', 'mint', inA(lt, L[1]), 2);
      over += pill(LX, -60, 'one feature at a time', 'mint', inA(lt, L[2]));
      over += pill(LX, -26, 'measure after each', 'mint', inA(lt, L[2] + 1));
      over += pill(RX, 140, 'the log: why a number moved', 'violet', inA(lt, L[3]));
      over += pill(RX, 174, 'next: two numbers and the log', 'plain', inA(lt, L[4]));
      var c = 2.6, ph = function (k) { return L[1] + k * .45; };
      var pk = loop(p.k.ca.pts, lt, ph(0), 99, c, 'req') + loop(p.k.ag.pts, lt, ph(1), 99, c, 'req') + loop(p.k.gv.pts, lt, ph(2), 99, c, 'heavy', true) +
        loop(p.k.ra.pts, lt, ph(3), 99, c, 'heavy') + loop(p.k.al.pts, lt, ph(4), 99, c, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E2 = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E2);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[0]) / .4).toFixed(3) + '">One feature at a time</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

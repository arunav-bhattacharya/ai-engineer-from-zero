/* House 3D frames for "One bit per number, and a second look" (w05d8-rescore).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A vector is a one-row table of numbers; the gate keeps only the sign. The top ten is a 10-row table with a green or red mark per row. The analogy is a parts store: thumbnails at the front desk (Docs), exact measurements in the back room (Shelf). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Keep only the sign', hamming: 'Count the bits that differ', break: 'Recall falls to 0.422', wish: 'A filter, not a judge', store: 'A parts store with two catalogs', steps: 'The rescore in three steps', result: 'Recall back to 0.881', guard: 'Keep the full vectors', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }


  var TOP4 = ['ok', 'bad', 'bad', 'ok', 'bad', 'ok', 'bad', 'bad', 'ok', 'bad'], TOP9 = ['ok', 'ok', 'ok', 'bad', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok'];
  // one float32 vector -(U)-> keep the sign -(V)-> the bits
  var Ak = { vec: G.table(-252, -14, 1, 8), gate: G.gate(-112, 56), bits: G.table(28, -14, 1, 8) };
  // two bit vectors -(U, V)-> XOR and a bit count -(V)-> the time
  var Hm = { a: G.table(-252, -14, 1, 8), b: G.table(-252, 126, 1, 8), chip: G.model(-112, 56), clock: G.stopwatch(28, -14) };
  // a question -(U)-> the binary index -(V)-> the top ten
  var Bk = { q: G.person(-252, -14), vdb: G.vdb(-112, 56), top: G.table(28, -14, 10, 2) };
  // the bits -(U)-> a short list -(V)-> the judge
  var Ws = { vdb: G.vdb(-252, -14), fun: G.funnel(-112, 56), judge: G.scales(28, -14) };
  // the clerk -(U)-> the thumbnails -(V)-> the back room
  var St = { clerk: G.person(-252, -14), thumbs: G.docs(-112, 56), back: G.shelf(28, -14) };
  // the bits -(U)-> oversample -(V)-> rank again; the full vectors on disk -(U)-> rank again
  var Rs = { vdb: G.vdb(-252, -14), fun: G.funnel(-112, 56), pod: G.podium(28, -14), disk: G.shelf(-112, -84) };
  // two top-ten tables side by side along V (each is long along U): long vectors and short vectors
  var Gd = { big: G.table(-266, 49, 10, 2), small: G.table(-126, -21, 10, 2), disk: G.shelf(28, 56) };

  function rescore(lt, L, E, hot) {
    var a = D.Connect(Rs.vdb, Rs.fun, {}), b = D.Connect(Rs.fun, Rs.pod, {}), c = D.Connect(Rs.disk, Rs.pod, {});
    var ents = D.VectorDB({ x: Rs.vdb.x, y: Rs.vdb.y, highlight: hot === 0 }) + D.Funnel({ x: Rs.fun.x, y: Rs.fun.y, in: 9, out: 3, highlight: hot === 1 }) +
      D.Shelf({ x: Rs.disk.x, y: Rs.disk.y, highlight: hot === 2 }) + D.Podium({ x: Rs.pod.x, y: Rs.pod.y, highlight: hot === 3 });
    var over = name(Rs.vdb, 'Bits in RAM', 'database') + name(Rs.fun, 'Oversample: 3 × k') + name(Rs.disk, 'Full vectors, disk', 'file') + name(Rs.pod, 'Rank again: top k');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1.2, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, on = inA(lt, f(0, .5));
      var a = D.Connect(Ak.vec, Ak.gate, {}), b = D.Connect(Ak.gate, Ak.bits, {});
      var ents = D.Table({ x: Ak.vec.x, y: Ak.vec.y, rows: 1, cols: 8, header: false, hl: [0] }) + D.Gate({ x: Ak.gate.x, y: Ak.gate.y, state: 'open', highlight: lt < L[1] }) +
        fade(D.Table({ x: Ak.bits.x, y: Ak.bits.y, rows: 1, cols: 8, header: false, highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * on);
      var over = name(Ak.vec, 'float32: 3,072 bytes') + name(Ak.gate, 'Keep the sign') + fade(name(Ak.bits, 'Bits: 96 bytes'), .3 + .7 * on);
      over += col(0, 'after int8: 4× smaller', 'plain', inA(lt, f(0, .1)));
      over += col(1, 'now: one bit a number', 'violet', inA(lt, f(0, .6)));
      over += col(3, 'above 0: 1, else 0', 'sand', inA(lt, f(1, .5)));
      over += col(5, '768 numbers → 96 bytes', 'violet', inA(lt, f(2, .3)));
      over += col(6, '32× smaller', 'mint', inA(lt, f(2, .5)), 'check');
      over += col(7, 'the sign keeps direction', 'plain', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    hamming: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Hm.a, Hm.chip, {}), b = D.Connect(Hm.b, Hm.chip, {}), c = D.Connect(Hm.chip, Hm.clock, {});
      var ents = D.Table({ x: Hm.a.x, y: Hm.a.y, rows: 1, cols: 8, header: false }) + D.Table({ x: Hm.b.x, y: Hm.b.y, rows: 1, cols: 8, header: false }) +
        D.Model({ x: Hm.chip.x, y: Hm.chip.y, label: 'XOR', highlight: lt >= L[1] }) + D.Stopwatch({ x: Hm.clock.x, y: Hm.clock.y, value: .12, highlight: lt >= f(1, .6) });
      var over = name(Hm.a, '[1 0 1 0 1 1 0 1]') + name(Hm.b, '[1 0 0 0 1 0 0 1]') + name(Hm.chip, 'XOR, then a bit count', null, 'plain', 48) + name(Hm.clock, 'Fast on a CPU');
      over += col(0, 'count the bits that differ', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'Hamming distance: 2', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'two fast operations', 'plain', inA(lt, f(1, .3)));
      over += col(4, 'Qdrant: up to 40× faster', 'mint', inA(lt, f(1, .7)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .6, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1.1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    break: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, shown = lt >= f(0, .55);
      var a = D.Connect(Bk.q, Bk.vdb, {}), b = D.Connect(Bk.vdb, Bk.top, {});
      var ents = D.Person({ x: Bk.q.x, y: Bk.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Bk.vdb.x, y: Bk.vdb.y, highlight: lt < f(0, .55) }) +
        D.Table({ x: Bk.top.x, y: Bk.top.y, rows: 10, cols: 2, status: shown ? TOP4 : [], highlight: shown && lt < L[2] });
      var over = name(Bk.q, 'A question', 'user') + name(Bk.vdb, 'Binary index', 'database') + name(Bk.top, 'Its top ten', null, 'plain', 34);
      over += col(0, 'I expected a fair recall', 'plain', inA(lt, f(0, .25)));
      over += col(1, 'recall@10: 0.422', 'danger', inA(lt, f(0, .6)));
      over += col(3, 'over half the top 10: gone', 'danger', inA(lt, f(1, .3)));
      over += col(5, '0.9 and 0.01: both a 1', 'sand', inA(lt, f(2, .35)));
      over += col(6, 'close neighbors swap', 'sand', inA(lt, f(2, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .9, 99, 1.3, 'poison', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    wish: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, judge = lt >= L[1];
      var a = D.Connect(Ws.vdb, Ws.fun, {}), b = D.Connect(Ws.fun, Ws.judge, { variant: judge ? undefined : 'dashed' });
      var ents = D.VectorDB({ x: Ws.vdb.x, y: Ws.vdb.y }) + D.Funnel({ x: Ws.fun.x, y: Ws.fun.y, in: 9, out: 3, highlight: lt < L[1] }) +
        fade(D.Scales({ x: Ws.judge.x, y: Ws.judge.y, tilt: -1, left: 'blue', right: 'green', highlight: judge }), .3 + .7 * inA(lt, L[1]));
      var over = name(Ws.vdb, 'The bits', 'database') + name(Ws.fun, 'Candidates') + fade(name(Ws.judge, 'Full vectors judge'), .3 + .7 * inA(lt, L[1]));
      over += col(0, 'binary codes: no good?', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'a poor final judge', 'danger', inA(lt, f(0, .55)));
      over += col(2, 'a good first filter', 'mint', inA(lt, f(0, .8)), 'check');
      over += col(4, 'bits find the candidates', 'sand', inA(lt, f(1, .2)));
      over += col(5, 'full vectors pick winners', 'sand', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (judge ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'mine', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    store: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(2, .2);
      var a = D.Connect(St.clerk, St.thumbs, {}), b = D.Connect(St.thumbs, St.back, { variant: lt >= L[1] ? undefined : 'dashed' });
      var ents = D.Person({ x: St.clerk.x, y: St.clerk.y, role: 'person', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        D.Docs({ x: St.thumbs.x, y: St.thumbs.y, count: 30, highlight: lt < L[1] }) + D.Shelf({ x: St.back.x, y: St.back.y, highlight: lt >= f(1, .5) && lt < L[2] });
      var over = name(St.clerk, map ? 'Clerk: the search' : 'A clerk', 'user') + name(St.thumbs, map ? 'Thumbnails: codes, RAM' : 'Thumbnails, front desk') +
        name(St.back, map ? 'Back room: disk' : 'Exact sizes, back room');
      over += col(0, 'two catalogs', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'scan thumbnails: 30 parts', 'sand', inA(lt, f(1, .3)));
      over += col(2, 'check only those 30', 'sand', inA(lt, f(1, .7)));
      over += col(4, 'thumbnails: small codes', 'violet', inA(lt, f(2, .3)));
      over += col(5, 'back room: full vectors', 'violet', inA(lt, f(2, .55)));
      over += col(6, 'second look: the rescore', 'violet', inA(lt, f(2, .8)));
      over += col(8, 'a code hides its loss', 'danger', inA(lt, f(3, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (lt >= L[1] ? loop(b.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    steps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hot = lt < f(0, .4) ? 0 : lt < f(1, .4) ? 1 : lt < L[2] ? 2 : 3, r = rescore(lt, L, E, hot);
      r.over += col(0, 'step 1: search the bits', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'take 3 × k candidates', 'sand', inA(lt, f(0, .75)));
      r.over += col(2, 'the name: oversampling', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'step 2: read full float32', 'sand', inA(lt, f(1, .6)));
      r.over += col(6, 'step 3: rank again, top k', 'sand', inA(lt, f(2, .3)));
      return r;
    },

    result: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fixed = lt >= f(0, .55);
      var a = D.Connect(Bk.q, Bk.vdb, {}), b = D.Connect(Bk.vdb, Bk.top, {});
      var ents = D.Person({ x: Bk.q.x, y: Bk.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Bk.vdb.x, y: Bk.vdb.y }) +
        D.Table({ x: Bk.top.x, y: Bk.top.y, rows: 10, cols: 2, status: fixed ? TOP9 : TOP4, highlight: fixed && lt < L[1] });
      var over = name(Bk.q, 'A question', 'user') + name(Bk.vdb, 'Bits, then a rescore', 'database') + name(Bk.top, 'Its top ten', null, 'plain', 34);
      over += col(0, 'recall: 0.422 → 0.881', 'mint', inA(lt, f(0, .55)), 'check');
      over += col(2, 'Hugging Face, real data', 'plain', inA(lt, f(1, .2)), 'file');
      over += col(3, 'no rescore: about 92.5%', 'sand', inA(lt, f(1, .5)));
      over += col(4, 'rescore: about 96%', 'mint', inA(lt, f(1, .8)), 'check');
      over += col(6, 'pgvector: binary_quantize', 'plain', inA(lt, f(2, .4)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .9, 99, 1.3, fixed ? 'mine' : 'poison', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var BIG = ['ok', 'ok', 'bad', 'ok', 'ok', 'ok', 'bad', 'ok', 'ok', 'bad'], SMALL = ['ok', 'bad', 'ok', 'bad', 'bad', 'ok', 'bad', 'ok', 'ok', 'bad'];
      var ents = D.Shelf({ x: Gd.disk.x, y: Gd.disk.y, highlight: lt < L[1] }) +
        fade(D.Table({ x: Gd.big.x, y: Gd.big.y, rows: 10, cols: 2, status: BIG, highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * inA(lt, L[1])) +
        fade(D.Table({ x: Gd.small.x, y: Gd.small.y, rows: 10, cols: 2, status: SMALL, highlight: lt >= L[2] }), .3 + .7 * inA(lt, L[2]));
      var over = name(Gd.disk, 'Keep the full vectors', 'file') + fade(name(Gd.big, '3,072 numbers'), .3 + .7 * inA(lt, L[1])) +
        fade(name(Gd.small, '512 numbers'), .3 + .7 * inA(lt, L[2]));
      over += col(0, 'small codes find', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'full vectors rank', 'violet', inA(lt, f(0, .45)));
      over += col(2, 'RAM short? full ones on disk', 'plain', inA(lt, f(0, .8)));
      over += col(4, 'Qdrant test, no rescore', 'plain', inA(lt, f(1, .2)), 'file');
      over += col(5, '3,072 numbers: 76 to 77% kept', 'mint', inA(lt, f(1, .6)));
      over += col(6, '512 numbers: 53 to 55% kept', 'danger', inA(lt, f(2, .3)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, r = rescore(lt, L, E, lt < L[1] ? 3 : 2);
      r.over += col(0, 'bits alone: over half lost', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'a rescore gets it back', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'keep the full vectors', 'sand', inA(lt, f(1, .1)));
      r.over += col(4, 'measure recall@10', 'sand', inA(lt, f(1, .35)));
      r.over += col(6, 'next: codes that learn', 'plain', inA(lt, f(1, .7)));
      return r;
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

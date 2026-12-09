/* House 3D frames for "Add, normalize, then widen: where the numbers live" (w02d9-params).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   One layer is a stack of two slabs, attention over the feed-forward network. The residual pattern is a parallelogram: the input runs straight along V to the sum, and the branch runs norm, work, then back. Reviewers stand in a row along V and pass the document on; the attention mask (PairGrid) marks where the picture breaks. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Where do the numbers sit?', pattern: 'Norm, work, add back', doc: 'One document, 32 reviewers', norm: 'RMS norm, before each half', ffn: 'Widen, gate, narrow', count: 'Count the numbers', tiny: 'The tiny block', total: 'Add up the model', moral: 'The moral' };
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


  // one layer: two slabs, names on the right
  var Ly = { x: -168, y: -42 };
  function layer(names, hot) {
    return D.Stack({ x: Ly.x, y: Ly.y, hu: 48, hv: 48, t: 14, gap: 34, hot: hot, layers: [{ name: names[0], mat: 'blue' }, { name: names[1], mat: 'green' }] });
  }
  // the input -(V)-> the sum; the input -(U)-> the norm -(V)-> the work -(-U)-> the sum
  var Rs = { inp: G.table(-280, 14, 3, 4), norm: G.gauge(-182, 63), work: G.model(14, -35), out: G.table(-84, -84, 3, 4) };
  // the document -(V)-> reviewer 1 -(V)-> reviewer 2 -(V)-> reviewer 32; the attention mask to the side
  var Dc = { doc: G.docs(-322, 133), r1: G.person(-210, 77), r2: G.person(-98, 21), r3: G.person(14, -35), pg: G.pairGrid(98, 105, 4, 12) };
  // one vector -(U)-> the norm -(V)-> the result; the learned scale -(U)-> the result
  var Nm = { vec: G.table(-252, -28, 1, 6), g: G.gauge(-140, 28), sc: G.table(-140, -84, 1, 6), out: G.table(-28, -28, 1, 6) };
  // one token -(V)-> the up projection, -(U)-> the gate (its arm points along U, away from both links); both -> their product -(V)-> back to 4,096
  var Ff = { inp: G.table(-322, 35, 1, 4), gate: G.gate(-182, 105), up: G.table(-182, -35, 1, 6), prod: G.table(-42, 35, 1, 6), out: G.table(98, -35, 1, 4) };
  // the tiny block -(U)-> the scales
  var Tn = { blk: G.model(-252, -42), sc: G.scales(-112, 28) };
  // embeddings -(V)-> 32 layers -(V)-> the output head; the receipt to the side
  var Tt = { emb: G.table(-294, 77, 3, 6), lay: G.container(-168, 14), head: G.table(-42, -49, 3, 6), rc: G.receipt(70, 63) };
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 34), text: text, tone: tone || 'plain' }); }

  function resid(lt, o) {
    var s = D.Connect(Rs.inp, Rs.out, {}), a = D.Connect(Rs.inp, Rs.norm, {}), b = D.Connect(Rs.norm, Rs.work, {}), c = D.Connect(Rs.work, Rs.out, {});
    var ents = D.Table({ x: Rs.inp.x, y: Rs.inp.y, rows: 3, cols: 4, header: false }) +
      D.Gauge({ x: Rs.norm.x, y: Rs.norm.y, value: .4, highlight: o.litN }) +
      D.Model({ x: Rs.work.x, y: Rs.work.y, label: 'work', highlight: o.litW }) +
      D.Table({ x: Rs.out.x, y: Rs.out.y, rows: 3, cols: 4, header: false, highlight: o.litO });
    var over = name(Rs.inp, 'x: the input') + name(Rs.norm, 'Norm', null, o.litN ? 'violet' : 'plain') + name(Rs.work, 'The work') + name(Rs.out, 'x + the change', null, 'plain', -40);
    var m = G.pathMid(s.pts);
    over += fade(P({ x: m[0] - 20, y: m[1] - 26, text: 'The add', tone: 'violet' }), o.add || 0);
    var t0 = o.t0 || .4;
    var pk = loop(s.pts, lt, t0, 99, 2.2, 'msg', false, 'rect') + loop(a.pts, lt, t0, 99, 1, 'msg', false, 'rect') +
      loop(b.pts, lt, t0 + .5, 99, 1.6, 'msg', false, 'rect') + loop(c.pts, lt, t0 + 1.2, 99, 1, 'mine', false, 'rect');
    return { links: s.svg + a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = layer(['Attention', 'Feed-forward network'], lt >= f(0, .45) && lt < f(0, .75) ? 0 : lt >= f(0, .75) && lt < L[1] ? 1 : null);
      var over = pill(Ly.x, 100, 'One of 32 layers', 'plain', inA(lt, f(1, .75)));
      over += col(0, 'the split is fixed', 'mint', inA(lt, f(0, .15)), 'check');
      over += col(1, 'two halves in each block', 'sand', inA(lt, f(0, .55)));
      over += col(3, 'attention: the famous name', 'violet', inA(lt, f(1, .1)));
      over += col(4, 'it gets most of the talks', 'plain', inA(lt, f(1, .35)));
      over += col(6, 'count: tiny block and Llama', 'sand', inA(lt, f(1, .7)), 'file');
      return { links: '', ents: ents, packets: '', over: over };
    },

    pattern: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = resid(lt, { litN: lt >= f(1, .5), litW: lt >= f(0, .4) && lt < f(0, .7), litO: lt >= f(0, .7) && lt < L[1], add: inA(lt, f(1, .2)), t0: .5 });
      r.over += col(0, 'normalize the input', 'sand', inA(lt, f(0, .2)));
      r.over += col(1, 'do the work', 'sand', inA(lt, f(0, .45)));
      r.over += col(2, 'add it back to the input', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(4, 'idea 1: the add', 'violet', inA(lt, f(1, .2)));
      r.over += col(5, 'idea 2: the norm', 'violet', inA(lt, f(1, .5)));
      return r;
    },

    doc: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .3), brk = inA(lt, f(3, .2));
      var a = D.Connect(Dc.doc, Dc.r1, {}), b = D.Connect(Dc.r1, Dc.r2, {}), c = D.Connect(Dc.r2, Dc.r3, {});
      var ents = D.Docs({ x: Dc.doc.x, y: Dc.doc.y, highlight: lt >= L[3] }) +
        D.Person({ x: Dc.r1.x, y: Dc.r1.y, role: 'teacher', face: 'right' }) + D.Person({ x: Dc.r2.x, y: Dc.r2.y, role: 'engineer', face: 'right', highlight: lt >= f(1, .3) && lt < L[2] }) +
        D.Person({ x: Dc.r3.x, y: Dc.r3.y, role: 'student', face: 'right' }) +
        fade(D.PairGrid({ x: Dc.pg.x, y: Dc.pg.y, n: 4, c: 12, mask: true, highlight: true }), brk);
      var over = name(Dc.doc, 'The document') + name(Dc.r1, map ? 'Layer 1' : 'Reviewer 1') + name(Dc.r2, map ? 'Layer 2' : 'Reviewer 2') + name(Dc.r3, map ? 'Layer 32' : 'Reviewer 32');
      var ma = G.pathMid(b.pts), mb = G.pathMid(c.pts), ed = inA(lt, f(1, .5));
      over += fade(P({ x: ma[0] - 30, y: ma[1] - 26, text: '+ change', tone: 'violet' }), ed) + fade(P({ x: mb[0] - 30, y: mb[1] - 26, text: '+ change', tone: 'violet' }), ed);
      over += fade(name(Dc.pg, 'Attention: earlier tokens only', null, 'danger'), brk);
      var A = win(lt, f(0, .1), L[2]);
      over += col(0, '32 reviewers, one document', 'sand', A * inA(lt, f(0, .1)));
      over += col(1, 'each adds a few changes', 'plain', A * inA(lt, f(0, .45)));
      over += col(2, 'nobody deletes the text', 'mint', A * inA(lt, f(0, .8)), 'check');
      over += col(4, 'reviewer: a layer', 'violet', A * inA(lt, f(1, .3)));
      over += col(5, 'edit: the change it adds', 'violet', A * inA(lt, f(1, .55)));
      over += col(6, 'the add: residual connection', 'violet', A * inA(lt, f(1, .8)));
      over += col(0, 'the input reaches layer 32', 'mint', inA(lt, f(2, .25)), 'check');
      over += col(1, 'gradients flow back too', 'mint', inA(lt, f(2, .6)), 'check');
      over += col(3, 'a reviewer reads it all', 'sand', inA(lt, f(3, .3)));
      over += col(4, 'a token reads only earlier', 'danger', inA(lt, f(3, .6)));
      var back = lt >= f(2, .55) && lt < L[3];
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1.4, 99, 1.3, 'msg', false, 'rect');
      if (back) pk += loop(c.pts, lt, f(2, .55), L[3], 1.3, 'back', true) + loop(b.pts, lt, f(2, .55) + .7, L[3], 1.3, 'back', true);
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    norm: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Nm.vec, Nm.g, {}), b = D.Connect(Nm.g, Nm.out, {}), c = D.Connect(Nm.sc, Nm.out, {});
      var sc = inA(lt, f(1, .6));
      var ents = D.Table({ x: Nm.vec.x, y: Nm.vec.y, rows: 1, cols: 6, header: false, hl: lt < f(0, .6) ? [0] : [] }) +
        D.Gauge({ x: Nm.g.x, y: Nm.g.y, value: .88 - .46 * ease((lt - f(0, .4)) / 1.4), highlight: lt >= f(1, .1) && lt < f(1, .6) }) +
        fade(D.Table({ x: Nm.sc.x, y: Nm.sc.y, rows: 1, cols: 6, header: false, hl: [0] }), sc) +
        D.Table({ x: Nm.out.x, y: Nm.out.y, rows: 1, cols: 6, header: false, highlight: lt >= f(0, .7) && lt < L[1] });
      var over = name(Nm.vec, 'One token vector') + name(Nm.g, 'Divide by the RMS') + fade(name(Nm.sc, 'A learned scale'), sc) + name(Nm.out, 'A stable range');
      over += col(0, 'keeps numbers in a range', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(2, 'Llama: RMS norm', 'sand', inA(lt, f(1, .1)), 'file');
      over += col(3, 'divide by root mean square', 'plain', inA(lt, f(1, .35)));
      over += col(4, 'times a learned scale', 'plain', inA(lt, f(1, .7)));
      over += col(6, 'original: after the add', 'sand', inA(lt, f(2, .2)));
      over += col(7, 'now: before each half', 'mint', inA(lt, f(2, .55)), 'check');
      over += col(8, 'pre-norm: more stable', 'mint', inA(lt, f(2, .85)));
      var pk = loop(a.pts, lt, .4, 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, 1.1, 99, 1.2, 'mine', false, 'rect');
      if (sc > 0) pk += loop(c.pts, lt, f(1, .65), 99, 1.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg + fade(c.svg, sc), ents: ents, packets: pk, over: over };
    },

    ffn: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = inA(lt, L[1]), dn = inA(lt, f(2, .6));
      var a = D.Connect(Ff.inp, Ff.gate, {}), b = D.Connect(Ff.inp, Ff.up, {}), c = D.Connect(Ff.gate, Ff.prod, {}), d = D.Connect(Ff.up, Ff.prod, {}), e = D.Connect(Ff.prod, Ff.out, {});
      var open = lt >= L[2] ? Math.floor((lt - L[2]) / 1.1) % 2 === 0 : true;
      var ents = D.Table({ x: Ff.inp.x, y: Ff.inp.y, rows: 1, cols: 4, header: false, highlight: lt < L[1] }) +
        fade(D.Gate({ x: Ff.gate.x, y: Ff.gate.y, state: open ? 'open' : 'closed', highlight: lt >= L[2] && lt < f(2, .6) }), two) +
        fade(D.Table({ x: Ff.up.x, y: Ff.up.y, rows: 1, cols: 6, header: false, hl: [0] }), two) +
        fade(D.Table({ x: Ff.prod.x, y: Ff.prod.y, rows: 1, cols: 6, header: false }), inA(lt, f(2, .3))) +
        fade(D.Table({ x: Ff.out.x, y: Ff.out.y, rows: 1, cols: 4, header: false, highlight: dn > 0 }), dn);
      var over = name(Ff.inp, 'One token: 4,096') + fade(name(Ff.gate, 'Gate: 14,336') + name(Ff.up, 'Up: 14,336'), two) +
        fade(name(Ff.prod, 'Gate times up'), inA(lt, f(2, .3))) + fade(name(Ff.out, 'Back to 4,096'), dn);
      var me = G.pathMid(e.pts);
      over += fade(P({ x: me[0] - 24, y: me[1] - 26, text: 'Down', tone: 'violet' }), dn);
      over += col(0, 'each token alone', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'Llama: SwiGLU', 'sand', inA(lt, f(0, .7)), 'file');
      over += col(3, '4,096 to 14,336', 'violet', inA(lt, f(1, .3)));
      over += col(4, 'two: a gate, an up', 'plain', inA(lt, f(1, .65)));
      over += col(6, 'gate: smooth on and off', 'sand', inA(lt, f(2, .15)));
      over += col(7, 'a third: back to 4,096', 'mint', inA(lt, f(2, .65)), 'check');
      var pk = loop(a.pts, lt, L[1] + .2, 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .2, 99, 1.2, 'msg', false, 'rect');
      if (lt >= f(2, .3)) pk += loop(c.pts, lt, f(2, .3), 99, 1.2, open ? 'msg' : 'poison', false, 'rect') + loop(d.pts, lt, f(2, .3), 99, 1.2, 'msg', false, 'rect');
      if (dn > 0) pk += loop(e.pts, lt, f(2, .65), 99, 1.2, 'mine', false, 'rect');
      return { links: fade(a.svg + b.svg, two) + fade(c.svg + d.svg, inA(lt, f(2, .3))) + fade(e.svg, dn), ents: ents, packets: pk, over: over };
    },

    count: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, grow = ease((lt - f(0, .2)) / 1.6);
      var bars = [{ label: 'FFN', p: grow, t: '176M' }, { label: 'Attention', p: .24 * grow, t: '42M' }, { label: 'Norms', p: .012, t: '8,192' }, { label: 'RoPE', p: 0, t: '0' }];
      var ents = D.Odds({ x: -126, y: 35, bars: bars, gap: 4, pct: true, kept: lt < L[2] ? 2 : 4, highlight: lt >= L[1] && lt < L[2] });
      var over = pill(-126, 122, 'Parameters in one layer', 'plain', inA(lt, f(0, .1)));
      over += col(0, 'SwiGLU: about 176M', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'attention: about 42M', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'famous part: about 1/5', 'violet', inA(lt, f(1, .3)));
      over += col(4, 'fame and size differ', 'plain', inA(lt, f(1, .7)));
      over += col(6, 'two norms: 8,192', 'mint', inA(lt, f(2, .3)));
      over += col(7, 'RoPE: no parameters', 'mint', inA(lt, f(2, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    tiny: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Tn.blk, Tn.sc, {});
      var ents = D.Model({ x: Tn.blk.x, y: Tn.blk.y, label: 'block', highlight: lt < f(0, .4) }) +
        D.Scales({ x: Tn.sc.x, y: Tn.sc.y, tilt: lt >= f(0, .7) ? -1 : 0, left: 'blue', right: 'green', highlight: lt >= L[1] });
      var over = name(Tn.blk, 'The tiny block') + P({ x: Tn.sc.x - 64, y: Tn.sc.y + 70, text: 'Attention: 256', tone: 'plain' }) +
        fade(P({ x: Tn.sc.x + 76, y: Tn.sc.y - 16, text: 'FFN: 384', tone: 'mint' }), inA(lt, f(0, .5)));
      over += col(0, 'tiny block: 8 numbers', 'sand', inA(lt, f(0, .15)));
      over += col(1, 'attention: 256', 'plain', inA(lt, f(0, .4)));
      over += col(2, 'feed-forward: 384', 'plain', inA(lt, f(0, .7)));
      over += col(4, 'feed-forward: the larger', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(5, 'the same shape as Llama', 'violet', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    total: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ends = inA(lt, L[1]), rc = inA(lt, f(1, .55));
      var a = D.Connect(Tt.emb, Tt.lay, {}), b = D.Connect(Tt.lay, Tt.head, {});
      var ents = fade(D.Table({ x: Tt.emb.x, y: Tt.emb.y, rows: 3, cols: 6, highlight: lt >= L[1] && lt < f(1, .55) }), .35 + .65 * ends) +
        D.Container({ x: Tt.lay.x, y: Tt.lay.y, mat: 'blue', label: 'layers', highlight: lt < L[1] }) +
        fade(D.Table({ x: Tt.head.x, y: Tt.head.y, rows: 3, cols: 6, highlight: lt >= L[1] && lt < f(1, .55) }), .35 + .65 * ends) +
        fade(D.Receipt({ x: Tt.rc.x, y: Tt.rc.y, lines: 2, total: '8.03B', highlight: true }), rc);
      var over = fade(name(Tt.emb, 'Embedding table'), ends) + name(Tt.lay, '32 layers: 6.98B') + fade(name(Tt.head, 'Output head'), ends) + fade(name(Tt.rc, 'Total: 8.03B', null, 'mint'), rc);
      over += col(0, '32 layers: about 6.98B', 'sand', inA(lt, f(0, .5)));
      over += col(2, 'embeddings + head: 1.05B', 'sand', inA(lt, f(1, .25)));
      over += col(3, 'total: 8.03B', 'mint', inA(lt, f(1, .65)), 'check');
      over += col(4, 'the 8B in the name', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var ents = layer(['Attention: mixes the tokens', 'Feed-forward: most numbers'], lt >= f(0, .5) && lt < L[1] ? 1 : null);
      var over = pill(Ly.x, 100, 'One of 32 layers', 'plain', 1);
      over += col(0, 'attention: mixes the tokens', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'feed-forward: most numbers', 'mint', inA(lt, f(0, .65)), 'check');
      over += col(3, 'each layer adds a change', 'plain', inA(lt, f(1, .15)));
      over += col(4, 'the input stays', 'mint', inA(lt, f(1, .35)), 'check');
      over += col(6, 'next: softmax and order', 'violet', inA(lt, f(1, .7)));
      return { links: '', ents: ents, packets: '', over: over };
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

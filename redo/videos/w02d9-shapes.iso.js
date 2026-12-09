/* House 3D frames for "Every shape right, every head wrong" (w02d9-shapes).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Arrays are tables; a train of containers is the stack of blocks; token colours (green, yellow, violet for tokens 0, 1, 2) show which token each row of a head comes from. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'A block that learns nothing', path: 'Follow the shapes', train: 'Train cars with one coupler', five: 'Attention in five steps', predict: 'Reshape, no swap', fix: 'Reshape, then swap', gqa: 'Shared key and value heads', moral: 'The moral' };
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


  var YEL = '#f6cd82', TOK = [GREEN, YEL, VIOLET];
  // the teammate -(U)-> the code -(V)-> the loss
  var Ak = { eng: G.person(-252, -14), app: G.app(-112, 56), loss: G.gauge(28, -14) };
  // token ids -(U)-> embeddings -(U)-> one block -(U)-> scores, one line, nine cells a hop (the tables are long along V)
  var Pt = { ids: G.table(-308, -84, 3, 1), emb: G.table(-182, -21, 3, 8), blk: G.model(-56, 42), out: G.table(70, 105, 3, 10) };
  // three cars along V, coupled
  var Tr = { a: G.container(-266, 91), b: G.container(-140, 28), c: G.container(-14, -35) };
  // q -(V)-> head 0; q -(U)-> head 1; head 0 -(V)-> the test, twelve cells to each head
  var Hd = { q: G.table(-266, 63, 3, 8), h0: G.chunks(-98, -21, 3), h1: G.chunks(-98, 147, 3), lens: G.lens(28, -84) };
  // four query heads -(U)-> one key and one value head -(V)-> the K V cache
  var Gq = { q: G.chunks(-266, -21, 4), kv: G.chunks(-140, 42, 2), gpu: G.gpu(28, -42) };
  // a chunk row's outline is as long as the row; a link across the row (along U) aims at its narrow middle
  function across(o) { return { x: o.x, y: o.y, a: 40, t: 3 }; }
  function cname(o, text, tone) { return P({ x: o.x + 12, y: o.y + 40, text: text, tone: tone || 'plain' }); }

  function heads(lt, fixed, lit, test) {
    var a = D.Connect(Hd.q, Hd.h0, {}), b = D.Connect(Hd.q, across(Hd.h1), {});
    var c0 = fixed ? [0, 1, 2] : [0, 0, 1], c1 = fixed ? [0, 1, 2] : [1, 2, 2];
    var card = function (k, want) { return { c: TOK[k], mark: k === want ? (fixed ? 'ok' : '') : 'bad' }; };
    var ents = D.Table({ x: Hd.q.x, y: Hd.q.y, rows: 3, cols: 8 }) +
      D.Chunks({ x: Hd.h0.x, y: Hd.h0.y, cards: c0.map(function (k, i) { return card(k, i); }), highlight: lit }) +
      D.Chunks({ x: Hd.h1.x, y: Hd.h1.y, cards: c1.map(function (k, i) { return card(k, i); }), highlight: lit });
    var over = name(Hd.q, 'q: (3, 8)') + cname(Hd.h0, 'Head 0: (3, 4)') + cname(Hd.h1, 'Head 1: (3, 4)');
    var links = a.svg + b.svg, pk = loop(a.pts, lt, .3, 99, 1.3, fixed ? 'mine' : 'poison', false, 'rect') + loop(b.pts, lt, .7, 99, 1.3, fixed ? 'mine' : 'poison', false, 'rect');
    if (test > 0) {
      var t = D.Connect(Hd.h0, Hd.lens, {});
      links += fade(t.svg, test); ents += fade(D.Lens({ x: Hd.lens.x, y: Hd.lens.y, highlight: true }), test);
      over += fade(name(Hd.lens, 'The test', 'check'), test); pk += loop(t.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    }
    return { links: links, ents: ents, packets: pk, over: over };
  }
  function legend(lt, t0, k) {
    return col(k, 'token 0', 'mint', inA(lt, t0)) + col(k + 1, 'token 1', 'sand', inA(lt, t0 + .3)) + col(k + 2, 'token 2', 'violet', inA(lt, t0 + .6));
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.eng, Ak.app, {}), b = D.Connect(Ak.app, Ak.loss, {});
      var ents = D.Person({ x: Ak.eng.x, y: Ak.eng.y, role: 'engineer', face: 'right', highlight: lt < L[1] }) + D.App({ x: Ak.app.x, y: Ak.app.y }) +
        D.Gauge({ x: Ak.loss.x, y: Ak.loss.y, value: .86, highlight: lt >= L[1] });
      var over = name(Ak.eng, 'Your teammate', 'user') + name(Ak.app, 'Attention, from scratch') + name(Ak.loss, 'The loss');
      over += say(-170, -96, 'It runs, and every shape fits.', inA(lt, f(0, .5)));
      over += col(0, 'the code runs', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(1, 'every shape looks right', 'mint', inA(lt, f(0, .75)), 'check');
      over += col(3, 'the loss never falls', 'danger', inA(lt, f(1, .2)));
      over += col(4, 'no crash, so it must be fine?', 'violet', inA(lt, f(1, .65)));
      over += rail('Right shapes, no learning? Pause, and make a guess.', 'violet', inA(lt, f(2, .45)));
      var pk = loop(a.pts, lt, .5, 99, 1.4, 'req') + loop(b.pts, lt, 1.1, 99, 1.4, 'poison', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    path: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pt.ids, Pt.emb, {}), b = D.Connect(Pt.emb, Pt.blk, {}), c = D.Connect(Pt.blk, Pt.out, {});
      var on = function (t) { return .3 + .7 * inA(lt, t); };
      var ents = D.Table({ x: Pt.ids.x, y: Pt.ids.y, rows: 3, cols: 1, highlight: lt >= f(1, .2) && lt < f(1, .5) }) +
        fade(D.Table({ x: Pt.emb.x, y: Pt.emb.y, rows: 3, cols: 8, highlight: lt >= f(1, .5) && lt < L[2] }), on(f(1, .5))) +
        fade(D.Model({ x: Pt.blk.x, y: Pt.blk.y, label: 'block', highlight: lt >= L[2] && lt < L[3] }), on(L[2])) +
        fade(D.Table({ x: Pt.out.x, y: Pt.out.y, rows: 3, cols: 10, hl: lt >= f(3, .5) ? [2] : [] }), on(L[3]));
      var over = name(Pt.ids, 'Token IDs (3,)') + fade(name(Pt.emb, 'Embeddings (3, 8)'), on(f(1, .5))) +
        fade(name(Pt.blk, 'Block: (3, 8) in and out'), on(L[2])) + fade(name(Pt.out, 'Scores (3, 10)'), on(L[3]));
      over += col(0, '3 tokens, 8 numbers, 2 heads', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'a vocabulary of 10', 'sand', inA(lt, f(0, .7)));
      over += col(3, 'a shape: each axis size', 'violet', inA(lt, f(1, .2)));
      over += col(5, 'a block keeps the shape', 'mint', inA(lt, f(2, .4)), 'check');
      over += col(7, 'last row: next-token odds', 'plain', inA(lt, f(3, .6)));
      var pk = loop(a.pts, lt, f(1, .3), 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, L[2], 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, L[3], 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    train: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var a = D.Connect(Tr.a, Tr.b, { heads: 'none' }), b = D.Connect(Tr.b, Tr.c, { heads: 'none' });
      var ents = D.Container({ x: Tr.a.x, y: Tr.a.y, mat: 'blue', label: 'block', highlight: lt >= L[1] && lt < L[2] }) + D.Container({ x: Tr.b.x, y: Tr.b.y, mat: 'blue', label: 'block' }) +
        D.Container({ x: Tr.c.x, y: Tr.c.y, mat: 'blue', label: 'block', highlight: lt >= L[3] });
      var over = name(Tr.a, map ? 'Block 1' : 'A car') + name(Tr.b, map ? 'Block 2' : 'A car') + name(Tr.c, map ? 'Block 32' : 'A car');
      var ma = G.pathMid(a.pts), mb = G.pathMid(b.pts);
      over += fade(P({ x: ma[0] - 30, y: ma[1] - 26, text: map ? '(3, 8)' : 'coupler', tone: 'violet' }), inA(lt, f(0, .3)));
      over += fade(P({ x: mb[0] - 30, y: mb[1] - 26, text: map ? '(3, 8)' : 'coupler', tone: 'violet' }), inA(lt, f(0, .3)));
      over += col(0, 'one coupler fits every car', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'a car: a block', 'violet', inA(lt, f(1, .3)));
      over += col(3, 'the coupler: the shape (3, 8)', 'violet', inA(lt, f(1, .7)));
      over += col(5, 'Llama 3 8B: 32 blocks', 'sand', inA(lt, f(2, .3)), 'file');
      over += col(6, 'vectors of 4,096 numbers', 'sand', inA(lt, f(2, .7)));
      over += col(8, 'a block changes the numbers', 'danger', inA(lt, f(3, .5)));
      var pk = loop(a.pts, lt, .4, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, 1.1, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    five: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var act = lt < L[2] ? 0 : lt < L[3] ? 1 : lt < L[4] ? 2 : lt < f(4, .5) ? 3 : 4;
      var steps = [{ title: 'Project', text: 'q, k, v: (3, 8) each', mat: 'blue' }, { title: 'Split into heads', text: '(3, 2, 4), swap: (2, 3, 4)', mat: 'orange' },
        { title: 'Score', text: 'q times k.T, ÷ √4: (2, 3, 3)', mat: 'blue' }, { title: 'Mask and weigh', text: 'rows of weights add to 1', mat: 'yellow' },
        { title: 'Mix and join', text: 'times v, back to (3, 8)', mat: 'green' }];
      var ents = D.Tiles({ x: 0, y: -132, w: 172, h: 88, gap: 46, cols: 3, steps: steps, active: lt < L[1] ? -1 : act, fade: false });
      var over = rail('The attention half of one block', 'violet', inA(lt, f(0, .2)));
      over += pill(-150, 150, 'each head: 4 numbers a token', 'plain', inA(lt, f(2, .6)));
      over += pill(150, 150, 'one 3 × 3 table per head', 'plain', inA(lt, f(3, .6)));
      over += pill(0, 184, 'step 2: the bug lives here', 'danger', inA(lt, f(4, .8)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    predict: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = heads(lt, false, lt >= L[2], 0);
      r.over += col(0, 'reshape to (2, 3, 4), no swap', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'the same array?', 'violet', inA(lt, f(0, .6)));
      r.over += col(3, 'same shape, no crash', 'sand', inA(lt, f(1, .2)));
      r.over += col(4, 'reads in stored order', 'sand', inA(lt, f(1, .6)));
      r.over += legend(lt, f(2, .1), 6);
      r.over += rail('Is it the same array? Pause, and make a guess.', 'violet', win(lt, f(0, .7), L[1]));
      return r;
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = heads(lt, true, lt < L[1], inA(lt, L[2]));
      r.over += col(0, 'first (3, 2, 4)', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(1, 'then swap: (2, 3, 4)', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(3, 'right shape: not right data', 'danger', inA(lt, f(1, .2)));
      r.over += col(4, 'test the values too', 'violet', inA(lt, f(1, .6)));
      r.over += col(6, 'one row against its token', 'plain', inA(lt, f(2, .4)));
      return r;
    },

    gqa: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, small = lt >= f(1, .5);
      var a = D.Connect(across(Gq.q), across(Gq.kv), {}), b = D.Connect(Gq.kv, Gq.gpu, {});
      var ents = D.Chunks({ x: Gq.q.x, y: Gq.q.y, cards: [{ c: BLUE }, { c: BLUE }, { c: BLUE }, { c: BLUE }], highlight: lt < L[1] }) +
        D.Chunks({ x: Gq.kv.x, y: Gq.kv.y, cards: [{ c: GREEN }, { c: VIOLET }], highlight: lt >= L[1] && !small }) +
        D.Gpu({ x: Gq.gpu.x, y: Gq.gpu.y, memory: [{ f: small ? .25 : 1, mat: small ? 'green' : 'orange' }], highlight: small });
      var over = P({ x: Gq.q.x - 44, y: Gq.q.y - 30, text: 'Four query heads', tone: 'plain' }) + cname(Gq.kv, 'One key, one value head') + name(Gq.gpu, small ? 'KV cache: 4× smaller' : 'The KV cache');
      over += col(0, 'Llama 3 8B: 32 query heads', 'sand', inA(lt, f(0, .3)), 'file');
      over += col(1, 'only 8 key and value heads', 'sand', inA(lt, f(0, .7)));
      over += col(3, 'a group of 4 shares one', 'violet', inA(lt, f(1, .25)));
      over += col(4, 'k and v: (T, 1024)', 'plain', inA(lt, f(1, .5)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = heads(lt, lt >= L[1], false, 1);
      r.over += col(0, 'every shape was right', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'the data in each head: wrong', 'danger', inA(lt, f(0, .6)));
      r.over += col(3, 'find the split into heads', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'reshape, then swap', 'violet', inA(lt, f(1, .55)));
      r.over += col(6, 'next: where the numbers live', 'plain', inA(lt, f(2, .4)));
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

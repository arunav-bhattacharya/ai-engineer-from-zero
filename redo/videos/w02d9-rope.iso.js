/* House 3D frames for "Two softmaxes, and order by rotation" (w02d9-rope).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The temperature dial links to both softmaxes: softmax 1 is the attention mask grid, softmax 2 the next-token bars. Token colours (green, yellow, violet) show word order in the order and distance scenes; clock hands are stopwatches turning at their own speeds. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Two softmaxes, one dial', two: 'Which softmax, which job', head: 'The output head', order: 'No sense of order', rope: 'Rotate in pairs', distance: 'Distance, not places', clock: 'Hands of a clock', decay: 'Far means faint', moral: 'The moral' };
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


  var YEL = '#f6cd82';
  // the temperature dial -(V)-> softmax 1 (attention); -(U)-> softmax 2 (the vocabulary)
  var Sm = { temp: G.gauge(-252, 14), att: G.pairGrid(-112, -56, 4, 12), voc: G.odds(-112, 84, 4, 3) };
  var W4 = [[1, 0, 0, 0], [.6, .4, 0, 0], [.5, .2, .3, 0], [.1, .2, .3, .4]];
  // token vectors -(U)-> the output head -(V)-> the scores
  var Hd = { vec: G.table(-280, -14, 4, 4), head: G.model(-168, 42), sc: G.table(-28, -28, 4, 8) };
  // two sentences -> one balance (U from the top one, V from the bottom one); the check script after the balance (V)
  var Bx = { a: G.chunks(-266, -21, 3), b: G.chunks(-266, 91, 3), sc: G.scales(-154, 35), lens: G.lens(-42, -21) };
  // q and k in pairs -(U)-> RoPE -(V)-> rotated q and k
  var Rp = { qk: G.chunks(-266, -7, 4), sw: G.stopwatch(-154, 49), out: G.chunks(-42, -7, 4) };
  // the base -(V)-> the fast hand; -(U)-> the slow hand
  var Ck = { base: G.gauge(-252, 42), fast: G.stopwatch(-140, -14), slow: G.stopwatch(-140, 98) };
  var Dk = { x: -126, y: 42 };
  function across(o) { return { x: o.x, y: o.y, a: 40, t: 3 }; }
  function cname(o, text, tone) { return P({ x: o.x + 12, y: o.y + 40, text: text, tone: tone || 'plain' }); }
  function above(o, text, tone) { return P({ x: o.x, y: o.y - 34, text: text, tone: tone || 'plain' }); }

  // o: temp (0..1, how far the temperature is up), live (the dial drives softmax 2), cut (the dial does not touch attention), litA, litV, row
  function soft(lt, o) {
    var a = D.Connect(Sm.temp, Sm.att, { variant: o.cut ? 'cut' : 'dashed' }), b = D.Connect(Sm.temp, Sm.voc, { variant: o.live ? 'solid' : 'dashed' });
    var P0 = [.62, .2, .12, .06], P1 = [.36, .27, .21, .16], k = ease(o.temp || 0);
    var bars = ['mat', 'rug', 'bed', 'sofa'].map(function (t, i) { return { label: t, p: P0[i] + k * (P1[i] - P0[i]) }; });
    var ents = D.Gauge({ x: Sm.temp.x, y: Sm.temp.y, value: .3 + .45 * k, highlight: o.live }) +
      D.PairGrid({ x: Sm.att.x, y: Sm.att.y, n: 4, c: 12, mask: true, w: W4, row: o.row, highlight: o.litA }) +
      D.Odds({ x: Sm.voc.x, y: Sm.voc.y, bars: bars, gap: 3, highlight: o.litV });
    var over = name(Sm.temp, 'Temperature') + name(Sm.att, 'Softmax 1: attention') + P({ x: Sm.voc.x + 10, y: Sm.voc.y + 64, text: 'Softmax 2: next token', tone: 'plain' });
    var pk = o.live ? loop(b.pts, lt, o.t0 || 0, 99, 1.3, 'msg', false, 'rect') : '';
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  // three tokens as cards: dog (green), bites (yellow), man (violet)
  var TOK = { dog: GREEN, bites: YEL, man: VIOLET };
  function cards(words, lit) { return words.map(function (w) { return { c: TOK[w], lit: lit }; }); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = soft(lt, { litA: lt >= f(0, .55) && lt < f(0, .8), litV: lt >= f(0, .8) && lt < L[1] });
      r.over += col(0, 'softmax in two places', 'sand', inA(lt, f(0, .55)));
      r.over += col(1, 'often mixed up', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'first: which softmax does what', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, 'then: word order', 'plain', inA(lt, f(1, .7)));
      return r;
    },

    two: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = soft(lt, { litA: lt < L[1], litV: lt >= L[1] && lt < L[2], row: lt < L[1] ? 3 : null, live: lt >= L[2], cut: lt >= f(2, .5), temp: (lt - f(2, .2)) / 1.6, t0: L[2] });
      r.over += col(0, 'softmax 1: over the keys', 'sand', inA(lt, f(0, .15)));
      r.over += col(1, 'per head, per query', 'plain', inA(lt, f(0, .4)));
      r.over += col(2, 'weights: earlier tokens', 'plain', inA(lt, f(0, .75)));
      r.over += col(4, 'softmax 2: the vocabulary', 'sand', inA(lt, f(1, .2)));
      r.over += col(5, 'next-token probabilities', 'plain', inA(lt, f(1, .7)));
      r.over += col(7, 'temperature: softmax 2 only', 'mint', inA(lt, f(2, .3)), 'check');
      r.over += col(8, 'attention: unchanged', 'danger', inA(lt, f(2, .7)));
      return r;
    },

    head: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, gen = lt >= f(1, .5);
      var a = D.Connect(Hd.vec, Hd.head, {}), b = D.Connect(Hd.head, Hd.sc, {});
      var ents = D.Table({ x: Hd.vec.x, y: Hd.vec.y, rows: 4, cols: 4, header: false }) +
        D.Model({ x: Hd.head.x, y: Hd.head.y, label: 'head', highlight: lt < L[1] }) +
        D.Table({ x: Hd.sc.x, y: Hd.sc.y, rows: 4, cols: 8, header: false, hl: lt < L[1] ? [] : gen ? [3] : [0, 1, 2, 3] });
      var over = name(Hd.vec, 'Token vectors') + name(Hd.head, 'Output head') + name(Hd.sc, 'Scores: 128,256 each');
      over += col(0, 'the head makes the scores', 'sand', inA(lt, f(0, .2)));
      over += col(1, 'Llama 3 8B: 128,256 scores', 'sand', inA(lt, f(0, .65)), 'file');
      over += col(3, 'training: every row counts', 'mint', inA(lt, f(1, .15)), 'check');
      over += col(4, 'generation: the last row', 'violet', inA(lt, f(1, .6)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(across(Bx.a), Bx.sc, {}), b = D.Connect(Bx.b, Bx.sc, {});
      var ents = D.Chunks({ x: Bx.a.x, y: Bx.a.y, cards: cards(['dog', 'bites', 'man']) }) + D.Chunks({ x: Bx.b.x, y: Bx.b.y, cards: cards(['man', 'bites', 'dog']) }) +
        D.Scales({ x: Bx.sc.x, y: Bx.sc.y, tilt: 0, left: 'blue', right: 'blue', highlight: lt >= f(0, .4) && lt < L[1] });
      var over = above(Bx.a, 'Dog bites man') + cname(Bx.b, 'Man bites dog') + fade(name(Bx.sc, 'The same set of scores', null, 'danger', 44), inA(lt, f(0, .45)));
      over += col(0, 'attention alone: no order', 'danger', inA(lt, f(0, .15)));
      over += col(1, 'the same scores for both', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'bad news for the man', 'violet', inA(lt, f(0, .85)));
      over += col(4, 'original: a position vector', 'sand', inA(lt, f(1, .3)));
      over += col(5, 'open models now: a rotation', 'mint', inA(lt, f(1, .75)), 'check');
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .4, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rope: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rot = lt >= L[1];
      var a = D.Connect(across(Rp.qk), Rp.sw, {}), b = D.Connect(Rp.sw, Rp.out, {});
      var pr = [{ c: BLUE, n: 1 }, { c: GREEN, n: 2 }, { c: ORANGE, n: 3 }, { c: VIOLET, n: 4 }];
      var ents = D.Chunks({ x: Rp.qk.x, y: Rp.qk.y, cards: pr, highlight: lt >= f(0, .5) && lt < L[1] }) +
        D.Stopwatch({ x: Rp.sw.x, y: Rp.sw.y, value: rot ? ((lt - L[1]) * .22) % 1 : .02, highlight: rot }) +
        fade(D.Chunks({ x: Rp.out.x, y: Rp.out.y, cards: pr }), inA(lt, f(1, .3)));
      var over = above(Rp.qk, 'q and k, in pairs') + name(Rp.sw, 'RoPE: rotate each pair') + fade(cname(Rp.out, 'Rotated q and k'), inA(lt, f(1, .3)));
      over += col(0, 'rotary position embedding', 'sand', inA(lt, f(0, .15)));
      over += col(1, 'on q and k, after projection', 'plain', inA(lt, f(0, .45)));
      over += col(2, 'numbers in pairs', 'plain', inA(lt, f(0, .8)));
      over += col(4, 'rotate each pair by an angle', 'violet', inA(lt, f(1, .1)));
      over += col(5, 'angle = position × frequency', 'sand', inA(lt, f(1, .5)));
      over += col(6, 'each pair: its own frequency', 'plain', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + (rot ? loop(b.pts, lt, f(1, .3), 99, 1.3, 'mine', false, 'rect') : '');
      return { links: a.svg + fade(b.svg, inA(lt, f(1, .3))), ents: ents, packets: pk, over: over };
    },

    distance: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, chk = inA(lt, L[2]);
      var a = D.Connect(across(Bx.a), Bx.sc, {}), b = D.Connect(Bx.b, Bx.sc, {}), c = D.Connect(Bx.sc, Bx.lens, {});
      var qk = [{ c: BLUE, n: 1 }, { c: GREEN, n: 2 }];
      var ents = D.Chunks({ x: Bx.a.x, y: Bx.a.y, cards: qk, highlight: lt >= f(1, .1) && lt < f(1, .5) }) + D.Chunks({ x: Bx.b.x, y: Bx.b.y, cards: qk, highlight: lt >= f(1, .5) && lt < L[2] }) +
        D.Scales({ x: Bx.sc.x, y: Bx.sc.y, tilt: 0, left: 'green', right: 'green', highlight: lt >= f(1, .6) }) +
        fade(D.Lens({ x: Bx.lens.x, y: Bx.lens.y, highlight: true }), chk);
      var over = above(Bx.a, 'q at 105, k at 103') + cname(Bx.b, 'q at 5, k at 3') + fade(name(Bx.sc, 'The same score', null, 'mint', 30), inA(lt, f(1, .6))) +
        fade(name(Bx.lens, 'Check script: 2.8867', 'check'), chk);
      over += col(0, 'rotate both q and k', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'score: the angle difference', 'sand', inA(lt, f(0, .6)));
      over += col(3, '105 and 103: distance 2', 'plain', inA(lt, f(1, .25)));
      over += col(4, '5 and 3: distance 2', 'plain', inA(lt, f(1, .6)));
      over += col(6, 'both print 2.8867', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(7, 'distance, not places', 'violet', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, f(1, .1), 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, f(1, .5), 99, 1.3, 'msg', false, 'rect') + (chk > 0 ? loop(c.pts, lt, L[2], 99, 1.3, 'mine', false, 'rect') : '');
      return { links: a.svg + b.svg + fade(c.svg, chk), ents: ents, packets: pk, over: over };
    },

    clock: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, big = ease((lt - f(2, .45)) / 1.2);
      var a = D.Connect(Ck.base, Ck.fast, {}), b = D.Connect(Ck.base, Ck.slow, {});
      var slow = .04 + (lt < f(2, .45) ? lt * .006 : f(2, .45) * .006 + (lt - f(2, .45)) * .006 * (1 - .8 * big));
      var ents = D.Gauge({ x: Ck.base.x, y: Ck.base.y, value: .3 + .45 * big, highlight: lt >= L[2] }) +
        D.Stopwatch({ x: Ck.fast.x, y: Ck.fast.y, value: (lt * .9) % 1, highlight: lt < L[1] }) +
        D.Stopwatch({ x: Ck.slow.x, y: Ck.slow.y, value: slow, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Ck.base, big > .5 ? 'Base: 500,000' : 'Base: 10,000') + name(Ck.fast, 'Fast pair: second hand', null, 'plain', 30) + name(Ck.slow, 'Slow pair: hour hand', null, 'plain', 30);
      over += col(0, 'fast pairs: near order', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'a turn every few tokens', 'plain', inA(lt, f(0, .7)));
      over += col(3, 'slow pairs: far order', 'sand', inA(lt, f(1, .3)));
      over += col(4, 'a turn: tens of thousands', 'plain', inA(lt, f(1, .7)));
      over += col(6, 'RoPE paper: base 10,000', 'plain', inA(lt, f(2, .15)), 'file');
      over += col(7, 'Llama 3: base 500,000', 'sand', inA(lt, f(2, .35)), 'file');
      over += col(8, 'larger base: longer context', 'mint', inA(lt, f(2, .8)), 'check');
      return { links: a.svg + b.svg, ents: ents, packets: '', over: over };
    },

    decay: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, miss = lt >= f(1, .3);
      var ents = D.Budget({ x: Dk.x, y: Dk.y, cap: 14, parts: [{ n: 2, label: 'fact', mat: 'green', dim: miss }, { n: 9, label: 'other text', mat: 'blue' }, { n: 2, label: 'question', mat: 'orange' }], highlight: lt < L[1] });
      var over = pill(Dk.x - 74, Dk.y + 84, 'Far: lower scores', 'danger', inA(lt, f(0, .5))) + pill(Dk.x + 92, Dk.y + 4, 'Near: higher scores', 'mint', inA(lt, f(0, .3)));
      over += pill(Dk.x, Dk.y + 130, 'One context window', 'plain', 1);
      over += col(0, 'RoPE paper: a decay', 'sand', inA(lt, f(0, .15)), 'file');
      over += col(1, 'scores fall with distance', 'sand', inA(lt, f(0, .6)));
      over += col(3, 'far facts: easy to miss', 'danger', inA(lt, f(1, .3)));
      over += col(4, 'see: long context lesson', 'violet', inA(lt, f(1, .75)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = soft(lt, { live: true, cut: true, temp: 1, row: 3, t0: 0 });
      r.over += col(0, 'temperature: softmax 2 only', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'RoPE: order by rotation', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'find RoPE on q and k', 'violet', inA(lt, f(1, .4)));
      r.over += col(5, 'next: a first API call', 'plain', inA(lt, f(2, .4)));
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

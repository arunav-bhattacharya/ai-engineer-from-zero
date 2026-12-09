/* House 3D frames for "Hosted and open rerankers" (w06d2-rent).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A hosted reranker is a globe (an API) between your app and the ranked chunks; an open model is a server you run. The vendor claims are two podiums that meet on scales, and your own questions are the test. The analogy is two restaurants with the same sign (signposts) and your own taste test (a cake on the grid). Rerank scores are a gauge, and the cutoff recipe is a table of pairs through the reranker. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Rent a reranker', vendors: 'Two vendors', bench: 'Claims that disagree', pizza: 'Two signs, one street', open: 'Run your own', scores: 'Not a probability', cutoff: 'Calibrate a cutoff', moral: 'The moral' };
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


  // your app -(U)-> a reranker -(V)-> the ranked chunks
  var Rt = { app: G.app(-252, -14), rr: G.globe(-112, 56), out: G.docs(28, -14) };
  // claim 1 -(U)-> the scales <-(V)- claim 2; the scales -(V)-> your data
  var Bn = { a: G.podium(-252, -14), b: G.podium(-252, 126), sc: G.scales(-112, 56), you: G.docs(28, -14) };
  // sign 1 -(U)-> you <-(V)- sign 2; you -(V)-> your own taste test
  var Pz = { a: G.signpost(-252, -14), b: G.signpost(-252, 126), you: G.person(-112, 56), cake: G.cake(28, -14) };
  // the pairs -(U)-> the reranker -(V)-> the score
  var Sc = { tab: G.table(-252, -14, 5, 2), rr: G.funnel(-112, 56), g: G.gauge(28, -14) };

  function rent(lt, o) {
    var a = D.Connect(Rt.app, Rt.rr, {}), b = D.Connect(Rt.rr, Rt.out, {});
    var ents = D.App({ x: Rt.app.x, y: Rt.app.y }) + (o.own ? D.Server({ x: Rt.rr.x, y: Rt.rr.y, a: 34, units: 2, highlight: o.hi }) : D.Globe({ x: Rt.rr.x, y: Rt.rr.y, highlight: o.hi })) +
      D.Docs({ x: Rt.out.x, y: Rt.out.y, count: 4 });
    var over = name(Rt.app, 'Your bot', 'user') + name(Rt.rr, o.own ? 'An open model, yours' : 'A hosted reranker', null, 'plain', -24) + name(Rt.out, 'The best four');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rent(lt, { hi: lt >= f(0, .5) });
      r.over += col(0, 'the small one: on your Mac', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'or rent one from a vendor', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'two vendors lead', 'sand', inA(lt, f(0, .85)));
      return r;
    },

    vendors: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rent(lt, { hi: true });
      r.over += col(0, 'Cohere: Rerank 4, Rerank 5', 'violet', inA(lt, f(0, .25)), 'file');
      r.over += col(1, 'each: Pro and Fast', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'Voyage AI: rerank-3, lite', 'violet', inA(lt, f(0, .85)), 'file');
      r.over += col(4, 'rerank-3: $0.05 / M tokens', 'sand', inA(lt, f(1, .2)));
      r.over += col(5, 'lite: $0.02 / M tokens', 'sand', inA(lt, f(1, .45)));
      r.over += col(6, 'Cohere: check its pricing', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    bench: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tip = lt < f(0, .65) ? 1 : -1, you = lt >= L[1];
      var a = D.Connect(Bn.a, Bn.sc, {}), b = D.Connect(Bn.b, Bn.sc, {}), c = D.Connect(Bn.sc, Bn.you, { variant: you ? undefined : 'dashed' });
      var ents = D.Podium({ x: Bn.a.x, y: Bn.a.y, highlight: lt >= f(0, .3) && lt < f(0, .65) }) + D.Podium({ x: Bn.b.x, y: Bn.b.y, highlight: lt >= f(0, .65) && lt < L[1] }) +
        D.Scales({ x: Bn.sc.x, y: Bn.sc.y, tilt: lt < f(0, .3) ? 0 : tip, left: 'blue', right: 'blue' }) + D.Docs({ x: Bn.you.x, y: Bn.you.y, highlight: you });
      var over = name(Bn.a, 'Voyage: we win', 'file') + name(Bn.b, 'Cohere: we win', 'file') + name(Bn.sc, 'Self-reported') + name(Bn.you, 'Your questions');
      over += col(0, 'vendor benchmarks disagree', 'danger', inA(lt, f(0, .2)));
      over += col(1, 'Voyage: rerank-3 wins', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'Cohere: Rerank 5 Pro wins', 'plain', inA(lt, f(0, .85)));
      over += col(4, 'a reason to try a model', 'sand', inA(lt, f(1, .4)));
      over += col(5, 'never proof for your data', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect') + (you ? loop(c.pts, lt, L[1], 99, 1.3, 'mine', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    pizza: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .2);
      var a = D.Connect(Pz.a, Pz.you, {}), b = D.Connect(Pz.b, Pz.you, {}), c = D.Connect(Pz.you, Pz.cake, {});
      var ents = D.Signpost({ x: Pz.a.x, y: Pz.a.y, arms: [{ dir: 'V', label: 'best pizza', on: true }] }) + D.Signpost({ x: Pz.b.x, y: Pz.b.y, arms: [{ dir: 'V', label: 'best pizza', on: true }] }) +
        D.Person({ x: Pz.you.x, y: Pz.you.y, role: 'person', face: 'right', highlight: lt >= f(0, .7) }) + D.Cake({ x: Pz.cake.x, y: Pz.cake.y, highlight: lt >= f(0, .7) });
      var over = name(Pz.a, map ? 'Benchmark 1' : 'Restaurant 1') + name(Pz.b, map ? 'Benchmark 2' : 'Restaurant 2') + name(Pz.you, 'You', 'user') + name(Pz.cake, map ? 'Run your questions' : 'Your taste test');
      over += col(0, 'two signs: best in town', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'true for some judge', 'sand', inA(lt, f(0, .6)));
      over += col(2, 'not for your taste', 'danger', inA(lt, f(0, .9)));
      over += col(4, 'signs: vendor benchmarks', 'violet', inA(lt, f(1, .3)));
      over += col(5, 'the judge: their test set', 'violet', inA(lt, f(1, .6)));
      over += col(6, 'taste test: your questions', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.4, 'msg', false, 'rect') + loop(c.pts, lt, 1.4, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    open: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rent(lt, { own: true, hi: true });
      r.over += col(0, 'open models: run them', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'Qwen3-Reranker', 'plain', inA(lt, f(0, .55)), 'file');
      r.over += col(2, 'the bge-reranker family', 'plain', inA(lt, f(0, .8)), 'file');
      return r;
    },

    scores: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Sc.tab, Sc.rr, {}), b = D.Connect(Sc.rr, Sc.g, {});
      var ents = D.Table({ x: Sc.tab.x, y: Sc.tab.y, rows: 5, cols: 2, hl: [1] }) + D.Funnel({ x: Sc.rr.x, y: Sc.rr.y, in: 2, out: 1 }) + D.Gauge({ x: Sc.g.x, y: Sc.g.y, value: .8, highlight: true });
      var over = name(Sc.tab, 'A question and a chunk') + name(Sc.rr, 'The reranker', null, 'plain', -24) + name(Sc.g, 'Score: 0.8');
      over += col(0, 'scores are not probabilities', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'Cohere: query-dependent', 'plain', inA(lt, f(1, .3)), 'file');
      over += col(3, '0.8 is not 80% relevant', 'danger', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cutoff: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = Math.min(5, 1 + Math.floor(Math.max(0, lt - L[0]) / 1.2));
      var a = D.Connect(Sc.tab, Sc.rr, {}), b = D.Connect(Sc.rr, Sc.g, {});
      var ents = D.Table({ x: Sc.tab.x, y: Sc.tab.y, rows: 5, cols: 2, hl: Array.from({ length: n }, function (_, i) { return i; }), highlight: lt < L[1] }) +
        D.Funnel({ x: Sc.rr.x, y: Sc.rr.y, in: 2, out: 1, highlight: lt >= L[1] && lt < f(1, .5) }) + D.Gauge({ x: Sc.g.x, y: Sc.g.y, value: .55, highlight: lt >= f(1, .4) });
      var over = name(Sc.tab, '30 to 50 borderline pairs') + name(Sc.rr, 'The reranker', null, 'plain', -24) + name(Sc.g, 'Average: your cutoff');
      over += col(0, 'Cohere: a cutoff recipe', 'violet', inA(lt, f(0, .2)), 'file');
      over += col(1, '30 to 50 typical questions', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'each with a borderline chunk', 'plain', inA(lt, f(0, .85)));
      over += col(4, 'rerank the pairs', 'sand', inA(lt, f(1, .15)));
      over += col(5, 'the average: your cutoff', 'mint', inA(lt, f(1, .4)), 'check');
      over += col(6, 'new model: do it again', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rent(lt, { hi: lt < L[1] });
      r.over += col(0, 'rent one, or run one', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'test on your own questions', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'calibrate your own cutoff', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: the chat model reranks', 'plain', inA(lt, f(1, .4)));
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

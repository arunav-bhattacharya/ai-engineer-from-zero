/* House 3D frames for "Bi-encoders and cross-encoders" (w06d2-cross).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Reranking: the hiring story has a recruiter (the resume screen) and an interviewer (the interview). The bi-encoder is an embedder that takes the question and a chunk on two separate links and compares two vectors on scales. The cross-encoder is one model that takes both on two links into the same box and gives one score on a gauge. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Inside the interview', bi: 'Two texts, read apart', tie: 'Nearly a tie', cross: 'Two texts, read together', hiring: 'Screen and interview', price: 'The price of care', both: 'Use both', setup: 'The model in the course', moral: 'The moral' };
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


  // the question -(U)-> the model <-(V)- a chunk; the model -(V)-> the result
  var Tw = { q: G.person(-252, -14), docs: G.docs(-252, 126), m: G.model(-112, 56), out: G.scales(28, -14), g: G.gauge(28, -14) };
  // resumes -(U)-> the recruiter -(V)-> the interviewer
  var Hr = { pile: G.docs(-252, -14), rec: G.person(-112, 56), int: G.person(28, -14) };
  // 10,000 sentences -(U)-> the model -(V)-> the time
  var Pr = { docs: G.docs(-252, -14), m: G.model(-112, 56), t: G.hourglass(28, -14) };
  // search -(U)-> the cross-encoder -(V)-> the best four
  var Pl = { vdb: G.vdb(-252, -14), ce: G.funnel(-112, 56), out: G.docs(28, -14) };
  // your Mac -(U)-> the model -(V)-> the Apple GPU
  var Mc = { mac: G.device(-252, -14), m: G.model(-112, 56), gpu: G.gpu(28, -14) };

  function two(lt, o) {
    var a = D.Connect(Tw.q, Tw.m, {}), b = D.Connect(Tw.docs, Tw.m, {}), c = D.Connect(Tw.m, o.cross ? Tw.g : Tw.out, {});
    var ents = D.Person({ x: Tw.q.x, y: Tw.q.y, role: 'customer', face: 'right' }) + D.Docs({ x: Tw.docs.x, y: Tw.docs.y }) +
      (o.cross ? D.Model({ x: Tw.m.x, y: Tw.m.y, mat: 'orange', highlight: o.hiM }) : D.Embedder({ x: Tw.m.x, y: Tw.m.y, highlight: o.hiM })) +
      (o.cross ? D.Gauge({ x: Tw.g.x, y: Tw.g.y, value: o.val == null ? .8 : o.val, highlight: o.hiOut }) : D.Scales({ x: Tw.out.x, y: Tw.out.y, tilt: o.tilt || 0, left: 'blue', right: 'blue', highlight: o.hiOut }));
    var over = name(Tw.q, 'What does R02 mean?', 'user') + name(Tw.docs, o.chunk || 'A chunk', 'file') + name(Tw.m, o.cross ? 'Cross-encoder' : 'Bi-encoder', null, 'plain', -24) +
      name(o.cross ? Tw.g : Tw.out, o.outText || (o.cross ? 'One score for the pair' : 'Compare two vectors'));
    var pk = o.cross ? ride(a.pts, lt % 2.6, 0, 1.3, 'req') + ride(b.pts, lt % 2.6, 0, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1.3, 99, 1.3, 'mine', false, 'rect')
      : loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1.1, 99, 1.6, 'msg', false, 'rect') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
  }
  function pool(lt, hot) {
    var a = D.Connect(Pl.vdb, Pl.ce, {}), b = D.Connect(Pl.ce, Pl.out, {});
    var ents = D.VectorDB({ x: Pl.vdb.x, y: Pl.vdb.y, highlight: hot === 0 }) + D.Funnel({ x: Pl.ce.x, y: Pl.ce.y, in: 2, out: 1, highlight: hot === 1 }) +
      D.Docs({ x: Pl.out.x, y: Pl.out.y, count: 4, highlight: hot === 2 });
    var over = name(Pl.vdb, 'BM25 + vectors', 'database') + name(Pl.ce, 'Cross-encoder', null, 'plain', -24) + name(Pl.out, 'The best four');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = two(lt, { hiM: lt >= f(0, .6) });
      r.over += col(0, 'the reranker: the interview', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'start: your embedding model', 'plain', inA(lt, f(0, .65)));
      return r;
    },

    bi: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = two(lt, { hiM: lt < L[1], hiOut: lt >= L[1] });
      r.over += col(0, 'bi-encoder: two vectors', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'question and chunk apart', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'chunk vectors: at ingest', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'compare two vectors: fast', 'mint', inA(lt, f(1, .25)), 'check');
      r.over += col(5, 'they never see each other', 'danger', inA(lt, f(1, .7)));
      return r;
    },

    tie: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = two(lt, { hiOut: true, tilt: lt >= L[1] ? 1 : 0, chunk: 'R01 and R02 chunks', outText: 'Nearly a tie' });
      r.over += col(0, 'made-up numbers', 'plain', inA(lt, f(0, .1)));
      r.over += col(1, 'R01 chunk: cosine 0.81', 'sand', inA(lt, f(0, .55)));
      r.over += col(2, 'R02 chunk: cosine 0.80', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, 'the wrong chunk wins', 'danger', inA(lt, f(1, .4)));
      return r;
    },

    cross: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = two(lt, { cross: true, hiM: lt < L[1], hiOut: lt >= f(1, .6), val: lt >= f(1, .6) ? .9 : .5, chunk: 'R02: account closed' });
      r.over += col(0, 'cross-encoder: one input', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'question + chunk together', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'every word sees every word', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'R02 lines up with R02', 'mint', inA(lt, f(1, .35)), 'check');
      r.over += col(5, 'one score for the pair', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    hiring: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Hr.pile, Hr.rec, {}), b = D.Connect(Hr.rec, Hr.int, {});
      var ents = D.Docs({ x: Hr.pile.x, y: Hr.pile.y, count: 500 }) + D.Person({ x: Hr.rec.x, y: Hr.rec.y, role: 'staff', face: 'right', highlight: lt < L[1] }) +
        D.Person({ x: Hr.int.x, y: Hr.int.y, role: 'engineer', face: 'left', highlight: lt >= L[1] });
      var over = name(Hr.pile, 'Resumes', 'file') + name(Hr.rec, 'Resume screen', 'user') + name(Hr.int, 'The interview', 'user');
      over += col(0, 'bi-encoder: the screen', 'violet', inA(lt, f(0, .35)));
      over += col(1, 'summaries made in advance', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'cross-encoder: the interview', 'violet', inA(lt, f(1, .2)));
      over += col(4, 'one person, this exact job', 'plain', inA(lt, f(1, .45)));
      over += col(5, 'slower, far more careful', 'mint', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + loop(b.pts, lt, 1.2, 99, 2.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    price: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bi = lt >= f(1, .75);
      var a = D.Connect(Pr.docs, Pr.m, {}), b = D.Connect(Pr.m, Pr.t, {});
      var ents = D.Docs({ x: Pr.docs.x, y: Pr.docs.y, count: lt >= L[1] ? 10000 : null }) +
        (bi ? D.Embedder({ x: Pr.m.x, y: Pr.m.y, highlight: true }) : D.Model({ x: Pr.m.x, y: Pr.m.y, mat: 'orange', highlight: lt < L[1] })) +
        (bi ? D.Stopwatch({ x: Pr.t.x, y: Pr.t.y, value: .1, highlight: true }) : D.Hourglass({ x: Pr.t.x, y: Pr.t.y, fill: .2 + .7 * cl((lt - L[1]) / 6), highlight: lt >= L[1] }));
      var over = name(Pr.docs, lt >= L[1] ? '10,000 sentences' : 'The question is input', 'file') + name(Pr.m, bi ? 'Bi-encoder' : 'Cross-encoder', null, 'plain', -24) + name(Pr.t, bi ? 'About 5 seconds' : 'About 65 hours');
      over += col(0, 'nothing ahead of time', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'Redis guide, citing SBERT docs', 'plain', inA(lt, f(1, .15)), 'file');
      over += col(3, 'cross: every pair, ~65 h', 'danger', inA(lt, f(1, .5)));
      over += col(4, 'bi: embed all, ~5 s', 'mint', inA(lt, f(1, .85)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    both: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = pool(lt, lt < f(0, .4) ? 0 : lt < f(0, .8) ? 1 : 2);
      r.over += col(0, 'first: about 20 candidates', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'cross-encoder: 20 pairs', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'keep the best 4', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'about 1,800 docs a second', 'plain', inA(lt, f(1, .45)), 'file');
      r.over += col(5, '20 chunks: a fraction of 1 s', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    setup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Mc.mac, Mc.m, {}), b = D.Connect(Mc.m, Mc.gpu, {});
      var ents = D.Device({ x: Mc.mac.x, y: Mc.mac.y, highlight: lt >= L[1] }) + D.Model({ x: Mc.m.x, y: Mc.m.y, mat: 'orange', highlight: lt < f(0, .6) }) +
        D.Gpu({ x: Mc.gpu.x, y: Mc.gpu.y, highlight: lt >= f(0, .6) && lt < L[1] });
      var over = name(Mc.mac, 'Your Mac', 'user') + name(Mc.m, 'Small cross-encoder', null, 'plain', -24) + name(Mc.gpu, 'Apple GPU, Metal');
      over += col(0, 'about 90 MB', 'plain', inA(lt, f(0, .15)), 'file');
      over += col(1, 'sentence-transformers >= 6.2', 'plain', inA(lt, f(0, .35)));
      over += col(2, 'pulls in PyTorch', 'plain', inA(lt, f(0, .55)));
      over += col(3, 'Apple GPU: no setting', 'mint', inA(lt, f(0, .85)), 'check');
      over += col(5, 'learned: English web search', 'sand', inA(lt, f(1, .3)));
      over += col(6, 'test it on your questions', 'violet', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = pool(lt, lt < f(0, .35) ? 0 : lt < L[1] ? 1 : 2);
      r.over += col(0, 'bi-encoder: fast, apart', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'cross-encoder: slow, together', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'pick 20, rerank to 4', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: rent or run your own', 'plain', inA(lt, f(1, .4)));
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

/* House 3D frames for "The chat model as reranker" (w06d2-llm).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The chat model sits in the middle of the usual zigzag: the passages go in, an order comes out. Pointwise scoring shows as one bar per passage; listwise shows as one ranked table. The Intercom story runs on the same zigzag: the hosted reranker is a globe, then the chat model, then a small cross-encoder (a funnel). The teacher analogy is a senior engineer, a checklist (a receipt) and a junior engineer. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'No extra model', styles: 'Pointwise and listwise', code: 'A reply in JSON', study: 'A small gain, a big bill', fin: 'A real story in three acts', teacher: 'The chat model as teacher', result: 'The student wins', moral: 'The moral' };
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


  // the passages -(U)-> the chat model -(V)-> the new order
  var Ch = { docs: G.docs(-252, -14), m: G.model(-112, 56), out: G.odds(28, -14, 4, 3), tab: G.table(28, -14, 4, 1), rec: G.receipt(28, -14) };
  // cross-encoder -(U)-> the scales <-(V)- chat model; the scales -(V)-> the time
  var St = { ce: G.funnel(-252, -14), llm: G.model(-252, 126), sc: G.scales(-112, 56), sw: G.stopwatch(28, -14), odds: G.odds(28, -14, 4, 3) };
  // your bot -(U)-> the reranker -(V)-> the bill or the time
  var Fn = { app: G.app(-252, -14), rr: G.globe(-112, 56), out: G.coins(28, -14, 2) };
  // senior -(U)-> the checklist -(V)-> junior
  var Tc = { sr: G.person(-252, -14), list: G.receipt(-112, 56), jr: G.person(28, -14) };
  // the test set -(U)-> the small cross-encoder -(V)-> the score
  var Rs = { tab: G.table(-252, -14, 4, 2), ce: G.funnel(-112, 56), g: G.gauge(28, -14) };

  var BARS = [{ label: 'p1', p: .3, t: '3' }, { label: 'p2', p: .9, t: '9' }, { label: 'p3', p: .5, t: '5' }, { label: 'p4', p: .7, t: '7' }];
  function chat(lt, o) {
    var a = D.Connect(Ch.docs, Ch.m, {}), b = D.Connect(Ch.m, o.mode === 'list' ? Ch.tab : o.mode === 'json' ? Ch.rec : Ch.out, { variant: o.bad ? 'dashed' : undefined });
    var right = o.mode === 'list' ? D.Table({ x: Ch.tab.x, y: Ch.tab.y, rows: 4, cols: 1, hl: [0], highlight: o.hiOut }) :
      o.mode === 'json' ? D.Receipt({ x: Ch.rec.x, y: Ch.rec.y, lines: 4, total: o.bad ? '?' : '{ }', highlight: o.hiOut }) :
      D.Odds({ x: Ch.out.x, y: Ch.out.y, gap: 3, max: 90, pct: false, bars: BARS.slice(0, o.n == null ? 4 : o.n), highlight: o.hiOut });
    var ents = D.Docs({ x: Ch.docs.x, y: Ch.docs.y, count: 4 }) + D.Model({ x: Ch.m.x, y: Ch.m.y, highlight: o.hiM }) + right;
    var over = name(Ch.docs, 'The passages', 'file') + name(Ch.m, 'The chat model', null, 'plain', -24) +
      (o.mode === 'list' ? name(Ch.tab, o.out || 'One order') : o.mode === 'json' ? name(Ch.rec, o.out || 'Reply in JSON') : P({ x: Ch.out.x + 70, y: Ch.out.y + 62, text: o.out || 'Score each, 0 to 10', tone: 'plain' }));
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.6, o.bad ? 'poison' : 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = chat(lt, { hiM: lt >= f(0, .5), n: lt >= f(0, .7) ? 4 : 0 });
      r.over += col(0, 'every reranker: one more model', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'or: ask the chat model', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'it grades the passages', 'mint', inA(lt, f(0, .85)), 'check');
      return r;
    },

    styles: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, list = lt >= L[1];
      var r = chat(lt, { mode: list ? 'list' : null, hiOut: true, n: list ? 4 : Math.min(4, Math.floor(Math.max(0, lt - L[0]) / 1.1)) });
      r.over += col(0, 'pointwise: one at a time', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'a score, 0 to 10', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'listwise: all in one prompt', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'the model returns an order', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    code: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bad = lt >= f(1, .2);
      var r = chat(lt, { mode: 'json', bad: bad, hiOut: true, out: bad ? 'Does not parse' : 'Reply in JSON' });
      r.over += col(0, 'pointwise, in one call', 'violet', inA(lt, f(0, .2)), 'file');
      r.over += col(1, 'JSON keyed by passage id', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'easy to start, and slow', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, 'parse it with care', 'danger', inA(lt, f(1, .25)));
      r.over += col(5, 'no parse: keep hybrid order', 'mint', inA(lt, f(1, .65)), 'check');
      r.over += col(6, 'the answer still goes out', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    study: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, runs = lt >= L[1], k = Math.floor(lt / 1.3) % 2;
      var a = D.Connect(St.ce, St.sc, {}), b = D.Connect(St.llm, St.sc, {}), c = D.Connect(St.sc, runs ? St.odds : St.sw, {});
      var J = [[.7, .4, .9, .5], [.5, .6, .8, .3]][k];
      var ents = D.Funnel({ x: St.ce.x, y: St.ce.y, in: 2, out: 1 }) + D.Model({ x: St.llm.x, y: St.llm.y, highlight: true }) +
        D.Scales({ x: St.sc.x, y: St.sc.y, tilt: lt >= f(0, .3) ? -1 : 0, left: 'blue', right: 'blue' }) +
        (runs ? D.Odds({ x: St.odds.x, y: St.odds.y, gap: 3, max: 90, pct: false, bars: J.map(function (p, i) { return { label: 'p' + (i + 1), p: p }; }), highlight: true })
          : D.Stopwatch({ x: St.sw.x, y: St.sw.y, value: .2 + .7 * cl((lt - f(0, .5)) / 3), highlight: lt >= f(0, .5) }));
      var over = name(St.ce, 'Cross-encoder', null, 'plain', -24) + name(St.llm, 'Listwise chat model') + name(St.sc, 'Slightly better') +
        (runs ? P({ x: St.odds.x + 70, y: St.odds.y + 62, text: 'Run ' + (k + 1) + ', temperature 0', tone: 'plain' }) : name(St.sw, 'The bill and the wait'));
      over += col(0, 'ZeroEntropy, a vendor study', 'plain', inA(lt, f(0, .15)), 'file');
      over += col(1, 'chat model: slightly better', 'mint', inA(lt, f(0, .4)));
      over += col(2, '9x the cost', 'danger', inA(lt, f(0, .7)));
      over += col(3, '35x the latency', 'danger', inA(lt, f(0, .9)));
      over += col(5, 'scores vary between runs', 'sand', inA(lt, f(1, .4)));
      over += col(6, 'even at temperature 0', 'sand', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1.2, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    fin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, act2 = lt >= L[1];
      var a = D.Connect(Fn.app, Fn.rr, {}), b = D.Connect(Fn.rr, Fn.out, {});
      var ents = D.App({ x: Fn.app.x, y: Fn.app.y }) + (act2 ? D.Model({ x: Fn.rr.x, y: Fn.rr.y, highlight: true }) : D.Globe({ x: Fn.rr.x, y: Fn.rr.y, highlight: true })) +
        (act2 ? D.Stopwatch({ x: Fn.out.x, y: Fn.out.y, value: lt < f(1, .65) ? .85 : .2, highlight: true }) : D.Coins({ x: Fn.out.x, y: Fn.out.y, stacks: [6, 8], highlight: lt >= f(0, .6) }));
      var over = name(Fn.app, 'Fin, at Intercom', 'user') + name(Fn.rr, act2 ? 'A chat model' : 'Cohere Rerank 3.5', null, 'plain', -24) +
        name(Fn.out, act2 ? (lt < f(1, .65) ? 'About 5 s more' : 'About 0.9 s') : 'Costly');
      over += col(0, 'act 1: rent a reranker', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'Cohere Rerank 3.5: costly', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'act 2: a chat model reranks', 'violet', inA(lt, f(1, .15)));
      over += col(4, 'better answers', 'mint', inA(lt, f(1, .35)), 'check');
      over += col(5, 'at first: about +5 s', 'danger', inA(lt, f(1, .55)));
      over += col(6, 'tuned to about 0.9 s', 'mint', inA(lt, f(1, .85)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    teacher: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var a = D.Connect(Tc.sr, Tc.list, {}), b = D.Connect(Tc.list, Tc.jr, {});
      var ents = D.Person({ x: Tc.sr.x, y: Tc.sr.y, role: 'engineer', face: 'right', highlight: lt < f(0, .55) }) + D.Receipt({ x: Tc.list.x, y: Tc.list.y, lines: 4, highlight: lt >= f(0, .55) && lt < f(0, .8) }) +
        D.Person({ x: Tc.jr.x, y: Tc.jr.y, role: 'student', face: 'left', highlight: lt >= f(0, .8) });
      var over = name(Tc.sr, map ? 'The chat model' : 'Senior engineer', 'user') + name(Tc.list, map ? 'Its scores' : 'A checklist', 'file') +
        name(Tc.jr, map ? 'Small cross-encoder' : 'Junior engineer', 'user');
      over += col(0, 'act 3: the model teaches', 'violet', inA(lt, f(0, .15)));
      over += col(1, 'senior: slow and good', 'plain', inA(lt, f(0, .45)));
      over += col(2, 'junior: applies it fast', 'plain', inA(lt, f(0, .85)));
      over += col(4, 'senior: the chat model', 'violet', inA(lt, f(1, .2)));
      over += col(5, 'checklist: its scores', 'violet', inA(lt, f(1, .45)));
      over += col(6, 'junior: trained on them', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.6, 'msg', false, 'rect') + loop(b.pts, lt, 1.1, 99, 1.1, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    result: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, up = cl((lt - f(0, .4)) / 2.5);
      var a = D.Connect(Rs.tab, Rs.ce, {}), b = D.Connect(Rs.ce, Rs.g, {});
      var ents = D.Table({ x: Rs.tab.x, y: Rs.tab.y, rows: 4, cols: 2 }) + D.Funnel({ x: Rs.ce.x, y: Rs.ce.y, in: 2, out: 1, highlight: lt >= L[1] }) +
        D.Gauge({ x: Rs.g.x, y: Rs.g.y, value: .57 + .095 * up, highlight: lt < L[1] });
      var over = name(Rs.tab, 'Offline test') + name(Rs.ce, 'The trained model', null, 'plain', -24) + name(Rs.g, 'NDCG@10');
      over += col(0, 'it beat Cohere offline', 'mint', inA(lt, f(0, .2)), 'check');
      over += col(1, 'NDCG@10: a ranking score', 'plain', inA(lt, f(0, .45)));
      over += col(2, '0.570 to 0.665', 'mint', inA(lt, f(0, .85)), 'check');
      over += col(4, 'about 80% cheaper', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(5, 'same 150 ms', 'plain', inA(lt, f(1, .55)));
      over += col(6, "Intercom's own numbers", 'sand', inA(lt, f(1, .85)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = chat(lt, { mode: 'list', hiOut: true });
      r.over += col(0, 'a chat model can rerank', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'and teach a small reranker', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, 'measure the latency', 'sand', inA(lt, f(0, .7)));
      r.over += col(3, 'parse with care', 'sand', inA(lt, f(0, .9)));
      r.over += col(5, 'next: pool, price, when', 'plain', inA(lt, f(1, .4)));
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

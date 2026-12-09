/* House 3D frames for "Pool size, price, and when reranking helps" (w06d2-pool).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The pool is the funnel in the middle of the usual zigzag: search fills it, and top k leaves it. The hiring callback reuses the recruiter and the interviewer from the first video of Reranking. The price scenes send forty chunks to a hosted reranker (a globe) or to the chat model, and the bill comes back as a receipt. The latency scene is a diamond: the cross-encoder and the chat model race to one stopwatch. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two numbers', edges: 'Too small, too big', shortlist: 'The shortlist', helps: 'Does it help?', price: 'The price, by hand', others: 'Two more options', budget: 'The real budget', moral: 'The moral' };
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


  // search -(U)-> the pool -(V)-> top k
  var Pp = { vdb: G.vdb(-252, -14), rr: G.funnel(-112, 56), out: G.docs(28, -14) };
  // resumes -(U)-> the recruiter -(V)-> the interviewer
  var Hr = { pile: G.docs(-252, -14), rec: G.person(-112, 56), int: G.person(28, -14) };
  // the chunks -(U)-> the reranker -(V)-> top-20 failures
  var Hp = { docs: G.docs(-252, -14), rr: G.funnel(-112, 56), odds: G.odds(28, -14, 2, 3) };
  // forty chunks -(U)-> the reranker -(V)-> the bill
  var Pc = { docs: G.docs(-252, -14), rr: G.globe(-112, 56), bill: G.receipt(28, -14) };
  // the bot -(V)-> cross-encoder, -(U)-> chat model; both -> the stopwatch
  var Bd = { app: G.app(-252, 56), ce: G.funnel(-112, -14), llm: G.model(-112, 126), sw: G.stopwatch(28, 56) };

  function pool(lt, o) {
    var a = D.Connect(Pp.vdb, Pp.rr, {}), b = D.Connect(Pp.rr, Pp.out, { variant: o.fail ? 'dashed' : undefined });
    var ents = D.VectorDB({ x: Pp.vdb.x, y: Pp.vdb.y, highlight: o.hi === 0 }) + D.Funnel({ x: Pp.rr.x, y: Pp.rr.y, in: o.inN || 7, out: 2, highlight: o.hi === 1, dim: o.fail }) +
      D.Docs({ x: Pp.out.x, y: Pp.out.y, count: o.outN || 4, highlight: o.hi === 2 });
    var over = name(Pp.vdb, 'Hybrid search', 'database') + name(Pp.rr, o.pool || 'Pool: 20 in', null, 'plain', -24) + name(Pp.out, o.out || 'Top k: 4 out');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, o.fail ? 'poison' : 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function bill(lt, o) {
    var a = D.Connect(Pc.docs, Pc.rr, {}), b = D.Connect(Pc.rr, Pc.bill, {});
    var ents = D.Docs({ x: Pc.docs.x, y: Pc.docs.y, count: 40 }) + (o.chat ? D.Model({ x: Pc.rr.x, y: Pc.rr.y, highlight: o.hiR }) : D.Globe({ x: Pc.rr.x, y: Pc.rr.y, highlight: o.hiR })) +
      D.Receipt({ x: Pc.bill.x, y: Pc.bill.y, lines: 3, total: o.total, highlight: o.hiB });
    var over = name(Pc.docs, o.docs || '40 chunks, 1 question', 'file', null, -42) + name(Pc.rr, o.who, null, 'plain', -24) + name(Pc.bill, o.per || 'Per 1,000 questions');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = pool(lt, { hi: lt < f(0, .45) ? 1 : 2 });
      r.over += col(0, 'pool: how many go in', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'top k: how many come out', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'start: 20 in, 4 out', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'then measure', 'sand', inA(lt, f(0, .95)));
      return r;
    },

    edges: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, s = lt < L[1] ? 0 : lt < f(1, .6) ? 1 : 2;
      var r = pool(lt, [{ hi: 1, inN: 2, pool: 'Pool: 4 in' }, { hi: 1, inN: 9, pool: 'Pool: 40 in' }, { hi: 2, outN: 1, out: 'Top k: 1 out' }][s]);
      r.over += col(0, '4 in, 4 out: a shuffle', 'danger', inA(lt, f(0, .4)));
      r.over += col(1, 'you pay, you gain little', 'sand', inA(lt, f(0, .85)));
      r.over += col(3, 'bigger pool: more recall', 'mint', inA(lt, f(1, .2)), 'check');
      r.over += col(4, 'each extra pair: more time', 'sand', inA(lt, f(1, .45)));
      r.over += col(5, 'top k too small', 'danger', inA(lt, f(1, .7)));
      r.over += col(6, 'drops a needed chunk', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    shortlist: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1]) {
        var r = pool(lt, { fail: lt < f(1, .55), hi: lt < f(1, .55) ? 1 : 0, out: lt < f(1, .55) ? 'Top k: 4 out' : 'Hybrid order' });
        r.over += col(0, 'reranker fails or times out', 'danger', inA(lt, f(1, .15)));
        r.over += col(1, 'fall back: hybrid order', 'mint', inA(lt, f(1, .55)), 'check');
        r.over += col(2, 'never fail the whole answer', 'violet', inA(lt, f(1, .85)));
        return r;
      }
      var a = D.Connect(Hr.pile, Hr.rec, {}), b = D.Connect(Hr.rec, Hr.int, {});
      var ents = D.Docs({ x: Hr.pile.x, y: Hr.pile.y, count: 500 }) + D.Person({ x: Hr.rec.x, y: Hr.rec.y, role: 'staff', face: 'right', highlight: true }) +
        D.Person({ x: Hr.int.x, y: Hr.int.y, role: 'engineer', face: 'left' });
      var over = name(Hr.pile, 'Resumes', 'file') + name(Hr.rec, 'The shortlist', 'user') + name(Hr.int, 'The interviews', 'user');
      over += col(0, 'the pool: the shortlist', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'too short: no call', 'danger', inA(lt, f(0, .55)));
      over += col(2, 'too long: no time left', 'sand', inA(lt, f(0, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.1, 'msg', false, 'rect') + loop(b.pts, lt, 1.2, 99, 2.2, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    helps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < L[1] ? 0 : lt < f(1, .55) ? 1 : 2;
      var BARS = [{ label: 'before', p: .87, t: '2.9%' }, { label: 'after', p: .57, t: '1.9%' }];
      var a = D.Connect(Hp.docs, Hp.rr, {}), b = D.Connect(Hp.rr, Hp.odds, {});
      var ents = D.Docs({ x: Hp.docs.x, y: Hp.docs.y }) + D.Funnel({ x: Hp.rr.x, y: Hp.rr.y, in: 7, out: 2, highlight: lt < L[1] }) +
        D.Odds({ x: Hp.odds.x, y: Hp.odds.y, gap: 4, max: 90, pct: false, bars: BARS.slice(0, n), highlight: lt >= L[1] && lt < L[2] });
      var over = name(Hp.docs, 'Your chunks', 'file') + name(Hp.rr, 'Rerank or not?', null, 'plain', -24) + P({ x: Hp.odds.x + 70, y: Hp.odds.y + 62, text: 'Top-20 failures', tone: 'plain' });
      over += col(0, 'FinRAG-QA: bank reports', 'plain', inA(lt, f(0, .2)), 'file');
      over += col(1, 'strong first stage: it hurt', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'Redis: some queries, no gain', 'sand', inA(lt, f(0, .85)));
      over += col(4, 'Anthropic: 2.9% to 1.9%', 'mint', inA(lt, f(1, .5)), 'check');
      over += col(6, 'it depends on the data', 'violet', inA(lt, f(2, .2)));
      over += col(7, 'run both on your questions', 'mint', inA(lt, f(2, .5)), 'check');
      over += col(8, 'the build lesson: compare.py', 'plain', inA(lt, f(2, .85)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    price: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, lite = lt >= f(1, .85);
      var r = bill(lt, { who: lite ? 'Voyage rerank-3-lite' : 'Voyage rerank-3', hiR: lt >= L[1] && lt < f(1, .5), hiB: lt >= f(1, .5), total: lt < f(1, .55) ? '?' : lite ? '$0.34' : '$0.86' });
      r.over += col(0, 'example prices only', 'sand', inA(lt, f(0, .15)));
      r.over += col(1, '40 chunks x 400 tokens', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'question: about 30 tokens', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, '30 x 40 + 40 x 400', 'violet', inA(lt, f(1, .2)));
      r.over += col(5, '= 17,200 tokens a question', 'violet', inA(lt, f(1, .4)));
      r.over += col(6, 'rerank-3: $0.86 per 1,000', 'mint', inA(lt, f(1, .65)), 'check');
      r.over += col(7, 'lite: $0.34 per 1,000', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    others: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, chat = lt >= L[1];
      var r = bill(lt, { chat: chat, docs: chat ? '40 shorter passages' : null, who: chat ? 'Claude Haiku 5.5' : 'Cohere Rerank 4 Pro', hiR: true, hiB: lt >= f(0, .7) && !chat || lt >= f(1, .7), total: chat ? (lt >= f(1, .7) ? '$0.90' : '?') : (lt >= f(0, .7) ? '$2.50' : '?') });
      r.over += col(0, 'Rerank 4 Pro: per search', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, '1 search: up to 100 docs', 'plain', inA(lt, f(0, .45)));
      r.over += col(2, '$2.50 per 1,000 searches', 'sand', inA(lt, f(0, .8)), 'file');
      r.over += col(4, 'Intercom: ~8,000 tokens in', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, 'Haiku 5.5: ~$0.90 per 1,000', 'sand', inA(lt, f(1, .8)));
      return r;
    },

    budget: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, chat = lt >= f(1, .5);
      var a = D.Connect(Bd.app, Bd.ce, {}), b = D.Connect(Bd.app, Bd.llm, {}), c = D.Connect(Bd.ce, Bd.sw, {}), d = D.Connect(Bd.llm, Bd.sw, {});
      var ents = D.App({ x: Bd.app.x, y: Bd.app.y }) + D.Funnel({ x: Bd.ce.x, y: Bd.ce.y, in: 2, out: 1, highlight: lt >= L[1] && !chat }) +
        D.Model({ x: Bd.llm.x, y: Bd.llm.y, highlight: chat }) + D.Stopwatch({ x: Bd.sw.x, y: Bd.sw.y, value: lt < L[1] ? .5 : chat ? .9 : .1, highlight: lt >= L[1] });
      var over = name(Bd.app, 'Your bot', 'user') + P({ x: Bd.ce.x, y: Bd.ce.y - 44, text: 'Small cross-encoder', tone: 'plain' }) + name(Bd.llm, 'A chat model call') +
        name(Bd.sw, lt < L[1] ? 'The real budget' : chat ? 'About +1 s' : 'A fraction of 1 s');
      over += col(0, 'each option: a few $ or less', 'mint', inA(lt, f(0, .3)), 'check');
      over += col(1, 'small next to the answers', 'plain', inA(lt, f(0, .6)));
      over += col(2, 'the real budget: latency', 'violet', inA(lt, f(0, .9)));
      over += col(4, 'cross-encoder: 20 in < 1 s', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(5, 'chat model: about +1 s', 'sand', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, .8, 'msg', false, 'rect') + loop(d.pts, lt, 1, 99, 2.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = pool(lt, { hi: 2 });
      r.over += col(0, 'start: 20 in, 4 out', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'not always a help: measure', 'sand', inA(lt, f(0, .55)));
      r.over += col(2, 'watch the latency', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, 'next: Query rewriting', 'plain', inA(lt, f(1, .4)));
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

/* House 3D frames for "Fixing follow-ups with standalone questions" (w06d3-standalone).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', weak: 'The weak link', train: 'Train the users?', librarian: 'A reference librarian',
    rewrite: 'Rewrite, then search', name: 'A standalone question', guard: 'When rewrites go wrong', moral: 'The moral' };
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
  // Chat: one column at the top right, the person's message over the bot's reply
  function chat(text, tone, a, row) { return fade(Say({ x: 230, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 260 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-224, -42), app: G.app(-112, 14), vdb: G.vdb(0, -42), llm: G.model(0, 70) };
  var F = { lens: G.lens(-112, -28), docs: G.docs(28, 42) };
  var T2 = { cust: G.person(-168, -14), app: G.app(0, 70) };
  var E = { you: G.person(-196, -14), lib: G.person(-56, 56), shelf: G.shelf(84, -14) };
  var W = { app: G.app(-168, 28), rw: G.model(-28, -42), vdb: G.vdb(112, 28), log: G.ledger(-196, -84) };

  function pipeline(lt, o) {
    var a = D.Connect(W.app, W.rw, { variant: o.ask ? 'solid' : 'dashed' }), b = D.Connect(W.rw, W.vdb, { variant: o.search ? 'solid' : 'dashed' });
    var ents = D.App({ x: W.app.x, y: W.app.y, highlight: o.hiA }) +
      fade(D.Model({ x: W.rw.x, y: W.rw.y, mat: o.mat || 'violet', glow: o.hiR, highlight: o.hiR }), o.rwA == null ? 1 : o.rwA) +
      D.VectorDB({ x: W.vdb.x, y: W.vdb.y, hit: o.hit ? [o.hit] : null, highlight: o.hiV });
    var over = name(W.app, 'Your app', 'server') + fade(name(W.rw, 'Rewriter (LLM)', 'zap'), o.rwA == null ? 1 : o.rwA) + name(W.vdb, 'Hybrid search', 'database');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E2) {
      var l1 = D.Connect(A.cust, A.app, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.app, A.vdb, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var l3 = D.Connect(A.app, A.llm, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var wrong = lt >= L[3];
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: lt >= L[2] && lt < L[3] }) + D.App({ x: A.app.x, y: A.app.y }) +
        D.VectorDB({ x: A.vdb.x, y: A.vdb.y, hit: lt >= L[2] + 1.6 ? ['#e8a39a'] : (lt >= L[1] + 1 ? ['#9fd28f'] : null) }) +
        D.Model({ x: A.llm.x, y: A.llm.y, mat: wrong ? 'orange' : 'blue', highlight: wrong && lt < L[4] });
      var over = name(A.cust, 'Customer', 'user') + name(A.app, 'Your bot', 'server') + name(A.vdb, 'Hybrid search', 'database') + name(A.llm, 'LLM', 'zap');
      over += chat('What time do I pay by for same-day posting?', 'ask', inA(lt, L[1]) * outA(lt, L[2]));
      over += chat('Pay before the cutoff time.', 'good', inA(lt, L[1] + 2.2) * outA(lt, L[2]), 1);
      over += chat('And on weekends?', 'ask', inA(lt, L[2]));
      over += pill(A.vdb.x + 150, A.vdb.y + 20, 'search gets: "and on weekends?"', 'danger', inA(lt, L[2] + 1.2));
      over += chat('A confident answer, from random weekend text.', 'bad', inA(lt, L[3]), 1);
      over += rail('Why does a three-word follow-up break a good bot?', 'ink', inA(lt, L[4]), 2);
      var pk = ride(l1.pts, lt, L[1], .9, 'req') + ride(l2.pts, lt, L[1] + .9, .8, 'req') + ride(l3.pts, lt, L[1] + 1.7, .8, 'msg', false, 'rect') +
        ride(l1.pts, lt, L[2], .9, 'req') + ride(l2.pts, lt, L[2] + .9, .8, 'req') + ride(l2.pts, lt, L[2] + 1.7, .8, 'msg', true, 'rect') +
        ride(l3.pts, lt, L[3], .9, 'msg', false, 'rect') + ride(l1.pts, lt, L[3] + .9, .9, 'back', true);
      return { links: l1.svg + l2.svg + l3.svg, ents: ents, packets: pk, over: over };
    },
    weak: function (lt, L, E2) {
      var a = D.Connect(F.lens, F.docs, { variant: lt >= L[3] ? 'solid' : 'dashed' });
      var ents = D.Lens({ x: F.lens.x, y: F.lens.y, highlight: lt < L[1] || (lt >= L[3] && lt < L[4]) }) + D.Docs({ x: F.docs.x, y: F.docs.y, count: 34, highlight: lt >= L[4] });
      var over = name(F.lens, 'Search', 'eye') + name(F.docs, 'Your chunks', 'file');
      over += rail('search matches only the text that it gets', 'ink', inA(lt, L[0]), 0);
      over += pill(250, -60, 'how much is it?', 'sand', inA(lt, L[1]));
      over += pill(250, -26, 'fees?', 'sand', inA(lt, L[1] + .5));
      over += pill(250, 8, 'autopy', 'sand', inA(lt, L[1] + 1.0));
      over += pill(250, 60, 'and on weekends?', 'violet', inA(lt, L[2]));
      over += pill(F.lens.x, G.under(F.lens) + 34, 'no subject: nothing to match', 'danger', inA(lt, L[3]));
      over += pill(F.docs.x, G.under(F.docs) + 34, 'random weekend text', 'danger', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[3], 99, 1.2, 'req');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    train: function (lt, L, E2) {
      var a = D.Connect(T2.cust, T2.app, { variant: lt >= L[3] ? 'solid' : 'dashed' });
      var ents = D.Person({ x: T2.cust.x, y: T2.cust.y, role: 'customer', face: 'right', highlight: lt < L[3] }) + D.App({ x: T2.app.x, y: T2.app.y, highlight: lt >= L[3] });
      var over = name(T2.cust, 'Customer', 'user') + name(T2.app, 'Your code', 'server');
      over += rail('Ask customers to type full questions?', 'ink', inA(lt, L[0]) * outA(lt, L[3]), 0);
      over += pill(T2.cust.x, G.under(T2.cust) + 34, 'you cannot train users', 'danger', inA(lt, L[1]));
      over += fade(Say({ x: 180, y: -120, text: 'It bounced.', tone: 'ask', tail: 'bl' }), inA(lt, L[2]));
      over += pill(180, -70, 'the docs say: returned', 'sand', inA(lt, L[2] + 1.6));
      over += rail('Fix the question in code, before you search.', 'mint', inA(lt, L[3]), 0);
      var pk = loop(a.pts, lt, L[3], 99, 1.2, 'req');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    librarian: function (lt, L, E2) {
      var a = D.Connect(E.you, E.lib, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(E.lib, E.shelf, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var ents = D.Shelf({ x: E.shelf.x, y: E.shelf.y, highlight: lt >= L[2] && lt < L[3] }) +
        D.Person({ x: E.you.x, y: E.you.y, role: 'person', face: 'right', highlight: lt >= L[1] && lt < L[2] }) +
        D.Person({ x: E.lib.x, y: E.lib.y, role: 'librarian', face: 'right', highlight: lt < L[1] || lt >= L[2] && lt < L[3] });
      var over = name(E.you, 'You', 'user') + name(E.lib, 'Librarian', 'user') + name(E.shelf, 'Catalog', 'file');
      over += fade(Say({ x: -230, y: -150, text: 'That thing about weekends you mentioned.', tone: 'ask', tail: 'bl', max: 220 }), inA(lt, L[1]));
      over += pill(170, -120, 'payment posting, weekends and holidays', 'mint', inA(lt, L[2] + .8));
      over += pill(E.you.x, G.under(E.you) + 34, '= the follow-up', 'violet', inA(lt, L[3]));
      over += pill(E.lib.x + 90, G.under(E.lib) + 34, '= the rewrite step', 'violet', inA(lt, L[3] + .9));
      over += pill(E.shelf.x + 40, G.under(E.shelf) + 34, '= search', 'violet', inA(lt, L[3] + 1.8));
      over += rail('a librarian knows the subject · the model can guess wrong', 'danger', inA(lt, L[4] + 1.2), 2);
      var pk = loop(a.pts, lt, L[1], L[2], 1.2, 'req') + loop(b.pts, lt, L[2] + .6, L[3], 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    rewrite: function (lt, L, E2) {
      var p = pipeline(lt, { ask: lt >= L[1], search: lt >= L[3], rwA: inA(lt, L[0]), hiR: lt >= L[1] && lt < L[4], hiV: lt >= L[4], hit: lt >= L[4] ? '#9fd28f' : null });
      var over = p.over;
      over += pill(W.app.x, G.under(W.app) + 38, 'history: the last 6 messages', 'sand', inA(lt, L[1]));
      over += pill(W.app.x, G.under(W.app) + 72, 'new: and on weekends?', 'violet', inA(lt, L[1] + .8));
      over += rail('What does "and on weekends?" become?', 'ink', inA(lt, L[2]) * outA(lt, L[3]), 0);
      over += rail('Do payments made on weekends post the same day?', 'mint', inA(lt, L[3]), 0);
      over += pill(W.vdb.x + 40, G.under(W.vdb) + 34, 'cutoff-times chunks on top', 'mint', inA(lt, L[4] + .8));
      var pk = loop(p.a.pts, lt, L[1], L[3], 1.2, 'msg', false, 'rect') + loop(p.b.pts, lt, L[3], 99, 1.2, 'req');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    name: function (lt, L, E2) {
      var skip = lt >= L[3];
      var p = pipeline(lt, { ask: !skip, search: true, rwA: skip ? .35 : 1, hiR: lt >= L[1] && lt < L[3], hiA: skip, hit: '#9fd28f' });
      var over = p.over;
      over += pill(W.rw.x, -120, 'carries the missing context', 'sand', inA(lt, L[1]));
      over += pill(W.rw.x, -86, 'the cheapest rewrite · the one chat bots need most', 'violet', inA(lt, L[2]));
      over += pill(W.app.x, G.under(W.app) + 34, 'no history: skip the model call', 'mint', inA(lt, L[3]));
      var pk = skip ? '' : loop(p.a.pts, lt, 0, L[3], 1.2, 'msg', false, 'rect');
      pk += loop(p.b.pts, lt, 0, 99, 1.2, 'req');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    guard: function (lt, L, E2) {
      var bad = lt >= L[1] && lt < L[2];
      var p = pipeline(lt, { ask: true, search: true, mat: bad ? 'orange' : 'violet', hiR: bad, hit: bad ? '#e8a39a' : '#9fd28f' });
      var ents = p.ents + fade(D.Ledger({ x: W.log.x, y: W.log.y, rows: 6, highlight: lt >= L[3] && lt < L[4] }), inA(lt, L[3]));
      var over = p.over + fade(name(W.log, 'Log: raw and rewrite', 'file'), inA(lt, L[3]));
      over += rail('Rewrites can go wrong too.', 'ink', inA(lt, L[0]), 0);
      over += pill(170, -100, 'history: AutoPay and cutoff times', 'sand', inA(lt, L[1]));
      over += pill(170, -66, 'rewrite: about the wrong topic', 'danger', inA(lt, L[1] + 1.6));
      over += pill(170, -32, 'keep the history short', 'mint', inA(lt, L[2]));
      over += pill(W.app.x + 30, G.under(W.app) + 34, 'rewrite: for search only', 'violet', inA(lt, L[4]));
      over += pill(W.app.x + 30, G.under(W.app) + 68, 'chat history: the words of the user', 'violet', inA(lt, L[4] + 1.2));
      var pk = loop(p.a.pts, lt, 0, 99, 1.2, 'msg', false, 'rect') + loop(p.b.pts, lt, .6, 99, 1.2, 'req');
      return { links: p.links, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var p = pipeline(lt, { ask: true, search: true, hiR: lt >= L[2], hit: '#9fd28f' });
      var over = p.over;
      over += rail('Why does a three-word follow-up break a good bot?', 'ink', inA(lt, L[0]) * outA(lt, L[2]), 0);
      over += pill(W.vdb.x + 40, G.under(W.vdb) + 34, 'search matches only the text that it gets', 'sand', inA(lt, L[1]));
      over += rail('Rewrite every follow-up into a standalone question.', 'violet', inA(lt, L[2]), 0);
      over += pill(-240, 144, 'log both versions', 'mint', inA(lt, L[3]));
      over += pill(-240, 178, 'next: several rewrites of one question', 'plain', inA(lt, L[4]));
      var pk = loop(p.a.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect') + loop(p.b.pts, lt, L[2] + .6, 99, 1.2, 'req');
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
    big.innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[0]) / .4).toFixed(3) + '">Standalone question</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

/* House 3D frames for "Three ways to give a model your facts" (w05d1-options).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', why: 'Why it guesses', paste: 'The obvious fix', exam: 'An open-book exam', guess: 'Make a guess', name: 'Name it', limits: 'Where each one breaks', moral: 'The moral' };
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
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  function railL(text, tone, a, row) { return fade(P({ x: -110, y: row ? -118 : -152, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function chat(text, tone, a, row) { return fade(Say({ x: 250, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-224, -42), bot: G.model(0, 70), docs: G.docs(224, -42) };
  var B = { web: G.globe(-224, -56), bot: G.model(0, 56), docs: G.docs(224, -56) };
  var C = { docs: G.docs(-154, 77), bud: { x: 0, y: 0 }, bot: G.model(154, -77) };
  var E = { shelf: G.shelf(-224, -84), lib: G.person(-112, -28), stu: G.person(0, 28), tch: G.person(140, -42) };
  var F = { docs: G.docs(-210, -21), vdb: G.vdb(-98, 35), bot: G.model(14, -21), ex: G.docs(70, -147), train: G.hourglass(182, -91), box: G.container(294, -35) };
  var Sy = { app: G.app(28, -14), cust: G.person(154, -77), llm: G.model(154, 49), vdb: G.vdb(-70, -63), docs: G.docs(-168, -112), train: G.hourglass(266, -7), ex: G.docs(350, 35) };

  var S = {
    ask: function (lt, L) {
      var l1 = D.Connect(A.cust, A.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.docs, A.bot, { variant: lt >= L[4] ? 'cut' : 'off' });
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: lt < L[2] }) +
        D.Model({ x: A.bot.x, y: A.bot.y, mat: lt >= L[2] ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[3], highlight: lt >= L[2] && lt < L[3] }) +
        fade(D.Docs({ x: A.docs.x, y: A.docs.y, count: 5, highlight: lt >= L[3] && lt < L[4] }), lt >= L[3] ? 1 : .35);
      var over = name(A.cust, 'Customer', 'user') + name(A.bot, 'Support bot', 'zap') + fade(name(A.docs, 'Help center', 'file', lt >= L[3] ? 'mint' : 'plain'), lt >= L[3] ? 1 : .35);
      over += chat('When does AutoPay run?', 'ask', inA(lt, L[1]));
      over += chat('On the due date.', 'bad', inA(lt, L[2] + .5), 1);
      over += note(A.docs.x, G.under(A.docs) + 30, 'AutoPay: 2 days before the due date', 'mint', inA(lt, L[3]));
      over += rail('How do you hand a model the facts?', 'ink', inA(lt, L[4]), 1) ;
      var pk = ride(l1.pts, lt, L[1], 1.4, 'req') + ride(l1.pts, lt, L[2], 1.3, 'back', true);
      return { links: l1.svg + l2.svg, ents: ents, packets: pk, over: over };
    },
    why: function (lt, L) {
      var a = D.Connect(B.web, B.bot, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var b = D.Connect(B.docs, B.bot, { variant: lt >= L[4] ? 'dashed' : (lt >= L[2] ? 'cut' : 'off') });
      var ents = D.Globe({ x: B.web.x, y: B.web.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Model({ x: B.bot.x, y: B.bot.y, mat: lt >= L[3] && lt < L[4] ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[2], highlight: lt >= L[3] && lt < L[4] }) +
        D.Docs({ x: B.docs.x, y: B.docs.y, count: 5, highlight: lt >= L[4] });
      var over = name(B.web, 'Training data', 'globe') + name(B.bot, 'The model', 'zap') + name(B.docs, 'Your help center', 'file', lt >= L[4] ? 'mint' : 'plain');
      over += note(B.web.x, G.under(B.web) + 30, 'stops at the knowledge cutoff', 'sand', inA(lt, L[1]));
      over += note(B.docs.x, G.under(B.docs) + 30, 'never in the training data', 'danger', inA(lt, L[2]) * (lt < L[4] ? 1 : 0));
      over += note(B.bot.x, G.under(B.bot) + 30, 'rule: be accurate → no facts to be accurate with', 'danger', inA(lt, L[3]) * (lt < L[4] ? 1 : 0));
      over += rail('the wish: the right facts, at the moment of the question', 'violet', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[1], L[2], 1.4, 'msg', false, 'rect') + loop(b.pts, lt, L[4] + .5, 99, 1.6, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    paste: function (lt, L) {
      var cap = 12, big = lt >= L[2], n = big ? 18 : Math.round(2 + 6 * cl((lt - L[0]) / 3));
      var bud = { x: C.bud.x, y: C.bud.y, a: 14 * cap + 14, t: 8 };
      var a = D.Connect(C.docs, bud, { variant: 'solid', busy: lt < L[2] || (lt >= L[2] && lt < L[4]) }), b = D.Connect(bud, C.bot, { variant: 'solid' });
      var ents = D.Docs({ x: C.docs.x, y: C.docs.y, count: big ? 9 : 3, highlight: lt >= L[2] && lt < L[3] }) +
        D.Budget({ x: C.bud.x, y: C.bud.y, cap: cap, parts: [{ n: n, label: big ? 'dispute rules' : 'help center', mat: 'purple' }], highlight: lt >= L[3] && lt < L[5] }) +
        D.Model({ x: C.bot.x, y: C.bot.y, mat: lt >= L[4] ? 'orange' : 'blue' });
      var over = name(C.docs, big ? 'Dispute rules' : 'Help center', 'file') + note(-126, -42, 'Context window', 'plain', 1) + name(C.bot, 'The model', 'zap');
      over += rail('paste every doc into the prompt, on every call', 'sand', inA(lt, L[0]) * (lt < L[2] ? 1 : 0));
      over += note(150, 66, 'under 200,000 tokens: it fits', 'mint', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += rail('10,000 pages of dispute rules', 'sand', inA(lt, L[2]));
      over += note(150, 66, '≈ 8 million tokens: 40 times the line', 'danger', inA(lt, L[3]));
      over += note(150, 100, 'every token, on every call: billed', 'danger', inA(lt, L[4]));
      over += rail('Well. Not the fix we wanted, for big docs.', 'ink', inA(lt, L[5]), 1);
      var pk = loop(a.pts, lt, L[0], L[5], 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[4], L[5], 1.1, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    exam: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var withLib = on(3), links = '';
      var whole = D.Connect(E.shelf, E.stu, { variant: during(2, 3) ? 'solid' : 'dashed', busy: during(2, 3) });
      var a = D.Connect(E.shelf, E.lib, { variant: 'dashed' }), b = D.Connect(E.lib, E.stu, { variant: on(3) ? 'solid' : 'dashed' });
      var c = D.Connect(E.tch, E.stu, { variant: on(4) ? 'solid' : 'dashed' });
      links += withLib ? a.svg + b.svg : (on(2) ? whole.svg : '');
      if (on(4)) links += c.svg;
      var ents = D.Shelf({ x: E.shelf.x, y: E.shelf.y, highlight: during(2, 3) || during(7, 8) }) +
        fade(D.Person({ x: E.lib.x, y: E.lib.y, role: 'librarian', face: 'right', highlight: during(3, 4) || during(8, 9) }), inA(lt, L[3])) +
        D.Person({ x: E.stu.x, y: E.stu.y, role: 'student', face: 'right', highlight: during(1, 2) || during(6, 7) }) +
        fade(D.Person({ x: E.tch.x, y: E.tch.y, role: 'teacher', face: 'left', highlight: during(4, 5) || on(9) }), inA(lt, L[4]));
      var over = name(E.shelf, 'Library', 'file') + fade(name(E.lib, 'Librarian', 'user'), inA(lt, L[3])) + name(E.stu, 'Student', 'user') + fade(name(E.tch, 'Extra classes', 'user'), inA(lt, L[4]));
      over += rail('closed book: answers from memory', 'sand', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += rail('the whole library in the room: fine for a thin book', 'sand', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      over += rail('a librarian brings five pages for each question', 'sand', inA(lt, L[3]) * (lt < L[4] ? 1 : 0));
      over += rail('or a month of extra classes', 'sand', inA(lt, L[4]) * (lt < L[5] ? 1 : 0));
      over += note(E.stu.x, G.under(E.stu) + 30, 'student = the model', 'violet', inA(lt, L[6]));
      over += note(-236, 120, 'library in the room = long context', 'violet', inA(lt, L[7]));
      over += note(-40, -150, 'librarian = retriever · five pages = chunks: RAG', 'violet', inA(lt, L[8]));
      over += note(E.tch.x + 60, G.under(E.tch) + 30, 'extra classes = fine-tuning', 'violet', inA(lt, L[9]));
      var pk = (on(2) && !withLib ? loop(whole.pts, lt, L[2], L[3], 1.6, 'msg', false, 'rect') : '') +
        (withLib ? loop(b.pts, lt, L[3] + .3, L[4], 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[8], L[9], 1.2, 'msg', false, 'rect') : '') +
        loop(c.pts, lt, L[4] + .3, L[5], 1.3, 'write', false, 'rect') + loop(c.pts, lt, L[9], 99, 1.3, 'write', false, 'rect');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
      var a = D.Connect(F.docs, F.vdb, { variant: on(2) ? 'solid' : 'dashed' }), b = D.Connect(F.vdb, F.bot, { variant: on(2) ? 'solid' : 'dashed' });
      var c = D.Connect(F.ex, F.train, { variant: on(4) ? 'solid' : 'dashed' }), d = D.Connect(F.train, F.box, { variant: on(4) ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: F.docs.x, y: F.docs.y, count: 5, highlight: during(0, 2) }) +
        D.VectorDB({ x: F.vdb.x, y: F.vdb.y, hit: on(3) ? ['#9fd28f'] : null }) + D.Model({ x: F.bot.x, y: F.bot.y }) +
        fade(D.Docs({ x: F.ex.x, y: F.ex.y, count: 3 }) + D.Hourglass({ x: F.train.x, y: F.train.y, highlight: on(4) }) + D.Container({ x: F.box.x, y: F.box.y, label: 'v2' }), on(4) ? 1 : .3);
      var over = name(F.docs, 'Help center', 'file', during(0, 2) ? 'mint' : 'plain') + name(F.vdb, 'Retriever', 'search') + name(F.bot, 'The model', 'zap') +
        fade(name(F.ex, 'Examples', 'file') + name(F.train, 'Training run') + name(F.box, 'New model'), on(4) ? 1 : .3);
      over += note(F.docs.x, -84, 'AutoPay: 2 days → 3 days', 'sand', inA(lt, L[0]));
      over += fade(P({ x: 0, y: -186, text: '?', tone: 'ink' }), inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += note(80, 66, 'edit the doc · next answer: 3 days', 'mint', inA(lt, L[2]));
      over += note(F.vdb.x, G.under(F.vdb) + 30, 're-index one page · no training', 'mint', inA(lt, L[3]));
      over += note(F.box.x, G.under(F.box) + 30, 'new run · test · deploy', 'danger', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[2], L[4], 1.1, 'msg', false, 'rect') + loop(b.pts, lt, L[2] + .6, L[4], 1.1, 'msg', false, 'rect') +
        loop(c.pts, lt, L[4], 99, 1.8, 'write', false, 'rect') + loop(d.pts, lt, L[4] + 1.2, 99, 1.8, 'write', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) { return sys(lt, L, 'name'); },
    limits: function (lt, L) { return sys(lt, L, 'limits'); },
    moral: function (lt, L) { return sys(lt, L, 'moral'); }
  };
  // the real system, reused by the last three scenes: customer -V-> app -U-> model; help center -U-> (retriever) -U-> app;
  // examples -(-U)-> training run -(-V)-> model
  function sys(lt, L, k) {
    var on = function (i) { return lt >= L[i]; }, during = function (i, j) { return lt >= L[i] && (j == null || lt < L[j]); };
    var showLong = k === 'name' && during(1, 2), showRag = (k === 'name' && on(2)) || k === 'limits' || k === 'moral', showTune = (k === 'name' && on(3)) || (k === 'limits' && during(1, 3)) || k === 'moral';
    var c = D.Connect(Sy.cust, Sy.app, { heads: 'both', variant: 'dashed' }), m = D.Connect(Sy.app, Sy.llm, { heads: 'both', variant: 'dashed' });
    var links = c.svg + m.svg, l1, l2, l3, l4;
    if (showLong) { l1 = D.Connect(Sy.docs, Sy.app, { variant: 'solid', busy: true }); links += l1.svg; }
    if (showRag) { l1 = D.Connect(Sy.docs, Sy.vdb, { variant: 'dashed' }); l2 = D.Connect(Sy.vdb, Sy.app, { variant: 'solid' }); links += l1.svg + l2.svg; }
    if (showTune) { l3 = D.Connect(Sy.ex, Sy.train, { variant: 'solid' }); l4 = D.Connect(Sy.train, Sy.llm, { variant: 'solid' }); links += l3.svg + l4.svg; }
    var lens = k === 'limits' && on(4), badR = k === 'limits' && during(3);
    var ents = D.Docs({ x: Sy.docs.x, y: Sy.docs.y, count: 5, highlight: showLong }) +
      (showRag ? D.VectorDB({ x: Sy.vdb.x, y: Sy.vdb.y, highlight: k === 'name' && during(2, 3), hit: badR ? ['#f3b47f'] : ['#9fd28f'] }) : '') +
      (lens ? D.Lens({ x: -168, y: -28 }) : '') +
      D.App({ x: Sy.app.x, y: Sy.app.y }) +
      (showTune ? D.Docs({ x: Sy.ex.x, y: Sy.ex.y, count: 3 }) + D.Hourglass({ x: Sy.train.x, y: Sy.train.y, highlight: k === 'name' && on(3) }) : '') +
      D.Model({ x: Sy.llm.x, y: Sy.llm.y, highlight: k === 'limits' && during(1, 3), glow: k === 'limits' && during(1, 3) }) +
      D.Person({ x: Sy.cust.x, y: Sy.cust.y, role: 'customer', face: 'left' });
    var over = name(Sy.docs, 'Help center', 'file') + (showRag ? name(Sy.vdb, 'Retriever', 'search', badR ? 'danger' : 'plain') : '') + name(Sy.app, 'Your app', 'server') +
      name(Sy.llm, 'The model', 'zap') + name(Sy.cust, 'Customer', 'user') + (showTune ? name(Sy.train, 'Training run') + name(Sy.ex, 'Examples', 'file') : '');
    var pk = '';
    if (k === 'name') {
      if (showLong) pk += loop(l1.pts, lt, L[1], L[2], 1.6, 'msg', false, 'rect');
      if (on(2)) pk += loop(l2.pts, lt, L[2], 99, 1.1, 'msg', false, 'rect');
      if (on(3)) pk += loop(l3.pts, lt, L[3], 99, 1.3, 'write', false, 'rect') + loop(l4.pts, lt, L[3] + .7, 99, 1.3, 'write', false, 'rect');
      over += note(Sy.docs.x - 40, Sy.docs.y - 44, 'every page in the prompt', 'sand', inA(lt, L[1]) * (lt < L[2] ? 1 : 0));
      over += note(-60, 140, 'retrieve · augment · generate', 'violet', inA(lt, L[2]));
      over += note(300, -150, 'more training: new weights', 'sand', inA(lt, L[3]));
    }
    if (k === 'limits') {
      over += railL('Where does each one break?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0));
      over += note(300, -150, 'style: well · a new fact: poorly', 'sand', inA(lt, L[1]) * (lt < L[3] ? 1 : 0));
      over += note(Sy.llm.x, G.under(Sy.llm) + 30, 'source of this answer: ?', 'danger', inA(lt, L[2]) * (lt < L[3] ? 1 : 0));
      over += note(-60, 140, 'wrong pages in → a wrong answer out', 'danger', inA(lt, L[3]));
      over += railL('look first at what the retriever found', 'violet', inA(lt, L[4]));
      if (on(1) && !on(3)) pk += loop(l3.pts, lt, L[1], L[3], 1.3, 'write', false, 'rect') + loop(l4.pts, lt, L[1] + .7, L[3], 1.3, 'write', false, 'rect');
      if (on(3)) pk += loop(l2.pts, lt, L[3], 99, 1.2, 'poison', false, 'rect');
    }
    if (k === 'moral') {
      over += railL('How do you hand a model the facts?', 'ink', inA(lt, L[0]) * (lt < L[1] ? 1 : 0));
      over += note(Sy.docs.x - 40, Sy.docs.y - 44, 'small docs: in the prompt', 'mint', inA(lt, L[1]));
      over += note(-60, 140, 'large or changing docs: RAG', 'mint', inA(lt, L[2]));
      over += note(300, -150, 'behavior: fine-tuning', 'mint', inA(lt, L[3]));
      over += note(Sy.llm.x, G.under(Sy.llm) + 30, 'next: a size rule', 'sand', inA(lt, L[4]));
      pk += loop(l2.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect') + loop(l4.pts, lt, L[3], 99, 1.3, 'write', false, 'rect');
    }
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' ? '<div class="big" style="top:22px;font-size:30px">' + ['Long context', 'RAG', 'Fine-tuning'].map(function (w, i) {
      var lit = lt >= L[i + 1]; return '<span style="padding:2px 6px;border-radius:8px;' + (lit ? 'background:var(--green)' : 'opacity:.45') + '">' + w + '</span>'; }).join(' ') + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

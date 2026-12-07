/* House 3D frames for "Why vector search misses R03" (w06d1-slip).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', gist: 'The gist of a chunk', map: 'A map of meaning', clerks: 'Two clerks', word: 'A plain word match',
    where: 'Where the blur hurts', bounced: 'The other blind spot', moral: 'The moral' };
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
  // Chat: one column at the top right, the person's message over the bot's reply
  function chat(text, tone, a, row) { return fade(Say({ x: 250, y: row ? -138 : -184, text: text, tone: tone, tail: 'bl', max: 300 }), a); }

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-224, -42), bot: G.model(0, 70), vdb: G.vdb(224, -42) };
  var B = { docs: G.docs(-224, -70), emb: G.embedder(-84, 0), vdb: G.vdb(56, 70) };
  var Cm = { map: G.meaningMap(0, 28, 90) };
  var E = { shelf: G.shelf(0, -56), c1: G.person(-140, 14), c2: G.person(140, 14) };
  var F = { lens: G.lens(-224, -28), docs: G.docs(-84, 42) };
  var H = { docs: G.docs(-252, 14), card: G.card(-84, 14), form: G.form(84, 14), coins: G.coins(252, 14, 2) };
  var I = { cust: G.person(-168, -56), app: G.app(0, 28), lens: G.lens(140, 98), vdb: G.vdb(140, -42) };
  var J = { lens: G.lens(-168, -14), vdb: G.vdb(168, -14), rrf: G.podium(0, 70) };

  var S = {
    ask: function (lt, L, E2) {
      var l1 = D.Connect(A.cust, A.bot, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var l2 = D.Connect(A.bot, A.vdb, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var wrong = lt >= L[2];
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: lt < L[2] }) +
        D.Model({ x: A.bot.x, y: A.bot.y, mat: wrong ? 'orange' : 'blue', glow: lt >= L[1] && lt < L[3], highlight: wrong && lt < L[3] }) +
        D.VectorDB({ x: A.vdb.x, y: A.vdb.y, hit: lt >= L[1] + 2 ? ['#f3b47f'] : null, highlight: lt >= L[1] + 2 && lt < L[3] });
      var over = name(A.cust, 'Customer', 'user') + name(A.bot, 'Support bot', 'zap') + name(A.vdb, 'Vector search', 'database');
      over += chat('What does R03 mean?', 'ask', inA(lt, L[1]));
      over += chat('R01: not enough money in the account.', 'bad', inA(lt, L[2] + .3), 1);
      over += pill(A.vdb.x, G.under(A.vdb) + 34, '1st: R01 · 3rd: R03', 'danger', inA(lt, L[1] + 2.4));
      over += pill(A.cust.x, G.under(A.cust) + 34, 'R03 = no account found', 'mint', inA(lt, L[3]));
      over += rail('How can a search that understands meaning get this wrong?', 'ink', inA(lt, L[4]), 2);
      var pk = ride(l1.pts, lt, L[1], 1.1, 'req') + ride(l2.pts, lt, L[1] + 1.1, 1.0, 'req') + ride(l2.pts, lt, L[1] + 2.1, 1.0, 'msg', true, 'rect') +
        ride(l1.pts, lt, L[2], 1.1, 'back', true);
      return { links: l1.svg + l2.svg, ents: ents, packets: pk, over: over };
    },
    gist: function (lt, L, E2) {
      var a = D.Connect(B.docs, B.emb, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(B.emb, B.vdb, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: B.docs.x, y: B.docs.y, count: 1, highlight: lt >= L[3] && lt < L[5] }) +
        D.Embedder({ x: B.emb.x, y: B.emb.y, highlight: lt >= L[1] && lt < L[3] }) +
        D.VectorDB({ x: B.vdb.x, y: B.vdb.y, hit: lt >= L[2] ? ['#f3b47f'] : null, highlight: lt >= L[2] && lt < L[3] || lt >= L[5] });
      var over = name(B.docs, 'One chunk', 'file') + name(B.emb, 'Embedding model', 'zap') + name(B.vdb, 'Vector', 'database');
      over += pill(B.docs.x, -128, 'R03 No account found', 'plain', inA(lt, L[0]));
      over += pill(200, -150, 'one chunk → one list of numbers', 'violet', inA(lt, L[1]));
      over += pill(200, -116, 'the gist of the chunk', 'sand', inA(lt, L[2]));
      over += pill(200, -82, 'most words: bank · account · number', 'sand', inA(lt, L[3]));
      over += pill(B.docs.x, -94, 'R03: one small piece', 'violet', inA(lt, L[4]));
      over += pill(240, 0, 'R03 → [0.87, 0.13, 0.11]', 'plain', inA(lt, L[5]));
      over += pill(240, 34, 'R01 → [0.90, 0.10, 0.10]', 'plain', inA(lt, L[5] + .8));
      over += pill(240, 68, 'almost the same gist', 'danger', inA(lt, L[5] + 1.6));
      var pk = loop(a.pts, lt, L[1], L[3], 1.1, 'write', false, 'rect') + loop(b.pts, lt, L[1] + .7, L[3], 1.1, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    map: function (lt, L, E2) {
      var pts = [
        { u: -60, v: 40, color: '#a9c5e8', label: 'late fees' },
        { u: 30, v: 65, color: '#9fd28f', label: 'AutoPay' },
        { u: 62, v: -22, color: '#cbbae6', label: 'refunds' },
        { u: -4, v: -60, color: '#e8a39a' }, { u: 7, v: -68, color: '#e8a39a' }, { u: -3, v: -76, color: '#e8a39a' }, { u: 9, v: -59, color: '#e8a39a' },
        { u: 2, v: -67, color: '#f3b47f', label: 'question', ty: -10 }
      ];
      var d1 = (E2[1] - L[1]) / 3, show = [L[1], L[1] + d1, L[1] + 2 * d1, L[2] + .2, L[2] + .8, L[2] + 1.4, L[2] + 2.0, L[5]];
      var vis = pts.filter(function (p, i) { return lt >= show[i]; }).map(function (p, i) { return p; });
      var idx = []; pts.forEach(function (p, i) { if (lt >= show[i]) idx.push(i); });
      var P2 = idx.map(function (i) { var p = Object.assign({}, pts[i]); if (i === 3 && lt >= L[6]) { p.hi = true; } if (i === 7) p.hi = true; return p; });
      var ents = D.MeaningMap({ x: Cm.map.x, y: Cm.map.y, s: 90, points: P2, highlight: lt >= L[3] && lt < L[4] });
      var over = pill(-250, 120, 'R01 · R02 · R03 · R04', 'danger', inA(lt, L[2]));
      over += pill(-250, 154, 'all mean: the bank sent it back', 'sand', inA(lt, L[3]));
      over += rail('Where does the question land?', 'ink', inA(lt, L[4]) * (lt < L[5] ? 1 : 0), 0);
      over += pill(250, 120, 'closest point: a coin toss', 'sand', inA(lt, L[5] + .6));
      over += pill(250, 154, '1st: R01, a little nearer', 'danger', inA(lt, L[6]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    clerks: function (lt, L, E2) {
      var a = D.Connect(E.c1, E.shelf, { heads: 'both', variant: lt >= L[1] && lt < L[4] ? 'solid' : 'dashed' });
      var b = D.Connect(E.c2, E.shelf, { heads: 'both', variant: lt >= L[3] ? 'solid' : 'dashed' });
      var off = lt >= L[4];
      var ents = D.Shelf({ x: E.shelf.x, y: E.shelf.y }) +
        fade(D.Person({ x: E.c1.x, y: E.c1.y, role: 'librarian', face: 'right', highlight: lt >= L[1] && lt < L[3] }), off ? .3 : 1) +
        D.Person({ x: E.c2.x, y: E.c2.y, role: 'librarian', face: 'left', highlight: lt >= L[3] });
      var over = name(E.shelf, 'Filing room', 'file') + fade(name(E.c1, 'Clerk 1', 'user'), off ? .3 : 1) + name(E.c2, 'Clerk 2', 'user');
      over += fade(pill(E.c1.x, 128, 'reads labels letter by letter', 'violet', inA(lt, L[1])) + pill(E.c1.x, 162, 'R03 is R03, never R01', 'mint', inA(lt, L[1] + 1.2)), off ? .3 : 1);
      over += fade(pill(-250, -70, 'money back = refund?', 'danger', inA(lt, L[2])), off ? .3 : 1);
      over += pill(E.c2.x, 128, 'understands what you mean', 'violet', inA(lt, L[3]));
      over += pill(E.c2.x, 162, 'fuzzy on codes', 'sand', inA(lt, L[3] + 1.2));
      over += rail('your bot so far: only clerk 2 (vector search)', 'ink', inA(lt, L[4]), 0);
      var pk = loop(a.pts, lt, L[1], L[3], 1.2, 'mine') + loop(b.pts, lt, L[3], 99, 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    word: function (lt, L, E2) {
      var a = D.Connect(F.lens, F.docs, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var found = lt >= L[2];
      var ents = D.Lens({ x: F.lens.x, y: F.lens.y, highlight: lt >= L[1] && lt < L[2] }) + D.Docs({ x: F.docs.x, y: F.docs.y, count: 4, highlight: found });
      var over = name(F.lens, 'Word match', 'eye') + name(F.docs, 'The chunks', 'file');
      over += pill(F.lens.x, -112, 'look for: r03', 'violet', inA(lt, L[1]));
      var rows = ['R01 Insufficient funds', 'R02 Account closed', 'R03 No account found', 'R04 Invalid account number'];
      rows.forEach(function (r, i) {
        var hit = i === 2, tone = found ? (hit ? 'mint' : 'plain') : 'plain', a2 = inA(lt, L[0] + i * .3) * (found && !hit ? .4 : 1);
        over += pill(190, -110 + i * 34, r, tone, a2);
      });
      over += pill(190, 30, 'only one chunk contains r03', 'mint', inA(lt, L[2] + .4));
      over += pill(190, 64, 'never confused with R01', 'violet', inA(lt, L[3]));
      over += pill(F.docs.x, 160, 'rare words weigh more', 'sand', inA(lt, L[4] + 1.4));
      var pk = loop(a.pts, lt, L[1], L[2] + 1, 1.2, 'req');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    where: function (lt, L, E2) {
      var ents = fade(D.Docs({ x: H.docs.x, y: H.docs.y, count: 4, highlight: lt >= L[1] && lt < L[2] }), inA(lt, L[1])) +
        fade(D.Card({ x: H.card.x, y: H.card.y, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[2])) +
        fade(D.Form({ x: H.form.x, y: H.form.y, title: 'Plan', highlight: lt >= L[3] && lt < L[4] }), inA(lt, L[3])) +
        fade(D.Coins({ x: H.coins.x, y: H.coins.y, stacks: [3, 2], highlight: lt >= L[4] }), inA(lt, L[4]));
      var over = rail('where the blur hurts', 'ink', inA(lt, L[0]), 0);
      over += fade(name(H.docs, 'Bank return codes', 'file'), inA(lt, L[1])) + pill(H.docs.x, G.under(H.docs) + 34, 'R01 · R02 · R03 · R04', 'sand', inA(lt, L[1] + .6));
      over += fade(name(H.card, 'Card decline codes'), inA(lt, L[2])) + pill(H.card.x, G.under(H.card) + 34, '05 Do Not Honor', 'sand', inA(lt, L[2] + .6));
      over += fade(name(H.form, 'Names and ids'), inA(lt, L[3])) + pill(H.form.x, G.under(H.form) + 34, 'plan · fee · rule id', 'sand', inA(lt, L[3] + .6));
      over += fade(name(H.coins, 'Numbers'), inA(lt, L[4])) + pill(H.coins.x, G.under(H.coins) + 34, '$25 · 8 pm', 'sand', inA(lt, L[4] + .6));
      over += rail('little meaning on their own', 'danger', inA(lt, L[4] + 2.4), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    bounced: function (lt, L, E2) {
      var c = D.Connect(I.cust, I.app, { heads: 'both', variant: lt >= L[1] ? 'solid' : 'dashed' });
      var k = D.Connect(I.app, I.lens, { heads: 'both', variant: lt >= L[3] ? 'solid' : 'dashed' });
      var v = D.Connect(I.app, I.vdb, { heads: 'both', variant: lt >= L[4] ? 'solid' : 'dashed' });
      var ents = D.Person({ x: I.cust.x, y: I.cust.y, role: 'customer', face: 'right', highlight: lt >= L[1] && lt < L[3] }) +
        D.App({ x: I.app.x, y: I.app.y }) + D.Lens({ x: I.lens.x, y: I.lens.y, highlight: lt >= L[3] && lt < L[4] }) +
        D.VectorDB({ x: I.vdb.x, y: I.vdb.y, hit: lt >= L[4] ? ['#9fd28f'] : null, highlight: lt >= L[4] });
      var over = name(I.cust, 'Customer', 'user') + name(I.app, 'Your bot', 'server') + name(I.lens, 'Word match', 'eye') + name(I.vdb, 'Vector search', 'database');
      over += rail('Do you drop vector search now?', 'ink', inA(lt, L[0]) * (lt < L[2] ? 1 : 0), 0);
      over += fade(Say({ x: I.cust.x + 70, y: -150, text: 'My payment bounced.', tone: 'ask', tail: 'bl' }), inA(lt, L[1]));
      over += pill(230, -150, 'the docs say: returned', 'sand', inA(lt, L[2]));
      over += pill(I.lens.x + 130, I.lens.y + 20, 'no shared word: nothing', 'danger', inA(lt, L[3] + 1.6));
      over += pill(I.vdb.x + 130, I.vdb.y - 30, '1st: failed-payments.md', 'mint', inA(lt, L[4] + 1.6));
      var pk = ride(c.pts, lt, L[1], 1.1, 'req') + ride(k.pts, lt, L[3], .9, 'req') + ride(k.pts, lt, L[3] + .9, .9, 'empty', true) +
        ride(v.pts, lt, L[4], .9, 'req') + ride(v.pts, lt, L[4] + .9, .9, 'msg', true, 'rect');
      return { links: c.svg + k.svg + v.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var join = lt >= L[4];
      var a = join ? D.Connect(J.lens, J.rrf, {}) : null, b = join ? D.Connect(J.vdb, J.rrf, {}) : null;
      var ents = D.Lens({ x: J.lens.x, y: J.lens.y, highlight: lt >= L[2] && lt < L[3] }) +
        D.VectorDB({ x: J.vdb.x, y: J.vdb.y, hit: ['#f3b47f'], highlight: lt >= L[1] && lt < L[2] }) +
        (join ? fade(D.Podium({ x: J.rrf.x, y: J.rrf.y }), inA(lt, L[4])) : '');
      var over = name(J.lens, 'Word match', 'eye') + name(J.vdb, 'Vector search', 'database');
      over += rail('How can a search that understands meaning get a code wrong?', 'ink', inA(lt, L[0]) * (lt < L[3] ? 1 : 0), 0);
      over += pill(J.vdb.x, G.under(J.vdb) + 34, 'keeps the gist · blurs codes', 'sand', inA(lt, L[1]));
      over += pill(J.lens.x, G.under(J.lens) + 34, 'keeps exact words · misses meaning', 'sand', inA(lt, L[2]));
      over += rail('Each search fails where the other works.', 'violet', inA(lt, L[3]), 0);
      if (join) over += fade(name(J.rrf, 'next: run both, merge the lists'), inA(lt, L[4] + .3));
      var pk = join ? loop(a.pts, lt, L[4] + .4, 99, 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[4] + .4, 99, 1.2, 'msg', false, 'rect') : '';
      return { links: (a ? a.svg : '') + (b ? b.svg : ''), ents: ents, packets: pk, over: over };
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
    big.innerHTML = s.id === 'word' && lt >= L[4] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[4]) / .4).toFixed(3) + '">Keyword search · BM25</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

/* House 3D frames for "Grounded answers and chunk ids" (w06d4-ids).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', trust: 'No source', receipts: 'An expense report', numbers: 'Numbers or ids?',
    name: 'A grounded answer', rules: 'The prompt and its rules', guard: 'Two cautions', moral: 'The moral' };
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
  var R = { form: G.form(-196, -14), rec: G.receipt(-56, 56), gate: G.gate(84, -14), coins: G.coins(196, 42) };
  var N = { docs: G.docs(-224, 28), app: G.app(-112, -28), log: G.ledger(0, 28) };
  var W = { vdb: G.vdb(-210, -105), g1: G.gate(-98, -49), app: G.app(0, 0), g2: G.gate(98, 49), llm: G.model(210, 105), cust: G.person(112, -56) };

  function bot(lt, o) {  // the RAG bot of layout A: customer, app, search, model
    var l1 = D.Connect(A.cust, A.app, { heads: 'both', variant: o.ask ? 'solid' : 'dashed' });
    var l2 = D.Connect(A.vdb, A.app, { variant: o.search ? 'solid' : 'dashed' });
    var l3 = D.Connect(A.app, A.llm, { heads: 'both', variant: o.model ? 'solid' : 'dashed' });
    var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right', highlight: o.hiC }) + D.App({ x: A.app.x, y: A.app.y, highlight: o.hiA }) +
      D.VectorDB({ x: A.vdb.x, y: A.vdb.y, hit: o.hit ? [o.hit] : null, highlight: o.hiV }) +
      D.Model({ x: A.llm.x, y: A.llm.y, mat: o.mat || 'blue', highlight: o.hiM, glow: o.hiM });
    var over = name(A.cust, 'Customer', 'user') + name(A.app, 'Your bot', 'server') + name(A.vdb, 'Hybrid search', 'database') + name(A.llm, 'LLM', 'zap');
    return { l1: l1, l2: l2, l3: l3, links: l1.svg + l2.svg + l3.svg, ents: ents, over: over };
  }
  // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it (in ents), over the ring
  function gates(lt, o) {  // layout W: search, gate 1, app, gate 2, model, customer
    var a = D.Connect(W.vdb, W.g1, { variant: 'solid' }), b = D.Connect(W.g1, W.app, { variant: 'solid' });
    var c = D.Connect(W.app, W.g2, { heads: 'both', variant: 'solid' }), d = D.Connect(W.g2, W.llm, { heads: 'both', variant: 'solid' });
    var e = D.Connect(W.cust, W.app, { heads: 'both', variant: 'solid' });
    var gA = o.gatesA == null ? 1 : o.gatesA;
    var ents = D.VectorDB({ x: W.vdb.x, y: W.vdb.y, hit: ['#9fd28f'] }) + fade(D.Gate({ x: W.g1.x, y: W.g1.y, state: 'open', highlight: o.hiG }), gA) + a.svg + b.svg +
      D.App({ x: W.app.x, y: W.app.y, highlight: o.hiA }) + fade(D.Gate({ x: W.g2.x, y: W.g2.y, state: 'open', highlight: o.hiG }), gA) + c.svg + d.svg +
      D.Model({ x: W.llm.x, y: W.llm.y, mat: o.mat || 'blue', highlight: o.hiM, glow: o.hiM }) + D.Person({ x: W.cust.x, y: W.cust.y, role: 'customer', face: 'left' });
    var over = name(W.vdb, 'Hybrid search', 'database') + fade(name(W.g1, 'Gate 1', 'eye'), gA) + name(W.app, 'Your bot', 'server') +
      fade(name(W.g2, 'Gate 2', 'eye'), gA) + name(W.llm, 'LLM', 'zap') + name(W.cust, 'Customer', 'user');
    return { a: a, b: b, c: c, d: d, e: e, links: e.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E2) {
      var p = bot(lt, { ask: lt >= L[0] + .6, search: lt >= L[1], model: lt >= L[1], hiC: lt < L[1] || (lt >= L[2] && lt < L[3]), hit: lt >= L[1] + .8 ? '#9fd28f' : null });
      var over = p.over;
      over += chat('How much is the late fee?', 'ask', inA(lt, L[0] + .4) * outA(lt, L[2]));
      over += chat('The late fee is $30.', 'bot', inA(lt, L[1] + 1.6), 1);
      over += chat('Where does it say that?', 'ask', inA(lt, L[2]));
      over += rail('Can your bot point to the exact place?', 'ink', inA(lt, L[3]), 2);
      var pk = ride(p.l1.pts, lt, L[0] + .6, .9, 'req') + ride(p.l2.pts, lt, L[1], .8, 'heavy', true) + ride(p.l3.pts, lt, L[1] + .8, .8, 'msg', false, 'rect') +
        ride(p.l3.pts, lt, L[1] + 1.6, .7, 'back', true) + ride(p.l1.pts, lt, L[1] + 2.3, .8, 'back', true) + ride(p.l1.pts, lt, L[2] + .3, .9, 'req');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    trust: function (lt, L, E2) {
      var p = bot(lt, { ask: true, search: true, model: true, hiA: lt < L[1], hiM: lt >= L[1] && lt < L[3], hit: '#9fd28f' });
      var over = p.over;
      over += pill(A.vdb.x + 150, A.vdb.y - 10, 'chunks go into the prompt', 'sand', inA(lt, L[0] + .8));
      over += pill(A.llm.x + 150, A.llm.y + 10, 'the answer: no source', 'danger', inA(lt, L[1]));
      over += pill(A.llm.x + 150, A.llm.y + 44, 'so you trust the memory of the model', 'sand', inA(lt, L[2]));
      over += rail('The customer cannot check it. You cannot debug it.', 'danger', inA(lt, L[3]), 2);
      var pk = loop(p.l2.pts, lt, L[0] + .4, L[1], 1.2, 'heavy', true) + loop(p.l3.pts, lt, L[0] + 1, L[2], 1.2, 'msg', false, 'rect') +
        loop(p.l1.pts, lt, L[1], L[3], 1.2, 'back', true);
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    receipts: function (lt, L, E2) {
      var a = D.Connect(R.form, R.rec, { variant: lt >= L[1] ? 'solid' : 'dashed' }), b = D.Connect(R.rec, R.gate, { variant: lt >= L[1] ? 'solid' : 'dashed' });
      var c = D.Connect(R.gate, R.coins, { variant: lt >= L[1] + 2 && lt < L[2] ? 'solid' : 'dashed' });
      var noRec = lt >= L[2] && lt < L[3], shut = noRec;
      var rows = [{ mark: lt >= L[1] + .6 ? 'ok' : null }, { mark: lt >= L[1] + 1.0 ? 'ok' : null }, { mark: noRec ? 'bad' : (lt >= L[1] + 1.4 ? 'ok' : null) }];
      var ents = D.Form({ x: R.form.x, y: R.form.y, title: 'Expenses', rows: rows, highlight: lt < L[1] }) +
        D.Receipt({ x: R.rec.x, y: R.rec.y, lines: 3, highlight: lt >= L[1] && lt < L[2] }) +
        D.Gate({ x: R.gate.x, y: R.gate.y, state: shut ? 'closed' : 'open', highlight: lt >= L[1] + 1 && lt < L[3] }) + b.svg + fade(c.svg, noRec ? .3 : inA(lt, L[1] + 2)) +
        fade(D.Coins({ x: R.coins.x, y: R.coins.y, stacks: [3, 5] }), noRec ? .3 : inA(lt, L[1] + 2));
      var over = name(R.form, 'Expense report', 'file') + name(R.rec, 'Receipt', 'file') + name(R.gate, 'Finance', 'eye', shut ? 'danger' : 'plain') +
        fade(name(R.coins, 'Paid out'), noRec ? .3 : inA(lt, L[1] + 2));
      over += pill(R.gate.x + 120, R.gate.y - 60, 'no receipt: no payment', 'danger', inA(lt, L[2]) * outA(lt, L[3]));
      over += pill(R.rec.x, G.under(R.rec) + 34, '= a chunk id', 'violet', inA(lt, L[3]));
      over += pill(R.gate.x, G.under(R.gate) + 34, '= the checks in your code', 'violet', inA(lt, L[3] + 1.2));
      over += pill(R.form.x, G.under(R.form) + 34, '= a sentence', 'violet', inA(lt, L[3] + .6));
      var pk = loop(a.pts, lt, L[1], L[2], 1.2, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .6, L[2], 1.2, 'msg', false, 'rect') + ride(c.pts, lt, L[1] + 2, .9, 'mine');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },
    numbers: function (lt, L, E2) {
      var a = D.Connect(N.docs, N.app, { variant: 'solid' }), b = D.Connect(N.app, N.log, { variant: lt >= L[2] ? 'solid' : 'dashed' });
      var stable = lt >= L[3];
      var ents = D.Docs({ x: N.docs.x, y: N.docs.y, count: 34 }) + D.App({ x: N.app.x, y: N.app.y, highlight: lt < L[2] }) +
        D.Ledger({ x: N.log.x, y: N.log.y, rows: 6, highlight: lt >= L[2] && lt < L[3] });
      var over = name(N.docs, 'Your chunks', 'file') + name(N.app, 'Your bot', 'server') + name(N.log, 'Log', 'file');
      over += pill(240, -96, stable ? 'question 1: [autopay.md#2]' : 'question 1: [1] = an AutoPay chunk', stable ? 'mint' : 'sand', inA(lt, L[0] + .8));
      over += pill(240, -62, stable ? 'question 2: [autopay.md#2]' : 'question 2: [1] = a fee chunk', stable ? 'mint' : (lt >= L[2] && !stable ? 'danger' : 'sand'), inA(lt, L[0] + 1.8));
      over += rail('Why are those numbers bad receipts?', 'ink', inA(lt, L[1]) * outA(lt, L[2]), 0);
      over += rail('Numbers change with every question.', 'danger', inA(lt, L[2]) * outA(lt, L[3]), 0);
      over += rail('A stable id: the file name and a position', 'mint', inA(lt, L[3]), 0);
      over += pill(240, -4, 'the file', 'violet', inA(lt, L[4]));
      over += pill(240, 30, 'the heading', 'violet', inA(lt, L[4] + .6));
      over += pill(240, 64, 'the full text', 'violet', inA(lt, L[4] + 1.2));
      var pk = loop(a.pts, lt, 0, 99, 1.3, 'heavy') + loop(b.pts, lt, L[2], 99, 1.3, 'write');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    name: function (lt, L, E2) {
      var p = bot(lt, { ask: true, search: true, model: true, hiM: lt >= L[1] && lt < L[2], hiV: lt >= L[2], hit: '#9fd28f' });
      var over = p.over;
      over += chat('AutoPay runs 2 days before the due date [autopay.md#2].', 'good', inA(lt, L[1]), 1);
      over += pill(A.llm.x + 160, A.llm.y + 20, 'every claim: from the sources you gave', 'sand', inA(lt, L[1] + .8));
      over += pill(A.vdb.x + 200, A.vdb.y - 40, 'citation: points to the exact chunk', 'violet', inA(lt, L[2]));
      var pk = loop(p.l2.pts, lt, 0, 99, 1.3, 'heavy', true) + loop(p.l3.pts, lt, .6, 99, 1.3, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    rules: function (lt, L, E2) {
      var p = bot(lt, { ask: true, search: true, model: true, hiA: lt < L[1], hiM: lt >= L[1], hit: '#9fd28f' });
      var over = p.over;
      over += pill(A.vdb.x + 180, -110, 'sources first, each with its id', 'sand', inA(lt, L[0]));
      over += pill(A.vdb.x + 180, -76, 'the question last', 'sand', inA(lt, L[0] + 1.2));
      over += pill(A.llm.x + 200, -20, 'rule: only the sources', 'violet', inA(lt, L[1] + 1));
      over += pill(A.llm.x + 200, 14, 'rule: end every sentence with [autopay.md#2]', 'violet', inA(lt, L[2]));
      over += pill(A.llm.x + 200, 48, 'rule: no answer? one exact sentence', 'violet', inA(lt, L[3]));
      var pk = loop(p.l3.pts, lt, 0, 99, 1.3, 'msg', false, 'rect');
      return { links: p.links, ents: p.ents, packets: pk, over: over };
    },
    guard: function (lt, L, E2) {
      var g = gates(lt, { gatesA: inA(lt, L[3] + .6), hiG: lt >= L[3] + .6, mat: lt >= L[2] && lt < L[3] ? 'orange' : 'blue', hiM: lt >= L[2] && lt < L[3] });
      var over = g.over;
      over += rail('Two cautions', 'ink', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += pill(-250, 90, 'a refusal is a grounded answer too', 'mint', inA(lt, L[1]));
      over += pill(-250, 124, 'a wrong fee costs a customer more', 'sand', inA(lt, L[1] + 1.6));
      over += chat('You can also pause it in the app at any time.', 'bad', inA(lt, L[2]) * outA(lt, L[3]), 1);
      over += pill(W.llm.x + 40, G.under(W.llm) + 34, 'a small model breaks the rules', 'danger', inA(lt, L[2] + .8) * outA(lt, L[3]));
      over += rail('The prompt asks. Only code can check.', 'violet', inA(lt, L[3]), 0);
      var pk = loop(g.d.pts, lt, 0, 99, 1.3, 'msg', false, 'rect') + loop(g.a.pts, lt, .4, 99, 1.3, 'heavy', false);
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    moral: function (lt, L, E2) {
      var g = gates(lt, { hiA: lt >= L[1] && lt < L[3], hiG: lt >= L[3] });
      var over = g.over;
      over += rail('Can your bot point to the exact place?', 'ink', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('Stable ids, and every sentence cites one.', 'mint', inA(lt, L[1]), 0);
      over += pill(-250, 90, 'chunk ids = the receipts', 'violet', inA(lt, L[2]));
      over += pill(-250, 124, 'code = finance: it checks them', 'violet', inA(lt, L[3]));
      over += pill(-250, 158, 'next: two gates in code', 'plain', inA(lt, L[4]));
      var pk = loop(g.a.pts, lt, 0, 99, 1.3, 'heavy') + loop(g.b.pts, lt, .6, 99, 1.3, 'heavy') + loop(g.d.pts, lt, .3, 99, 1.3, 'back', true) +
        loop(g.c.pts, lt, 1, 99, 1.3, 'back', true);
      return { links: g.links, ents: g.ents, packets: pk, over: over };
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
    big.innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[0]) / .4).toFixed(3) + '">Grounded answer</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

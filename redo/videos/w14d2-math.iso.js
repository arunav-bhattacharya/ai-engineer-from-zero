/* House 3D frames for "A 50-minute plan, and the math out loud" (w14d2-math).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The prompt: an interviewer -V-> the prompt card. Payments: a card -V-> a new processor -U-> a gauge of
   authorizations, and the processor -V-> the cost per transaction. The boxes first: a customer -V-> a vector database
   -U-> a model. The caterer: a caterer -U-> the order sheet -V-> the bread. The sums: a customer -V-> the model -U-> the
   bill. Numbers (example prices: Sonnet 5.5 $2/$10 per million, cache reads $0.10, Haiku 5.5 $0.10/$0.50; Start tier
   2M input tokens a minute for each model): 4M calls a day, 46 a second; $0.015 a call; $60,000 a day; $15,540 cached and routed. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Boxes first?', analogy: 'The caterer', predict: 'Make a guess', name: 'Name it', guard: 'Three limits', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, gap) {
    if (!pts || lt < t0 || lt > t1) return ''; var g = gap == null ? .5 : gap, k = (lt - t0) % (dur + g); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function above(o, text, tone, dy) { return P({ x: o.x, y: o.y - (dy || 40), text: text, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: 'bl', max: 230 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }

  // layouts (top-face centres on grid nodes)
  // A: the prompt: an interviewer -V-> the prompt card; a stopwatch beside it
  var A = { who: G.person(-280, 56), card: G.form(-168, 0), clock: G.stopwatch(-56, 56) };
  // F: payments: a card -V-> a new processor -U-> a gauge of authorizations; the processor -V-> the cost per transaction
  var F = { card: G.card(-280, 56), proc: G.server(-168, 0), gauge: G.gauge(-56, 56), coins: G.coins(-56, -56) };
  // B: the boxes first: a customer -V-> a vector database -U-> a model; the interviewer on the right
  var B = { user: G.person(-280, 56), vdb: G.vdb(-168, 0), model: G.model(-56, 56), who: G.person(168, 56) };
  // C: the caterer -U-> the order sheet -V-> the bread, baked once
  var C = { cook: G.person(-280, 0), sheet: G.form(-168, 56), bread: G.docs(-56, 0) };
  // M: the sums: a customer -V-> the model -U-> the bill; the small model -V- of the customer path, from step 4 on
  var M = { user: G.person(-280, 56), model: G.model(-168, 0), bill: G.coins(-56, 56), small: G.model(-168, 112) };
  // N: three conversions, side by side on one row
  var N = { gauge: G.gauge(-280, 28), coins: G.coins(-112, 28), vdb: G.vdb(56, 28) };
  // E: the limits: you, a gauge of the rate limit, and the docs -V-> one cached prompt
  var E = { you: G.person(-308, 56), gauge: G.gauge(-168, 28), docs: G.docs(-28, 84), prompt: G.model(84, 28) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { wc: D.Connect(A.who, A.card, { variant: 'solid' }) };
      var ents = D.Person({ x: A.who.x, y: A.who.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        D.Form({ x: A.card.x, y: A.card.y, title: 'prompt', rows: [{ label: 'chatbot' }, { label: '1M a day' }], highlight: lt < L[1] }) +
        fade(D.Stopwatch({ x: A.clock.x, y: A.clock.y, value: on(1) ? cl((lt - L[1]) / 6) * .3 : 0, highlight: on(1) && !on(2) }), inA(lt, L[1]));
      var over = name(A.who, 'interviewer') + above(A.card, 'one line', 'plain', 60) + fade(name(A.clock, '50 minutes', 'sand'), inA(lt, L[1] + .3));
      over += rail('Design a support chatbot', 'ink', inA(lt, .3));
      over += col([['card bill pay', 'sand'], ['1M conversations a day', 'sand']], 220, -64, lt, .8, .8);
      over += col([['most people: boxes at once', 'danger']], 220, 4, lt, L[1] + 1.6);
      over += rail('Where do you really start?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.wc.pts, lt, .6, L[1], 1.2, 'msg', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cp: D.Connect(F.card, F.proc, { variant: 'solid' }), pg: D.Connect(F.proc, F.gauge, { variant: 'solid' }), pc: D.Connect(F.proc, F.coins, { variant: on(2) ? 'solid' : 'dashed' }) };
      var ents = D.Card({ x: F.card.x, y: F.card.y, last4: '4242', highlight: lt < L[1] }) +
        D.Server({ x: F.proc.x, y: F.proc.y, highlight: on(1) && lt < L[1] + 1.5 }) +
        D.Gauge({ x: F.gauge.x, y: F.gauge.y, value: on(1) ? .5 * cl((lt - L[1] - 1) / 1.5) : .1, highlight: on(1) && !on(2) }) +
        fade(D.Coins({ x: F.coins.x, y: F.coins.y, stacks: [3, 5], highlight: on(2) && !on(3) }), inA(lt, L[2]));
      var over = name(F.card, 'a card payment') + name(F.proc, 'new processor') + name(F.gauge, 'authorizations a second');
      over += fade(above(F.coins, 'cost per transaction', 'plain', 36), inA(lt, L[2] + .3));
      over += rail('What you know: a new card processor', 'ink', inA(lt, .3));
      over += col([['traffic: average and peak?', 'sand']], 230, -64, lt, L[1] + .4);
      over += col([['cost per transaction?', 'sand'], ['limits of the partner?', 'sand']], 230, -30, lt, L[2] + .4, 1.2);
      over += rail('Same questions, new unit: tokens', 'violet', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.cp.pts, lt, .6, 99, 1, 'req', false, .3) + loop(Lk.pg.pts, lt, L[1] + .4, 99, 1, 'req', false, .3) +
        loop(Lk.pc.pts, lt, L[2] + .4, 99, 1.1, 'write', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { uv: D.Connect(B.user, B.vdb, { variant: 'solid' }), vm: D.Connect(B.vdb, B.model, { variant: 'solid' }) };
      var ents = D.Person({ x: B.user.x, y: B.user.y, role: 'customer', face: 'right' }) +
        fade(D.VectorDB({ x: B.vdb.x, y: B.vdb.y, highlight: lt < L[1] }), inA(lt, .5)) +
        fade(D.Model({ x: B.model.x, y: B.model.y, highlight: lt < L[1] }), inA(lt, 1.4)) +
        fade(D.Person({ x: B.who.x, y: B.who.y, role: 'teacher', face: 'left', highlight: on(1) && !on(3) }), inA(lt, L[1]));
      var over = name(B.user, 'customer') + fade(above(B.vdb, 'vector database', 'plain', 58), inA(lt, .7)) + fade(name(B.model, 'model'), inA(lt, 1.6));
      over += fade(name(B.who, 'interviewer'), inA(lt, L[1] + .2));
      over += rail('The obvious plan: boxes first, price later', 'sand', inA(lt, .3));
      over += chat(248, -40, 'What does one day cost?', 'person', span(lt, L[1] + .4, L[2] + .2), { max: 200 });
      over += chat(248, -40, 'How many calls a second?', 'person', inA(lt, L[2] + 1.2), { max: 200 });
      over += fade(P({ x: B.model.x, y: G.under(B.model) + 26, text: 'a day: $ ?', tone: 'danger' }), inA(lt, L[2] + .3));
      over += fade(P({ x: B.user.x, y: G.under(B.user) + 26, text: '? calls a second', tone: 'danger' }), inA(lt, L[2] + 1.6));
      over += rail('No size, so nobody can judge it', 'danger', inA(lt, L[3] + .3), 1);
      var pk = loop(Lk.uv.pts, lt, .9, L[2], 1.1, 'req', false, .5) + loop(Lk.vm.pts, lt, 1.8, L[2], 1.1, 'mine', false, .5);
      return { links: fade(Lk.uv.svg, inA(lt, .5)) + fade(Lk.vm.svg, inA(lt, 1.4)), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cs: D.Connect(C.cook, C.sheet, { variant: 'solid' }), sb: D.Connect(C.sheet, C.bread, { variant: on(2) ? 'solid' : 'dashed' }) };
      var ents = D.Person({ x: C.cook.x, y: C.cook.y, role: 'person', face: 'right', highlight: lt < L[1] }) +
        D.Form({ x: C.sheet.x, y: C.sheet.y, title: 'order', rows: [{ label: '300 guests' }, { label: 'courses' }, { label: '$ a plate' }], highlight: on(1) && !on(2) }) +
        fade(D.Docs({ x: C.bread.x, y: C.bread.y, count: 300, highlight: on(2) && !on(3) }), inA(lt, L[2]));
      var over = name(C.cook, 'the caterer') + name(C.sheet, 'the order sheet') + fade(above(C.bread, 'the bread: baked once', 'mint', 34), inA(lt, L[2] + .3));
      over += rail('A wedding for 300 guests', 'ink', inA(lt, .3));
      over += col([['guests = conversations', 'violet'], ['courses = turns', 'violet'], ['a plate = one model call', 'violet'], ['the bread = the cached prefix', 'mint']], 230, -64, lt, L[3] + .3, 1.4);
      over += rail('Where it breaks: you have no guest list', 'danger', inA(lt, L[4] + .3), 1);
      var pk = loop(Lk.cs.pts, lt, .6, L[3], 1.1, 'req', false, .4) + loop(Lk.sb.pts, lt, L[2] + .4, L[3], 1.1, 'write', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var routed = on(4);
      var Lk = { um: D.Connect(M.user, M.model, { variant: 'solid' }), mb: D.Connect(M.model, M.bill, { variant: 'solid' }) };
      if (on(3)) Lk.us = D.Connect(M.user, M.small, { variant: 'solid' });
      var stacks = routed ? [2, 2] : on(2) ? [8, 10] : on(1) ? [3, 4] : [1, 2];
      var ents = D.Person({ x: M.user.x, y: M.user.y, role: 'customer', face: 'right', highlight: lt < L[1] }) +
        D.Model({ x: M.model.x, y: M.model.y, highlight: on(1) && !on(3) }) +
        D.Coins({ x: M.bill.x, y: M.bill.y, stacks: stacks, highlight: on(2) }) +
        (on(3) ? fade(D.Model({ x: M.small.x, y: M.small.y, highlight: routed }), inA(lt, L[3] + .2)) : '');
      var over = name(M.user, 'customers') + above(M.model, 'Sonnet', 'plain', 34) + name(M.bill, 'the bill');
      if (on(3)) over += fade(name(M.small, 'Haiku: 70% of turns', 'mint'), inA(lt, L[3] + .4));
      over += rail('Do the sums', 'ink', inA(lt, .3));
      over += col([['4M calls a day · 46 a second', 'sand']], 230, -64, lt, .8);
      over += col([['6,000 tokens in · 300 out', 'sand'], ['$0.015 a call', 'plain']], 230, -30, lt, L[1] + .4, 1.4);
      over += col([['no cache: $60,000 a day', 'danger']], 230, 38, lt, L[2] + .3);
      over += rail('Pause and guess: how much cheaper?', 'sand', span(lt, L[3] + 1.4, L[4]), 1);
      over += col([['cache + Haiku: $15,540 a day', 'mint'], ['about 4 times cheaper', 'mint']], 230, 72, lt, L[4] + .3, 1.2);
      var pk = loop(Lk.um.pts, lt, .6, 99, 1, 'req', false, .2) + loop(Lk.mb.pts, lt, L[1] + .6, 99, 1.1, 'write', false, .4) +
        (Lk.us ? loop(Lk.us.pts, lt, L[3] + .8, 99, 1, 'req', false, .2) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = fade(D.Gauge({ x: N.gauge.x, y: N.gauge.y, value: .46, highlight: on(1) && lt < L[1] + 2 }), inA(lt, L[1])) +
        fade(D.Coins({ x: N.coins.x, y: N.coins.y, stacks: [2, 4], highlight: lt >= L[1] + 2 && lt < L[1] + 4 }), inA(lt, L[1] + 1.4)) +
        fade(D.VectorDB({ x: N.vdb.x, y: N.vdb.y, highlight: lt >= L[1] + 4 && !on(2) }), inA(lt, L[1] + 2.8));
      var over = rail('Back-of-envelope math', 'ink', inA(lt, .3));
      over += fade(name(N.gauge, 'traffic: calls a second'), inA(lt, L[1] + .2)) + fade(name(N.coins, 'tokens: dollars, limits'), inA(lt, L[1] + 1.6)) +
        fade(name(N.vdb, 'chunks: storage'), inA(lt, L[1] + 3));
      over += rail('Out loud, in the first 12 minutes', 'violet', inA(lt, L[2] + .3), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { dp: D.Connect(E.docs, E.prompt, { variant: 'solid' }) };
      var ents = D.Person({ x: E.you.x, y: E.you.y, role: 'student', face: 'right', highlight: on(1) && !on(2) }) +
        fade(D.Gauge({ x: E.gauge.x, y: E.gauge.y, value: on(2) ? cl((lt - L[2]) / 1.5) : 0, highlight: on(2) && !on(3) }), inA(lt, L[2])) +
        fade(D.Docs({ x: E.docs.x, y: E.docs.y, highlight: on(3) }) + D.Model({ x: E.prompt.x, y: E.prompt.y, highlight: on(3) }), inA(lt, L[3]));
      var over = rail('Three limits keep the math honest', 'ink', inA(lt, .3)) + name(E.you, 'you');
      over += chat(-196, -64, 'I assume four turns. Please correct me.', 'person', inA(lt, L[1] + .4), { max: 260 });
      over += fade(name(E.gauge, 'input: each model over its limit', 'danger'), inA(lt, L[2] + .4));
      over += fade(name(E.docs, 'under 200K tokens') + above(E.prompt, 'one cached prompt', 'mint', 34), inA(lt, L[3] + .3));
      over += col([['1. each number is an assumption', 'sand'], ['2. check the rate limit too', 'sand'], ['3. one number can remove a part', 'sand']], 272, -64, lt, L[1] + .2, 0);
      var pk = on(3) ? loop(Lk.dp.pts, lt, L[3] + .6, 99, 1.1, 'write', false, .6) : '';
      return { links: on(3) ? fade(Lk.dp.svg, inA(lt, L[3])) : '', ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { uv: D.Connect(B.user, B.vdb, { variant: 'solid' }), vm: D.Connect(B.vdb, B.model, { variant: 'solid' }) };
      var ents = D.Person({ x: B.user.x, y: B.user.y, role: 'customer', face: 'right' }) +
        D.VectorDB({ x: B.vdb.x, y: B.vdb.y, highlight: on(2) }) + D.Model({ x: B.model.x, y: B.model.y, highlight: on(2) });
      var over = name(B.user, 'customer') + above(B.vdb, 'retrieval', 'plain', 58) + name(B.model, 'model');
      over += fade(P({ x: B.user.x, y: G.under(B.user) + 26, text: '46 a second', tone: 'mint' }), inA(lt, L[1] + .4));
      over += fade(P({ x: B.model.x, y: G.under(B.model) + 26, text: '$15,540 a day', tone: 'mint' }), inA(lt, L[1] + 1.2));
      over += fade(P({ x: B.vdb.x, y: B.vdb.y - 84, text: '10M chunks · 41 GB', tone: 'mint' }), inA(lt, L[1] + 2));
      over += rail('Where do you start?', 'violet', inA(lt, .3));
      over += rail('Size it before you draw it', 'ink', inA(lt, L[2] + .3), 1);
      over += col([['Next: the request path, and the offline paths', 'sand']], 200, 72, lt, L[3] + .3);
      var pk = loop(Lk.uv.pts, lt, .6, 99, 1.1, 'req', false, .5) + loop(Lk.vm.pts, lt, 1.4, 99, 1.1, 'mine', false, .5);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

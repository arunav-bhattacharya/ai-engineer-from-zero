/* House 3D frames for "Budgets, traces and three real systems" (w14d3-budgets).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question: the agent -V-> a tool, the agent -U-> the model, coins grow. A velocity limit: a customer -U-> the limit
   gate -V-> payments, the gate -U-> a token bucket. The obvious plan: the agent -V-> one tool four times, the agent -U->
   the bill (coins), the cost per run from w14/agent_budget.py. The train: a prepaid card -V-> the gate <-U- the rider, the
   gate -V-> the train, the gate -U-> the balance gauge. Budgets: the agent -V-> the budget gate -U-> the model, with a
   step counter, a gauge and a stopwatch. The cap: the same, with the 50 and 25 cent runs (stop after steps 13 and 8).
   Traces and evals: the agent -U-> the trace -V-> a lens (replay), the trace -U-> a vault (private), the trace -(-V)-> a
   scorecard. Three cases: Anthropic (a lead agent, its plan in memory, subagents), Spotify Honk (a container, checks,
   an LLM judge, a reviewer), Shopify Sidekick (a tangle of rules, then tools that return their own guidance). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', familiar: 'What you know', break: 'Let the model stop?', analogy: 'A prepaid card', name: 'Budgets in code', predict: 'Make a guess', guard: 'Traces and evals', cases: 'Three real systems', moral: 'The moral' };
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
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null ? 1 : cl((t1 - lt) / .4)); };
  function col(items, x, y0, lt, t0, step) {
    var out = ''; items.forEach(function (it, i) { out += fade(P({ x: x, y: y0 + 34 * i, text: it[0], tone: it[1] }), inA(lt, t0 + (step || .5) * i)); }); return out;
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  // the cost of step s in w14/agent_budget.py: (3,000 + 2,500 (s - 1)) input tokens at $2, 200 output at $10, per million
  var cost = function (s) { return ((3000 + 2500 * (s - 1)) * 2 + 2000) / 1e6; };
  var spent = function (s) { var t = 0; for (var i = 1; i <= s; i++) t += cost(i); return t; };
  var coinsAt = function (s) { return [Math.min(10, 1 + Math.round(s / 4)), Math.min(10, Math.max(1, Math.round(s / 3) - 2))]; };

  // layouts (top-face centres on grid nodes)
  var A = { bot: G.person(-168, 28), tool: G.tool(-56, -28), model: G.model(-56, 84), coins: G.coins(-280, -28, 2) };
  var F = { cust: G.person(-280, -28), gate: G.gate(-168, 28), pay: G.app(-56, -28), bkt: G.bucket(-56, 84) };
  var B = { bot: G.person(-168, 28), tool: G.tool(-56, -28), bill: G.coins(-56, 84, 2) };
  var H = { card: G.card(-280, 84), rider: G.person(-280, -28), gate: G.gate(-168, 28), train: G.container(-56, -28), gauge: G.gauge(-56, 84) };
  var N = { bot: G.person(-280, 28), gate: G.gate(-168, -28), model: G.model(-56, 28), gauge: G.gauge(-56, -112), watch: G.stopwatch(-168, 84) };
  var T = { bot: G.person(-280, -28), log: G.ledger(-168, 28), lens: G.lens(-56, -28), safe: G.vault(-56, 84), form: G.form(-280, 84) };
  var C1 = { lead: G.person(-168, 28), mem: G.ledger(-280, -28), s1: G.person(-56, -28), s2: G.person(-56, 84) };
  var C2 = { box: G.container(-168, 28), chk: G.tool(-56, -28), judge: G.scales(-56, 84), who: G.person(56, 28) };
  var C3 = { bot: G.person(-168, 28), rules: G.form(-280, -28), t1: G.tool(-56, -28), t2: G.tool(-56, 84) };

  function capped(lt, hi, o) {  // the agent, the budget gate in code and the model (name, predict and moral)
    o = o || {};
    var Lk = { bg: D.Connect(N.bot, N.gate, { variant: 'solid' }), gm: D.Connect(N.gate, N.model, { variant: o.cut ? 'cut' : 'solid' }) };
    var ents = D.Person({ x: N.bot.x, y: N.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      D.Gate({ x: N.gate.x, y: N.gate.y, state: o.cut ? 'closed' : 'open' }) + D.Model({ x: N.model.x, y: N.model.y, highlight: hi.model }) +
      (o.gauge == null ? '' : D.Gauge({ x: N.gauge.x, y: N.gauge.y, value: o.gauge, highlight: hi.gauge })) +
      (o.watch == null ? '' : fade(D.Stopwatch({ x: N.watch.x, y: N.watch.y, value: o.watch, highlight: hi.watch }), o.watchA == null ? 1 : o.watchA));
    var over = name(N.bot, 'agent') + P({ x: N.gate.x, y: N.gate.y - 72, text: o.gateText || 'budget check in code', tone: hi.gate ? 'mint' : 'plain' }) +
      above(N.model, 'model', 'plain', 34);
    if (o.gauge != null) over += name(N.gauge, o.gaugeText || 'spend', hi.gauge ? 'mint' : 'plain');
    if (o.watch != null) over += fade(name(N.watch, 'wall clock', hi.watch ? 'mint' : 'plain'), o.watchA == null ? 1 : o.watchA);
    return { L: Lk, links: links(Lk), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { bt: D.Connect(A.bot, A.tool, { variant: 'solid' }), bm: D.Connect(A.bot, A.model, { variant: 'solid' }) };
      var steps = Math.floor(lt / 1.6);
      var ents = D.Person({ x: A.bot.x, y: A.bot.y, role: 'bot', face: 'right', highlight: on(1) && !on(2) }) +
        D.Tool({ x: A.tool.x, y: A.tool.y }) + D.Model({ x: A.model.x, y: A.model.y, highlight: on(1) && !on(2) }) +
        D.Coins({ x: A.coins.x, y: A.coins.y, stacks: coinsAt(steps), highlight: on(2) });
      var over = name(A.bot, 'agent') + above(A.tool, 'tool', 'plain', 34) + name(A.model, 'model') + above(A.coins, 'cost of the run', on(2) ? 'danger' : 'sand', 40);
      over += rail('What stops a run that never ends?', 'ink', inA(lt, .3));
      over += fade(P({ x: 250, y: -64, text: 'the model decides when to stop', tone: 'sand' }), inA(lt, L[1] + .3));
      over += rail('Is that enough?', 'violet', inA(lt, L[2] + .3), 1);
      var pk = loop(Lk.bm.pts, lt, .6, 99, 1, 'req', false, .6) + loop(Lk.bt.pts, lt, 1.4, 99, 1, 'req', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    familiar: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { cg: D.Connect(F.cust, F.gate, { variant: 'solid' }), gp: D.Connect(F.gate, F.pay, { variant: 'solid' }), gb: D.Connect(F.gate, F.bkt, { variant: 'dashed' }) };
      var fill = on(1) ? Math.max(.15, .8 - .12 * Math.floor((lt - L[1]) / 1.3)) : .8;
      var ents = D.Person({ x: F.cust.x, y: F.cust.y, role: 'person', face: 'right', hold: 'phone' }) +
        D.Gate({ x: F.gate.x, y: F.gate.y, state: on(2) && fill <= .2 ? 'closed' : 'open' }) +
        D.App({ x: F.pay.x, y: F.pay.y }) + D.Bucket({ x: F.bkt.x, y: F.bkt.y, fill: fill, highlight: on(1) && !on(2) });
      var over = above(F.cust, 'customer', 'plain', 52) + P({ x: F.gate.x + 4, y: G.under(F.gate) + 4, text: 'velocity limit', tone: on(2) ? 'mint' : 'plain' }) +
        above(F.pay, 'payments', 'plain', 44) + fade(name(F.bkt, 'payments per time window', 'sand'), inA(lt, L[1] + .3));
      over += rail('What you know: a velocity limit', 'ink', inA(lt, .3));
      over += col([['checked in code', 'mint'], ['before each payment', 'mint']], 250, -64, lt, L[2] + .3, 1.6);
      over += rail('Nobody asks the customer to stop', 'violet', inA(lt, L[2] + 3.4), 1);
      var pk = loop(Lk.cg.pts, lt, .6, 99, 1.1, 'req', false, .3) + loop(Lk.gp.pts, lt, 1.5, on(2) && fill <= .2 ? L[2] + 1 : 99, 1.1, 'req', false, .3);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    break: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var Lk = { bt: D.Connect(B.bot, B.tool, { variant: 'solid' }), bb: D.Connect(B.bot, B.bill, { variant: 'dashed' }) };
      var calls = on(1) ? Math.min(4, 1 + Math.floor((lt - L[1] - .6) / 1.2)) : 0;
      var st = Math.floor(lt / 1.1);
      var ents = D.Person({ x: B.bot.x, y: B.bot.y, role: 'bot', face: 'right', highlight: on(1) && !on(2) }) +
        D.Tool({ x: B.tool.x, y: B.tool.y, highlight: on(1) && !on(2) }) +
        D.Coins({ x: B.bill.x, y: B.bill.y, stacks: coinsAt(st), highlight: on(3) });
      var over = name(B.bot, 'agent') + above(B.tool, 'the same tool', on(1) ? 'danger' : 'plain', 34) +
        name(B.bill, on(4) ? 'the bill: end of the month' : 'the bill', on(4) ? 'danger' : 'sand');
      over += rail('The obvious plan: the model decides when to stop', 'sand', span(lt, .3, L[2]));
      over += fade(P({ x: B.tool.x, y: B.tool.y - 64, text: 'call ' + Math.max(1, calls) + ' of 4, same arguments', tone: 'danger' }), span(lt, L[1] + .6, L[2] + 1));
      over += rail('Every step sends the whole history again', 'ink', inA(lt, L[2] + .3));
      over += col([['5 steps: $0.09', 'plain'], ['10 steps: $0.30', 'plain'], ['20 steps: $1.11', 'sand'], ['40 steps: $4.22', 'danger']], 250, -64, lt, L[3] + .3, 1.1);
      over += rail('One run: cents, or tens of dollars', 'violet', span(lt, L[3] + 4.6, L[4]), 1);
      over += rail('The bill comes too late to stop it', 'danger', inA(lt, L[4] + .6), 1);
      var pk = loop(Lk.bt.pts, lt, L[1] + .6, 99, .9, 'poison', false, .3) + loop(Lk.bt.pts, lt, .6, L[1], 1.1, 'req', false, .5) +
        loop(Lk.bb.pts, lt, L[2] + .3, 99, 1.2, 'mine', false, .4);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    analogy: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var shut = on(1) && lt >= L[1] + 3.2 && !on(3);
      var bal = on(1) ? Math.max(.08, .55 - .45 * cl((lt - L[1]) / 3)) : .55;
      if (on(4)) bal = Math.max(.05, .7 - .65 * Math.pow(cl((lt - L[4] - 1) / 7), .6));
      var Lk = { cg: D.Connect(H.card, H.gate, { variant: 'solid' }), rg: D.Connect(H.rider, H.gate, { variant: 'solid' }),
        gt: D.Connect(H.gate, H.train, { variant: shut ? 'cut' : 'solid' }), gg: D.Connect(H.gate, H.gauge, { variant: 'dashed' }) };
      var ents = D.Card({ x: H.card.x, y: H.card.y, mask: true, last4: '0042', highlight: lt < L[1] }) +
        D.Person({ x: H.rider.x, y: H.rider.y, role: 'person', face: 'right', highlight: on(2) && !on(3) }) +
        D.Gate({ x: H.gate.x, y: H.gate.y, state: shut ? 'closed' : 'open' }) +
        D.Container({ x: H.train.x, y: H.train.y, mat: 'blue', label: 'train' }) +
        D.Gauge({ x: H.gauge.x, y: H.gauge.y, value: bal, highlight: on(1) && !on(2) || on(3) && lt < L[3] + 4 || on(4) });
      var over = name(H.card, 'prepaid card') + above(H.rider, 'rider', 'plain', 52) +
        P({ x: H.gate.x + 4, y: G.under(H.gate) + 4, text: 'the gate', tone: shut ? 'danger' : 'plain' }) +
        name(H.gauge, 'balance', on(4) ? 'danger' : 'plain');
      over += rail('A prepaid card on a city train', 'ink', span(lt, .3, L[4]));
      over += fade(P({ x: 250, y: -98, text: 'checked before each trip', tone: 'sand' }), span(lt, L[1] + .3, L[3]));
      over += fade(P({ x: 250, y: -64, text: 'the rule lives in the gate', tone: 'violet' }), span(lt, L[2] + 2, L[3]));
      over += col([['balance = the spend cap of one run', 'violet'], ['gate = your code, before every model call', 'violet']], 250, -64, lt, L[3] + .3, 3.4);
      over += rail('Where it breaks: each step costs more than the last', 'danger', inA(lt, L[4] + .3));
      var pk = ride(Lk.cg.pts, lt, L[1] + .2, 1, 'mine') + (shut ? '' : loop(Lk.rg.pts, lt, .6, 99, 1.1, 'req', false, .8)) +
        (shut ? '' : loop(Lk.gt.pts, lt, 1.4, 99, 1.1, 'req', false, .8)) + loop(Lk.gg.pts, lt, L[1] + 1, L[2], 1, 'msg', false, .6);
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var k = on(1) ? Math.floor((lt - L[1]) / 2.1) : -1;   // the four budgets, one after the other
      var hi = { gate: on(0) && !on(1) || on(2) && !on(3), bot: k === 0, gauge: k === 1, watch: k === 2, model: on(2) && !on(3) };
      var c = capped(lt, hi, { gauge: on(1) ? .35 : null, watch: on(1) ? .4 : null, watchA: inA(lt, L[1] + 4), gaugeText: 'spend per run', cut: on(2) && !on(3) && lt >= L[2] + 1.2 });
      var over = c.over + rail('A budget, checked in code', 'violet', inA(lt, .3));
      over += fade(above(N.bot, 'step count', k === 0 ? 'mint' : 'plain', 50), inA(lt, L[1] + .6));
      over += col([['a maximum number of steps', 'mint'], ['a maximum spend per run', 'mint'], ['a time limit on the wall clock', 'mint'], ['a kill switch', 'danger']], 250, -64, lt, L[1] + .3, 2.1);
      over += rail('It must not depend on the model', 'ink', span(lt, L[0] + 2.6, L[3]), 1);
      over += col([['tool errors: structured data', 'sand'], ['summarize old steps', 'sand']], 250, 72, lt, L[3] + .3, L[4] - L[3]);
      over += rail('40 tool calls can pass 100,000 tokens', 'ink', inA(lt, L[4] + 1.6), 1);
      var pk = loop(c.L.bg.pts, lt, .6, 99, 1.1, 'req', false, .7) + (c.L.gm && !(on(2) && !on(3) && lt >= L[2] + 1.2) ? loop(c.L.gm.pts, lt, 1.4, 99, 1.1, 'req', false, .9) : '');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    predict: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var half = on(2), cap = half ? .25 : .5, stop = half ? 8 : 13;
      // run 1 counts steps from L[0] to L[1] + 2; run 2 shows its result at L[4]
      var s1 = Math.min(stop, Math.floor(cl((lt - L[0] - .6) / (L[1] + 2 - L[0] - .6)) * 13 + .0001));
      var s = !half ? s1 : on(4) ? Math.min(8, Math.floor(cl((lt - L[4]) / 1.6) * 8 + .0001)) : 0;
      var done = !half ? s >= 13 : on(4) && s >= 8;
      var c = capped(lt, { gate: done, gauge: done }, { gauge: spent(s) / cap, gaugeText: 'cap $' + cap.toFixed(2), cut: done });
      var over = c.over;
      over += rail('One run of 40 steps, a cap of 50 cents', 'ink', span(lt, .3, L[2]));
      over += rail('The cap cut in half: 25 cents', 'sand', inA(lt, L[2] + .3));
      over += fade(above(N.bot, 'step ' + s, done ? 'danger' : 'plain', 50), half && !on(4) ? 0 : inA(lt, L[0] + .6));
      over += fade(P({ x: 250, y: -64, text: 'stops after step 13, at $0.49', tone: half ? 'plain' : 'mint' }), inA(lt, L[1] + 2));
      over += rail('Make a guess: after which step does it stop?', 'violet', span(lt, L[3] + .3, L[4]), 1);
      over += fade(P({ x: 250, y: -30, text: 'stops after step 8, at $0.20', tone: 'mint' }), inA(lt, L[4] + 1.8));
      over += col([['early steps: cheap', 'plain'], ['late steps: cost the most', 'sand']], 250, 18, lt, L[4] + 3, 1.2);
      over += fade(P({ x: 250, y: 104, text: 'with a summary of old steps: $1.35', tone: 'violet' }), inA(lt, L[5] + .4));
      var pk = done ? '' : loop(c.L.bg.pts, lt, .6, 99, .9, 'req', false, .3) + loop(c.L.gm.pts, lt, 1.1, 99, .9, 'req', false, .3);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ev = on(4);
      var Lk = { bl: D.Connect(T.bot, T.log, { variant: 'solid' }), ll: D.Connect(T.log, T.lens, { variant: 'solid' }), ls: D.Connect(T.log, T.safe, { variant: 'solid' }),
        lf: null };
      var rows = Math.min(5, 1 + Math.floor(Math.max(0, lt - L[1]) / 1.2));
      var marks = Math.min(4, on(4) ? 1 + Math.floor((lt - L[4]) / 1.3) : 0);
      var ents = D.Person({ x: T.bot.x, y: T.bot.y, role: 'bot', face: 'right' }) +
        D.Ledger({ x: T.log.x, y: T.log.y, rows: rows, highlight: on(1) && !on(3) }) +
        D.Lens({ x: T.lens.x, y: T.lens.y, highlight: on(3) && lt < L[3] + 3 }) +
        D.Vault({ x: T.safe.x, y: T.safe.y, highlight: on(3) && lt >= L[3] + 3 && !ev }) +
        fade(D.Form({ x: T.form.x, y: T.form.y, rows: [0, 1, 2, 3].map(function (i) { return i < marks ? { label: i < 3 ? 'step' : 'final', mark: 'ok' } : {}; }), highlight: ev }), inA(lt, L[4]));
      var over = above(T.bot, 'agent', 'plain', 52) + P({ x: T.log.x, y: G.under(T.log) + 4, text: 'trace of the run', tone: on(1) && !on(3) ? 'mint' : 'plain' }) +
        above(T.lens, 'replay of any run', on(3) && lt < L[3] + 3 ? 'mint' : 'plain', 36) + name(T.safe, 'private: holds user data', on(3) && lt >= L[3] + 3 && !ev ? 'mint' : 'plain') +
        fade(name(T.form, 'evals', 'mint'), inA(lt, L[4] + .4));
      over += rail('Traces and evals', 'ink', span(lt, .3, L[4]));
      over += col([['span: model call', 'plain'], ['span: tool call', 'plain'], ['span: model call', 'plain']], 250, -64, lt, L[1] + .3, 1.2);
      over += fade(P({ x: 250, y: 38, text: 'OpenTelemetry GenAI names', tone: 'violet' }), span(lt, L[2] + .3, L[4]));
      over += fade(P({ x: 250, y: 72, text: 'alerts on loops and budgets', tone: 'sand' }), span(lt, L[3] + 1.6, L[4]));
      over += rail('Evals: each step, and the final answer', 'ink', inA(lt, L[4] + .3));
      over += fade(P({ x: 250, y: 38, text: 'pass^k: every try must pass', tone: 'mint' }), inA(lt, L[5] + .3));
      over += fade(P({ x: 250, y: 72, text: 'one pass can be luck', tone: 'sand' }), inA(lt, L[5] + 4));
      var pk = loop(Lk.bl.pts, lt, .6, 99, 1.1, 'req', false, .6) + (on(3) && lt < L[3] + 3 ? loop(Lk.ll.pts, lt, L[3] + .2, 99, 1, 'msg', false, .4) : '') +
        (on(3) && lt >= L[3] + 3 && !ev ? loop(Lk.ls.pts, lt, L[3] + 3, 99, 1, 'mine', false, .4) : '') + (Lk.lf ? loop(Lk.lf.pts, lt, L[4] + .4, 99, 1.1, 'msg', false, .5) : '');
      return { links: links(Lk), ents: ents, packets: pk, over: over };
    },
    cases: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var part = on(5) ? 3 : on(3) ? 2 : 1;
      var a = function (t0, t1) { return span(lt, t0, t1); };
      var out = { links: '', ents: '', packets: '', over: '' };
      if (part === 1) {
        var Lk = { lm: D.Connect(C1.lead, C1.mem, { variant: 'solid' }), l1: D.Connect(C1.lead, C1.s1, { variant: 'solid' }), l2: D.Connect(C1.lead, C1.s2, { variant: 'solid' }) };
        var k1 = a(on(1) ? L[1] : 0, L[3] - .1);
        out.links = fade(links(Lk), on(1) ? inA(lt, L[1]) : 0);
        out.ents = fade(D.Person({ x: C1.lead.x, y: C1.lead.y, role: 'bot', face: 'right', highlight: on(1) && lt < L[1] + 2 }) +
          D.Ledger({ x: C1.mem.x, y: C1.mem.y, rows: 4, highlight: on(2) }) + D.Person({ x: C1.s1.x, y: C1.s1.y, role: 'bot', face: 'right' }) +
          D.Person({ x: C1.s2.x, y: C1.s2.y, role: 'bot', face: 'right' }), k1);
        out.over = fade(name(C1.lead, 'lead agent') + above(C1.mem, 'the plan, in memory', on(2) ? 'mint' : 'plain', 40) +
          above(C1.s1, 'subagent', 'plain', 52) + name(C1.s2, 'subagent'), k1);
        out.over += fade(P({ x: 250, y: -64, text: '3 to 5 subagents, in parallel', tone: 'mint' }), a(L[1] + 2.6, L[3] - .1));
        out.over += fade(P({ x: 250, y: -30, text: 'pays for broad research', tone: 'violet' }), a(L[2] + .3, L[3] - .1));
        out.over += rail('Three published systems', 'ink', a(.3, L[1]));
        out.over += rail('Anthropic: a research system', 'ink', a(L[1], L[3] - .1));
        out.packets = on(1) ? loop(Lk.l1.pts, lt, L[1] + 2.6, 99, 1, 'req', false, .5) + loop(Lk.l2.pts, lt, L[1] + 2.8, 99, 1, 'req', false, .5) + ride(Lk.lm.pts, lt, L[1] + .6, 1, 'mine') : '';
      } else if (part === 2) {
        var Lk2 = { bc: D.Connect(C2.box, C2.chk, { variant: 'solid' }), bj: D.Connect(C2.box, C2.judge, { variant: 'solid' }), jw: D.Connect(C2.judge, C2.who, { variant: 'solid' }) };
        var k2 = a(L[3], L[5] - .1);
        out.links = fade(links(Lk2), k2);
        out.ents = fade(D.Container({ x: C2.box.x, y: C2.box.y, mat: 'blue', label: 'agent', highlight: lt < L[4] }) + D.Tool({ x: C2.chk.x, y: C2.chk.y, highlight: on(4) && lt < L[4] + 2.4 }) +
          D.Scales({ x: C2.judge.x, y: C2.judge.y, tilt: on(4) && lt >= L[4] + 2.4 ? -1 : 0, left: 'green', right: 'orange', highlight: on(4) && lt >= L[4] + 2.4 }) +
          D.Person({ x: C2.who.x, y: C2.who.y, role: 'engineer', face: 'left' }), k2);
        out.over = fade(P({ x: C2.box.x - 56, y: C2.box.y + 60, text: 'a container, limited permissions', tone: lt < L[4] ? 'mint' : 'plain' }) + above(C2.chk, 'build and test checks', 'plain', 34) +
          name(C2.judge, 'LLM judge: vetoes about 1 in 4', on(4) && lt >= L[4] + 2.4 ? 'sand' : 'plain') + above(C2.who, 'a person reviews', 'plain', 52), k2);
        out.over += rail('Spotify: Honk, a background coding agent', 'ink', k2);
        out.over += fade(P({ x: 250, y: 126, text: 'over 1,500 pull requests merged', tone: 'mint' }), a(L[3] + 4, L[5] - .1));
        out.packets = k2 > 0 ? loop(Lk2.bc.pts, lt, L[3] + .8, 99, 1, 'req', false, .5) + (on(4) ? loop(Lk2.bj.pts, lt, L[4] + 1.6, 99, 1, 'req', false, .6) + loop(Lk2.jw.pts, lt, L[4] + 3, 99, 1, 'msg', false, .8) : '') : '';
      } else {
        var fix = on(6);
        var Lk3 = { br: D.Connect(C3.bot, C3.rules, { variant: fix ? 'cut' : 'solid' }), b1: D.Connect(C3.bot, C3.t1, { variant: 'solid' }), b2: D.Connect(C3.bot, C3.t2, { variant: 'solid' }) };
        var k3 = inA(lt, L[5]);
        out.links = fade(links(Lk3), k3);
        out.ents = fade(D.Person({ x: C3.bot.x, y: C3.bot.y, role: 'bot', face: 'right' }) +
          D.Form({ x: C3.rules.x, y: C3.rules.y, title: 'rules', rows: [{ mark: 'bad' }, { mark: 'bad' }, { mark: 'bad' }], highlight: !fix, dim: fix }) +
          D.Tool({ x: C3.t1.x, y: C3.t1.y, highlight: fix }) + D.Tool({ x: C3.t2.x, y: C3.t2.y, highlight: fix }), k3);
        out.over = fade(name(C3.bot, 'Sidekick') + above(C3.rules, 'system prompt: a tangle of rules', fix ? 'plain' : 'danger', 30) +
          above(C3.t1, fix ? 'result + its guidance' : 'tool', fix ? 'mint' : 'plain', 34) + name(C3.t2, fix ? 'result + its guidance' : 'tool', fix ? 'mint' : 'plain'), k3);
        out.over += rail('Shopify: Sidekick, past 50 tools', 'ink', k3);
        out.over += col([['judges vs experts: 0.02, then 0.61', 'violet'], ['human baseline: 0.69', 'plain']], 250, 72, lt, L[6] + 4.2, 1.2);
        out.packets = fix ? loop(Lk3.b1.pts, lt, L[6] + .6, 99, 1.1, 'mine', true, .6) + loop(Lk3.b2.pts, lt, L[6] + 1.1, 99, 1.1, 'mine', true, .6) :
          loop(Lk3.br.pts, lt, L[5] + .6, 99, 1.1, 'poison', true, .6);
      }
      return out;
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var c = capped(lt, on(1) ? { gate: true, gauge: true, watch: true } : {}, { gauge: .45, watch: .4, gaugeText: 'spend per run' });
      var over = c.over + rail('What stops a run that never ends?', 'violet', span(lt, .3, L[3]));
      over += col([['steps, dollars, time: checked in code', 'mint'], ['a kill switch behind it', 'danger'], ['traces replay each run', 'plain'], ['evals score every step', 'plain']], 250, -64, lt, L[1] + .3, 2.4);
      over += rail('A cap is the only thing between a loop and the bill', 'ink', inA(lt, L[3] + .3));
      over += fade(P({ x: 0, y: 182, text: 'next: Concept drill', tone: 'sand' }), inA(lt, L[4] + .3));
      var pk = loop(c.L.bg.pts, lt, .6, 99, 1.1, 'req', false, .7) + loop(c.L.gm.pts, lt, 1.4, 99, 1.1, 'req', false, .9);
      return { links: c.links, ents: c.ents, packets: pk, over: over };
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

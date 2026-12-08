/* House 3D frames for "One agent or several: the evidence for and against" (w09d3-evidence).
   draw(t) renders the frame at time t from window.TL alone. It mixes diagram kinds, one per scene:
   - Iso (ask, moral): the teammate's plan, a planner, a payer and a notifier in a zigzag along U and V. In the moral
     the chain fades into one agent with the billpay tools on its U.
   - Iso fan (fill): one agent with 40 contracts on its -U; then two workers on its V and U, each with 20 contracts.
   - Iso analogy (kitchen): three pairs on the grid, the kitchen on top and the agents below.
   - Iso research (forr): a lead, two subagents and the web where their searches meet (a diamond); coins for tokens.
   - Iso chain (against, name): a bill, a worker, the lead, a planner and a budget along U and V. In name, a code
     checker stands between the worker and the lead.
   - Flowchart (guard): three questions, four answers. Three branches, more than iso can show clearly.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', fill: 'One context fills up', kitchen: 'Friends in one kitchen', forr: 'The evidence for', against: 'The evidence against',
    name: 'Name it', guard: 'Split or not', moral: 'The moral' };
  var FLAT = { guard: 1 };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70];                                                  // notes on the right
  function note(text, tone, a, r) { return fade(P({ x: X, y: ROW[r], text: text, tone: tone }), a); }
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }

  // the team plan (ask, moral): o.team (alpha of the chain), o.one (alpha of the single agent), o.hi
  var T = { mate: G.person(-308, -70), plan: G.person(-168, -14), pay: G.person(-56, 42), note: G.person(56, -14), tool: G.tool(84, 112) };
  function team(o) {
    var hi = o.hi || {}, ta = o.team == null ? 1 : o.team, one = o.one || 0;
    var L = { pp: D.Connect(T.plan, T.pay, {}), pn: D.Connect(T.pay, T.note, {}), pt: D.Connect(T.pay, T.tool, { heads: 'both' }) };
    var links = joined(L, { pp: ta, pn: ta, pt: one });
    var ents = D.Person({ x: T.mate.x, y: T.mate.y, role: 'engineer', face: 'right' }) +
      fade(bot(T.plan, hi.plan) + bot(T.note, hi.note), ta) + bot(T.pay, hi.pay) + fade(D.Tool({ x: T.tool.x, y: T.tool.y }), one);
    var over = name(T.mate, 'Teammate', 'user') + fade(name(T.plan, 'Planner agent') + name(T.note, 'Notifier agent'), ta) +
      (one > 0 ? fade(name(T.pay, 'One agent: the whole flow', null, 'mint'), one) : '') + fade(name(T.pay, 'Payer agent'), 1 - one) +
      fade(name(T.tool, 'billpay tools', 'server'), one);
    return { L: L, links: links, ents: ents, over: over };
  }

  // the fan (fill): o.split (alpha of the workers), o.hi
  var F = { lead: G.person(-140, -14), w1: G.person(-28, -70), w2: G.person(-28, 42), src: G.docs(-252, -70), d1: G.docs(84, -126), d2: G.docs(84, 98) };
  function fan(o) {
    var hi = o.hi || {}, sp = o.split || 0;
    var L = { sl: D.Connect(F.src, F.lead, {}), l1: D.Connect(F.lead, F.w1, {}), l2: D.Connect(F.lead, F.w2, {}), c1: D.Connect(F.d1, F.w1, {}), c2: D.Connect(F.d2, F.w2, {}) };
    var links = joined(L, { l1: sp, l2: sp, c1: sp, c2: sp });
    var ents = D.Docs({ x: F.src.x, y: F.src.y, count: 40, highlight: hi.src }) + fade(D.Docs({ x: F.d1.x, y: F.d1.y, count: 20 }) + bot(F.w1, hi.w), sp) +
      bot(F.lead, hi.lead) + fade(bot(F.w2, hi.w) + D.Docs({ x: F.d2.x, y: F.d2.y, count: 20 }), sp);
    var over = name(F.src, '40 contracts', null, hi.src ? 'danger' : 'plain') + name(F.lead, sp > .5 ? 'Lead agent' : 'One agent', 'zap', hi.lead ? 'mint' : 'plain') +
      fade(name(F.w1, 'Worker 1') + name(F.w2, 'Worker 2') + name(F.d1, '20 contracts') + name(F.d2, '20 contracts'), sp);
    return { L: L, links: links, ents: ents, over: over };
  }

  // the research system (forr): o.coins (alpha), o.hi
  var R = { lead: G.person(-140, -14), s1: G.person(-28, -70), s2: G.person(-28, 42), web: G.globe(84, -14), coins: G.coins(-252, -70, 3) };
  function research(o) {
    var hi = o.hi || {};
    var L = { l1: D.Connect(R.lead, R.s1, {}), l2: D.Connect(R.lead, R.s2, {}), w1: D.Connect(R.s1, R.web, { heads: 'both' }), w2: D.Connect(R.s2, R.web, { heads: 'both' }) };
    var ents = (o.coins ? fade(D.Coins({ x: R.coins.x, y: R.coins.y, stacks: [1, 4, 10], highlight: hi.coins }), o.coins) : '') +
      bot(R.s1, hi.s) + bot(R.lead, hi.lead) + D.Globe({ x: R.web.x, y: R.web.y, highlight: hi.web }) + bot(R.s2, hi.s);
    var over = name(R.lead, 'Lead agent', 'zap', hi.lead ? 'mint' : 'plain') + name(R.s1, 'Subagent') + name(R.s2, 'Subagent') + name(R.web, 'The web') +
      (o.coins ? fade(name(R.coins, 'Chat, agent, team: 1x, 4x, 15x', null, 'sand'), o.coins) : '');
    return { L: L, links: joined(L), ents: ents, over: over };
  }

  // the chain (against, name): o.gate (alpha), o.bad (wrong note shown), o.spread (wrong total and budget), o.stop, o.hi
  var C = { bill: G.receipt(-336, 14), a1: G.person(-224, 70), gate: G.gate(-112, 14), a2: G.person(0, -42), a3: G.person(112, 14), plan: G.form(196, -28) };
  function chain(o) {
    var hi = o.hi || {}, ga = o.gate || 0;
    var L = { ba: D.Connect(C.bill, C.a1, {}), al: D.Connect(C.a1, C.a2, {}), lp: D.Connect(C.a2, C.a3, {}), pp: D.Connect(C.a3, C.plan, {}) };
    if (o.gate != null) { L.ag = D.Connect(C.a1, C.gate, {}); L.gl = D.Connect(C.gate, C.a2, { variant: o.stop ? 'off' : 'solid' }); }
    var links = joined(L, { al: o.gate != null ? 1 - ga : 1, ag: ga, gl: ga });
    var rows = o.spread ? [{ mark: 'bad' }, { mark: 'bad' }, { mark: 'bad', short: true }] : [{ mark: 'ok' }, { mark: 'ok' }, { short: true }];
    var ents = bot(C.a2, hi.a2) + D.Form({ x: C.plan.x, y: C.plan.y, title: 'Budget', rows: rows, highlight: hi.plan }) +
      D.Receipt({ x: C.bill.x, y: C.bill.y, lines: 2, total: '$48.20' }) +
      (o.gate != null ? fade(D.Gate({ x: C.gate.x, y: C.gate.y, state: o.stop ? 'closed' : 'open', highlight: hi.gate }), ga) : '') +
      bot(C.a1, hi.a1) + bot(C.a3, hi.a3);
    var over = name(C.bill, 'Bill: $48.20') + name(C.a1, o.bad ? 'Worker: reads $482.00' : 'Worker: reads the bill', null, o.bad ? 'danger' : 'plain') +
      name(C.a2, o.spread ? 'Lead: total +$482.00' : 'Lead: the total', null, o.spread ? 'danger' : 'plain') +
      name(C.a3, o.spread ? 'Planner: budget from it' : 'Planner agent', null, o.spread ? 'danger' : 'plain') +
      name(C.plan, 'Budget', null, o.spread ? 'danger' : 'plain') +
      (o.gate != null ? fade(name(C.gate, o.stop ? 'Checker: STOP' : 'Code checker', null, o.stop ? 'danger' : 'mint'), ga) : '');
    return { L: L, links: links, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var w = team({ hi: { plan: lt >= L[0] && lt < L[0] + 1.2, pay: lt >= L[0] + 1.2 && lt < L[0] + 2.4, note: lt >= L[0] + 2.4 && lt < L[1] } });
      var over = w.over;
      over += fade(Say({ x: -250, y: -150, text: 'A team of agents: planner, payer, notifier?', from: 'person', tail: 'bl', max: 250 }), span(lt, L[0] + .3, L[2]));
      over += rail('It sounds tidy', 'sand', span(lt, L[1], L[2]));
      over += rail('When do several agents beat one?', 'ink', inA(lt, L[2]));
      over += rail('We answer it with numbers at the end', 'sand', inA(lt, L[3]), 1);
      var pk = loop(w.L.pp.pts, lt, L[0] + .6, 99, 1.1, 'msg') + loop(w.L.pn.pts, lt, L[0] + 1.4, 99, 1.1, 'msg');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    fill: function (lt, L) {
      var w = fan({ split: inA(lt, L[3] + .3), hi: { lead: lt < L[3], src: lt >= L[2] && lt < L[3], w: lt >= L[3] + .8 } });
      var over = w.over;
      over += rail('One agent: the loop you already wrote', 'sand', span(lt, L[0], L[1]));
      over += note('40 x 8,000 tokens', 'sand', inA(lt, L[1] + .3), 0);
      over += note('320,000 tokens: too many', 'danger', inA(lt, L[2]), 1);
      over += rail('More than one call can read', 'danger', span(lt, L[2] + .8, L[3]));
      over += rail('The wish: split the job', 'mint', inA(lt, L[3]));
      over += note('Each worker: a small context', 'violet', inA(lt, L[3] + 1.6), 2);
      var pk = loop(w.L.sl.pts, lt, L[1] + .3, L[3], 1.3, 'req') +
        ride(w.L.l1.pts, lt, L[3] + .8, 1.0, 'msg') + ride(w.L.l2.pts, lt, L[3] + .8, 1.0, 'msg') +
        loop(w.L.c1.pts, lt, L[3] + 2.0, 99, 1.1, 'req') + loop(w.L.c2.pts, lt, L[3] + 2.0, 99, 1.1, 'req');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    kitchen: function (lt, L) {
      // three pairs: the kitchen on top (y -98), the agents below (y 70), one pill per thing
      var XS = [-224, 0, 224], TOPY = -98, LOWY = 70;
      var top = [
        function (h) { return D.Person({ x: XS[0], y: TOPY, role: 'teacher', face: 'right', highlight: h }); },
        function (h) { return D.Person({ x: XS[1], y: TOPY, role: 'person', face: 'right', highlight: h }); },
        function (h) { return D.Block({ x: XS[2], y: TOPY, a: 48, t: 10, mat: 'yellow', icon: false, label: '', highlight: h }); }
      ];
      var geoTop = [G.person(XS[0], TOPY), G.person(XS[1], TOPY), { x: XS[2], y: TOPY, a: 48, t: 10 }];
      var topName = ['The head cook', 'A friend', 'A board of their own'];
      var topAt = [L[1], L[1] + 1.2, L[1] + 2.4];
      var low = [
        function (h) { return bot({ x: XS[0], y: LOWY }, h); },
        function (h) { return bot({ x: XS[1], y: LOWY }, h); },
        function (h) { return D.Docs({ x: XS[2], y: LOWY, count: 20, highlight: h }); }
      ];
      var geoLow = [G.person(XS[0], LOWY), G.person(XS[1], LOWY), G.docs(XS[2], LOWY)];
      var pairs = ['The lead agent', 'A worker', 'One context'];
      var ents = '', over = '';
      for (var i = 0; i < 3; i++) {
        var at = L[2] + .4 + i * 1.6, mapped = lt >= at;
        ents += fade(top[i]((lt >= topAt[i] && lt < L[2]) || (mapped && lt < at + 1.6)), inA(lt, topAt[i]));
        over += fade(name(geoTop[i], topName[i], null, 'sand'), inA(lt, topAt[i]));
        ents += fade(low[i](mapped && lt < at + 1.6), inA(lt, at));
        over += fade(name(geoLow[i], pairs[i], null, 'violet'), inA(lt, at));
      }
      over += rail('Friends who cook one dinner', 'sand', span(lt, L[0], L[2]));
      over += rail('Now map it', 'ink', span(lt, L[2], L[3]));
      over += rail('The vegetables split well', 'mint', inA(lt, L[3]));
      over += rail('A sauce does not: each step needs the pot', 'danger', inA(lt, L[4]), 1);
      return { links: '', ents: ents, packets: '', over: over };
    },
    forr: function (lt, L) {
      var w = research({ coins: inA(lt, L[3]), hi: { s: lt < L[1], web: lt < L[1], lead: lt >= L[1] && lt < L[3], coins: lt >= L[3] && lt < L[4] } });
      var over = w.over;
      over += rail('Anthropic: a research system', 'ink', span(lt, L[0], L[2]));
      over += note('+90.2% over one agent', 'mint', inA(lt, L[1] + .3), 0);
      over += rail('Pause and guess: where did the gain come from?', 'ink', span(lt, L[2], L[3]));
      over += rail('Tokens: 80% of the difference', 'sand', inA(lt, L[3]));
      over += note('About 15x the tokens of a chat', 'danger', inA(lt, L[3] + 1.6), 1);
      over += note('Google: +81% on finance tasks', 'mint', inA(lt, L[4] + .3), 2);
      var pk = loop(w.L.l1.pts, lt, L[0] + .4, L[2], 1.0, 'msg') + loop(w.L.l2.pts, lt, L[0] + .4, L[2], 1.0, 'msg') +
        loop(w.L.w1.pts, lt, L[0] + 1.4, L[3], 1.0, 'req') + loop(w.L.w2.pts, lt, L[0] + 1.4, L[3], 1.0, 'req') +
        loop(w.L.w1.pts, lt, L[0] + 2.0, L[3], 1.0, 'back', true) + loop(w.L.w2.pts, lt, L[0] + 2.0, L[3], 1.0, 'back', true);
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    against: function (lt, L) {
      var bad = lt >= L[2] + 1.0, spread = lt >= L[3] + 1.4;
      var w = chain({ bad: bad, spread: spread, hi: { a1: lt >= L[2] && lt < L[3], a2: lt >= L[3] && lt < L[3] + 1.4, a3: lt >= L[3] + 1.4 && lt < L[4], plan: lt >= L[4] } });
      var over = w.over;
      over += rail('Now the other side', 'ink', span(lt, L[0], L[2]));
      over += note('Sequential planning: 39% to 70% worse', 'danger', inA(lt, L[1] + .5), 0);
      over += rail('Watch one slip', 'sand', span(lt, L[2], L[4]));
      over += note('$48.20 read as $482.00', 'danger', inA(lt, L[2] + 1.0), 1);
      over += note('One slip, three places', 'danger', inA(lt, L[3] + 1.4), 2);
      over += rail('Well. One expensive typo.', 'danger', inA(lt, L[4]));
      var pk = ride(w.L.ba.pts, lt, L[2] + .2, .8, 'req') + ride(w.L.al.pts, lt, L[2] + 1.0, 1.3, 'poison') +
        ride(w.L.lp.pts, lt, L[3] + .3, 1.0, 'poison') + ride(w.L.pp.pts, lt, L[3] + 1.3, 1.0, 'poison');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var stop = lt >= L[2] + 1.2;
      var w = chain({ gate: inA(lt, L[2]), stop: stop, bad: lt >= L[2] + .4, hi: { gate: lt >= L[2], a1: lt >= L[3] } });
      var over = w.over;
      over += rail('Error amplification', 'ink', inA(lt, L[0]));
      over += note('No checker: up to 17.2x', 'danger', inA(lt, L[1] + .3), 0);
      over += note('Central checker: 4.4x', 'mint', inA(lt, L[2] + 1.2), 1);
      over += rail('Actions carry choices nobody wrote down', 'sand', inA(lt, L[3]), 1);
      over += note('Cents here, dollars there', 'danger', inA(lt, L[3] + 1.6), 2);
      var pk = (lt < L[2] ? loop(w.L.al.pts, lt, L[0] + .4, L[2], 1.3, 'poison') + loop(w.L.lp.pts, lt, L[0] + 1.0, L[2], 1.1, 'poison') : '') +
        ride(w.L.ba.pts, lt, L[2] + .3, .7, 'req') + ride(w.L.ag.pts, lt, L[2] + .9, .9, 'poison') +
        loop(w.L.ag.pts, lt, L[3] + .3, 99, 1.0, 'poison');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var FX = -170, EX = 70, Y = [-140, -46, 48, 142];
      var stage = lt < L[1] ? 0 : lt < L[2] ? 1 : lt < L[3] ? 2 : 3;
      var o = { upto: [-1, 1, 3, 5][stage], hot: [[], ['a1', 'e1'], ['a2', 'e2'], ['a3', 'e4']][stage],
        dim: [['a2', 'a3', 'e1', 'e2', 'e3', 'e4'], ['a3', 'e2', 'e3', 'e4'], ['e3', 'e4'], []][stage],
        nodes: [
          { id: 'a1', kind: 'ask', x: FX, y: Y[0], text: 'Parts depend on each other?' },
          { id: 'a2', kind: 'ask', x: FX, y: Y[1], text: 'Too big or slow for one agent?' },
          { id: 'a3', kind: 'ask', x: FX, y: Y[2], text: 'Gain worth 15x tokens?' },
          { id: 'e1', kind: 'end', x: EX, y: Y[0], text: 'One agent, good tools' },
          { id: 'e2', kind: 'end', x: EX, y: Y[1], text: 'One agent: simpler' },
          { id: 'e3', kind: 'end', x: EX, y: Y[2], text: 'One agent: cheaper' },
          { id: 'e4', kind: 'end', x: FX, y: Y[3], text: 'Lead, workers and a checker', mat: 'yellow' }],
        edges: [{ from: 'a1', to: 'e1', label: 'yes' }, { from: 'a1', to: 'a2', label: 'no' }, { from: 'a2', to: 'e2', label: 'no' }, { from: 'a2', to: 'a3', label: 'yes' },
          { from: 'a3', to: 'e3', label: 'no' }, { from: 'a3', to: 'e4', label: 'yes' }] };
      var over = rail('Do you split? Three questions', 'ink', inA(lt, L[0]));
      over += fade(P({ x: 270, y: Y[0], text: 'Payment flow: one agent', tone: 'sand' }), inA(lt, L[1] + .6));
      over += fade(P({ x: 270, y: Y[1], text: 'A small job: one agent', tone: 'sand' }), inA(lt, L[2] + .6));
      over += fade(P({ x: 270, y: Y[2], text: 'Measure on your eval set', tone: 'violet' }), inA(lt, L[3] + .4));
      over += fade(P({ x: 70, y: Y[3], text: 'Only then: split', tone: 'mint' }), inA(lt, L[3] + 2.2));
      var pk = ride(G.flowEdge(o, 0), lt, L[1] + .3, 1.0, 'mine') + ride(G.flowEdge(o, 1), lt, L[2] + .1, .7, 'mine') + ride(G.flowEdge(o, 2), lt, L[2] + .9, 1.0, 'mine') +
        ride(G.flowEdge(o, 3), lt, L[3] + .1, .7, 'mine') + ride(G.flowEdge(o, 5), lt, L[3] + 1.4, .9, 'mine');
      return { links: '', ents: D.Flowchart(o), packets: pk, over: over };
    },
    moral: function (lt, L) {
      var one = inA(lt, L[0] + 2.6);
      var w = team({ team: 1 - one, one: one, hi: { pay: lt >= L[0] + 2.6 } });
      var over = w.over;
      over += rail('Each step needs the last: the sauce', 'sand', span(lt, L[0], L[1]));
      over += rail('Split only work whose parts are independent', 'ink', inA(lt, L[1]));
      over += rail('Check every result in code', 'mint', inA(lt, L[1] + 2.4), 1);
      over += note('Next: briefs, checkers, cost', 'sand', inA(lt, L[2]), 0);
      var pk = (lt < L[0] + 2.4 ? loop(w.L.pp.pts, lt, L[0] + .2, L[0] + 2.4, 1.0, 'msg') + loop(w.L.pn.pts, lt, L[0] + .8, L[0] + 2.4, 1.0, 'msg') : '') +
        loop(w.L.pt.pts, lt, L[0] + 3.0, 99, 1.2, 'mine');
      return { links: w.links, ents: w.ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = !FLAT[s.id]; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

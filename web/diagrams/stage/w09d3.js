/* w09d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d3 · Multi-agent setups: the lesson stage. Iso first, with one flat step:
   - Iso (steps 1 to 5 and 7), on the floor grid (x = 14i, y = 7j, i + j even), links only along U and V.
     Steps 1, 2 and 7: a fan. The lead in the middle-left, one worker on V and one on U, and a code checker where
     their links meet (a diamond), then the summary on U. The input sits on the -U of the lead: the contracts
     (step 1), the bills table (step 2) or the brief (step 7).
     Step 3: the research system. A lead, two subagents and the web where their searches meet; coins for tokens.
     Steps 4 and 5: a chain. A bill, a worker, the lead, a planner and a budget in a zigzag along V and U. In step 5
     a checker stands between the worker and the lead.
   - Flowchart (step 6): three questions, four answers. Three branches, more than iso can show clearly.
   Each step is a run of beats (content/w09d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var STEPS = [
    { t: 'One context fills up', short: 'Fan out', sec: 0 },
    { t: 'Fan out, check, fan in', short: 'Evidence for', sec: 0 },
    { t: 'The evidence for', short: 'Evidence against', sec: 1 },
    { t: 'One mistake grows', short: 'A checker', sec: 2 },
    { t: 'A checker in the middle', short: 'Split or not', sec: 2 },
    { t: 'Split or not', short: 'Brief and cost', sec: 3 },
    { t: 'Brief, check, count the cost', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes in two columns, three on each side of the stage, so every iso step balances about its centre
  var ROW = [[-300, -200], [-300, -170], [-300, -140], [300, -200], [300, -170], [300, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var fade = function (svg, on) { return on ? '<g opacity=".35">' + svg + '</g>' : svg; };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Steps 0, 1 and 6: the fan ----
  var F = { lead: G.person(-112, -14), w1: G.person(0, -70), w2: G.person(0, 42), gate: G.gate(112, -14), sum: G.receipt(224, 42),
    src: G.docs(-224, -70), book: G.ledger(-224, -70), brief: G.form(-224, -70), d1: G.docs(112, -126), d2: G.docs(112, 98),
    one: G.receipt(-336, 28), many: G.receipt(-224, 70) };
  function fan(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var split = s > 0 || at(1), checks = s > 0, cost = s === 6 && at(2);
    var hi = s === 0 ? [{ lead: 1, src: 1 }, { lead: 1 }, { w1: 1, w2: 1 }, { w1: 1, w2: 1 }][b]
      : s === 1 ? [{ lead: 1, src: 1 }, { w1: 1, w2: 1 }, { gate: 1 }, { sum: 1 }][b]
      : [{ src: 1, lead: 1 }, { gate: 1 }, { one: 1 }, { many: 1 }][b];
    var L = { sl: D.Connect(s === 1 ? F.book : s === 6 ? F.brief : F.src, F.lead, { id: 'sl', variant: hi.src ? 'solid' : 'dashed' }) };
    if (split) {
      L.l1 = D.Connect(F.lead, F.w1, { id: 'l1', variant: s === 0 ? (b < 3 ? 'solid' : 'dashed') : hi.w1 || hi.src ? 'solid' : 'dashed' });
      L.l2 = D.Connect(F.lead, F.w2, { id: 'l2', variant: s === 0 ? (b < 3 ? 'solid' : 'dashed') : hi.w2 || hi.src ? 'solid' : 'dashed' });
    }
    if (s === 0 && split) {
      L.c1 = D.Connect(F.d1, F.w1, { id: 'c1', variant: 'solid' });
      L.c2 = D.Connect(F.d2, F.w2, { id: 'c2', variant: 'solid' });
    }
    if (checks) {
      L.g1 = D.Connect(F.w1, F.gate, { id: 'g1', variant: hi.gate ? 'solid' : 'dashed' });
      L.g2 = D.Connect(F.w2, F.gate, { id: 'g2', variant: hi.gate ? 'solid' : 'dashed' });
      L.gs = D.Connect(F.gate, F.sum, { id: 'gs', variant: hi.sum || hi.gate ? 'solid' : 'dashed' });
    }
    var bot = function (o, h, face, enter) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h, enter: enter }); };
    var input = s === 1 ? D.Ledger({ x: F.book.x, y: F.book.y, rows: 3, highlight: hi.src })
      : s === 6 ? D.Form({ x: F.brief.x, y: F.brief.y, title: 'Brief', rows: [{ mark: 'ok' }, { mark: 'ok' }, { mark: 'ok' }, { mark: 'ok', short: true }], highlight: hi.src, enter: now(0) })
      : D.Docs({ x: F.src.x, y: F.src.y, count: 40, highlight: hi.src });
    var world =
      input +
      (s === 0 && split ? D.Docs({ x: F.d1.x, y: F.d1.y, count: 20, enter: now(1) }) : '') +
      (split ? bot(F.w1, hi.w1, 'right', s === 0 && now(1)) : '') +
      bot(F.lead, hi.lead) +
      (checks ? D.Gate({ x: F.gate.x, y: F.gate.y, state: 'open', highlight: hi.gate }) : '') +
      (split ? bot(F.w2, hi.w2, 'right', s === 0 && now(1)) : '') +
      (s === 0 && split ? D.Docs({ x: F.d2.x, y: F.d2.y, count: 20, enter: now(1) }) : '') +
      (checks ? D.Receipt({ x: F.sum.x, y: F.sum.y, lines: 3, highlight: hi.sum }) : '');
    var ents = fade(world, cost) +
      (cost ? D.Receipt({ x: F.one.x, y: F.one.y, lines: 1, total: '$0.07', highlight: hi.one, enter: now(2) }) : '') +
      (cost && at(3) ? D.Receipt({ x: F.many.x, y: F.many.y, lines: 6, total: '$0.13', highlight: hi.many, enter: now(3) }) : '');
    var inName = s === 1 ? name(F.book, 'Bills of u-100', hi.src ? 'mint' : 'plain')
      : s === 6 ? name(F.brief, 'Brief: 4 parts', hi.src ? 'mint' : 'plain')
      : name(F.src, '40 contracts', b === 0 ? 'danger' : 'plain');
    var labels = inName + name(F.lead, s === 0 && b === 0 ? 'One agent' : 'Lead agent', hi.lead ? 'mint' : 'plain');
    if (split) {
      labels += name(F.w1, s === 1 ? 'Worker: City Power' : 'Worker 1', hi.w1 ? 'mint' : 'plain') +
        name(F.w2, s === 1 ? 'Worker: Metro Water' : 'Worker 2', hi.w2 ? 'mint' : 'plain');
    }
    if (s === 0 && split) labels += name(F.d1, '20 contracts') + name(F.d2, '20 contracts');
    if (checks) labels += name(F.gate, 'Code checker', hi.gate ? 'mint' : 'plain') + name(F.sum, 'Summary', hi.sum ? 'mint' : 'plain');
    var over = fade(labels, cost);
    if (cost) over += name(F.one, 'One agent: about $0.07', hi.one ? 'mint' : 'plain');
    if (cost && at(3)) over += name(F.many, 'Five workers, one lead: $0.13', 'danger');
    if (s === 0 && b === 3) over += P({ x: 104, y: -14, text: 'No shared notes', tone: 'danger' });
    var k = kit();
    if (s === 0) {
      over += note(b, 0, ROW[0], '40 x 8,000 tokens', 'sand');
      over += note(b, 0, ROW[1], '320,000 tokens: too many', 'danger');
      if (at(1)) over += note(b, 1, ROW[2], 'One batch for each worker', 'violet');
      if (at(2)) over += note(b, 2, ROW[3], 'In parallel', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'Context isolation', 'violet');
      if (at(3)) over += note(b, 3, ROW[5], 'Each sees only its part', 'danger');
      if (now(0)) { k.go('sl', 'r', 'req', { duration: 1200 }); k.go('sl', 'r2', 'poison', { delay: 1300, duration: 1200 }); }
      if (now(1)) { k.go('l1', 'm', 'msg', { duration: 1000 }); k.go('l2', 'm2', 'msg', { delay: 300, duration: 1000 }); }
      if (now(2)) { k.go('c1', 'r', 'req', { duration: 1000 }); k.go('c2', 'r2', 'req', { duration: 1000 }); k.go('c1', 'q', 'req', { delay: 1200, duration: 1000 }); k.go('c2', 'q2', 'req', { delay: 1200, duration: 1000 }); }
    } else if (s === 1) {
      over += note(b, 0, ROW[0], 'supervisor.py', 'ink');
      over += note(b, 0, ROW[1], 'u-100: 2 payees', 'sand');
      if (at(1)) over += note(b, 1, ROW[2], 'One payee for each worker', 'violet');
      if (at(2)) over += note(b, 2, ROW[3], '$84.20: a real amount due', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], '$41.75: a real amount due', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Lead: one summary', 'violet');
      if (now(0)) { k.go('sl', 'r', 'msg', { duration: 1100 }); }
      if (now(1)) { k.go('l1', 'm', 'msg', { duration: 1000 }); k.go('l2', 'm2', 'msg', { duration: 1000 }); }
      if (now(2)) { k.go('g1', 'n', 'back', { duration: 1000 }); k.go('g2', 'n2', 'back', { duration: 1000 }); }
      if (now(3)) { k.go('gs', 'w', 'write', { duration: 1000 }); }
    } else {
      over += note(b, 0, ROW[0], 'Objective', 'sand');
      over += note(b, 0, ROW[1], 'Output format', 'sand');
      over += note(b, 0, ROW[2], 'Tools and sources', 'sand');
      over += note(b, 0, ROW[3], 'Task boundaries', 'sand');
      if (at(1)) over += note(b, 1, ROW[4], 'A fixed format: checkable', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Nearly 2x: measure the gain', 'danger');
      if (now(0)) { k.go('sl', 'r', 'msg', { duration: 1000 }); k.go('l1', 'm', 'msg', { delay: 1100, duration: 1000 }); k.go('l2', 'm2', 'msg', { delay: 1100, duration: 1000 }); }
      if (now(1)) { k.go('g1', 'n', 'back', { duration: 1000 }); k.go('g2', 'n2', 'back', { duration: 1000 }); k.go('gs', 'w', 'write', { delay: 1100, duration: 1000 }); }
    }
    return Object.assign({ links: cost ? '<g opacity=".35">' + links(L) + '</g>' : links(L), ents: ents, over: over,
      label: s === 0 ? 'A lead agent with a stack of 40 contracts on an isometric floor. From beat 2, two workers each get 20 contracts and read them in parallel.'
        : s === 1 ? 'A fan on an isometric floor: the bills table, the lead, two workers for two payees, a code checker where their notes meet, then the summary.'
        : 'The fan again, with a brief of four parts beside the lead. Later the fan fades, and two receipts compare the cost of one agent with five workers.' }, k.out());
  }

  // ---- Step 2: the research system ----
  var A = { lead: G.person(-112, -14), s1: G.person(0, -70), s2: G.person(0, 42), web: G.globe(112, -14), coins: G.coins(-224, -70, [1, 4, 10]) };
  function research(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = [{ s1: 1, s2: 1 }, { lead: 1 }, { coins: 1 }, { lead: 1 }][b];
    var L = {
      l1: D.Connect(A.lead, A.s1, { id: 'l1', variant: b === 0 ? 'solid' : 'dashed' }),
      l2: D.Connect(A.lead, A.s2, { id: 'l2', variant: b === 0 ? 'solid' : 'dashed' }),
      w1: D.Connect(A.s1, A.web, { id: 'w1', heads: 'both', variant: b === 0 ? 'solid' : 'dashed' }),
      w2: D.Connect(A.s2, A.web, { id: 'w2', heads: 'both', variant: b === 0 ? 'solid' : 'dashed' })
    };
    var bot = function (o, h) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h }); };
    var ents = (at(2) ? D.Coins({ x: A.coins.x, y: A.coins.y, stacks: [1, 4, 10], highlight: hi.coins, enter: now(2) }) : '') +
      bot(A.s1, hi.s1) + bot(A.lead, hi.lead) + D.Globe({ x: A.web.x, y: A.web.y, highlight: b === 0 }) + bot(A.s2, hi.s2);
    var over = name(A.lead, 'Lead: Opus 4', hi.lead ? 'mint' : 'plain') + name(A.s1, 'Subagent: Sonnet 4', hi.s1 ? 'mint' : 'plain') +
      name(A.s2, 'Subagent: Sonnet 4', hi.s2 ? 'mint' : 'plain') + name(A.web, 'The web');
    if (at(2)) over += P({ x: A.coins.x - 28, y: G.under(A.coins), text: 'Chat, agent, team: 1x, 4x, 15x', tone: 'sand' });   // 28 px left: the pill is wider than the gap to the lead
    over += note(b, 0, ROW[0], 'Anthropic: research', 'ink');
    over += note(b, 0, ROW[1], 'Subagents search in parallel', 'violet');
    if (at(1)) over += note(b, 1, ROW[2], '+90.2% over one agent', 'mint');
    if (at(2)) over += note(b, 2, ROW[3], 'BrowseComp: tokens explain 80%', 'sand');
    if (at(3)) over += note(b, 3, ROW[4], 'Google: +81% on finance', 'mint');
    if (at(3)) over += note(b, 3, ROW[5], 'Parallel parts: a good fit', 'violet');
    var k = kit();
    if (now(0)) { k.go('l1', 'm', 'msg', { duration: 900 }); k.go('l2', 'm2', 'msg', { duration: 900 }); k.go('w1', 'q', 'req', { delay: 1000, duration: 900 }); k.go('w2', 'q2', 'req', { delay: 1000, duration: 900 });
      k.go('w1', 'a', 'back', { back: true, delay: 2000, duration: 900 }); k.go('w2', 'a2', 'back', { back: true, delay: 2000, duration: 900 }); }
    if (now(1)) { k.go('l1', 'r', 'back', { back: true, duration: 1000 }); k.go('l2', 'r2', 'back', { back: true, duration: 1000 }); }
    if (now(3)) { k.go('l1', 'm', 'msg', { duration: 1000 }); k.go('l2', 'm2', 'msg', { duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'A lead agent on an isometric floor sends two subagents to search the web in parallel. From beat 3, three coin stacks show the tokens of a chat, an agent and a team.' }, k.out());
  }

  // ---- Steps 3 and 4: the chain ----
  var C = { bill: G.receipt(-266, 7), a1: G.person(-154, 63), gate: G.gate(-42, 7), a2: G.person(70, -49), a3: G.person(182, 7), plan: G.form(266, -35) };   // the chain, centred on the stage
  function chain(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, chk = s === 4;
    var hi = chk ? [{ gate: 1 }, { gate: 1, a1: 1 }, { gate: 1 }, { gate: 1 }][b] : [{ a2: 1 }, { a1: 1 }, { a2: 1, a3: 1 }, { plan: 1 }][b];
    var bad = !chk && at(1), spread = !chk && at(2), stop = chk && at(1);
    var L = { ba: D.Connect(C.bill, C.a1, { id: 'ba', variant: 'solid' }) };
    if (chk) {
      L.ag = D.Connect(C.a1, C.gate, { id: 'ag', variant: 'solid' });
      L.gl = D.Connect(C.gate, C.a2, { id: 'gl', variant: stop && b !== 2 ? 'off' : 'solid' });
    } else L.al = D.Connect(C.a1, C.a2, { id: 'al', variant: 'solid' });
    L.lp = D.Connect(C.a2, C.a3, { id: 'lp', variant: chk && b !== 2 ? 'dashed' : 'solid' });
    L.pp = D.Connect(C.a3, C.plan, { id: 'pp', variant: chk && b !== 2 ? 'dashed' : 'solid' });
    var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
    var rows = spread ? [{ mark: 'bad' }, { mark: 'bad' }, { mark: 'bad', short: true }] : [{ mark: 'ok' }, { mark: 'ok' }, { short: true }];
    var ents = bot(C.a2, hi.a2) + D.Form({ x: C.plan.x, y: C.plan.y, title: 'Budget', rows: rows, highlight: hi.plan }) +
      D.Receipt({ x: C.bill.x, y: C.bill.y, lines: 2, total: '$48.20' }) +
      (chk ? D.Gate({ x: C.gate.x, y: C.gate.y, state: stop && b !== 2 ? 'closed' : 'open', highlight: hi.gate, enter: now(0) }) : '') +
      bot(C.a1, hi.a1) + bot(C.a3, hi.a3);
    var over = name(C.bill, 'Bill: $48.20') +
      name(C.a1, bad || (chk && b === 1) ? 'Worker: reads $482.00' : 'Worker: reads the bill', bad || (chk && b === 1) ? 'danger' : hi.a1 ? 'mint' : 'plain') +
      name(C.a2, spread ? 'Lead: total +$482.00' : 'Lead: the total', spread ? 'danger' : hi.a2 ? 'mint' : 'plain') +
      name(C.a3, spread ? 'Planner: budget from it' : 'Planner agent', spread ? 'danger' : hi.a3 ? 'mint' : 'plain') +
      name(C.plan, 'Budget', at(3) && !chk ? 'danger' : 'plain');
    if (chk) over += name(C.gate, b === 1 ? 'Checker: STOP' : 'Code checker', b === 1 ? 'danger' : 'mint');
    var k = kit();
    if (!chk) {
      over += note(b, 0, ROW[0], 'Sequential: each step needs the last', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], '$48.20 read as $482.00', 'danger');
      if (at(2)) over += note(b, 2, ROW[2], 'One slip, three places', 'danger');
      if (at(3)) over += note(b, 3, ROW[3], 'PlanCraft: 39% to 70% worse', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'No checker: up to 17.2x', 'danger');
      if (now(0)) { k.go('ba', 'r', 'req', { duration: 800 }); k.go('al', 'm', 'msg', { delay: 800, duration: 1000 }); k.go('lp', 'm2', 'msg', { delay: 1800, duration: 900 }); k.go('pp', 'm3', 'msg', { delay: 2700, duration: 900 }); }
      if (now(1)) { k.go('ba', 'r', 'req', { duration: 800 }); k.go('al', 'x', 'poison', { delay: 800, duration: 1100 }); }
      if (now(2)) { k.go('lp', 'x', 'poison', { duration: 1000 }); k.go('pp', 'x2', 'poison', { delay: 1000, duration: 1000 }); }
    } else {
      over += note(b, 0, ROW[0], 'Check each note against the bills', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], '$482.00 is no real amount due', 'danger');
      if (at(2)) over += note(b, 2, ROW[2], 'No checker: up to 17.2x', 'sand');
      if (at(2)) over += note(b, 2, ROW[3], 'Central checker: 4.4x', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'Worker A: 4820 (cents)', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Worker B: 41.75 (dollars)', 'sand');
      if (now(0)) { k.go('ba', 'r', 'req', { duration: 800 }); k.go('ag', 'm', 'msg', { delay: 800, duration: 900 }); }
      if (now(1)) { k.go('ba', 'r', 'req', { duration: 800 }); k.go('ag', 'x', 'poison', { delay: 800, duration: 900 }); }
      if (now(2)) { k.go('gl', 'n', 'back', { duration: 900 }); k.go('lp', 'n2', 'back', { delay: 900, duration: 900 }); k.go('pp', 'n3', 'back', { delay: 1800, duration: 900 }); }
      if (now(3)) { k.go('ag', 'x', 'poison', { duration: 900 }); }
    }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: chk ? 'The chain again, with a code checker between the worker and the lead. The wrong note stops at the checker.'
        : 'A chain of three agents on an isometric floor: a worker reads a bill, the lead adds a total, a planner writes a budget. A wrong amount passes down the chain.' }, k.out());
  }

  // ---- Step 5 (flat): split or not ----
  function decide(b) {
    var FX = -190, EX = 40, NX = 280, Y = [-176, -76, 24, 128];
    var o = { idp: 'fc', upto: [1, 3, 4, 5][b], hot: [['a1', 'e1'], ['a2', 'e2'], ['a3', 'e3'], ['e4']][b],
      dim: [['a2', 'a3', 'e2', 'e3', 'e4'], ['a3', 'e3', 'e4'], ['e4'], []][b],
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
    var why = [['Payment flow: each step needs the last', 'sand'], ['Small job: a split adds only cost', 'sand'], ['Measure it on your eval set', 'violet'], ['Statement review fits here', 'mint']];
    var over = '';
    for (var i = 0; i <= b; i++) over += note(b, i, { x: i < 3 ? NX : 40, y: Y[i] }, why[i][0], why[i][1]);
    var k = kit();
    k.go('fc' + [0, 2, 4, 5][b], 'p', 'mine', { duration: 1000 });
    return Object.assign({ grid: false, links: '', ents: D.Flowchart(o), over: over,
      label: 'A flowchart of three questions down the left: do the parts depend on each other, is the job too big for one agent, is the gain worth the tokens. Each answer that rules out a split leads right to one agent; three passes lead down to a lead with workers and a checker.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return s === 0 || s === 1 || s === 6 ? fan(s, b) : s === 2 ? research(b) : s === 3 || s === 4 ? chain(s, b) : decide(b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var many = [
      [['One', 'warn'], ['A lead and 2 workers', 'good'], ['A lead and 2 workers', 'good'], ['A lead and 2 workers', 'good']],
      null,
      [['A lead and its subagents', 'good'], ['A lead and its subagents', 'good'], ['A lead and its subagents', 'good'], ['A lead and its subagents', 'good']],
      [['Three, in a chain', 'warn'], ['Three, in a chain', 'warn'], ['Three, in a chain', 'warn'], ['Three, in a chain', 'warn']],
      [['Three, with a checker', 'good'], ['Three, with a checker', 'good'], ['Three, with a checker', 'good'], ['Three, with a checker', 'good']],
      [['One: the parts depend', 'good'], ['One: a small job', 'good'], ['One, unless the gain pays', 'warn'], ['A lead and workers', 'good']],
      null
    ][s];
    many = many ? many[b] : ['A lead and 2 workers', 'good'];
    var check = s === 0 ? ['Nothing yet', 'warn'] : s === 1 ? (b < 2 ? ['Not yet', 'warn'] : ['Yes: code', 'good'])
      : s === 2 ? ['Not shown here', 'warn'] : s === 3 ? ['Nothing: the slip spreads', 'bad'] : s === 4 ? ['A code checker', 'good']
      : s === 5 ? ['Code, on every result', 'good'] : ['Yes: code', 'good'];
    var third = [
      ['Does it fit in one context?', ['No: 320,000 tokens', 'Yes: one batch each', 'Yes: one batch each', 'Yes, but each sees only its part'][b], ['bad', 'good', 'good', 'warn'][b]],
      ['Which notes reach the lead?', ['None yet', 'Not checked yet', 'Both: the amounts match', 'Two checked notes'][b], ['warn', 'warn', 'good', 'good'][b]],
      ['What did it gain?', ['Parallel search', '+90.2% on research', 'At 15x the tokens of a chat', '+81% on finance tasks'][b], ['good', 'good', 'warn', 'good'][b]],
      ['How far does one slip go?', ['No slip yet', 'One note', 'Three places', 'Up to 17.2x'][b], ['good', 'warn', 'bad', 'bad'][b]],
      ['How far does one slip go?', ['To the checker', 'Stopped at step 1', '4.4x with a checker', 'Stopped: units differ'][b], 'good'],
      ['Split or not?', ['Payment flow: one agent', 'Small job: one agent', 'Measure the gain first', 'Statement review: split'][b], ['good', 'good', 'warn', 'good'][b]],
      ['What does the split cost?', ['Not counted yet', 'Not counted yet', 'One agent: about $0.07', 'Split: about $0.13'][b], ['warn', 'warn', 'good', 'bad'][b]]
    ][s];
    return [['How many agents?', many[0], many[1]], ['What checks the notes?', check[0], check[1]], third];
  }
  window.LESSON_STAGE = {
    id: 'w09d3', title: 'Multi-agent setups', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['note', '#9fd28f'], ['decision', '#b79ce6'], ['brief or batch', '#efb041', 1], ['summary write', '#5d5466', 1], ['wrong number', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 27.398, "beats": [{"t": 0.5, "d": 8.732, "text": "Forty contracts of 8,000 tokens each come to 320,000 tokens. One agent cannot read them all in one call."}, {"t": 9.982, "d": 5.883, "text": "A lead agent splits the job. Each worker gets one part, with a fresh, small context."}, {"t": 16.615, "d": 3.252, "text": "The workers run in parallel, so the whole job can finish sooner."}, {"t": 20.617, "d": 5.481, "text": "But each worker sees only its own part. It cannot see what the other workers decided."}], "rule": ["insight", "Key idea", "Each worker sees only its part, and not what the other workers decided."]}, {"dur": 24.728, "beats": [{"t": 0.5, "d": 4.787, "text": "In supervisor.py, the lead splits the unpaid bills of user u-100 by payee."}, {"t": 6.037, "d": 6.709, "text": "Two workers run in parallel, one for City Power and one for Metro Water. Each writes a note of one line."}, {"t": 13.496, "d": 5.003, "text": "Code checks every note. Each dollar amount must match a real amount due."}, {"t": 19.249, "d": 4.178, "text": "Only the checked notes reach the lead, and the lead combines them in one summary."}], "rule": ["next", "Rule", "Fan out, check every note, then fan in."]}, {"dur": 29.208, "beats": [{"t": 0.5, "d": 7.692, "text": "In the research system of Anthropic, a lead on Claude Opus 4 starts Sonnet 4 subagents that search in parallel."}, {"t": 8.442, "d": 5.769, "text": "The system beat a single Opus 4 agent by 90.2% on an internal research eval."}, {"t": 14.462, "d": 8.077, "text": "On BrowseComp, token use explained 80% of the score differences. The setup used about 15 times the tokens of a chat."}, {"t": 22.788, "d": 5.769, "text": "Google found the same on parallel finance tasks. A central lead improved results by 81%."}], "silent": true, "rule": ["tip", "Tip", "Several agents pay off on broad work that splits into parallel parts."]}, {"dur": 33.412, "beats": [{"t": 0.5, "d": 7.344, "text": "Now a sequential task, split across three agents in a chain. Each agent builds on the result of the last."}, {"t": 8.594, "d": 5.705, "text": "The first worker misreads a $48.20 bill as $482.00."}, {"t": 15.049, "d": 6.755, "text": "The lead adds it into a total, and a third agent plans a budget from that total. One slip now sits in three places."}, {"t": 22.554, "d": 9.558, "text": "On sequential planning, every multi-agent variant did 39% to 70% worse. Unchecked agents amplified errors up to 17.2 times."}], "rule": ["warn", "The trap", "Sequential work split across agents passes each mistake on to the next agent."]}, {"dur": 28.445, "beats": [{"t": 0.5, "d": 5.201, "text": "Put a checker in the middle. It compares each note with the bills before the note moves on."}, {"t": 6.451, "d": 4.97, "text": "The $482.00 note fails, and the checker stops it at the first step."}, {"t": 12.171, "d": 6.353, "text": "With a central checker, error amplification fell from 17.2 times to 4.4 times."}, {"t": 19.275, "d": 7.87, "text": "Hidden choices need the same check. One worker writes cents, and another writes dollars. Code catches the mismatch."}], "rule": ["insight", "Key idea", "A checker stops a wrong result before another agent builds on it."]}, {"dur": 29.482, "beats": [{"t": 0.5, "d": 6.922, "text": "First question: do the parts depend on each other? If yes, use one agent, as for a payment flow."}, {"t": 8.172, "d": 6.67, "text": "If not: is the job too big or too slow for one agent? If not, one agent is simpler."}, {"t": 15.592, "d": 5.972, "text": "Then: is the gain worth about 15 times the tokens? Measure it on your eval set."}, {"t": 22.314, "d": 5.868, "text": "Only then: a lead with workers, and a checker on every result. A statement review fits here."}], "rule": ["next", "Rule", "Split only work whose parts do not depend on each other."]}, {"dur": 28.105, "beats": [{"t": 0.5, "d": 6.556, "text": "Write each brief like a ticket for a new teammate: an objective, an output format, the tools and the boundaries."}, {"t": 7.806, "d": 4.46, "text": "The output format makes each note checkable, so code checks every result."}, {"t": 13.017, "d": 5.278, "text": "Then count the cost. One agent reads the whole statement for about $0.07."}, {"t": 19.045, "d": 7.76, "text": "Five workers and a lead cost about $0.13, nearly twice as much. The split must buy a gain that you can measure."}], "rule": ["tip", "Tip", "Check the result of every worker in code before the lead uses it."]}]} };
  window.LESSON_STAGE = keep;
})();

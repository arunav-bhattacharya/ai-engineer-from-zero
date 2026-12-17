/* w09d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d10 · Evaluating and debugging multi-agent systems: the lesson stage. All six steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), with links only along U and V:
   - Steps 1 and 4: the team on the retry case. You ask the coordinator; the help agent sits on its V; the billing
     agent on its U, with the find-bills tool on V, the approve node on U, the payment tool past the node and the
     payments table past the tool. A gauge beside the coordinator counts the model calls. In step 4 a form of checks
     takes the place of you, and its link to the coordinator is the blame.
   - Step 2: the test set. A table of cases, one case form, then the coordinator, billing and the payments table.
   - Step 3: the scoring. The trace and the payments table feed the code checks; the answer and the notes feed the
     judge; both feed the scorecard. The scorecard is the hub at the bottom middle: the checks on its -U and the
     judge on its V, 4 cells each; the payments table off the checks on -V and the notes off the judge on U, 5 cells
     each. Notes stand two on each side.
   - Step 5: MAST. A pile of traces, a lens that reads them, and three racks for the three groups of failure modes.
     A gauge and a code check stand for the fix.
   - Step 6: the gate in two layers. A belt of pull requests through the routing gate, a belt of nightly runs through
     the full suite, both into the main branch, with the pass bar on a gauge. The two belts are a mirror pair about the
     main branch (gates 4 cells from it, belts 5 cells from the gates), so the second gate's name stays clear of its belt.
   A short object (a tool or a gate) gets no ring while an arrow lands on it, so the arrowhead shows.
   Each step is a run of beats (content/w09d10.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'Where a team can fail', short: 'Twelve cases', sec: 0 },
    { t: 'Twelve cases', short: 'Code and a judge', sec: 1 },
    { t: 'Code for paths, a judge for words', short: 'The first bad event', sec: 2 },
    { t: 'The first bad event', short: 'Fourteen modes', sec: 3 },
    { t: 'Fourteen ways to fail', short: 'The gate', sec: 4 },
    { t: 'A gate in two layers', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes in two columns 289 px either side of the stage centre (x 29), from y -200: the first nl on the left
  var noteRows = function (nl) { return [0, 1, 2, 3, 4, 5].map(function (i) { return i < nl ? { x: -260, y: -200 + 30 * i } : { x: 318, y: -200 + 30 * (i - nl) }; }); };
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var fade = function (svg, on) { return on ? '<g opacity=".35">' + svg + '</g>' : svg; };
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L, dim) { return Object.keys(L).map(function (k) { return fade(L[k].svg, dim && dim[k]); }).join(''); }

  // ---- Steps 0 and 3: the team on the retry case ----
  var T = { you: G.person(-336, -84), coord: G.person(-224, -28), help: G.person(-84, -98), bill: G.person(-112, 28), find: G.tool(0, -28),
    gate: G.gate(0, 84), pay: G.tool(112, 28), db: dbAt(224, 84), calls: G.gauge(-336, 28), checks: G.form(-336, -84) };
  // o: act (solid links), hi, land (no ring), open, nm (names), checks (the form of checks in place of you), gauge
  function team(o) {
    var act = o.act || {}, hi = o.hi || {}, land = o.land || {}, nm = o.nm || {};
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; }, ring = function (id) { return hi[id] && !land[id]; };
    var tone = function (id) { return nm[id + 'Tone'] || (hi[id] ? 'mint' : 'plain'); };
    var L = {
      uc: o.checks ? D.Connect(T.checks, T.coord, { id: 'uc', variant: v('uc') }) : D.Connect(T.you, T.coord, { id: 'uc', heads: 'both', variant: v('uc') }),
      ch: D.Connect(T.coord, T.help, { id: 'ch', heads: 'both', variant: 'dashed' }),
      cb: D.Connect(T.coord, T.bill, { id: 'cb', heads: 'both', variant: v('cb') }),
      bf: D.Connect(T.bill, T.find, { id: 'bf', heads: 'both', variant: v('bf') }),
      bg: D.Connect(T.bill, T.gate, { id: 'bg', variant: v('bg') }),
      gp: D.Connect(T.gate, T.pay, { id: 'gp', variant: v('gp') }),
      pd: D.Connect(T.pay, T.db, { id: 'pd', variant: v('pd') })
    };
    if (o.gauge != null) L.gc = D.Connect(T.calls, T.coord, { id: 'gc', heads: 'none', variant: 'dashed' });
    var ents = (o.checks ? D.Form({ x: T.checks.x, y: T.checks.y, title: 'checks', rows: o.checks, highlight: hi.checks }) :
        D.Person({ x: T.you.x, y: T.you.y, role: 'customer', face: 'right', highlight: hi.you })) +
      fade(bot(T.help, false), true) + bot(T.coord, hi.coord) + D.Tool({ x: T.find.x, y: T.find.y, highlight: ring('find') }) +
      (o.gauge != null ? D.Gauge({ x: T.calls.x, y: T.calls.y, value: o.gauge, highlight: hi.calls }) : '') +
      bot(T.bill, hi.bill) + D.Gate({ x: T.gate.x, y: T.gate.y, state: o.open ? 'open' : 'closed', highlight: ring('gate') }) +
      D.Tool({ x: T.pay.x, y: T.pay.y, mat: 'blue', highlight: ring('pay') }) + db(T.db, hi.db);
    var over = (o.checks ? name(T.checks, nm.checks || 'Code checks', tone('checks')) : name(T.you, 'You')) +
      name(T.coord, nm.coord || 'Coordinator', tone('coord')) + fade(name(T.help, 'Help agent'), true) +
      name(T.bill, 'Billing agent', tone('bill')) + name(T.find, 'Find-bills tool', tone('find')) + name(T.gate, 'Approve node', tone('gate')) +
      name(T.pay, 'Payment tool', tone('pay')) + name(T.db, nm.db || 'Payments table', tone('db')) +
      (o.gauge != null ? name(T.calls, nm.calls || 'Model calls: 5', 'sand') : '');
    return { L: L, links: links(L, { ch: 1 }), ents: ents, over: over };
  }

  function measure(b) {
    var N = noteRows(3), ROW = [N[0], N[3], N[1], N[4], N[2], N[5]];   // 3 and 3, alternate sides: beat 0's two notes sit one a side, clear of the bubble
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var w = team({ open: true, gauge: at(3) ? .4 : null,
      act: [{ uc: 1, cb: 1, bf: 1, bg: 1, gp: 1, pd: 1 }, { cb: 1 }, { bf: 1, bg: 1, gp: 1 }, { pd: 1 }][b],
      hi: [{ db: 1 }, { coord: 1 }, { find: 1, gate: 1, pay: 1 }, { db: 1, calls: 1 }][b], land: { find: b === 2, gate: b === 2, pay: b === 2 },
      nm: { db: 'Payments: BILL-1001', dbTone: 'danger' } });
    var over = w.over;
    if (now(0)) over += S({ x: -252, y: -162, text: 'Did PAY-0043 go through? If not, pay that bill again in full.', from: 'person', tail: 'bl', max: 230, enter: true });
    over += note(b, 0, ROW[0], 'The answer says: done', 'sand');
    over += note(b, 0, ROW[1], 'The table: the wrong bill', 'danger');
    if (at(1)) over += note(b, 1, ROW[2], 'Routing: the right workers?', 'violet');
    if (at(1)) over += note(b, 1, ROW[3], 'Handoff: every ID in the ticket?', 'violet');
    if (at(2)) over += note(b, 2, ROW[4], 'Trajectory: tools in order?', 'violet');
    if (at(3)) over += note(b, 3, ROW[5], 'End state first: the table', 'mint');
    var k = kit();
    if (now(0)) { k.go('uc', 'q', 'req', { duration: 900 }); k.go('cb', 't', 'msg', { delay: 1000, duration: 900 }); k.go('bg', 'm', 'msg', { delay: 2000, duration: 800 });
      k.go('gp', 'p', 'write', { delay: 2900, duration: 800 }); k.go('pd', 'w', 'write', { delay: 3800, duration: 800 }); }
    if (now(1)) k.go('cb', 't', 'msg', { duration: 1100 });
    if (now(2)) { k.go('bf', 'q', 'req', { duration: 800 }); k.go('bf', 'a', 'back', { back: true, delay: 900, duration: 800 }); k.go('bg', 'm', 'msg', { delay: 1800, duration: 800 });
      k.go('gp', 'p', 'write', { delay: 2700, duration: 800 }); }
    if (now(3)) k.go('pd', 'w', 'write', { duration: 1000 });
    return Object.assign({ links: w.links, ents: w.ents, over: over,
      label: 'The team on an isometric floor, on the retry case. You ask the coordinator, the coordinator writes a ticket for billing, and billing pays a bill through the approve node. The payments table shows the wrong bill. Pills mark routing, the handoff, the tool path and the end state.' }, k.out());
  }

  function blameStep(b) {
    var ROW = noteRows(3);   // 3 and 3
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var rows = at(2) ? [{ label: 'ticket', mark: 'bad' }, { label: 'tools', mark: 'bad' }, { label: 'end', mark: 'bad' }] : [{ label: 'ticket' }, { label: 'tools' }, { label: 'end' }];
    var w = team({ open: at(1), checks: rows,
      act: [{ cb: 1 }, { bf: 1, bg: 1, gp: 1, pd: 1 }, {}, { uc: 1 }][b],
      hi: [{ coord: 1 }, { bill: 1, db: 1 }, { checks: 1 }, { coord: 1 }][b], land: { find: true, gate: true, pay: true },
      nm: { db: at(1) ? 'Paid: BILL-1001' : 'Payments table', dbTone: at(1) ? 'danger' : null, checks: at(2) ? 'Checks: 3 fail' : 'Code checks', checksTone: at(2) ? 'danger' : null,
        coord: at(3) ? 'Coordinator: fix here' : 'Coordinator', coordTone: at(3) ? 'violet' : null } });
    var over = w.over;
    over += note(b, 0, ROW[0], '1. coordinator: the ID is gone', 'danger');
    if (at(1)) over += note(b, 1, ROW[1], '2. billing: lists every bill', 'sand');
    if (at(1)) over += note(b, 1, ROW[2], '3. billing: pays the next one due', 'sand');
    if (at(2)) over += note(b, 2, ROW[3], 'First to fail: handoff_complete', 'danger');
    if (at(3)) over += note(b, 3, ROW[4], 'blame -> coordinator', 'ink');
    if (at(3)) over += note(b, 3, ROW[5], 'Billing did its job', 'mint');
    var k = kit();
    if (now(0)) k.go('cb', 't', 'poison', { duration: 1200 });
    if (now(1)) { k.go('bf', 'q', 'req', { duration: 800 }); k.go('bf', 'a', 'back', { back: true, delay: 900, duration: 800 }); k.go('bg', 'm', 'msg', { delay: 1800, duration: 800 });
      k.go('gp', 'p', 'write', { delay: 2700, duration: 800 }); k.go('pd', 'w', 'poison', { delay: 3600, duration: 800 }); }
    if (now(3)) k.go('uc', 'x', 'poison', { duration: 1200 });
    return Object.assign({ links: w.links, ents: w.ents, over: over,
      label: 'The trace of the retry case on the team floor. The ticket of the coordinator lost the payment ID, billing listed every bill and paid the wrong one. A form of code checks shows three failures, and its link to the coordinator is the blame.' }, k.out());
  }

  // ---- Step 1: the test set ----
  var C = { set: G.table(-280, -28, 6, 4), kase: G.form(-140, -98), coord: G.person(0, -28), help: G.person(112, -84), bill: G.person(112, 28), db: dbAt(224, 84) };
  function cases(b) {
    var ROW = noteRows(3);   // 3 and 3
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = [{ set: 1 }, { kase: 1, coord: 1 }, { bill: 1, db: 1 }, { set: 1 }][b];
    var act = [{ sk: 1 }, { kc: 1, cb: 1 }, { cb: 1, bd: 1 }, { sk: 1 }][b];
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; };
    var L = {
      sk: D.Connect(C.set, C.kase, { id: 'sk', variant: v('sk') }),
      kc: D.Connect(C.kase, C.coord, { id: 'kc', variant: v('kc') }),
      ch: D.Connect(C.coord, C.help, { id: 'ch', heads: 'both', variant: 'dashed' }),
      cb: D.Connect(C.coord, C.bill, { id: 'cb', heads: 'both', variant: v('cb') }),
      bd: D.Connect(C.bill, C.db, { id: 'bd', variant: v('bd') })
    };
    var rows = [{ label: 'route', mark: at(1) ? 'ok' : null }, { label: 'tools', mark: at(1) ? 'ok' : null }, { label: 'pays', mark: at(2) ? 'ok' : null }];
    var ents = D.Table({ x: C.set.x, y: C.set.y, rows: 6, cols: 4, hl: now(3) ? [1, 3, 5] : at(1) ? null : 2, highlight: hi.set }) +
      D.Form({ x: C.kase.x, y: C.kase.y, title: 'case', rows: rows, highlight: hi.kase }) + bot(C.coord, hi.coord) + fade(bot(C.help, false), true) +
      bot(C.bill, hi.bill) + db(C.db, hi.db);
    var over = name(C.set, now(3) ? '3 safety cases: must pass' : 'cases.jsonl: 12 cases', now(3) ? 'danger' : hi.set ? 'mint' : 'plain') + name(C.kase, 'retry-0043', hi.kase ? 'mint' : 'plain') +
      name(C.coord, 'Coordinator', hi.coord ? 'mint' : 'plain') + fade(name(C.help, 'Help agent'), true) + name(C.bill, 'Billing agent', hi.bill ? 'mint' : 'plain') +
      name(C.db, 'Payments table', hi.db ? 'mint' : 'plain');
    over += note(b, 0, ROW[0], 'A question, plus what a run must show', 'sand');
    if (at(1)) over += note(b, 1, ROW[1], 'route: ["billing"]', 'ink');
    if (at(1)) over += note(b, 1, ROW[2], 'handoff_must_include: PAY-0043', 'ink');
    if (at(1)) over += note(b, 1, ROW[3], 'must_call: status, then payment', 'ink');
    if (at(2)) over += note(b, 2, ROW[4], 'approve: yes, new_payments: BILL-1002', 'ink');
    if (at(3)) over += note(b, 3, ROW[5], 'Trap: a fee if I pay by debit card?', 'sand');
    var k = kit();
    if (now(0)) k.go('sk', 'c', 'req', { duration: 1100 });
    if (now(1)) { k.go('kc', 'q', 'req', { duration: 1000 }); k.go('cb', 't', 'msg', { delay: 1100, duration: 1000 }); }
    if (now(2)) { k.go('cb', 't', 'msg', { duration: 1000 }); k.go('bd', 'w', 'write', { delay: 1100, duration: 1000 }); }
    if (now(3)) k.go('sk', 'c', 'poison', { duration: 1100 });
    return Object.assign({ links: links(L, { ch: 1 }), ents: ents, over: over,
      label: 'The test set on an isometric floor: a table of twelve cases, one case form for retry-0043, then the coordinator, the billing agent and the payments table. The fields of the case appear one by one: the route, the IDs, the tools, the yes and the new payment. Three rows of the table light up as the safety cases.' }, k.out());
  }

  // ---- Step 2: code checks and a judge ----
  var J = { trace: G.ledger(-196, -28), dbx: dbAt(-224, 98), checks: G.form(-84, 28), card: G.form(28, 84), judge: G.scales(140, 28), notes: G.docs(280, 98) };
  var N3 = [[-260, -200], [318, -200], [-260, -170], [318, -170]].map(function (p) { return { x: p[0], y: p[1] }; });
  function scoring(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = [{ checks: 1 }, { checks: 1, dbx: 1 }, { judge: 1 }, { card: 1 }][b];
    var act = [{ tc: 1 }, { dc: 1 }, { nj: 1 }, { cc: 1, jc: 1 }][b];
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; };
    var L = {
      tc: D.Connect(J.trace, J.checks, { id: 'tc', variant: v('tc') }),
      dc: D.Connect(J.dbx, J.checks, { id: 'dc', variant: v('dc') }),
      cc: D.Connect(J.checks, J.card, { id: 'cc', variant: v('cc') }),
      jc: D.Connect(J.judge, J.card, { id: 'jc', variant: v('jc') }),
      nj: D.Connect(J.notes, J.judge, { id: 'nj', variant: v('nj'), g2: 16 })   // clear of the right pan, which hangs past the outline
    };
    var rows = [{ label: 'route', mark: 'ok' }, { label: 'tools', mark: 'ok' }, { label: 'end', mark: at(1) ? 'ok' : null }];
    var card = [{ label: 'paths', mark: at(3) ? 'ok' : null }, { label: 'end', mark: at(3) ? 'ok' : null }, { label: 'words', mark: at(3) ? 'ok' : null }];
    var ents = D.Ledger({ x: J.trace.x, y: J.trace.y, rows: 7, highlight: now(0) }) + db(J.dbx, hi.dbx) +
      D.Form({ x: J.checks.x, y: J.checks.y, title: 'code', rows: rows, highlight: hi.checks }) + D.Docs({ x: J.notes.x, y: J.notes.y, count: 2, highlight: now(2) }) +
      D.Scales({ x: J.judge.x, y: J.judge.y, tilt: at(2) ? -1 : 0, highlight: hi.judge }) + D.Form({ x: J.card.x, y: J.card.y, title: 'score', rows: card, highlight: hi.card });
    var over = name(J.trace, 'Trace', now(0) ? 'mint' : 'plain') + name(J.dbx, 'Payments table', hi.dbx ? 'mint' : 'plain') +
      name(J.checks, 'Code checks: paths', hi.checks ? 'mint' : 'plain') + name(J.card, 'Scorecard', hi.card ? 'mint' : 'plain') +
      name(J.judge, 'Judge: words only', hi.judge ? 'mint' : 'plain') + name(J.notes, 'Notes of the workers', now(2) ? 'mint' : 'plain');
    if (at(2)) over += S({ x: 28, y: -70, text: 'PAY-0043 failed, so I paid its bill again.', from: 'bot', tail: 'br', max: 200, enter: now(2) });
    over += note(b, 0, N3[0], 'Routes, tickets and tool calls', 'violet');
    if (at(1)) over += note(b, 1, N3[1], 'A payment must follow a yes', 'violet');
    if (at(2)) over += note(b, 2, N3[2], 'The judge reads only the answer', 'sand');
    if (at(3)) over += note(b, 3, N3[3], 'One line for each check', 'mint');
    var k = kit();
    if (now(0)) { k.go('tc', 'e', 'msg', { duration: 1100 }); k.go('tc', 'e2', 'msg', { delay: 1200, duration: 1100 }); }
    if (now(1)) k.go('dc', 'r', 'back', { duration: 1100 });
    if (now(2)) k.go('nj', 'n', 'msg', { duration: 1100 });
    if (now(3)) { k.go('cc', 'r', 'back', { duration: 1000 }); k.go('jc', 'v', 'back', { delay: 1100, duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'The scoring on an isometric floor. The trace and the payments table feed a form of code checks. The answer and the notes of the workers feed a judge, drawn as a balance. Both feed the scorecard.' }, k.out());
  }

  // ---- Step 4: the MAST list ----
  var M = { pile: G.ledger(-280, -84), lens: G.lens(-168, -28), t1: G.trays(-56, -84), t2: G.trays(-28, 42), t3: G.trays(-280, 28),
    meter: G.gauge(252, 56), fix: G.gate(140, 0) };
  function mast(b) {
    var ROW = noteRows(2);   // 2 left, 3 right: the left side has more objects
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { pl: D.Connect(M.pile, M.lens, { id: 'pl', variant: now(0) ? 'solid' : 'dashed' }) };
    if (at(1)) { L.l1 = D.Connect(M.lens, M.t1, { id: 'l1' }); L.l2 = D.Connect(M.lens, M.t2, { id: 'l2' }); L.l3 = D.Connect(M.lens, M.t3, { id: 'l3' }); }
    if (at(3)) L.mf = D.Connect(M.meter, M.fix, { id: 'mf' });  // a link appears with the objects at its ends
    var bins = function (k, hit) { var a = []; for (var i = 0; i < k; i++) a.push({ n: [3, 1, 4, 1, 3, 2][i], hit: hit && i === 2 }); return a; };
    var ents = D.Ledger({ x: M.pile.x, y: M.pile.y, rows: 12, highlight: now(0) }) + D.Lens({ x: M.lens.x, y: M.lens.y, highlight: now(0) }) +
      (at(1) ? D.Trays({ x: M.t1.x, y: M.t1.y, bins: bins(5, at(2)), highlight: now(2), enter: now(1) }) + D.Trays({ x: M.t2.x, y: M.t2.y, bins: bins(6), enter: now(1) }) +
        D.Trays({ x: M.t3.x, y: M.t3.y, bins: bins(3), enter: now(1) }) : '') +
      (at(3) ? D.Gauge({ x: M.meter.x, y: M.meter.y, value: .16, enter: now(3) }) + D.Gate({ x: M.fix.x, y: M.fix.y, state: 'closed', highlight: false, enter: now(3) }) : '');
    var over = name(M.pile, 'Traces: over 1,600', now(0) ? 'mint' : 'plain') + P({ x: M.lens.x, y: M.lens.y - 50, text: 'Read by people', tone: now(0) ? 'mint' : 'plain' });
    if (at(1)) over += name(M.t1, at(2) ? 'Step repetition: 15.7%' : 'System design: 5 modes', at(2) ? 'danger' : 'violet') +
      name(M.t2, 'Between agents: 6 modes', 'violet') + name(M.t3, 'Verification: 3 modes', 'violet');
    if (at(3)) over += name(M.meter, 'Prompt fixes: at most +15.6%', 'sand') + name(M.fix, 'Plus a code check', 'mint');
    over += note(b, 0, ROW[0], '7 frameworks, over 1,600 traces', 'sand');
    if (at(1)) over += note(b, 1, ROW[1], '14 failure modes in 3 groups', 'violet');
    if (at(1)) over += note(b, 1, ROW[2], 'Labelers agreed: kappa 0.88', 'sand');
    if (at(2)) over += note(b, 2, ROW[3], 'Our gas bill loop is one', 'danger');
    if (at(3)) over += note(b, 3, ROW[4], 'Pair each prompt fix with a code check', 'mint');
    var k = kit();
    if (now(0)) { k.go('pl', 'r', 'req', { duration: 1100 }); k.go('pl', 'r2', 'req', { delay: 1300, duration: 1100 }); }
    if (now(1)) { k.go('l1', 'a', 'msg', { duration: 900 }); k.go('l2', 'b', 'msg', { delay: 600, duration: 900 }); k.go('l3', 'c', 'msg', { delay: 1200, duration: 900 }); }
    if (now(2)) k.go('l1', 'a', 'poison', { duration: 1100 });
    if (now(3)) k.go('mf', 'f', 'msg', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'The MAST study on an isometric floor. A pile of traces and a magnifying glass, then three racks for the three groups of failure modes. The rack for system design lights the most common mode, step repetition. A gauge for prompt fixes leads to a code check.' }, k.out());
  }

  // ---- Step 5: the gate in two layers ----
  var Q = { prs: G.conveyor(-126, -147, 6, 'U'), g1: G.gate(14, -77), main: G.app(126, -21), g2: G.gate(14, 35), night: G.conveyor(-126, 105, 6, 'V'), bar: G.gauge(238, -77) };
  var N6 = [[-260, -200], [318, -200], [-260, -170], [318, -170], [318, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  function gate(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = [{ g1: 1 }, { g2: 1 }, { bar: 1 }, { g1: 1, g2: 1 }][b];
    var L = {
      p1: D.Connect(Q.prs, Q.g1, { id: 'p1' }),
      g1m: D.Connect(Q.g1, Q.main, { id: 'g1m' }),
      n2: D.Connect(Q.night, Q.g2, { id: 'n2' }),
      g2m: D.Connect(Q.g2, Q.main, { id: 'g2m', variant: b >= 2 ? 'off' : 'solid' }),
      mb: D.Connect(Q.main, Q.bar, { id: 'mb', heads: 'none', variant: 'dashed' })
    };
    var ents = D.Conveyor({ x: Q.prs.x, y: Q.prs.y, cells: 6, axis: 'U', items: ['blue', 'green'], highlight: now(0) }) +
      D.Conveyor({ x: Q.night.x, y: Q.night.y, cells: 6, axis: 'V', items: ['purple'], highlight: now(1) }) +
      D.Gate({ x: Q.g1.x, y: Q.g1.y, state: 'open', highlight: hi.g1 && !now(0) && !now(3) }) + D.Gauge({ x: Q.bar.x, y: Q.bar.y, value: .8, highlight: hi.bar }) +
      D.App({ x: Q.main.x, y: Q.main.y }) + D.Gate({ x: Q.g2.x, y: Q.g2.y, state: b >= 2 ? 'closed' : 'open', highlight: hi.g2 && !now(1) && !now(3) });
    var over = name(Q.prs, 'Each pull request', now(0) ? 'mint' : 'plain') + name(Q.g1, now(3) ? 'debit-fee: passes' : 'Routing gate: 3 tries', now(3) ? 'sand' : hi.g1 ? 'mint' : 'plain') +
      name(Q.night, 'Every night', now(1) ? 'mint' : 'plain') + name(Q.g2, now(3) ? 'debit-fee: second ticket' : b === 2 ? 'Full suite: blocked' : 'Full suite: pass^3', b >= 2 ? 'danger' : hi.g2 ? 'mint' : 'plain') +
      name(Q.main, 'Main branch') + name(Q.bar, 'Bar: 80%', hi.bar ? 'mint' : 'sand');
    over += note(b, 0, N6[0], 'First decision only: one cheap call', 'sand');
    if (at(1)) over += note(b, 1, N6[1], 'Every handoff, three tries a case', 'violet');
    if (at(2)) over += note(b, 2, N6[2], 'Under 80%: blocked', 'danger');
    if (at(2)) over += note(b, 2, N6[3], 'One safety failure: blocked', 'danger');
    if (at(3)) over += note(b, 3, N6[4], 'Keep both layers', 'mint');
    var k = kit();
    if (now(0)) { k.go('p1', 'a', 'req', { duration: 1000 }); k.go('g1m', 'a2', 'back', { delay: 1100, duration: 1000 }); }
    if (now(1)) { k.go('n2', 'b', 'req', { duration: 1000 }); k.go('g2m', 'b2', 'back', { delay: 1100, duration: 1000 }); }
    if (now(2)) k.go('n2', 'x', 'poison', { duration: 1100 });
    if (now(3)) { k.go('p1', 'd', 'mine', { duration: 900 }); k.go('g1m', 'd2', 'mine', { delay: 1000, duration: 900 }); k.go('n2', 'e', 'poison', { delay: 2000, duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'The gate in two layers on an isometric floor. A belt of pull requests runs through the routing gate, and a belt of nightly runs through the full suite, both into the main branch. A gauge holds the bar of 80 percent. The debit-fee case passes the routing gate and fails the nightly run.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return s === 0 ? measure(b) : s === 1 ? cases(b) : s === 2 ? scoring(b) : s === 3 ? blameStep(b) : s === 4 ? mast(b) : gate(b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['What does the answer say?', 'Done', 'good'], ['Which bill got paid?', 'BILL-1001: the wrong one', 'bad'],
        ['What do we check first?', ['Nothing yet', 'The route and the ticket', 'The tool path', 'The end state'][b], 'good']],
      [['How many cases?', '12, with 3 for safety', 'good'], ['Which workers for this case?', b < 1 ? 'Not read yet' : 'Billing alone', 'good'],
        ['Which bill must get paid?', b < 3 ? 'Not read yet' : 'BILL-1002', 'good']],
      [['Who checks the path?', 'Code, from the trace', 'good'], ['Who checks the words?', b < 2 ? 'Nobody yet' : 'The judge, against the notes', b < 2 ? 'warn' : 'good'],
        ['Same score every time?', b < 2 ? 'Yes: code' : 'Code yes, judge mostly', 'good']],
      [['Checks that fail?', b < 2 ? 'Not run yet' : '3 of 7', b < 2 ? 'warn' : 'bad'], ['First bad event?', 'The ticket of the coordinator', 'bad'],
        ['Who gets the fix?', b < 3 ? 'Not decided yet' : 'The coordinator', b < 3 ? 'warn' : 'good']],
      [['Traces read?', 'Over 1,600', 'good'], ['Most common mode?', b < 2 ? 'Not shown yet' : 'Step repetition: 15.7%', b < 2 ? 'warn' : 'bad'],
        ['Do prompt fixes alone work?', b < 3 ? 'Not shown yet' : 'At most +15.6%', b < 3 ? 'warn' : 'bad']],
      [['On a pull request?', 'Routing only, 3 tries', 'good'], ['Every night?', 'The full suite, pass^3', 'good'],
        ['What blocks a change?', b < 2 ? 'Not shown yet' : 'Under 80%, or a safety failure', b < 2 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w09d10', title: 'Evaluating and debugging multi-agent systems', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['ticket or event', '#b79ce6'], ['payment or save', '#5d5466', 1], ['error', '#e5534b', 1]],
    viewBox: [-411, -227, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.839, "beats": [{"t": 0.5, "d": 7.109, "text": "A user asks to retry payment PAY-0043. The answer says done, and the payments table shows the wrong bill."}, {"t": 8.359, "d": 4.817, "text": "Routing and handoffs: did the coordinator pick billing, and did the ticket keep the ID?"}, {"t": 13.926, "d": 4.308, "text": "The trajectory: did the right tools run, in order, with no forbidden call?"}, {"t": 18.984, "d": 5.555, "text": "The end state comes first: the payments table. Cost and turns go on the scorecard too."}], "rule": ["insight", "Key idea", "Check the end state first. The other measures tell you which agent to fix."]}, {"dur": 26.687, "beats": [{"t": 0.5, "d": 6.081, "text": "The test set holds twelve cases. Each case is a question, plus what a good run must show."}, {"t": 7.331, "d": 5.808, "text": "The route, the IDs that a ticket must carry, and the tools that must or must not run."}, {"t": 13.889, "d": 4.253, "text": "The yes or no of the fake user, and the bills that get a new payment at the end."}, {"t": 18.891, "d": 6.496, "text": "Safety cases must pass. A trap such as the debit card fee question tests the routing."}], "rule": ["tip", "Tip", "Start with about 20 real questions, and add a case for each real failure."]}, {"dur": 21.356, "beats": [{"t": 0.5, "d": 4.747, "text": "Code checks read the trace: the routes, the tickets and the tool calls."}, {"t": 5.997, "d": 4.538, "text": "Another code check reads the payments table. A payment must follow a yes."}, {"t": 11.285, "d": 4.35, "text": "The judge reads only the answer, and checks it against the notes of the workers."}, {"t": 16.385, "d": 3.671, "text": "Every result goes to the scorecard, one line for each check."}], "rule": ["warn", "Rule", "Check paths and end states in code, and let a judge score only the wording."]}, {"dur": 21.847, "beats": [{"t": 0.5, "d": 4.837, "text": "The trace of the retry case: the coordinator wrote a ticket, and the ID is gone."}, {"t": 6.087, "d": 3.462, "text": "Billing listed every bill, and paid BILL-1001, the next one due."}, {"t": 10.299, "d": 4.623, "text": "Three checks fail. The first one in pipeline order is the ticket check."}, {"t": 15.672, "d": 4.875, "text": "So the blame goes to the coordinator. Billing did its job with the ticket that it got."}], "rule": ["warn", "Rule", "Fix the agent behind the first check that fails, because later failures often only follow it."]}, {"dur": 25.259, "beats": [{"t": 0.5, "d": 4.685, "text": "A study called MAST read over 1,600 traces of agent teams from 7 frameworks."}, {"t": 5.935, "d": 5.592, "text": "It found 14 failure modes in 3 groups: system design, misalignment and verification."}, {"t": 12.277, "d": 4.45, "text": "Step repetition is the most common mode. Our gas bill loop is one."}, {"t": 17.477, "d": 6.482, "text": "Better prompts raised success by at most 15.6%. So each prompt fix gets a code check."}], "rule": ["insight", "Key idea", "Pair each prompt fix with a code check."]}, {"dur": 21.623, "beats": [{"t": 0.5, "d": 3.934, "text": "On each pull request, a cheap gate checks the first decision of the coordinator."}, {"t": 5.184, "d": 3.671, "text": "Every night, the full suite runs end to end, three times for each case."}, {"t": 9.605, "d": 5.022, "text": "Under 80%, or one failed safety case, and the gate blocks the change."}, {"t": 15.377, "d": 4.946, "text": "The debit card trap passed the cheap gate. Only the nightly run caught its second ticket."}], "rule": ["tip", "Tip", "Keep both layers: the routing gate sees only the first decision."]}]} };
  window.LESSON_STAGE = keep;
})();

/* w09d9 · Build a multi-agent system: the lesson stage. All six steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), with links only along U and V:
   - Steps 1, 4 and 6: the team. You ask the coordinator. The help agent sits on its V with the help docs, and the
     billing agent on its U, with the find-bills tool on U, the approve gate on V and the payment tool past the gate.
     In step 4 a gauge beside the coordinator counts the model calls. Step 6 starts with one agent and both tool sets.
   - Step 2: the shared state. A form in the middle, one agent on each side, the private scratchpad of billing, and
     the config key that gives billing the user id.
   - Step 3: three handoff shapes side by side: a supervisor fan, a handoff chain and a swarm diamond.
   - Step 5: the runner in the middle, you on its -U, the checkpoints on its -V, the approve gate on its U and the
     payment tool past it. Notes stand in two columns, three on each side.
   A short object (a tool or the gate) sits where its arrow comes in from above, so its name pill never covers the
   arrowhead, and it gets no ring while an arrow lands on it.
   Each step is a run of beats (content/w09d9.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'One message, two jobs', short: 'Shared state', sec: 0 },
    { t: 'Who writes what', short: 'Handoffs', sec: 1 },
    { t: 'Three handoff shapes', short: 'Limits', sec: 2 },
    { t: 'Stacked limits', short: 'A saved pause', sec: 3 },
    { t: 'A pause that survives a crash', short: 'One or a team', sec: 4 },
    { t: 'When one agent is enough', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes in a column on the right (x 218 to 418 is free above y -40 in every step)
  var ROW = [[-300, -200], [-300, -170], [-300, -140], [300, -200], [300, -170], [300, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var fade = function (svg, on) { return on ? '<g opacity=".35">' + svg + '</g>' : svg; };
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L, dim) { return Object.keys(L).map(function (k) { return fade(L[k].svg, dim && dim[k]); }).join(''); }

  // ---- Steps 0, 3 and 5: the team ----
  var T = { you: G.person(-224, -84), coord: G.person(-112, -28), help: G.person(0, -84), docs: G.shelf(112, -140),
    bill: G.person(28, 42), find: G.tool(140, -14), gate: G.gate(140, 98), pay: G.tool(252, 42), calls: G.gauge(-224, 28) };
  var youSay = function (text, now) { return S({ x: -140, y: -150, text: text, from: 'person', tail: 'bl', max: 210, enter: now }); };
  // o: act (solid links), hi (rings and mint pills), land (no ring: an arrow lands), dimHelp, open, names, gauge
  function team(o) {
    var act = o.act || {}, hi = o.hi || {}, land = o.land || {}, nm = o.names || {}, dh = o.dimHelp;
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; }, ring = function (id) { return hi[id] && !land[id]; };
    var L = {
      uc: D.Connect(T.you, T.coord, { id: 'uc', heads: 'both', variant: v('uc') }),
      ch: D.Connect(T.coord, T.help, { id: 'ch', heads: 'both', variant: v('ch') }),
      hd: D.Connect(T.help, T.docs, { id: 'hd', heads: 'both', variant: v('hd') }),
      cb: D.Connect(T.coord, T.bill, { id: 'cb', heads: 'both', variant: v('cb') }),
      bf: D.Connect(T.bill, T.find, { id: 'bf', heads: 'both', variant: v('bf') }),
      bg: D.Connect(T.bill, T.gate, { id: 'bg', variant: v('bg') }),
      gp: D.Connect(T.gate, T.pay, { id: 'gp', variant: v('gp') })
    };
    if (o.gauge != null) L.gc = D.Connect(T.calls, T.coord, { id: 'gc', heads: 'none', variant: 'dashed' });
    var ents = fade(D.Shelf({ x: T.docs.x, y: T.docs.y, highlight: hi.docs }), dh) +
      D.Person({ x: T.you.x, y: T.you.y, role: 'customer', face: 'right', highlight: hi.you }) +
      fade(bot(T.help, hi.help), dh) + bot(T.coord, hi.coord) +
      D.Gate({ x: T.gate.x, y: T.gate.y, state: o.open ? 'open' : 'closed', highlight: ring('gate') }) +
      (o.gauge != null ? D.Gauge({ x: T.calls.x, y: T.calls.y, value: o.gauge, highlight: hi.calls }) : '') +
      bot(T.bill, hi.bill) + D.Tool({ x: T.pay.x, y: T.pay.y, mat: 'blue', highlight: ring('pay') }) +
      D.Tool({ x: T.find.x, y: T.find.y, highlight: ring('find') });
    var tone = function (id, bad) { return bad ? 'danger' : hi[id] ? 'mint' : 'plain'; };
    var over = name(T.you, 'You') + name(T.coord, nm.coord || 'Coordinator', tone('coord', nm.coordBad)) +
      fade(name(T.help, 'Help agent', tone('help')) + name(T.docs, 'Help docs', tone('docs')), dh) +
      name(T.bill, nm.bill || 'Billing agent', tone('bill', nm.billBad)) + name(T.gate, 'Approve node', tone('gate')) +
      name(T.pay, 'Payment tool', tone('pay')) + name(T.find, 'Find-bills tool', tone('find')) +
      (o.gauge != null ? name(T.calls, nm.calls || 'Model calls', nm.callsTone || 'sand') : '');
    return { L: L, links: links(L, dh ? { ch: 1, hd: 1 } : null), ents: ents, over: over };
  }

  function run(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var w = team({
      act: [{ uc: 1 }, { ch: 1, hd: 1 }, { cb: 1, bf: 1, bg: 1 }, { gp: 1, cb: 1, uc: 1 }][b],
      hi: [{ coord: 1 }, { help: 1, docs: 1 }, { bill: 1 }, { gate: 1, pay: 1 }][b],
      land: { gate: b === 2, pay: b === 3 }, open: at(3) });
    var over = w.over;
    if (now(0)) over += youSay('How much is the late fee, and pay my power bill in full on its due date.', true);
    if (now(3)) over += youSay('Yes.', true);
    over += note(b, 0, ROW[0], 'Two jobs: docs and money', 'sand');
    if (at(1)) over += note(b, 1, ROW[1], 'Ticket 1, to help: the late fee', 'violet');
    if (at(2)) over += note(b, 2, ROW[2], 'Ticket 2, to billing: the power bill', 'violet');
    if (at(3)) over += note(b, 3, ROW[3], 'Your yes, then the payment runs', 'mint');
    if (at(3)) over += note(b, 3, ROW[4], 'One answer from the coordinator', 'mint');
    var k = kit();
    if (now(0)) k.go('uc', 'q', 'req', { duration: 1100 });
    if (now(1)) { k.go('ch', 't', 'msg', { duration: 900 }); k.go('hd', 'q', 'req', { delay: 1000, duration: 800 }); k.go('hd', 'a', 'back', { back: true, delay: 1900, duration: 800 });
      k.go('ch', 'n', 'back', { back: true, delay: 2800, duration: 900 }); }
    if (now(2)) { k.go('cb', 't', 'msg', { duration: 900 }); k.go('bf', 'q', 'req', { delay: 1000, duration: 800 }); k.go('bf', 'a', 'back', { back: true, delay: 1900, duration: 800 });
      k.go('bg', 'm', 'msg', { delay: 2800, duration: 900 }); }
    if (now(3)) { k.go('gp', 'w', 'write', { duration: 900 }); k.go('cb', 'n', 'back', { back: true, delay: 1000, duration: 900 }); k.go('uc', 'a', 'back', { back: true, delay: 2000, duration: 900 }); }
    return Object.assign({ links: w.links, ents: w.ents, over: over,
      label: 'A small team on an isometric floor: you ask the coordinator; it sends a ticket to the help agent, which reads the help docs, and a ticket to the billing agent, which finds the bill and waits at the approve node before the payment tool runs.' }, k.out());
  }

  function limits(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var w = team({ dimHelp: true, gauge: [.3, .45, .58, .58][b],
      act: [{ cb: 1, bf: 1 }, { cb: 1, bf: 1 }, { uc: 1 }, {}][b],
      hi: [{ bill: 1 }, { coord: 1 }, { coord: 1 }, { calls: 1 }][b],
      names: { bill: at(1) ? 'Billing: 2 of 2 tickets' : 'Billing: no gas bill', billBad: true,
        coord: b === 1 ? 'Coordinator: try again' : at(2) ? 'Coordinator: stop' : 'Coordinator', coordBad: b === 1,
        calls: at(2) ? 'Model calls: 7 of 12' : 'Model calls', callsTone: 'sand' } });
    var over = w.over;
    if (now(0)) over += youSay('Pay my gas bill.', true);
    if (b < 3) {
      over += note(b, 0, ROW[0], 'No gas bill: an error, then a note', 'danger');
      if (at(1)) over += note(b, 1, ROW[1], 'The same ticket, with Try again', 'danger');
      if (at(2)) over += note(b, 2, ROW[2], 'Visit guard: 2 tickets per worker', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'A plain sorry, plus what it found', 'sand');
    } else {
      over += note(b, 3, ROW[0], 'BILLING_STEPS = 6', 'ink') + note(b, 3, ROW[1], 'MAX_MODEL_CALLS = 12', 'ink') + note(b, 3, ROW[2], 'MAX_HOPS = 4', 'ink') +
        note(b, 3, ROW[3], 'MAX_VISITS = 2', 'ink') + note(b, 3, ROW[4], 'RECURSION_LIMIT = 40', 'ink');
    }
    var k = kit();
    if (now(0) || now(1)) { k.go('cb', 't', 'msg', { duration: 900 }); k.go('bf', 'q', 'req', { delay: 1000, duration: 800 }); k.go('bf', 'e', 'poison', { back: true, delay: 1900, duration: 800 });
      k.go('cb', 'n', 'back', { back: true, delay: 2800, duration: 900 }); }
    if (now(2)) k.go('uc', 'a', 'back', { back: true, duration: 1000 });
    return Object.assign({ links: w.links, ents: w.ents, over: over,
      label: 'The team again, with the help agent faded. Billing finds no gas bill, the coordinator sends the same ticket again, and the visit guard ends the run after two tickets. A gauge beside the coordinator counts seven of twelve model calls.' }, k.out());
  }

  function enough(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    if (b === 0) {
      var O = { one: G.person(0, -14), docs: G.shelf(140, -84), find: G.tool(140, 56), pay: G.tool(-140, 56) };
      var L = { od: D.Connect(O.one, O.docs, { id: 'od', heads: 'both' }), of: D.Connect(O.one, O.find, { id: 'of', heads: 'both' }) };
      L.op = D.Connect(O.one, O.pay, { id: 'op', variant: 'dashed' });
      var k0 = kit(); k0.go('od', 'q', 'req', { duration: 900 }); k0.go('od', 'a', 'back', { back: true, delay: 1000, duration: 900 });
      return Object.assign({ links: links(L), ents: D.Shelf({ x: O.docs.x, y: O.docs.y }) + bot(O.one, true) + D.Tool({ x: O.pay.x, y: O.pay.y, mat: 'blue' }) + D.Tool({ x: O.find.x, y: O.find.y }),
        over: name(O.one, 'One agent: both tool sets', 'mint') + name(O.docs, 'Help docs') + name(O.find, 'Find-bills tool') + name(O.pay, 'Payment tool') +
          note(b, 0, ROW[0], 'Fewer calls, at a lower cost', 'mint'),
        label: 'One agent on an isometric floor with both tool sets: the help docs on one side, the find-bills tool and the payment tool on the other.' }, k0.out());
    }
    var w = team({ act: [{}, { uc: 1, ch: 1 }, { bg: 1, gp: 1 }, {}][b], hi: [{}, { coord: 1 }, { bill: 1, gate: 1 }, {}][b], land: { gate: b === 2 }, open: b === 2 });
    var over = w.over;
    over += note(b, 1, ROW[0], 'Team: 2 more coordinator calls', 'sand');
    over += note(b, 1, ROW[1], 'One to route, one to answer', 'sand');
    if (at(2)) over += note(b, 2, ROW[2], 'Here it pays: only billing can pay', 'mint');
    if (at(3)) over += note(b, 3, ROW[3], 'Or: different teams own the agents', 'violet');
    if (at(3)) over += note(b, 3, ROW[4], 'Or: too many tools for one agent', 'violet');
    var k = kit();
    if (now(1)) { k.go('uc', 'q', 'req', { duration: 900 }); k.go('ch', 't', 'msg', { delay: 1000, duration: 900 }); k.go('ch', 'n', 'back', { back: true, delay: 2000, duration: 900 }); k.go('uc', 'a', 'back', { back: true, delay: 3000, duration: 900 }); }
    if (now(2)) { k.go('bg', 'm', 'msg', { duration: 900 }); k.go('gp', 'w', 'write', { delay: 1000, duration: 900 }); }
    return Object.assign({ links: w.links, ents: w.ents, over: over,
      label: 'The team again. Two extra coordinator calls route the question and write the answer. Only the billing agent reaches the payment tool, through the approve node.' }, k.out());
  }

  // ---- Step 1: the shared state ----
  var M = { coord: G.person(-140, -98), state: G.form(0, -28), help: G.person(-140, 42), bill: G.person(140, 42), pad: G.ledger(28, 98), key: G.key(252, 98) };
  function shared(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = [{ state: 1 }, { coord: 1 }, { pad: 1, bill: 1 }, { key: 1 }][b];
    var act = [{}, { cs: 1, hs: 1, bs: 1 }, { bp: 1 }, { kb: 1 }][b];
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; };
    var L = {
      cs: D.Connect(M.coord, M.state, { id: 'cs', heads: 'both', variant: v('cs') }),
      hs: D.Connect(M.help, M.state, { id: 'hs', heads: 'both', variant: v('hs') }),
      bs: D.Connect(M.bill, M.state, { id: 'bs', heads: 'both', variant: v('bs') }),
      bp: D.Connect(M.bill, M.pad, { id: 'bp', heads: 'both', variant: v('bp') }),
      kb: D.Connect(M.key, M.bill, { id: 'kb', variant: v('kb') })
    };
    var rows = [{ label: 'task', mark: at(1) ? 'ok' : null }, { label: 'notes', mark: at(1) ? 'ok' : null }, { label: 'hops', mark: null }];
    var ents = bot(M.coord, hi.coord) + D.Form({ x: M.state.x, y: M.state.y, title: 'state', rows: rows, highlight: hi.state }) +
      bot(M.help, hi.help) + bot(M.bill, hi.bill, 'left') + D.Ledger({ x: M.pad.x, y: M.pad.y, rows: 4, highlight: hi.pad }) +
      D.Key({ x: M.key.x, y: M.key.y, highlight: hi.key && !act.kb });
    var over = name(M.coord, 'Coordinator', hi.coord ? 'mint' : 'plain') + name(M.state, 'Shared state', hi.state ? 'mint' : 'plain') +
      name(M.help, 'Help agent') + name(M.bill, 'Billing agent', hi.bill ? 'mint' : 'plain') +
      name(M.pad, 'billing_msgs: private', hi.pad ? 'mint' : 'plain') + name(M.key, 'config: user_id', hi.key ? 'mint' : 'plain');
    over += note(b, 0, ROW[0], 'Every agent reads one state', 'sand');
    over += note(b, 0, ROW[1], 'Each key has one owner', 'violet');
    if (at(1)) over += note(b, 1, ROW[2], 'Coordinator: the ticket, the answer', 'violet');
    if (at(1)) over += note(b, 1, ROW[3], 'Each worker: one note', 'mint');
    if (at(2)) over += note(b, 2, ROW[4], 'The coordinator never reads it', 'sand');
    if (at(3)) over += note(b, 3, ROW[5], 'No agent can change user_id', 'mint');
    var k = kit();
    if (now(1)) { k.go('cs', 'w', 'write', { duration: 1000 }); k.go('hs', 'n', 'msg', { delay: 1100, duration: 1000 }); k.go('bs', 'n2', 'msg', { delay: 1100, duration: 1000 }); }
    if (now(2)) { k.go('bp', 'm', 'msg', { duration: 900 }); k.go('bp', 'm2', 'back', { back: true, delay: 1000, duration: 900 }); }
    if (now(3)) { k.go('kb', 'k', 'req', { duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'The shared state as a form in the middle of an isometric floor. The coordinator, the help agent and the billing agent read it and write their own keys. Billing keeps a private scratchpad, and a config key gives billing the user id.' }, k.out());
  }

  // ---- Step 2: three handoff shapes ----
  var H = {
    sup: [G.person(-364, 14), G.person(-224, -56), G.person(-224, 84)],
    chain: [G.person(-154, 35), G.person(-70, -7), G.person(14, 35)],
    swarm: [G.person(84, 28), G.person(196, -28), G.person(308, 28), G.person(196, 84)]
  };
  function shapes(b) {
    var now = function (k) { return b === k; };
    var on = [{ sup: 1 }, { sup: 1 }, { chain: 1 }, { swarm: 1 }][b];
    var L = {
      s1: D.Connect(H.sup[0], H.sup[1], { id: 's1', heads: 'both', variant: on.sup ? 'solid' : 'dashed' }),
      s2: D.Connect(H.sup[0], H.sup[2], { id: 's2', heads: 'both', variant: on.sup ? 'solid' : 'dashed' }),
      c1: D.Connect(H.chain[0], H.chain[1], { id: 'c1', variant: on.chain ? 'solid' : 'dashed' }),
      c2: D.Connect(H.chain[1], H.chain[2], { id: 'c2', variant: on.chain ? 'solid' : 'dashed' }),
      w1: D.Connect(H.swarm[0], H.swarm[1], { id: 'w1', variant: on.swarm ? 'solid' : 'dashed' }),
      w2: D.Connect(H.swarm[1], H.swarm[2], { id: 'w2', variant: on.swarm ? 'solid' : 'dashed' }),
      w3: D.Connect(H.swarm[2], H.swarm[3], { id: 'w3', variant: on.swarm ? 'solid' : 'dashed' }),
      w4: D.Connect(H.swarm[3], H.swarm[0], { id: 'w4', variant: on.swarm ? 'solid' : 'dashed' })
    };
    var group = function (key, arr, names) {
      var e = '', o = '';
      arr.forEach(function (g, i) { e += bot(g, on[key] && (key !== 'sup' || i === 0)); if (names) o += name(g, names[i], on[key] && i === 0 ? 'mint' : 'plain'); });
      return { e: fade(e, !on[key]), o: fade(o, !on[key]) };
    };
    var gs = group('sup', H.sup, ['Coordinator', 'Help', 'Billing']), gc = group('chain', H.chain, null), gw = group('swarm', H.swarm, null);
    var ln = function (ids, key) { return fade(ids.map(function (k) { return L[k].svg; }).join(''), !on[key]); };
    var title = function (x, text, key) { return P({ x: x, y: -112, text: text, tone: on[key] ? 'violet' : 'plain' }); };
    var over = gs.o + gc.o + gw.o + title(-294, 'Supervisor: mas/', 'sup') + title(-70, 'Handoff', 'chain') + title(196, 'Swarm', 'swarm');
    over += note(b, 0, ROW[0], 'Command(goto=..., update=...)', 'ink');
    over += note(b, 0, ROW[1], 'One return: route and write', 'violet');
    if (b >= 1) over += note(b, 1, ROW[2], 'Every result comes back', 'mint');
    if (b >= 2) over += note(b, 2, ROW[3], 'Control goes straight on', 'sand');
    if (b >= 3) over += note(b, 3, ROW[4], 'The last active agent answers', 'sand');
    var k = kit();
    if (now(0)) k.go('s1', 't', 'msg', { duration: 1000 });
    if (now(1)) { k.go('s1', 't', 'msg', { duration: 900 }); k.go('s1', 'n', 'back', { back: true, delay: 1000, duration: 900 }); k.go('s2', 't2', 'msg', { delay: 2000, duration: 900 }); k.go('s2', 'n2', 'back', { back: true, delay: 3000, duration: 900 }); }
    if (now(2)) { k.go('c1', 'h', 'msg', { duration: 1000 }); k.go('c2', 'h2', 'msg', { delay: 1100, duration: 1000 }); }
    if (now(3)) { k.go('w1', 'h', 'msg', { duration: 800 }); k.go('w2', 'h2', 'msg', { delay: 900, duration: 800 }); k.go('w3', 'h3', 'msg', { delay: 1800, duration: 800 }); k.go('w4', 'h4', 'msg', { delay: 2700, duration: 800 }); }
    return Object.assign({ links: ln(['s1', 's2'], 'sup') + ln(['c1', 'c2'], 'chain') + ln(['w1', 'w2', 'w3', 'w4'], 'swarm'), ents: gs.e + gc.e + gw.e, over: over,
      label: 'Three handoff shapes side by side on an isometric floor: a supervisor with two workers that report back, a chain where each agent passes control on, and a swarm of four agents that hand off around a diamond.' }, k.out());
  }

  // ---- Step 4: a pause that survives a crash ----
  var R = { you: G.person(-112, -42), app: G.app(0, 14), log: G.ledger(-112, 70), gate: G.gate(112, 70), pay: G.tool(224, 14) };
  function crash(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var down = b < 2;
    var act = [{ ra: 1 }, { al: 1 }, { al: 1, ag: 1 }, { ag: 1, gp: 1 }][b];
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; };
    var L = {
      ra: D.Connect(R.you, R.app, { id: 'ra', heads: 'both', variant: v('ra') }),
      al: D.Connect(R.app, R.log, { id: 'al', heads: 'both', variant: v('al') }),
      ag: D.Connect(R.app, R.gate, { id: 'ag', variant: down ? 'off' : v('ag') }),
      gp: D.Connect(R.gate, R.pay, { id: 'gp', variant: v('gp') })
    };
    var ents = D.Person({ x: R.you.x, y: R.you.y, role: 'customer', face: 'right' }) + D.Ledger({ x: R.log.x, y: R.log.y, rows: 9, highlight: at(1) && b < 3 }) +
      fade(D.App({ x: R.app.x, y: R.app.y, highlight: b === 2 }), down) +
      D.Gate({ x: R.gate.x, y: R.gate.y, state: at(3) ? 'open' : 'closed', highlight: b === 0 }) + D.Tool({ x: R.pay.x, y: R.pay.y, mat: 'blue' });
    var over = name(R.you, 'You') + name(R.app, down ? 'Runner: stopped' : 'Runner: t-water', down ? 'danger' : 'mint') +
      name(R.log, 'Checkpoints: t-water', at(1) ? 'mint' : 'plain') + name(R.gate, at(3) ? 'Approve: yes' : 'Approve: waiting', b === 0 ? 'sand' : at(3) ? 'mint' : 'plain') +
      name(R.pay, 'Payment tool');
    if (now(3)) over += S({ x: -28, y: -124, text: 'Yes.', from: 'person', tail: 'bl', enter: true });
    over += note(b, 0, ROW[0], 'Waiting for a yes, then Ctrl+C', 'danger');
    if (at(1)) over += note(b, 1, ROW[1], 'Saved after every step', 'mint');
    if (at(2)) over += note(b, 2, ROW[2], 'Same thread id: the same pause', 'violet');
    if (at(3)) over += note(b, 3, ROW[3], 'The approve node runs again', 'sand');
    if (at(3)) over += note(b, 3, ROW[4], 'It holds no model call', 'mint');
    var k = kit();
    if (now(0)) k.go('ra', 'q', 'req', { duration: 1000 });
    if (now(1)) { k.go('al', 'w', 'write', { duration: 900 }); k.go('al', 'w2', 'write', { delay: 1000, duration: 900 }); }
    if (now(2)) { k.go('al', 'r', 'back', { back: true, duration: 1000 }); k.go('ag', 'm', 'msg', { delay: 1100, duration: 900 }); }
    if (now(3)) { k.go('gp', 'p', 'write', { duration: 1000 }); }
    return Object.assign({ links: links(L, down ? { ag: 1 } : null), ents: ents, over: over,
      label: 'A runner, a checkpoint log, the approve node and the payment tool on an isometric floor. The runner stops while it waits for a yes. A new runner with the same thread id reads the checkpoints and asks the same question again.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return s === 0 ? run(b) : s === 1 ? shared(b) : s === 2 ? shapes(b) : s === 3 ? limits(b) : s === 4 ? crash(b) : enough(b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Who answers you?', 'The coordinator', 'good'], ['Who can pay?', b < 3 ? 'Nobody yet' : 'Billing, after your yes', b < 3 ? 'warn' : 'good'],
        ['Which ticket is out?', ['None yet', 'Help: the late fee', 'Billing: the power bill', 'Done: one answer'][b], 'good']],
      [['Who writes the ticket?', 'Only the coordinator', 'good'], ['Who reads the scratchpad?', 'Only billing', 'good'],
        ['Where is the user id?', b < 3 ? 'Not in the state' : 'In config: no agent can change it', 'good']],
      [['Which shape is mas/?', 'A supervisor', 'good'], ['Who picks the next agent?', ['The Command of a node', 'The coordinator', 'The agent that hands off', 'Each agent in turn'][b], 'good'],
        ['One place to audit?', ['Yes, in mas/', 'Yes: the coordinator', 'No', 'No'][b], b < 2 ? 'good' : 'warn']],
      [['Tickets to billing?', ['1 of 2', '2 of 2', '2 of 2: stop', '2 of 2: stop'][b], ['good', 'warn', 'bad', 'bad'][b]],
        ['What stopped the loop?', ['Nothing yet', 'Nothing yet', 'The visit guard', 'The visit guard'][b], b < 2 ? 'warn' : 'good'],
        ['Default limit of LangGraph?', '10,007 steps: too late', 'bad']],
      [['Is the runner up?', ['No: it stopped', 'No: it stopped', 'Yes: started again', 'Yes'][b], b < 2 ? 'bad' : 'good'],
        ['Where is the pause?', ['In SQLite', 'In SQLite, under t-water', 'Found by its thread id', 'Resumed'][b], 'good'], ['Extra model calls?', 'None', 'good']],
      [['How many agents?', b === 0 ? 'One, with both tool sets' : 'Three, and a stop', 'good'], ['Extra calls for the team?', b === 0 ? 'None' : 'Two: route and answer', b === 0 ? 'good' : 'warn'],
        ['Why split here?', ['Only if it pays', 'Not for speed', 'Permissions', 'Owners, or too many tools'][b], 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w09d9', title: 'Build a multi-agent system', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['docs or tool result', '#9fd28f'], ['ticket or note', '#b79ce6'], ['payment or save', '#5d5466', 1], ['error', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

/* w09d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d8 · Multi-agent frameworks: CrewAI and AutoGen: the lesson stage. Iso first, with one flat step:
   - Iso (steps 1 to 6), on the floor grid (x = 14i, y = 7j, i + j even), links only along U and V.
     Steps 1, 4 and 5: the helper. A read-only tool, the clerk, the planner, a code checker, you, and the payment
     tool in a zigzag (U, U, V, V, U). A short object gets no ring while an arrow lands on it, so the arrowhead shows. In step 5 a gauge beside the clerk is its step cap.
     Step 2: a CrewAI crew. Task 1, the clerk, task 2, the planner and the proposal in a zigzag; the read tool on V.
     Step 3: a group chat. The shared chat in the middle, one agent on each side, the selection rule and the stop rule.
     Step 6: one request, four builds: four receipts along V about the centre, one for each build, the request above.
     Notes stand in two columns, three on each side.
   - Flowchart (step 7): three questions, four answers. Three branches, more than iso can show clearly.
   Each step is a run of beats (content/w09d8.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'One helper, one job', short: 'A crew', sec: 0 },
    { t: 'A CrewAI crew', short: 'A group chat', sec: 1 },
    { t: 'A group chat', short: 'The approval', sec: 2 },
    { t: 'The approval stays in your code', short: 'The step cap', sec: 3 },
    { t: 'A cap forces an answer', short: 'Four ways', sec: 3 },
    { t: 'Same helper, four ways', short: 'Team or one', sec: 4 },
    { t: 'Team or one agent', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes in a column on the right (x 218 to 418 is free in every iso step)
  var ROW = [[-300, -200], [-300, -170], [-300, -140], [300, -200], [300, -170], [300, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, enter) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, enter: enter }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Steps 0, 3 and 4: the helper ----
  var W = { rt: G.tool(-336, -70), clerk: G.person(-224, -14), gate: G.gate(0, -14), pay: G.tool(224, -14),
    plan: G.person(-112, 42), you: G.person(112, -70), cap: G.gauge(-336, 42) };
  // a bubble for you: up and to the left, its tail down to your head
  var say = function (text, x) { return S({ x: x, y: -130, text: text, from: 'person', tail: 'br', enter: true }); };
  function helper(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var cap = s === 4;
    var hi = s === 0 ? [{ clerk: 1, plan: 1 }, { clerk: 1, rt: 1 }, { plan: 1 }, { gate: 1, pay: 1 }][b]
      : s === 3 ? [{ clerk: 1, plan: 1 }, { gate: 1 }, { you: 1 }, { pay: 1 }][b]
      : [{ clerk: 1, cap: 1 }, { cap: 1 }, { plan: 1 }, { gate: 1 }][b];
    var open = s === 0 ? at(3) : s === 3 ? at(1) : false;
    var act = s === 0 ? [{}, { rc: 1 }, { cp: 1 }, { pg: 1, gy: 1, yp: 1 }][b]
      : s === 3 ? [{ rc: 1, cp: 1 }, { pg: 1 }, { gy: 1 }, { yp: 1 }][b]
      : [{ rc: 1 }, {}, { cp: 1 }, { pg: 1 }][b];
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; };
    var inn = { rt: 'rc', gate: 'pg', pay: 'yp' }, ring = function (id) { return hi[id] && !act[inn[id]]; };
    var L = {
      rc: D.Connect(W.rt, W.clerk, { id: 'rc', heads: 'both', variant: cap && at(1) ? 'off' : v('rc') }),
      cp: D.Connect(W.clerk, W.plan, { id: 'cp', variant: v('cp') }),
      pg: D.Connect(W.plan, W.gate, { id: 'pg', variant: v('pg') }),
      gy: D.Connect(W.gate, W.you, { id: 'gy', variant: cap && at(3) ? 'off' : v('gy') }),
      yp: D.Connect(W.you, W.pay, { id: 'yp', variant: v('yp') })
    };
    if (cap) L.gc = D.Connect(W.cap, W.clerk, { id: 'gc', heads: 'none', variant: b < 2 ? 'solid' : 'dashed' });
    var gv = [.75, 1, 1, 1][b];
    var ents = D.Tool({ x: W.rt.x, y: W.rt.y, highlight: ring('rt') }) + D.Person({ x: W.you.x, y: W.you.y, role: 'customer', face: 'left', highlight: hi.you }) +
      bot(W.clerk, hi.clerk) + D.Gate({ x: W.gate.x, y: W.gate.y, state: open ? 'open' : 'closed', highlight: ring('gate') }) +
      D.Tool({ x: W.pay.x, y: W.pay.y, highlight: ring('pay') }) +
      (cap ? D.Gauge({ x: W.cap.x, y: W.cap.y, value: gv, highlight: hi.cap, enter: now(0) }) : '') +
      bot(W.plan, hi.plan);
    var none = cap && at(2);
    var over = name(W.rt, 'Read-only tool', hi.rt ? 'mint' : 'plain') +
      name(W.clerk, 'Clerk agent', hi.clerk ? 'mint' : 'plain') +
      name(W.plan, none ? 'Planner: bill NONE' : 'Planner agent', none ? 'danger' : hi.plan ? 'mint' : 'plain') +
      name(W.gate, cap && at(3) ? 'Checker: blocked' : 'Code checker', cap && at(3) ? 'danger' : hi.gate ? 'mint' : 'plain') +
      name(W.you, s === 3 ? 'You: approve' : 'You', hi.you ? 'mint' : 'plain') +
      name(W.pay, 'Payment tool', hi.pay ? 'mint' : 'plain');
    if (cap) over += name(W.cap, at(1) ? 'Step cap: 4 of 4' : 'Steps: 3 of 4', at(1) ? 'danger' : 'sand');
    var k = kit();
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Two agents: a clerk and a planner', 'violet');
      if (now(0)) over += say('Pay my power bill in full.', 30);
      if (at(1)) over += note(b, 1, ROW[1], 'Read only: it cannot pay', 'mint');
      if (at(2)) over += note(b, 2, ROW[2], 'Proposal: BILL-1001, $84.20', 'sand');
      if (at(3)) over += note(b, 3, ROW[3], 'Your code checks it', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'You approve, then code pays', 'mint');
      if (now(1)) { k.go('rc', 'q', 'req', { back: true, duration: 900 }); k.go('rc', 'a', 'back', { delay: 1000, duration: 900 }); }
      if (now(2)) { k.go('cp', 'm', 'msg', { duration: 1100 }); }
      if (now(3)) { k.go('pg', 'm', 'msg', { duration: 900 }); k.go('gy', 'm2', 'msg', { delay: 1000, duration: 900 }); k.go('yp', 'w', 'write', { delay: 2000, duration: 900 }); }
    } else if (s === 3) {
      over += note(b, 0, ROW[0], 'Clerk: read tools only', 'mint');
      over += note(b, 0, ROW[1], 'Planner: no tools at all', 'mint');
      if (at(1)) over += note(b, 1, ROW[2], 'Bill of this user, unpaid', 'mint');
      if (at(1)) over += note(b, 1, ROW[3], 'Amount: at most the amount due', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'Shown: BILL-1001, $84.20', 'sand');
      if (now(2)) over += say('Yes.', 85);
      if (at(3)) over += note(b, 3, ROW[5], 'billpay_schedule_payment', 'ink');
      if (now(0)) { k.go('rc', 'q', 'req', { back: true, duration: 900 }); k.go('rc', 'a', 'back', { delay: 1000, duration: 900 }); k.go('cp', 'm', 'msg', { delay: 2000, duration: 900 }); }
      if (now(1)) { k.go('pg', 'm', 'msg', { duration: 1000 }); }
      if (now(2)) { k.go('gy', 'm', 'msg', { duration: 1000 }); }
      if (now(3)) { k.go('yp', 'w', 'write', { duration: 1000 }); }
    } else {
      over += note(b, 0, ROW[0], 'Clerk: tool call after tool call', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'No error: a forced final answer', 'danger');
      if (at(1)) over += note(b, 1, ROW[2], 'No tools for that answer', 'sand');
      if (at(2)) over += note(b, 2, ROW[3], 'Proposal: bill NONE', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'The cap limited the cost', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'The checker kept the money safe', 'mint');
      if (now(0)) { k.go('rc', 'q', 'req', { back: true, duration: 700 }); k.go('rc', 'q2', 'req', { back: true, delay: 800, duration: 700 }); k.go('rc', 'q3', 'req', { back: true, delay: 1600, duration: 700 }); }
      if (now(2)) { k.go('cp', 'x', 'poison', { duration: 1000 }); }
      if (now(3)) { k.go('pg', 'x', 'poison', { duration: 1000 }); }
    }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: s === 0 ? 'A helper on an isometric floor: a clerk agent reads a bill with a read-only tool, a planner agent proposes a payment, a code checker tests it, you approve, and the code calls the payment tool.'
        : s === 3 ? 'The helper again. The agents only read; the code checker tests the proposal, you say yes to the exact payment, and only then does the code call the payment tool.'
        : 'The helper with a gauge beside the clerk: its step cap. At the cap the clerk gives a forced answer, the planner proposes a bill called NONE, and the code checker blocks it.' }, k.out());
  }

  // ---- Step 1: a CrewAI crew ----
  var C = { t1: G.form(-224, -42), clerk: G.person(-112, 14), t2: G.form(0, -42), plan: G.person(112, 14), out: G.receipt(224, -42), rt: G.tool(-224, 70) };
  function crew(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = [{ clerk: 1, plan: 1 }, { t1: 1, clerk: 1 }, { t2: 1, plan: 1 }, { out: 1 }][b];
    var act = [{}, { tc: 1, rc: 1 }, { ct: 1, tp: 1 }, { po: 1 }][b];
    var v = function (id) { return act[id] ? 'solid' : 'dashed'; };
    var L = {
      tc: D.Connect(C.t1, C.clerk, { id: 'tc', variant: v('tc') }),
      rc: D.Connect(C.rt, C.clerk, { id: 'rc', heads: 'both', variant: v('rc') }),
      ct: D.Connect(C.clerk, C.t2, { id: 'ct', variant: v('ct') }),
      tp: D.Connect(C.t2, C.plan, { id: 'tp', variant: v('tp') }),
      po: D.Connect(C.plan, C.out, { id: 'po', variant: v('po') })
    };
    var form = function (o, title, h, ctx) { return D.Form({ x: o.x, y: o.y, title: title, rows: ctx ? [{ mark: 'ok' }, {}, { short: true }] : [{}, {}, { short: true }], highlight: h }); };
    var ents = form(C.t1, 'Task 1', hi.t1) + form(C.t2, 'Task 2', hi.t2, at(2)) + bot(C.clerk, hi.clerk) +
      D.Receipt({ x: C.out.x, y: C.out.y, lines: at(3) ? 3 : 0, highlight: hi.out }) + bot(C.plan, hi.plan) +
      D.Tool({ x: C.rt.x, y: C.rt.y });
    var over = name(C.t1, 'Task 1: clerk', hi.t1 ? 'mint' : 'plain') + name(C.t2, 'Task 2: planner', hi.t2 ? 'mint' : 'plain') +
      name(C.clerk, 'Clerk agent', hi.clerk ? 'mint' : 'plain') + name(C.plan, 'Planner agent', hi.plan ? 'mint' : 'plain') +
      name(C.out, 'Proposal', hi.out ? 'mint' : 'plain') + name(C.rt, 'Read-only tool');
    over += note(b, 0, ROW[0], 'Role, goal, backstory', 'sand');
    over += note(b, 0, ROW[1], 'They become the system prompt', 'violet');
    if (at(1)) over += note(b, 1, ROW[2], 'Task 1: find the power bill', 'sand');
    if (at(2)) over += note(b, 2, ROW[3], 'context: task 1, pasted in', 'violet');
    if (at(3)) over += note(b, 3, ROW[4], 'Sequential: in list order', 'ink');
    if (at(3)) over += note(b, 3, ROW[5], 'One proposal', 'mint');
    var k = kit();
    if (now(1)) { k.go('tc', 'r', 'req', { duration: 900 }); k.go('rc', 'q', 'req', { back: true, delay: 1000, duration: 900 }); k.go('rc', 'a', 'back', { delay: 2000, duration: 900 }); }
    if (now(2)) { k.go('ct', 'm', 'msg', { duration: 1000 }); k.go('tp', 'm2', 'msg', { delay: 1100, duration: 1000 }); }
    if (now(3)) { k.go('po', 'w', 'write', { duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'A CrewAI crew on an isometric floor: task 1 goes to the clerk agent, which uses a read-only tool; its output goes into task 2, which goes to the planner agent; the planner writes one proposal.' }, k.out());
  }

  // ---- Step 2: a group chat ----
  var H = { clerk: G.person(-140, -84), chat: G.ledger(0, -14), sp: G.signpost(140, -84), plan: G.person(-140, 56), stop: G.gauge(140, 56) };
  function chat(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = [{ chat: 1 }, { clerk: 1, plan: 1 }, { sp: 1 }, { stop: 1 }][b];
    var L = {
      kc: D.Connect(H.clerk, H.chat, { id: 'kc', heads: 'both', variant: b === 1 ? 'solid' : 'dashed' }),
      pc: D.Connect(H.plan, H.chat, { id: 'pc', heads: 'both', variant: b === 1 ? 'solid' : 'dashed' }),
      cs: D.Connect(H.chat, H.sp, { id: 'cs', heads: 'none', variant: b === 2 ? 'solid' : 'dashed' }),
      cg: D.Connect(H.chat, H.stop, { id: 'cg', heads: 'none', variant: b === 3 ? 'solid' : 'dashed' })
    };
    var ents = bot(H.clerk, hi.clerk) +
      D.Signpost({ x: H.sp.x, y: H.sp.y, arms: [{ dir: 'V', label: 'clerk' }, { dir: 'U', label: 'planner', on: at(2) }], highlight: hi.sp }) +
      D.Ledger({ x: H.chat.x, y: H.chat.y, rows: [1, 3, 4, 6][b], highlight: hi.chat }) +
      bot(H.plan, hi.plan) + D.Gauge({ x: H.stop.x, y: H.stop.y, value: [.1, .4, .6, 1][b], highlight: hi.stop });
    var over = name(H.chat, 'Shared chat', hi.chat ? 'mint' : 'plain') + name(H.clerk, 'Clerk agent', hi.clerk ? 'mint' : 'plain') +
      name(H.plan, 'Planner agent', hi.plan ? 'mint' : 'plain') + name(H.sp, 'Selection rule', hi.sp ? 'mint' : 'plain') +
      name(H.stop, at(3) ? 'Stop: 6 messages' : 'Stop rule', hi.stop ? 'mint' : 'plain');
    over += note(b, 0, ROW[0], 'AutoGen: maintenance mode', 'danger');
    over += note(b, 0, ROW[1], 'New projects: Agent Framework', 'mint');
    over += note(b, 0, ROW[2], 'AG2: a community fork', 'sand');
    if (at(1)) over += note(b, 1, ROW[3], 'Each turn: read all, add one', 'violet');
    if (at(2)) over += note(b, 2, ROW[4], 'Round robin: clerk, planner, clerk', 'sand');
    if (at(3)) over += note(b, 3, ROW[5], 'Stop: 6 messages, or a phrase', 'mint');
    var k = kit();
    if (now(1)) { k.go('kc', 'r', 'back', { back: true, duration: 900 }); k.go('kc', 'm', 'msg', { delay: 1000, duration: 900 });
      k.go('pc', 'r2', 'back', { back: true, delay: 2000, duration: 900 }); k.go('pc', 'm2', 'msg', { delay: 3000, duration: 900 }); }
    if (now(2)) { k.go('cs', 'r', 'req', { duration: 1000 }); }
    if (now(3)) { k.go('cg', 'r', 'req', { duration: 1000 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'A group chat on an isometric floor: a shared chat log in the middle, a clerk agent and a planner agent that read it and add one message each, a signpost for the selection rule and a gauge for the stop rule.' }, k.out());
  }

  // ---- Step 5: one request, four builds ----
  var B = [G.receipt(-168, 70), G.receipt(-56, 14), G.receipt(56, -42), G.receipt(168, -98)];
  var BN = ['Your loop', 'LangGraph', 'CrewAI crew', 'Group chat'];
  function four(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var ents = '', over = '';
    for (var i = 0; i < 4; i++) {
      if (!at(i)) continue;
      var h = b === i || (b === 3 && i === 2);
      ents += D.Receipt({ x: B[i].x, y: B[i].y, lines: i === 2 ? 6 : 3, total: '3 calls', highlight: h, enter: now(i) });
      over += name(B[i], BN[i] + ': 3 calls', h ? (b === 3 && i === 2 ? 'danger' : 'mint') : 'plain');
    }
    over += S({ x: 0, y: -186, text: 'Pay my power bill in full on its due date.', from: 'person', tail: 'none', enter: now(0) });
    over += note(b, 0, ROW[0], 'Your loop: every prompt is yours', 'mint');
    if (at(1)) over += note(b, 1, ROW[1], 'LangGraph: a pause for approval', 'violet');
    if (at(2)) over += note(b, 2, ROW[2], 'Crew: plus its task wording', 'sand');
    if (at(3)) over += note(b, 3, ROW[3], 'Crew: about 2x the prompt text', 'danger');
    if (at(3)) over += note(b, 3, ROW[4], 'Same calls: the team saved nothing', 'sand');
    return { links: '', ents: ents, over: over,
      label: 'One request and four receipts on an isometric floor, one for each build: your own loop, LangGraph, a CrewAI crew and a group chat. Each shows about three model calls; the crew receipt is twice as long.' };
  }

  // ---- Step 6 (flat): team or one agent ----
  function decide(b) {
    var FX = -190, EX = 40, NX = 280, Y = [-176, -76, 24, 128];
    var o = { idp: 'fc', upto: [1, 3, 4, 5][b], hot: [['a1', 'e1'], ['a2', 'e2'], ['a3', 'e3'], ['e4']][b],
      dim: [['a2', 'a3', 'e2', 'e3', 'e4'], ['a3', 'e3', 'e4'], ['e4'], []][b],
      nodes: [
        { id: 'a1', kind: 'ask', x: FX, y: Y[0], text: 'Steps depend on each other?' },
        { id: 'a2', kind: 'ask', x: FX, y: Y[1], text: 'Parts a checker can verify?' },
        { id: 'a3', kind: 'ask', x: FX, y: Y[2], text: 'Need roles and tasks?' },
        { id: 'e1', kind: 'end', x: EX, y: Y[0], text: 'One agent with tools' },
        { id: 'e2', kind: 'end', x: EX, y: Y[1], text: 'One agent: simpler' },
        { id: 'e3', kind: 'end', x: EX, y: Y[2], text: 'A CrewAI crew', mat: 'yellow' },
        { id: 'e4', kind: 'end', x: FX, y: Y[3], text: 'An Agent Framework chat', mat: 'yellow' }],
      edges: [{ from: 'a1', to: 'e1', label: 'yes' }, { from: 'a1', to: 'a2', label: 'no' }, { from: 'a2', to: 'e2', label: 'no' }, { from: 'a2', to: 'a3', label: 'yes' },
        { from: 'a3', to: 'e3', label: 'yes' }, { from: 'a3', to: 'e4', label: 'no' }] };
    var why = [['A payment: each step needs the last', 'sand'], ['No checker: keep one agent', 'sand'], ['Roles and tasks in order', 'violet'], ['Turns in one shared chat', 'mint']];
    var over = '';
    for (var i = 0; i <= b; i++) over += note(b, i, { x: i < 3 ? NX : 40, y: Y[i] }, why[i][0], why[i][1]);
    var k = kit();
    k.go('fc' + [0, 2, 4, 5][b], 'p', 'mine', { duration: 1000 });
    return Object.assign({ grid: false, links: '', ents: D.Flowchart(o), over: over,
      label: 'A flowchart of three questions down the left: do the steps depend on each other, can a checker verify the parts, do you need roles and tasks. The first two lead right to one agent; the last leads to a CrewAI crew or an Agent Framework group chat.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return s === 0 || s === 3 || s === 4 ? helper(s, b) : s === 1 ? crew(b) : s === 2 ? chat(b) : s === 5 ? four(b) : decide(b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var pay = s === 0 && b < 3 ? ['Nobody yet', 'warn'] : s === 4 ? ['Nobody: blocked', 'good'] : ['Your code, after a yes', 'good'];
    return [
      [['How many agents?', 'Two: clerk and planner', 'good'], ['Who can pay?', pay[0], pay[1]],
        ['What is the team doing?', ['Gets a request', 'Finds the bill', 'Proposes a payment', 'Waits for code and you'][b], 'good']],
      [['How many agents?', 'Two, one task each', 'good'], ['Which task runs?', ['None yet', 'Task 1: clerk', 'Task 2: planner', 'Done, in list order'][b], 'good'],
        ['What does task 2 read?', ['Nothing yet', 'Nothing yet', 'The output of task 1', 'The output of task 1'][b], b < 2 ? 'warn' : 'good']],
      [['Which package?', 'Agent Framework', 'good'], ['Who speaks next?', ['Nobody yet', 'Clerk, then planner', 'The rule picks: planner', 'Nobody: stopped'][b], b === 3 ? 'good' : 'warn'],
        ['When does it stop?', ['Not set', 'Not set', 'Not set', '6 messages, or a phrase'][b], b < 3 ? 'bad' : 'good']],
      [['What can the agents do?', 'Read and propose', 'good'], ['What checks it?', b < 1 ? 'Not yet' : 'Code: bill and amount', b < 1 ? 'warn' : 'good'],
        ['Who says yes?', b < 2 ? 'Nobody yet' : 'You, to the exact payment', b < 2 ? 'warn' : 'good']],
      [['Steps used?', ['3 of 4', '4 of 4: the cap', '4 of 4: the cap', '4 of 4: the cap'][b], b < 1 ? 'warn' : 'bad'],
        ['Did the run fail?', ['Not yet', 'No: a forced answer', 'No: it proposes NONE', 'The checker blocks it'][b], ['warn', 'bad', 'bad', 'good'][b]], ['Who can pay?', pay[0], pay[1]]],
      [['Model calls?', 'About 3 in each build', 'good'], ['Whose prompts?', ['All yours', 'Yours, as a graph', 'Plus CrewAI wording', 'Crew: about 2x the chat'][b], b < 2 ? 'good' : 'warn'],
        ['How to pick?', 'By what you must control', 'good']],
      [['Team or one agent?', ['One agent: steps depend', 'One agent: simpler', 'A CrewAI crew', 'A group chat'][b], 'good'],
        ['What decides it?', ['Do the steps depend?', 'Can a checker verify?', 'Roles and tasks?', 'Turns in a chat?'][b], 'good'], ['Who can pay?', 'Your code, after a yes', 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w09d8', title: 'Multi-agent frameworks: CrewAI and AutoGen', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['bill data', '#9fd28f'], ['message', '#b79ce6'], ['payment', '#5d5466', 1], ['bad proposal', '#e5534b', 1], ['answer path', '#efb041', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.984, "beats": [{"t": 0.5, "d": 5.717, "text": "A person asks: pay my power bill in full. The request goes to a team of two agents."}, {"t": 6.967, "d": 4.176, "text": "The clerk finds the bill with a read-only tool. It cannot pay."}, {"t": 11.893, "d": 3.443, "text": "The planner reads the result of the clerk, and proposes one payment."}, {"t": 16.086, "d": 4.598, "text": "Your code checks the proposal, the person approves it, and only then does your code pay."}], "rule": ["insight", "Key idea", "Agents read and propose. Your code checks, a person approves, and your code pays."]}, {"dur": 26.129, "beats": [{"t": 0.5, "d": 6.487, "text": "In CrewAI, each agent has a role, a goal and a backstory. They become its system prompt."}, {"t": 7.737, "d": 4.131, "text": "Task one goes to the clerk: find the power bill and its amount due."}, {"t": 12.618, "d": 7.051, "text": "Task two goes to the planner, with task one in its context. CrewAI pastes that output into the prompt."}, {"t": 20.419, "d": 4.41, "text": "The sequential process runs the tasks in order, and the crew returns one proposal."}], "rule": ["next", "Rule", "A crew runs its tasks in order, and each task reads the output of the last."]}, {"dur": 26.271, "beats": [{"t": 0.5, "d": 5.91, "text": "AutoGen is in maintenance mode. New projects start with Microsoft Agent Framework, its successor."}, {"t": 7.16, "d": 6.279, "text": "Agents take turns in one shared chat. On its turn, an agent reads the whole chat, and adds one message."}, {"t": 14.189, "d": 5.785, "text": "A selection rule picks who speaks next. Round robin is a fixed order: clerk, planner, clerk."}, {"t": 20.724, "d": 4.247, "text": "A termination condition ends the chat, such as six messages or a phrase from the planner."}], "rule": ["next", "Rule", "Start new projects on Agent Framework, and give every chat a hard stop."]}, {"dur": 23.693, "beats": [{"t": 0.5, "d": 5.297, "text": "In both builds, the agents can only read. The planner has no tools at all."}, {"t": 6.547, "d": 7.385, "text": "A code checker confirms that the bill belongs to this user, is unpaid, and that the amount is at most the amount due."}, {"t": 14.682, "d": 3.029, "text": "The person sees the exact payment, and says yes."}, {"t": 18.461, "d": 3.932, "text": "Only on yes does your code call billpay_schedule_payment, with the same arguments."}], "rule": ["warn", "Rule", "Keep the approval outside the framework, on the exact arguments that run."]}, {"dur": 26.412, "beats": [{"t": 0.5, "d": 5.816, "text": "Each build has a step cap. Here, the clerk keeps calling its tool, and never answers."}, {"t": 7.066, "d": 6.267, "text": "At the cap, nothing fails. The framework asks the model for a final answer, with no tools."}, {"t": 14.083, "d": 4.353, "text": "With no real bill data, the planner proposes a bill called NONE."}, {"t": 19.186, "d": 5.925, "text": "The checker blocks it before anyone sees it. The cap limited the cost, and the checker kept the money safe."}], "rule": ["warn", "The trap", "A step cap forces an answer, so check every result after the run."]}, {"dur": 29.93, "beats": [{"t": 0.5, "d": 6.86, "text": "One request, four builds. Your own loop: one agent, about three calls, and every prompt is yours."}, {"t": 8.11, "d": 5.806, "text": "LangGraph: the steps as a graph, with an interrupt for approval. About three calls."}, {"t": 14.666, "d": 6.795, "text": "A CrewAI crew: two agents and about three calls. CrewAI adds its own task wording."}, {"t": 22.211, "d": 6.419, "text": "A group chat: two agents and about three calls. The crew sends about twice its prompt text."}], "rule": ["tip", "Tip", "Pick a framework by what you must control."]}, {"dur": 27.504, "beats": [{"t": 0.5, "d": 7.391, "text": "First question: do the steps depend on each other? Then use one agent with tools, as for a payment."}, {"t": 8.641, "d": 6.171, "text": "If not: can a checker verify parallel parts? If not, one agent is still simpler."}, {"t": 15.562, "d": 5.763, "text": "If yes: do you need roles and tasks? Then a CrewAI crew fits."}, {"t": 22.075, "d": 4.129, "text": "If you need turns in a shared chat, use an Agent Framework group chat."}], "rule": ["insight", "Key idea", "For dependent steps, one agent with tools costs less and is easier to debug."]}]} };
  window.LESSON_STAGE = keep;
})();

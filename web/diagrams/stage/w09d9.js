/* w09d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d9 · Build a multi-agent system: the stage is the map of the page. Eight steps, with the names and the order of the eight parts
   (content/w09d9.tour.json). The coordinator is the hub: Customer -(-V)-> Coordinator; Coordinator -(-U)-> Help, -(V)-> Billing, -(U)-> the shared state.
   Billing -(-U)-> Approve (phone: -(U)->), the only way to a payment.
   Inside, s is the case of a step: 0 one run, 1 the keys, 2 the ticket, 3 the limits, 4 the restart, 5 one agent, 6 why a team, 7 the rules. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of the customer, [x, y, wrap width, tail]. A note stands under the name of its object; the note of help stands over it.
  var FORM = {
    wide: { viewBox: [-268, -208, 492, 360], left: -260, right: 216, coord: [34, -14], nina: [146, -70], state: [146, 42], help: [-78, -70], bill: [-78, 42], gate: [-190, -14],
      ask: [92, -175, 210, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], left: -174, right: 174, coord: [0, -20], nina: [126, -83], state: [112, 36], help: [-126, -83], bill: [-126, 43], gate: [0, 106],
      ask: [66, -168, 160, 'br'] }
  };
  var STEPS = ['Why a team', 'One message, two jobs', 'Who writes which key', 'The ticket steers the worker', 'Limits stop the loops', 'A restart keeps the payment', 'When to use a team', 'Dos and don’ts']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var CASE = [6, 0, 1, 2, 3, 4, 5, 7], NB = [3, 3, 3, 3, 3, 3, 3, 3];
  var HOT = [[['ch'], ['cb'], ['bg']], [['cs'], ['cs', 'ch', 'cb'], []], [['cb'], ['cb', 'nc'], ['bg']], [['nc'], ['cb'], ['cb'], ['bg']], [['bg'], ['cs'], ['cs', 'bg']], [['ch'], ['ch', 'nc'], ['bg']], [['nc'], ['ch'], ['cb', 'bg']], [['ch', 'cb'], ['bg'], ['cs', 'nc']]];
  var HI = [[['help'], ['bill'], ['gate']], [['state'], ['coord'], ['bill']], [['bill'], ['bill'], ['gate']], [['nina'], ['bill'], ['coord'], ['gate']], [['gate'], ['state'], ['gate']], [['help'], ['coord'], ['bill']], [['nina'], ['help'], ['bill']], [['help', 'bill'], ['gate'], ['state']]];
  var ASK = ['How much is the late fee? And pay my power bill.', '', '', 'Pay my gas bill.', 'Pay my water bill today.', 'How much is the late fee?', 'How much is the late fee? And pay my power bill.', ''];

  function scene(step, b, phone) {
    var s = CASE[step];
    if (b == null || b >= 3) b = 2;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { nina: g('person', 'nina'), help: g('person', 'help'), coord: g('person', 'coord'), state: g('ledger', 'state'), bill: g('person', 'bill'), gate: g('gate', 'gate') };
    var N = { nina: 'Customer', help: 'Help', coord: 'Coordinator', state: s === 4 ? 'Checkpoints' : s === 7 ? 'Payments' : 'Shared state', bill: 'Billing', gate: 'Approval' };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('nc', 'nina', 'coord') + link('ch', 'coord', 'help') + link('cb', 'coord', 'bill') + link('cs', 'coord', 'state') + link('bg', 'bill', 'gate', 'end');
    var bot = function (k, face) { return D.Person({ x: O[k].x, y: O[k].y, role: 'bot', face: face, highlight: hi[k] }); };
    var paid = s === 4 && at(2);
    var ents = bot('help', 'right') + D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'short', hair: '#241D1B', shirt: '#6F8F6B', skin: 'light', face: 'left', highlight: hi.nina }) +
      bot('coord', 'left') + (phone ? '' : D.Gate({ x: O.gate.x, y: O.gate.y, state: paid ? 'open' : 'closed', highlight: hi.gate })) +
      D.Ledger({ x: O.state.x, y: O.state.y, rows: s === 0 ? 3 : s === 1 ? [3, 7, 7][b] : 7, highlight: hi.state }) + bot('bill', 'right') +
      (phone ? D.Gate({ x: O.gate.x, y: O.gate.y, state: paid ? 'open' : 'closed', highlight: hi.gate }) : '');
    var under = function (k) { return G.under(O[k]) + (k === 'state' ? 6 : 0); };
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: under(k), text: N[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [];
    var note = function (k, text, tone, from) {
      var o = O[k], w = (D.measure(text) * 11.5 * .9 / 10.5 + 16) / 2, x = Math.max(F.left + w, Math.min(F.right - w, o.x)), y = k === 'help' && !phone ? o.y - 46 : under(k) + 23;
      if (phone && k === 'gate') { x = o.x + 40 + w; y = under(k); }   // the lowest object: its note stands at the right side of its name
      return '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>';
    };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1000 }, o || {})]); };
    if (ASK[s]) over += S({ x: F.ask[0], y: F.ask[1], text: ASK[s], tone: 'ask', tail: F.ask[3], max: F.ask[2], hold: phone, enter: now(0) });
    if (s === 0) {
      over += note('help', 'the fee: $30', 'violet', 0);
      if (at(1)) over += note('bill', 'the bill: $84.20', 'violet', 1);
      if (at(2)) over += note('gate', 'waits for a yes', 'mint', 2);
      if (now(0)) go('ch', 't', 'msg');
      if (now(1)) go('cb', 't2', 'msg');
      if (now(2)) go('bg', 'p', 'msg');
    }
    if (s === 1) {
      over += note('state', 'one owner each', 'sand', 0);
      if (at(1)) over += note('coord', 'ticket, answer', 'violet', 1) + note('help', 'one note', 'violet', 1);
      if (at(2)) over += note('bill', 'private messages', 'mint', 2);
      if (now(0)) go('cs', 'r', 'msg');
      if (now(1)) { go('ch', 'n', 'msg', { back: true }); go('cb', 'n2', 'msg', { back: true }); go('cs', 'w', 'msg', { delay: 1000 }); }
    }
    if (s === 2) {
      over += b < 2 ? note('coord', '"get a yes"', 'danger', 0) : note('coord', '"the app asks"', 'mint', 2);
      if (now(1)) over += note('bill', 'asks in text', 'danger', 1);
      if (at(1)) over += b < 2 ? note('gate', '1 of 5 runs', 'danger', 1) : note('gate', '8 of 10 runs', 'mint', 2);
      if (now(0)) go('cb', 't', 'poison');
      if (now(1)) { go('cb', 'a', 'msg', { back: true }); go('nc', 'a2', 'msg', { back: true, delay: 1000 }); }
      if (now(2)) go('bg', 'p', 'msg');
    }
    if (s === 3) {
      if (at(1)) over += note('bill', 'no gas bill', 'danger', 1);
      if (at(2)) over += note('coord', 'at most 2 tickets', 'mint', 2);
      if (now(0)) go('nc', 'q', 'req');
      if (now(1)) { go('cb', 't', 'msg'); go('cb', 'n', 'msg', { back: true, delay: 900 }); go('cb', 't2', 'msg', { delay: 1800 }); go('cb', 'n2', 'msg', { back: true, delay: 2700 }); }
      if (now(2)) go('cb', 'n', 'msg', { back: true });
    }
    if (s === 4) {
      over += b < 2 ? note('gate', 'waits: $41.75', 'violet', 0) : note('gate', 'paid one time', 'mint', 2);
      if (at(1)) over += note('coord', 'restart', 'danger', 1) + note('state', 'thread t-water', 'mint', 1);
      if (now(0)) go('bg', 'p', 'msg');
      if (now(1)) go('cs', 'c', 'msg');
      if (now(2)) { go('cs', 'c', 'msg', { back: true }); go('bg', 'y', 'back', { delay: 1000 }); }
    }
    if (s === 5) {
      over += note('help', '4 model calls', 'mint', 0);
      if (at(1)) over += note('coord', '2 more calls', 'danger', 1);
      if (at(2)) over += note('bill', 'only billing can pay', 'mint', 2);
      if (now(0)) { go('ch', 't', 'msg'); go('ch', 'n', 'back', { back: true, delay: 1000 }); }
      if (now(1)) { go('ch', 't', 'msg'); go('nc', 'a', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('bg', 'p', 'msg');
    }
    if (s === 6) {
      if (at(1)) over += note('help', 'reads the docs', 'violet', 1);
      if (at(2)) over += note('bill', 'can pay', 'mint', 2);
      if (now(0)) go('nc', 'q', 'req');
      if (now(1)) go('ch', 't', 'msg');
      if (now(2)) { go('cb', 't', 'msg'); go('bg', 'p', 'msg', { delay: 1000 }); }
    }
    if (s === 7) {
      over += note('help', 'only its tools', 'violet', 0) + note('bill', 'only its tools', 'violet', 0);
      if (at(1)) over += note('gate', 'the app asks', 'mint', 1);
      if (at(2)) over += note('state', '1 row: done', 'mint', 2);
      if (now(0)) { go('ch', 't', 'msg'); go('cb', 't2', 'msg'); }
      if (now(1)) go('bg', 'p', 'msg');
      if (now(2)) { go('cs', 'c', 'msg', { back: true }); go('nc', 'a', 'back', { back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[step].t + '. ' +
      ['A customer asks a coordinator for the late fee and for a payment. The help agent gets the fee, the billing agent gets the bill, and the payment waits at an approval.', 'All agents read one shared state. The coordinator writes the ticket and the answer, a worker adds a note, and billing keeps its messages private.',
        'A ticket that asks billing for a yes skips the approval in 4 of 5 runs. With the line "the app asks", 8 of 10 runs reach it.', 'The customer has no gas bill. The coordinator can send at most two tickets to billing, and then the run ends.',
        'The app restarts while a payment of $41.75 waits. The checkpoints keep the thread, and one yes pays it one time.', 'The help agent alone needs 4 model calls for the late fee, and the coordinator adds 2. Only billing can pay.', 'A customer asks two things. The help agent reads the docs and cannot pay. The billing agent can pay.', 'Each agent has only its own tools, the app asks for the yes, and the code checks the payments table.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d9', title: 'Build a multi-agent system', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer or yes', '#9fd28f'], ['ticket or note', '#efb041', 1], ['bad ticket or bill', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 14.167, "beats": [{"t": 0.5, "d": 3.998, "text": "One customer asks for two things: the late fee, and a payment."}, {"t": 5.248, "d": 3.86, "text": "The help agent reads the docs, and it has no tool that pays."}, {"t": 9.858, "d": 3.009, "text": "The billing agent can pay, and it never reads the docs."}], "rule": ["insight", "Key idea", "Split this job by permission."]}, {"dur": 10.758, "beats": [{"t": 0.5, "d": 2.35, "text": "The coordinator gives the first ticket to the help agent."}, {"t": 3.6, "d": 2.148, "text": "The next ticket goes to the billing agent."}, {"t": 6.498, "d": 2.96, "text": "Billing wants to pay, and the run waits for a yes."}], "rule": ["tip", "Tip", "One ticket at a time. Then you can follow each step."]}, {"dur": 13.826, "beats": [{"t": 0.5, "d": 3.909, "text": "All agents read one shared state, and each key in it has one owner."}, {"t": 5.159, "d": 4.578, "text": "The coordinator owns the ticket and the answer, and each worker adds one note."}, {"t": 10.487, "d": 2.04, "text": "Billing keeps its own messages private."}], "rule": ["next", "Rule", "Give every key of the shared state one owner."]}, {"dur": 15.914, "beats": [{"t": 0.5, "d": 3.403, "text": "The first tickets told billing to get a yes from the customer."}, {"t": 4.653, "d": 4.729, "text": "So billing asked in text, and only 1 of 5 runs reached the approval."}, {"t": 10.131, "d": 4.483, "text": "A new line says that the app asks for the yes: now 8 of 10 do."}], "rule": ["warn", "The trap", "An answer can claim a payment that does not exist. Check the payments table."]}, {"dur": 14.612, "beats": [{"t": 0.5, "d": 3.982, "text": "Now the customer asks to pay a gas bill, but no gas bill exists."}, {"t": 5.232, "d": 3.389, "text": "The coordinator can send this work to billing again and again."}, {"t": 9.371, "d": 3.941, "text": "The code allows only two tickets for one worker, and then it ends the run."}], "rule": ["warn", "The trap", "No limit catches a wrong bill. A person must read the name."]}, {"dur": 14.145, "beats": [{"t": 0.5, "d": 2.622, "text": "A payment of the water bill waits for a yes."}, {"t": 3.872, "d": 3.655, "text": "Now the app restarts, but a checkpointer saved each step."}, {"t": 8.277, "d": 4.568, "text": "With the same thread id, the payment waits again, and one yes pays it one time."}], "rule": ["insight", "Key idea", "Keep the approval in its own node, with no model call in it."]}, {"dur": 15.208, "beats": [{"t": 0.5, "d": 3.851, "text": "For the late fee alone, the help agent needs four model calls."}, {"t": 5.101, "d": 3.397, "text": "The team needs two more, because the coordinator routes and answers."}, {"t": 9.248, "d": 4.66, "text": "So the split pays off only when one agent must not hold all the tools."}], "rule": ["tip", "Tip", "No split for one long job. Each ticket can lose something."]}, {"dur": 12.565, "beats": [{"t": 0.5, "d": 2.693, "text": "Give each agent only the tools of its own job."}, {"t": 3.943, "d": 3.442, "text": "Let the app ask for each payment, and never an agent."}, {"t": 8.135, "d": 3.13, "text": "And look into the payments table before you say: done."}], "rule": ["next", "Rule", "Find an agent with a tool that it never needs. Take that tool away."]}]} };
  window.LESSON_STAGE = keep;
})();

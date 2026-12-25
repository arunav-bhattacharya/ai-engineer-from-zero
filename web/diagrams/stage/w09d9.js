/* w09d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d9 · Build a multi-agent system: the stage is the map of the page. Six steps, with the names and the order of the six parts
   (content/w09d9.tour.json). The coordinator is the hub: Nina -(-V)-> Coordinator; Coordinator -(-U)-> Help, -(V)-> Billing, -(U)-> the shared state.
   Billing -(-U)-> Approve (phone: -(U)->), the only way to a payment. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask: the bubble of Nina, [x, y, wrap width, tail]. A note stands under the name of its object; the note of help stands over it.
  var FORM = {
    wide: { viewBox: [-268, -208, 492, 360], left: -260, right: 216, coord: [34, -14], nina: [146, -70], state: [146, 42], help: [-78, -70], bill: [-78, 42], gate: [-190, -14],
      ask: [92, -175, 210, 'bl'] },
    phone: { viewBox: [-180, -206, 360, 400], left: -174, right: 174, coord: [0, -20], nina: [126, -83], state: [112, 36], help: [-126, -83], bill: [-126, 43], gate: [0, 106],
      ask: [66, -168, 160, 'br'] }
  };
  var STEPS = ['One message, two jobs', 'Who writes which key', 'The ticket steers the worker', 'Limits stop the loops', 'A restart keeps the payment', 'When one agent is enough']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 4, 3, 3];
  var HOT = [[['nc'], ['ch', 'cb'], ['bg']], [['cs'], ['cs', 'ch', 'cb'], []], [['cb'], ['cb', 'nc'], ['bg']], [['nc'], ['cb'], ['cb'], ['bg']], [['bg'], ['cs'], ['cs', 'bg']], [['ch'], ['ch', 'nc'], ['bg']]];
  var HI = [[['nina'], ['help', 'bill'], ['gate']], [['state'], ['coord'], ['bill']], [['bill'], ['bill'], ['gate']], [['nina'], ['bill'], ['coord'], ['gate']], [['gate'], ['state'], ['gate']], [['help'], ['coord'], ['bill']]];
  var ASK = ['How much is the late fee? And pay my power bill.', '', '', 'Pay my gas bill.', 'Pay my water bill today.', 'How much is the late fee?'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var g = function (kind, k) { return G[kind](F[k][0], F[k][1]); };
    var O = { nina: g('person', 'nina'), help: g('person', 'help'), coord: g('person', 'coord'), state: g('ledger', 'state'), bill: g('person', 'bill'), gate: g('gate', 'gate') };
    var N = { nina: 'Nina', help: 'Help', coord: 'Coordinator', state: s === 4 ? 'Checkpoints' : 'Shared state', bill: 'Billing', gate: 'Approval' };
    var link = function (id, a, z, heads) { return D.Connect(O[a], O[z], { id: id, heads: heads || 'both', variant: HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed' }).svg; };
    var links = link('nc', 'nina', 'coord') + link('ch', 'coord', 'help') + link('cb', 'coord', 'bill') + link('cs', 'coord', 'state') + link('bg', 'bill', 'gate', 'end');
    var bot = function (k, face) { return D.Person({ x: O[k].x, y: O[k].y, role: 'bot', face: face, highlight: hi[k] }); };
    var paid = s === 4 && at(2);
    var ents = bot('help', 'right') + D.Person({ x: O.nina.x, y: O.nina.y, role: 'customer', cut: 'long', hair: '#2F2624', shirt: '#A8604F', skin: 'light', face: 'left', highlight: hi.nina }) +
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
      if (at(1)) over += note('help', 'the fee: $30', 'violet', 1) + note('bill', 'the bill: $84.20', 'violet', 1);
      if (at(2)) over += note('gate', 'waits for a yes', 'mint', 2);
      if (now(0)) go('nc', 'q', 'req');
      if (now(1)) { go('ch', 't', 'msg'); go('cb', 't2', 'msg'); }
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
      if (at(3)) over += note('gate', 'read the name', 'violet', 3);
      if (now(0)) go('nc', 'q', 'req');
      if (now(1)) { go('cb', 't', 'msg'); go('cb', 'n', 'msg', { back: true, delay: 900 }); go('cb', 't2', 'msg', { delay: 1800 }); go('cb', 'n2', 'msg', { back: true, delay: 2700 }); }
      if (now(2)) go('cb', 'n', 'msg', { back: true });
      if (now(3)) go('bg', 'x', 'poison');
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
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' +
      ['Nina asks a coordinator for the late fee and for a payment. The help agent gets the fee, the billing agent gets the bill, and the payment waits at an approval.', 'All agents read one shared state. The coordinator writes the ticket and the answer, a worker adds a note, and billing keeps its messages private.',
        'A ticket that asks billing for a yes skips the approval in 4 of 5 runs. With the line "the app asks", 8 of 10 runs reach it.', 'Nina has no gas bill. The coordinator can send at most two tickets to billing, and Nina reads the name at the approval.',
        'The app restarts while a payment of $41.75 waits. The checkpoints keep the thread, and one yes pays it one time.', 'The help agent alone needs 4 model calls for the late fee, and the coordinator adds 2. Only billing can pay.'][s] };
  }
  window.LESSON_STAGE = { id: 'w09d9', title: 'Build a multi-agent system', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer or yes', '#9fd28f'], ['ticket or note', '#efb041', 1], ['bad ticket or bill', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 16.844, "beats": [{"t": 0.5, "d": 4.595, "text": "In one message, Nina asks for the late fee and wants to pay her power bill."}, {"t": 5.845, "d": 4.54, "text": "The coordinator sends the fee to the help agent, and the bill to the billing agent."}, {"t": 11.136, "d": 4.408, "text": "Only billing can pay, and each payment waits until Nina says yes."}], "rule": ["insight", "Key idea", "Split this job by permission. Only billing holds the payment tool."]}, {"dur": 15.465, "beats": [{"t": 0.5, "d": 4.207, "text": "All agents read one shared state, and each key in it has one owner."}, {"t": 5.457, "d": 4.095, "text": "The coordinator writes the ticket and the answer, and each worker adds one note."}, {"t": 10.303, "d": 3.862, "text": "Billing keeps its own messages private, and the coordinator never reads them."}], "rule": ["next", "Rule", "Give every key of the shared state one owner."]}, {"dur": 15.633, "beats": [{"t": 0.5, "d": 3.062, "text": "Our first tickets told billing to get a yes from Nina."}, {"t": 4.312, "d": 4.529, "text": "So billing asked her in text, and only 1 of 5 runs reached the approval."}, {"t": 9.591, "d": 4.742, "text": "A new line says that the app asks for the yes: now 8 of 10 do."}], "rule": ["warn", "The trap", "An answer can claim a payment that does not exist. Check the payments table."]}, {"dur": 20.387, "beats": [{"t": 0.5, "d": 4.206, "text": "Next, Nina asks to pay a gas bill, but she has no gas bill."}, {"t": 5.456, "d": 3.038, "text": "The coordinator can send this work to billing again and again."}, {"t": 9.244, "d": 4.505, "text": "So the code allows only two tickets for one worker, and then it ends the run."}, {"t": 14.498, "d": 4.588, "text": "But no limit catches a wrong bill, so Nina must read the name before a yes."}], "rule": ["warn", "The trap", "LangGraph alone allows more than ten thousand steps. Set your own limits in code."]}, {"dur": 19.208, "beats": [{"t": 0.5, "d": 4.734, "text": "Nina wants to pay her water bill today, and the payment waits for her yes."}, {"t": 5.984, "d": 5.735, "text": "Now the app restarts, but a checkpointer saved each step under a thread id."}, {"t": 12.469, "d": 5.439, "text": "With the same thread id, the payment waits again, and one yes pays it one time."}], "rule": ["insight", "Key idea", "Keep the approval in its own node, with no model call in it."]}, {"dur": 15.288, "beats": [{"t": 0.5, "d": 3.585, "text": "For the late fee alone, the help agent needs four model calls."}, {"t": 4.835, "d": 3.565, "text": "The team needs two more, because the coordinator routes and answers."}, {"t": 9.15, "d": 4.838, "text": "So this split does not save calls: it pays off because only billing can move money."}], "rule": ["tip", "Tip", "Find an agent that holds a tool that it never needs. Take that tool away."]}]} };
  window.LESSON_STAGE = keep;
})();

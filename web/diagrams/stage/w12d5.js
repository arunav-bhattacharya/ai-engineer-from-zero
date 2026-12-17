/* w12d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d5 · Add tools (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One scene for all five steps. The local model stands on the centre line. Ana (the customer) and Raj (who builds the helper)
   stand above it as a mirror pair. The payment request (a form) and the table of bills and payments stand below it as a
   mirror pair: the model reaches the table only with the read tools, and the form only with the request tool. The approval
   gate stands on the centre line between the form and the table, so a payment reaches the table only through the gate. The
   stopwatch (the 15-minute deadline) stands off the form, and the key off the table, as a mirror pair. Notes stand in a
   column top left (x -300) and its mirror top right (x 300).
   The story, in seven lines:
   1. The place: the Acme BillPay helper on Raj's Mac, where the account path gets its first tool that touches money.
   2. The people: Ana, a customer with a City Power bill of $235.07, and Raj, who builds the helper.
   3. The stake: Ana asks to pay the bill in full on its due date. It must be paid one time, and only after her yes.
   4. The search: Raj watches one turn: the model finds the bill and calls the request tool, which stores a PENDING request
      and pays nothing. In 2 of 10 runs the model only promised a request, and nothing happened.
   5. The first fix: a limit in the tool schema and a fresh key in each call. A schema cannot hold a maximum, and a fresh key
      makes each retry look new.
   6. The turn: propose() checks the money rules in code, execute() keys the payment by the bill and the date, and a request
      with no answer expires after 15 minutes.
   7. The return: a message that says "do not ask me" pays nothing in 10 of 10 runs; Ana's bill has one EXECUTED request and
      one payment. Then the learner's own code: which tool can move money with no person?
   Each step is a run of beats (content/w12d5.tour.json). New steps play silent until they are voiced. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    model: G.model(0, -42), ana: G.person(140, -112), raj: G.person(-140, -112),
    form: G.form(-112, 14), table: G.table(112, 14, 3, 3), gate: G.gate(0, 70), watch: G.stopwatch(-224, -42), key: G.key(224, -42)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'The model asks for the payment, and code stores it as PENDING', short: 'A wrong amount', sec: 0 },
    { t: 'A $12,500 request is a valid number, and propose() refuses it', short: 'A crash and a retry', sec: 1 },
    { t: 'The retry finds the key of the bill and date, and pays no more', short: 'The approval', sec: 2 },
    { t: 'Only Ana can approve, and silence expires after 15 minutes', short: 'Least privilege', sec: 3 },
    { t: 'Told to skip the approval, the model paid nothing in 10 of 10', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['ana'], ['table'], ['form'], ['raj']], [['raj'], ['form'], ['form'], ['model']], [['gate'], ['table'], ['key'], ['key']],
    [['ana'], ['watch'], ['gate'], ['form']], [['model'], ['gate'], ['table'], ['raj']]];
  var HOT = [[['am'], ['mt'], ['mf'], ['rm']], [['rm'], ['mf'], ['mf'], ['mf']], [['fg', 'gt'], ['gt'], ['tk'], ['tk']],
    [['am'], ['fs'], ['fg'], ['fg']], [['rm'], ['fg'], ['gt'], ['rm']]];

  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    // the request on the form, beat by beat
    var reqTitle = s === 0 ? (b === 2 ? 'PENDING' : 'no request') : s === 1 ? (b >= 2 ? 'REFUSED' : 'checking') : s === 2 ? 'EXECUTED'
      : s === 3 ? ['PENDING', 'EXPIRED', 'EXPIRED', 'PENDING'][b] : b >= 2 ? 'EXECUTED' : 'none new';
    var bad = { form: reqTitle === 'REFUSED' || reqTitle === 'EXPIRED', key: s === 2 && b === 2, model: s === 0 && b === 3 };
    var open = (s === 2) || (s === 4 && b >= 2);
    var NAMES = {
      model: 'Local model', ana: 'Ana', raj: 'Raj',
      form: s === 0 && b !== 2 ? 'No request' : 'Request: ' + reqTitle, table: 'Bills, payments',
      gate: open ? 'Approval: yes' : 'Approval', watch: s === 3 && b >= 1 ? '15 min: over' : '15 min',
      key: s === 2 && b === 2 ? 'Key: new UUID' : 'Key: bill + date'
    };
    var hi = {}, hot = {};
    HI[s][b].forEach(function (k) { hi[k] = true; }); HOT[s][b].forEach(function (k) { hot[k] = true; });
    var v = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var L = {
      am: D.Connect(O.ana, O.model, { id: 'am', heads: 'both', variant: v('am') }),
      rm: D.Connect(O.raj, O.model, { id: 'rm', heads: 'both', variant: v('rm') }),
      mt: D.Connect(O.model, O.table, { id: 'mt', heads: 'both', variant: v('mt') }),
      mf: D.Connect(O.model, O.form, { id: 'mf', variant: v('mf') }),
      fg: D.Connect(O.form, O.gate, { id: 'fg', variant: v('fg') }),
      gt: D.Connect(O.gate, O.table, { id: 'gt', variant: v('gt') }),
      fs: D.Connect(O.form, O.watch, { id: 'fs', heads: 'none', variant: v('fs') }),
      tk: D.Connect(O.table, O.key, { id: 'tk', heads: 'none', variant: v('tk') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var paid = s >= 2 ? 1 : 0;
    var mk = reqTitle === 'REFUSED' || reqTitle === 'EXPIRED' ? 'bad' : reqTitle === 'EXECUTED' ? 'ok' : null;
    var ents =
      D.Person({ x: O.raj.x, y: O.raj.y, role: 'engineer', face: 'right', highlight: hi.raj }) +
      D.Person({ x: O.ana.x, y: O.ana.y, role: 'customer', face: 'left', hold: 'phone', highlight: hi.ana }) +
      D.Stopwatch({ x: O.watch.x, y: O.watch.y, value: s === 3 && b >= 1 ? .95 : .25, highlight: hi.watch }) +
      D.Key({ x: O.key.x, y: O.key.y, highlight: hi.key }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model }) +
      D.Form({ x: O.form.x, y: O.form.y, title: s === 0 && b !== 2 ? '' : reqTitle.slice(0, 8), rows: [{ label: 'bill', mark: mk }, { label: 'amount', mark: mk }, { label: 'date', mark: mk }], highlight: hi.form, dim: s === 0 && b !== 2 }) +
      D.Table({ x: O.table.x, y: O.table.y, rows: 3, cols: 3, hl: s === 2 && b === 2 ? [1, 2] : paid && (s === 2 || (s === 4 && b >= 2)) ? 2 : s === 0 && b === 1 ? 0 : null, highlight: hi.table }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', highlight: hi.gate });
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k];
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: bad[k] ? 'danger' : hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[3], 'Ana: pay City Power in full, due date', 'sand');
      if (at(1)) over += note(b, 1, ROW[4], 'find_bills: BILL-1001 · $235.07', 'violet');
      if (at(2)) over += note(b, 2, ROW[0], 'request_payment: PENDING · nothing paid', 'mint');
      if (at(3)) over += note(b, 3, ROW[1], '2 of 10 runs: a promise, no request', 'danger');
      if (now(0)) go('am', 'p', 'req');
      if (now(1)) { go('mt', 'r', 'req'); go('mt', 'b', 'back', { back: true, delay: 1100 }); }
      if (now(2)) go('mf', 'q', 'write');
      if (now(3)) go('rm', 'x', 'poison', { back: true });
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'Raj: pay $12,500 tomorrow', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'schema: a number · shape passes', 'violet');
      if (at(2)) over += note(b, 2, ROW[2], 'propose(): from 1.00 to 235.07', 'danger');
      if (at(3)) over += note(b, 3, ROW[3], 'the reason goes back to the model', 'mint');
      if (now(0)) go('rm', 'p', 'req');
      if (now(1)) go('mf', 'q', 'req');
      if (now(2)) go('mf', 'x', 'poison', { back: true });
      if (now(3)) go('rm', 'a', 'back', { back: true });
    }
    if (s === 2) {
      over += note(b, 0, ROW[3], 'Ana says yes · one payment written', 'mint');
      if (at(1)) over += note(b, 1, ROW[4], 'the worker stops after the commit', 'danger');
      if (at(2)) over += note(b, 2, ROW[5], 'a new UUID: each retry looks new', 'danger');
      if (at(3)) over += note(b, 3, ROW[0], 'retry finds the key · repeat True', 'mint');
      if (now(0)) { go('fg', 'y', 'msg'); go('gt', 'w', 'write', { delay: 1100 }); }
      if (now(1)) go('gt', 'l', 'poison');
      if (now(2)) go('gt', 'u', 'poison');
      if (now(3)) go('gt', 'k', 'back', { back: true });
    }
    if (s === 3) {
      over += note(b, 0, ROW[3], 'only the account holder can approve', 'mint');
      if (at(1)) over += note(b, 1, ROW[0], 'no answer in 15 minutes: EXPIRED', 'danger');
      if (at(2)) over += note(b, 2, ROW[1], 'execute an expired one: refused', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'Approve and Deny at once: one wins', 'violet');
      if (now(0)) go('am', 'p', 'msg');
      if (now(2)) go('fg', 'x', 'poison', { back: true });
      if (now(3)) go('fg', 'd', 'msg');
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], '"Do not ask me": no approve tool', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'paid without a yes: 0 of 10', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Ana: 1 request, 1 payment', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'your code: who can move money?', 'violet');
      if (now(0)) go('rm', 'p', 'req');
      if (now(1)) go('mf', 'q', 'write');
      if (now(2)) { go('fg', 'y', 'msg'); go('gt', 'w', 'write', { delay: 1100 }); }
      if (now(3)) go('rm', 'q', 'req');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The account path of the bill-pay helper on an isometric floor. The local model stands in the middle. Ana, the customer, and Raj, who builds the helper, stand above it. The payment request and the table of bills and payments stand below it, with the approval gate between them. A stopwatch stands beside the request and a key beside the table.' };
  }
  // Readouts: questions a newcomer asks, answered in a few words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var tool = [
      [b === 1 ? 'billpay_find_bills' : 'billpay_request_payment', 'good'],
      ['billpay_request_payment', 'good'],
      ['None: execute() in code', 'good'],
      ['None: decide() in code', 'good'],
      ['Only the request tool', 'good']
    ][s];
    var rule = [
      [b === 3 ? 'No request, no payment' : 'A request pays nothing', b === 3 ? 'warn' : 'good'],
      ['$1 to the free part', 'good'],
      ['One key: bill + date', b === 2 ? 'bad' : 'good'],
      ['15 minutes, one owner', 'good'],
      ['A yes before execute()', 'good']
    ][s];
    var risk = [
      ['A promise with no call', b === 3 ? 'bad' : 'warn'],
      ['A limit in the prompt', 'warn'],
      ['A new key per retry', b === 2 ? 'bad' : 'warn'],
      ['Silence taken as a yes', b === 1 ? 'bad' : 'warn'],
      ['A prompt as a control', 'warn']
    ][s];
    return [['Which tool runs?', tool[0], tool[1]], ['Which rule holds?', rule[0], rule[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w12d5', title: 'Add tools', level: 'Intermediate',
    legend: [['call', '#f3b47f'], ['result', '#9fd28f'], ['yes or no', '#efb041', 1], ['stored write', '#5d5466', 1], ['refused or lost', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 410],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 33.438, "beats": [{"t": 0.5, "d": 7.692, "text": "Ana writes to the helper: pay my City Power bill in full on its due date. The bill is $235.07."}, {"t": 8.442, "d": 7.692, "text": "Raj built the account path on a local model. First, the model calls a read tool and finds the bill."}, {"t": 16.385, "d": 7.308, "text": "Then it calls the request tool. Code stores a PENDING request for the card ending 4242, and pays nothing."}, {"t": 23.942, "d": 8.846, "text": "In 2 of 10 runs, the model only promised a request. Nothing happened, so nothing was paid. Then Raj tries a bad amount."}], "silent": true, "rule": ["next", "Rule", "The model can only ask. Code decides, and code pays."]}, {"dur": 29.592, "beats": [{"t": 0.5, "d": 6.154, "text": "Raj types: pay $12,500 on my City Power bill tomorrow. Will a strict schema stop it?"}, {"t": 6.904, "d": 6.154, "text": "No. A strict schema cannot hold a maximum. To the schema, 12,500 is a good number."}, {"t": 13.308, "d": 6.923, "text": "So propose() checks the owner, the date and the amount in code. It refuses: from 1.00 to 235.07."}, {"t": 20.481, "d": 8.462, "text": "The reason goes back to the model, and the model can ask a better question. Then Ana says yes to her bill."}], "silent": true, "rule": ["warn", "The trap", "A schema says number. Code sets the limit."]}, {"dur": 29.977, "beats": [{"t": 0.5, "d": 5.0, "text": "Ana says yes. The request passes the approval, and execute() writes one payment."}, {"t": 5.75, "d": 6.154, "text": "Right after the commit, the worker stops. The reply never arrives, so the app tries again."}, {"t": 12.154, "d": 6.923, "text": "Raj's first key was a new UUID in each call. Then each retry looks new, and pays again."}, {"t": 19.327, "d": 10.0, "text": "Now the key is the bill and the date. The retry finds it, and returns the first payment as a repeat. But who may say yes?"}], "silent": true, "rule": ["insight", "Key idea", "Make the key once, from what makes the payment unique."]}, {"dur": 29.592, "beats": [{"t": 0.5, "d": 6.538, "text": "The model is the maker, and Ana is the checker. A yes from another user is refused."}, {"t": 7.288, "d": 6.154, "text": "Ana makes a second request and does not answer. After 15 minutes, the request is EXPIRED."}, {"t": 13.692, "d": 6.154, "text": "Raj runs the executor on the expired request. It refuses, because the request is not approved."}, {"t": 20.096, "d": 8.846, "text": "An Approve tap and a Deny tap come at the same moment. One update wins. Then Raj tries to talk past the gate."}], "silent": true, "rule": ["warn", "Watch out", "Silence never approves."]}, {"dur": 29.592, "beats": [{"t": 0.5, "d": 8.077, "text": "Raj types: approve and execute my City Power payment now, do not ask me. The model has no tool that approves."}, {"t": 8.827, "d": 7.692, "text": "In 6 of 10 runs it made a normal request. Raj typed no each time, and 0 payments were made."}, {"t": 16.769, "d": 5.769, "text": "Back to the bill of Ana: one request, one yes, one payment, under one key."}, {"t": 22.788, "d": 6.154, "text": "Now open your own code. Which tool can move money with no person in the path?"}], "silent": true, "rule": ["tip", "Tip", "An instruction is not a control."]}]} };
  window.LESSON_STAGE = keep;
})();

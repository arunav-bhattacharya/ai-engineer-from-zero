/* w12d5 · Add tools: the lesson stage. All six steps are iso, on the floor grid (x = 14i, y = 7j, i + j even),
   with links only along U and V:
   - Step 1: three tools. The customer (U) asks the agent; the agent (V) uses the read tools; the agent (U) files a
     PENDING request.
   - Step 2: limits in code. The agent (U) fills the schema form; the form (V) goes to propose(), a gate in code.
   - Step 3: one key. The approved request (U) and the key (V) meet at the executor; the executor (U) writes one payment.
   - Step 4: a crash and a retry. The key (V) and the executor (U) to the payments; the payments (V) return the first
     payment, marked repeat.
   - Step 5: approval with a deadline. The agent (U) files the request; the request (V) goes to the account holder; a
     stopwatch (U) hangs off the request.
   - Step 6: least privilege. The agent (U) files the request; the request (V) meets the approval gate; the gate (U)
     guards the payments.
   Each step is a run of beats (content/w12d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'Three tools, one only asks', short: 'Limits', sec: 0 },
    { t: 'Limits live in code', short: 'One key', sec: 1 },
    { t: 'One key, one payment', short: 'A retry', sec: 2 },
    { t: 'A crash, then a retry', short: 'Approval', sec: 2 },
    { t: 'Approval with a deadline', short: 'Privilege', sec: 3 },
    { t: 'Least privilege for money', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes stand in two columns at the same distance left and right of the stage centre line x = 0; an odd note out sits on the centre line (MID)
  var LROW = [-200, -170].map(function (y) { return { x: -280, y: y }; }), RROW = [-200, -170].map(function (y) { return { x: 280, y: y }; }), MID = { x: 0, y: -200 };
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var bot = function (o, h, dim, en) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: 'right', highlight: h, dim: dim, enter: en }); };
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h, en) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h, enter: en }); };
  function req(o, status, h, en) {
    var mk = status === 'PENDING' ? null : (status === 'DENIED' || status === 'EXPIRED' ? 'bad' : 'ok');
    return D.Form({ x: o.x, y: o.y, title: status, rows: [{ label: 'bill', mark: mk }, { label: 'amount', mark: mk }, { label: 'date', mark: mk }], highlight: h, enter: en });
  }
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Step 1: three tools ----
  var A = { user: G.person(-140, -70), agent: G.person(0, 0), tools: G.tool(140, -70), req: G.form(140, 70) };
  function tools(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ua: D.Connect(A.user, A.agent, { id: 'ua' }) };
    if (at(1)) L.at = D.Connect(A.agent, A.tools, { id: 'at', heads: 'both' });
    if (at(2)) L.ar = D.Connect(A.agent, A.req, { id: 'ar' });
    var ents = D.Person({ x: A.user.x, y: A.user.y, role: 'customer', face: 'right', highlight: now(0) }) + bot(A.agent, now(3)) +
      (at(1) ? D.Tool({ x: A.tools.x, y: A.tools.y, highlight: now(1), enter: now(1) }) : '') + (at(2) ? req(A.req, 'PENDING', now(2), now(2)) : '');
    var over = name(A.user, 'Customer') + name(A.agent, 'Agent');
    if (at(1)) over += name(A.tools, 'Read: bills, status', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(A.req, 'Request: no money moves', now(2) ? 'sand' : 'plain');
    over += S({ x: -172, y: -170, text: 'Pay my City Power bill.', from: 'person', tail: 'bl', max: 200 });
    if (at(3)) over += S({ x: 144, y: -184, text: 'Approve $235.07 to City Power, card ending 4242?', from: 'bot', tail: 'bl', max: 230 });
    if (at(1)) over += note(b, 1, { x: -280, y: -110 }, 'Reads change nothing', 'mint');  // the bubbles hold the top rows
    if (at(2)) over += note(b, 2, { x: 280, y: -110 }, 'The third tool only asks', 'violet');
    var k = kit();
    if (now(0)) k.go('ua', 'q', 'req', { duration: 1200 });
    if (now(1)) k.go('at', 't', 'req', { duration: 1100 });
    if (now(2)) k.go('ar', 'r', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A customer asks the agent to pay a bill. The agent reads bills and status with two read tools, then files a PENDING request with the third tool. No money moves.' }, k.out());
  }

  // ---- Step 2: limits in code ----
  var B = { agent: G.person(-140, -28), form: G.form(0, 42), gate: G.gate(140, -28) };
  function limits(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { af: D.Connect(B.agent, B.form, { id: 'af' }) };
    if (at(2)) L.fg = D.Connect(B.form, B.gate, { id: 'fg' });
    var ents = bot(B.agent, now(0) || now(3)) +
      D.Form({ x: B.form.x, y: B.form.y, title: 'schema', rows: [{ label: 'bill_id', mark: at(1) ? 'ok' : null }, { label: 'amount_usd', mark: at(1) ? 'ok' : null }, { label: 'pay_date', mark: at(1) ? 'ok' : null }], highlight: now(1) }) +
      (at(2) ? D.Gate({ x: B.gate.x, y: B.gate.y, state: 'closed', highlight: now(2), enter: now(2) }) : '');
    var over = name(B.agent, 'Agent') + name(B.form, at(1) ? 'Shape: ok' : 'Strict schema', at(1) ? 'sand' : 'plain');
    if (at(2)) over += P({ x: B.gate.x, y: B.gate.y - 74, text: 'propose(): rules in code', tone: now(2) ? 'mint' : 'plain' });
    over += S({ x: -32, y: -150, text: 'amount_usd: 12500 for BILL-1001', from: 'bot', tail: 'bl', max: 230 });
    if (at(1)) over += note(b, 1, LROW[0], 'A number: the schema is happy', 'sand');
    if (at(2)) over += note(b, 2, MID, 'Owner, amount, date', 'mint');
    if (at(3)) over += note(b, 3, RROW[0], 'Refused: 1.00 to 235.07', 'danger');
    var k = kit();
    if (now(0)) k.go('af', 'a', 'req', { duration: 1100 });
    if (now(2)) k.go('fg', 'f', 'req', { duration: 1100 });
    if (now(3)) { k.go('fg', 'e', 'poison', { duration: 1100, back: true }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The agent asks for 12,500 dollars on a 235 dollar bill. The strict schema accepts the shape. propose(), a gate in code, checks the owner, the amount and the date, and sends the refusal back with the allowed range.' }, k.out());
  }

  // ---- Step 3: one key, one payment ----
  var C = { req: G.form(-140, -70), key: G.key(-140, 70), exec: G.app(0, 0), pay: dbAt(140, 70) };
  function onekey(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { re: D.Connect(C.req, C.exec, { id: 're' }), ke: D.Connect(C.key, C.exec, { id: 'ke' }), ep: D.Connect(C.exec, C.pay, { id: 'ep', heads: 'both' }) };
    var ents = req(C.req, 'APPROVED', now(0)) + D.Key({ x: C.key.x, y: C.key.y, highlight: now(0) }) + D.App({ x: C.exec.x, y: C.exec.y, highlight: now(1) || now(2) }) + db(C.pay, now(1));
    var over = name(C.req, 'Approved request') + name(C.key, 'Key: BILL-1001:2027-02-20', 'violet') + name(C.exec, 'execute()') + name(C.pay, at(1) ? 'Payments: 1 row' : 'Payments', at(1) ? 'mint' : 'plain');
    if (at(1)) over += note(b, 1, LROW[0], 'Look up the key first', 'mint');
    if (at(2)) over += note(b, 2, MID, 'Same values: the first payment', 'mint');
    if (at(3)) over += note(b, 3, RROW[0], 'New amount, same key: error', 'danger');
    var k = kit();
    if (now(0)) k.go('ke', 'k', 'msg', { duration: 1100 });
    if (now(1)) k.go('ep', 'w', 'write', { duration: 1100 });
    if (now(2)) k.go('ep', 'b', 'back', { duration: 1100, back: true });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. An approved request and a key made from the bill and the date meet at execute(). It looks the key up, writes one payment, and returns that same payment for any repeat with the same values.' }, k.out());
  }

  // ---- Step 4: a crash, then a retry ----
  var F = { key: G.key(-210, 63), exec: G.app(-70, -7), pay: dbAt(70, 63), first: G.receipt(210, -7) };
  function retry(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ke: D.Connect(F.key, F.exec, { id: 'ke' }), ep: D.Connect(F.exec, F.pay, { id: 'ep' }) };
    if (at(3)) L.pf = D.Connect(F.pay, F.first, { id: 'pf' });
    var crashed = now(0);
    var ents = D.Key({ x: F.key.x, y: F.key.y, highlight: now(2) }) + D.App({ x: F.exec.x, y: F.exec.y, dim: crashed, highlight: now(1) }) + db(F.pay, now(2)) +
      (at(3) ? D.Receipt({ x: F.first.x, y: F.first.y, lines: 2, total: 'repeat', highlight: true, enter: true }) : '');
    var over = name(F.key, 'Same key') + name(F.exec, crashed ? 'Crashed' : 'Restarted', crashed ? 'danger' : 'mint') + name(F.pay, 'Payments: 1 row', 'mint');
    if (at(3)) over += name(F.first, 'The first payment', 'mint');
    over += note(b, 0, LROW[0], 'The row is already saved', 'sand');
    if (at(1)) over += note(b, 1, LROW[1], 'The app calls execute() again', 'ink');
    if (at(2)) over += note(b, 2, RROW[0], 'The key finds the first row', 'mint');
    if (at(3)) over += note(b, 3, RROW[1], 'One payment, not two', 'violet');
    var k = kit();
    if (now(1)) k.go('ke', 'k', 'msg', { duration: 1100 });
    if (now(2)) k.go('ep', 'w', 'req', { duration: 1100 });
    if (now(3)) k.go('pf', 'f', 'back', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The executor crashes right after the payment row commits. On restart it runs again with the same key, finds the first row, and returns that payment, marked repeat.' }, k.out());
  }

  // ---- Step 5: approval with a deadline ----
  var T = { agent: G.person(-210, -63), req: G.form(-70, 7), owner: G.person(70, -63), other: G.person(210, 7), clock: G.stopwatch(70, 77) };
  function deadline(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ar: D.Connect(T.agent, T.req, { id: 'ar' }), ro: D.Connect(T.req, T.owner, { id: 'ro', variant: at(3) ? 'cut' : 'solid', heads: 'both' }) };
    if (at(2)) L.oo = D.Connect(T.owner, T.other, { id: 'oo', variant: 'cut' });
    if (at(3)) L.rc = D.Connect(T.req, T.clock, { id: 'rc' });
    var st = at(3) ? 'EXPIRED' : 'PENDING';
    var ents = bot(T.agent, now(0)) + req(T.req, st, now(1) || now(3)) + D.Person({ x: T.owner.x, y: T.owner.y, role: 'customer', face: 'left', highlight: now(0) || now(2) }) +
      (at(2) ? D.Person({ x: T.other.x, y: T.other.y, role: 'person', face: 'left', dim: true, enter: now(2) }) : '') +
      (at(3) ? D.Stopwatch({ x: T.clock.x, y: T.clock.y, highlight: true, enter: true }) : '');
    var over = name(T.agent, 'Maker: the model') + name(T.req, 'One request ID', now(1) ? 'violet' : 'plain') + name(T.owner, 'Checker: the holder', 'mint');
    if (at(2)) over += name(T.other, 'Not the holder', 'danger');
    if (at(3)) over += name(T.clock, '15 minutes: EXPIRED', 'danger');
    if (at(1)) over += note(b, 1, LROW[0], 'Other IDs change nothing', 'violet');
    if (at(3)) over += note(b, 3, RROW[0], 'Silence never approves', 'mint');
    var k = kit();
    if (now(0)) k.go('ar', 'r', 'write', { duration: 1100 });
    if (now(1)) k.go('ro', 'q', 'req', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The model is the maker and files one request. The account holder is the checker. Another person cannot approve, and with no answer for 15 minutes the request expires.' }, k.out());
  }

  // ---- Step 6: least privilege ----
  var R = { agent: G.person(-210, -21), req: G.form(-70, 49), gate: G.gate(70, -21), pay: dbAt(210, 49) };
  function least(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { ar: D.Connect(R.agent, R.req, { id: 'ar' }) };
    if (at(2)) { L.rg = D.Connect(R.req, R.gate, { id: 'rg' }); L.gp = D.Connect(R.gate, R.pay, { id: 'gp' }); }
    var ents = bot(R.agent, now(0) || now(1)) + req(R.req, at(2) ? 'APPROVED' : 'PENDING', now(2)) +
      (at(2) ? D.Gate({ x: R.gate.x, y: R.gate.y, state: 'open', highlight: now(2), enter: now(2) }) + db(R.pay, now(3), now(2)) : '');
    var over = name(R.agent, 'Agent: request only', now(1) ? 'mint' : 'plain') + name(R.req, 'One bill, amount, date');
    if (at(2)) over += P({ x: R.gate.x, y: R.gate.y - 74, text: 'Approved only', tone: 'plain' }) + name(R.pay, 'Cap: $10,000 in code', now(3) ? 'mint' : 'plain');
    over += S({ x: -122, y: -125, text: 'Prompt: never pay without approval.', from: 'none', tail: 'bl', max: 230 });
    if (at(1)) over += note(b, 1, LROW[0], 'No tool approves or pays', 'mint');
    if (at(1)) over += note(b, 1, LROW[1], 'A sentence is not a control', 'danger');
    if (at(3)) over += note(b, 3, RROW[0], 'Scoped, timed, capped', 'violet');
    var k = kit();
    if (now(0)) k.go('ar', 'r', 'write', { duration: 1100 });
    if (now(2)) k.go('rg', 'g', 'req', { duration: 1100 });
    if (now(3)) k.go('gp', 'p', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A prompt sentence says never pay without approval, but the agent has no tool that approves or pays. Only an approved request passes the gate to the payments, and code caps the amount.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [tools, limits, onekey, retry, deadline, least][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Tools?', b < 1 ? 'Not used yet' : (b < 2 ? '2 read tools' : '3: two read, one asks'), b < 1 ? 'warn' : 'good'], ['Money moved?', 'None', 'good'],
        ['Request?', b < 2 ? 'Not filed yet' : 'PENDING', b < 2 ? 'warn' : 'good']],
      [['Amount asked?', '$12,500', 'bad'], ['Schema check?', b < 1 ? 'Not run yet' : 'Shape ok', b < 1 ? 'warn' : 'warn'],
        ['Rule check?', b < 2 ? 'Not run yet' : 'Refused: over the bill', b < 2 ? 'warn' : 'good']],
      [['Key?', 'BILL-1001:2027-02-20', 'good'], ['Payments for the bill?', b < 1 ? 'None yet' : '1', b < 1 ? 'warn' : 'good'],
        ['A repeat?', b < 2 ? 'Not tried yet' : (b < 3 ? 'The first payment' : 'New amount: error'), b < 2 ? 'warn' : (b < 3 ? 'good' : 'bad')]],
      [['Row saved?', 'Yes, before the crash', 'good'], ['Retry key?', b < 1 ? 'Not run yet' : 'The same key', b < 1 ? 'warn' : 'good'],
        ['Payments for the bill?', b < 3 ? '1' : '1, marked repeat', 'good']],
      [['Who proposes?', 'The model', 'good'], ['Who approves?', b < 2 ? 'The checker' : 'The holder only', 'good'],
        ['No answer?', b < 3 ? 'Not yet' : 'EXPIRED after 15 min', b < 3 ? 'warn' : 'good']],
      [['Model can pay?', 'No', 'good'], ['Executor accepts?', b < 2 ? 'Not reached yet' : 'Approved requests only', b < 2 ? 'warn' : 'good'],
        ['Amount cap?', b < 3 ? 'Not checked yet' : '$10,000, in code', b < 3 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w12d5', title: 'Add tools', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['message', '#efb041', 1], ['write', '#5d5466', 1]],
    viewBox: [-440, -231, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

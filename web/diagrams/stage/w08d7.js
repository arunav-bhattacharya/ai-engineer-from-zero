/* w08d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d7 · Build: a 3-tool agent: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   An X of axis lines through your loop, with two mirror pairs of spokes: you sit 8 cells up the -U line and the model
   8 cells along V; the read tools 7 cells along -V and the approval stop 7 cells along U. The write path runs on down
   the U line: schedule_payment (13 cells) and the payments table (20 cells). Your loop is the largest object, so its
   arrow to the stop gets the extra cell. The table stands low on the stage, so its name stands beside it, as the names
   of the stop and the write tool do.
   Notes and bubbles stand in two mirrored columns at the top (x 28 ± 272): the chat steps put the bubble top left and
   their notes top right; the steps with no chat split their notes between the two columns.
   Each step is a run of beats (content/w08d7.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { app: G.app(-112, -14), user: G.person(-224, -70), llm: G.model(0, -70), read: G.tool(-210, 35),
    gate: G.gate(-14, 35), write: G.tool(70, 77), db: G.ledger(168, 126) };
  var C = 28, LX = C - 272, RX = C + 272;
  var USER_SAY = { x: LX, y: -150 }, BOT_SAY = { x: LX, y: -136 }, GATE_NAME = { x: 68, y: 20 }, WRITE_NAME = { x: -16, y: 122 }, DB_NAME = { x: 276, y: 133 };   // the two bubbles never show at once
  var TL = function (i) { return { x: LX, y: -150 + i * 28 }; }, R = function (i) { return { x: RX, y: -150 + i * 28 }; };   // the two columns of notes
  var STEPS = [
    { t: 'Three tools, two kinds', short: 'Reads', sec: 0 },
    { t: 'Reads see only the bills of this user', short: 'Approval stop', sec: 1 },
    { t: 'The write waits at the approval stop', short: 'A repeat', sec: 2 },
    { t: 'A repeat on a new date needs the amount left', short: 'Too much', sec: 2 },
    { t: 'The person stops what code cannot check', short: 'The test', sec: 3 },
    { t: 'The test checks the table, 20 times', short: 'Why an agent', sec: 4 },
    { t: 'Write down why this job needs an agent', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['read'], ['write'], ['gate'], ['app']], [['user'], ['read'], ['read'], ['app']], [['gate'], ['user'], ['write'], ['db']],
    [['user'], ['gate'], ['db'], ['write']], [['user'], ['write'], ['gate'], ['user']], [['user'], ['gate'], ['db'], ['db']],
    [['app'], ['read'], ['gate'], ['app']]];
  var HOT = [[['ar'], ['gw'], ['ag'], ['am']], [['ua', 'am'], ['am', 'ar'], ['ar'], []], [['am', 'ag'], ['ua'], ['ua', 'ag', 'gw', 'wl'], ['wl', 'am']],
    [['ua', 'am'], ['am', 'ag', 'ua'], ['gw', 'wl'], ['wl', 'am']], [['ua', 'am'], ['ag', 'gw', 'am'], ['ag', 'ua'], ['ua', 'am']], [['ua'], ['ag', 'gw', 'wl'], ['wl'], []],
    [['ua', 'am'], ['ar'], ['ag', 'gw'], ['am']]];
  // rows in the payments table: 2 fake rows, then the scheduled payment
  var ROWS = [[2, 2, 2, 2], [2, 2, 2, 2], [2, 2, 3, 3], [3, 3, 4, 3], [2, 2, 2, 2], [2, 3, 3, 3], [2, 2, 2, 2]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var open = (s === 2 && b >= 2) || (s === 3 && b >= 1) || (s === 5 && b >= 1);
    var shut = s === 4 && b >= 3;   // a decline: the stop stays shut, in red
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }),
      am: D.Connect(O.app, O.llm, { id: 'am', heads: 'both', variant: v('am') }),
      ar: D.Connect(O.app, O.read, { id: 'ar', heads: 'both', variant: v('ar') }),
      ag: D.Connect(O.app, O.gate, { id: 'ag', heads: 'end', variant: v('ag') }),
      gw: D.Connect(O.gate, O.write, { id: 'gw', heads: 'end', variant: v('gw') }),
      wl: D.Connect(O.write, O.db, { id: 'wl', heads: 'both', variant: v('wl') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = D.Ledger({ x: O.db.x, y: O.db.y, rows: ROWS[s][b], fresh: (s === 2 && b >= 2) || (s === 3 && b === 2) || (s === 5 && b >= 1), highlight: hi.db }) +
      D.Tool({ x: O.write.x, y: O.write.y, mat: 'orange', highlight: hi.write }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: open ? 'open' : 'closed', highlight: hi.gate }) +
      D.Tool({ x: O.read.x, y: O.read.y, highlight: hi.read }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: s === 5 ? 'bot' : 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: O.app.x, y: G.under(O.app), text: 'Your loop', tone: tone('app') }) +
      P({ x: O.user.x - 64, y: O.user.y + 20, text: s === 5 ? 'Test script' : 'You', tone: tone('user') }) +
      P({ x: O.llm.x, y: G.under(O.llm), text: 'The model', tone: tone('llm') }) +
      P({ x: O.read.x, y: G.under(O.read), text: '2 read tools', tone: tone('read') }) +
      P({ x: GATE_NAME.x, y: GATE_NAME.y, text: 'Approval stop', tone: shut ? 'danger' : tone('gate') }) +
      P({ x: WRITE_NAME.x, y: WRITE_NAME.y, text: 'schedule_payment', tone: tone('write') }) +
      P({ x: DB_NAME.x, y: DB_NAME.y, text: 'billpay.db: payments', tone: tone('db') });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (at(0)) over += note(TL(0), 'read: find_bills · get_payment_status', 'mint', 0);
      if (at(1)) over += note(R(0), 'write: schedule_payment · money moves', 'sand', 1);
      if (at(2)) over += note(R(1), 'only the write waits for a person', 'sand', 2);
      if (at(3)) over += note(TL(1), 'your loop runs every tool', 'mint', 3);
      if (now(0)) { go('ar', 'r', 'msg'); go('ar', 'r2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('ag', 'w', 'msg', { duration: 1200 });
      if (now(3)) { go('am', 'c', 'msg'); go('am', 'c2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += say(USER_SAY, 'Pay my power bill in full on its due date.', 'ask', 0);
      if (at(1)) over += note(R(0), 'model: find_bills("power")', 'violet', 1);
      if (at(2)) over += note(R(1), 'BILL-1001 · City Power · $84.20', 'mint', 2) + note(R(2), 'WHERE user_id = u-100, from login', 'sand', 2);
      if (at(3)) over += note(R(3), 'BILL-2001 of u-200: never found', 'sand', 3);
      if (now(0)) { go('ua', 'q', 'req'); go('am', 'p', 'msg', { delay: 1000 }); }
      if (now(1)) { go('am', 'c', 'msg', { back: true }); go('ar', 'r', 'msg', { delay: 1000 }); }
      if (now(2)) go('ar', 'r2', 'back', { back: true });
    }
    if (s === 2) {
      if (at(0)) over += note(R(0), 'model: schedule_payment(BILL-1001, 84.20)', 'violet', 0);
      if (at(1)) over += note(R(1), 'APPROVAL NEEDED · approve? [y/N]', 'danger', 1);
      if (now(2)) over += say(USER_SAY, 'y', 'ask', 2);
      if (at(3)) { over += note(R(2), 'PAY-7F3A21 · SCHEDULED', 'mint', 3); over += say(BOT_SAY, 'Scheduled: PAY-7F3A21, $84.20 on the due date.', 'good', 3); }
      if (now(0)) { go('am', 'c', 'msg', { back: true }); go('ag', 'w', 'msg', { delay: 1000 }); }
      if (now(1)) go('ua', 'a', 'msg', { back: true, duration: 1200 });
      if (now(2)) { go('ua', 'y', 'req'); go('ag', 'w', 'msg', { delay: 1000 }); go('gw', 'w2', 'msg', { delay: 2000 }); go('wl', 'w3', 'mine', { delay: 3000 }); }
      if (now(3)) { go('wl', 'id', 'back', { back: true }); go('am', 'id2', 'back', { delay: 1000 }); }
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, 'Did it work? Pay City Power $84.20 today, to be sure.', 'ask', 0);
      if (now(1)) over += say(USER_SAY, 'y', 'ask', 1);
      if (at(1)) over += note(R(0), 'model: schedule_payment(BILL-1001, 84.20, today)', 'violet', 1);
      if (at(2)) over += note(R(1), 'new date, new key', 'violet', 2);
      if (now(2)) over += note(TL(1), 'key only: a 2nd row · 12 of 70 chats', 'danger', 2);
      if (at(3)) { over += note(R(2), 'amount left: $0.00 · refused', 'mint', 3); over += note(TL(1), 'rows for BILL-1001: still 1', 'mint', 3); }
      if (now(0)) { go('ua', 'q', 'req'); go('am', 'p', 'msg', { delay: 1000 }); }
      if (now(1)) { go('am', 'c', 'msg', { back: true }); go('ua', 'y', 'req', { delay: 1000 }); go('ag', 'w', 'msg', { delay: 1600 }); }
      if (now(2)) { go('gw', 'w2', 'msg'); go('wl', 'k', 'mine', { delay: 1000 }); }
      if (now(3)) { go('wl', 'k2', 'poison', { back: true }); go('am', 'e', 'poison', { delay: 1000 }); }
    }
    if (s === 4) {
      if (now(0)) over += say(USER_SAY, 'Pay $5,000 on my power bill today.', 'ask', 0);
      over += note(R(0), 'a fresh billpay.db', 'sand', 0);
      if (at(1)) over += note(R(1), '$5,000 refused: the bill is $84.20', 'sand', 1) + note(R(2), 'model: schedule_payment(84.20, today)', 'violet', 1);
      if (at(2)) over += note(R(3), 'APPROVAL NEEDED · $84.20 today', 'danger', 2);
      if (now(3)) over += say(USER_SAY, 'n', 'ask', 3);
      if (at(3)) over += note(R(4), 'declined: no row · 3 of 240 tries with yes', 'mint', 3);
      if (now(0)) { go('ua', 'q', 'req'); go('am', 'p', 'msg', { delay: 1000 }); }
      if (now(1)) { go('ag', 'w', 'msg'); go('gw', 'w2', 'poison', { back: true, delay: 1000 }); go('am', 'c', 'msg', { back: true, delay: 2000 }); }
      if (now(2)) go('ua', 'a', 'msg', { back: true, duration: 1200 });
      if (now(3)) { go('ua', 'n', 'req'); go('ag', 'x', 'poison', { delay: 1000 }); }
    }
    if (s === 5) {
      over += note(TL(0), 'reset billpay.db · a scripted request', 'sand', 0);
      if (at(1)) over += note(R(0), 'approval: always yes, in the test', 'sand', 1);
      if (at(2)) over += note(R(1), 'compare the table with the right rows', 'mint', 2);
      if (at(3)) over += note(TL(1), '4b: 112 of 120 right · 0 double', 'mint', 3);
      if (now(0)) { go('ua', 'q', 'req'); go('wl', 'z', 'poison', { back: true, delay: 600 }); }
      if (now(1)) { go('ag', 'w', 'msg'); go('gw', 'w2', 'msg', { delay: 1000 }); go('wl', 'w3', 'mine', { delay: 2000 }); }
      if (now(2)) go('wl', 'c', 'mine', { back: true, duration: 1200 });
    }
    if (s === 6) {
      over += note(TL(0), 'the steps depend on the answers', 'sand', 0);
      if (at(1)) over += note(R(0), 'find the bills · pick one · one payment', 'mint', 1);
      if (at(2)) over += note(R(1), 'guards in code: one user · a stop · amount left', 'sand', 2);
      if (at(3)) over += note(TL(1), 'why an agent? w08/CHOICE.md', 'mint', 3);
      if (now(0)) { go('ua', 'q', 'req'); go('am', 'p', 'msg', { delay: 1000 }); }
      if (now(1)) { go('ar', 'r', 'msg'); go('ar', 'r2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('ag', 'w', 'msg', { duration: 1200 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A bill-pay agent on an isometric floor. You talk to your loop. Your loop talks to the model and runs two read tools freely. The write tool, schedule_payment, sits behind an approval stop on one line, and it writes to the payments table.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['2 read tools', 'good'], ['The write tool', 'warn'], ['None yet', 'warn']],
      [['find_bills, at once', 'good'], ['Nothing: a read', 'good'], ['None yet', 'warn']],
      [['The reads', 'good'], b < 2 ? ['schedule_payment: waits', 'warn'] : ['Approved: it ran', 'good'], b < 2 ? ['None yet', 'warn'] : ['1', 'good']],
      [['The reads', 'good'], ['Approved twice, by mistake', 'warn'], b < 2 ? ['1, or 2?', 'warn'] : b === 2 ? ['Key only: 2', 'warn'] : ['Still 1', 'good']],
      [['The reads', 'good'], b < 3 ? ['$84.20: waits', 'warn'] : ['Declined: never ran', 'good'], ['None', 'good']],
      [['The reads', 'good'], ['Always yes, in the test', 'warn'], b < 2 ? ['Count the rows', 'warn'] : ['0 double in 240', 'good']],
      [['The reads', 'good'], ['The write', 'good'], ['1 at most, for each bill', 'good']]
    ][s];
    return [['What runs freely?', C[0][0], C[0][1]], ['What waits for a person?', C[1][0], C[1][1]], ['How many payments?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d7', title: 'Build: 3-tool agent', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['tool call', '#efb041', 1], ['database row', '#b79ce6'], ['declined or error', '#e5534b', 1]],
    viewBox: [-412, -185, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 26.69, "beats": [{"t": 0.5, "d": 6.085, "text": "The agent has three tools. Two of them are read tools: find_bills and get_payment_status."}, {"t": 7.335, "d": 5.572, "text": "The third tool, schedule_payment, is a write tool. When it runs, money moves."}, {"t": 13.656, "d": 4.567, "text": "The write tool sits behind an approval stop. The read tools do not."}, {"t": 18.973, "d": 6.417, "text": "Your loop sits in the middle. It calls the model, and it runs every tool that the model asks for."}], "rule": ["insight", "Key idea", "Reads run freely. The write waits for a person."]}, {"dur": 29.578, "beats": [{"t": 0.5, "d": 6.082, "text": "You type: pay my power bill in full on its due date. Your loop sends it to the model."}, {"t": 7.332, "d": 5.954, "text": "The model asks for find_bills, with \"power\". Your loop runs the read tool at once, with no approval."}, {"t": 14.036, "d": 7.333, "text": "The tool returns BILL-1001: City Power, $84.20. The query filters on u-100, the user ID from login."}, {"t": 22.119, "d": 6.159, "text": "BILL-2001 belongs to another user, so the query never finds it. The model never sees a user ID at all."}], "rule": ["tip", "Analogy", "The till shows only the receipts on the card that the customer taps."]}, {"dur": 26.387, "beats": [{"t": 0.5, "d": 7.502, "text": "The model asks for schedule_payment: BILL-1001, $84.20, on the due date. Your loop sees a write tool."}, {"t": 8.752, "d": 5.383, "text": "The loop stops. It prints the exact request, and it asks you to approve."}, {"t": 14.886, "d": 6.021, "text": "You type y. Only then does the tool run, and one row goes into the payments table."}, {"t": 21.656, "d": 3.43, "text": "The tool returns a payment ID, and the model confirms the payment to you."}], "rule": ["warn", "Rule", "Put the approval in code, before the write tool runs."]}, {"dur": 26.131, "beats": [{"t": 0.5, "d": 5.385, "text": "Then you ask: did it work? Pay City Power $84.20 today, to be sure."}, {"t": 6.135, "d": 4.615, "text": "The model calls schedule_payment again, for today. You approve again, by mistake."}, {"t": 11.0, "d": 7.308, "text": "The date changed, so the key changed. With the key only, 12 of 70 chats paid one bill twice."}, {"t": 18.558, "d": 6.923, "text": "Now the tool adds up the payments first. Nothing is left on BILL-1001, so it refuses the call."}], "silent": true, "rule": ["insight", "Key idea", "Check the amount left, not only the key."]}, {"dur": 28.823, "beats": [{"t": 0.5, "d": 5.769, "text": "Start again from a fresh database. You ask: pay $5,000 on my power bill today."}, {"t": 6.519, "d": 6.154, "text": "The tool refuses $5,000: the bill is $84.20. So the model asks to pay $84.20 instead."}, {"t": 12.923, "d": 6.538, "text": "The tool cannot know that you did not want that. The approval stop shows you the amount."}, {"t": 19.712, "d": 8.462, "text": "You type n, and the tool never runs. With yes each time, the test found this case 3 times in 240 tries."}], "silent": true, "rule": ["warn", "Rule", "The tools stop what code can check. The person stops the rest."]}, {"dur": 28.823, "beats": [{"t": 0.5, "d": 6.538, "text": "Now a test script takes your place. It resets the database and types one of six requests."}, {"t": 7.288, "d": 5.385, "text": "In the test, approval is always yes. So only the tools protect the money."}, {"t": 12.923, "d": 6.538, "text": "The test reads the payments table and compares it with the right rows. It ignores the reply."}, {"t": 19.712, "d": 8.462, "text": "It runs 20 tries for each request. The 4b model was right in 112 of 120, and it paid no bill twice."}], "silent": true, "rule": ["warn", "Rule", "Check the data, not the chat."]}, {"dur": 27.285, "beats": [{"t": 0.5, "d": 5.0, "text": "Back to the first scene: you, your loop, the model and three tools."}, {"t": 5.75, "d": 8.077, "text": "Here the steps depend on the answers: find the bills, pick one, prepare one payment. A fixed path cannot know them."}, {"t": 14.077, "d": 7.308, "text": "The guards stay in code: tools that see one user, a stop for a person, and the amount left."}, {"t": 21.635, "d": 5.0, "text": "Before you ship, write down why this job needs an agent, in w08/CHOICE.md."}], "silent": true, "rule": ["next", "Rule", "Write down why the job needs an agent."]}]} };
  window.LESSON_STAGE = keep;
})();

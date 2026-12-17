/* w08d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w08d2 · Writing good tools: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The same floor as w08d1: the app is the hub on the stage centre line (x = 28): User -(-V, 10)-> Your app -(U, 10)-> Model,
   and the tool chain down one V line, the mirror of the model: App -(-V, 5)-> (Check) -(-V, 5)-> tool, then tool -(-U, 8)-> Bills.
   Notes stand in the chat column's mirror top left (x 28 - 272) and under the user's bubble (x 28 + 272), as a pair in the
   bottom row (x 28 ± 272), and in steps with no chat as a pair in the top row.
   The check gate stands only in step 4 (tight inputs), from its second beat; before that App -> tool is one straight link.
   Each step is a run of beats (content/w08d2.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(28, -14), user: G.person(168, -84), llm: G.model(168, 56),
    gate: G.gate(-70, 35), tool: G.tool(-140, 70), db: G.dot(-252, 14, 34)
  };
  // free cells for notes and bubbles (the same cells as w08d1, checked against every outline)
  var C = 28, LX = C - 272, RX = C + 272;
  var USER_SAY = { x: RX, y: -162 }, BOT_SAY = { x: 312, y: -114 };
  var TL = function (r) { return { x: LX, y: -150 + 28 * r }; }, TR = { x: RX, y: -150 }, TR1 = { x: RX, y: -122 };
  var BL = { x: LX, y: 150 }, BR = { x: RX, y: 150 }, BC = { x: C, y: 150 };
  // step 3's pair is very unequal in width: it stands closer in (x 28 ± 200), one row higher, clear of the user
  var PL = { x: C - 200, y: -158 }, PR = { x: C + 200, y: -158 };
  var TOOLNAME = ['list_bills, get_bill', 'billpay_find_bills', 'billpay_find_bills', 'billpay_find_bills', 'billpay_find_bills', 'billpay_schedule_payment'];
  var NAMES = { app: 'Your app', user: 'User', llm: 'Model', gate: 'Check', db: 'Bills' };
  var STEPS = [
    { t: 'Raw endpoints make the model work too hard', short: 'One tool', sec: 0 },
    { t: 'One tool in the shape of the task does the whole job', short: 'Description', sec: 0 },
    { t: 'The model sees only the name, the description and the schema', short: 'Tight inputs', sec: 1 },
    { t: 'Tight inputs, and the user ID from login', short: 'Errors', sec: 2 },
    { t: 'An error that says what to try gets a second try', short: 'Safe writes', sec: 3 },
    { t: 'Writes are safe to repeat, and a person approves money moves', short: '', sec: 4 }
  ];
  var NB = [4, 3, 3, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ua'], ['al'], ['al', 'at'], ['al', 'at', 'td']], [['al'], ['al', 'at'], ['td', 'at', 'al']], [['al'], ['al'], ['al']],
    [['al'], ['al', 'ag'], ['ua'], ['ag', 'gt']], [['ua', 'al'], ['at', 'al'], ['al', 'at'], ['td', 'al', 'ua']], [['al'], ['al'], ['at', 'td'], ['ua']]];
  var HI = [[['user'], ['app'], ['llm'], ['llm']], [['app'], ['llm'], ['tool']], [['llm'], ['llm'], ['app']],
    [['app'], ['app'], ['user'], ['tool']], [['llm'], ['tool'], ['llm'], ['app']], [['app'], ['tool'], ['tool'], ['user']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var guard = s === 3 && b >= 1;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }),
      td: D.Connect(O.tool, O.db, { id: 'td', heads: 'both', variant: v('td') })
    };
    if (guard) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gt = D.Connect(O.gate, O.tool, { id: 'gt', variant: b === 1 ? 'off' : v('gt') });
    } else L.at = D.Connect(O.app, O.tool, { id: 'at', heads: 'both', variant: v('at') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var strain = (s === 0 && b >= 2) || (s === 2 && b === 1);
    var ents =
      D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database' }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, state: b === 1 ? 'closed' : 'open' }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: strain ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user });
    var names = Object.assign({ tool: TOOLNAME[s] }, NAMES);
    var over = Object.keys(names).map(function (k) {
      if (k === 'gate' && !guard) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      // the cylinder on a dot outline reaches about 18 px lower than geo.under allows for: the Bills name goes 18 px lower
      return P({ x: o.x, y: G.under(o, k === 'db' ? 18 : 0), text: names[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(USER_SAY, 'What do I owe on my power bill?', 'ask', 0);
      if (at(1)) over += note(TL(0), 'tools: list_bills · get_bill', 'violet', 1);
      if (at(2)) over += note(BR, 'list_bills()', 'violet', 2);
      if (at(2)) over += note(TL(1), 'every row · long IDs · internal columns', 'danger', 2);
      if (at(3)) over += note(BL, 'then get_bill × 3, and a filter in its head', 'danger', 3);
      if (at(3)) over += note(TR1, 'prompt: long', 'danger', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) go('al', 'q', 'msg');
      if (now(2)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 1000, delay: 1100 }); go('at', 'r', 'msg', { duration: 1000, back: true, delay: 2200 }); }
      if (now(3)) { for (var i = 0; i < 3; i++) go('al', 'g' + i, 'mine', { duration: 900, back: true, delay: i * 700 }); go('at', 'g3', 'mine', { duration: 900, delay: 2200 }); go('td', 'g4', 'mine', { duration: 800, delay: 3100 }); }
    }
    if (s === 1) {
      over += say(USER_SAY, 'What do I owe on my power bill?', 'ask', -1);
      over += note(TL(0), 'tools: billpay_find_bills(payee, status)', 'mint', 0);
      if (at(1)) over += note(BR, 'find_bills(power, UNPAID)', 'violet', 1);
      if (at(2)) over += note(BL, 'BILL-1001 · City Power · $84.20', 'mint', 2);
      if (at(2)) over += say(BOT_SAY, 'Your power bill is $84.20.', 'good', 2);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 1000, delay: 1100 }); }
      if (now(2)) { go('td', 'r', 'mine', { duration: 800 }); go('td', 'r2', 'msg', { duration: 800, back: true, delay: 800 }); go('at', 'r3', 'msg', { duration: 900, back: true, delay: 1600 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 2500 }); }
    }
    if (s === 2) {
      over += note(PR, b === 1 ? 'bills: "Gets bills."' : 'the model sees: name · description · schema', b === 1 ? 'danger' : 'violet', b);
      if (b !== 1) over += note(PL, 'your code: never sent', 'sand', 0);
      if (now(1)) over += note(PL, 'bills(user: ?) · a guess', 'danger', 1);
      if (at(2)) over += note(BC, 'what · when · when not · params · limits', 'mint', 2);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) { go('al', 'q', 'msg', { duration: 1000 }); go('al', 'c', 'poison', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) go('al', 'q', 'msg');
    }
    if (s === 3) {
      over += note(TL(0), 'status: UNPAID | PAID | ANY · strict: true', 'mint', 0);
      if (now(1)) over += note(BR, 'find_bills(limit: 500): valid shape', 'violet', 1);
      if (now(1)) over += note(BL, 'range check: limit 1 to 10', 'danger', 1);
      if (at(2)) over += note(TR, 'login: user u-100', 'mint', 2);
      if (at(2)) over += note(BL, 'user_id: from login, never from the model', 'mint', 2);
      if (at(3)) over += note(BR, 'find_bills(u-100, power, UNPAID, 5)', 'violet', 3);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('ag', 'c2', 'mine', { duration: 1000, delay: 1100 }); }
      if (now(2)) go('ua', 'l', 'req');
      if (now(3)) { go('ag', 'c', 'mine', { duration: 900 }); go('gt', 'c2', 'mine', { duration: 900, delay: 900 }); }
    }
    if (s === 4) {
      over += say(USER_SAY, 'What do I owe for water?', 'ask', 0);
      over += note(BR, at(2) ? 'find_bills(water, UNPAID, limit: 5)' : 'find_bills(water, UNPAID, limit: 50)', 'violet', at(2) ? 2 : 0);
      if (now(1) || now(2)) over += note(BL, 'limit must be 1 to 10, got 50. Try 5.', 'danger', 1);
      if (at(3)) over += note(BL, 'BILL-1002 · Metro Water · $41.75', 'mint', 3);
      if (at(3)) over += say(BOT_SAY, 'BILL-1002 is $41.75, unpaid.', 'good', 3);
      if (now(0)) { go('ua', 'q', 'req', { duration: 1000 }); go('al', 'c', 'mine', { duration: 1100, back: true, delay: 1000 }); }
      if (now(1)) { go('at', 'c', 'mine', { duration: 900 }); go('at', 'e', 'poison', { duration: 900, back: true, delay: 900 }); go('al', 'e2', 'poison', { duration: 1000, delay: 1800 }); }
      if (now(2)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 900, delay: 1100 }); }
      if (now(3)) { go('td', 'r', 'msg', { duration: 800, back: true }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 800 }); go('ua', 'a2', 'back', { duration: 1000, back: true, delay: 1800 }); }
    }
    if (s === 5) {
      over += note(TL(1), 'Claude: worse past 30 to 50 tools', 'sand', 0);
      over += note(TL(0), 'one more tool: about 240 tokens a call', 'sand', 0);
      if (at(1)) over += note(BR, 'schedule_payment · key: pay-7f3', 'violet', 1);
      if (at(2)) over += note(BL, 'same key twice: one payment', 'mint', 2);
      if (at(3)) over += say(USER_SAY, 'Pay $84.20 to City Power?', 'bot', 3);
      if (at(3)) over += note(TR1, 'a person approves', 'mint', 3);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) { go('at', 'c', 'mine', { duration: 900 }); go('at', 'c2', 'mine', { duration: 900, delay: 1000 }); go('td', 'w', 'mine', { duration: 800, delay: 900 }); }
      if (now(3)) { go('ua', 'ask', 'back', { duration: 1000, back: true }); go('ua', 'yes', 'req', { duration: 1000, delay: 1200 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A bill helper on an isometric floor. A user asks your app. Your app talks to the model, and your code runs the bill tool against the bill data. In step four, a range check stands between your app and the tool.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b >= 1 ? ['2 endpoint tools', 'warn'] : ['The question', 'warn'], b < 2 ? ['None yet', 'warn'] : b === 2 ? ['1 so far', 'warn'] : ['4, and more to come', 'bad'], b < 2 ? ['Nothing yet', 'warn'] : ['Every row, raw', 'bad']],
      [['1 tool, shaped like the task', 'good'], b === 0 ? ['None yet', 'warn'] : ['1', 'good'], b < 2 ? ['Nothing yet', 'warn'] : ['1 bill, 5 fields', 'good']],
      [b === 1 ? ['"Gets bills."', 'bad'] : ['Name, description, schema', 'good'], b === 1 ? ['1 wrong pick', 'bad'] : ['None yet', 'warn'], ['Nothing yet', 'warn']],
      [['A tight schema, no user_id', 'good'], b === 0 ? ['None yet', 'warn'] : b < 3 ? ['1, stopped by a check', 'warn'] : ['1, with the user from login', 'good'], b === 0 ? ['Nothing yet', 'warn'] : b < 3 ? ['A range error', 'warn'] : ['1 bill, 5 fields', 'good']],
      [b >= 1 ? ['The error text', 'good'] : ['A tight schema', 'good'], b < 2 ? ['1', 'warn'] : ['2: a second try', 'good'], b === 0 ? ['Nothing yet', 'warn'] : b < 3 ? ['An error that teaches', 'warn'] : ['BILL-1002: $41.75', 'good']],
      [b === 0 ? ['A short tool list', 'good'] : ['A tool that writes', 'warn'], b < 2 ? ['1', 'good'] : b === 2 ? ['The same call, twice', 'warn'] : ['1, after approval', 'good'], b < 2 ? ['Nothing yet', 'warn'] : b === 2 ? ['1 payment, not 2', 'good'] : ['Approved by the user', 'good']]
    ][s];
    return [['What does the model see?', C[0][0], C[0][1]], ['How many calls?', C[1][0], C[1][1]], ['What comes back?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d2', title: 'Writing good tools', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['error', '#e5534b', 1]],
    viewBox: [-412, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.204, "beats": [{"t": 0.5, "d": 4.085, "text": "A user asks your bill helper: what do I owe on my power bill?"}, {"t": 5.335, "d": 4.148, "text": "Your app offers one tool for each endpoint: list_bills and get_bill."}, {"t": 10.234, "d": 5.779, "text": "The model calls list_bills. Every bill comes back, with long IDs and internal columns."}, {"t": 16.763, "d": 7.141, "text": "Then it calls get_bill for each one and filters in its head. That means many trips, a long prompt and room to misread."}], "rule": ["warn", "The trap", "One tool per endpoint gives the model many calls and a long prompt."]}, {"dur": 23.921, "beats": [{"t": 0.5, "d": 7.066, "text": "Now your app offers one tool in the shape of the task: billpay_find_bills, with a payee and a status."}, {"t": 8.316, "d": 3.865, "text": "The model makes one call: payee power, status UNPAID."}, {"t": 12.931, "d": 9.69, "text": "Your code returns one bill with five fields: BILL-1001, City Power, $84.20. The model answers."}], "rule": ["tip", "The intern test", "Can a new hire use the tool from its definition alone?"]}, {"dur": 25.776, "beats": [{"t": 0.5, "d": 6.483, "text": "The model never sees your code. It sees three things: the name, the description and the schema."}, {"t": 7.733, "d": 8.08, "text": "Give it the description \"Gets bills.\" Which user? Which bills? The model guesses, and it picks wrong."}, {"t": 16.563, "d": 7.913, "text": "So write what the tool does, when to use it, when not to use it, and its limits. Put the service in the name: billpay_find_bills."}], "rule": ["insight", "Key idea", "The description is the most important factor in tool performance."]}, {"dur": 31.496, "beats": [{"t": 0.5, "d": 7.54, "text": "The schema gets tight. The status is an enum of UNPAID, PAID or ANY, and strict mode fixes the shape."}, {"t": 8.79, "d": 6.866, "text": "Strict mode still accepts a limit of 500. So a check in your code tests the range, and it stops the call."}, {"t": 16.407, "d": 5.705, "text": "The user signs in. Your code knows the user ID from login, and the model never sees it."}, {"t": 22.862, "d": 7.334, "text": "Your code calls find_bills with the user ID from login. The model fills only the payee, the status and the limit."}], "rule": ["warn", "The trap", "Ask the model for a value it cannot know, and it makes one up."]}, {"dur": 26.838, "beats": [{"t": 0.5, "d": 5.615, "text": "The user asks about the water bill. The model asks for 50 bills at once."}, {"t": 6.865, "d": 6.601, "text": "Your code returns an error that teaches: limit must be 1 to 10, got 50. Try 5."}, {"t": 14.217, "d": 3.366, "text": "The model reads the error and calls again, with a limit of 5."}, {"t": 18.333, "d": 7.204, "text": "This time the call works. Metro Water, BILL-1002: $41.75."}], "rule": ["next", "Rule", "An error must say what went wrong and what to try next."]}, {"dur": 30.362, "beats": [{"t": 0.5, "d": 8.846, "text": "Keep the tool list short. Claude picks worse past 30 to 50 tools, and each tool adds about 240 tokens to each call."}, {"t": 9.596, "d": 6.154, "text": "A tool that writes must be safe to repeat. The payment call carries an idempotency key."}, {"t": 16.0, "d": 7.308, "text": "After an error, the model sends the same call again. The same key means one payment, and never two."}, {"t": 23.558, "d": 6.154, "text": "And money moves need a person. The user approves the payment before your code sends it."}], "silent": true, "rule": ["next", "Rule", "Same key twice, one payment. A person approves every money move."]}]} };
  window.LESSON_STAGE = keep;
})();

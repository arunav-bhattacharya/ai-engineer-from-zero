/* w08d2 · Writing good tools: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The same floor as w08d1: User -(-V)-> Your app -(U)-> Model, and the tool chain down one V line:
   App -(-V)-> (Check) -(-V)-> tool, then tool -(-U)-> Bills.
   The check gate stands only in step 4 (tight inputs), from its second beat; before that App -> tool is one straight link.
   Each step is a run of beats (content/w08d2.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(28, -14), user: G.person(168, -84), llm: G.model(168, 56),
    gate: G.gate(-84, 42), tool: G.tool(-168, 84), db: G.dot(-280, 28, 34)
  };
  // free cells for notes and bubbles (the same cells as w08d1, checked against every outline)
  var USER_SAY = { x: 300, y: -162 }, BOT_SAY = { x: 312, y: -114 }, TOOLS = { x: -236, y: -118 }, CALL = { x: 300, y: 28 },
    FACT = { x: -240, y: -44 }, RESULT = { x: -150, y: 2 }, MSGS = { x: 40, y: 150 }, TURN = { x: 316, y: -36 }, NOTE_T = { x: -236, y: -150 },
    TOPR = { x: 290, y: -150 };   // as in w08d1: a step with no chat puts its top note where the bubbles stand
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
      return P({ x: o.x, y: G.under(o), text: names[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(USER_SAY, 'What do I owe on my power bill?', 'ask', 0);
      if (at(1)) over += note(TOOLS, 'tools: list_bills · get_bill', 'violet', 1);
      if (at(2)) over += note(CALL, 'list_bills()', 'violet', 2);
      if (at(2)) over += note(RESULT, 'every row · long IDs · internal columns', 'danger', 2);
      if (at(3)) over += note(MSGS, 'then get_bill × 3, and a filter in its head', 'danger', 3);
      if (at(3)) over += note(TURN, 'prompt: long', 'danger', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) go('al', 'q', 'msg');
      if (now(2)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 1000, delay: 1100 }); go('at', 'r', 'msg', { duration: 1000, back: true, delay: 2200 }); }
      if (now(3)) { for (var i = 0; i < 3; i++) go('al', 'g' + i, 'mine', { duration: 900, back: true, delay: i * 700 }); go('at', 'g3', 'mine', { duration: 900, delay: 2200 }); go('td', 'g4', 'mine', { duration: 800, delay: 3100 }); }
    }
    if (s === 1) {
      over += say(USER_SAY, 'What do I owe on my power bill?', 'ask', -1);
      over += note(TOOLS, 'tools: billpay_find_bills(payee, status)', 'mint', 0);
      if (at(1)) over += note(CALL, 'find_bills(power, UNPAID)', 'violet', 1);
      if (at(2)) over += note(RESULT, 'BILL-1001 · City Power · $84.20', 'mint', 2);
      if (at(2)) over += say(BOT_SAY, 'Your power bill is $84.20.', 'good', 2);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 1000, delay: 1100 }); }
      if (now(2)) { go('td', 'r', 'mine', { duration: 800 }); go('td', 'r2', 'msg', { duration: 800, back: true, delay: 800 }); go('at', 'r3', 'msg', { duration: 900, back: true, delay: 1600 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 2500 }); }
    }
    if (s === 2) {
      over += note(TOPR, b === 1 ? 'bills: "Gets bills."' : 'the model sees: name · description · schema', b === 1 ? 'danger' : 'violet', b);
      if (b !== 1) over += note(FACT, 'your code: never sent', 'sand', 0);
      if (now(1)) over += note(CALL, 'bills(user: ?) · a guess', 'danger', 1);
      if (at(2)) over += note(MSGS, 'what · when · when not · params · limits', 'mint', 2);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) { go('al', 'q', 'msg', { duration: 1000 }); go('al', 'c', 'poison', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) go('al', 'q', 'msg');
    }
    if (s === 3) {
      over += note(TOOLS, 'status: UNPAID | PAID | ANY · strict: true', 'mint', 0);
      if (now(1)) over += note(CALL, 'find_bills(limit: 500): valid shape', 'violet', 1);
      if (now(1)) over += note(RESULT, 'range check: limit 1 to 10', 'danger', 1);
      if (at(2)) over += note(TURN, 'login: user u-100', 'mint', 2);
      if (at(2)) over += note(FACT, 'user_id: from login, never from the model', 'mint', 2);
      if (at(3)) over += note(CALL, 'find_bills(u-100, power, UNPAID, 5)', 'violet', 3);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('ag', 'c2', 'mine', { duration: 1000, delay: 1100 }); }
      if (now(2)) go('ua', 'l', 'req');
      if (now(3)) { go('ag', 'c', 'mine', { duration: 900 }); go('gt', 'c2', 'mine', { duration: 900, delay: 900 }); }
    }
    if (s === 4) {
      over += say(USER_SAY, 'What do I owe for water?', 'ask', 0);
      over += note(CALL, at(2) ? 'find_bills(water, UNPAID, limit: 5)' : 'find_bills(water, UNPAID, limit: 50)', 'violet', at(2) ? 2 : 0);
      if (now(1) || now(2)) over += note(RESULT, 'limit must be 1 to 10, got 50. Try 5.', 'danger', 1);
      if (at(3)) over += note(RESULT, 'BILL-1002 · Metro Water · $41.75', 'mint', 3);
      if (at(3)) over += say(BOT_SAY, 'BILL-1002 is $41.75, unpaid.', 'good', 3);
      if (now(0)) { go('ua', 'q', 'req', { duration: 1000 }); go('al', 'c', 'mine', { duration: 1100, back: true, delay: 1000 }); }
      if (now(1)) { go('at', 'c', 'mine', { duration: 900 }); go('at', 'e', 'poison', { duration: 900, back: true, delay: 900 }); go('al', 'e2', 'poison', { duration: 1000, delay: 1800 }); }
      if (now(2)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 900, delay: 1100 }); }
      if (now(3)) { go('td', 'r', 'msg', { duration: 800, back: true }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 800 }); go('ua', 'a2', 'back', { duration: 1000, back: true, delay: 1800 }); }
    }
    if (s === 5) {
      over += note(TOOLS, 'Claude: worse past 30 to 50 tools', 'sand', 0);
      over += note(NOTE_T, 'small local models: 3 to 5 tools', 'sand', 0);
      if (at(1)) over += note(CALL, 'schedule_payment · key: pay-7f3', 'violet', 1);
      if (at(2)) over += note(RESULT, 'same key twice: one payment', 'mint', 2);
      if (at(3)) over += say(USER_SAY, 'Pay $84.20 to City Power?', 'bot', 3);
      if (at(3)) over += note(TURN, 'a person approves', 'mint', 3);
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
    viewBox: [-401, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

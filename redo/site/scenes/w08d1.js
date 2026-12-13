/* w08d1 · Tool calling: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub, on the stage centre line (x = 28): User -(-V, 10 cells)-> App, App -(U, 10)-> Model.
   The tool chain runs down one V line, the mirror of the model: App -(-V, 5)-> (Gate) -(-V, 5)-> get_bill, then
   get_bill -(-U, 8)-> Bills.
   The gate exists only on the last beat of step 5; before it, App -> Tool is one straight link through the gate's node.
   Each step is a run of beats (content/w08d1.tour.json): scene(step, beat) draws the moment a beat is spoken.
   Speech is a Say bubble, stacked as one chat column on the right: the user's at USER_SAY, the bot's reply under it at BOT_SAY.
   Notes stand in the mirror column top left (x 28 - 272), as a pair in the bottom row (x 28 ± 272), and in steps with no
   chat as a pair in the top row. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(28, -14), user: G.person(168, -84), llm: G.model(168, 56),
    gate: G.gate(-42, 21), tool: G.tool(-112, 56), db: G.dot(-224, 0, 34)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var C = 28, LX = C - 272, RX = C + 272;
  var USER_SAY = { x: RX, y: -162 }, BOT_SAY = { x: 312, y: -114 };
  var TL = function (r) { return { x: LX, y: -150 + 28 * r }; }, TR = { x: RX, y: -150 };
  var BL = { x: LX, y: 150 }, BR = { x: RX, y: 150 }, BC = { x: C, y: 150 };
  var NAMES = { app: 'Your app', user: 'User', llm: 'Model', gate: 'Check', tool: 'get_bill', db: 'Bills' };
  var STEPS = [
    { t: 'A model with no tool can only guess', short: 'One tool', sec: 0 },
    { t: 'The model asks, your code runs get_bill', short: 'The result', sec: 0 },
    { t: 'The result goes back with the same ID', short: 'Two calls', sec: 1 },
    { t: 'Two calls in one reply, two results in one message', short: 'tool_choice', sec: 2 },
    { t: 'A forced tool call fails on the newest models', short: 'Providers', sec: 3 },
    { t: 'Three providers, one round trip', short: '', sec: 4 }
  ];
  var NB = [4, 4, 3, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ua'], ['al'], ['al', 'ua'], []], [['al'], ['al'], ['at'], ['td']], [['at'], ['al'], ['al', 'ua']],
    [['ua'], ['al'], ['at', 'td'], ['al', 'ua']], [['al'], ['al'], ['al'], ['al', 'ag']], [['al', 'at'], ['al'], ['al'], ['al']]];
  var HI = [[['user'], ['app'], ['llm'], ['app']], [['app'], ['llm'], ['app', 'tool'], ['tool']], [['app'], ['app'], ['llm']],
    [['user'], ['llm'], ['tool'], ['app']], [['app'], ['llm'], ['app'], ['gate']], [['app'], ['llm'], ['llm'], ['llm']]];
  var PROV = ['Model', 'Claude', 'OpenAI', 'Ollama'];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasTool = s > 0, guard = s === 4 && b === 3;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : (!hasTool && (id === 'at' || id === 'td') ? 'off' : 'dashed'); };
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: s === 4 && b === 1 ? 'cut' : v('al') }),
      td: D.Connect(O.tool, O.db, { id: 'td', heads: 'both', variant: v('td') })
    };
    if (guard) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gt = D.Connect(O.gate, O.tool, { id: 'gt', variant: 'dashed' });
    } else L.at = D.Connect(O.app, O.tool, { id: 'at', heads: 'both', variant: v('at') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = s === 0 && b >= 2;
    var ents =
      D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database' }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool, dim: !hasTool }) +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed' }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user });
    var names = Object.assign({}, NAMES, s === 5 ? { llm: PROV[b] } : {});
    var over = Object.keys(names).map(function (k) {
      if (k === 'gate' && !guard) return '';
      // the cylinder on a dot outline reaches about 18 px lower than geo.under allows for: the Bills name goes 18 px lower
      var o = O[k], tone = hi[k] ? 'mint' : 'plain', p = P({ x: o.x, y: G.under(o, k === 'db' ? 18 : 0), text: names[k], tone: tone });
      return (k === 'tool' && !hasTool) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(USER_SAY, 'How much is BILL-1001?', 'ask', 'bl', 0);
      if (at(1)) over += note(BR, 'sent: the question, no tools', 'sand', 1);
      if (at(2)) over += say(BOT_SAY, 'I cannot see your bills.', 'bot', 'bl', 2);
      if (at(2)) over += note(BL, 'Your data: BILL-1001 = $84.20', 'mint', 2);
      if (at(3)) over += note(TL(0), 'LOOKUP line + regex: no match', 'danger', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) go('al', 'q', 'req');
      if (now(2)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ua', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 1) {
      over += say(USER_SAY, 'How much is BILL-1001?', 'ask', 'bl', -1);
      over += note(TL(0), 'tools: get_bill(bill_id)', 'violet', 0);
      if (at(1)) over += note(BR, 'tool_use: get_bill(BILL-1001)', 'violet', 1);
      if (at(1)) over += note(TL(1), 'stop_reason: tool_use', 'sand', 1);
      if (at(3)) over += note(BL, 'City Power · $84.20 · UNPAID', 'mint', 3);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) go('al', 'c', 'mine', { back: true });
      if (now(2)) go('at', 'c', 'mine');
      if (now(3)) { go('td', 'r', 'mine', { duration: 1000 }); go('td', 'r2', 'msg', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 2) {
      over += say(USER_SAY, 'How much is BILL-1001?', 'ask', 'bl', -1);
      over += note(BL, at(1) ? 'messages: question · tool_use · tool_result' : 'messages: question · tool_use', 'sand', at(1) ? 1 : 0);
      if (at(1)) over += note(BR, 'tool_result: same ID, toolu_01', 'mint', 1);
      if (at(2)) over += say(BOT_SAY, 'BILL-1001 is $84.20, unpaid.', 'good', 'bl', 2);
      if (at(2)) over += note(TL(0), 'stop_reason: end_turn', 'mint', 2);
      if (now(0)) go('at', 'r', 'msg', { duration: 1200, back: true });
      if (now(1)) go('al', 'm', 'msg', { duration: 1300 });
      if (now(2)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ua', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 3) {
      over += say({ x: 270, y: USER_SAY.y }, 'What do I owe on BILL-1001 and BILL-1009?', 'ask', 'bl', 0);
      if (at(1)) over += note(BR, '2 tool_use blocks: toolu_01, toolu_02', 'violet', 1);
      if (at(2)) over += note(TL(1), 'BILL-1009: is_error', 'danger', 2);
      if (at(2)) over += note(TL(0), 'BILL-1001: $84.20', 'mint', 2);
      if (at(3)) over += note(BL, '1 user message: both results, first', 'sand', 3);
      if (at(3)) over += say(BOT_SAY, 'BILL-1001: $84.20. Check BILL-1009?', 'good', 'bl', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('al', 'c2', 'mine', { duration: 1100, back: true, delay: 500 }); }
      if (now(2)) { go('at', 'x', 'mine', { duration: 1000 }); go('td', 'x2', 'mine', { duration: 900, delay: 1000 }); go('at', 'e', 'poison', { duration: 1000, back: true, delay: 1900 }); }
      if (now(3)) { go('al', 'm', 'msg', { duration: 1100 }); go('al', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); go('ua', 'a2', 'back', { duration: 1100, back: true, delay: 2200 }); }
    }
    if (s === 4) {
      over += note(TL(0), at(2) ? 'tool_choice: auto · strict: true' : 'tool_choice: any', at(2) ? 'mint' : 'violet', at(2) ? 2 : 0);
      if (at(1)) over += note(TR, 'Claude Sonnet 5.5', 'sand', 1);
      if (now(1)) over += note(BR, 'HTTP 400: forced tool choice', 'danger', 1);
      if (at(3)) over += note(BR, 'get_bill(BILL-1002): valid shape', 'violet', 3);
      if (at(3)) over += note(BL, 'the right bill? your code checks', 'ink', 3);
      if (now(0)) go('al', 'q', 'msg');
      if (now(1)) go('al', 'x', 'poison', { back: true });
      if (now(2)) { go('al', 'q2', 'msg', { duration: 1100 }); go('al', 'c', 'mine', { duration: 1100, back: true, delay: 1100 }); }
      if (now(3)) go('ag', 'c2', 'mine', { duration: 1200 });
    }
    if (s === 5) {
      over += note(TR, 'same round trip · 3 wire formats', 'sand', 0);
      var F = [null, ['tool_use → tool_result + tool_use_id', 'ID ties result to request', 'violet'],
        ['function_call → function_call_output', 'arguments: a JSON string', 'danger'],
        ['tool_calls → one role "tool" message each', 'arguments: an object', 'mint']];
      if (at(1)) { over += note(BC, F[b][0], 'violet', b); over += note(TL(0), F[b][1], F[b][2], b); }
      if (now(0)) { go('al', 'q', 'msg', { duration: 1100 }); go('at', 'c', 'mine', { duration: 1100, delay: 1100 }); }
      if (at(1)) { go('al', 'c' + b, 'mine', { duration: 1200, back: true }); go('al', 'r' + b, 'msg', { duration: 1200, delay: 1300 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A tool round trip on an isometric floor. A user asks your app. Your app talks to the model, and your code runs the get_bill tool against the bill data. On the last beat of step five, a meaning check stands between your app and the tool.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var see = s === 0 ? ['Only the question', 'bad'] : s === 1 ? ['The question and 1 tool', 'good'] : s === 2 ? ['Its request and the result', 'good']
      : s === 3 ? (b >= 3 ? ['2 results in 1 message', 'good'] : ['The question and 1 tool', 'good']) : s === 4 ? (b < 2 ? ['A forced tool choice', 'warn'] : ['auto, with strict mode', 'good']) : ['The same tool, 3 formats', 'good'];
    var runs = s === 0 ? ['No tool yet', 'warn'] : s === 1 && b < 2 ? ['Nobody yet', 'warn'] : s === 3 && b >= 2 ? ['Your code, twice', 'good']
      : s === 4 ? (b === 1 ? ['Nobody: HTTP 400', 'bad'] : b === 3 ? ['Your code, after a check', 'good'] : ['Nobody yet', 'warn']) : ['Your code', 'good'];
    var said = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['It cannot know', 'bad']) : s === 1 ? ['Not yet: it asked', 'warn'] : s === 2 ? (b >= 2 ? ['$84.20, from your data', 'good'] : ['Not yet', 'warn'])
      : s === 3 ? (b >= 3 ? ['1 amount, 1 ID to check', 'good'] : ['Not yet', 'warn']) : s === 4 ? (b === 1 ? ['An error, not an answer', 'bad'] : ['Not yet', 'warn']) : ['The same answer', 'good'];
    return [['What can the model see?', see[0], see[1]], ['Who runs get_bill?', runs[0], runs[1]], ['What does it answer?', said[0], said[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d1', title: 'Tool calling', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['error', '#e5534b', 1]],
    viewBox: [-412, -192, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

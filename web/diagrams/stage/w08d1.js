/* w08d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w08d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.939, "beats": [{"t": 0.5, "d": 4.693, "text": "A user asks your bill helper: how much is BILL-1001?"}, {"t": 5.943, "d": 3.451, "text": "Your app sends the question to the model, with no tools."}, {"t": 10.144, "d": 5.858, "text": "The model has never seen your bill data. So it can only guess, or say that it does not know."}, {"t": 16.752, "d": 5.887, "text": "A regex on a lookup line does not save you. It breaks as soon as the model changes one word."}], "rule": ["warn", "The trap", "A model with no tool can only guess about your data."]}, {"dur": 27.362, "beats": [{"t": 0.5, "d": 7.032, "text": "Now your app sends the question and one tool: get_bill, with a name, a description and an input schema."}, {"t": 8.282, "d": 7.175, "text": "The model does not answer yet. It stops with tool_use, and it asks for get_bill with BILL-1001."}, {"t": 16.207, "d": 4.52, "text": "Your code checks the name of the tool. Then it runs the real function."}, {"t": 21.477, "d": 4.585, "text": "The function returns JSON: City Power, $84.20, unpaid."}], "rule": ["tip", "Analogy", "A payment instruction to your API. The client names the operation, and your service runs it."]}, {"dur": 18.394, "beats": [{"t": 0.5, "d": 3.328, "text": "Your code appends the assistant turn, exactly as it came back."}, {"t": 4.578, "d": 6.011, "text": "Then it adds one user message with a tool_result. The result carries the same ID as the request."}, {"t": 11.339, "d": 5.754, "text": "The second call reads the result. The model answers: $84.20, and it stops with end_turn."}], "rule": ["insight", "Key idea", "The model only writes a request. Your code runs it and replies with the same ID."]}, {"dur": 25.086, "beats": [{"t": 0.5, "d": 5.462, "text": "Now the user asks about BILL-1001 and BILL-1009."}, {"t": 6.712, "d": 5.872, "text": "Claude asks for both bills in one reply: two tool_use blocks, each with its own ID."}, {"t": 13.334, "d": 6.181, "text": "BILL-1009 does not exist. Your code still returns a result for it, marked as an error."}, {"t": 20.265, "d": 3.521, "text": "Both results go back in one user message, results first."}], "rule": ["next", "Rule", "Send every result in the very next user message, results first."]}, {"dur": 24.533, "beats": [{"t": 0.5, "d": 6.385, "text": "A teammate copies a tutorial that sets tool_choice to any. The model must call a tool."}, {"t": 7.635, "d": 4.58, "text": "On Sonnet 5.5, the forced call fails with a 400 error."}, {"t": 12.964, "d": 3.618, "text": "So use auto, steer with the prompt, and turn on strict mode."}, {"t": 17.332, "d": 5.901, "text": "Strict mode fixes the shape. A valid ID can still be the wrong bill, so your code checks the meaning."}], "rule": ["warn", "The trap", "A forced tool_choice gives a 400 on the newest Claude models."]}, {"dur": 22.822, "beats": [{"t": 0.5, "d": 4.836, "text": "The same round trip runs on three providers. Only the wire format changes."}, {"t": 6.086, "d": 4.169, "text": "Claude sends a tool_use block, and it gets back a tool_result with the same ID."}, {"t": 11.006, "d": 5.51, "text": "OpenAI sends a function_call. Its arguments arrive as a JSON string, so parse them first."}, {"t": 17.266, "d": 4.256, "text": "Ollama sends tool_calls, and it wants one message with the role tool for each result."}], "rule": ["next", "Rule", "Same round trip everywhere. Check the argument type and the result shape for each provider."]}]} };
  window.LESSON_STAGE = keep;
})();

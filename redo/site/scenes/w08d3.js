/* w08d3 · The agent loop: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The same floor as w08d1: the app is the hub on the stage centre line (x = 28): User -(-V, 10)-> Your app -(U, 10)-> Model,
   and the tool chain down one V line, the mirror of the model: App -(-V, 5)-> (Repeat check) -(-V, 5)-> tools, then
   tools -(-U, 10)-> Data (10 cells: the two long names stay apart). Notes stand in the chat column's mirror top left (x 28 - 272), as a pair in the bottom row
   (x 28 ± 272), and in steps with no chat as a pair in the top row; the lists of steps 5 and 6 fill the top left column.
   The check gate stands only on the last beat (the repeat check); before that App -> tools is one straight link.
   Each step is a run of beats (content/w08d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(28, -14), user: G.person(168, -84), llm: G.model(168, 56),
    gate: G.gate(-42, 21), tool: G.tool(-112, 56), db: G.dot(-252, -14, 34)
  };
  // free cells for notes and bubbles (the same cells as w08d1, checked against every outline)
  var C = 28, LX = C - 272, RX = C + 272;
  var USER_SAY = { x: RX, y: -162 }, BOT_SAY = { x: 312, y: -114 };
  var TL = function (r) { return { x: LX, y: -150 + 28 * r }; }, TR = { x: RX, y: -150 };
  var BL = { x: LX, y: 150 }, BR = { x: RX, y: 150 }, BC = { x: C, y: 150 };
  var NAMES = { app: 'Your app', user: 'User', llm: 'Model', gate: 'Repeat check', tool: 'get_payment_status, get_bill', db: 'Payments, bills' };
  var STEPS = [
    { t: 'One question needs an unknown number of calls', short: 'The loop', sec: 0 },
    { t: 'Your code runs the loop, and the model picks each step', short: 'A bad ID', sec: 1 },
    { t: 'An instructive error lets the model fix a bad ID', short: 'Next step', sec: 1 },
    { t: 'The model looks up the bill on its own, then answers', short: 'Stop reasons', sec: 1 },
    { t: 'A loop can stop for several reasons', short: 'Guards', sec: 2 },
    { t: 'Guards in your code stop a runaway loop', short: '', sec: 3 }
  ];
  var NB = [3, 4, 3, 3, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ua'], ['al'], ['al']], [[], ['al'], ['at', 'td'], ['al']], [['al', 'at'], ['at', 'al'], ['al', 'at', 'td']],
    [['al', 'at', 'td'], ['al'], ['al', 'ua']], [['al', 'ua'], ['al', 'at'], ['al'], ['al']], [['al'], ['al'], ['al'], ['ag']]];
  var HI = [[['user'], ['llm'], ['llm']], [['app'], ['llm'], ['tool'], ['app']], [['llm'], ['tool'], ['llm']],
    [['llm'], ['llm'], ['user']], [['llm'], ['tool'], ['llm'], ['llm']], [['llm'], ['app'], ['app'], ['app']]];
  var STOPS = [['end_turn: return the text', 'mint'], ['tool_use: run tools, loop', 'violet'], ['max_tokens: a failure', 'danger'], ['refusal: a failure, no retry', 'danger']];
  var GUARDS = [['max_tokens: one reply only', 'sand'], ['step cap: 6 model calls', 'mint'], ['run budget: 20,000 tokens', 'mint'], ['repeat check: same tool + args', 'mint']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var guard = s === 5 && b === 3;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var cut = (s === 4 && b === 2) || (s === 5 && b === 1);
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: cut ? 'cut' : v('al') }),
      td: D.Connect(O.tool, O.db, { id: 'td', heads: 'both', variant: v('td') })
    };
    if (guard) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gt = D.Connect(O.gate, O.tool, { id: 'gt', variant: 'off' });
    } else L.at = D.Connect(O.app, O.tool, { id: 'at', heads: 'both', variant: v('at') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Cylinder({ x: O.db.x, y: O.db.y, mat: 'purple', icon: 'database' }) +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed' }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: s === 4 && b >= 2 ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user });
    var over = Object.keys(NAMES).map(function (k) {
      if (k === 'gate' && !guard) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      // the cylinder on a dot outline reaches about 18 px lower than geo.under allows for: the data name goes 18 px lower
      // the Repeat check name stands 14 px right of the gate, clear of the tools box
      return P({ x: o.x + (k === 'gate' ? 14 : 0), y: G.under(o, k === 'db' ? 18 : 0), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var col = function (items) { var out = ''; for (var i = 0; i <= b; i++) out += note(TL(i), items[i][0], items[i][1], i); return out; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(USER_SAY, 'What happened to my payment 43?', 'ask', 0);
      if (at(1)) over += note(TL(0), 'tools: get_payment_status · get_bill', 'violet', 1);
      if (at(1)) over += note(BR, 'get_payment_status(...)', 'violet', 1);
      if (at(2)) over += note(BL, 'the next call depends on this result', 'sand', 2);
      if (at(2)) over += note(TL(1), 'calls needed: unknown in advance', 'sand', 2);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('al', 'q', 'msg', { duration: 1100 }); go('al', 'c', 'mine', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) go('al', 'c', 'mine', { back: true });
    }
    if (s === 1) {
      over += note(TR, 'guards: step 1 of 6 · tokens 0 of 20,000', 'sand', 0);
      if (at(1)) over += note(BL, at(3) ? 'messages: user · assistant · tool' : 'messages: user', 'sand', at(3) ? 3 : 1);
      if (at(2)) over += note(BR, 'stop_reason: tool_use', 'violet', 2);
      if (at(3)) over += note(TL(0), 'go round again', 'mint', 3);
      if (now(1)) go('al', 'q', 'msg');
      if (now(2)) { go('at', 'c', 'mine', { duration: 900 }); go('td', 'c2', 'mine', { duration: 800, delay: 900 }); go('td', 'r', 'msg', { duration: 800, back: true, delay: 1700 }); }
      if (now(3)) { go('at', 'r', 'msg', { duration: 900, back: true }); go('al', 'r2', 'msg', { duration: 1100, delay: 900 }); }
    }
    if (s === 2) {
      over += say(USER_SAY, 'What happened to my payment 43?', 'ask', -1);
      over += note(BR, at(2) ? 'get_payment_status(PAY-0043)' : 'get_payment_status(43)', 'violet', at(2) ? 2 : 0);
      if (now(1)) over += note(BL, "No record '43'. IDs look like PAY-0042.", 'danger', 1);
      if (at(2)) over += note(BL, 'PAY-0043 · FAILED · account closed', 'sand', 2);
      if (now(0)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 900, delay: 1100 }); }
      if (now(1)) { go('at', 'e', 'poison', { duration: 900, back: true }); go('al', 'e2', 'poison', { duration: 1100, delay: 900 }); }
      if (now(2)) { go('al', 'c', 'mine', { duration: 1000, back: true }); go('at', 'c2', 'mine', { duration: 900, delay: 1000 }); go('td', 'c3', 'mine', { duration: 800, delay: 1900 }); go('td', 'r', 'msg', { duration: 800, back: true, delay: 2700 }); }
    }
    if (s === 3) {
      over += say(USER_SAY, 'What happened to my payment 43?', 'ask', -1);
      over += note(BR, 'get_bill(BILL-1002)', 'violet', 0);
      over += note(TL(0), 'no code planned this step', 'violet', 0);
      if (at(1)) over += note(BL, 'BILL-1002 · Metro Water · $41.75', 'mint', 1);
      if (at(1)) over += note(BC, 'messages: every result kept, 7 so far', 'sand', 1);
      if (at(2)) over += note(TL(1), 'stop_reason: end_turn', 'mint', 2);
      if (at(2)) over += say(BOT_SAY, 'Account closed. $41.75 is due.', 'good', 2);
      if (now(0)) { go('al', 'c', 'mine', { duration: 1000, back: true }); go('at', 'c2', 'mine', { duration: 900, delay: 1000 }); go('td', 'c3', 'mine', { duration: 800, delay: 1900 }); }
      if (now(1)) { go('td', 'r', 'msg', { duration: 800, back: true }); go('at', 'r2', 'msg', { duration: 900, back: true, delay: 800 }); go('al', 'r3', 'msg', { duration: 1000, delay: 1700 }); }
      if (now(2)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ua', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 4) {
      over += col(STOPS);
      if (now(0)) over += say(BOT_SAY, 'Account closed. $41.75 is due.', 'good', 0);
      if (now(2)) over += note(TR, 'reply stopped in the middle', 'danger', 2);
      if (now(3)) over += note(TR, 'reply: I cannot help with that.', 'danger', 3);
      if (now(0)) { go('al', 'a', 'back', { duration: 1100, back: true }); go('ua', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
      if (now(1)) { go('al', 'c', 'mine', { duration: 1100, back: true }); go('at', 'c2', 'mine', { duration: 900, delay: 1100 }); }
      if (now(2)) go('al', 'x', 'poison', { back: true });
      if (now(3)) go('al', 'x', 'poison', { back: true });
    }
    if (s === 5) {
      over += col(GUARDS);
      if (now(0)) over += note(TR, '50 calls × 1,024 tokens = 51,200', 'danger', 0);
      if (now(1)) over += note(TR, 'step 6 of 6: stop', 'danger', 1);
      if (now(2)) over += note(TR, 'tokens 20,100 of 20,000: stop', 'danger', 2);
      if (now(3)) over += note(TR, 'same call again: not run', 'danger', 3);
      if (now(0)) for (var i = 0; i < 3; i++) go('al', 'c' + i, 'mine', { duration: 900, back: true, delay: i * 800 });
      if (now(2)) go('al', 'q', 'msg', { duration: 1000 });
      if (now(3)) go('ag', 'c', 'mine', { duration: 1000 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An agent loop on an isometric floor. A user asks your app. Your app calls the model again and again, and your code runs the payment and bill tools. On the last beat, a repeat check stands between your app and the tools.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b === 0 ? ['Nobody yet', 'warn'] : ['The model', 'good'], b === 0 ? ['0', 'warn'] : ['1 so far', 'good'], b < 2 ? ['Not known yet', 'warn'] : ['Unknown in advance', 'warn']],
      [['The model', 'good'], b === 0 ? ['0', 'warn'] : ['1', 'good'], b === 0 ? ['The guards, checked first', 'good'] : ['The stop reason', 'good']],
      [['The model', 'good'], b < 2 ? ['1', 'warn'] : ['2', 'good'], ['Not yet: tool_use', 'warn']],
      [['The model, from the result', 'good'], b < 2 ? ['3', 'good'] : ['4', 'good'], b < 2 ? ['Not yet: tool_use', 'warn'] : ['end_turn: the answer', 'good']],
      [['The model', 'good'], ['Any number', 'warn'], [['end_turn: done', 'good'], ['tool_use: go on', 'warn'], ['max_tokens: a failure', 'bad'], ['refusal: a failure', 'bad']][b]],
      [['The model', 'good'], [['50, all unchecked', 'bad'], ['6 at most', 'good'], ['Until the budget is gone', 'good'], ['No exact repeats', 'good']][b],
        [['Nothing yet', 'bad'], ['The step cap', 'good'], ['The run budget', 'good'], ['The repeat check', 'good']][b]]
    ][s];
    return [['Who picks the next step?', C[0][0], C[0][1]], ['How many model calls?', C[1][0], C[1][1]], ['What stops the run?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w08d3', title: 'The agent loop', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['result', '#efb041', 1], ['error', '#e5534b', 1]],
    viewBox: [-412, -192, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

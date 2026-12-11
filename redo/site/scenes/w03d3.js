/* w03d3 · Streaming: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub at (0, 0). Sam stands 12 cells along -U (up-left) and Claude sits 12 cells along V (up-right).
   In the loops step, OpenAI sits 12 cells along U and Ollama 12 cells along -V. In the blocking step an hourglass waits
   under your code, and in the recovery step the history list lies 12 cells along U.
   Each step is a run of beats (content/w03d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    sam: G.person(-168, -84), app: G.app(0, 0), model: G.model(168, -84), openai: G.model(168, 84), ollama: G.model(-168, 84),
    hist: G.docs(168, 84), glass: G.hourglass(0, 98)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var TOP = { x: 0, y: -152 }, TOP2 = { x: 0, y: -118 }, RT = { x: 326, y: -128 }, RT2 = { x: 326, y: -96 }, RM = { x: 326, y: -36 }, RM2 = { x: 326, y: -4 },
    RB = { x: 318, y: 120 }, LM = { x: -322, y: 34 }, LM2 = { x: -322, y: 2 }, CLN = { x: 300, y: -136 }, OAN = { x: 304, y: 84 }, OLN = { x: -312, y: 84 },
    BOT = { x: 0, y: 152 }, BL = { x: -150, y: 120 }, BR = { x: 150, y: 120 }, BL2 = { x: -300, y: 120 }, BR2 = { x: 300, y: 120 },
    LT = { x: -300, y: -128 }, LT2 = { x: -300, y: -96 }, RT3 = { x: 300, y: -128 }, RT4 = { x: 300, y: -96 }, LMID = { x: -326, y: -36 }, SAM_SAY = { x: -300, y: -160 }, BOT_SAY = { x: 276, y: -160 },
    // mirror pairs: the same row, the same distance left and right of the centre
    PL1 = { x: -150, y: 104 }, PR1 = { x: 150, y: 104 }, PL2 = { x: -150, y: 134 }, PR2 = { x: 150, y: 134 }, CL = { x: -300, y: -150 }, CR = { x: 300, y: -150 },
    QL = { x: -300, y: 88 }, QR = { x: 300, y: 88 }, ML = { x: -280, y: 2 }, MR = { x: 280, y: 2 }, ML2 = { x: -280, y: 34 }, MR2 = { x: 280, y: 34 }, OL = { x: -308, y: 84 }, OR = { x: 308, y: 84 };
  var STEPS = [
    { t: 'A blank screen, then everything', short: 'Streaming', sec: 0 },
    { t: 'The first words in about a second', short: 'Events', sec: 0 },
    { t: 'Events on one open response', short: 'Three loops', sec: 1 },
    { t: 'One loop for each provider', short: 'A failure', sec: 2 },
    { t: 'A failure after HTTP 200', short: 'Recovery', sec: 3 },
    { t: 'Recover from what the user saw', short: '', sec: 3 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ANSWER = ['An idempotency key', 'An idempotency key lets a server', 'An idempotency key lets a server ignore repeats of the same request.'];
  // links that carry traffic in each beat (sa = Sam to code, am = code to Claude, ap = code to OpenAI, ao = code to Ollama, ah = code to history)
  var HOT = [[['sa', 'am'], ['am'], ['am'], []], [['am'], ['am'], ['am'], []], [['am'], ['am'], ['am'], ['am']],
    [['am'], ['ap'], ['ao'], []], [['am'], ['am'], [], []], [['am'], [], ['am'], ['ah']]];
  var HI = [[['sam'], ['glass'], ['model'], ['sam']], [['model'], ['sam'], ['sam'], ['model']], [['app'], ['model'], ['model'], ['app']],
    [['model'], ['openai'], ['ollama'], ['app']], [['model'], ['model'], ['app'], ['app']], [['app'], ['sam'], ['model'], ['hist']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var loops = s === 3, wait = s === 0, save = s === 5;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      sa: D.Connect(O.sam, O.app, { id: 'sa', variant: v('sa') }),
      am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') })
    };
    if (loops) {
      L.ap = D.Connect(O.app, O.openai, { id: 'ap', heads: 'both', variant: v('ap') });
      L.ao = D.Connect(O.app, O.ollama, { id: 'ao', heads: 'both', variant: v('ao') });
    }
    if (save) L.ah = D.Connect(O.app, O.hist, { id: 'ah', variant: b >= 3 ? 'solid' : 'off' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      (loops ? D.Model({ x: O.ollama.x, y: O.ollama.y, mat: 'green', highlight: hi.ollama, glow: hi.ollama }) : '') +
      (wait ? D.Hourglass({ x: O.glass.x, y: O.glass.y, highlight: hi.glass }) : '') +
      D.Person({ x: O.sam.x, y: O.sam.y, role: 'customer', highlight: hi.sam }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      (loops ? D.Model({ x: O.openai.x, y: O.openai.y, highlight: hi.openai, glow: hi.openai }) : '') +
      (save ? (b < 3 ? '<g opacity=".35">' : '') + D.Docs({ x: O.hist.x, y: O.hist.y, count: b >= 3 ? 4 : 2, highlight: hi.hist }) + (b < 3 ? '</g>' : '') : '');
    var names = { sam: 'Sam', app: 'Your code', model: 'Claude' };
    if (loops) { names.openai = 'OpenAI'; names.ollama = 'Ollama'; }
    if (save) names.hist = 'history list';
    var over = Object.keys(names).map(function (k) {
      var p = P({ x: O[k].x, y: G.under(O[k]), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
      return (k === 'hist' && b < 3) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k, max) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: max || 220, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var trickle = function (link, n, gap) { for (var i = 0; i < n; i++) go(link, 'p' + i, 'back', { back: true, duration: 900, delay: i * (gap || 420) }); };
    if (s === 0) {
      over += say(SAM_SAY, b === 3 ? 'Is it frozen?' : 'How do idempotency keys work?', 'ask', 'br', b === 3 ? 3 : 0);
      over += note(PL1, 'a blocking call: wait for all of it', 'violet', 0);
      if (at(1)) { over += note(PR1, '400 tokens at 50 a second', 'sand', 1); over += note(PL2, 'blank screen: about 8 s', 'danger', 1); }
      if (at(2)) { over += say(BOT_SAY, ANSWER[2], 'bot', 'bl', 2, 230); over += note(PR2, 'all of it at once, at 8 s', 'sand', 2); }
      if (now(0)) { go('sa', 'm', 'msg', { duration: 1000 }); go('am', 'q', 'req', { duration: 1100, delay: 1000 }); }
      if (now(2)) go('am', 'h', 'heavy', { back: true, duration: 1200 });
    }
    if (s === 1) {
      over += say(BOT_SAY, ANSWER[Math.min(b, 2)], 'bot', 'bl', b < 3 ? b : -1, 230);
      over += note(TOP2, 'streaming: each piece as it is written', 'violet', 0);
      if (at(1)) over += note(LMID, 'first words: about 1 s', 'mint', 1);
      if (at(2)) over += note(RM, 'done: about 8 s, as before', 'sand', 2);
      if (at(3)) { over += note(BL, 'same tokens, same bill', 'violet', 3); over += note(BR, 'thinking first: a later first word', 'sand', 3); }
      if (b < 3) trickle('am', 4);
    }
    if (s === 2) {
      over += note(TOP2, 'one open HTTP response, many events', 'violet', 0);
      if (at(1)) { over += note(LT, '1 · message_start', 'mint', 1); over += note(LT2, '2 · block: start, deltas, stop', 'mint', 1); }
      if (at(2)) { over += note(RT3, '3 · message_delta: stop_reason, usage', 'mint', 2); over += note(RT4, '4 · message_stop', 'mint', 2); }
      if (at(3)) { over += note(BL, 'ping or error: anywhere', 'sand', 3); over += note(BR, 'an unknown type? skip it', 'ink', 3); }
      trickle('am', b === 3 ? 2 : 4);
      if (now(3)) go('am', 'g', 'ping', { back: true, duration: 900, delay: 300 });
    }
    if (s === 3) {
      over += note(CR, 'text_stream, then get_final_message()', 'violet', 0);
      if (at(1)) over += note(OR, 'branch on event.type', 'violet', 1);
      if (at(2)) over += note(OL, 'delta.content, usage last', 'violet', 2);
      if (at(3)) over += note(CL, 'print(text, end="", flush=True)', 'ink', 3);
      if (now(0)) trickle('am', 3);
      if (now(1)) trickle('ap', 3);
      if (now(2)) trickle('ao', 3);
    }
    if (s === 4) {
      over += say(BOT_SAY, b < 1 ? ANSWER[0] : ANSWER[1], 'bot', 'bl', b < 1 ? 0 : 1, 230);
      over += note(QL, 'HTTP 200: the stream starts', 'mint', 0);
      if (at(1)) over += note(BL2, 'error event: overloaded_error', 'danger', 1);
      if (at(2)) over += note(BR2, 'SDK retries never start', 'danger', 2);
      if (at(3)) over += note(QR, 'APIStatusError, status_code 200', 'ink', 3);
      if (now(0)) trickle('am', 3);
      if (now(1)) { trickle('am', 2); go('am', 'x', 'poison', { back: true, duration: 1000, delay: 900 }); }
    }
    if (s === 5) {
      if (at(1)) over += say(BOT_SAY, ANSWER[1] + ' ... (cut off)', 'bot', 'bl', 1, 230);
      over += note(ML, 'nothing shown yet: retry', 'mint', 0);
      if (at(1)) over += note(ML2, 'text shown: mark it as cut off', 'sand', 1);
      if (at(2)) over += note(MR, 'to continue: a new user message, no prefill', 'violet', 2);
      if (at(3)) over += note(MR2, 'saved after the final event', 'mint', 3);
      if (now(0)) go('am', 'q', 'req', { duration: 1100 });
      if (now(2)) { go('am', 'q', 'req', { duration: 1100 }); trickle('am', 3); }
      if (now(3)) go('ah', 'w', 'write', { duration: 1100 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your code in the middle of an isometric floor. Sam, a customer, stands to the upper left and Claude sits to the upper right. An hourglass waits beside your code in the blocking step. In the loops step, OpenAI sits to the lower right and Ollama to the lower left. In the recovery step, the history list lies to the lower right.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var sees = s === 0 ? (b === 0 ? ['Nothing yet', 'warn'] : b === 1 ? ['A blank screen', 'bad'] : ['Everything, all at once', 'warn'])
      : s === 1 ? (b === 0 ? ['The first words', 'good'] : ['Words as the model writes', 'good'])
      : s === 4 ? (b === 0 ? ['Words as they arrive', 'good'] : ['Half an answer', 'warn'])
      : s === 5 ? (b === 0 ? ['Nothing yet, so retry', 'good'] : b === 1 ? ['Half an answer, marked cut off', 'warn'] : ['The rest, continued', 'good'])
      : ['Words as they arrive', 'good'];
    var first = s === 0 ? (b === 0 ? ['Not known yet', 'warn'] : ['About 8 s', 'bad']) : s === 1 && b === 3 ? ['Later on a thinking model', 'warn'] : ['About 1 s', 'good'];
    var done = s === 0 ? (b < 2 ? ['No', 'warn'] : ['Yes, at about 8 s', 'good'])
      : s === 1 || s === 2 ? (b < 2 ? ['Not yet', 'warn'] : ['Yes, at message_stop', 'good'])
      : s === 3 ? ['Yes, after the loop', 'good'] : s === 4 ? (b === 0 ? ['Not yet', 'warn'] : ['No: it broke', 'bad'])
      : (b < 3 ? ['Not yet', 'warn'] : ['Yes: the final event came', 'good']);
    return [['What does Sam see?', sees[0], sees[1]], ['How long until the first word?', first[0], first[1]], ['Is the reply complete?', done[0], done[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w03d3', title: 'Streaming', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['reply piece', '#9fd28f'], ['whole reply', '#e8834d', 1], ['error event', '#e5534b', 1], ['history write', '#5d5466', 1]],
    viewBox: [-440, -205, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

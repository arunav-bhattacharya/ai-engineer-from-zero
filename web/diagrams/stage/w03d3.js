/* w03d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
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

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w03d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.751, "beats": [{"t": 0.5, "d": 6.847, "text": "Sam asks how idempotency keys work. Your code makes a blocking call, and waits for the whole reply."}, {"t": 8.097, "d": 7.128, "text": "The model writes about 400 tokens, at about 50 a second. For about 8 seconds, Sam sees a blank screen."}, {"t": 15.975, "d": 2.237, "text": "Then the whole answer arrives at once."}, {"t": 18.962, "d": 5.489, "text": "\"Is it frozen?\" Nothing froze. The model was busy the whole time."}], "rule": ["warn", "The trap", "A blocking call shows nothing until the last token."]}, {"dur": 23.147, "beats": [{"t": 0.5, "d": 3.413, "text": "With streaming, the provider sends each piece as soon as the model writes it."}, {"t": 4.663, "d": 5.104, "text": "The first words show up after about a second. That wait is the time to first token."}, {"t": 10.517, "d": 5.381, "text": "The rest fills in as the model writes. The total time stays about 8 seconds."}, {"t": 16.648, "d": 5.199, "text": "You pay for the same tokens. And a model that thinks first shows its first word later."}], "rule": ["next", "Rule", "Streaming cuts the wait for the first word. The total time and the bill stay the same."]}, {"dur": 31.558, "beats": [{"t": 0.5, "d": 8.547, "text": "On the wire, one HTTP response stays open, and the server sends many small events down it. These are server-sent events."}, {"t": 9.797, "d": 7.673, "text": "A Claude stream starts with message_start. Then each content block sends a start, its deltas, and a stop."}, {"t": 18.22, "d": 6.027, "text": "message_delta carries the stop reason and the usage. message_stop closes the stream."}, {"t": 24.997, "d": 5.261, "text": "A ping or an error can show up anywhere. Skip any event type that you do not know."}], "rule": ["insight", "Key idea", "Skip event types that you do not know. New ones can appear."]}, {"dur": 28.23, "beats": [{"t": 0.5, "d": 6.226, "text": "On Claude, you loop over the text stream. After the loop, the final message holds the usage."}, {"t": 7.476, "d": 4.853, "text": "On OpenAI, you branch on the type of each event, and print the text deltas."}, {"t": 13.079, "d": 6.515, "text": "On Ollama, each chunk carries a small delta of content. The usage comes in a last chunk."}, {"t": 20.344, "d": 6.586, "text": "Print each piece with flush set to true. Without it, Python holds the text, and the blank screen comes back."}], "rule": ["tip", "Tip", "Without flush, Python holds the text, and the blank screen comes back."]}, {"dur": 27.555, "beats": [{"t": 0.5, "d": 6.054, "text": "Now a bad minute. The stream starts with HTTP 200, and text pieces flow to Sam."}, {"t": 7.304, "d": 3.798, "text": "Halfway through, an error event arrives: overloaded_error."}, {"t": 11.853, "d": 7.716, "text": "The SDK retries watch only the HTTP status. That status said success long ago, so they never start."}, {"t": 20.319, "d": 5.936, "text": "In Python, the error is an APIStatusError, with a status code of 200."}], "rule": ["next", "Rule", "A stream can fail after HTTP 200. Save the reply only after the final event."]}, {"dur": 27.065, "beats": [{"t": 0.5, "d": 5.552, "text": "So your code checks what Sam saw. If Sam saw nothing yet, it retries the whole call."}, {"t": 6.802, "d": 6.434, "text": "If Sam saw text, your code marks it as cut off. Then it restarts, or asks Claude to continue."}, {"t": 13.986, "d": 7.253, "text": "To continue, send a new user message with the text so far. Prefill fails on Claude 4.6 and later."}, {"t": 21.989, "d": 3.776, "text": "Your code saves the reply to history only after the final event."}], "rule": ["tip", "Analogy", "A fax shows the page at the end. A phone call starts at once, and a dropped call has no resume."]}]} };
  window.LESSON_STAGE = keep;
})();

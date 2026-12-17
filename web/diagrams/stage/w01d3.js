/* w01d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d3 · Your first local LLM call: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The hub has the shape of w01d2: You -(-V, 10 cells)-> Your script, Your script -(U, 10)-> Ollama (the local model).
   The long document feeds the script along U (10 cells). The hosted API of w03d1 sits on the script's -V line (10 cells).
   Each object shows only in the steps that need it. Notes are pills in two columns at x -262 and 262: the left one on
   the top rows (the speech takes the top right), the right one under the speech. With an odd count the extra note goes
   on the side with fewer objects.
   Each step is a run of beats (content/w01d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(-84, -14), you: G.person(56, -84), llm: G.model(56, 56),
    docs: G.docs(-224, -84), host: G.server(-224, 56, 40)
  };
  var YOU_SAY = { x: 188, y: -162 }, BOT_SAY = { x: 224, y: -114 };  // the long reply clears your head
  var COL = 262, SC = [-40, -10, 20, 50], LEFT = -262, ROWS = [-160, -132, -104, -76];
  var NAMES = { app: 'Your script', you: 'You', llm: 'Ollama · qwen3.5:4b', docs: 'Long document', host: 'Hosted API (later)' };
  var STEPS = [
    { t: 'Only the base URL says where the model lives', short: 'Four checks', sec: 0 },
    { t: 'Four checks before the first call', short: 'One call', sec: 1 },
    { t: 'One call gives one reply and two numbers', short: 'No memory', sec: 2 },
    { t: 'The model forgets between calls', short: 'The 4k trap', sec: 3 },
    { t: 'A long prompt loses its start in silence', short: 'Raise the limit', sec: 4 },
    { t: 'Raise the limit, then check it', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var BASE = ['app', 'you', 'llm'];
  var SHOW = [BASE, BASE, BASE, BASE, BASE.concat(['docs']), BASE.concat(['docs'])];
  var HI = [[['app'], ['app', 'llm'], ['llm'], ['app']], [['you'], ['llm'], ['llm'], ['llm']], [['app'], ['llm'], ['app'], ['llm']],
    [['you'], ['llm'], ['app'], ['you']], [['docs'], ['llm'], ['llm'], ['llm']], [['llm'], ['docs', 'llm'], ['llm'], ['you']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var host = s === 0 && at(3); if (host) show.host = true;
    var L = {
      ya: D.Connect(O.you, O.app, { id: 'ya', heads: 'both', variant: 'dashed' }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: 'dashed', busy: (s === 2 && b === 1) || (s === 5 && b === 1) })
    };
    if (host) L.ah = D.Connect(O.app, O.host, { id: 'ah', heads: 'end', variant: 'off' });
    if (show.docs) L.da = D.Connect(O.docs, O.app, { id: 'da' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var cut = s === 4 && b >= 2;
    var ents = (show.docs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 3, highlight: hi.docs }) : '') +
      (host ? '<g opacity=".45">' + D.Server({ x: O.host.x, y: O.host.y, units: 2, mat: 'blue' }) + '</g>' : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: cut ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.you.x, y: O.you.y, role: 'engineer', face: 'left', highlight: hi.you });
    var over = Object.keys(NAMES).map(function (k) {
      if (!show[k]) return '';
      var o = O[k]; return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 300, enter: now(k) }); };
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var col = function (i, text, tone, k) { return note(COL, SC[i], text, tone, k); };
    var left = function (i, text, tone, k) { return note(LEFT, ROWS[i], text, tone, k); };
    if (s === 0) {
      over += left(0, 'from openai import OpenAI', 'ink', 0);
      if (at(1)) over += left(1, 'base_url = localhost:11434/v1', 'violet', 1);
      if (at(2)) over += col(0, 'the GPU of your Mac · $0 a call', 'mint', 2);
      if (at(3)) over += col(1, 'Later: a new address and model name', 'sand', 3) + col(2, 'the code stays the same', 'sand', 3);
      if (now(1)) go('al', 'm', 'req');
      if (now(2)) go('al', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += left(0, 'four checks, in the Terminal', 'ink', -1);
      over += left(1, '1 · ollama --version → 0.40 or newer', at(1) ? 'mint' : 'violet', 0);
      if (at(1)) over += left(2, '2 · ollama ls → the exact model names', at(2) ? 'mint' : 'violet', 1);
      if (at(2)) over += col(0, '3 · /v1/models → the same list', at(3) ? 'mint' : 'violet', 2) + col(2, 'Connection refused = the app is not running', 'danger', 2);
      if (at(3)) over += col(1, '4 · ollama ps → 100% GPU', 'violet', 3);
      if (now(0)) go('ya', 'v', 'req', { back: true, duration: 1100 });
      if (now(1) || now(2)) { go('ya', 'q', 'req', { duration: 900 }); go('al', 'q2', 'req', { duration: 900, delay: 900 }); go('al', 'r', 'back', { duration: 900, back: true, delay: 1800 }); }
      if (now(3)) go('al', 'p', 'msg', { duration: 1100 });
    }
    if (s === 2) {
      over += left(0, 'system: Answer in two sentences.', 'sand', 0) + left(1, 'user: What is a late fee?', 'sand', 0);
      if (at(1)) over += say(BOT_SAY, 'A late fee is a charge for a late payment.', 'bot', 1) + col(0, 'choices[0].message.content', 'violet', 1);
      if (at(2)) over += col(1, 'usage: 31 in · 58 out (example)', 'sand', 2);
      if (at(3)) over += left(2, 'reasoning_effort="none" → a direct answer', 'mint', 3);
      if (now(0)) go('al', 'm', 'msg');
      if (now(1)) go('al', 'a', 'back', { back: true });
      if (now(3)) { go('al', 'm2', 'msg', { duration: 900 }); go('al', 'a2', 'back', { duration: 700, back: true, delay: 900 }); }
    }
    if (s === 3) {
      if (now(0)) over += say(YOU_SAY, 'What is a late fee?', 'ask', 0) + say(BOT_SAY, 'A late fee is a charge for a late payment.', 'bot', 0);
      if (now(1)) over += say(YOU_SAY, 'Make it shorter.', 'ask', 1) + say(BOT_SAY, 'Shorter than what?', 'bad', 1);
      if (at(1)) over += col(0, 'sent 1 message: no history', 'danger', 1);
      if (at(2)) over += left(0, 'system: Answer in two sentences.', 'sand', 2) + left(1, 'user: What is a late fee?', 'sand', 2) +
        left(2, 'assistant: the first answer', 'sand', 2) + left(3, 'user: Make it shorter.', 'mint', 2) + col(1, 'sent 4 messages: the whole chat', 'violet', 2);
      if (at(3)) over += say(YOU_SAY, 'Make it shorter.', 'ask', -1) + say(BOT_SAY, 'A fee for a late payment.', 'good', 3) + col(2, 'the input tokens grew', 'sand', 3);
      if (now(0)) { go('ya', 'q', 'req', { duration: 900 }); go('al', 'q2', 'req', { duration: 900, delay: 900 }); go('al', 'a', 'back', { duration: 900, back: true, delay: 1800 }); }
      if (now(1)) { go('ya', 'q', 'req', { duration: 900 }); go('al', 'q2', 'req', { duration: 900, delay: 900 }); }
      if (now(2)) go('al', 'h', 'msg', { duration: 1400 });
      if (now(3)) { go('al', 'a', 'back', { duration: 900, back: true }); go('ya', 'a2', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 4 || s === 5) {
      var lost = s === 4 && at(2);
      over += left(0, lost ? 'Rule 0: BLUE-7 · dropped' : 'Rule 0: … BLUE-7', lost ? 'danger' : 'mint', s === 4 ? (lost ? 2 : 0) : -1);
      over += left(1, 'sent: about 7,000 tokens (rough)', 'sand', s === 4 ? 0 : -1);
      if (s === 4) {
        if (at(1)) over += col(0, 'llamacpp runner · context: 4,096 tokens', 'violet', 1);
        if (at(2)) over += col(1, 'no error, no warning', 'danger', 2);
        if (at(3)) over += say(BOT_SAY, 'A sure answer, without BLUE-7.', 'bad', 3);
        if (now(0)) go('da', 'd', 'write');
        if (now(1)) go('al', 'd2', 'write', { duration: 1500 });
        if (now(3)) go('al', 'a', 'back', { back: true });
      } else {
        over += col(0, 'context length: 32k (the Ollama app slider)', 'mint', 0);
        if (at(1)) over += col(1, 'read: the whole prompt', 'mint', 1);
        if (at(2)) over += say(BOT_SAY, 'BLUE-7', 'good', 2);
        if (at(3)) over += col(2, 'ollama ps · CONTEXT 32768', 'violet', 3);
        if (now(1)) { go('da', 'd', 'write', { duration: 1000 }); go('al', 'd2', 'write', { duration: 1200, delay: 1000 }); }
        if (now(2)) go('al', 'a', 'back', { back: true });
      }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your Python script on an isometric floor. You run it, and it calls Ollama, which runs a small model on your Mac. Pills show the four checks, one reply and its token counts, the chat history that your code sends again, and the 4k context limit that cuts a long document.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var where = s === 0 ? (b < 1 ? ['Not chosen yet', 'warn'] : b < 3 ? ['On your Mac (Ollama)', 'good'] : ['Your Mac now, a hosted API later', 'good'])
      : s === 1 ? (b < 3 ? ['On your Mac, if the checks pass', 'warn'] : ['100% on the GPU', 'good']) : ['On your Mac (Ollama)', 'good'];
    var cost = s === 0 ? (b < 2 ? ['No call yet', 'warn'] : ['Nothing: $0', 'good']) : s === 1 ? ['Nothing: $0', 'good']
      : s === 2 ? (b < 2 ? ['Tokens in and tokens out', 'warn'] : ['31 in, 58 out (example)', 'good'])
      : s === 3 ? (b < 2 ? ['1 message sent', 'warn'] : ['4 messages: more input tokens', 'warn'])
      : s === 4 ? (b < 1 ? ['About 7,000 tokens sent', 'warn'] : ['About 2,050 tokens read', 'bad']) : (b < 1 ? ['Context: 32k', 'good'] : ['The whole prompt read', 'good']);
    var trust = s === 0 ? ['No call yet', 'warn'] : s === 1 ? (b < 3 ? ['Check first', 'warn'] : ['Ready for a call', 'good'])
      : s === 2 ? (b < 1 ? ['No reply yet', 'warn'] : ['A reply in choices[0]', 'good'])
      : s === 3 ? [['A good first answer', 'good'], ['Shorter than what?', 'bad'], ['The history goes again', 'warn'], ['The short answer works', 'good']][b]
      : s === 4 ? (b < 2 ? ['Not yet', 'warn'] : b < 3 ? ['The fact is gone', 'bad'] : ['Sure, and wrong', 'bad'])
      : (b < 2 ? ['Run the check again', 'warn'] : ['Right: BLUE-7', 'good']);
    return [['Where does the model run?', where[0], where[1]], ['What does a call cost?', cost[0], cost[1]], ['Can you trust the answer?', trust[0], trust[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d3', title: 'Calling a model from code', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['messages', '#efb041', 1], ['document text', '#5d5466', 1]],
    viewBox: [-440, -216, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.353, "beats": [{"t": 0.5, "d": 4.246, "text": "Your Python script uses the openai client, the same one that talks to OpenAI."}, {"t": 5.496, "d": 4.017, "text": "The base URL points the client at Ollama, on your own Mac."}, {"t": 10.263, "d": 5.156, "text": "Ollama runs the model on the GPU of your Mac. Each call costs nothing."}, {"t": 16.169, "d": 6.884, "text": "In Setup and first API call, you change only the address and the model name. The code stays the same."}], "rule": ["tip", "Analogy", "Postgres in a local container: the same driver, a different connection string."]}, {"dur": 27.241, "beats": [{"t": 0.5, "d": 5.247, "text": "Before the first call, check four things. First, ask Ollama for its version."}, {"t": 6.497, "d": 5.423, "text": "Then list the models. The name in your code must match this list exactly."}, {"t": 12.67, "d": 5.92, "text": "Then ask the server for its model list. Connection refused means that the app is not running."}, {"t": 19.341, "d": 6.6, "text": "After a call, ollama ps shows the loaded model. It must run 100% on the GPU."}], "rule": ["warn", "The trap", "The model name in your code must match ollama ls exactly."]}, {"dur": 26.212, "beats": [{"t": 0.5, "d": 4.181, "text": "Your script sends two messages: the system rules and the user question."}, {"t": 5.431, "d": 4.657, "text": "The model writes the reply. Your code reads it from the first choice."}, {"t": 10.838, "d": 6.933, "text": "The usage holds two numbers: input tokens and output tokens. A paid API bills you for both."}, {"t": 18.521, "d": 6.391, "text": "The model thinks first by default. One setting asks for a direct answer, and the reply comes back fast."}], "rule": ["insight", "Key idea", "Watch the token counts on every call. They are your bill and your latency."]}, {"dur": 21.016, "beats": [{"t": 0.5, "d": 3.963, "text": "You ask: what is a late fee? The model answers."}, {"t": 5.213, "d": 5.018, "text": "Then you send only: make it shorter. The model has no idea what it means."}, {"t": 10.982, "d": 3.233, "text": "Now your code sends the whole chat again: four messages."}, {"t": 14.964, "d": 4.752, "text": "The short answer works. Notice the cost: the input tokens grew."}], "rule": ["next", "Rule", "The model remembers nothing. Your code keeps the history and sends it every time."]}, {"dur": 26.756, "beats": [{"t": 0.5, "d": 6.026, "text": "Now your app sends a long document. One fact, BLUE-7, sits at the top."}, {"t": 7.276, "d": 7.703, "text": "Here, the model runs on the llamacpp runner. Its context holds 4,096 tokens."}, {"t": 15.729, "d": 5.202, "text": "Ollama drops the start of the text, with no error. The fact is gone."}, {"t": 21.681, "d": 3.775, "text": "The model answers from what is left, and it sounds just as sure."}], "rule": ["warn", "The trap", "A cut prompt gives an answer that sounds just as sure."]}, {"dur": 20.073, "beats": [{"t": 0.5, "d": 5.844, "text": "Now raise the context length to 32k, with the slider in the Ollama app."}, {"t": 7.094, "d": 4.471, "text": "Run the check again. This time, the model reads the whole prompt."}, {"t": 12.315, "d": 2.225, "text": "The answer is right: BLUE-7."}, {"t": 15.29, "d": 3.482, "text": "Then read the CONTEXT column in ollama ps, to be sure."}], "rule": ["next", "Rule", "Check the context size before you trust an answer about long text."]}]} };
  window.LESSON_STAGE = keep;
})();

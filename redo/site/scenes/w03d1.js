/* w03d1 · Setup and first API call: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub at (0, 0). Ollama, the local model, is 12 cells along -V (down-left): it answers in each step.
   Claude is 12 cells along V (up-right) and OpenAI 12 cells along U (down-right): the two paid providers, dim in the
   steps that use only the local model. Your key (optional) is 12 cells along -U (up-left), dim until the last step.
   In the trap step, the SDK check (a Gate) stands 6 cells along V, between your code and Claude.
   Each step is a run of beats (content/w03d1.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(0, 0), claude: G.model(168, -84), openai: G.model(168, 84), ollama: G.model(-168, 84),
    key: G.dot(-168, -84, 34), gate: G.gate(84, -42)
  };
  // free cells for notes and bubbles (checked against every object's outline). Side notes go in two columns at
  // x -300 and 300, in pairs on one row: the top row (-152, or -158 under the raised Claude name in the trap step)
  // or the middle row (36, between the Keychain name and the two lower models).
  var TOP = { x: 0, y: -152 }, TOP2 = { x: 0, y: -118 }, ASK = { x: 0, y: -160 }, BOT = { x: 0, y: 112 }, BOT_SAY = { x: 300, y: -150 },
    TL = { x: -300, y: -152 }, TR = { x: 300, y: -152 }, TL4 = { x: -300, y: -158 }, TR4 = { x: 300, y: -158 }, ML = { x: -300, y: 36 }, MR = { x: 300, y: 36 },
    CLN = { x: 300, y: -120 }, CLT = { x: 168, y: -128 };
  var NAMES = { app: 'Your code', claude: 'Claude (paid)', openai: 'OpenAI (paid)', ollama: 'Ollama (local)', key: 'Your key (optional)', gate: 'SDK check' };
  var STEPS = [
    { t: 'A model call is one web request', short: 'The helper', sec: 0 },
    { t: 'One helper calls each provider', short: 'The reply', sec: 1 },
    { t: 'The reply is a list of blocks', short: 'Thinking', sec: 2 },
    { t: 'Thinking and the answer share one cap', short: 'The trap', sec: 3 },
    { t: 'Old tutorial code fails on Claude', short: 'A key', sec: 4 },
    { t: 'A paid API is your choice', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat (ao = code to Ollama, ac = code to Claude, ap = code to OpenAI, ka = key to code, ag = code to the SDK check)
  var HOT = [[['ao'], ['ao'], ['ao'], []], [[], ['ao'], ['ap', 'ao'], ['ac']], [['ao'], [], [], []],
    [['ao'], [], ['ao'], ['ao']], [['ag'], [], ['ag'], ['ao']], [['ao'], [], ['ka'], ['ac']]];
  var HI = [[['app'], ['app'], ['ollama'], ['app']], [['app'], ['ollama'], ['ollama', 'openai'], ['claude']], [['ollama'], ['app'], ['app'], ['app']],
    [['ollama'], ['app'], ['ollama'], ['ollama']], [['app'], ['claude'], ['gate'], ['ollama']], [['ollama'], ['claude'], ['key'], ['claude']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var guard = s === 4, local = s === 0 || s === 2 || s === 3, keyOn = s >= 5;  // local: a step that uses only the local model
    var v = function (id) {
      if (hot.indexOf(id) >= 0) return 'solid';
      if (local && (id === 'ap' || id === 'ac')) return 'off';
      if (!keyOn && id === 'ka') return 'off';
      return 'dashed';
    };
    var L = {
      ka: D.Connect(O.key, O.app, { id: 'ka', variant: v('ka') }),
      ap: D.Connect(O.app, O.openai, { id: 'ap', heads: 'both', variant: v('ap') }),
      ao: D.Connect(O.app, O.ollama, { id: 'ao', heads: 'both', variant: v('ao') })
    };
    if (guard) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gc = D.Connect(O.gate, O.claude, { id: 'gc', variant: 'dashed' });
    } else L.ac = D.Connect(O.app, O.claude, { id: 'ac', heads: 'both', variant: v('ac') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var dimKey = !keyOn, ents =
      (dimKey ? '<g opacity=".35">' : '') + D.Cylinder({ x: O.key.x, y: O.key.y, mat: 'yellow', icon: 'lock' }) + (dimKey ? '</g>' : '') +
      D.Model({ x: O.ollama.x, y: O.ollama.y, mat: 'green', highlight: hi.ollama, glow: hi.ollama }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate }) : '') +
      D.Model({ x: O.claude.x, y: O.claude.y, highlight: hi.claude, glow: hi.claude, dim: local }) +
      D.Model({ x: O.openai.x, y: O.openai.y, highlight: hi.openai, glow: hi.openai, dim: local });
    var names = Object.assign({}, NAMES, s === 1 ? { app: 'llm.py · chat()' } : {});
    var over = Object.keys(names).map(function (k) {
      if (k === 'gate' && !guard) return '';
      var o = O[k], y = G.under(o), x = o.x;
      if (guard && k === 'claude') y = o.y - 44;
      if (k === 'gate') { x = 56; y = -80; }
      if (k === 'key') y += 16;  // the vault is drawn taller than its round outline: the name clears its base
      var p = P({ x: x, y: y, text: names[k], tone: hi[k] ? 'mint' : 'plain' });
      return ((k === 'key' && dimKey) || (local && (k === 'openai' || k === 'claude'))) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k, max) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: max || 260, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var ask = function (link, o) { o = o || {}; go(link, 'q', 'req', { duration: 1100 }); go(link, 'a', 'back', { duration: 1100, back: true, delay: 1100 }); };
    if (s === 0) {
      over += say(ASK, 'Write a one-line bill reminder.', 'ask', 'bl', 0);
      if (at(1)) over += note(TOP2, 'model · messages', 'violet', 1);
      if (at(2)) over += note(ML, 'text · stop reason · tokens', 'mint', 2);
      if (at(3)) over += note(MR, '19 tokens in · 17 tokens out', 'sand', 3);
      if (now(0)) go('ao', 'q', 'req');
      if (now(1)) go('ao', 'q', 'req', { duration: 1500 });
      if (now(2)) go('ao', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += note(TOP, 'each script calls chat()', 'violet', 0);
      if (at(1)) over += note(TOP2, 'LLM_PROVIDER=ollama (default)', 'ink', 1);
      if (at(2)) over += note(BOT, 'one format: Chat Completions', 'sand', 2);
      if (at(3)) over += note(CLT, 'Claude: Messages API', 'sand', 3);
      if (now(1)) ask('ao');
      if (now(2)) { go('ap', 'm', 'msg', { duration: 1200 }); go('ao', 'm2', 'msg', { duration: 1200 }); }
      if (now(3)) ask('ac');
    }
    if (s === 2) {
      over += note(TOP, 'Claude SDK · localhost:11434', 'violet', 0);
      if (at(1)) over += note(TOP2, "block types: ['text']", 'mint', 1);
      if (at(2)) over += note(ML, 'stop_reason: end_turn', 'mint', 2);
      if (at(3)) over += note(MR, '25 tokens in · 37 tokens out', 'sand', 3);
      if (now(0)) ask('ao');
    }
    if (s === 3) {
      over += note(ML, 'block 1: thinking', 'sand', 0);
      if (at(1)) over += note(MR, 'max_tokens: 60', 'violet', 1);
      if (at(2)) over += note(TOP, 'thinking: 60 of 60 · answer: 0', 'danger', 2);
      if (at(3)) over += note(TOP2, 'thinking off: answer in 36 tokens', 'mint', 3);
      if (now(0)) go('ao', 'r', 'back', { duration: 1100, back: true });
      if (now(2)) { go('ao', 'q', 'req', { duration: 1000 }); go('ao', 'x', 'poison', { duration: 1100, back: true, delay: 1000 }); }
      if (now(3)) ask('ao');
    }
    if (s === 4) {
      over += note(TOP, 'temperature=0.7', 'violet', 0);
      if (at(1)) { over += note(TL4, 'API version 2026-10-21', 'sand', 1); over += note(TR4, 'no temperature · top_p · top_k', 'danger', 1); }
      if (at(2)) over += note(TOP2, 'TypeError: no request leaves', 'danger', 2);
      if (at(3)) { over += note(ML, 'Ollama: temperature works', 'mint', 3); over += note(MR, 'Claude: tone in the prompt', 'mint', 3); }
      if (now(0)) go('ag', 'q', 'req', { duration: 1000 });
      if (now(2)) go('ag', 'x', 'poison', { duration: 1100 });
      if (now(3)) ask('ao');
    }
    if (s === 5) {
      over += note(TOP, 'each lab: the local model, no key', 'mint', 0);
      if (at(1)) over += note(TR, 'set a spend limit first', 'danger', 1);
      if (at(2)) over += note(TL, 'hidden input · one session', 'violet', 2);
      if (at(3)) over += note(TOP2, 'no file · no log · no screen', 'mint', 3);
      if (now(0)) ask('ao');
      if (now(2)) go('ka', 'k', 'mine', { duration: 1500 });
      if (now(3)) ask('ac');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your code in the middle of an isometric floor. Ollama, the local model, is to the lower left and answers each call. Claude and OpenAI are paid providers to the right. Your key, which is optional, is to the upper left. In the step about old tutorial code, an SDK check stands between your code and Claude.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var L = ['The local model', 'good'];
    var who = s === 1 ? (b < 2 ? ['The local model, by default', 'good'] : b === 2 ? ['Ollama or OpenAI', 'good'] : ['Claude, if you pick it', 'good'])
      : s === 4 ? (b < 2 ? ['Claude, in the old code', 'warn'] : b === 2 ? ['Nobody: the SDK refused', 'bad'] : L)
      : s === 5 ? (b < 3 ? L : ['Claude, with your key', 'good']) : L;
    var key = s === 5 && b >= 2 ? ['Yes: in memory only', 'warn'] : s === 5 && b === 1 ? ['Only for a paid API', 'warn'] : ['No', 'good'];
    var back = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['Text, 17 tokens', 'good'])
      : s === 1 ? ['The answer text from chat()', 'good']
      : s === 2 ? (b === 0 ? ['A list of blocks', 'good'] : ['One text block, end_turn', 'good'])
      : s === 3 ? (b < 2 ? ['A thinking block first', 'warn'] : b === 2 ? ['No answer: the cap ran out', 'bad'] : ['An answer, 36 tokens', 'good'])
      : s === 4 ? (b < 2 ? ['Nothing yet', 'warn'] : b === 2 ? ['A TypeError', 'bad'] : ['Text from the local model', 'good'])
      : ['Text, in content blocks', 'good'];
    return [['Who answers?', who[0], who[1]], ['Is a key needed?', key[0], key[1]], ['What comes back?', back[0], back[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w03d1', title: 'Setup and first API call', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['API key', '#b79ce6'], ['same format', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

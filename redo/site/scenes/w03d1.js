/* w03d1 · Setup and first API call: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub at (0, 0). Claude sits 12 cells along V (up-right), OpenAI 12 cells along U (down-right),
   Ollama 12 cells along -V (down-left), and the Keychain 12 cells along -U (up-left).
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
  var NAMES = { app: 'Your code', claude: 'Claude (paid)', openai: 'OpenAI (paid)', ollama: 'Ollama (your Mac)', key: 'Keychain', gate: 'SDK check' };
  var STEPS = [
    { t: 'A model call is one web request', short: 'Providers', sec: 0 },
    { t: 'Three providers, one format for two', short: 'The key', sec: 0 },
    { t: 'The key comes from the environment', short: 'The trap', sec: 2 },
    { t: 'Old tutorial code now fails', short: 'Helper', sec: 3 },
    { t: 'One helper picks the provider', short: 'The reply', sec: 4 },
    { t: 'Read the reply by block type', short: '', sec: 5 }
  ];
  var NB = [4, 3, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat (ac = code to Claude, ap = code to OpenAI, ao = code to Ollama, ka = Keychain to code)
  var HOT = [[['ac'], ['ac'], ['ac'], []], [['ao'], ['ac', 'ap'], ['ap', 'ao']], [[], ['ka'], ['ac'], []],
    [['ag'], [], ['ag'], ['ao']], [[], ['ao'], ['ac'], ['ac']], [['ac'], [], [], []]];
  var HI = [[['app'], ['claude'], ['claude'], ['app']], [['ollama'], ['claude', 'openai'], ['app']], [['key'], ['key'], ['app'], ['claude']],
    [['app'], ['claude'], ['gate'], ['ollama']], [['app'], ['ollama'], ['claude'], ['claude']], [['claude'], ['app'], ['app'], ['app']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var guard = s === 3, early = s === 0, keyOn = s >= 2;
    var pick = s === 4 ? (b >= 2 ? 'ac' : 'ao') : null;  // the provider that LLM_PROVIDER picks
    var v = function (id) {
      if (hot.indexOf(id) >= 0) return 'solid';
      if (early && (id === 'ap' || id === 'ao')) return 'off';
      if (!keyOn && id === 'ka') return 'off';
      if (pick && (id === 'ac' || id === 'ap' || id === 'ao')) return id === pick ? 'solid' : 'dashed';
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
      D.Model({ x: O.ollama.x, y: O.ollama.y, mat: 'green', highlight: hi.ollama, glow: hi.ollama, dim: early }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (guard ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'closed', highlight: hi.gate }) : '') +
      D.Model({ x: O.claude.x, y: O.claude.y, highlight: hi.claude, glow: hi.claude }) +
      D.Model({ x: O.openai.x, y: O.openai.y, highlight: hi.openai, glow: hi.openai, dim: early });
    var names = Object.assign({}, NAMES, s === 4 ? { app: 'llm.py · chat()' } : {});
    var over = Object.keys(names).map(function (k) {
      if (k === 'gate' && !guard) return '';
      var o = O[k], y = G.under(o), x = o.x;
      if (guard && k === 'claude') y = o.y - 44;
      if (k === 'gate') { x = 56; y = -80; }
      if (k === 'key') y += 16;  // the vault is drawn taller than its round outline: the name clears its base
      var p = P({ x: x, y: y, text: names[k], tone: hi[k] ? 'mint' : 'plain' });
      return ((k === 'key' && dimKey) || (early && (k === 'openai' || k === 'ollama'))) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, tail, k, max) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: tail, max: max || 260, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(ASK, 'Write a one-line bill reminder.', 'ask', 'bl', 0);
      if (at(1)) over += note(TOP2, 'model · max_tokens: 1024 · messages', 'violet', 1);
      if (at(2)) over += say(BOT_SAY, 'Reminder: your bill is due on the 20th.', 'good', 'bl', 2, 200);
      if (at(2)) over += note(ML, 'content · stop_reason · usage', 'mint', 2);
      if (at(3)) over += note(MR, '15 tokens in · 12 tokens out', 'sand', 3);
      if (now(0)) go('ac', 'q', 'req');
      if (now(1)) go('ac', 'q', 'req', { duration: 1500 });
      if (now(2)) go('ac', 'a', 'back', { back: true });
    }
    if (s === 1) {
      if (at(0)) over += note(ML, 'free · private · a bit slower', 'mint', 0);
      if (at(1)) { over += note(CLN, 'paid · SDK: anthropic', 'violet', 1); over += note(MR, 'paid · SDK: openai', 'violet', 1); }
      if (at(2)) over += note(TOP, 'the openai package talks to both', 'sand', 2);
      if (now(0)) { go('ao', 'q', 'req', { duration: 1100 }); go('ao', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
      if (now(1)) { go('ac', 'q', 'req', { duration: 1100 }); go('ap', 'q2', 'req', { duration: 1100 }); go('ac', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); go('ap', 'a2', 'back', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) { go('ap', 'm', 'msg', { duration: 1200 }); go('ao', 'm2', 'msg', { duration: 1200 }); }
    }
    if (s === 2) {
      over += note(TOP, 'API key: whoever holds it can spend', 'danger', 0);
      if (at(1)) over += note(TL, 'direnv exports ANTHROPIC_API_KEY', 'violet', 1);
      if (at(2)) over += note(TOP2, 'Anthropic() reads it · no key in code', 'mint', 2);
      if (at(3)) over += note(TR, 'spend limit: past it, HTTP 400', 'danger', 3);
      if (now(1)) go('ka', 'k', 'mine', { duration: 1500 });
      if (now(2)) { go('ac', 'q', 'req', { duration: 1100 }); go('ac', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 3) {
      over += note(TOP, 'temperature=0.7', 'violet', 0);
      if (at(1)) { over += note(TL4, 'API version 2026-10-21', 'sand', 1); over += note(TR4, 'no temperature · top_p · top_k', 'danger', 1); }
      if (at(2)) over += note(TOP2, 'TypeError: nothing left your Mac', 'danger', 2);
      if (at(3)) { over += note(ML, 'Ollama: temperature still works', 'mint', 3); over += note(MR, 'Claude: the tone goes in the prompt', 'mint', 3); }
      if (now(0)) go('ag', 'q', 'req', { duration: 1000 });
      if (now(2)) go('ag', 'x', 'poison', { duration: 1100 });
      if (now(3)) { go('ao', 'q', 'req', { duration: 1100 }); go('ao', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 4) {
      over += note(TOP, 'every script calls chat()', 'violet', 0);
      if (at(1)) over += note(TOP2, b >= 2 ? 'LLM_PROVIDER=claude' : 'LLM_PROVIDER=ollama (default)', 'ink', b >= 2 ? 2 : 1);
      if (at(3)) { over += note(CLT, 'Claude: its own branch', 'sand', 3); over += note(BOT, 'Ollama and OpenAI: one branch', 'sand', 3); }
      if (now(1)) { go('ao', 'q', 'req', { duration: 1100 }); go('ao', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) { go('ac', 'q', 'req', { duration: 1100 }); go('ac', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 5) {
      over += note(TL, 'block 1: thinking (no text)', 'sand', 0);
      over += note(TR, 'block 2: text', 'mint', 0);
      if (at(1)) { over += note(TOP, 'content[0].text breaks', 'danger', 1); over += note(TOP2, 'keep the blocks of type text', 'mint', 1); }
      if (at(2)) over += note(ML, 'stop_reason: end_turn', 'mint', 2);
      if (at(3)) over += note(MR, 'request id: req_011CXa1b2c3', 'ink', 3);
      if (now(0)) { go('ac', 'r', 'back', { duration: 1100, back: true }); go('ac', 'r2', 'back', { duration: 1100, back: true, delay: 600 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Your code in the middle of an isometric floor. Claude and OpenAI are paid providers to the right. Ollama runs on your Mac to the lower left, and the Keychain holds the API key to the upper left. In the trap step, an SDK check stands between your code and Claude.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var who = s === 0 ? ['Claude, a paid API', 'good'] : s === 1 ? (b === 0 ? ['Ollama, free on your Mac', 'good'] : b === 1 ? ['Claude or OpenAI, paid', 'good'] : ['Any of the three', 'good'])
      : s === 2 ? ['Claude, with your key', 'good'] : s === 3 ? (b < 2 ? ['Claude, maybe', 'warn'] : b === 2 ? ['Nobody: the SDK refused', 'bad'] : ['Ollama: it takes temperature', 'good'])
      : s === 4 ? (b >= 2 ? ['Claude: LLM_PROVIDER says so', 'good'] : ['Ollama, the free default', 'good']) : ['Claude', 'good'];
    var key = s < 2 ? ['Not shown yet', 'warn'] : s === 2 ? (b === 0 ? ['Not loaded yet', 'warn'] : ['In the environment', 'good']) : ['In the environment', 'good'];
    var back = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['Content blocks, 12 tokens', 'good']) : s === 3 ? (b < 2 ? ['Nothing yet', 'warn'] : b === 2 ? ['A TypeError', 'bad'] : ['Text from Ollama', 'good'])
      : s === 4 ? ['Plain text from chat()', 'good'] : s === 5 ? (b === 0 ? ['A thinking block first', 'warn'] : ['The text block, picked by type', 'good']) : ['Text, in content blocks', 'good'];
    return [['Who answers?', who[0], who[1]], ['Where is the key?', key[0], key[1]], ['What comes back?', back[0], back[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w03d1', title: 'Setup and first API call', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['API key', '#b79ce6'], ['same format', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

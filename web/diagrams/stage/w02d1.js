/* w02d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d1 · Tokens: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The chain zigzags along the axes: Customer -(U, 7 cells)-> Your app -(V, 16)-> Tokenizer -(U, 8)-> LLM.
   Training text sits on the U line into the tokenizer: Docs -(U, 7)-> Tokenizer (step 2 only).
   The card mask exists only in the last step, 8 cells along the app -> tokenizer V line, halfway.
   Each step is a run of beats (content/w02d1.tour.json): scene(step, beat) draws the moment a beat is spoken.
   Notes and token strips live in a column on the right; chat bubbles sit over the customer (person) and top right (bot). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    cust: G.person(-322, -7), app: G.app(-224, 42), gate: G.gate(-112, -14), tok: G.chunker(0, -70),
    llm: G.model(112, -14), docs: G.docs(-98, -119)
  };
  var CUST_SAY = { x: -190, y: -140 }, BOT_SAY = { x: 270, y: -150 }, BOT_SAY2 = { x: 270, y: -104 };
  var COL = [{ x: 280, y: -150 }, { x: 280, y: -112 }, { x: 280, y: -74 }, { x: 280, y: -36 }];
  var NAMES = { cust: 'Customer', app: 'Your app', gate: 'Card mask', tok: 'Tokenizer', llm: 'LLM', docs: 'Training text' };
  var STEPS = [
    { t: 'The model reads numbers, never words', short: 'Merges', sec: 0 },
    { t: 'A tokenizer learns its pieces from text', short: 'Languages', sec: 1 },
    { t: 'The same reply costs more in Bengali', short: 'Counting', sec: 2 },
    { t: 'Count with the model that you ship', short: 'Cost', sec: 3 },
    { t: 'Tokens are the meter', short: 'Card mask', sec: 4 },
    { t: 'A check in code masks the card number', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 3, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['at'], ['at'], ['tl'], ['tl', 'at']], [['dt'], ['dt'], [], []], [['tl', 'at'], [], [], []],
    [[], ['tl', 'at'], ['tl']], [['at', 'tl'], [], [], ['tl']], [['ca'], ['at'], ['tl'], ['ag', 'gt']]];
  var HI = [[['app'], ['tok'], ['llm'], ['tok']], [['docs'], ['tok'], ['tok'], []], [['llm'], ['tok'], ['tok'], ['tok']],
    [['app'], ['app'], ['tok']], [['app'], ['llm'], [], ['llm']], [['cust'], ['tok'], ['llm'], ['gate']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var mask = s === 5 && b >= 3, train = s === 1;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      tl: D.Connect(O.tok, O.llm, { id: 'tl', heads: 'both', variant: v('tl') })
    };
    if (mask) {
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gt = D.Connect(O.gate, O.tok, { id: 'gt', variant: v('gt') });
    } else L.at = D.Connect(O.app, O.tok, { id: 'at', heads: 'both', variant: v('at') });
    if (train) L.dt = D.Connect(O.docs, O.tok, { id: 'dt', variant: v('dt') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      (train ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 9, highlight: hi.docs }) : '') +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust, dim: s < 2 }) +
      D.Chunker({ x: O.tok.x, y: O.tok.y, highlight: hi.tok }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (mask ? D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi.gate, enter: b === 3 }) : '') +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'gate' && !mask) || (k === 'docs' && !train)) return '';
      var o = O[k], p = P({ x: o.x, y: G.under(o), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' });
      return (k === 'cust' && s < 2) ? '<g opacity=".35">' + p + '</g>' : p;
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, from, verdict, k) { return S({ x: where.x, y: where.y, text: text, from: from, verdict: verdict, tail: 'bl', max: 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var row = function (y, items, tone, k) { return items.map(function (t, i) { return note({ x: 200 + i * 82, y: y }, t, tone, k); }).join(''); };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += note(COL[0], 'text: Pay your bill', 'sand', 0);
      if (at(1)) over += row(-112, ['"Pay"', '" your"', '" bill"'], 'plain', 1);
      if (at(2)) over += row(-74, ['19197', '701', '4121'], 'violet', 2);
      if (at(2)) over += note({ x: 282, y: -36 }, 'IDs made up for this example', 'ink', 2);
      if (now(0)) go('at', 'q', 'req');
      if (now(1)) go('at', 'q', 'req', { duration: 900, delay: 0 });
      if (now(2)) go('tl', 'i', 'mine');
      if (now(3)) { go('tl', 'r', 'mine', { duration: 1100, back: true }); go('at', 'r2', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    if (s === 1) {
      if (at(1)) over += note(COL[0], 'start: 256 byte values', 'sand', 1);
      if (at(2)) over += note(COL[1], '(a, a) seen 4 times: new token 256', 'violet', 2);
      if (at(2)) over += note(COL[2], 'repeat: tens of thousands of merges', 'violet', 2);
      if (at(3)) over += note(COL[3], 'GPT-2: 50,257 tokens', 'mint', 3);
      if (now(0)) go('dt', 'd', 'write', { duration: 1400 });
      if (now(1)) go('dt', 'd', 'write', { duration: 1200 });
    }
    if (s === 2) {
      over += say(BOT_SAY, 'Your bill is due on Friday.', 'bot', null, 0);
      over += say(BOT_SAY2, 'আপনার বিল শুক্রবার দিতে হবে।', 'bot', null, 0);
      if (at(1)) over += note(COL[2], 'older tokenizer: English 7 · Bengali 35', 'danger', 1);
      if (at(2)) over += note(COL[3], 'pieces learned from mostly English', 'sand', 2);
      if (at(3)) over += note({ x: 280, y: 2 }, 'newer tokenizer: Bengali 7', 'mint', 3);
      if (now(0)) { go('tl', 'a', 'back', { duration: 1000, back: true }); go('at', 'a2', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 3) {
      over += note(COL[0], 'rule of thumb: 4 characters per token', 'sand', 0);
      if (at(1)) over += note(COL[1], 'usage: tokens in · tokens out', 'mint', 1);
      if (at(2)) over += note(COL[2], '<|im_start|>user + your text', 'violet', 2);
      if (now(1)) { go('tl', 'u', 'back', { duration: 1100, back: true }); go('at', 'u2', 'back', { duration: 1100, back: true, delay: 1100 }); }
      if (now(2)) go('tl', 'm', 'mine', { duration: 1200 });
    }
    if (s === 4) {
      over += note(COL[0], 'in: 2,000 tokens · out: 300 tokens', 'sand', 0);
      if (at(1)) over += note(COL[1], '$0.002 + $0.0015 = $0.0035', 'violet', 1);
      if (at(2)) over += note(COL[2], '× 100,000 requests = $350 a day', 'mint', 2);
      if (at(3)) over += note(COL[3], 'output: 5 times the input price', 'ink', 3);
      if (now(0)) { go('at', 'q', 'req', { duration: 1000 }); go('tl', 'q2', 'mine', { duration: 1000, delay: 1000 }); }
      if (now(3)) go('tl', 'a', 'back', { duration: 1300, back: true });
    }
    if (s === 5) {
      over += say(CUST_SAY, 'My card is 4111 1111 1111 1111.', 'person', null, 0);
      if (at(1)) over += note(COL[0], 'card number: 12 tokens', 'sand', 1);
      if (at(1)) over += note(COL[1], 'digit math belongs in code', 'violet', 1);
      if (at(2) && !mask) over += note(COL[2], 'provider logs: the raw number', 'danger', 2);
      if (mask) over += note(COL[2], 'provider logs: a masked number', 'mint', 3);
      if (now(0)) go('ca', 'c', 'poison', { duration: 1100 });
      if (now(1)) go('at', 'c', 'poison', { duration: 1100 });
      if (now(2)) go('tl', 'c', 'poison', { duration: 1100 });
      if (now(3)) { go('ag', 'c', 'poison', { duration: 900 }); go('gt', 'm', 'back', { duration: 900, delay: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Tokens on an isometric floor. Your app sends text to a tokenizer, which splits it into tokens with ID numbers for the LLM. Training text feeds the tokenizer in step two. In the last step, a card mask stands between your app and the tokenizer.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var read = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : b < 2 ? ['3 pieces of text', 'warn'] : ['3 token IDs', 'good'])
      : s === 1 ? ['IDs from a fixed vocabulary', 'good']
      : s === 2 ? (b < 1 ? ['One reply, three languages', 'warn'] : b < 3 ? ['35 IDs for one Bengali reply', 'bad'] : ['7 IDs on a newer tokenizer', 'good'])
      : s === 3 ? (b < 2 ? ['Token IDs from your text', 'good'] : ['Token IDs, plus role markers', 'good'])
      : s === 4 ? ['2,000 IDs in, 300 out', 'good'] : (b < 3 ? ['A card number, as 12 tokens', 'bad'] : ['A masked card number', 'good']);
    var count = s === 0 ? (b < 1 ? ['Not split yet', 'warn'] : ['3 tokens for 3 words', 'good'])
      : s === 1 ? (b < 3 ? ['256 bytes to start', 'warn'] : ['50,257 in GPT-2', 'good'])
      : s === 2 ? (b < 1 ? ['Not counted yet', 'warn'] : b < 3 ? ['English 7, Bengali 35', 'bad'] : ['English 7, Bengali 7', 'good'])
      : s === 3 ? (b < 1 ? ['A rough guess', 'warn'] : ['From usage, on each call', 'good'])
      : s === 4 ? ['2,300 per request', 'good'] : ['12 for one card number', 'warn'];
    var cost = s === 0 ? ['A price per token', 'good'] : s === 1 ? ['Long pieces, fewer tokens', 'good']
      : s === 2 ? (b < 1 ? ['Not counted yet', 'warn'] : b < 3 ? ['Bengali: 5 times English', 'bad'] : ['About the same as English', 'good'])
      : s === 3 ? ['Counted by the shipped model', 'good']
      : s === 4 ? (b < 1 ? ['Not priced yet', 'warn'] : b < 2 ? ['$0.0035 a request', 'good'] : ['$350 a day', 'warn'])
      : (b < 3 ? ['A card number in logs', 'bad'] : ['No card number leaks', 'good']);
    return [['What does the model read?', read[0], read[1]], ['How many tokens?', count[0], count[1]], ['What does it cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d1', title: 'Tokens', level: 'Beginner',
    legend: [['text', '#f3b47f'], ['token IDs', '#b79ce6'], ['answer', '#9fd28f'], ['training text', '#5d5466', 1], ['card number', '#e5534b', 1]],
    viewBox: [-382, -178, 820, 310],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.209, "beats": [{"t": 0.5, "d": 3.075, "text": "Your app sends a short text to the model: Pay your bill."}, {"t": 4.325, "d": 4.738, "text": "First, the tokenizer splits the text into three pieces. Each piece is a token."}, {"t": 9.813, "d": 5.089, "text": "Then it swaps each token for its ID number. The model reads only these numbers."}, {"t": 15.652, "d": 4.257, "text": "The model writes back numbers, and the tokenizer turns them into text again."}], "rule": ["insight", "Key idea", "A model reads and writes token IDs, never letters or words."]}, {"dur": 28.647, "beats": [{"t": 0.5, "d": 4.708, "text": "Before the model trains, the tokenizer learns its pieces from a big pile of text."}, {"t": 5.958, "d": 5.935, "text": "It starts with the 256 byte values. Then it counts every pair of neighbors."}, {"t": 12.643, "d": 6.04, "text": "The most common pair becomes one new token. Then it counts again, tens of thousands of times."}, {"t": 19.434, "d": 7.913, "text": "GPT-2 ended with 50,257 tokens. Common words became one token, and rare words stay in pieces."}], "rule": ["tip", "Analogy", "A box of toy bricks: common shapes come as one big brick."]}, {"dur": 29.958, "beats": [{"t": 0.5, "d": 5.164, "text": "Now the bot sends one reply in three languages: your bill is due on Friday."}, {"t": 6.414, "d": 7.996, "text": "On an older OpenAI tokenizer, the Bengali reply takes 35 tokens. This is five times the English count."}, {"t": 15.159, "d": 5.646, "text": "The pieces came from mostly English text. So other scripts break into small pieces."}, {"t": 21.555, "d": 7.102, "text": "A newer tokenizer cuts the Bengali reply to 7 tokens. So measure each language, on each model."}], "rule": ["warn", "The trap", "The same meaning can cost several times more in another language."]}, {"dur": 19.281, "beats": [{"t": 0.5, "d": 5.703, "text": "A rule of thumb gives a rough size. For a budget, count with the model that you ship."}, {"t": 6.953, "d": 4.749, "text": "Each response from the model reports its usage: the tokens in, and the tokens out."}, {"t": 12.451, "d": 5.53, "text": "The count is a little higher than the text alone. The chat format adds a marker for each role."}], "rule": ["next", "Rule", "Compare token counts only when they come from the same tool."]}, {"dur": 23.35, "beats": [{"t": 0.5, "d": 5.114, "text": "One request sends 2,000 input tokens and gets back 300 output tokens."}, {"t": 6.364, "d": 4.001, "text": "At the example prices, that request costs $0.0035."}, {"t": 11.115, "d": 4.295, "text": "At 100,000 requests a day, the bill is $350 a day."}, {"t": 16.159, "d": 5.891, "text": "Output costs five times as much as input here. So a long reply moves the bill the most."}], "rule": ["insight", "Key idea", "Price, limits and speed are all counted in tokens."]}, {"dur": 23.03, "beats": [{"t": 0.5, "d": 2.729, "text": "Now a customer pastes a card number into the chat."}, {"t": 3.979, "d": 6.696, "text": "The tokenizer splits it into 12 tokens. The model never sees single digits, so digit math belongs in code."}, {"t": 11.425, "d": 5.527, "text": "An LLM token protects nothing. The raw card number still reaches the logs of the provider."}, {"t": 17.703, "d": 4.028, "text": "So a check in your code masks the card number before any model call."}], "rule": ["next", "Rule", "Mask card numbers before any model call."]}]} };
  window.LESSON_STAGE = keep;
})();

/* w01d2 · How an LLM writes text: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The chat hub has the shape of w01d5, 8 cells further left: Customer -(-V, 10 cells)-> App, App -(U, 10)-> LLM.
   The policy doc feeds the app along U (10 cells). Training runs along the bottom: Globe -(U, 12)-> Hourglass -(V, 6)-> LLM.
   The hosted server sits on the LLM's U line (8 cells). Each object shows only in the steps that need it.
   Tokens are pills in a row at the top left, facing the customer's bubble; the input text sits above the app. The other
   notes sit in two columns 265 px either side of the stage centre (x -25): x -290 and 240, on the rows 102 and 132
   (-54 and -26 in the batching step, 132 in the last step).
   Each step is a run of beats (content/w01d2.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(-84, -14), cust: G.person(56, -84), llm: G.model(56, 56),
    docs: G.docs(-224, -84), globe: G.globe(-196, 14), hour: G.hourglass(-28, 98), srv: G.server(168, 112, 40)
  };
  var CUST_SAY = { x: 188, y: -162 }, BOT_SAY = { x: 206, y: -114 }, BOT_SAY2 = { x: 206, y: -62 };
  var ROW1 = -140, ROW2 = -106, LX = -290, RX = 240;
  var NAMES = { app: 'Your app', cust: 'Customer', llm: 'LLM', docs: 'Fee policy', globe: 'Training text', hour: 'Training', srv: 'Hosted server' };
  var STEPS = [
    { t: 'The model never sees a word', short: 'The loop', sec: 0 },
    { t: 'Each pass adds one token', short: 'Stop', sec: 1 },
    { t: 'The loop stops at an end token or a cap', short: 'The pick', sec: 1 },
    { t: 'The pick adds the chance', short: 'Temperature 0', sec: 2 },
    { t: 'Temperature 0 still varies on a busy server', short: 'Weights', sec: 2 },
    { t: 'The knowledge is frozen in the weights', short: '', sec: 3 }
  ];
  var NB = [4, 4, 3, 4, 4, 4];  // beats per step, as in the tour script
  var SHOW = [['app', 'cust', 'llm'], ['app', 'cust', 'llm'], ['app', 'cust', 'llm'], ['app', 'cust', 'llm'], ['app', 'cust', 'llm', 'srv'],
    ['app', 'cust', 'llm', 'docs', 'globe', 'hour']];
  var HI = [[['app'], ['app'], ['llm'], []], [['llm'], ['llm'], ['llm'], ['app']], [['cust'], ['llm'], ['llm']],
    [['cust'], ['llm'], ['cust'], ['llm']], [['llm'], ['srv'], ['srv', 'llm'], []], [['hour'], ['llm'], ['docs', 'app'], ['cust']]];
  var TOKS = ['"Your"', '" late"', '" fee"', '" is"', '" $"', '"25"'], IDS = ['7120', '3389', '11307', '374', '400', '914'];
  var tokX = function (i) { return -392 + i * 66; };

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: 'dashed' }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: 'dashed', busy: (s === 1 && b === 1) || (s === 2 && b === 1) })
    };
    if (show.srv) L.ls = D.Connect(O.llm, O.srv, { id: 'ls', heads: 'none', busy: b >= 1 });
    if (show.docs) L.da = D.Connect(O.docs, O.app, { id: 'da', variant: at(2) ? 'solid' : 'off' });
    if (show.globe) { L.gh = D.Connect(O.globe, O.hour, { id: 'gh' }); L.hl = D.Connect(O.hour, O.llm, { id: 'hl', variant: at(1) ? 'off' : 'solid' }); }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = s === 5 && b === 1;
    var ents = (show.globe ? D.Globe({ x: O.globe.x, y: O.globe.y, highlight: hi.globe }) + D.Hourglass({ x: O.hour.x, y: O.hour.y, fill: b >= 1 ? 1 : 0.6, highlight: hi.hour }) : '') +
      (show.docs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 1, highlight: hi.docs, dim: !at(2) }) : '') +
      (show.srv ? D.Server({ x: O.srv.x, y: O.srv.y, units: 2, mat: 'blue', highlight: hi.srv }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if (!show[k]) return '';
      var o = O[k]; return P({ x: o.x, y: G.under(o) + (k === 'srv' ? -3 : k === 'hour' ? -4 : 0), text: k === 'llm' && s === 5 && b < 1 ? 'LLM (weights)' : NAMES[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var say = function (where, text, tone, k, who) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 300, enter: now(k), who: who }); };
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var row = function (words, y, tone, k, last) {  // a row of token pills; the last one can be new (mint)
      return words.map(function (w, i) { return note(tokX(i), y, w, last && i === words.length - 1 ? 'mint' : tone, k); }).join('');
    };
    if (s === 0) {
      over += note(-84, -74, 'Your late fee is $25', 'plain', 0);
      if (at(1)) over += note(-300, ROW1 - 30, 'tokenizer: text → tokens', 'ink', 1) + row(TOKS, ROW1, 'sand', 1);
      if (at(2)) over += row(IDS, ROW2, 'violet', 2) + note(LX, 132, 'the model sees: 7120 3389 11307 …', 'violet', 2);
      if (at(3)) over += note(RX, 132, 'bill and limits: counted in tokens', 'sand', 3);
      if (now(2)) go('al', 'm', 'msg');
    }
    if (s === 1 || s === 2) {
      var base = ['"Your"', '" bill"', '" is"', '" due"'];
      over += say(CUST_SAY, 'When is my bill due?', 'ask', -1);
      if (s === 1) {
        over += note(-300, ROW1 - 30, 'the text so far', 'ink', 0) + row(at(3) ? base.concat(['" on"']) : base, ROW1, 'sand', at(3) ? 3 : 0, at(3));
        if (at(1)) over += note(LX, 102, 'scores for all 100,000 tokens', 'violet', 1);
        if (at(2)) over += note(RX, 102, '" on" · 50%   " tomorrow" · 30%', 'mint', 2) + note(RX, 132, '" banana" · 0.01%', 'danger', 2) + note(LX, 132, 'made-up chances', 'sand', 2);
        if (now(0)) go('al', 'm', 'msg');
        if (now(3)) go('al', 'n', 'msg', { back: true });
      } else {
        over += note(-300, ROW1 - 30, 'the reply, one token per pass', 'ink', 0) + row(base.concat(['" on"', '" Friday"', '"."']), ROW1, 'sand', 0, true);
        if (at(1)) over += note(LX, 102, '6 tokens out = 6 passes', 'violet', 1);
        if (at(2)) over += note(LX, 132, 'stop: end token', 'mint', 2) + note(RX, 132, 'or stop: max_tokens cap', 'sand', 2);
        if (at(2)) over += say(BOT_SAY, 'Your bill is due on Friday.', 'bot', 2);
        if (now(0)) { go('al', 'a', 'msg', { duration: 900, back: true }); go('ca', 'a2', 'msg', { duration: 900, back: true, delay: 900 }); }
        if (now(1)) go('al', 'm', 'msg', { duration: 1100, back: true });
        if (now(2)) go('ca', 'a', 'back', { back: true });
      }
    }
    if (s === 3) {
      over += say(CUST_SAY, 'When is my bill due?', 'ask', 0);
      if (at(1)) over += note(LX, 102, 'same tokens, same scores', 'violet', 1) + note(RX, 102, '" on" · 60%   " tomorrow" · 30%', 'mint', 1);
      // the run labels make these bubbles taller: one row lower each, so the three do not touch
      if (at(2)) over += say({ x: BOT_SAY.x, y: -107 }, 'Your bill is due on Friday.', 'bot', 2, 'run 1') + say({ x: BOT_SAY2.x, y: -52 }, 'Your bill is due tomorrow.', 'bot', 2, 'run 2');
      if (at(3)) over += note(LX, 132, 'low temperature: 95% · 5%', 'sand', 3) + note(RX, 132, 'high temperature: 45% · 35%', 'sand', 3);
      if (now(0)) { go('ca', 'q', 'req', { duration: 1000 }); go('al', 'q2', 'req', { duration: 1000, delay: 1000 }); }
      if (now(2)) { go('al', 'a', 'back', { duration: 1000, back: true }); go('ca', 'a2', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += note(LX, -54, 'temperature 0: always the top token', 'violet', 0);
      if (at(1)) over += note(RX, -54, 'one batch: many users', 'sand', 1);
      if (at(2)) over += note(RX, -26, 'batch size shifts the math', 'danger', 2);
      if (at(3)) over += note(LX, -26, '1,000 runs at temperature 0 → 80 replies', 'ink', 3);
      over += say(CUST_SAY, 'When is my bill due?', 'ask', -1);
      if (now(0)) go('al', 'q', 'req');
      if (now(1)) { go('ls', 'b1', 'req', { duration: 1000 }); go('ls', 'b2', 'req', { duration: 1000, delay: 350 }); go('ls', 'b3', 'req', { duration: 1000, delay: 700 }); }
      if (now(2)) go('ls', 'b4', 'msg', { duration: 1100, back: true });
    }
    if (s === 5) {
      if (now(0)) { go('gh', 'w', 'write', { duration: 1100 }); go('hl', 'w2', 'write', { duration: 900, delay: 1100 }); }
      if (at(1)) over += say(CUST_SAY, 'What is the late fee at PayRiver?', 'ask', 1);
      if (now(1)) over += say(BOT_SAY, 'The late fee is $15.', 'bad', 1);
      if (at(1)) over += note(LX, 132, 'weights: frozen, blurry', 'sand', 1);  // by the training line
      if (at(2)) over += note(RX, 132, 'in the prompt: $7 fee, 3-day grace period', 'mint', 2);
      if (at(3)) over += say(BOT_SAY, 'A $7 fee, after a 3-day grace period.', 'good', 3);
      if (now(1)) { go('ca', 'q', 'req', { duration: 1000 }); go('al', 'q2', 'req', { duration: 1000, delay: 1000 }); }
      if (now(2)) { go('da', 'd', 'write', { duration: 1100 }); go('al', 'd2', 'write', { duration: 1100, delay: 1100 }); }
      if (now(3)) { go('al', 'a', 'back', { duration: 1000, back: true }); go('ca', 'a2', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A support bot on an isometric floor. A customer asks your app, and your app sends tokens to the LLM. The LLM writes one token per pass. In later steps, a hosted server batches requests, and training text sets the weights of the LLM.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var sees = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : b < 2 ? ['6 tokens', 'good'] : ['6 numbers (token IDs)', 'good'])
      : s === 1 ? (b < 3 ? ['4 tokens so far', 'good'] : ['5 tokens so far', 'good']) : s === 2 ? ['The whole reply so far', 'good']
      : s === 3 ? ['The same tokens, twice', 'good'] : s === 4 ? ['The same tokens', 'good'] : (b < 2 ? ['The question only', 'warn'] : ['The question and the policy', 'good']);
    var pick = s === 0 ? ['No pick yet', 'warn'] : s === 1 ? (b < 3 ? ['Scores first', 'warn'] : ['A weighted pick: " on"', 'good']) : s === 2 ? ['One pick per pass', 'good']
      : s === 3 ? (b < 2 ? ['Same scores', 'good'] : ['A random pick', 'warn']) : s === 4 ? (b < 2 ? ['The top token', 'good'] : ['A near tie can flip', 'bad'])
      : (b < 2 ? ['From blurry weights', 'warn'] : ['From the prompt', 'good']);
    var trust = s === 0 || s === 1 ? ['No reply yet', 'warn'] : s === 2 ? (b < 2 ? ['Still writing', 'warn'] : ['Done: end token', 'good'])
      : s === 3 ? (b < 2 ? ['No reply yet', 'warn'] : ['Two different answers', 'warn']) : s === 4 ? (b < 3 ? ['Same prompt, same reply?', 'warn'] : ['80 replies from 1,000 runs', 'bad'])
      : (b < 1 ? ['No question yet', 'warn'] : b < 3 ? ['A guess about the fee', 'bad'] : ['Right: a 7 dollar fee', 'good']);
    return [['What does the model read?', sees[0], sees[1]], ['How is the next token chosen?', pick[0], pick[1]], ['Can you trust the reply?', trust[0], trust[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d2', title: 'How an LLM writes text', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['token', '#efb041', 1], ['training text', '#5d5466', 1]],
    viewBox: [-465, -190, 880, 372],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

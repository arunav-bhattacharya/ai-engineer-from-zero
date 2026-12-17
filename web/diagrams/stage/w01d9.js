/* w01d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w01d9 · Open models and fine-tuning in one picture: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub at (0, 0): Fee policy -(U, 12 cells)-> Your code -(V, 12)-> the model (open, on your Mac),
   Your code -(U, 12)-> a closed model behind an API, and Your code -(-V, 12)-> the eval (a Gate).
   In the memory step, the model -(U, 10)-> the GPU, whose memory fills with weights and the KV cache.
   Notes are pills in two columns at x -280 and 280, left and right of the diamond, on rows that pass between its
   objects (a local note faces its API note on one row); a step's first claim can sit on the centre line, above or
   below. In the memory step the notes sit on the two lowest rows, under the GPU.
   Each step is a run of beats (content/w01d9.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { app: G.app(0, 0), docs: G.docs(-168, -84), open: G.model(168, -84), closed: G.model(168, 84), gate: G.gate(-168, 84), gpu: G.gpu(308, -14) };
  var LX = -280, RX = 280, ROWS = [-2, 24, 50, 76, 102], TOP = [0, -150], LOW = [0, 110], BOT_SAY = { x: 312, y: -135 };
  var STEPS = [
    { t: 'Fix it in the cheapest place first', short: 'Three tools', sec: 0 },
    { t: 'Three tools change three things', short: 'Open weights', sec: 0 },
    { t: 'Open weights run on your Mac', short: 'Data and cost', sec: 1 },
    { t: 'Data, cost and who can take it away', short: 'Memory', sec: 1 },
    { t: 'A local model costs memory', short: 'Facts, habits', sec: 2 },
    { t: 'RAG for facts, fine-tuning for habits', short: '', sec: 3 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var SHOW = [['open', 'gate'], ['docs', 'open'], ['open', 'closed'], ['open', 'closed'], ['open', 'gpu'], ['docs', 'open', 'gate']];
  var HI = [[['app'], ['open'], ['gate'], []], [['app'], ['docs'], ['open'], ['open']], [['open'], ['closed'], ['open'], []],
    [['open'], ['closed'], ['closed'], ['open']], [['gpu'], ['gpu'], ['gpu'], ['gpu']], [['docs'], ['docs'], ['open'], []]];
  // GPU memory per beat in step 4: 25 GiB (26.8 GB) in all on the 32 GB test Mac; 8B weights in bf16 (16 GB), at 4-bit (4 GB), then the KV cache
  var MEM = [[], [{ f: 16 / 26.8, mat: 'blue' }], [{ f: 4 / 26.8, mat: 'blue' }], [{ f: 4 / 26.8, mat: 'blue' }, { f: 17 / 26.8, mat: 'orange' }]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var show = {}, hi = {}; SHOW[s].forEach(function (k) { show[k] = true; }); HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    if (s === 0 && !at(2)) show.gate = false;
    if (s === 1 && !at(1)) show.docs = false;
    if (s === 2 && !at(1)) show.closed = false;
    var tuned = (s === 1 && at(2)) || (s === 5 && at(2));
    var L = {};
    if (show.docs) L.da = D.Connect(O.docs, O.app, { id: 'da', variant: (s === 1 && b === 1) || (s === 5 && b === 1) ? 'solid' : 'dashed' });
    L.ao = D.Connect(O.app, O.open, { id: 'ao', heads: 'both', variant: s === 3 && b === 1 ? 'dashed' : 'solid' });
    if (show.closed) L.ac = D.Connect(O.app, O.closed, { id: 'ac', heads: 'both', variant: s === 3 && (b === 1 || b === 2) ? 'solid' : 'dashed' });
    if (show.gate) L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: 'solid' });
    if (show.gpu) L.og = D.Connect(O.open, O.gpu, { id: 'og', heads: 'none' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents = (show.docs ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 3, highlight: hi.docs }) : '') +
      D.Model({ x: O.open.x, y: O.open.y, mat: tuned ? 'orange' : 'blue', highlight: hi.open, glow: hi.open }) +
      (show.gpu ? D.Gpu({ x: O.gpu.x, y: O.gpu.y, memory: MEM[b], highlight: hi.gpu }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      (show.gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: s === 5 || at(3) ? 'open' : 'closed', highlight: hi.gate }) : '') +
      (show.closed ? D.Model({ x: O.closed.x, y: O.closed.y, mat: 'purple', highlight: hi.closed, glow: hi.closed }) : '');
    var openName = s >= 2 && s <= 4 ? 'Open model' : (tuned ? 'Model, fine-tuned' : 'The model');
    var names = { app: 'Ticket bot', docs: 'Fee policy', open: openName, closed: 'Closed model, via an API', gate: 'Eval', gpu: 'GPU: about 25 GiB' };
    var over = ['app', 'docs', 'open', 'closed', 'gate', 'gpu'].map(function (k) {
      if (k !== 'app' && k !== 'open' && !show[k]) return '';
      var o = O[k]; return P({ x: o.x, y: G.under(o), text: names[k], tone: hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var note = function (p, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: p[0], y: p[1], text: text, tone: tone }) + '</g>'; };
    var l = function (i) { return [LX, ROWS[i]]; }, r = function (i) { return [RX, ROWS[i]]; };
    var say = function (text, tone, k) { return S({ x: BOT_SAY.x, y: BOT_SAY.y, text: text, tone: tone, tail: 'bl', max: 200, enter: now(k) }); };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += note(TOP, 'refund tickets as late_fee: 1 in 5', 'danger', 0);
      if (at(1)) over += note(l(0), '"Fine-tune a model!": slow, costly', 'sand', 1);
      if (at(2)) over += note(l(1), 'first: an eval, a score per fix', 'mint', 2);
      if (at(3)) over += note(r(0), '1. the prompt', 'violet', 3) + note(r(1), '2. RAG', 'violet', 3) + note(r(2), '3. fine-tuning', 'violet', 3);
      if (now(0)) { go('ao', 'q', 'req', { duration: 1000 }); go('ao', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(2)) go('ag', 'e', 'msg');
    }
    if (s === 1) {
      over += note(l(0), 'a prompt: what you send', 'violet', 0);
      if (at(1)) over += note(l(1), 'RAG: what the model can read', 'violet', 1);
      if (at(2)) over += note(r(0), 'fine-tuning: the weights move', 'sand', 2);
      if (at(3)) over += note(LOW, 'only fine-tuning changes the model', 'ink', 3);
      if (now(0)) go('ao', 'p', 'req');
      if (now(1)) { go('da', 'd', 'write', { duration: 1000 }); go('ao', 'p', 'req', { duration: 1000, delay: 1000 }); }
    }
    if (s === 2) {
      over += note(r(0), 'qwen3.5:4b: a file on your disk', 'mint', 0);
      if (at(1)) over += note(r(1), 'closed: the vendor runs it', 'violet', 1);
      if (at(2)) over += note(l(0), 'open weights alone: not open source', 'sand', 2);
      if (at(3)) over += note(l(1), 'Apache 2.0: a paid product is fine', 'mint', 3) + note(l(2), 'Llama 4: own license, 700M-user limit', 'danger', 3);
      if (now(1)) go('ac', 'c', 'req');
    }
    if (s === 3) {
      over += note(l(0), 'local: nothing leaves your Mac', 'mint', 0);
      if (at(1)) over += note(r(0), 'API: the vendor sees your prompts', 'sand', 1);
      if (at(2)) over += note(r(1), 'API: you pay per token', 'sand', 2) + note(l(1), 'local: hardware first, then cheap', 'violet', 2);
      if (at(3)) over += note(r(2), 'a vendor can retire a model', 'danger', 3) + note(l(2), 'your weights stay yours', 'mint', 3);
      if (now(0)) { go('ao', 'p', 'req', { duration: 1000 }); go('ao', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(1)) { go('ac', 'p', 'req', { duration: 1000 }); go('ac', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 4) {
      over += note(l(3), '32 GB test Mac: the GPU gets about 25 GiB', 'ink', 0);
      if (at(1)) over += note(l(4), '8B in bf16: about 16 GB', b === 1 ? 'sand' : 'plain', 1);
      if (at(2)) over += note(r(3), '8B at 4-bit: about 4 GB', 'mint', 2);
      if (at(3)) over += note(r(4), 'KV cache at 131,072 tokens: about 17 GB', 'danger', 3);
    }
    if (s === 5) {
      over += note(l(0), 'a fact: the late fee is now $25', 'sand', 0);
      if (at(1)) over += note(l(1), 'RAG: edit one document', 'mint', 1) + say('The late fee is $25.', 'good', 1);
      if (at(2)) over += note(r(0), 'a habit: the label set', 'violet', 2) + note(r(1), 'fine-tune it, if the eval shows a gap', 'violet', 2);
      if (at(3)) over += note(l(2), 'RAG: what it knows', 'mint', 3) + note(r(2), 'fine-tuning: how it behaves', 'mint', 3);
      if (now(1)) { go('da', 'd', 'write', { duration: 1000 }); go('ao', 'p', 'req', { duration: 1000, delay: 1000 }); }
      if (now(2)) go('ag', 'e', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A ticket bot on an isometric floor, linked to a model on your Mac, a fee policy, an eval gate and a closed model behind an API. In the memory step, a GPU fills with model weights and the KV cache. Pills on the left list the order of fixes and the trade-offs.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var fix = s === 0 ? (b < 2 ? ['Fine-tune? Not yet', 'warn'] : b < 3 ? ['An eval first', 'good'] : ['Prompt, RAG, fine-tune', 'good'])
      : s === 1 ? [['The prompt', 'good'], ['RAG', 'good'], ['Fine-tuning, last', 'warn'], ['The cheapest that works', 'good']][b]
      : s === 5 ? (b < 2 ? ['RAG for the fact', 'good'] : b < 3 ? ['Fine-tune the habit', 'warn'] : ['RAG, then fine-tune', 'good'])
      : ['The same eval decides', 'good'];
    var where = s === 2 || s === 3 ? (s === 3 && (b === 1 || b === 2) ? ['A vendor API', 'warn'] : b < 1 && s === 2 ? ['Your Mac', 'good'] : ['Your Mac or an API', 'good'])
      : s === 4 ? ['Your Mac', 'good'] : ['Your Mac', 'good'];
    var cost = s === 3 ? [['Nothing leaves', 'good'], ['Your data, their terms', 'warn'], ['Per token, or up front', 'warn'], ['Weights you keep', 'good']][b]
      : s === 4 ? [['26.8 GB free', 'good'], ['16 of 26.8 GB', 'warn'], ['4 of 26.8 GB', 'good'], ['21 of 26.8 GB', 'warn']][b]
      : s === 2 ? (b < 3 ? ['Free per token', 'good'] : ['Read the license', 'warn'])
      : s === 0 || s === 1 ? (b < 2 ? ['A prompt edit: minutes', 'good'] : ['Fine-tuning: the most', 'warn']) : ['One document edit', 'good'];
    return [['Which fix now?', fix[0], fix[1]], ['Where does it run?', where[0], where[1]], ['What does it cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w01d9', title: 'Open models and fine-tuning in one picture', level: 'Beginner',
    legend: [['request', '#f3b47f'], ['answer', '#9fd28f'], ['document', '#5d5466', 1], ['weights', '#a9c5e8', 1], ['KV cache', '#f3b47f', 1]],
    viewBox: [-440, -182, 880, 392],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w01d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.629, "beats": [{"t": 0.5, "d": 4.725, "text": "The ticket bot at PayRiver puts 1 refund ticket in 5 under the wrong label."}, {"t": 5.975, "d": 8.053, "text": "A teammate says: fine-tune a model. It sounds like the serious fix. It is also the slowest and the most expensive one."}, {"t": 14.778, "d": 4.324, "text": "First, build an eval. Then every fix gets a score."}, {"t": 19.853, "d": 3.476, "text": "Then try the fixes in order: the prompt, then RAG, then fine-tuning."}], "rule": ["next", "Rule", "Fix it in the cheapest place first."]}, {"dur": 24.914, "beats": [{"t": 0.5, "d": 5.145, "text": "A prompt changes what you send: the briefing from Lesson 6: Prompts and context in one picture."}, {"t": 6.395, "d": 5.502, "text": "RAG changes what the model can read. Your code adds the right passages to the call."}, {"t": 12.647, "d": 5.506, "text": "Fine-tuning changes the model itself. More training on your examples moves its weights."}, {"t": 18.904, "d": 4.71, "text": "Only fine-tuning changes the model. So it costs the most, and it comes last."}], "rule": ["insight", "Key idea", "Only fine-tuning changes the model itself."]}, {"dur": 37.077, "beats": [{"t": 0.5, "d": 9.281, "text": "Your Mac already runs an open model. In Lesson 5: Calling a model from code, you pulled qwen3.5:4b, and its weights are a file on your disk."}, {"t": 10.531, "d": 5.476, "text": "A closed model runs only on the servers of its vendor. You reach it through an API."}, {"t": 16.756, "d": 8.838, "text": "Weights alone are not open source. The OSI also asks for the code and details of the training data. So we say open weights."}, {"t": 26.344, "d": 9.433, "text": "Read the license. Apache 2.0 allows a paid product. Llama 4 needs a separate license above 700 million monthly users."}], "rule": ["tip", "Tip", "Read the license. A download is not always allowed in a paid product."]}, {"dur": 23.815, "beats": [{"t": 0.5, "d": 2.915, "text": "With a local model, nothing leaves your machine."}, {"t": 4.165, "d": 4.159, "text": "With a closed API, the vendor processes your prompts under its terms."}, {"t": 9.073, "d": 8.451, "text": "An API bills per token, so the bill grows with traffic. Your own hardware costs money up front, and then each token is cheap."}, {"t": 18.274, "d": 4.24, "text": "A vendor can retire a model. Weights that you hold cannot be withdrawn."}], "rule": ["insight", "Key idea", "Your own eval decides whether the quality gap matters."]}, {"dur": 31.512, "beats": [{"t": 0.5, "d": 6.537, "text": "On the 32 GB test Mac, the GPU can use about 25 GiB of the shared memory."}, {"t": 7.787, "d": 7.344, "text": "An 8B model in bf16 takes 2 bytes per weight: about 16 GB."}, {"t": 15.881, "d": 4.93, "text": "At 4-bit, the same model needs about 4 GB."}, {"t": 21.561, "d": 8.651, "text": "The KV cache grows with the context. At 131,072 tokens, it takes about 17 GB, four times the weights."}], "rule": ["warn", "Watch out", "A long context can make the cache bigger than the weights."]}, {"dur": 27.316, "beats": [{"t": 0.5, "d": 4.813, "text": "A fact changes: the late fee drops from $35 to $25."}, {"t": 6.063, "d": 5.218, "text": "With RAG, you edit one document. The next answer uses the new fee."}, {"t": 12.031, "d": 8.237, "text": "A habit is different, such as the label set in every reply. Fine-tune for a habit only if the eval shows a gap."}, {"t": 21.018, "d": 4.999, "text": "RAG changes what the model knows. Fine-tuning changes how it behaves."}], "rule": ["next", "Rule", "RAG changes what the model knows. Fine-tuning changes how it behaves."]}]} };
  window.LESSON_STAGE = keep;
})();

/* w11d7 · Review: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The section as one zigzag path: the dataset -(V)-> the open model -(U)-> the eval against the baseline -(V)-> the
   approval gate -(U)-> your server. The customer talks to the server along -V, and the server runs on a GPU along U.
   The model's name sits above the flat chip, so no link crosses it. The gate (and the closed API under it in step 5) stands on
   the stage centre line x = 0; notes stand in two columns at the same distance left and right of it.
   Step 1 walks the path; step 2 lights the training half with its symptoms; step 3 the serving half with its levers;
   step 4 sizes the KV cache of Llama 3 8B on the GPU; step 5 adds a closed API and the dates that retire its parts;
   step 6 runs the path as a durable fine-tuning workflow, with a checkpoint and heartbeat log beside the model.
   Numbers: 2 × 32 × 8 × 128 × 2 = 131,072 bytes per token; × 131,072 tokens = 16 GiB (w11/kv_calc.py). All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    tbl: G.table(-336, 56, 4, 3), model: G.model(-224, 0), scales: G.scales(-112, 56), gate: G.gate(0, 0),
    app: G.app(112, 56), cust: G.person(224, 0), gpu: G.gpu(224, 112), globe: G.globe(0, 84), log: G.ledger(-112, -56)
  };
  var STEPS = [
    { t: 'The section in one path', short: 'Training symptoms', sec: 0 },
    { t: 'Training symptoms', short: 'Serving symptoms', sec: 1 },
    { t: 'Serving symptoms', short: 'A cache by hand', sec: 1 },
    { t: 'A cache by hand', short: 'Dates that change your code', sec: 2 },
    { t: 'Dates that change your code', short: 'A durable fine-tuning run', sec: 3 },
    { t: 'A durable fine-tuning run', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  var CX = 0;  // the stage centre line; notes stand in two columns at the same distance left and right of it
  function right(items, on, from) { return list(CX + 270, -150, items, on, from); }
  function left(items, on, from) { return list(CX - 270, -150, items, on, from); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  var NAMES = { tbl: 'clean dataset', model: 'open model + LoRA', scales: 'eval vs baseline', gate: 'approval', app: 'your server', cust: 'customer', gpu: 'GPU memory' };

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var hi = {}, dim = {}, hot = {};
    var H = function (ks) { ks.forEach(function (k) { hi[k] = true; }); };
    var Dm = function (ks) { ks.forEach(function (k) { dim[k] = true; }); };
    var Hot = function (ks) { ks.forEach(function (k) { hot[k] = true; }); };
    // which part of the path each step is about
    if (s === 0) { H([['model', 'gpu'], ['tbl', 'scales'], ['app', 'gpu']][b]); Hot([['ca'], ['tm', 'ms'], ['ca', 'ag']][b]); }
    if (s === 1) { Dm(['app', 'cust', 'gpu']); H([['model'], ['tbl', 'scales'], ['model']][b]); Hot([['tm'], ['tm', 'ms'], []][b]); }
    if (s === 2) { Dm(['tbl', 'scales', 'gate']); H([['app'], ['gpu'], ['gpu']][b]); Hot([['ca'], ['ag'], ['ca', 'ag']][b]); }
    if (s === 3) { Dm(['tbl', 'scales', 'gate', 'cust']); H([['model'], ['model'], ['gpu']][b]); Hot([[], [], ['ag']][b]); }
    if (s === 4) { Dm(['scales', 'gate', 'app', 'cust', 'gpu']); H([['globe'], ['globe'], ['model', 'tbl']][b]); Hot([[], [], ['tm']][b]); }
    if (s === 5) { H([['tbl', 'model'], ['scales', 'gate'], ['gate', 'app']][b]); Hot([['tm', 'ml'], ['ms', 'sg'], ['ga']][b]); }
    var v = function (id) { return hot[id] ? 'solid' : 'dashed'; };
    var showLog = s === 5, showGlobe = s === 4;
    var L = {
      tm: D.Connect(O.tbl, O.model, { id: 'tm', variant: v('tm') }),
      ms: D.Connect(O.model, O.scales, { id: 'ms', variant: v('ms') }),
      sg: D.Connect(O.scales, O.gate, { id: 'sg', variant: v('sg') }),
      ga: D.Connect(O.gate, O.app, { id: 'ga', variant: v('ga') }),
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      ag: D.Connect(O.app, O.gpu, { id: 'ag', variant: v('ag') }),
      ml: showLog ? D.Connect(O.model, O.log, { id: 'ml', variant: v('ml') }) : null
    };
    var links = Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join('');
    var full = (s === 2 && b === 2) || (s === 3 && b === 2);
    var mem = full ? [{ f: .48, mat: 'purple' }, { f: .48, mat: 'yellow' }] : [{ f: .48, mat: 'purple' }, { f: .2, mat: 'yellow' }];
    var gateOpen = !(s === 5 && b < 2);
    var ents =
      D.Table({ x: O.tbl.x, y: O.tbl.y, rows: 4, cols: 3, status: s === 1 && b === 1 ? ['ok', 'bad', 'bad', 'ok'] : null, highlight: hi.tbl, dim: dim.tbl }) +
      (showGlobe ? D.Globe({ x: O.globe.x, y: O.globe.y, highlight: hi.globe, enter: now(0) }) : '') +
      (showLog ? D.Ledger({ x: O.log.x, y: O.log.y, rows: b + 4, enter: now(0), highlight: now(0) }) : '') +
      D.Model({ x: O.model.x, y: O.model.y, mat: s === 1 && b === 0 ? 'orange' : 'blue', highlight: hi.model, dim: dim.model }) +
      D.Scales({ x: O.scales.x, y: O.scales.y, tilt: (s === 1 && b === 1) ? -1 : (s === 5 && at(1)) ? 1 : 0, left: 'purple', right: 'green', highlight: hi.scales, dim: dim.scales }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: gateOpen ? 'open' : 'closed', highlight: hi.gate, dim: dim.gate }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app, dim: dim.app }) +
      D.Gpu({ x: O.gpu.x, y: O.gpu.y, memory: mem, highlight: hi.gpu, dim: dim.gpu }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust, dim: dim.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if (dim[k]) return '';
      var text = k === 'model' && s === 3 ? 'Llama 3 8B' : NAMES[k], tone = hi[k] ? 'mint' : 'plain';
      // the model chip is flat and links meet it from below, so its name sits above it
      if (k === 'model') return P({ x: O.model.x - 28, y: O.model.y - 40, text: text, tone: tone });
      // the GPU sits near the bottom edge, so its name sits on its right
      return k === 'gpu' ? P({ x: O.gpu.x + 112, y: O.gpu.y + 14, text: text, tone: tone }) : pill(O[k], text, tone);
    }).join('');
    if (showGlobe) over += pill(O.globe, 'a closed API', hi.globe ? 'mint' : 'plain');
    if (showLog) over += P({ x: O.log.x, y: O.log.y - 32, text: ['checkpoint 40 · heartbeat 45', 'heartbeat: step 60, done', 'heartbeat: step 60, done'][b], tone: 'sand' });
    var m = mover();
    if (s === 0) {
      over += left([['choose: read the license, test your cases', 'sand'], ['size it: the weights + the KV cache', 'sand']], now(0));
      if (at(1)) over += right([['clean data, then a LoRA adapter', 'violet'], ['keep it if it beats the baseline', 'mint']], now(1));
      if (at(2)) over += right([['serve: tokens, time and memory', 'violet']], now(2), 2);
      if (now(0)) m.go('ca', 'q', 'req');
      if (now(1)) { m.go('tm', 'd', 'mine'); m.go('ms', 'a', 'mine', { delay: 1000 }); }
      if (now(2)) { m.go('ca', 'q', 'req'); m.go('ag', 'w', 'write', { delay: 1000 }); }
    }
    if (s === 1) {
      if (now(0)) over += enterG(true, S({ x: -202, y: -100, text: '</think> Sure! The fee is... the fee is...', from: 'bot', verdict: 'wrong', tail: 'bl', max: 240 }));
      over += left([['rambles: match the chat template', 'danger']], now(0));
      if (at(1)) over += left([['loss near 0, eval poor: memorized', 'danger']], now(1), 1);
      if (at(2)) over += right([['shape error: load on its own base', 'danger']], now(2));
      if (now(1)) { m.go('tm', 'd', 'mine'); m.go('ms', 'a', 'mine', { delay: 1000 }); }
    }
    if (s === 2) {
      over += left([['slow first token: cache the prefix', 'danger']], now(0));
      if (at(1)) over += left([['slow each token: quantize the weights', 'danger']], now(1), 1);
      if (at(2)) over += right([['flat throughput: paged KV blocks', 'danger']], now(2));
      if (now(0)) m.go('ca', 'q', 'req');
      if (now(1)) { m.go('ag', 'w', 'write'); m.go('ag', 'w2', 'write', { delay: 600 }); }
      if (now(2)) { m.go('ca', 'q', 'req'); m.go('ca', 'q2', 'req', { delay: 500 }); m.go('ag', 'w', 'write', { delay: 1000 }); }
    }
    if (s === 3) {
      over += right([['32 layers · 8 KV heads · head size 128', 'plain'], ['2 bytes per value in bf16', 'plain']], now(0));
      if (at(1)) over += right([['2 × 32 × 8 × 128 × 2 = 128 KiB a token', 'violet']], now(1), 2);
      if (at(2)) over += left([['× 131,072 tokens = 16 GiB of cache', 'danger'], ['the weights: 16 GB in bf16', 'sand']], now(2));
      if (now(2)) m.go('ag', 'w', 'write');
    }
    if (s === 4) {
      over += left([['May 2026: no new jobs for new orgs', 'danger']], now(0));
      if (at(1)) over += left([['December 2026: no new jobs at all', 'danger'], ['January 2027: GPT-4.x fine-tunes shut down', 'danger']], now(1), 1);
      if (at(2)) over += right([['February 2027: whisper-1 shuts down', 'danger']], now(2));
      if (at(2)) over += right([['an adapter on open weights stays yours', 'mint']], now(2), 1);
      if (now(2)) m.go('tm', 'd', 'mine');
    }
    if (s === 5) {
      over += left([['1. build the data · 2. train', 'violet']], now(0));
      if (at(1)) over += left([['3. eval vs baseline · 4. a person approves', 'sand']], now(1), 1);
      if (at(2)) over += right([['5. promote · keep the old adapter', 'mint']], now(2));
      if (now(0)) { m.go('tm', 'd', 'mine'); m.go('ml', 'h', 'write', { delay: 1000 }); }
      if (now(1)) { m.go('ms', 'a', 'mine'); m.go('sg', 'a2', 'mine', { delay: 1000 }); }
      if (now(2)) m.go('ga', 'a3', 'back');
    }
    return { links: links, ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'The section as one path on an isometric floor: a clean dataset trains a LoRA adapter on an open model, an eval compares it with the prompted baseline, a person approves it, and your server runs it on a GPU for the customer. Symptoms in training and serving each point to one fix.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var stage = s === 0 ? [['Choose and size', 'good'], ['Change', 'good'], ['Serve', 'good']][b]
      : s === 1 ? ['Training', 'warn'] : s === 2 ? ['Serving', 'warn'] : s === 3 ? ['GPU memory', 'good']
      : s === 4 ? ['The platform', 'warn'] : ['The whole path', 'good'];
    var see = s === 0 ? [['Your own cases', 'good'], ['A held-out score', 'good'], ['Time and memory', 'good']][b]
      : s === 1 ? [['Replies that ramble', 'bad'], ['Loss near 0, eval poor', 'bad'], ['A shape error', 'bad']][b]
      : s === 2 ? [['A slow first token', 'bad'], ['Slow output tokens', 'bad'], ['Flat throughput', 'bad']][b]
      : s === 3 ? [['A config file', 'good'], ['128 KiB per token', 'good'], ['16 GiB at 128k', 'warn']][b]
      : s === 4 ? ['A date on a vendor page', 'warn']
      : [['Training, step by step', 'good'], ['Eval beats the baseline', 'good'], ['A new adapter in use', 'good']][b];
    var fix = s === 0 ? ['One stage at a time', 'good']
      : s === 1 ? [['The chat template', 'good'], ['Fewer epochs, more variety', 'good'], ['The right base model', 'good']][b]
      : s === 2 ? [['Prefix caching', 'good'], ['Quantized weights', 'good'], ['Paged KV blocks', 'good']][b]
      : s === 3 ? (b < 2 ? ['Nothing yet: count first', 'good'] : ['The context or the users', 'warn'])
      : s === 4 ? (b < 2 ? ['Check the vendor page', 'warn'] : ['Open weights you keep', 'good'])
      : [['Resume from the saved step', 'good'], ['Wait for a yes', 'warn'], ['Keep the old for rollback', 'good']][b];
    return [['Which stage?', stage[0], stage[1]], ['What do you see?', see[0], see[1]], ['What do you change?', fix[0], fix[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d7', title: 'Review', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['training rows', '#b79ce6'], ['memory or a log entry', '#5d5466', 1], ['new adapter', '#9fd28f']],
    viewBox: [-440, -184, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

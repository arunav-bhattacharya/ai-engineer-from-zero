/* w11d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d4 · LoRA (intuition): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Steps 1 and 5: the model -(V)-> a memory tray (the share of memory that the GPU gets, one cell = 1 GB).
   Step 2 is a parallelogram: the input x -(V)-> the frozen W -(U)-> the output y, and x -(U)-> A -(V)-> B -(V)-> y.
   Step 3: the task card -(U)-> the adapter (a brick, one stud per rank) -(V)-> a loss gauge.
   Step 4: three adapters (bricks) -> one base model along U, V and -V; the base -(U)-> a merged model; one adapter
   -(U)-> another model (cut).
   Step 6: the settings card -(V)-> the model -(U)-> an eval gauge.
   All steps are iso. Notes are pills on free cells. Each step is a run of beats (content/w11d4.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var T1 = { model: G.model(-238, 63), tray: G.budget(0, -56, 27) };
  var T2 = { x: G.brick(-168, 0, 2), w: G.table(56, -112, 5, 5), a: G.table(0, 84, 1, 5), b: G.table(112, 28, 5, 1), y: G.brick(224, -28, 2) };   // centred on the stage (x 18)
  var T3 = { task: G.form(-168, -42), ad: G.brick(0, 42, 4), gauge: G.gauge(196, -56) };
  var T4 = { base: G.model(28, 0), a: G.brick(-112, -70, 3), b: G.brick(-112, 70, 3), c: G.brick(168, -70, 3), merged: G.model(168, 70), other: G.model(308, 0) };   // the hub on the centre
  var T6 = { form: G.form(-112, 28), model: G.model(28, -42), gauge: G.gauge(168, 28) };
  var COL = 300;
  var STEPS = [
    { t: 'Training needs far more memory', short: 'A thin patch', sec: 0 },
    { t: 'A thin patch beside a frozen W', short: 'Rank', sec: 1 },
    { t: 'Rank is capacity', short: 'Merge or not', sec: 1 },
    { t: 'Merge, or keep it separate', short: 'QLoRA', sec: 2 },
    { t: 'QLoRA: a 4-bit base', short: 'Settings', sec: 3 },
    { t: 'Settings to start with', short: '', sec: 5 }
  ];
  var NB = [3, 3, 3, 4, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  // notes in two columns at the same distance either side of the stage centre (x 18): left ('L') or right, from row `from`
  function side(items, on, s, from, y0) { return list(s === 'L' ? 36 - COL : COL, y0 === undefined ? -150 : y0, items, on, from); }
  function low(items, on, from) { return list(COL, 25, items, on, from); }   // under the far end of the memory tray
  function up(items, on, from) { return list(36 - COL, -150, items, on, from); }   // its mirror, above the near end
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  function tray(parts, hi) { return D.Budget({ x: T1.tray.x, y: T1.tray.y, cap: 27, parts: parts, highlight: hi }); }

  // Step 1: serving holds 2 bytes per weight; full training holds about 16, plus activations
  function memory(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { mt: D.Connect(T1.model, T1.tray, { id: 'mt', variant: 'solid' }) };
    var parts = !at(1) ? [{ n: 4, label: 'weights', mat: 'blue' }]
      : [{ n: 8, label: 'weights, fp32', mat: 'blue' }, { n: 8, label: 'gradients', mat: 'orange' }, { n: 16, label: 'Adam state', mat: 'purple' }]
        .concat(at(2) ? [{ n: 6, label: 'activations', mat: 'green' }] : []);
    var ents = D.Model({ x: T1.model.x, y: T1.model.y, mat: 'blue', highlight: now(0) }) + tray(parts, at(1));
    var over = pill(T1.model, '2B model') + P({ x: -84, y: -120, text: 'the GPU share: about 27 GB', tone: 'plain' });
    if (now(0)) over += up([['serving: 2 bytes per weight', 'mint']], true) + low([['2 billion × 2 bytes = 4 GB', 'mint']], true);
    if (at(1)) over += up([['weight 4 + gradient 4 + Adam 8', 'violet']], now(1)) + low([['about 16 bytes per weight: 32 GB', 'danger']], now(1));
    if (at(2)) over += low([['activations: batch and length', 'danger']], now(2), 1);
    var m = mover();
    m.go('mt', 'w1', 'write'); m.go('mt', 'w2', 'write', { delay: 500 });
    if (at(1)) m.go('mt', 'w3', 'write', { delay: 1000 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A model writes into a tray, the share of memory that the GPU gets: about 27 GB. To serve a 2B model, the weights take 4 GB. Full training adds gradients and the state of the optimizer, about 32 GB, and the activations come on top. Red cells spill past the limit.' };
  }

  // Step 2: x goes through the frozen W, and through the thin A and B; the layer adds the two results
  function patch(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {
      xw: D.Connect(T2.x, T2.w, { id: 'xw', variant: 'solid' }),
      wy: D.Connect(T2.w, T2.y, { id: 'wy', variant: 'solid' }),
      xa: D.Connect(T2.x, T2.a, { id: 'xa', variant: at(1) ? 'solid' : 'dashed' }),
      ab: D.Connect(T2.a, T2.b, { id: 'ab', variant: at(1) ? 'solid' : 'dashed' }),
      by: D.Connect(T2.b, T2.y, { id: 'by', variant: at(1) ? 'solid' : 'dashed' })
    };
    var ents = D.Brick({ x: T2.x.x, y: T2.x.y, n: 2, mat: 'yellow', label: 'x' }) +
      D.Table({ x: T2.w.x, y: T2.w.y, rows: 5, cols: 5, header: false, highlight: now(0) }) +
      enterG(now(1), D.Table({ x: T2.a.x, y: T2.a.y, rows: 1, cols: 5, header: false, hl: now(1) ? [0] : null, highlight: at(1), dim: !at(1) })) +
      enterG(now(1), D.Table({ x: T2.b.x, y: T2.b.y, rows: 5, cols: 1, header: false, hl: now(1) ? [0, 1, 2, 3, 4] : null, highlight: at(1), dim: !at(1) })) +
      D.Brick({ x: T2.y.x, y: T2.y.y, n: 2, mat: 'green', label: 'y' });
    var over = pill(T2.x, 'input x') + P({ x: T2.w.x, y: -170, text: 'W: frozen, 16.8 million numbers', tone: 'plain' }) + pill(T2.y, 'output: W·x + B·A·x', at(1) ? 'mint' : 'plain');
    if (at(1)) over += enterG(now(1), pill(T2.a, 'A: 8 by 4,096', 'violet') + P({ x: T2.b.x + 70, y: T2.b.y + 52, text: 'B: 4,096 by 8', tone: 'violet' }));
    if (now(0)) over += side([['every token: one big multiply', 'plain']], true, 'L');
    if (now(1)) over += side([['only A and B train', 'mint']], true, 'L') + side([['W never changes', 'mint']], true, 'R');
    if (at(2)) over += side([['B starts at zero: no change at first', 'sand']], true, 'L') + side([['rank 8: 65,536 numbers', 'mint'], ['about 0.4% of W', 'mint']], true, 'R');
    var m = mover();
    m.go('xw', 'p1', 'req'); m.go('wy', 'p2', 'back', { delay: 1200 });
    if (at(1)) { m.go('xa', 'p3', 'req'); m.go('ab', 'p4', 'req', { delay: 1200 }); m.go('by', 'p5', 'back', { delay: 2400 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'An input x goes through a big frozen matrix W to the output y. LoRA adds a second path: x goes through a thin matrix A and then a thin matrix B, and the layer adds that result to the output of W. Only A and B train.' };
  }

  // Step 3: a task that needs two directions; rank 1 fits half, rank 2 fits all, rank 4 adds nothing
  function rank(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var r = [1, 2, 4][b];
    var L = { ta: D.Connect(T3.task, T3.ad, { id: 'ta', variant: 'solid' }), ag: D.Connect(T3.ad, T3.gauge, { id: 'ag', variant: 'solid' }) };
    var ents = D.Form({ x: T3.task.x, y: T3.task.y, title: 'task', rows: [{ label: 'dir 1', mark: 'ok' }, { label: 'dir 2', mark: at(1) ? 'ok' : 'bad' }] }) +
      D.Brick({ x: T3.ad.x, y: T3.ad.y, n: r, mat: at(1) ? 'green' : 'orange', label: 'rank ' + r, highlight: true }) +
      D.Gauge({ x: T3.gauge.x, y: T3.gauge.y, value: at(1) ? .04 : .72, highlight: now(1) });
    var over = pill(T3.task, 'the task: 2 directions') + pill(T3.ad, 'the adapter: rank ' + r, at(1) ? 'mint' : 'sand') +
      pill(T3.gauge, at(1) ? 'loss: zero' : 'loss: stops near half', at(1) ? 'mint' : 'danger');
    over += side([['rank 1: 0.8% of W, half the change', now(0) ? 'danger' : 'plain']], true, 'L');
    if (at(1)) over += side([['rank 2: 1.6% of W, all of it', now(1) ? 'mint' : 'plain']], now(1), 'R');
    if (at(2)) over += side([['rank 4: 3.1% of W, no better', 'sand']], true, 'L', 1) + side([['rank = capacity', 'violet']], true, 'R', 1);
    var m = mover();
    m.go('ta', 'e1', 'mine'); m.go('ag', 'e2', 'mine', { delay: 1200 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A task card asks for a change in two directions. The adapter is a brick with one stud per rank. At rank 1, the loss gauge stops near half. At rank 2 and rank 4, the loss falls to zero.' };
  }

  // Step 4: one adapter merged into a model, or many adapters on one base; an adapter fits only its own base
  function serve(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    L.a = D.Connect(T4.a, T4.base, { id: 'a', variant: 'solid' });
    L.b = D.Connect(T4.b, T4.base, { id: 'b', variant: at(2) ? 'solid' : 'dashed' });
    L.c = D.Connect(T4.c, T4.base, { id: 'c', variant: now(2) ? 'solid' : 'dashed' });
    if (at(1)) L.m = D.Connect(T4.base, T4.merged, { id: 'm', variant: now(1) ? 'solid' : 'dashed' });
    if (at(3)) L.o = D.Connect(T4.c, T4.other, { id: 'o', variant: 'cut' });
    var ents = D.Brick({ x: T4.a.x, y: T4.a.y, n: 3, mat: 'green', label: 'intents', highlight: now(0) }) +
      D.Brick({ x: T4.c.x, y: T4.c.y, n: 3, mat: 'purple', label: 'tone', highlight: now(3), dim: !at(2) }) +
      D.Model({ x: T4.base.x, y: T4.base.y, mat: 'blue' }) +
      D.Brick({ x: T4.b.x, y: T4.b.y, n: 3, mat: 'purple', label: 'receipts', dim: !at(2) }) +
      (at(1) ? enterG(now(1), D.Model({ x: T4.merged.x, y: T4.merged.y, mat: 'green', highlight: now(1), dim: at(2) })) : '') +
      (at(3) ? enterG(true, D.Model({ x: T4.other.x, y: T4.other.y, mat: 'orange', highlight: true })) : '');
    var over = pill(T4.base, 'one base model, frozen', 'plain', 14) + pill(T4.a, 'adapter: intents', now(0) ? 'mint' : 'plain');
    if (at(2)) over += pill(T4.b, 'adapter: receipts') + pill(T4.c, 'adapter: tone');
    if (at(1)) over += pill(T4.merged, 'merged model', now(1) ? 'violet' : 'plain');
    if (at(3)) over += pill(T4.other, 'another base', 'danger');
    if (now(0)) over += side([['rank 16, all layers, 2B model', 'mint']], true, 'L') + side([['about 67 MB', 'mint']], true, 'R');
    if (now(1)) over += side([['merge: W + B·A, one time', 'violet']], true, 'L') + side([['no extra latency', 'mint']], true, 'R');
    if (now(2)) over += side([['each request names its adapter', 'mint']], true, 'L') + side([['one small extra multiply per layer', 'sand']], true, 'R');
    if (now(3)) over += side([['does not match model parameter shape', 'danger']], true, 'L') + side([['same shapes: unpredictable', 'danger']], true, 'R');
    var m = mover();
    if (now(0)) m.go('a', 'w1', 'mine');
    if (now(1)) { m.go('a', 'w1', 'mine'); m.go('m', 'w2', 'write', { delay: 1200 }); }
    if (now(2)) { m.go('a', 'w1', 'req'); m.go('b', 'w2', 'req', { delay: 600 }); m.go('c', 'w3', 'req', { delay: 1200 }); }
    if (now(3)) m.go('o', 'w1', 'poison');
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'An adapter brick attaches to one frozen base model. A merge writes it into a new model with no extra latency. Or three adapters share the base, and each request picks one. Sent to another base model, the adapter fails.' };
  }

  // Step 5: LoRA on an 8B bf16 base fills the tray; QLoRA's 4-bit base leaves room, and the run takes longer
  function qlora(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { mt: D.Connect(T1.model, T1.tray, { id: 'mt', variant: 'solid' }) };
    var parts = !at(1) ? [{ n: 16, label: 'base, bf16', mat: 'blue' }, { n: 1, mat: 'purple' }, { n: 9, label: 'activations', mat: 'green' }]
      : [{ n: 5, label: 'base, 4-bit', mat: 'blue' }, { n: 1, mat: 'purple' }, { n: 4, label: 'activ.', mat: 'green' }];
    var ents = D.Model({ x: T1.model.x, y: T1.model.y, mat: 'blue', highlight: now(0) }) + tray(parts, now(1)) +
      (at(2) ? enterG(true, D.Stopwatch({ x: -280, y: -42, highlight: true })) : '');
    var over = pill(T1.model, '8B model') + P({ x: -84, y: -120, text: 'the GPU share: about 27 GB', tone: 'plain' });
    if (now(0)) over += up([['LoRA, bf16 base: about 17 GB', 'sand']], true) + low([['plus activations: tight', 'danger']], true);
    if (at(1)) over += up([['QLoRA, 4-bit base: about 6 GB', 'mint']], now(1)) + low([['room for the activations', 'mint']], now(1));
    if (at(2)) over += enterG(true, P({ x: -280, y: 14, text: 'one 7B test', tone: 'plain' })) +
      up([['memory: 21.33 GB to 14.18 GB', 'mint']], true, 1) + low([['time: 1.85 h to 2.79 h', 'sand']], true, 1);
    var m = mover();
    m.go('mt', 'w1', 'write'); m.go('mt', 'w2', 'write', { delay: 600 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'The same memory tray holds an 8B training run. With a bf16 base, the base, the adapter and the activations fill most of the 27 GB. With a 4-bit base, the run takes about 10 GB. A stopwatch shows the cost: each run takes longer.' };
  }

  // Step 6: a fair start, then the eval decides
  function settings(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { fm: D.Connect(T6.form, T6.model, { id: 'fm', variant: 'solid' }), mg: D.Connect(T6.model, T6.gauge, { id: 'mg', variant: at(2) ? 'solid' : 'dashed' }) };
    var ents = D.Form({ x: T6.form.x, y: T6.form.y, title: 'start', rows: [{ label: 'r 16', mark: 'ok' }, { label: 'alpha 32', mark: 'ok' }, { label: 'all layers', mark: 'ok' }, { label: 'lr 2e-4', mark: at(1) ? 'ok' : null }], highlight: !at(2) }) +
      D.Model({ x: T6.model.x, y: T6.model.y, mat: at(2) ? 'green' : 'blue' }) +
      D.Gauge({ x: T6.gauge.x, y: T6.gauge.y, value: at(2) ? .35 : .5, highlight: now(2), dim: !at(2) });
    var over = pill(T6.form, 'the settings') + pill(T6.model, 'LoRA run') + pill(T6.gauge, 'validation loss', at(2) ? 'mint' : 'plain');
    over += side([['rank 16, alpha 32', 'mint']], now(0), 'L', 0, -122) + side([['all linear layers, MLP too', 'mint']], now(0), 'R', 0, -122);
    if (at(1)) over += side([['learning rate near 2e-4', 'violet']], now(1), 'L', 1, -122) + side([['about 10 times the full rate', 'violet']], now(1), 'R', 1, -122);
    if (at(2)) over += side([['1 to 3 epochs: stop when it rises', 'sand']], now(2), 'R', 2, -122);
    var m = mover();
    m.go('fm', 's1', 'mine');
    if (at(2)) m.go('mg', 's2', 'back', { delay: 1200 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A settings card feeds a LoRA run: rank 16, alpha 32, all linear layers and a learning rate near 2e-4. The run reports to a gauge of the validation loss. When the loss starts to rise, training stops.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [memory, patch, rank, serve, qlora, settings][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var fits = s === 0 ? [['Yes, to serve it', 'good'], ['No: 32 GB', 'bad'], ['No: even more', 'bad']][b]
      : s === 4 ? [['Just: 26 of 27 GB', 'warn'], ['Yes: about 10 GB', 'good'], ['Yes, and slower', 'warn']][b]
      : s === 1 ? (b ? ['Yes: W stays frozen', 'good'] : ['Only to serve', 'warn']) : ['Yes', 'good'];
    var trains = s === 0 ? (b ? ['Every weight', 'warn'] : ['Nothing yet', 'good'])
      : s === 1 ? (b ? ['Only A and B', 'good'] : ['Every weight', 'warn'])
      : s === 2 ? ['Only the adapter', 'good'] : s === 3 ? ['Done: one adapter', 'good']
      : s === 4 ? ['The adapter, on 4-bit', 'good'] : ['A and B, all layers', 'good'];
    var size = s === 0 ? ['A full copy', 'bad']
      : s === 1 ? (b === 2 ? ['0.4% of W', 'good'] : b === 1 ? ['Thin', 'good'] : ['No patch yet', 'warn'])
      : s === 2 ? [['0.8% of W: too small', 'bad'], ['1.6% of W: enough', 'good'], ['3.1% of W: no better', 'warn']][b]
      : s === 3 ? ['About 67 MB', 'good'] : s === 4 ? ['About 1 GB in training', 'good'] : ['Rank 16', 'good'];
    return [['Fits on the Mac?', fits[0], fits[1]], ['What trains?', trains[0], trains[1]], ['How big is the patch?', size[0], size[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d4', title: 'LoRA (intuition)', level: 'Intermediate',
    legend: [['input', '#f3b47f'], ['output', '#9fd28f'], ['training example', '#b79ce6'], ['weights written', '#5d5466', 1], ['wrong base', '#e5534b', 1]],
    viewBox: [-422, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 34.33, "beats": [{"t": 0.5, "d": 12.864, "text": "Serving a 2B model in bf16 needs about 4 GB, at 2 bytes per weight. On the 32 GB test Mac, the GPU gets about 25 GiB, or 27 GB."}, {"t": 14.114, "d": 11.453, "text": "Full training keeps more per weight: the weight in fp32, a gradient, and two running averages for Adam. The total is about 16 bytes per weight, or 32 GB."}, {"t": 26.317, "d": 6.713, "text": "The activations come on top, and they grow with the batch and the length. The run spills far past the limit."}], "rule": ["insight", "Key idea", "Full fine-tuning needs about 16 bytes per weight, plus activations."]}, {"dur": 34.232, "beats": [{"t": 0.5, "d": 11.55, "text": "In each layer, a big matrix W multiplies the input x. At 4,096 by 4,096, W holds about 16.8 million numbers."}, {"t": 12.8, "d": 9.883, "text": "LoRA freezes W. It sends the same input through two thin matrices, A and B, and adds their result to the output of the big matrix."}, {"t": 23.433, "d": 9.499, "text": "B starts at zero, so the patch starts as no change. At rank 8, A and B hold 65,536 numbers, about 0.4% of W."}], "rule": ["insight", "Key idea", "Only A and B train. W stays frozen."]}, {"dur": 27.487, "beats": [{"t": 0.5, "d": 7.634, "text": "Take a task that needs a change in two directions. A rank-1 adapter fits only one direction, so the loss stops near half."}, {"t": 8.884, "d": 8.566, "text": "Rank 2 fits the whole change. The loss falls to zero, and the adapter trains only 1.6% as many numbers as the full matrix."}, {"t": 18.2, "d": 7.987, "text": "Rank 4 also reaches zero, with twice as many numbers to train. Past what the task needs, more rank buys nothing."}], "rule": ["tip", "Tip", "Treat rank as a capacity limit, and give it only what the task needs."]}, {"dur": 34.882, "beats": [{"t": 0.5, "d": 8.308, "text": "After training, the adapter is a small file. Rank 16 on every layer of a 2B model takes about 67 MB."}, {"t": 9.558, "d": 7.064, "text": "Merge it, and B times A adds into W one time. The result is a normal model with no extra latency."}, {"t": 17.373, "d": 9.054, "text": "Or keep the adapters separate on one base. Each request names its adapter, and the server picks it. Each layer pays one small extra multiply."}, {"t": 27.177, "d": 6.405, "text": "An adapter fits only its own base. On another model, it fails to load, or it loads and behaves unpredictably."}], "rule": ["warn", "Watch out", "Train and serve an adapter on the exact same base model."]}, {"dur": 30.981, "beats": [{"t": 0.5, "d": 10.879, "text": "LoRA on an 8B base in bf16 needs about 17 GB. With the activations on top, the run is tight in about 27 GB."}, {"t": 12.129, "d": 7.575, "text": "QLoRA stores the frozen base in 4-bit. The same 8B run now needs about 6 GB, with room for the activations."}, {"t": 20.453, "d": 9.228, "text": "The trade is time. In one test on a 7B model, memory fell by about a third, and training took about half again as long."}], "rule": ["tip", "Tip", "QLoRA trades training time for memory."]}, {"dur": 23.271, "beats": [{"t": 0.5, "d": 7.449, "text": "Start with rank 16 and alpha 32, on all linear layers. The MLP layers matter most."}, {"t": 8.699, "d": 6.575, "text": "Use a learning rate near 2e-4, about 10 times the rate for full fine-tuning."}, {"t": 16.025, "d": 5.946, "text": "Train for 1 to 3 epochs. Stop when the validation loss rises, and let your eval decide."}], "rule": ["next", "Next", "Lesson 97: Dataset engineering for fine-tuning builds a clean training set from real logs."]}]} };
  window.LESSON_STAGE = keep;
})();

/* w11d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d10 · KV cache blocks and FlashAttention by hand: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   GPU memory for the KV cache is a floor of bricks: one brick is one KV block, one colour is one request, and a pale
   brick is a slot that a request holds but does not use. Rows run along U (3 cells apart), blocks along V (5 cells).
   Step 1: the config -(U)-> the formula (your code) -(V)-> the GPU and its memory bars.
   Step 2: version one: every request reserves a full row; user 13 waits.
   Step 3: version two: blocks of 16 anywhere on the floor; the block table of request A maps 0, 1, 2 to 5, 2, 11.
   Step 4: three samples share blocks 0, 1, 2; copy-on-write makes blocks 3 and 4.
   Step 5: HBM -(V)-> the chip -(U)-> the N x N scores; FlashAttention streams tiles and never writes the scores.
   Step 6: one long request holds a third of the floor; a gate sets the maximum context.
   Numbers come from w11/kv_calc.py, w11/block_table.py, w11/flash_tiles.py and the worked example. All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var T1 = { cfg: G.form(-112, 0), app: G.app(0, 56), gpu: G.gpu(112, 0) };   // centred on the stage (x -1)
  var T5 = { hbm: G.gpu(-112, 42), chip: G.model(0, -14), scores: G.table(112, 42, 6, 6) };
  var T6 = { user: G.person(-252, 98), gate: G.gate(-140, 42) };
  var T4 = { s: [G.form(-224, -14), G.form(-168, 14), G.form(-112, 42)], b: [G.brick(-28, 70, 2), G.brick(42, 35, 2), G.brick(112, 0, 2), G.brick(154, 21, 2), G.brick(196, 42, 2)] };
  var STEPS = [
    { t: 'Bytes per token, from a config', short: 'Reserve the maximum', sec: 0 },
    { t: 'Reserve the maximum', short: 'Blocks and a block table', sec: 1 },
    { t: 'Blocks and a block table', short: 'Share a prefix once', sec: 2 },
    { t: 'Share a prefix once', short: 'Attention in tiles', sec: 3 },
    { t: 'Attention in tiles', short: 'What blocks cannot fix', sec: 4 },
    { t: 'What blocks cannot fix', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script
  var MAT = { A: 'green', B: 'orange', C: 'blue', D: 'purple', L: 'yellow' };

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  // notes in two columns at the same distance either side of the stage centre (x -1): left ('L') or right, from row `from`
  function side(items, on, s, from, y0) { return list(s === 'L' ? -292 : 290, y0 === undefined ? -150 : y0, items, on, from); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  // the memory floor: block k sits in row k / cols, column k % cols; rows 3 cells apart along U, blocks 5 cells along V
  function at(x0, y0, cols, k) { var r = Math.floor(k / cols), c = k % cols; return { x: x0 + 42 * r + 70 * c, y: y0 + 21 * r - 35 * c }; }
  // owner: one letter per block ('' = free); pale: blocks held but empty; hi: blocks to ring; fresh: blocks that pop in
  function floor(x0, y0, cols, owner, o) {
    o = o || {}; var out = '', order = [];
    for (var k = 0; k < owner.length; k++) order.push(k);
    // draw from the back (top-right) to the front (bottom-left): larger column first, then smaller row
    order.sort(function (a, b) { var ra = Math.floor(a / cols), ca = a % cols, rb = Math.floor(b / cols), cb = b % cols; return (ra - ca) - (rb - cb); });
    order.forEach(function (k) {
      var w = owner[k]; if (!w) return;
      var p = at(x0, y0, cols, k), pale = o.pale && o.pale.indexOf(k) >= 0;
      var g = D.Brick({ x: p.x, y: p.y, n: 2, mat: MAT[w], label: o.labels && o.labels[k] != null ? o.labels[k] : '', highlight: o.hi && o.hi.indexOf(k) >= 0, enter: o.fresh && o.fresh.indexOf(k) >= 0 });
      out += pale ? '<g opacity=".32">' + g + '</g>' : g;
    });
    return out;
  }

  // Step 1: bytes per token from a config; the GPU memory for weights, runtime and cache
  function size(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var L = {
      ca: D.Connect(T1.cfg, T1.app, { id: 'ca', variant: at1(1) ? 'solid' : 'dashed' }),
      ag: D.Connect(T1.app, T1.gpu, { id: 'ag', variant: at1(2) ? 'solid' : 'dashed' })
    };
    var mem = [{ f: 42.5 / 80, mat: 'purple' }];
    if (at1(2)) mem.push({ f: 5 / 80, mat: 'slab' }, { f: 32.5 / 80, mat: 'yellow' });
    var ents = D.Form({ x: T1.cfg.x, y: T1.cfg.y, title: 'config', rows: [{ label: '80' }, { label: '8' }, { label: '128' }], highlight: now(1) }) +
      D.App({ x: T1.app.x, y: T1.app.y, highlight: now(1) }) +
      D.Gpu({ x: T1.gpu.x, y: T1.gpu.y, memory: mem, highlight: now(0) || now(2) });
    var over = pill(T1.cfg, 'config.json') + pill(T1.app, 'the KV formula') + pill(T1.gpu, 'one GPU: 80 GB');
    over += side([['weights, 4-bit: 42.5 GB', 'violet']], now(0), 'L', 0, -122) + side([['the load test: 12 users', 'danger']], now(0), 'R', 0, -122);
    if (at1(1)) over += side([['80 layers, 8 KV heads, head 128', 'plain']], now(1), 'L', 1, -122) + side([['2 × 80 × 8 × 128 × 2 = 320 KiB', 'mint']], now(1), 'R', 1, -122);
    if (at1(2)) over += side([['runtime: 5 GB', 'plain']], now(2), 'L', 2, -122) + side([['cache: 32.5 GB, about 99,000 tokens', 'sand']], now(2), 'R', 2, -122);
    var m = mover();
    if (now(1)) { m.go('ca', 'c1', 'req'); m.go('ca', 'c2', 'req', { delay: 400 }); }
    if (now(2)) { m.go('ag', 'c3', 'mine'); m.go('ag', 'c4', 'mine', { delay: 400 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A config file gives 80 layers, 8 KV heads and a head size of 128 for Llama 3 70B, so each token needs 320 KiB of KV cache. The weights take 42.5 GB of an 80 GB GPU. After 5 GB for the runtime, 32.5 GB hold about 99,000 tokens.' };
  }

  // Step 2: version one reserves a full row for every request; most slots stay empty, and user 13 waits
  var F2 = { x0: -196, y0: 28, cols: 4 };
  function reserve(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var owner = 'AAAABBBBCCCCDDDD'.split(''), pale = [];
    for (var k = 0; k < 16; k++) if (!at1(2) || k % 4 !== 0) pale.push(k);
    var ents = floor(F2.x0, F2.y0, F2.cols, owner, { pale: pale, hi: now(2) ? [0, 4, 8, 12] : null, labels: at1(2) ? { 0: 'used', 4: 'used', 8: 'used', 12: 'used' } : null });
    var wait = G.person(238, 84);
    if (at1(1)) ents += D.Person({ x: wait.x, y: wait.y, role: 'customer', face: 'left', hold: 'phone', highlight: now(1), enter: now(1) });
    var over = P({ x: F2.x0 + 106, y: -112, text: 'one row: one request, 8,192 slots', tone: 'plain' });
    over += side([['reserved before the reply exists', 'sand']], now(0), 'L');
    if (at1(1)) over += enterG(now(1), pill(wait, 'user 13 waits', 'danger') + S({ x: wait.x + 42, y: 20, text: 'Any room for me?', from: 'person', tail: 'bl' })) +
      side([['99,000 ÷ 8,192 = 12 requests', 'danger']], now(1), 'R');
    if (at1(2)) over += side([['1,500 used of 8,192 slots', 'plain']], now(2), 'L', 1) + side([['less than a fifth holds data', 'danger']], now(2), 'R', 1);
    return { links: '', ents: ents, packets: '', over: over, anims: [],
      label: 'Version one reserves a full row of 8,192 token slots for every request. Only 12 requests fit, so user 13 waits. A typical request uses 1,500 tokens, and the rest of its row holds nothing.' };
  }

  // Step 3: version two hands out blocks anywhere; the block table of A maps logical 0, 1, 2 to physical 5, 2, 11
  var F3 = { x0: -84, y0: 28, cols: 4 }, TAB = G.form(-224, -14);
  function blocks(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var owner = new Array(16).fill('');
    owner[5] = 'A'; owner[2] = 'A';
    if (at1(1)) owner[11] = 'A';
    if (at1(2)) 'B0 B1 C3 B4 C6 D7 D8 C9 B10 D12 C13 B15'.split(' ').forEach(function (s) { owner[+s.slice(1)] = s[0]; });
    var labs = { 5: '0', 2: '1' }; if (at1(1)) labs[11] = '2';
    var ents = floor(F3.x0, F3.y0, F3.cols, owner, { labels: labs, hi: now(1) ? [5, 2, 11] : (now(0) ? [2] : null), fresh: now(0) ? [2] : (now(1) ? [11] : null) });
    if (at1(1)) ents += D.Form({ x: TAB.x, y: TAB.y, title: 'A', rows: [{ label: '5' }, { label: '2' }, { label: '11' }], highlight: now(1), enter: now(1) });
    var over = side([['a new block when the last one is full', 'mint']], now(0), 'L', 0, -136);
    if (at1(1)) over += enterG(now(1), pill(TAB, 'block table of A')) + side([['logical 0, 1, 2 → physical 5, 2, 11', 'violet']], now(1), 'R', 0, -136);
    if (at1(2)) over += side([['1,500 tokens: 94 blocks', 'plain']], now(2), 'L', 1, -136) + side([['65 requests fit, not 12', 'mint'], ['waste: part of one block', 'mint']], now(2), 'R', 1, -136);
    return { links: '', ents: ents, packets: '', over: over, anims: [],
      label: 'Version two hands out blocks of 16 tokens anywhere in GPU memory, one at a time. The block table of request A maps logical blocks 0, 1 and 2 to physical blocks 5, 2 and 11. Now 65 requests fit instead of 12.' };
  }

  // Step 4: three samples share blocks 0, 1, 2; copy-on-write gives two samples their own copy of block 2
  function share(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var rows = [['0', '1', at1(2) ? '3' : '2'], ['0', '1', at1(2) ? '4' : '2'], ['0', '1', '2']];
    var ents = '';
    T4.s.forEach(function (s, i) { ents += D.Form({ x: s.x, y: s.y, title: 's' + (i + 1), rows: rows[i].map(function (l) { return { label: l }; }), highlight: (now(1) && i === 0) || (now(2) && i < 2) }); });
    // the back block first, then the front ones
    [2, 1, 0].forEach(function (k) { var o = T4.b[k]; ents += D.Brick({ x: o.x, y: o.y, n: 2, mat: 'purple', label: String(k), highlight: now(1) && k === 2 }); });
    if (at1(2)) [3, 4].forEach(function (k) { var o = T4.b[k]; ents += D.Brick({ x: o.x, y: o.y, n: 2, mat: 'green', label: String(k), highlight: now(2), enter: now(2) }); });
    var over = pill(T4.s[2], 'three samples, one prompt');
    over += P({ x: T4.b[1].x, y: -32, text: at1(2) ? 'blocks 0, 1: count 3; block 2: count 1' : 'count 3 on each block', tone: 'violet' });
    over += side([['full blocks never change: safe to share', 'mint']], now(0), 'L', 0, -122);
    if (at1(1)) over += side([['s1 writes into the half-full block 2', 'sand'], ['copy that one block first', 'plain']], now(1), 'R', 0, -122);
    if (at1(2)) over += side([['5 blocks instead of 9', 'mint']], now(2), 'L', 1, -122) + enterG(now(2), P({ x: T4.b[4].x + 62, y: 80, text: 'copies for s1 and s2', tone: 'plain' }));
    return { links: '', ents: ents, packets: '', over: over, anims: [],
      label: 'Three samples of one prompt point at the same blocks 0, 1 and 2. When a sample writes into the half-full block 2, the server copies that block first. Two samples get copies 3 and 4, so the server holds 5 blocks instead of 9.' };
  }

  // Step 5: naive attention writes the N x N scores to HBM; FlashAttention streams tiles through the chip
  function tiles(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var L = {
      hc: D.Connect(T5.hbm, T5.chip, { id: 'hc', variant: 'solid' }),
      cs: D.Connect(T5.chip, T5.scores, { id: 'cs', variant: at1(1) ? 'off' : 'solid' })
    };
    var ents = D.Gpu({ x: T5.hbm.x, y: T5.hbm.y, memory: [{ f: .53, mat: 'purple' }, { f: .41, mat: 'yellow' }], highlight: now(1) }) +
      D.Model({ x: T5.chip.x, y: T5.chip.y, highlight: at1(1) }) +
      '<g opacity="' + (at1(1) ? .3 : 1) + '">' + D.Table({ x: T5.scores.x, y: T5.scores.y, rows: 6, cols: 6, header: false, highlight: now(0) }) + '</g>';
    var over = pill(T5.hbm, 'HBM: 1.5 to 2 TB/s') + P({ x: T5.chip.x, y: T5.chip.y - 44, text: 'the chip: SRAM, 19 TB/s', tone: 'plain' });
    over += pill(T5.scores, at1(1) ? 'never written' : 'N × N scores: 2 GiB per head', at1(1) ? 'mint' : 'danger');
    over += side([['32,768 tokens, one head, fp16', 'plain']], now(0), 'L', 0, -122) + side([['write it, then read it twice', 'danger']], now(0), 'R', 0, -122);
    if (at1(1)) over += side([['one tile of keys and values', 'violet']], now(1), 'L', 1, -122);
    if (at1(2)) over += side([['largest score so far', 'plain'], ['running sum, running output', 'plain']], now(2), 'R', 1, -122) + side([['exact: difference under 1e-15', 'mint']], now(2), 'L', 2, -122);
    var m = mover();
    if (now(0)) { m.go('hc', 't1', 'mine'); m.go('cs', 't2', 'req', { delay: 700 }); m.go('cs', 't3', 'req', { delay: 1100 }); }
    if (now(1)) { m.go('hc', 't4', 'mine'); m.go('hc', 't5', 'mine', { delay: 400 }); m.go('hc', 't6', 'mine', { delay: 800 }); }
    if (now(2)) { m.go('hc', 't7', 'mine'); m.go('hc', 't8', 'mine', { delay: 500 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Standard attention writes an N by N score matrix to HBM, 2 GiB per head at 32,768 tokens, and reads it back twice. FlashAttention loads one tile of keys and values into fast SRAM on the chip, keeps a running maximum, sum and output, and never writes the scores. The result is exact.' };
  }

  // Step 6: one long request still holds a third of the cache; a gate sets the maximum context
  var F6 = { x0: -70, y0: 21, cols: 4 };
  function limits(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var owner = 'LLLLABCDBC D'.split('').map(function (c) { return c === ' ' ? '' : c; });
    var ents = floor(F6.x0, F6.y0, F6.cols, owner, { hi: now(0) ? [0, 1, 2, 3] : null });
    var L = { ug: at1(2) ? D.Connect(T6.user, T6.gate, { id: 'ug', variant: 'solid' }) : null };
    if (at1(2)) ents += D.Person({ x: T6.user.x, y: T6.user.y, role: 'customer', face: 'right', hold: 'phone', enter: now(2) }) +
      D.Gate({ x: T6.gate.x, y: T6.gate.y, state: 'closed', highlight: now(2), enter: now(2) });
    var over = P({ x: F6.x0 + 84, y: -122, text: 'one request, 32,768 tokens: 10 GiB', tone: 'danger' });
    over += side([['about a third of the 32.5 GB', 'danger']], now(0), 'R');
    if (at1(1)) over += side([['blocks cut waste', 'mint'], ['tiles cut memory trips', 'mint']], now(1), 'L') + side([['a long request: full size', 'sand']], now(1), 'R', 1);
    if (at1(2)) over += enterG(now(2), pill(T6.gate, 'maximum context', 'violet') + S({ x: T6.user.x + 28, y: 0, text: '128k tokens, please', from: 'person', tail: 'bl' })) +
      side([['size for weights + the longest cache', 'violet']], now(2), 'R', 2);
    var m = mover();
    if (now(2) && L.ug) m.go('ug', 'u1', 'req');
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'One request at 32,768 tokens still holds 10 GiB of KV cache, about a third of the cache. Blocks cut waste and tiles cut memory trips, but a long request costs its full size. A gate sets the maximum context.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [size, reserve, blocks, share, tiles, limits][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var room = s === 0 ? [['37.5 GB, used for what?', 'warn'], ['320 KiB per token', 'warn'], ['About 99,000 tokens', 'good']][b]
      : s === 1 ? (b === 2 ? ['Held, mostly empty', 'bad'] : ['Reserved in advance', 'warn'])
      : s === 2 ? ['Used, block by block', 'good']
      : s === 3 ? (b === 2 ? ['5 blocks, not 9', 'good'] : ['Shared blocks', 'good'])
      : s === 4 ? ['Blocks, no waste', 'good']
      : (b === 0 ? ['A third for one request', 'bad'] : ['Capped per request', b === 2 ? 'good' : 'warn']);
    var users = s === 0 ? ['12 at a time', 'bad']
      : s === 1 ? (b === 0 ? ['Not counted yet', 'warn'] : ['12 at a time', 'bad'])
      : s === 2 ? (b === 2 ? ['65 at a time', 'good'] : ['12 at a time', 'bad'])
      : s < 5 ? ['65 at a time', 'good']
      : (b === 2 ? ['65, with a limit', 'good'] : ['Fewer, with long requests', 'warn']);
    var longp = s < 4 ? ['Not measured yet', 'warn']
      : s === 4 ? (b === 0 ? ['2 GiB of scores per head', 'bad'] : ['One tile at a time', 'good'])
      : (b === 0 ? ['10 GiB of cache', 'bad'] : (b === 1 ? ['Still its full size', 'warn'] : ['Capped by a limit', 'good']));
    return [['How much room is left?', room[0], room[1]], ['How many users fit?', users[0], users[1]], ['What does a long prompt cost?', longp[0], longp[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d10', title: 'KV cache blocks and FlashAttention by hand', level: 'Intermediate',
    legend: [['config or score', '#f3b47f'], ['keys and values', '#b79ce6'], ['one colour: one request', '#9fd28f']],
    viewBox: [-441, -179, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.958, "beats": [{"t": 0.5, "d": 9.185, "text": "The weights of Llama 3.1 70B take 42.5 GB of an 80 GB GPU. Yet the load test fits only 12 users."}, {"t": 10.435, "d": 7.991, "text": "Each token keeps a key and a value in every layer, for every KV head. For this model, that comes to 320 KiB per token."}, {"t": 19.176, "d": 8.482, "text": "After 5 GB for the runtime, 32.5 GB remain for the cache. About 99,000 tokens fit, for all users together."}], "rule": ["insight", "Key idea", "Plan GPU memory as the weights plus the KV cache."]}, {"dur": 24.091, "beats": [{"t": 0.5, "d": 6.623, "text": "Version one reserves 8,192 token slots for every request, before the reply exists."}, {"t": 7.873, "d": 7.816, "text": "99,000 tokens divided by 8,192 gives 12 requests. Every other user waits."}, {"t": 16.438, "d": 6.353, "text": "A typical request uses 1,500 tokens, less than a fifth of its slots. The rest holds nothing."}], "rule": ["warn", "Watch out", "Reserved slots block other requests, even when they hold nothing."]}, {"dur": 21.54, "beats": [{"t": 0.5, "d": 5.906, "text": "Version two hands out blocks of 16 tokens, one at a time, as the reply grows."}, {"t": 7.156, "d": 5.408, "text": "A block table maps logical blocks 0, 1 and 2 to physical blocks anywhere in memory."}, {"t": 13.314, "d": 6.926, "text": "A request of 1,500 tokens holds 94 blocks. Now 65 requests fit instead of 12."}], "rule": ["tip", "Tip", "Reserve memory for the tokens you have, and add more when they arrive."]}, {"dur": 21.28, "beats": [{"t": 0.5, "d": 5.892, "text": "Three samples of one prompt point at the same three blocks. Each block has a count of 3."}, {"t": 7.142, "d": 6.088, "text": "A sample wants to write into the last block, which is half full. The server copies that one block for it."}, {"t": 13.979, "d": 6.0, "text": "Two samples copy the last block, and the third keeps it. The server holds 5 blocks instead of 9."}], "rule": ["insight", "Key idea", "Copy a shared block only when a request must change it."]}, {"dur": 26.64, "beats": [{"t": 0.5, "d": 11.088, "text": "At 32,768 tokens, one head needs a score matrix of 2 GiB. Standard attention writes it to HBM, and reads it back twice."}, {"t": 12.338, "d": 6.273, "text": "FlashAttention loads one tile of keys and values into fast SRAM, and scores only that tile."}, {"t": 19.362, "d": 5.978, "text": "A running maximum and a running sum fix the softmax as tiles arrive. The result is exact."}], "rule": ["insight", "Key idea", "Same math, fewer trips to memory."]}, {"dur": 21.669, "beats": [{"t": 0.5, "d": 5.542, "text": "One request at 32,768 tokens still holds 10 GiB of KV cache, about a third of the 32.5 GB."}, {"t": 6.792, "d": 6.924, "text": "Blocks cut waste, and tiles cut memory trips. A long request still costs its full size."}, {"t": 14.466, "d": 5.903, "text": "So set a maximum context, and size the GPU for the weights plus the longest cache that you allow."}], "rule": ["next", "Next", "Lesson 102: Long context without quadratic cost cuts the cost of long context itself."]}]} };
  window.LESSON_STAGE = keep;
})();

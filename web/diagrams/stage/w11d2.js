/* w11d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d2 · Running models locally: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Step 1 is a cross around a signpost (the base URL in llm.py): your app -(U)-> signpost, then -(V)-> Ollama,
   -(U)-> LM Studio and -(-V)-> MLX, each a server.
   Steps 2, 4 and 5 share one memory tray (a Budget along V, 27 cells of 1 GB, the red wall at about 27 GB, or 25 GiB: the GPU
   share of a 32 GB Mac). In steps 2 and 4 a model -(V)-> the tray; in step 5 your app -(U)-> Ollama -(V)-> the tray.
   Step 3 is quantization by hand: four 16-bit weights as bricks along V, each -(U)-> its 4-bit whole number.
   Step 6: your app -(-V)-> Ollama, and the internet (a globe) -(U)-> a gate (the bind address) -(U)-> Ollama.
   All steps are iso. Notes are pills on free cells: upper left and lower right of the tray.
   Each step is a run of beats (content/w11d2.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var R = { app: G.app(-140, -84), sign: G.signpost(0, -14), oll: G.server(140, -84), lms: G.server(140, 56), mlx: G.server(-140, 56) };   // the hub near the centre
  var TR = G.budget(70, -21, 27), MO = G.model(-168, 98);
  var TU = { app: G.app(-308, 28), oll: G.server(-168, 98), watch: G.stopwatch(-364, -126) };
  var QB = [[-168, 42], [-112, 14], [-56, -14], [0, -42]];   // the 16-bit row along V; the 4-bit row is 6 cells along U
  var QV = ['0.12', '-0.31', '0.05', '0.27'], QI = ['3', '-7', '1', '6'];
  var SF = { app: G.app(238, -63), oll: G.server(70, 21), gate: G.gate(-70, -49), web: G.globe(-196, -112), key: G.key(-112, 28) };   // centred
  var COL = 300;
  var STEPS = [
    { t: 'Three runners on a Mac', short: 'Weights', sec: 0 },
    { t: 'Memory for the weights', short: 'Quantization', sec: 1 },
    { t: 'Quantization by hand', short: 'KV cache', sec: 1 },
    { t: 'The KV cache grows', short: 'Tuning', sec: 2 },
    { t: 'Tuning Ollama', short: 'Safety', sec: 3 },
    { t: 'A local server is still a server', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 4, 4, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  // two note columns at the same distance either side of the stage centre (x 22): at the top (side), or along the
  // memory tray, top left (ul, or ml under the stopwatch's label) and bottom right (lr)
  function side(items, on, s, from) { return list(s === 'L' ? -256 : COL, -150, items, on, from); }
  function ul(items, on, from) { return list(-241, -160, items, on, from); }
  function ml(items, on, from) { return list(-241, -80, items, on, from); }
  function lr(items, on, from) { return list(285, 60, items, on, from); }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  function tray(parts, hi, enter) { return D.Budget({ x: TR.x, y: TR.y, cap: 27, parts: parts, highlight: hi, enter: enter }); }
  var TRAY_PILL = function (tone) { return P({ x: 300, y: -150, text: 'GPU memory: 25 GiB (27 GB), 1 GB a cell', tone: tone || 'plain' }); };

  // Step 1: the base URL in llm.py picks one of three runners
  function runners(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {}, alt = at(1);
    L.as = D.Connect(R.app, R.sign, { id: 'as', variant: 'solid' });
    L.so = D.Connect(R.sign, R.oll, { id: 'so', variant: now(0) || now(2) ? 'solid' : 'dashed' });
    L.sm = D.Connect(R.sign, R.mlx, { id: 'sm', variant: now(1) ? 'solid' : 'dashed' });
    L.sl = D.Connect(R.sign, R.lms, { id: 'sl', variant: now(1) ? 'solid' : 'dashed' });
    var ents = D.Server({ x: R.oll.x, y: R.oll.y, units: 2, mat: 'blue', highlight: now(0) || now(2) }) +
      D.Server({ x: R.mlx.x, y: R.mlx.y, units: 2, mat: 'blue', highlight: now(1), dim: !alt }) +
      D.Signpost({ x: R.sign.x, y: R.sign.y, arms: [{ dir: 'V', label: 'Ollama', on: !now(1) }, { dir: '-V', label: 'MLX', on: now(1) }, { dir: 'U', label: 'Studio', on: now(1) }], highlight: now(1) }) +
      D.Server({ x: R.lms.x, y: R.lms.y, units: 2, mat: 'blue', highlight: now(1), dim: !alt }) +
      D.App({ x: R.app.x, y: R.app.y, label: 'app' });
    var over = pill(R.app, 'your app: llm.py') + pill(R.oll, 'Ollama: port 11434', now(0) ? 'mint' : 'plain') +
      pill(R.mlx, 'MLX, from Apple', now(1) ? 'mint' : 'plain') + pill(R.lms, 'LM Studio: port 1234', now(1) ? 'mint' : 'plain');
    over += P({ x: R.sign.x, y: R.sign.y - 96, text: 'the base URL picks the runner', tone: 'sand' });
    if (now(0)) over += side([['Ollama: the course default', 'mint']], true, 'L') + side([['one app, one pull, one API', 'plain']], true, 'R');
    if (now(1)) over += side([['all three speak the OpenAI API', 'mint']], true, 'L') + side([['to switch: change only the base URL', 'sand']], true, 'R');
    if (now(2)) over += side([['one pool of memory for CPU and GPU', 'mint']], true, 'L') + side([['32 GB test Mac: about 25 GiB for the GPU', 'sand'], ['other Macs differ', 'plain']], true, 'R');
    var m = mover();
    if (now(0) || now(2)) { m.go('as', 'q', 'req'); m.go('so', 'q2', 'req', { delay: 1200 }); m.go('so', 'a', 'back', { delay: 2400, back: true }); }
    if (now(1)) { m.go('as', 'q', 'req'); m.go('sm', 'q2', 'req', { delay: 1200 }); m.go('sl', 'q3', 'req', { delay: 1200 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Your app sends requests through llm.py to a signpost, the base URL. The signpost points to three runners, each a server on your Mac: Ollama on port 11434, MLX from Apple, and LM Studio on port 1234. All three speak the OpenAI API, and the CPU and the GPU share one pool of memory.' };
  }

  // Step 2: the weights fill the memory tray
  function weights(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {};
    L.mt = D.Connect(MO, TR, { id: 'mt', variant: 'solid' });
    var parts = b === 0 ? [{ n: 16, label: '8B in bf16: 16 GB', mat: 'blue' }]
      : [{ n: 5, label: '4-bit: 5 GB', mat: 'blue' }, { n: 11, label: 'free again: 11 GB', mat: 'blue', dim: true }];
    var ents = tray(parts, true) + D.Model({ x: MO.x, y: MO.y, mat: 'blue', highlight: now(0) });
    var over = pill(MO, '8B model') + TRAY_PILL();
    over += ul([['memory = parameters × bytes per weight', 'sand']], now(0) || now(1)) + lr([[b === 0 ? 'bf16: 2 bytes per weight' : '4-bit: about half a byte per weight', 'mint']], now(0) || now(1));
    if (now(0)) over += ul([['70B in bf16: about 140 GB', 'danger']], true, 1);
    if (now(2)) over += ul([['llama.cpp, 8B model:', 'plain'], ['Q4_K_M: 4.58 GiB, about 72 tokens/s', 'mint']], true, 1) + lr([['Q8_0: 7.95 GiB, about 51 tokens/s', 'sand'], ['F16: 14.96 GiB, about 29 tokens/s', 'sand']], true, 1);
    var m = mover();
    if (now(0) || now(1)) m.go('mt', 'w', 'write', { duration: 1400 });
    if (now(2)) { m.go('mt', 'w', 'write', { duration: 900 }); m.go('mt', 'w2', 'write', { duration: 900, delay: 900 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'An 8B model loads its weights into a memory tray of 27 cells, one GB each, with a red wall at about 27 GB. In bf16 the weights fill 16 cells. At 4-bit they fill 5 cells, and 11 GB are free again. A table of llama.cpp results shows smaller files run faster.' };
  }

  // Step 3: four weights become a scale and four small whole numbers
  function quant(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var L = {}, ents = '', over = '', m = mover();
    var lo = QB.map(function (p) { return [p[0] + 84, p[1] + 42]; });
    if (at(1)) QB.forEach(function (p, i) {
      L['q' + i] = D.Connect(G.brick(p[0], p[1], 2), G.brick(lo[i][0], lo[i][1], 1), { id: 'q' + i, variant: 'solid' });
      if (now(1)) m.go('q' + i, 'v' + i, 'mine', { delay: i * 250 });
    });
    QB.forEach(function (p, i) { ents += D.Brick({ x: p[0], y: p[1], n: 2, mat: 'blue', label: QV[i], highlight: now(2) && i === 0 }); });
    if (at(1)) lo.forEach(function (p, i) { ents += D.Brick({ x: p[0], y: p[1], n: 1, mat: 'purple', label: QI[i], enter: now(1), highlight: now(2) && i === 0 }); });
    over += P({ x: QB[0][0] - 34, y: -30, text: '16-bit weights', tone: now(0) ? 'mint' : 'plain' });
    over += side([['4 bits: only 16 levels, -7 to 7 here', 'sand']], now(0), 'L');
    if (at(1)) {
      over += P({ x: QB[0][0] + 236, y: 120, text: '4-bit whole numbers', tone: now(1) ? 'mint' : 'plain' });
      over += enterG(now(1), P({ x: QB[0][0] + 406, y: 70, text: 'one scale: 0.31 ÷ 7, about 0.044', tone: 'violet' }));
    }
    if (now(2)) over += side([['multiply back: 3 × 0.044 ≈ 0.13', 'mint'], ['the rounding error is lost for good', 'danger']], true, 'L', 1) + side([['a study: 4-bit close to 8-bit quality', 'sand'], ['test it on your own cases', 'mint']], true, 'R');
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Four blue bricks hold four 16-bit weights: 0.12, minus 0.31, 0.05 and 0.27. One scale for the block, 0.31 divided by 7, turns each into a small purple brick: 3, minus 7, 1 and 6. To use a weight, multiply back: 3 times 0.044 is about 0.13.' };
  }

  // Step 4: the KV cache grows with the context, next to the 4-bit weights
  function cache(b) {
    var now = function (k) { return b === k; };
    var L = {};
    L.mt = D.Connect(MO, TR, { id: 'mt', variant: 'solid' });
    var kv = [1, 4, 17, 1][b];
    var parts = [{ n: 5, label: 'weights: 5 GB', mat: 'blue' }, { n: kv, label: kv > 3 ? 'KV cache: ' + (kv === 4 ? '4.3' : '17') + ' GB' : '', mat: 'yellow' }];
    var ents = tray(parts, now(2), false) + D.Model({ x: MO.x, y: MO.y, mat: 'blue' });
    var over = pill(MO, '8B model, 4-bit') + TRAY_PILL(now(2) ? 'sand' : 'plain');
    if (now(0)) over += ul([['each layer saves a key and a value per token', 'sand'], ['2 × layers × KV heads × head size × 2 bytes', 'plain']], true) + lr([['example 8B: about 131 KB per token', 'mint']], true);
    if (now(1)) over += ul([['4,096 tokens: about 0.5 GB', 'mint']], true) + lr([['32,768 tokens: about 4.3 GB', 'sand']], true);
    if (now(2)) over += ul([['131,072 tokens: about 17 GB', 'danger']], true) + lr([['5 + 17 = 22 GB: most of the tray', 'sand']], true);
    if (now(3)) {
      over += ul([['Ollama default: about 4,000 tokens', 'sand'], ['(on GPUs under 24 GiB)', 'plain']], true);
      over += lr([['longer text: cut, with no error', 'danger'], ['raise num_ctx on purpose', 'mint']], true);
    }
    var m = mover();
    m.go('mt', 't1', 'req', { duration: 1000 });
    m.go('mt', 't2', 'req', { duration: 1000, delay: 500 });
    if (now(2)) m.go('mt', 't3', 'req', { duration: 1000, delay: 1000 });
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'The memory tray holds 5 GB of 4-bit weights and a yellow KV cache. The cache grows with each token: about 0.5 GB at 4,096 tokens, 4.3 GB at 32,768 and 17 GB at 131,072, where the total fills most of the tray. Ollama starts with a window of about 4,000 tokens and cuts longer text with no error.' };
  }

  // Step 5: Ollama settings change what sits in the tray
  function tune(b) {
    var now = function (k) { return b === k; };
    var L = {};
    L.ao = D.Connect(TU.app, TU.oll, { id: 'ao', variant: 'solid' });
    L.ot = D.Connect(TU.oll, TR, { id: 'ot', variant: 'solid' });
    var parts = b === 0 ? [{ n: 5, label: 'weights: 5 GB', mat: 'blue' }, { n: 1, mat: 'yellow' }]
      : b === 1 ? [{ n: 24, label: 'weights: 24 GB', mat: 'blue' }, { n: 5, label: 'cache', mat: 'yellow' }]
      : b === 2 ? [{ n: 5, label: 'weights: 5 GB', mat: 'blue' }, { n: 4, label: 'cache 1', mat: 'yellow' }, { n: 4, label: 'cache 2', mat: 'yellow' }]
      : [{ n: 5, label: 'weights: 5 GB', mat: 'blue' }, { n: 2, mat: 'yellow' }, { n: 2, mat: 'yellow' }];
    var ents = tray(parts, now(1)) + D.Server({ x: TU.oll.x, y: TU.oll.y, units: 2, mat: 'blue', highlight: now(0) }) +
      D.App({ x: TU.app.x, y: TU.app.y, label: 'app' }) + D.Stopwatch({ x: TU.watch.x, y: TU.watch.y, value: now(0) ? .95 : .2, highlight: now(0) });
    var over = pill(TU.app, 'your app') + pill(TU.oll, 'Ollama') + TRAY_PILL(now(1) ? 'danger' : 'plain');
    over += P({ x: -236, y: -112, text: 'keep_alive: 5 minutes, then unload', tone: now(0) ? 'mint' : 'plain' });
    if (now(0)) over += ml([['cold start: a few seconds to load', 'sand']], true) + lr([['warm start: milliseconds', 'mint']], true);
    if (now(1)) over += ml([['ollama ps: 48%/52% CPU/GPU', 'danger']], true) + lr([['the spill runs on the CPU: much slower', 'danger'], ['sizes here are an example', 'plain']], true);
    if (now(2)) over += ml([['OLLAMA_NUM_PARALLEL=2', 'sand']], true) + lr([['one cache per request', 'sand']], true);
    if (now(3)) over += ml([['OLLAMA_KV_CACHE_TYPE=q8_0', 'mint']], true) + lr([['each cache: about half', 'mint'], ['needs OLLAMA_FLASH_ATTENTION=1', 'sand']], true);
    var m = mover();
    if (now(0)) { m.go('ot', 'w', 'write', { duration: 1500 }); m.go('ao', 'q', 'req', { delay: 1500 }); m.go('ao', 'a', 'back', { delay: 2700, back: true }); }
    if (now(1)) m.go('ot', 'w', 'write', { duration: 1500 });
    if (now(2) || now(3)) { m.go('ao', 'q', 'req'); m.go('ao', 'q2', 'req', { delay: 400 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Your app calls Ollama, which loads the model into the memory tray. A stopwatch shows keep_alive: the model stays loaded for 5 minutes. A model too big for the tray spills, and that part runs on the CPU. With two parallel requests the tray holds two caches; a q8_0 cache type halves each one.' };
  }

  // Step 6: the bind address is a gate between the internet and Ollama
  function safe(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var open = now(1);
    var L = {};
    L.ao = D.Connect(SF.app, SF.oll, { id: 'ao', variant: 'solid' });
    L.wg = D.Connect(SF.web, SF.gate, { id: 'wg', variant: open ? 'solid' : 'dashed' });
    L.go = D.Connect(SF.gate, SF.oll, { id: 'go', variant: open ? 'solid' : 'off' });
    var ents = D.Globe({ x: SF.web.x, y: SF.web.y, highlight: open }) +
      D.Gate({ x: SF.gate.x, y: SF.gate.y, state: open ? 'open' : 'closed', highlight: now(0) || now(2) }) +
      D.Server({ x: SF.oll.x, y: SF.oll.y, units: 2, mat: 'blue', leds: open ? ['#e5534b', '#e5534b'] : null }) +
      (now(2) ? D.Key({ x: SF.key.x, y: SF.key.y, enter: true }) : '') +
      D.App({ x: SF.app.x, y: SF.app.y, label: 'app' });
    var over = pill(SF.app, 'your app, on your Mac') + pill(SF.oll, 'Ollama: port 11434') + pill(SF.web, 'the internet') +
      P({ x: SF.gate.x + 78, y: SF.gate.y - 75, text: open ? 'OLLAMA_HOST: every network' : 'bind address: 127.0.0.1', tone: open ? 'danger' : 'mint' });
    if (now(2)) over += pill(SF.key, 'a login check', 'mint');
    if (now(1)) over += list(-213, 106, [['Cisco, Sep 2025: 1,139 open servers', 'sand'], ['strangers use your models', 'danger']], true) + list(257, 106, [['others burn your compute', 'danger'], ['others copy or change a model', 'danger']], true);
    if (now(2)) over += list(-213, 106, [['a proxy that checks a login', 'mint'], ['a firewall or a VPN', 'mint']], true) + list(257, 106, [['rate limits', 'mint'], ['check the hash of each model file', 'mint']], true);
    var m = mover();
    m.go('ao', 'q', 'req'); m.go('ao', 'a', 'back', { delay: 1200, back: true });
    m.go('wg', 'x', 'poison', { duration: 1300 });
    if (open) { m.go('go', 'x2', 'poison', { delay: 1300 }); m.go('wg', 'x3', 'poison', { duration: 1300, delay: 700 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Your app calls Ollama on your own Mac. Requests from the internet meet a gate, the bind address. On 127.0.0.1 the gate stays closed. With OLLAMA_HOST set to every network, the gate opens and strangers reach the server. A login check, a firewall and rate limits close it again.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 0) return runners(b);
    if (s === 1) return weights(b);
    if (s === 2) return quant(b);
    if (s === 3) return cache(b);
    if (s === 4) return tune(b);
    return safe(b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var run = s === 0 ? [['Ollama, the default', 'good'], ['Any of three, by base URL', 'good'], ['Ollama, the default', 'good']][b]
      : s === 4 ? ['Ollama, tuned', 'good'] : s === 5 ? ['Ollama, on your Mac', 'good'] : ['Ollama', 'good'];
    var mem = s === 0 ? (b < 2 ? ['Not sized yet', 'warn'] : ['About 25 GiB for the GPU', 'good'])
      : s === 1 ? [['Weights: 16 GB', 'warn'], ['Weights: 5 GB', 'good'], ['5 GB, and faster', 'good']][b]
      : s === 2 ? ['Half a byte per weight', 'good']
      : s === 3 ? [['5 GB, plus 131 KB a token', 'good'], ['5 GB, plus a 4.3 GB cache', 'good'], ['22 GB: most of the tray', 'warn'], ['5 GB, plus a 0.5 GB cache', 'good']][b]
      : s === 4 ? [['5 GB, loaded for 5 minutes', 'good'], ['Too big: part on the CPU', 'bad'], ['Two caches: 13 GB', 'warn'], ['Smaller caches: 9 GB', 'good']][b]
      : ['Sized and tuned', 'good'];
    var risk = s === 0 ? ['Nothing yet', 'good']
      : s === 1 ? [['16 GB fills most memory', 'warn'], ['Some quality loss', 'warn'], ['Some quality loss', 'warn']][b]
      : s === 2 ? ['Rounding error, lost for good', 'warn']
      : s === 3 ? [['The cache grows quietly', 'warn'], ['The cache grows quietly', 'warn'], ['A spill to the CPU: slow', 'bad'], ['Long text cut, no error', 'bad']][b]
      : s === 4 ? [['A cold start: seconds', 'warn'], ['CPU split: much slower', 'bad'], ['Cache memory doubles', 'warn'], ['Needs Flash Attention', 'warn']][b]
      : [['Only your Mac can reach it', 'good'], ['Strangers can reach it', 'bad'], ['Locked behind a login', 'good']][b];
    return [['Which runner?', run[0], run[1]], ['How much memory?', mem[0], mem[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d2', title: 'Running models locally', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['reply', '#9fd28f'], ['weights file', '#5d5466', 1], ['weight value', '#b79ce6'], ['stranger', '#e5534b', 1]],
    viewBox: [-418, -185, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.249, "beats": [{"t": 0.5, "d": 5.354, "text": "Your app sends a request through llm.py to Ollama, the default runner in this course."}, {"t": 6.604, "d": 9.493, "text": "MLX from Apple and LM Studio also speak the OpenAI API. To switch, you change only the base URL."}, {"t": 16.846, "d": 10.103, "text": "On a Mac, the CPU and the GPU share one pool of memory. On the 32 GB test Mac, the GPU gets about 25 GiB."}], "rule": ["tip", "Tip", "Change only the base URL in llm.py to switch runners."]}, {"dur": 27.598, "beats": [{"t": 0.5, "d": 9.869, "text": "Weight memory is parameters times bytes per weight. An 8B model in bf16 takes 2 bytes per weight, so about 16 GB."}, {"t": 11.119, "d": 7.756, "text": "At 4-bit, each weight takes about half a byte. The same model now needs about 5 GB, and 11 GB are free again."}, {"t": 19.625, "d": 6.673, "text": "Smaller files also run faster. To write each new token, the model reads every weight from memory once."}], "rule": ["insight", "Key idea", "Fewer bytes per weight usually also mean more tokens per second."]}, {"dur": 36.945, "beats": [{"t": 0.5, "d": 10.894, "text": "Take a block of four weights: 0.12, -0.31, 0.05 and 0.27. At 4 bits, you get only 16 levels."}, {"t": 12.144, "d": 11.282, "text": "Store one scale for the block: 0.31 divided by 7, about 0.044. Each weight becomes a small whole number: 3, -7, 1 and 6."}, {"t": 24.176, "d": 11.469, "text": "To use a weight, multiply back: 3 times 0.044 is about 0.13. The rounding error is lost for good, so test on your own cases."}], "rule": ["warn", "Watch out", "Quantization loses detail for good, as JPEG quality does. Test it on your own cases."]}, {"dur": 44.968, "beats": [{"t": 0.5, "d": 8.767, "text": "Each layer saves a key and a value for every token. For an example 8B shape, that comes to about 131 KB per token."}, {"t": 10.017, "d": 8.124, "text": "At about 4,000 tokens, the cache needs about half a GB. At about 33,000 tokens, it needs about 4.3 GB."}, {"t": 18.891, "d": 10.995, "text": "At about 131,000 tokens, the cache takes about 17 GB. With the 5 GB of weights, the total is about 22 GB, most of the GPU share."}, {"t": 30.636, "d": 13.033, "text": "For this reason, Ollama starts with a window of about 4,000 tokens under 24 GB of GPU memory. On the llamacpp runner, it cuts longer text with no error, so raise the window on purpose."}], "rule": ["warn", "Watch out", "Ollama cuts text past the window without an error."]}, {"dur": 31.342, "beats": [{"t": 0.5, "d": 8.46, "text": "After the last request, Ollama keeps the model loaded for 5 minutes. A cold start takes seconds, and a warm start takes milliseconds."}, {"t": 9.71, "d": 8.07, "text": "If the model does not fit, part of it runs on the CPU, and that part is much slower. ollama ps shows the split."}, {"t": 18.53, "d": 5.29, "text": "With two parallel requests, each request gets its own cache. The cache memory doubles."}, {"t": 24.57, "d": 5.472, "text": "A q8_0 cache type roughly halves each cache. It needs Flash Attention turned on."}], "rule": ["tip", "Tip", "A CPU/GPU split in ollama ps means the model did not fit. Lower the context first."]}, {"dur": 26.552, "beats": [{"t": 0.5, "d": 7.142, "text": "By default, Ollama listens on 127.0.0.1, port 11434. Only programs on your own Mac can reach it."}, {"t": 8.392, "d": 8.627, "text": "Set OLLAMA_HOST to every network, and strangers can reach it. In September 2025, Cisco found 1,139 open Ollama servers."}, {"t": 17.769, "d": 7.483, "text": "For a shared server, add a proxy that checks a login, a firewall and rate limits. Also check the hash of each model file."}], "rule": ["next", "Next", "Lesson 95: When fine-tuning is worth it asks when fine-tuning a model is worth the work."]}]} };
  window.LESSON_STAGE = keep;
})();

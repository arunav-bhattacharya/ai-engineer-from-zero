/* w11d11: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w11d11 · Long context without quadratic cost: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   An attention mask is a PairGrid floor tile: row i (along U) is the token that looks, column j (along V) the key it
   reads. Violet cells are pairs that are read, green cells are pairs read for another reason (a sink, a global token
   or a random key), and dashed cells are skipped.
   Step 1: the contract -(U)-> the model -(V)-> the full mask, 8 then 16 tokens.
   Step 2: the same chain with a window of 3; the reach through the layers; a rolling buffer of 3 slots.
   Step 3: four masks in a diamond: dilated, a global token, random keys, learned picks.
   Step 4: the config -(U)-> your script -(V)-> the KV cache per layer, then hybrid against all global at 128k.
   Step 5: a long chat -(U)-> the model -(V)-> a window that drops, the sink scores, then a window plus sinks.
   Step 6: the card and the config; a recall test at 3 depths; found at 95% and 50%, missed at 5%.
   Numbers come from w11/window_attention.py, w11/long_context_kv.py and the worked example. All steps are iso. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var N8 = 8, C8 = 11;
  var T1 = { doc: G.docs(-280, -42), model: G.model(-140, 28), grid: G.pairGrid(28, -56, N8, C8) };   // between the two note columns
  var T1A = shifted(T1, 0, 42);   // step 1 alone: the same chain 42 px lower, as its notes are
  var BUF = [{ x: 196, y: 28 }, { x: 126, y: 63 }, { x: 56, y: 98 }];
  var Q3 = { a: G.pairGrid(-182, -7, N8, 9), b: G.pairGrid(-14, -91, N8, 9), c: G.pairGrid(-14, 77, N8, 9), d: G.pairGrid(154, -7, N8, 9) };   // the diamond on the centre
  var T4 = { cfg: G.form(-224, -14), app: G.app(-112, 42), chart: { x: 84, y: -56 } };
  var T5 = { user: G.person(-280, -28), model: G.model(-140, 42), grid: G.pairGrid(28, -42, N8, C8) };
  var T6 = { doc: G.docs(-350, -7), app: G.app(-238, 49), model: G.model(-98, -21) };
  var STEPS = [
    { t: 'Count the pairs', short: 'A sliding window', sec: 0 },
    { t: 'A sliding window', short: 'Other sparse shapes', sec: 1 },
    { t: 'Gaps, global tokens, learned picks', short: 'Window and global layers', sec: 2 },
    { t: 'Window layers and global layers', short: 'Attention sinks', sec: 3 },
    { t: 'Attention sinks', short: 'Test recall at depth', sec: 4 },
    { t: 'Test recall at depth', short: '', sec: 4 }
  ];
  var NB = [3, 3, 3, 3, 3, 3];  // beats per step, as in the tour script

  function enterG(on, svg) { return '<g class="' + (on ? 'ido-enter' : '') + '">' + svg + '</g>'; }
  function pill(o, text, tone, extra) { return P({ x: o.x, y: G.under(o, extra), text: text, tone: tone || 'plain' }); }
  function list(x, y0, items, on, from) {
    var out = '';
    items.forEach(function (t, i) { out += P({ x: x, y: y0 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
    return enterG(on, out);
  }
  // notes in two columns at the same distance either side of the stage centre (x -4): left ('L') or right, from row `from`
  function side(items, on, s, from, y0) { return list(s === 'L' ? -298 : 290, y0 === undefined ? -150 : y0, items, on, from); }
  function shifted(T, dx, dy) { var o = {}; Object.keys(T).forEach(function (k) { o[k] = Object.assign({}, T[k], { x: T[k].x + dx, y: T[k].y + dy }); }); return o; }
  function links(L) { return Object.keys(L).map(function (k) { return L[k] ? L[k].svg : ''; }).join(''); }
  function mover() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); },
      pk: function () { return pk; }, anims: anims
    };
  }
  // masks: n x n arrays of 0 (skipped), 1 (read) and 2 (read for another reason)
  function mask(n, f) { var m = []; for (var q = 0; q < n; q++) { m.push([]); for (var k = 0; k < n; k++) m[q].push(k > q ? 0 : f(q, k)); } return m; }
  var FULL = function (n) { return mask(n, function () { return 1; }); };
  var WIN = function (n, w) { return mask(n, function (q, k) { return q - k < w ? 1 : 0; }); };
  var DIL = mask(8, function (q, k) { return (q - k) % 2 === 0 && q - k < 6 ? 1 : 0; });
  var GLOB = mask(8, function (q, k) { return q - k < 3 ? 1 : (q === 4 || k === 4 ? 2 : 0); });
  var RAND = mask(8, function (q, k) { return q - k < 3 ? 1 : ([[4, 0], [5, 1], [6, 0], [7, 3]].some(function (p) { return p[0] === q && p[1] === k; }) ? 2 : 0); });
  var PICK = { 3: [0, 2, 3], 4: [1, 3, 4], 5: [0, 3, 5], 6: [2, 4, 6], 7: [1, 5, 7] };
  var LEARN = mask(8, function (q, k) { return q < 3 ? 1 : (PICK[q].indexOf(k) >= 0 ? 1 : 0); });
  var SINK = mask(8, function (q, k) { return q - k < 3 ? 1 : (k < 2 ? 2 : 0); });
  function grid(o, n, c, pat, extra) { return D.PairGrid(Object.assign({ x: o.x, y: o.y, n: n, c: c, pat: pat }, extra || {})); }

  // Step 1: the contract goes in; the full mask has a triangle of pairs
  function pairs(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var L = {
      dm: D.Connect(T1A.doc, T1A.model, { id: 'dm', variant: 'solid' }),
      mg: D.Connect(T1A.model, T1A.grid, { id: 'mg', variant: at1(1) ? 'solid' : 'dashed' })
    };
    var big = at1(2), n = big ? 16 : 8, c = big ? 5.5 : C8;
    var ents = D.Docs({ x: T1A.doc.x, y: T1A.doc.y, highlight: now(0) }) +
      D.Model({ x: T1A.model.x, y: T1A.model.y, highlight: now(0) }) +
      grid(T1A.grid, n, c, FULL(n), { highlight: now(1) || now(2), enter: now(2) });
    var over = pill(T1A.doc, 'a 30,000-token contract') + P({ x: T1A.model.x, y: T1A.model.y - 40, text: 'card: 32k context', tone: 'plain' });
    over += pill(T1A.grid, big ? '16 tokens: 136 pairs' : '8 tokens: 36 pairs', big ? 'danger' : 'violet', 8);
    if (now(0)) over += enterG(true, S({ x: T1A.model.x + 114, y: 138, text: 'Page 2 has no late-fee clause.', from: 'bot', verdict: 'wrong', tail: 'tl', max: 260 }));
    over += side([['the answer misses page 2', 'danger']], now(0), 'R', 0, -108);
    if (at1(1)) over += side([['each token reads itself and all before', 'plain']], now(1), 'L', 0, -108) + side([['N × (N + 1) / 2 pairs', 'violet']], now(1), 'R', 1, -108);
    if (at1(2)) over += side([['twice the tokens: about 4 times the pairs', 'danger']], now(2), 'L', 1, -108) + side([['131,072 tokens: 8.6 billion pairs', 'danger']], now(2), 'R', 2, -108);
    var m = mover();
    if (now(0)) { m.go('dm', 'p1', 'req'); m.go('dm', 'p2', 'req', { delay: 450 }); }
    if (now(1)) { m.go('mg', 'p3', 'mine'); m.go('mg', 'p4', 'mine', { delay: 450 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A 30,000-token contract goes to a model with a 32k card, and the answer misses page 2. In causal attention, each token scores itself and every earlier token: 8 tokens give 36 pairs, and 16 tokens give 136, almost 4 times as many.' };
  }
  // Step 2: a window of 3; reach through the layers; a rolling buffer of 3 slots
  function window3(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var L = {
      dm: D.Connect(T1.doc, T1.model, { id: 'dm', variant: 'solid' }),
      mg: D.Connect(T1.model, T1.grid, { id: 'mg', variant: 'solid' })
    };
    var ents = D.Docs({ x: T1.doc.x, y: T1.doc.y }) + D.Model({ x: T1.model.x, y: T1.model.y }) +
      grid(T1.grid, N8, C8, WIN(8, 3), { highlight: now(0), row: now(1) ? 7 : null });
    var over = pill(T1.doc, 'a 30,000-token contract') + pill(T1.grid, 'window of 3: 21 pairs instead of 36', 'mint', 8);
    over += side([['each token reads the last 3', 'violet']], now(0), 'L') + side([['work grows in a straight line', 'mint']], now(0), 'R');
    if (at1(1)) over += side([['layer 2 reads the outputs of layer 1', 'plain']], now(1), 'L', 1) + side([['k layers: k × W tokens, in theory', 'sand']], now(1), 'R', 1);
    if (at1(2)) {
      var lab = ['6', '7', '8'];
      [0, 1, 2].forEach(function (k) { var o = BUF[k]; ents += D.Brick({ x: o.x, y: o.y, n: 2, mat: k === 2 ? 'orange' : 'yellow', label: 't' + lab[k], highlight: k === 2, enter: now(2) && k === 2 }); });
      over += enterG(now(2), P({ x: BUF[2].x + 42, y: 150, text: 'rolling buffer: 3 slots', tone: 'plain' })) +
        side([['token 8 → slot 8 mod 3 = 2', 'sand']], now(2), 'L', 2) + side([['token 5, the oldest, leaves', 'plain']], now(2), 'R', 2);
    }
    var m = mover();
    if (now(1)) { m.go('mg', 'w1', 'mine'); m.go('mg', 'w2', 'mine', { delay: 450 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'With a window of 3, each token reads only the last 3 tokens: 21 pairs instead of 36. Layer 2 reads the outputs of layer 1, so after k layers information can travel k × W tokens, in theory. A rolling buffer of 3 slots puts token 8 into slot 2, in place of token 5.' };
  }
  // Step 3: four sparse shapes in a diamond
  function shapes(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var ents = grid(Q3.a, N8, 9, DIL, { highlight: now(0), row: now(0) ? 7 : null });
    var over = pill(Q3.a, 'dilated: 18 pairs', 'violet', 8);
    if (at1(1)) {
      ents = grid(Q3.b, N8, 9, GLOB, { highlight: now(1), enter: now(1) }) + ents + grid(Q3.c, N8, 9, RAND, { highlight: now(1), enter: now(1) });
      over += enterG(now(1), P({ x: Q3.b.x, y: Q3.b.y - 60, text: 'a global token (Longformer)', tone: 'mint' }) + pill(Q3.c, 'random keys (BigBird)', 'mint'));
    }
    if (at1(2)) { ents += grid(Q3.d, N8, 9, LEARN, { highlight: now(2), enter: now(2) }); over += enterG(now(2), pill(Q3.d, 'learned picks', 'sand', 8)); }
    over += side([['skip every other key', 'violet']], now(0), 'L', 0) + side([['last token reads back to 3, not 5', 'mint']], now(0), 'R', 0);
    if (at1(1)) over += side([['a few tokens read and are read by all', 'plain']], now(1), 'L', 1) + side([['plus a few random keys', 'plain']], now(1), 'R', 1);
    if (at1(2)) over += side([['the model picks the keys', 'sand']], now(2), 'L', 2) + side([['DeepSeek: an experimental model', 'plain']], now(2), 'R', 2);
    return { links: '', ents: ents, packets: '', over: over, anims: [],
      label: 'Four sparse shapes for 8 tokens. A dilated window skips every other key and reaches back further with 18 pairs. Longformer adds a global token, BigBird adds random keys, and a learned pattern lets the model pick the keys for each query.' };
  }
  // Step 4: KV cache per layer for Gemma 3 4B; hybrid against all global at 128k
  function layers(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var two = at1(1), k = two ? 2 : 6, gap = two ? 4 : 2;
    var chart = G.odds(T4.chart.x, T4.chart.y, k, gap);
    var L = {
      ca: D.Connect(T4.cfg, T4.app, { id: 'ca', variant: 'solid' }),
      ac: D.Connect(T4.app, chart, { id: 'ac', variant: 'solid' })
    };
    var bars = two ? [{ label: 'hybrid', p: 2676 / 17408, t: '2,676 MiB' }, { label: 'all global', p: 1, t: '17,408 MiB' }]
      : [1, 2, 3, 4, 5, 6].map(function (i) { return { label: i === 6 ? 'global' : 'win', p: i === 6 ? 1 : 1024 / 131072, t: i === 6 ? '128k' : '1k' }; });
    var ents = D.Form({ x: T4.cfg.x, y: T4.cfg.y, title: 'config', rows: [{ label: '34' }, { label: '1024' }, { label: '6' }], highlight: now(2) }) +
      D.App({ x: T4.app.x, y: T4.app.y, highlight: now(1) }) +
      D.Odds({ x: chart.x, y: chart.y, bars: bars, gap: gap, max: 64, pct: true, pick: two ? 0 : null, highlight: now(0) || now(1), enter: now(1) });
    var over = pill(T4.cfg, 'Gemma 3 4B config') + pill(T4.app, 'w11/long_context_kv.py');
    over += P({ x: T4.chart.x, y: 30, text: two ? 'one request at 128k tokens' : 'tokens kept per layer, 1 of 6 global', tone: 'plain' });
    over += side([['29 window layers: 1,024 tokens each', 'mint']], now(0), 'L', 0) + side([['5 global layers: every token', 'sand']], now(0), 'R', 0);
    if (at1(1)) over += side([['hybrid: 2,676 MiB', 'mint']], now(1), 'L', 1) + side([['all global: 17,408 MiB', 'danger']], now(1), 'R', 1);
    if (at1(2)) over += side([['sliding_window, layer_types', 'violet']], now(2), 'L', 2) + side([['count the global layers', 'plain']], now(2), 'R', 2);
    var m = mover();
    if (now(1)) { m.go('ca', 'g1', 'req'); m.go('ac', 'g2', 'mine', { delay: 700 }); }
    if (now(2)) m.go('ca', 'g3', 'req');
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'Gemma 3 4B has 29 window layers that keep 1,024 tokens each, and 5 global layers that keep every token. At 128k tokens, one request needs 2,676 MiB of KV cache, against 17,408 MiB with all layers global. Read sliding_window and layer_types, and count the global layers.' };
  }
  // Step 5: a window that drops the first tokens; the sink scores; a window plus sinks
  function sinks(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var L = {
      um: D.Connect(T5.user, T5.model, { id: 'um', variant: 'solid' }),
      mg: D.Connect(T5.model, T5.grid, { id: 'mg', variant: 'solid' })
    };
    var w = null, pat = WIN(8, 3);
    if (now(1)) { pat = mask(8, function (q, k) { return k === 0 ? 2 : 1; }); w = pat.map(function (r) { return r.map(function (v, k) { return k === 0 ? 1 : 0.12; }); }); }
    if (now(2)) pat = SINK;
    var ents = D.Person({ x: T5.user.x, y: T5.user.y, role: 'customer', face: 'right', hold: 'phone' }) +
      D.Model({ x: T5.model.x, y: T5.model.y, highlight: now(0) }) +
      grid(T5.grid, N8, C8, pat, { w: w, highlight: at1(1), enter: now(2) });
    var over = pill(T5.user, 'a chat, hours long') +
      pill(T5.grid, now(0) ? 'window only: first tokens dropped' : now(1) ? 'large scores on token 0' : 'window + 2 sinks: 30 pairs', now(2) ? 'mint' : now(0) ? 'danger' : 'sand', 8);
    over += enterG(now(0) || now(2), now(2) ? S({ x: T5.model.x + 114, y: 134, text: 'Your autopay runs on the 15th.', from: 'bot', tail: 'tl', max: 260 })
      : now(0) ? S({ x: T5.model.x + 114, y: 134, text: 'the the bill of of the', from: 'bot', verdict: 'wrong', tail: 'tl', max: 260 }) : '');
    over += side([['drop the oldest tokens', 'plain']], now(0), 'L', 0, -160) + side([['past the cache size: noise', 'danger']], now(0), 'R', 0, -160);
    if (at1(1)) over += side([['the first tokens: attention sinks', 'sand']], now(1), 'L', 1, -160) + side([['softmax weight with no place to go', 'danger']], now(1), 'R', 1, -160);
    if (at1(2)) over += side([['keep 4 sinks + a recent window', 'mint']], now(2), 'L', 2, -160) + side([['stable up to 4 million tokens', 'mint']], now(2), 'R', 2, -160);
    var m = mover();
    if (now(0)) { m.go('um', 's1', 'req'); m.go('mg', 's2', 'mine', { delay: 600 }); }
    if (now(2)) { m.go('um', 's3', 'req'); m.go('mg', 's4', 'mine', { delay: 600 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'A window cache that drops the oldest tokens falls apart past its size. Models put large scores on the first tokens, the attention sinks. Keep a few sinks plus a recent window, and the output stays stable.' };
  }
  // Step 6: the card against the config; a recall test at 3 depths
  function recall(b) {
    var now = function (k) { return b === k; }, at1 = function (k) { return b >= k; };
    var L = {
      da: at1(1) ? D.Connect(T6.doc, T6.app, { id: 'da', variant: 'solid' }) : null,
      am: at1(1) ? D.Connect(T6.app, T6.model, { id: 'am', variant: 'solid' }) : null
    };
    var ents = D.Model({ x: T6.model.x, y: T6.model.y, highlight: now(0) });
    if (at1(1)) ents = D.Docs({ x: T6.doc.x, y: T6.doc.y, count: 3, highlight: now(1), enter: now(1) }) +
      D.App({ x: T6.app.x, y: T6.app.y, highlight: now(1), enter: now(1) }) + ents;
    var over = P({ x: T6.model.x, y: T6.model.y - 72, text: 'card: 32k context', tone: 'plain' }) +
      P({ x: T6.model.x, y: T6.model.y - 42, text: 'config: window 4,096 in all layers', tone: 'sand' });
    if (at1(1)) over += enterG(now(1), pill(T6.doc, 'one fact at 3 depths') + pill(T6.app, 'your recall test'));
    if (at1(2)) over += enterG(now(2),
      S({ x: 102, y: -110, text: '95%: 23 dollars', from: 'bot', verdict: 'right', tail: 'bl' }) +
      S({ x: 102, y: -50, text: '50%: 23 dollars', from: 'bot', verdict: 'right', tail: 'bl' }) +
      S({ x: 102, y: 10, text: '5%: no late fee found', from: 'bot', verdict: 'wrong', tail: 'bl' }));
    over += side([['the card: what the model accepts', 'plain']], now(0), 'L') + side([['the config: what each layer reads', 'violet']], now(0), 'R');
    if (at1(1)) over += side([['a fact at 5%, 50% and 95%', 'sand']], now(1), 'L', 1);
    if (at1(2)) over += side([['test at the length you plan to use', 'mint']], now(2), 'R', 1);
    var m = mover();
    if (now(1)) { m.go('da', 'r1', 'req'); m.go('am', 'r2', 'req', { delay: 700 }); }
    return { links: links(L), ents: ents, packets: m.pk(), over: over, anims: m.anims,
      label: 'The card gives the length that a model accepts, and the config tells you what each layer reads. A recall test puts one fact at 5%, 50% and 95% of a long prompt. A window model finds it at 95% and misses it at 5%.' };
  }
  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [pairs, window3, shapes, layers, sinks, recall][s](b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var work = s === 0 ? [['Not counted yet', 'warn'], ['36 pairs for 8 tokens', 'warn'], ['8.6 billion pairs at 128k', 'bad']][b]
      : s === 1 ? ['21 pairs: a straight line', 'good']
      : s === 2 ? ['Fewer pairs, more reach', 'good']
      : s === 3 ? ['Quadratic in 5 of 34 layers', 'warn']
      : ['Capped by the window', 'good'];
    var cache = s === 0 ? ['Every token, every layer', 'bad']
      : s === 1 ? (b === 2 ? ['The last W tokens', 'good'] : ['Every token, every layer', 'warn'])
      : s === 2 ? ['The last W tokens', 'good']
      : s === 3 ? (b === 0 ? ['1,024 tokens in 29 layers', 'good'] : ['2,676 MiB at 128k', 'good'])
      : s === 4 ? (b === 2 ? ['4 sinks + the window', 'good'] : ['The window only', 'bad'])
      : ['4 sinks + the window', 'good'];
    var page2 = s === 0 ? (b === 0 ? ['Missed the clause', 'bad'] : ['Not tested yet', 'warn'])
      : s === 1 ? (b === 1 ? ['Only through the layers', 'warn'] : ['Not directly', 'warn'])
      : s === 2 ? ['Further, with gaps', 'warn']
      : s === 3 ? ['Only in the global layers', 'warn']
      : s === 4 ? (b === 2 ? ['Stable, old facts gone', 'warn'] : ['Output falls apart', 'bad'])
      : (b === 0 ? ['Not tested yet', 'warn'] : (b === 1 ? ['Tested at 3 depths', 'warn'] : ['Missed at 5%: now you know', 'good']));
    return [['How much work per head?', work[0], work[1]], ['What does the cache hold?', cache[0], cache[1]], ['Can it find page 2?', page2[0], page2[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w11d11', title: 'Long context without quadratic cost', level: 'Intermediate',
    legend: [['prompt or query', '#f3b47f'], ['a pair that is read', '#b79ce6'], ['a sink, global or random key', '#9fd28f']],
    viewBox: [-444, -183, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w11d11"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 32.502, "beats": [{"t": 0.5, "d": 9.682, "text": "A contract of 30,000 tokens goes to a model whose card says 32k. The model misses a clause on page 2."}, {"t": 10.932, "d": 7.721, "text": "Each token scores itself and every earlier token. 8 tokens give 36 pairs, a triangle."}, {"t": 19.403, "d": 11.799, "text": "16 tokens give 136 pairs, almost 4 times as many. At 131,072 tokens, one head in one layer scores 8.6 billion pairs."}], "rule": ["insight", "Key idea", "Twice the tokens, about four times the work."]}, {"dur": 27.805, "beats": [{"t": 0.5, "d": 8.337, "text": "With a window of 3, each token reads only the last 3 tokens. The mask drops from 36 pairs to 21."}, {"t": 9.587, "d": 7.726, "text": "Layer 2 reads the outputs of layer 1. After k layers, information can travel k × W tokens, in theory."}, {"t": 18.062, "d": 8.442, "text": "A rolling buffer holds W slots. Token 8 goes into slot 8 mod 3 = 2, and replaces token 5, the oldest one."}], "rule": ["warn", "Watch out", "Reach through the layers is theoretical. Detail fades with each hop."]}, {"dur": 25.78, "beats": [{"t": 0.5, "d": 9.071, "text": "A dilated window skips every other key. The last token reads back to token 3 instead of token 5, with 18 pairs instead of 21."}, {"t": 10.321, "d": 7.004, "text": "Longformer gives full attention to a few tokens, such as the question. BigBird also adds random keys."}, {"t": 18.076, "d": 6.404, "text": "A learned pattern lets the model pick the keys for each query. DeepSeek uses one in an experimental model."}], "rule": ["tip", "Tip", "Every sparse pattern trades some reach for less work."]}, {"dur": 27.715, "beats": [{"t": 0.5, "d": 9.822, "text": "Gemma 3 4B has 34 layers. 29 window layers keep 1,024 tokens each, and 5 global layers keep every token."}, {"t": 11.072, "d": 9.987, "text": "At 128k tokens, one request needs 2,676 MiB of cache. With all layers global, it needs 17,408 MiB."}, {"t": 21.808, "d": 4.607, "text": "Read sliding_window and layer_types in the config, and count the global layers."}], "rule": ["insight", "Key idea", "Count the global layers. They set how the cache grows."]}, {"dur": 24.341, "beats": [{"t": 0.5, "d": 7.057, "text": "A window cache drops the oldest tokens as new ones arrive. Past the cache size, the output falls apart."}, {"t": 8.307, "d": 6.98, "text": "Models put large scores on the first few tokens, the attention sinks. Without them, that weight has no place to go."}, {"t": 16.037, "d": 7.004, "text": "Keep the first 4 tokens plus a recent window. In the paper, the output stays stable up to 4 million tokens."}], "rule": ["warn", "Watch out", "Keep the first tokens in a window cache."]}, {"dur": 21.6, "beats": [{"t": 0.5, "d": 5.605, "text": "The card gives the length that a model accepts. The config tells you what each layer reads."}, {"t": 6.855, "d": 5.74, "text": "Put one known fact at 5%, 50% and 95% of a long prompt, and ask for it each time."}, {"t": 13.345, "d": 6.955, "text": "A window model can find the fact at 95% and miss it at 5%. Test at the length that you plan to use."}], "rule": ["next", "Next", "Lesson 103: Review puts the lessons of this section in one path."]}]} };
  window.LESSON_STAGE = keep;
})();

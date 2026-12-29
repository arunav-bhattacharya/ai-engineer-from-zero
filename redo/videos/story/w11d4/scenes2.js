/* Steps 10 to 17: the test, the rank, the memory, the file in the app, beside or merged, when, dos and don'ts, the whole way.
   0, 40 and 37 of 48 are from real runs. The errors of step 11 are from labs/w11/lora_toy.py, the memory from labs/w11/train_memory.py. */
(function () {
  var k = KIT, S = k.S, t = k.g, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', KP = t.KP, B = t.B, C = k.tokd;

  // step 15: the 48 test messages, two times
  S[15] = function () {
    var s = '', tray = function (id, x, b, wd, title, ok) { var items = []; for (var i = 0; i < 48; i++) items.push({ k: 'q' + i, t: '', w: 33, h: 33, c: i < ok ? 'mint' : 'clay', f: { d: 20, r: 8, fs: 22 }, x: -222 + (i % 12) * 40.4, y: -34 + Math.floor(i / 12) * 41, z: -8, up: 80, path: [[b, 'drop', L(b, wd, 0) + i * 28, 480]].concat(id === 'k10b' && i >= ok ? [[3, 'hop', L(3, '@eight', 0)]] : []) }); return k.d3({ id: id, P: { x: x, y: 230, rx: -10, ry: x < 640 ? 9 : -9 }, W: 520, H: 226, g: { d: 56, r: 22 }, title: title, items: items, o: { on: b, wait: 0 }, cam: [2600, '50% 40%'] }); };
    var a = tray('k10a', 352, 1, '@runs', 'Before: 0 of 48', 0), b = tray('k10b', 928, 2, '@forty', 'With the adapter: 40 of 48', 40);
    s += a.s + b.s;
    s += t.duo(96, 384, 532, 'All 8 mistakes: one kind', '“Stop my automatic payment”', { on: 3, now: ['3@eight', '3@stop'], wait: '@mistakes' }, RED, 0, { on: 3, wait: '@stop' }) + t.duo(652, 384, 532, 'Before the next training', 'More examples of this kind', { on: 4, now: ['4@examples'], wait: '@adds' }, '#8DA3C4', 0, { on: 4, wait: '@examples' });
    s += t.duo(96, 492, 532, 'A long prompt, no adapter', '37 of 48', { on: 5, now: ['5@prompt', '5@thirty'], wait: '@long' }, '#84749B', t.G, { on: 5, wait: '@thirty' }) + t.duo(652, 492, 532, 'This is close', 'Always try the long prompt first', { on: 6, now: ['6@close', '6@first'], wait: '@close' }, NAVY, 0, { on: 6, wait: '@always' });
    s += t.note(1184, 620, 'Real runs: Qwen3.5-2B, 48 messages', { on: 1, wait: '@test' }, 'end');
    return { s: s, dy: 0, go: k.both(a.go, b.go) };
  };

  // step 17: the rank as pairs of a column and a row
  S[17] = function () {
    var T = { rx: -10 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); }, items = [], s = '', X = [250, 640, 1030], N = [1, 2, 4], i, j;
    X.forEach(function (x, g) { for (j = 0; j < N[g]; j++) { var b = g === 0 ? 1 : g === 1 ? 2 : 5, wd = g === 0 ? '@pairs' : g === 1 ? '@two' : '@four'; items.push({ k: 'c' + g + j, t: '', w: 26, h: 128, c: 'sand', f: { d: 26, r: 10 }, at: Object.assign(at(x - 100 + j * 32 - N[g] * 8, 226), { rx: 0 }), up: 90, path: [[b, 'drop', L(b, wd, 0) + j * 130, 640]] }); items.push({ k: 'r' + g + j, t: '', w: 128, h: 26, c: 'violet', f: { d: 26, r: 10 }, at: at(x + 90, 226 - (N[g] - 1) * 16 + j * 32), dx: 160, path: [[b, 'slide', L(b, wd, 0) + 120 + j * 130, 640]] }); } });
    var d = k.d3({ id: 'k11', g: 0, cam: [2500, '50% 34%'], items: items, n: 9 });
    X.forEach(function (x, g) { var b = [1, 2, 5][g], wd = ['@rank', '@two', '@four'][g]; s += t.mid(x, 136, 'Rank ' + N[g], { on: b, now: g === 0 ? ['1@rank', '2@one'] : g === 1 ? ['2@rank#2'] : ['5@four'], wait: wd }, B); });
    s += d.s + part(label(640, 342, 'A layer of 256 × 256, and a task that needs two kinds of change'), { on: 3, now: ['3@task', '3@two'], wait: '@task' });
    s += t.duo(96, 386, 340, 'Half of the error stays', '256 + 256 = 512 numbers', { on: 4, now: ['4@half'], wait: '@half' }, RED, 0, { on: 4, wait: '@stays' }) + t.duo(470, 386, 340, 'The error goes to zero', '2 × 512 = 1,024 numbers', { on: 4, now: ['4@zero'], wait: '@two' }, '#7FA487', t.G, { on: 4, wait: '@zero' }) + t.duo(844, 386, 340, 'Also zero', '4 × 512 = 2,048 numbers', { on: 5, now: ['5@zero', '5@numbers'], wait: '@zero' }, '#8DA3C4', 0, { on: 5, wait: '@numbers' });
    s += t.duo(96, 494, 1088, 'More rank than the task needs does not help', 'It only gives more room', { on: 6, now: ['6@help', '6@room'], wait: 0 }, NAVY, 0, { on: 6, wait: '@room' });
    s += t.note(1184, 622, 'Our run of lora_toy.py', { on: 4, wait: '@half' }, 'end');
    return { s: s, dy: 0, go: d.go };
  };

  // step 18: the memory
  S[18] = function () {
    var s = '', X = 96, W = 1088, U = 17, BX = 420, bar = function (n, c) { return '<rect x="' + BX + '" y="Y" width="' + 32 * U + '" height="36" rx="18" fill="#EEF2F9"/><rect x="' + BX + '" y="Y" width="' + Math.max(n * U, 36) + '" height="36" rx="18" fill="' + c + '"/>'; };
    s += t.paper(X, 106, W, 300, 'Memory for the training', NAVY, { on: 0, now: [] });
    [['Full training', 32, '#DDA08F', '32 GB', 0, 0, []], ['LoRA', 4.3, '#7FA5E2', '4.3 GB', 3, '@four', ['3@four']], ['QLoRA', 1.5, '#7FBF9B', '1.5 GB', 5, '@one', ['4@qlora', '5@one']]].forEach(function (q, i) { var y = 196 + i * 66; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 10) + '" width="' + (W - 24) + '" height="56" rx="10"/>' + text(X + 28, y + 26, q[0], B) + bar(q[1], q[2]).replace(/Y/g, y) + text(X + W - 28, y + 26, q[3], { a: 'end', s: 'font-weight:650' }), KP({ on: q[4], now: q[6], wait: q[5] })); });
    s += part('<path d="M' + (BX + 27 * U) + ',176 V390" stroke="#A06353" stroke-width="2.6" stroke-dasharray="8 6"/>' + text(BX + 27 * U, 146, 'The computer: 27 GB', { a: 'middle' }), KP({ on: 0 }));
    s += t.duo(X, 426, 532, 'Frozen weights: no notes', '2 billion × 2 bytes = 4 GB', { on: 1, now: ['1@frozen', '1@bytes'], wait: '@frozen' }, '#8DA3C4', 0, { on: 1, wait: '@bytes' }) + t.duo(652, 426, 532, 'The small adapter: all the notes', 'Less than 1% of the numbers: 0.3 GB', { on: 2, now: ['2@adapter'], wait: '@adapter' }, '#84749B', 0, { on: 2, wait: '@notes' });
    s += t.duo(X, 530, 532, 'QLoRA: shorter numbers', 'The frozen weights in 4 bits: 1.2 GB', { on: 4, now: ['4@shorter', '4@qlora'], wait: '@shorter' }, '#7FA487', 0, { on: 4, wait: '@qlora' }) + t.duo(652, 530, 532, 'With the results between the layers', '15 GB at the highest point: fits', { on: 5, now: ['5@results', '6@fifteen'], wait: '@results' }, NAVY, t.G, { on: 6, wait: '@fifteen' });
    return { s: s, dy: 0 };
  };

  // step 19: the file in the app
  S[19] = function () {
    var s = '', X = 96, W = 640;
    s += t.ide(X, 106, W, 262, 'label_job.py', { on: 2, now: ['2@program'], wait: 0 });
    [[C.k('from') + ' mlx_lm ' + C.k('import') + ' load, generate', '@program', 0], ['model, tok = load(', '@loads', '2@loads'], ['    ' + C.s('"Qwen3.5-2B-4bit"') + ',', '@model', '2@model'], ['    adapter_path=' + C.s('"adapters/intent25"') + ')', '@adapter', '2@adapter'], ['label = generate(model, tok, message)', '@line', 0]].forEach(function (l, i) { s += t.src(X + 12, 184 + i * 38, W - 24, i + 1, l[0], { on: 2, now: l[2] ? [l[2]] : [], wait: l[1] }); });
    s += t.duo(760, 106, 424, 'adapters.safetensors', '67 MB', { on: 1, now: ['1@file', '1@sixty'], wait: '@file' }, '#7FA487', t.G, { on: 1, wait: '@sixty' }) + t.duo(760, 212, 424, 'Only with its own model', 'As glasses fit only her eyes', { on: 3, now: ['3@only'], wait: '@only' }, NAVY, 0, { on: 3, wait: '@trained' });
    s += t.duo(X, 392, 532, 'A model of another size', 'The program stops with an error', { on: 4, now: ['4@size', '4@error'], wait: '@another' }, '#8DA3C4', 0, { on: 4, wait: '@error' }) + t.duo(652, 392, 532, 'Another model, the same size', 'No error, but wrong labels', { on: 5, now: ['5@same', '5@wrong'], wait: '@another' }, RED, t.BAD, { on: 5, wait: '@wrong' });
    s += t.duo(X, 500, 1088, 'Write the exact name of the model next to the file', 'mlx-community/Qwen3.5-2B-4bit', { on: 6, now: ['6@name'], wait: '@write' }, '#7FA487', 0, { on: 6, wait: '@name' });
    s += t.note(1184, 628, 'Shortened', { on: 2, wait: '@program' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 20: beside the model, or built in
  S[20] = function () {
    var T = { rx: -9 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, s = '', M = { d: 70, r: 24, fs: 28 }, F = { d: 30, r: 16, fs: 24 };
    var d = k.d3({ id: 'k14', g: 0, cam: [2500, '50% 36%'], items: [
      { k: 'm', t: 'One model', w: 220, h: 190, c: 'slate', f: M, at: at(220, 262), path: [[0], [2, 'hop', L(2, '@model#2', 0)]] },
      { k: 'a', t: 'Labels', w: 190, h: 56, c: 'blue', f: F, at: at(480, 196), dx: 220, path: [[2, 'slide', L(2, '@many', 0), 640]] },
      { k: 'b', t: 'Tone', w: 190, h: 56, c: 'violet', f: F, at: at(480, 264), dx: 220, path: [[2, 'slide', L(2, '@many', 0) + 220, 640]] },
      { k: 'c', t: 'Short text', w: 190, h: 56, c: 'mint', f: F, at: at(480, 332), dx: 220, path: [[2, 'slide', L(2, '@many', 0) + 440, 640]] },
      { k: 'n', t: 'Model', w: 220, h: 190, c: 'slate', c2: 'blue', f: M, at: at(860, 262), path: [[0], [3, 'hop', L(3, '@merge', 0), 760, 0, 1]] },
      { k: 'q', t: 'Labels', w: 190, h: 56, c: 'blue', f: F, at: at(1090, 264), path: [[0], [3, 'go', L(3, '@add', 0), 1000, Object.assign(at(880, 262, 60), { s: .001 })], [4, 'out', 20]] }] });
    s += d.s + part(label(330, 124, '1. Beside the model'), { on: 1, now: ['2@beside'], wait: '@two' }) + part(label(960, 124, '2. Built in: a merge'), { on: 1, now: ['3@merge'], wait: '@ways' });
    s += t.duo(96, 400, 532, 'One model, many jobs', 'Each one with its own small file', { on: 2, now: ['2@jobs'], wait: '@jobs' }, '#7FA487', 0, { on: 2, wait: '@own' }) + t.duo(652, 400, 532, 'A normal model', 'Each program can load it', { on: 4, now: ['4@normal'], wait: '@normal' }, '#8DA3C4', 0, { on: 4, wait: '@program' });
    s += t.duo(652, 506, 532, 'A full copy for one job', '3.8 GB, and not 67 MB', { on: 5, now: ['5@copy'], wait: '@copy' }, RED, 0, { on: 5, wait: '@one' });
    return { s: s, dy: 6, go: d.go };
  };

  // step 21: when
  S[21] = function () {
    var s = '', A = [['Does a longer prompt do it?', '37 of 48 in our test', 'Yes', 'Do not train', 'Use the prompt', 2, 2, '@prompt', '@train', '@train'], ['Does it need new facts?', 'Your prices', 'Yes', 'Put them in the prompt', 'With a search, if it is much', 3, 3, '@prices', '@give', '@prompt'], ['Is it a habit, with examples?', 'Some hundred good ones', 'Yes', 'Train an adapter', 'And test with new messages', 4, 4, '@hundred', '@train', '@adapter']]; A.n0 = 2;
    [['A fixed form', 'Always the same JSON', '@form'], ['A fixed tone', 'The voice of your brand', '@tone'], ['A label job', 'Thousands of messages each day', '@label']].forEach(function (q, i) { s += t.duo(420, 130 + i * 150, 440, q[0], q[1], { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }, '#8DA3C4'); });
    s += t.ask3(A, 0) + t.duo(146, 498, 1038, 'Only some messages each day?', 'Then the long prompt is cheap enough', { on: 5, now: ['5@some'], wait: '@some' }, '#8E9F66', 0, { on: 5, wait: '@cheap' });
    return { s: s, dy: 6 };
  };

  // step 22: dos and don'ts
  S[22] = function () {
    return { s: t.dos([
      ['Keep messages out of the training', 'Only these show the truth', 1, '@keep', '@because'],
      ['Save the adapter at many steps', 'The last one is often not the best', 2, '@save', '@because'],
      ['Start with a small rank', 'More room learns by heart', 3, '@rank', '@because']], [
      ['Judge by the loss alone', 'Your program needs right labels', 4, '@loss', '@because'],
      ['Move it to a new model version', 'It fits only the old one', 5, '@move', '@because'],
      ['Train with private data', 'The adapter can remember it', 6, '@private', '@because']]), dy: 30 };
  };

  // step 23: the whole way, and one thing to do
  S[23] = function () {
    var T = { rx: -11 }, at = function (x) { return Object.assign({ x: x, y: 196, z: 0 }, T); }, s = '', TY = 416, X = 96, F = { d: 50, r: 18 };
    var d = k.d3({ id: 'k17', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'p', t: 'Frozen model', sub: '2 billion numbers', w: 226, h: 104, c: 'slate', f: F, at: at(209), path: [[0], [2, 'hop', L(2, '@frozen', 0)]] },
      { k: 'q', t: 'A and B', sub: 'Less than 1%', w: 212, h: 104, c: 'blue', f: F, at: at(500), up: 120, path: [[2, 'drop', L(2, '@thin', 0), 760]] },
      { k: 'c', t: 'Test', sub: '40 of 48', w: 212, h: 104, c: 'mint', f: F, at: at(784), up: 120, path: [[3, 'drop', L(3, '@test', 0), 760]] },
      { k: 'r', t: 'Your app', sub: 'One file: 67 MB', w: 212, h: 104, c: 'sky', f: F, at: at(1070), up: 120, path: [[3, 'drop', L(3, '@file', 0), 760]] }] });
    s += d.s + t.ar('M334,196 H370', [382, 196], { on: 2, wait: '@training' }) + t.ar('M618,196 H654', [666, 196], { on: 3, wait: '@test' }) + t.ar('M902,196 H940', [952, 196], { on: 3, wait: '@goes' }, GREEN);
    s += t.paper(X, TY - 70, 1088, 224, 'Your turn: lora_toy.py', NAVY, { on: 4, now: [], wait: 0 });
    [['1. Run it', 'No model, some seconds', 4, '@run', '@seconds'], ['2. RANK=1', 'It was rank 4 before', 5, '@one', '@one'], ['3. Look at the error', 'How much can one pair learn?', 6, '@see', '@learn']].forEach(function (q, i) { var x = 124 + i * 356; s += part('<rect class="hl" x="' + (x - 12) + '" y="' + (TY + 14) + '" width="346" height="96" rx="9"/>' + text(x, TY + 52, q[0], B), KP({ on: q[2], now: [q[2]], wait: q[3] })) + t.txt(x, TY + 90, q[1], { on: q[2], wait: q[4] }, t.GREY); });
    return { s: s, dy: 14, go: d.go };
  };
})();

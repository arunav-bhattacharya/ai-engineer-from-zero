/* Steps 2 to 9: the label job, what a full training moves, the optician (one time), the second way, a column times a row, the start of the training, the loss.
   The counts and the loss are from real runs of the lesson on our Mac: Qwen3.5-2B in 4 bits, mlx-lm, 192 examples, 48 test messages. */
(function () {
  var k = KIT, S = k.S, t = k.g, o4 = k.l4, v = k.studio, w = k.work, L = k.when, part = k.part, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', B = t.B, C = k.tokd, NINA = k.CAST.Nina;
  var RUN = 'Our runs: Qwen3.5-2B on a Mac';

  // step 2: the issue and the log of the label job
  S[2] = function () {
    var s = '', X = 96, y = function (i) { return 428 + i * 37; };
    s += part(k.halo(1080, 284, 42, 18) + k.draw('Figure', 1080, 284, 1.7, NINA) + label(1080, 316, 'Nina'), { on: 0, now: ['1@nina', '4@she'] });
    s += w.issue(X, 106, 480, 218, 'Messages with no label', 61, { on: 0, now: ['1@app'] }, { repo: 'bill-app / inbox', by: 'this morning' }) + w.comment(X + 16, 236, 448, 'support', [['Why this extra fee?', 'open for 3 days', { on: 1, now: [], wait: '@model' }, '#8E4636']], { on: 1, wait: '@small' });
    s += t.duo(606, 120, 366, 'A small model', 'On her own computer', { on: 1, off: '2@program', now: ['1@small'], wait: '@small' }, NAVY);
    s += t.duo(606, 120, 366, 'The program expects', 'One of six labels: late_fee', { on: 2, now: ['2@program', '2@six'], wait: '@program' }, '#8DA3C4', 0, { on: 2, wait: '@six' }) + t.duo(606, 226, 366, 'Not one label is right', '0 of 48 messages', { on: 4, now: ['4@label'], wait: '@forty' }, RED, t.BAD, { on: 4, wait: '@label' });
    s += t.term(X, 344, 1088, 238, 'Terminal: label_job.log', { on: 3, now: ['3@log'], wait: 0 });
    [['message   The rent bill has an extra fee I don’t understand.', 3, '@back', []], ['reply     Here are a few ways to label this message, depending on the', 3, '@long', ['3@long']], ['          context (e.g., a customer service ticket ...): Option 1: ...', 3, '@ideas', ['3@ideas']], ['label     none', 3, '@label', ['3@label']]].forEach(function (l, i) { s += t.cmd(X + 12, y(i), 1064, l[0], { on: l[1], now: l[3], wait: l[2] }, i === 3); });
    s += part(label(640, 616, 'It knows the fact. It does not have the habit'), { on: 5, now: ['5@habit'], wait: '@habit' }) ;
    return { s: s, dy: 0 };
  };

  // step 3: the numbers, their notes, and the memory
  S[3] = function () {
    var P = { x: 372, y: 246, rx: -8, ry: 14 }, items = [], i, F = { d: 34, r: 10, fs: 22 }, NUM = ['0.3', '-1.2', '0.8', '0.1', '-0.4', '1.5', '0.6', '-0.9', '0.2', '1.1', '-0.7', '0.5'];
    for (i = 0; i < 12; i++) items.push({ k: 'w' + i, t: NUM[i], w: 108, h: 50, c: 'sky', c2: 'blue', f: F, x: -186 + (i % 4) * 124, y: -44 + Math.floor(i / 4) * 68, z: -10, path: [[0], [2, 'hop', L(2, '@moves', 0) + i * 40, 560], [3, 'hop', L(3, '@all', 0) + i * 30, 620, 0, 1]] });
    var d = k.d3({ id: 'k3', P: P, W: 552, H: 270, g: { d: 80 }, title: 'The weights: 2 billion numbers', items: items, cam: [2400, '30% 34%'] }), s = d.s;
    s += t.duo(700, 118, 484, 'Training', 'Moves the numbers after each group', { on: 2, now: ['2@training', '2@moves'], wait: '@training' }, '#8DA3C4', 0, { on: 2, wait: '@moves' }) + t.duo(700, 222, 484, 'Notes for each number', 'How far, and in which direction', { on: 3, now: ['3@notes'], wait: '@notes' }, '#84749B', 0, { on: 3, wait: '@notes+500' });
    var bar = function (y, n, c, tx, val, on, wd) { return part(k.text(96, y + 24, tx, { s: 'font-weight:650' }) + '<rect x="330" y="' + y + '" width="640" height="34" rx="17" fill="#EEF2F9"/><rect x="330" y="' + y + '" width="' + n * 20 + '" height="34" rx="17" fill="' + c + '"/>' + k.text(1184, y + 25, val, { a: 'end', s: 'font-weight:650' }), t.KP({ on: on, now: [on + wd], wait: wd })); };
    s += bar(430, 32, '#DDA08F', 'Full training', '32 GB', 4, '@sixteen') + bar(492, 27, '#8FB2E6', 'The computer', '27 GB', 5, '@computer');
    s += part('<path d="M870,412 V546" stroke="#A06353" stroke-width="2.6" stroke-dasharray="8 6"/>', t.KP({ on: 5, now: [], wait: '@twenty' })) + part(label(640, 580, 'The training does not start'), { on: 5, now: ['5@start'], wait: '@start' }) + t.note(1184, 626, 'Estimate: 2 billion × 16 bytes', { on: 4, wait: '@bytes' }, 'end');
    return { s: s, dy: 0, go: d.go };
  };

  // step 4: the optician, one time
  var A = o4.at(o4.ROOM, -34, 8), OP = o4.at(o4.ROOM, 6, -6);
  S[4] = function () {
    var fx = 960, fy = 190, LT = [760, 370, 400, 216], s = o4.thing('EyeRoom', o4.ROOM, 0, 0, { on: 0 }), seat = function (f, o) { return o4.thing('EyeSeat', o4.ROOM, -34, 8, o, Object.assign({ who: NINA }, f)); };
    var lt = function (b, o) { return part(o4.letters(LT[0], LT[1], LT[2], LT[3], b, b, .86), Object.assign({ cls: 'keep plain' }, o)); }, fr = function (n, o) { return part('<ellipse class="halo" cx="' + fx + '" cy="' + fy + '" rx="140" ry="66"/>' + o4.frame(fx, fy, .92, n), t.KP(o)); };
    s += seat({}, { on: 0, off: '3@frame', now: ['1@nina', '2@her'] }) + seat({ frame: 1 }, { on: 3, off: '3@lens', wait: '@frame' }) + seat({ frame: 2 }, { on: 3, off: '6@glasses', now: ['5@steps'], wait: '@lens' }) + seat({ glasses: 1 }, { on: 6, now: ['6@eye'], wait: '@glasses' });
    s += part('<ellipse class="halo" cx="' + fx + '" cy="' + fy + '" rx="110" ry="50"/>' + o4.glasses(fx, fy, 1.4), t.KP({ on: 1, off: '2@bus', now: ['1@glasses'], wait: '@glasses' }));
    s += o4.thing('Optician', o4.ROOM, 14, -8, { on: 0, now: ['3@optician', '4@question'] }, { lens: 1, flip: 1 });
    s += part(label(0, 590, 'Nina', null, { left: 250 }), { on: 1, now: ['1@nina'], wait: '@nina' }) + part(label(0, 590, 'Better or worse?', null, { left: 352 }), { on: 4, now: ['4@better'], wait: '@better' });
    s += t.duo(760, 130, 424, 'The bus number is not clear', 'But nobody changes her eye', { on: 2, off: '3@optician', now: ['2@bus', '2@changed'], wait: '@bus' }, RED, 0, { on: 2, off: '3@optician', wait: '@changed' });
    s += fr(0, { on: 3, off: '3@lens', now: ['3@empty'], wait: '@empty' }) + fr(2, { on: 3, off: '6@glasses', now: ['3@lens', '4@same'], wait: '@lens' }) + part('<ellipse class="halo" cx="' + fx + '" cy="' + fy + '" rx="110" ry="50"/>' + o4.glasses(fx, fy, 1.4), t.KP({ on: 6, now: ['6@glasses'], wait: '@glasses' }));
    s += part(label(fx, 290, 'One thin lens after another'), { on: 3, off: '6@glasses', now: ['3@lens'], wait: '@lens' }) + part(label(fx, 290, 'Light glasses, the same eye'), { on: 6, now: ['6@same'], wait: '@light' });
    s += t.mid(fx, 354, 'What Nina sees', { on: 3, wait: '@nose' }, B) + lt(7, { on: 3, off: '4@better', wait: '@nose' }) + lt(3.4, { on: 4, off: '5@clear', wait: '@better' }) + lt(0, { on: 5, wait: '@clear' });
    return { s: s };
  };

  // step 5: the parts get their real names
  S[5] = function () {
    var s = '', X = 96, W = 1088, CC = [X + 30, X + 390, X + 740];
    s += t.grid(X, 110, W, 54, 92, CC, [['At the optician', { on: 0 }], ['In the model', { on: 1, wait: '@model' }], ['Remember', { on: 1, wait: '@model+300' }]], [
      [['The eye', { on: 1, wait: '@glasses' }], ['The weights', { on: 2, now: ['2@weights'], wait: '@model' }, B, 330], ['Frozen: they do not move', { on: 2, now: ['2@frozen'], wait: '@frozen' }]],
      [['The glasses', { on: 1, wait: '@glasses+200' }], ['The adapter', { on: 3, now: ['3@adapter'], wait: '@adapter' }, B, 330], ['A small set of numbers', { on: 3, now: ['3@numbers'], wait: '@small' }]],
      [['The letters on the wall', { on: 1, wait: '@glasses+400' }], ['The examples', { on: 4, now: ['4@examples'], wait: '@examples' }, B, 330], ['Message and right label', { on: 4, now: ['4@label'], wait: '@messages' }]],
      [['Better or worse?', { on: 1, wait: '@glasses+600' }], ['The loss', { on: 5, now: ['5@loss'], wait: '@loss' }, B, 330], ['Small number: close', { on: 5, now: ['5@far'], wait: '@far' }]]], { on: 0 });
    return { s: s, dy: 26 };
  };

  // step 6: two ways through one layer
  S[6] = function () {
    var T = { rx: -10 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, s = '', F = { d: 60, r: 22, fs: 28 };
    var d = k.d3({ id: 'k6', g: 0, cam: [2500, '50% 34%'], items: [
      { k: 'x', t: 'List in', w: 170, h: 74, c: 'white', f: { d: 40, r: 18, fs: 25 }, at: at(181, 262), path: [[0], [2, 'hop', L(2, '@list', 0)], [4, 'hop', L(4, '@same', 0)]] },
      { k: 'w', t: 'Large grid', sub: 'Frozen', w: 380, h: 170, c: 'slate', f: F, at: at(606, 206), path: [[0], [1, 'hop', L(1, '@grid', 0)], [2, 'hop', L(2, '@grid', 0)]] },
      { k: 'a', t: 'A', w: 150, h: 84, c: 'blue', f: { d: 40, r: 18, fs: 34 }, at: at(500, 380), dx: -260, path: [[3, 'slide', L(3, '@narrow', 0), 760], [3.5]].slice(0, 1) },
      { k: 'b', t: 'B', w: 150, h: 84, c: 'blue', f: { d: 40, r: 18, fs: 34 }, at: at(712, 380), dx: 260, path: [[3, 'slide', L(3, '@two', 0), 760], [5, 'hop', L(5, '@zeros', 0)]] },
      { k: 'p', t: '+', w: 80, h: 80, c: 'mint', f: { d: 40, r: 40, fs: 40 }, at: at(930, 262), up: 120, path: [[4, 'drop', L(4, '@adds', -200), 700]] },
      { k: 'y', t: 'List out', w: 150, h: 74, c: 'white', f: { d: 40, r: 18, fs: 25 }, at: at(1108, 262), path: [[0], [2, 'hop', L(2, '@new', 0)]] }] });
    s += t.ar('M272,250 C330,250 340,206 396,206', [408, 206], { on: 2, now: ['2@list'], wait: '@numbers' }) + t.ar('M800,206 C900,206 920,262 1012,262', [1024, 262], { on: 2, off: '4@adds', now: ['2@makes'], wait: '@makes' }) + t.ar('M800,206 C850,206 850,250 872,250', [884, 252], { on: 4, wait: '@adds' });
    s += t.ar('M272,280 C330,280 340,380 404,380', [416, 380], { on: 4, now: ['4@both'], wait: '@same' }, GREEN) + t.ar('M580,380 H618', [630, 380], { on: 4, wait: '@both' }, GREEN) + t.ar('M792,380 C850,380 850,280 874,280', [886, 278], { on: 4, wait: '@end' }, GREEN) + t.ar('M974,262 H1014', [1026, 262], { on: 4, wait: '@results' });
    s += d.s + t.mid(606, 454, 'Two thin grids', { on: 3, now: [], wait: '@thin' }, B);
    s += t.duo(96, 484, 532, 'The layer adds the two results', 'Large grid, and the small correction', { on: 4, now: ['4@adds'], wait: '@adds' }, NAVY, 0, { on: 4, wait: '@results' }) + t.duo(652, 484, 532, 'At the start: B is all zeros', 'So nothing changes, like the empty frame', { on: 5, now: ['5@zeros', '5@empty'], wait: '@start' }, '#7FA487', 0, { on: 5, wait: '@nothing' });
    return { s: s, dy: 12, go: d.go };
  };

  // step 7: a column times a row
  S[7] = function () {
    var col = [1, 2, 0, -1], row = [0.1, 0, -0.1, 0.2], T = { rx: -10 }, X0 = 330, Y0 = 240, Z = 78, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, T); }, F = { d: 30, r: 12, fs: 23 }, items = [], i, j, f = function (n) { return (Math.round(n * 10) / 10).toString().replace('-0.0', '0').replace(/^-0$/, '0'); };
    for (i = 0; i < 4; i++) items.push({ k: 'c' + i, t: f(col[i]), w: 66, h: 62, c: 'blue', f: F, at: at(X0 - 100, Y0 + i * Z), dx: -200, path: [[2, 'slide', L(2, '@column', 0) + i * 70, 640], [3, 'hop', L(3, '@column', 0)]] });
    for (j = 0; j < 4; j++) items.push({ k: 'r' + j, t: f(row[j]), w: 66, h: 62, c: 'violet', f: F, at: at(X0 + j * Z, Y0 - 88), up: 90, path: [[2, 'drop', L(2, '@row', 0) + j * 70, 640], [3, 'hop', L(3, '@row', 0)]] });
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) items.push({ k: 'g' + i + j, t: f(col[i] * row[j]), w: 68, h: 62, c: 'white', c2: 'mint', f: F, at: at(X0 + j * Z, Y0 + i * Z), path: [[3, 'drop', L(3, '@now', -400) + (i * 4 + j) * 60, 520]], up: 80 });
    items.forEach(function (q) { if (q.k[0] === 'g') { q.c = 'mint'; q.c2 = 0; } });
    var d = k.d3({ id: 'k7', g: 0, cam: [2500, '34% 40%'], items: items }), s = d.s;
    s += part('<rect x="' + (X0 - 40) + '" y="' + (Y0 - 38) + '" width="' + (Z * 4) + '" height="' + (Z * 4) + '" rx="14" fill="none" stroke="#9DB2D3" stroke-width="2" stroke-dasharray="7 6"/>', t.KP({ on: 1, off: 3, now: [], wait: '@sixteen' }));
    s += t.duo(720, 116, 464, 'A small case', '16 places', { on: 1, now: ['1@sixteen'], wait: '@small' }, '#8DA3C4', 0, { on: 1, wait: '@sixteen' }) + t.duo(720, 222, 464, 'LoRA keeps 8 numbers', 'One column, one row', { on: 2, now: ['2@eight'], wait: '@eight' }, NAVY, 0, { on: 2, wait: '@eight+400' }) + t.duo(720, 328, 464, 'Column × row', 'All 16 places are full', { on: 3, now: ['3@multiply', '3@full'], wait: '@multiply' }, '#7FA487', 0, { on: 3, wait: '@full' });
    s += t.duo(720, 434, 464, 'A real grid: 16.8 million places', 'LoRA: 65,536 numbers', { on: 4, now: ['4@seventeen', '5@sixty'], wait: '@seventeen' }, '#84749B', t.G, { on: 5, wait: '@sixty' });
    s += t.note(1184, 566, '4,096 × 4,096, with 8 columns and 8 rows', { on: 5, wait: '@columns' }, 'end');
    return { s: s, dy: 0, go: d.go };
  };

  // step 8: the settings and the command
  S[8] = function () {
    var s = '', X = 96, W = 1088;
    s += t.ide(X, 106, 640, 210, 'ft_data: two of the examples', { on: 1, off: 2, now: ['1@messages'], wait: '@messages' });
    [['"Why did I get a late fee on water?"', '@messages'], ['→ late_fee', '@label'], ['"Turn off autopay for gas."', '@messages+500'], ['→ autopay', '@label+300']].forEach(function (l, i) { s += t.src(X + 12, 184 + i * 34, 616, i % 2 ? '' : i / 2 + 1, i % 2 ? '    ' + C.k(l[0]) : C.s(l[0]), { on: 1, off: 2, now: [], wait: l[1] }); });
    s += t.ide(X, 106, 640, 262, 'intent_lora.yaml', { on: 2, now: ['2@file'], wait: 0 });
    [['model: Qwen3.5-2B-4bit', '@model', '2@model'], ['data: ft_data', '@examples', '2@examples'], ['adapter_path: adapters/intent', '@save', '2@save'], ['rank: 16', '@adapter', 0], ['iters: 100', '@adapter+300', 0]].forEach(function (l, i) { var q = l[0].split(': '); s += t.src(X + 12, 184 + i * 38, 616, i + 1, C.k(q[0]) + ': ' + C.s(q[1]), { on: 2, now: l[2] ? [l[2]] : [], wait: l[1] }); });
    s += t.duo(760, 106, 424, 'The examples', '192 messages, each with its label', { on: 1, now: ['1@hundred'], wait: '@hundred' }, '#7FA487', 0, { on: 1, wait: '@label' }) + t.duo(760, 212, 424, 'On her own computer', 'One command', { on: 3, now: ['3@command'], wait: '@command' }, '#8DA3C4', 0, { on: 3, wait: '@computer' });
    s += t.term(X, 390, W, 150, 'Terminal', { on: 3, now: [], wait: 0 }) + t.cmd(X + 12, 470, W - 24, '$ uv run mlx_lm.lora -c intent_lora.yaml --train', { on: 3, now: ['3@command'], wait: '@starts' }) + t.cmd(X + 12, 512, W - 24, 'Trainable parameters: 0.894% (16.819M/1882M)', { on: 4, now: ['4@less'], wait: '@less' });
    s += part(label(640, 586, 'More than 99% of the numbers are frozen'), { on: 5, now: ['5@frozen'], wait: '@frozen' });
    return { s: s, dy: 4 };
  };

  // step 9: two lines of the loss, and the best step
  S[9] = function () {
    var s = '', X = 96, GX = 190, GY = 470, px = function (n) { return GX + n * 6.6; }, py = function (l) { return GY - l * 290; };
    var line = function (pts, c, o) { return part('<path d="M' + pts.map(function (p) { return px(p[0]).toFixed(1) + ',' + py(p[1]).toFixed(1); }).join(' L') + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>', Object.assign({}, o, { cls: 'draw keep' })); };
    s += t.paper(X, 106, 790, 430, 'The loss: smaller is better', NAVY, { on: 0, now: ['1@log'] }) + part('<path d="M' + GX + ',190 V' + GY + ' H' + px(100) + '" fill="none" stroke="#9AA6BD" stroke-width="2.4"/>' + [0, 25, 50, 75, 100].map(function (n) { return k.text(px(n), GY + 36, String(n), { a: 'middle' }); }).join(''), t.KP({ on: 0 }));
    s += line([[3, .92], [10, .5], [20, .22], [30, .1], [45, .03], [60, .004], [80, .003], [100, .002]], '#8FB2E6', { on: 1, wait: '@examples' }) + line([[3, .95], [10, .58], [25, .101]], '#4C9A6E', { on: 2, wait: '@other' }) + line([[25, .101], [50, .17], [75, .25], [100, .31]], '#4C9A6E', { on: 4, wait: '@up' });
    s += part('<path d="M' + px(25) + ',200 V' + (GY - 4) + '" stroke="#A06353" stroke-width="2.4" stroke-dasharray="7 6"/><circle cx="' + px(25) + '" cy="' + py(.101) + '" r="10" fill="#fff" stroke="#4C9A6E" stroke-width="5"/>', t.KP({ on: 3, now: [], wait: '@twenty' })) + part(label(px(25) + 90, 212, 'Step 25: 0.1'), { on: 3, now: ['3@lowest', '5@keeps'], wait: '@lowest' });
    s += t.duo(906, 106, 278, 'Blue', 'The examples', { on: 1, now: ['1@examples', '4@first'], wait: '@examples' }, '#8FB2E6', 0, { on: 1, wait: '@examples' }) + t.duo(906, 212, 278, 'Green', 'New messages', { on: 2, now: ['2@new', '2@important'], wait: '@other' }, '#4C9A6E', 0, { on: 2, wait: '@new' }) + t.duo(906, 318, 278, 'By heart', 'Green goes up', { on: 4, now: ['4@up', '5@heart'], wait: '@up' }, RED, 0, { on: 4, wait: '@up' }) + t.duo(906, 424, 278, 'She keeps', 'Step 25', { on: 5, now: ['5@keeps'], wait: '@keeps' }, '#7FA487', t.G, { on: 5, wait: '@adapter' });
    s += t.note(1184, 582, 'A sketch with two real numbers: 0.101 at step 25, and 0.000 (blue) at step 60', { on: 3, wait: '@lowest' }, 'end');
    return { s: s, dy: 8 };
  };
})();

/* Steps 9 to 17: the two losses, step 25, the form of the prompt, three scores, fuse, the served copy, when, dos and don'ts, the whole picture.
   The losses are one real run of intent_lora.yaml on our test Mac (seed 7). No score is shown, because we did not measure one here. */
(function () {
  var k = KIT, S = k.S, t = k.f5, h = k.h, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };

  // step 11: the run in the terminal. The lines are the saved run, .work/story/w11d5/facts/train_run.txt
  S[11] = function () {
    k.dir = 'bot'; var s = '', X = 96, W = 700, R = [['  iter   train_loss     tok/s     tokens', 1, '@numbers', [], 0], ['     1    val 5.959    3.34s', 5, '@fell', ['5@fell'], 0], ['    20    0.330 ▼       28      0.6k', 3, '@training', [], 0], ['    25    val 0.101    0.82s', 4, '@validation', ['5@lowest'], 0], ['    50    val 0.243    0.82s', 5, '@up', ['5@up'], 1], ['    50    0.003 ▼       28      1.4k', 3, '@fell', [], 0], ['    60    0.000 ▼       28      1.7k', 3, '@zero', ['3@zero'], 0], ['   100    val 0.158    0.79s', 5, '@again', [], 1]];
    s += w.term(X, 98, W, 366, 'Terminal', { on: 1, now: [], wait: 0 }) + w.typ('ty11', X + 12, 166, W - 24, '$ uv run mlx_lm.lora -c intent_lora.yaml --train', { on: 1, now: ['1@command'], wait: 0 }, L(1, '@training', 0) - 200, 42) + R.map(function (q, i) { return w.cmd(X + 12, 201 + i * 35, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.who('Olivia', 1000, 300, 2.1, { on: 0, now: ['1@she'] }) + w.card(836, 366, 348, ['Loss', 'Error: lower is better'], { on: 2, now: ['2@loss', '2@lower'], wait: '@loss' });
    s += w.card(X, 474, 520, ['Training loss', 'Practice messages: down to 0'], { on: 3, now: ['3@training', '3@practice'], wait: '@training' }) + w.card(664, 474, 520, ['Validation loss', 'New wording: lowest at step 25'], { on: 4, now: ['4@validation', '5@lowest'], wait: '@validation' }, GREEN) + w.note(X, 604, 'Real run on our test Mac, shortened', { on: 3, wait: '@training' });
    return k.typed({ s: s }, 5);
  };

  // step 13: two rows of columns. The height is the loss
  S[13] = function () {
    var s = '', tr = {}, T = { rx: -10, ry: -16 }, R = [[['20', .330], ['50', .003], ['60', 0], ['100', 0]], [['25', .101], ['50', .243], ['75', .164], ['100', .158]]], BX = [150, 730], X = function (g, i) { return BX[g] + 60 + i * 122; }, YB = 418, HH = function (n) { return Math.max(14, n * 610); }, cols = '';
    R.forEach(function (r, g) { r.forEach(function (q, i) { cols += v.solid('g10_' + g + i, '', 76, HH(q[1]), g ? (i ? 'clay' : 'mint') : 'sky', { d: 52, r: 12 }); }); });
    s += v.scene(D.blk('g10p0', 520, 18, 100, D.PALE, '', 9) + D.blk('g10p1', 520, 18, 100, D.PALE, '', 9) + cols, { on: 0 }, 'g10', [2600, '50% 46%']);
    s += w.txt(96, 142, 'Practice messages: training loss', { on: 0 }, B) + w.txt(676, 142, 'New messages: validation loss', { on: 0 }, B);
    R.forEach(function (r, g) { r.forEach(function (q, i) { var n = g ? (i ? 3 : 1) : 2; s += w.txt(X(g, i) - 6, 478, 'Step ' + q[0], { on: 0 }, { a: 'middle', c: 'k' }) + w.txt(X(g, i) - 6, YB - HH(q[1]) - 30, q[1].toFixed(3), { on: n, wait: g ? (i ? L(3, '@worse', 0) - 300 + i * 200 : '@both') : L(2, '@practice', 0) + i * 180 }, { a: 'middle', s: w.bold }); }); });
    s += w.card(96, 508, 344, ['Better and better', 'On what it knows'], { on: 2, now: ['2@better'], wait: '@better' }) + w.card(468, 508, 344, ['Overfitting', 'It learns by heart'], { on: 3, now: ['3@heart', '4@overfitting'], wait: '@heart' }, RED) + w.card(840, 508, 344, ['Stop at step 25', '--iters 25'], { on: 5, now: ['5@twenty', '5@steps'], wait: '@twenty' }, GREEN);
    tr.g10p0 = { 0: AT(A({ x: 382, y: 438, z: 10 }, T)) }; tr.g10p1 = { 0: AT(A({ x: 962, y: 438, z: 10 }, T)) };
    R.forEach(function (r, g) { r.forEach(function (q, i) { var n = g ? (i ? 3 : 1) : 2, p = A({ x: X(g, i), y: YB - HH(q[1]) / 2, z: 0 }, T); tr['g10_' + g + i] = { 0: H0 }; tr['g10_' + g + i][n] = function () { return v.drop(p, g ? (i ? L(3, '@worse', 0) - 300 + i * 200 : L(1, '@both', 0)) : L(2, '@practice', 0) + i * 180, 560, 170); }; }); });
    tr.g10_10[5] = function () { return HOP(A({ x: X(1, 0), y: YB - HH(.101) / 2, z: 0 }, T), L(5, '@twenty', 0)); };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 15: two ends of one prompt
  S[15] = function () {
    var s = '', X = [96, 664], W = 520, T = ['In the training', 'In a test with thinking on'], y = function (i) { return 170 + i * 62; }, cell = function (x, i, tx, c, o, code) { return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y(i) - 6) + '" width="' + (W - 28) + '" height="58" rx="14"/><rect x="' + (x + 20) + '" y="' + y(i) + '" width="' + (W - 40) + '" height="46" rx="10" fill="' + c + '"/>' + (code ? k.mono(x + 40, y(i) + 31, tx) : text(x + 40, y(i) + 31, tx)), KP(o)); };
    T.forEach(function (q, j) { var n = j ? 3 : 1, ws = j ? '@mlx' : '@form';
      s += w.win(X[j], 106, W, 324, q, 'model', { on: n, now: j ? ['3@on'] : ['2@form'], wait: ws });
      s += cell(X[j], 0, 'Label this bill-pay message.', '#E7E0F1', { on: n, now: ['6@first'], wait: ws }) + cell(X[j], 1, '“Has the water bill been paid yet?”', '#D8E3F5', { on: n, wait: ws }) + cell(X[j], 2, j ? '&lt;think&gt;' : '&lt;think&gt;&lt;/think&gt;', j ? '#F4E2DD' : '#E3E9F3', { on: j ? 4 : 2, now: j ? ['4@another'] : ['2@exact'], wait: j ? '@ends' : '@exact' }, 1) + cell(X[j], 3, j ? 'The user asks about a bill, so ...' : 'payment_status', j ? '#F4E2DD' : '#DDEBDD', { on: j ? 4 : 2, now: j ? ['4@notes'] : ['2@label'], wait: j ? '@notes' : '@label' }, !j); });
    s += part(label(0, 134, 'A trap: the form of the prompt', null, { left: 664 }), { on: 1, off: 3, now: ['1@trap'], wait: '@trap' });
    s += w.no(X[1] + W - 34, 132, { on: 4, wait: '@notes' }) + w.ok(X[0] + W - 34, 132, { on: 2, wait: '@label' });
    s += w.card(96, 462, 520, ['The score falls toward zero', 'The model still knows the labels'], { on: 5, now: ['5@score', '5@knows'], wait: '@score' }, RED) + w.card(664, 462, 520, ['One form for all', 'Training, test and app'], { on: 6, now: ['6@same', '6@app'], wait: '@same' }, GREEN) + w.note(664, 604, 'The notes are an example', { on: 4, wait: '@notes' }) + w.note(96, 604, 'In the code: enable_thinking=False', { on: 6, wait: '@form' });
    return { s: s };
  };

  // step 16: three scores to write down
  S[16] = function () {
    var s = '', X = 96, W = 1088, R = [['1', 'The small model alone', 'No training', 2, '@alone'], ['2', 'The long rules', 'The score to beat', 3, '@rules'], ['3', 'The small model with the adapter', 'Trained to step 25', 4, '@adapter']], y = function (i) { return 150 + i * 104; };
    s += w.card(X, 150, 520, ['1 score', 'Says little'], { on: 1, off: '1@three', now: ['1@little'], wait: 0 }, RED);
    s += w.txt(X + 760, 136, 'Right, of 48', { on: 2, wait: '@alone' }, { c: 'k' }) + w.card(X, 150, 520, ['3 scores', 'On the same 48 messages'], { on: 1, off: '2@small', now: ['1@three', '1@same'], wait: '@three' });
    s += R.map(function (q, i) { var o = { on: q[3], now: [q[3] + q[4]].concat(i === 1 ? ['3@beat'] : []), wait: q[4] }; return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y(i) - 6) + '" width="' + (W + 12) + '" height="100" rx="18"/><rect class="sheet" x="' + X + '" y="' + y(i) + '" width="' + W + '" height="88" rx="14"/><g class="own"><circle cx="' + (X + 42) + '" cy="' + (y(i) + 44) + '" r="20" fill="#3D74CE"/></g><text x="' + (X + 42) + '" y="' + (y(i) + 52) + '" text-anchor="middle" style="font-size:23px;font-weight:700;fill:#fff">' + q[0] + '</text>' + text(X + 84, y(i) + 38, q[1], B) + text(X + 84, y(i) + 70, q[2], { c: 'k' }) + '<rect x="' + (X + 760) + '" y="' + (y(i) + 20) + '" width="220" height="48" rx="12" fill="#F3F6FB" stroke="#A9B8CF" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(X + 870, y(i) + 52, 'your run', { a: 'middle', c: 'k' }), KP(o)); }).join('');
    s += w.card(X, 484, 344, ['1 message: 2 points', '1 or 2 messages: chance'], { on: 5, now: ['5@two', '5@chance'], wait: '@message' }) + w.card(X + 372, 484, 344, ['No score from us', 'Your own run decides'], { on: 6, now: ['6@run'], wait: '@scores' }) + w.card(X + 744, 484, 344, ['No clear win?', 'Keep the long rules'], { on: 7, now: ['7@win', '7@keep'], wait: '@win' });
    return { s: s };
  };

  // step 17: the adapter sinks into the model
  S[17] = function () {
    k.dir = 'bot'; var s = '', tr = {}, M = { x: 296, y: 300, z: 0, rx: -16, ry: -22 }, ON = v.on(M, { x: 0, y: -108, z: 0 }), IN = v.on(M, { x: 0, y: -60, z: -40 });
    s += v.scene(v.shade('m13s', 420, 46, .15) + v.solid('m13m', 'Model', 320, 180, 'slate', { d: 120, fs: 32, r: 24 }) + v.solid('m13n', 'One model', 320, 180, 'mint', { d: 120, fs: 32, r: 24, sub: 'models/intent-bot' }) + v.solid('m13a', 'Adapter', 320, 32, 'blue', { d: 120, fs: 23, r: 13 }), { on: 0 }, 'm13', [2600, '30% 36%']);
    s += w.term(560, 106, 624, 206, 'Terminal of Olivia, output not shown', { on: 2, now: ['2@tool'], wait: '@tool' }) + ['$ uv run mlx_lm.fuse \\', '    --model mlx-community/Qwen3.5-2B-4bit \\', '    --adapter-path adapters/intent25 \\', '    --save-path models/intent-bot --dequantize'].map(function (q, i) { return w.cmd(572, 176 + i * 36, 600, q, { on: 2, now: i === 2 ? ['2@changes#2'] : i === 3 ? ['3@folder'] : [], wait: '@tool' }); }).join('');
    s += tagL(560, 346, 'About 4 GB: 16 bits for each number', { on: 4, now: ['4@gigabytes', '4@sixteen'], wait: '@gigabytes' });
    s += w.term(96, 448, 1088, 112, 'Terminal: the server, output not shown', { on: 5, now: ['5@server'], wait: 0 }) + w.typ('ty17', 108, 506, 1064, '$ uv run mlx_lm.server --model models/intent-bot \\', { on: 5, now: ['5@server'], wait: 0 }, L(5, '@starts', 0), 42) + w.cmd(108, 540, 1064, "    --chat-template-args '{\"enable_thinking\": false}'", { on: 5, now: [], wait: L(5, '@starts', 0) + 2300 });
    s += part('<rect class="sheet" x="96" y="576" width="1088" height="62" rx="12"/>', KP({ on: 5, wait: '@sends' })) + w.txt(120, 615, 'Label this bill-pay message.', { on: 6, now: ['6@line'], wait: '@prompt' }) + w.txt(462, 615, '“Has the water bill been paid yet?”', { on: 5, now: ['5@message'], wait: '@has' }) + w.ar('M868,607 H900', [912, 607], { on: 6, wait: '@answer' }) + tagL(926, 607, 'payment_status', { on: 6, now: ['6@label', '6@status'], wait: '@answer' });
    s += w.who('Olivia', 1110, 377, .7, { on: 0, now: ['2@olivia', '5@she'] });
    tr.m13s = { 0: AT({ x: 310, y: 440, z: -110 }) }; tr.m13a = { 0: H0, 1: function () { return v.drop(ON, L(1, '@adapter', 0), 640, 180); }, 2: function () { var a = L(2, '@writes', 0); return [[0, ON], [a, ON, v.IO], [a + 900, IN], [a + 920, A(IN, { s: .001 })], [a + 940, { o: 0 }]]; } }; tr.m13n = { 0: H0 };
    var end = function () { v.move('m13m', false, H0()); v.move('m13n', false, [[0, M]]); };
    return k.typed({ s: s, go: D.play(tr, 6, { 0: function () { v.move('m13m', false, [[0, M]]); }, 1: function () { v.move('m13m', false, [[0, M]]); }, 2: function (mv) { if (!mv) return end(); var a = L(2, '@writes', 0) + 500; D.swap('m13m', 'm13n', M, a, [[a + 900, M]]); }, 3: end, 4: end, 5: end, 6: end }) }, 6);
  };

  // step 18: the same test on the served copy
  S[18] = function () {
    k.dir = 'bot'; var s = '', X = 96, W = 700, bar = function (y, n, wd, c, o) { return w.txt(X, y - 14, n, o, B) + part('<rect x="' + X + '" y="' + y + '" width="' + W + '" height="38" rx="10" fill="#EEF2F9"/><rect x="' + X + '" y="' + y + '" width="' + wd + '" height="38" rx="10" fill="' + c + '"/>', KP(o)); };
    s += w.term(X, 106, 1088, 150, 'Terminal of Olivia, output not shown', { on: 1, now: ['1@done'], wait: 0 }) + w.cmd(X + 12, 180, 780, '$ ADAPTER=adapters/intent25 uv run python eval_adapter.py', { on: 1, now: [], wait: 0 }) + part(label(0, 312, 'The served model: a new copy', null, { left: X }), { on: 1, off: 3, now: ['1@copy'], wait: '@served' }) + w.typ('ty18', X + 12, 222, 780, '$ SERVER=mlx uv run python eval_served.py', { on: 2, now: ['2@test', '2@server'], wait: 0 }, L(2, '@runs', 0), 44);
    s += bar(312, 'The adapter', 560, '#A9C1EA', { on: 3, wait: '@score' }) + bar(398, 'The served copy', 560, '#9FD3B4', { on: 3, wait: '@same' }) + w.ok(X + W + 34, 417, { on: 3, wait: '@before' }) + part('<path d="M656,300 V446" stroke="#6E7C97" stroke-width="2.4" stroke-dasharray="7 6"/>', KP({ on: 3, wait: '@same' })) + bar(484, 'Or like this', 210, '#E3A592', { on: 4, wait: '@worse' }) + w.no(X + W + 34, 503, { on: 4, wait: '@worse' });
    s += w.card(880, 300, 304, ['Same numbers,', 'same score'], { on: 3, now: ['3@same'], wait: '@same' }, GREEN) + w.card(880, 412, 304, ['Worse?', 'Look at the prompt form'], { on: 4, now: ['4@form'], wait: '@another' }, RED) + w.card(880, 524, 304, ['label(message)', 'The app stays as it is'], { on: 5, now: ['5@function', '5@app'], wait: '@function' }) + w.note(X, 566, 'Example bars, not a measurement', { on: 3, wait: '@score' });
    return k.typed({ s: s }, 5);
  };

  // step 19: when a training helps
  S[19] = function () {
    var s = '', X = 96, W = 1088, X2 = 640, y = function (i) { return 196 + i * 112; }, R = [['One small task, very often', 'Labels for each message', 'Train a small model', 'It can save money', '@small', '@trained', 1], ['One fixed form or tone', 'Each answer looks the same', 'Training can help', 'First try a good prompt', '@fixed', '@training', 1], ['Facts', 'Prices, rules, dates', 'Put them into the prompt', 'Do not train them: they change', '@facts', '@put', 1], ['No test set yet', 'Nobody can say if it works', 'Begin with the test set', 'And not with the training', '@no', '@begin', 1]];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'Your case', { c: 'k' }) + text(X2 + 50, 142, 'What to do', { c: 'k' }), KP({ on: 0 }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="500" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="534" height="96" rx="12"/>' + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })) + (q[6] ? w.ok : w.no)(X2 + 18, Y, { on: n, wait: q[5] }); });
    return { s: s };
  };

  // step 20: dos and don'ts
  S[20] = function () {
    return { s: k.dos([['Keep test messages out', 'The model can learn them by heart', 1, '@keep', '@learn'], ['Watch both losses', 'The second one says when to stop', 2, '@watch', '@second'], ['Test the served copy again', 'Its prompt can have another form', 3, '@test', '@another']],
      [['Trust a training loss of zero', 'It is only about old messages', 4, '@trust', '@nothing'], ['Change two settings at one time', 'Which one helped?', 5, '@change', '@which'], ['Train before a good prompt', 'Maybe you need no training', 6, '@train', '@maybe']]) };
  };

  // step 21: the way of one small model
  S[21] = function () {
    var s = '', tr = {}, RP = { x: 640, y: 258, z: 14, rx: -13 }, E = [['Split', 'sand', 136, 184, 2, '@split', '3 groups'], ['Train', 'blue', 136, 364, 2, '@train', 'the adapter'], ['Stop', 'clay', 136, 544, 2, '@stop', 'lowest loss'], ['Test', 'sky', 136, 724, 3, '@test', 'new messages'], ['Fuse', 'violet', 136, 904, 3, '@fuse', 'one model'], ['Test again', 'mint', 156, 1090, 3, '@served', 'served copy']], P = function (x) { return { x: x, y: 208, z: 6, rx: -13 }; };
    s += v.scene(D.blk('x17r', 1088, 20, 96, D.PALE, '', 10) + E.map(function (q, i) { return v.solid('x17e' + i, q[0], q[2], 68, q[1] === 'clay' ? 'white' : q[1], { d: 44, fs: 25, r: 15 }); }).join(''), { on: 0 }, 'x17', [2600, '50% 33%']);
    E.forEach(function (q) { s += w.txt(q[3], 326, q[6], { on: q[4], wait: q[5] }, { a: 'middle' }); });
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 4, wait: 0 }));
    [['Think of one label for texts in your app', 4, '@label'], ['Write 10 real messages for it', 5, '@ten'], ['Write the same wishes in other words', 5, '@other']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['This is your test', 'Do not train on it'], { on: 5, now: ['5@test'], wait: '@test' }, GREEN);
    tr.x17r = { 0: AT(RP) }; E.forEach(function (q, i) { tr['x17e' + i] = { 0: H0 }; tr['x17e' + i][q[4]] = function () { return v.slide(P(q[3]), L(q[4], q[5], 0), 640, 280); }; });
    return { s: s, go: D.play(tr, 5) };
  };
})();

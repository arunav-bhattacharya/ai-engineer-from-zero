/* Steps 2 to 8: the long rules, the clerk in the mail room (one time), the parts, the three groups, the frozen model, the settings file.
   The messages come from labs/ft_data, the settings from labs/w11/intent_lora.yaml. */
(function () {
  var k = KIT, S = k.S, t = k.f5, h = k.h, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var X4 = 752, W4 = 420;
  // step 2: the prompt of today and the plan
  S[2] = function () {
    var s = '', X = 96, W = 620, R = [['Rules for the labels:', 2, '@rules'], ['late_fee: a fee or a penalty ...', 2, '@rules'], ['autopay: automatic payments ...', 2, '@labels'], ['(4 more rules)', 2, '@labels']];
    s += w.win(X, 106, W, 278, 'The prompt of today', 'code', { on: 2, now: ['2@rules'], wait: '@sends' }) + R.map(function (q, i) { return w.txt(X + 26, 192 + i * 36, q[0], { on: q[1], wait: L(2, q[2], 0) + i * 120 }, i ? {} : B); }).join('') + part('<path d="M' + (X + 20) + ',318 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>' + text(X + 26, 356, 'Message: “Turn off autopay for gas.”'), KP({ on: 2, wait: '@message' }));
    s += w.who('Olivia', 980, 300, 2.1, { on: 0, now: [1, '4@her', '5@she'] }) + tagL(X, 140, '6 labels: late_fee, autopay, card_update, ...', { on: 1, off: '2@sends', now: ['1@labels'], wait: '@six' });
    s += w.card(X, 406, W, ['110 tokens of rules', 'With each message'], { on: 3, now: ['3@tokens', '3@costs'], wait: '@tokens' }, RED) + w.card(X, 520, W, ['The plan: one line', '“Label this bill-pay message.”'], { on: 4, now: ['4@train', '4@line'], wait: '@train' }, GREEN);
    s += w.card(790, 446, 394, ['The danger', 'Perfect in training only'], { on: 5, now: ['5@danger', '5@perfect'], wait: '@danger' }, RED);
    return { s: s };
  };

  // step 3: the practice pile, then letters that the clerk never saw
  S[3] = function () {
    var s = h.room(null, { on: 0, now: ['1@clerk', '3@he'] });
    // sentence 3: three letters go from the pile into their trays, then the pile is full again and they go a second time, faster
    var EZ = 'cubic-bezier(.4,0,.2,1)', P0 = h.at(h.R, -16, -30, 44), HD = h.at(h.R, -10, 4, 52), tray = function (i) { return h.at(h.R, -5 + (i % 3) * 33, 44, 70 - 27 - (i / 3 | 0) * 32); }, FL = [[0, '@sorts', 0, 700, 0], [1, '@sorts', 210, 700, 1], [2, '@sorts', 420, 700, 2], [3, '@again#2', 0, 560, 3], [4, '@again#2', 150, 560, 4], [5, '@again#2', 300, 560, 5]];
    s += h.desk('MailPile', -16, { on: 2, off: '3@sorts+250', now: ['2@pile'], wait: '@pile' }, { n: 6, c: h.TC[0] }) + h.desk('MailPile', -16, { on: 3, off: '3@again+250', now: [], wait: '@sorts' }, { n: 3 }) + h.desk('MailPile', -16, { on: 3, off: '3@again#2+250', now: [], wait: '@again' }, { n: 6, c: h.TC[0] }) + h.desk('MailPile', -16, { on: 3, off: '3@soon+500', now: [], wait: '@again#2' }, { n: 3 }) + h.desk('MailPile', -16, { on: 3, now: ['4@pile'], wait: '@soon+250' }, { n: 6, c: h.TC[0] }) + h.desk('MailPile', 16, { on: 5, now: ['5@letters'], wait: '@letters' }, { n: 3 });
    s += h.tag('New clerk', 180, 616, { on: 0, now: ['1@clerk', '3@he'] }) + h.lead('Six trays', 610, 616, h.at(h.R, 62, 44, 22), { on: 0, now: ['1@trays'] });
    s += h.paper(X4, 116, W4, 214, 'Practice pile', h.TEAL, { on: 2, now: ['2@pile', '3@pile'], wait: '@practice' }) + [0, 1, 2].map(function (i) { return h.pic('Mail', X4 + 80 + i * 126, 262, 2.6, { on: 2, wait: L(2, '@letter', 0) + i * 200 }, { stamp: h.TC[i] }, 8) + h.raw('<rect x="' + (X4 + 50 + i * 126) + '" y="276" width="60" height="12" rx="4" fill="' + h.TC[i] + '"/>', { on: 2, wait: L(2, '@right', 0) + i * 150 }) + w.ok(X4 + 80 + i * 126, 308, { on: 3, wait: L(3, '@no', 0) + i * 160 }); }).join('');
    s += h.paper(X4, 356, W4, 170, 'Test: letters that he never saw', h.RED, { on: 5, now: ['5@letters'], wait: '@test' }) + [0, 1, 2].map(function (i) { return h.pic('Mail', X4 + 80 + i * 126, 504, 2.6, { on: 5, wait: L(5, '@never', 0) + i * 200 }, {}, 8); }).join('') + tag(X4 + W4 / 2, 440, 'Is he ready?', { on: 4, off: 5, now: ['4@ready'], wait: '@ready' });
    FL.forEach(function (q, i) { var p = tray(q[0]); s += h.raw('<g id="ml' + i + '">' + k.draw('Mail', p[0], p[1] + 10, 1.05, { stamp: h.TC[q[4]] }) + '</g>', { on: 3, off: '3' + q[1] + '+' + (q[2] + q[3] + 250), wait: q[1] + '+' + q[2] }); });
    return { s: s, go: { 3: function (mv) { FL.forEach(function (q, i) { var p = tray(q[0]), a = L(3, q[1], 0) + q[2], T = q[3], f = [P0[0] - p[0], P0[1] - p[1]], m = [HD[0] + 34 - p[0], HD[1] - p[1]]; k.fly('ml' + i, mv, [[0, f, 1], [a, f, 1, EZ], [a + T * .45, m, 1, EZ], [a + T, [0, 0], 1]]); }); } } };
  };

  // step 4: he knows only the stamps
  S[4] = function () {
    var s = h.room(null, { on: 0, now: ['1@clerk', '2@he'] });
    s += h.desk('MailPile', -14, { on: 0, now: ['3@pile'] }, { n: 6, c: h.TC[0] }) + h.desk('MailPile', 18, { on: 0, now: ['2@new'] }, { n: 1 });
    s += h.tag('Clerk', 170, 616, { on: 0, now: ['1@clerk', '2@he'] }) + h.lead('Wrong tray', 590, 616, h.at(h.R, 62, 44, 22), { on: 1, now: ['1@fails'], wait: '@fails' });
    s += h.paper(X4, 116, W4, 190, 'What he learned: the stamps', h.TEAL, { on: 0, now: ['2@stamp'] }) + [0, 1, 2].map(function (i) { return h.pic('Mail', X4 + 76 + i * 126, 272, 2.5, { on: 0 }, { stamp: h.TC[i] }, 8); }).join('') + h.raw([0, 1, 2].map(function (i) { return '<circle cx="' + (X4 + 76 + i * 126 + 30.5) + '" cy="225" r="17" fill="none" stroke="' + NAVY + '" stroke-width="3"/>'; }).join(''), { on: 2, wait: '@stamp' });
    s += h.paper(X4, 330, W4, 160, 'A new letter, another stamp', h.RED, { on: 0, now: ['2@another'] }) + h.pic('Mail', X4 + 76, 474, 2.5, { on: 0 }, { stamp: '#46536E' }, 8) + w.txt(X4 + 146, 446, 'wrong tray', { on: 1, wait: '@fails' }, BD) + w.no(X4 + 290, 438, { on: 1, wait: '@fails' });
    s += w.card(X4, 512, W4, ['Stop on his best day', 'Best with new letters'], { on: 4, now: ['4@stop', '4@best'], wait: '@stop' }, GREEN);
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The new clerk', 'Small model', 'a tray is one label', 1, '@clerk', '@model', '#D8E3F5'], ['The practice pile', 'Training set', 'messages with their label', 2, '@pile', '@training', '#F0E6D6'], ['The new letters', 'Test set', 'never in the training', 3, '@letters', '@test', '#DDEBDD'], ['He knows only stamps', 'Overfitting', 'examples learned by heart', 4, '@stamps', '@overfitting', '#F4E2DD'], ['The day to stop', 'Training step', 'the best one on new messages', 5, '@day', '@step', '#E7E0F1']], 'The mail room', 'The training') }; };

  // step 6: three trays of glass
  S[6] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -10 }, G = [[A({ x: 330, y: 268, z: 0 }, T), 440, 12, 4], [A({ x: 748, y: 268, z: 0 }, T), 240, 6, 2], [A({ x: 1060, y: 268, z: 0 }, T), 240, 6, 2]], N = [['Training set', '192', 2, '@training', 'sand', 330], ['Validation set', '48', 3, '@forty', 'sky', 748], ['Test set', '48', 4, '@test', 'mint', 1060]], bl = '', all = [];
    // one block stands for eight messages: 24, 6 and 6 blocks
    var spots = [[8, 3, 48, 58], [3, 2, 60, 74], [3, 2, 60, 74]];
    N.forEach(function (q, g) { var c = spots[g], i, j; for (j = 0; j < c[1]; j++) for (i = 0; i < c[0]; i++) { var id = 'd6_' + g + '_' + i + '_' + j; bl += v.solid(id, '', 36, 44, q[4], { d: 36, r: 9 }); all.push([id, v.on(G[g][0], { x: (i - (c[0] - 1) / 2) * c[2], y: (j - (c[1] - 1) / 2) * c[3], z: -12 }), q[2], q[3], (j * c[0] + i) * (g ? 90 : 45)]); } });
    s += v.scene(v.shade('d6s', 1000, 46, .12) + bl + G.map(function (g, i) { return v.glass('d6g' + i, g[1], 214, '', { d: 74, r: 28, e: 8 }); }).join(''), { on: 0 }, 'd6', [2600, '52% 36%']);
    s += w.txt(96, 130, '288 messages, each with its label', { on: 1, off: 2, wait: '@two' }, B) + N.map(function (q) { return tag(q[5], 420, q[0] + ': ' + q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }); }).join('');
    s += w.card(96, 480, 344, ['To learn', 'The practice pile'], { on: 2, now: ['2@training'], wait: '@training' }) + w.card(468, 480, 344, ['To stop in time', 'Checks during the training'], { on: 3, now: ['3@checks', '3@stop'], wait: '@checks' }) + w.card(840, 480, 344, ['To know the truth', 'Only at the end'], { on: 4, now: ['4@only', '4@end'], wait: '@uses' }, GREEN) + tag(826, 608, 'New wording in both small groups', { on: 5, now: ['5@wording'], wait: '@wording' }) + w.note(96, 612, 'One block is 8 messages', { on: 2, wait: '@training' });
    tr.d6s = { 0: AT({ x: 640, y: 400, z: -100 }) }; G.forEach(function (g, i) { tr['d6g' + i] = { 0: AT(g[0]) }; });
    all.forEach(function (q) { tr[q[0]] = { 0: H0 }; tr[q[0]][q[2]] = function () { return v.drop(q[1], L(q[2], q[3], 0) + q[4], 480, 170); }; });
    return { s: s, go: D.play(tr, 5) };
  };

  // step 7: the frozen model and the thin adapter
  S[7] = function () {
    var s = '', tr = {}, M = { x: 360, y: 372, z: 0, rx: -16, ry: -14 }, UP = v.on(M, { x: 0, y: -129, z: 0 }), HIGH = A(UP, { y: UP.y - 40 });
    s += v.scene(v.shade('a7s', 520, 52, .15) + v.solid('a7m', 'Frozen model', 400, 220, 'slate', { d: 150, fs: 30, r: 26, sub: '2 billion numbers' }) + v.solid('a7a', 'Adapter', 400, 34, 'white', { d: 150, fs: 24, r: 14 }) + v.solid('a7b', 'Adapter', 400, 34, 'blue', { d: 150, fs: 24, r: 14 }), { on: 0 }, 'a7', [2600, '34% 40%']);
    s += w.card(700, 118, 484, ['A small model', 'Most of it stays as it is'], { on: 1, now: ['1@small', '1@most'], wait: '@small' }) + w.card(700, 232, 484, ['2 billion numbers, 4 bits each', '1.7 GB'], { on: 2, now: ['2@billion', '2@gigabytes'], wait: '@billion' }) + w.card(700, 346, 484, ['Frozen', 'These numbers do not change'], { on: 3, now: ['3@frozen'], wait: '@frozen' }) + w.card(700, 460, 484, ['Adapter: less than 1%', 'Only this part learns'], { on: 4, now: ['4@adapter', '4@percent'], wait: '@adapter' }, GREEN);
    s += tagL(700, 602, 'LoRA', { on: 5, now: ['5@lora'], wait: '@lora' }) + tagR(1184, 602, 'Full run: about 2 minutes', { on: 5, now: ['5@minutes'], wait: '@minutes' });
    tr.a7s = { 0: AT({ x: 380, y: 556, z: -110 }) }; tr.a7m = { 0: AT(M) }; tr.a7a = { 0: H0 }; tr.a7b = { 0: H0 };
    var end = function () { v.move('a7a', false, H0()); v.move('a7b', false, [[0, UP]]); };
    return { s: s, go: D.play(tr, 5, { 4: function (mv) { if (!mv) return end(); var a = L(4, '@add', 0), b = a + 1100, q = A(UP, { s: 1.006 }); v.move('a7a', true, v.drop(UP, a, 700, 90).concat([[b + 270, UP], [b + 271, A(UP, { s: .001 })], [b + 290, { o: 0 }]])); v.move('a7b', true, [[0, A(q, { o: 0 })], [b, A(q, { o: 0 })], [b + 250, q], [b + 480, A(q, { y: HIGH.y }), v.IO], [b + 900, UP]]); }, 5: end }) };
  };

  // step 8: the settings file
  S[8] = function () {
    var s = '', X = 96, W = 700, F = C.f, R = [['model: mlx-community/Qwen3.5-2B-4bit', 2, '@names', ['2@model']], ['data: ft_data', 2, '@folder', ['2@folder']], ['adapter_path: adapters/intent', 2, '@folder', []], ['mask_prompt: true', 3, '@grade', ['3@grade', '3@graded']], ['batch_size: 4', 4, '@four', ['4@four']], ['iters: 100', 5, '@hundred', ['5@hundred']], ['learning_rate: 2.0e-4', 6, '@learning', ['6@learning']]];
    s += w.ide(X, 106, W, 366, 'intent_lora.yaml', { on: 2, now: ['2@file'], wait: '@writes' }, 'shortened') + R.map(function (q, i) { var p = q[0].split(': '); return w.src(X + 12, 184 + i * 40, W - 24, i + 1, F(p[0]) + ': ' + p[1], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += w.who('Olivia', 1000, 300, 2.1, { on: 0, now: ['2@olivia'] }) + tagL(X, 140, 'MLX: a library for the chip of a Mac', { on: 1, off: '2@writes', now: ['1@mlx', '1@library'], wait: '@mlx' });
    s += w.card(836, 384, 348, ['Only the label counts', 'mask_prompt: true'], { on: 3, now: ['3@label'], wait: '@label' }, GREEN) + w.card(X, 498, 520, ['100 steps × 4 messages', 'Each of the 192: about 2 times'], { on: 5, now: ['5@two'], wait: '@sees' }) + w.card(664, 498, 520, ['Learning rate', 'The size of each small change'], { on: 6, now: ['6@size'], wait: '@size' });
    return { s: s };
  };
})();

/* Steps 2 to 8: the issue and the empty call, the list of travel costs (one time), the parts, the prompt, the example, the first gate.
   The replies and the numbers are real runs of qwen3.5:4b with the seven help pages of labs/rag/docs. */
(function () {
  var k = KIT, S = k.S, t = k.o4, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; };
  var mono = function (q) { return '<span style="font-family:\'JetBrains Mono\',monospace;letter-spacing:0;font-size:.92em">' + q + '</span>'; }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };

  // step 2: the issue, and the call with no help page
  S[2] = function () {
    var s = '', X = 96, W = 640;
    s += w.issue(X, 106, W, 216, 'The bot names a page that we do not have', 61, { on: 2, now: ['2@issue'], wait: 0 }, { repo: 'bill-app / help-bot', by: 'support' }) + w.comment(X + 16, 232, W - 32, 'support', [['Source: “Refunds and Credits”', 'not found', { on: 2, now: ['2@page'], wait: '@page' }, '#8E4636']], { on: 2, wait: '@issue' });
    s += w.phone(X, 106, 300, { on: 1, off: 2, wait: 0, now: ['1@bot'] }, { h: 330, name: 'Help bot' }) + w.chat(X, 106, 300, [{ me: 1, t: 'Can I get my late fee back?', o: { on: 1, off: 2, wait: 500 } }, { t: 'No. Source: “Refunds and Credits”', o: { on: 1, off: 2, wait: '@help' } }]);
    s += w.win(X, 346, W, 250, 'The call to the model', 'code', { on: 3, now: ['3@call'], wait: '@opens' }) + [['Question', '“Can I get my late fee back?”', 3, '@question', B], ['Help pages', 'none', 4, '@no', BD]].map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (424 + i * 72) + '" width="' + (W - 24) + '" height="56" rx="10"/>' + text(X + 32, 460 + i * 72, q[0], { c: 'k' }) + text(X + 200, 460 + i * 72, q[1], q[4]), KP({ on: q[2], now: [q[2] + q[3]], wait: i ? '@call' : q[3] })); }).join('');
    s += w.who('Victor', 976, 330, 2.2, { on: 0, now: [1, '3@victor', '5@he'] }) + w.card(780, 420, 404, ['He needs two things', '1. Real text in the call', '2. A check for a false source'], { on: 5, now: ['5@real', '5@check'], wait: '@needs' });
    s += part(label(976, 580, 'It wrote from its memory'), { on: 4, now: ['4@memory'], wait: '@memory' });
    return { s: s, dy: 4 };
  };

  // the list of travel costs. n: the numbers of the receipts come in this sentence
  var ROWS = [['Train', '$48', '1'], ['Dinner', '$22', '2'], ['Hotel', '$140', '3'], ['Taxi', '$35', '7']], cost = function (i) { return 214 + i * 62; };
  var LIST = function (f) { var X = 96, W = 500; return t.list(112, 330, { on: 0, now: f.list || [] }, X, W) + ROWS.map(function (q, i) { return t.cost(cost(i), q[0], q[1], { on: f.row, wait: f.row ? L(f.row, '@line', 0) + i * 160 : 0, now: f.now && f.now[i] || [] }, X, W) + (f.last && i === 3 ? '' : t.num(X + 330, cost(i) - 8, q[2], { on: f.num, wait: f.num ? L(f.num, '@number', 0) + i * 160 : 0, now: f.nnow && f.nnow[i] || [] })); }).join('') + w.txt(X + 296, 152, 'Receipt', { on: f.num, wait: f.num ? '@receipt' : 0 }, { c: 'k' }); };
  var SL = [[716, '1', 'Train', '$48'], [860, '2', 'Dinner', '$22'], [1004, '3', '?', '']];

  // step 3: each line has a number, and one number is not in the envelope
  S[3] = function () {
    var s = LIST({ row: 1, num: 3, list: ['1@list'], now: { 2: ['2@hotel'] }, nnow: { 3: ['5@seven'] } }), y = 300;
    s += t.envB(700, y + 60, 484, 200, { on: 3, wait: '@receipt' }) + SL.map(function (q, i) { return t.slip(q[0], y - 24, q[1], q[2], q[3], { on: 3, now: [], wait: L(3, '@number', 0) + i * 200 }); }).join('') + t.envF(700, y + 60, 484, 200, { on: 3, wait: '@receipt' }, 'Your envelope');
    s += t.man(640, 566, 1.5, { on: 4, now: ['4@colleague'], wait: '@colleague' }, {}, 'Finance team');
    s += [0, 1, 2].map(function (i) { return w.ok(516, cost(i) - 8, { on: 4, wait: L(4, '@each', 0) + i * 260 }); }).join('') + w.no(516, cost(3) - 8, { on: 5, wait: '@not' }) + tagL(96, 486, 'Number 7: no receipt, no money', { on: 5, now: ['5@money'], wait: '@money' }) + w.txt(392, cost(2), 'No receipt', { on: 2, off: 3, wait: '@nothing' }, BD) + w.note(96, 620, 'Example list', { on: 1, wait: '@line' });
    return { s: s };
  };

  // step 4: the colleague reads receipt three
  S[4] = function () {
    var s = LIST({ row: 0, num: 0, last: 1, now: { 2: ['2@line'] }, nnow: { 2: ['1@three', '3@number'] } });
    s += t.num(426, cost(3) - 8, '7', { on: 0, off: '4@write' }) + w.txt(392, cost(3), 'I lost it', { on: 4, now: [], wait: '@write' }, GD);
    s += t.slip(760, 124, '3', 'Lunch', '$12', { on: 1, now: ['2@lunch'], wait: '@reads' }, 2.1) + t.man(1112, 404, 1.4, { on: 0, now: ['1@colleague'] }, {}, 'Finance team');
    s += w.ar('M610,' + (cost(2) - 8) + ' C660,' + (cost(2) - 8) + ' 690,280 732,270', [744, 268], { on: 2, wait: '@receipt' }, RED) + w.no(560, cost(2) - 8, { on: 2, wait: '@hotel' });
    s += w.card(96, 482, 500, ['The number is real', 'The line is still wrong'], { on: 3, now: ['3@real', '3@prove'], wait: '@real' }, RED) + w.card(684, 482, 500, ['“I lost the receipt”', 'Better than a false number'], { on: 4, now: ['4@better'], wait: '@better' }, GREEN);
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The list of costs', 'The answer', 'each sentence is one line', 1, '@list', '@answer', '#D8E3F5'], ['A receipt', 'Chunk', 'a short piece of a help page', 2, '@receipts', '@chunks', '#F0E6D6'], ['Its number', 'Citation', 'it points to one chunk', 3, '@number', '@citation', '#E7E0F1'], ['Each line has a receipt', 'Grounded', 'each sentence has a chunk', 4, '@sentence', '@grounded', '#DDEBDD'], ['“I lost the receipt”', 'Refusal', '“I do not know”', 5, '@lost', '@refusal', '#E3E9F3']], 'The travel costs', 'The help bot') }; };

  // step 6: the prompt is a tray of glass; rules, chunks with an id, and the question drop into it
  S[6] = function () {
    var s = '', tr = {}, G = { x: 372, y: 362, z: 0, rx: -10, ry: -10 }, IN = function (y, m) { return v.on(G, A({ x: 0, y: y, z: -12 }, m)); }, CH = [['late-fees.md#2', 'Waiver'], ['late-fees.md#1', 'Amount'], ['late-fees.md#0', 'When'], ['cutoff-times.md#1', 'Times']], Y = [-52, 6, 64, 122];
    var ch = function (q) { return '<span style="display:inline-block;width:270px;text-align:left">' + mono('[' + q[0] + ']') + '</span><span style="display:inline-block;width:96px;text-align:left">' + q[1] + '</span>'; };
    s += v.scene(v.shade('p6s', 560, 46, .15) + v.solid('p6r', 'Rules', 440, 76, 'violet', { d: 48, fs: 24, sub: 'Only these sources, an id each time' }) + CH.map(function (q, i) { return v.solid('p6c' + i, ch(q), 440, 50, 'sand', { d: 44, fs: 23 }); }).join('') + v.solid('p6q', 'Can I get my late fee back?', 440, 52, 'sky', { d: 44, fs: 24 }) + v.glass('p6g', 506, 456, '', { d: 82, r: 30, e: 8 }), { on: 0 }, 'p6', [2600, '34% 40%']);
    s += w.txt(724, 142, 'The id of a chunk', { on: 2, wait: '@id' }, B) + part('<rect class="hl" x="718" y="156" width="296" height="64" rx="14"/><rect class="sheet" x="724" y="162" width="284" height="52" rx="11"/>' + k.mono(744, 196, 'late-fees.md') + k.mono(918, 196, '#2'), KP({ on: 2, now: ['2@id'], wait: '@id' })) + w.txt(744, 252, 'the file', { on: 2, wait: '@file' }, { c: 'k' }) + w.txt(918, 252, 'the place', { on: 2, wait: '@place' }, { c: 'k' });
    s += w.txt(724, 316, 'An old log, one month later', { on: 3, wait: '@same' }, B) + w.chip(724, 352, 460, 'bot.log  cited late-fees.md#2', { on: 3, now: ['3@id'], wait: '@points' }) + w.ok(740, 402, { on: 3, wait: '@text' }) + w.txt(764, 410, 'The same text', { on: 3, wait: '@text' });
    s += w.card(724, 446, 460, ['The order in the prompt', 'Rules, chunks, question'], { on: 4, now: ['4@rules', '5@question'], wait: '@rules' }) + part(label(372, 626, 'Prompt'), { on: 5, now: ['5@prompt'], wait: '@prompt' });
    tr.p6g = { 0: function () { return [[0, G]]; } }; tr.p6s = { 0: function () { return [[0, { x: 384, y: 604, z: -90 }]]; } };
    CH.forEach(function (q, i) { tr['p6c' + i] = { 0: H0, 1: function () { return v.slide(IN(Y[i]), L(1, '@gives', 0) + i * 220, 680, -260); } }; }); tr.p6c0[2] = function () { return HOP(IN(Y[0]), L(2, '@late', 0)); }; tr.p6c0[3] = function () { return HOP(IN(Y[0]), L(3, '@points', 0)); };
    tr.p6r = { 0: H0, 4: function () { return v.drop(IN(-158), L(4, '@stand', 0), 700, 170); } }; tr.p6r[4] = function () { return v.drop(IN(-132), L(4, '@stand', 0), 700, 170); }; tr.p6q = { 0: H0, 5: function () { return v.slide(IN(184), L(5, '@question', 0), 680, -260); } };
    return { s: s, go: D.play(tr, 5, { 5: function (mv) { v.glow('p6gr', mv, L(5, '@prompt', 0), 1500); } }) };
  };

  // step 7: two rules, two bars
  S[7] = function () {
    var s = '', tr = {}, X = 96, U = 620, bar = function (id, n, c) { return v.solid(id, '', U * n, 46, c, { d: 32, r: 11 }); }, R = [[190, 28 / 117, '28 of 117 sentences', '24%', 4, '@twenty', 'slate'], [430, 96 / 106, '96 of 106 sentences', '91%', 6, '@ninety', 'mint']];
    s += w.card(X, 108, 1088, ['Rule 1', 'Cite your sources.'], { on: 3, now: ['3@first'], wait: '@first' }, RED).replace('Rule 1', 'Rule 1') + w.card(X, 348, 1088, ['Rule 2', 'End every sentence with the id of its source, like [autopay.md#2].'], { on: 5, now: ['5@second', '5@example'], wait: '@second' }, GREEN);
    s += w.card(X, 150, 520, ['In the prompt', 'An id behind each sentence'], { on: 0, off: '3@first', now: ['1@model', '1@id'] }) + w.txt(664, 176, '10 questions, 3 times each: 30 replies', { on: 2, off: '3@first', wait: '@ten' }, B) + t.grid(664, 200, 30, 15, function () { return false; }, { on: 2, off: '3@first', wait: '@three' }, 26);
    var Y = [256, 496], P = function (i) { return { x: X + U * R[i][1] / 2, y: Y[i], z: 0, rx: -14 }; }, Q = function (i) { return { x: X + U / 2, y: Y[i], z: -34, rx: -14 }; };
    s += v.scene(D.blk('e7a', U, 46, 8, D.PALE, '', 11) + D.blk('e7b', U, 46, 8, D.PALE, '', 11) + bar('e7c', R[0][1], 'clay') + bar('e7d', R[1][1], 'mint'), { on: 0 }, 'e7', [2600, '40% 45%']);
    R.forEach(function (q, i) { s += part(text(X + U + 40, Y[i] + 9, q[2], B) + text(X + U + 330, Y[i] + 9, q[3], i ? GD : BD), KP({ on: q[4], wait: q[5] })); });
    s += tagL(X, 606, 'With an id behind the sentence', { on: 3, now: ['4@id'], wait: 900 }) + tagR(1184, 606, 'Show the form', { on: 7, now: ['7@show'], wait: '@show' }) + w.note(640, 612, '10 questions, 3 times each', { on: 3, wait: '@first' });
    [['e7a', 0, 3], ['e7b', 1, 5]].forEach(function (q) { tr[q[0]] = { 0: H0 }; tr[q[0]][q[2]] = function () { return v.slide(Q(q[1]), L(q[2], q[1] ? '@second' : '@first', 0) + 300, 600, 160); }; });
    [['e7c', 0, 4, '@twenty'], ['e7d', 1, 6, '@ninety']].forEach(function (q) { tr[q[0]] = { 0: H0 }; tr[q[0]][q[2]] = function () { return v.slide(P(q[1]), L(q[2], q[3], 0), 760, q[1] ? -120 : -50); }; });
    return { s: s, go: D.play(tr, 7) };
  };

  // step 8: four weak chunks stand before the first gate, and the model does not run
  S[8] = function () {
    var s = '', tr = {}, at = function (i) { return { x: 470 + i * 118, y: 236, z: 0, rx: -10, ry: -10 }; }, W1 = { x: 972, y: 220, z: 20, rx: -10, ry: -22 }, BACK = function (i) { return A(at(i), { x: 440 + i * 112, y: 244 }); };
    s += w.phone(96, 106, 250, { on: 0, now: ['2@customer'] }, { name: 'Help bot' }) + w.chat(96, 106, 250, [{ me: 1, t: ['Which train goes to', 'the concert hall?'], o: { on: 2, now: ['2@train'], wait: '@which' } }, { t: 'I do not know.', o: { on: 5, now: ['5@know'], wait: '@know' } }]);
    s += v.scene(v.shade('g8s', 520, 44, .14) + [0, 1, 2, 3].map(function (i) { return v.solid('g8c' + i, 'Bills', 104, 118, 'sand', { d: 44, fs: 24, r: 15, sub: i ? '' : '0.45' }) + v.solid('g8x' + i, 'Bills', 104, 118, 'slate', { d: 44, fs: 24, r: 15, sub: i ? '' : '0.45' }); }).join('') + D.blk('g8w', 20, 216, 110, v.BLOCK.blue, '', 10), { on: 0 }, 'g8', [2600, '52% 36%']);
    s += k.llm(1096, 216, .95, 'm8', { on: 0, now: ['1@model'] }, 'AI model') + part(label(646, 136, '4 chunks about bills'), { on: 3, now: ['3@four'], wait: '@four' }) + part(label(930, 392, 'Limit: 0.5'), { on: 5, now: ['5@limit'], wait: '@limit' }) + w.txt(470, 344, 'Best score: 0.45', { on: 4, wait: '@best' }, { a: 'middle', s: w.bold });
    s += part(label(1108, 392, 'Does not run'), { on: 5, now: ['5@run'], wait: '@run' }) + w.card(392, 432, 380, ['Gate 1', 'Is a chunk near enough?', 'It stops only the clear cases'], { on: 6, now: ['6@gate', '6@clear'], wait: '@gate' }) + part(k.known('guardrail', 742, 462, 34), KP({ on: 6, wait: '@gate' })) + w.card(796, 432, 388, ['Also in the rules', 'The model can say it too:', '“I do not know”'], { on: 7, now: ['7@rules', '7@sentence'], wait: '@rules' });
    s += w.note(1184, 620, 'Real scores of our test', { on: 4, wait: '@best' }, 'end');
    tr.g8s = { 0: H0, 3: function () { var p = { x: 654, y: 312, z: -80 }; return [[0, A(p, { o: 0 })], [1500, A(p, { o: 0 })], [2000, p]]; } };
    [0, 1, 2, 3].forEach(function (i) { tr['g8c' + i] = { 0: H0, 3: function () { return v.slide(at(i), L(3, '@brings', 0) + i * 220, 720, -240); } }; tr['g8x' + i] = { 0: H0 }; }); tr.g8c0[4] = function () { return HOP(at(0), L(4, '@best', 0)); };
    tr.g8w = { 0: H0, 5: function () { return v.drop(W1, L(5, '@limit', 0), 620, 220); } };
    var end = function () { [0, 1, 2, 3].forEach(function (i) { v.move('g8c' + i, false, H0()); v.move('g8x' + i, false, [[0, BACK(i)]]); }); };
    return { s: s, go: D.play(tr, 7, { 5: function (mv) { if (!mv) return end(); [0, 1, 2, 3].forEach(function (i) { var a = L(5, '@code', 0) + (3 - i) * 110; D.swap('g8c' + i, 'g8x' + i, at(i), a, [[a + 480, A(at(i), { x: at(i).x + 22 }), v.IO], [a + 900, BACK(i)]]); }); }, 6: end, 7: end }) };
  };
})();

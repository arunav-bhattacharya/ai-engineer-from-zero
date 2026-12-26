/* Steps 10 to 17: fraud alone, the misses, three prompts, one ticket better, real tickets, when to use it, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tokd, w4 = k.work, C = k.tokd, part = k.part, text = k.text, label = k.label, KP = t.KP, v = k.studio, bold = 'font-weight:650';
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', BADT = 'font-weight:650;fill:#8E4636';
  var W = { HELP: { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' }, BOY: { top: '#93AB90', topD: '#748D72', hair: '#6B4A35', pants: '#3F4B66', pantsD: '#323D56', bag: '#8DA3C4' }, DOC: { who: 'cu13', coat: 1, steth: 1, hair: '#7E7A78', cut: 'crop', pants: '#53606F', pantsD: '#434E5B' } };
  W = k.w4;
  // step 10: the misses of both prompts, and the fraud tickets alone
  S[10] = function () {
    var s = '', TR = { rx: -12, ry: -10 }, GA = Object.assign({ x: 330, y: 458 }, TR), GB = Object.assign({ x: 896, y: 458 }, TR), at = function (G, i) { return v.on(G, { x: -122 + i * 122, y: 0, z: -16 }); }, F = { x: 575, y: 500, z: 60, rx: -12, ry: -10, rz: 0, s: .96 }, card = function (x, n, rows) { return w4.win(x, 108, 532, 180, n, 'code', { on: x > 600 ? 3 : 0, now: x > 600 ? [] : ['1@misses'] }) + rows.map(function (q, i) { return part(k.hi(x + 12, 200 + i * 48, 508) + text(x + 24, 208 + i * 48, q[0], { c: 'k' }) + text(x + 74, 208 + i * 48, q[1], i || q[2] === 3 ? {} : { c: 'badt', s: bold }), KP({ on: q[2], now: [q[2] + q[3].replace(/[+]\d+$/, '')], wait: q[3] })); }).join(''); };
    s += card(96, 'Misses: only the names', [['11', 'The stolen account', 2, '@stolen'], ['13', 'A second bank account', 2, '@stolen+900']]) + card(652, 'Misses: with the rules', [['13', 'A second bank account', 3, '@bank'], ['19', 'A late fee, two times', 3, '@late']]);
    s += w4.txt(96, 350, 'Fraud tickets: 6, 11 and 20', { on: 4, wait: '@fraud' }, t.B) + v.scene(v.glass('ua', 392, 112, '', { d: 74, r: 22, e: 7 }) + v.glass('ub', 392, 112, '', { d: 74, r: 22, e: 7 }) + [6, 11, 20].map(function (n, i) { return v.solid('ua' + i, n, 108, 80, 'blue', { d: 44, fs: 30 }) + v.solid('ub' + i, n, 108, 80, 'blue', { d: 44, fs: 30 }); }).join('') + v.solid('uax', 11, 108, 80, 'clay', { d: 44, fs: 30 }), { on: 4, wait: 0 }, 'uc', k.cam3);
    s += part(label(0, 576, 'Found: 2 of 3', null, { left: 160 }), { on: 5, now: ['5@two'], wait: '@two' }) + part(label(0, 576, 'Found: 3 of 3', null, { left: 730 }), { on: 5, now: ['5@all'], wait: '@all' }) + part(label(0, 576, 'Recall', null, { left: 360 }), { on: 6, now: ['6@recall'], wait: '@recall' }) + part(label(0, 576, 'Count it alone', null, { right: 1184 }), { on: 7, now: ['7@alone'], wait: '@alone' }) + w4.note(96, 636, 'Real runs of qwen3.5:4b on our computer', { on: 0 });
    var f = L(5, '@two'), a4 = L(4, '@three');
    return { s: s, go: k.d3(7, [['ua', [[4, GA, 'drop', 200, 700]]], ['ub', [[4, GB, 'drop', 340, 700]]], ['ua1', [[4, at(GA, 1), 'drop', a4 + 160], [5, 0, 'cut', f]]], ['uax', [[5, F, 'fall', f, 950, at(GA, 1)]]]].concat([0, 2].map(function (i) { return ['ua' + i, [[4, at(GA, i), 'drop', a4 + i * 160], [5, at(GA, i), 'hop', f + 200 + i * 60]]]; }), [0, 1, 2].map(function (i) { return ['ub' + i, [[4, at(GB, i), 'drop', a4 + 200 + i * 160], [5, at(GB, i), 'hop', L(5, '@all') + i * 90]]]; }))) };
  };
  // step 11: the two real misses of the prompt with the rules
  S[11] = function () {
    var s = '', X = 96, W = 1088, Y = 108;
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="440" rx="12"/><path d="M' + X + ',' + (Y + 56) + ' h' + W + '" stroke="#C9D3E6" stroke-width="2"/><path d="M' + (X + 24) + ',' + (Y + 248) + ' h' + (W - 48) + '" stroke="#E3E7EF" stroke-width="1.6"/>' + text(X + 28, Y + 38, 'The ticket', t.B) + text(X + 452, Y + 38, 'Why the model missed it', t.B) + text(X + 806, Y + 38, 'Repair', t.B), KP({ on: 0 }));
    [[19, ['The late fee shows up two', 'times ... for the same bill.'], 2, '@late', 'duplicate_charge', 'fees', ['It sees "two times",', 'but only a fee is double'], 3, '@sees', '@duplicate', ['One more sentence', 'or one example'], 4, '@repair'], [13, ['How do I add a second bank', 'account to pay from?'], 5, '@asks', 'autopay', 'general', ['The label general', 'is not clear'], 6, '@name', '@autopay', ['A better line', 'for general'], 6, '@better']].forEach(function (q, i) {
      var y = Y + 96 + i * 192, b5 = i ? 5 : 3;
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 20) + '" width="426" height="112" rx="12"/>' + text(X + 28, y + 8, 'Ticket ' + q[0], { c: 'k' }) + text(X + 28, y + 44, q[1][0]) + text(X + 28, y + 78, q[1][1]), KP({ on: i ? q[2] : 1, now: [q[2] + q[3]], wait: i ? q[3] : '@two' }));
      s += w4.chip(X + 28, y + 118, 230, q[4], { on: b5, now: [b5 + q[9]], wait: q[9] }) + part(k.xmark(X + 280, y + 118), KP({ on: b5, wait: q[9] })) + w4.chip(X + 312, y + 118, 110, q[5], { on: i ? 6 : 3, wait: i ? '@general' : '@but' });
      s += part(text(X + 452, y + 44, q[6][0], t.B) + text(X + 452, y + 78, q[6][1]), KP({ on: q[7], wait: q[8] })) + part(text(X + 806, y + 44, q[10][0], t.B) + text(X + 806, y + 78, q[10][1]), KP({ on: q[11], wait: q[12] }));
    });
    s += w4.tag('Sometimes the gold label is wrong', 640, 598, { on: 7, now: ['7@gold'], wait: '@gold' }) + w4.note(X, 640, 'Real misses of qwen3.5:4b', { on: 0 });
    return { s: s };
  };
  // step 12: three trays with the parts of three prompts, then the real scores
  S[12] = function () {
    var s = '', TR = { rx: -10, ry: -8 }, Y = [180, 312, 444], nm = ['Rules only', 'Rules and 7 examples', 'Rules and 4 similar ones'], G = Y.map(function (y) { return Object.assign({ x: 700, y: y }, TR); }), W = 560, at = function (i, x) { return v.on(G[i], { x: x, y: 0, z: -14 }); }, th = [], html = '', on = [[3, '@first'], [4, '@second'], [5, '@third']], i, j, SC = ["18", "19", "19"];
    for (i = 0; i < 3; i++) {
      s += w4.txt(96, Y[i] + 8, nm[i], { on: 2, wait: L(2, '@three') + i * 200 }, t.B); html += v.glass('u2g' + i, W, 92, '', { d: 64, r: 20, e: 7 }) + v.solid('u2r' + i, 'Rules', 170, 66, 'violet', { d: 40, fs: 24 });
      th.push(['u2g' + i, [[2, G[i], 'slide', L(2, '@three') + i * 200, 700]]]); th.push(['u2r' + i, [[on[i][0], at(i, -180), 'drop', L(on[i][0], '@' + ['rules', 'second', 'third'][i])]]]);
      for (j = 0; j < [0, 7, 4][i]; j++) { html += v.solid('u2e' + i + j, '', 42, 66, i === 1 ? 'mint' : 'sky', { d: 34, r: 8 }); th.push(['u2e' + i + j, [[on[i][0], at(i, -64 + j * 48), 'drop', L(on[i][0], i === 1 ? '@seven' : '@four') + j * 90, 520]]]); }
      s += part(text(1184, Y[i] + 10, SC[i], { a: 'end', s: 'font-size:30px;font-weight:700' }), KP({ on: i ? 6 : 3, wait: i ? ['', '@nineteen', '@similar'][i] : '@rules' }));
    }
    s += part(label(0, 126, 'Can examples repair it?', null, { left: 96 }), { on: 0, now: ['1@examples'] }) + w4.txt(1184, 134, 'Right, of 20', { on: 2, wait: '@twenty' }, { a: 'end', c: 'k' }) + v.scene(html, { on: 2, wait: 0 }, 'u2c', k.cam3);
    s += part(label(0, 560, '1 of 2 misses repaired', null, { left: 96 }), { on: 7, now: [7], wait: 0 }) + part(label(0, 560, 'The late fee: right', null, { left: 440 }), { on: 7, now: ['7@late'], wait: '@late' }) + part(label(0, 560, 'The second bank account: wrong', null, { left: 724 }), { on: 7, now: ['7@wrong'], wait: '@second' }) + w4.note(96, 632, 'Categories. Real runs of qwen3.5:4b', { on: 3, wait: '@rules' });
    // sentence 1: the last two misses
    [['u2p', '13: a second bank account'], ['u2q', '19: a late fee, two times']].forEach(function (q, i) { th.push([q[0], [[1, { x: 366 + i * 548, y: 330, rx: -10, ry: -8 }, 'drop', L(1, '@two') - 100 + i * 260]]]); });
    s += v.scene(v.solid('u2p', '13: a second bank account', 480, 110, 'clay', { d: 80, fs: 31, r: 16 }) + v.solid('u2q', '19: a late fee, two times', 480, 110, 'clay', { d: 80, fs: 31, r: 16 }), { on: 1, off: '2@three', wait: 0 }, 'u2z', k.cam3);
    return { s: s, go: k.d3(7, th) };
  };
  S[13] = function () {
    var s = t.b(96, 166, 'With examples', A()) + k.cells(300, 158, 20, 20, function (i) { return i < 19 ? 'ok' : 'bad'; }, { on: 1, wait: '@nineteen', step: 30 }, 30, 36) + t.b(1040, 166, '19 of 20', O(1, '@nineteen')) + t.b(96, 226, 'Rules only', A()) + k.cells(300, 218, 20, 20, function (i) { return i < 18 ? 'ok' : 'bad'; }, { on: 1, wait: '@eighteen', step: 30 }, 30, 36) + t.b(1040, 226, '18 of 20', O(1, '@eighteen'));
    s += t.tag('Really better?', 190, 290, N(1, '@better')) + t.tag('Nobody knows', 402, 290, N(2, '@nobody')) + t.tag('One ticket: 5 points', 826, 290, N(3, '@five'));
    var X = 300, u = 8, r = function (y, n, a, b, o, c, no) { return t.b(96, y + 30, n, o) + t.bar(X, y, 100 * u, 44, '#EEF0F4', o) + t.bar(X + a * u, y, (b - a) * u, 44, c, no) + t.b(X + a * u - 10, y + 30, String(a), no, 'end') + t.b(X + (b > 95 ? 100 : b) * u + 10, y + 30, String(b), no, 'start'); };
    s += t.txt(X, 366, 'A score of 80 percent really means', A()) + r(384, '20 tickets', 62, 98, A(), BLUE, N(4, '@between')) + r(452, '400 tickets', 76, 84, A(), NAVY, N(5, '@smaller')) + t.line('M' + (X + 80 * u) + ',376 V506', O(4, '@eighty'), '#46536E', 1, 2.4);
    s += [0, 20, 40, 60, 80, 100].map(function (q) { return t.note(X + q * u, 534, String(q), A(), 'middle'); }).join('') + t.note(96, 600, 'Computed on the page: 95 percent range of the score', O(4, '@score'));
    return { s: s };
  };
  // step 14: a gate that lets only labels from the set pass, then the way of a bad reply
  S[14] = function () {
    var s = '', TR = { rx: -8, ry: -16 }, y = 216, P = function (x, m) { return Object.assign({ x: x, y: y, z: 0 }, TR, m); }, a = L(2, '@lets'), b = L(2, '@only'), FA = P(520, { y: 318, rz: 0, z: 40, s: .94 });
    s += w4.txt(560, 122, 'The server: only labels from your set', { on: 2, wait: '@server' }, t.B) + k.brain(210, 206, .85, 'm14', { on: 0, now: ['2@model'] }, 'Model');
    s += v.scene(v.solid('u4g', '', 26, 128, 'blue', { d: 130, r: 8 }) + v.solid('u4a', 'stolen_account', 206, 62, 'sand', { d: 42, fs: 23 }) + v.solid('u4x', 'stolen_account', 206, 62, 'clay', { d: 42, fs: 23 }) + v.solid('u4b', 'fraud', 150, 62, 'mint', { d: 42, fs: 24 }), { on: 0 }, 'u4c', k.cam3);
    s += w4.card(868, 150, 316, ['The shape', 'always right'], { on: 3, now: ['3@shape'], wait: '@shape' }, GREEN) + w4.card(868, 268, 316, ['The label', 'can still be wrong'], { on: 3, now: ['3@label'], wait: '@label' }, k.BAD);
    s += k.duo(400, 158, 370, 'Test tickets', 'The classifier works', { on: 1, off: 2, now: ['1@test'], wait: '@classifier' }, GREEN, 0, { on: 1, off: 2, wait: '@works' }) + k.duo(800, 158, 384, 'Real tickets', 'They need more', { on: 1, off: 2, now: ['1@real'], wait: '@real' }, NAVY, 0, { on: 1, off: 2, wait: '@more' });
    var box = function (x, w, q, o, c) { return w4.block(x, 412, w, 64, q, c || '#fff', '#AEB8CB', o); };
    s += box(96, 170, 'Bad reply', { on: 4, now: ['4@bad'], wait: '@bad' }, '#F4E2DD') + w4.ar('M278,444 H336', [350, 444], { on: 4, wait: '@try' }) + box(362, 200, 'One more try', { on: 4, now: ['4@try'], wait: '@try' }) + w4.ar('M574,444 H652', [666, 444], { on: 4, wait: '@send' }) + w4.who('Olivia', 716, 486, 1.3, { on: 4, now: ['4@person', '6@person'], wait: '@send' }, {}, 'A person');
    s += box(884, 170, 'general', { on: 5, now: ['5@general'], wait: '@general' }) + w4.ar('M872,444 H782', [768, 444], { on: 5, wait: '@same' }, NAVY, { a: 180 });
    s += w4.ar('M664,560 C600,590 520,592 470,592', [456, 592], { on: 6, wait: '@corrects' }, GREEN, { a: 180 }) + w4.block(200, 560, 244, 64, 'Larger test set', '#E6EFE6', GREEN, { on: 6, now: ['6@grow'], wait: '@test' });
    return { s: s, go: k.d3(6, [['u4g', [[2, P(660, { z: 20 }), 'drop', L(2, '@server') - 100, 700]]], ['u4a', [[2, P(520), 'go', a - 300, 800, P(330)], [2, 0, 'cut', a + 520]]], ['u4x', [[2, FA, 'fall', a + 520, 900, P(520)]]], ['u4b', [[2, P(772), 'go', Math.max(a + 1500, b), 1100, P(330)]]]]) };
  };
  S[15] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];

    s += [['chat', 'Support tickets', '@support', 260], ['serve', 'Issues on GitHub', '@issues', 640], ['mail', 'Emails', '@emails', 1020]].map(function (q, i) { return part((i === 1 ? w4.tool('git', q[3], 300, 1.4) : k.dev(q[0], q[3], 300, 1.4)) + label(q[3], 400, q[1]), { on: i ? 1 : 0, off: 2, now: ['1' + q[2]], wait: i ? q[2] : 0 }); }).join('') + part(text(640, 190, 'Where you meet this job', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Can one exact word decide?', 'An error code, a file name', 'Normal code', 'Fast, and it costs nothing', 3, 4, '@decide', '@error', '@code', '@fast', GREEN],
      ['Many thousand labeled texts?', 'And an answer in milliseconds', 'A small model of your own', 'Trained on your texts', 5, 6, '@texts', '@milliseconds', '@train', '@own', GREEN],
      ['Messy text, rules that change?', 'And only a few examples', 'A model and a prompt', 'As in the program of Helen', 7, 8, '@messy', '@few', '@model', '@helen', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;

    [['Do', '#E3EFE3', [
      ['One line for each label', 'And a rule for two that fit', 2, '@write', 2, '@rule'], ['Test tickets stay out of the prompt', 'Or the test proves nothing', 3, '@test', 3, '@prompt'],
      ['Count the dangerous label alone', 'The accuracy hides it', 4, '@count', 4, '@alone'], ['Give unclear tickets to a person', 'The program cannot decide all', 5, '@give', 5, '@cannot']]],
    ['Do not', '#F6E9E3', [
      ['Accept a label outside your set', 'Then no queue gets the ticket', 6, '@accept', 6, '@set'], ['Change the prompt and the model', 'You cannot see which one helped', 7, '@change', 7, '@same'],
      ['Trust a gap of one ticket', 'It can be luck', 8, '@trust', 8, '@one'], ['Put private data into a test file', 'Use made-up or cleaned texts', 9, '@put', 9, '@test']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 17: the machine of the opening, and now the ticket goes into the right box
  S[17] = function () {
    var s = '', G = { x: 640, y: 276, rx: -6, ry: -10 }, XB = [-330, 0, 330], c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, NM = ['Fees', 'Fraud', 'Account access'], RY = -128, a = L(4, '@ticket'), IN = c(0, 62, -20), st = function (y, z) { return [[0, c(-470, y, z)], [2, c(-470, y, z), 'hop', L(2, '@ticket')], [4, c(0, y, z), 'go', a, 1300]]; };
    s += v.scene(v.solid('u6r', '', 1010, 16, 'slate', { d: 34, r: 8 }) + XB.map(function (x, i) { return v.glass('u6g' + i, 236, 118, '', { d: 74, r: 20, e: 7 }) + v.solid('u6n' + i, NM[i], 210, 42, 'slate', { d: 20, fs: 23, r: 12 }); }).join('') + v.solid('u6m', 'Model', 130, 48, 'blue', { d: 44, fs: 24, r: 14 }) + v.solid('u6t', 'Ticket 11', 150, 52, 'sky', { d: 40, fs: 23 }), { on: 0 }, 'u6c', k.cam3);
    s += part(label(0, 474, 'Rules', null, { left: 96 }), { on: 2, now: ['2@rules'], wait: '@rules' }) + part(label(0, 474, 'Accuracy: how often it is right', null, { left: 200 }), { on: 3, now: ['3@right'], wait: '@often' }) + part(label(0, 474, 'Recall: no fraud ticket gets lost', null, { left: 590 }), { on: 3, now: ['3@recall'], wait: '@recall' });
    [['Run the three prompts', 'From this lesson', 5, '@run', '@page'], ['Write down each miss', 'Which rule is not clear?', 6, '@write', '@rule'], ['Change one rule', 'Then test again', 7, '@change', '@test']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 512, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',559 H' + (x - 18), [x - 5, 559], { on: q[2], wait: q[3] }); });
    return { s: s, dy: 6, go: k.d3(7, [['u6r', [[0, c(0, RY, -30)]]], ['u6m', st(RY, -10)], ['u6t', [[2, c(-470, RY + 56, -14), 'drop', L(2, '@ticket') - 100], [4, c(0, RY + 56, -14), 'go', a, 1300], [4, IN, 'go', a + 1400, 420, c(0, RY + 56, -14)]]]].concat(XB.map(function (x, i) { return ['u6g' + i, [[0, c(x, 40, 0)]]]; }), XB.map(function (x, i) { return ['u6n' + i, [[0, c(x, 122, 6)]]]; })), { 4: function (mv) { if (!mv) return; var h = c(-470, RY + 56, -14), m = c(0, RY + 56, -14); v.move('u6t', true, [[0, h], [a, h, v.IO], [a + 1300, m], [a + 1400, m, v.IN], [a + 1820, IN, v.OUT], [a + 1900, Object.assign({}, IN, { y: IN.y - 7 }), v.IN], [a + 1980, IN]]); v.glow('u6g1r', mv, a + 1700, 1700); } }) };
  };
})();

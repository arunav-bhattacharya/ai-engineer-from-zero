/* Steps 1 to 8: the change that looked fine, the gym (one time), the four parts of an eval, a test case, the grader, three trials, two ways to count. */
(function () {
  var k = KIT, S = k.S, g = k.gym, t = k.e6, w = k.work, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = t.KP, B = t.B, L = t.L, RED = '#C07F6E', TEAL = '#5E9698', BLUE = '#8DA3C4', OLIVE = '#8E9F66';

  // step 2: the pull request with one new line, two tries by hand, and the customer of the next day
  S[2] = function () {
    var s = '', X = 254, W = 632, P = 924;
    s += w.who('Tom', 150, 340, 1.9, { on: 0, now: ['1@tom', '2@works', '5@tom'] });
    s += w.ide(X, 112, W, 176, 'instructions.txt', { on: 0, now: [] }, 'the chat bot') + w.src(X + 12, 188, W - 24, 1, 'Use only the help text.', { on: 0 }) + w.src(X + 12, 224, W - 24, 2, 'Not in the text? Say: I do not know.', { on: 0 }) + w.src(X + 12, 260, W - 24, 3, 'Always give a short, clear answer.', { on: 4, now: ['4@line', '4@always'], wait: '@line' }, 'add');
    s += w.pr(X, 308, W, 56, 'One new line', 57, { on: 3, off: '5@live', now: ['3@pull'], wait: '@pull' }) + w.pr(X, 308, W, 56, 'One new line', 57, { on: 5, now: [], wait: '@live' }).replace(/<rect [^>]*height="32" rx="16"[^>]*>[\s\S]*?Open<\/text>/, '<rect x="' + (X + W - 122) + '" y="320" width="106" height="32" rx="16" fill="#8250DF"/><text x="' + (X + W - 69) + '" y="343" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#fff">Merged</text>');
    s += w.phone(P, 106, 252, { on: 2, now: ['2@bot'], wait: '@chat' }, { name: 'Chat bot' }) + w.chat(P, 106, 252, [{ me: 1, t: 'When is a payment late?', o: { on: 2, off: 5, wait: '@answers' } }, { t: 'After 5 p.m. Eastern', o: { on: 2, off: 5, now: ['2@help'], wait: '@help' } }]) + w.chat(P, 106, 252, [{ me: 1, t: 'What is the late fee?', o: { on: 5, wait: '@questions' } }, { t: '$25', o: { on: 5, now: ['5@both'], wait: '@both' } }, { me: 1, t: 'How do I stop autopay?', o: { on: 5, wait: '@hand' } }, { t: 'Settings, then Off', o: { on: 5, now: ['5@both'], wait: '@replies' } }]);
    s += w.paper(X, 392, 336, 230, 'Help text', TEAL, { on: 2, now: ['2@help', '6@help'], wait: L(2, '@help') - 400 }) + ['Late fee: $25', 'Late: after 5 p.m. Eastern', 'Refund: 5 business days', 'Autopay: Settings, then Off'].map(function (q, i) { return part(text(X + 26, 488 + i * 36, q), KP({ on: 2, wait: L(2, '@help') - 200 + i * 160 })); }).join('');
    s += part(label(X + 484, 420, 'The change is live'), { on: 5, now: ['5@live'], wait: '@live' }) + t.duo(X + 356, 480, 276, 'Students?', 'Not in the help text', { on: 6, now: ['6@nothing'], wait: '@nothing' }, RED) + part(label(X + 484, 602, 'Right: I do not know'), { on: 6, now: ['6@right'], wait: '@right' });
    return { s: s, dy: 2 };
  };

  // step 3: one throw, then the eight marks
  S[3] = function () {
    var s = '', t2 = L(2, '@ball', 700), i, p = g.feet(4);
    s += g.room({ on: 0 }) + g.hoop({ on: 0, now: ['2@goes'] }) + g.tom({ on: 0, now: ['1@tom', '4@tom'] }) + g.cTom({ on: 0, now: ['1@tom', '4@tom'] });
    for (i = 1; i <= 8; i++) s += g.mark(i, { on: 4, now: ['4@marks'].concat(i < 4 ? ['4@easy'] : i === 8 ? ['4@hard'] : []), wait: L(4, '@eight') + i * 130 });
    s += g.son(4, { on: 1, now: ['1@son', '2@son'], wait: '@son' }) + g.cSon(4, { on: 1, now: ['1@son', '2@son'], wait: '@son' }) + g.ball('b2', { on: 1, now: [], wait: '@son' });
    s += part(label(0, 132, 'A new way to hold the ball', null, { left: 812 }), { on: 2, now: ['2@new'], wait: '@new' }) + g.palm(860, 172, 1, 'His hand', { on: 2, now: [], wait: '@hold' }) + part(text(960, 242, 'One throw', B) + g.box(1100, 234, 1), KP({ on: 2, wait: t2 + 800 }));
    s += part(label(0, 394, 'Better, or luck?', null, { left: 812 }), { on: 3, now: ['3@luck'], wait: '@better' }) + part(label(0, 460, 'Eight marks, easy and hard', null, { left: 812 }), { on: 4, now: ['4@marks'], wait: '@eight' });
    return { s: s, go: { 1: function () { g.hold('b2', 4); }, 2: function (mv) { g.fly('b2', mv, [[4, 1]], [t2], 1); }, 3: function () { g.lie('b2'); }, 4: function () { g.lie('b2'); } } };
  };

  // step 4: three throws from a mark, the sheet, and the film of the misses
  S[4] = function () {
    var s = '', i, j, F = 812, t1 = [L(1, '@throws', 200), L(1, '@throws', 1260), L(1, '@throws', 2320)], a = L(2, '@go', 0), t2 = [a, a + 1060, a + 2120], O = [1, 0, 0];
    s += g.room({ on: 0 }) + g.hoop({ on: 0, now: [] }) + g.tom({ on: 0, off: '3@watch', now: ['1@tom'] }) + g.tom({ on: 3, now: ['3@watch'], wait: '@watch' }, 'phone') + g.cTom({ on: 0, now: ['1@tom'] }); for (i = 1; i <= 8; i++) s += g.mark(i, { on: 0, now: ['1@mark', '4@marks'].concat(i === 1 ? ['2@first'] : i === 8 ? ['2@corner'] : []) });
    s += g.son(1, { on: 0, off: '2@go', now: ['1@son'] }) + g.cSon(1, { on: 0, off: '2@go', now: ['1@son'] }) + g.son(8, { on: 2, off: '3@watch', now: ['2@corner'], wait: '@go' }) + g.cSon(8, { on: 2, off: '3@watch', now: ['2@corner'], wait: '@go' }) + g.watch({ on: 3, off: '4@throws', now: ['3@watch', '4@he'], wait: '@watch' }) + g.cWatch({ on: 3, off: '4@throws', now: ['3@watch'], wait: '@watch' }) + g.son(8, { on: 4, now: ['4@throws'], wait: '@throws' }) + g.cSon(8, { on: 4, now: ['4@throws'], wait: '@throws' }) + g.ball('b3', { on: 1, now: [], wait: 0 });
    s += part(k.paper(F, 112, 372, 176, 'Sheet of Tom', NAVY), KP({ on: 0, now: ['1@writes'] })) + [['Mark 1', [1, 1, 1], 206], ['Mark 8, corner', O, 256]].map(function (r, m) { return part(text(F + 26, r[2] + 8, r[0]), KP({ on: 0 })) + r[1].map(function (v, q) { return part(g.box(F + 222 + q * 52, r[2], v), KP({ on: m ? 2 : 1, now: [], wait: (m ? t2 : t1)[q] + 800 })); }).join(''); }).join('');
    s += part(text(F, 332, 'Film of the misses', B), KP({ on: 3, wait: '@film' })) + [0, 1].map(function (q) { return g.palm(F + 62 + q * 122, 350, 0, 'Miss ' + (q + 1), { on: 3, now: [], wait: L(3, '@film', 200) + q * 350 }); }).join('');
    s += part(label(0, 554, 'His hand turns to the left', null, { left: F }), { on: 3, now: ['3@turns'], wait: '@turns' }) + part(label(0, 610, 'Next week: the same marks', null, { left: F }), { on: 4, now: ['4@same'], wait: '@next' });
    return { s: s, go: { 1: function (mv) { g.fly('b3', mv, [[1, 1], [1, 1], [1, 1]], t1, 1); }, 2: function (mv) { g.fly('b3', mv, [[8, 1], [8, 0], [8, 0]], t2, 1); }, 3: function () { g.lie('b3'); }, 4: function () { g.lie('b3'); } } };
  };

  // step 5: each part gets its place, and the comparison is over
  S[5] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 112, H = 100, R = [['Eight marks on the floor', 'A fixed list of questions', 2, '@marks', '@fixed'], ['Three throws from a mark', 'Three tries of a question', 3, '@throws', '@tries'], ['The ring decides', 'A rule in code decides', 4, '@ring', '@rule'], ['The film of a miss', 'The record of one try', 5, '@film', '@record']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (58 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 58) + ' h' + W + '"/>' + text(X + 28, Y + 38, 'In the gym', B) + text(M + 40, Y + 38, 'For the chat bot', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 58 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 18) + '" width="430" height="64" rx="9"/>' + text(X + 28, y + 58, r[0]), KP({ on: 0, now: [r[2] + r[3]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 18) + '" width="516" height="64" rx="9"/>' + text(M + 40, y + 58, r[1], B) + k.icon(['question', 'answer', 'source', 'trace'][i], M + 508, y + 50), KP({ on: r[2], now: [r[2] + r[4]], wait: r[4] })) + w.ar('M546,' + (y + 50) + ' H' + (M - 12), [M, y + 50], { on: r[2], now: [r[2] + r[4]], wait: r[4] }); });
    s += part(label(0, 612, 'This test = an eval', null, { left: X }), { on: 6, now: ['6@eval'], wait: '@name' });
    return { s: s, dy: 6 };
  };

  // step 6: the list of questions as a file
  S[6] = function () {
    var s = '', X = 85, W = 1099, row = [['What is the late fee?', '25'], ['When is a payment late?', '5 p.m.'], ['How do I stop autopay?', 'Settings'], ['wat is teh lat fee??', '25'], ['Do students pay a lower late fee?', 'not know'], ['Can I pay the late fee in two parts?', 'not know']], cw = 350;
    s += w.ide(X, 112, W, 290, 'cases.jsonl', { on: 0, now: ['1@list', '2@file'] }, '6 of the 8 lines');
    row.forEach(function (r, i) { s += w.src(X + 12, 186 + i * 38, W - 24, i + 1, '{' + C.p('"question"') + ': ' + C.s('"' + r[0] + '"') + ', ' + C.p('"must_contain"') + ': ' + C.s('"' + r[1] + '"') + '}', { on: i ? 2 : 0, now: [['2@question', '4@late', 5], [], [], ['6@spelling'], ['7@students', '8@rule'], []][i], wait: i ? L(2, '@file') + i * 200 : 0 }); });
    s += t.duo(X, 432, cw, 'Question and rule', 'A reply must contain: 25', { on: 3, now: ['3@contain', '4@number'], wait: '@next' }, NAVY, { on: 3, wait: '@contain' }) + t.duo(X + 374, 432, cw, 'Spelling errors', 'Real customers write fast', { on: 6, now: ['6@errors'], wait: '@spelling' }, BLUE, { on: 6, wait: '@customers' }) + t.duo(X + 749, 432, cw, 'No answer in the text', 'It must contain: not know', { on: 7, now: ['7@no', '8@rule'], wait: '@no' }, OLIVE, { on: 8, wait: '@contain' });
    s += part(label(0, 584, 'One line = one test case', null, { left: X }), { on: 5, now: ['5@test'], wait: '@test' });
    return { s: s, dy: 10 };
  };

  // step 7: two rules for the same two replies
  S[7] = function () {
    var s = '', X = 85, W = 1099, c2 = 440, c3 = 884, Y = [330, 422], RP = ['The late fee is $25.', 'You pay $25 extra.'];
    s += part(k.msg(X, 112, ['What is the late fee?'], { fill: '#DCE5F4' }).s, KP({ on: 0 }));
    s += part('<rect class="sheet" x="' + X + '" y="184" width="' + W + '" height="292" rx="12"/><path class="rule" d="M' + X + ',282 h' + W + ' M' + X + ',376 h' + W + '"/>' + text(X + 28, 222, 'Reply', B), KP({ on: 2 }));
    s += w.ide(X, 184, W, 104, 'cases.jsonl', { on: 0, off: 2, now: [] }) + w.src(X + 12, 262, W - 24, 1, '{' + C.p('"question"') + ': ' + C.s('"What is the late fee?"') + ', ' + C.p('"must_contain"') + ': ' + C.s('"25"') + '}', { on: 0, off: 2, now: ['1@right'] });
    s += Y.map(function (y, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="308" height="68" rx="9"/>' + text(X + 28, y + 8, RP[i]), KP({ on: 2 + i, now: [2 + i, '4@both'], wait: '@reply' })); }).join('');
    s += part('<rect class="hl" x="' + (c2 - 18) + '" y="192" width="430" height="40" rx="8"/>' + text(c2, 222, 'Rule 1: the same sentence', B), KP({ on: 4, now: ['4@compares'], wait: '@rule' })) + w.chip(c2, 254, 412, 'reply == "The late fee is $25."', { on: 4, now: ['4@sentence'], wait: '@compares' });
    s += part('<rect class="hl" x="' + (c3 - 18) + '" y="192" width="306" height="40" rx="8"/>' + text(c3, 222, 'Rule 2: the number', B), KP({ on: 5, now: ['5@rule'], wait: '@change' })) + w.chip(c3, 254, 270, '"25" in reply', { on: 5, now: ['5@contain'], wait: '@contain' });
    [[1, 0], [1, 1]].forEach(function (v, c) { v.forEach(function (ok, i) { var x = (c ? c3 : c2) + 20; s += part('<rect class="hl' + (ok ? '' : ' hbad') + '" x="' + (x - 34) + '" y="' + (Y[i] - 30) + '" width="200" height="60" rx="9"/>' + g.box(x, Y[i], ok) + text(x + 30, Y[i] + 8, ok ? 'pass' : 'fail', ok ? {} : { c: 'badt' }), KP({ on: c ? 6 : 4, now: c ? ['6@pass'] : ok ? [] : ['4@fails'], wait: c ? L(6, '@both') + i * 250 : '@fails' })); }); });
    s += part(label(0, 542, 'Grader: it says pass or fail', null, { left: X }), { on: 7, now: ['7@grader'], wait: '@part' });
    return { s: s, dy: 14 };
  };

  // step 8: one question, three replies
  S[8] = function () {
    var s = '', R = 742, V = 442, Y = [116, 246, 376], T = [['I do not know.', '', 1, 4, '@one'], ['No, there is no fee mentioned', 'for paying by credit card.', 0, 5, '@two'], ['I do not know.', '', 1, 6, '@three']], LATE = '+650';
    s += w.phone(110, 106, 262, { on: 0 }, { h: 336, name: 'Chat bot' }) + w.chat(110, 106, 262, [{ me: 1, t: 'Is there a fee when I pay by credit card?', o: { on: 0, now: ['2@question', '3@asks'] } }]) + part(k.cross(118, 470) + text(144, 478, 'Not in the help text', { c: 'badt' }), KP({ on: 3, wait: '@help' }));
    s += part(label(545, 424, 'Language model', null, { icon: 'llm' }), { on: 0, now: ['1@model'] }) + w.ar('M386,264 H444', [456, 264], { on: 3, now: ['3@asks'], wait: '@asks' });
    T.forEach(function (q, i) { var y = Y[i], o = { on: q[3], now: [q[3], '7@one'].slice(0, 1), wait: q[4] + LATE }; s += part('<rect class="hl' + (q[2] ? '' : ' hbad') + '" x="' + (R - 6) + '" y="' + (y - 6) + '" width="' + (V + 12) + '" height="118" rx="13"/><rect class="sheet" x="' + R + '" y="' + y + '" width="' + V + '" height="106" rx="10"/>' + text(R + 24, y + 36, 'Try ' + (i + 1), B) + text(R + 24, y + 68, q[0]) + (q[1] ? text(R + 24, y + 95, q[1]) : '') + g.box(R + V - 34, y + 32, q[2]), KP(o)); });
    s += w.ar('M656,262 C690,262 690,169 718,169', [730, 169], { on: 4, now: [4], wait: '@one' + LATE }) + w.ar('M656,290 C690,290 690,299 718,299', [730, 299], { on: 5, now: [5], wait: '@two' + LATE }, BAD) + w.ar('M656,318 C690,318 690,429 718,429', [730, 429], { on: 6, now: [6], wait: '@three' + LATE });
    s += w.ide(85, 512, 560, 130, 'eval.py', { on: 8, now: ['8@script'], wait: '@script' }) + w.src(97, 584, 536, 1, C.k('for') + ' trial ' + C.k('in') + ' ' + C.f('range') + '(' + C.n('3') + '):', { on: 8, now: ['8@three'], wait: '@script' }) + w.src(97, 618, 536, 2, '    reply = ' + C.f('ask_bot') + '(question)', { on: 8, wait: '@asks' });
    s += part(label(0, 536, 'One try can miss the fault', null, { left: R }), { on: 7, now: ['7@miss'], wait: '@one' }) + part(label(0, 598, 'One try = one trial', null, { left: R }), { on: 9, now: ['9@trial'], wait: '@try' });
    // the wheel of the opening is the luck of the model: one spin for each try
    var v = k.studio, d = k.d3, P = { x: 574, y: 262, rx: 3, ry: -18, s: .54 }, R3 = [60, 60, 40, 40, -360, -900, -1350, -1350, -1350, -1350], tn = function (z) { return { x: 0, y: 0, rz: z }; };
    s += v.scene(d.wheel('w8', [1, 1, 0, 1]), { on: 0 }, 'w8s', d.CAM);
    var spin = function (b, at) { return function () { v.move('w8r', true, [[0, tn(R3[b - 1])], [60, tn(R3[b - 1]), v.IO], [Math.max(900, L(b, at, 0) + 600), tn(R3[b])]]); }; };
    return { s: s, go: d.go(9, function (n) { v.move('w8', false, [[0, P]]); v.move('w8r', false, [[0, tn(R3[n])]]); }, {
      1: function () { v.move('w8', true, [[0, Object.assign({}, P, { ry: -60 }), v.OUT], [1100, P]]); }, 2: function () { v.move('w8r', true, [[0, tn(60), v.IO], [1500, tn(40)]]); }, 4: spin(4, '@one'), 5: spin(5, '@two'), 6: spin(6, '@three')
    }) };
  };

  // step 9: pass@3 and pass^3
  S[9] = function () {
    var s = '', card = function (x, name, col, r, b) { return w.paper(x, 252, 532, 270, name, col, { on: b[0], now: [], wait: b[1] }) + r.map(function (q, i) { var y = 358 + i * 58; return part('<rect class="hl' + (q[4] ? ' hbad' : '') + '" x="' + (x + 12) + '" y="' + (y - 34) + '" width="508" height="50" rx="8"/>' + text(x + 28, y, q[0], i === 2 ? B : {}) + (q[5] || ''), KP({ on: q[1], now: [q[1] + q[2]], wait: q[3] || q[2] })); }).join(''); };
    s += part(k.paper(85, 112, 1099, 120, 'Is there a fee when I pay by credit card?', NAVY) + text(113, 208, 'Three trials', { c: 'k' }) + g.box(300, 200, 1) + g.box(352, 200, 0) + g.box(404, 200, 1), KP({ on: 0 })) + part(label(1080, 202, 'Pass?'), { on: 1, off: 3, now: ['1@pass'], wait: '@pass' });
    s += card(85, 'Count 1', NAVY, [['You pick the best of three drafts', 2, '@drafts'], ['One right reply is enough', 3, '@enough'], ['This question: pass', 3, '@passed', 0, 0, g.box(570, 466, 1)]], [2, '@some']) + w.txt(591, 295, 'pass@3', { on: 3, now: ['3@count'], wait: '@count' }, { a: 'end', s: 'font-weight:650' });
    s += card(652, 'Count 2', NAVY, [['A customer asks one time', 4, '@customer'], ['All three must be right', 5, '@three'], ['This question: fail', 5, '@failed', 0, 1, g.box(1138, 466, 0)]], [4, '@but']) + w.txt(1158, 295, 'pass^3', { on: 6, now: ['6@count'], wait: '@count' }, { a: 'end', s: 'font-weight:650' });
    s += part(label(0, 580, 'pass to the power of 3', null, { left: 652 }), { on: 6, now: ['6@count'], wait: '@pass' }) + part(label(0, 580, 'Use it for a chat bot', null, { right: 1184 }), { on: 6, now: ['6@honest'], wait: '@honest' }) + part(label(0, 580, 'pass at 3', null, { left: 85 }), { on: 3, now: ['3@count'], wait: '@count' });
    // the three replies again in each card, as blocks: one tick is enough, or one cross is too much
    var v = k.studio, d = k.d3, GA = d.grid('w9a', 3, 3, 34, 44, [1], { fixed: 1, kinds: ['ok', 'bad'] }), GB = d.grid('w9b', 3, 3, 34, 44, [1], { fixed: 1, kinds: ['ok', 'bad'] }), at = function (x) { return { x: x + 442, y: 408, rx: -12, ry: -12 }; }, face = function (q) { return q === 1 ? 'bad' : 'ok'; }, all = function (G, a) { for (var q = 0; q < 3; q++) G.drop(1, q, face(q), a + q * 160); };
    s += v.scene(GA.html + GB.html, { on: 0 }, 'w9s', d.CAM);
    return { s: s, dy: 12, go: d.go(6, function (n) { GA.rest(at(85), function (q) { return n < 2 ? 0 : face(q); }); GB.rest(at(652), function (q) { return n < 4 ? 0 : face(q); }); }, {
      2: function () { all(GA, L(2, '@three', 0)); }, 3: function () { GA.hop(1, 0, 'ok', L(3, '@one', 0)); }, 4: function () { all(GB, L(4, '@one', 0)); },
      5: function () { [0, 1, 2].forEach(function (q) { GB.hop(1, q, face(q), L(5, '@three', 0) + q * 200); }); }
    }) };
  };
})();

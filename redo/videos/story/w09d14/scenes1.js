/* Steps 2 to 11: the twenty runs, the recipe (steps 3 and 4 only), the plan as text, where each value comes from, the order, four problems, a circle, the message, the limit of the check. */
(function () {
  var k = KIT, S = k.S, t = k.v9, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var R1 = ['Heat the oven', 'Add salt and lemon', 'Cut the fish', 'Add the sauce from page 9', 'Cook for 20 minutes'], WORDS = ['Find bill', 'Find old', 'Cancel', 'Balance', 'Pay', 'Receipt'];

  // step 2: the issue, twenty runs, one plan
  S[2] = function () {
    var s = '', X = 254, W = 470, R = 746, V = 438, PLAN = ['find_bill', 'find_payment', 'cancel_payment', 'get_balance', 'pay_bill', 'send_receipt'];
    s += w.who('Victor', 150, 350, 2, { on: 0, now: ['1@victor', '2@he', '5@victor'] });
    s += w.issue(X, 106, W, 126, 'Old payment gone, bill not paid', 412, { on: 1, now: ['1@work'], wait: '@developer' }, { repo: 'bill-app / assistant', by: 'today' });
    s += w.term(X, 252, W, 250, 'Terminal', { on: 2, now: ['2@model'], wait: '@gives' }) + [['$ python run_plans.py --runs 20', 2, '@twenty', 0], ['cancelled, nothing paid   17', 3, '@seventeen', 0], ['cancel failed, not paid    3', 4, '@three', 0], ['paid                       0', 4, '@nothing', 0]].map(function (q, i) { return w.cmd(X + 12, 330 + i * 42, W - 24, q[0], { on: q[1], now: [q[1] + q[2]], wait: q[2] }); }).join('');
    s += w.paper(R, 106, V, 336, 'One plan of the model', VIO, { on: 5, now: ['5@plan'], wait: '@looks' }) + PLAN.map(function (q, i) { var y = 200 + i * 40; return w.txt(R + 24, y, (i + 1) + '  ' + q, { on: 5, now: [], wait: L(5, '@plan', 0) + i * 110 }) + part(k.tick(R + V - 40, y - 8), KP({ on: 5, wait: L(5, '@each', 0) + i * 110 })); }).join('');
    s += w.card(R, 462, V, ['Each step alone: right', 'The fault: between the steps'], { on: 6, now: ['6@between', '6@value'], wait: '@fault' }, BAD) + w.note(X, 540, 'Real runs: qwen3.5:4b, 20 plans', { on: 2, wait: '@twenty' });
    return { s: s, dy: 6 };
  };

  // step 3: the recipe with a gap. He reads to its end before he cuts
  S[3] = function () {
    var X = t.X, W = t.W, i, s = t.room({ on: 0 }) + t.victor({ on: 0, off: '5@knife', now: ['1@victor', '5@victor'] }, { slip: 1 }) + t.victor({ on: 5, now: ['5@knife'], wait: '@knife' }) + t.hknife({ on: 5, wait: '@knife' }) + t.table(0, { on: 0, off: '2@fish' }) + t.table('whole', { on: 2, wait: '@fish' }, ['2@fish']) + t.tknife({ on: 2, off: '5@knife', wait: '@fish' });
    s += t.page('Fish for six', { on: 2, now: ['2@page'], wait: '@page' }) + t.note(X + W - 26, 156, 'copy of page 8', { on: 2, wait: '@page' }, 'end');
    for (i = 0; i < 5; i++) s += t.bars(i, { on: 2, off: i === 2 ? '3@cut' : i === 3 ? '3@add' : 5, wait: '@page' });
    for (i = 0; i < 5; i++) s += t.rline(i, R1[i], { on: i === 2 || i === 3 ? 3 : 5, now: i === 2 ? ['3@cut'] : i === 3 ? ['3@sauce', '4@nine'] : [], wait: i === 2 ? '@cut' : i === 3 ? '@add' : 0 });
    s += t.sign(3, 0, { on: 4, wait: '@not' });
    s += t.big3({ on: 2, wait: '@fish' }, { on: 5, wait: '@knife' }) + part(label(0, 490, 'No page nine', null, { left: X + 280 }), { on: 4, now: ['4@nine'], wait: '@not' }) + part(label(0, 550, 'No way back', null, { left: X + 280 }), { on: 4, now: ['4@nobody'], wait: '@nobody' });
    s += part(label(0, 616, 'First read to the end', null, { left: X }), { on: 5, now: ['5@reads', '5@end'], wait: '@reads' }) + part(label(0, 616, 'Then the knife', null, { left: X + 280 }), { on: 5, now: ['5@knife'], wait: '@knife' });
    return { s: s };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['The recipe', 'The plan', 'The model writes it', 2, '@recipe', '@plan', 'doc'], ['The cut in the fish', 'Cancel the payment', 'A step with no way back', 3, '@cut', '@cancels', 'bill'], ['The sauce from page nine', 'The number of the new account', 'A value that no step makes', 4, '@sauce', '@value', 'data'], ['He reads to the end first', 'The check', 'Code, before the first step', 5, '@reads', '@check', 'code']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'In the kitchen', B) + text(M + 40, Y + 35, 'In the bill app', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.icon(r[6], M + 508, y + 48), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: the code knows only what the plan says', null, { left: X }), { on: 6, now: ['6@only'], wait: '@only' });
    return { s: s, dy: 6 };
  };

  // step 5: the plan as text, two references, and the input of the app
  S[5] = function () {
    var s = '', X = 85, W = 680, R = 790, V = 394, l = function (i, n, a, o) { return w.src(X + 12, 184 + i * 40, W - 24, n, a, o); };
    s += w.ide(X, 106, W, 330, 'plan.json', { on: 0, now: ['1@text'] }, 'from the model') + l(0, 2, C.p('"s2"') + ': find_payment(payee = ' + C.s('"City Power"') + ')', { on: 1, now: ['1@text', '2@name', '2@values', '3@known'], wait: '@text' }) + l(1, 3, C.p('"s3"') + ': cancel_payment(', { on: 1, now: ['1@text', '4@three'], wait: '@text+300' }) + l(2, '', '\u00a0\u00a0\u00a0\u00a0payment_id = ' + C.f('$s2.payment_id') + ')', { on: 3, now: ['3@earlier', '4@take', '4@reference'], wait: '@earlier' }) + l(3, 4, C.p('"s4"') + ': get_balance(', { on: 1, now: ['1@text', '5@four'], wait: '@text+600' }) + l(4, '', '\u00a0\u00a0\u00a0\u00a0account_id = ' + C.f('$input.NEW_ACCOUNT_ID') + ')', { on: 5, now: ['5@take', '6@reference'], wait: '@take' });
    s += w.card(X, 460, W, ['Reference', 'A pointer to the place where the value comes from'], { on: 4, now: ['4@pointer', '4@reference'], wait: '@pointer' }, NAVY);
    s += w.paper(R, 106, V, 216, 'Input: the app has', NAVY, { on: 5, now: ['5@input'], wait: '@input' }) + w.row(R, 204, V, 'USER_ID', 'u-100', { on: 5, now: [], wait: '@already' }) + w.row(R, 246, V, 'PAYEE', 'City Power', { on: 5, now: [], wait: '@already' }) + w.row(R, 288, V, 'NEW_ACCOUNT_ID', 'empty', { on: 6, now: ['6@empty'], wait: '@no' }, w.BAD);
    s += w.card(R, 346, V, ['The value is not there', 'Code sees it in the text'], { on: 6, now: ['6@see'], wait: '@see' }, GREEN) + part(label(0, 486, 'No step ran yet', null, { left: R }), { on: 6, now: ['6@code'], wait: '@code' });
    return { s: s, dy: 6 };
  };

  // step 6: the steps stand in a row; an arrow goes from each value to its source
  S[6] = function () {
    var s = '', x = function (i) { return 172 + i * 188; }, Y = 330, P = function (i, m) { return Object.assign({ x: x(i), y: Y, rx: -10, ry: -10 }, m); }, arc = function (a, b, h) { return 'M' + x(a) + ',' + (Y - 66) + ' C' + x(a) + ',' + (Y - 66 - h) + ' ' + x(b) + ',' + (Y - 66 - h) + ' ' + x(b) + ',' + (Y - 84); };
    s += part(label(640, 134, 'Where does each value come from?'), { on: 1, now: ['1@where'], wait: '@where' });
    s += part(arrow(arc(2, 1, 64), [x(1), Y - 70], GREEN, { a: 90 }), { on: 2, cls: 'draw keep', now: ['2@reads'], wait: '@reads' }) + part(arrow(arc(4, 0, 120), [x(0), Y - 70], GREEN, { a: 90 }), { on: 3, cls: 'draw keep', now: ['3@reads'], wait: '@reads' });
    s += part(arrow('M' + x(3) + ',' + (Y + 66) + ' V' + (Y + 104), [x(3), Y + 118], BAD, { a: 90 }), { on: 4, cls: 'draw keep', now: ['4@reads'], wait: '@reads' }) + part('<rect x="' + (x(3) - 130) + '" y="' + (Y + 124) + '" width="260" height="58" rx="12" fill="#FBF1ED" stroke="' + BAD + '" stroke-width="2" stroke-dasharray="8 6"/>' + text(x(3), Y + 161, 'New account: empty', { a: 'middle', s: w.bold }), KP({ on: 4, now: ['4@no'], wait: '@account' }));
    s += w.card(85, 438, 340, ['The check says no', 'No step runs'], { on: 5, now: ['5@no', '5@runs'], wait: '@no' }, BAD) + w.card(85, 542, 340, ['The old payment', 'is still there'], { on: 5, now: ['5@old'], wait: '@old' }, GREEN);
    s += v.scene(WORDS.map(function (q, i) { return blk('e6' + i, i + 1, q, i === 3 ? 'sky' : 'sky') + (i === 3 ? blk('e6x', 4, q, 'clay') : ''); }).join(''), { on: 0 }, 'q6c', d.CAM);
    return { s: s, dy: 2, go: d.go(5, function (n) { WORDS.forEach(function (q, i) { put('e6' + i, i !== 3 || n < 4, P(i)); }); put('e6x', n >= 4, P(3)); }, {
      1: function () { WORDS.forEach(function (q, i) { v.move('e6' + i, true, v.drop(P(i), 200 + i * 150, 460, 120)); }); },
      2: function () { hop('e62', P(2), L(2, '@three', 0)); hop('e61', P(1), L(2, '@plan', 0)); },
      3: function () { hop('e64', P(4), L(3, '@five', 0)); hop('e60', P(0), L(3, '@one', 0)); },
      4: function () { var a = L(4, '@no', 0), A = P(3); d.swap('e63', 'e6x', [[0, A], [a, A, v.IO], [a + 240, P(3, { y: Y - 22 }), v.IN], [a + 560, A]], a + 240); }
    }) };
  };

  // step 7: two rows. The order in the text, and the order that the references give
  S[7] = function () {
    var s = '', O = [[6, 'Receipt'], [1, 'Find bill'], [2, 'Find old'], [3, 'Cancel'], [4, 'Balance'], [5, 'Pay']], NEW = [5, 0, 1, 2, 3, 4], x = function (i) { return 172 + i * 188; }, Y1 = 210, Y2 = 410, P = function (i, r, m) { return Object.assign({ x: x(i), y: r ? Y2 : Y1, rx: -10, ry: -10 }, m); };
    s += w.txt(97, 134, 'In the text', { on: 1, off: '5@last', now: [], wait: 0 }, B) + w.txt(97, 334, 'The order from the arrows', { on: 4, now: ['4@row'], wait: '@takes' }, B);
    s += part(label(x(0) + 230, 134, 'The receipt is first'), { on: 2, off: 4, now: ['2@receipt', '3@receipt'], wait: '@receipt' }) + part(label(0, 134, 'It needs the payment', null, { right: 1184 }), { on: 3, off: 4, now: ['3@payment'], wait: '@payment' });
    s += w.txt(640, 330, 'The plan is still good', { on: 3, off: 4, now: [], wait: '@plan' }, { a: 'middle', s: w.bold });
    s += w.card(97, 510, 520, ['Take the first step that has all its values', 'Put it into the new row, and look again'], { on: 4, now: ['4@first', '4@puts', '5@again'], wait: '@first' }, NAVY) + part(label(0, 542, 'Topological sort', null, { left: 660 }), { on: 6, now: ['6@topological'], wait: '@topological' });
    s += v.scene(O.map(function (q, i) { return blk('f7' + i, q[0], q[1], i ? 'sky' : 'violet'); }).join(''), { on: 0 }, 'q7c', d.CAM);
    var way = function (i, a) { var A = P(i, 0), Z = P(NEW[i], 1); return [[0, A], [a, A, v.IO], [a + 260, P(i, 0, { z: 90 }), v.IO], [a + 760, Object.assign({}, Z, { z: 90 }), v.IO], [a + 1000, Z]]; };
    return { s: s, dy: 6, go: d.go(6, function (n) { O.forEach(function (q, i) { v.move('f7' + i, false, [[0, n >= 5 || n === 4 && i === 1 ? P(NEW[i], 1) : P(i, 0)]]); }); }, {
      1: function () { O.forEach(function (q, i) { v.move('f7' + i, true, v.drop(P(i, 0), 150 + i * 130, 460, 120)); }); },
      2: function () { hop('f70', P(0, 0), L(2, '@receipt', 0)); },
      3: function () { hop('f70', P(0, 0), L(3, '@receipt', 0)); hop('f75', P(5, 0), L(3, '@payment', 0)); },
      4: function () { v.move('f71', true, way(1, L(4, '@takes', 0))); },
      5: function () { var a = 200, b = Math.max(a + 4 * 420 + 900, L(5, '@receipt', 0)); [2, 3, 4, 5].forEach(function (i, j) { v.move('f7' + i, true, way(i, a + j * 420)); }); v.move('f70', true, way(0, b)); }
    }) };
  };

  // step 8: four problems, each with a small example. Then the sum
  S[8] = function () {
    var s = '', X = 85, W = 1099, Y = 106, H = 76, M = 560, R = [['A value that nobody gives', '$input.NEW_ACCOUNT_ID', 2, '@reads', '@account'], ['A step that is not in the plan', '$approve.answer', 3, '@another', '@not'], ['Steps in a circle', '4 waits for 6, 6 for 5, 5 for 4', 4, '@wait', '@circle'], ['A price over the limit', '$0.06 and the limit is $0.05', 5, '@costs', '@price']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (56 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 56) + ' h' + W + '"/>' + text(X + 28, Y + 37, 'Problem', B) + text(M + 16, Y + 37, 'Example', B), KP({ on: 0, now: ['1@four'] }));
    R.forEach(function (r, i) { var y = Y + 56 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '') + part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 9) + '" width="430" height="58" rx="9"/>' + k.xmark(X + 40, y + 38) + text(X + 66, y + 46, r[0]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })) + part('<rect class="hl" x="' + M + '" y="' + (y + 9) + '" width="610" height="58" rx="9"/>' + text(M + 16, y + 46, r[1], B), KP({ on: r[2], now: [r[2] + r[4]], wait: r[4] })); });
    var U = 110, bx = 300, by = 500;
    s += w.txt(X + 12, by + 26, 'Top prices', { on: 6, wait: '@four' }, B) + part('<rect x="' + bx + '" y="' + by + '" width="' + (4 * U) + '" height="40" rx="8" fill="#8DA3C4"/>' + text(bx + 2 * U, by + 28, '4 cents', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 6, wait: '@four' })) + part('<rect x="' + (bx + 4 * U + 4) + '" y="' + by + '" width="' + (2 * U - 4) + '" height="40" rx="8" fill="' + BAD + '"/>' + text(bx + 5.52 * U, by + 28, '2 cents', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 6, wait: '@two' }));
    s += part('<path d="M' + (bx + 5 * U) + ',' + (by - 14) + ' v68" stroke="' + NAVY + '" stroke-width="3" stroke-dasharray="7 6"/>' + text(bx + 5 * U, by + 84, 'Limit: 5 cents', { a: 'middle', s: w.bold }), KP({ on: 6, wait: '@limit' })) + part(label(0, by + 20, 'No step runs', null, { right: 1184 }), { on: 6, now: ['6@runs'], wait: '@no' });
    return { s: s, dy: 6 };
  };

  // step 9: three blocks in a circle, each one waits for the next one
  S[9] = function () {
    var s = '', Q = [[180, 412, 'Balance'], [340, 196, 'Message'], [500, 412, 'Request']], P = function (i, m) { return Object.assign({ x: Q[i][0], y: Q[i][1], rx: -10, ry: -10 }, m); }, X = 660, W = 524;
    s += part(arrow('M210,350 L282,262', [292, 250], NAVY, { a: -51 }), { on: 2, cls: 'draw keep', now: ['2@balance'], wait: '@waits' }) + part(arrow('M392,262 L458,344', [467, 356], NAVY, { a: 51 }), { on: 2, cls: 'draw keep', now: ['2@message#2'], wait: '@message#2' }) + part(arrow('M412,428 H282', [268, 428], BAD, { a: 180 }), { on: 3, cls: 'draw keep', now: ['3@waits'], wait: '@waits' });
    s += part(label(340, 520, 'No step can be first'), { on: 3, now: ['3@first'], wait: '@no' });
    s += w.card(X, 112, W, ['Each step alone looks good', 'Together they never start'], { on: 1, now: ['1@alone'], wait: '@each' }, NAVY);
    s += w.paper(X, 232, W, 166, 'The code follows the arrows', NAVY, { on: 4, now: ['4@follows'], wait: '@follows' }) + w.txt(X + 24, 330, 'Balance, message, request ...', { on: 4, wait: '@arrows' }) + w.txt(X + 24, 370, 'Balance again: a circle', { on: 4, now: [], wait: '@comes' }, { s: w.bold, c: 'badt' });
    s += w.term(X, 418, W, 130, 'Terminal', { on: 5, now: ['5@error'], wait: '@error' }) + w.cmd(X + 12, 492, W - 24, 'cycle: balance -> notify', { on: 5, now: ['5@way'], wait: '@names' }) + w.cmd(X + 12, 528, W - 24, '  -> propose -> balance', { on: 5, now: ['5@arrow'], wait: '@full' });
    s += v.scene(Q.map(function (q, i) { return blk('h9' + i, '', '', 'sky').replace(/^[\s\S]*$/, v.solid('h9' + i, q[2], 168, 92, 'sky', { d: 36, fs: 27 })); }).join(''), { on: 0 }, 'q9c', d.CAM);
    return { s: s, dy: 6, go: d.go(5, function () { [0, 1, 2].forEach(function (i) { v.move('h9' + i, false, [[0, P(i)]]); }); }, {
      1: function () { [0, 1, 2].forEach(function (i) { v.move('h9' + i, true, v.drop(P(i), 200 + i * 220, 480, 130)); }); },
      4: function () { var a = L(4, '@follows', 0); [0, 1, 2].forEach(function (i) { var A = P(i), w9 = [[0, A], [a + i * 520, A, v.IO], [a + i * 520 + 200, P(i, { y: A.y - 20 }), v.IO], [a + i * 520 + 440, A]]; if (!i) { var b = a + 1560; w9 = w9.concat([[b, A, v.IO], [b + 220, P(0, { y: A.y - 26 }), v.IO], [b + 480, A]]); } v.move('h9' + i, true, w9); }); }
    }) };
  };

  // step 10: one message with all mistakes, one message with the first mistake
  S[10] = function () {
    var s = '', X = 85, W = 536, R = 648, dots = function (x, y, L1, on, wt) { return L1.map(function (n, i) { return part('<rect x="' + (x + i * 46) + '" y="' + y + '" width="38" height="44" rx="9" fill="' + (n > 1 ? '#F3D9D0' : '#CDE5D5') + '" stroke="' + (n > 1 ? BAD : GREEN) + '" stroke-width="1.8"/>' + text(x + 19 + i * 46, y + 31, n, { a: 'middle', s: w.bold }), KP({ on: on, wait: L(on, wt, 0) + i * 70 })); }).join(''); };
    s += w.card(X, 112, 330, ['The check', 'It finds 3 mistakes'], { on: 1, now: ['1@check', '3@three'], wait: '@bad' }, NAVY) + w.ar('M425,142 H820', [834, 142], { on: 1, wait: '@message' }) + part(text(630, 128, 'Message', { a: 'middle', s: w.bold }), KP({ on: 1, wait: '@message' })) + w.card(848, 112, 336, ['The model', 'It writes a new plan'], { on: 1, now: ['1@model', '1@new'], wait: '@model' }, VIO) + w.ar('M836,180 H440', [426, 180], { on: 1, wait: '@writes' }, NAVY, { a: 180 });
    s += part(label(630, 226, 'Collect all problems'), { on: 2, now: ['2@collect'], wait: '@collect' });
    s += w.paper(X, 266, W, 228, 'Message with all 3 mistakes', GREEN, { on: 4, now: ['4@first'], wait: '@first' }) + w.txt(X + 24, 362, 'New plans in 10 runs', { on: 4, wait: '@first' }, { c: 'k' }) + dots(X + 24, 384, [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], 4, '@one') + w.txt(X + 24, 468, 'One new plan each time', { on: 4, wait: '@enough' }, { s: w.bold, c: 'good' });
    s += w.paper(R, 266, W, 228, 'Message with only the first mistake', BAD, { on: 5, now: ['5@second'], wait: '@second' }) + w.txt(R + 24, 362, 'New plans in 10 runs', { on: 5, wait: '@second' }, { c: 'k' }) + dots(R + 24, 384, [1, 1, 1, 1, 1, 1, 1, 1, 3, 4], 5, '@two') + w.txt(R + 24, 468, 'Two runs needed 3 or 4', { on: 5, wait: '@needed' }, { s: w.bold, c: 'badt' });
    s += w.note(X, 536, 'Real runs: qwen3.5:4b, 10 runs for each message', { on: 3, wait: '@tested' });
    // the three mistakes stand apart, and then they come together in one message
    var M10 = [0, 1, 2], A10 = function (i) { return { x: 270 + i * 360, y: 312, rx: -14 }; }, G10 = { x: 630, y: 432, rx: -14 }, Z10 = function (i) { return v.on(G10, { x: -196 + i * 196, y: 0, z: -26 }); };
    s += v.scene(v.glass('g10', 640, 132, '', { d: 84, r: 24, e: 7 }) + M10.map(function (i) { return v.solid('m10' + i, 'Mistake ' + (i + 1), 178, 78, 'clay', { d: 40, fs: 26, r: 15 }); }).join(''), { on: 0, off: '4@first' }, 'q10c', d.CAM);
    return { s: s, dy: 6, go: d.go(5, function (n) { put('g10', n >= 2, G10); M10.forEach(function (i) { put('m10' + i, n >= 1, n >= 2 ? Z10(i) : A10(i)); }); }, {
      1: function () { M10.forEach(function (i) { v.move('m10' + i, true, v.drop(A10(i), L(1, '@bad', 0) + i * 220, 560, 130)); }); },
      2: function () { var a = L(2, '@collect', 0), g = Object.assign({}, G10, { z: -160 }); v.move('g10', true, [[0, none(g)], [100, none(g), v.OUT], [900, G10]]); M10.forEach(function (i) { var b = a + i * 160; v.move('m10' + i, true, [[0, A10(i)], [b, A10(i), v.IO], [b + 300, Object.assign({}, A10(i), { y: 292, z: 60 }), v.IO], [b + 900, Z10(i)]]); }); }
    }) };
  };

  // step 11: an invented name, a rule, and a wrong number that looks right
  S[11] = function () {
    var s = '', X = 85, W = 620, R = 730, V = 454;
    s += w.card(X, 112, 300, ['The check sees', 'A value has a source'], { on: 1, now: ['1@source'], wait: '@sees' }, GREEN) + w.card(X + 320, 112, 300, ['It does not see', 'Is the value right?'], { on: 1, now: ['1@right'], wait: '@not' }, BAD);
    s += w.ide(X, 230, W, 150, 'plan.json', { on: 2, now: ['2@name'], wait: '@ten' }, '10 of 20 plans') + w.src(X + 12, 306, W - 24, 4, C.p('"s4"') + ': get_balance(', { on: 2, wait: '@ten' }) + w.src(X + 12, 344, W - 24, '', '\u00a0\u00a0\u00a0\u00a0account_id = ' + C.s('"new_account"') + ')', { on: 2, now: ['2@name', '3@plain'], wait: '@name' });
    s += part(label(0, 412, 'No reference: the check finds nothing', null, { left: X }), { on: 3, now: ['3@nothing'], wait: '@reference' });
    s += w.ide(X, 446, W, 112, 'check.py', { on: 4, now: ['4@rule'], wait: '@rule' }, 'one more rule') + w.src(X + 12, 526, W - 24, 31, C.k('if') + ' name == ' + C.s('"account_id"') + ' ' + C.k('and not') + ' ref:', { on: 4, now: ['4@account'], wait: '@number' }, 'add') + part(label(0, 598, '20 of 20 plans stop', null, { left: X }), { on: 4, now: ['4@all'], wait: '@all' });
    s += w.paper(R, 230, V, 150, 'Another test', BAD, { on: 5, now: ['5@fifteen'], wait: '@another' }) + w.row(R, 332, V, 'User number as account', '15 of 20', { on: 5, now: ['5@user'], wait: '@fifteen' }, w.BAD);
    s += w.note(R, 214, 'Counts: real runs. Amounts: examples', { on: 5, wait: '@another' }) + w.paper(R, 400, V, 158, 'Is this right?', NAVY, { on: 6, now: ['6@show'], wait: '@show' }) + w.row(R, 494, V, 'From account', '... 7731', { on: 6, now: ['6@account'], wait: '@account' }) + w.row(R, 536, V, 'Amount', '$84.20', { on: 6, now: ['6@amount'], wait: '@amount' }) + part(label(0, 598, 'The customer says yes', null, { left: R }), { on: 6, now: ['6@yes'], wait: '@yes' });
    return { s: s, dy: 2 };
  };
})();

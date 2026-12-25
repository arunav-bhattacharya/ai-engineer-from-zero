/* Steps 8 to 14: two numbers that look better, the calls of one answer, the test sheet, the large model, the two products, the limit, what to do. */
(function () {
  var S = KIT.S, k = KIT, t = k.q1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, BLUE = t.BLUE, bold = t.bold, L = k.when;

  // step 8: three ways to report the same thirty tries
  S[8] = function () {
    var s = '', x = 420, z = 560 / 3403, Y = [168, 308, 448], T = [['All tries count', 'as right answers', 2496, 2, '@divide', '@two', '#C6D3E8', '74,868 ÷ 30'], ['Failed tries', 'left out', 2330, 4, '@leave', '@two', '#C6D3E8', '51,260 ÷ 22'], ['The full count', '', 3403, 6, '@full', '@full+300', NAVY, '74,868 ÷ 22']];
    s += t.line(x, 124, 'Tokens for one right answer', { on: 1, wait: '@numbers' }, bold);
    T.forEach(function (q, i) {
      var y = Y[i];
      s += t.line(85, y + (q[1] ? -6 : 8), q[0], { on: q[3], wait: q[4] }, bold) + (q[1] ? t.line(85, y + 26, q[1], { on: q[3], wait: q[4] }) : '') + t.bar(x, y, q[2] * z, String(q[2]).replace(/(\d)(\d{3})$/, '$1,$2'), { on: q[3], now: [q[3] + q[4]], wait: q[5] }, q[6], 44) + part('<text x="' + (x + 18) + '" y="' + (y + 8) + '" style="fill:' + (i === 2 ? '#fff' : NAVY) + '">' + q[7] + '</text>', KP({ on: q[3], wait: q[5] }));
    });
    s += part(label(0, 232, 'A failed answer counts like a right one', null, { left: x }), { on: 3, now: ['3@failed'], wait: '@failed' });
    s += part(label(0, 372, 'The cards in the bin: forgotten', null, { left: x }), { on: 5, now: ['5@forget'], wait: '@forget' }) + t.pic('PaperBin', 1124, 326, 1.7, { on: 5, now: ['5@bin'], wait: '@cards' }) + t.inv(1078, 356, 54, 'stripe', { on: 5, wait: '@cards' }) + t.inv(1150, 366, 54, 'skew', { on: 5, wait: '@cards+200' });
    s += part(label(0, 514, 'The price of a right answer', null, { left: x }), { on: 6, now: ['6@price'], wait: '@price' }) + t.note(85, 600, 'The same real test, 30 tries of the small model', { on: 1, wait: '@tries' });
    return { s: s };
  };

  // step 9: one question, three calls, and each one reads everything again
  S[9] = function () {
    var s = '', x = 200, z = .47, Y = [176, 290, 404], A = 1208, D = [0, 167, 243], W = ['@first', '@second', '@third'];
    s += part(label(0, 124, 'Many tokens: why?', null, { left: 85 }), { on: 1, off: 2, now: ['1@tokens'], wait: '@tokens' }) + t.line(x, 126, 'What the model reads in each call', { on: 3, wait: '@needed' }, bold);
    s += t.model(1108, 290, .82, 'nn', { on: 2, now: ['2@model', '4@reads', '5@reads', '6@reads'], wait: '@model' }) + part(label(1108, 384, 'Small model'), { on: 2, now: ['2@model'], wait: '@model' });
    var ray = function (x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), d = Math.sin(a); return arrow('M' + x1 + ',' + y1 + ' L' + (x2 - 12 * c) + ',' + (y2 - 12 * d), [x2, y2], NAVY, { a: a * 180 / Math.PI }); };
    Y.forEach(function (y, i) {
      var n = i + 4, v = (A + D[i]).toLocaleString('en-US'), w = A * z, e = x + (A + D[i]) * z;
      s += t.line(85, y + 8, 'Call ' + (i + 1), { on: 3, wait: L(3, '@three') + i * 260 }, bold);
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 30) + '" width="' + (w + 12) + '" height="60" rx="8"/><rect x="' + x + '" y="' + (y - 24) + '" width="' + w + '" height="48" rx="5" fill="#C6D3E8"/>' + text(x + 18, y + 8, i ? 'everything again' : 'the question and all the help pages'), KP({ on: n, now: [n + (i ? '@everything' : '@question')], wait: i ? '@everything' : '@question' }));
      if (i) s += part('<rect class="hl" x="' + (x + w - 3) + '" y="' + (y - 30) + '" width="' + (D[i] * z + 9) + '" height="60" rx="8"/><rect x="' + (x + w + 2) + '" y="' + (y - 24) + '" width="' + (D[i] * z - 2) + '" height="48" rx="5" fill="' + RED + '"/><text x="' + (x + w + 2 + D[i] * z / 2) + '" y="' + (y + 8) + '" text-anchor="middle" style="fill:#fff;' + bold + '">data</text>', KP({ on: n, now: i === 1 ? ['5@data'] : [], wait: i === 1 ? '@data' : '@everything+500' }));
      s += t.line(e + 16, y + 8, v, { on: n, wait: i === 1 ? '@data#2+300' : i ? '@more' : '@pages' }, bold) + part(ray(e + 88, y, 1034, [262, 290, 318][i]), { on: n, cls: 'draw keep', wait: W[i] });
    });
    s += t.note(x, 470, 'One real try of the messy question. Numbers: tokens that the model reads.', { on: 4, wait: '@pages' });
    s += t.pic('OldPrinter', 150, 580, 1.25, { on: 7, now: ['7@printer'], wait: '@printer' }, { sheet: 'clean' }, 40) + part(label(0, 568, 'A printer prints only the new sheet', null, { left: 232 }), { on: 7, now: ['7@never'], wait: '@never' });
    return { s: s };
  };

  // step 10: the help pages are the test sheet of each call
  S[10] = function () {
    var s = '', X = 560, z = 480 / 3759, bar = function (y, a, b, v, on, w, c, now) { return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 23) + '" width="' + (b * z + 12) + '" height="46" rx="8"/><rect x="' + X + '" y="' + (y - 17) + '" width="' + b * z + '" height="34" rx="5" fill="#DCE5F4"/><rect x="' + X + '" y="' + (y - 17) + '" width="' + a * z + '" height="34" rx="5" fill="' + c + '"/>', KP({ on: on, now: now, wait: w })) + t.line(X, y + 46, v, { on: on, wait: w }, bold); };
    s += t.pic('OldPrinter', 258, 262, 2.5, { on: 0, now: ['1@alice'] }, { sheet: 'test' }, 84) + part(label(258, 340, 'Test sheet: before each batch'), { on: 1, now: ['1@test'], wait: '@test' });
    s += [0, 1, 2].map(function (i) { var x = 178 + i * 80, y = 440; return part('<rect class="hl" x="' + (x - 33) + '" y="' + (y - 41) + '" width="66" height="82" rx="8"/><rect x="' + (x - 26) + '" y="' + (y - 34) + '" width="52" height="68" rx="4" fill="#fff" stroke="#B4BFD0" stroke-width="1.5"/><path d="M' + (x - 15) + ',' + (y - 18) + ' h30 m-30,12 h30 m-30,12 h30 m-30,12 h18" stroke="#A9B5CD" stroke-width="3" stroke-linecap="round"/>', KP({ on: 2, now: ['2@help'], wait: L(2, '@help') + i * 180 })); }).join('');
    s += part(label(258, 510, 'Help pages: in each call'), { on: 2, now: ['2@each'], wait: '@each' }) + part('<path d="M140,484 L376,396" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>', { on: 3, cls: 'draw keep', now: [], wait: '@out' });
    s += t.line(X, 128, 'Right answers of 30 tries', { on: 4, wait: '@number' }, bold) + part('<rect class="hl" x="' + (X - 10) + '" y="146" width="620" height="44" rx="8"/>' + text(X, 176, 'With the help pages') + text(1160, 176, '20 to 23', { a: 'end', s: bold }), KP({ on: 4, wait: '@number' })) + part('<rect class="hl" x="' + (X - 10) + '" y="192" width="620" height="44" rx="8"/>' + text(X, 222, 'Without the help pages') + text(1160, 222, '19 to 21', { a: 'end', s: bold }), KP({ on: 4, now: ['4@same'], wait: '@passed' }));
    s += t.line(X, 288, 'Tokens for one right answer', { on: 5, wait: '@one' }, bold) + bar(326, 3403, 3759, 'With: 3,403 to 3,759', 5, '@one', BLUE, []) + bar(434, 1385, 1574, 'Without: 1,385 to 1,574', 5, '@less', NAVY, ['5@less']);
    s += t.note(X, 530, 'Three real tests of each. The light part goes from the', { on: 5, wait: '@less' }) + t.note(X, 556, 'lowest to the highest result.', { on: 5, wait: '@less' }) + part(label(0, 608, 'Test after each cut', null, { left: X }), { on: 6, now: ['6@test'], wait: '@test' });
    return { s: s };
  };

  // step 11: the large model gets the same questions
  S[11] = function () {
    var s = '', Y = [202, 288], M = [['Small model', .4], ['Large model', .58]], z = 640 / 13320, ten = function (x, y, c, on, w, now) { return part('<rect class="hl" x="' + (x - 14) + '" y="' + (y - 26) + '" width="160" height="52" rx="8"/>' + text(x, y + 8, c, B), KP({ on: on, now: now, wait: w })); };
    M.forEach(function (m, i) { s += t.model(130, Y[i], m[1], '', { on: i ? 1 : 0, now: i ? ['1@large'] : [], wait: i ? '@large' : 0 }) + t.line(196, Y[i] + 8, m[0], { on: i ? 1 : 0, wait: i ? '@large' : 0 }, bold); });
    s += t.line(470, 146, 'Simple question', { on: 2, wait: '@simple' }) + t.line(760, 146, 'Question of Alice', { on: 3, wait: '@question' }) + part('<path d="M85,160 H1180" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 1, wait: '@questions' }));
    s += ten(470, Y[0], '10 of 10', 2, '@right', ['2@both']) + ten(470, Y[1], '10 of 10', 2, '@right+250', ['2@both']) + ten(760, Y[0], '1 or 2 of 10', 3, '@one', ['3@one']) + ten(760, Y[1], '6 of 10', 5, '@needs', []);
    s += t.line(85, 386, 'Tokens for one right answer to the question of Alice', { on: 4, wait: '@price' }, bold);
    s += t.line(85, 440, 'Small model', { on: 4, wait: '@price' }) + t.bar(260, 432, 13320 * z, '13,320', { on: 4, now: ['4@thirteen'], wait: '@thirteen' }, RED, 40) + t.line(85, 506, 'Large model', { on: 5, wait: '@large' }) + t.bar(260, 498, 3462 * z, '3,462', { on: 5, now: ['5@three'], wait: '@three' }, NAVY, 40);
    s += part(label(0, 498, 'In tokens, the small model loses', null, { left: 560 }), { on: 6, now: ['6@loses'], wait: '@loses' });
    s += t.note(85, 574, 'Real tests without the help pages. Tokens: the middle one of three tests.', { on: 4, wait: '@thirteen' }) + t.note(85, 602, '6 of 10: one more test, in which the small model had 2 of 10.', { on: 5, wait: '@needs' });
    return { s: s };
  };

  // step 12: how many are necessary, times the price of one
  S[12] = function () {
    var s = '', x = 610, u = 24, row = function (y, pic, name, a, b, v, on, w1, w2, w3, c, now) {
      return t.line(170, y + 8, name, { on: on, wait: w1 }) + part(pic, KP({ on: on, wait: w1 })) + t.line(340, y + 8, a, { on: on, now: [], wait: w1 }) + t.line(496, y + 8, b, { on: w2[0], wait: w2[1] }) + t.bar(x, y, v * u, String(v), { on: w3[0], now: now, wait: w3[1] }, c, 36);
    }, net = function (y, z) { return '<g transform="translate(124 ' + y + ') scale(' + z + ')">' + k.net('') + '</g>'; };
    s += part(label(632, 126, 'The company pays in dollars'), { on: 1, off: 2, now: ['1@dollars'], wait: '@dollars' });
    s += t.line(340, 134, 'Needed', { on: 2, wait: '@needs' }, bold) + t.line(496, 134, 'Price', { on: 2, wait: '@price' }, bold) + t.line(x, 134, 'Needed times price', { on: 3, wait: 0 }, bold);
    s += row(190, draw('OldPrinter', 124, 204, .9, {}), 'Old printer', '3 cards', '× 1', 3, 2, '@home', [2, '@price'], [3, '@three'], RED, ['3@three', '3@loses']) + row(262, draw('ShopCopier', 118, 286, .74, {}), 'Copy shop', '1 card', '× 2', 2, 2, '@copy', [2, '@two'], [3, '@two'], NAVY, ['3@two']);
    s += part(label(0, 226, 'The old printer loses', null, { left: 760 }), { on: 3, now: ['3@loses'], wait: '@loses' });
    s += part('<path d="M85,324 H1180" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 4, wait: 0 }));
    s += row(384, net(384, .36), 'Small model', '4', '× 1', 4, 4, '@small', [5, '@token'], [6, '@four'], NAVY, ['6@four', '6@wins']) + row(462, net(462, .5), 'Large model', '1', '× 20', 20, 4, '@times', [5, '@twenty'], [6, '@twenty'], RED, ['6@twenty']);
    s += part(label(0, 384, 'The small model wins', null, { left: 760 }), { on: 6, now: ['6@wins'], wait: '@wins' });
    s += t.note(85, 548, 'Question of Alice. Example prices for one million input tokens: $0.10 and $2.00.', { on: 5, wait: '@example' }) + t.note(85, 578, 'All three questions, for 1,000 right answers: about $0.19 with the small model, about $3.20 with the large one.', { on: 6, wait: '@wins' });
    return { s: s };
  };

  // step 13: a wrong answer looks clean
  S[13] = function () {
    var s = '', W = 700, X = 480;
    s += t.pic('Figure', 150, 340, 2, { on: 0, now: ['2@alice'] }, Object.assign({}, k.CAST.Alice, { pose: 'hold' }), 44) + t.inv(330, 230, 200, 'stripe', { on: 2, now: ['2@spoiled'], wait: '@spoiled' }) + part(label(330, 338, 'She sees it at once'), { on: 2, now: ['2@once'], wait: '@once' });
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="' + (W + 14) + '" height="214" rx="18"/><rect x="' + X + '" y="112" width="' + W + '" height="200" rx="14" fill="#F1EEE8"/>' + ['The payment for PAY-0043 did not go through;', 'it failed because your bank account is closed.', 'However, the bill for BILL-1001 (City Power) is still', 'outstanding with an amount due of $84.20.'].map(function (l, i) { return text(X + 24, 152 + i * 42, l); }).join(''), KP({ on: 3, now: ['3@answer'], wait: '@answer' }));
    s += t.note(X, 344, 'Real answer of the small model', { on: 3, wait: '@looks' });
    s += part('<rect x="730" y="207" width="266" height="38" rx="7" fill="none" stroke="' + RED + '" stroke-width="2.4"/>', { on: 3, cls: 'plain', wait: '@another' }) + part('<rect x="889" y="249" width="78" height="38" rx="7" fill="none" stroke="' + RED + '" stroke-width="2.4"/>', { on: 3, cls: 'plain', wait: '@amount' });
    s += t.paper(X, 376, 330, 122, 'Payment PAY-0043', '#8793AC', { on: 3, now: ['3@belongs'], wait: '@belongs' }) + t.row(X, 472, 330, 'Water bill', '$41.75', { on: 3, wait: '@belongs' });
    s += part('<rect class="hl" x="836" y="370" width="350" height="134" rx="12"/><rect class="sheet" x="842" y="376" width="338" height="122" rx="10"/>' + text(866, 412, 'The check', B) + k.mono(866, 450, 'amounts(a)') + k.mono(866, 482, '== {41.75}') + '<g transform="translate(1144 437)">' + t.badge(0, 0, 'bad') + '</g>', KP({ on: 4, now: ['4@check'], wait: '@check' }));
    s += part(label(150, 400, 'Alice'), { on: 0, now: [] }) + part(label(632, 580, 'No check: no count, and no price'), { on: 5, now: ['5@count', '5@price'], wait: '@cannot' });
    return { s: s };
  };

  // step 14: what to do
  S[14] = function () {
    var s = '', T = [['Take three questions', '@take'], ['Write a check for each one', '@write'], ['Ten tries each: add up all tokens', '@run'], ['Divide by the answers that pass', '@divide'], ['Read the failed answers too', '@read'], ['Change one thing, test again', '@change']];
    T.forEach(function (q, i) { var y = 146 + i * 82; s += part('<rect class="hl" x="85" y="' + (y - 31) + '" width="530" height="62" rx="10"/><circle cx="118" cy="' + y + '" r="17" fill="#E6ECF6"/>' + text(118, y + 8, String(i + 1), { a: 'middle', s: bold }) + text(152, y + 8, q[0]), KP({ on: i + 1, now: [(i + 1) + q[1]], wait: q[1] })); });
    s += ['simple', 'messy', 'no answer'].map(function (q, i) { var x = 690 + i * 168; return part('<rect class="hl" x="' + (x - 6) + '" y="109" width="166" height="74" rx="12"/><rect class="sheet" x="' + x + '" y="115" width="154" height="62" rx="9"/>' + text(x + 77, 154, q, { a: 'middle' }), KP({ on: 1, now: ['1@' + ['simple', 'messy', 'without'][i]], wait: '@' + ['simple', 'messy', 'without'][i] })); }).join('');
    s += [0, 1, 2].map(function (i) { return part(t.badge(767 + i * 168, 206, 'ok'), KP({ on: 2, wait: L(2, '@check') + i * 200 })); }).join('');
    s += t.paper(690, 262, 490, 206, 'Cost per successful task', NAVY, { on: 3, now: ['4@divide'], wait: '@add' }) + part(text(935, 368, 'all tokens, also of failed tries', { a: 'middle' }), KP({ on: 3, now: ['3@tokens'], wait: '@tokens' })) + part('<path d="M740,388 H1130" stroke="#2C4273" stroke-width="2.4"/>', KP({ on: 4, wait: '@divide' })) + part(text(935, 428, 'answers that pass', { a: 'middle' }), KP({ on: 4, now: ['4@answers'], wait: '@answers' }));
    s += part(label(0, 510, 'Is the check too strict?', null, { left: 690 }), { on: 5, now: ['5@strict'], wait: '@check' }) + part(label(0, 564, 'A shorter text', null, { left: 690 }), { on: 6, now: ['6@text'], wait: '@shorter' }) + part(label(0, 564, 'Another model', null, { left: 884 }), { on: 6, now: ['6@model'], wait: '@another' });
    return { s: s };
  };
})();

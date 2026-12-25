/* Steps 8 to 15: no power, the saved state, the swap, the second measure, 27 wrong, the salty soup, a stop is safe, the end. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, pill = t.pill, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, EB = { a: 'end', s: t.bold }, F0 = { on: 0 };
  var CODE = function (x, y, s, o) { return part(k.mono(x, y, s), Object.assign({ cls: 'code keep' }, o)); }, HUGE = { a: 'middle', s: 'font-size:46px;font-weight:650' };

  // step 8: no power
  S[8] = function () {
    var z = 1.24, X = 724, W = 460, s = t.sheet(90, 96, 596, 506, F0, '#FBFAF6') + t.kit(388, 370, z, { cook: ['2@cook', '4@cook'], slips: ['3@slips', '4@slips'] });
    s += part('<rect x="90" y="96" width="596" height="506" rx="10" fill="#1F2A44" fill-opacity=".34"/>', KP({ on: 1, off: '4@reads', wait: '@power' })) + t.tag('No power', 176, 562, { on: 1, off: '4@reads', now: ['1@fails'], wait: '@fails' }) + t.tag('The cook goes on', 206, 562, { on: 4, now: ['4@goes'], wait: '@goes' });
    s += t.paper(X, 96, W, 330, 'The slips on the board', OL, { on: 0, now: ['3@slips', '4@reads'] }) + [['Table 1', 'soup', 1], ['Table 4', 'pasta', 1], ['Table 2', 'soup, salad', 0], ['Table 7', 'pie', 0]].map(function (q, i) { var y = 206 + i * 56; return t.txt(X + 26, y, q[0], F0, B) + t.txt(X + 150, y, q[1], F0) + (q[2] ? t.txt(X + W - 26, y, 'done', F0, { a: 'end' }) : t.txt(X + W - 26, y, 'next', { on: 4, wait: '@there' }, EB)) + part('<path class="rule" d="M' + (X + 24) + ',' + (y + 20) + ' h' + (W - 48) + '"/>', F0); }).join('');
    s += t.sheet(X, 462, W, 140, { on: 0, now: ['2@guest'] }, '#F6F8FC') + t.txt(X + 26, 516, 'Ask each guest again?', { on: 2, wait: '@ask' }, B) + t.no(X + 300, 508, { on: 3, wait: 0 }) + t.txt(X + 26, 562, 'Read the slips', { on: 4, wait: '@reads' }, B) + t.ok(X + 300, 554, { on: 4, wait: '@reads' });
    return { s: s };
  };

  // step 9: four calls and the file
  S[9] = function () {
    var s = '', X = [96, 378, 660, 942], W = 242;
    s += X.map(function (x, i) { var tk = ['1,119 tokens', '1,618 tokens', 'open', 'later'][i], now = i < 2 ? ['5@calls'] : i === 2 ? ['3@third', '6@open'] : []; return t.sheet(x, 128, W, 120, { on: 0, now: now }) + t.txt(x + W / 2, 178, 'Call ' + (i + 1), F0, BM) + t.txt(x + W / 2, 218, tk, F0, M) + (i < 3 ? t.ar('M' + (x + W + 6) + ',188 H' + (x + W + 20), [x + W + 32, 188], i < 2 ? F0 : { on: 0, off: '3@ends' }) : '') + (i < 3 ? t.ar('M' + (x + 40) + ',262 V' + 322, [x + 40, 334], { on: 2, wait: L(2, '@saves') + i * 320 }, CB, { a: 90 }) : ''); }).join('');
    s += part('<path d="M916,108 V272" stroke="' + RED + '" stroke-width="5" stroke-dasharray="10 7"/>', KP({ on: 3, wait: '@ends' })) + t.tag('The process ends', 1040, 292, { on: 3, now: ['3@ends'], wait: '@ends' });
    s += t.win(96, 352, 660, 246, 'traces/longcase/C-02.json', 'code', { on: 1, wait: '@middle', now: ['2@state', '5@file'] }) + [['messages', 'all of them'], ['calls', '2'], ['tokens', '2,737'], ['trace', 'calls 1 and 2']].map(function (q, i) { var y = 438 + i * 40, o = { on: 2, wait: L(2, '@state') + i * 160 }; return CODE(124, y, q[0], o) + t.txt(300, y, q[1], o); }).join('');
    s += t.sheet(796, 352, 388, 246, { on: 0, now: ['4@again'] }, '#F6F8FC') + t.fig(t.MIA, 850, 576, 1.7, { on: 0, now: ['3@mia', '4@she'] }, {}) + CODE(924, 404, '--resume', { on: 4, wait: '@starts' }) + t.txt(924, 454, 'Calls 1 and 2:', { on: 5, wait: '@first' }, B) + t.txt(924, 486, 'from the file', { on: 5, wait: '@file' }) + t.txt(924, 532, 'Call 3:', { on: 6, wait: '@open' }, B) + t.txt(924, 564, 'runs again', { on: 6, wait: '@lost' });
    return { s: s };
  };

  // step 10: write, then swap
  S[10] = function () {
    var s = '', file = function (x, y, name, col, now) { return t.sheet(x, y, 470, 190, { on: 0, now: now }) + part(k.page(x + 58, y + 78, 1.7, col), F0) + part(k.mono(x + 106, y + 62, name), { cls: 'code keep', on: 0 }); }, bar = function (x, y, w, c, o) { return t.bar(x, y, w, 26, c, o); };
    s += file(96, 128, 'C-02.new', CB, ['3@new', '4@new']) + file(714, 128, 'C-02.json', TEAL, ['3@old', '5@whole']);
    s += part('<rect x="202" y="222" width="330" height="26" rx="6" fill="#EEF0F4"/><rect x="820" y="222" width="330" height="26" rx="6" fill="#EEF0F4"/>', F0) + bar(202, 222, 165, CB, { on: 1, wait: '@save' }) + t.no(392, 235, { on: 1, off: '4@complete', wait: '@crash' }) + t.txt(202, 288, 'half written', { on: 2, off: '4@complete', wait: '@half' }) + bar(202, 222, 330, CB, { on: 4, wait: '@complete' }) + t.txt(202, 288, 'complete', { on: 4, wait: '@complete' }) + bar(820, 222, 330, TEAL, F0) + t.txt(820, 288, 'the old state, whole', { on: 3, off: '4@swaps', wait: '@old' }) + t.txt(820, 288, 'the new state, whole', { on: 4, wait: '@swaps' }) + t.ar('M582,223 H686', [698, 223], { on: 4, wait: '@swaps' }) + t.txt(640, 200, 'swap', { on: 4, wait: '@swaps' }, BM);
    s += t.sheet(96, 360, 1088, 238, { on: 0, now: ['5@swap'] }, '#F6F8FC') + [['1', 'Write the new file', 'the old one stays', 3, '@writes', '3@writes'], ['2', 'Swap it in', 'fully, or not at all', 4, '@swaps', '4@swaps']].map(function (q, i) { var y = 416 + i * 74; return part('<circle cx="146" cy="' + y + '" r="24" fill="#DCE5F4"/>' + text(146, y + 9, q[0], BM), F0) + part('<rect class="hl" x="182" y="' + (y - 26) + '" width="560" height="52" rx="8"/>' + text(196, y + 8, q[1], B), KP({ on: 0, now: [q[5]] })) + t.txt(440, y + 8, q[2], { on: q[3], wait: q[4] }); }).join('') + CODE(196, 562, 'new.replace(STATES / f"{state[\'case\']}.json")', { on: 4, wait: '@swaps' }) + t.tag('One whole file, always', 960, 478, { on: 5, now: ['5@whole'], wait: '@whole' }) + t.tag('A broken save', 960, 414, { on: 2, off: '5@whole', now: ['2@nobody'], wait: '@nobody' });
    return { s: s };
  };

  // step 11: every run finishes
  S[11] = function () {
    var s = '', X = 330;
    s += t.fig(t.MIA, 200, 450, 2.4, { on: 0, now: ['1@mia', '4@she'] }, {}) + t.tag('Mia', 200, 520, { on: 0, now: ['1@mia', '4@she'] });
    s += t.sheet(X, 112, 854, 262, { on: 0, now: ['1@cases'] }) + t.txt(X + 26, 154, 'The same 12 cases, 3 runs each', F0, B) + t.runs(X + 26, 190, function (i) { return [CB, { on: 2, wait: L(2, '@every') + i * 45 }]; }) + t.txt(X + 740, 262, '36', { on: 2, wait: '@finishes' }, HUGE) + t.txt(X + 740, 304, 'finish', { on: 2, wait: '@finishes' }, M);
    s += [['Stopped before', '14', '1', F0, '2@circle'], ['Stopped now', '0', '2', { on: 2, wait: '@gone' }, '3@numbers'], ['Wrong before', '15', '3', { on: 5, wait: '@fifteen' }, '5@fifteen'], ['Wrong now', '?', '4', { on: 7, wait: '@many' }, '7@many']].map(function (q, i) { var x = X + i * 218; return t.sheet(x, 408, 200, 186, { on: 0, now: [q[4]] }, i % 2 ? '#FFFFFF' : '#F6F8FC') + t.txt(x + 100, 452, q[0], F0, M) + t.txt(x + 100, 532, q[1], q[3], HUGE); }).join('');
    s += t.tag('Make a guess', X + 754, 522, { on: 6, off: 7, now: ['6@guess'], wait: '@guess' });
    return { s: s };
  };

  // step 12: before and after
  S[12] = function () {
    var s = '', x0 = 300, u = 23.4, seg = function (y, a, n, c, name, o, dark) { return part('<rect class="hl" x="' + (x0 + a * u - 3) + '" y="' + (y - 5) + '" width="' + (n * u + 2) + '" height="100" rx="9"/><rect x="' + (x0 + a * u + 1) + '" y="' + y + '" width="' + (n * u - 4) + '" height="90" rx="7" fill="' + c + '"/><g>' + text(x0 + (a + n / 2) * u, y + 56, String(n), { a: 'middle', s: 'font-size:30px;font-weight:650;fill:#fff' }) + '</g>', KP(o)) + t.txt(x0 + (a + n / 2) * u, y + 122, name, o, M); };
    s += t.sheet(96, 112, 1088, 382, { on: 0 }) + t.txt(120, 154, '36 runs of the same cases', F0, B) + t.txt(120, 246, 'Before', F0, B) + t.txt(120, 406, 'In the harness', F0, B);
    s += seg(196, 0, 7, GREEN, 'solved', { on: 0, now: ['2@more'] }) + seg(196, 7, 15, RED, 'wrong', { on: 0 }) + seg(196, 22, 14, NAVY, 'stopped', { on: 0, now: ['3@fourteen'] });
    s += seg(356, 9, 27, RED, 'wrong', { on: 1, now: ['1@wrong', '4@wrong'], wait: '@twenty' }) + seg(356, 0, 9, GREEN, 'solved', { on: 2, now: ['2@nine'], wait: '@nine' });
    s += [['Solved', '7 to 9', 2, '@two', '2@two'], ['Stopped', '14 to 0', 3, '@finish', '3@stopped'], ['Wrong', '15 to 27', 4, '@most', '4@wrong']].map(function (q, i) { var x = 96 + i * 372; return t.sheet(x, 522, 344, 76, { on: 0, now: [q[4]] }, '#F6F8FC') + t.txt(x + 26, 568, q[0], F0, B) + t.txt(x + 318, 570, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: 'font-size:28px;font-weight:650' }); }).join('');
    return { s: s };
  };

  // step 13: the kitchen, with no taste
  S[13] = function () {
    var z = 1.24, X = 724, W = 460, s = t.kit(376, 392, z, { cook: ['1@kitchen'], timer: ['2@time'] });
    s += [0, 1].map(function (i) { var q = t.at(8 + i * 18, -18, 31); return part(draw('CreamSoup', q[0], q[1], z * 1.05), { on: 0, now: ['2@plate', '4@soups'] }); }).join('') + t.pic('KitchenTable', t.at(32, -50)[0], t.at(32, -50)[1], z * .9, F0) + [0, 1, 2].map(function (i) { var q = t.at(10 + i * 21, -50, 27); return part(draw('CreamSoup', q[0], q[1], z), KP({ on: 2, wait: L(2, '@leaves') + i * 350 })); }).join('') + t.tag('Cook', 150, 586, { on: 0, now: ['1@kitchen'] });
    s += t.paper(X, 112, W, 250, 'The evening', OL, { on: 0, now: [] }) + t.txt(X + 26, 226, 'On time', F0, B) + t.ok(X + W - 50, 218, { on: 2, wait: '@time' }) + t.txt(X + 26, 276, 'Tidy', F0, B) + t.ok(X + W - 50, 268, { on: 2, wait: L(2, '@time', 400) }) + t.txt(X + 26, 326, 'Somebody tastes the food', F0, B) + t.no(X + W - 50, 318, { on: 3, wait: '@nobody' });
    s += t.sheet(X, 398, W, 184, { on: 0, now: ['3@food', '4@salty'] }, '#F6F8FC') + part(draw('CreamSoup', X + 100, 504, 3.6), F0) + part(draw('Salt', X + 200, 516, 3.2), { on: 0, now: ['4@salty'] }) + t.tag('Too much salt', X + 340, 490, { on: 4, now: ['4@salty'], wait: '@salty' });
    return { s: s };
  };

  // step 14: who gets the run
  S[14] = function () {
    var s = '', col = function (x, h, c, who, name, on, w, now, a, end, good) { return t.paper(x, 112, 530, 290, h, c, { on: 0, now: now }) + part('<rect x="' + (x + 20) + '" y="224" width="196" height="96" rx="10" fill="#F6F8FC" stroke="' + c + '" stroke-width="2"/>' + text(x + 118, 280, a, BM), F0) + t.ar('M' + (x + 230) + ',272 H' + (x + 330), [x + 342, 272], { on: on, wait: w }) + t.fig(who, x + 420, 342, 1.75, { on: 0, now: now }, { flip: 1 }) + t.txt(x + 420, 384, name, F0, BM) + t.tag(end, x + 118, 362, { on: 3, now: ['3@safer'], wait: good ? '@stop' : '@answer' }); };
    s += col(96, 'A run stops', NAVY, t.F1, 'A person checks', 1, '@person', ['1@person'], 'No answer', 'Safe', 1) + col(654, 'A run finishes wrong', RED, t.F2, 'The customer', 2, '@customer', ['2@customer'], 'Wrong answer', 'Not safe', 0);
    s += t.sheet(96, 436, 720, 162, { on: 0, now: ['4@harness'] }) + t.txt(120, 478, 'The harness gives', F0, B) + [['Limits', '@limits', 146], ['A clean end', '@clean', 330], ['A saved state', '@saved', 562]].map(function (q) { return t.ok(q[2], 536, { on: 4, wait: q[1] }) + t.txt(q[2] + 26, 544, q[0], { on: 4, wait: q[1] }); }).join('');
    s += t.sheet(846, 436, 338, 162, { on: 0, now: ['5@know'] }, '#F8ECE8') + t.txt(870, 478, 'It does not give', F0, B) + t.no(890, 536, { on: 5, wait: '@right' }) + t.txt(916, 544, 'the right answer', { on: 5, wait: '@right' });
    return { s: s };
  };

  // step 15: the list, and the open line
  S[15] = function () {
    var s = '', X = 330, W = 470, Z = 830, R = [['Limits for each run', 1, '@limits', 1], ['A stop for repeats', 1, '@repeats', 1], ['A saved state', 1, '@saved', 1], ['A check of each answer', 3, '@thing', 0]];
    s += t.fig(t.MIA, 200, 450, 2.4, { on: 0, now: ['3@mia'] }, {}) + t.tag('Mia', 200, 520, { on: 0, now: ['3@mia'] });
    s += t.paper(X, 112, W, 350, 'The harness', TEAL, { on: 0, now: ['1@harness'] }) + R.map(function (q, i) { var y = 222 + i * 62; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="50" rx="8"/><circle cx="' + (X + 44) + '" cy="' + (y - 8) + '" r="15" fill="#fff" stroke="' + (q[3] ? GREEN : RED) + '" stroke-width="2"/>' + text(X + 76, y, q[0], q[3] ? {} : B), KP({ on: q[3] ? 0 : 3, now: q[3] ? [q[1] + q[2]] : ['4@check'], wait: q[3] ? 0 : q[2] })) + (q[3] ? part(k.tick(X + 44, y - 8), KP({ on: 1, wait: q[2] })) : ''); }).join('');
    s += t.sheet(Z, 112, 354, 350, { on: 0, now: ['2@count'] }, '#F6F8FC') + t.txt(Z + 24, 154, 'Count them again', F0, B) + [['Solved', '9', GREEN, '@solved'], ['Wrong', '27', RED, '@wrong'], ['Stopped', '0', NAVY, '@stopped']].map(function (q, i) { var y = 232 + i * 76; return part('<circle cx="' + (Z + 38) + '" cy="' + (y - 8) + '" r="10" fill="' + q[2] + '"/>' + text(Z + 64, y, q[0]), F0) + t.txt(Z + 326, y + 4, q[1], { on: 2, wait: q[3] }, { a: 'end', s: 'font-size:34px;font-weight:650' }); }).join('');
    s += part('<rect class="sheet" x="' + X + '" y="500" width="854" height="94" rx="10" style="fill:#F6F8FC"/>' + text(X + 120, 556, 'The answer', BM) + text(X + 730, 556, 'The customer', BM) + '<rect x="' + (X + 330) + '" y="518" width="190" height="58" rx="9" fill="#fff" stroke="' + RED + '" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 0, off: 5 })) + t.ar('M' + (X + 200) + ',548 H' + (X + 306), [X + 318, 548], { on: 0, off: 5 }) + t.ar('M' + (X + 532) + ',548 H' + (X + 632), [X + 644, 548], { on: 0, off: 5 }) + t.txt(X + 425, 556, 'A check', { on: 4, off: 5, wait: '@check' }, BM);
    s += t.card(X, 500, 854, ['Now: open the page', 'End a run in the middle, and start it again with --resume.'], { on: 5, now: ['5@page', '5@end'], wait: '@open' }, NAVY);
    return { s: s };
  };
})();

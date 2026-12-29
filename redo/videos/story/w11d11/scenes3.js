/* Steps 8 to 10 and 13: the way of a fact through three window layers, how much of it arrives, what a lost first token does, and the memory of the thick book. Numbers: labs/w11/window_memory.py */
(function () {
  var k = KIT, S = k.S, w = k.z, e = k.dw, C = k.nums.C, part = k.part, text = k.text, KP = k.work.KP, B = k.work.B, L = e.L, bold = 'font-weight:650', KC = { a: 'middle', c: 'k' };
  var q = function (on, wt, now, off) { return { on: on, off: off || 0, wait: wt, now: now || [] }; };
  // the grid of steps 8 and 9: twelve tokens of the text at the bottom, three window layers over them. cx(i): token i (1 to 12); Y[0] = the text, Y[1] to Y[3] = the layers
  var cx = function (i) { return 228 + (i - 1) * 55; }, Y = [482, 388, 294, 200], W = 47, H = 46;
  var node = function (l, i, o, c, t, op) { return part('<rect class="hl" x="' + (cx(i) - 30) + '" y="' + (Y[l] - 29) + '" width="60" height="58" rx="13"/><rect x="' + (cx(i) - W / 2) + '" y="' + (Y[l] - H / 2) + '" width="' + W + '" height="' + H + '" rx="9" fill="' + (c || '#EEF0F4') + '"' + (op ? ' fill-opacity="' + op + '"' : '') + '/>' + text(cx(i), Y[l] + 8.2, t || i, { a: 'middle', s: c && !op ? bold + ';fill:#fff' : c ? bold : 'fill:#5E6B85' }), KP(o)); };
  var line = function (l, a, b, o, c, wd, dash) { return part('<path d="M' + cx(a) + ',' + (Y[l - 1] - H / 2 - 2) + ' L' + cx(b) + ',' + (Y[l] + H / 2 + 2) + '" stroke="' + (c || '#A9B4C8') + '" stroke-width="' + (wd || 2.4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="6 6"' : '') + ' fill="none"/>', KP(o)); };
  // under: the times at which the coloured field takes the place of a pale one, 0 = from the start
  var base = function (o, rows, under) { var s = e.sheet(96, 110, 782, 404, { on: 0 }), l, i; for (l = 0; l < 4; l++) { s += e.tx(116, Y[l], l ? 'Layer ' + l : 'Text', l ? rows(l) : { on: 0 }, B); for (i = 1; i <= 12; i++) { var u = under[l + ',' + i]; if (u !== 0) s += node(l, i, Object.assign({}, l ? rows(l) : { on: 0 }, u ? { off: u } : {})); } } return s; };
  var RULE = C.blue;

  // step 8: the way back, three tokens in each layer
  S[8] = function () {
    var s = base(0, function (l) { return q(1, L(1, '@model') + (l - 1) * 200); }, { '1,6': '4@part', '2,9': '5@six', '3,12': '5@nine#2' }), i;
    s += w.duo(900, 110, 284, 'A trace arrives', 'Sometimes', q(1, '@trace', ['1@trace']), RULE, q(1, '@sometimes')) + w.duo(900, 224, 284, 'Each layer', 'reaches further back', q(2, '@each', ['2@reaches']), C.navy, q(2, '@reaches'));
    s += node(0, 3, q(3, '@rule', ['3@rule', '4@three', '6@three#2']), RULE) + node(0, 12, q(3, '@question', ['3@question']), C.navy) + e.tx(cx(3), 536, 'the rule: no dogs', q(3, '@rule'), { a: 'middle', s: bold }) + e.tx(cx(12) + 26, 536, 'the question', q(3, '@question'), { a: 'end', s: bold });
    for (i = 3; i <= 6; i++) s += line(1, i, 6, q(4, L(4, '@three') + (i - 3) * 260), i === 3 ? RULE : 0, i === 3 ? 5 : 2.4);
    s += node(1, 6, q(4, '@part', ['4@part', '5@six']), RULE, 6, .6);
    for (i = 6; i <= 9; i++) s += line(2, i, 9, q(5, L(5, '@reads') + (i - 6) * 120), i === 6 ? RULE : 0, i === 6 ? 5 : 2.4);
    s += node(2, 9, q(5, '@six', ['5@nine#2']), RULE, 9, .36);
    for (i = 9; i <= 12; i++) s += line(3, i, 12, q(5, L(5, '@reads#2') + (i - 9) * 120), i === 9 ? RULE : 0, i === 9 ? 5 : 2.4);
    s += node(3, 12, q(5, '@nine#2', ['6@something', '6@twelve']), RULE, 12, .2);
    s += w.duo(900, 338, 284, 'After 3 layers', 'a trace is in token 12', q(6, '@after', ['6@twelve']), RULE, q(6, '@something'));
    [[3, 6, 0], [6, 9, 1], [9, 12, 2]].forEach(function (r, j) { var y = Y[r[2]] - 48; s += part('<rect class="own" x="' + ((cx(r[0]) + cx(r[1])) / 2 - 104) + '" y="' + (y - 15) + '" width="70" height="30" rx="9" fill="#1E3566"/><text x="' + ((cx(r[0]) + cx(r[1])) / 2 - 69) + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;' + bold + ';fill:#fff">− 3</text>', KP(q(7, L(7, '@three') + j * 260))); });
    s += w.duo(900, 452, 284, 'Many layers', 'could reach the start', q(8, '@many', ['8@start']), C.teal, q(8, '@reach'));
    s += e.duo(96, 556, 782, 'A window of four: itself and the three before it', 'So each layer goes three tokens further back', q(3, '@four'), C.navy, q(7, '@three')) + e.tx(118, 615, 'Token 6 reads three, four, five and six', q(4, '@three', [], '7@three'), { c: 'k' });
    return { s: s, dy: 0 };
  };

  // step 9: the same way with shares
  S[9] = function () {
    var s = base(0, function () { return { on: 0 }; }, { '1,6': 0, '2,9': 0, '3,12': 0 }), i, way = function (now) { return { on: 0, now: now || [] }; };
    s += node(0, 3, way(['1@rule', '9@three']), RULE) + node(0, 12, way(), C.navy) + e.tx(cx(3), 536, 'the rule: no dogs', { on: 0 }, { a: 'middle', s: bold });
    for (i = 4; i <= 6; i++) s += line(1, i, 6, way()); for (i = 7; i <= 9; i++) s += line(2, i, 9, way()); for (i = 10; i <= 12; i++) s += line(3, i, 12, way());
    s += line(1, 3, 6, way(), RULE, 5) + line(2, 6, 9, way(), RULE, 5) + line(3, 9, 12, way(), RULE, 5) + node(1, 6, way(['3@six', '4@six']), RULE, 6, .6) + node(2, 9, way(['4@nine', '5@quarter']), RULE, 9, .36) + node(3, 12, way(['5@twelve']), RULE, 12, .2);
    // the share of token three at each layer, left above its node
    [[1, 6, '25%', q(3, '@twenty', ['3@quarter']), '3@twenty', []], [2, 9, '6.25%', q(4, '@six#3', ['4@six#3']), '4@six#3', []], [3, 12, '1.6%', q(6, '@two', ['6@two']), '6@two', ['5@left']]].forEach(function (r) { var x = cx(r[1]) - 66, y = Y[r[0]] - 45; s += e.ask(x, y, q(1, '@much', r[5], r[4]), 86, 36) + e.at(x, y, r[2], RULE, r[3], 86, 36); });
    s += e.tx(900, 128, 'How much of the rule?', { on: 0, now: ['1@much'] }, B) + e.sheet(900, 152, 284, 340, { on: 0 }) + e.tx(920, 184, 'Four equal shares', q(2, '@same'), B);
    for (i = 0; i < 4; i++) s += e.at(954 + i * 58, 226, '¼', i ? 0 : RULE, q(2, L(2, '@four') + i * 130, i ? [] : ['3@one']), 50, 42);
    s += e.rule(920, 260, 244, q(1, '@much')) + [['Token 6', '= 25%', 3, '@twenty', 284], ['Token 9', '¼ × 25% = 6.25%', 4, '@six#3', 336], ['Token 12', '¼ × 6.25% = 1.6%', 6, '@two', 396]].map(function (r, j) { return e.tx(920, r[4], r[0], q(1, L(1, '@much') + j * 150), B) + e.tx(1164, r[4], '?', q(1, L(1, '@much') + j * 150, [], r[2] + r[3]), { a: 'end' }) + e.tx(1164, r[4] + (j ? 26 : 0), (j ? '' : '¼ ') + r[1], q(r[2], r[3]), { a: 'end' }); }).join('') + e.tx(920, 462, 'Other words: 98.4%', q(6, '@rest'));
    s += part('<path d="M' + (cx(3) + 14) + ',' + (Y[0] - 26) + ' C' + (cx(3) + 90) + ',' + (Y[0] - 62) + ' ' + (cx(12) - 120) + ',' + (Y[1] + 60) + ' ' + (cx(12) - 12) + ',' + (Y[1] + 28) + '" stroke="#3F8F5F" stroke-width="6" stroke-linecap="round" fill="none"/>', Object.assign({ cls: 'draw keep' }, q(9, '@directly'))) + node(1, 12, q(9, '@directly', ['9@one']), C.green);
    // why the shares are multiplied: only a part of what a token takes is the rule
    s += e.duo(96, 556, 532, 'Only 25% of token 6 is the rule', 'Token 9 takes ¼ of it: ¼ × 25%', q(4, '@only', ['4@only'], 7), RULE, q(4, '@quarter#3', [], 7)) + e.duo(652, 556, 532, 'Only 6.25% of token 9 is the rule', 'Token 12 takes ¼ of it: ¼ × 6.25%', q(5, '@takes', ['5@quarter'], 7), RULE, q(5, '@quarter', [], 7));
    s += e.duo(96, 556, 532, 'A summary of a summary', 'Small details get lost', q(7, '@detail', ['7@weaker', '8@summary']), C.clay, q(8, '@lost')) + e.duo(652, 556, 532, 'A global layer', 'Token 12 reads token 3 in one step', q(9, '@global', ['9@one']), C.green, q(9, '@reads')) + w.note(1184, 512, 'Our example: equal shares', q(2, '@same'), 'end');
    return { s: s, dy: 0 };
  };

  // step 10: five shares with the first token, four without it
  S[10] = function () {
    var s = '', X = function (i) { return 430 + i * 156; }, XB = 344, z = 780, i, y1 = [210, 268], y2 = [446, 498];
    var bar = function (y, L0, o) { var p = XB, t = ''; L0.forEach(function (v, j) { t += part('<rect x="' + (p + 1.5) + '" y="' + (y - 17) + '" width="' + (v * z / 100 - 3) + '" height="34" rx="6" fill="' + (j || L0.length < 5 ? C.violet : C.blue) + '"/>', KP(o(j))); p += v * z / 100; }); return t; };
    s += e.sheet(96, 108, 1088, 252, { on: 0 }) + e.tx(120, 144, 'Token', { on: 0 }, B) + [0, 1, 2, 3, 4].map(function (_, j) { return e.at(X(j), 144, 'token ' + (j + 1), j ? 0 : C.blue, { on: 0, now: j ? [] : ['1@first', '4@first'] }, 120, 44); }).join('');
    s += e.tx(120, y1[0], 'Score', q(4, '@score'), B) + e.tx(120, y1[1], 'Share', q(2, '@shares'), B);
    for (i = 0; i < 5; i++) s += e.at(X(i), y1[0], i ? 0 : 3, i ? 0 : C.blue, q(4, i ? L(4, '@zero') - 300 + i * 100 : '@three', i ? ['4@zero'] : ['4@three']), 90, 44) + e.ask(X(i), y1[1], q(2, L(2, '@shares') + i * 80, ['3@shares'], i ? '5@four' : '5@eighty'), 90, 44) + e.at(X(i), y1[1], i ? '4%' : '83%', i ? C.violet : C.blue, q(5, i ? L(5, '@four') + i * 60 : '@eighty', i ? ['5@four'] : ['5@eighty']), 90, 44);
    s += e.tx(120, 326, 'Together: 100%', q(2, '@hundred', ['2@hundred']), B) + part('<rect x="' + XB + '" y="309" width="' + z + '" height="34" rx="7" fill="#EEF0F4"/>', KP(q(2, '@always'))) + bar(326, [83.4, 4.15, 4.15, 4.15, 4.15], function (j) { return q(5, j ? L(5, '@four') + j * 60 : '@eighty'); });
    // before the window moves on: why the first token gets the rest
    s += e.duo(96, 384, 346, 'The first tokens', 'Models look at them often', q(1, '@often', ['1@often'], 6), C.blue, q(1, '@often', [], 6)) + e.duo(467, 384, 346, 'All shares together', 'Always 100%', q(2, '@together', ['2@together'], 6), C.violet, q(2, '@always', [], 6)) + e.duo(838, 384, 346, 'It needs almost nothing', 'Where do the shares go?', q(3, '@needs', ['3@needs'], 6), C.navy, q(3, '@where', [], 6));
    s += e.sheet(96, 488, 1088, 108, q(4, '@first', [], 6)) + e.tx(120, 518, 'The rest goes to the first token', q(4, '@first', [], 6), B) + e.tx(660, 518, 'e to the power 3 = 20.1, to the power 0 = 1', q(5, '@softmax', [], 6)) + e.tx(120, 566, 'With softmax: 20.1 + 1 + 1 + 1 + 1 = 24.1', q(5, '@softmax', [], 6)) + e.tx(660, 566, '20.1 ÷ 24.1 = 83%', q(5, '@eighty', ['5@eighty'], 6), B) + e.tx(930, 566, '1 ÷ 24.1 = 4%', q(5, '@four', [], 6), B);
    s += e.sheet(96, 378, 1088, 192, q(6, 0)) + e.tx(120, y2[0], 'Score', q(6, '@scores'), B) + e.tx(120, y2[1], 'Share', q(6, '@each'), B) + e.tx(120, 402, 'Token 1 drops out', q(6, '@drops', ['6@drops']), B) + part('<rect class="own" x="' + (X(0) - 45) + '" y="' + (y2[0] - 22) + '" width="90" height="96" rx="10" fill="#F6E3DD" stroke="#C0583F" stroke-width="2.4" stroke-dasharray="7 5"/>' + text(X(0), y2[0] + 37, 'gone', { a: 'middle', s: bold }), KP(q(6, '@drops')));
    for (i = 1; i < 5; i++) s += e.at(X(i), y2[0], 0, 0, q(6, L(6, '@equal') + i * 90, ['6@equal']), 90, 44) + e.ask(X(i), y2[1], q(6, L(6, '@each') + i * 60, ['6@each'], '7@twenty'), 90, 44) + e.at(X(i), y2[1], '25%', C.violet, q(7, L(7, '@twenty') + i * 60, ['7@twenty']), 90, 44);
    s += part('<rect x="' + XB + '" y="529" width="' + z + '" height="34" rx="7" fill="#EEF0F4"/>', KP(q(6, '@each'))) + bar(546, [25, 25, 25, 25], function (j) { return q(7, L(7, '@twenty') + j * 60); }) + e.tx(120, 554, 'Together: 100%', q(6, '@each'), B);
    s += e.tx(96, 603, '25 is 6 times as much as 4.15', q(7, '@six', ['7@six']), B) + e.tx(1184, 603, 'More of words that nobody needs', q(7, '@nobody'), { a: 'end' }) + w.note(1184, 639, 'Our example. Rounded: 83.4 + 4 × 4.15 = 100', q(5, '@four'), 'end');
    return { s: s, dy: 0 };
  };

  // step 13: the 34 layers in their order as columns; 512 MB is 170 units high, 4 MB is 1.3
  S[13] = function () {
    var s = '', X = function (i) { return 110 + i * 31.2; }, BY = 316, z = 170 / 512, g = function (i) { return (i + 1) % 6 === 0; }, i, y = function (r) { return 372 + r * 46; }, a = 0, b = 0;
    s += e.sheet(96, 138, 1088, 196, { on: 0 }) + e.tx(96, 114, 'A thick book: 131,072 tokens, 34 layers', { on: 0, off: 10, now: ['1@book'] }, B) + e.tx(1184, 114, 'one token in one layer: 4 KB', q(1, '@needs', ['1@four'], 10), { a: 'end', s: bold }) + part('<path d="M104,' + BY + ' H1176" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>', KP({ on: 0 }));
    for (i = 0; i < 34; i++) { s += part('<rect class="own" x="' + X(i) + '" y="' + (BY + 4) + '" width="25" height="7" rx="3" fill="' + (g(i) ? C.violet : '#7FA8E8') + '"/>', KP({ on: 0, now: [] }));
      s += g(i) ? part('<rect class="hl" x="' + (X(i) - 4) + '" y="' + (BY - 512 * z - 4) + '" width="33" height="' + (512 * z + 8) + '" rx="8"/><rect x="' + X(i) + '" y="' + (BY - 512 * z) + '" width="25" height="' + 512 * z + '" rx="5" fill="' + C.violet + '"/>', KP(a++ ? q(5, L(5, '@five') + a * 120, ['7@five']) : q(3, '@full', ['3@full', '4@five', '7@five']))) : part('<rect class="own" x="' + X(i) + '" y="' + (BY - 1.6) + '" width="25" height="1.6" fill="#2F62C0"/>', KP(b++ ? q(6, L(6, '@twenty') + b * 25) : q(2, '@keeps')));
      if (!g(i)) s += part('<rect class="own" x="' + (X(i) + 1) + '" y="' + (BY - 512 * z) + '" width="23" height="' + 512 * z + '" rx="5" fill="#F6E3DD" stroke="#C0583F" stroke-width="1.6" stroke-dasharray="5 4"/>', KP(q(8, L(8, '@all') + i * 20))); }
    s += e.tx(306, 288, 'A window layer is only a thin line: 4 MB', q(2, '@four', [], '5@five'), { c: 'k' });
    s += e.tx(306, 244, '2 lists (key, value) × 1,024 numbers × 2 bytes = 4 KB', q(1, '@four', [], '2@window'), { c: 'k' }) + e.tx(306, 244, '131,072 ÷ 1,024 = ?', q(3, '@divide', ['3@divide'], '3@hundred'), { c: 'k' }) + e.tx(306, 244, '131,072 ÷ 1,024 = 128 times as many tokens', q(3, '@hundred', ['3@hundred'], '5@five'), { c: 'k' });
    s += e.sheet(96, 346, 1088, 278, { on: 0 }) + [1, 2, 3, 4, 5].map(function (r) { return e.rule(116, 349 + r * 46, 1048, { on: 0 }); }).join('');
    var row = function (r, name, on, p, wp, m, wm, res, wr, unit, c, onr, ask, cm) { onr = onr || on; return e.tx(120, y(r), name, q(1, L(1, '@calculate') + r * 120), B) + e.at(560, y(r), p, c || 0, q(on, wp, [on + wp]), 172, 38) + e.sg(662, y(r), '×', q(on, wm)) + e.at(756, y(r), m, cm || 0, q(on, wm, [on + wm]), 130, 38) + e.sg(846, y(r), '=', q(on, wm)) + e.ask(940, y(r), q(1, L(1, '@calculate') + r * 120, [], onr + wr), 130, 38) + e.at(940, y(r), res, '#1E3566', q(onr, wr, [onr + wr]), 130, 38) + (unit ? e.tx(1022, y(r), unit, q(onr, wr), { c: 'k' }) : ''); };
    s += row(0, 'One window layer', 2, '1,024 tokens', '@thousand', '4 KB', '@tokens', '4 MB', '@four', '4,096 KB') + row(1, 'One global layer', 3, '128 times', '@hundred', '4 MB', '@eight', '512 MB', '@five', '', 0, 4) + row(2, 'Five global layers', 5, '5', '@five', '512 MB', '@global', '2,560 MB', '@two', '', C.violet) + row(3, '29 window layers', 6, '29', '@twenty', '4 MB', '@window', '116 MB', '@hundred', '', '#4B7BD0');
    s += e.tx(120, y(4), 'Together', q(1, L(1, '@calculate') + 480), B) + e.ask(940, y(4), q(1, L(1, '@calculate') + 480, [], '7@that'), 130, 38) + e.at(560, y(4), '2,560 MB', C.violet, q(7, 0), 172, 38) + e.sg(662, y(4), '+', q(7, 0)) + e.at(756, y(4), '116 MB', '#4B7BD0', q(7, 0), 130, 38) + e.sg(846, y(4), '=', q(7, 0)) + e.at(940, y(4), '2,676 MB', '#1E3566', q(7, '@that'), 130, 38) + e.sg(1028, y(4), '=', q(7, '@two')) + e.tx(1054, y(4), '2.6 GB', q(7, '@two', ['7@two']), B);
    s += row(5, 'All 34 layers global', 8, '34', '@thirty#2', '512 MB', '@five', '17,408 MB', '@seventeen', '', C.clay, 9) + e.sg(1028, y(5), '=', q(9, '@seventeen')) + e.tx(1054, y(5), '17 GB', q(9, '@seventeen', ['9@seventeen']), B);
    s += e.tx(96, 114, 'One more global layer: half a gigabyte more, for each user', q(10, 0, ['10@half']), B) + w.note(300, y(4) + 7, '1 GB = 1,024 MB', q(7, '@two'));
    return { s: s, dy: 0 };
  };
})();

/* Steps 9 to 17: wrong labels, the second box, the second example, how to pick, how many, the test, near examples */
(function () {
  var S = KIT.S, k = KIT, t = k.fs, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = k.keep;
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  // a label in two parts: navy in its own sentence, calm after it (one part that changes its colour can blink in the film)
  var two = function (h, b, w, n) { return part(h, { on: b, off: b + 1, now: [b + n], wait: w }) + part(h, { on: b + 1, wait: 0 }); };
  var RIGHT2 = [1, 2, 4, 5, 6, 8, 9, 11, 12, 15, 16, 17, 18, 21, 22, 23, 24, 25, 26, 27, 28, 30, 32, 34, 35, 36, 37, 38, 39, 41, 42, 44, 45, 46, 48, 49];

  // step 9: wrong labels in the examples
  S[9] = function () {
    var s = '', A = 92, B = 664, W = 520;
    s += t.paper(A, 108, W, 228, 'The example', GREEN, { on: 0, off: 2 }) + part(text(A + 28, 206, 'Mia has a cold and stays at home') + text(A + 28, 238, 'on Friday. Can you call me?'), KP({ on: 0, off: 2 })) + t.lab(A + 28, 290, ['Mia', 'absent', 'call back'], { on: 0, off: 2, now: ['1@answers'] }) + part(label(0, 290, 'Must the answer be right?', null, { left: B }), { on: 1, off: 2, now: ['1@answers'], wait: '@answers' });
    s += t.card(A, 112, W, ['Study from 2022, by Min and colleagues', 'Random labels in the examples'], { on: 2, now: ['2@random'], wait: '@researchers' }, { c: '#84749B', head: 1 });
    s += t.put(B, 142, 'Accuracy', { on: 3, wait: '@accuracy' }, t.B) + t.wire('M' + (B + 116) + ',122 V152', [B + 116, 166], { on: 3, wait: '@down' }, BAD, { a: 90 }) + t.put(B + 142, 142, 'only a little lower', { on: 3, wait: '@little' });
    [['Task', '@task'], ['Form', '@form']].forEach(function (q, i) { s += part(label(0, 186, q[0], null, { left: B + 236 + i * 92 }), { on: 4, now: ['4' + q[1]], wait: q[1] }); });
    s += t.put(B, 194, 'An example shows:', { on: 4, wait: '@examples' });
    // our own test
    s += t.paper(A, 252, W, 248, 'Our test: two wrong labels', BAD, { on: 5, now: ['5@examples'], wait: '@we' }) + t.put(A + 26, 350, 'Mia: a cold', { on: 5, wait: '@examples' }) + t.lab(A + 204, 342, ['Mia', 'money', 'call back'], { on: 5, wait: '@wrong' }, { bad: 1 });
    s += t.put(A + 26, 408, 'Lea: a phone', { on: 5, wait: '@examples' }) + t.lab(A + 204, 400, ['Lea', 'absent'], { on: 5, wait: '@wrong' }, { bad: 1 }) + t.note(A + 26, 472, t.REAL, { on: 5, wait: '@wrong' });
    s += t.fifty(B, 252, function () { return 'blue'; }, { on: 5, wait: '@fifty' }, 24, 31) + two(label(0, 274, '50 of 50: form', null, { left: B + 322 }), 5, '@kept', '@form');
    s += t.put(B, 442, 'Max paid the camp fee in cash.', { on: 6, wait: '@max' }) + t.lab(B, 478, ['Max', 'absent'], { on: 6, now: ['6@absent'], wait: '@one' }, { bad: 1 }) + part(label(0, 478, 'Wrong', null, { left: B + 206 }), { on: 6, now: ['6@risk'], wait: '@one' });
    s += t.card(A, 530, W, ['Study from 2021, by Zhao and colleagues', 'The most frequent label pulls'], { on: 7, now: ['7@study'], wait: '@study' }, { c: '#84749B', head: 1 });
    ['A', 'A', 'A', 'B'].forEach(function (q, i) { s += part('<rect x="' + (B + i * 56) + '" y="552" width="46" height="46" rx="9" fill="' + (q === 'A' ? '#DCE5F4' : '#F1F3F7') + '" stroke="' + (q === 'A' ? '#8DA3C4' : '#C3CAD8') + '" stroke-width="1.5"/>' + text(B + 23 + i * 56, 583, q, { a: 'middle', s: t.bold }), KP({ on: 7, wait: L(7, '@label') + i * 100 })); });
    s += t.wire('M' + (B + 232) + ',575 H' + (B + 278), [B + 292, 575], { on: 7, wait: '@most' }) + part(label(0, 575, 'More often A', null, { left: B + 306 }), { on: 7, now: ['7@often'], wait: '@often' });
    return { s: s };
  };

  // step 10: a second, different box
  S[10] = function () {
    var s = '', X = [800, 1060], cols = [810, 960, 1100];
    s += t.room({ on: 0 }) + part(k.draw('WallSheet', t.R.x, t.R.y, t.R.f), KP({ on: 0 }));
    s += t.who('Jack', -58, 22, { on: 0, now: ['1@jack', '2@he'] }, {}) + t.who('H1', 6, 22, { on: 0, now: ['4@helpers', '6@they'] }, {}) + t.who('H2', 56, 22, { on: 0, now: ['4@helpers', '6@they'] }, { flip: 1 });
    s += t.table({ on: 0 }) + t.onTable(-50, { on: 0, now: ['2@first'] }, { who: [2, 2], toy: 1 }) + t.onTable(-2, { on: 2, now: ['2@second'], wait: '@second' }, { who: [2, 0] }) + t.food({ on: 0, off: '6@next' }) + t.onTable(46, { on: 6, now: ['6@next'], wait: '@next' }, { who: [1, 0] });
    s += part(label(0, 616, 'Jack', null, { left: 200 }), { on: 0, now: ['1@jack', '2@he'] }) + part(label(0, 616, 'Helpers', null, { left: 420 }), { on: 0, now: ['4@helpers', '6@they'] });
    s += t.box(X[0], 250, 1.85, { on: 1, now: ['1@bears', '5@children'], wait: 0 }, { who: [2, 2], toy: 1 }) + part(k.halo(X[1], 250, 94, 50), { on: 2, now: ['3@box'], cls: 'keep', wait: '@second' }) + t.box(X[1], 250, 1.85, { on: 2, cls: 'keep', wait: '@second' }, { who: [2, 0] });
    s += two(label(X[1], 354, 'Two adults: no bear'), 3, '@adults', '@bear') + part(label(X[0], 354, 'Two children'), { on: 5, now: ['5@children'], wait: '@children' });
    s += part('<rect class="sheet" x="690" y="396" width="494" height="190" rx="12"/>', KP({ on: 4, wait: '@compare' }));
    [['Cans, bread', '@cans', 1], ['Card', '@card', 1]].forEach(function (q, i) { var y = 432 + i * 54; s += part(t.hl(702, y - 24, 470, 48) + text(716, y + 8, q[0]) + k.tick(920, y) + k.tick(1086, y), KP({ on: 4, now: ['4' + q[1]], wait: q[1] })); });
    s += part(t.hl(702, 516, 470, 48) + text(716, 548, 'Bear', t.B) + k.tick(920, 540) + k.xmark(1086, 540), KP({ on: 5, now: ['5@bear'], wait: '@bear' }));
    s += part(label(937, 620, 'First the card, then the bear'), { on: 6, now: ['6@first'], wait: '@first' });
    return { s: s };
  };

  // step 11: a second, different example
  S[11] = function () {
    var s = '', A = 92, B = 664, W = 500, i, CB = [1, 2, 6, 10, 11];
    s += t.paper(A, 108, W, 194, 'Example 1', GREEN, { on: 0 }) + part(text(A + 28, 204, 'Mia has a cold and stays at home') + text(A + 28, 234, 'on Friday. Can you call me?'), KP({ on: 0 })) + t.lab(A + 28, 272, ['Mia', 'absent', 'call back'], { on: 0 });
    s += t.paper(A, 334, W, 194, 'Example 2', GREEN, { on: 1, now: ['1@second'], wait: '@second' }) + part(text(A + 28, 430, 'Our new phone number is 555 0142.') + text(A + 28, 460, 'Best, the father of Lea.'), KP({ on: 1, wait: '@parent' })) + t.lab(A + 28, 498, ['Lea', 'contact'], { on: 2, now: ['2@label'], wait: '@label' });
    s += t.put(B, 132, 'One example', { on: 3, wait: '@one' }, t.B) + t.fifty(B, 148, function (j) { return j === 45 ? 'ok' : 'off'; }, { on: 3, wait: '@one' }, 22, 28) + part(label(0, 168, '1 of 50 right', null, { left: B + 300 }), { on: 3, now: ['3@right'], wait: '@right' });
    s += t.put(B, 324, 'Two examples', { on: 4, wait: '@two' }, t.B) + t.fifty(B, 340, function (j) { return RIGHT2.indexOf(j) >= 0 ? 'ok' : 'off'; }, { on: 4, wait: '@two' }, 22, 28) + part(label(0, 360, '36 of 50 right', null, { left: B + 300 }), { on: 4, now: ['4@right'], wait: '@thirty' });
    s += t.note(B + 300, 226, 'Right: name, subject,', { on: 3, wait: '@name' }) + t.note(B + 300, 252, 'nothing more', { on: 3, wait: '@nothing' });
    s += t.put(B, 516, 'New messages that ask for a call', { on: 5, wait: '@messages' }, t.B);
    for (i = 0; i < 15; i++) s += part(k.cell(B + 12 + i * 29, 546, 'off', 24), KP({ on: 5, wait: L(5, '@messages') + i * 30 }));
    s += CB.map(function (_, j) { return part(k.cell(B + 12 + j * 29, 546, 'ok', 24), KP({ on: 6, wait: L(6, '@five') + j * 60 })); }).join('') + part(label(0, 598, '5 of 15: call back', null, { left: B }), { on: 6, now: ['6@call'], wait: '@five' });
    s += part(label(0, 582, 'Better, not enough', null, { left: A }), { on: 7, now: ['7@enough'], wait: '@better' }) + t.note(A, 636, t.REAL, { on: 3, wait: '@one' });
    return { s: s };
  };

  // step 12: how to pick
  S[12] = function () {
    var s = '', X = 92, G = 86, R = 640, rows = [['Like your real messages', '2', '@real'], ['A case that went wrong', '3', '@wrong'], ['Different examples', '4', '@different'], ['A balance of the labels', '5', '@balance'], ['One case for “other”', '6', '@other'], ['Exactly one form', '7', '@same']];
    
    rows.forEach(function (q, i) { var y = 138 + i * G, b = +q[1], o = { on: b, now: [b + q[2]], wait: q[2] }; if (i === 5) o = { on: 7, now: ['7@form'], wait: '@same' }; if (i === 4) o = { on: 6, now: ['6@nowhere'], wait: '@fits' };
      s += part('<rect class="sheet" x="' + X + '" y="' + (y - 28) + '" width="1092" height="56" rx="10"/><circle cx="' + (X + 34) + '" cy="' + y + '" r="16" fill="#EDF1F8"/>' + text(X + 34, y + 8, String(i + 1), { a: 'middle', s: t.bold }), KP({ on: 0 })) + part(t.hl(X + 60, y - 25, 1028, 50) + text(X + 70, y + 8, q[0], t.B), KP(o)); });
    var o = function (b, w) { return { on: b, wait: w }; }, y = function (i) { return 138 + i * G; };
    s += t.put(R - 80, y(0) + 8, 'Mia has a cold and stays at home …', o(2, '@fake')) ;
    s += t.lab(R - 80, y(1), ['Omar', 'absent', 'no follow-up needed'], o(3, '@cases'), { bad: 2 });
    s += part(k.draw('FoodBox', R - 40, y(2) + 13, .72, { who: [2, 2], toy: 1, flat: 1 }) + k.draw('FoodBox', R + 60, y(2) + 13, .72, { who: [2, 0], flat: 1 }), KP(o(4, '@accident')));
    ['A', 'A', 'B', 'B'].forEach(function (q, i) { s += part('<rect x="' + (R - 80 + i * 48) + '" y="' + (y(3) - 19) + '" width="40" height="38" rx="8" fill="' + (q === 'A' ? '#DCE5F4' : '#E6EFE6') + '" stroke="' + (q === 'A' ? '#8DA3C4' : GREEN) + '" stroke-width="1.5"/>' + text(R - 60 + i * 48, y(3) + 8, q, { a: 'middle' }), KP(o(5, '@kind'))); });
    s += t.put(R - 80, y(4) + 8, 'Which bus goes there?', o(6, '@message')) + t.lab(R + 200, y(4), ['no name', 'other'], o(6, '@other'));
    s += t.lab(R - 80, y(5), ['Lea', 'contact'], o(7, '@form')) + t.lab(R + 106, y(5), ['Eli', 'payment'], o(7, '@form'));
    return { s: s };
  };

  // step 13: the experts do not agree
  S[13] = function () {
    var s = '', X = 92, W = 1092, xs = [120, 400, 800], Y = 172, G = 90, i;
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="426" rx="12"/><path class="rule" d="M' + X + ',166 H' + (X + W) + '"/>' + text(xs[0], 146, 'Who', t.B) + text(xs[1], 146, 'Number of examples', t.B) + text(xs[2], 146, 'Tested or used with', t.B), KP({ on: 0 }));
    var row = function (i, who, n, m, b, w, w2) { var y = Y + G * (i + .5), g = part(t.hl(X + 10, y - 38, W - 20, 76) + text(xs[0], y + 8, who, t.B), KP({ on: b, now: [b + w], wait: w })), j; for (j = 0; j < n; j++) g += part(k.cell(xs[1] + 12 + j * 27, y, j < 3 || n > 5 ? 'blue' : 'off', 22), KP({ on: b, wait: L(b, w2) + j * 40 })); return g + part(text(n > 5 ? xs[1] + 334 : n ? xs[1] + 150 : xs[1], y + 8, ['0, try this first', '0, examples made it worse', '3 to 5', '12 or more'][i === 0 ? 2 : i === 1 ? 3 : i - 2]), KP({ on: b, wait: w2 })) + (m ? part(text(n > 5 ? 960 : xs[2], y + 8, m), KP({ on: b, wait: w2 })) : ''); };
    s += row(0, 'Anthropic', 5, 'Claude models', 2, '@anthropic', '@three') + row(1, 'Eugene Yan', 12, '', 3, '@eugene', '@twelve') + row(2, 'OpenAI', 0, 'reasoning models', 4, '@openai', '@none') + row(3, 'DeepSeek-R1', 0, 'a reasoning model', 5, '@authors', '@worse');
    s += part(label(0, 588, 'Other models, other tasks', null, { left: X }), { on: 6, now: ['6@models'], wait: '@different' }) + part(label(0, 588, 'Your task: a small test', null, { left: 500 }), { on: 7, now: ['7@test'], wait: '@need' });
    return { s: s };
  };

  // step 14: ten boxes, and the messages for the test
  S[14] = function () {
    var s = '', i, x, y, who = [[2, 1], [1, 0], [2, 0], [1, 2], [1, 1], [2, 0], [2, 3], [1, 0], [1, 1], [2, 2]];
    s += t.fig('Jack', 150, 262, 1.5, { on: 0, now: ['1@jack', '2@he'] }, { slip: 1, pose: 'carry' }) + part(label(150, 304, 'Jack'), { on: 0, now: ['1@jack', '2@he'] });
    for (i = 0; i < 10; i++) { x = 330 + (i % 5) * 130; y = 176 + Math.floor(i / 5) * 128; s += part(k.halo(x, y, 52, 26) + k.draw('FoodBox', x, y, 1.02, { who: who[i], toy: who[i][1] > 0 }), { on: 0, now: ['2@ten'], cls: 'keep' }) + t.mark(x + 46, y + 22, 1, { on: 2, wait: L(2, '@compares') + i * 130 }); }
    s += part('<rect x="960" y="108" width="224" height="236" rx="12" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 7"/>', KP({ on: 3, wait: '@his' })) + t.box(1016, 212, .98, { on: 3, now: ['3@boxes'], wait: '@two' }, { who: [2, 2], toy: 1 }) + t.box(1126, 212, .98, { on: 3, now: ['3@boxes'], wait: '@two' }, { who: [2, 0] }) + part(label(1072, 306, 'Do not count'), { on: 3, now: ['3@count'], wait: '@count' });
    var pg = function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-17" y="-22" width="34" height="44" rx="4" fill="' + (c || '#fff') + '" stroke="#8793AC" stroke-width="1.4"/><path d="M-10,-12 H10 M-10,-4 H6" stroke="#A9B5CD" stroke-width="2.4" stroke-linecap="round"/><rect x="-11" y="6" width="22" height="8" rx="3" fill="#8DA3C4"/></g>'; };
    s += t.put(92, 402, 'Your messages, each with its right label', { on: 5, off: '6@examples', wait: '@messages' }, t.B);
    for (i = 0; i < 24; i++) s += part(pg(110 + (i % 12) * 48, 450 + Math.floor(i / 12) * 60), KP({ on: 5, off: '6@examples', wait: L(5, '@twenty') + i * 25 }));
    s += t.note(700, 456, 'Here: 24 messages', { on: 5, off: '6@examples', wait: '@thirty' });
    s += t.paper(92, 388, 316, 220, 'Examples', GREEN, { on: 6, now: ['6@examples'], wait: '@examples' }) + t.paper(480, 388, 704, 220, 'Test: never in the prompt', '#8793AC', { on: 6, now: ['6@test'], wait: '@test' });
    for (i = 0; i < 6; i++) s += part(pg(136 + (i % 6) * 46, 500, '#EAF1E8'), KP({ on: 6, wait: L(6, '@examples') + i * 40 }));
    for (i = 0; i < 18; i++) s += part(pg(528 + (i % 12) * 54, 488 + Math.floor(i / 12) * 62), KP({ on: 6, wait: L(6, '@test') + i * 25 }));
    s += part(label(0, 570, 'Into the prompt', null, { left: 120 }), { on: 6, wait: '@examples' });
    return { s: s };
  };

  // step 15: the test decides
  S[15] = function () {
    var s = '', X = 92, W = 1092, Y = 176, G = 122, D = [['2 examples', 36, 5, 1, '@two'], ['3 examples', 24, 11, 1, '@third'], ['4 examples', 43, 10, 5, '@fourth']], c1 = 400, c2 = 880, u1 = 5.4, u2 = 13;
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="434" rx="12"/><path class="rule" d="M' + X + ',166 H' + (X + W) + '"/>' + text(120, 146, 'Prompt', t.B) + text(c1, 146, 'Right short labels, of 50', t.B) + text(c2, 146, 'Right calls, of 15', t.B), KP({ on: 0 }));
    var bar = function (x, y, v, max, u, o) { return part(t.hl(x - 8, y - 26, max * u + 16, 52) + '<rect x="' + x + '" y="' + (y - 18) + '" width="' + max * u + '" height="36" rx="6" fill="#EEF0F4"/><rect x="' + x + '" y="' + (y - 18) + '" width="' + v * u + '" height="36" rx="6" fill="#8DA3C4"/>' + text(x + max * u + 14, y + 8, String(v), t.B), KP(o)); };
    var small = function (x, y, n, o) { return part('<rect x="' + x + '" y="' + (y - 11) + '" width="' + n * 16 + '" height="22" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.4"/>' + (n === 3 ? '<path d="M' + (x + 32) + ',' + (y - 10.3) + ' h12 a3.3,3.3 0 0 1 3.3,3.3 v14 a3.3,3.3 0 0 1 -3.3,3.3 h-12 Z" fill="#D9A598"/>' : '') + '<path d="M' + (x + 16) + ',' + (y - 10) + ' v20' + (n === 3 ? ' m16,-20 v20' : '') + '" stroke="#8793AC" stroke-width="1.2"/>', KP(o)); };
    D.forEach(function (d, i) { var y = Y + G * (i + .5), b = [0, 1, 5][i], o = { on: b, wait: i ? d[4] : 0 }, K = [3, 2, 3, 2], j;
      s += part(t.hl(106, y - 50, 262, 98) + text(120, y - 10, d[0], t.B), KP(Object.assign({ now: i ? [b + d[4]] : [] }, o)));
      for (j = 0; j < i + 2; j++) s += small(120 + [0, 60, 104, 164][j], y + 22, K[j], o);
      s += bar(c1, y, d[1], 50, u1, i === 0 ? { on: 0, now: ['3@thirty'] } : i === 1 ? { on: 3, now: ['3@twenty'], wait: '@twenty' } : { on: 6, now: ['6@forty'], wait: '@forty' });
      s += bar(c2, y, d[2], 15, u2, i === 0 ? { on: 0, now: ['2@five'] } : i === 1 ? { on: 2, now: ['2@eleven'], wait: '@eleven' } : { on: 6, now: ['6@ten'], wait: '@ten' }); });
    s += part(label(0, 590, 'Two of three have a third part', null, { left: X }), { on: 4, off: 5, now: ['4@third'], wait: '@two' }) + part(label(0, 590, 'Two of four: in balance', null, { left: X }), { on: 5, now: ['5@balance'], wait: '@balance' });
    s += part(label(0, 590, 'Look at both sides', null, { left: 440 }), { on: 7, now: ['7@half'], wait: '@sees' }) + t.note(1184, 582, t.REAL, { on: 0 }, 'end');
    return { s: s };
  };

  // step 16: near examples for each message
  S[16] = function () {
    var s = '', X = 92, Y = 108, W = 560, H = 420, N = [326, 300], near = [[268, 262], [292, 356], [372, 250], [384, 338], [240, 316]], far = [[150, 200], [190, 232], [166, 270], [470, 196], [520, 214], [560, 190], [500, 252], [590, 250], [490, 430], [540, 460], [580, 420], [520, 400], [180, 440], [226, 470], [160, 484], [252, 434], [430, 470], [600, 330]], R = 712;
    var dot = function (q, c, r) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (r || 9) + '" fill="' + c + '" stroke="#fff" stroke-width="2"/>'; };
    s += t.paper(X, Y, W, H, 'Many solved examples', '#5E9698', { on: 0 });
    s += part(far.concat(near).map(function (q) { return dot(q, '#A9B9D3'); }).join(''), KP({ on: 0 }));
    s += part(label(0, 560, 'Similar meaning: near', null, { left: X }), { on: 3, now: ['3@similar'], wait: '@similar' }) + t.note(X, 612, 'Drawing, not real numbers', { on: 3, wait: '@numbers' });
    s += part('<circle cx="' + N[0] + '" cy="' + N[1] + '" r="104" fill="#2C4273" fill-opacity=".06" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="6 6"/>' + near.map(function (q) { return '<path d="M' + N[0] + ',' + N[1] + ' L' + q[0] + ',' + q[1] + '" stroke="' + NAVY + '" stroke-width="1.6"/>' + dot(q, GREEN); }).join(''), KP({ on: 4, wait: '@nearest' })) + part(dot(N, NAVY, 12), KP({ on: 4, wait: '@new' }));
    s += t.card(R, 112, 472, ['New message', 'Ben has a fever. Can we talk?'], { on: 2, now: ['2@message', '4@message'], wait: '@message' }, { c: NAVY, head: 1 });
    s += t.wire('M660,300 H698', [712, 300], { on: 4, wait: '@takes' }, GREEN) + t.card(R + 8, 246, 464, ['Prompt', 'The rules', 'Five near examples', 'The new message'], { on: 4, now: ['4@examples'], wait: '@takes' }, { c: GREEN, head: 1 });
    s += part(label(0, 444, 'Dynamic few-shot', null, { left: R }), { on: 5, now: ['5@dynamic'], wait: '@dynamic' });
    [['Simple prompt', 74, 6, '@seventy'], ['Near examples', 94, 7, '@ninety']].forEach(function (q, i) { var y = 502 + i * 52; s += part(text(R, y + 8, q[0]) + '<rect x="' + (R + 176) + '" y="' + (y - 17) + '" width="220" height="34" rx="6" fill="#EEF0F4"/><rect class="bar" x="' + (R + 176) + '" y="' + (y - 17) + '" width="' + q[1] * 2.2 + '" height="34" rx="6"/>' + text(R + 408, y + 8, q[1] + ' %', t.B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); });
    s += t.note(R, 612, 'Anthropic guide: 68 messages, 10 labels', { on: 6, wait: '@test' });
    return { s: s };
  };

  // step 17: what to do
  S[17] = function () {
    var s = '', X = 92, W = 580, rows = [['Show the form with a solved example', 1, '@show'], ['Look for the accident in it', 2, '@accident'], ['Add an example that is different', 3, '@second'], ['Test with other messages, more than once', 4, '@test'], ['New model: test again', 5, '@change']];
    rows.forEach(function (q, i) { var y = 142 + i * 82; s += part(t.hl(X - 7, y - 37, W + 14, 74) + '<rect class="sheet" x="' + X + '" y="' + (y - 30) + '" width="' + W + '" height="60" rx="10"/><circle cx="' + (X + 36) + '" cy="' + y + '" r="17" fill="#EDF1F8"/>' + text(X + 36, y + 8, String(i + 1), { a: 'middle', s: t.bold }) + text(X + 74, y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: i ? q[2] : 0 })); });
    s += t.fig('Jack', 780, 330, 1.6, { on: 0 }, { mood: 'happy' }) + part(label(780, 374, 'Jack'), { on: 0 });
    s += t.box(910, 318, 1.25, { on: 0, now: ['1@example', '2@example'] }, { who: [2, 2], toy: 1 }) + t.box(1080, 318, 1.25, { on: 3, now: ['3@example'], wait: '@second' }, { who: [2, 0] });
    s += t.lab(730, 440, ['Mia', 'absent', 'call back'], { on: 1, wait: '@solved' }) + t.lab(730, 498, ['Lea', 'contact'], { on: 3, wait: '@second' });
    s += part(label(0, 590, 'Now: one solved example in your own prompt', null, { left: X }), { on: 6, now: ['6@prompt'], wait: '@now' });
    return { s: s };
  };
})();

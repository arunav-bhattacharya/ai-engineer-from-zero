/* The new steps, built from the ground up: 7 (the score of the place), 9 (where 94 percent comes from), 16 (the limit with five questions), 17 (the limit of the real bot) */
(function () {
  var k = KIT, S = k.S, w = k.work, u = k.dv, n = k.nums, C = n.C, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, KP = w.KP, B = w.B, bold = 'font-weight:650', RED = '#C07F6E', EAS = 'cubic-bezier(.4,0,.3,1)', mix = function (a, b) { return Object.assign({}, a, b); };
  var ask = function (x, y, ww, h, o, s) { return part('<rect class="own" x="' + x + '" y="' + (y - h / 2) + '" width="' + ww + '" height="' + h + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + ww / 2, y + 8.2, s || '?', { a: 'middle', s: bold }), KP(o)); };

  // step 7: two lists of four texts. The right text stands in place 1, and in place 4
  S[7] = function () {
    var s = '', X = [96, 468], W = 340, Y = function (i) { return 202 + i * 58; }, RX = 850, RW = 334;
    X.forEach(function (x, q) {
      var at = q ? 3 : 0, i;
      s += part('<rect class="hl" x="' + (x - 6) + '" y="106" width="' + (W + 12) + '" height="312" rx="16"/><rect class="sheet" x="' + x + '" y="112" width="' + W + '" height="300" rx="12"/><path class="rule" d="M' + (x + 20) + ',166 H' + (x + W - 20) + '"/>', KP({ on: 0, now: ['2@two'] })) + part(text(x + 24, 148, 'Place', B), KP({ on: 0 })) + part(text(x + W - 24, 148, q ? 'Question 2' : 'Question 1', { a: 'end', s: bold }), KP({ on: 2, wait: L(2, '@two') + q * 200 }));
      for (i = 0; i < 4; i++) s += part(text(x + 40, Y(i) + 8.2, i + 1, { a: 'middle', s: bold }), KP({ on: 0 })) + (i === at ? part('<rect class="hl" x="' + (x + 68) + '" y="' + (Y(i) - 25) + '" width="' + (W - 86) + '" height="50" rx="12"/>' + n.chip(x + 74, Y(i), W - 98, 'The right text', C.blue), KP({ on: 1, now: q ? ['1@fourth', '3@fourth'] : ['1@first', '3@first'], wait: q ? '@fourth' : '@first' })) : part(n.chip(x + 74, Y(i), W - 98, '', 0), KP({ on: 0 })));
      // the recall, and the score of the place
      s += part('<rect class="hl" x="' + (x + 122) + '" y="438" width="112" height="52" rx="12"/>' + text(x, 472, 'Recall', B) + n.chip(x + 128, 464, 100, '1 of 1', 0), KP({ on: 4, now: ['4@recall'], wait: '@recall' }));
      s += part(text(x, 542, q ? 'Place 4' : 'Place 1', B), KP({ on: q ? 6 : 5, wait: '@divided' })) + n.eq(x + 92, 534, [{ v: 1, w: 44, o: { on: q ? 6 : 5, wait: q ? 0 : '@one#2' } }, '÷', { v: q ? 4 : 1, w: 44, c: C.blue, o: { on: q ? 6 : 5, now: q ? ['6@four'] : ['5@one#3'], wait: q ? '@four' : '@one#3' } }, '=', { v: q ? 0.25 : 1, w: 74, big: 1, o: { on: q ? 6 : 5, now: q ? ['6@five', '7@add'] : ['5@one#4', '7@add'], wait: q ? '@five' : '@one#4' } }], { on: q ? 6 : 5 });
    });
    s += u.duo(RX, 112, RW, 'First place is better', 'than fourth place', { on: 1, off: 5, now: ['1@better'], wait: '@better' }, GREEN) + u.duo(RX, 418, RW, '1 of 1, and 1 of 1', 'Recall sees no difference', { on: 4, off: 7, now: [], wait: '@times' }, RED, 0, { on: 4, off: 7, wait: '@see' });
    s += u.duo(RX, 112, RW, 'Score of the place', '1 ÷ place', { on: 5, now: ['5@divide'], wait: '@divide' }, C.blue) + w.txt(RX + 24, 246, '1 = the best score', { on: 5, wait: '@best' }) + w.txt(RX + 24, 288, 'Far down = less', { on: 6, wait: '@far' });
    // 7: the average of the two
    s += part(text(RX, 382, 'Add the two scores', B), KP({ on: 7, wait: '@add' })) + n.eq(RX, 426, [{ v: 1, w: 48, o: { on: 7, now: ['7@add'], wait: '@add' } }, '+', { v: 0.25, w: 74, o: { on: 7, now: ['7@add'], wait: '@add' } }, '=', { v: 1.25, w: 84, big: 1, o: { on: 7, wait: '@scores' } }], { on: 7 });
    s += part(text(RX, 490, 'Divide by two questions', B), KP({ on: 7, wait: '@divide' })) + n.eq(RX, 534, [{ v: 1.25, w: 74, o: { on: 7, wait: '@divide' } }, '÷', { v: 2, w: 48, o: { on: 7, now: ['7@two#2'], wait: '@two#2' } }, '=', { v: 0.63, w: 84, big: 1, o: { on: 7, now: ['7@six'], wait: '@six' } }], { on: 7 });
    s += w.ltag('Mean reciprocal rank (MRR) = the average of 1 ÷ place', 96, 606, { on: 8, now: ['8@mean'], wait: '@mean' }) + w.note(1184, 634, 'Example. 0.625, rounded', { on: 7, wait: '@six' }, 'end');
    return { s: s };
  };

  // step 9: eighteen squares, and the calculation of the average
  S[9] = function () {
    var s = '', G = 60.6, Z = 48, X = function (i) { return 96 + i * G; }, i, EX = 360, RX = 850, RW = 334, Y = [282, 344, 406, 468, 548];
    for (i = 0; i < 18; i++) {
      var half = i > 15, last = i === 17, bx = X(i), oo = half ? { on: 3, now: last ? ['6@customer'] : [], wait: L(3, '@two') + (i - 16) * 220 } : { on: 2, wait: L(2, '@sixteen') + i * 55 };
      s += part('<rect class="own" x="' + bx + '" y="112" width="' + Z + '" height="' + Z + '" rx="10" fill="#EEF0F4" stroke="#C3CAD8" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (bx - 6) + '" y="106" width="' + (Z + 12) + '" height="' + (Z + 12) + '" rx="14"/>' + (half ? '<path class="own" d="M' + (bx + Z / 2) + ',112 H' + (bx + 10) + ' a10,10 0 0 0 -10,10 V' + (112 + Z - 10) + ' a10,10 0 0 0 10,10 H' + (bx + Z / 2) + ' Z" fill="' + C.ochre + '"/>' : '<rect class="own" x="' + bx + '" y="112" width="' + Z + '" height="' + Z + '" rx="10" fill="' + C.blue + '"/>') + (half ? '<path class="own" d="M' + (bx + Z / 2) + ',112 h14 a10,10 0 0 1 10,10 v28 a10,10 0 0 1 -10,10 h-14 Z" fill="#fff" stroke="' + C.ochre + '" stroke-width="1.8" stroke-dasharray="4 4"/>' : ''), KP(oo));
      s += part(text(bx + Z / 2, 192, half ? 0.5 : 1, { a: 'middle', s: bold }), KP(mix(half ? { on: 3, wait: '@half' } : { on: 2, wait: L(2, '@point') + i * 30 }, i === 16 ? { off: '8@repairs' } : {})));
    }
    // 8: one of the two halves is repaired
    s += part('<rect class="own" x="' + X(16) + '" y="112" width="' + Z + '" height="' + Z + '" rx="10" fill="' + C.green + '"/>' + text(X(16) + Z / 2, 192, 1, { a: 'middle', s: bold }), KP({ on: 8, wait: '@repairs' }));
    // the question of the page before
    s += u.duo(RX, 250, RW, 'Recall: 94%', 'But the bot has just failed', { on: 0, off: 6, now: ['1@score'] }, RED, 0, { on: 1, off: 6, wait: '@failed' });
    // the four lines
    var line = function (j, name, on, at, items) { return part(text(96, Y[j] + 8.2, name, B), KP(j > 3 ? { on: on, wait: at } : { on: 1, wait: L(1, '@calculate', 0) + j * 120 })) + n.eq(EX, Y[j], items, { on: on }); }, sq = function (v, ww, c, on, at, now, off) { return { v: v, w: ww, c: c, o: { on: on, wait: at, now: now || [] } }; }, big = function (v, on, at, now) { return { v: v, w: 96, big: 1, o: { on: on, wait: at, now: now || [on + at] } }; };
    s += [[2, '@sixteen#2'], [3, '@one#2'], [4, '@seventeen']].map(function (q, j) { return ask(EX + 256, Y[j], 96, 46, { on: 1, off: q[0] + q[1], wait: L(1, '@calculate', 0) + j * 120 }); }).join('');
    s += line(0, 'All their texts', 2, '@sixteen', [sq(16, 80, C.blue, 2, '@sixteen'), '×', sq(1, 80, 0, 2, '@one'), '=', big(16, 2, '@sixteen#2', ['4@sixteen'])]);
    s += line(1, 'One of two texts', 3, '@two', [sq(2, 80, C.ochre, 3, '@two'), '×', sq(0.5, 80, 0, 3, '@half'), '=', big(1, 3, '@one#2', ['4@one'])]);
    s += line(2, 'Sum', 4, '@sixteen', [sq(16, 80, C.blue, 4, '@sixteen'), '+', sq(1, 80, C.ochre, 4, '@one'), '=', big(17, 4, '@seventeen')]);
    s += line(3, 'Average', 4, '@average', [sq(17, 80, 0, 4, '@average', ['5@seventeen']), '÷', sq(18, 80, 0, 4, '@eighteen', ['5@eighteen'])]) + ask(EX + 256, Y[3], 96, 46, { on: 1, off: '5@ninety', wait: L(1, '@calculate', 0) + 360 }) + part(text(EX + 230, Y[3] + 9, '=', { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: 4, wait: '@eighteen' })) + n.eq(EX + 256, Y[3], [{ v: '94%', w: 96, big: 1, o: { on: 5, now: ['5@ninety', '6@average'], wait: '@ninety' } }]);
    s += part('<path class="rule" d="M96,508 H712"/>', KP({ on: 8, wait: 0 })) + line(4, 'After one repair', 8, '@repairs', [sq(17.5, 80, C.green, 8, '@seventeen', ['8@seventeen']), '÷', sq(18, 80, 0, 8, '@half'), '=', big('97%', 8, '@ninety')]);
    // 6, 7: the customer, and the names
    s += w.paper(RX, 226, RW, 190, 'The customer', NAVY, { on: 6, wait: '@customer' }) + w.row(RX, 334, RW, '60 days', '', { on: 6, wait: '@customer' }) + w.ok(RX + RW - 40, 325, { on: 6, wait: '@customer' }) + w.row(RX, 386, RW, '$10,000', 'missing', { on: 6, wait: '@half' });
    s += part('<path class="lead" d="M' + (X(17) + 24) + ',206 V222" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 6, wait: '@customer' }));
    s += w.card(RX, 446, RW, ['Jack reads the names', 'cutoff-9pm', 'schedule-limits'], { on: 7, now: ['7@names'], wait: '@reads' }, C.ochre);
    return { s: s };
  };

  // step 16: the limit moves over five questions. The line and its number are one group
  S[16] = function () {
    var s = '', y = function (f) { return 160 + (.8 - f) * 1000; }, Q = [['0.8', .8, 160, 1], ['0.7', .7, 278, 1], ['0.6', .6, 396, 1], ['0.5', .5, 530, 0], ['0.4', .4, 648, 0]], CW = 104, STR = '#7A86A0', RX = 850, RW = 334, i;
    s += part('<path d="M134,136 V590" stroke="#B4C1D6" stroke-width="2.4"/>' + [.4, .5, .6, .7, .8].map(function (f) { return '<path d="M128,' + y(f) + ' h12" stroke="#B4C1D6" stroke-width="2.4"/>' + text(120, y(f) + 8, f.toFixed(1), { a: 'end', c: 'k' }); }).join(''), KP({ on: 0 })) + w.txt(96, 116, 'Best score', { on: 0, now: [] }, B);
    s += w.txt(330, 630, 'Three real questions', { on: 2, wait: '@three' }, { a: 'middle', s: bold }) + w.txt(642, 630, 'Two strange ones', { on: 3, wait: '@two' }, { a: 'middle', s: bold });
    s += '<g id="q16m">' + part(n.chip(Q[3][2], y(.5), CW, '0.5', STR, 32), KP({ on: 3, off: '7@six', now: ['3@five'], wait: '@five' })) + part('<rect class="hl" x="' + (Q[3][2] - 6) + '" y="' + (y(.5) - 22) + '" width="' + (CW + 12) + '" height="44" rx="13"/>' + n.chip(Q[3][2], y(.5), CW, '0.65', STR, 32), KP({ on: 7, now: ['7@six', '8@strange'], wait: '@six' })) + '</g>';
    Q.forEach(function (q, j) { if (j === 3) return; s += part('<rect class="hl" x="' + (q[2] - 6) + '" y="' + (y(q[1]) - 22) + '" width="' + (CW + 12) + '" height="44" rx="13"/>' + n.chip(q[2], y(q[1]), CW, q[0], q[3] ? C.blue : STR, 32), KP(j < 3 ? { on: 2, now: j === 2 ? ['8@real'] : [], wait: ['@eight', '@seven', '@six'][j] } : { on: 3, wait: '@four' })); });
    // the limit
    s += '<g id="q16l">' + part('<path class="own" d="M140,' + y(.65) + ' H760" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/><rect class="own" x="758" y="' + (y(.65) - 19) + '" width="78" height="38" rx="9" fill="' + NAVY + '"/>', KP({ on: 4, wait: '@limit' })) + [['0.65', 4, '5@four', '@limit'], ['0.45', 5, '6@five', '@four'], ['0.55', 6, '8@each', '@five'], ['0.68', 8, 0, '@each']].map(function (q) { return part(text(797, y(.65) + 8.2, q[0], { a: 'middle', s: bold + ';fill:#fff' }), KP({ on: q[1], off: q[2] || 99, wait: q[3] })); }).join('') + '</g>';
    // a mistake: a red frame and a cross on the question. A right one: a tick
    var bad = function (x, f, o) { return part('<rect class="own" x="' + (x - 6) + '" y="' + (y(f) - 22) + '" width="' + (CW + 12) + '" height="44" rx="13" fill="none" stroke="' + C.clay + '" stroke-width="4"/>' + k.cross(x + CW + 4, y(f) - 24), KP(o)); }, good = function (x, f, o) { return part(k.tick(x + CW + 2, y(f) - 22), KP(o)); };
    s += bad(396, .6, { on: 4, off: '5@four', wait: '@real' }) + bad(530, .5, { on: 5, off: '6@five', wait: '@strange' }) + bad(530, .65, { on: 7, off: '8@each', wait: L(7, '@which') }) + bad(396, .6, { on: 8, wait: L(8, '@each') + 700 });
    Q.forEach(function (q, j) { s += good(q[2], q[1], { on: 6, off: j === 3 ? '7@change' : 7, wait: L(6, '@all') + j * 110 }); });
    // the results
    var row = function (yy, lim, t, ok, o) { return part('<rect class="hl' + (ok ? '' : ' hbad') + '" x="' + (RX + 10) + '" y="' + (yy - 25) + '" width="' + (RW - 20) + '" height="50" rx="9"/>' + text(RX + 24, yy + 8.2, lim, B) + text(RX + 104, yy + 8.2, t) + (ok ? k.tick(RX + RW - 34, yy) : k.xmark(RX + RW - 34, yy)), KP(o)); };
    s += part('<rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="228" rx="12"/><path class="rule" d="M' + (RX + 20) + ',166 H' + (RX + RW - 20) + '"/>' + text(RX + 24, 148, 'Limit', B) + text(RX + 104, 148, 'Mistakes', B), KP({ on: 4, wait: '@limit' }));
    s += row(200, '0.65', 'one real lost', 0, { on: 4, now: ['4@high'], wait: '@gets' }) + row(252, '0.45', 'one strange in', 0, { on: 5, now: ['5@low'], wait: '@gets' }) + row(304, '0.55', 'none', 1, { on: 6, now: ['6@all'], wait: '@all' });
    s += part('<rect class="sheet" x="' + RX + '" y="360" width="' + RW + '" height="176" rx="12"/><path class="rule" d="M' + (RX + 20) + ',414 H' + (RX + RW - 20) + '"/>' + text(RX + 24, 396, 'Strange one: 0.5 → 0.65', B), KP({ on: 7, wait: '@change' })) + ask(RX + 24, 474, RW - 48, 70, { on: 7, off: '8@each', wait: '@which' }, 'Which limit is right?') + part(text(RX + RW / 2, 482, 'None', { a: 'middle', s: bold }), KP({ on: 8, off: '8@each', wait: '@none' }));
    s += row(448, '0.55', 'one strange in', 0, { on: 8, wait: L(8, '@each') + 100 }) + row(500, '0.68', 'one real lost', 0, { on: 8, wait: L(8, '@each') + 900 });
    s += w.ltag('No limit is right', RX, 568, { on: 8, off: 9, now: ['8@mistake'], wait: '@mistake' }) + w.ltag('Lost: a refused question', RX, 568, { on: 9, now: ['9@refused'], wait: '@refused' }) + w.ltag('In: an invented answer', RX, 616, { on: 9, now: ['9@invented'], wait: '@invented' });
    // the ways of the line and of the changed question
    var d = function (f) { return [0, y(f) - y(.65)]; }, up = d(.65)[1] - (y(.5) - y(.65)), at = { 0: .65, 4: .65, 5: .45, 6: .55, 7: .55, 8: .68, 9: .68 }, go = {}, mv2 = function (id, mv, a, b, t0) { k.fly(id, mv, [[0, a, 1], [Math.max(20, t0), a, 1, EAS], [Math.max(20, t0) + 700, b, 1]]); };
    for (i = 0; i <= 9; i++) (function (q) { go[q] = function (mv) {
      var f = at[q] || .65; if (mv && q === 5) mv2('q16l', mv, d(.65), d(.45), L(5, '@four') - 200); else if (mv && q === 6) mv2('q16l', mv, d(.45), d(.55), L(6, '@five') - 200); else if (mv && q === 8) mv2('q16l', mv, d(.55), d(.68), L(8, '@each') + 300); else k.fly('q16l', false, [[0, d(f), 1]]);
      if (mv && q === 7) mv2('q16m', mv, [0, 0], [0, up], L(7, '@six') - 200); else k.fly('q16m', false, [[0, [0, q >= 7 ? up : 0], 1]]);
    }; })(i);
    return { s: s, go: go };
  };

  // step 17: the counts of the real bot
  S[17] = function () {
    var s = '', X = 96, W = 1088, Y = [186, 366], but = function (bad) { return function (i) { return bad.indexOf(i) >= 0 ? 'bad' : 'ok'; }; };
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="414" rx="12"/><path class="rule" d="M' + (X + 20) + ',168 H' + (X + W - 20) + ' M' + (X + 20) + ',346 H' + (X + W - 20) + '"/>' + text(120, 150, 'Limit', B), KP({ on: 0 })) + part('<rect class="hl" x="234" y="120" width="296" height="42" rx="8"/>' + text(246, 150, 'Eighteen real questions', B), KP({ on: 1, now: ['1@eighteen'], wait: '@eighteen' })) + part('<rect class="hl" x="922" y="120" width="246" height="42" rx="8"/>' + text(934, 150, 'Two strange ones', B), KP({ on: 1, now: ['1@two'], wait: '@two' }));
    [['0.6', 2, '@six', [], 2, '@all', '18 of 18 keep the right text', [1], 3, '@strange', '1 of 2 still gets a text', '3@still', '2@keep'], ['0.7', 4, '@seven', [4, 9, 15], 4, '@three', '3 of 18 lose the right text', [], 4, '@no', '0 of 2 get a text', '4@no', '4@lose']].forEach(function (r, j) {
      var y = Y[j] + 60;
      s += part('<rect class="hl" x="104" y="' + (y - 30) + '" width="90" height="60" rx="13"/>' + n.chip(110, y, 78, r[0], NAVY, 46), KP({ on: 0, now: [r[1] + r[2]] }));
      s += k.cells(262, y, 18, 18, function () { return 'off'; }, { on: 1, off: r[4] + r[5], wait: L(1, '@eighteen') + j * 250, step: 25 }, 30, 35.6) + k.cells(262, y, 18, 18, but(r[3]), { on: r[4], wait: r[5], step: 45 }, 30, 35.6) + part(text(246, y + 58, r[6], { s: bold + (r[3].length ? ';fill:#8E4636' : ';fill:#4C7A57') }), KP({ on: r[4], wait: '@' + r[12].split('@')[1] }));
      s += k.cells(950, y, 2, 2, function () { return 'off'; }, { on: 1, off: r[8] + r[9], wait: L(1, '@two') + j * 250 }, 30, 35.6) + k.cells(950, y, 2, 2, but(r[7]), { on: r[8], wait: r[9], step: 200 }, 30, 35.6) + part(text(934, y + 58, r[10], { s: bold + (r[7].length ? ';fill:#8E4636' : ';fill:#4C7A57') }), KP({ on: r[8], wait: '@' + r[11].split('@')[1] }));
    });
    s += w.ltag('Write more strange questions first', 96, 572, { on: 5, now: ['5@more'], wait: '@writes' }) + w.ltag('Two strange questions are too few', 640, 572, { on: 5, now: [], wait: '@because' });
    s += w.note(1184, 634, 'Real counts from the test set of the lab', { on: 1, wait: '@eighteen' }, 'end');
    return { s: s };
  };
})();

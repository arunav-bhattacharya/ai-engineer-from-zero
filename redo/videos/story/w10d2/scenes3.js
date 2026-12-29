/* Steps 3 and 8, two calculations (labs/w10/guard_count.py). Step 3: a day with 1,000 messages. Step 8: the time of the row and of the large model alone.
   Colours: clay = a good customer who is stopped, green = a right stop, ink = a bad message. In step 8: blue = the small model, violet = the large model (as in steps 6 and 7) */
(function () {
  var k = KIT, S = k.S, w = k.work, d = k.dw, n = k.nums, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, label = k.label, MB = { a: 'middle', s: B.s }, SM = '#6E8FBF', LG = '#8A74A8';
  var dots = function (P, c, r) { return '<path class="own" d="' + P.map(function (p) { return 'M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + 'h.01'; }).join('') + '" stroke="' + c + '" stroke-width="' + 2 * r + '" stroke-linecap="round" fill="none"/>'; };
  var tag = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); };

  // step 3: 10 bad messages, and 990 fair ones in 33 groups of 30
  S[3] = function () {
    var s = '', X = 96, GX = function (g) { return X + 22 + (g % 4) * 131; }, GY = function (g) { return 222 + Math.floor(g / 4) * 41; }, g, i, fair = [], hit = [], one = [], P = function (g, i) { return [GX(g) + (i % 10) * 12, GY(g) + Math.floor(i / 10) * 11]; };
    for (g = 0; g < 33; g++) for (i = 0; i < 30; i++) (i < 4 ? (g ? hit : one) : fair).push(P(g, i));
    var all = fair.concat(hit, one), bx = function (i) { return X + 190 + i * 30; };
    s += d.sheet(X, 108, 548, 488, { on: 0, now: ['2@thousand'] }) + d.rule(X + 20, 190, 508, { on: 2, wait: '@bad' }) + part(dots(all, '#A9B9D3', 4), KP({ on: 0, now: [] })) + d.tx(X + 24, 152, 'All messages of a day', { on: 0, off: '2@bad', now: ['1@day'] }, B) + d.tx(X + 24, 152, '10 bad', { on: 2, now: ['2@bad'], wait: '@bad' }, B);
    for (i = 0; i < 10; i++) s += part('<circle class="own" cx="' + bx(i) + '" cy="152" r="9" fill="#33415F"/>', KP({ on: 2, wait: L(2, '@ten') + i * 60 })) + (i < 4 ? part('<circle class="own" cx="' + bx(i) + '" cy="152" r="10.500" fill="' + C.green + '"/>', KP({ on: 4, wait: L(4, '@four#2') + i * 120 })) : '');
    // the groups, and the four that the rules stop in each one
    for (g = 0; g < 33; g++) s += part('<rect class="own" x="' + (GX(g) - 9) + '" y="' + (GY(g) - 9) + '" width="126" height="38" rx="8" fill="none" stroke="#6E8FBF" stroke-width="1.800"/>', KP({ on: 5, now: [], wait: L(5, '@groups') + g * 22 }));
    s += part(dots(one, C.clay, 5), KP({ on: 6, wait: '@four' })) + d.ring(GX(0) + 54, GY(0) + 10, { on: 6, off: 7, wait: '@each' }, 136, 48) + [0, 1, 2, 3].map(function (q) { return part(dots(hit.filter(function (_, j) { return j % 4 === q; }), C.clay, 5), KP({ on: 7, wait: L(7, '@thirty') + q * 160 })); }).join('');
    // the table: bad and fair, the test and this day
    var T = n.table({ x: 676, y: 108, w: 508, head: 54, rh: 56, rows: ['In the test: stopped', 'This day: messages', 'This day: stopped'], cols: [{ t: '', x: 24, a: 'start' }, { t: 'Bad', x: 272, w: 104 }, { t: 'Fair', x: 388, w: 104 }] });
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['3@test'], ['2@thousand'], []]) + T.head(1, { on: 0 }) + T.head(2, { on: 0 });
    var X1 = 676 + 272 + 52, X3 = 676 + 388 + 52, cell = function (cx, r, v, c, o) { return d.at(cx, T.Y(r), v, c, o, 104, 40); };
    s += cell(X3, 0, '4 of 30', 0, { on: 0, now: ['1@four', '6@four'] }) + cell(X1, 0, '11 of 30', 0, { on: 3, now: ['3@eleven', '4@eleven'], wait: '@eleven' }) + cell(X1, 1, 10, 0, { on: 2, now: ['2@ten', '4@ten'], wait: '@ten' }) + cell(X3, 1, 990, 0, { on: 5, now: ['5@nine'], wait: '@nine' });
    s += d.ask(X1, T.Y(2), { on: 1, off: '4@four#2', now: [], wait: '@normal' }, 104, 40) + d.ask(X3, T.Y(2), { on: 1, off: '7@two', now: ['6@many'], wait: '@normal' }, 104, 40) + cell(X1, 2, 4, C.green, { on: 4, now: ['4@four#2', '8@four'], wait: '@four#2' }) + cell(X3, 2, 132, C.clay, { on: 7, now: ['7@two', '8@one'], wait: '@two' });
    // the test of the step before: 30 bad and 30 fair messages, until the calculation comes
    [[676, 'bad', 11, 'ok', 3, '@eleven'], [934, 'fair', 4, 'bad', 1, '@four']].forEach(function (q) { s += d.tx(q[0], 366, 'The test: 30 ' + q[1], { on: 0, off: 4, now: [] }, { c: 'k' }); for (var j = 0; j < 30; j++) { var gx = q[0] + 11 + (j % 10) * 24.5, gy = 398 + Math.floor(j / 10) * 26; s += part(k.cell(gx, gy, 'off', 20), KP({ on: 0, off: 4 })) + (j < q[2] ? part('<rect class="own" x="' + (gx - 10) + '" y="' + (gy - 10) + '" width="20" height="20" rx="5" fill="' + (q[3] === 'ok' ? C.green : C.clay) + '"/>', KP({ on: q[4], off: 4, wait: L(q[4], q[5]) + j * 40 })) : ''); } });
    // the calculations: they stay
    s += d.tx(676, 372, 'Bad: 10 is a third of 30', { on: 4, now: [], wait: '@ten' }, { c: 'k' }) + d.eq(676, 414, [{ v: 11, c: 0, o: { now: ['4@eleven'], wait: '@third#2' } }, '÷', { v: 3, c: 0, o: { wait: '@third#2' } }], { on: 4 }) + d.sg(864, 414, '=', { on: 4, wait: '@is#2' }) + d.res(924, 414, 3.7, { on: 4, now: ['4@almost'], wait: '@almost' }, 76) + d.tx(980, 414, 'about 4', { on: 4, now: [], wait: '@about' }, B);
    s += d.tx(676, 466, 'Fair: 990 ÷ 30 =', { on: 5, now: [], wait: '@nine' }) + d.res(908, 466, 33, { on: 5, now: ['5@three'], wait: '@three' }, 66) + d.tx(954, 466, 'groups of 30', { on: 5, now: [], wait: '@groups' });
    s += d.eq(676, 520, [{ v: 33, c: 0, w: 66, o: { now: ['7@thirty'], wait: '@thirty' } }, '×', { v: 4, c: 0, o: { now: ['7@four'], wait: '@times' } }], { on: 7 }) + d.sg(864, 520, '=', { on: 7, wait: '@is' }) + d.res(926, 520, 132, { on: 7, now: ['7@two'], wait: '@two' }, 86);
    s += tag(676, 576, '4 right stops', { on: 8, now: ['8@right'], wait: '@right' }) + tag(886, 576, '132 good ones refused', { on: 8, now: ['8@good'], wait: '@refuses' });
    s += w.note(X, 632, 'An example day: 1,000 messages, with the shares of the test', { on: 2, wait: '@thousand' }) + tag(676, 624, 'Our test is hard: a real day can be better', { on: 9, off: 10, now: ['9@better'], wait: '@test' }) + tag(676, 624, 'A small share of many is still many', { on: 10, now: ['10@small'], wait: '@small' });
    return { s: s, dy: 0 };
  };

  // step 8: units of time. One unit = 13 wide, so 70 units end at 1172
  S[8] = function () {
    var s = '', X = 96, U = 12.6, B0 = 270, Y1 = 262, Y2 = 336, Y3 = 442, H = 48, bar = function (a, v, y, c, t, o) { return d.bar(B0 + a * U + 1, y, v * U - 2, H, c, t, o); };
    s += part(k.known('llm', X + 27, 136, 46) + text(X + 62, 144.2, 'Small model', B), KP({ on: 0, now: ['2@small'] })) + part(k.known('llm', X + 397, 136, 46) + text(X + 432, 144.2, 'Large model', B), KP({ on: 0, now: ['2@large', '3@large'] })) + d.at(X + 262, 136, '1 unit', SM, { on: 2, now: ['2@one'], wait: '@one' }, 96, 42) + d.at(X + 632, 136, '2 units', LG, { on: 2, now: ['2@two'], wait: '@two' }, 96, 42) + d.tx(X + 716, 136, 'for one message', { on: 2, now: [], wait: '@time' }, { c: 'k' });
    s += d.sheet(X, 182, 1088, 308, { on: 0 }) + d.tx(X + 24, 212, 'Time for 30 fair messages', { on: 0, now: ['1@thirty'] }, { c: 'k' });
    s += d.tx(X + 24, Y1, 'Large alone', { on: 0, now: ['1@large'] }, B) + d.tx(X + 24, Y2, 'The row', { on: 0, now: ['1@row'] }, B) + [[Y1, '3@sixty'], [Y2, '4@is']].map(function (q) { return d.ask(B0 + 60, q[0], { on: 0, off: q[1], now: [] }, 118, H); }).join('');
    s += bar(0, 60, Y1, LG, '30 × 2 = 60', { on: 3, now: ['3@sixty', '6@sixty'], wait: '@sixty' });
    s += bar(0, 30, Y2, SM, '30 × 1 = 30', { on: 4, now: ['4@is', '6@thirty'], wait: '@is' }) + bar(30, 6, Y2, LG, '6', { on: 5, now: ['5@six', '6@six'], wait: '@six' }) + part('<path class="own" d="M' + (B0 + 33 * U) + ',' + (Y2 + 28) + ' v12" stroke="' + LG + '" stroke-width="3"/>' + text(B0 + 33 * U - 40, Y2 + 62, '3 × 2 = 6: only the 3 that stopped'), KP({ on: 5, now: [], wait: '@two' }));
    s += d.tx(B0 + 36 * U + 14, Y2, '= 36', { on: 6, now: [], wait: '@is' }, { s: 'font-weight:650;font-size:28px' }) + tag(B0 + 36 * U + 96, Y2, 'Faster than 60', { on: 6, off: 9, now: ['6@not'], wait: '@not' });
    // the second case: 20 of 30 stop
    s += part(text(X + 24, Y3 - 6, 'The row,', B) + text(X + 24, Y3 + 24, '20 stopped', B), KP({ on: 8, now: ['8@twenty'], wait: '@stops' })) + bar(0, 30, Y3, SM, '30 × 1 = 30', { on: 8, wait: '@thirty' }) + d.ask(B0 + 30 * U + 62, Y3, { on: 8, off: '9@forty', now: ['8@what'], wait: '@what' }, 122, H) + bar(30, 40, Y3, LG, '20 × 2 = 40', { on: 9, now: ['9@forty'], wait: '@forty' });
    s += part('<path class="own" d="M' + (B0 + 60 * U) + ',' + (Y1 + 32) + ' V' + (Y3 + 32) + '" stroke="' + LG + '" stroke-width="2.500" stroke-dasharray="6 6"/>', KP({ on: 9, now: [], wait: '@seventy' }));
    s += d.eq(X, 536, [{ v: 30, c: SM, o: { now: ['6@thirty'], wait: '@thirty' } }, '+', { v: 6, c: LG, o: { now: ['6@six'], wait: '@six' } }], { on: 6 }) + d.sg(X + 184, 536, '=', { on: 6, wait: '@is' }) + d.res(X + 242, 536, 36, { on: 6, now: ['6@is'], wait: '@is' }, 72);
    s += d.eq(X, 598, [{ v: 30, c: SM, o: { now: ['9@thirty'], wait: '@thirty' } }, '+', { v: 40, c: LG, o: { now: ['9@forty'], wait: '@forty' } }], { on: 9 }) + d.sg(X + 184, 598, '=', { on: 9, wait: '@is' }) + d.res(X + 242, 598, 70, { on: 9, now: ['9@seventy'], wait: '@seventy' }, 72) + tag(X + 300, 598, 'Slower than 60', { on: 9, now: ['9@slower'], wait: '@slower' });
    // the real runs, and the rule
    s += d.sheet(780, 508, 404, 134, { on: 7, now: [], wait: '@two' }) + d.tx(804, 536, 'Real seconds for a fair message', { on: 7, now: [], wait: '@two' }, { c: 'k' });
    [['Large alone', .256, .248, LG], ['The row', .138, .127, SM]].forEach(function (q, i) { var y = 574 + i * 42; s += d.tx(804, y, q[0], { on: 7, now: [], wait: i ? '@row' : '@real' }) + [q[1], q[2]].map(function (v, j) { return d.at(1010 + j * 110, y, v.toFixed(2), q[3], { on: 7, now: i ? ['7@half'] : [], wait: i ? '@half' : '@real' }, 82, 36); }).join(''); });
    s += tag(X + 300, 536, 'Good if few messages stop', { on: 10, now: ['10@few'], wait: '@saves' });
    return { s: s, dy: 0 };
  };
})();

/* Steps 8 to 11: the order in rounds, the four problems with the sum of the prices, the circle, and the rounds with no yes. All answers, the way of the circle and the sum: labs/w09/plan_rounds.py */
(function () {
  var k = KIT, S = k.S, w = k.work, v = k.studio, d = k.d3, L = k.when, n = k.nums, NC = n.C, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, bold = 'font-weight:650';
  var A = function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; }, none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  var hop = function (id, a, at, up) { v.move(id, true, [[0, a], [at, a, v.IO], [at + 240, Object.assign({}, a, { y: a.y - (up || 18) }), v.IO], [at + 540, a]]); };
  var XC = [276, 506, 736], NM = ['Receipt', 'Payment', 'Bill'], CO = ['violet', 'sky', 'sky'], block = function (id, i) { return v.solid(id, NM[i], 136, 84, CO[i], { d: 34, fs: 28 }); };
  // the answer of one step in one round: no is quiet, yes is green, ? is open
  function says(i, y, a, o) { var x = XC[i] - 45; return a === '?' ? part('<rect class="own" x="' + x + '" y="' + (y - 22) + '" width="90" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(XC[i], y + 8.4, '?', { a: 'middle', s: bold }), KP(o)) : part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="102" height="56" rx="13"/><rect x="' + x + '" y="' + (y - 22) + '" width="90" height="44" rx="10" fill="' + (a === 'yes' ? NC.green : '#E3E8F1') + '"/>' + text(XC[i], y + 8.4, a, { a: 'middle', s: bold + (a === 'yes' ? ';fill:#fff' : '') }), KP(o)); }
  function round(y, s, o) { return part('<rect class="sheet" x="96" y="' + (y - 32) + '" width="732" height="64" rx="12"/>' + text(116, y + 8.4, s, B), KP(o)); }
  function needs(i, y, o) { return part(arrow('M' + (XC[i] + 78) + ',' + y + ' H' + (XC[i + 1] - 92), [XC[i + 1] - 80, y], NAVY), Object.assign({}, o, { cls: 'draw keep' })) + part(text(XC[i] + 116, y - 16, 'needs', { a: 'middle', c: 'k' }), KP(o)); }
  function gap(x, y, W, H, s, o) { return part('<rect class="own" x="' + (x - W / 2) + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="14" fill="#F6F9FE" stroke="#A9BDDD" stroke-width="2" stroke-dasharray="7 6"/>' + (s ? text(x, y + 8.4, s, { a: 'middle', c: 'k' }) : ''), KP(o)); }

  // step 8: three rounds by hand
  S[8] = function () {
    k.dir = 'bill-app';
    var s = '', Y = 164, YR = [308, 382, 456], NX = 1030, NY = [186, 294, 402], P = function (i) { return { x: XC[i], y: Y, rx: -10, ry: -8 }; }, Z = function (q) { return { x: NX, y: NY[q], rx: -10, ry: -8 }; }, SLOT = [2, 1, 0], OUT = [7, 6, 4];
    s += part(text(96, 172, 'The plan', B), KP(A(1, 0))) + XC.map(function (x, i) { return gap(x, Y, 132, 80, NM[i], A(OUT[i], ['@goes', '@second', '@goes'][i])); }).join('') + needs(0, Y, A(3, '@needs')) + needs(1, Y, A(3, '@needs#2'));
    s += part(label(506, 242, 'Are all your values there?'), A(2, '@question', ['2@question'])) + part(text(NX, 128, 'The new row', { a: 'middle', s: bold }), KP(A(2, 0))) + NY.map(function (y, q) { return part(text(910, y + 9, q + 1, { a: 'middle', s: bold + ';font-size:27px' }), KP(A(2, 0))) + gap(NX, y, 132, 80, '', A(2, 0)); }).join('');
    s += round(YR[0], 'Round 1', A(3, 0)) + says(0, YR[0], 'no', A(3, '@no', ['3@no'])) + says(1, YR[0], 'no', A(3, '@no#2', ['3@no#2'])) + says(2, YR[0], '?', { on: 3, wait: '@no#2', off: '4@yes' }) + says(2, YR[0], 'yes', A(4, '@yes', ['4@yes']));
    s += round(YR[1], 'Round 2', A(5, 0)) + says(0, YR[1], 'no', A(5, '@no', ['5@no'])) + says(1, YR[1], '?', { on: 5, wait: '@what', off: '6@yes' }) + says(1, YR[1], 'yes', A(6, '@yes', ['6@yes'])) + part(text(XC[2], YR[1] + 8, 'in the new row', { a: 'middle', c: 'k' }), KP(A(5, 0)));
    s += round(YR[2], 'Round 3', A(7, 0)) + says(0, YR[2], 'yes', A(7, '@has', ['7@has'])) + [1, 2].map(function (i) { return part(text(XC[i], YR[2] + 8, 'in the new row', { a: 'middle', c: 'k' }), KP(A(7, 0))); }).join('');
    s += w.term(96, 508, 732, 128, 'Terminal: one line of the output', { on: 8, wait: 0 }) + w.typ('tyr8', 108, 576, 708, '$ uv run python plan_rounds.py', { on: 8, wait: 0 }, 60, 44) + w.cmd(108, 612, 708, "order: ['bill', 'payment', 'receipt']", { on: 8, now: ['8@right'], wait: '@arrows' });
    s += part('<rect class="hl" x="872" y="502" width="318" height="106" rx="13"/><rect class="sheet" x="878" y="508" width="306" height="94" rx="10"/><path d="M878,518 v74" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/>' + text(902, 547, 'Topological sort', B) + text(902, 581, 'The arrows give the order', { c: 'k' }), KP(A(9, '@topological', ['9@topological'])));
    s += v.scene([0, 1, 2].map(function (i) { return block('u8' + i, i); }).join(''), { on: 0 }, 'u8c', d.CAM);
    var way = function (i, at) { var a = P(i), z = Z(SLOT[i]); return [[0, a], [at, a, v.IO], [at + 240, Object.assign({}, a, { z: 80 }), v.IO], [at + 820, Object.assign({}, z, { z: 80 }), v.IO], [at + 1060, z]]; };
    return k.typed({ s: s, dy: 0, go: d.go(9, function (m) { [0, 1, 2].forEach(function (i) { v.move('u8' + i, false, [[0, m >= OUT[i] ? Z(SLOT[i]) : P(i)]]); }); }, {
      1: function () { ['@receipt', '@payment', '@bill'].forEach(function (q, i) { v.move('u8' + i, true, v.drop(P(i), L(1, q, 0), 480, 40)); }); },
      3: function () { hop('u80', P(0), L(3, '@receipt', 0)); hop('u81', P(1), L(3, '@payment#2', 0)); },
      4: function () { v.move('u82', true, way(2, L(4, '@goes', 0))); },
      6: function () { hop('u82', Z(0), L(6, '@bill', 0)); v.move('u81', true, way(1, L(6, '@second', 0) - 300)); },
      7: function () { hop('u81', Z(1), L(7, '@payment', 0)); v.move('u80', true, way(0, L(7, '@goes', 0))); }
    }) }, 9);
  };

  // step 9: four problems, each with a small example. Then the sum of the prices
  S[9] = function () {
    var s = '', X = 85, W = 1099, Y = 104, H = 72, M = 560, R = [['A value that nobody gives', '$input.NEW_ACCOUNT_ID', 2, '@reads', '@account'], ['A step that is not in the plan', '$approve.answer', 3, '@another', '@not'], ['Steps in a circle', 'The bill waits for the receipt', 4, '@wait', '@circle'], ['A price over the limit', 'Add the top prices first', 5, '@costs', '@add']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'Problem', B) + text(M + 16, Y + 35, 'Example', B), KP({ on: 0, now: ['1@four'] }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '') + part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 7) + '" width="430" height="58" rx="9"/>' + k.xmark(X + 40, y + 36) + text(X + 66, y + 44, r[0]), KP(A(r[2], r[3], [r[2] + r[3]]))) + part('<rect class="hl" x="' + M + '" y="' + (y + 7) + '" width="610" height="58" rx="9"/>' + text(M + 16, y + 44, r[1], B), KP(A(r[2], r[4], [r[2] + r[4]]))); });
    // the six steps of the plan of Victor, each with its top price in cents
    s += part('<rect class="sheet" x="' + X + '" y="468" width="' + W + '" height="168" rx="12"/>' + text(X + 28, 506, 'The top prices in cents', B), KP(A(6, 0)));
    [['Bill', 4, '@four'], ['Find old', 0, '@only'], ['Cancel', 0, '@only'], ['Balance', 0, '@only'], ['Pay', 0, '@only'], ['Receipt', 2, '@two#2']].forEach(function (q, i) { var x = 113 + i * 112; s += part(text(x + 36, 544, q[0], { a: 'middle', c: 'k' }), KP(A(6, 0))) + part(n.chip(x, 578, 72, q[1], NC.blue, 44), KP(A(6, q[2]))) + (i ? part(text(x - 20, 587, '+', { a: 'middle', s: bold }), KP(A(6, 0))) : ''); });
    s += part(text(766, 587, '=', { a: 'middle', s: bold }) + text(800, 587, '6 cents', { s: bold + ';font-size:27px' }), KP(A(7, '@six'))) + part(text(962, 587, 'Limit: 5 cents', B), KP(A(7, '@limit', ['7@limit']))) + part(label(0, 520, 'No step runs', null, { right: 1130 }), A(7, '@no', ['7@runs']));
    return { s: s, dy: 6 };
  };

  // step 10: one value changes, and the three steps wait for each other
  S[10] = function () {
    var s = '', Q = [[500, 412, 0], [180, 412, 1], [340, 196, 2]], P = function (i) { return { x: Q[i][0], y: Q[i][1], rx: -10, ry: -8 }; }, X = 650, W = 534, l = function (i, h, o, c) { return w.src(X + 12, 306 + i * 38, W - 24, i > 2 ? 3 : i + 1, h, o, c); };
    s += part(arrow('M412,412 H282', [270, 412], NAVY, { a: 180 }), { on: 3, cls: 'draw keep', wait: '@waits' }) + part(arrow('M210,350 L282,262', [292, 250], NAVY, { a: -51 }), { on: 3, cls: 'draw keep', wait: '@waits#2' }) + part(arrow('M392,262 L458,344', [467, 356], '#C0583F', { a: 51, w: 4 }), { on: 4, cls: 'draw keep', wait: '@waits' });
    s += part(text(340, 446, 'waits for', { a: 'middle', c: 'k' }), KP(A(3, '@waits'))) + part(text(236, 296, 'waits for', { a: 'end', c: 'k' }), KP(A(3, '@waits#2'))) + part(text(444, 296, 'waits for', { c: 'k' }), KP(A(4, '@waits')));
    s += part(label(340, 520, 'No step can be first'), A(4, '@so', ['4@first']));
    s += w.card(X, 112, W, ['Each step alone looks good', 'Together they can be a circle'], A(1, '@each', ['1@alone']), NAVY);
    s += w.ide(X, 232, W, 236, 'plan_rounds.py', A(1, '@looks'), 'step: what it reads') + l(0, C.s('"receipt"') + ': [' + C.s('"payment"') + ']', A(1, '@looks', ['3@receipt'])) + l(1, C.s('"payment"') + ': [' + C.s('"bill"') + ']', A(1, '@looks', ['3@payment#2'])) + l(2, C.s('"bill"') + ': []', { on: 1, wait: '@looks', off: '2@change' }) + l(2, C.s('"bill"') + ': []', A(2, '@change'), 'del') + l(3, C.s('"bill"') + ': [' + C.s('"receipt"') + ']', A(2, '@reads', ['2@reads', '4@bill']), 'add');
    s += w.card(X, 488, W, ['One value is new', 'The bill now reads from the receipt'], A(2, '@now', ['2@receipt']), BAD);
    s += v.scene([0, 1, 2].map(function (i) { return block('u10' + i, i); }).join(''), { on: 0 }, 'u10c', d.CAM);
    return { s: s, dy: 6, go: d.go(4, function () { [0, 1, 2].forEach(function (i) { v.move('u10' + i, false, [[0, P(i)]]); }); }, {
      1: function () { [0, 1, 2].forEach(function (i) { v.move('u10' + i, true, v.drop(P(i), 200 + i * 220, 480, 60)); }); },
      2: function () { hop('u102', P(2), L(2, '@bill', 0)); }, 3: function () { hop('u100', P(0), L(3, '@receipt', 0)); hop('u101', P(1), L(3, '@payment#2', 0)); }, 4: function () { hop('u102', P(2), L(4, '@bill', 0)); }
    }) };
  };

  // step 11: the rounds of the circle: no yes. Then the way through the arrows
  S[11] = function () {
    k.dir = 'bill-app';
    var s = '', Y = 158, YR = [294, 366, 438], RX = 852, RW = 332, P = function (i) { return { x: XC[i], y: Y, rx: -10, ry: -8 }; };
    s += part(text(96, 166, 'The plan', B), KP(A(0))) + needs(0, Y, A(0)) + needs(1, Y, A(0)) + part(arrow('M736,206 V232 H276 V220', [276, 208], '#C0583F', { a: -90, w: 4 }), { on: 0, cls: 'keep' }) + part('<rect class="own" x="466" y="218" width="80" height="28" fill="#fff"/>' + text(506, 240, 'needs', { a: 'middle', c: 'k' }), KP(A(0)));
    s += round(YR[0], 'Round 1', A(1, 0)) + ['@no', '@no#2', '@no#3'].map(function (q, i) { return says(i, YR[0], 'no', A(1, q, ['1' + q])); }).join('');
    s += round(YR[1], 'Round 2', A(2, 0)) + [0, 1, 2].map(function (i) { return says(i, YR[1], '?', { on: 2, wait: '@what', off: '3@same' }) + says(i, YR[1], 'no', A(3, L(3, '@same', 0) + i * 160, ['3@answers'])); }).join('');
    s += round(YR[2], 'And so on', A(3, '@stays')) + [0, 1, 2].map(function (i) { return says(i, YR[2], 'no', A(3, L(3, '@ever', 0) - 300 + i * 120)); }).join('');
    s += w.card(RX, 108, RW, ['The new row', 'It is empty'], A(1, 0, ['3@new']), '#8DA3C4') + w.card(RX, 218, RW, ['Steps are left, and no yes', 'This is a circle'], A(4, '@this', ['4@circle']), '#C0583F') + w.card(RX, 328, RW, ['No other order helps', 'One arrow must change'], A(5, '@no', ['5@change']), GREEN) + w.card(RX, 438, RW, ['Bill comes two times', 'The way is closed'], A(7, '@first', ['7@second']), '#C0583F');
    s += w.term(96, 490, 732, 146, 'Terminal: one line of the output', { on: 6, wait: 0 }) + w.typ('tyr11', 108, 558, 708, '$ uv run python plan_rounds.py', { on: 6, wait: 0 }, 60, 44) + w.cmd(108, 594, 708, 'order: none: bill -&gt; receipt -&gt; payment -&gt; bill', { on: 6, now: ['8@error', '8@names'], wait: '@bill#2' }, 1);
    s += part(label(1018, 586, 'Change one of these arrows'), A(8, '@which', ['8@which']));
    s += v.scene([0, 1, 2].map(function (i) { return block('u11' + i, i); }).join('') + v.solid('u11x', 'Bill', 136, 84, 'clay', { d: 34, fs: 28 }), { on: 0 }, 'u11c', d.CAM);
    return k.typed({ s: s, dy: 0, go: d.go(8, function (m) { [0, 1].forEach(function (i) { v.move('u11' + i, false, [[0, P(i)]]); }); put('u112', m < 7, P(2)); put('u11x', m >= 7, P(2)); }, {
      1: function () { [0, 1, 2].forEach(function (i) { hop('u11' + i, P(i), L(1, ['@receipt', '@payment', '@bill'][i], 0)); }); },
      6: function () { var a = P(2), b = L(6, '@bill', 0), c = Math.max(b + 560, L(6, '@bill#2', 0)), u = Object.assign({}, a, { y: a.y - 18 }); v.move('u112', true, [[0, a], [b, a, v.IO], [b + 240, u, v.IO], [b + 540, a, v.IO], [c, a, v.IO], [c + 240, u, v.IO], [c + 540, a]]); hop('u110', P(0), L(6, '@receipt', 0)); hop('u111', P(1), L(6, '@payment', 0)); },
      7: function () { var a = P(2), b = L(7, '@second', 0); d.swap('u112', 'u11x', [[0, a], [b, a, v.IO], [b + 240, Object.assign({}, a, { y: a.y - 18 }), v.IO], [b + 540, a]], b + 200); }
    }) }, 8);
  };
})();

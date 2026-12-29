/* Steps 11, 12 and 14: what a longer run costs. One table with the calls as rows goes through steps 11 and 12: the start violet, the lines of a turn blue; below each column stands how often you pay for it.
   Numbers: labs/w08/loop_cost.py */
(function () {
  var k = KIT, S = k.S, w = k.work, KP = w.KP, B = w.B, part = k.part, text = k.text, L = k.when, n = k.nums, C = n.C, ST = C.violet, TU = C.blue, FI = C.ochre, X0 = 224, Z = .58, W0 = 500 * Z, W1 = 150 * Z, SX = 1010, SW = 130, Y = function (r) { return 184 + r * 48; }, f = function (v) { return ('' + v).replace(/\B(?=(\d{3})+$)/g, ','); };
  var cx = function (c) { return c ? X0 + W0 + W1 * (c - .5) : X0 + W0 / 2; };
  // one part of a call: c = 0 the start, else the lines of turn c
  var piece = function (r, c, o) { var x = c ? X0 + W0 + W1 * (c - 1) : X0; return part('<rect class="hl" x="' + (x - 3) + '" y="' + (Y(r) - 24) + '" width="' + ((c ? W1 : W0) + 6) + '" height="48" rx="11"/>' + n.chip(x + 2, Y(r), (c ? W1 : W0) - 4, c ? 150 : 500, c ? TU : ST, 38), KP(o)); };
  var name = function (r, o) { return w.txt(120, Y(r) + 8, 'Call ' + (r + 1), o); }, size = function (r, v, o) { return part(n.chip(SX, Y(r), SW, f(v), C.navy, 38), KP(o)); };
  var ask = function (x, y, W, o) { return part('<rect class="own" x="' + x + '" y="' + (y - 19) + '" width="' + W + '" height="38" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 8.2, '?', { a: 'middle', s: w.bold }), KP(o)); };
  // the sheet: rows calls and one row "Paid"
  var sheet = function (rows, o) { var H = 58 + rows * 48 + 54; return part('<rect class="sheet" x="96" y="104" width="1088" height="' + H + '" rx="12"/><path class="rule" d="M116,150 H1164"/><path class="rule" d="M116,' + (Y(rows) - 26) + ' H1164"/>' + text(SX + SW / 2, 136, 'Tokens', { a: 'middle', s: w.bold }), KP(o)); };
  var heads = function (c, o) { return w.txt(cx(c), 136, c ? 'Turn ' + c : 'Start', o, { a: 'middle', s: w.bold }); };
  var times = function (rows, c, v, o) { return part(n.chip(cx(c) - 30, Y(rows) + 2, 60, v + ' ×', '', 38), KP(o)); };

  S[11] = function () {
    var s = sheet(3, { on: 0 }), r = 3;
    s += [0, 1, 2].map(function (i) { return name(i, { on: 0, now: [] }); }).join('') + w.txt(120, Y(3) + 10, 'You pay', { on: 6, wait: '@pay' }, B) + heads(0, { on: 2, wait: 0 }) + heads(1, { on: 3, wait: '@turn' }) + heads(2, { on: 4, wait: '@third' });
    s += piece(0, 0, { on: 2, now: ['2@five', '6@five', '7@them'], wait: '@five' }) + size(0, 500, { on: 2, now: [], wait: '@five' });
    s += piece(1, 0, { on: 3, now: ['6@five', '7@them'], wait: '@each' }) + piece(1, 1, { on: 3, now: ['3@one', '4@second', '8@two'], wait: '@one' }) + size(1, 650, { on: 4, now: [], wait: '@six' }) + ask(SX, Y(1), SW, { on: 3, off: '4@six', wait: '@list' });
    s += piece(2, 0, { on: 4, now: ['6@five', '7@them'], wait: '@third' }) + piece(2, 1, { on: 4, now: ['8@three'], wait: L(4, '@third', 0) + 200 }) + piece(2, 2, { on: 4, now: ['4@third'], wait: L(4, '@third', 0) + 400 }) + ask(SX, Y(2), SW, { on: 4, off: '5@eight', wait: '@third' }) + size(2, 800, { on: 5, now: ['5@eight'], wait: '@eight' });
    s += times(3, 0, 3, { on: 7, now: ['7@three'], wait: '@three' }) + times(3, 1, 2, { on: 8, now: ['8@two#2'], wait: '@two#2' }) + times(3, 2, 1, { on: 8, now: [], wait: '@two#2+500' });
    // what one turn adds, and the calculations
    s += part('<rect class="hl" x="694" y="404" width="466" height="122" rx="15"/><rect class="sheet" x="700" y="410" width="454" height="110" rx="12"/>' + text(724, 446, 'Turn 1 adds two messages', B) + n.chip(724, 486, 118, 'Request', TU, 40) + text(860, 494, '+') + n.chip(890, 486, 104, 'Result', TU, 40) + text(1012, 494, '=') + text(1036, 494, '150', B), KP({ on: 3, now: ['3@request'], wait: '@adds' }));
    var row = function (y, t, o, it) { return w.txt(96, y + 8, t, o, B) + n.eq(208, y, it); };
    s += row(428, 'Call 2', { on: 4, wait: '@second' }, [{ v: 500, c: ST, o: { on: 4, wait: '@second' } }, '+', { v: 150, c: TU, o: { on: 4, wait: L(4, '@second', 0) + 250 } }, '=', { v: 650, big: 1, o: { on: 4, now: ['4@six'], wait: '@six' } }]);
    s += row(488, 'Call 3', { on: 4, wait: '@third' }, [{ v: 650, c: '', o: { on: 4, wait: '@third' } }, '+', { v: 150, c: TU, o: { on: 4, wait: '@third' } }, '=', { v: 800, big: 1, o: { on: 5, now: ['5@eight'], wait: '@eight' } }]);
    s += row(548, 'All', { on: 5, wait: '@together' }, [{ v: 500, c: '', o: { on: 5, wait: '@together' } }, '+', { v: 650, c: '', o: { on: 5, wait: L(5, '@together', 0) + 250 } }, '+', { v: 800, c: '', o: { on: 5, wait: L(5, '@together', 0) + 500 } }, '=', { v: '1,950', w: 104, big: 1, o: { on: 5, now: ['5@one'], wait: '@one' } }]);
    s += w.note(1184, 638, 'Example numbers', { on: 1, wait: '@example' }, 'end') + w.ltag('Three calls: what do they cost?', 96, 428, { on: 1, off: 3, now: ['1@cost'], wait: '@longer' });
    return { s: s, dy: 0 };
  };

  S[12] = function () {
    var R = 6, V = [500, 650, 800, 950, 1100, 1250], s = sheet(R, { on: 0 }), r, c, i, PX = [5, 4, 3, 2, 1], PW = [[3, '@five'], [4, '@four'], [4, '@three'], [4, '@two#2'], [4, '@one']];
    for (r = 0; r < R; r++) { var o = r < 3 ? { on: 0, now: [] } : { on: 1, now: [], wait: L(1, '@six', 0) + (r - 3) * 220 }; s += name(r, o) + size(r, V[r], o); for (c = 0; c <= r; c++) s += piece(r, c, Object.assign({}, o, { now: c ? [c === 1 ? '3@lines' : c === 2 ? '4@lines' : ''].filter(Boolean).concat(c < r ? ['11@old'] : []) : ['2@start', '2@five'].concat(r ? ['11@old'] : []) })); }
    s += heads(0, { on: 0 }) + PX.map(function (_, i) { return heads(i + 1, i < 2 ? { on: 0 } : { on: 1, wait: L(1, '@six', 0) + (i - 2) * 220 }); }).join('');
    s += w.txt(120, Y(R) + 10, 'You pay', { on: 2, wait: 0 }, B) + times(R, 0, 6, { on: 2, now: ['2@six'], wait: '@six' }) + PX.map(function (v, i) { return times(R, i + 1, v, { on: PW[i][0], now: ['5@' + ['five', 'four', 'three', 'two', 'one'][i]], wait: PW[i][1] }) + (i ? w.txt(X0 + W0 + W1 * i, Y(R) + 10, '+', { on: 5, wait: '@' + ['', 'four', 'three', 'two', 'one'][i] }, { a: 'middle', s: w.bold }) : ''); }).join('') + part(n.chip(SX, Y(R) + 2, SW, '= 15', TU, 40), KP({ on: 5, now: ['5@fifteen'], wait: '@fifteen' }));
    // the calculation
    s += w.txt(96, 558, 'Start', { on: 2, wait: '@start' }, B) + n.eq(170, 550, [{ v: 500, c: ST, o: { on: 2, wait: '@five' } }, '×', { v: 6, w: 52, o: { on: 2, wait: '@six' } }, '=', { v: '3,000', w: 100, big: 1, o: { on: 2, now: ['2@three', '7@start'], wait: '@three' } }]);
    s += w.txt(96, 614, 'Turns', { on: 6, wait: 0 }, B) + n.eq(170, 606, [{ v: 150, c: TU, o: { on: 6, wait: '@one' } }, '×', { v: 15, w: 52, o: { on: 6, wait: '@fifteen' } }, '=', { v: '2,250', w: 100, big: 1, o: { on: 6, now: ['6@two', '7@start'], wait: '@two' } }]);
    s += n.eq(536, 550, [{ v: '3,000', w: 92, c: ST, o: { on: 7, wait: '@start' } }, '+', { v: '2,250', w: 92, c: TU, o: { on: 7, wait: L(7, '@start', 0) + 300 } }, '=', { v: '5,250', w: 104, big: 1, o: { on: 7, now: ['7@five'], wait: '@five' } }]);
    s += w.ltag('3 calls: 2 + 1 = 3 times', 536, 606, { on: 5, off: 8, now: ['5@only'], wait: '@with' }) + w.ltag('2 × the calls, 2.7 × the tokens', 536, 606, { on: 8, off: '10@again', now: ['8@more'], wait: '@much' }) + w.ltag('2 × again, now 3 × the tokens', 536, 606, { on: 10, now: ['10@three'], wait: '@again+300' });
    s += [['3 calls', '1,950', { on: 0, now: ['8@calls'] }], ['6 calls', '5,250', { on: 7, now: ['8@calls'], wait: '@five' }], ['12 calls', '15,900', { on: 9, now: ['9@fifteen'], wait: '@fifteen' }]].map(function (q, i) { var y = 543 + i * 32; return part('<rect class="hl" x="948" y="' + (y - 24) + '" width="236" height="32" rx="8"/>' + text(960, y, q[0]) + text(1172, y, q[1], { a: 'end', s: w.bold }), KP(q[2])); }).join('');
    s += ask(1100, 571, 72, { on: 1, off: '7@five', wait: '@twice' }) + part(text(960, 575, '6 calls'), KP({ on: 1, off: '7@five', wait: '@twice' })) + w.note(1172, 638, '12 × 500 + 66 × 150', { on: 9, wait: '@fifteen' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 14: one long file in turn 1; two sums under one limit
  S[14] = function () {
    var s = '', Q = .1, H = 43, y = function (r) { return 176 + r * H; }, x0 = 224, A = [500, 650, 800, 950, 1100, 1250], AS = [500, 1150, 1950, 2900, 4000, 5250], F = [500, 5500, 5650, 5800, 5950], FS = [500, 6000, 11650, 17450, 23400], r, i, off = { on: 0, off: '3@file' };
    var rc = function (x, r, ww, c, o, t) { return part('<rect class="hl" x="' + (x - 4) + '" y="' + (y(r) - 21) + '" width="' + (ww + 8) + '" height="42" rx="10"/><rect x="' + x + '" y="' + (y(r) - 17) + '" width="' + ww + '" height="34" rx="6" fill="' + c + '"/>' + (t ? text(x + ww / 2, y(r) + 8, t, { a: 'middle', s: 'font-weight:650;fill:#fff' }) : ''), KP(o)); };
    s += part('<rect class="sheet" x="96" y="104" width="1088" height="312" rx="12"/><path class="rule" d="M116,150 H1164"/>' + text(120, 136, 'Call', B) + '<rect x="224" y="118" width="22" height="22" rx="5" fill="' + ST + '"/>' + text(256, 136, 'Start') + '<rect x="336" y="118" width="22" height="22" rx="5" fill="' + TU + '"/>' + text(368, 136, 'Lines of a turn') + text(936, 136, 'Tokens', { a: 'middle', s: w.bold }) + text(1090, 136, 'Sum so far', { a: 'middle', s: w.bold }), KP({ on: 0 }));
    s += part('<rect x="560" y="118" width="22" height="22" rx="5" fill="' + FI + '"/>' + text(592, 136, 'The long file'), KP({ on: 3, now: ['3@file'], wait: '@file' }));
    for (r = 0; r < 6; r++) {
      s += w.txt(120, y(r) + 8, 'Call ' + (r + 1), { on: 0, now: [] }) + rc(x0, r, 50, ST, r < 5 ? { on: 0, now: [] } : off);
      for (i = 0; i < r; i++) s += rc(x0 + 54 + i * 19, r, 15, TU, Object.assign({}, off, { now: [] }));
      s += w.txt(936, y(r) + 8, f(A[r]), off, { a: 'middle' }) + w.txt(1090, y(r) + 8, f(AS[r]), Object.assign({}, off, { now: r === 5 ? ['2@five'] : [] }), { a: 'middle', s: r === 5 ? w.bold : '' });
      if (r && r < 5) { var ao = r === 1 ? { on: 3, now: ['3@five', '5@four', '6@four'], wait: '@five' } : { on: 4, now: ['5@four', '6@four'], wait: L(4, '@again', 0) + r * 120 }; s += rc(x0 + 54, r, 500, FI, ao, r === 1 ? 'File: 5,000' : '5,000 again'); for (i = 1; i < r; i++) s += rc(x0 + 558 + (i - 1) * 19, r, 15, TU, { on: 4, now: ['7@lines'], wait: L(4, '@again', 0) + r * 120 }); }
      if (r < 5) s += w.txt(936, y(r) + 8, f(F[r]), { on: r ? 7 : 3, now: [], wait: r ? '@top' : '@file' }, { a: 'middle' }) + w.txt(1090, y(r) + 8, f(FS[r]), { on: r ? 7 : 3, now: r === 4 ? ['7@sum', '8@sum'] : [], wait: r ? L(7, '@sum', 0) + r * 100 : '@file' }, { a: 'middle', s: r === 4 ? 'font-weight:650;fill:' + k.BAD : '' });
    }
    s += part('<rect class="own" x="' + x0 + '" y="' + (y(5) - 17) + '" width="640" height="34" rx="8" fill="#F3F5F9" stroke="#9AA5B8" stroke-width="2" stroke-dasharray="6 5"/>' + text(x0 + 320, y(5) + 8, 'does not start', { a: 'middle', s: w.bold }), KP({ on: 8, now: ['8@start'], wait: '@not' }));
    // the file alone
    s += w.ltag('Limit 1: 6 calls', 96, 456, { on: 1, off: 5, now: ['1@calls'], wait: '@number' }) + w.ltag('Limit 2: 20,000 tokens. Why?', 312, 456, { on: 1, off: 5, now: ['1@tokens'], wait: '@why' });
    s += w.txt(96, 464, 'The file alone', { on: 5, wait: '@file' }, B) + n.eq(270, 456, [{ v: 4, w: 56, o: { on: 5, now: ['6@four'], wait: '@four' } }, '×', { v: '5,000', w: 96, c: FI, o: { on: 5, now: ['6@five'], wait: '@file' } }]) + n.eq(468, 456, ['=', { v: '20,000', w: 118, big: 1, o: { on: 6, now: ['6@twenty'], wait: '@twenty' } }]) + ask(512, 456, 118, { on: 5, off: '6@twenty', wait: '@cost' });
    s += w.ltag('6 calls: allowed', 656, 456, { on: 9, now: [], wait: '@allowed' }) + w.ltag('Too expensive: 23,400', 880, 456, { on: 9, now: ['9@expensive'], wait: '@sum' });
    // two sums under one limit: 25,000 tokens = 850 units
    var gx = 260, u = .034, bar = function (Y, v, c, o, from) { return part('<rect class="hl" x="' + (gx + (from || 0) * u - 4) + '" y="' + (Y - 21) + '" width="' + (v * u + 8) + '" height="42" rx="10"/><rect x="' + (gx + (from || 0) * u) + '" y="' + (Y - 16) + '" width="' + v * u + '" height="32" rx="6" fill="' + c + '"/>', KP(o)); }, tr = function (Y, t, o) { return part('<rect x="' + gx + '" y="' + (Y - 16) + '" width="850" height="32" rx="6" fill="' + C.pale + '"/>' + text(96, Y + 8, t), KP(o)); };
    s += tr(548, 'Short lines', { on: 0, now: [] }) + bar(548, 5250, TU, { on: 2, now: ['2@five'], wait: '@five' }) + w.txt(gx + 5250 * u + 16, 556, '5,250', { on: 2, wait: '@five' }, B) + tr(604, 'With the file', { on: 3, now: [], wait: '@file' }) + [0, 1, 2, 3].map(function (i) { return bar(604, 5000 - 40, FI, { on: 4, now: ['6@twenty'], wait: L(4, '@again', 0) + 200 + i * 350 }, i * 5000); }).join('') + bar(604, 3400, C.clay, { on: 7, now: ['7@over'], wait: '@other' }, 20000) + w.txt(gx + 23400 * u + 14, 612, '23,400', { on: 7, wait: '@sum' }, { s: 'font-weight:650;fill:' + k.BAD });
    s += part('<path class="own" d="M' + (gx + 20000 * u) + ',516 V632" stroke="' + C.navy + '" stroke-width="4" stroke-linecap="round"/>' + text(gx + 20000 * u, 506, 'Limit: 20,000', { a: 'middle', s: w.bold }), KP({ on: 1, now: ['2@far', '7@limit'], wait: '@limit#2' }));
    return { s: s, dy: 0 };
  };
})();

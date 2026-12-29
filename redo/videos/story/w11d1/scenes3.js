/* Steps 10 to 12: the two costs. One chart stays at the same place: the vendor is ochre and goes up, the rented computer is blue and flat.
   The numbers are the example of labs/w11/cost_shape.py: 500 tokens in one message, $1 for a million tokens, $2 an hour, 730 hours a month. */
(function () {
  var k = KIT, S = k.S, n = k.nums, C = n.C, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, KP = w.KP, B = w.B, NAVY = k.NAVY, VEN = C.ochre, COM = '#4F83D9';
  var x0 = 164, y0 = 440, ux = 94, uy = 280 / 3000, X = function (m) { return x0 + m * ux; }, Y = function (c) { return y0 - c * uy; }, R = 624, RW = 560;
  var axes = function (o) { return part('<path d="M' + x0 + ',122 V' + y0 + ' H' + (X(4.5) + 6) + '" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' + k.small(X(2.25), y0 + 60, 'Messages in a month', 'middle') + k.small(x0 - 14, 128, 'Cost', 'end'), KP(o)); };
  var dollars = function (o) { return part([1000, 2000, 3000].map(function (c) { return '<path d="M' + x0 + ',' + Y(c) + ' H' + X(4.5) + '" stroke="#E3E7EF" stroke-width="1.6"/>' + k.small(x0 - 14, Y(c) + 7, '$' + c / 1000 + ',000', 'end'); }).join(''), KP(o)); };
  var millions = function (o, list) { return part((list || [1, 2, 3, 4]).map(function (m) { return '<path d="M' + X(m) + ',' + (y0 - 6) + ' v12" stroke="#8793AC" stroke-width="2.4"/>' + k.small(X(m), y0 + 30, m + (m === 1 ? ' million' : ''), 'middle'); }).join(''), KP(o)); };
  var line = function (m, a, b, c, o, dash) { return part('<path d="M' + x0 + ',' + Y(a) + ' L' + X(m) + ',' + Y(b) + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"' + (dash ? ' stroke-dasharray="2 11"' : '') + '/>', Object.assign({ cls: dash ? 'keep' : 'draw keep' }, o)); };
  var name = function (x, y, s, o, a) { return part(text(x, y, s, { a: a || 'end', s: w.bold }), KP(o)); };
  var dot = function (m, c, col, o) { return part('<circle cx="' + X(m) + '" cy="' + Y(c) + '" r="9" fill="' + col + '" stroke="#fff" stroke-width="3"/>', KP(o)); };
  var meet = function (m, c, o) { return part('<path d="M' + X(m) + ',' + (Y(c) + 13) + ' V' + y0 + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6"/><circle cx="' + X(m) + '" cy="' + Y(c) + '" r="11" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>', KP(o)); };
  var ask = function (x, y, W, o) { return part('<rect class="own" x="' + x + '" y="' + (y - 22) + '" width="' + W + '" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 9, '?', { a: 'middle', s: w.bold + ';font-size:26px' }), KP(o)); };
  var price = function (y, c, a, b, o) { return part('<rect class="hl" x="' + (R + 12) + '" y="' + (y - 31) + '" width="' + (RW - 24) + '" height="44" rx="8"/><rect x="' + (R + 26) + '" y="' + (y - 18) + '" width="18" height="18" rx="5" fill="' + c + '"/>' + text(R + 58, y, a) + text(R + RW - 26, y, b, { a: 'end', s: w.bold }), KP(o)); };
  var prices = function (o1, o2, o3) { return w.paper(R, 112, RW, 160, 'Example prices', '#8793AC', o1) + price(208, VEN, 'Vendor: 1 million tokens', '$1', o2) + price(252, COM, 'Computer: 1 hour', '$2', o3); };

  // step 10: what the computer costs in one month
  S[10] = function () {
    var s = axes({ on: 0 }) + dollars({ on: 3, wait: '@example' }) + millions({ on: 2, wait: '@million' }, [1]);
    s += line(4.4, 0, 2200, VEN, { on: 1, now: ['1@grows'], wait: '@bill' }) + name(X(4.4), Y(2200) - 20, 'Vendor', { on: 1, now: ['1@closed'], wait: '@closed' });
    s += line(4.5, 1460, 1460, COM, { on: 2, now: ['2@same'], wait: '@costs' }) + name(x0 + 14, Y(1460) - 18, 'Rented computer', { on: 2, wait: '@computer' }, 'start');
    s += dot(.03, 1460, COM, { on: 2, now: [], wait: '@one' }) + dot(1, 1460, COM, { on: 2, now: [], wait: '@million' });
    s += w.card(R, 112, RW, ['A closed model', 'More messages, a larger bill'], { on: 1, off: 3, now: ['1@grows'], wait: '@bill' }, VEN) + w.card(R, 224, RW, ['A rented computer', '1 message or 1 million: the same price'], { on: 2, off: 3, now: ['2@same'], wait: '@rented' }, COM);
    s += prices({ on: 3, now: ['3@example'], wait: '@example' }, { on: 3, now: ['3@dollar'], wait: '@dollar' }, { on: 3, now: ['3@hour', '5@hour'], wait: '@two' });
    s += part('<rect class="sheet" x="' + R + '" y="296" width="' + RW + '" height="150" rx="12"/>' + text(R + 26, 338, 'The computer, one month', B), KP({ on: 4, wait: '@start' })) + n.eq(R + 26, 390, [{ v: '730 hours', w: 140, c: COM, o: { on: 4, now: ['4@hundred'], wait: '@seven' } }, '×', { v: '$2', w: 80, c: COM, o: { on: 5, now: ['5@two'], wait: '@two' } }, '=', { v: '$1,460', w: 120, big: 1, o: { on: 5, now: ['5@thousand'], wait: '@thousand' } }]);
    s += part(label(0, y0 + 108, 'The flat line stands at $1,460', null, { left: x0 }), { on: 5, now: ['5@thousand'], wait: L(5, '@thousand', 0) + 500 }) + dot(0, 1460, COM, { on: 5, now: [], wait: L(5, '@thousand', 0) + 500 });
    return { s: s, dy: 24 };
  };

  // step 11: the vendor, and how many messages pay for the computer
  S[11] = function () {
    var s = '', U = .5, BX = 300, by = 560, ty = function (i) { return 206 + i * 50; }, blk = function (i, W, t, o) { return part('<rect class="hl" x="' + (BX + i * 500 * U - 3) + '" y="' + (by + 35) + '" width="' + (W * U + 4) + '" height="48" rx="11"/><rect x="' + (BX + i * 500 * U + 1) + '" y="' + (by + 40) + '" width="' + (W * U - 3) + '" height="38" rx="8" fill="' + VEN + '"/>' + text(BX + i * 500 * U + W * U / 2, by + 67, t, { a: 'middle', s: w.bold + ';fill:#fff' }), KP(o)); };
    s += part('<rect x="' + (x0 + 3) + '" y="' + Y(3000) + '" width="' + (2.92 * ux - 5) + '" height="' + (y0 - Y(3000) - 2) + '" fill="' + VEN + '" fill-opacity=".12"/>', KP({ on: 8, now: [], wait: '@below' })) + part('<rect x="' + (X(2.92) + 2) + '" y="' + Y(3000) + '" width="' + (1.58 * ux - 2) + '" height="' + (y0 - Y(3000) - 2) + '" fill="' + COM + '" fill-opacity=".13"/>', KP({ on: 9, now: [], wait: '@above' }));
    s += axes({ on: 0 }) + dollars({ on: 0 }) + millions({ on: 0 }, [1]) + millions({ on: 3, wait: '@messages' }, [2, 3, 4]);
    s += line(4.4, 0, 2200, VEN, { on: 0, now: ['1@vendor'], cls: 'keep' }) + name(X(4.4), Y(2200) - 20, 'Vendor', { on: 0, now: ['1@vendor'] }) + line(4.5, 1460, 1460, COM, { on: 0, cls: 'keep', now: ['5@computer'] }) + name(x0 + 14, Y(1460) - 18, 'Computer: $1,460', { on: 0 }, 'start');
    // the tokens of one message, then of a million
    s += part('<rect class="sheet" x="' + R + '" y="112" width="' + RW + '" height="238" rx="12"/>' + text(R + 26, 152, 'The vendor: $1 for 1 million tokens', B) + '<path class="rule" d="M' + (R + 20) + ',170 H' + (R + RW - 20) + '"/>', KP({ on: 0, now: ['1@price'] }));
    [['1 message', '500 tokens', 2, '@one', '@five'], ['1 million messages', '500 million tokens', 3, '@one', '@five'], ['500 × $1', '$500', 4, '@one', '@five']].forEach(function (q, i) { s += part(text(R + 26, ty(i) + 8, q[0]), KP({ on: i < 2 ? 1 : 4, wait: i < 2 ? '@tokens' : q[3] })) + part(n.chip(R + RW - 26 - [150, 236, 100][i], ty(i), [150, 236, 100][i], q[1], VEN), KP({ on: q[2], now: [q[2] + q[4]].concat(i === 2 ? ['6@five'] : []), wait: q[4] })); });
    s += ask(R + RW - 176, ty(0), 150, { on: 1, off: '2@five', wait: '@tokens' }) + ask(R + RW - 176, ty(1), 150, { on: 1, off: '3@five', wait: '@tokens' });
    s += dot(1, 500, VEN, { on: 4, now: [], wait: '@five' }) + part(text(X(1) + 12, Y(500) + 34, '$500', B), KP({ on: 4, wait: '@five' }));
    // the question: how many blocks of $500 are in $1,460?
    s += part(text(R + 26, 390, 'How many million messages for $1,460?', B), KP({ on: 5, now: ['5@many'], wait: '@many' })) + n.eq(R + 26, 436, [{ v: '$1,460', w: 112, c: COM, o: { on: 6, now: ['6@computer'], wait: '@price' } }, '÷', { v: '$500', w: 100, c: VEN, o: { on: 6, now: ['6@five'], wait: '@five' } }]) + part(text(R + 306, 445, '=', { a: 'middle', s: w.bold + ';font-size:26px;fill:#4A5876' }), KP({ on: 6, wait: '@five' })) + ask(R + 330, 436, 110, { on: 5, off: '6@almost', wait: '@many' }) + part('<rect class="hl" x="' + (R + 324) + '" y="408" width="122" height="56" rx="13"/><rect class="sheet" x="' + (R + 330) + '" y="414" width="110" height="44" rx="10"/>' + text(R + 385, 445, '2.9', { a: 'middle', s: w.bold + ';font-size:26px' }), KP({ on: 6, now: ['6@almost'], wait: '@almost' }));
    s += part(text(BX - 16, by + 21, 'The computer', { a: 'end', s: w.bold }) + '<rect class="hl" x="' + (BX - 5) + '" y="' + (by - 11) + '" width="' + (1460 * U + 10) + '" height="48" rx="11"/><rect x="' + BX + '" y="' + (by - 6) + '" width="' + 1460 * U + '" height="38" rx="8" fill="' + COM + '"/>' + text(BX + 1460 * U / 2, by + 21, '$1,460', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 5, now: ['5@computer'], wait: '@computer' }));
    s += part(text(BX - 16, by + 67, 'The vendor', { a: 'end', s: w.bold }), KP({ on: 6, wait: '@divide' })) + blk(0, 500, '1 million', { on: 6, now: [], wait: '@five' }) + blk(1, 500, '1 million', { on: 6, now: [], wait: L(6, '@five', 0) + 450 }) + blk(2, 460, '0.92 million', { on: 6, now: [], wait: '@almost' });
    s += meet(2.92, 1460, { on: 7, wait: '@meet' }) + part(label(X(2.92) - 4, 134, 'About 3 million'), { on: 7, off: 8, now: ['7@three'], wait: '@three' });
    s += part(label(X(1.46), 134, 'Vendor cheaper'), { on: 8, now: ['8@cheaper'], wait: '@cheaper' }) + part(label(X(3.86), 134, 'Own server'), { on: 9, now: ['9@server'], wait: '@server' });
    s += part(label(0, 500 + 16, 'But somebody must take care of it, also at night', null, { left: R }), { on: 9, now: ['9@somebody'], wait: '@somebody' });
    return { s: s, dy: 0 };
  };

  // step 12: the same chart with messages that are twice as long, then with two computers
  S[12] = function () {
    var T = n.table({ x: R, y: 112, w: RW, rh: 56, cols: [{ t: '', x: 24, a: 'start' }, { t: 'Before', x: 212, w: 96, c: VEN }, { t: 'Now', x: 318, w: 96, c: VEN }, { t: '2 computers', x: 426, w: 96, c: VEN }], rows: ['1 message', '1 million cost', 'The computer', 'They meet at'] }), s = '', cell = function (r, c, v, col, o) { return part(n.chip(T.X(c), T.Y(r), 96, v, col), KP(o)); };
    s += axes({ on: 0 }) + dollars({ on: 0 }) + millions({ on: 0 });
    s += line(4.4, 0, 2200, VEN, { on: 0, off: '3@thousand', cls: 'keep' }) + line(4.4, 0, 2200, VEN, { on: 3, wait: '@thousand', now: [] }, 1) + name(X(4.4), Y(2200) - 20, '500 tokens', { on: 0, now: ['1@three'] });
    s += line(4.5, 1460, 1460, COM, { on: 0, cls: 'keep', now: ['2@computer'] }) + name(x0 + 14, Y(1460) - 18, '1 computer', { on: 0, now: ['2@computer'] }, 'start');
    s += meet(2.92, 1460, { on: 0, off: '4@half', now: ['1@three', '2@meet'] });
    s += line(2.95, 0, 2950, VEN, { on: 3, now: ['3@thousand'], wait: '@thousand' }) + name(X(2.15), Y(2300), '1,000 tokens', { on: 3, wait: L(3, '@thousand', 0) + 500 }) + dot(1, 1000, VEN, { on: 3, now: [], wait: '@thousand' });
    s += meet(1.46, 1460, { on: 4, off: '5@point', wait: '@half' });
    s += line(4.5, 2920, 2920, COM, { on: 5, now: ['5@two'], wait: '@two' }) + name(x0 + 14, Y(2920) - 16, '2 computers', { on: 5, wait: '@two' }, 'start') + meet(2.92, 2920, { on: 5, now: ['5@point'], wait: '@point' });
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['1@long'], ['3@million'], ['2@computer'], ['2@meet', '4@half']]) + T.head(1, { on: 0 }) + T.head(2, { on: 1, wait: '@say' }) + T.head(3, { on: 5, wait: '@two' });
    s += cell(0, 1, '500', VEN, { on: 0 }) + cell(1, 1, '$500', VEN, { on: 0, now: ['3@five'] }) + cell(2, 1, '$1,460', COM, { on: 0 }) + cell(3, 1, '2.9 m', C.navy, { on: 0, now: ['1@three'] });
    s += cell(0, 2, '1,000', VEN, { on: 1, now: ['1@twice'], wait: '@twice' }) + cell(2, 2, '$1,460', COM, { on: 2, now: ['2@same'], wait: '@same' }) + T.ask(3, 2, { on: 2, off: '4@one', now: ['2@where'], wait: '@where' }) + cell(1, 2, '$1,000', VEN, { on: 3, now: ['3@thousand'], wait: '@thousand' }) + cell(3, 2, '1.5 m', C.navy, { on: 4, now: ['4@one'], wait: '@one' });
    s += cell(2, 3, '$2,920', COM, { on: 5, now: ['5@cost'], wait: '@cost' }) + cell(0, 3, '1,000', VEN, { on: 5, now: [], wait: '@two' }) + cell(1, 3, '$1,000', VEN, { on: 5, now: [], wait: '@two' }) + cell(3, 3, '2.9 m', C.navy, { on: 5, now: ['5@point'], wait: '@point' });
    s += n.eq(R + 24, 462, [{ v: '$1,460', w: 112, c: COM, o: { on: 4, off: '5@twice#2', now: ['4@half'], wait: '@half' } }, '÷', { v: '$1,000', w: 112, c: VEN, o: { on: 4, off: '5@twice#2', now: ['4@half'], wait: '@half' } }, '=', { v: '1.46', w: 100, big: 1, o: { on: 4, off: '5@twice#2', now: ['4@one'], wait: '@one' } }]) + n.eq(R + 24, 462, [{ v: '$2,920', w: 112, c: COM, o: { on: 5, now: ['5@twice#2'], wait: '@twice#2' } }, '÷', { v: '$1,000', w: 112, c: VEN, o: { on: 5, now: ['5@twice#2'], wait: '@twice#2' } }, '=', { v: '2.92', w: 100, big: 1, o: { on: 5, now: ['5@messages#2'], wait: '@messages#2' } }]) + part(k.small(R + RW, 470, 'm = million', 'end'), KP({ on: 0 }));
    s += w.card(R, 512, RW, ['One computer can be too slow', ' '], { on: 5, now: ['5@slow'], wait: '@slow' }, COM) + part(text(R + 22, 584, '2 × $1,460 = $2,920'), KP({ on: 5, now: [], wait: '@cost' })) + part(text(R + 262, 584, 'so 2 × 1.46 m = 2.92 m'), KP({ on: 5, now: [], wait: '@twice#2' })) + w.card(96, 512, 500, ['Calculate it for your own case', 'Your tokens, your prices'], { on: 6, now: ['6@calculate', '6@tokens'], wait: '@calculate' }, C.green);
    return { s: s, dy: 8 };
  };
})();

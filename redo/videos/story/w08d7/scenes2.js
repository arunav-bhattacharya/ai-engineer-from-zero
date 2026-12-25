/* Steps 9 and 12 to 15: what only a person sees, the test that reads the table, 120 tries, when an agent fits, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, BLUE = C.BLUE, OK = C.OK, BAD = C.BAD, SAND = C.SAND, CLAY = C.CLAY, no = C.no, yes = C.yes, st = C.st, kw = C.kw;

  S[9] = function () {
    var s = '', X = 96, W = 640, R = 764, RW = 420, ln = function (y, q, op, bad) { return w.cmd(X + 14, y, W - 28, q, op, bad); };
    s += w.term(X, 112, W, 258, 'One test chat', { on: 1, now: ['2@test'], wait: 0 }) + ln(188, 'you&gt; Pay $5,000 on my power bill today.', { on: 1, now: ['2@five'], wait: '@checks' }) + ln(230, '  pay 5000    ' + no('Error: at most 84.20'), { on: 2, now: ['2@refused'], wait: '@refused' }) + ln(288, '  pay 84.20   ' + yes('SCHEDULED'), { on: 3, now: ['3@paid'], wait: '@paid' }) + ln(330, 'bot&gt; I paid your power bill: $84.20.', { on: 3, now: ['3@small'], wait: '@small' });
    s += k.duo(R, 112, RW, 'The tool', 'Bill open, amount fits: fine', { on: 4, now: ['4@code'], wait: '@code' }, '#7FA487', 0, { on: 4, wait: '@open' }) + w.ok(R + RW - 34, 144, { on: 4, wait: '@fits' }) + k.duo(R, 234, RW, 'The user', '“I did not ask for this”', { on: 4, now: ['4@user'], wait: '@user' }, CLAY, 0, { on: 4, wait: '@ask' }) + w.no(R + RW - 34, 266, { on: 4, wait: '@ask' });
    s += part('<rect class="sheet" x="' + X + '" y="400" width="1088" height="104" rx="12"/>' + text(X + 26, 460, '240 tries', B), KP({ on: 3, now: [], wait: '@three' })) + (function () { var q = '', i; for (i = 0; i < 240; i++) q += '<rect x="' + (X + 160 + i % 80 * 8.8) + '" y="' + (424 + Math.floor(i / 80) * 20) + '" width="6.6" height="15" rx="2.4" fill="' + (i > 236 ? CLAY : '#B9CDEF') + '"/>'; return part(q, KP({ on: 3, now: [], wait: '@three' })); })() + w.txt(X + 890, 460, '3 times', { on: 3, now: ['3@three'], wait: '@tries' }, w.BAD);
    s += w.who('Customer', 160, 594, .74, { on: 5, now: ['5@person'], wait: 0 }, { top: '#4F8088', topD: '#3E676E', hair: '#6B4A32', cut: 'curly', wears: 'hoodie', pose: 'phone' }, 0) + w.txt(214, 580, 'Reads the amount, and says no', { on: 5, now: ['5@reads'], wait: '@reads' }, B);
    return { s: s, dy: 2 };
  };

  S[12] = function () {
    var s = '', X = 96, W = 532, R = 652;
    s += w.win(X, 112, W, 170, 'The assistant', 'chat', { on: 1, now: ['1@replies'], wait: 0 }) + t.msg(X + 24, 186, ['Done, your payment is scheduled!'], { on: 1, now: ['2@done'], wait: '@replies' }) + w.no(X + W - 34, 146, { on: 1, wait: '@not' });
    s += w.paper(R, 112, W, 170, 'The table of payments', '#8DA3C4', { on: 2, now: ['2@table'], wait: '@scheduled' }) + w.txt(R + 26, 226, 'No new row', { on: 2, now: ['2@empty'], wait: '@empty' }, w.BAD);
    s += w.ide(X, 312, 1088, 206, 'w08/pay_check.py', { on: 3, now: ['3@script'], wait: 0 }) + [['reset_data()', 3, '@resets'], ['answer(request)          ' + st('# approve = always yes'), 3, '@sends'], ['rows = read_payments()', 4, '@reads'], ['ok = rows == expected', 4, '@compares']].map(function (q, i) { return w.src(X + 12, 392 + i * 33, 1064, i + 1, q[0], { on: q[1], now: [q[1] + q[2]].concat(i === 1 ? ['3@yes'] : []), wait: q[2] }); }).join('') + part(k.small(1160, 552, 'Shorter than the real file', 'end'), KP({ on: 3, wait: '@resets' }));
    s += w.block(X, 562, 532, 58, 'BILL-1001   8420   2027-01-03', BLUE[0], BLUE[1], { on: 4, now: ['4@rows'], wait: '@table' }) + w.txt(640, 599, '=', { on: 4, wait: '@compares' }, { a: 'middle', s: w.bold }) + w.block(652, 562, 532, 58, 'What must be there', OK[0], OK[1], { on: 4, now: ['4@must'], wait: '@must' });
    return { s: s, dy: 0 };
  };

  S[13] = function () {
    var s = '', X = 96, W = 500, R = 640, RW = 544, Q = [['Pay the power bill', 1, 0], ['Pay the water bill today', 1, 0], ['Ask two times', 2, '@asks'], ['A paid bill', 2, '@paid'], ['The bill of another person', 2, '@another'], ['$5,000 on a small bill', 1, 0]], i, sq = '';
    s += w.paper(X, 112, W, 366, 'Six requests, 20 times each', '#8DA3C4', { on: 0, now: ['1@six'] }) + Q.map(function (q, i) { return w.row(X, 212 + i * 48, W, q[0], '20 ×', { on: 1, now: q[1] === 2 ? ['2' + q[2]] : [], wait: L(1, '@requests') + i * 160 }, { c: 'k' }); }).join('');
    for (i = 0; i < 120; i++) { var c = i < 112 ? '#4680DB' : i < 119 ? '#CDB88E' : CLAY; sq += part('<rect x="' + (R + 26 + i % 20 * 24.8) + '" y="' + (170 + Math.floor(i / 20) * 26) + '" width="19" height="19" rx="5" fill="' + c + '"/>', KP({ on: 3, now: [], wait: L(3, '@small') + i * 18 })); }
    s += part('<rect class="sheet" x="' + R + '" y="112" width="' + RW + '" height="366" rx="12"/>' + text(R + 26, 150, '120 tries', B), KP({ on: 1, now: [], wait: '@twenty' })) + part('<g opacity=".5">' + (function () { var q = '', j; for (j = 0; j < 120; j++) q += '<rect x="' + (R + 26 + j % 20 * 24.8) + '" y="' + (170 + Math.floor(j / 20) * 26) + '" width="19" height="19" rx="5" fill="#E4EAF4"/>'; return q; })() + '</g>', KP({ on: 1, now: [], wait: '@twenty' })) + sq;
    [['112', 'right', '#4680DB', 3, '@right'], ['7', 'a question, and no payment', '#CDB88E', 4, '@question'], ['1', 'a payment that nobody asked for', CLAY, 4, '@misses'], ['0', 'bills paid two times', '#7FA487', 5, '@two']].forEach(function (q, i) { var y = 364 + i * 32; s += part('<rect x="' + (R + 26) + '" y="' + (y - 16) + '" width="18" height="18" rx="5" fill="' + q[2] + '"/>' + text(R + 104, y, q[0], { a: 'end', s: w.bold }) + text(R + 118, y, q[1]), KP({ on: q[3], now: [], wait: q[4] })); });
    s += w.block(X, 510, 532, 78, 'The model: good, but not always', SAND[0], SAND[1], { on: 5, now: ['5@model'], wait: '@model' }) + w.block(652, 510, 532, 78, 'The checks: they always hold', OK[0], OK[1], { on: 5, now: ['5@checks'], wait: '@checks' }) + part(k.small(X, 624, 'qwen3.5:4b, approval always yes'), KP({ on: 3, wait: '@small' }));
    return { s: s, dy: 0 };
  };

  S[14] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 248, 380], P = [['One known bill?', 'Always the same action', 'A button', 'Faster, and no model', 2, '@one', '@button', '@faster', '#7FA487'], ['The same steps each time?', 'Only the text is new', 'A fixed program', 'A model in one step', 3, '@same', '@fixed', '@one', '#7FA487'], ['Does a step need the last answer?', '“Pay the oldest bill”', 'An agent', 'It chooses the next tool', 4, '@next', '@agent', '@fits', '#8DA3C4']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: L(1, '@steps') + i * 200 }) + k.duo(X, y, W, r[0], r[1], { on: i ? r[4] : 1, now: [r[4] + r[5]].concat(i === 2 ? ['5@oldest'] : []), wait: i ? 0 : '@look' }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[8], {}, { on: r[4], wait: r[7] }); });
    s += part('<rect class="sheet" x="96" y="506" width="1088" height="112" rx="12"/>', KP({ on: 6, now: [], wait: 0 })) + w.txt(124, 572, 'You cannot undo it?', { on: 6, now: ['6@undone'], wait: '@undone' }, B) + w.txt(390, 572, 'A person says yes first, also in a fixed program', { on: 6, now: ['6@person'], wait: '@person' });
    return { s: s, dy: 2 };
  };

  S[15] = function () {
    return { s: k.dos([
      ['Put the stop into the loop', 'Before the write tool runs', 2, '@put', '@before'],
      ['Take the user from the login', 'A value of the model can be wrong', 3, '@take', '@value'],
      ['Check and save together', 'Two requests can come at once', 4, '@check', '@two'],
      ['Test with the table', 'Many times', 5, '@test', '@many']], [
      ['Put the stop into the prompt', 'The model can miss it', 6, '@put', '@miss'],
      ['Trust the key alone', 'A new date makes a new key', 7, '@trust', '@new'],
      ['Show only a button with yes', 'Show amount, company and date', 8, '@show', '@amount'],
      ['Give a tool that it does not need', 'Each write tool can do harm', 9, '@give', '@write']]), dy: 2 };
  };
})();

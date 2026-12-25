/* Steps 9 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.h10, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out', keep = t.keep, PAGE = t.PAGE, NOTE = t.NOTE;
  var chip = function (x, y, q, c) { var w = k.tw(q) + 34; return '<rect x="' + x + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.8"/>' + text(x + w / 2, y + 8.2, q, { a: 'middle', s: bold + ';fill:' + c }); };

  // step 9: each object and its part of the bot
  S[9] = function () {
    var s = '', Y = [208, 306, 398, 486, 572], OX = 176, R = [['The binder', 'Search index', 'text of all help pages', PAGE, '@binder', '@search'], ['The box', 'Cache', 'store for finished answers', NOTE, '@box', '@cache'], ['One note', 'Stored answer', 'one finished answer', NOTE, '@note', '@stored'], ['The date', 'Version', 'of the help text: 1, 2, …', PAGE, '@date', '@version'], ['The mark', 'Reader', 'person and role', BAD, '@mark', '@reader']];
    var O = [k.draw('Binder', OX, 212, 1.45, { h: 14 }), k.draw('NoteBox', OX, 320, 2.1, { m: 4, sh: 0 }), k.draw('Note', OX, 398, 2.4), chip(OX - 58, 486, '1 March', PAGE), chip(OX - 47, 572, 'Guest', GREEN)];
    s += keep(text(96, 130, 'In the hotel', B), { on: 1, wait: 0 }) + keep(text(530, 130, 'In the support bot', B), { on: 1, wait: '@bot' });
    s += R.map(function (r, i) { var n = i + 2, y = Y[i]; return part((i < 3 ? k.halo(OX, y + 4, 86, 38) : '') + O[i], { on: 1, now: [n + r[4]], cls: i < 3 ? '' : 'keep', wait: i * 160 }) + part(label(0, y, r[0], null, { left: 290 }), { on: 1, now: [n + r[4]], wait: i * 160 }) + part(arrow('M458,' + y + ' H506', [518, y], NAVY), { on: n, cls: 'draw keep', wait: r[5] }) + t.block(530, y - 29, 230, 58, r[1], r[3], { on: n, now: [n + r[5]], wait: r[5] }, { b: 1 }) + keep(text(786, y + 8.2, r[2]), { on: n, wait: L(n, r[5], 0) + 500 }); }).join('');
    return { s: s };
  };

  // step 10: the stored answer and the index
  S[10] = function () {
    var s = '', X = 96, W = 560, X2 = 790, W2 = 400, y = function (i) { return 212 + i * 58; }, F = [['Question', 'What is the late fee?', '@question'], ['Answer', 'The late fee is $25.', '@answer'], ['Reader', 'Leo, a customer', '@reader'], ['Source', 'late-fees.md, version 1', '@source']];
    s += keep(k.paper(X, 112, W, 324, 'The stored answer', NOTE), { on: 1, wait: 0 });
    s += F.map(function (f, i) { var now = ['2' + f[2]]; if (i === 3) now = now.concat(['3@source', '5@version']); return part(k.hi(X + 12, y(i), W - 24) + text(X + 26, y(i) + 8.2, f[0], { c: 'k' }) + text(X + 160, y(i) + 8.2, f[1], B), { on: i === 1 ? 1 : 2, now: now, cls: 'keep', wait: i === 1 ? 0 : f[2] }); }).join('');
    s += keep(k.paper(X2, 112, W2, 324, 'The index', PAGE), { on: 4, wait: '@index' }) + part(text(X2 + 26, y(0) + 8.2, 'late-fees.md', B), { on: 4, cls: 'keep', wait: '@index' }) + keep(text(X2 + 26, y(1) + 8.2, 'The late fee is $30.'), { on: 4, wait: '@index' }) + part(k.hi(X2 + 12, y(3), W2 - 24) + text(X2 + 26, y(3) + 8.2, 'Now', { c: 'k' }) + text(X2 + 110, y(3) + 8.2, 'version 2', B), { on: 4, now: ['4@two', '5@version'], cls: 'keep', wait: '@index' });
    s += t.lab(X2 + 26, y(2), 'Changed at noon', { on: 4, now: ['4@changed'], wait: '@changed' });
    s += keep('<circle cx="723" cy="' + y(3) + '" r="26" fill="#fff" stroke="' + BAD + '" stroke-width="2"/>' + text(723, y(3) + 9, '≠', { a: 'middle', s: 'font-size:28px;' + bold + ';fill:' + BAD }), { on: 5, wait: '@shows' });
    s += part(label(0, 500, 'Version 1 is old', null, { left: X }), { on: 5, now: ['5@old'], wait: '@old' }) + keep(k.tick(X + 12, 568) + text(X + 40, 576.2, 'No search, no model: one quick look'), { on: 6, wait: '@no' }) + t.small(X, 632, 'Real fields and versions of our test program; Leo is its test customer', { on: 2, wait: '@source' });
    return { s: s };
  };

  // step 11: the code of lookup()
  S[11] = function () {
    var K = k.tok.k, s = '', X = 96, W = 906, y0 = 112, ly = function (i) { return y0 + 94 + i * 44; }, C = [['1  Reader', 0.5, '2@reader', '@reader'], ['2  Question', 2.5, '3@question', '@question'], ['3  Source', 4.5, '4@source', '@source']];
    s += k.code(X, y0, W, 'cache_probe.py: lookup()', [
      ['mine = [e ' + K('for') + ' e ' + K('in') + ' self.entries', ['2@takes']],
      ['        ' + K('if') + ' e["scope"] == frozenset(principals(user))]', ['2@reader']],
      [K('if') + ' sim < self.threshold:', ['3@looks']],
      ['    ' + K('return') + ' entry, sim, "miss"', ['6@fails']],
      [K('if not') + ' all(current(index, user, c) ' + K('for') + ' c ' + K('in') + ' entry["cites"]):', ['4@looks']],
      ['    ' + K('return') + ' entry, sim, "stale"', ['6@fails']],
      [K('return') + ' entry, sim, "hit"', ['5@uses']]
    ], { on: 1, wait: 0, step: 90, rows: 44 });
    s += C.map(function (c, i) { return part(label(0, ly(c[1]), c[0], null, { left: 1020 }), { on: i + 2, now: [c[2]], wait: c[3] }); }).join('');
    s += part(label(0, ly(6), 'Use it', null, { left: 1020 }), { on: 5, now: ['5@uses'], wait: '@three' });
    s += t.lab(X, 566, 'Same version, and the reader can still read it', { on: 4, off: 5, now: ['4@version'], wait: '@version' }) + t.lab(X, 566, 'miss, stale: search the help pages again', { on: 6, now: ['6@searches'], wait: '@searches' });
    s += t.small(X, 632, 'Real code of the test program, a little shorter', { on: 1, wait: 400 });
    return { s: s };
  };

  // step 12: the day of Leo, with the checks
  S[12] = function () {
    var s = '', X = [96, 470, 844], W = 346, H = ['Morning', 'Noon', 'Evening'], q = function (i, y, o) { return keep(k.msg(0, y, 'What is the late fee?', { right: X[i] + W }).s, o); }, a = function (i, y, v, o) { var m = k.msg(X[i], y, 'The late fee is ' + v + '.', {}); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, Object.assign({ cls: 'keep' }, o)); };
    s += keep('<path d="M96,158 H1190" stroke="#C3CAD8" stroke-width="2"/>', { on: 1, wait: 0 }) + H.map(function (h, i) { return part('<circle cx="' + (X[i] + 8) + '" cy="158" r="8" fill="' + NAVY + '"/>' + text(X[i], 134, h, B), { on: 1, cls: 'keep', wait: i * 200 }); }).join('');
    s += q(0, 186, { on: 2, wait: 0 }) + a(0, 246, '$25', { on: 2, now: ['2@twenty'], wait: '@twenty' });
    s += keep(k.paper(X[1], 186, W, 150, 'Help page: late fees', PAGE), { on: 3, wait: 0 }) + part(k.hi(X[1] + 12, 290, W - 24) + text(X[1] + 26, 298.2, '$30', B) + text(X[1] + W - 26, 298.2, 'version 2', { a: 'end' }), { on: 3, now: ['3@version', '4@version'], cls: 'keep', wait: '@changes' });
    s += q(2, 186, { on: 4, wait: 0 }) + a(2, 246, '$30', { on: 5, now: ['5@thirty'], wait: '@thirty' });
    s += keep(text(96, 400, 'In the store', B) + '<rect x="96" y="418" width="1094" height="112" rx="12" fill="#EFF4EC"/>', { on: 2, wait: '@stores' });
    s += t.block(X[0] + 18, 445, 290, 58, '$25, version 1', NOTE, { on: 2, now: ['2@stores'], wait: '@stores' }) + part(arrow('M420,474 H832', [844, 474], NAVY), { on: 4, off: '5@removes', cls: 'draw keep', wait: '@finds' }) + t.block(X[2] + 18, 445, 290, 58, '$25, version 1', BAD, { on: 4, off: '5@removes', now: ['4@stored'], wait: '@finds' }) + part(label(0, 572, 'Version 2 is newer', null, { left: X[2] + 18 }), { on: 4, off: 5, now: ['4@old'], wait: '@old' });
    s += keep('<path d="M116,474 H400" stroke="' + BAD + '" stroke-width="2.6" stroke-linecap="round"/>', { on: 5, wait: '@removes' }) + t.block(X[2] + 18, 445, 290, 58, '$30, version 2', NOTE, { on: 5, now: ['6@store'], wait: '@thirty' });
    s += t.lab(X[1] + 18, 372, 'Search again', { on: 5, now: ['5@searches'], wait: '@searches' });
    s += a(2, 316, '$30', { on: 6, now: ['6@right'], wait: '@answer' }) + part(label(0, 572, 'From the store, and right', null, { left: X[2] + 18 }), { on: 6, now: ['6@right'], wait: '@right' });
    s += t.small(96, 632, 'Real run of our test program', { on: 2, wait: '@stores' });
    return { s: s };
  };

  // step 13: the four traps
  S[13] = function () {
    var s = '', X = 96, W = 1094, xs = [122, 470, 830], R = [['One page changed', 'Late fee: $25', 'Late fee: $30', '2@changed', 2, '@changed'], ['One page deleted', 'Debit card: no fee', 'Debit card: $3', '2@deleted', 2, '@deleted'], ['Worker lost the right', 'The rule for staff', 'The public page', '3@lost', 3, '@lost'], ['Customer asks the same', 'The rule for staff', 'The public page', '4@customer', 4, '@customer']], y = function (i) { return 222 + i * 84; };
    s += keep('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="412" rx="12"/>' + text(xs[0], 149, 'Trap', B) + '<path class="rule" d="M' + X + ',168 H' + (X + W) + '"/>', { on: 1, wait: 0 }) + keep(text(xs[1], 149, 'Without the checks', B), { on: 5, wait: '@without' }) + keep(text(xs[2], 149, 'With the checks', B), { on: 6, wait: '@with' });
    s += R.map(function (r, i) { return part(k.hi(X + 10, y(i), 350) + text(xs[0] + 28, y(i) + 8.2, r[0]), { on: r[4], now: [r[3]], cls: 'keep', wait: r[5] }) + keep(k.xmark(xs[1] + 8, y(i)) + text(xs[1] + 30, y(i) + 8.2, r[1]), { on: 5, wait: L(5, '@wrong', 0) + i * 260 }) + keep(k.tick(xs[2] + 8, y(i)) + text(xs[2] + 32, y(i) + 8.2, r[2]), { on: 6, wait: L(6, '@no', 0) + i * 260 }); }).join('');
    s += [1, 2, 3, 4].map(function (q, i) { return keep(text(xs[0], y(i) + 8.2, String(q), { c: 'k' }), { on: 1, wait: L(1, '@four', 0) + i * 160 }); }).join('');
    s += t.lab(xs[1] - 14, 568, '4 of 4 wrong', { on: 5, now: ['5@four'], wait: '@four' }) + t.lab(xs[2] - 14, 568, '0 old answers', { on: 6, now: ['6@no'], wait: '@old' }) + t.small(X, 632, 'Real run of our test program, with its strict line at 0.9', { on: 5, wait: '@wrong' });
    return { s: s };
  };

  // step 14: a score for two questions
  S[14] = function () {
    var s = '', AX = 150, AW = 1000, Y = 520, px = function (v) { return AX + AW * v; }, PA = 96, PB = 690;
    s += part(k.halo(290, 306, 130, 58) + k.draw('HotelCounter', 290, 300, 1.9, { who: t.REC, book: 'binder', h: 14, bell: 0 }) + k.draw('NoteBox', 290 + 1.9 * 29, 300 + 1.9 * (-31.5), 1.9, { m: 4 }), { on: 1, off: 3, now: ['1@receptionist', '2@she'], wait: 0 }) + part(label(290, 420, 'She reads the note'), { on: 1, off: 3, now: ['2@reads'], wait: '@receptionist' });
    s += keep(k.paper(700, 150, 460, 210, 'Note', NOTE) + t.ln(700, 250, 460, 'Extra bed', '$60'), { on: 1, off: 3, wait: 300 }) + part(label(0, 312, 'Not about breakfast', null, { left: 724 }), { on: 2, off: 3, now: ['2@another'], wait: '@another' });
    s += keep('<path d="M' + AX + ',' + Y + ' H' + px(1) + '" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>' + [0, .5, 1].map(function (v) { return '<path d="M' + px(v) + ',' + (Y - 7) + ' v14" stroke="#8793AC" stroke-width="2.4"/>' + text(px(v), Y + 40, v.toFixed(1), { a: 'middle' }); }).join('') + text(AX, Y - 26, 'Score', B), { on: 3, wait: 0 });
    s += t.block(PA, 130, 460, 58, 'Question 1', NAVY, { on: 3, off: 4, now: ['3@two'], wait: 0 }) + t.block(PA, 204, 460, 58, 'Question 2', NAVY, { on: 3, off: 4, now: ['3@two'], wait: 0 }) + part(label(0, Y - 44, 'Full match', null, { right: 1190 }), { on: 3, off: 4, now: ['3@full'], wait: '@one' });
    s += t.block(PA, 130, 500, 58, 'How do I turn AutoPay on?', NAVY, { on: 4, now: ['4@on'], wait: 0 }) + t.block(PA, 204, 500, 58, 'How do I turn AutoPay off?', NAVY, { on: 4, now: ['4@off'], wait: '@off' }) + part(arrow('M430,270 V300 H' + (px(.77) - 12) + ' V' + (Y - 26), [px(.77) - 12, Y - 14], NAVY, { a: 90 }), { on: 4, cls: 'draw keep', wait: '@gets' });
    s += t.block(PB, 130, 500, 58, 'What is the late fee?', NOTE, { on: 5, now: ['5@fee'], wait: 0 }) + t.block(PB, 204, 500, 58, 'What is the late fee amount?', NOTE, { on: 5, now: ['5@amount'], wait: '@amount' }) + part(arrow('M' + (px(.77) + 12) + ',270 V' + (Y - 26), [px(.77) + 12, Y - 14], NAVY, { a: 90 }), { on: 5, cls: 'draw keep', wait: '@gets' });
    s += keep('<circle cx="' + px(.77) + '" cy="' + Y + '" r="8" fill="' + NAVY + '"/>' + text(px(.77), Y + 40, '0.77', { a: 'middle', s: bold }), { on: 4, wait: '@zero' });
    s += part(label(0, 318, 'Two different answers', null, { left: PA }), { on: 6, now: ['6@two'], wait: '@first' }) + part(label(0, 318, 'One answer', null, { left: 960 }), { on: 6, now: ['6@one'], wait: '@second' });
    s += part('<path d="M' + px(.9) + ',' + (Y - 78) + ' V' + (Y + 14) + '" stroke="' + NAVY + '" stroke-width="2.6" stroke-dasharray="7 6" stroke-linecap="round"/>' + label(px(.9) + 20, Y - 98, 'Strict line: 0.9'), { on: 7, now: ['7@strict'], wait: '@strict' }) + part(label(0, 596, 'Under the line: search again', null, { left: PA }), { on: 7, now: ['7@search'], wait: '@search' });
    s += t.small(AX + AW + 40, 632, 'Real scores of our simple test; a real model gives others', { on: 4, wait: '@zero' }, 'end');
    return { s: s };
  };

  // step 15: three checks, and the test
  S[15] = function () {
    var s = '', X = 96, W = 480, X2 = 690, W2 = 500, C = [['Same question?', '@question'], ['Can this reader read it?', '@reader'], ['Same page as before?', '@page']], T = [['1', 'Ask a question', '@ask'], ['2', 'Change the help page', '@change'], ['3', 'Ask the same question again', '@again']];
    s += part(k.halo(210, 196, 90, 42) + k.draw('Binder', 210, 200, 1.9, { h: 16 }), { on: 1, now: ['1@page'], wait: 0 }) + part(k.halo(450, 196, 80, 38) + k.draw('NoteBox', 450, 206, 3.2, { m: 4, sh: 0 }), { on: 1, now: ['1@stored'], wait: 0 }) + part(label(210, 284, 'The page'), { on: 1, now: ['1@page'], wait: 0 }) + part(label(450, 284, 'The second copy'), { on: 1, now: ['1@second'], wait: '@second' });
    s += keep(k.paper(X, 336, W, 226, 'Check each time', NOTE), { on: 2, wait: '@three' }) + C.map(function (c, i) { return part(k.hi(X + 12, 430 + i * 48, W - 24) + k.tick(X + 38, 430 + i * 48) + text(X + 64, 438.2 + i * 48, c[0]), { on: 2, now: ['2' + c[1]], cls: 'keep', wait: c[1] }); }).join('');
    s += keep(k.paper(X2, 112, W2, 260, 'A test for your bot', PAGE), { on: 3, wait: '@test' }) + T.map(function (q, i) { return part(k.hi(X2 + 12, 212 + i * 58, W2 - 24) + text(X2 + 28, 220.2 + i * 58, q[0], { c: 'k' }) + text(X2 + 58, 220.2 + i * 58, q[1], B), { on: 4, now: ['4' + q[2]], cls: 'keep', wait: q[2] }); }).join('');
    s += keep(k.cross(X2 + 16, 438) + text(X2 + 44, 446.2, 'The old answer comes back:', B), { on: 5, wait: '@old' }) + t.lab(X2, 500, 'Add the three checks', { on: 5, now: ['5@three'], wait: '@needs' });
    return { s: s };
  };
})();

/* Steps 9 to 12: a chat sends everything again, with the sums by hand. Steps 14 to 16: a bigger window, its memory, more text.
   One kind of thing, one colour: instructions violet, a question blue, an answer mint; text that is sent again slate, the new 310 tokens teal. All numbers: labs/w02/window_steps.py */
(function () {
  var k = KIT, S = k.S, w = k.work, u = k.dv, n = k.nums, C = n.C, KP = w.KP, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B;
  var INS = '#A394B8', QU = C.blue, AN = '#6FA98E', OLD = '#8793AC', NEW = C.teal, Z = .4, X0 = 184, Y = function (i) { return 222 + i * 84; }, TOT = ['560', '870', '1,180', '1,490'];
  // the parts of call c on the scale z: [kind, number, from, tokens]
  function parts(c) { var a = [['i', 0, 0, 500]], p = 500, i; for (i = 1; i <= c; i++) { a.push(['q', i, p, 60]); p += 60; if (i < c) { a.push(['a', i, p, 250]); p += 250; } } return a; }
  // one part of a call as a block with its name or its number
  function seg(q, y, o) {
    var x = X0 + q[2] * Z, W = q[3] * Z; return part('<rect class="hl" x="' + (x - 3) + '" y="' + (y - 26) + '" width="' + (W + 6) + '" height="52" rx="10"/><rect x="' + (x + 1.5) + '" y="' + (y - 21) + '" width="' + (W - 3) + '" height="42" rx="7" fill="' + (q[0] === 'i' ? INS : q[0] === 'q' ? QU : AN) + '"/>' + text(x + W / 2, y + 8.2, q[0] === 'i' ? 'Instructions' : q[1], { a: 'middle', s: w.bold + ';fill:#fff' }), KP(o));
  }
  function line(y, a, b, t, c, o) { var x = X0 + a * Z, x2 = X0 + b * Z; return part('<path d="M' + (x + 3) + ',' + (y + 29) + ' H' + (x2 - 3) + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>' + (t ? '<text x="' + (x + x2) / 2 + '" y="' + (y + 50) + '" text-anchor="middle" class="k" style="font-size:20px">' + t + '</text>' : ''), KP(o)); }
  function legend(now) { return [[INS, 'Instructions: 500'], [QU, 'One question: 60'], [AN, 'One answer: 250']].map(function (r, i) { var x = 96 + i * 268; return part('<rect class="hl" x="' + (x - 8) + '" y="110" width="' + (k.tw(r[1]) + 52) + '" height="40" rx="9"/><rect x="' + x + '" y="119" width="22" height="22" rx="5" fill="' + r[0] + '"/>' + text(x + 34, 138.2, r[1]), KP({ on: 0, now: now[i] || [] })); }).join('') + w.note(1184, 138, 'Example numbers', { on: 0 }, 'end'); }
  function names() { return [0, 1, 2, 3].map(function (i) { return w.txt(96, Y(i) + 8.2, 'Call ' + (i + 1), { on: 0 }, B); }).join('') + w.txt(1124, 182, 'Tokens', { on: 0 }, { a: 'middle', s: w.bold }); }

  // step 9: the chat in the phone goes to the model again; then the three sizes of the example, on one scale
  S[9] = function () {
    var s = '', X = 96, BX = 500, BW = 684, M = ['Question 1', 'Answer 1', 'Question 2', 'Answer 2', 'Question 3'];
    s += w.phone(X, 106, 340, { on: 0 }, { h: 420 }) + w.chat(X, 106, 340, M.map(function (m, i) { return { me: i % 2 === 0, t: m, o: { on: i === 4 ? 3 : 1, now: ['3@all'], wait: i === 4 ? '@saves' : L(1, '@chat', 0) + i * 160 } }; }), { at: 100, gap: 11 });
    s += k.llm(1100, 180, .92, 'm9', { on: 1, now: ['2@model'], wait: 300 }) + part(label(0, 180, 'Keeps nothing', null, { left: 830 }), { on: 2, off: 3, now: ['2@nothing'], wait: '@nothing' });
    s += part(label(0, 156, 'The old chat again, and question 3', null, { left: 560 }), { on: 3, now: ['3@all'], wait: '@all' }) + w.ar('M452,196 H1010', [1022, 196], { on: 3, now: ['3@sends'], wait: '@sends' });
    s += w.card(BX, 360, 330, ['Twelve notes', 'can fill a window'], { on: 1, off: 4, now: ['1@notes'], wait: '@notes' }) + w.card(BX + 354, 360, 330, ['A long chat', 'can fill it too'], { on: 1, off: 4, now: ['1@chat', '3@chat'], wait: '@chat' });
    s += w.card(X, 546, 340, ['The app saves the chat', 'The model does not'], { on: 3, now: ['3@saves'], wait: '@saves' });
    s += part('<rect class="sheet" x="' + BX + '" y="290" width="' + BW + '" height="336" rx="12"/><path class="rule" d="M' + (BX + 20) + ',348 H' + (BX + BW - 20) + '"/>' + text(BX + 28, 328, 'An example chat', B) + text(BX + BW - 28, 328, 'Tokens', { a: 'end', s: w.bold }), KP({ on: 4, wait: 0 }));
    [['Instructions', 500, INS, 4, '@instructions', '@five'], ['One question', 60, QU, 5, '@question', '@sixty'], ['One answer', 250, AN, 6, '@answer', '@two']].forEach(function (r, i) { var y = 394 + i * 84; s += part('<rect class="hl" x="' + (BX + 12) + '" y="' + (y - 34) + '" width="' + (BW - 24) + '" height="68" rx="10"/>' + text(BX + 28, y + 8.2, r[0]) + '<rect x="' + (BX + 196) + '" y="' + (y - 22) + '" width="' + r[1] * .72 + '" height="44" rx="8" fill="' + r[2] + '"/>', KP({ on: r[3], now: [r[3]], wait: r[4] })) + w.txt(BX + BW - 28, y + 9, r[1], { on: r[3], wait: r[5] }, { a: 'end', s: w.bold + ';font-size:26px' }); });
    return { s: s, dy: 0 };
  };

  // step 10: four calls. Each row has its text at the left and its sum at the right
  S[10] = function () {
    var s = legend([['2@five'], ['2@sixty', '4@sixty'], ['4@two']]) + names(), E = 814, big = 100;
    s += [0, 1, 2, 3].map(function (i) { return part('<rect x="' + X0 + '" y="' + (Y(i) - 21) + '" width="596" height="42" rx="8" fill="#F2F4F8"/>', KP({ on: 0 })); }).join('');
    s += w.txt(X0, 182, 'The text that this call sends', { on: 0 }, B);
    // call 1
    s += seg(['i', 0, 0, 500], Y(0), { on: 1, now: ['1@instructions', '2@five'], wait: '@instructions' }) + seg(['q', 1, 500, 60], Y(0), { on: 1, now: ['1@question', '2@sixty'], wait: '@question' });
    s += n.eq(E, Y(0), [{ v: 500, w: 84, c: INS, o: { on: 2, now: ['2@five'], wait: '@five' } }, '+', { v: 60, w: 84, c: QU, o: { on: 2, now: ['2@sixty'], wait: '@sixty' } }, '=', { v: '560', w: big, big: 1, o: { on: 2, now: ['2@five#2', '3@all'], wait: '@five#2' } }]);
    // call 2
    s += parts(2).map(function (q, i) { return seg(q, Y(1), i < 2 ? { on: 3, now: ['3@all'], wait: L(3, '@all', 0) + i * 160 } : i === 2 ? { on: 3, now: ['3@answer', '4@two'], wait: '@answer' } : { on: 3, now: ['3@second', '4@sixty'], wait: '@second' }); }).join('');
    s += line(Y(1), 0, 560, 'again: 560', OLD, { on: 3, wait: '@again' }) + line(Y(1), 560, 870, 'new: 310', NEW, { on: 4, now: ['4@three'], wait: '@three' });
    s += part('<rect class="sheet" x="96" y="566" width="1088" height="72" rx="12"/>' + text(120, 610.2, 'New in each next call:', B) + text(430, 610.2, 'one answer + one question', { c: 'k' }), KP({ on: 4, wait: 0 }));
    s += n.eq(E, 602, [{ v: 250, w: 84, c: AN, o: { on: 4, now: ['4@two'], wait: '@two' } }, '+', { v: 60, w: 84, c: QU, o: { on: 4, now: ['4@sixty'], wait: '@sixty' } }, '=', { v: 310, w: big, c: NEW, o: { on: 4, now: ['4@three', '6@three'], wait: '@three' } }]);
    s += n.eq(E, Y(1), [{ v: '560', w: 84, c: OLD, o: { on: 5, now: ['5@call'], wait: '@so' } }, '+', { v: 310, w: 84, c: NEW, o: { on: 5, now: ['5@call'], wait: '@call' } }, '=', { v: '870', w: big, big: 1, o: { on: 5, now: ['5@eight'], wait: '@eight' } }]);
    // call 3: open, then its sum
    s += parts(3).map(function (q, i) { return seg(q, Y(2), i < 4 ? { on: 6, wait: '@each' } : { on: 6, now: ['6@adds'], wait: L(6, '@adds', 0) + (i - 4) * 200 }); }).join('') + line(Y(2), 0, 870, 'again: 870', OLD, { on: 6, wait: '@each' }) + line(Y(2), 870, 1180, 'new: 310', NEW, { on: 6, now: ['6@adds'], wait: '@three' });
    s += part('<rect class="own" x="1074" y="' + (Y(2) - 22) + '" width="' + big + '" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(1124, Y(2) + 9, '?', { a: 'middle', s: w.bold }), KP({ on: 6, off: '7@one', now: ['6@how'], wait: '@how' }));
    s += n.eq(E, Y(2), [{ v: '870', w: 84, c: OLD, o: { on: 7, now: ['7@eight'], wait: '@eight' } }, '+', { v: 310, w: 84, c: NEW, o: { on: 7, now: ['7@three'], wait: '@three' } }, '=', { v: '1,180', w: big, big: 1, o: { on: 7, now: ['7@one'], wait: '@one' } }]);
    // call 4
    s += parts(4).map(function (q, i) { return seg(q, Y(3), { on: 8, now: i > 5 ? ['8@sends'] : [], wait: i > 5 ? L(8, '@four', 0) + (i - 6) * 160 : 0 }); }).join('') + line(Y(3), 0, 1180, 'again: 1,180', OLD, { on: 8, wait: 0 }) + line(Y(3), 1180, 1490, 'new: 310', NEW, { on: 8, wait: '@four' });
    s += n.eq(E, Y(3), [{ v: '1,180', w: 84, c: OLD, o: { on: 8, now: ['8@call'], wait: 0 } }, '+', { v: 310, w: 84, c: NEW, o: { on: 8, now: ['8@call'], wait: '@call' } }, '=', { v: '1,490', w: big, big: 1, o: { on: 8, now: ['8@one'], wait: '@one' } }]);
    return { s: s, dy: 0 };
  };

  // step 11: the same rows. Their sum, the short chat, how often each question goes, and what is only sent again
  S[11] = function () {
    var s = legend([]) + names(), i, CX = 800, CW = 240;
    [1, 2, 3, 4].forEach(function (c, r) {
      s += parts(c).map(function (q) { var now = []; if (r === 3) now.push('2@four'); if (q[0] === 'q') { if (q[1] === 1) now.push('3@first'); if (q[1] === 2) now.push('4@second'); if (q[1] === 4) now.push('4@last'); } return seg(q, Y(r), { on: 0, now: now }); }).join('');
      s += part('<rect class="hl" x="1068" y="' + (Y(r) - 28) + '" width="112" height="56" rx="13"/><rect class="sheet" x="1074" y="' + (Y(r) - 22) + '" width="100" height="44" rx="10"/>' + text(1124, Y(r) + 9.2, TOT[r], { a: 'middle', s: w.bold + ';font-size:26px' }), KP({ on: 0, now: ['1@calls'].concat(r === 3 ? ['2@four'] : []) })) + (r ? part(text(1052, Y(r) + 9, '+', { a: 'middle', s: w.bold + ';font-size:26px;fill:#4A5876' }), KP({ on: 1, wait: '@calls' })) : '');
      if (r) s += line(Y(r), 0, 560 + (r - 1) * 310, 0, OLD, { on: 5, now: ['5@old'], wait: '@old' }) + line(Y(r), 560 + (r - 1) * 310, 560 + r * 310, 0, NEW, { on: 5, wait: '@old' }); else s += line(Y(0), 0, 560, 0, NEW, { on: 5, wait: '@old' });
    });
    s += w.txt(X0, 182, 'The text that this call sends', { on: 0 }, B);
    s += part('<path d="M1064,' + (Y(3) + 36) + ' H1184" stroke="#4A5876" stroke-width="2.5"/><rect class="hl" x="1064" y="522" width="120" height="50" rx="10"/>' + text(1050, 556, 'Together', { a: 'end', s: w.bold }) + text(1124, 556.4, '4,100', { a: 'middle', s: w.bold + ';font-size:28px' }), KP({ on: 1, now: ['1@four#2', '3@sum'], wait: '@four#2' }));
    s += line(Y(3), 0, 1490, 0, NAVY, { on: 2, off: 5, now: ['2@all'], wait: '@all' }) + part(label(0, 546, 'The full chat: 1,490 tokens', null, { left: X0 }), { on: 2, now: ['2@less'], wait: '@all' });
    s += w.paper(CX, 160, CW - 20, 214, 'Sent how often?', NAVY, { on: 3, wait: '@why' });
    [['Question 1', '4 times', 3, '@each', '@first'], ['Question 2', '3 times', 4, '@three', '@second'], ['Question 4', '1 time', 4, '@only', '@last']].forEach(function (r, i) { var y = 250 + i * 48; s += part('<rect class="hl" x="' + (CX + 8) + '" y="' + (y - 21) + '" width="' + (CW - 36) + '" height="42" rx="8"/>' + '<rect x="' + (CX + 16) + '" y="' + (y - 18) + '" width="32" height="36" rx="7" fill="' + QU + '"/>' + text(CX + 32, y + 8.2, r[0].slice(-1), { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 3, now: [r[2] + r[4]], wait: '@why' })) + w.txt(CX + 200, y + 8.2, r[1], { on: r[2], wait: r[3] }, { a: 'end', s: w.bold }); });
    var W = 1088 / 4100; s += part('<rect x="96" y="590" width="' + (1490 * W - 2) + '" height="46" rx="9" fill="' + NEW + '"/>' + text(96 + 745 * W, 621.4, 'Sent for the first time: 1,490', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 5, wait: '@tokens' })) + part('<rect class="hl" x="' + (92 + 1490 * W) + '" y="584" width="' + (2610 * W + 8) + '" height="58" rx="13"/><rect x="' + (97 + 1490 * W) + '" y="590" width="' + (2610 * W - 1) + '" height="46" rx="9" fill="' + OLD + '"/>' + text(96 + (1490 + 1305) * W, 621.4, 'Old text, sent again: 2,610', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 5, now: ['5@old'], wait: '@old' }));
    return { s: s, dy: 0 };
  };

  // step 12: twenty calls on one scale, 0.1 px for a token, and the edge of the window
  S[12] = function () {
    var s = '', z = .1, x0 = 176, Y12 = function (c) { return 158 + (c - 1) * 23.4; }, WE = x0 + 4096 * z, R = 918, RW = 266, a1 = L(1, '@now', 0), T = function (c) { return 560 + (c - 1) * 310; }, c;
    var wait = function (c) { return c < 5 ? { on: 0 } : c < 13 ? { on: 1, wait: a1 + (c - 5) * 260 } : c === 13 ? { on: 2, now: ['2@thirteen', '3@fit'], wait: '@thirteen' } : c < 20 ? { on: 4, wait: (c - 14) * 90 } : { on: 4, now: ['4@twenty'], wait: '@twenty' }; };
    for (c = 1; c <= 20; c++) {
      var y = Y12(c), q = parts(c).map(function (p) { return '<rect x="' + (x0 + p[2] * z).toFixed(1) + '" y="' + (y - 8) + '" width="' + (p[3] * z - .8).toFixed(1) + '" height="16" rx="1.5" fill="' + (p[0] === 'i' ? INS : p[0] === 'q' ? QU : AN) + '"/>'; }).join(''), named = c === 1 || c === 4 || c === 13 || c === 20;
      s += part((named ? '<rect class="hl" x="88" y="' + (y - 14) + '" width="818" height="28" rx="8"/>' : '') + '<g class="own">' + q + '</g>' + (named ? text(96, y + 8, 'Call ' + c, B) : ''), KP(wait(c)));
      if (named) s += w.txt(x0 + T(c) * z + 14, y + 8, T(c).toLocaleString('en-US'), c < 5 ? { on: 0 } : c === 13 ? { on: 2, wait: '@four' } : { on: 4, wait: '@six' }, B);
      if (c > 12) s += part('<rect class="own" x="' + WE + '" y="' + (y - 8) + '" width="' + (T(c) * z - 4096 * z) + '" height="16" rx="2" fill="#C15E4A"/>', KP(c === 13 ? { on: 3, wait: '@not' } : c < 20 ? { on: 4, wait: (c - 14) * 90 + 200 } : { on: 4, wait: L(4, '@twenty', 0) + 200 }));
    }
    s += part('<path d="M' + WE + ',140 V' + (Y12(20) + 18) + '" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 3, now: ['3@window'], wait: '@window' })) + part(label(WE, 120, 'The window: 4,096'), { on: 3, now: ['3@window'], wait: '@window' });
    s += w.card(R, 112, RW, ['+310 tokens', 'in each next call'], { on: 1, now: ['1@three'], wait: '@three' }, NEW);
    s += w.card(R, 218, RW, ['Call 13', 'does not fit'], { on: 3, now: ['3@not'], wait: '@not' }, BAD);
    s += w.card(R, 324, RW, ['All 20 together', '70,100 tokens'], { on: 5, now: ['5@seventy'], wait: '@all' });
    s += w.card(R, 430, RW, ['Morning: call 4', 'All text fits'], { on: 6, now: ['6@worked'], wait: '@chat' }, '#7FA487') + w.card(R, 536, RW, ['Afternoon: call 20', 'The first lines go'], { on: 6, now: ['6@lose'], wait: '@lose' }, BAD);
    s += part('<rect class="own" x="' + (x0 + 500 * z - 1) + '" y="' + (Y12(20) - 13) + '" width="' + ((T(20) - 4096) * z + 6) + '" height="26" rx="6" fill="none" stroke="#C15E4A" stroke-width="3.4" stroke-dasharray="7 5"/>', KP({ on: 6, wait: '@first' }));
    s += w.note(x0, 636, 'Example numbers', { on: 0 });
    return { s: s, dy: 0 };
  };

  // step 14: a bigger window. Three sizes on one scale
  S[14] = function () {
    var s = '', X = 96, R = [['A small computer starts with', 4096, 0, 0], ['A laptop with 32 GB starts with', 32768, 2, '@computer'], ['Her model allows', 262144, 3, '@allows']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="1088" height="424" rx="12"/><path class="rule" d="M' + (X + 20) + ',170 H1164"/>' + text(X + 28, 148, 'The size of the window in Ollama, in tokens', B), KP({ on: 0 }));
    s += R.map(function (r, i) { var y = 206 + i * 114, W = 880 * r[1] / 262144; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 28) + '" width="1064" height="104" rx="12"/>' + '<rect class="bar" x="' + (X + 28) + '" y="' + (y + 22) + '" width="' + W + '" height="42" rx="7"/>' + text(X + 28 + W + 14, y + 52, r[1].toLocaleString('en-US'), B), KP({ on: r[2], now: [['1@app', '2@four'], [], ['3@two']][i], wait: r[3] })) + w.txt(X + 28, y + 6, r[0], { on: 0 }); }).join('');
    s += part(label(0, 206, 'The window of Grace', null, { right: 1160, icon: 'serve' }), { on: 1, off: 2, now: ['1@window'], wait: '@window' });
    s += w.card(X, 552, 530, ['Setting: num_ctx', 'You choose the size'], { on: 2, now: ['2@setting'], wait: '@setting' }) + w.card(X + 558, 552, 530, ['A bigger window', 'Needs more memory'], { on: 3, now: ['3@memory'], wait: '@bigger' }, BAD);
    return { s: s, dy: 0 };
  };

  // step 15: the memory of a window. Above: each token with its list. Below: a table where both sides grow by the same factor
  S[15] = function () {
    var s = '', X = 96, W = ['When', 'does', 'my', 'refund', 'come', '?', 'Your', 'refund'], P = 104, tx = function (i) { return X + i * P; }, TY = 138, i;
    for (i = 0; i < 9; i++) (function (i) {
      var last = i === 8, o = last ? { on: 1, now: ['1@token#2', '2@new'], wait: '@token#2' } : { on: i < 6 ? 0 : 1, now: ['2@all', '3@each'], wait: i < 6 ? 0 : i === 6 ? '@writes' : '@token' };
      s += part('<rect class="hl" x="' + (tx(i) - 5) + '" y="' + (TY - 27) + '" width="' + (P + 2) + '" height="54" rx="12"/><rect class="sheet" x="' + tx(i) + '" y="' + (TY - 22) + '" width="' + (P - 8) + '" height="44" rx="9"/>' + text(tx(i) + (P - 8) / 2, TY + 8.2, last ? 'comes' : W[i], { a: 'middle', s: i > 5 ? w.bold : '' }), KP(o));
      if (!last) s += part('<rect class="hl" x="' + (tx(i) + 11) + '" y="172" width="74" height="66" rx="10"/>' + [0, 1, 2, 3, 4, 5].map(function (c) { return '<rect x="' + (tx(i) + 18 + (c % 3) * 21) + '" y="' + (180 + (c > 2 ? 26 : 0)) + '" width="18" height="22" rx="4" fill="' + NEW + '" fill-opacity="' + [.9, .4, .65, .3, .8, .5][c] + '"/>'; }).join(''), KP({ on: 3, now: ['3@list'].concat(i === 0 ? ['4@one#2', '5@eight'] : ['5@eight']), wait: L(3, '@list', 0) + i * 70 }));
    })(i);
    s += w.txt(1044, 146, 'New token', { on: 1, off: 3, wait: '@token#2' }, { c: 'k' }) + w.txt(1034, 200, 'A list of numbers', { on: 4, wait: 0 }, { s: w.bold + ';font-size:20px' }) + w.txt(1034, 228, 'in memory', { on: 4, wait: 0 }, { s: 'font-size:20px' });
    // sentences 1 to 3: the model writes the next token, and for it it looks at all tokens before
    s += k.llm(640, 430, 1.3, 'm15', { on: 0, off: 4, now: ['1@model', '2@looks'] }) + w.ar('M724,410 C930,390 972,300 976,186', [976, 174], { on: 1, off: 4, now: ['1@writes'], wait: '@writes' }, NAVY, { a: -90 }) + part(label(0, 330, 'Writes one token', null, { left: 944 }), { on: 1, off: 4, now: ['1@writes'], wait: '@writes' });
    for (i = 0; i < 8; i++) s += part('<path class="wire" pathLength="1" d="M' + (tx(i) + 48) + ',' + 168 + ' C' + (tx(i) + 48) + ',270 ' + (598 + i * 9) + ',280 ' + (606 + i * 9) + ',362" stroke="#8DA3C4" stroke-width="2.6" fill="none"/>', { cls: 'draw keep', on: 2, off: 3, wait: L(2, '@looks', 0) + i * 80 });
    s += part(label(0, 330, 'Looks at all of them again', null, { left: X }), { on: 2, off: 4, now: ['2@again'], wait: '@all' }) + w.card(X, 404, 380, ['For each token', 'one list of numbers in memory'], { on: 3, off: 4, now: ['3@list', '3@memory'], wait: '@each' }, NEW);
    // the table: tokens at the left, memory at the right, the factor between two rows on both sides
    var T = 258, H = 372, RY = function (r) { return T + 86 + r * 76; }, A = 196, M = 560, big = w.bold + ';font-size:26px', cell = function (x, y, W, t, o, q) { return part('<rect class="hl" x="' + (x - W / 2 - 5) + '" y="' + (y - 27) + '" width="' + (W + 10) + '" height="54" rx="12"/>' + (q ? '<rect class="own" x="' + (x - W / 2) + '" y="' + (y - 22) + '" width="' + W + '" height="44" rx="10" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' : '<rect x="' + (x - W / 2) + '" y="' + (y - 22) + '" width="' + W + '" height="44" rx="10" fill="#EEF0F4"/>') + text(x, y + 9, t, { a: 'middle', s: big }), KP(o)); };
    var fac = function (x, r, t, o) { return w.ar('M' + x + ',' + (RY(r) + 24) + ' V' + (RY(r) + 40), [x, RY(r) + 51], o, NAVY, { a: 90 }) + part(text(x + 16, RY(r) + 46, t, { s: w.bold }), KP(o)); };
    s += part('<rect class="sheet" x="' + X + '" y="' + T + '" width="640" height="' + H + '" rx="12"/><path class="rule" d="M' + (X + 20) + ',' + (T + 50) + ' H' + (X + 620) + '"/>' + text(A + 60, T + 35, 'Tokens in the window', { a: 'middle', s: w.bold }) + text(M, T + 35, 'Memory', { a: 'middle', s: w.bold }), KP({ on: 4, wait: 0 }));
    s += cell(A + 60, RY(0), 210, '1', { on: 4, now: ['4@one#2'], wait: '@one#2' }) + cell(M, RY(0), 250, '128 KB', { on: 4, now: ['4@hundred'], wait: '@hundred' });
    s += fac(A + 60, 0, '× 8', { on: 5, now: ['5@eight'], wait: '@eight' }) + cell(A + 60, RY(1), 210, '8', { on: 5, now: ['5@eight'], wait: '@eight' }) + fac(M, 0, '× 8', { on: 5, now: ['5@times'], wait: '@eight#2' }) + cell(M, RY(1), 250, '1,024 KB = 1 MB', { on: 5, now: ['5@one'], wait: '@one' });
    s += fac(A + 60, 1, '× 500', { on: 6, now: ['6@five'], wait: '@five' }) + cell(A + 60, RY(2), 210, 'about 4,000', { on: 6, now: ['6@four'], wait: '@four' }) + fac(M, 1, '× 500', { on: 7, now: ['7@five'], wait: '@needs' }) + cell(M, RY(2), 250, 'about 500 MB', { on: 7, off: '7@half', now: ['7@five'], wait: '@five' }) + cell(M, RY(2), 250, '500 MB = ½ GB', { on: 7, now: ['7@half'], wait: '@half' });
    s += fac(A + 60, 2, '× 32', { on: 8, now: ['8@thirty'], wait: '@thirty' }) + cell(A + 60, RY(3), 210, 'about 128,000', { on: 8, now: ['8@larger'], wait: '@larger' }) + cell(M, RY(3), 250, '?', { on: 8, off: '9@sixteen', now: ['8@how'], wait: '@how' }, 1) + fac(M, 2, '× 32', { on: 9, now: ['9@thirty'], wait: '@thirty' }) + cell(M, RY(3), 250, '16 GB', { on: 9, now: ['9@sixteen'], wait: '@sixteen' });
    // the right side: which model, then the two windows as bars, then the memory of a small computer
    var RX = 764, RW = 420;
    s += w.card(RX, 258, RW, ['Example: Llama 3.1 8B', '1 token: 128 KB', '1 MB is 1,024 KB'], { on: 4, off: 7, now: ['4@model'], wait: '@open' });
    s += part('<rect class="sheet" x="' + RX + '" y="258" width="' + RW + '" height="172" rx="12"/>' + text(RX + 24, 294, 'Memory of the window', B), KP({ on: 7, wait: '@so' })) + part('<rect class="bar" x="' + (RX + 24) + '" y="312" width="11.6" height="38" rx="4"/>' + text(RX + 50, 339, '½ GB', B), KP({ on: 7, now: ['7@half'], wait: '@half' }));
    s += part('<rect x="' + (RX + 24) + '" y="368" width="372" height="38" rx="8" fill="' + C.blue + '"/>' + text(RX + 210, 395, '16 GB: 32 times as long', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 9, now: ['9@sixteen'], wait: '@sixteen' }));
    s += part('<rect class="sheet" x="' + RX + '" y="448" width="' + RW + '" height="182" rx="12"/>' + k.known('laptop', RX + 40, 482, 34) + text(RX + 68, 490, 'Memory of a small computer', B), KP({ on: 10, wait: 0 })) + part('<rect class="hl" x="' + (RX + 18) + '" y="514" width="272" height="62" rx="12"/><rect x="' + (RX + 24) + '" y="520" width="260" height="50" rx="9" fill="' + OLD + '"/>' + text(RX + 154, 553, 'The model itself', { a: 'middle', s: w.bold + ';fill:#fff' }), KP({ on: 10, now: ['10@model'], wait: '@model' })) + part('<rect class="hl" x="' + (RX + 286) + '" y="514" width="28" height="62" rx="9"/><rect class="bar" x="' + (RX + 292) + '" y="520" width="16" height="50" rx="5"/>' + text(RX + 372, 606, 'A small window fits', { a: 'end', s: 'font-weight:650;fill:#4C7A57' }), KP({ on: 10, now: ['10@window'], wait: '@small#2' }));
    return { s: s, dy: 0 };
  };

  // step 16: the study, two ways to ask, and the name
  S[16] = function () {
    var s = '', X = 96, W = 532, R = 652, H = 296;
    s += w.win(X, 108, W, H, 'Only the right text', 'document', { on: 0, now: ['3@three'] }) + w.win(R, 108, W, H, 'Everything', 'document', { on: 0, now: ['3@everything'] });
    s += part(k.page(X + W / 2, 236, 1.5, '#2C4273'), KP({ on: 0 })) + part([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { return k.page(R + 86 + i * 33, 236, 1.5); }).join(''), KP({ on: 0, now: ['1@more'] }));
    s += w.txt(X + W / 2, 336, 'about 300 tokens', { on: 3, now: [], wait: '@three' }, { a: 'middle', s: w.bold }) + w.txt(R + W / 2, 336, 'about 113,000 tokens', { on: 3, wait: '@hundred#2' }, { a: 'middle', s: w.bold });
    s += part(label(X + W / 2, 374, 'Better answers'), { on: 3, now: ['3@better'], wait: '@better' }) + part(label(R + W / 2, 374, 'Worse answers'), { on: 3, now: ['3@everything'], wait: '@everything' }) + part(label(R + W / 2, 336, 'More text: better?'), { on: 1, off: 3, now: ['1@better'], wait: '@better' });
    s += w.card(X, 424, 1088, ['Study by Chroma, 2025', '18 models answered questions about old chats'], { on: 2, now: ['2@study'], wait: '@study' });
    // context rot: the text grows, the answers fall. No numbers, because it is the idea
    s += part('<rect class="sheet" x="' + X + '" y="530" width="1088" height="112" rx="12"/>', KP({ on: 4, wait: 0 })) + part(label(0, 586, 'Context rot', null, { left: X + 26 }), { on: 4, now: ['4@context'], wait: '@context' });
    s += part('<path d="M330,574 L770,574 L770,542 Z" fill="' + C.blue + '"/>' + text(794, 570, 'The text gets longer', B), KP({ on: 4, now: ['4@longer'], wait: '@text' })) + part('<path d="M330,594 L770,594 L330,630 Z" fill="#C15E4A"/>' + text(794, 620, 'The answers get worse', w.BAD), KP({ on: 4, now: ['4@worse'], wait: '@answers' }));
    return { s: s, dy: 0 };
  };
})();

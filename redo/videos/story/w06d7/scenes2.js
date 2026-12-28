/* Steps 11 to 16: the full job in four questions, what to do first, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.a1, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['Where is the right text?', 'In a page, not in the prompt', 'doc'], ['Which repair fits?', 'A search by words', 'code'], ['Does it help the others?', 'From 19 to 26 of 30', 'pytest'], ['How does it stay away?', 'A new question in the test', 'github']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 11: the log of one answer, and a text search over the pages
  S[11] = function () {
    k.dir = 'support-bot';
    var s = list([{ now: ['1@where'], q: [1, '@where'], a: [5, '@never'] }, {}, {}, {}]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); };
    s += w.term(PX, 106, PW, 278, 'Terminal', { on: 2, now: ['2@log'], wait: '@log' }) + l(180, 'question  What does the code R03 mean?', { on: 2, now: ['2@question'], wait: '@question' }) + [['chunk 1   R02 Account closed', 0], ['chunk 2   Return a payment', 1], ['chunk 3   Bank holidays', 2], ['chunk 4   Add a bank account', 3]].map(function (q, i) { return l(214 + i * 32, q[0], { on: 2, now: ['3@none'], wait: L(2, '@chunks', 0) + i * 160 }); }).join('') + l(350, 'answer    Your account is closed.', { on: 2, now: ['2@reply'], wait: '@reply' });
    s += part(label(0, 424, 'R03 is in none of the four', null, { left: PX }), { on: 3, off: 4, now: ['3@none'], wait: '@none' });
    s += w.term(PX, 398, PW, 130, 'Terminal', { on: 4, now: ['4@looks'], wait: '@looks+600' }) + w.typ('ty11', PX + 12, 470, PW - 24, '$ grep -r "R03" pages/', { on: 4, now: ['4@search'], wait: '@looks+600' }, L(4, '@looks', 0) + 950, 46) + l(504, 'pages/bank-codes.md:R03 No account found', { on: 4, now: ['4@one'], wait: '@one' });
    s += w.card(PX, 544, PW, ['The text exists, but it did not come', 'Broken stage: the search'], { on: 5, now: ['5@exists', '5@broken'], wait: '@exists' }, BAD) + w.note(LX, 586, 'Example log', { on: 2, wait: '@log' });
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 12: two lists become one. The right block is only in the list by words
  S[12] = function () {
    var s = list([DONE, { now: ['1@which'], q: [1, '@which'], a: [4, '@adds'] }, {}, {}]), CX = [668, 875, 1082], y = function (r) { return 212 + r * 62; }, P = function (c, r, m) { return Object.assign({ x: CX[c], y: y(r), rx: -10, ry: -10 }, m); };
    var A = ['R02', 'Return', 'Holidays', 'Account'], W2 = ['R03'], N2 = ['R03', 'R02', 'Return', 'Holidays'];
    s += part(label(CX[0], 134, 'By meaning'), { on: 2, now: ['2@meaning'], wait: '@search' }) + part(label(CX[1], 134, 'By words'), { on: 3, now: ['3@words', '4@adds'], wait: '@words' }) + part(label(CX[2], 134, 'Together'), { on: 4, now: ['4@together'], wait: '@puts' });
    s += w.card(PX, 462, 302, ['R03: almost no', 'meaning'], { on: 2, now: ['2@code', '2@meaning#2'], wait: '@short' }, BAD) + w.card(PX + 316, 462, 302, ['R03 = R03', 'Exactly the same'], { on: 3, now: ['3@exactly'], wait: '@exactly' }, GREEN);
    s += part(label(0, 590, 'Hybrid search', null, { left: PX }), { on: 4, now: ['4@hybrid'], wait: '@hybrid' }) + part(label(0, 590, 'Only one change', null, { left: 760 }), { on: 5, now: ['5@one', '5@change'], wait: '@change' });
    s += v.scene(A.map(function (q, i) { return v.solid('a12' + i, q, 158, 46, 'sky', { d: 28, fs: 22 }) + v.solid('b12' + i, N2[i], 158, 46, i ? 'sky' : 'mint', { d: 28, fs: 22 }); }).join('') + v.solid('w12', 'R03', 158, 46, 'mint', { d: 28, fs: 22 }), { on: 0 }, 'q12c', d.CAM);
    return { s: s, dy: 2, go: d.go(5, function (n) { [0, 1, 2, 3].forEach(function (i) { put('a12' + i, n >= 2, P(0, i)); put('b12' + i, n >= 4, P(2, i)); }); put('w12', n >= 3, P(1, 0)); }, {
      2: function () { var a = L(2, '@search', 0); [0, 1, 2, 3].forEach(function (i) { v.move('a12' + i, true, v.slide(P(0, i), a + i * 160, 560, -160)); }); },
      3: function () { v.move('w12', true, v.drop(P(1, 0), L(3, '@words', 0), 160)); },
      4: function () { var a = L(4, '@puts', 0); [0, 1, 2, 3].forEach(function (i) { var F = i ? P(0, i - 1) : P(1, 0), b = a + i * 190; v.move('b12' + i, true, [[0, none(F)], [b, none(F)], [b + 1, F, v.IO], [b + 420, Object.assign({}, F, { x: (F.x + CX[2]) / 2, y: (F.y + y(i)) / 2 - 10, z: 90 }), v.IO], [b + 900, P(2, i)]]); }); }
    }) };
  };

  // step 13: the hit rate, the test, the pull request
  S[13] = function () {
    var s = list([DONE, DONE, { now: ['1@help'], q: [1, '@help'], a: [2, '@twenty'] }, { now: ['3@how'], q: [3, '@how'], a: [3, '@goes'] }]);
    s += w.term(PX, 106, PW, 156, 'Terminal', { on: 2, now: ['2@runs'], wait: '@runs' }) + w.cmd(PX + 12, 180, PW - 24, 'before   hit rate 19 of 30', { on: 2, now: ['2@nineteen'], wait: '@nineteen' }) + w.cmd(PX + 12, 218, PW - 24, 'after    hit rate 26 of 30', { on: 2, now: ['2@twenty'], wait: '@twenty' });
    s += w.card(PX, 278, 302, ['Question 31', 'What does R03 mean?'], { on: 3, now: ['3@question', '3@test'], wait: '@goes' }, NAVY) + w.card(PX + 316, 278, 302, ['The bot now says', 'No account found'], { on: 4, now: ['4@asks', '4@right'], wait: '@again' }, GREEN);
    s += w.pr(PX, 388, PW, 210, 'Add a search by words', 322, { on: 5, now: ['5@pull'], wait: '@pull' }) + w.row(PX, 478, PW, 'Broken stage', 'search', { on: 6, now: ['6@stage'], wait: '@stage' }) + w.row(PX, 522, PW, 'Hit rate', '19 → 26 of 30', { on: 6, now: ['6@numbers'], wait: '@numbers' }, w.G) + w.approved(PX + 20, 566, 'Max approved these changes', { on: 6, wait: '@check' });
    s += part(label(0, 590, 'No larger model: less cost', null, { left: LX }), { on: 7, now: ['7@larger', '7@cost'], wait: '@larger' }) + w.note(LX, 638, 'Example numbers', { on: 2, wait: '@nineteen' });
    return { s: s, dy: 0 };
  };

  // step 14: four questions, each with its answer
  S[14] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['A user reports a wrong answer', 'It comes from a real question', 'Open its log', 'Where is the right text?', 2, '@user', '@log', GREEN], ['The bot is new', 'No log and no users', 'Write 20 questions', 'Then start with them', 3, '@new', '@write', NAVY], ['A teammate wants a new technique', 'It helped another team', 'Ask for the wrong answer', 'Which one does it repair?', 4, '@teammate', '@ask', NAVY], ['The numbers are good enough', 'Users get what they need', 'Stop', 'Each new part costs', 5, '@numbers', '@stop', GREEN]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 15: two columns. Each rule has its reason under it
  S[15] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Log question, chunks and answer', 'Or you cannot find the stage', 2, '@save', '@stage'], ['Change one thing at a time', 'You know what helped', 3, '@change', '@know'], ['Put each repaired question in the test', 'The same fault can come back', 4, '@put', '@back']]],
      ['Do not', '#F6E9E3', [['Start with a larger model', 'It cannot read a lost text', 5, '@start', '@read'], ['Trust one good answer', 'The next question can still fail', 6, '@trust', '@next'], ['Choose only from a study', 'Your texts are different', 7, '@choose', '@texts']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 16: the chain with a green lamp
  S[16] = function () {
    var s = '', P = { x: 640, y: 258, rx: -12, ry: -13, s: .92 }, F = d.chain('c16', P);
    s += v.scene(F.html(), { on: 0 }, 'q16c', d.CAM);
    s += part(label(0, 170, 'Where did it get lost?', null, { left: 96 }), { on: 3, now: ['3@lost'], wait: '@find' }) + part(label(0, 170, 'One repair', null, { left: 936 }), { on: 4, now: ['4@one'], wait: '@one' }) + part(label(0, 226, 'The same questions', null, { left: 936 }), { on: 4, now: ['4@same'], wait: '@same' });
    s += w.who('Kate', 150, 530, 1.35, { on: 0, now: [] }) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Open one log', 'of a wrong answer', 5, '@log'], ['2', 'Find the right text', 'where is it?', 6, '@where'], ['3', 'Write one word', 'pages, search, answer', 6, '@write']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="260" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    return { s: s, dy: 2, go: d.go(6, function (n) { F.rest({ l: n >= 2 ? 1 : 0, t: n >= 2 ? 2 : 0 }); }, {
      1: function () { v.move('c16', true, [[0, Object.assign({}, P, { ry: -46, z: -180 }), v.OUT], [1100, P]]); },
      2: function () { var a = L(2, '@search', 0), b = Math.max(a + 1000, L(2, '@prompt', 0)); v.move('c16t', true, F.walk([[0, 0], [a, 1], [b, 2]])); F.light(0, 1, Math.max(b + 950, L(2, '@answer', 0))); },
      3: function () { var c = L(3, '@lost', 0); F.light(1, 2, L(3, '@wrong', 0)); F.shake('g1', F.box(1), L(3, '@stage', 0)); d.swap('c16t', 'c16tx', F.walk([[0, 2], [600, 1]]).concat([[c, F.txt(1), v.IO], [c + 400, F.txt(1, { rz: 0 })]]), c + 200); },
      4: function () { var a = L(4, '@prove', -300); d.swap('c16tx', 'c16t', [[0, F.txt(1, { rz: 0 })], [a, F.txt(1, { rz: 0 }), v.IO], [a + 200, F.txt(1), v.IO], [a + 620, F.txt(1, { x: (F.txt(1).x + F.txt(2).x) / 2, y: F.txt(1).y - 14, z: 60 }), v.IO], [a + 1100, F.txt(2)]], a + 100); F.light(2, 1, a + 1150); }
    }) };
  };
})();

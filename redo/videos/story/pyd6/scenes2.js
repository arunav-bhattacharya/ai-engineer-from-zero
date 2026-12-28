/* Steps 13 to 17: the full job in four questions, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.t, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['What must come out?', 'Stars, last four digits', 'doc'], ['Can he write it?', 'One line, no search', 'python'], ['Which test shows it?', 'Two tests', 'pytest'], ['Can a teammate check it?', 'A small pull request', 'github']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 13: the ticket, and the line from memory
  S[13] = function () {
    var s = list([{ now: ['2@one'], q: [2, '@one'], a: [3, '@stars'] }, { now: ['4@two'], q: [4, '@two'], a: [5, '@one'] }, {}, {}]);
    s += w.issue(PX, 106, PW, 126, 'Full card number in a log line', 118, { on: 1, now: ['1@ticket'], wait: '@ticket' }, { repo: 'billing / payments', by: 'found in a review' });
    s += w.term(PX, 250, PW, 146, 'payments.log', { on: 1, now: [], wait: '@log' }) + w.cmd(PX + 12, 322, PW - 24, 'paid with card 4000123412341234', { on: 1, now: ['1@full'], wait: '@full' }) + w.cmd(PX + 12, 370, PW - 24, 'paid with card ************1234', { on: 3, now: ['3@stars', '3@digits'], wait: '@stars' });
    s += w.ide(PX, 414, PW, 112, 'mask.py', { on: 5, now: [], wait: 0 }, 'from memory') + w.src(PX + 12, 492, PW - 24, 2, C.k('return') + ' ' + C.s('"*"') + ' * (len(card) - 4) + card[-4:]', { on: 5, now: ['5@stars', '5@last'], wait: '@types' });
    s += w.card(PX, 544, PW, ['Less than a minute', 'No search'], { on: 6, now: ['6@minute', '6@nothing'], wait: '@searches' }, GREEN) + w.note(LX, 582, 'An example ticket and an invented number', { on: 1, wait: '@full' });
    return { s: s, dy: 0 };
  };

  // step 14: a second test, and what no drill had
  S[14] = function () {
    k.dir = 'payments';
    var s = list([DONE, DONE, { now: ['1@three'], q: [1, '@test'], a: [5, '@both'] }, { now: ['6@four'], q: [6, '@teammate'], a: [6, '@request'] }]), l = function (y, n, a, o, c) { return w.src(PX + 12, y, PW - 24, n, a, o, c); };
    s += w.ide(PX, 106, PW, 148, 'test_mask.py', { on: 1, now: [], wait: '@writes' }, 'the tests') + l(184, 5, C.k('assert') + ' mask(...) == ' + C.s('"************1234"'), { on: 1, now: ['1@same', '2@green'], wait: '@same' }) + l(224, 9, C.k('assert') + ' mask(' + C.s('"123"') + ') == ' + C.s('"***"'), { on: 3, now: ['3@second', '3@three'], wait: '@second' }, 'add');
    s += w.term(PX, 266, PW, 142, 'Terminal', { on: 2, now: [], wait: 0 }) + w.cmd(PX + 12, 328, PW - 24, '$ uv run pytest -q', { on: 2, now: [], wait: 0 }) + w.cmd(PX + 12, 359, PW - 24, '1 passed', { on: 2, off: '3@red', now: ['2@green'], wait: '@green' }) + w.cmd(PX + 12, 359, PW - 24, "<tspan fill=\"#FFA39A\">AssertionError: assert '123' == '***'</tspan>", { on: 3, off: '5@become', now: ['3@red', '3@hidden'], wait: '@red' }, 1) + w.cmd(PX + 12, 390, PW - 24, '<tspan fill="#FFA39A">1 failed, 1 passed</tspan>', { on: 3, off: '5@become', now: [], wait: L(3, '@red') + 400 }, 1) + w.cmd(PX + 12, 359, PW - 24, '2 passed', { on: 5, now: ['5@green'], wait: '@green' }) + w.ok(PX + 144, 359, { on: 5, wait: L(5, '@green') + 200 });
    s += w.ide(PX, 420, PW, 142, 'mask.py', { on: 5, now: [], wait: 0 }, 'the new part') + l(496, 2, C.k('if') + ' len(card) &lt;= 4:', { on: 5, now: ['5@digits'], wait: 0 }, 'add') + l(536, 3, '    ' + C.k('return') + ' ' + C.s('"*"') + ' * len(card)', { on: 5, now: ['5@stars'], wait: '@stars' }, 'add');
    s += w.pr(PX, 576, PW, 60, 'Hide the card number in the log', 119, { on: 6, now: ['6@pull'], wait: '@pull' });
    s += part(label(0, 590, 'In no drill: time to think', null, { left: LX }), { on: 4, now: ['4@drill', '4@think'], wait: '@drill' }) + w.note(LX, 640, 'Real runs of pytest', { on: 3, wait: '@red' });
    return { s: s, dy: 0 };
  };

  // step 15: four questions, each with its answer
  S[15] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['You understand code', 'But you cannot start to write', 'Drills', 'They are made for this', 2, '@understand', '@drills', GREEN], ['You do not understand the idea', 'A drill does not explain', 'Read the lesson', 'Then come back', 3, '@idea', '@read', NAVY], ['You need it once a year', 'A rare line', 'Search for it', 'Do not train it', 4, '@once', '@search', NAVY], ['An AI assistant writes it', 'You check the code', 'Train these forms', 'What you check each day', 5, '@assistant', '@train', GREEN]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Type each drill yourself', 'A paste trains nothing', 2, '@type', '@paste'], ['Use the clock', 'It shows where you still search', 3, '@clock', '@search'], ['Read the test first', 'It shows your own mistake', 4, '@test', '@mistake']]],
      ['Do not', '#F6E9E3', [['Do all thirty each day', 'The easy ones cost time', 5, '@thirty', '@easy'], ['Repeat a slow one at once', 'The gap does the work', 6, '@repeat', '@gap'], ['Stop at a green test', 'Slow is not ready', 7, '@stop', '@ready']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 17: the keyboard, and now the keys go down
  S[17] = function () {
    var P = { x: 632, y: 254, rx: 48, rz: 0, s: .62 }, F = d.board('c17', P, 52), s = '';
    s += w.card(85, 122, 300, ['One tiny function', 'Memory, clock, test'], { on: 2, now: ['2@tiny', '2@clock'], wait: '@drill' }, NAVY) + w.card(85, 236, 300, ['A fail, a slow pass', 'On the list'], { on: 3, now: ['3@slow', '3@list'], wait: '@fail' }, BAD);
    s += w.card(884, 122, 300, ['After longer gaps', 'You repeat them'], { on: 3, now: ['3@repeat', '3@gaps'], wait: '@repeat' }, NAVY) + w.card(884, 236, 300, ['Your head is free', 'For the hard lines'], { on: 4, now: ['4@head', '4@hard'], wait: '@head' }, GREEN);
    s += w.who('Victor', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Start drill one', 'an amount of money', 5, '@start'], ['2', 'One minute', 'with the clock', 5, '@one'], ['3', 'Tomorrow', 'start with your list', 6, '@tomorrow']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="260" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(F.html(), { on: 0 }, 'q17c', d.CAM);
    return { s: s, dy: 2, go: d.go(6, function () { F.rest(); }, { 1: function () { v.move('c17', true, [[0, Object.assign({}, P, { rz: -44, z: -180 }), v.OUT], [1000, P]]); }, 2: function () { F.type('defmask', L(2, '@function', 0), 220); }, 4: function () { F.type('defmaskcard', L(4, '@fingers', 0), 200); } }) };
  };
})();

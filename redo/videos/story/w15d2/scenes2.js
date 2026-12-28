/* Steps 11 to 13 and 15 to 18 (step 14 is in scenes3.js): the full job in four questions, stop or wrong, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.a1, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['Does the circle stop?', 'Yes, after 4 calls', 'term'], ['What is lost in a crash?', 'One call', 'term'], ['Do all runs end?', 'Yes, 36 of 36', 'pytest'], ['Are the answers right?', 'No: 27 are wrong', 'doc']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + (i === 3 ? k.xmark : k.tick)(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 11: one real run, call by call
  S[11] = function () {
    k.dir = 'helper';
    var s = list([{ now: ['1@one'], q: [1, '@circle'], a: [6, '@gone'] }, {}, {}, {}]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); };
    s += w.term(PX, 106, PW, 540, 'Terminal, one real run, made shorter', { on: 2, now: [], wait: 0 }) + w.typ('ty11', PX + 12, 180, PW - 24, '$ uv run python harness.py C-02', { on: 2, now: ['2@case'], wait: 0 }, L(2, '@runs', 0) + 60, 42);
    s += l(222, 'call 1: 1119 tokens', { on: 3, now: ['3@first'], wait: '@first' }) + ['get_customer CUS-202', 'get_payment PAY-302', 'get_bill BILL-100  FAILED', 'get_return_code R01', 'get_policy returned-payments', 'get_policy late-fees'].map(function (q, i) { return l(256 + i * 34, '  ' + q, { on: 3, now: ['3@six'], wait: L(3, '@six', 0) + i * 130 }); }).join('') + l(464, 'call 2: 1618 tokens', { on: 3, now: ['3@second'], wait: '@second' }) + l(498, '  get_bill BILL-702', { on: 3, now: ['3@missing'], wait: '@missing' });
    s += l(536, 'call 3: 1734 tokens', { on: 4, now: ['4@third'], wait: '@third' }) + l(574, 'call 4: 1394 tokens', { on: 5, now: ['5@fourth'], wait: '@fourth' }) + l(616, 'stop: answer. ... 4 calls, 2 repeats stopped', { on: 6, now: ['6@four', '6@ends'], wait: '@four' });
    s += w.card(LX, 552, LW, ['Two rules again: not run', 'Then no tools, so the model writes'], { on: 4, now: ['4@neither', '5@writes'], wait: '@neither' }, NAVY);
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 12: the crash, and the second start
  S[12] = function () {
    k.dir = 'helper';
    var s = list([DONE, { now: ['1@two'], q: [1, '@what'], a: [4, '@third'] }, {}, {}]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); }, X = function (i) { return PX + 84 + i * 150; }, P = function (i) { return { x: X(i), y: 506, rx: -10, ry: -12 }; };
    s += w.term(PX, 106, PW, 184, 'Terminal, first start', { on: 1, now: [], wait: 0 }) + w.typ('ty12a', PX + 12, 180, PW - 24, '$ uv run python harness.py C-02 \\', { on: 1, now: ['2@test'], wait: 0 }, L(1, '@crash', 0) + 60, 42) + w.typ('ty12b', PX + 12, 216, PW - 24, '    --crash-at 3', { on: 1, now: ['2@third'], wait: L(1, '@crash', 0) + 60 + 34 * 42 }, L(1, '@crash', 0) + 60 + 34 * 42, 42) + l(258, '<tspan fill="#FFA39A">crash before the answer of call 3</tspan>', { on: 2, now: ['2@ends'], wait: '@ends' });
    s += w.term(PX, 306, PW, 146, 'Terminal, second start, made shorter', { on: 3, now: [], wait: 0 }) + w.typ('ty12c', PX + 12, 380, PW - 24, '$ uv run python harness.py C-02 --resume', { on: 3, now: ['3@resume'], wait: 0 }, L(3, '@starts', 0), 42) + l(422, 'stop: answer. ... 4 calls, 5,865 tokens', { on: 4, now: [], wait: '@third' });
    s += part(label(X(.5), 580, 'From the file'), { on: 4, now: ['4@file'], wait: '@file' }) + part(label(X(2.5), 580, 'New'), { on: 4, now: ['4@third'], wait: '@third' });
    s += w.note(PX, 632, 'Kept: 1,119 + 1,618 = 2,737 of 5,865 tokens', { on: 5, now: [], wait: '@tokens' }) + part(label(0, 590, 'A crash test is a normal test', null, { left: LX }), { on: 6, now: ['6@test'], wait: '@test' });
    s += v.scene([0, 1, 2, 3].map(function (i) { return v.solid('k11' + i, 'Call ' + (i + 1), 126, 66, i < 2 ? 'mint' : 'blue', { d: 36, fs: 27 }); }).join('') + v.solid('kx', 'Call 3', 126, 66, 'clay', { d: 36, fs: 27 }), { on: 0 }, 'q11c', d.CAM);
    return k.typed({ s: s, dy: 0, go: d.go(6, function (n) { [0, 1, 2, 3].forEach(function (i) { put('k11' + i, n >= (i < 2 ? 2 : 4), P(i)); }); put('kx', n === 2 || n === 3, P(2)); }, {
      2: function () { [0, 1].forEach(function (i) { v.move('k11' + i, true, v.drop(P(i), i * 260, 420, 120)); }); v.move('kx', true, v.drop(P(2), L(2, '@third', 0), 440, 130)); },
      4: function () { [0, 1].forEach(function (i) { hop('k11' + i, P(i), L(4, '@first', 0) + i * 180, 14); }); var a = L(4, '@third', 0); v.move('kx', true, [[0, P(2)], [a - 200, P(2), 'ease-in'], [a, Object.assign(P(2), { s: .001, o: 0 })]]); [2, 3].forEach(function (i) { v.move('k11' + i, true, v.drop(P(i), a + (i - 2) * 420, 420, 120)); }); }
    }) }, 6);
  };

  // step 13: before and after, as cells
  S[13] = function () {
    var s = list([DONE, DONE, { now: ['1@three'], q: [1, '@do'], a: [2, '@yes'] }, { now: ['3@four'], q: [3, '@are'], a: [4, '@wrong'] }]), col = function (a, b) { return Array.from({ length: 36 }, function (q, i) { return i < a ? 'mint' : i < a + b ? 'clay' : 'sand'; }); }, A = k.cells36('a12', PX + 40, 188, col(7, 15), 35), Z = k.cells36('z12', PX + 40, 406, col(9, 27), 35), num12 = function (y, L0) { return L0.map(function (q, i) { return part('<rect x="' + (PX + 22 + i * 196) + '" y="' + (y - 17) + '" width="20" height="20" rx="6" fill="' + ['#8CCBA5', '#C9604A', '#8CC5CC'][i] + '"/>' + text(PX + 52 + i * 196, y, q[0], B), KP({ on: q[1], now: q[3] ? [q[1] + q[2]] : [], wait: q[2] })); }).join(''); };
    s += w.paper(PX, 106, PW, 210, 'Before', '#8793AC', { on: 1, now: [], wait: 0 }) + num12(301, [['7 right', 1, '@twelve'], ['15 wrong', 1, '@twelve'], ['14 stopped', 1, '@twelve']]);
    s += w.paper(PX, 324, PW, 212, 'With the harness', NAVY, { on: 2, now: [], wait: 0 }) + num12(520, [['9 right', 3, '@nine', 1], ['27 wrong', 4, '@twenty', 1], ['0 stopped', 2, '@zero', 1]]);
    s += w.note(LX, 582, 'Real runs: 12 cases, 3 times each', { on: 1, wait: '@cases' });
    s += v.scene(A.html + Z.html, { on: 0 }, 'q12c', d.CAM);
    var idx = Array.from({ length: 36 }, function (q, i) { return i; }), up = function (F, m) { return function (i) { return Object.assign(F.at(i), m); }; };
    return { s: s, dy: 0, go: d.go(4, function (n) { idx.forEach(function (i) { put('a12' + i, n >= 1, A.at(i)); put('z12' + i, n >= (i < 9 ? 3 : 4), Z.at(i)); }); }, {
      1: function () { idx.forEach(function (i) { v.move('a12' + i, true, v.drop(A.at(i), 300 + i * 30, 320, 70)); }); }, 3: function () { idx.slice(0, 9).forEach(function (i) { v.move('z12' + i, true, v.drop(Z.at(i), L(3, '@nine', -200) + i * 60, 340, 80)); }); }, 4: function () { idx.slice(9).forEach(function (i, j) { v.move('z12' + i, true, v.drop(Z.at(i), L(4, '@twenty', -300) + j * 45, 340, 80)); }); }
    }) };
  };

  // step 15: two runs to the end
  S[15] = function () {
    var s = '', A = function (x, m) { return Object.assign({ x: x, y: 206, rx: -10, ry: -12 }, m); }, Z = function (x, m) { return Object.assign({ x: x, y: 400, rx: -10, ry: -12 }, m); }, ar = function (x, x2, y, on, wt, c) { return part(arrow('M' + x + ',' + y + ' H' + x2, [x2 + 16, y], c), { on: on, cls: 'draw keep', wait: wt }); };
    s += part(text(85, 136, 'Run 1: it stops', B), KP({ on: 0, now: ['1@two', '2@stops'] })) + ar(270, 396, 206, 2, '@person', GREEN) + ar(606, 672, 206, 2, '@customer', GREEN) + part(text(85, 330, 'Run 2: it ends', B), KP({ on: 0, now: ['1@two', '3@second'] })) + ar(270, 672, 400, 3, '@goes', BAD);
    s += part(label(480, 356, 'It never reads the report'), { on: 5, now: ['5@never'], wait: '@never' });
    s += w.card(884, 150, 300, ['A little later', 'But a person looked'], { on: 2, now: ['2@waits'], wait: '@waits' }, GREEN) + w.card(884, 346, 300, ['Wrong', 'And nobody saw it'], { on: 3, now: ['3@wrong'], wait: '@wrong' }, BAD);
    s += w.card(85, 506, 540, ['For the harness, run 2 is good', 'It has an end and a report'], { on: 4, now: ['4@good', '5@reads'], wait: '@harness' }, NAVY) + w.card(644, 506, 540, ['Missing: a check', 'It compares the report with the data'], { on: 6, now: ['6@check', '6@data'], wait: '@check' }, GREEN);
    s += v.scene(v.solid('a13', 'Limit', 150, 84, 'sand', { d: 44, fs: 31 }) + v.solid('b13', 'Person', 160, 84, 'sky', { d: 44, fs: 31 }) + v.solid('c13', 'Letter', 0 + 130, 84, 'mint', { d: 30, fs: 29 }) + v.solid('e13', 'Report', 170, 84, 'clay', { d: 44, fs: 28, sub: 'no payment' }) + v.solid('f13', 'Letter', 130, 84, 'clay', { d: 30, fs: 29 }), { on: 0 }, 'q13c', d.CAM);
    var X3 = 772;
    return { s: s, dy: 0, go: d.go(6, function (n) { put('a13', n >= 2, A(176)); put('b13', n >= 2, A(504)); put('c13', n >= 2, A(X3)); put('e13', n >= 3, Z(176)); put('f13', n >= 3, Z(X3)); }, {
      2: function () { v.move('a13', true, v.drop(A(176), L(2, '@stops', 0), 460, 130)); v.move('b13', true, v.drop(A(504), L(2, '@person', 0), 460, 130)); v.move('c13', true, v.drop(A(X3), L(2, '@customer', 0), 460, 130)); },
      3: function () { v.move('e13', true, v.drop(Z(176), L(3, '@says', 0), 460, 130)); var a = L(3, '@goes', 0); v.move('f13', true, [[0, Z(240, { s: .001 })], [a, Z(240, { s: .001 }), v.OUT], [a + 200, Z(290, { z: 60 }), v.IO], [a + 1000, Z(X3)]]); }
    }) };
  };

  // step 16: four questions, each with its answer
  S[16] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['One question, one answer', 'No tools', 'A time limit', 'It is enough', 2, '@question', '@time', NAVY], ['A model calls tools in a loop', 'It can go in a circle', 'Limits and stops', 'And a clear “failed”', 3, '@tools', '@limits', GREEN], ['A run of many minutes', 'Or it waits for a person', 'Save the state', 'Before each call', 4, '@minutes', '@save', GREEN], ['A result goes out', 'No person between', 'Add a check', 'Or a person reads it', 5, '@result', '@add', GREEN]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 17: two columns. Each rule has its reason under it
  S[17] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Set the limits in code', 'A text is only a request', 2, '@set', '@request'], ['Say when a tool failed', 'The model fills a gap with a guess', 3, '@tell', '@guess'], ['Test the crash yourself', 'An untested save often fails', 4, '@test', '@save']]],
      ['Do not', '#F6E9E3', [['Count only the runs that end', 'A wrong answer also ends', 5, '@count', '@wrong'], ['Save only at the end', 'The crash comes before', 6, '@save', '@crash'], ['Pay again without a key', 'The customer can pay two times', 7, '@payment', '@customer']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 18: both sides of the board
  S[18] = function () {
    var P = { x: 636, y: 222, rx: -9, ry: -22, s: .74 }, F = d.board('m16', P, [['mint', d.big('36 of 36', 'runs end', '#17402B')]], [['clay', d.big('27 of 36', 'wrong answers', '#fff')]]), s = '';
    s += w.card(85, 122, 342, ['Around the loop', 'Limits, failed, repeats, state'], { on: 2, now: ['2@limits', '2@state'], wait: '@harness' }, NAVY) + w.card(85, 236, 342, ['After a crash', 'Only the open call is lost'], { on: 3, now: ['3@crash'], wait: '@crash' }, GREEN);
    s += w.card(872, 122, 312, ['Read both sides', 'Runs that end, right runs'], { on: 4, now: ['4@sides', '4@right'], wait: '@sides' }, NAVY);
    s += w.who('Mia', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + part(label(150, 624, 'Mia'), { on: 0 }) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Start the harness', 'with one case', 5, '@start'], ['2', 'End the program', 'in the third call', 5, '@end'], ['3', 'Resume it', 'find the two calls', 6, '@resume']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="260" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(F.wrap(), { on: 0 }, 'q16c', d.CAM);
    return { s: s, dy: 2, go: d.go(6, function (n) { F.rest({ turn: n >= 4 ? 180 : 0 }); }, {
      1: function () { v.move('m16', true, [[0, Object.assign({}, P, { ry: -56, z: -180 }), v.OUT], [1000, P]]); }, 4: function () { F.turn(0, 180, L(4, '@sides', 0), 1300); }
    }) };
  };
})();

/* Steps 12 to 17: the full job in four questions, when, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.v8, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['Which wait is it?', 'The line', 'term'], ['How many users fit?', 'Eight', 'pytest'], ['What does he change?', 'Two more servers', 'serve'], ['How to see it earlier?', 'An alert', 'code']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 12: the numbers of the server
  S[12] = function () {
    var s = list([{ now: ['2@one'], q: [2, '@one'], a: [5, '@line'] }, {}, {}, {}]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); };
    s += w.term(PX, 106, PW, 206, 'Terminal, at noon', { on: 3, now: [], wait: '@page' }) + l(182, '$ curl -s localhost:8000/metrics | grep num_req', { on: 3, now: ['3@reads'], wait: '@page' }) + l(230, 'vllm:num_requests_running 8.0', { on: 4, now: ['4@eight'], wait: '@eight' }) + l(270, 'vllm:num_requests_waiting 8.0', { on: 4, now: ['4@wait'], wait: '@more' });
    s += w.card(PX, 332, 302, ['In the morning', 'Nobody waits'], { on: 4, now: ['4@morning'], wait: '@morning' }, GREEN) + w.card(PX + 316, 332, 302, ['The prompts', 'The same length all day'], { on: 5, now: ['5@prompts', '5@same'], wait: '@prompts' }, NAVY) + w.card(PX, 450, PW, ['It is the line', 'Shorter prompts do not help here'], { on: 5, now: ['5@line', '5@shorter'], wait: '@line' }, BAD);
    s += w.note(PX, 582, 'Example values, output cut short', { on: 4, wait: '@eight' }) + w.note(LX, 582, 'The server program is vLLM', { on: 3, wait: '@program' });
    return { s: s, dy: 0 };
  };

  // step 13: the load test
  S[13] = function () {
    var s = list([DONE, { now: ['1@two'], q: [1, '@two'], a: [6, '@eight'] }, {}, {}]), y0 = 306, C1 = [PX + 34, PX + 190, PX + 340, PX + 594], row = function (y, a, o, c) { return part('<rect class="hl ' + (c ? 'hdel' : 'hterm') + '" x="' + (PX + 12) + '" y="' + (y - 25) + '" width="' + (PW - 24) + '" height="36" rx="7"/>' + a.map(function (q, i) { return '<text class="mono" x="' + C1[i] + '" y="' + y + '"' + (i === 3 ? ' text-anchor="end"' : '') + ' style="font-size:21px;fill:' + (c || '#3DDC55') + '">' + q + '</text>'; }).join(''), KP(o)); };
    s += w.card(PX, 106, PW, ['The limits of Max', 'First word: 0.5 s. Each later token: 0.05 s'], { on: 2, now: ['2@limits', '2@half'], wait: '@limits' }, NAVY);
    s += w.term(PX, 216, PW, 326, 'Terminal', { on: 3, now: [], wait: '@runs' }) + w.cmd(PX + 12, 290, PW - 24, '$ uv run python bench_stream.py', { on: 3, now: ['3@test'], wait: '@runs' });
    s += row(334, ['users', 'first word', 'tokens/s', 'in time'], { on: 3, now: [], wait: '@one' }, '#9AA6B8') + [[1, '0.20 s', 33, '100%', 3, '@one'], [2, '0.21 s', 61, '100%', 3, '@two'], [4, '0.22 s', 111, '100%', 3, '@four'], [8, '0.25 s', 175, '100%', 4, '@eight'], [16, '2.96 s', 175, '17%', 5, '@sixteen']].map(function (q, i) { return row(374 + i * 37, q.slice(0, 4), { on: q[4], now: i > 2 ? [q[4] + q[5]] : [], wait: q[5] }, i === 4 ? '#FF8E78' : 0); }).join('');
    s += part(label(0, 588, 'Eight users fit, sixteen come', null, { left: PX }), { on: 6, now: ['6@limit', '6@noon'], wait: '@limit' }) + w.note(LX, 582, 'A real run, fewer columns', { on: 3, wait: '@runs' });
    return { s: s, dy: 0 };
  };

  // step 14: two more servers, and the alert
  S[14] = function () {
    var s = list([DONE, DONE, { now: ['1@three'], q: [1, '@what'], a: [3, '@starts'] }, { now: ['5@four'], q: [5, '@how'], a: [6, '@alert'] }]), Y = function (i) { return 292; }, SX = [668, 875, 1082], l = function (y, n, a, o) { return w.src(PX + 12, y, PW - 24, n, a, o); };
    s += w.card(PX, 106, 302, ['More places', 'Each word too slow'], { on: 2, now: ['2@places', '2@slow'], wait: '@places' }, BAD) + w.card(PX + 316, 106, 302, ['A smaller file', 'It needs a new test'], { on: 2, now: ['2@smaller', '2@test'], wait: '@smaller' }, BAD);
    s += SX.map(function (x, i) { return part(k.small(x, 370, ['5 users', '5 users', '6 users'][i], 'middle'), KP({ on: 4, wait: '@five' })); }).join('');
    s += w.ide(PX, 394, PW, 112, 'alert.yml', { on: 6, now: ['6@alert'], wait: '@adds' }, 'the alert') + l(472, 3, 'expr: vllm:num_requests_waiting &gt; 0', { on: 6, now: ['6@waits'], wait: '@request' });
    s += w.pr(PX, 522, PW, 104, 'Two more servers at noon', 92, { on: 7, now: [], wait: '@teammate' }) + w.approved(PX + 20, 600, 'Kate approved these changes', { on: 7, wait: '@yes' });
    s += part(label(0, 590, 'The first word is fast', null, { left: LX }), { on: 7, now: ['7@fast'], wait: '@fast' });
    s += v.scene(SX.map(function (x, i) { return v.solid('s14' + i, 'Server ' + (i + 1), 164, 92, i ? 'mint' : 'blue', { d: 46, fs: 28 }); }).join(''), { on: 0 }, 'q14c', d.CAM);
    var P = function (i) { return { x: SX[i], y: 284, rx: -10, ry: -12 }; };
    return { s: s, dy: 0, go: d.go(7, function (n) { SX.forEach(function (x, i) { put('s14' + i, n >= (i ? 3 : 1), P(i)); }); }, { 1: function () { v.move('s140', true, v.drop(P(0), L(1, '@what', 0), 460, 140)); }, 3: function () { [1, 2].forEach(function (i) { v.move('s14' + i, true, v.drop(P(i), L(3, i === 1 ? '@two' : '@more', 0), 460, 140)); }); } }) };
  };

  // step 15: four questions, each with its answer
  S[15] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['You call the model of a vendor', 'Somebody else runs the chip', 'The vendor does this work', 'You keep your prompts short', 2, '@call', '@work', NAVY], ['You run your own server', 'An open model on a GPU', 'Find the knee', 'Before the first users come', 3, '@run', '@knee', GREEN], ['The first word is late', 'The rest is fast', 'The line, or the prompt', 'Look which one it is', 4, '@late', '@line', BAD], ['The first word is fast', 'The rest is slow', 'A smaller model file', 'Or fewer places', 5, '@fast', '@smaller', BAD]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Measure first and later words', 'Each one has another cause', 2, '@measure', '@cause'], ['Test with many users', 'One user never waits in a line', 3, '@test', '@one'], ['Count only answers in time', 'A late answer helps nobody', 4, '@count', '@late']]],
      ['Do not', '#F6E9E3', [['Trust the average', 'It hides the slow ones', 5, '@trust', '@hides'], ['Plan for the full chip', 'The next user then waits', 6, '@plan', '@next'], ['Buy a faster chip first', 'First learn which wait you have', 7, '@buy', '@know']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 17: the chip, and a second one beside it
  S[17] = function () {
    var P1 = { x: 548, y: 214, rx: 50, rz: -20, s: .5 }, P2 = { x: 744, y: 322, rx: 50, rz: -20, s: .5 }, P0 = { x: 640, y: 262, rx: 50, rz: -20, s: .6 }, F = d.chip('c17', 4, 2, P1), H = d.chip('h17', 4, 2, P2), A = [0, 1, 2, 3, 4, 5, 6, 7], s = '';
    s += w.card(85, 122, 316, ['One trip, many users', 'It waits for memory'], { on: 2, now: ['2@waits', '2@share'], wait: '@chip' }, NAVY) + w.card(85, 236, 316, ['All places full', 'The next user waits'], { on: 3, now: ['3@full', '3@waits'], wait: '@places' }, BAD);
    s += w.card(892, 122, 292, ['A load test', 'It shows the knee'], { on: 4, now: ['4@test'], wait: '@test' }, NAVY) + w.card(892, 236, 292, ['Then choose', 'Servers, places, trips'], { on: 4, now: ['4@choose', '4@servers'], wait: '@choose' }, GREEN);
    s += w.who('Max', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Start the server', 'the practice server', 5, '@start'], ['2', 'Send more users', 'one, eight, sixteen', 5, '@send'], ['3', 'Write down the knee', 'where the wait goes up', 6, '@write']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="272" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(F.wrap(A.map(function (i) { return d.q('a17' + i, 'mint', '?', 60); }).join('') + d.q('x17', 'clay', '?', 60) + d.q('y17', 'clay', '?', 60)) + H.wrap([5, 6].map(function (i) { return d.q('z17' + i, 'mint', '?', 60); }).join('')), { on: 0 }, 'q17c', d.CAM);
    var set = function (n) { F.rest(n >= 4 ? P1 : P0); H.rest(P2); v.move('h17', false, [[0, n >= 4 ? P2 : Object.assign({}, P2, { o: 0 })]]); A.forEach(function (i) { put('a17' + i, n >= 1, F.hole(i)); }); put('x17', n === 3, F.line(0)); put('y17', n === 3, F.line(-1)); [5, 6].forEach(function (i) { put('z17' + i, n >= 4, H.hole(i)); }); };
    return { s: s, dy: 2, go: d.go(6, set, {
      1: function () { v.move('c17', true, [[0, Object.assign({}, P0, { rz: -56, z: -180 }), v.OUT], [1000, P0]]); },
      3: function () { var a = L(3, '@next', 0); v.move('x17', true, v.drop(F.line(0), a, 420, 120)); v.move('y17', true, v.drop(F.line(-1), a + 260, 420, 120)); },
      4: function () { var a = Math.max(700, L(4, '@servers', 0)); v.move('c17', true, [[0, P0], [a - 600, P0, v.IO], [a, P1]]); v.move('h17', true, v.slide(P2, a, 700, 220)); [['x17', F.line(0)], ['y17', F.line(-1)]].forEach(function (q) { v.move(q[0], true, [[0, q[1]], [a, q[1], 'ease-in'], [a + 300, Object.assign({}, q[1], { s: .001 })]]); }); [5, 6].forEach(function (i, j) { v.move('z17' + i, true, [[0, H.hole(i, { z: 160, s: .001 })], [a + 800 + j * 200, H.hole(i, { z: 160, s: .001 }), v.OUT], [a + 960 + j * 200, H.hole(i, { z: 160 }), 'ease-in'], [a + 1260 + j * 200, H.hole(i)]]); }); }
    }) };
  };
})();

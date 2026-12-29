/* Steps 19, 20, 22 to 24: the full job in four questions, when, dos and don'ts, the whole picture. */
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
  k.list8 = list;      // step 21 is in scenes4.js
  var DONE = { q: z, a: z };

  // step 19: the numbers of the server
  S[19] = function () {
    k.dir = 'chat';
    var s = list([{ now: ['2@one'], q: [2, '@one'], a: [5, '@line'] }, {}, {}, {}]), l = function (y, a, o) { return w.cmd(PX + 12, y, PW - 24, a, o); };
    s += w.term(PX, 106, PW, 206, 'Terminal, at noon', { on: 3, now: [], wait: 0 }) + w.typ('ty19', PX + 12, 172, PW - 24, '$ curl -s localhost:8000/metrics \\', { on: 3, now: ['3@reads'], wait: 0 }, 260, 44) + w.typ('ty19b', PX + 12, 204, PW - 24, '    | grep num_requests', { on: 3, now: ['3@reads'], wait: 1760 }, 1780, 44) + l(244, 'vllm:num_requests_running 8.0', { on: 4, now: ['4@eight'], wait: '@eight' }) + l(282, 'vllm:num_requests_waiting 8.0', { on: 4, now: ['4@wait'], wait: '@more' });
    s += w.card(PX, 332, 302, ['In the morning', 'Nobody waits'], { on: 4, now: ['4@morning'], wait: '@morning' }, GREEN) + w.card(PX + 316, 332, 302, ['The prompts', 'The same length all day'], { on: 5, now: ['5@prompts', '5@same'], wait: '@prompts' }, NAVY) + w.card(PX, 450, PW, ['It is the line', 'Shorter prompts do not help here'], { on: 5, now: ['5@line', '5@shorter'], wait: '@line' }, BAD);
    s += w.note(PX, 582, 'Example values, output cut short', { on: 4, wait: '@eight' }) + w.note(LX, 582, 'The server program is vLLM', { on: 3, wait: '@program' });
    return k.typed({ s: s, dy: 0 }, 5);
  };

  // step 20: the load test
  S[20] = function () {
    k.dir = 'chat';
    var s = list([DONE, { now: ['1@two'], q: [1, '@two'], a: [6, '@eight'] }, {}, {}]), y0 = 306, C1 = [PX + 34, PX + 190, PX + 340, PX + 594], row = function (y, a, o, c) { return part('<rect class="hl ' + (c ? 'hdel' : 'hterm') + '" x="' + (PX + 12) + '" y="' + (y - 25) + '" width="' + (PW - 24) + '" height="36" rx="7"/>' + a.map(function (q, i) { return '<text class="mono" x="' + C1[i] + '" y="' + y + '"' + (i === 3 ? ' text-anchor="end"' : '') + ' style="font-size:21px;fill:' + (c || '#E9EBEE') + '">' + q + '</text>'; }).join(''), KP(o)); };
    s += w.card(PX, 106, PW, ['The limits of Max', 'First word: 0.5 s. Each later token: 0.05 s'], { on: 2, now: ['2@limits', '2@half'], wait: '@limits' }, NAVY);
    s += w.term(PX, 216, PW, 326, 'Terminal', { on: 3, now: [], wait: 0 }) + w.typ('ty20', PX + 12, 290, PW - 24, '$ uv run python bench_stream.py', { on: 3, now: ['3@test'], wait: 0 }, 260, 42);
    s += row(334, ['users', 'p50 ttft', 'tok/s', 'ok %'], { on: 3, now: [], wait: '@one' }, '#9AA6B8') + [[1, '0.20s', 33, '100%', 3, '@one'], [2, '0.21s', 61, '100%', 3, '@two'], [4, '0.22s', 111, '100%', 3, '@four'], [8, '0.25s', 175, '100%', 4, '@eight'], [16, '2.96s', 175, '17%', 5, '@sixteen']].map(function (q, i) { return row(374 + i * 37, q.slice(0, 4), { on: q[4], now: i > 2 ? [q[4] + q[5]] : [], wait: q[5] }, i === 4 ? '#FFA39A' : 0); }).join('');
    s += w.note(PX, 566, 'ttft: the wait for the first word. ok: the answers in time', { on: 3, wait: '@one' }) + part(label(0, 604, 'Eight users fit, sixteen come', null, { left: PX }), { on: 6, now: ['6@limit', '6@noon'], wait: '@limit' }) + w.note(LX, 582, 'A real run, fewer columns', { on: 3, wait: 0 });
    return k.typed({ s: s, dy: 0 }, 6);
  };


  // step 22: four questions, each with its answer
  S[22] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['You call the model of a vendor', 'Somebody else runs the chip', 'The vendor does this work', 'You keep your prompts short', 2, '@call', '@work', NAVY], ['You run your own server', 'An open model on a GPU', 'Find the knee', 'Before the first users come', 3, '@run', '@knee', GREEN], ['The first word is late', 'The rest is fast', 'The line, or the prompt', 'Look which one it is', 4, '@late', '@line', BAD], ['The first word is fast', 'The rest is slow', 'A smaller model file', 'Or fewer places', 5, '@fast', '@smaller', BAD]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 23: two columns. Each rule has its reason under it
  S[23] = function () {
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

  // step 24: the chip, and a second one beside it
  S[24] = function () {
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

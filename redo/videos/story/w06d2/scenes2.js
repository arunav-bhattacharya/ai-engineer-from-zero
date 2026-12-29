/* Steps 11 to 16: the full job in four questions, when to add the step, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.r2, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['Is the text in the pool?', 'Yes, at place 6', 'term'], ['Which model reads?', 'The chat model, one call', 'ollama'], ['Where does it go?', 'Before the prompt', 'python'], ['What if it fails?', 'Keep the old order', 'code']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 13: the pool in the terminal, and the choice of the model
  S[13] = function () {
    k.dir = 'bot';
    var s = list([{ now: ['2@pool'], q: [2, '@pool'], a: [3, '@six'] }, { now: ['4@which'], q: [4, '@which'], a: [6, '@call'] }, {}, {}]);
    s += w.term(PX, 106, PW, 248, 'Terminal', { on: 2, now: ['2@prints'], wait: '@one' }) + w.typ('ty13', PX + 12, 178, PW - 24, '$ uv run python emma_pool.py', { on: 2, wait: '@one' }, L(2, '@prints', 0) - 850, 42) + ['', ['  4  R23', 2, '@twenty'], ['     ---- the model reads only the 4 texts above', 2, '@twenty'], ['  5  R01', 2, '@twenty'], ['  6  R11   <-- the right text', 3, '@six']].map(function (q, i) { return i === 0 ? '' : w.cmd(PX + 12, 178 + i * 37, PW - 24, q[0], { on: q[1], now: i === 4 ? ['3@six'] : [], wait: q[2] }); }).join('');
    s += w.card(PX, 376, PW, ['The search is good enough', 'The order is not'], { on: 3, now: ['3@search', '3@order'], wait: '@search' }, GREEN);
    s += w.card(PX, 484, 302, ['Messages, no chat', '6 seconds are fine'], { on: 5, now: ['5@messages', '5@seconds'], wait: '@messages' }, NAVY) + w.card(PX + 316, 484, 302, ['qwen3.5:4b', '20 texts in one call'], { on: 6, now: ['6@model', '6@call'], wait: '@model' }, GREEN);
    s += w.note(PX + PW, 612, 'Real output, shortened', { on: 2, wait: '@twenty' }, 'end');
    s += part(label(0, 590, 'Goal: the right text in the first 4', null, { left: LX }), { on: 1, now: ['1@first'], wait: '@first' });
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 14: the new line in the code, and the way back to the old order
  S[14] = function () {
    var s = list([DONE, DONE, { now: ['1@where'], q: [1, '@where'], a: [1, '@between'] }, { now: ['4@late', '4@broken'], q: [4, '@what'], a: [5, '@old'] }]), l = function (y, i, a, o, c) { return w.src(PX + 12, y, PW - 24, i, a, o, c); };
    s += w.ide(PX, 106, PW, 196, 'answer.py', { on: 0 }, 'the support bot') + l(180, 14, 'pool = hybrid(question, k=' + C.n('20') + ')', { on: 0, now: ['1@search', '2@twenty'] }) + l(216, 15, 'best = pool[:' + C.n('4') + ']', { on: 0, now: [] , off: '3@function' }, 'del') + l(216, 15, 'best = rerank_llm(question, pool, top=' + C.n('4') + ')', { on: 3, now: ['3@function', '3@best'], wait: '@function' }, 'add') + l(252, 16, 'prompt = build_prompt(question, best)', { on: 0, now: ['1@prompt'] });
    s += w.ide(PX, 326, PW, 230, 'rerank.py', { on: 4, now: [], wait: 0 }, 'plan B') + l(400, 31, C.k('try') + ':', { on: 4, wait: 0 }) + l(434, 32, '    scores = read_scores(reply)', { on: 4, now: ['4@reply'], wait: '@reply' }) + l(468, 33, C.k('except') + ' (ValueError, TimeoutError):', { on: 4, now: ['4@late', '4@broken'], wait: '@late' }) + l(502, 34, '    ' + C.k('return') + ' pool[:top]', { on: 5, now: ['5@old'], wait: '@old' }, 'add');
    s += part(label(0, 590, 'Better, or the same as before', null, { left: LX }), { on: 6, now: ['6@better'], wait: '@better' }) + part(label(0, 590, 'It never stops an answer', null, { left: PX }), { on: 6, now: ['6@never'], wait: '@never' });
    return { s: s, dy: 2 };
  };

  // step 15: the pull request with two numbers
  S[15] = function () {
    var s = '', X = 254, W = 930;
    s += w.who('Sam', 150, 330, 2, { on: 0, now: ['1@sam', '5@sam'] });
    s += w.card(X, 114, W, ['20 questions, two times', 'Without the second step, and with it'], { on: 1, now: ['1@runs', '1@two', '1@with'], wait: '@runs' }, NAVY);
    s += w.pr(X, 238, W, 216, 'Read the 20 found texts again', 231, { on: 2, now: ['2@pull'], wait: '@pull' }) + w.row(X, 332, W - 28, 'Right text in the first 4', '13 of 20  →  18 of 20', { on: 3, now: ['3@first', '3@eighteen'], wait: '@first' }, w.G) + w.row(X, 380, W - 28, 'Time for each answer', '+ 6 s', { on: 4, now: ['4@second', '4@six'], wait: '@second' }, w.BAD) + w.approved(X + 20, 422, 'Leo approved these changes', { on: 6, wait: '@live' });
    s += part('<rect x="' + (X + W - 134) + '" y="250" width="122" height="32" rx="16" fill="#8250DF"/>' + k.real.pull(X + W - 114, 266, '#fff') + '<text x="' + (X + W - 99) + '" y="273" style="font-size:20px;fill:#fff;font-weight:600">Merged</text>', KP({ on: 6, wait: L(6, '@live', 0) + 500 }));      // approved, then merged
    s += w.comment(X, 474, 454, 'leo', [['Worth the wait?', '', { on: 5, wait: '@worth' }]], { on: 5, now: ['5@teammate'], wait: '@teammate' }) + w.comment(X + 476, 474, 454, 'sam', [['Yes: these are messages, no chat', '', { on: 5, wait: '@messages' }]], { on: 5, now: ['5@yes'], wait: '@messages' });
    s += part(label(0, 606, 'The customer gets the right reason', null, { left: X }), { on: 6, now: ['6@customer'], wait: '@customer' });
    return { s: s, dy: 2 };
  };

  // step 16: four questions, each with its answer
  S[16] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['The right text is not in the first 20', 'The search does not find it', 'Repair the search', 'A new order does not help', 2, '@not', '@repair', NAVY], ['It is there, but after place 4', 'For example at place 6', 'Add a reranker', 'This is its case', 3, '@pool', '@reranker', GREEN], ['It is in the first 4 already', 'The model gets it', 'Leave it out', 'Save the time', 4, '@already', '@leave', NAVY], ['Your users wait in a chat', 'Some seconds are too long', 'A small cross-encoder', 'Not a chat model', 5, '@users', '@small', GREEN]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 17: two columns. Each rule has its reason under it
  S[17] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Print the pool first', 'A lost text stays lost', 2, '@print', '@lost'], ['Test with your own questions', 'Sometimes the new order is worse', 3, '@test', '@worse'], ['Set a time limit', 'The old order is always ready', 4, '@set', '@old']]],
      ['Do not', '#F6E9E3', [['Read the points as a percent', 'They only put texts in order', 5, '@read', '@order'], ['Make the pool very large', 'Each text takes more time', 6, '@make', '@time'], ['Send private texts without a yes', 'Ask your company first', 7, '@send', '@company']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 18: the line, the second step, and the four places
  S[18] = function () {
    var s = '', G = { x: 560, y: 246, rx: -10, ry: -14 }, H = { x: 886, y: 246, rx: -10, ry: -14 }, IX = [0, 1, 2, 3, 4, 5, 6, 7], A = function (i, m) { return Object.assign({ x: 112 + i * 40, y: 246, rx: -10, ry: -34 }, m); }, Z = function (p, m) { return Object.assign(v.on(H, { x: -93 + p * 62, y: 0, z: -26 }), m); }, TO = { 5: 0, 0: 1, 4: 2, 1: 3 };
    s += part(label(252, 364, '20 found texts'), { on: 2, now: ['2@twenty'], wait: '@twenty' }) + part(label(560, 388, 'Second step'), { on: 2, now: ['2@second'], wait: '@second' }) + part(label(886, 364, 'The best 4'), { on: 3, now: ['3@best'], wait: '@best' }) + part(label(1124, 364, 'Answer'), { on: 3, now: ['3@answer'], wait: '@answer' });
    s += part('<g transform="translate(1124 250) scale(.6)">' + k.net('m16') + '</g>', KP({ on: 3, wait: '@model' })) + w.ar('M1042,250 H1056', [1066, 250], { on: 3, wait: '@model' });
    s += w.who('Sam', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Take 10 real questions', 'from your log', 5, '@take'], ['2', 'Print the first 20', 'for each question', 5, '@print'], ['3', 'Count places 5 to 20', 'a new order can help', 6, '@count']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="260" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += part(label(252, 134, 'Only what the search found'), { on: 4, now: ['4@found'], wait: '@only' });
    s += v.scene(v.glass('g16', 190, 210, '<svg class="a" style="left:-110px;top:-95px;overflow:visible;transform:translateZ(-60px)" width="220" height="190" viewBox="-110 -95 220 190">' + k.net('n16') + '</svg>', { d: 96, r: 28, e: 9, step: 5 }) + v.glass('h16', 272, 128, '', { d: 84, r: 22, e: 7, step: 5 }) + IX.map(function (i) { return v.solid('b16' + i, '', 58, 88, i === 5 ? 'mint' : 'sky', { d: 22 }); }).join(''), { on: 0 }, 'q16c', d.CAM);
    var none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
    return { s: s, dy: 2, go: d.go(6, function (n) { put('g16', 1, G); put('h16', n >= 1, H); IX.forEach(function (i) { put('b16' + i, n >= 1, n >= 3 && i in TO ? Z(TO[i]) : A(i)); }); }, {
      1: function () { v.move('g16', true, [[0, Object.assign({}, G, { ry: -50, z: -160 }), v.OUT], [1000, G]]); v.move('h16', true, [[0, none(Object.assign({}, H, { ry: -50, z: -160 }))], [60, Object.assign({}, H, { ry: -50, z: -160 }), v.OUT], [1100, H]]); IX.forEach(function (i) { v.move('b16' + i, true, v.slide(A(i), 200 + i * 70, 560, -260)); }); },
      2: function () { var a = L(2, '@reads', 0); IX.forEach(function (i) { var b = a + i * 110; v.move('b16' + i, true, [[0, A(i)], [b, A(i), v.IO], [b + 180, A(i, { y: 228 }), v.IO], [b + 400, A(i)]]); }); },
      3: function () { var a = L(3, '@best', 0) - 200; IX.forEach(function (i) { if (!(i in TO)) return; var b = a + TO[i] * 260, M = v.on(G, { x: 0, y: 0, z: -30 }); M.s = .8; v.move('b16' + i, true, [[0, A(i)], [b, A(i), v.IO], [b + 550, M, v.IO], [b + 1150, Z(TO[i])]]); }); }
    }) };
  };
})();

/* Steps 12 to 16: the full job with five proofs, when to do it, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var Q5 = ['Who calls the tools?', 'Who says yes?', 'What survives a crash?', 'Who can read it later?', 'How do you know it works?'];
  // the head of a question: its number and its words
  var head = function (i, o) { return part('<circle cx="103" cy="134" r="18" fill="' + NAVY + '"/><text x="103" y="142" text-anchor="middle" style="font-size:22px;font-weight:700;fill:#fff">' + i + '</text>' + text(134, 142, Q5[i - 1], B), KP(o || { on: 0 })); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  // the list of the five questions; m: for each row [the time of its mark, 1 = good, 0 = a hole, the words under it]
  var list = function (m) { var X = 85, W = 452, Y = 106, H = 92, s = part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (5 * H + 8) + '" rx="12"/>', KP({ on: 0 })); Q5.forEach(function (q, i) { var y = Y + 4 + i * H, r = m[i]; s += (i ? part('<path d="M' + (X + 22) + ',' + y + ' H' + (X + W - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '') + part('<rect class="hl" x="' + (X + 9) + '" y="' + (y + 6) + '" width="' + (W - 18) + '" height="' + (H - 12) + '" rx="9"/><circle cx="' + (X + 34) + '" cy="' + (y + 34) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(X + 34, y + 42.4, i + 1, { a: 'middle', s: w.bold }) + text(X + 62, y + 42, q, B), KP({ on: 0, now: r.now || [] })) + part(text(X + 62, y + 73, r.t, { c: 'k' }) + (r.ok ? k.tick : k.xmark)(X + W - 30, y + 46), KP({ on: r.o[0], wait: r.o[1], off: r.off })) + (r.t2 ? part(text(X + 62, y + 73, r.t2, { c: 'k' }) + k.tick(X + W - 30, y + 46), KP({ on: r.o2[0], wait: r.o2[1] })) : ''); }); return s; };

  // step 12: one proof for each question. Two holes
  S[12] = function () {
    var s = list([{ now: ['2@tools'], t: 'From the login', ok: 1, o: [2, '@good'] }, { now: ['3@gate'], t: 'The gate refuses', ok: 1, o: [3, '@good'] }, { now: ['4@crash'], t: 'Paid one time', ok: 1, o: [4, '@good'] }, { now: ['5@log'], t: 'No person in the line', ok: 0, o: [5, '@hole'] }, { now: ['6@test'], t: 'It reads only the reply', ok: 0, o: [6, '@hole'] }]);
    s += part(label(0, 134, 'Question, proof', null, { left: PX }), { on: 1, now: ['1@proof'], wait: '@proof' });
    s += w.ide(PX, 168, PW, 112, 'server.py', { on: 2, off: 3, now: ['2@file'], wait: '@file' }, 'line 14') + w.src(PX + 12, 246, PW - 24, 14, 'customer = login.user_id', { on: 2, off: 3, now: ['2@login'], wait: '@customer' });
    s += w.term(PX, 168, PW, 150, 'Terminal', { on: 3, off: 4, now: ['3@test'], wait: 0 }) + w.cmd(PX + 12, 244, PW - 24, 'approve $84.20, then ask for $842.00', { on: 3, off: 4, now: ['3@amount'], wait: '@changes' }) + w.cmd(PX + 12, 284, PW - 24, 'refused: not the request with the yes', { on: 3, off: 4, now: ['3@refuses'], wait: '@refuses' });
    s += w.term(PX, 168, PW, 190, 'Terminal', { on: 4, off: 5, now: ['4@stops'], wait: 0 }) + [['worker stopped after: pay', '@stops'], ['worker started, continues at: pay', '@middle'], ['same key: PAY-311, no second payment', '@one']].map(function (q, i) { return w.cmd(PX + 12, 244 + i * 40, PW - 24, q[0], { on: 4, off: 5, now: ['4' + q[1]], wait: q[1] }); }).join('');
    s += w.term(PX, 168, PW, 112, 'audit.log', { on: 5, now: ['5@line'], wait: 0 }) + w.cmd(PX + 12, 244, PW - 24, 'REQ-7  14:02  yes', { on: 5, now: ['5@yes', '5@person'], wait: '@line' });
    s += w.ide(PX, 306, PW, 112, 'test_agent.py', { on: 6, now: ['6@test'], wait: '@test' }, 'the old test') + w.src(PX + 12, 384, PW - 24, 9, C.k('assert') + ' ' + C.s('"paid"') + ' ' + C.k('in') + ' reply', { on: 6, now: ['6@reply'], wait: '@reads' });
    s += w.card(PX, 446, PW, ['Three proofs are good', 'Two holes: the log and the test'], { on: 6, now: ['6@hole'], wait: '@second' }, BAD) + w.note(PX, 596, 'Example files and lines', { on: 2, wait: '@file' });
    return { s: s, dy: 2 };
  };

  // step 13: the two holes get closed
  S[13] = function () {
    k.dir = 'bill-app';
    var g = function (t) { return { t: t, ok: 1, o: z }; }, s = list([g('From the login'), g('The gate refuses'), g('Paid one time'), { now: ['1@log'], t: 'No person in the line', ok: 0, o: z, off: '1@time', t2: 'Person and time', o2: [1, '@time'] }, { now: ['2@test'], t: 'It reads only the reply', ok: 0, o: z, off: '2@table', t2: 'It reads the table', o2: [2, '@table'] }]);
    s += w.term(PX, 106, PW, 104, 'audit.log', { on: 1, now: ['1@log'], wait: 0 }) + w.cmd(PX + 12, 180, PW - 24, 'REQ-7  14:02  yes  customer u-100', { on: 1, now: ['1@person'], wait: '@person' });
    s += w.ide(PX, 226, PW, 142, 'test_agent.py', { on: 2, now: ['2@test'], wait: 0 }, 'the new test') + w.src(PX + 12, 302, PW - 24, 9, 'rows = db.payments(' + C.s('"REQ-7"') + ')', { on: 2, now: ['2@table'], wait: '@table' }, 'add') + w.src(PX + 12, 340, PW - 24, 10, C.k('assert') + ' len(rows) == ' + C.n('1'), { on: 2, wait: '@payments' }, 'add');
    [['A changed amount', '@changed'], ['Wrong person', '@wrong'], ['A late yes', '@late']].forEach(function (q, i) { s += part('<rect class="sheet" x="' + (PX + i * 209) + '" y="384" width="200" height="54" rx="12"/>' + k.xmark(PX + 24 + i * 209, 411) + text(PX + 44 + i * 209, 419, q[0].replace('A changed amount', 'Other amount'), {}), KP({ on: 3, now: ['3' + q[1]], wait: q[1] })); });
    s += w.term(PX, 450, PW, 194, 'Terminal', { on: 4, now: ['4@tests'], wait: 0 }) + w.typ('ty13', PX + 12, 524, PW - 24, '$ repeat 3 pytest rebuild_test.py -q', { on: 4, now: [], wait: 0 }, 260, 44) + [0, 1, 2].map(function (i) { return w.cmd(PX + 12, 555 + i * 31, PW - 24, '5 passed', { on: 4, now: ['4@five'], wait: L(4, '@each', 0) + i * 420 }); }).join('');
    s += part(label(0, 606, 'Five proofs in the pull request', null, { left: 85 }), { on: 5, off: '6@yes', now: ['5@proofs'], wait: '@proofs' }) + part(label(0, 606, 'Victor says yes', null, { left: 85 }), { on: 6, now: ['6@yes'], wait: '@yes' }) + part(label(0, 606, 'Tests on each change', null, { left: 285 }), { on: 6, now: ['6@again'], wait: '@again' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 14: four questions, each with its answer
  S[14] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['It pays, deletes or sends', 'It has no way back', 'All five questions', 'Before the first real user', 2, '@pay', '@five', GREEN], ['It only reads and answers', 'It changes nothing', 'Login, log and tests', 'Three of the five', 3, '@reads', '@login', NAVY], ['An idea on your computer', 'No real customer', 'Test data', 'The review comes later', 4, '@idea', '@test', NAVY], ['A new tool or a new model', 'The agent is another one', 'Ask again', 'The old proof is too old', 5, '@new', '@again', GREEN]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 15: two columns. Each rule has its reason under it
  S[15] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Follow one real payment', 'A list of topics hides the gaps', 2, '@follow', '@gap'], ['Ask for a proof', 'A file, a test or a log line', 3, '@proof', '@file'], ['Test the way to no', 'A demo shows only the way to yes', 4, '@test', '@demo']]],
      ['Do not', '#F6E9E3', [['Put a stop into the prompt', 'The model can still go on', 5, '@stop', '@still'], ['Count one good run', 'The next one can be different', 6, '@count', '@next'], ['Let two parts repeat a call', '3 tries × 3 tries = 9 calls', 7, '@repeat', '@three']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 16: the boat with its five plugs
  S[16] = function () {
    var s = '', N = ['Tools', 'Gate', 'Crash', 'Log', 'Test'], xs = [180, 410, 640, 870, 1100], F = d.line('b16', N, xs, 182), IN = { x: 20, y: 188, z: -30, rx: -10, ry: -12, s: .001 }, set = function (id, on, q) { v.move(id, false, [[0, on ? q : { x: 0, y: 0, o: 0 }]]); };
    s += w.card(85, 326, 340, ['One payment', 'Five questions'], { on: 2, now: ['2@five', '2@payment'], wait: '@five' }, NAVY) + w.card(465, 326, 340, ['Each answer', 'A proof to open'], { on: 3, now: ['3@proof'], wait: '@proof' }, GREEN) + w.card(845, 326, 339, ['No proof', 'This is a hole'], { on: 4, now: ['4@hole'], wait: '@no' }, BAD);
    s += w.who('Olivia', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 440, 938, 192, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Choose one action', 'that costs or deletes', 5, '@choose'], ['2', 'Write 5 questions', 'next to this action', 6, '@write'], ['3', 'Put 5 links', 'one proof for each', 6, '@link']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 544, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="516" width="260" height="90" rx="9"/>' + text(x + 28, 552, q[1], B) + text(x + 28, 588, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(F.html + v.solid('w16', '$84', 96, 58, 'sky', { d: 34, fs: 30 }) + v.solid('w16m', '$84', 96, 58, 'mint', { d: 34, fs: 30 }), { on: 0 }, 'q16c', d.CAM);
    // the payment goes through the five stations, and each one that it leaves gets green
    return { s: s, dy: 2, go: d.go(6, function (n) { N.forEach(function (q, i) { set('b16g' + i, 1, F.box(i)); set('b16n' + i, n < 2, F.name(i)); set('b16m' + i, n >= 2, F.name(i)); }); set('w16', 0, F.at(0)); set('w16m', n >= 2, F.at(4)); }, {
      1: function () { N.forEach(function (q, i) { v.move('b16g' + i, true, v.drop(F.box(i), 100 + i * 130, 480, 130)); }); },
      2: function () { var a = L(2, '@five', 0), q = [[0, IN], [a, IN, v.OUT], [a + 260, Object.assign({}, IN, { x: 40, s: 1 }), v.IO]], i; for (i = 0; i < 5; i++) q.push([a + 620 + i * 440, F.at(i), v.IO], [a + 680 + i * 440, F.at(i), v.IO]); d.swap('w16', 'w16m', q, a + 620 + 4 * 440);
        N.forEach(function (z, j) { var A = F.name(j), b = a + 620 + j * 440; d.swap('b16n' + j, 'b16m' + j, [[0, A], [b, A, v.IO], [b + 190, F.name(j, { y: A.y - 14 }), v.IO], [b + 440, A]], b + 190); }); }
    }) };
  };
})();

/* Steps 11 to 17: the full job in four questions, the drills, which round, dos and don'ts, the whole picture. */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var num = function (x, y, i, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + i + '</text>', KP(o)); };
  var LX = 85, LW = 452, LY = 112, RH = 104, QS = [['What is wrong?', 'The tool gives None', 'term'], ['Which test shows it?', 'A wrong number', 'pytest'], ['What is the smallest repair?', 'Two lines', 'code'], ['Can she explain it?', 'Each line', 'chat']];
  function list(rows) {
    var s = part('<rect class="sheet" x="' + LX + '" y="' + LY + '" width="' + LW + '" height="' + (4 * RH + 14) + '" rx="12"/>', KP({ on: 0 }));
    rows.forEach(function (r, i) { var y = LY + 7 + i * RH; s += i ? part('<path d="M' + (LX + 22) + ',' + y + ' H' + (LX + LW - 22) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 })) : '';
      s += part('<rect class="hl" x="' + (LX + 9) + '" y="' + (y + 7) + '" width="' + (LW - 18) + '" height="' + (RH - 14) + '" rx="9"/><circle cx="' + (LX + 34) + '" cy="' + (y + 38) + '" r="17" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.6"/>' + text(LX + 34, y + 46.4, i + 1, { a: 'middle', s: w.bold }), KP({ on: 0, now: r.now || [] }));
      if (r.q) s += part(text(LX + 62, y + 46, QS[i][0], B) + k.icon(QS[i][2], LX + LW - 28, y + 37), KP({ on: r.q[0], wait: r.q[1] }));
      if (r.a) s += part(text(LX + 62, y + 80, QS[i][1], { c: 'k' }) + k.tick(LX + LW - 29, y + 72), KP({ on: r.a[0], wait: r.a[1] })); });
    return s;
  }
  var DONE = { q: z, a: z };

  // step 11: run it first, and read the output
  S[11] = function () {
    k.dir = 'bill-agent';
    var s = list([{ now: ['1@one'], q: [1, '@one'], a: [4, '@none'] }, {}, {}, {}]), l = function (y, a, op) { return w.cmd(PX + 12, y, PW - 24, a, op); };
    s += w.term(PX, 106, PW, 288, 'Terminal', { on: 2, now: [], wait: 0 }) + w.typ('ty11', PX + 12, 184, PW - 24, '$ uv run python agent_fix.py --bug', { on: 2, now: ['2@runs'], wait: 0 }, L(2, '@runs', 200), 45) + l(232, 'step 1: billpay_get_payment_status', { on: 3, now: ['3@tool'], wait: '@tool' }) + l(270, "  {'payment_id': 'PAY-0042'}", { on: 3, now: ['3@number'], wait: '@number' }) + l(308, '<tspan fill="#FFA39A">  -> None</tspan>', { on: 4, now: ['4@none'], wait: '@none' }) + l(356, '<tspan fill="#FFA39A">No, your payment did not go through.</tspan>', { on: 4, now: ['4@false'], wait: '@next' });
    s += w.card(PX, 412, PW, ['The model is not the cause', 'It got no fact'], { on: 5, now: ['5@cause', '5@fact'], wait: '@model' }, BAD) + w.card(PX, 526, PW, ['After six minutes: the cause', 'And no new line of code'], { on: 6, now: ['6@cause', '6@code'], wait: '@six' }, GREEN);
    s += w.note(LX, 582, 'A real run, output made shorter', { on: 3, wait: '@tool' });
    return k.typed({ s: s, dy: 0 }, 6);
  };

  // step 12: the red test, two lines, the green test
  S[12] = function () {
    var s = list([DONE, { now: ['1@two'], q: [1, '@test'], a: [2, '@error'] }, { now: ['4@three'], q: [4, '@smallest'], a: [5, '@two'] }, {}]), l = function (y, n, a, op, c) { return w.src(PX + 12, y, PW - 24, n, a, op, c); };
    s += w.ide(PX, 106, PW, 186, 'test_status.py', { on: 1, now: [], wait: '@writes' }, 'the test') + l(184, 5, 'text, is_error = get_status(' + C.s('"PAY-0042"') + ')', { on: 1, now: ['1@number'], wait: '@wrong' }) + l(222, 6, 'assert is_error', { on: 2, now: ['2@error'], wait: '@error' }) + l(260, 7, 'assert ' + C.s('"list_payments"') + ' in text', { on: 2, now: ['2@tool'], wait: '@name' });
    s += w.ide(PX, 308, PW, 186, 'status_tool.py', { on: 5, now: [], wait: 0 }, 'the repair') + l(386, 6, 'if payment_id not in PAYMENTS:', { on: 5, now: ['5@two'], wait: '@takes' }, 'add') + l(430, 7, '  return ' + C.s('"No payment ... Call ..."') + ', True', { on: 5, wait: '@takes' }, 'add');
    s += w.card(PX, 308, PW, ['The assistant offers a new class', 'Forty lines'], { on: 4, off: 5, now: ['4@forty'], wait: '@offers' }, VIO);
    s += w.term(PX, 510, 302, 112, 'First', { on: 3, now: [], wait: '@runs' }) + w.cmd(PX + 12, 588, 278, '<tspan style="fill:#FFA39A;font-weight:700">1 failed</tspan>', { on: 3, now: ['3@red'], wait: '@red' }, 1) + w.term(PX + 316, 510, 302, 112, 'Then', { on: 6, now: [], wait: '@runs' }) + w.cmd(PX + 328, 588, 278, '1 passed', { on: 6, now: ['6@green'], wait: '@green' });
    s += part(label(0, 580, 'Forty lines? She takes two', null, { left: LX }), { on: 5, now: ['4@forty', '5@explain'], wait: '@takes' }) + w.note(LX, 640, 'A real run, code made shorter', { on: 3, wait: '@runs' });
    return { s: s, dy: 0 };
  };

  // step 13: the questions of the interviewer
  S[13] = function () {
    var s = list([DONE, DONE, DONE, { now: ['1@four'], q: [1, '@explain'], a: [6, '@reason'] }]), QA = function (y, q, a, on, wq, wa, on2) {      // spoken words: the name, and the sentence in quotes, no bubbles
      var row = function (v, h, who, me, T) { return '<rect x="' + PX + '" y="' + v + '" width="' + PW + '" height="' + h + '" rx="14" fill="#FFFFFF" stroke="#C6D1E4" stroke-width="1.4"/><path d="M' + (PX + 10) + ',' + (v + 13) + ' V' + (v + h - 13) + '" stroke="' + (me ? '#2E5FB4' : '#8EA3C6') + '" stroke-width="4" stroke-linecap="round"/>' + text(PX + 26, v + 32, who, { c: 'k' }) + T.map(function (z, n) { return text(PX + 170, v + 32 + n * 30, z, me ? {} : B); }).join(''); };
      return part(row(y, 48, 'Interviewer', 0, ['“' + q + '”']), KP({ on: on, wait: wq })) + part('<rect class="hl" x="' + (PX - 6) + '" y="' + (y + 50) + '" width="' + (PW + 12) + '" height="90" rx="20"/>' + row(y + 56, 78, 'Zoe', 1, a[1] ? ['“' + a[0], a[1] + '”'] : ['“' + a[0] + '”']), KP({ on: on2, now: [on2 + wa], wait: wa })); };
    s += QA(104, 'Why three?', ['Two can be a fair second try.', 'I saw no good run with three.'], 1, '@why', '@says', 2)+ QA(250, 'Why a repair and guards?', ['The repair is for this fault.', 'The guards are for the next one.'], 3, '@why', '@repair#2', 3)+ QA(396, 'What is still open?', ['It is true, but not always complete.', ''], 4, '@what', '@true', 4) + part(text(PX + 170, 514, '“Twenty runs, and count.”'), KP({ on: 5, wait: '@twenty' }));
    // the number that the interviewer points to: the guard of step 10, until the next question
    var G = { on: 1, off: '3@why', wait: '@points' };
    s += w.ide(PX, 270, PW, 112, 'agent_fix.py', Object.assign({ now: [] }, G), 'the second guard') + w.src(PX + 12, 348, PW - 24, 9, 'if calls &gt;= ' + C.n('3') + ':', G);
    s += part('<rect x="' + (PX + 211) + '" y="329" width="34" height="38" rx="9" fill="none" stroke="#7FB2FF" stroke-width="3"/>', KP({ on: 1, off: '3@why', wait: '@number' })) + w.ar('M' + (PX + 228) + ',442 V392', [PX + 228, 380], { on: 1, off: '3@why', wait: '@points' }, NAVY, { a: -90 }) + part(label(PX + 228, 464, 'The interviewer points here'), { on: 1, off: '3@why', now: ['1@points'], wait: '@points' });
    s += w.card(PX, 550, PW, ['55 minutes', 'Each line has a reason'], { on: 6, now: ['6@fifty', '6@reason'], wait: '@round' }, GREEN) + w.note(LX, 582, 'An example round', { on: 1, wait: '@interviewer' });
    return { s: s, dy: 0 };
  };

  // step 14: four drills and the script with the clock
  S[14] = function () {
    k.dir = 'drills';
    var s = '', SG = ['restart', 'find', 'agent', 'test'], N = [['Retry', '8 min', 'sky', '@retry'], ['Search', '10 min', 'sand', '@search'], ['Agent loop', '12 min', 'violet', '@agent'], ['Eval', '8 min', 'mint', '@answers']], P = function (i, m) { return Object.assign({ x: 204 + i * 290, y: 196, rx: -10, ry: -12 }, m); };
    s += N.map(function (q, i) { return part(label(204 + i * 290, 292, q[1]), { on: 3, now: ['3@minutes'], wait: L(3, '@eight', 0) + i * 160 }); }).join('');
    s += w.term(85, 336, 700, 152, 'Terminal', { on: 4, now: [], wait: 0 }) + w.typ('ty14', 97, 412, 676, '$ uv run python coding_drill.py retry', { on: 4, now: ['4@shows'], wait: 0 }, L(4, '@script', 200), 45) + w.cmd(97, 456, 676, 'Time box: 8 minutes', { on: 4, now: ['4@clock'], wait: '@clock' });
    s += w.card(804, 336, 380, ['At the end', 'It runs the tests, writes a log'], { on: 4, now: ['4@log'], wait: '@end' }, NAVY);
    s += w.card(85, 508, 540, ['First your own try, then the solution', 'Explain each line that is different'], { on: 5, now: ['5@own', '5@different'], wait: '@own' }, GREEN) + w.card(644, 508, 540, ['The same drill on another day', 'You see if you get faster'], { on: 6, now: ['6@again'], wait: '@same' }, GREEN);
    s += v.scene(N.map(function (q, i) { return v.solid('n14' + i, k.signed(SG[i], q[0], 34), 236, 110, q[2], { d: 54, fs: 32 }); }).join(''), { on: 0 }, 'q14c', d.CAM);
    // sentence 1: first the training, then the round
    var TR = { x: 640, y: 290, rx: -10, ry: -12 }, RO = { x: 990, y: 290, rx: -10, ry: -12 };
    s += w.who('Zoe', 300, 370, 2, { on: 0, off: '2@retry', now: ['1@zoe'] }) + v.scene(v.solid('r14', 'The round', 240, 112, 'blue', { d: 54, fs: 32, r: 20 }) + v.solid('u14', 'Training', 240, 112, 'mint', { d: 54, fs: 32, r: 20 }), { on: 0, off: '2@retry' }, 'u14c', d.CAM) + w.ar('M772,290 H846', [860, 290], { on: 1, off: '2@retry', wait: '@before' });
    return k.typed({ s: s, dy: 6, go: d.go(6, function (n) { N.forEach(function (q, i) { put('n14' + i, n >= 2, P(i)); }); put('r14', n >= 1, RO); put('u14', n >= 1, TR); }, { 1: function () { v.move('r14', true, v.drop(RO, L(1, '@round', -300), 560, 140)); v.move('u14', true, v.drop(TR, L(1, '@trains', -200), 560, 140)); }, 2: function () { N.forEach(function (q, i) { v.move('n14' + i, true, v.drop(P(i), L(2, q[3], 0), 480, 50)); }); } }) }, 6);
  };

  // step 15: four questions, each with its answer
  S[15] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, H = 122;
    [['Many files, an assistant', 'You repair, then you build', 'Read first', 'Check each line it writes', 2, '@project', '@read', NAVY], ['One task that grows in levels', 'Each level adds rules', 'Keep the code small', 'The next level changes it', 3, '@levels', '@keep', NAVY], ['A task with a model', 'An agent in a circle', 'Look at the tools', 'What do they give back?', 4, '@model', '@look', GREEN], ['Business rules', 'Read input, apply rules', 'One example for each rule', 'Make tests of them', 5, '@business', '@example', GREEN]].forEach(function (r, i) {
      var y = 112 + i * H, b = i ? 1 : 0, g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += num(112, y + 47, i + 1, { on: b, now: [], wait: i * 350 }) + k.e5(X, y, W, r[0], r[1], { on: b, now: [r[4] + r[5]], wait: i * 350 }, BLUE) + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[7]) + k.e5(RX, y, RW, r[2], r[3], g, r[7]);
    });
    return { s: s, dy: 8 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [85, 652], Y = 116, HD = 56, H = 138, D = [['Do', '#E3EFE3', [['Run the code first', 'You must see the fault', 2, '@run', '@see'], ['Take one test at a time', 'You always know what works', 3, '@take', '@know'], ['Say why, and not only what', 'They grade how you think', 4, '@why', '@grades']]],
      ['Do not', '#F6E9E3', [['Keep a line with no reason', 'Somebody will ask', 5, '@keep', '@somebody'], ['Repair only the prompt', 'The cause stays', 6, '@prompt', '@cause'], ['Open the solution first', 'Then you do not find it yourself', 7, '@open', '@find']]]];
    D.forEach(function (c, j) {
      var x = X[j], b = j ? 5 : 0;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: b, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H;
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: b, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 12) + '" width="' + (W - 20) + '" height="' + (H - 24) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 52) : k.tick(x + 35, y + 52)) + text(x + 62, y + 60, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 96, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); });
    });
    return { s: s, dy: 6 };
  };

  // step 17: the tower again, and the block has its reason
  S[17] = function () {
    var P = { x: 610, y: 226, rx: -14, ry: -24, s: .72 }, F = d.tower('c17', P, ['read the question', 'call the tool', '<span style="font-family:\'JetBrains Mono\',monospace;letter-spacing:0">if calls &gt;= 3:</span>', 'stop the run', 'return the answer'], ['mint', 'blue']), OUT = F.at(2, { x: 70, y: 5, z: 26 }), s = '';
    s += w.card(85, 122, 330, ['The way to work', 'Read, say, test, code, look'], { on: 2, now: ['2@read', '2@test'], wait: '@read' }, NAVY) + w.card(85, 236, 330, ['Something false?', 'First look at the tools'], { on: 3, now: ['3@false', '3@tools'], wait: '@false' }, BAD);
    s += w.card(884, 122, 300, ['Each line', 'Needs a reason'], { on: 4, now: ['4@line', '4@reason'], wait: '@line' }, GREEN);
    s += w.who('Zoe', 150, 590, 1.35, { on: 0, now: [] }, {}, 0) + w.paper(246, 432, 938, 200, 'Your turn', NAVY, { on: 5, wait: '@now' });
    [['1', 'Start a drill', 'with the clock', 5, '@start'], ['2', 'Take one line', 'of your own code', 6, '@take'], ['3', 'Say why it is there', 'aloud, one sentence', 6, '@say']].forEach(function (q, i) { var x = 284 + i * 302; s += num(x, 536, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="508" width="260" height="90" rx="9"/>' + text(x + 28, 544, q[1], B) + text(x + 28, 580, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    s += v.scene(F.html, { on: 0 }, 'q17c', d.CAM);
    return { s: s, dy: 2, go: d.go(6, function (n) { F.rest(function (i) { return n >= 4 && i === 2 ? [1] : [0]; }); }, {
      1: function () { v.move('c17', true, [[0, Object.assign({}, P, { ry: -56, z: -180 }), v.OUT], [1000, P]]); },
      4: function () { var a = L(4, '@line', -200), A = F.at(2); d.swap(F.id(0, 2), F.id(1, 2), [[0, A], [a, A, v.IO], [a + 500, OUT], [a + 900, OUT, v.IO], [a + 1400, A]], a + 600); }
    }) };
  };
})();

/* Steps 10 to 17: the full job in five questions (red run, repair, choice, how many cases, holdout and pull request), when you need three sets, dos and don'ts, the whole picture. */
(function () {
  var S = KIT.S, k = KIT, t = k.z7, w = k.work, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, OLIVE = '#8E9F66', TEAL = '#5E9698', BLUE = '#8DA3C4';
  var PX = 566, PW = 618, z = [0, 0], RUN = 'Real run: qwen3.5:4b, example questions';

  // step 11: the red run
  S[11] = function () {
    var s = t.list([{ now: ['2@test'], q: [2, '@test'], ans: [6, '@sees'] }, {}, {}, {}, {}]), c = function (i, a, o, bad) { return w.cmd(PX + 12, 186 + i * 36, PW - 24, a, o, bad); };
    s += w.term(PX, 112, PW, 300, 'Terminal', { on: 0, now: ['3@runs'] }) + c(0, '$ uv run python run_tests.py', { on: 0, now: ['3@runs'] });
    s += c(1, '20 of 21 right', { on: 5, now: [], wait: '@twenty' }) + c(2, 'FAIL late-sunday', { on: 5, now: ['5@fails'], wait: '@new' }, 1) + c(3, '  must include: 65', { on: 5, now: ['5@sixty'], wait: '@sixty' }) + c(4, '  bot: You will receive 45 points', { on: 5, now: ['6@student'], wait: '@not' }) + c(5, '       for your report.', { on: 5, now: ['6@student'], wait: '@not' });
    s += part(text(PX, 456, 'Repair set: 21 cases', B), KP({ on: 1, wait: '@late' }));
    s += part(label(0, 608, 'Is the fact in the answer?', null, { left: PX }), { on: 4, off: '6@good', now: ['4@fact'], wait: '@fact' }) + part(label(0, 608, 'Good: now the test sees the fault', null, { left: PX }), { on: 6, now: ['6@good', '6@test'], wait: L(6, '@good') + 300 });
    s += t.note(PX + PW, 456, 'Real run: qwen3.5:4b', { on: 3, wait: '@script' }, 'end');
    // the wall of the opening gets one more block: the new case. It is the one that fails
    var v = k.studio, d = k.d3, A = d.grid('w11', 21, 11, 38, 50, [20], { fixed: 1 }), P = { x: PX + 284, y: 524, rx: -12, ry: -7 }, a = t.L(5, '@twenty', 0), b = Math.max(a + 1000, t.L(5, '@fails', 0));
    s += v.scene(A.html, { on: 0 }, 'w11c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { A.rest(P, function (q) { return q === 20 ? n < 1 ? 0 : n < 5 ? 'off' : 'bad' : n < 5 ? 'off' : 'ok'; }); }, {
      1: function () { A.drop(1, 20, 'off', t.L(1, '@late', 0), 150); }, 3: function () { for (var q = 0; q < 21; q++) A.hop(1, q, 'off', t.L(3, '@asks', 0) + q * 90); },
      5: function () { for (var q = 0; q < 20; q++) A.turn(1, q, 'off', 'ok', a + q * 40); A.turn(1, 20, 'off', 'bad', b); }
    }) };
  };

  // step 12: the list of days takes the place of the difficult sentence, and the next run
  S[12] = function () {
    var s = t.list([{ q: z, ans: z }, { now: ['1@repair', '1@rule'], q: [1, '@how'], ans: [6, '@passes'] }, {}, {}, {}]), i = 0, l = function (n, a, o, kind) { return w.src(PX + 12, 182 + (i++) * 33, PW - 24, n, a, o, kind); };
    s += w.ide(PX, 112, PW, 300, 'course-page.md', { on: 0, now: ['2@page'] });
    ['A late report loses 10 points for each day', 'that begins after the due time: a new day', 'begins each day at 5 pm.'].forEach(function (a, j) { var y = 182 + j * 33; s += w.src(PX + 12, y, PW - 24, j ? ' ' : 7, a, { on: 0, off: '3@list', now: ['2@sentence'] }) + w.src(PX + 12, y, PW - 24, j ? ' ' : 7, a, { on: 3, wait: '@list' }, 'del'); }); i = 3;
    [['Saturday until 5 pm: minus 10 points', 0], ['Saturday after 5 pm: minus 20 points', 0], ['Sunday until 5 pm: minus 20 points', 1], ['Sunday after 5 pm: minus 30 points', 0]].forEach(function (q, j) { s += l(7 + j, q[0], { on: 3, now: q[1] ? ['5@sunday'] : [], wait: L(3, '@each') + j * 220 }, 'add'); });
    s += part(label(0, 442, 'prompt.txt: 9 lines out', null, { left: PX }), { on: 4, now: ['4@nine'], wait: '@takes' }) + part(label(0, 442, '85 − 20 = 65', null, { left: PX + 306 }), { on: 5, off: 9, now: ['5@sixty'], wait: '@twenty' }) + part(label(0, 442, 'This set cannot decide', null, { left: PX + 306 }), { on: 9, now: ['9@set'], wait: L(9, '@set') });
    s += w.term(PX, 474, PW, 172, 'Terminal', { on: 6, now: ['6@script'], wait: '@runs' });
    s += w.cmd(PX + 12, 535, PW - 24, '$ uv run python run_tests.py', { on: 6, wait: '@script' }) + w.cmd(PX + 12, 564, PW - 24, 'ok   late-sunday', { on: 6, now: ['6@passes'], wait: '@passes' }) + w.cmd(PX + 12, 593, PW - 24, 'FAIL third-exam, late-monday', { on: 7, now: ['7@fail'], wait: '@fail' }, 1) + w.cmd(PX + 12, 622, PW - 24, '19 of 21 right   # old version: 20', { on: 8, now: ['8@nineteen'], wait: '@new' });
    return { s: s, dy: 0 };
  };

  // step 13: the choice set shows only a score
  S[13] = function () {
    var s = '', nm = ['Special lines', 'Clear rule'], xr = 340, xc = 766, rp = [[20], [13, 17]], rt = ['20 of 21', '19 of 21'], sc = ['15 of 20', '19 of 20'], ys = [252, 418];
    s += part('<rect class="sheet" x="85" y="118" width="1099" height="390" rx="12"/><path class="rule" d="M85,176 H1184 M85,342 H1184"/>' + text(xr, 156, 'Repair set', B) + text(111, 156, 'Version', B), KP({ on: 0 })) + part('<rect class="hl" x="' + (xc - 26) + '" y="126" width="436" height="42" rx="8"/>' + text(xc, 156, 'Choice set', B), KP({ on: 2, now: ['2@choice'], wait: '@choice' }));
    ys.forEach(function (y, j) {
      s += part('<rect class="hl" x="95" y="' + (y - 64) + '" width="1079" height="144" rx="10"/>' + text(111, y + 18, nm[j], B), KP({ on: 0, now: j ? ['1@clear', '4@clear'] : ['1@special', '3@special'] }));
      s += t.many(xr + 14, y - 28, 21, 11, rp[j], { on: 0, step: 0 }, 27, 33) + part(text(xr, y + 56, rt[j], B), KP({ on: 0 }));
      s += t.many(xc + 14, y - 28, 20, 10, 'off', { on: 2, wait: '@twenty', step: 25 }, 27, 36) + t.big(xc, y + 62, sc[j], { on: 3 + j, wait: j ? '@nineteen' : '@fifteen' });
    });
    s += part(label(0, 550, 'Read the answers: it becomes a repair set', null, { left: 85 }), { on: 6, now: ['6@repair'], wait: '@reads' });
    s += part(label(0, 550, 'Only the score, no answers', null, { left: 740 }), { on: 5, now: ['5@score'], wait: '@only' });
    s += t.note(85, 616, 'Real runs: qwen3.5:4b, example questions', { on: 3, wait: '@fifteen' });
    return { s: s, dy: 6 };
  };

  // step 14: the range of a score
  S[14] = function () {
    var s = '', X0 = 330, U = 14.2, px = function (p) { return X0 + (p - 50) * U; }, C = [RED, NAVY], F = ['#EBD3CB', '#C9D3E6'];
    var axis = function (y, h, o) { var g = '', p; for (p = 50; p <= 100; p += 10) g += '<path d="M' + px(p) + ',' + (y + 4) + ' V' + (y + h) + '" stroke="#E1DED7" stroke-width="1.4"/>' + t.small(px(p), y + h + 24, p + ' %', 'middle'); return part(g, KP(o)); };
    var bar = function (y, lo, p, hi, j, name, n, o1, o2, now) { return part(text(111, y + 8, name, B), KP(o1)) + part('<rect class="hl" x="' + (px(lo) - 8) + '" y="' + (y - 23) + '" width="' + ((hi - lo) * U + 16) + '" height="46" rx="12"/><rect x="' + px(lo) + '" y="' + (y - 15) + '" width="' + (hi - lo) * U + '" height="30" rx="8" fill="' + F[j] + '" stroke="' + C[j] + '" stroke-width="1.5"/>', KP(Object.assign({ now: now }, o2))) + part('<circle cx="' + px(p) + '" cy="' + y + '" r="7.5" fill="' + C[j] + '"/>', KP(o1)) + part('<text x="1184" y="' + (y + 8) + '" text-anchor="end" style="' + t.bold + '">' + n + '</text>', KP(o1)); };
    var end = function (x, y, q, o) { return part('<rect x="' + (x - 26) + '" y="' + (y - 17) + '" width="52" height="28" rx="6" fill="#fff"/>' + text(x, y + 5, q, { a: 'middle', s: 'font-size:20px;font-weight:650' }), KP(o)); };
    s += part(text(85, 142, '20 cases', B), KP({ on: 0 })) + axis(154, 126, { on: 0 });
    s += bar(188, 56, 75, 94, 0, 'Special lines', '15 of 20', { on: 0 }, { on: 4, wait: '@low' }, ['4@low', '5@overlap']) + bar(246, 85.4, 95, 100, 1, 'Clear rule', '19 of 20', { on: 1, wait: '@clear' }, { on: 5, wait: '@range' }, ['5@overlap']);
    s += end(px(56) + 34, 192, '56', { on: 4, wait: '@fifty' }) + end(px(94) - 34, 192, '94', { on: 4, wait: '@ninety' });
    s += part(label(0, 346, 'Really better, or only lucky?', null, { left: px(50) }), { on: 1, off: '2@exact', now: ['1@lucky'], wait: '@really' });
    s += part(label(0, 346, 'A score from 20 cases is not exact', null, { left: px(50) }), { on: 2, off: '5@overlap', now: ['2@exact'], wait: '@exact' }) + part(text(px(75), 170, '75 %', { a: 'middle', s: t.bold }), KP({ on: 3, off: '4@low', wait: '@seventy' }));
    s += part(label(0, 346, 'The ranges overlap: perhaps only lucky', null, { left: px(50) }), { on: 5, now: ['5@overlap'], wait: '@overlap' });
    s += part(text(85, 412, '80 cases', B), KP({ on: 6, wait: '@sixty' })) + axis(420, 126, { on: 6, wait: '@sixty' });
    s += bar(454, 61.3, 71.25, 81.2, 0, 'Special lines', '57 of 80', { on: 7, wait: '@fifty' }, { on: 7, wait: L(7, '@fifty') + 300 }, []) + bar(512, 88.4, 93.75, 99.1, 1, 'Clear rule', '75 of 80', { on: 7, wait: '@seventy' }, { on: 7, wait: L(7, '@seventy') + 300 }, ['8@choice']);
    s += part('<path d="M' + (px(81.2) + 8) + ',483 H' + (px(88.4) - 8) + '" stroke="' + GREEN + '" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>', KP({ on: 8, wait: '@touch' }));
    s += part(label(0, 602, 'A safe choice', null, { left: 85 }), { on: 8, now: ['8@safe'], wait: '@safe' }) + part(label(0, 602, '4 times the cases, half the range', null, { left: 300 }), { on: 9, now: ['9@half'], wait: '@half' }) + part(label(0, 602, 'Start with 20 to 50 cases', null, { right: 1184 }), { on: 10, now: ['10@start'], wait: '@start' });
    s += t.note(1184, 142, 'Real runs. Bar: 95 % range, rough formula', { on: 4, wait: '@low' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 15: the holdout opens one time, then the pull request
  S[15] = function () {
    var o = { q: z, ans: z }, s = t.list([o, o, o, o, { now: ['1@bot'], q: [1, '@ready'], ans: [3, '@eighteen'] }]), Y = 304;
    s += t.paper(PX, 112, PW, 166, 'Holdout: 20 cases', NAVY, { on: 0, now: ['2@holdout'] }) + part(text(PX + PW - 26, 155, 'closed', { a: 'end', c: 'k' }), KP({ on: 0, off: '2@opens' })) + part(text(PX + PW - 26, 155, 'opened one time', { a: 'end', c: 'k' }), KP({ on: 2, wait: '@opens+450' }));
    s += t.big(PX + 400, 214, '18 of 20', { on: 3, wait: '@eighteen' }) + part(text(PX + 400, 252, 'Choice: 19 of 20', { c: 'k' }), KP({ on: 3, wait: '@close' }));
    s += t.card(PX, Y, PW, ['Far below the choice set?', 'Then the repair fits only the cases that you know'], { on: 4, off: '6@pull', now: ['4@below'], wait: '@if' }, RED) + t.card(PX, Y + 122, PW, ['Next repair', 'The two wrong answers in the repair set'], { on: 5, off: '6@pull', now: ['5@next'], wait: '@two' }, BLUE);
    s += w.pr(PX, Y, 448, 286, 'Clear rule', 9, { on: 6, now: ['6@pull', '7@page'], wait: L(6, '@pull') + 300 });
    [['testset.jsonl', '+ 1 case', '8@case', 6], ['course-page.md', 'clear list', '8@repair', 6], ['prompt.txt', '− 9 lines', '8@repair', 6]].forEach(function (q, i) { s += w.row(PX, Y + 100 + i * 44, 448, q[0], q[1], { on: 6, now: [q[2]], wait: L(6, '@pull') + 700 + i * 250 }); });
    s += part(text(PX + 24, Y + 228, 'Closes #8', { c: 'k' }), KP({ on: 9, now: [], wait: '@names' })) + w.approved(PX + 18, Y + 262, 'Max approved these changes', { on: 8, wait: '@yes' });
    s += w.who('Max', 1104, 508, 1.4, { on: 8, now: ['8@teammate'], wait: '@teammate' }, { flip: 1 }, 'Teammate') + part(k.bubble(1104, 326, 'Yes'), KP({ on: 8, now: ['8@yes'], wait: '@yes' }));
    s += part(label(0, 620, 'Accepted: issue 8 closes', null, { left: PX }), { on: 9, now: ['9@closes'], wait: '@closes' }) + t.note(PX + PW, 627, 'Real counts: qwen3.5:4b', { on: 3, wait: '@eighteen' }, 'end');
    // the closed box of glass from step 6: its lock goes, and each block turns over
    var v = k.studio, d = k.d3, A = d.grid('w15', 20, 10, 26, 31, [13, 19], { fixed: 1, off: 'violet', d: 12 }), P = { x: PX + 200, y: 225, rx: -12, ry: -7 }, LP = v.on(P, { x: 0, y: 0, z: 34 }), UP = Object.assign({}, LP, { y: LP.y - 60, z: 180, o: 0 }), IN = v.on(P, { x: 0, y: 0, z: -14 }), e = t.L(3, '@eighteen', 200), op = t.L(2, '@opens', 0);
    s += v.scene(v.glass('w15g', 334, 80, '', { d: 40, r: 18, e: 6, step: 5 }) + A.html + '<div class="a" id="w15k" style="left:-27px;top:-27px">' + d.LOCK + '</div>', { on: 0 }, 'w15c', d.CAM);
    return { s: s, dy: 2, go: d.go(9, function (n) { v.move('w15g', false, [[0, P]]); A.rest(IN, function (q) { return n < 3 ? 'off' : q === 13 || q === 19 ? 'bad' : 'ok'; }); v.move('w15k', false, [[0, n < 2 ? LP : UP]]); }, {
      2: function () { v.move('w15k', true, [[0, LP], [op, LP, v.IO], [op + 200, Object.assign({}, LP, { s: 1.15 }), v.IO], [op + 700, UP]]); },
      3: function () { for (var q = 0; q < 20; q++) A.turn(1, q, 'off', q === 13 || q === 19 ? 'bad' : 'ok', e + q * 35); }
    }) };
  };

  // step 16: three questions, each with its answer
  S[16] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 286, 446];
    [['Do you only try an idea?', 'Nobody else uses the bot', 'Five questions by hand', 'Read the answers yourself', 2, 3, '@only', '@idea', '@five', '@read', GREEN],
      ['Do you change the bot often?', 'A new prompt or a new model', 'A repair set and a script', 'A change can break an answer', 4, 5, '@change', '@again', '@repair', '@each', GREEN],
      ['Two versions, or a release?', 'You compare, or other people use it', 'Add a choice set and a holdout', 'New questions decide', 6, 7, '@compare', '@other', '@choice', '@holdout', NAVY]].forEach(function (r, i) {
      var y = Y[i], g = { on: r[5], now: [r[5]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, { on: i ? 1 : 0, now: [r[4]], wait: i * 500 }) + t.duo(X, y, W, r[0], r[1], { on: i ? 1 : 0, now: [r[4]], wait: i * 500 }, BLUE, { on: i ? 1 : 0, wait: i * 500 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + t.duo(RX, y, RW, r[2], r[3], g, r[10], { on: r[5], wait: r[9] });
    });
    return { s: s, dy: 10 };
  };

  // step 17: two columns. Each rule has its reason under it
  S[17] = function () {
    var s = '', W = 532, X = [85, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Add a case for each real failure', 'The same fault can come back', 2, '@add', '@same'],
      ['Take right answers from the page', 'A model can be wrong', 3, '@take', '@model'],
      ['Check your cases too', 'A wrong fact fails a right answer', 4, '@check', '@wrong'],
      ['Change the page and its cases', 'In the same pull request', 5, '@page', '@pull']]],
      ['Do not', '#F6E9E3', [
      ['Put one answer into the prompt', 'It teaches no rule', 6, '@put', '@teaches'],
      ['Read answers of the choice set', 'It becomes a repair set', 7, '@read', '@choice'],
      ['Open the holdout each day', 'Each look tells you a little', 8, '@open', '@look'],
      ['Trust a small lead from 20 cases', 'It can be luck', 9, '@trust', '@luck']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? 6 : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 18: the trip of one failure, and the three things for the project of the viewer
  S[18] = function () {
    var s = '', W = 160, G = 27.8, Y = 128, H = 150, A = 85, TY = 414, st = [['Issue', 'It fails', 'github', 2, '@failure'], ['Test case', 'One line', 'code', 2, '@case'], ['Repair set', 'Fail, then ok', 'python', 2, '@repair'], ['Choice set', 'Best version', 'python', 4, '@choice'], ['Holdout', 'One time', 'python', 4, '@holdout'], ['Release', 'Pull request', 'github', 4, '@release']];
    st.forEach(function (q, i) { var x = A + i * (W + G), o = { on: 1, now: [q[3] + q[4]].concat(i === 2 ? ['3@passes'] : []), wait: 100 + i * 220 };
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (Y - 6) + '" width="' + (W + 12) + '" height="' + (H + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + H + '" rx="11"/>' + k.icon(q[2], x + W / 2, Y + 36, 1.3) + text(x + W / 2, Y + 90, q[0], { a: 'middle', s: t.bold }) + text(x + W / 2, Y + 124, q[1], { a: 'middle', c: 'k' }), KP(i ? o : { on: 0, now: o.now }));
      if (i) s += w.ar('M' + (x - G + 2) + ',' + (Y + 75) + ' H' + (x - 12), [x - 2, Y + 75], { on: i < 3 ? 2 : 4, wait: q[4] }); });
    var rx = A + 2 * (W + G);
    s += w.ar('M' + (rx + 40) + ',' + (Y + H + 6) + ' C' + (rx + 40) + ',' + (Y + H + 52) + ' ' + (rx + 120) + ',' + (Y + H + 52) + ' ' + (rx + 120) + ',' + (Y + H + 20), [rx + 120, Y + H + 8], { on: 3, now: ['3@repair'], wait: '@repair' }, GREEN, { a: -90 }) + part(text(rx + 80, Y + H + 74, 'Repair the rule', { a: 'middle' }), KP({ on: 3, wait: '@repair' }));
    s += part(label(0, 376, 'Practice cases cannot prove it', null, { right: 1184 }), { on: 5, now: ['5@prove'], wait: '@prove' });
    s += t.zoe(150, 580, 1.55, { on: 0, now: [] }, { pose: 'carry' }) + part(k.paper(246, TY, 938, 214, 'Your turn', NAVY), KP({ on: 6, wait: '@open' }));
    [['1', 'Find a wrong answer', 'of your own bot', 6, '@find'], ['2', 'Write it as one case', 'with fact and source', 7, '@write'], ['3', 'See it fail', 'then repair the rule', 7, '@see']].forEach(function (q, i) { var x = 284 + i * 300; s += t.num(x, TY + 104, q[0], { on: q[3], wait: q[4] }) + part('<rect class="hl" x="' + (x + 18) + '" y="' + (TY + 76) + '" width="' + 258 + '" height="90" rx="9"/>' + text(x + 28, TY + 112, q[1], B) + text(x + 28, TY + 148, q[2], { c: 'k' }), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })); });
    return { s: s, dy: 6 };
  };
})();

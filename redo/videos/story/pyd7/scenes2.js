/* Steps 9 to 16: the fake client, try again, two outputs, the key, two times, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, w4 = k.work, v = k.studio, F = k.tokd, L = k.when, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = C.red, PLUM = '#84749B', B = t.B, KP = t.KP, VI = k.CAST.Victor, bold = 'font-weight:650', BAD = { s: 'font-weight:650;fill:#8C3B2B' };
  // step 9: the client is a plug: a real one in the tool, a fake one in the test
  S[9] = function () {
    var s = '', X = 96, W = 530, T = { rx: -10, ry: -10 }, at = function (x, y) { return Object.assign({ x: x, y: y }, T); }, html = v.solid('f9f', 'post_summary', 280, 104, 'blue', { d: 90, fs: 32, r: 16 }) + v.solid('f9r', 'Real client', 200, 84, 'slate', { d: 76, fs: 29, r: 14 }) + v.solid('f9k', 'Fake client', 200, 84, 'violet', { d: 76, fs: 29, r: 14 }) + v.solid('f9s', k.signed('node', 'Server', 32), 170, 84, 'slate', { d: 76, fs: 29, r: 14 }) + v.solid('f9t', k.signed('node', 'Server', 36), 220, 104, 'slate', { d: 90, fs: 32, r: 16 }) + v.solid('f9a', 'Busy, saved', 170, 84, 'mint', { d: 76, fs: 25, r: 14 }), th = [['f9f', [[1, at(666, 382), 'drop', L(1, '@tool')]]], ['f9t', [[1, at(1040, 382), 'slide', L(1, '@report'), 600], [3, 0, 'cut', 100]]], ['f9r', [[4, at(372, 330), 'slide', L(4, '@real') - 100, 600]]], ['f9s', [[4, at(160, 330), 'slide', L(4, '@client'), 600]]], ['f9k', [[4, at(372, 448), 'slide', L(4, '@fake') - 100, 600]]], ['f9a', [[4, at(160, 448), 'slide', L(4, '@small'), 600]]]];
    s += w4.ide(X, 108, W, 144, 'the client is made inside', { on: 2, now: ['2@makes'], wait: 0 }) + w4.src(X + 12, 182, W - 24, ' ', F.k('def') + ' post_summary(url, ...):', { on: 2, wait: '@function' }) + w4.src(X + 12, 222, W - 24, ' ', '    client = httpx.Client()', { on: 2, now: ['2@client'], wait: '@makes' }, 'del');
    s += w4.ide(X + 558, 108, W, 144, 'the client is a parameter', { on: 3, now: ['3@passes'], wait: 0 }) + w4.src(X + 570, 182, W - 24, ' ', F.k('def') + ' post_summary(client, url, ...):', { on: 3, now: ['3@parameter'], wait: '@passes' }, 'add') + w4.src(X + 570, 222, W - 24, ' ', '    client.post(url, ...)', { on: 3, wait: '@parameter' });
    s += v.scene(html, { on: 0 }, 'f9z', k.cam3) + w4.ar('M826,382 H898', [912, 382], { on: 1, off: 3, wait: '@send' }, NAVY) + w4.ar('M496,330 C520,330 506,366 514,370', [524, 372], { on: 4, wait: '@real' }, NAVY, { a: 20 }) + w4.ar('M496,448 C520,448 506,406 514,402', [524, 400], { on: 4, wait: '@fake' }, GREEN, { a: -20 });
    s += part(label(0, 340, 'The waiting too: sleep=...', null, { left: 850 }), { on: 5, now: ['5@sleep'], wait: '@sleep' }) + w4.term(850, 380, 334, 112, 'test_client.py', { on: 6, now: ['6@tests'], wait: '@four' }) + w4.cmd(862, 462, 310, '4 passed', { on: 6, now: ['6@tests'], wait: '@run' });
    s += part(label(0, 566, 'How to test this with no server?', null, { left: X }), { on: 1, now: ['1@test'], wait: '@test' }) + part(label(0, 566, 'No server is on', null, { left: 850 }), { on: 6, now: ['6@server'], wait: '@server' });
    return { s: s, go: k.d3(6, th) };
  };
  S[10] = function () {
    var s = '', X = 96, V = 1088;
    s += t.paper(X, 104, V, 196, 'The server is busy', C.teal, { on: 0, now: ['1@fake', '2@busy'] }) + t.nd(120, 200, 'summary', { on: 0, now: ['1@client'] }, NAVY, 160);
    s += t.ar('M292,231 H330', [342, 231], { on: 1, wait: '@play' }) + t.nd(354, 200, '503: busy', { on: 2, now: ['2@busy'], wait: '@busy' }, C.red, 180) + t.ar('M546,231 H668', [680, 231], { on: 2, wait: '@waits' }) + t.txt(610, 214, 'wait', { on: 2, now: ['2@waits'], wait: '@waits' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(610, 266, '0.2 s', { on: 2, wait: '@moment' }, { a: 'middle' }) + t.nd(692, 200, 'try again', { on: 2, now: ['2@tries'], wait: '@tries' }, NAVY, 180) + t.ar('M884,231 H948', [960, 231], { on: 2, wait: '@again' }) + t.nd(972, 200, '201: saved', { on: 2, now: ['2@again'], wait: '@again' }, GREEN, 188);
    s += t.paper(X, 320, V, 180, 'The request is wrong', C.red, { on: 3, now: ['3@request'], wait: 0 }) + t.nd(120, 410, 'summary', { on: 3 }, NAVY, 160) + t.ar('M292,441 H330', [342, 441], { on: 3, wait: '@request' }) + t.nd(354, 410, '400: wrong', { on: 3, now: ['3@wrong'], wait: '@wrong' }, C.red, 180) + t.ar('M546,441 H668', [680, 441], { on: 3, wait: '@stops' }) + t.nd(692, 410, 'stop', { on: 3, now: ['3@once'], wait: '@stops' }, C.grey, 180) + t.txt(900, 450, 'a second try cannot help', { on: 3, now: ['3@second'], wait: '@second' }, B);
    s += w4.term(X, 520, 800, 116, 'Terminal', { on: 4, now: ['4@gives'], wait: '@three' }) + w4.cmd(X + 12, 604, 776, '<tspan fill="#FFA39A">post failed: gave up after 3 attempts (ConnectError)</tspan>', { on: 4, now: ['4@says'], wait: '@gives' }, 1) + part(label(0, 578, 'All of this: tested', null, { left: 940 }), { on: 5, now: ['5@tests'], wait: '@tests' });
    return { s: s };
  };
  // step 11: one pipe with both texts, and the next program stops; then two pipes
  S[11] = function () {
    var s = '', T = { rx: -10, ry: -10 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, html = v.solid('o1t', 'billsum', 210, 130, 'blue', { d: 100, fs: 36, r: 18 }) + v.solid('o1a', '', 440, 70, 'slate', { d: 60, r: 30 }) + v.solid('o1b', '', 440, 70, 'slate', { d: 60, r: 30 }) + v.solid('o1n', 'Next program', 240, 96, 'sand', { d: 90, fs: 30, r: 16 }) + v.solid('o1s', 'Your screen', 240, 96, 'white', { d: 90, fs: 30, r: 16 }) + v.solid('o1r', 'Report', 130, 52, 'mint', { d: 40, fs: 26, r: 12 }) + v.solid('o1p', 'Problems', 150, 52, 'clay', { d: 40, fs: 25, r: 12 });
    var th = [['o1t', [[0, at(216, 230)]]], ['o1a', [[2, at(596, 180), 'slide', 0, 600]]], ['o1n', [[3, at(1010, 180), 'slide', 0, 600]]], ['o1b', [[5, at(596, 300), 'slide', L(5, '@two'), 600]]], ['o1s', [[5, at(1010, 300), 'slide', L(5, '@errors'), 600]]], ['o1r', [[1, at(500, 180, 70), 'drop', L(1, '@report')], [6, at(596, 180, 70), 'go', L(6, '@first'), 700]]], ['o1p', [[1, at(690, 180, 70), 'drop', L(1, '@problems')], [6, at(596, 300, 70), 'go', L(6, '@second') - 200, 800]]]];
    s += v.scene(html, { on: 0 }, 'o1z', k.cam3) + part(label(596, 112, 'Both in one way'), { on: 2, off: 6, now: ['2@together'], wait: '@both' }) + part(label(596, 112, 'Output: results'), { on: 6, now: ['6@report'], wait: '@first' }) + part(label(596, 364, 'Error output'), { on: 6, now: ['6@problems'], wait: '@second' });
    k.dir = 'billsum'; s += w4.term(96, 396, 1088, 186, 'Terminal', { on: 3, now: [], wait: '@reads' }) + w4.cmd(108, 461, 1064, '$ uv run billsum data/payments.json --json | python3 -m json.tool', { on: 3, now: ['3@json'], wait: '@reads' }) + w4.cmd(108, 496, 1064, '<tspan fill="#FFA39A">Expecting value: line 1 column 1 (char 0)</tspan>', { on: 4, off: '6@prints', now: ['4@error'], wait: '@stops' }, 1) + w4.cmd(108, 496, 1064, '<tspan fill="#FFA39A">skipped row 9: bad amount</tspan>', { on: 6, now: ['6@problems'], wait: '@report' }, 1) + ['"valid": 8,', '"settled_total": "1777.45",'].map(function (q, i) { return w4.cmd(108, 530 + i * 34, 1064, '    '.replace(/ /g, '\u00a0') + q, { on: 6, now: ['6@report'], wait: L(6, '@report', 0) + 120 + i * 120 }); }).join('');
    // before the cure, the problems are inside the pipe, so the terminal does not show them: only the next program sees them
    s += part('<rect class="hl" x="371" y="235" width="450" height="92" rx="14"/><rect class="sheet" x="376" y="240" width="440" height="82" rx="11"/>' + text(400, 272, 'What the next program gets, line 1:', { c: 'k' }) + '<text x="400" y="304" style="font-family:JetBrains Mono,monospace;font-size:21px">skipped row 9: bad amount</text>', KP({ on: 3, off: '5@two', now: ['3@line', '4@program'], wait: '@first' }));
    s += part(label(0, 616, 'Java: System.out and System.err', null, { left: 96 }), { on: 5, now: ['5@java'], wait: '@java' }) + w4.note(1184, 624, 'Real runs', { on: 3, wait: '@json' }, 'end');
    return { s: s, go: k.d3(6, th) };
  };
  // step 12: the lost answer, and the key that comes from the file
  S[12] = function () {
    var s = '', T = { rx: -10, ry: -10 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, html = v.solid('k2t', 'Tool', 180, 110, 'blue', { d: 90, fs: 36, r: 16 }) + v.solid('k2s', k.signed('node', 'Server', 36), 200, 130, 'slate', { d: 100, fs: 34, r: 16 }) + v.solid('k2r', 'Report', 150, 58, 'mint', { d: 50, fs: 28, r: 12 }) + v.solid('k2a', 'Saved?', 150, 58, 'sand', { d: 50, fs: 28, r: 12 }) + v.solid('k2k', k.signed('key', 'Key', 26), 108, 46, 'violet', { d: 40, fs: 27, r: 11 }) + v.solid('k2f', 'payments.json', 270, 84, 'sand', { d: 70, fs: 31, r: 14 }) + v.solid('k2h', 'Hash', 150, 110, 'sky', { d: 90, fs: 33, r: 16 }) + v.solid('k2o', '8fa4f0...', 210, 84, 'violet', { d: 70, fs: 33, r: 14 });
    var th = [['k2t', [[0, at(210, 206)]]], ['k2s', [[0, at(1040, 206)]]], ['k2r', [[1, at(820, 170), 'go', L(1, '@sends'), 1100, at(400, 170)]]], ['k2a', [[2, at(640, 274), 'go', L(2, '@perhaps'), 900, at(880, 274)]]], ['k2k', [[3, at(820, 118, 40), 'drop', L(3, '@key')]]], ['k2f', [[4, at(270, 440), 'slide', L(4, '@file') - 500, 600]]], ['k2h', [[4, at(600, 440), 'drop', L(4, '@hash')]]], ['k2o', [[5, at(960, 440), 'slide', L(5, '@short'), 600]]]];
    // the connection: a line that breaks
    s += w4.ar('M322,214 H894', [906, 214], { on: 1, off: '1@breaks', wait: '@sends' }, NAVY) + t.line(322, 214, 906, { on: 1, wait: '@breaks' }) + t.no(462, 214, { on: 1, wait: '@breaks' }) + t.txt(462, 256, 'no connection', { on: 1, now: ['1@breaks'], wait: '@breaks' }, { a: 'middle', s: 'font-weight:650;fill:#8C3B2B' });
    s += v.scene(html, { on: 0 }, 'k2z', k.cam3) + part(label(0, 340, 'Did the server save it?', null, { left: 96 }), { on: 2, off: 3, now: ['2@server'], wait: 0 }) + part(label(0, 340, 'Like the number on the letter', null, { left: 96 }), { on: 3, now: ['3@number'], wait: '@number' });
    s += w4.ar('M424,440 H494', [508, 440], { on: 4, wait: '@hash' }, NAVY) + w4.ar('M696,440 H824', [838, 440], { on: 5, wait: '@short' }, NAVY) + part(label(0, 548, 'Same file, same key', null, { left: 96 }), { on: 5, now: ['5@same'], wait: '@same' }) + part(label(0, 548, 'Like a fingerprint', null, { left: 850 }), { on: 5, now: ['5@fingerprint'], wait: '@fingerprint' });
    return { s: s, go: k.d3(5, th) };
  };
  // step 13: the real output of two runs; the server holds one report
  S[13] = function () {
    var s = '', T = { rx: -10, ry: -9 }, G = Object.assign({ x: 890, y: 214 }, T), at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, html = v.solid('d3a', 'Report', 180, 68, 'mint', { d: 56, fs: 31, r: 14 }) + v.solid('d3b', 'Report', 180, 68, 'sand', { d: 56, fs: 31, r: 14 }) + v.glass('d3g', 520, 130, '', { d: 90, r: 24, e: 7 }) + v.solid('d3i', 'S-0001', 170, 74, 'mint', { d: 56, fs: 32, r: 14 }), th = [['d3g', [[1, G, 'slide', L(1, '@server') - 300, 700]]], ['d3a', [[1, at(230, 190), 'drop', L(1, '@file')], [2, at(500, 214, 40), 'go', L(2, '@time'), 800], [2, 0, 'cut', L(2, '@saves')]]], ['d3i', [[2, v.on(G, { x: 0, y: 0, z: -12 }), 'drop', L(2, '@saves')]]], ['d3b', [[1, at(230, 276), 'drop', L(1, '@two')], [3, at(500, 236, 40), 'go', L(3, '@time'), 800], [4, at(230, 276), 'go', L(4, '@back'), 900]]]];
    s += v.scene(html, { on: 0 }, 'd3z', k.cam3) + part(label(0, 312, 'The server', null, { right: 1184 }), { on: 1, now: ['1@server'], wait: '@server' });
    var P = '$ uv run billsum data/payments.json --post http://127.0.0.1:8765/summaries', y = function (i) { return 401 + i * 34; };
    k.dir = 'billsum'; s += w4.term(96, 338, 1088, 250, 'Terminal', { on: 1, now: [], wait: '@sends' }) + w4.typ('ty13', 108, y(0), 1064, P, { on: 1, now: [], wait: '@sends' }, L(1, '@sends') + 60, 42) + w4.cmd(108, y(1), 1064, 'posted: S-0001 (duplicate: False)', { on: 2, now: ['2@id'], wait: '@gives' }) + w4.cmd(108, y(2), 1064, P, { on: 3, now: ['3@second'], wait: 0 }) + w4.cmd(108, y(3), 1064, 'posted: S-0001 (duplicate: True)', { on: 3, now: ['3@duplicate', '4@first'], wait: '@answers' }) + w4.cmd(108, y(4), 1064, '$ uv run pytest -q', { on: 5, now: [], wait: 0 }) + w4.cmd(108, y(5), 1064, '9 passed in 1.18s', { on: 5, now: ['5@nine'], wait: '@nine' });
    s += part(label(0, 622, 'Nothing new is saved', null, { left: 96 }), { on: 4, now: ['4@nothing'], wait: '@nothing' }) + part(label(0, 622, 'One report, the right total', null, { left: 420 }), { on: 5, now: ['5@total'], wait: '@finance' }) + w4.note(1184, 630, 'Real runs, shortened', { on: 2, wait: '@id' }, 'end');
    return k.typed({ s: s, go: k.d3(5, th) }, 5);
  };
  S[14] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['cal', 'A report each night', '@night', 260], ['bill', 'A file from a partner', '@partner', 640], ['serve', 'A job in a pipeline', '@pipeline', 1020]].map(function (q, i) { return part(k.dev(q[0], q[3], 300, 1.4) + label(q[3], 400, q[1]), { on: 1, off: 2, now: ['1' + q[2]], wait: q[2] }); }).join('') + part(text(640, 190, 'Where a small tool helps', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Do you run it one time?', 'Today, for yourself', 'A quick script', 'Check the result by hand', 3, 4, '@run', '@one', '@quick', '@hand', GREEN],
      ['Data from other people?', 'A partner, an export', 'Check each row', 'And report the bad ones', 5, 6, '@data', '@people', '@check', '@report', NAVY],
      ['Does it change something?', 'A report, a payment', 'A key and a fake client', 'Safe to repeat, easy to test', 7, 8, '@change', '@report', '@key', '@test', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'Then ask', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[15] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Give each file one job', 'Rules, sums, network, command', 2, '@file', 2, '@job'], ['Report each bad row', 'With its number', 3, '@report', 3, '@number'],
      ['Pass the client in', 'Then a test needs no server', 4, '@pass', 4, '@in'], ['Problems to the error output', 'Results stay clean', 5, '@problems', 5, '@output']]],
    ['Do not', '#F6E9E3', [
      ['Add up money with float', 'Use Decimal', 6, '@money', 6, '@float'], ['Stop for one bad row', 'Skip it, and say it', 7, '@stop', 7, '@row'],
      ['Repeat a wrong request', 'It stays wrong', 8, '@try', 8, '@wrong'], ['Make a new key each time', 'Then the server saves it again', 9, '@key', 9, '@try']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };
  // step 16: the tool one more time: ten rows, two out, one report
  S[16] = function () {
    var s = '', G = { x: 640, y: 236, rx: -11, ry: -9 }, c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, i, html = v.solid('z7f', '', 1060, 18, 'slate', { d: 180, r: 9 }), th = [['z7f', [[0, c(0, 66)]]]];
    [['Rules', 'mint', -180], ['Sums', 'sky', 30], ['Client', 'violet', 240], ['Server', 'slate', 440]].forEach(function (q, j) { html += v.solid('z7b' + j, j === 3 ? k.signed('node', q[0], 32) : q[0], 160, 100, q[1], { d: 110, fs: 32, r: 16 }); th.push(['z7b' + j, [[0, c(q[2], 6)]]]); });
    for (i = 0; i < 10; i++) { html += v.solid('z7r' + i, '', 36, 36, i > 7 ? 'clay' : 'sand', { d: 32, r: 9 }); var A = c(-500 + (i % 5) * 44, 36 - Math.floor(i / 5) * 42, 20); th.push(['z7r' + i, i > 7 ? [[1, A, 'drop', 200 + i * 80, 460], [2, c(-250 + (i - 8) * 80, 128, 60), 'go', L(2, '@two') + (i - 8) * 200, 900]] : [[1, A, 'drop', 200 + i * 80, 460], [3, 0, 'cut', L(3, '@sums') + i * 40]]]); }
    html += v.solid('z7o', 'Report', 130, 46, 'mint', { d: 44, fs: 25, r: 12 }); th.push(['z7o', [[3, c(440, -68, 0), 'go', L(3, '@sends') - 200, 1100, c(240, -68, 0)]]]);
    s += v.scene(html, { on: 0 }, 'z7z', k.cam3) + part(label(0, 420, 'Two rows out, with a message', null, { left: 96 }), { on: 2, now: ['2@message'], wait: '@message' }) + part(label(0, 420, 'One report, one key', null, { right: 1184 }), { on: 3, now: ['3@key'], wait: '@one' });
    [['The empty project', 'Make it, and run it', 4, '@make', '@run'], ['File after file', 'Go on when tests pass', 5, '@build', '@green'], ['Send it two times', 'Look for: duplicate', 6, '@send', '@duplicate']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 488, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',535 H' + (x - 18), [x - 5, 535], { on: q[2], wait: q[3] }); });
    return { s: s, go: k.d3(6, th) };
  };
})();

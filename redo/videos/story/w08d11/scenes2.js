/* Steps 9 to 17: from a name to a function, the price, a new text, one changed word, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#5E9698', OLIVE = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, LINE = '#E3E0D9', w4 = k.work, v = k.studio, F = k.tokd, label = k.label, GREEN = k.GREEN, bold = 'font-weight:650';
  // step 9: name, file, function; two lines of Python; a wrong name also runs
  S[9] = function () {
    var s = '', T = { rx: -10, ry: -10 }, at = function (x, y) { return Object.assign({ x: x, y: y }, T); }, html = v.solid('n9a', k.signed('tool', 'listBills', 32), 230, 88, 'sky', { d: 70, fs: 33, r: 15 }) + v.solid('n9b', k.signed('source', 'bills.py', 32), 230, 88, 'sand', { d: 70, fs: 33, r: 15 }) + v.solid('n9c', k.signed('function', 'list_bills()', 32), 250, 88, 'mint', { d: 70, fs: 33, r: 15 }) + v.solid('n9x', 'os', 230, 88, 'clay', { d: 70, fs: 36, r: 15 }) + v.solid('n9y', 'It runs', 230, 88, 'clay', { d: 70, fs: 33, r: 15 }), th = [['n9a', [[1, at(230, 188), 'drop', L(1, '@picks')]]], ['n9b', [[3, at(630, 188), 'slide', L(3, '@file') - 200, 600]]], ['n9c', [[2, at(1020, 188), 'slide', L(2, '@function') - 200, 600]]], ['n9x', [[5, at(230, 528), 'drop', L(5, '@wrong')]]], ['n9y', [[5, at(630, 528), 'slide', L(5, '@run'), 600]]]];
    s += v.scene(html, { on: 0 }, 'n9z', k.cam3) + w4.ar('M372,188 H492', [506, 188], { on: 3, wait: '@file' }, NAVY) + w4.ar('M772,188 H870', [884, 188], { on: 3, wait: '@takes' }, NAVY) + part(label(0, 272, 'The name from the model', null, { left: 110 }), { on: 1, now: ['1@name'], wait: '@name' }) + part(label(0, 272, 'The Python function', null, { right: 1140 }), { on: 2, now: ['2@function'], wait: '@function' });
    s += w4.ide(96, 306, 1088, 142, 'load_handlers.py (shortened)', { on: 3, now: ['3@two'], wait: 0 }) + w4.src(108, 384, 1064, 1, 'module = importlib.import_module(' + F.s('f"handlers.{tag}"') + ')', { on: 3, now: ['3@loads', '4@load'], wait: '@loads' }) + w4.src(108, 424, 1064, 2, 'function = getattr(module, name)', { on: 3, now: ['3@takes'], wait: '@takes' });
    s += part(label(0, 272, 'To load is to run', null, { left: 530 }), { on: 4, now: ['4@run'], wait: '@run' }) + w4.ar('M372,528 H492', [506, 528], { on: 5, wait: '@run' }, RED) + part(label(0, 614, 'Code that nobody chose', null, { left: 500 }), { on: 5, now: ['5@nobody'], wait: '@nobody' });
    return { s: s, go: k.d3(5, th) };
  };
  // step 10: three gates; the real refusals and the real start
  S[10] = function () {
    k.dir = 'bill-app';
    var s = '', T = { rx: -10, ry: -10 }, at = function (x, y) { return Object.assign({ x: x, y: y }, T); }, N = [['On the list?', 2, '@list', 'A fixed list of files'], ['A function?', 3, '@function', 'Not a private one'], ['Its own?', 4, '@belong', 'Not a borrowed one']], html = v.solid('t0n', k.signed('tool', 'listBills', 30), 200, 72, 'sky', { d: 60, fs: 30, r: 14 }), th = [];
    N.forEach(function (q, i) { html += v.solid('t0g' + i, q[0], 230, 150, 'mint', { d: 60, fs: 34, r: 18 }); th.push(['t0g' + i, [[q[1], at(470 + i * 290, 210), 'drop', L(q[1], q[2]) - 200]]]); });
    th.push(['t0n', [[1, at(200, 210), 'drop', 200]]]);
    s += v.scene(html, { on: 0 }, 't0z', k.cam3) + N.map(function (q, i) { return part(label(470 + i * 290, 330, q[3]), { on: q[1], now: [q[1]], wait: q[2] }); }).join('');
    s += w4.term(96, 376, 1088, 220, 'Terminal of Kate', { on: 2, wait: 0 }) + w4.cmd(108, 438, 1064, '$ uv run python load_handlers.py os:system payments:getBill', { on: 2, now: [], wait: 0 }) + w4.cmd(108, 537, 1064, '$ uv run python load_handlers.py', { on: 5, now: [], wait: 0 }) + [["os:system: refused, module 'os' is not on the list", 2, '@fixed', ['2@fixed']], ["payments:getBill: refused, ... no function 'get_bill'", 3, '@exist', ['3@exist', '4@borrow']], ['listBills  -> handlers.bills.list_bills', 5, '@sixteen', ['5@sixteen']]].map(function (q, i) { return w4.cmd(108, [471, 504, 570][i], 1064, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += part(label(0, 624, 'payments borrows get_bill from bills', null, { left: 96 }), { on: 4, off: 5, now: ['4@borrow'], wait: '@borrow' }) + part(label(0, 624, 'All checks at the start of the program', null, { left: 96 }), { on: 5, now: ['5@starts', '6@stops'], wait: '@starts' }) + w4.note(1184, 632, 'Real output, shortened', { on: 2, wait: '@fixed' }, 'end');
    return { s: s, go: k.d3(6, th) };
  };
  // step 11: three trays of tools, their tokens and the right picks
  S[11] = function () {
    var s = '', T = { rx: -9, ry: -8 }, html = '', th = [], R = [[8, 870, 70, 176, 5, '@eight'], [16, 1320, 65, 318, 5, '@sixteen'], [44, 3110, 65, 460, 6, '@same']], i, own;
    s += w4.txt(96, 112, 'Tools', { on: 0 }, { c: 'k' }) + w4.txt(930, 112, 'Tokens', { on: 2, wait: '@reads' }, { a: 'end', c: 'k' }) + w4.txt(1184, 112, 'Right picks, of 72', { on: 4, wait: '@choice' }, { a: 'end', c: 'k' });
    R.forEach(function (q, r) { var G = Object.assign({ x: 470, y: q[3] }, T); html += v.glass('p8g' + r, 640, 96, '', { d: 60, r: 20, e: 7 }); th.push(['p8g' + r, [[0, G]]]); for (i = 0; i < q[0]; i++) { html += v.solid('p8b' + r + '_' + i, '', r === 2 ? 11 : 24, 56, r === 2 && i > 15 ? 'sand' : 'mint', { d: 30, r: 5 }); th.push(['p8b' + r + '_' + i, [[1, v.on(G, { x: -296 + i * (r === 2 ? 13.6 : 32), y: 0, z: -12 }), 'drop', 200 + r * 300 + i * 30, 460]]]); }
      s += w4.txt(96, q[3] + 9, q[0], { on: 0, now: [] }, { s: 'font-size:32px;font-weight:650' }) + w4.txt(930, q[3] + 9, q[1].toLocaleString('en-US'), { on: r ? 3 : 2, now: r ? ['3@tokens'] : [], wait: r === 2 ? '@forty' : r ? '@sixteen' : '@texts' }, { a: 'end', s: 'font-size:32px;font-weight:650' }) + w4.txt(1184, q[3] + 9, q[2], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, { a: 'end', s: 'font-size:32px;font-weight:650' }); });
    s += v.scene(html, { on: 0 }, 'p8z', k.cam3) + part(label(0, 560, 'More tools cost more', null, { left: 96 }), { on: 6, now: ['6@cost'], wait: '@cost' }) + part(label(0, 560, 'But they do not help', null, { left: 390 }), { on: 6, now: ['6@help'], wait: '@help' }) + w4.note(96, 624, 'Tokens of the largest question. Real runs of qwen3.5:4b', { on: 2, wait: '@texts' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 12: the two texts, the two scores, two single questions
  S[12] = function () {
    var s = '', X = [96, 654], W = 530;
    s += w4.ide(X[0], 108, W, 144, 'the text of the file', { on: 0, now: ['1@text', '2@file'] }) + w4.src(X[0] + 12, 184, W - 24, ' ', F.s('"Create payment"'), { on: 0, now: ['2@create'] }) + w4.ide(X[1], 108, W, 144, 'the text of Kate (shortened)', { on: 3, now: ['3@kate'], wait: '@writes' }) + ['"Pay one bill, one time, on one date.', ' Each month: use setAutopay."'].map(function (q, i) { return w4.src(X[1] + 12, 184 + i * 40, W - 24, ' ', F.s(q), { on: 3, now: [i ? '3@another' : '3@when'], wait: i ? '@another' : '@when' }); }).join('');
    s += [[X[0], '65 of 72', 4, '@five'], [X[1], '66 of 72', 4, '@six']].map(function (q) { return w4.txt(q[0] + W / 2, 306, q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, { a: 'middle', s: 'font-size:36px;font-weight:650' }); }).join('');
    s += w4.win(X[0], 336, 1088, 206, 'Two single questions, 3 runs each', 'data', { on: 4, now: ['4@single'], wait: '@single' }) + w4.txt(870, 424, 'File', { on: 4, wait: '@questions' }, { a: 'middle', c: 'k' }) + w4.txt(1080, 424, 'Kate', { on: 4, wait: '@questions' }, { a: 'middle', c: 'k' });
    [['Do not let PAY-0044 go out', 5, '@stopped', '1 of 3', '3 of 3', '@right'], ['City Power on automatic payment', 6, '@automatic', '3 of 3', '1 of 3', '@fails']].forEach(function (q, i) { var y = 468 + i * 50; s += part(k.hi(X[0] + 12, y - 8, 1064) + text(X[0] + 26, y, q[0], B), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })) + w4.txt(870, y, q[3], { on: q[1], wait: q[2] }, { a: 'middle', s: i ? bold : 'font-weight:650;fill:#8E4636' }) + w4.txt(1080, y, q[4], { on: q[1], wait: q[5] }, { a: 'middle', s: i ? 'font-weight:650;fill:#8E4636' : bold }); });
    s += part(label(0, 588, 'After each new text: all questions again', null, { left: X[0] }), { on: 7, now: ['7@again'], wait: '@after' }) + w4.note(1184, 596, 'Real runs of qwen3.5:4b', { on: 4, wait: '@five' }, 'end');
    return { s: s };
  };
  // step 13: one word is new in the file, and the search slides into the tray
  S[13] = function () {
    var s = '', X = 96, W = 1088, G = { x: 420, y: 462, rx: -10, ry: -9 }, i, html = v.glass('u3g', 600, 130, '', { d: 76, r: 24, e: 8 }) + v.solid('u3s', k.over('tool', 'searchPayments', 30), 270, 94, 'sand', { d: 60, fs: 30, r: 14 }) + v.solid('u3x', k.over('tool', 'searchPayments', 30), 236, 92, 'clay', { d: 50, fs: 28, r: 13 }), th = [['u3g', [[0, G]]], ['u3s', [[2, { x: 1010, y: 462, rx: -10, ry: -9 }, 'drop', L(2, '@search') - 200], [5, 0, 'cut', L(5, '@let')]]], ['u3x', [[5, v.on(G, { x: 160, y: 0, z: -10 }), 'go', L(5, '@let'), 900, { x: 1010, y: 462, rx: -10, ry: -9 }]]]];
    for (i = 0; i < 16; i++) { html += v.solid('u3b' + i, '', 34, 38, 'mint', { d: 26, r: 8 }); th.push(['u3b' + i, [[0, v.on(G, { x: -266 + (i % 8) * 40, y: -24 + Math.floor(i / 8) * 48, z: -10 })]]]); }
    s += w4.ide(X, 108, W, 188, 'billpay_api.json: changed by another team', { on: 1, now: ['1@team'], wait: '@file' }) + w4.src(X + 12, 188, W - 24, ' ', '"operationId": "searchPayments", ...', { on: 1, wait: L(1, '@file') + 300 }) + w4.src(X + 12, 228, W - 24, ' ', '"security": [{"login": ["staff:admin"]}]', { on: 2, now: ['2@word'], wait: '@word' }, 'del') + w4.src(X + 12, 268, W - 24, ' ', '"security": [{"login": ["user:read"]}]', { on: 2, now: ['2@rule', '3@customer'], wait: '@rule' }, 'add');
    s += v.scene(html, { on: 0 }, 'u3z', k.cam3) + part(label(0, 332, 'Now: for a customer', null, { left: X }), { on: 3, now: ['3@customer'], wait: '@customer' }) + part(label(0, 332, 'It reads the payments of all', null, { right: 1184 }), { on: 4, now: ['4@payments'], wait: '@payments' }) + part(label(0, 576, '16 tools', null, { left: 160 }), { on: 0, off: '5@seventeen' }) + part(label(0, 576, '17 tools', null, { left: 160 }), { on: 5, now: ['5@seventeen'], wait: '@seventeen' });
    return { s: s, go: k.d3(5, th) };
  };
  // step 14: the real error at the start, and the test
  S[14] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 1088;
    s += w4.term(X, 108, W, 170, '1. The start of the program', { on: 1, now: ['1@two'], wait: '@two' }) + w4.cmd(X + 12, 163, W - 24, '$ uv run python openapi_tools.py', { on: 1, now: [], wait: '@two' }) + w4.cmd(X + 12, 194, W - 24, '44 operations in the file, 17 tools', { on: 1, now: [], wait: '@stop' }) + w4.cmd(X + 12, 225, W - 24, '$ uv run python load_handlers.py', { on: 2, now: [], wait: 0 }) + w4.cmd(X + 12, 256, W - 24, "LookupError: ... has no function 'search_payments'", { on: 2, now: ['2@function'], wait: '@function' });
    s += w4.ide(X, 292, W, 100, '2. The test', { on: 3, now: ['3@test'], wait: 0 }) + w4.src(X + 12, 370, W - 24, 1, F.k('assert') + ' {t["name"] ' + F.k('for') + ' t ' + F.k('in') + ' safe_tools(load())} == REVIEWED', { on: 3, now: ['3@compares'], wait: '@compares' });
    s += k.duo(X, 428, 344, 'The file proposes', 'A new tool', { on: 4, now: ['4@proposes'], wait: '@proposes' }, NAVY, 0, { on: 4, wait: '@tool' }) + w4.ar('M452,475 H508', [522, 475], { on: 4, wait: '@only' }, NAVY) + k.duo(536, 428, 360, 'A person accepts', 'They read what it can do', { on: 4, now: ['4@person'], wait: '@person' }, GREEN, 0, { on: 4, wait: '@accepts' }) + w4.who('Kate', 1040, 512, 1.2, { on: 4, now: ['4@person'], wait: '@person' });
    s += part(label(0, 588, 'A copy of the file in your project', null, { left: X }), { on: 5, now: ['5@copy'], wait: '@copy' }) + part(label(0, 588, 'No change without a review', null, { left: 540 }), { on: 6, now: ['6@review'], wait: '@change' });
    return { s: s };
  };
  S[15] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['serve', 'Your own API', '@own', 260], ['bill', 'Another team', '@team', 640], ['bank', 'A partner', '@partner', 1020]].map(function (q, i) { return part(k.dev(q[0], q[3], 300, 1.4) + label(q[3], 400, q[1]), { on: 1, off: 2, now: ['1' + q[2]], wait: q[2] }); }).join('') + part(text(640, 190, 'Whose API is it?', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 2 }));
    [['Two or three operations?', 'Your app needs no more', 'Write them by hand', 'With good texts', 3, 4, '@need', '@three', '@write', '@good', GREEN],
      ['A large API with a file?', 'Such as 44 operations', 'Make them from the file', 'With rules at the door', 5, 6, '@large', '@file', '@make', '@rules', NAVY],
      ['Does it move money?', 'Or delete data', 'Keep it out', 'Or a person says yes first', 7, 8, '@money', '@delete', '@keep', '@person', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 2, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [5, 7][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, i ? 'Then also ask' : 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Let in only what passes', 'No rule, no tool', 2, '@let', 2, '@rule'], ['User id from the login', 'Never from the model', 3, '@id', 3, '@login'],
      ['Check each name first', 'To load is to run', 4, '@check', 4, '@load'], ['Measure after a new text', 'One gets better, one gets worse', 5, '@measure', 5, '@text']]],
    ['Do not', '#F6E9E3', [
      ['"Never refund money"', 'A sentence is not a limit', 6, '@write', 6, '@refund'], ['Offer all tools at one time', 'It costs text in each question', 7, '@offer', 7, '@time'],
      ['Load the file at each start', 'It can change in silence', 8, '@load', 8, '@start'], ['Forget the API', 'It checks the rights again', 9, '@forget', 9, '@rights']]]].forEach(function (c, j) {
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
  // step 17: file, rules, tools, model; the refund stops at the rules
  S[17] = function () {
    var s = '', G = { x: 640, y: 250, rx: -11, ry: -9 }, c = function (x, y, z) { return v.on(G, { x: x, y: y, z: z || 0 }); }, html = v.solid('w7f', '', 1060, 18, 'slate', { d: 180, r: 9 }), th = [['w7f', [[0, c(0, 66)]]]], i;
    [['API file', 'sand', -430, 170, 'source'], ['5 rules', 'mint', -170, 150, 'guardrail'], ['Model', 'violet', 420, 170, 'llm']].forEach(function (q, j) { html += v.solid('w7b' + j, k.over(q[4], q[0], 38), q[3], 114, q[1], { d: 110, fs: 32, r: 16 }); th.push(['w7b' + j, [[0, c(q[2], 1)]]]); });
    for (i = 0; i < 16; i++) { html += v.solid('w7t' + i, '', 32, 32, 'sky', { d: 28, r: 8 }); th.push(['w7t' + i, [[2, c(-24 + (i % 8) * 40, 38 - Math.floor(i / 8) * 38, 20), 'drop', L(2, '@sixteen') + i * 40, 460]]]); }
    html += v.solid('w7r', k.signed('tool', 'Refund', 28), 160, 50, 'clay', { d: 46, fs: 27, r: 12 }); th.push(['w7r', [[2, c(-430, -86, 0), 'drop', L(2, '@operations')], [3, c(-300, 124, 90), 'go', L(3, '@refund') - 200, 900]]]);
    s += v.scene(html, { on: 0 }, 'w7z', k.cam3) + part(label(0, 454, 'No refund tool: a person decides', null, { left: 96 }), { on: 3, now: ['3@person'], wait: '@person' }) + part(label(0, 454, '16 of 44', null, { left: 640 }), { on: 2, now: ['2@sixteen'], wait: '@sixteen' });
    [['Run openapi_tools.py', 'What stays out, and why?', 4, '@run', '@out'], ['Send risky requests', 'All tools, then the safe ones', 5, '@send', '@all'], ['Change one word', 'What stops it?', 6, '@change', '@stops']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 492, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',539 H' + (x - 18), [x - 5, 539], { on: q[2], wait: q[3] }); });
    return { s: s, go: k.d3(6, th) };
  };
})();

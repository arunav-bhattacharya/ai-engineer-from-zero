/* Steps 2 to 8: the quick script, the treasurer, four files, the empty project, the rules, ten rows */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, w4 = k.work, v = k.studio, F = k.tokd, L = k.when, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = C.red, PLUM = '#84749B', B = t.B, KP = t.KP, VI = k.CAST.Victor, bold = 'font-weight:650', BAD = { s: 'font-weight:650;fill:#8C3B2B' };
  // step 2: the quick script and its real output; the row that it adds without a word
  S[2] = function () {
    k.dir = 'payments';
    var s = '', X = 96, W = 760;
    s += w4.ide(X, 108, W, 228, 'quick.py', { on: 0, now: ['1@script'] }) + ['rows = json.load(open(' + F.s('"payments.json"') + '))', 'total = sum(float(r["amount"]) ' + F.k('for') + ' r ' + F.k('in') + ' rows', '            ' + F.k('if') + ' r["status"] == ' + F.s('"settled"') + ')', 'print("settled total:", total); send(total)'].map(function (q, i) { return w4.src(X + 12, 186 + i * 40, W - 24, i + 1, q, { on: 0, now: i === 0 ? ['2@reads'] : i === 3 ? [] : ['2@adds'] }); }).join('') + w4.who('Victor', 1030, 268, 1.5, { on: 0, now: ['1@victor'] });
    s += w4.win(X, 360, W, 92, 'Row 9 of payments.json', 'data', { on: 3, now: ['3@row'], wait: 0 }) + w4.txt(X + 26, 438, '"amount": "-12.00",  "status": "settled"', { on: 3, now: ['3@minus'], wait: '@amount' }, B);
    s += w4.term(X, 474, W, 120, 'Terminal', { on: 4, now: ['4@error'], wait: 0 }) + w4.cmd(X + 12, 538, W - 24, '$ python3 quick.py', { on: 4, now: [], wait: 0 }) + w4.cmd(X + 12, 573, W - 24, 'settled total: 1765.45', { on: 4, now: ['4@error'], wait: '@error' }) + part(label(0, 556, '$12 too low', null, { left: 880 }), { on: 4, now: ['4@finance'], wait: '@finance' });
    s += part(label(0, 392, 'A bad row must be loud', null, { left: 880 }), { on: 5, now: ['5@loud'], wait: '@loud' }) + part(label(0, 444, 'A second start: no harm', null, { left: 880 }), { on: 5, now: ['5@second'], wait: '@second' }) + w4.note(X, 626, 'A real run', { on: 4, wait: '@error' });
    return { s: s };
  };
  S[3] = function () {
    var s = '', D = { x: 366, y: 420, f: 2.6 }, X = 740, V = 444, i;
    s += t.desk(D, { on: 0 }, ['1@treasurer', '5@treasurer']) ;
    for (i = 0; i < 8; i++) s += t.slip(D, -18, i * .55, i % 2 ? '#8DA3C4' : '#5E9698', { on: 2, now: i === 7 ? ['5@good'] : [], wait: '@slips' });
    s += [0, 1].map(function (j) { return t.slip(D, 3, j * .6, '#C07F6E', { on: 2, off: 4, now: ['3@one'], wait: '@slips' }); }).join('') + [0, 1].map(function (j) { return t.slip(D, 24, j * .6, '#C07F6E', { on: 4, now: j ? ['4@tray', '4@note'] : [], wait: '@go' }); }).join('');
    s += t.tag('Treasurer', 160, 612, { on: 0, now: ['1@treasurer'] }) + t.tag('Eight good slips', 340, 612, { on: 5, now: ['5@eight'], wait: '@adds' }) + t.tag('Other tray', 526, 612, { on: 4, now: ['4@tray'], wait: '@tray' });
    s += t.paper(X, 104, V, 230, 'Ten payment slips', C.blue, { on: 2, now: ['2@ten'], wait: '@ten' }) + t.srow(X, 206, V, 'bad', 'One: amount below zero', { on: 3, now: ['3@amount'], wait: '@amount' }) + t.srow(X, 252, V, 'bad', 'One: no name', { on: 3, now: ['3@name'], wait: '@name' }) + t.srow(X, 298, V, 'ok', 'Eight: added up', { on: 5, now: ['5@eight'], wait: '@eight' });
    s += t.card(X, 372, V, ['The note', 'what is wrong with the slip'], { on: 4, now: ['4@note'], wait: '@note' }, C.red);
    return { s: s };
  };
  S[4] = function () {
    var s = '', D = { x: 346, y: 430, f: 2.4 }, Z = 1010;
    s += t.desk(D, { on: 0 }, ['1@treasurer'], { pile: ['#8DA3C4', '#5E9698'] }) + t.tag('Treasurer', 330, 612, { on: 0, now: ['1@treasurer'] });
    s += t.obj('BankHouse', Z, 420, 1.7, { on: 2, now: ['2@office', '5@office'], wait: '@office' }, {}, 60) + t.tag('Main office', Z, 612, { on: 2, now: ['2@office', '5@office'], wait: '@office' });
    s += '<g id="q4a">' + t.env(690, 285, '$', { on: 1, off: '4@number', now: ['1@letter', '3@letter'], wait: '@sends' }) + t.env(690, 285, '17', { on: 4, now: ['4@number'], wait: '@number' }) + '</g>' + t.ar('M750,285 H868', [880, 285], { on: 2, wait: '@goes' });
    s += t.line(620, 362, 842, { on: 2, wait: '@answer' }) + t.no(731, 362, { on: 2, wait: '@answer' }) + t.txt(731, 402, 'no answer', { on: 2, now: ['2@answer', '3@answer'], wait: '@answer' }, { a: 'middle', s: 'font-weight:650;fill:#8C3B2B' });
    s += '<g id="q4b">' + t.env(690, 456, '17', { on: 4, now: ['4@same'], wait: '@sends' }) + '</g>' + t.ar('M750,456 H874', [886, 456], { on: 4, wait: '@second+700' }) + t.txt(690, 530, 'the same number', { on: 4, now: ['4@same'], wait: '@same' }, { a: 'middle', s: 'font-weight:650' });
    s += t.srow(850, 150, 330, 'ok', 'Letter 17: kept', { on: 5, now: ['5@keeps'], wait: '@keeps' }) + t.srow(850, 200, 330, 'ok', 'Again 17: known', { on: 5, now: ['5@only'], wait: '@only' });
    // each letter starts at the hands of the treasurer
    var out = function (id, b, y) { return function (mv) { var a = L(b, '@sends', 0) + 300, d = [348 - 690, 268 - y]; k.fly(id, mv, [[0, d, 1], [a, d, 1, 'cubic-bezier(.45,0,.2,1)'], [a + 900, [0, 0], 1]]); }; };
    return { s: s, go: { 1: out('q4a', 1, 285), 4: out('q4b', 4, 456) } };
  };
  // step 5: the script becomes four blocks; only one of them has a line to the server
  S[5] = function () {
    var s = '', T = { rx: -11, ry: -12 }, at = function (x, y) { return Object.assign({ x: x, y: y }, T); }, N = [['models.py', 'mint', 250, 210, 2, '@first'], ['summary.py', 'sky', 536, 210, 3, '@second'], ['client.py', 'violet', 822, 210, 4, '@third'], ['cli.py', 'sand', 536, 342, 5, '@fourth']], html = v.solid('q5s', 'Script', 260, 150, 'blue', { d: 110, fs: 44, r: 18 }) + v.solid('q5v', k.signed('node', 'Server', 32), 160, 110, 'slate', { d: 80, fs: 30, r: 16 }), th = [['q5s', [[0, at(536, 262)], [1, 0, 'cut', L(1, '@splits')]]], ['q5v', [[4, at(1096, 210), 'slide', L(4, '@network') - 200, 600]]]];
    // at "splits" the one block opens into four blocks with no name; each one gets its name when the voice comes to it
    N.forEach(function (q, i) { html += v.solid('q5n' + i, '', 236, 96, q[1], { d: 84, fs: 31, r: 16 }) + v.solid('q5b' + i, q[0], 236, 96, q[1], { d: 84, fs: 31, r: 16 }); th.push(['q5n' + i, [[1, at(q[2], q[3]), 'go', L(1, '@splits') + 180, 900, Object.assign(at(536 + .42 * (q[2] - 536), 262 + .42 * (q[3] - 270)), { s: .42 })], [q[4], 0, 'cut', L(q[4], q[5]) - 100]]], ['q5b' + i, [[q[4], at(q[2], q[3]), 'in', L(q[4], q[5]) - 140]]]); });
    s += v.scene(html, { on: 0 }, 'q5z', k.cam3) + w4.ar('M960,210 H998', [1012, 210], { on: 4, wait: '@network' }, NAVY);
    s += [['models.py', 'Rules for the data', 2, '@rules'], ['summary.py', 'The sums', 3, '@sums'], ['client.py', 'Sends the report', 4, '@sends'], ['cli.py', 'Command, result', 5, '@prints']].map(function (q, i) { return k.duo(96 + i * 278, 440, 254, q[0], q[1], { on: q[2], now: [q[2]], wait: L(q[2], N[i][5]) }, i === 2 ? PLUM : GREEN, 0, { on: q[2], wait: q[3] }); }).join('');
    s += part(label(0, 582, 'Only one file needs the network', null, { left: 96 }), { on: 4, now: ['4@only'], wait: '@only' }) + part(label(0, 582, 'Kotlin: a class. Here: a file with functions', null, { right: 1184 }), { on: 6, now: ['6@file'], wait: '@kotlin' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 6: the real commands and the greeting
  S[6] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 170 + i * 36; }, c = function (i, q, o) { return w4.cmd(X + 12, y(i), W - 24, q, o); };
    k.dir = 'projects'; s += w4.term(X, 104, W, 266, 'Terminal', { on: 1, now: ['1@empty'], wait: '@starts' }) + w4.typ('ty6', X + 12, y(0), W - 24, '$ uv init --no-workspace billsum', { on: 1, now: ['2@folder', '3@workspace'], wait: '@starts' }, L(1, '@tool'), 46) + c(1, '$ cd billsum', { on: 2, now: [], wait: '@folder' });
    k.dir = 'billsum'; s += c(2, '$ uv add pydantic httpx', { on: 2, now: ['2@libraries'], wait: '@add' }) + c(3, '$ uv add --dev pytest', { on: 2, now: ['2@libraries', '4@pytest', '5@dev'], wait: L(2, '@add') + 400 }) + c(4, '$ uv run billsum', { on: 7, now: ['7@runs'], wait: 0 }) + c(5, 'Hello from billsum!', { on: 7, now: ['7@hello'], wait: '@says' });
    [['uv', 'Like Gradle in Kotlin', 1, '@tool', '@gradle', NAVY], ['--no-workspace', 'Apart from projects above', 3, '@workspace', '@apart', PLUM], ['pytest', 'The tool for tests', 4, '@pytest', '@tool', NAVY], ['--dev', 'Not in the finished tool', 5, '@dev', '@finished', PLUM], ['Its own place', 'No change for others', 6, '@place', '@other', GREEN], ['First make it run', 'Then add your code', 8, '@first', '@code', NAVY]].forEach(function (q, i) { s += k.duo(X + i % 3 * 372, 388 + Math.floor(i / 3) * 112, 344, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); });
    return k.typed({ s: s }, 8);
  };
  // step 7: the real model, and the rows that break its rules
  S[7] = function () {
    var s = '', X = 96, W = 1088, R = [['class Payment(BaseModel):', 3, '@pydantic', ['3@library']], ['    payment_id: str = Field(pattern=r"^P-\\d{4}$")', 3, '@rule', ['3@field']], ['    account: str = Field(min_length=1)', 3, L(3, '@rule') + 250, ['3@field']], ['    amount: Decimal = Field(gt=0, decimal_places=2)', 4, '@amount', ['4@zero', '5@amount', '5@decimal']], ['    status: Literal["settled", "pending", "failed"]', 4, '@status', ['4@status']]];
    s += [['The compiler', 'Before the program runs', 1, '@compiler', '@before'], ['The model', 'When the file comes in', 2, '@something', '@moment']].map(function (q, i) { return k.duo(X + i * 558, 108, 530, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, i ? GREEN : NAVY, 0, { on: q[2], wait: q[4] }); }).join('');
    s += w4.ide(X, 230, W, 278, 'models.py (shortened)', { on: 3, now: [], wait: 0 }) + R.map(function (q, i) { return w4.src(X + 12, 310 + i * 42, W - 24, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += part(label(0, 552, 'Above zero', null, { left: X }), { on: 4, now: ['4@zero'], wait: '@zero' }) + part(label(0, 552, 'One of three words', null, { left: X + 200 }), { on: 4, now: ['4@words'], wait: '@words' }) + part(label(0, 552, 'Money: Decimal, never float', null, { right: 1184 }), { on: 5, now: ['5@float'], wait: '@exact' });
    return { s: s };
  };
  // step 8: ten rows. Two go into another tray, eight give the total; the real output
  S[8] = function () {
    k.dir = 'billsum'; var s = '', T = { rx: -10, ry: -9 }, A = Object.assign({ x: 470, y: 186 }, T), D = Object.assign({ x: 1030, y: 186 }, T), i, html = v.glass('e8a', 720, 110, '', { d: 74, r: 22, e: 7 }) + v.glass('e8d', 270, 110, '', { d: 74, r: 22, e: 7 }), th = [['e8a', [[0, A]]], ['e8d', [[2, D, 'slide', 0, 600]]]];
    for (i = 0; i < 10; i++) { var P = v.on(A, { x: -311 + i * 69, y: 0, z: -12 }), bad = i > 7; html += v.solid('e8r' + i, i + 1, 56, 66, 'sky', { d: 38, fs: 28, r: 11 }) + v.solid('e8x' + i, i + 1, bad ? 84 : 56, 66, bad ? 'clay' : 'mint', { d: 38, fs: 28, r: 11 }); th.push(['e8r' + i, [[1, P, 'drop', L(1, '@ten') + i * 90, 500], bad ? [2, 0, 'cut', L(2, i === 8 ? '@nine' : '@ten')] : [4, 0, 'cut', L(4, '@eight') + i * 60]]], ['e8x' + i, [bad ? [2, v.on(D, { x: i === 8 ? -56 : 56, y: 0, z: -12 }), 'go', L(2, i === 8 ? '@nine' : '@ten'), 800, P] : [4, P, 'in', L(4, '@eight') + i * 60 - 40]]]); }
    s += v.scene(html, { on: 0 }, 'e8z', k.cam3);
    s += w4.term(96, 300, 1088, 250, 'Terminal', { on: 1, now: [], wait: '@ten' }) + w4.typ('ty8', 108, 366, 1064, '$ uv run billsum data/payments.json', { on: 1, now: [], wait: '@ten' }, L(1, '@ten') + 150, 43) + [['skipped row 9: bad amount', 2, '@amount', ['2@amount', '3@line']], ['skipped row 10: bad account, payment_id, status', 2, '@three', ['2@three', '3@line']], ['payments: 8 valid, 2 skipped', 3, '@goes', []], ['settled total: $1,777.45', 4, '@total', ['4@total', '4@right']]].map(function (q, i) { return w4.cmd(108, 406 + i * 39, 1064, i < 2 ? '<tspan fill="#FFA39A">' + q[0] + '</tspan>' : q[0], { on: q[1], now: q[3], wait: q[2] }, i < 2); }).join('');
    s += part(label(0, 594, 'It does not stop the work', null, { left: 96 }), { on: 5, now: ['5@stop'], wait: '@stop' }) + part(label(0, 594, 'It does not hide', null, { left: 440 }), { on: 5, now: ['5@hide'], wait: '@hide' });
    return k.typed({ s: s, go: k.d3(5, th) }, 5);
  };
})();

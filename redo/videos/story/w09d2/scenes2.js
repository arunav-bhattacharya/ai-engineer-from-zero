/* Steps 11 to 20 */
(function () {
  var k = KIT, S = k.S, t = k.w6, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, KP = t.KP, at = t.at, SAM = k.CAST.Sam, H = t.HALL, app = t.app, desk = t.desk;

  // step 11: two kinds of errors
  S[11] = function () {
    var s = '';
    s += t.block(96, 126, 300, 70, 'pay BILL-2001', t.USER, { on: 0 }) + t.go('M406,161 H484', [498, 161], { on: 0 }) + t.block(510, 126, 250, 70, 'The tool', t.BOT, { on: 0, now: ['1@tool'] }) + t.mark(752, 130, 'bad', { on: 1, wait: '@refuse' }) + t.tag(0, 161, 'must refuse', { on: 1, now: ['1@refuse'], wait: '@refuse' }, { left: 786 });
    s += part('<rect class="hl" x="89" y="243" width="534" height="190" rx="15"/>' + k.paper(96, 250, 520, 176, 'ToolError', GREEN), KP({ on: 2, now: ['2@tool'], wait: '@raises' })) + t.plain(120, 344, "No bill 'BILL-2001' for this user.", { on: 2, wait: '@bill' }) + t.plain(120, 382, 'Call billpay_find_bills for valid IDs.', { on: 2, wait: '@user' });
    s += part('<rect class="hl" x="657" y="243" width="534" height="190" rx="15"/>' + k.paper(664, 250, 520, 176, 'Any other error', RED), KP({ on: 4, now: ['4@error'], wait: '@other' })) + t.plain(688, 344, 'Error executing tool …', { on: 4, wait: '@general' });
    s += t.tag(356, 472, 'The model can repair its call', { on: 3, now: ['3@repair'], wait: '@repair' }) + t.tag(924, 472, 'The model cannot act on it', { on: 4, now: ['4@act'], wait: '@cannot' });
    s += t.card(96, 520, 1088, ['Who sets the user?', 'the launcher or the token, never the model'], { on: 5, now: ['5@launcher', '6@never'], wait: '@launcher' });
    return { s: s };
  };

  // step 12: test it alone
  S[12] = function () {
    var s = '', X = 520, W = 664, ln = [['tool: billpay_find_bills | read only: True', 4, '@lists'], ['find: BILL-1001 …', 4, '@calls'], ["error? True | No bill 'BILL-2001' …", 5, '@expects']];
    s += app(96, 118, 372, 250, 'Chat app', 'chat', { on: 0, now: ['1@app', '2@it'] }) + part('<rect x="120" y="204" width="324" height="60" rx="8" fill="' + t.DATA[0] + '" stroke="' + t.DATA[1] + '" stroke-width="1.6"/>' + text(282, 242, 'connection failed', { a: 'middle' }), KP({ on: 2, wait: '@failed' })) + t.tag(282, 316, 'no details', { on: 2, now: ['2@details'], wait: '@details' });
    s += t.tag(0, 132, 'The server alone, in two ways', { on: 3, now: ['3@alone', '3@ways'], wait: '@alone' }, { left: X });
    s += t.code(X, 182, W, 'Way 1: a check script', [['uv run python w09/mcp_check.py', 4, '@script', ['4@script']]], { on: 3, now: ['3@ways'], wait: '@ways' });
    s += desk(850, 370, 2.1, { on: 0, off: '3@alone', now: [] }) + t.tag(850, 506, 'Sam', { on: 0, off: '3@alone', now: [] });
    s += t.paper(X, 336, W, 236, 'What it prints', '#7FA287', { on: 4, wait: '@starts', now: [] }) + ln.map(function (q, i) { return part(k.hi(X + 12, 422 + i * 50, W - 24) + k.mono(X + 24, 430 + i * 50, q[0]), { cls: 'code', on: q[1], wait: q[2], now: [q[1] + q[2]] }); }).join('') + t.mark(X + W - 8, 340, 'ok', { on: 5, wait: '@error' });
    s += t.note(X, 602, 'The lines are shortened', { on: 4, wait: '@starts' });
    return { s: s };
  };

  // step 13: the Inspector and the terminal
  S[13] = function () {
    var s = '', X = 700, W = 484;
    s += app(96, 118, 560, 344, 'Way 2: MCP Inspector', 'code', { on: 0, now: ['1@inspector', '1@browser'] }) + ['billpay_find_bills', 'billpay_get_payment_status', 'billpay_schedule_payment'].map(function (q, i) { return part('<rect class="hl" x="114" y="' + (184 + i * 58) + '" width="524" height="56" rx="10"/><rect x="120" y="' + (190 + i * 58) + '" width="512" height="44" rx="7" fill="#fff" stroke="#B9C1D0" stroke-width="1.4"/>' + k.mono(138, 219 + i * 58, q), KP({ on: 1, wait: '@tool', now: i ? [] : ['2@calls'] })); }).join('');
    s += t.block(120, 382, 220, 54, 'payee: water', t.USER, { on: 2, wait: '@hand' }) + t.block(360, 382, 272, 54, 'BILL-1002', t.BOT, { on: 2, wait: '@hand' });
    s += t.go('M650,212 H680', [690, 212], { on: 2, wait: '@watches' }) + t.paper(X, 118, W, 344, 'Terminal', '#46536E', { on: 2, now: ['2@terminal'], wait: '@watches' }) + t.ghost(96, 504, 520, 94, { on: 0, off: '3@chat' }) + t.ghost(664, 504, 520, 94, { on: 0, off: '4@test' }) + part(k.hi(X + 12, 212, W - 24) + k.mono(X + 24, 220, 'INFO:billpay'), { cls: 'code', on: 2, wait: '@log', now: ['2@log'] }) + part(k.mono(X + 24, 260, 'billpay_find_bills'), { cls: 'code', on: 2, wait: '@log' }) + part(k.mono(X + 24, 300, 'error=False'), { cls: 'code', on: 2, wait: '@log' });
    s += t.card(96, 504, 520, ['A chat app', 'shows that something failed'], { on: 3, now: ['3@failed'], wait: '@chat' }, RED) + t.card(664, 504, 520, ['A test', 'shows why'], { on: 4, now: ['4@why', '5@alone'], wait: '@test' }, GREEN);
    return { s: s };
  };

  // step 14: a short path
  S[14] = function () {
    var s = '', X = 520, W = 664;
    s += t.card(96, 118, 372, ['Tests', 'all pass'], { on: 0, now: ['1@tests'] }, GREEN) + t.mark(458, 122, 'ok', { on: 0 });
    s += app(96, 244, 372, 200, 'Claude Desktop', 'chat', { on: 0, now: ['2@desktop'] }) + t.plain(120, 336, 'Tools: none', { on: 2, wait: '@tools' }) + t.mark(458, 250, 'bad', { on: 2, wait: '@tools' });
    s += t.code(X, 118, W, 'Start command in the app', [['"command": "python3"', 2, '@starts', ['4@programs']], ['"args": ["w09/billpay_mcp.py"]', 2, '@starts', ['3@folder', '5@path']]], { on: 0 }) + t.ghost(X, 360, 320, 94, { on: 0, off: '3@folder' }) + t.ghost(X + 344, 360, 320, 94, { on: 0, off: '4@programs' });
    s += t.go('M' + (X + 170) + ',292 V330', [X + 170, 344], { on: 3, wait: '@folder' }, RED, 90) + t.card(X, 360, 320, ['Which folder?', 'not known'], { on: 3, now: ['3@know', '3@folder'], wait: '@folder' }, RED);
    s += t.go('M' + (X + 512) + ',292 V330', [X + 512, 344], { on: 4, wait: '@programs' }, RED, 90) + t.card(X + 344, 360, 320, ['Which program?', 'not known'], { on: 4, now: ['4@know', '4@programs'], wait: '@programs' }, RED);
    s += t.tag(X + 332, 520, 'A short path fails', { on: 5, now: ['5@fails'], wait: '@short' });
    return { s: s };
  };

  // step 15: full paths
  S[15] = function () {
    var s = '', X = 96, W = 700;
    s += t.code(X, 112, W, 'Start command in the app', [['"command": "/opt/homebrew/bin/uv"', 1, '@program', ['1@program']], ['"--directory", "/Users/you/code/…"', 1, '@folder', ['1@folder']], ['"python", "w09/billpay_mcp.py"', 1, '@folder', []]], { on: 0, now: ['7@paths'] });
    s += desk(446, 480, 1.5, { on: 0, off: '4@server', now: ['1@sam'] }) + t.tag(446, 586, 'Sam', { on: 0, off: '4@server', now: ['1@sam'] }) + app(840, 112, 344, 320, 'Claude Desktop', 'chat', { on: 2, now: ['2@quits', '2@opens'], wait: '@app' }) + part(k.msg ? '<rect x="864" y="178" width="296" height="70" rx="12" fill="' + t.USER[0] + '"/>' + text(884, 208, 'What bills do I have') + text(884, 236, 'from City Power?') : '', KP({ on: 3, wait: '@asks' })) + part('<rect class="hl" x="858" y="264" width="308" height="82" rx="14"/><rect x="864" y="270" width="296" height="70" rx="12" fill="' + t.BOT[0] + '"/>' + text(884, 300, 'BILL-1001', t.B) + text(884, 328, '$84.20'), KP({ on: 3, now: ['3@bill'], wait: '@bill' }));
    s += t.paper(X, 356, W, 252, 'The server does not start?', '#C07F6E', { on: 4, now: ['4@start'], wait: '@server' });
    [['1', 'Read the log of the host', 4, '@log', '4@log'], ['2', 'Run the exact command in a terminal', 5, '@command', '5@command'], ['3', 'No print(): it breaks the messages', 6, '@print', '6@print']].forEach(function (q, i) { var y = 454 + i * 54; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (W - 24) + '" height="48" rx="8"/>' + text(X + 28, y, q[0], t.B) + text(X + 62, y, q[1]), KP({ on: q[2], wait: q[3], now: [q[4]] })); });
    s += t.tag(0, 482, 'normal output = messages', { on: 6, now: ['6@output'], wait: '@output' }, { left: 840 }) + t.tag(0, 560, 'full paths, always', { on: 7, now: ['7@always'], wait: '@full' }, { left: 840 });
    return { s: s };
  };

  // step 16: a second laptop
  S[16] = function () {
    var s = '', D = function (cx, cy, n, o) { return part(k.dev('laptop', cx, cy, 1) || '', KP(o)); }, lap = function (x, y, w, title, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="172" rx="16"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="140" rx="12"/><path d="M' + (x - 14) + ',' + (y + 146) + ' h' + (w + 28) + ' l-10,14 h-' + (w + 8) + ' Z" fill="#C6CEDC" stroke="#8793AC" stroke-width="1.4" stroke-linejoin="round"/>' + text(x + w / 2, y + 42, title, { a: 'middle', s: t.bold }), KP(o)); };
    s += lap(110, 126, 290, 'Laptop of Sam', { on: 0 }) + lap(880, 126, 290, 'Laptop of a teammate', { on: 1, now: ['1@teammate', '1@laptop'], wait: '@teammate' });
    s += t.block(134, 190, 242, 56, 'MCP server', t.BOT, { on: 0, off: '2@now', now: ['2@machine'] });
    s += t.block(134, 190, 242, 56, 'Host', t.USER, { on: 2, wait: '@http' }) + t.block(904, 190, 242, 56, 'no tools yet', t.EMPTY, { on: 1, off: '2@each', wait: '@tools' }) + t.block(904, 190, 242, 56, 'Host', t.USER, { on: 2, off: '3@number', wait: '@each' });
    s += app(520, 126, 240, 140, 'MCP server', 'serve', { on: 2, now: ['2@http'], wait: '@now' }) + part(k.mono(640, 222, 'HTTP').replace('<text ', '<text text-anchor="middle" '), KP({ on: 2, wait: '@now' }));
    s += t.go('M418,200 H494', [508, 200], { on: 2, wait: '@http' }) + t.go('M862,200 H786', [772, 200], { on: 2, wait: '@http' }, NAVY, 180);
    s += part('<rect class="hl" x="904" y="184" width="242" height="66" rx="10"/><rect x="910" y="190" width="230" height="54" rx="8" fill="' + t.USER[0] + '" stroke="' + t.USER[1] + '" stroke-width="1.6"/>' + k.mono(1025, 225, 'PAY-0042').replace('<text ', '<text text-anchor="middle" '), KP({ on: 3, now: ['3@number', '4@number'], wait: '@number' }));
    s += t.tag(640, 362, 'Does the number open the payment?', { on: 4, now: ['4@open', '5@not'], wait: '@open' });
    s += desk(255, 455, 1.7, { on: 0, off: '6@number', now: ['2@sam'] }) + desk(1025, 455, 1.7, { on: 1, off: '6@number', wait: '@teammate', now: ['1@teammate', '3@teammate'] }, 0, k.CAST.Nina) + t.tag(255, 575, 'Sam', { on: 0, off: '6@number', now: ['2@sam'] }) + t.tag(1025, 575, 'Teammate', { on: 1, off: '6@number', wait: '@teammate', now: ['1@teammate', '3@teammate'] });
    s += t.card(96, 432, 520, ['Which payment?', 'the number says it'], { on: 6, now: ['6@payment'], wait: '@which' }, GREEN) + t.card(664, 432, 520, ['Who asks?', 'the number does not say it'], { on: 7, now: ['7@who'], wait: '@not' }, RED);
    s += t.mark(606, 436, 'ok', { on: 6, wait: '@which' }) + t.mark(1174, 436, 'bad', { on: 7, wait: '@not' });
    return { s: s };
  };

  // step 17: the slip
  S[17] = function () {
    var s = '', X = 776, W = 408, ST = { top: '#A9744F', topD: '#8C5D3D', hair: '#D0B17A', cut: 'crop', wears: 'hoodie', pants: '#4A5568', pantsD: '#3A4456' }, f = at(H, -20, -30), slip = function (x, y) { return '<path d="M' + (x - 15) + ',' + y + ' l15,-8 l15,8 l-15,8 Z" fill="#fff" stroke="#46536E" stroke-width="1.4" stroke-linejoin="round"/><path d="M' + (x - 5) + ',' + y + ' l9,-4.6" stroke="#8793AC" stroke-width="2"/>'; };
    s += t.hall(H, { on: 0, now: ['1@hall'] }, { clerk: ['4@clerk'] });
    s += part(slip(f[0], f[1]), KP({ on: 2, off: '3@goes', wait: '@loses' })) + t.fig(H, -86, -20, { on: 2, off: 3, now: ['2@sam'], wait: '@sam' }, SAM);
    s += t.fig(H, -56, -30, { on: 3, off: '3@goes', now: ['3@stranger'], wait: '@stranger' }, ST) + t.fig(H, 18, -38, { on: 3, wait: '@goes', now: ['5@stranger'] }, ST);
    s += part('<rect class="hl" x="' + (X - 6) + '" y="112" width="' + (W + 12) + '" height="88" rx="14"/><rect class="sheet" x="' + X + '" y="118" width="' + W + '" height="76" rx="10"/>' + text(X + 24, 165, 'Slip') + '<text x="' + (X + W - 24) + '" y="168" text-anchor="end" style="font-size:30px;font-weight:700">27</text>', KP({ on: 2, now: ['2@number', '4@number'], wait: '@number' }));
    s += t.go('M' + (X + 204) + ',204 V234', [X + 204, 248], { on: 4, wait: '@leads' }, NAVY, 90) + t.paper(X, 262, W, 128, 'File 27', '#84749B', { on: 4, now: ['4@file'], wait: '@leads' }) + t.row(X, 362, W, 'Name', 'Sam', { on: 4, now: ['5@name'], wait: '@file' });
    s += t.pass(X, 424, W, 'Jack', 'badge of the stranger', { on: 5, now: ['5@badge'], wait: '@badge' }, '#A9744F') + t.mark(X + W - 8, 428, 'bad', { on: 5, wait: '@another' }) + t.tag(0, 566, 'The file stays closed', { on: 5, now: ['5@closed'], wait: '@file' }, { left: X });
    s += t.note(96, 626, 'Example number', { on: 2, wait: '@number' });
    return { s: s };
  };

  // step 18: two checks
  S[18] = function () {
    var s = '', X = 440, W = 400, r = function (y, who, on, w, o2, c, ans, on2, w2) { return t.block(96, y, 240, 70, who, t.USER, { on: 0, now: [on + w] }) + t.go('M346,' + (y + 35) + ' H416', [430, y + 35], { on: on, wait: w }) + t.go('M850,' + (y + 35) + ' H890', [904, y + 35], { on: on2, wait: w2 }) + t.block(916, y, 268, 70, ans, c, { on: on2, now: [on2 + w2], wait: w2 }); };
    s += part('<rect class="hl" x="' + (X - 7) + '" y="111" width="' + (W + 14) + '" height="334" rx="18"/>' + k.win(X, 118, W, 320, 'Status tool', 'serve', '#EDF1F8'), KP({ on: 0, now: ['1@tool'] }));
    s += t.card(X + 24, 190, W - 48, ['1  Which payment?', 'the number PAY-0042'], { on: 1, now: ['5@payment', '6@both'], wait: '@both' }) + t.card(X + 24, 314, W - 48, ['2  Who asks?', 'the id of the user'], { on: 1, now: ['5@who', '6@both'], wait: '@both' });
    s += r(196, 'user u-100', 3, '@user', 0, t.BOT, 'POSTED, $79.10', 3, '@payment') + r(326, 'user u-200', 4, '@user', 0, t.DATA, 'No payment', 4, '@no');
    s += t.mark(1176, 200, 'ok', { on: 3, wait: '@payment' }) + t.mark(1176, 330, 'bad', { on: 4, wait: '@no' }) + t.note(916, 426, "No payment 'PAY-0042'", { on: 4, wait: '@no' }) + t.note(916, 454, 'for this user.', { on: 4, wait: '@no' });
    s += t.tag(640, 510, 'Check both on every call', { on: 6, now: ['6@every'], wait: '@check' });
    return { s: s };
  };

  // step 19: the results
  S[19] = function () {
    var s = '', G = { x: 288, y: 352, f: .98 }, X = 520, W = 664, r = [['One server', 'the library builds the text', 2, '@server', GREEN], ['The user', 'from the launcher or the token', 3, '@launcher', NAVY], ['Test', 'the server alone, first', 4, '@test', NAVY], ['Host', 'full paths', 5, '@full', NAVY], ['An id', 'is not a password', 6, '@id', RED]];
    s += t.hall(G, { on: 0, now: ['1@tool'] }, { counter: ['2@server'], f: { fs: 20.5, rows: ['Find', 'Read', 'Pay'] } }) + t.fig(G, 4, -38, { on: 0, now: ['1@sam'] }, SAM) + part(text(288, 566, 'One counter for every app', { a: 'middle', s: t.bold }), KP({ on: 1, wait: '@app' }));
    r.forEach(function (q, i) { s += t.ghost(X, 112 + i * 98, W, 80); });
    r.forEach(function (q, i) { var y = 112 + i * 98; s += part('<rect class="hl" x="' + (X - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="94" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="80" rx="10"/><path d="M' + X + ',' + (y + 12) + ' v56" stroke="' + q[4] + '" stroke-width="5" stroke-linecap="round"/>' + text(X + 26, y + 49, q[0], t.B) + text(X + 230, y + 49, q[1]), KP({ on: q[2], wait: q[3], now: [q[2] + q[3]] })); });
    return { s: s };
  };

  // step 20: the task
  S[20] = function () {
    var s = '', X = 500, W = 684;
    s += desk(250, 380, 2.2, { on: 0 }) + t.paper(X, 118, W, 306, 'The lab on the page', '#5E86B0', { on: 0, now: ['1@lab'] });
    s += t.plain(X + 24, 214, 'The same question: find the water bills', { on: 2, wait: '@same' }) + part(k.hi(X + 12, 282, W - 24) + k.mono(X + 24, 290, 'BILLPAY_USER=u-100'), { cls: 'code', on: 2, wait: '@user', now: [] }) + part(k.hi(X + 12, 342, W - 24) + k.mono(X + 24, 350, 'BILLPAY_USER=u-200'), { cls: 'code', on: 2, wait: '@again', now: ['2@again'] });
    s += t.tag(0, 482, 'Which bills come back?', { on: 2, now: ['2@bills'], wait: '@which' }, { left: X });
    return { s: s };
  };
})();

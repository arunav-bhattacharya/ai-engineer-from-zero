/* Steps 1 to 8: the ticket, the lamp (steps 2 to 5, one time), the real trace, the marks in the code, the trace tool */
(function () {
  var S = KIT.S, k = KIT, t = k.p1, w = k.work, C = k.tokd, L = k.when, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = '#8E4636', KP = t.KP, B = t.B, at = t.at, RED = t.RED, R = t.HALL, bold = t.bold;
  var lab = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); };
  var TR = [['invoke_agent answer', 'The full answer', '2,804 ms'], ['chat qwen3.5:4b', 'Write the question again', '2,258 ms'], ['retrieval search', 'Find the texts', '25 ms'], ['chat qwen3.5:4b', 'Write the reply', '521 ms']];

  // step 2: the ticket, the chat, the new rules, one line of the server log
  S[2] = function () {
    var s = '', PX = 88, X = 356;
    s += w.phone(PX, 106, 238, { on: 0, now: ['1@app'] }, { name: 'Support bot' }) + w.chat(PX, 106, 238, [{ me: 1, t: 'What is the late fee?', o: { on: 0, now: ['1@app'] } }, { t: ['The late fee', 'is $25.'], o: { on: 1, now: ['3@wrong'], wait: '@app' } }]);
    s += w.who('Tom', 990, 384, 2.5, { on: 0, now: [1, '2@he', '4@tom', '6@he'] }) + lab(836, 146, 'On call: repairs the live bot', { on: 2, now: ['2@call'], wait: '@call' });
    s += w.win(X, 106, 420, 190, 'Support ticket 214', 'ticket', { on: 3, now: ['3@ticket'], wait: '@ticket' }) + w.txt(X + 24, 202, 'The bot told a customer', { on: 3, wait: '@ticket' }) + w.txt(X + 24, 234, 'the wrong late fee', { on: 3, now: ['3@wrong'], wait: '@ticket' }) + w.txt(X + 24, 274, 'Status: open', { on: 3, wait: '@ticket' }, { c: 'k' });
    s += t.paper(X, 320, 420, 110, 'New rules of the company', '#8793AC', { on: 3, now: ['3@rules'], wait: '@rules' }) + t.row(X, 410, 420, [[X + 26, 'Late fee'], [X + 394, '30 dollars', bold, 'end']], { on: 3, wait: '@stand' });
    s += w.term(X, 456, 828, 106, 'Server log', { on: 4, now: ['4@server', '6@log'], wait: 0 }) + w.cmd(X + 12, 526, 804, '11:55:57  POST /chat   200 OK   2.8 s', { on: 4, now: ['4@line', '5@ok'], wait: '@line' });
    s += lab(X, 614, '200 OK: the code for a success', { on: 5, now: ['5@code'], wait: '@code' }) + part(label(0, 614, 'Which step was wrong?', null, { right: 1184 }), { on: 6, now: ['6@step'], wait: '@step' });
    return { s: s, dy: 4 };
  };

  S[3] = function () {
    var s = t.thing('FlatHall', R, 0, 0, { on: 0 }), m = at(R, -28, 48), d = at(R, -30, 66, 84);
    s += t.tom(R, 62, 10, { on: 0, now: ['1@tom', '2@he'] }, { pose: 'phone', flip: 1 }) + part(label(545, 140, 'The new flat of Tom', d, { from: [470, 160] }), { on: 2, off: 3, now: ['2@flat'], wait: '@flat' });
    s += t.paper(700, 118, 480, 196, 'Web shop', '#8793AC', { on: 1, now: ['2@shop'], wait: '@lamp' }) + t.pic('FloorLamp', 790, 300, 1.12, { on: 1, now: ['1@lamp', '2@lamp'], wait: '@lamp' }, {}, 34) + t.line(860, 232, 'Floor lamp', { on: 1, wait: '@lamp' }, bold) + t.line(860, 268, 'Ordered by Tom', { on: 2, wait: '@ordered' });
    s += t.paper(700, 350, 480, 160, 'Your parcel', '#5E9698', { on: 3, now: ['3@page', '5@word'], wait: '@web' }) + t.mark(748, 462, 'ok', { on: 3, wait: '@delivered' }) + part('<text x="780" y="475" style="font-size:38px;font-weight:650">Delivered</text>', KP({ on: 3, wait: '@delivered' }));
    s += part('<ellipse class="halo" cx="' + m[0] + '" cy="' + m[1] + '" rx="58" ry="29"/>', { on: 4, now: ['4@parcel'], wait: '@no', cls: 'plain' }) + part(label(0, 596, 'No parcel on the mat', [m[0], m[1] + 6], { left: 96, from: [m[0], 576] }), { on: 4, now: ['4@parcel'], wait: '@parcel' });
    s += part(label(0, 560, 'Where is the lamp?', null, { left: 700 }), { on: 5, now: ['5@where'], wait: '@where' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', y = 238, r = function (n, w, now) { return { on: n, now: now, wait: w }; }, x = 300, w = 680;
    s += part(k.halo(200, y, 74, 34) + draw('PackTable', 200, y, 1.5, {}) + draw('ParcelBox', 200, y - 42, 1.5, { flat: 1 }), KP({ on: 1, now: ['2@place', '4@shop'], wait: '@list' })) + part(label(200, 316, 'Shop'), { on: 1, now: ['4@shop'], wait: '@list+200' });
    s += part(arrow('M296,' + y + ' H412', [426, y], NAVY), { on: 2, cls: 'draw keep', wait: '@way' });
    s += part(k.halo(590, y + 4, 130, 58) + draw('SortBelt', 590, y, 1.18, {}), KP({ on: 2, now: ['2@place', '2@scans', '5@depot'], wait: '@each' })) + part(label(590, 336, 'Depot'), { on: 2, now: ['5@depot'], wait: '@each+200' });
    s += part(arrow('M734,' + y + ' H846', [860, y], NAVY), { on: 2, cls: 'draw keep', wait: '@way+300' });
    s += part(k.halo(980, y, 92, 42) + draw('PostVan', 980, y, 1.4, {}), KP({ on: 2, now: ['2@place', '6@driver'], wait: '@each+300' })) + t.pic('Courier', 1106, y + 44, 1.4, { on: 2, now: ['2@scans', '6@driver'], wait: '@each+300' }, { flip: 1, scan: 1 }) + part(label(1020, 336, 'Van and driver'), { on: 2, now: ['6@driver'], wait: '@each+400' });
    s += t.scans(x, 376, w, 44, { on: 1, now: ['1@list'], wait: '@list' }, [Object.assign(r(2, '@line', ['4@line']), { bare: 1 }), r(5, '@second', ['5@line']), r(6, '@last', ['6@lines']), r(6, '@last+350', ['6@lines'])]);
    // the three kinds of cells, before the first line is there
    s += [['Time', 26, '@time'], ['Place', 166, '@place'], ['What happened', 268, '@thing']].map(function (q) { return part(text(x + q[1], 479, q[0], { c: 'k' }), KP({ on: 1, off: '2@line', wait: '@list+300' })); }).join('');
    // each kind of cell lights up at its own word
    s += [['Mon 9:10', 26, 118, '@time', 'fill:#5A6884'], ['Shop', 166, 74, '@place', ''], ['Label for Lakeside', 268, 236, '@thing', bold]].map(function (q) { return part('<rect class="hl" x="' + (x + q[1] - 10) + '" y="448" width="' + q[2] + '" height="44" rx="8"/>' + text(x + q[1], 479, q[0], { s: q[4] }), KP({ on: 2, now: ['3' + q[3]], wait: '@line' })); }).join('');
    s += t.note(1004, 636, 'Example parcel', { on: 2, wait: '@line' });
    return { s: s };
  };

  S[5] = function () {
    var x = 85, w = 570, g = 62, y = 118, r = function (i, n) { return { on: 0, now: n }; }, ry = function (i) { return y + 72 + g * (i + .5); };
    var s = t.scans(x, y, w, g, { on: 0, now: ['1@lines'] }, [r(0, ['1@top', '2@line', '6@start']), r(1, ['4@depot']), r(2, ['4@driver']), r(3, ['4@driver', '6@delivered'])]);
    s += part(arrow('M676,' + ry(0) + ' V' + (ry(3) - 4), [676, ry(3) + 10], NAVY, { a: 90 }), { on: 1, off: 3, cls: 'draw keep', wait: '@top' });
    s += t.mark(x + w - 34, ry(0), 'bad', { on: 3, now: [], wait: '@before' }) + [1, 2, 3].map(function (i) { return t.mark(x + w - 34, ry(i), 'ok', { on: 4, wait: '@' + ['depot', 'driver', 'driver'][i - 1] + '+' + (i * 200) }); }).join('');
    s += part(k.halo(820, 268, 74, 34) + draw('HomeHouse', 820, 268, 1.5, { tone: 'brick' }), KP({ on: 3, now: ['3@town'], wait: '@town' })) + part(label(820, 344, 'Before: Lakeside'), { on: 3, now: ['3@before'], wait: '@town' });
    s += part(k.halo(1070, 268, 74, 34) + draw('HomeHouse', 1070, 268, 1.3, { tone: 'teal', flats: 1 }), KP({ on: 3, wait: '@before' })) + part(label(1070, 344, 'Now: Brookfield'), { on: 3, wait: '@before' });
    s += t.paper(710, 408, 470, 132, 'Account in the web shop', '#8793AC', { on: 5, now: ['5@account'], wait: '@account' }) + t.row(710, 510, 470, [[736, 'Address'], [1154, 'Lakeside', bold, 'end']], { on: 5, now: ['5@old', '6@mistake'], wait: '@old' }, 1);
    s += part(arrow('M250,600 H92 C60,600 56,580 56,540 V' + (ry(0) + 40) + ' C56,' + (ry(0) + 8) + ' 60,' + ry(0) + ' 66,' + ry(0), [78, ry(0)], RED), { on: 6, cls: 'draw keep', wait: '@mistake' }) + part(label(370, 600, 'The mistake was at the start'), { on: 6, now: ['6@mistake'], wait: '@mistake+300' });
    return { s: s };
  };

  S[6] = function () {
    var X = 85, W = 430, X2 = 660, W2 = 520, y0 = 206, g = 90, s = t.card(X, 112, W, 520, { on: 1, wait: '@answer' }) + t.card(X2, 112, W2, 520, { on: 1, wait: '@answer' }) + t.line(X + 120, 152, 'The parcel', { on: 1, wait: '@trip' }, bold) + t.line(X2 + 90, 152, 'An answer of the bot', { on: 1, wait: '@answer' }, bold);
    // sentence 1: the two trips with their stops, before the table fills
    [[X, ['Shop', 'Depot', 'Van', 'Door'], '@trip'], [X2, ['Question comes in', 'Search', 'Model call', 'Reply goes out'], '@many']].forEach(function (c) { s += c[1].map(function (q, i) { var Y = 226 + i * 92; return part((i ? '<path d="M' + (c[0] + 60) + ',' + (Y - 78) + ' v64" stroke="#A9B5CD" stroke-width="3"/>' : '') + '<circle cx="' + (c[0] + 60) + '" cy="' + Y + '" r="11" fill="' + NAVY + '"/>' + text(c[0] + 92, Y + 8, q), KP({ on: 1, off: 2, wait: c[2] + '+' + i * 220 })); }).join(''); });
    var ic = [draw('ParcelBox', X + 60, y0 + 8, 1.5, { flat: 1 }), k.paper(X + 36, y0 + g - 30, 48, 60, '', '#5E9698') + '<path d="M' + (X + 44) + ',' + (y0 + g - 10) + ' h32 m-32,12 h32 m-32,12 h22" stroke="#A7B0C2" stroke-width="3"/>', '<rect class="sheet" x="' + (X + 32) + '" y="' + (y0 + 2 * g - 14) + '" width="56" height="28" rx="6"/><path d="M' + (X + 42) + ',' + (y0 + 2 * g) + ' h36" stroke="#5E9698" stroke-width="4" stroke-linecap="round"/>', '<path d="' + [0, 6, 10, 18, 22, 30, 34, 42].map(function (d) { return 'M' + (X + 39 + d) + ',' + (y0 + 3 * g - 18) + ' v36'; }).join(' ') + '" stroke="#2C4273" stroke-width="3"/>', t.badge(X + 60, y0 + 4 * g, 'ok')];
    var rows = [['One parcel', 'One question', '', 2, '@parcel', '@question', 'chat'], ['The list of scans', 'Trace', 'all steps of one question', 3, '@list', '@trace', 'trace'], ['One scan', 'Span', 'one step, start to end', 4, '@line', '@span', 0], ['Parcel number', 'Trace id', 'the same on each line', 5, '@number', '@id', 0], ['Delivered', '200 OK', 'only: it went out', 6, '@delivered', '@ok', 'serve']];
    rows.forEach(function (q, i) {
      var y = y0 + i * g, n = q[3];
      s += part('<rect class="hl" x="' + (X + 108) + '" y="' + (y - 24) + '" width="' + (W - 122) + '" height="48" rx="8"/>' + ic[i] + text(X + 120, y + 8, q[0]), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 + 78) + '" y="' + (y - 24) + '" width="' + (W2 - 92) + '" height="48" rx="8"/>' + (q[6] === 'trace' ? k.known('trace', X2 + 46, y, 36) : q[6] ? k.icon(q[6], X2 + 46, y, 1.1) : i === 2 ? '<rect x="' + (X2 + 22) + '" y="' + (y - 7) + '" width="48" height="14" rx="4" fill="#8DA3C4"/>' : '<text x="' + (X2 + 46) + '" y="' + (y + 8) + '" text-anchor="middle" style="font-weight:650">id</text>') + text(X2 + 90, y + 8, q[1], B) + (q[2] ? text(X2 + 214, y + 8, q[2]) : ''), KP({ on: n, now: [n + q[5]], wait: q[5] }));
      s += part(arrow('M' + (X + W + 12) + ',' + y + ' H' + (X2 - 28), [X2 - 14, y], NAVY), { on: n, cls: 'draw keep', wait: q[5] });
    });
    return { s: s };
  };

  S[7] = function () {
    var x = 85, w = 1095, y = 118, g = 66, ry = function (i) { return y + 118 + g * (i + .5); }, s = t.paper(x, y, w, 118 + 4 * g + 10, 'Trace cb2f341a26d9', NAVY, { on: 1, now: ['1@trace'], wait: '@trace' });
    s += [['Span', x + 30], ['What it does', 560], ['Time', 1010, 'end'], ['Status', 1150, 'end']].map(function (q) { return part(text(q[1], y + 96, q[0], { c: 'k', a: q[2] || '' }), KP({ on: 1, wait: '@trace' })); }).join('');
    var W = [[3, '@first', ['3@first']], [4, '@one', ['4@call']], [5, '@two', ['5@search']], [6, '@three', ['6@second']]];
    TR.forEach(function (q, i) {
      var d = i ? 44 : 0, Y = ry(i);
      s += part('<rect class="hl" x="' + (x + 12) + '" y="' + (Y - 28) + '" width="' + (w - 24) + '" height="56" rx="8"/>' + k.mono(x + 30 + d, Y + 8, q[0]), KP({ on: i ? 3 : 1, now: W[i][2], wait: i ? '@three' : '@computer' }));
      s += part((i ? t.elbow(x + 46, i === 1 ? ry(0) + 18 : ry(i - 1), Y, 20) : ''), KP({ on: 3, wait: '@three' }));
      s += t.line(560, Y + 8, q[1], { on: W[i][0], wait: i ? ['@writes', '@finds', '@writes'][i - 1] : '@full' }, bold) + part(text(1010, Y + 8, q[2], { a: 'end' }), KP({ on: W[i][0], wait: W[i][1] })) + part('<text x="1150" y="' + (Y + 8) + '" text-anchor="end" style="' + bold + ';fill:#4B7A55">ok</text>', KP({ on: 7, now: [], wait: '@each+' + i * 180 }));
    });
    s += t.card(85, 530, 560, 84, { on: 2, now: ['2@page'], wait: '@page' }, RED) + t.line(108, 565, 'late-fees-2025.md', { on: 2, wait: '@page' }, bold) + t.line(108, 598, 'The late fee is $25 for any payment …', { on: 2, wait: '@page' });
    s += t.note(1180, 566, 'Real run on our computer', { on: 1, wait: '@computer' }, 'end') + t.note(1180, 596, 'The old page is there on purpose', { on: 2, wait: '@purpose' }, 'end');
    return { s: s };
  };

  // step 8: the code of the bot in the editor, and one span
  S[8] = function () {
    var s = '', x = 96, W = 560, X = 740, RW = 444, F = [['"invoke_agent"', 'answer', 'question'], ['"chat"', 'rewrite', 'question'], ['"retrieval"', 'search', 'question'], ['"chat"', 'write', 'question, found']];
    s += w.ide(x, 106, W, 446, 'bot.py', { on: 0 }, 'code of the bot');
    F.forEach(function (q, i) {
      var y = 184 + i * 96;
      s += w.src(x + 12, y, W - 24, i * 3 + 1, C.p('@traced') + '(' + C.s(q[0]) + ')', { on: 2, now: i === 2 ? ['2@mark', '3@mark'] : ['2@mark'], wait: '@mark+' + i * 200 });
      s += w.src(x + 12, y + 36, W - 24, i * 3 + 2, C.k('def') + ' ' + C.f(q[1]) + '(' + q[2] + '):', { on: 1, now: i === 2 ? ['2@function', '3@function', '5@inside'] : i === 0 ? ['2@function', '5@another'] : ['2@function'], wait: L(1, '@code', 0) * 0 + i * 150 });
    });
    s += part(arrow('M672,394 H712', [724, 394], NAVY), { on: 3, cls: 'draw keep', wait: '@opens' });
    s += t.paper(X, 106, RW, 412, 'One span', NAVY, { on: 3, now: ['3@span'], wait: '@opens' });
    s += [['Name', 'retrieval search', 3, '@span'], ['Start', '11:55:57', 3, '@span+400'], ['Time', '25 ms', 4, '@time'], ['Status', 'ok', 4, '@status'], ['Result', 'late-fees-2025.md …', 4, '@result'], ['Under', 'answer', 5, '@under']].map(function (q, i) { return t.row(X, 212 + i * 54, RW, [[X + 26, q[0], 'fill:#5A6884'], [X + 130, q[1], bold]], { on: q[2], now: [q[2] + q[3].split('+')[0]], wait: q[3] }); }).join('');
    s += part(k.logo('opentelemetry', 116, 606, 34), KP({ on: 6, wait: '@open' })) + lab(146, 606, 'OpenTelemetry: the open standard for traces', { on: 6, now: ['6@standard'], wait: '@open' }) + t.note(1184, 560, 'Shortened from our test', { on: 3, wait: '@span' }, 'end');
    return { s: s };
  };

  // step 10: the way of a span into a trace tool, and the way of the trace id into the log
  S[10] = function () {
    var s = '', X = 560, W = 624, y = function (i) { return 184 + i * 48; };
    s += w.win(96, 106, 330, 256, 'Bot', 'chat', { on: 0, now: ['1@marks'] }) + ['answer', 'rewrite', 'search', 'write'].map(function (q, i) { return part('<rect class="hl" x="112" y="' + (y(i) - 22) + '" width="298" height="42" rx="8"/>' + text(130, y(i) + 7, '1 span') + text(392, y(i) + 7, q, { a: 'end', s: bold }), KP({ on: i ? 1 : 0, now: ['1@span'], wait: i ? i * 150 : 0 })); }).join('');
    s += part(arrow('M440,234 H532', [546, 234], NAVY), { on: 1, cls: 'draw keep', wait: '@send' });
    s += w.win(X, 106, W, 256, 'Trace tool: Phoenix', 'trace', { on: 1, now: ['1@tool', '2@tool', '2@page', '3@phoenix'], wait: '@send' });
    s += [['Question', X + 26], ['Time', 960, 'end'], ['Trace id', 1000]].map(function (q) { return part(text(q[1], 200, q[0], { c: 'k', a: q[2] || '' }), KP({ on: 1, wait: '@tool' })); }).join('');
    [["what's the late fee now?", '2.8 s', 'cb2f341a26d9'], ['When will it post?', '0.4 s', 'b0a099ce7a6e']].forEach(function (q, i) { s += t.row(X, 252 + i * 54, W, [[X + 26, q[0], bold], [960, q[1], '', 'end'], [1000, q[2]]], { on: 2, now: i ? [] : ['6@trace'], wait: '@keeps+' + i * 300 }); });
    s += w.card(560, 388, 286, ['On your laptop', 'localhost:6006'], { on: 3, now: ['3@laptop'], wait: '@laptop' }) + w.card(898, 388, 286, ['On a server', 'for the team'], { on: 4, now: ['4@server'], wait: '@server' }) + lab(96, 434, 'Phoenix: open source', { on: 3, now: ['3@open'], wait: '@open' });
    s += w.term(96, 512, 1088, 100, 'Log of the bot', { on: 5, now: ['5@log'], wait: 0 }) + w.cmd(108, 580, 1064, "what's the late fee now?   200 OK   2.8 s   trace_id=cb2f341a26d9", { on: 5, now: ['5@id', '6@answer'], wait: '@writes' });
    s += part(arrow('M872,506 V384', [872, 370], GREEN, { a: -90 }), { on: 6, cls: 'draw keep', wait: '@go' }) + t.note(1184, 640, 'Drawn in a simple form', { on: 1, wait: '@tool' }, 'end');
    return { s: s };
  };
})();

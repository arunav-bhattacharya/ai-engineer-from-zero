/* Steps 2 to 9: the log, the match on the radio (one time), the parts, two endpoints, the check, the events, the reader who leaves.
   Times, counts and lines are real runs of labs/w10 with qwen3.5:4b. */
(function () {
  var k = KIT, S = k.S, t = k.a6, h = k.a1, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };

  // step 2: the issue, and a log with only 200
  S[2] = function () {
    var s = '', X = 96, W = 700, R = [['10:41:02  POST /ask/stream   200', []], ['10:41:19  POST /ask/stream   200', ['4@mia', '5@request']], ['10:41:33  POST /ask/stream   200', []], ['10:41:50  POST /ask/stream   200', []]];
    s += w.issue(X, 106, W, 142, 'The chat stops in the middle of a sentence', 83, { on: 2, now: ['2@issue'], wait: '@support' }, { repo: 'bill-app / help-chat', by: 'support' }) + w.who('Max', 1010, 306, 2.2, { on: 0, now: [1, '3@max', '5@max'] });
    s += [['chat', 'App', X, '@app'], ['node', 'Server of Max', X + 206, '@server'], ['llm', 'Model', X + 512, '@model']].map(function (q, i) { var W1 = [160, 260, 180][i]; return part('<rect class="hl" x="' + (q[2] - 6) + '" y="134" width="' + (W1 + 12) + '" height="80" rx="16"/><rect class="sheet" x="' + q[2] + '" y="140" width="' + W1 + '" height="68" rx="12"/>' + (i ? k.known(q[0], q[2] + 34, 174, 34) : k.icon(q[0], q[2] + 34, 174)) + text(q[2] + 64, 182, q[1], B), KP({ on: 1, off: '2@support', now: ['1' + q[3]], wait: q[3] })) + (i ? w.ar('M' + (q[2] - 40) + ',174 H' + (q[2] - 18), [q[2] - 8, 174], { on: 1, off: '2@support', wait: q[3] }) : ''); }).join('');
    s += w.term(X, 282, W, 230, 'access.log', { on: 3, now: ['3@log'], wait: '@access' }) + R.map(function (q, i) { return w.cmd(X + 12, 360 + i * 40, W - 24, q[0], { on: 3, now: q[1], wait: L(3, '@list', 0) + i * 160 }); }).join('');
    s += w.card(840, 420, 344, ['200 means success', 'Each line looks the same'], { on: 4, now: ['4@two', '4@each'], wait: '@two' }, GREEN) + tag(1012, 552, 'Which request failed?', { on: 5, now: ['5@which'], wait: '@which' }) + w.note(X, 556, 'Example lines', { on: 3, wait: '@list' });
    return { s: s };
  };

  // the room with the radio
  var waves = function (c) { return '<g fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" transform="translate(' + (h.rad[0] - 48) + ' ' + (h.rad[1] - 24) + ')"><path d="M0,-8 q-9,12 0,24"/><path d="M-13,-15 q-15,19 0,38"/></g>'; }, Z = 780, ZW = 404;

  // step 3: two ways to follow a match
  S[3] = function () {
    var s = h.home(390, 396, 1.62, { mia: ['4@home', '4@you'], radio: ['2@radio', '4@radio'] });
    s += part(waves(NAVY), KP({ on: 2, wait: '@tells' }));
    s += h.sheet(Z, 112, ZW, 224, { on: 1, now: ['2@radio', '4@radio'], wait: '@two' }) + w.txt(Z + 24, 152, 'The radio', { on: 1, wait: '@two' }, B) + ['He has the ball ...', 'He runs ...', 'Goal!'].map(function (q, i) { return h.pill(Z + 24 + [0, 60, 120][i], 194 + i * 48, q, '#DCE5F4', { on: 2, wait: L(2, '@each', 0) + i * 350 }); }).join('');
    s += h.sheet(Z, 366, ZW, 210, { on: 1, now: ['3@newspaper', '5@newspaper'], wait: '@follow' }) + w.txt(Z + 24, 406, 'The newspaper', { on: 1, wait: '@follow' }, B) + h.pic('Newspaper', Z + 96, 492, 2.6, { on: 3, wait: '@newspaper' }) + w.txt(Z + 184, 486, 'The full report,', { on: 3, wait: '@full' }) + w.txt(Z + 184, 518, 'the next morning', { on: 3, wait: '@next' });
    s += tag(Z + 316, 146, 'In pieces', { on: 2, now: ['2@moment'], wait: '@moment' }) + tag(Z + 320, 400, 'Complete', { on: 3, now: ['3@full'], wait: '@full' });
    return { s: s };
  };

  // step 4: the radio is quiet, the reporter comes back
  S[4] = function () {
    var s = h.home(390, 396, 1.62, { mia: ['2@you'], radio: ['1@radio', '4@reporter'] });
    s += part(waves(NAVY), KP({ on: 0, off: '1@quiet' })) + part(k.xmark(h.rad[0] - 62, h.rad[1] - 20), KP({ on: 1, off: '4@reporter', wait: '@quiet' })) + part(waves(RED), KP({ on: 4, wait: '@says' }));
    s += h.sheet(Z, 112, ZW, 214, { on: 0, now: ['1@match', '3@words'] }) + w.txt(Z + 24, 152, 'What you heard', { on: 0 }, B) + h.pill(Z + 24, 194, 'He has the ball ...', '#DCE5F4', { on: 0, now: ['3@words'] }) + h.pill(Z + 84, 242, 'He runs ...', '#DCE5F4', { on: 0, now: ['3@words'] }) + part('<rect x="' + (Z + 144) + '" y="270" width="120" height="38" rx="9" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 6"/>', KP({ on: 1, wait: '@quiet' })) + tag(Z + 328, 289, 'A pause?', { on: 2, now: ['2@pause'], wait: '@pause' });
    s += h.sheet(Z, 356, ZW, 236, { on: 4, now: ['4@reporter', '5@know'], wait: '@good' }) + h.fig(h.REP, Z + 70, 554, 1.7, { on: 4, now: ['4@reporter'], wait: '@reporter' }, {}) + h.pic('MicStand', Z + 122, 566, 1.4, { on: 4, wait: '@reporter' }, {}) + part(k.msg(Z + 172, 384, ['We lost the line', 'to the stadium.'], { fill: '#F4E2DD' }).s, KP({ on: 4, wait: '@says' })) + tag(Z + 264, 536, 'Something is missing', { on: 5, now: ['5@missing'], wait: '@missing' });
    return { s: s };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The radio', 'Stream', 'an answer in pieces', 1, '@radio', '@stream', '#D8E3F5'], ['The newspaper', 'Full answer', 'sent when all of it is there', 2, '@newspaper', '@complete', '#F0E6D6'], ['The line to the stadium', 'Connection', 'from your server to the model', 3, '@line', '@connection', '#E3E9F3'], ['A quiet radio', 'No end', 'the stream stops, with no word', 4, '@quiet', '@stops', '#F4E2DD'], ['The reporter comes back', 'Error event', 'a message inside the stream', 5, '@reporter', '@error', '#DDEBDD']], 'The match', 'The chat') }; };

  // step 6: one bot, two rails. Pieces on the first one, one large block on the second one
  S[6] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: -8 }, BOT = A({ x: 1068, y: 330, z: 0 }, T), R1 = A({ x: 590, y: 262, z: 0 }, T), R2 = A({ x: 590, y: 462, z: 0 }, T), IN = function (R, x, y) { return v.on(R, { x: x, y: y, z: 0 }); }, PC = ['Auto', 'Pay', 'runs', '...'], px = [-190, -80, 30, 140];
    s += v.scene(v.shade('b6s', 1000, 46, .12) + D.blk('b6r1', 660, 20, 90, D.PALE, '', 10) + D.blk('b6r2', 660, 20, 90, D.PALE, '', 10) + v.solid('b6b', 'Help bot', 210, 150, 'violet', { d: 74, fs: 29, r: 22, sub: 'one bot' }) + PC.map(function (q, i) { return v.solid('b6p' + i, q, 96, 58, 'blue', { d: 40, fs: 25, r: 14 }); }).join('') + v.solid('b6j', '{ "answer": "AutoPay runs ..." }', 420, 76, 'sand', { d: 46, fs: 25, r: 16 }), { on: 0 }, 'b6', [2600, '50% 42%']);
    s += w.chip(266, 132, 250, 'POST /ask/stream', { on: 1, now: ['1@endpoints', '2@stream'], wait: '@endpoints' }) + w.chip(266, 372, 170, 'POST /ask', { on: 1, now: ['1@endpoints', '4@second'], wait: L(1, '@endpoints', 0) + 400 });
    s += h.fig(h.MIA, 160, 292, 1.6, { on: 2, now: ['2@person'], wait: '@person' }, { flip: 1 }, 'Mia') + part(k.known('source', 160, 436, 60) + label(160, 494, 'A program'), { on: 5, now: ['5@programs'], wait: '@programs' });
    s += w.card(96, 548, 520, ['First word: 57 ms', 'For a person who reads'], { on: 3, now: ['3@first', '3@milliseconds'], wait: '@fifty' }, GREEN) + w.card(664, 548, 520, ['Full answer: 2.1 s', 'For a program'], { on: 5, now: ['5@seconds', '5@programs'], wait: '@two' });
    tr.b6s = { 0: AT({ x: 640, y: 506, z: -100 }) }; tr.b6b = { 0: AT(BOT) }; tr.b6r1 = { 0: H0, 1: function () { return v.slide(IN(R1, 0, 40), L(1, '@endpoints', 0), 640, 300); } }; tr.b6r2 = { 0: H0, 1: function () { return v.slide(IN(R2, 0, 48), L(1, '@endpoints', 0) + 400, 640, 300); } };
    PC.forEach(function (q, i) { var e = IN(R1, px[i], 0), f = IN(R1, 290, 0); tr['b6p' + i] = { 0: H0, 2: function () { var a = L(2, '@stream', 0) + i * 420; return [[0, A(f, { o: 0 })], [a, A(f, { o: 0 })], [a + 80, f, v.IO], [a + 900, e]]; } }; });
    tr.b6j = { 0: H0, 4: function () { var a = L(4, '@sends', 0), f = IN(R2, 170, 0), e = IN(R2, -70, 0); return [[0, A(f, { o: 0 })], [a, A(f, { o: 0 })], [a + 80, f, v.IO], [a + 900, e]]; } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 7: curl, and two questions that stop at the check
  S[7] = function () {
    k.dir = 'bill-app';
    // -i prints the first line with the code, --json sends the question as JSON; with -d alone this server says 422 to each question
    var NO = 'HTTP/1.1 <tspan fill="#FFA39A">422 Unprocessable Content</tspan>', s = '', X = 96, W = 760, R = [['$ curl -i localhost:8000/ask \\', 2, 0, [], 0, 178], ['    --json \'{"question": ""}\'', 2, 0, [], 0, 210], [NO, 3, '@code', ['3@four'], 1, 242], ['$ curl -i localhost:8000/ask \\', 4, '@question', [], 0, 280], ['    --json \'{"question": "xxx..."}\'', 4, '@question', [], 0, 312], [NO, 4, '@code', ['4@same'], 1, 344], ['$ curl localhost:8000/ask \\', 6, 0, [], 0, 382], ['    --json \'{"question": "When does AutoPay run?"}\'', 6, 0, [], 0, 414], ['{"answer": "...", "request_id": "decaab436154"}', 6, '@id', ['6@id'], 0, 446]];
    s += w.term(X, 106, W, 366, 'Terminal of Max', { on: 2, now: ['2@terminal'], wait: '@terminal' }) + R.map(function (q, i) { return i < 2 ? w.typ('ty7' + i, X + 12, q[5], W - 24, q[0], { on: 2, now: [], wait: i ? L(2, '@curl', 0) + 28 * 44 : '@terminal' }, L(2, '@curl', 0) + i * 28 * 44, 44) : w.cmd(X + 12, q[5], W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.who('Max', 1030, 300, 2.1, { on: 0, now: ['2@max'] });
    s += w.ide(X, 488, W, 122, 'app.py', { on: 1, now: ['1@server'], wait: '@server' }) + w.src(X + 12, 562, W - 24, 1, 'question: str = ' + C.f('Field') + '(min_length=1, max_length=2000)', { on: 1, now: ['3@empty', '4@two'], wait: '@looks' });
    s += w.card(890, 396, 294, ['The model', 'does not run'], { on: 5, now: ['5@nothing', '5@never'], wait: '@nothing' }, GREEN) + w.card(890, 502, 294, ['Request ID', 'You need it later'], { on: 6, now: ['6@id', '6@need'], wait: '@id' }) + w.note(X, 640, 'The long question and the answer are shortened', { on: 4, wait: '@question' });
    return k.typed({ s: s }, 6);
  };

  // step 8: one response is a row of blocks
  S[8] = function () {
    k.dir = 'bill-app';
    var s = '', tr = {}, T = { rx: -12, ry: -8 }, E = [['start', 'violet', 130, 184, 3, '@start'], ['"Auto"', 'sky', 118, 340, 4, '@pieces'], ['"Pay"', 'sky', 118, 474, 4, '@pieces'], ['" runs"', 'sky', 118, 608, 4, '@pieces'], ['20 more', 'sky', 270, 818, 4, '@twenty'], ['done', 'mint', 130, 1048, 5, '@done']], RL = A({ x: 626, y: 254, z: 0 }, T), IN = function (x) { return v.on(RL, { x: x - 626, y: -42, z: 0 }); };
    s += v.scene(v.shade('c8s', 1000, 46, .12) + D.blk('c8r', 1040, 20, 96, D.PALE, '', 10) + E.map(function (q, i) { return v.solid('c8e' + i, q[0], q[2], 64, q[1], { d: 44, fs: 25, r: 15 }); }).join(''), { on: 0 }, 'c8', [2600, '50% 32%']);
    s += tag(300, 120, 'One HTTP response, it stays open', { on: 2, now: ['2@response', '2@open'], wait: '@response' }) + tagR(1184, 120, 'Each block is one event', { on: 2, now: ['2@event'], wait: '@event' });
    s += w.term(96, 326, 590, 302, 'Terminal', { on: 3, now: ['3@event'], wait: 0 }) + [['$ curl -N localhost:8000/ask/stream \\', 3, 0, [], 398], ['    --json \'{"question": "When ..."}\'', 3, 0, [], 430], ['event: start', 3, '@start', ['3@start'], 466], ['data: {"request_id": "decaab436154"}', 3, '@id', ['3@id'], 498], ['event: token', 4, '@pieces', ['4@pieces'], 534], ['data: "Auto"', 4, '@pieces', [], 566], ['event: done', 5, '@done', ['5@done'], 602]].map(function (q) { return w.cmd(108, q[4], 566, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += w.win(706, 326, 478, 262, 'Browser: Network, EventStream', 'web', { on: 6, now: ['6@network'], wait: '@browser' }) + [['start', '{"request_id": "deca..."}'], ['token', '"Auto"'], ['token', '"Pay"'], ['done', '[DONE]']].map(function (q, i) { return part(k.mono(728, 420 + i * 46, q[0]) + k.mono(816, 420 + i * 46, q[1]) + (i ? '<path d="M728,' + (392 + i * 46) + ' H1162" stroke="#E3E7EF" stroke-width="1.6"/>' : ''), { on: 6, now: [], wait: L(6, '@network', 0) + i * 160, cls: 'code keep' }); }).join('');
    s += tag(945, 622, 'Server-sent events', { on: 6, now: ['6@events'], wait: '@format' });
    // sentence 2: the places of the messages, before the real ones come
    s += E.map(function (q, i) { return part('<rect x="' + (q[3] - q[2] / 2 + 4) + '" y="186" width="' + (q[2] - 8) + '" height="56" rx="11" fill="#EAF1FD" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="7 6"/>', KP({ on: 2, off: 3, now: [], wait: L(2, '@many', 0) + i * 130 })); }).join('');
    tr.c8s = { 0: AT({ x: 640, y: 296, z: -100 }) }; tr.c8r = { 0: H0, 1: function () { return v.slide(RL, L(1, '@stream', 0), 700, 340); } };
    E.forEach(function (q, i) { tr['c8e' + i] = { 0: H0 }; tr['c8e' + i][q[4]] = function () { return v.slide(IN(q[3]), L(q[4], q[5], 0) + (q[4] === 4 && i < 4 ? (i - 1) * 260 : 0), 620, 260); }; });
    return { s: s, go: D.play(tr, 6) };
  };

  // step 9: a closed page, and two bars of time
  S[9] = function () {
    var s = '', X = 96, W = 800;
    s += w.win(X, 106, 420, 190, 'Help chat', 'web', { on: 0, off: '1@close', now: [] }) + w.txt(X + 26, 196, 'AutoPay runs two ...', { on: 0, off: '1@close' }) + part('<rect x="' + X + '" y="106" width="420" height="190" rx="18" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="8 8"/>' + text(X + 210, 210, 'Page closed', { a: 'middle', s: w.bold }), KP({ on: 1, wait: '@close' }));
    s += part(k.known('node', 700, 176, 64) + label(700, 236, 'Server'), { on: 0, now: ['3@server'] }) + k.llm(1040, 176, .9, 'n9', { on: 0, now: ['2@model'] }, 'Model') + w.ar('M940,166 H792', [780, 166], { on: 0, off: '3@connection' }, NAVY, { a: 180 }) + w.ar('M640,176 H552', [540, 176], { on: 0, off: '1@close' }, NAVY, { a: 180 }) + part('<path d="M940,166 H890 M840,166 H784" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' + k.xmark(865, 166), KP({ on: 3, wait: '@connection' }));
    s += tag(800, 116, 'Words that nobody reads', { on: 2, off: 3, now: ['2@nobody'], wait: '@nobody' }) + tag(865, 116, 'Close it', { on: 3, now: ['3@close'], wait: '@close' });
    [['The full answer', '19.7 s, 861 events', 19.7, 4, '@twenty', '#E3A592', 372], ['The reader left after 20 events', '0.47 s', .47, 5, '@half', '#8CC5A4', 482]].forEach(function (q) { s += w.txt(X, q[6], q[0], { on: q[3], wait: q[3] === 4 ? '@long' : '@reader' }, B) + part('<rect x="' + X + '" y="' + (q[6] + 16) + '" width="' + (W * q[2] / 19.7).toFixed(0) + '" height="42" rx="9" fill="' + q[5] + '"/>', KP({ on: q[3], wait: q[4] })) + w.txt(X + W * q[2] / 19.7 + 20, q[6] + 46, q[1], { on: q[3], wait: q[4] }, B); });
    s += w.note(X, 590, 'Real run, qwen3.5:4b. The time is the time of the request in the model', { on: 4, wait: '@test' });
    return { s: s };
  };
})();

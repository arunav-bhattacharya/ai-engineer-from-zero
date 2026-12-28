/* Steps 10 to 18: the status goes first, the error event, a cut on purpose, three ends, fifteen calls, Quarkus, when, dos and don'ts, the whole picture.
   The lines, IDs and counts are real runs of the lesson. The Quarkus part comes from the docs. */
(function () {
  var k = KIT, S = k.S, t = k.a6, h = k.a1, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };

  // step 10: the 200 is on its way before the first word; the 500 comes too late
  S[10] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -9 }, RL = A({ x: 610, y: 288, z: 0 }, T), IN = function (x) { return v.on(RL, { x: x, y: -46, z: 0 }); }, PC = ['AutoPay', 'runs', 'automatically', 'at the end', 'of'], WD = [118, 78, 162, 128, 60], px = [-228, -118, 14, 171, 277], SV = A({ x: 1094, y: 250, z: 0 }, { rx: -12, ry: -22 }), OUT = IN(400), F = { x: 860, y: 436, z: 120, rx: 0, rz: 0, s: .82 }, LATE = IN(330);
    s += v.scene(v.shade('j10s', 940, 46, .13) + D.blk('j10r', 900, 20, 100, D.PALE, '', 10) + v.solid('j10a', '200', 112, 70, 'mint', { d: 46, fs: 32, r: 16 }) + PC.map(function (q, i) { return v.solid('j10p' + i, q, WD[i], 58, 'sky', { d: 42, fs: 24, r: 14 }); }).join('') + v.solid('j10e', '500', 112, 70, 'blue', { d: 46, fs: 32, r: 16 }) + v.solid('j10x', '500', 112, 70, 'clay', { d: 46, fs: 32, r: 16 }) + v.solid('j10v', k.signed('node', 'Server', 32), 170, 200, 'violet', { d: 80, fs: 28, r: 24 }), { on: 0 }, 'j10', [2600, '48% 36%']);
    s += w.txt(96, 136, 'Browser of Mia', { on: 0 }, B) + w.txt(96, 168, 'gets it from left to right', { on: 2, wait: '@starts' }, { c: 'k' }) + tag(256, 396, 'Goes out first', { on: 3, now: ['3@before'], wait: '@before' }) + tag(1072, 412, 'Connection lost', { on: 4, now: ['4@breaks'], wait: '@breaks' });
    s += w.card(96, 520, 520, ['The answer broke', 'But the log says 200'], { on: 1, off: 2, wait: '@broken' }, RED);
    s += w.card(96, 520, 520, ['Status code first', 'Then the content'], { on: 2, now: ['2@status', '2@content'], wait: '@status' }) + w.card(664, 520, 520, ['200 on a stream', 'The answer started, no more'], { on: 6, now: ['6@says', '6@started'], wait: '@says' }, RED) + tag(990, 468, 'Too late', { on: 5, now: ['5@late'], wait: '@late' });
    tr.j10s = { 0: AT({ x: 640, y: 400, z: -110 }) }; tr.j10r = { 0: AT(RL) }; tr.j10v = { 0: AT(SV) };
    var go = function (e, a) { return [[0, A(OUT, { o: 0 })], [a, A(OUT, { o: 0 })], [a + 80, OUT, v.IO], [a + 1000, e]]; };
    tr.j10a = { 0: H0, 3: function () { return go(IN(-374), L(3, '@sends', 0)); }, 6: function () { return HOP(IN(-374), L(6, '@two', 0)); } }; PC.forEach(function (q, i) { tr['j10p' + i] = { 0: H0, 4: function () { return go(IN(px[i]), Math.max(0, L(4, '@pieces', 0) - 300) + i * 300); } }; }); tr.j10e = { 0: H0 }; tr.j10x = { 0: H0 };
    var low = function () { v.move('j10e', false, H0()); v.move('j10x', false, [[0, F]]); };
    return { s: s, go: D.play(tr, 6, { 5: function (mv) { if (!mv) return low(); var a = L(5, '@five', 0), b = Math.max(a + 900, L(5, '@late', 0)), q = A(LATE, { s: 1.006 }); v.move('j10e', true, [[0, A(OUT, { o: 0 })], [a, A(OUT, { o: 0 })], [a + 80, OUT, v.IO], [a + 700, LATE], [b + 270, LATE], [b + 271, A(LATE, { s: .001 })], [b + 290, { o: 0 }]]); v.move('j10x', true, [[0, A(q, { o: 0 })], [b, A(q, { o: 0 })], [b + 250, q, v.IO], [b + 480, A(q, { y: q.y - 14, z: 60 }), v.IN], [b + 1000, F, v.OUT], [b + 1120, A(F, { y: F.y - 10 }), v.IN], [b + 1240, F]]); }, 6: low }) };
  };

  // step 11: the function that sends the events
  S[11] = function () {
    var s = '', X = 96, W = 760, K = C.k, F = C.f, Q = C.s, y = function (i) { return 180 + i * 40; }, R = [[K('try') + ':', 1, '@inside', []], ['    ' + K('async for') + ' text ' + K('in') + ' tokens(question):', 2, '@piece', ['2@piece']], ['        ' + K('yield') + ' ServerSentEvent(text, event=' + Q('"token"') + ')', 2, '@event', ['2@token']], [K('except') + ' Exception ' + K('as') + ' e:', 3, '@except', ['3@except']], ['    log.error(' + Q('"request %s failed"') + ', rid)', 4, '@writes', ['4@log']], ['    ' + K('yield') + ' ServerSentEvent(message, event=' + Q('"error"') + ')', 5, '@event', ['5@error']], ['    ' + K('return'), 5, '@error', []], [K('yield') + ' ServerSentEvent(event=' + Q('"done"') + ')', 6, '@good', ['6@done']]];
    s += w.ide(X, 106, W, 382, 'app.py', { on: 1, now: ['1@inside'], wait: '@tells' }, 'shortened') + R.map(function (q, i) { return w.src(X + 12, y(i), W - 24, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += w.who('Max', 1020, 300, 2.1, { on: 0, now: [1] });
    s += w.card(890, 392, 294, ['error', 'With the request ID'], { on: 5, now: ['5@error'], wait: '@error' }, RED) + w.card(890, 498, 294, ['done', 'Only at a good end'], { on: 6, now: ['6@only', '6@done'], wait: '@done' }, GREEN);
    s += w.card(X, 516, W, ['What Mia sees', '“The answer stopped early. Please retry.”'], { on: 5, now: ['5@answer'], wait: '@answer' });
    return { s: s };
  };

  // step 12: a cut on purpose, and the same ID in two places
  S[12] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 664, red = function (t) { return '<tspan fill="#FFA39A">' + t + '</tspan>'; };
    s += [['chat', 'Client', X, 170], ['node', 'Server', X + 262, 170], ['source', 'cut_proxy.py', X + 524, 236], ['llm', 'Model', X + 852, 170]].map(function (q, i) { return part('<rect class="hl" x="' + (q[2] - 6) + '" y="104" width="' + (q[3] + 12) + '" height="72" rx="16"/><rect class="sheet" x="' + q[2] + '" y="110" width="' + q[3] + '" height="60" rx="12"/>' + (i ? k.known(q[0], q[2] + 32, 140, 34) : k.icon(q[0], q[2] + 32, 140)) + text(q[2] + 60, 148, q[1], B), KP({ on: i === 2 ? 2 : 0, now: i === 2 ? ['2@program', '2@cuts'] : [], wait: i === 2 ? '@small' : 0 })) + (i ? w.ar('M' + (q[2] - 84) + ',140 H' + (q[2] - 22), [q[2] - 10, 140], { on: i > 1 ? 2 : 0, wait: i > 1 ? '@stands' : 0 }) : ''); }).join('') + tag(738, 206, 'Cuts after 8 pieces', { on: 2, now: ['2@eight'], wait: '@cuts' });
    s += w.term(X, 236, W, 272, 'Terminal', { on: 3, now: [], wait: 0 }) + w.cmd(X + 12, 304, W - 24, '$ curl -N -i localhost:8001/ask/stream \\', { on: 3, now: [], wait: 0 }) + w.typ('ty12', X + 12, 334, W - 24, '    --json \'{"question": "When does AutoPay run?"}\'', { on: 3, now: [], wait: 0 }, 180, 42) + [['HTTP/1.1 200 OK', 4, '@two', ['4@two'], 0], ['event: start', 4, '@start', ['4@start'], 0], ['event: token', 4, '@eight', ['4@pieces'], 0], [red('event: error'), 5, '@error', ['5@error'], 1], [red('data: {…, "request_id": "abe73532db54"}'), 5, '@id', ['5@id', '6@same'], 1]].map(function (q, i) { return w.cmd(X + 12, 366 + i * 30, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('') + w.cmd(X + 252, 426, 180, '8 times', { on: 4, now: [], wait: '@eight' });      // after the lines: the field of a line hides what was drawn before it
    s += w.term(X, 518, 1088, 94, 'Log of the server', { on: 6, now: ['6@log'], wait: '@log' }) + w.cmd(X + 12, 588, 1064, red("request abe73532db54 failed mid-stream: APIConnectionError('Connection error.')"), { on: 6, now: ['6@id', '6@reason'], wait: '@line' }, 1);
    s += w.who('Max', 880, 404, 1.7, { on: 0, now: [1, '3@he'] }) + w.card(976, 262, 208, ['Same ID', 'Found'], { on: 6, now: ['6@same'], wait: '@same' }, GREEN);
    return k.typed({ s: s }, 6);
  };

  // step 13: three ends of a stream
  S[13] = function () {
    var s = '', X = 96, W = 1088, R = [['done', '#DDEBDD', 2, '@done', 'The answer is complete', '@complete'], ['error', '#F4E2DD', 3, '@error', 'Show it, with a button: “Try again”', '@button'], ['', '', 4, '@no', 'A connection broke: also a failure', '@failure']];
    s += w.txt(X, 140, 'How does the stream end?', { on: 1, wait: '@end' }, B);
    s += R.map(function (q, i) { var y = 212 + i * 116, e = { on: q[2], now: [q[2] + q[3]], wait: q[3] }; return h.sheet(X, y - 46, W, 92, { on: 1, now: [q[2] + q[3]], wait: L(1, '@look', 0) + i * 200 }) + [['start', 24], ['AutoPay', 118], ['runs', 250], ['...', 340]].map(function (z) { return h.pill(X + z[1], y, z[0], '#E3E9F3', { on: 1, wait: L(1, '@look', 0) + i * 200 }); }).join('') + (q[0] ? h.pill(X + 412, y, q[0], q[1], e) : part('<rect x="' + (X + 412) + '" y="' + (y - 19) + '" width="100" height="38" rx="9" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 6"/>', KP(e))) + (i ? w.no : w.ok)(X + 560, y, { on: q[2], wait: q[5] }) + w.txt(X + 596, y + 8, q[4], { on: q[2], now: [], wait: q[5] }, B); }).join('');
    s += w.card(X, 532, W, ['Mia sees one of three things', 'A full answer, an error, or “the connection broke”. Never half a sentence alone'], { on: 5, now: ['5@mia', '5@half'], wait: '@mia' }, GREEN);
    return { s: s };
  };

  // step 14: five starts, three calls in each
  S[14] = function () {
    var s = '', tr = {}, T = { rx: -13, ry: -9 }, X = function (c) { return 330 + c * 128; }, Y = function (r) { return 238 + r * 84; }, at = function (c, r) { return A({ x: X(c), y: Y(r), z: 0 }, T); }, bl = '', c, r;
    for (c = 0; c < 5; c++) for (r = 0; r < 3; r++) bl += v.solid('l14_' + c + r, 'Call', 104, 58, r ? 'slate' : 'blue', { d: 42, fs: 24, r: 14 });
    s += v.scene(v.shade('l14s', 760, 46, .13) + bl, { on: 0 }, 'l14', [2600, '46% 38%']);
    s += w.txt(96, 180, 'Workflow tool', { on: 3, wait: '@workflow' }, B) + [0, 1, 2, 3, 4].map(function (i) { return w.txt(X(i), 180, 'Start ' + (i + 1), { on: i ? 4 : 3, wait: i ? L(4, '@five', 0) + i * 200 : '@starts' }, { a: 'middle' }); }).join('') + w.txt(96, 246, 'Library', { on: 2, wait: '@library' }, B) + w.txt(96, 278, '1 call, 2 retries', { on: 2, off: '6@zero', wait: '@three' }, { c: 'k' }) + w.txt(96, 278, '1 call, 0 retries', { on: 6, wait: '@zero' }, { c: 'k' }) + tag(560, 268, 'Who tries again?', { on: 1, off: 2, now: ['1@who'], wait: '@who' });
    s += k.llm(1090, 268, .95, 'm14', { on: 0, now: ['1@model', '5@model'] }, 'Busy model') + w.card(96, 476, 344, ['5 × 3 = 15 calls', 'For one question'], { on: 4, now: ['4@fifteen', '5@fifteen'], wait: '@fifteen' }, RED) + w.card(468, 476, 344, ['One retries: 5 calls', 'max_retries=0 in the library'], { on: 6, now: ['6@one', '6@five'], wait: '@zero' }, GREEN) + w.card(840, 476, 344, ['Too large?', 'It fails each time'], { on: 7, now: ['7@large'], wait: '@request' }, RED) + w.note(96, 604, 'Real count with a fake model that is always busy', { on: 5, wait: '@counted' });
    tr.l14s = { 0: H0, 2: AT({ x: 600, y: 462, z: -100 }) };
    for (c = 0; c < 5; c++) for (r = 0; r < 3; r++) (function (c, r) { var id = 'l14_' + c + r, p = at(c, r); tr[id] = { 0: H0 }; tr[id][c ? 4 : 2] = function () { return v.drop(p, c ? L(4, '@five', 0) + (c - 1) * 240 + r * 90 : L(2, '@three', 0) - 300 + r * 240, 520, 170); }; if (r) tr[id][6] = function () { var a = L(6, '@zero', 0) + c * 80 + r * 60, e = A(p, { y: p.y + 60, z: -160, s: .3 }); return [[0, p], [a, p, v.IN], [a + 520, e], [a + 560, { o: 0 }]]; }; })(c, r);
    return { s: s, go: D.play(tr, 7) };
  };

  // step 15: FastAPI and Quarkus
  S[15] = function () {
    var s = '', X = 96, W = 520, X2 = 664, K = C.k, F = C.f, Q = C.s;
    s += w.ide(X, 106, W, 214, 'app.py', { on: 0, now: ['1@fastapi'] }, 'FastAPI') + [K('except') + ' Exception:', '    ' + K('yield') + ' ServerSentEvent(', '        message, event=' + Q('"error"') + ')'].map(function (q, i) { return w.src(X + 12, 184 + i * 40, W - 24, i + 1, q, { on: 0, now: i === 1 ? ['5@item'] : [] }); }).join('');
    s += w.ide(X2, 106, W, 214, 'AskResource.kt', { on: 1, now: ['1@quarkus'], wait: '@quarkus' }, 'Quarkus') + [['bot.answer(question)', '@quarkus', 1, ['3@multi']], ['  .onFailure()', '@catch', 5, ['5@failure']], ['  .recoverWithItem(errorEvent)', '@send', 5, ['5@item']]].map(function (q, i) { return w.src(X2 + 12, 184 + i * 40, W - 24, i + 1, q[0], { on: q[2], now: q[3], wait: q[1] }); }).join('');
    s += tag(924, 352, 'From the docs, not run by us', { on: 2, now: ['2@documentation'], wait: '@run' }) + w.card(X, 392, 344, ['Multi', 'A stream of items'], { on: 3, now: ['3@multi'], wait: '@stream' }) + w.card(X + 372, 392, 344, ['ExceptionMapper', 'Does not run on a stream'], { on: 4, now: ['4@handler', '4@run'], wait: '@handler' }, RED) + w.card(X + 744, 392, 344, ['The last item', 'It has the error'], { on: 5, now: ['5@last'], wait: '@last' }, GREEN);
    s += w.card(X, 508, 1088, ['One design, two libraries', 'The error goes out inside the stream'], { on: 5, now: ['5@itself'], wait: '@itself' });
    return { s: s };
  };

  // step 16: stream or full answer
  S[16] = function () {
    var s = '', X = 96, W = 1088, X2 = 640, y = function (i) { return 196 + i * 112; }, R = [['A person, a long answer', 'A help chat', 'Stream', 'The first word comes fast', '@person', '@stream', 1], ['A program', 'It needs one value', 'One JSON object', 'Nothing is missing', '@program', '@json', 1], ['A filter reads it first', 'Card numbers in the answer', 'Full answer', 'Then show it to the user', '@filter', '@wait', 1], ['One word', 'Yes or no', 'Full answer', 'A stream is only more code', '@word', '@stream', 1]];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'Who gets the answer?', { c: 'k' }) + text(X2 + 50, 142, 'What to send', { c: 'k' }), KP({ on: 0 }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="500" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="534" height="96" rx="12"/>' + k.tick(X2 + 18, Y) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: k.dos([['End each good stream with done', 'The reader knows it is complete', 1, '@end', '@complete'], ['Request ID: stream and log', 'It connects the two', 2, '@put', '@connects'], ['Break a stream in your tests', 'It will break one day', 3, '@break', '@day']],
      [['Trust the 200 of a stream', 'It goes out before the first word', 4, '@trust', '@before'], ['Write for a closed page', 'Each word costs', 5, '@let', '@costs'], ['Retry in two layers', 'The calls multiply', 6, '@retry', '@multiply']]) };
  };

  // step 18: the way of one answer
  S[18] = function () {
    var s = '', tr = {}, T = { rx: -13, ry: 0 }, RP = { x: 640, y: 258, z: 14, rx: -13 }, E = [['Check', 'blue', 130, 190, 2, '@checks', 'or 422'], ['200', 'mint', 104, 344, 2, '@two', 'goes first'], ['start', 'violet', 118, 492, 2, '@start', 'request ID'], ['Pieces', 'sky', 280, 726, 2, '@pieces', 'one event for each'], ['done', 'mint', 112, 960, 3, '@done', 'complete'], ['error', 'clay', 112, 1102, 3, '@error', 'or failed']], P = function (x) { return { x: x, y: 208, z: 6, rx: -13 }; };
    s += v.scene(D.blk('n18r', 1088, 20, 96, D.PALE, '', 10) + E.map(function (q, i) { return v.solid('n18e' + i, q[0], q[2], 68, q[1], { d: 44, fs: 25, r: 15 }); }).join(''), { on: 0 }, 'n18', [2600, '50% 33%']);
    E.forEach(function (q) { s += w.txt(q[3], 326, q[6], { on: q[4], wait: q[5] }, { a: 'middle' }); });
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 4, wait: 0 }));
    [['Open the Network tab of a chat', 4, '@open'], ['Send a question, and look for the events', 4, '@send'], ['Your own bot: what if the model stops now?', 5, '@ask']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['What does the user see?', 'done, error, or nothing'], { on: 5, now: ['5@see'], wait: '@see' });
    tr.n18r = { 0: AT(RP) }; E.forEach(function (q, i) { tr['n18e' + i] = { 0: H0 }; tr['n18e' + i][q[4]] = function () { return v.slide(P(q[3]), L(q[4], q[5], 0), 640, 280); }; });
    return { s: s, go: D.play(tr, 5) };
  };
})();

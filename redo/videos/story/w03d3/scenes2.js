/* Steps 9 to 17: the test, the proxy, the line that drops, the check, when, dos and don'ts, the whole picture. */
(function () {
  var S = KIT.S, k = KIT, t = k.s3, w = k.work, h = k.hw, C2 = k.tokd, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, M = t.M, H = t.H;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); };
  var sheet = function (x, y, w, h) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; };

  // step 10: the test in the terminal
  S[10] = function () {
    k.dir = 'chat';
    var s = '', X = 96, W = 1088, U = W - 24, y = function (i) { return 190 + i * 38; };
    s += w.term(X, 108, W, 270, 'Terminal of Daniel', { on: 0, now: ['1@terminal'] }) + w.typ('ty10', X + 12, y(0), U, '$ curl "http://localhost:8000/chat?q=paint+the+room"', { on: 1, off: '3@option', wait: 0 }, L(1, '@terminal'), 43) + w.cmd(X + 12, y(0), U, '$ curl -N "http://localhost:8000/chat?q=paint+the+room"', { on: 3, now: ['3@option'], wait: '@option' });
    ['data: {"text": "Clear"}', 'data: {"text": " the"}', 'data: {"text": " space"}', '...'].forEach(function (q, i) { s += w.cmd(X + 12, y(i + 1), U, q, { on: 4, now: i ? [] : ['4@first'], wait: L(4, '@come') + i * 450 }); });
    s += w.who('Daniel', 150, 590, 1.15, { on: 0, now: ['1@daniel', '3@he'] }, null, 0);
    s += w.block(250, 440, 190, 70, 'curl', '#EEF2FA', '#8DA3C4', { on: 1, now: ['1@curl', '2@curl'], wait: '@curl' }, 'shell') + w.ar('M728,475 H464', [452, 475], { on: 3, wait: '@directly' }, NAVY, { a: 180 }) + w.block(740, 440, 190, 70, 'Server', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@server', '5@server'], wait: '@directly' }, 'code');
    s += t.dash(250, 536, 190, 54, '', { on: 2, wait: '@buffer' }, NAVY) + [0, 1, 2].map(function (i) { return part('<rect x="' + (264 + i * 56) + '" y="548" width="50" height="30" rx="7" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>', KP({ on: 2, wait: L(2, '@collects') + i * 200 })); }).join('') + w.txt(456, 572, 'Buffer: collects small pieces', { on: 2, now: ['2@store'], wait: '@buffer' }, B) + t.mark(250, 536, 'bad', { on: 3, wait: '@off' });
    s += w.txt(596, 456, 'One by one', { on: 4, wait: '@one' }, { a: 'middle', c: 'k' }) + w.ok(954, 475, { on: 5, wait: '@right' }) + w.txt(980, 483, 'The server is right', { on: 5, wait: '@right' }, w.G);
    s += w.block(990, 538, 194, 70, 'Browser', '#fff', NAVY, { on: 5, now: ['5@browser'], wait: '@opens' }, 'browser');
    return k.typed({ s: s + w.note(X, 636, 'Shortened output', { on: 4, wait: '@words' }) }, 5);
  };

  // step 11: two blocks, and the way of a word
  S[11] = function () {
    k.dir = 'chat';
    var s = '', cy = 420, N = { on: 3 };
    s += w.win(96, 108, 470, 216, 'Browser: chat', 'chat', { on: 0, now: ['1@browser'] }) + t.dash(120, 176, 422, 56, 'Nothing yet', { on: 0, off: '1@words' }) + part('<rect x="120" y="176" width="422" height="56" rx="9" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>' + text(331, 212, 'Block 1: 150 words', { a: 'middle' }), KP({ on: 1, now: ['2@two'], wait: '@words' })) + part('<rect x="120" y="246" width="422" height="56" rx="9" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>' + text(331, 282, 'Block 2: 150 words', { a: 'middle' }), KP({ on: 2, now: ['2@two'], wait: '@two' }));
    s += w.win(600, 108, 584, 216, 'Browser: Network tab', 'browser', { on: 1, now: [], wait: '@words' }) + w.txt(624, 200, 'After 3.3 s', { on: 1, now: ['1@three'], wait: '@words' }, B) + w.txt(1160, 200, '159 events', { on: 2, wait: '@hundred' }, { a: 'end' }) + w.txt(624, 252, 'After 6.1 s', { on: 2, wait: '@two' }, B) + w.txt(1160, 252, '142 events', { on: 2, wait: '@hundred' }, { a: 'end' }) + w.note(624, 296, 'Real run: 300 words, then one end event', { on: 2, wait: '@hundred' });
    s += k.llm(160, cy - 4, .62, 'm10', { on: 3, now: ['3@model'], wait: '@model' }, 'Model') + w.ar('M222,' + cy + ' H322', [334, cy], { on: 3, wait: '@server' }) + w.block(346, cy - 35, 180, 70, 'Server', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@server', '5@server'], wait: '@server' }, 'code') + w.ar('M536,' + cy + ' H624', [636, cy], { on: 3, wait: '@proxy' }) + w.block(648, cy - 35, 200, 70, 'Proxy: nginx', '#F6E9E3', RED, { on: 3, now: ['4@proxy', '6@proxy'], wait: '@proxy' }) + w.ar('M858,' + cy + ' H962', [974, cy], { on: 3, wait: '@browser' }) + w.block(986, cy - 35, 198, 70, 'Browser', '#fff', NAVY, { on: 3, now: ['3@browser'], wait: '@browser' }, 'browser');
    s += w.tag('First test: only this far', 436, 498, { on: 5, off: 6, now: ['5@first'], wait: '@first' });
    // the lines are from the real answer: event 4, and the first event of the second block (event 169 of 311, after 4,096 characters). The times are from the test with 300 words
    s += w.term(220, 474, 742, 166, 'Terminal: through the proxy', { on: 6, now: ['6@terminal'], wait: '@sends' }) + w.typ('ty11', 232, 544, 718, '$ curl -N "http://localhost/chat?q=paint+the+room"', { on: 6, now: [], wait: '@sends' }, L(6, '@sends') + 80, 42) + ['data: {"text": "Clear"} ...', 'data: {"text": " wash"} ...'].map(function (q, i) { return w.cmd(232, 580 + i * 36, 718, q, { on: 6, now: ['6@two'], wait: L(6, '@shows') + i * 500 }); }).join('');
    s += ['3.3 s: 159 events', '6.1 s: 142 events'].map(function (q, i) { return w.ltag(q, 974, 566 + i * 50, { on: 6, now: ['6@blocks'], wait: L(6, '@shows') + i * 500 + 200 }); }).join('');
    return k.typed({ s: s }, 6);
  };

  // step 12: the buffer of the proxy, and one line
  S[12] = function () {
    var s = '', X = 96, i, U = 118;
    // the buffer is a box of glass with a gate, as in the opening. It fills; then the gate goes up and the pieces go on
    var G = { x: 322, y: 238, rx: -13, ry: -8 }, on = function (x, yy) { return k.studio.on(G, { x: x, y: yy, z: -14 }); }, off = L(4, '@switches', 0), I = [{ k: 'g', glass: 1, w: 440, h: 148, p: G, b: 0 }];
    for (i = 0; i < 16; i++) { var gx = -182 + (i % 8) * 52, gy = -34 + Math.floor(i / 8) * 68; I.push({ k: 'e' + i, t: '', w: 44, h: 54, c: 'sky', d: 28, p: on(gx, gy), b: 2, at: L(2, '@collects', 0) + i * 130, way: [130, 232], off: [4, off + 300 + (7 - i % 8) * 70, 640, 232 + gy] }); }
    [-130, 0, 130].forEach(function (x, j) { I.push({ k: 'o' + j, t: '', w: 44, h: 54, c: 'blue', d: 28, p: on(x, 0), b: 5, at: L(5, '@first', 0) + (2 - j) * 260, way: [130, 232], hop: [[6, L(6, '@pass', 0) + (2 - j) * 160]] }); });
    I.push({ k: 't', t: '', w: 16, h: 168, c: 'clay', d: 60, p: { x: 556, y: 232, z: 10 }, b: 1, at: L(1, '@on', 0), up: 60, hop: [[3, L(3, '@wait', 0)]], off: [4, off, 556, 90] });
    var D = k.blocks('b12', I, { on: 0 }, [2600, '25% 35%']);
    s += w.txt(X, 134, 'The buffer: on', { on: 0, off: '4@switches', now: ['1@buffer'] }, B) + w.txt(X, 134, 'The buffer: off', { on: 4, wait: '@switches' }, w.G) + D.s + w.txt(X, 350, '4,000 characters: 150 events', { on: 2, off: '4@switches', now: ['2@four'], wait: '@four' }, B);
    s += w.ltag('A web page: good', X, 404, { on: 3, now: ['3@useful'], wait: '@useful' }) + w.tag('A stream: it waits', 440, 404, { on: 3, now: ['3@wait'], wait: '@stream' });
    s += w.ide(600, 108, 584, 250, 'nginx.conf', { on: 0, now: ['4@settings'] }) + w.src(612, 190, 560, 8, 'location /chat {', { on: 0 }) + w.src(612, 228, 560, 9, '    proxy_pass http://localhost:8000;', { on: 0 }) + w.src(612, 266, 560, 10, '    ' + C2.k('proxy_buffering off') + ';', { on: 4, now: ['4@line', '4@off'], wait: '@line' }, 'add') + w.src(612, 304, 560, 11, '}', { on: 0 });
    s += w.txt(X, 472, 'First word', { on: 4, wait: '@settings' }, B);
    [['Before', 3.3, 4, '@settings', 500], ['After', .1, 5, '@first', 556]].forEach(function (q) { s += w.txt(X, q[4] + 26, q[0], { on: q[2], wait: q[3] }) + part('<rect class="bar" x="200" y="' + q[4] + '" width="' + q[1] * U + '" height="38" rx="6"/>' + text(200 + q[1] * U + 14, q[4] + 27, q[1] + ' seconds', B), KP({ on: q[2], now: q[2] === 5 ? ['5@tenth'] : [], wait: q[3] })); });
    s += w.ltag('Pass each piece on at once', 760, 520, { on: 6, now: ['6@pass'], wait: '@pass' }) + w.note(X, 630, 'Real run with nginx 1.28 and a test server', { on: 4, wait: '@settings' });
    return { s: s, go: D.all(6) };
  };

  // step 13: nine steps look complete
  S[13] = function () {
    var s = t.chat(85, 108, 390, { on: 0, now: ['1@issue'] }, { on: 0 }, function (i) { return i === 9 ? 0 : { on: 0, now: i === 8 ? ['2@nine', '3@nine'] : [] }; });
    s += t.dash(98, 562, 364, 38, '', { on: 4, wait: '@tenth' }, RED);
    s += w.ltag('What if the line drops?', 540, 150, { on: 1, now: ['1@drops'], wait: '@what' }) + w.ltag('The test closes the line after step 9', 540, 220, { on: 2, now: ['2@closes'], wait: '@closes' }) + w.ltag('It looks complete', 540, 290, { on: 3, now: ['3@complete'], wait: '@complete' });
    s += part(sheet(540, 340, 644, 132) + '<path d="M540,352 v108" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' + text(566, 380, '10. Ventilate and settle', B), KP({ on: 4, now: ['4@tenth', '5@open'], wait: '@tenth' })) + part(text(566, 418, 'Open the windows for 24 to 48 hours'), KP({ on: 5, wait: '@open' })) + part(text(566, 452, 'before the baby moves in.'), KP({ on: 5, wait: '@before' })) + w.note(1166, 380, 'Real answer, shortened', { on: 5, wait: '@open' }, 'end');
    s += w.who('cu17', 594, 604, 1.0, { on: 6, now: ['6@customer'], wait: 0 }, { pose: 'phone' }, 0) + w.txt(668, 560, 'The customer', { on: 6, wait: 0 }, B) + w.txt(668, 594, 'sees no error', { on: 6, now: ['6@nothing'], wait: '@nothing' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', y = 172, i, XB = 980, tb = function (x, ttl, on, w, rows, now) { return t.paper(x, 300, 540, 196, ttl, '#8793AC', { on: on, wait: w }) + rows.map(function (r, j) { var yy = 398 + j * 54; return part(k.hi(x + 12, yy, 516) + text(x + 28, yy + 8, r[0]) + '<text class="mono" text-anchor="end" x="' + (x + 512) + '" y="' + (yy + 8) + '">' + r[1] + '</text>', KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join(''); };
    s += part(sheet(85, y - 48, 200, 96) + text(185, y - 6, 'Status', { a: 'middle' }) + '<text x="185" y="' + (y + 30) + '" text-anchor="middle" style="font-size:30px;font-weight:650;fill:#4F7A59">200</text>', KP({ on: 0, now: ['1@status', '2@hundred', '3@status'] })) + part(label(185, 250, 'All is well'), { on: 2, now: ['2@well'], off: 3, wait: '@well' }) + w.ltag('Can it show the break?', 320, 178, { on: 1, off: 3, now: ['1@break'], wait: '@show' });
    s += part('<path class="wire" pathLength="1" d="M296,' + y + ' H978" stroke="#8793AC" stroke-width="2.4"/>', { on: 3, cls: 'draw keep', wait: '@stream' });
    s += t.note(330, y + 56, 'The steps of the answer', { on: 3, wait: '@word' });
    s += part(label(XB, 250, 'The break'), { on: 4, now: ['4@after'], wait: '@after' });
    s += tb(85, 'Test 1: the server sends an error', 4, 100, [['Error', 'overloaded_error', 4, '@error'], ['Status', '200', 4, '@hundred']]);
    s += tb(655, 'Test 2: the line closes', 5, 100, [['Error', 'none', 5, '@no'], ['Last two events', 'missing', 6, '@last']]);
    s += part(label(0, 540, 'Status 200, but broken', null, { left: 85 }), { on: 4, now: ['4@still'], wait: '@still' }) + part(label(0, 540, 'Looks like a normal end', null, { left: 655 }), { on: 6, now: ['6@complete'], wait: '@complete' });
    s += t.note(85, 606, 'Real runs. We broke both streams with a small test program.', { on: 4, wait: '@test' });
    // the pieces come on the line, then the gate falls, and the last two events never come
    var I = []; for (i = 0; i < 9; i++) I.push({ k: i, t: i + 1, w: 54, h: 54, c: 'sky', d: 36, p: { x: 357 + i * 70, y: y }, b: 3, at: L(3, '@first', 0) + i * 190, way: 'side', dx: -90 });
    I.push({ k: 'g', t: '', w: 16, h: 100, c: 'clay', d: 56, p: { x: XB, y: y }, b: 4, at: L(4, '@after', -300), up: 90, hop: [[5, L(5, '@closed', 0)]] }, { k: 'r', t: 'Reason', w: 86, h: 54, c: 'clay', fs: 20, d: 36, p: { x: 1050, y: y + 6 }, b: 6, at: L(6, '@last', 0), up: 70 }, { k: 'e', t: 'End', w: 74, h: 54, c: 'clay', fs: 20, d: 36, p: { x: 1142, y: y + 6 }, b: 6, at: L(6, '@last', 0) + 240, up: 70 });
    var D = k.blocks('l14', I, { on: 0 }, [2600, '55% 25%']);
    return { s: s + D.s, go: D.all(6) };
  };

  // step 15: the check in code
  S[15] = function () {
    var s = '', K = C2.k, Z = C2.s, F = C2.f, X = 96, W = 640, U = W - 24, y = function (i) { return 188 + i * 37; }, R = 766;
    s += w.ide(X, 108, W, 500, 'chat.py', { on: 0, now: ['1@code'] }, 'Python');
    [[K('for') + ' e ' + K('in') + ' events:', 0, []], ['    ' + K('if') + ' e.type == ' + Z('"content_block_delta"') + ':', 2, ['2@shows'], '@shows'], ['        ' + F('show') + '(e.delta.text)', 2, ['2@shows'], '@shows'], ['    ' + K('elif') + ' e.type == ' + Z('"message_delta"') + ':', 2, ['2@reason'], '@remembers'], ['        reason = e.delta.stop_reason', 2, ['2@reason'], '@remembers'], ['    ' + K('elif') + ' e.type == ' + Z('"message_stop"') + ':', 2, ['2@mark'], '@end'], ['        ended = ' + K('True'), 2, ['2@mark'], '@end'],
     [K('if') + ' ended ' + K('and') + ' reason == ' + Z('"end_turn"') + ':', 3, ['3@end', '3@reason'], '@did'], ['    ' + F('save') + '(answer)', 3, ['3@saves'], '@saves'], [K('else') + ':', 4, [], '@not'], ['    ' + F('mark') + '(' + Z('"not complete"') + ')', 4, ['4@marks'], '@marks']].forEach(function (l, i) { s += w.src(X + 12, y(i), U, i + 1, l[0], { on: l[1], now: l[2], wait: l[3] || 0 }); });
    s += t.dash(R, 116, 190, 50, 'That is all', { on: 0, now: ['1@that'] }, NAVY) + w.ltag('The end mark', R + 212, 142, { on: 1, now: ['1@words'], wait: '@that' });
    s += w.txt(R, 226, 'Three real runs', { on: 5, wait: 0 }, B);
    [['The full stream', 'saved', 'ok', 0], ['An error came', 'not complete', 'bad', '@both'], ['The line closed', 'not complete', 'bad', '@broken']].forEach(function (q, i) { var yy = 272 + i * 58; s += part('<rect class="hl" x="' + R + '" y="' + (yy - 26) + '" width="418" height="50" rx="9"/>' + t.badge(R + 26, yy, q[2]) + text(R + 54, yy + 8, q[0]) + text(R + 406, yy + 8, q[1], { a: 'end', s: t.bold }), KP({ on: 5, now: i ? ['5' + q[3]] : [], wait: q[3] })); });
    s += w.win(R, 448, 418, 160, 'Paint shop: chat', 'chat', { on: 4, now: ['4@screen'], wait: '@screen' }) + w.txt(R + 24, 546, 'This answer is not complete.', { on: 4, now: [], wait: '@answer' }, w.BAD) + part('<rect class="hl" x="' + (R + 18) + '" y="558" width="150" height="42" rx="9"/><rect x="' + (R + 24) + '" y="562" width="138" height="36" rx="8" fill="' + NAVY + '"/><text x="' + (R + 93) + '" y="587" text-anchor="middle" style="fill:#fff;font-weight:650">Ask again</text>', KP({ on: 6, now: ['6@again'], wait: '@ask' })) + w.txt(R + 180, 588, 'From the first word', { on: 6, now: [], wait: '@first' }, { c: 'k' });
    return { s: s + w.note(X, 636, 'Short form of the program that we ran', { on: 1, wait: 0 }) };
  };

  // step 16: who reads the answer
  S[16] = function () {
    return { s: h.ask3([['Does a person wait?', 'A chat, a coding assistant', 'Yes', 'Use a stream', 'The person reads at once', 2, 3, '@screen', '@stream', '@chat'], ['Does a program read it?', 'For example as JSON', 'Yes', 'Wait for the end', 'Half of a file has no use', 4, 5, '@json', '@wait', '@half', 'Also ask'], ['Does the model think first?', 'It writes thoughts, then the answer', 'Yes', 'A stream is not enough', 'First word: after a minute', 6, 7, '@thoughts', '@stream', '@first']], '@call') + w.ltag('Show that the model works', 752, 612, { on: 8, now: ['8@show'], wait: '@show' }) };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: h.dos([['Test each part alone', 'Server, then proxy, then browser', 2, '@test', '@server'], ['Check the end mark first', 'Then save the answer', 3, '@check', '@save'], ['Log two times', 'The first word, the last word', 4, '@write', '@first'], ['Stop when the page closes', 'Or you pay for unread words', 5, '@stop', '@pay']],
      [['Trust the status', 'It comes before the text', 6, '@trust', '@before'], ['Start again without a mark', 'The new answer can differ', 7, '@start', '@new'], ['Use half of a JSON text', 'Wait for the last piece', 8, '@half', '@wait'], ['Promise a shorter time', 'Only the first word is earlier', 9, '@promise', '@only']]), dy: 4 };
  };

  // step 18: the whole picture, and your turn
  S[18] = function () {
    var s = '', cy = 230;
    s += k.llm(160, cy - 6, .8, 'm17', { on: 0, now: ['1@model'] }, 'Model') + w.block(340, cy - 35, 180, 70, 'Server', '#DCE5F4', '#8DA3C4', { on: 0, now: ['2@program'] }, 'code') + w.block(640, cy - 35, 200, 70, 'Proxy: nginx', '#EEF2FA', '#8DA3C4', { on: 0, now: ['2@program'] }) + w.block(960, cy - 35, 224, 70, 'Browser', '#fff', NAVY, { on: 0 }, 'browser');
    s += w.ar('M236,' + cy + ' H316', [328, cy], { on: 1, wait: '@stream' }) + w.ar('M530,' + cy + ' H616', [628, cy], { on: 1, wait: '@sends' }) + w.ar('M850,' + cy + ' H936', [948, cy], { on: 1, wait: '@each' });
    s += w.tag('No program holds the pieces', 590, 330, { on: 2, now: ['2@hold'], wait: '@hold' }) + w.tag('End mark: complete', 1056, 330, { on: 3, now: ['3@mark'], wait: '@mark' });
    s += w.paper(96, 420, 1088, 196, 'Your turn, in your browser', NAVY, { on: 4, wait: 0 });
    [['Open the Network tab', 'of a chat app', 4, '@network'], ['Send a long question', 'Look at the events', 5, '@send'], ['Network off', 'Does the app say it?', 6, '@switch']].forEach(function (q, i) { var x = 124 + i * 362; s += h.num(x + 14, 526, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, 534, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, 572, q[1], { on: q[2], wait: q[3] }, { c: 'k' }); });
    var I = []; [[240, '@pieces'], [538, '@sends'], [858, '@each']].forEach(function (e, a) { [0, 1, 2].forEach(function (j) { I.push({ k: a + '' + j, t: '', w: 23, h: 25, r: 7, c: 'sky', d: 16, p: { x: e[0] + 12 + j * 32, y: cy - 34 }, b: 1, at: L(1, e[1], 0) + (2 - j) * 170, way: 'side', dx: -70, hop: [[2, L(2, '@hold', 0) + a * 330 + (2 - j) * 90], [3, L(3, '@end', 0) + a * 200 + (2 - j) * 60]] }); }); });
    var D = k.blocks('w18', I, { on: 0 }, [2600, '50% 28%']);
    return { s: s + D.s, go: D.all(6) };
  };
})();

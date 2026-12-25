/* Steps 11 to 19: try again, the fake client, the two streams, the key. */
(function () {
  var k = KIT, S = k.S, t = k.h, C = t.C, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, part = k.part, KP = t.KP, VI = k.CAST.Victor, BAD = { s: 'font-weight:650;fill:#8C3B2B' };

  S[11] = function () {
    var s = '', X = 96, V = 1088;
    s += t.paper(X, 104, V, 230, 'The server is busy', C.teal, { on: 0, now: ['1@server', '2@busy'] }) + t.nd(120, 200, 'summary', { on: 0, now: ['1@summary'] }, NAVY, 160);
    s += t.ar('M292,231 H330', [342, 231], { on: 1, wait: '@sends' }) + t.nd(354, 200, '503: busy', { on: 2, now: ['2@busy'], wait: '@busy' }, C.red, 180) + t.ar('M546,231 H668', [680, 231], { on: 2, wait: '@waits' }) + t.txt(610, 214, 'wait', { on: 2, now: ['2@waits'], wait: '@waits' }, { a: 'middle', s: 'font-weight:650' }) + t.txt(610, 266, '0.2 s', { on: 2, wait: '@moment' }, { a: 'middle' }) + t.nd(692, 200, 'try again', { on: 2, now: ['2@tries'], wait: '@tries' }, NAVY, 180) + t.ar('M884,231 H948', [960, 231], { on: 2, wait: '@again' }) + t.nd(972, 200, '201: saved', { on: 2, now: ['2@again'], wait: '@again' }, GREEN, 188);
    s += t.paper(X, 376, V, 190, 'The request is wrong', C.red, { on: 3, now: ['3@request'], wait: 0 }) + t.nd(120, 470, 'summary', { on: 3 }, NAVY, 160) + t.ar('M292,501 H330', [342, 501], { on: 3, wait: '@request' }) + t.nd(354, 470, '400: wrong', { on: 3, now: ['3@wrong'], wait: '@wrong' }, C.red, 180) + t.ar('M546,501 H668', [680, 501], { on: 3, wait: '@fails' }) + t.nd(692, 470, 'stop', { on: 3, now: ['3@once'], wait: '@fails' }, C.grey, 180) + t.txt(900, 510, 'a second try cannot help', { on: 3, now: ['3@second'], wait: '@second' }, B);
    return { s: s };
  };

  S[12] = function () {
    var s = '';
    s += t.code(96, 104, 520, 'The client is made inside', [['def post_summary(url, ...):', 0], ['    client = httpx.Client()', 0, ['2@create', '2@client']], ['    client.post(url, ...)', 0]], { on: 0, now: ['1@server'] }, 44) + t.srow(96, 362, 520, 'bad', 'Each test needs a real server', { on: 2, now: ['2@inside'], wait: '@not' });
    s += t.code(664, 104, 520, 'The client is a parameter', [['def post_summary(client, ...):', 3, ['3@parameter'], '@passes'], ['', 3, [], '@passes'], ['    client.post(url, ...)', 3, [], '@passes']], { on: 3, now: ['3@passes'], wait: '@passes' }, 44) + t.srow(664, 362, 520, 'ok', 'You choose the client', { on: 3, now: ['3@parameter'], wait: '@parameter' });
    s += t.paper(96, 412, 1088, 196, 'In the test', NAVY, { on: 4, now: ['4@test'], wait: 0 }) + t.nd(120, 496, 'The test', { on: 4, now: ['4@test'], wait: 0 }, C.teal, 160) + t.ar('M292,527 H346', [358, 527], { on: 4, wait: '@passes' }) + t.nd(370, 496, 'Fake client', { on: 4, now: ['4@fake'], wait: '@fake' }, C.plum, 190) + t.ar('M572,527 H626', [638, 527], { on: 4, wait: '@answers' }) + t.card(652, 480, 250, ['A small function', 'gives the answer'], { on: 4, now: ['4@function'], wait: '@answers' }, C.olive) + t.card(926, 480, 234, ['Quarkus', 'a mock client'], { on: 5, now: ['5@quarkus', '5@mock'], wait: '@quarkus' }, C.grey);
    return { s: s };
  };

  S[13] = function () {
    var s = '';
    s += t.paper(96, 104, 520, 240, 'In the real tool', C.teal, { on: 0, now: [] }) + t.mono(120, 210, 'sleep = time.sleep', { on: 1, now: ['1@function'], wait: '@function' }) + t.srow(96, 280, 520, C.teal, 'It waits 0.2 s, then 0.4 s', { on: 1, now: ['1@waits'], wait: '@waits' });
    s += t.paper(664, 104, 520, 240, 'In the test', NAVY, { on: 0, now: ['2@test'] }) + t.mono(688, 210, 'sleep = waits.append', { on: 2, now: ['2@test'], wait: '@test' }) + t.mono(688, 262, 'waits == [0.2, 0.4]', { on: 2, now: ['2@times'], wait: '@times' }) + t.srow(664, 314, 520, 'ok', 'It only writes the times down', { on: 2, now: ['2@wait'], wait: '@not' });
    s += t.card(96, 410, 330, ['Pass the client in', 'as a parameter'], { on: 3, now: ['3@client'], wait: '@pass' }, NAVY) + t.ar('M438,458 H470', [482, 458], { on: 3, wait: '@tests' }) + t.card(496, 410, 330, ['Your tests', 'never touch the network'], { on: 3, now: ['3@tests'], wait: '@tests' }, GREEN) + t.win(856, 400, 328, 190, 'Terminal', 'code', { on: 3, now: ['3@never'], wait: '@tests' }) + t.mono(880, 516, '4 passed', { on: 3, wait: '@network' });
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 96, V = 600;
    s += t.win(X, 104, V, 360, 'Terminal', 'code', { on: 0, now: ['1@text', '4@screen'] });
    s += t.mono(X + 24, 206, 'skipped row 9: bad amount', { on: 3, now: ['3@problems', '6@problem'], wait: '@skipped' }, { s: 'fill:#8C3B2B' }) + ['{', '  "valid": 8,', '  "settled_total": "1777.45"', '}'].map(function (q, i) { return t.mono(X + 24, 262 + i * 42, q, { on: 2, now: ['2@report', '5@json'], wait: '@report' }); }).join('');
    s += t.tag('Problems', 610, 200, { on: 3, now: ['3@problems'], wait: '@problems' }) + t.tag('Report', 620, 320, { on: 2, now: ['2@report'], wait: '@report' });
    s += t.ar('M708,284 H762', [774, 284], { on: 5, wait: '@another' }) + t.paper(788, 104, 396, 360, 'Another program', C.plum, { on: 5, now: ['5@program'], wait: '@another' }) + t.txt(812, 206, 'It wants only JSON.', { on: 5, wait: '@program' }) + t.srow(788, 280, 396, 'bad', 'First line: skipped ...', { on: 6, now: ['6@first'], wait: '@comes' }) + t.srow(788, 340, 396, 'bad', 'It cannot read the text', { on: 6, now: ['6@read'], wait: '@cannot' }) + t.srow(788, 400, 396, 'bad', 'It stops', { on: 6, now: ['6@stops'], wait: '@stops' });
    s += t.card(96, 510, 600, ['On the screen', 'both look fine together'], { on: 4, now: ['4@fine'], wait: '@screen' }, GREEN);
    return { s: s };
  };

  S[15] = function () {
    var s = '';
    s += t.person(VI, 164, 370, 2, { on: 0, now: ['1@victor'] }, { pose: 'stand' }, 'Victor') + t.nd(270, 280, 'billsum', { on: 0, now: ['1@sends', '2@program'] }, NAVY, 170);
    s += t.ar('M452,298 H480 V202 H674', [686, 202], { on: 2, wait: '@normal' }) + t.ltag('normal output', 470, 160, { on: 2, now: ['2@normal', '3@normal'], wait: '@normal' }) + t.ar('M452,326 H480 V432 H674', [686, 432], { on: 2, wait: '@errors' }, C.red) + t.ltag('error output', 470, 482, { on: 2, now: ['2@errors', '3@error'], wait: '@errors' });
    s += t.paper(700, 104, 484, 190, 'The next program', GREEN, { on: 3, now: ['3@report'], wait: 0 }) + t.mono(724, 208, '{ "valid": 8, ... }', { on: 3, now: ['3@report'], wait: '@report' }) + t.srow(700, 260, 484, 'ok', 'Only the report', { on: 3, wait: '@goes' }) + t.paper(700, 334, 484, 190, 'The screen', C.red, { on: 3, now: ['3@problems'], wait: '@problems' }) + t.mono(724, 438, 'skipped row 9: bad amount', { on: 3, now: ['3@problems'], wait: '@problems' }) + t.srow(700, 490, 484, C.red, 'Only the problems', { on: 3, wait: '@error' });
    s += t.note(96, 590, 'Java: System.out and System.err', { on: 4, wait: '@java' }) + t.card(500, 556, 684, ['Results to the normal output, problems to the error output'], { on: 5, now: ['5@results', '5@problems'], wait: '@results' }, NAVY);
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 96, V = 1088;
    s += t.person(VI, 164, 250, 1.5, { on: 0, now: ['1@victor', '5@victor'] }, { pose: 'think' }, 'Victor') + t.nd(300, 170, 'The tool', { on: 0, now: ['2@tool'] }, NAVY, 180) + t.nd(980, 170, 'The server', { on: 0, now: ['4@server'] }, C.plum, 200);
    s += t.ar('M492,188 H956', [968, 188], { on: 1, wait: '@sends' }) + t.tag('summary', 730, 146, { on: 1, now: ['1@summary'], wait: '@summary' }) + t.line(500, 218, 966, { on: 1, wait: '@breaks' }) + t.no(730, 218, { on: 1, wait: '@breaks' }) + t.txt(730, 262, 'no answer', { on: 1, now: ['1@breaks'], wait: '@breaks' }, { a: 'middle', s: 'font-weight:650;fill:#8C3B2B' });
    s += t.paper(96, 330, 520, 180, 'Case 1', C.grey, { on: 4, now: [], wait: 0 }) + t.txt(120, 430, 'The summary got lost', { on: 5, now: ['5@know'], wait: 0 }, B) + t.txt(120, 470, 'nothing is saved', { on: 5, wait: '@cannot' }) + t.paper(664, 330, 520, 180, 'Case 2', C.grey, { on: 6, now: [], wait: 0 }) + t.txt(688, 430, 'Only the answer got lost', { on: 6, now: ['6@answer'], wait: '@answer' }, B) + t.txt(688, 470, 'the summary is saved', { on: 6, now: ['6@saved'], wait: '@saved' });
    s += t.tag('Is the first one saved?', 640, 560, { on: 4, off: 7, now: [4, 5], wait: 0 }) + t.card(330, 546, 620, ['The same key with each request', 'it tells the server: this is the same work'], { on: 7, now: ['7@key', '7@same'], wait: '@key', ng: 1 }, NAVY);
    return { s: s };
  };

  S[17] = function () {
    var s = '', D = { x: 346, y: 430, f: 2.4 }, Z = 1010;
    s += t.desk(D, { on: 0 }, ['1@treasurer'], { pile: ['#8DA3C4', '#5E9698'] }) + t.tag('Treasurer', 330, 612, { on: 0, now: ['1@treasurer'] });
    s += t.obj('BankHouse', Z, 420, 1.7, { on: 2, now: ['2@office', '5@office'], wait: '@office' }, {}, 60) + t.tag('Main office', Z, 612, { on: 2, now: ['2@office', '5@office'], wait: '@office' });
    s += t.env(690, 180, '', { on: 1, off: 4, now: ['1@letter', '3@letter'], wait: '@letter' }) + t.env(690, 180, '17', { on: 4, now: ['4@number', '6@number'], wait: '@number' }) + t.ar('M750,180 H826', [838, 180], { on: 2, wait: '@goes' });
    s += t.line(610, 270, 830, { on: 2, wait: '@answer' }) + t.no(720, 270, { on: 2, wait: '@answer' }) + t.txt(720, 314, 'no answer', { on: 2, now: ['2@answer', '3@answer'], wait: '@answer' }, { a: 'middle', s: 'font-weight:650;fill:#8C3B2B' });
    s += t.env(690, 410, '17', { on: 4, now: ['4@same'], wait: '@second' }) + t.ar('M750,410 H796', [808, 410], { on: 4, wait: '@second' }) + t.txt(690, 484, 'the same number', { on: 4, now: ['4@same'], wait: '@same' }, { a: 'middle', s: 'font-weight:650' });
    s += t.srow(850, 150, 330, 'ok', 'Letter 17: kept', { on: 5, now: ['5@keeps'], wait: '@keeps' }) + t.srow(850, 200, 330, 'bad', 'Again 17: not kept', { on: 5, now: ['5@only'], wait: '@only' }) + t.tag('Number = key', 690, 560, { on: 6, now: ['6@key'], wait: '@key' });
    return { s: s };
  };

  S[18] = function () {
    var s = '';
    s += t.paper(96, 104, 300, 170, 'payments.json', C.blue, { on: 0, now: ['1@file', '3@file'] }) + t.txt(120, 206, 'all bytes of the file', { on: 0, now: ['1@content'] }) + t.txt(120, 242, '10 payments', { on: 0, now: [] });
    s += t.ar('M408,189 H466', [478, 189], { on: 2, wait: '@hash' }) + t.nd(490, 158, 'SHA-256', { on: 2, now: ['2@hash'], wait: '@hash' }, C.plum, 180) + t.note(516, 250, 'a hash function', { on: 2, wait: '@function' }) + t.ar('M682,189 H742', [754, 189], { on: 2, wait: '@short' }) + t.paper(768, 104, 416, 170, 'The key', C.teal, { on: 1, now: ['1@key', '3@key', '7@key'], wait: '@key' }) + t.mono(792, 210, '7c1e0b...e94', { on: 2, now: ['2@fingerprint', '3@same'], wait: '@text' }) + t.note(792, 248, 'Example key, shortened', { on: 2, wait: '@text' });
    s += t.win(96, 320, 640, 210, 'Terminal', 'code', { on: 4, now: ['4@lab'], wait: 0 }) + t.mono(120, 420, 'posted: S-0001 (duplicate: False)', { on: 4, now: ['4@sends'], wait: '@sends' }) + t.mono(120, 474, 'posted: S-0001 (duplicate: True)', { on: 5, now: ['5@duplicate', '6@first'], wait: '@answers' });
    s += t.paper(776, 320, 408, 210, 'On the server', C.plum, { on: 4, now: ['5@server'], wait: 0 }) + t.srow(776, 424, 408, 'ok', 'S-0001', { on: 4, now: ['6@id'], wait: '@sends' }) + t.srow(776, 480, 408, C.grey, 'Nothing new', { on: 6, now: ['6@nothing'], wait: '@nothing' });
    s += t.card(330, 566, 620, ['The same key with each try: a repeat does no harm'], { on: 7, now: [7], wait: 0 }, GREEN);
    return { s: s };
  };

  S[19] = function () {
    var s = '', X = 270, V = 914;
    s += t.person(VI, 164, 360, 2.2, { on: 0, now: ['1@victor'] }, { pose: 'stand' }, 'Victor') + t.paper(X, 104, V, 330, 'A tool that he can trust', NAVY, { on: 3, now: ['1@trust', '3@rules'], wait: 0 });
    [['One job for each file', 'only one touches the network', 4, '@each', C.blue], ['Report bad rows', 'and count the good ones', 5, '@report', C.red], ['Pass the client in', 'the tests need no server', 6, '@pass', C.plum], ['A key for each request', 'a repeat is safe', 7, '@key', C.teal]].forEach(function (q, i) { var y = 216 + i * 58; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (V - 24) + '" height="50" rx="9"/><circle cx="' + (X + 44) + '" cy="' + (y - 8) + '" r="19" fill="' + q[4] + '"/>' + k.text(X + 44, y, String(i + 1), { a: 'middle', s: 'font-weight:650;fill:#fff' }) + k.text(X + 80, y, q[0], B) + k.text(X + 420, y, q[1]), KP({ on: q[2], now: [q[2]], wait: q[3] })); });
    s += t.tag('Small steps, and a test closes each one', 727, 480, { on: 2, now: ['2@steps', '2@test'], wait: '@small' });
    s += t.card(X, 526, 430, ['Step 1', 'the empty project runs'], { on: 8, now: ['8@one', '9@empty'], wait: '@start' }, GREEN) + t.ar('M712,574 H742', [754, 574], { on: 9, wait: '@build' }) + t.card(766, 526, 418, ['Then', 'build the tool file by file'], { on: 9, now: ['9@build'], wait: '@build' }, C.blue);
    return { s: s };
  };
})();

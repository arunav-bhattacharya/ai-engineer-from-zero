/* Steps 1 to 8: right on the laptop and wrong on the server, the letter to the office (one time), what each part means, the request, the server, the call, the two numbers */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var CLS = ['#DCE5F4', '#8DA3C4'];

  // step 2: the text, the model, and the same script on two computers
  S[2] = function () {
    k.dir = 'bill-app';
    var s = '', X = 262, W = 922, i;
    s += w.who('Jack', 158, 440, 1.6, { on: 0, now: ['1@jack'] });
    for (i = 3; i > 0; i--) s += part('<rect x="' + (X + i * 7) + '" y="' + (104 + i * 6) + '" width="430" height="164" rx="10" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/>', KP({ on: 0 }));
    s += w.paper(X, 104, 430, 164, 'All the fees: 30 pages', '#5E9698', { on: 0, now: ['5@text'] }) + w.txt(X + 26, 196, 'Page 1', { on: 1, wait: '@company' }, { c: 'k' }) + part('<rect class="hl" x="' + (X + 14) + '" y="205" width="400" height="44" rx="8"/>' + text(X + 26, 235, 'Late fee: 25 dollars', B), KP({ on: 1, now: ['3@twenty'], wait: L(1, '@company') + 300 }));
    s += w.ar('M730,190 H836', [848, 190], { on: 2, now: [], wait: '@model' }) + k.llm(920, 170, .92, 'n1', { on: 2, now: ['2@model'], wait: '@model' }) + w.txt(1000, 176, 'Reads text,', { on: 2, wait: '@reads' }) + w.txt(1000, 210, 'writes an answer', { on: 2, wait: '@writes' });
    s += w.term(X, 292, W, 142, 'Terminal: the laptop of Jack', { on: 3, now: ['3@laptop'], wait: 0 }) + w.typ('ty2', X + 12, 362, W - 24, '$ uv run python ask_fees.py fees.txt', { on: 3, now: ['3@script', '5@code'], wait: 0 }, 540, 43) + w.cmd(X + 12, 402, W - 24, nb('answer:      A late payment costs $25.'), { on: 3, now: ['3@right'], wait: '@right' }) + w.ok(1150, 402, { on: 3, wait: '@answer' });
    s += w.term(X, 450, W, 142, 'Terminal: the test server', { on: 4, now: ['4@server', '5@server'], wait: '@script' }) + w.cmd(X + 12, 520, W - 24, '$ uv run python ask_fees.py fees.txt', { on: 4, now: ['4@runs', '5@code'], wait: '@runs' }) + w.cmd(X + 12, 560, W - 24, '<tspan fill="#FF6B5E">' + nb('answer:      The provided text does not contain any information …') + '</tspan>', { on: 4, now: ['4@wrong'], wait: '@answer' }, 1) + part(label(0, 622, 'Only the server is different', null, { right: 1184 }), { on: 5, now: ['5@only'], wait: '@only' });
    return k.typed({ s: s }, 5);
  };

  // step 3: the scanner of the office
  var A = { x: 452, y: 372, f: 1.22 }, O2 = { x: 970, y: 372, f: 1.22 };
  S[3] = function () {
    var s = '', a = t.at(A, 6, 0), d = t.at(O2, 20, -10);
    s += t.room(A, { on: 0 }, { tone: 'teal' }) + t.room(O2, { on: 0 }, { tone: 'blue' }) + k.solid(k.draw('ShopCopier', a[0], a[1], A.f * 1.1, {}), KP({ on: 0 }));
    s += w.who('Jack', 150, 420, 1.4, { on: 0, now: ['2@jack'] }, { pose: 'carry' }) + part(label(150, 220, '30 pages'), { on: 2, now: ['2@thirty'], wait: '@thirty' }) + w.ar('M206,360 H258', [270, 360], { on: 2, wait: '@large' });
    s += part(label(452, 130, 'Pages can get lost'), { on: 1, off: 2, now: ['1@lost'], wait: '@lost' });
    s += part(label(452, 560, 'Scanner'), { on: 3, now: ['3@scanner'], wait: '@scanner' }) + part(label(452, 130, 'Some go through together'), { on: 3, now: ['3@together'], wait: '@together' });
    s += t.who(O2, 16, 14, t.WOM, { on: 1, now: ['4@clerk', '5@read'], wait: 0 }, { flip: 1 }) + k.solid(k.draw('TrayDesk', d[0], d[1], O2.f, { pile: 0 }), KP({ on: 0 })) + part(label(970, 560, 'Clerk'), { on: 4, now: ['4@clerk'], wait: '@clerk' }) + w.ar('M642,330 H764', [776, 330], { on: 4, wait: '@arrived' });
    // the paper: a high pile goes from Jack into the scanner, a low pile comes out and goes to the desk; the row below shows which pages stay
    var IN = [a[0] - 4, a[1] - 84], OUT = [a[0] + 40, a[1] - 13], DE = [d[0] - 24, d[1] - 46], pile = function (id, n, o) { return part('<g id="' + id + '">' + k.draw('PaperStack', 0, 0, 1.5, { n: n }) + '</g>', KP(o)); };
    s += pile('in3', 12, { on: 2, off: 4, wait: '@sent' }) + pile('out3', 4, { on: 3, wait: '@through' });
    for (var i = 0; i < 30; i++) { var keep = i % 5 === 1 || i % 5 === 3, px = 96 + i * 36.6; s += t.pg(px, 604, 27, i ? '' : 'hot', { on: 2, off: keep ? 5 : '3@together', wait: L(2, '@thirty', 0) + i * 25 }) + (keep ? '' : t.pg(px, 604, 27, 'gone', { on: 3, off: 5, wait: L(3, '@together', 0) + i * 15 })); }
    s += part(label(0, 572, 'Page 1', null, { left: 96 }), { on: 2, off: 5, now: ['2@one', '4@one'], wait: '@one' });
    s += part(label(860, 130, '12 pages'), { on: 4, now: ['4@twelve', '5@twelve'], wait: '@twelve' }) + part(label(1068, 130, 'Page 1 is lost'), { on: 4, now: ['4@one'], wait: '@one' });
    s += w.ar('M960,598 H172', [160, 598], { on: 5, wait: '@sent' }, GREEN, { a: 180 }) + part(text(452, 633, 'A polite answer', { a: 'middle' }), KP({ on: 5, now: ['5@polite'], wait: '@polite' })) + w.txt(640, 633, 'No warning', { on: 6, now: ['6@warning'], wait: '@warning' }, w.BAD);
    var IO = 'ease-in-out', J = [196, 352];
    return { s: s, go: {
      2: function (mv) { var u = L(2, '@sent', 0); k.fly('in3', mv, [[0, J, 1], [u + 500, J, 1, IO], [u + 1500, IN, 1]]); },
      3: function (mv) { var u = L(3, '@pulled', 0), v = L(3, '@through', 0); k.fly('in3', mv, [[0, IN, 1], [u, IN, 1, IO], [v, [IN[0], IN[1] + 16], 0]]); k.fly('out3', mv, [[0, [OUT[0] - 26, OUT[1] - 8], 0], [v, [OUT[0] - 26, OUT[1] - 8], 0, IO], [v + 700, OUT, 1]]); },
      4: function (mv) { var u = L(4, '@arrived', 0); k.fly('out3', mv, [[0, OUT, 1], [Math.max(1, u - 500), OUT, 1, IO], [u + 600, DE, 1]]); }
    } };
  };

  // step 4: another clerk, and the copies in the envelope
  S[4] = function () {
    var s = '', G = { x: 930, y: 366, f: 1.42 }, d = t.at(G, 20, -12), X = 270, m = function (y, a, o, f) { var q = k.msg(X, y, a, { fill: f || '#DCE5F4' }); return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (q.w + 12) + '" height="' + (q.h + 12) + '" rx="14"/>' + q.s, KP(o)); };
    s += t.room(G, { on: 0 }, { tone: 'blue' }) + t.who(G, 26, 12, t.MAN, { on: 0, off: '2@opened', now: ['2@another'] }, { flip: 1 }) + t.who(G, 26, 12, t.MAN, { on: 2, now: ['2@opened', '3@he'], wait: '@opened' }, { flip: 1, pose: 'hold' }) + k.solid(k.draw('TrayDesk', d[0], d[1], G.f, { pile: 0 }), KP({ on: 0 })) + w.who('Jack', 160, 400, 1.55, { on: 0, now: ['1@jack', '4@jack'] });
    s += m(112, ['Please make it shorter.'], { on: 1, now: ['1@please'], wait: '@please' }) + part(label(930, 596, 'Another clerk'), { on: 2, now: ['2@another'], wait: '@another' }) + m(186, ['Make what shorter?'], { on: 2, now: ['2@what'], wait: '@asked' }, '#F6E9E3');
    // the letter goes from Jack to the desk, and there the clerk opens it
    var DE = [d[0] + 20, d[1] - 36], pt = function (u, v) { var q = k.P.Q(0, 0, u, v); return q[0] + ',' + q[1]; };
    s += part('<g id="lt4"><g transform="scale(1.7)">' + k.P.plate(0, 0, -13, 13, -9, 9, 0, '#F4EFE4', { R: 1, e: 1 }) + '<path d="M' + pt(-13, -9) + ' L' + pt(0, 2) + ' L' + pt(13, -9) + '" fill="none" stroke="#A8967C" stroke-width="1"/></g></g>', KP({ on: 1, off: '2@opened', wait: '@please' }));
    s += part('<g transform="translate(' + DE + ') scale(1.8)">' + k.P.plate(0, 0, -14, 14, -11, 11, 0, '#fff', { R: 1, e: 1 }) + '<path d="M' + pt(-9, 6) + ' L' + pt(9, 6) + ' M' + pt(-9, 1) + ' L' + pt(9, 1) + ' M' + pt(-9, -4) + ' L' + pt(3, -4) + '" stroke="' + NAVY + '" stroke-width="1.5" stroke-linecap="round"/></g>', KP({ on: 2, now: ['2@letter', '3@pages'], wait: '@opened' })) + part(label(760, 104, 'He sees only this letter'), { on: 3, now: ['3@only'], wait: '@only' });
    // the envelope with its three papers
    s += part('<rect class="hl" x="264" y="282" width="348" height="264" rx="14"/><rect x="270" y="288" width="336" height="252" rx="12" fill="#F4EFE4" stroke="#C0AD95" stroke-width="2"/>' + text(294, 324, 'The next envelope', B), KP({ on: 4, now: ['4@envelope'], wait: '@jack' })) + [['Copy: first letter', '@copies'], ['Copy: the answer', '@old'], ['Make it shorter', '@envelope']].map(function (q, i) { return w.block(294, 344 + i * 60, 288, 48, q[0], i < 2 ? '#fff' : CLS[0], i < 2 ? '#AEB8CB' : CLS[1], { on: 4, now: ['4' + q[1]], wait: q[1] }); }).join('') + w.ar('M616,414 H664', [676, 414], { on: 4, wait: '@then' }) + w.ok(630, 372, { on: 4, wait: '@right' });
    s += part(label(0, 582, 'On it: 30 pages', null, { left: 270 }), { on: 5, now: ['5@thirty'], wait: '@wrote' }) + w.txt(480, 590, 'He can count them', { on: 6, now: ['6@count'], wait: '@count' }, w.G);
    return { s: s, go: { 1: function (mv) { var u = L(1, '@shorter', 0); k.fly('lt4', mv, [[0, [250, 236], 1], [u, [250, 236], 1, 'ease-in-out'], [u + 1000, DE, 1]]); } } };
  };

  // step 5: a table that fills row by row
  S[5] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 94, C1 = 210, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 5 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the office', B) + text(C2, Y + 36, 'In your code', B), KP({ on: 0 }));
    [['The clerk', 'The model', '', 2, '@clerk', '@model'], ['The envelope', 'The request', 'All the text of one call', 3, '@envelope', '@request'], ['The old letters', 'The history', 'The earlier messages', 4, '@old', '@history'], ['The number of pages', 'The number of tokens', 'Small pieces of text', 5, '@pages', '@tokens'], ['The pages on the desk', 'What the model read', 'It knows only this', 6, '@desk', '@model']].forEach(function (r, i) {
      var o = { on: r[3], now: [], wait: r[4] }, py = y(i);
      if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part(i === 0 ? k.ink.portrait(156, py + 31, .72, 'Nina', 1, {}) : i === 1 ? '<rect x="128" y="' + (py - 19) + '" width="56" height="38" rx="5" fill="#F4EFE4" stroke="#A8967C" stroke-width="1.8"/><path d="M131,' + (py - 15) + ' L156,' + (py + 5) + ' L181,' + (py - 15) + '" fill="none" stroke="#A8967C" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>' : k.draw('PaperStack', 156, py + 10, 1.5, { n: [0, 0, 4, 9, 2][i] }), KP({ on: 1, now: [], wait: 200 + i * 250 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="330" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 1, now: [r[3] + r[4]], wait: 200 + i * 250 })) + w.ar('M556,' + py + ' H604', [616, py], o);
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 40) + '" width="540" height="80" rx="8"/>' + (k.known(['llm', 'request', 'message', 'tokenizer', 'document'][i], C2 + 24, py, 48)) + text(C2 + 66, py + (r[2] ? -5 : 8), r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + (r[2] ? w.txt(C2 + 66, py + 27, r[2], { on: r[3], wait: L(r[3], r[5]) + 500 }, { c: 'k' }) : '');
    });
    return { s: s };
  };

  // step 6: all on one laptop: script, request, Ollama, reply
  S[6] = function () {
    var s = '', X = 96, W = 1088;
    s += w.win(X, 104, W, 510, 'The laptop of Jack', 'laptop', { on: 0, now: ['2@laptop', '3@computer'] });
    s += w.win(X + 34, 236, 200, 230, 'Script', 'python', { on: 1, now: ['1@call', '3@script', '7@script'], wait: 0 }) + part(text(X + 134, 344, 'ask_fees.py', { a: 'middle' }), KP({ on: 1, wait: 300 }));
    s += [['A chat', '@chat', 'message'], ['A review bot', '@review', 'agent'], ['A script that reads logs', '@reads', 'log']].map(function (q, i) { var y = 214 + i * 84; return w.block(396, y, 356, 58, q[0], CLS[0], CLS[1], { on: 1, off: 2, now: ['1' + q[1]], wait: q[1] }, q[2]) + w.ar('M754,' + (y + 29) + ' H846', [858, y + 29], { on: 1, off: 2, wait: q[1] }); }).join('') + k.llm(980, 327, 1.1, 'n5a', { on: 1, off: 2, now: ['1@model'], wait: '@model' });
    s += w.ar('M340,290 H388', [400, 290], { on: 3, now: ['3@sends'], wait: '@sends' }) + w.win(412, 168, 380, 288, 'Request', 'request', { on: 3, now: ['3@request', '5@request'], wait: '@request' }) + w.ar('M802,290 H850', [862, 290], { on: 4, now: ['4@receives'], wait: '@receives' });
    s += w.txt(436, 256, 'To: localhost:11434', { on: 3, now: [], wait: '@address' }) + w.txt(436, 300, 'Model: qwen3.5:4b', { on: 5, now: ['5@name'], wait: '@name' }) + w.txt(436, 344, 'Messages:', { on: 5, now: ['5@messages'], wait: '@messages' }) + w.block(430, 362, 160, 46, 'System', CLS[0], CLS[1], { on: 5, now: ['6@system'], wait: L(5, '@messages') + 300 }, 'prompt') + w.block(610, 362, 160, 46, 'User', CLS[0], CLS[1], { on: 5, now: ['6@user'], wait: L(5, '@messages') + 500 }, 'question') + part(text(511, 436, 'The rules', { a: 'middle' }), KP({ on: 6, wait: '@rules' })) + part(text(685, 436, 'The question', { a: 'middle' }), KP({ on: 6, wait: '@question' }));
    s += w.win(874, 180, 276, 268, 'Ollama', 'ollama', { on: 4, now: ['4@ollama', '7@ollama'], wait: '@ollama' }) + k.llm(1012, 316, 1.1, 'n5', { on: 4, now: ['7@model'], wait: '@models' });
    s += w.ar('M1012,458 C1012,560 900,548 800,548 L420,548 C300,548 230,556 230,488', [230, 476], { on: 7, now: ['7@reply'], wait: '@reply' }, GREEN, { a: -90 }) + part(text(602, 534, 'Reply', { a: 'middle' }), KP({ on: 7, wait: '@reply' }));
    return { s: s };
  };

  // step 7: three commands
  S[7] = function () {
    var s = '', X = 96, W = 700, R = 818, RW = 366, ln = function (y, h, o, bad) { return w.cmd(X + 12, y, W - 24, /^\$ /.test(h) ? h : nb(h), o, bad); };
    k.dir = 'bill-app';
    s += w.term(X, 104, W, 510, 'Terminal', { on: 0, now: ['1@terminal'] });
    s += w.typ('ty7', X + 12, 180, W - 24, '$ ollama ls', { on: 1, now: ['2@first'], wait: 0 }, L(1, '@three', 0), 46) + ln(220, 'NAME                       SIZE', { on: 2, wait: '@lists' }) + ln(258, 'qwen3.5:4b                 4.0 GB', { on: 2, now: ['2@models', '2@name'], wait: '@models' }) + ln(296, 'nomic-embed-text:latest    274 MB', { on: 2, wait: L(2, '@models') + 200 });
    s += ln(358, '$ curl -s http://localhost:11434/v1/models', { on: 3, now: ['3@second', '4@connection'], wait: '@second' }) + ln(398, '{"object":"list","data":[{"id":"qwen3.5:4b", …', { on: 3, now: ['3@list'], wait: '@list' });
    s += ln(460, '$ ollama ps', { on: 5, now: ['5@third'], wait: '@third' }) + ln(500, 'NAME         PROCESSOR   CONTEXT', { on: 5, wait: '@shows' }) + ln(538, 'qwen3.5:4b   100% GPU    32768', { on: 5, now: ['5@loaded', '6@graphics'], wait: '@loaded' });
    s += t.duo(R, 164, RW, 'Three commands', 'Before you write code', { on: 1, off: 2, now: ['1@three'], wait: '@three' }, '#8DA3C4', 0, { on: 1, off: 2, wait: '@commands' });
    s += t.duo(R, 164, RW, 'The exact name', 'The same in your code', { on: 2, now: ['2@name'], wait: '@name' }, NAVY, 0, { on: 2, wait: '@same' }) + t.duo(R, 326, RW, 'The server answers', '', { on: 3, now: ['3@request'], wait: '@web' }, NAVY) + w.txt(R + 24, 399, 'Refused?', { on: 4, now: [], wait: '@refused' }, { c: 'k' }) + w.txt(R + 72 + k.tw('Refused?'), 399, 'Start Ollama', { on: 4, now: ['4@starts'], wait: '@ollama' }, w.G) + k.duoI('gpu', R, 456, RW, '100% GPU', 'All on the graphics chip', { on: 6, now: ['6@all'], wait: '@graphics' }, 0, { on: 6, wait: '@all' });
    s += w.note(R, 606, 'Real output, some columns left out', { on: 2, wait: '@models' });
    return k.typed({ s: s }, 6);
  };

  // step 8: the script
  S[8] = function () {
    var s = '', X = 96, W = 660, Y = 104, R = 776, RW = 408, i4 = '    ', ln = function (i, h, o) { return w.src(X + 12, Y + 80 + i * 44, W - 24, i + 1, h, o); }, q = function (a) { return C.s('"' + a + '"'); };
    s += w.ide(X, Y, W, 80 + 9 * 44 + 10, 'first_call.py', { on: 0, now: ['1@script'] }) + ln(0, C.k('from') + ' openai ' + C.k('import') + ' OpenAI', { on: 1, now: ['1@package'], wait: '@script' }) + ln(1, 'client = ' + C.f('OpenAI') + '(', { on: 1, now: [], wait: '@package' });
    s += ln(2, i4 + C.p('base_url') + '=' + q('http://localhost:11434/v1') + ',', { on: 1, now: ['3@address'], wait: L(1, '@package') + 200 }) + ln(3, i4 + C.p('api_key') + '=' + q('ollama') + ')', { on: 1, now: ['4@key'], wait: L(1, '@package') + 400 }) + ln(4, 'resp = client.chat.completions.' + C.f('create') + '(', { on: 1, now: ['6@call'], wait: L(1, '@package') + 600 }) + ln(5, i4 + C.p('model') + '=' + q('qwen3.5:4b') + ',', { on: 1, now: ['3@name'], wait: L(1, '@package') + 800 }) + ln(6, i4 + C.p('messages') + '=messages,', { on: 1, now: [], wait: L(1, '@package') + 1000 }) + ln(7, i4 + C.p('reasoning_effort') + '=' + q('none') + ')', { on: 1, now: ['5@line'], wait: L(1, '@package') + 1200 }) + ln(8, C.f('print') + '(resp.choices[' + C.n('0') + '].message.content)', { on: 1, now: ['6@prints'], wait: L(1, '@package') + 1400 });
    s += k.duoI('package', R, 104, RW, 'OpenAI package', 'The same format as Ollama', { on: 2, now: ['2@large'], wait: '@large' }, 0, { on: 2, wait: '@same' }) + t.duo(R, 230, RW, 'Two changes', 'The address and the name', { on: 3, now: ['3@two'], wait: '@changes' }, NAVY, 0, { on: 3, wait: '@address' }) + k.duoI('key', R, 356, RW, 'The key: any word', 'Ollama ignores it', { on: 4, now: ['4@key'], wait: '@key' }, 0, { on: 4, wait: '@ignores' }) + t.duo(R, 482, RW, 'No notes before the answer', 'The reply comes faster', { on: 5, now: ['5@notes'], wait: '@notes' }, GREEN, 0, { on: 5, wait: '@off' });
    return { s: s, dy: 6 };
  };
  var EDGE = '#8DA3C4';

  // step 9: the real run, and the two numbers
  S[9] = function () {
    var s = '', X = 96, W = 1088, F = 9, ln = function (y, h, o) { return w.cmd(X + 12, y, W - 24, /^\$ /.test(h) ? h : nb(h), o); }, bar = function (y, n, c, a, o) { return part('<rect x="' + (X + 230) + '" y="' + (y - 24) + '" width="' + n * F + '" height="48" rx="7" fill="' + c + '"/>' + text(X, y + 8, a, B) + text(X + 246 + n * F, y + 8, n + ' tokens', B), KP(o)); };
    k.dir = 'bill-app';
    s += w.term(X, 104, W, 250, 'Terminal', { on: 0 }) + ln(174, '$ uv run python first_call.py', { on: 0 }) + ln(214, 'A late fee is a penalty charge that banks or credit card companies impose when you …', { on: 1, now: ['1@text'], wait: '@text' }) + ln(276, 'input tokens:   44', { on: 1, now: ['1@numbers', '2@first'], wait: '@numbers' }) + ln(314, 'output tokens:  50', { on: 1, now: ['1@numbers', '3@second'], wait: L(1, '@numbers') + 200 });
    s += bar(412, 44, '#8DA3C4', 'The model read', { on: 2, now: ['2@read'], wait: '@read' }) + bar(478, 50, NAVY, 'The model wrote', { on: 3, now: ['3@wrote'], wait: '@wrote' });
    s += k.duoI('cloud', X, 532, 532, 'A paid service', 'Both numbers are on the bill', { on: 5, now: ['5@paid'], wait: '@paid' }, 0, { on: 5, wait: '@bills' }) + k.duoI('laptop', X + 556, 532, 532, 'Your own computer', 'Free, and the first number finds a fault', { on: 6, now: ['6@own'], wait: '@own' }, 0, { on: 6, now: ['6@fault'], wait: '@free' }) + w.note(1184, 392, 'Real run (qwen3.5:4b)', { on: 2, wait: '@read' }, 'end') + part(label(0, 446, 'Both go into the log', null, { right: 1184 }), { on: 7, now: ['7@log'], wait: '@both' });
    return { s: s };
  };
})();

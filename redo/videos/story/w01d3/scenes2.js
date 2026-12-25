/* Steps 10 to 18: the list in the code, the window, the scanner, the two runners, the setting, the count, the scripts, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, YOU = t.YOU, BLUE = '#DCE5F4', P2 = function (h, q) { return k.part(h, t.KP(q)); };

  S[10] = function () {
    t.G = 1; var s = '', X = 96, W = 440, Z = 580, i, j;
    s += t.code(X, 110, W, 'Your code keeps the history', [['history = [', '0 1@list'], ['  system: the rules', 0], ['  user: question 1', 0], ['  assistant: answer 1', 0], ['  user: question 2', 0], ['  assistant: answer 2', '6@history~'], [']', 0]], '0 1@list 6@code');
    s += t.txt(Z, 146, 'Sent in each turn', '2@cost~', B);
    for (i = 0; i < 4; i++) {
      var y = 172 + i * 64, q = { on: 3, wait: L(3, '@turn') + i * 420 };
      s += t.txt(Z, y + 34, 'Turn ' + (i + 1), q);
      for (j = 0; j < 2 * i; j++) s += t.bar(Z + 96 + j * 62, y, 56, 50, '', q, '#C9D3E6');
      s += t.bar(Z + 96 + 2 * i * 62, y, 56, 50, '', q, NAVY);
    }
    s += P2('<rect x="' + (Z + 96) + '" y="444" width="26" height="26" rx="5" fill="#C9D3E6"/>' + k.text(Z + 132, 465, 'old turns again') + '<rect x="' + (Z + 326) + '" y="444" width="26" height="26" rx="5" fill="' + NAVY + '"/>' + k.text(Z + 362, 465, 'the new question'), '3@old~');
    s += t.ltag('Slower', Z + 96, 520, '4@slower') + t.ltag('Costs more', Z + 220, 520, '4@costs');
    s += t.net(180, 556, .5, 'm10', '5@model', 0) + t.ltag('The model remembers nothing', 246, 556, '5@nothing') + t.ltag('Your code sends it every time', Z + 96, 590, '6@sends'); t.G = 0;
    return { s: s };
  };

  // thirty pages in one row; the window covers ten of them, because a page has about 400 tokens here
  var X0 = 96, PW = 30, GP = 36.4, row = function (y, q, st) { var i, s = ''; for (i = 0; i < 30; i++) s += t.pg(X0 + i * GP, y, PW, '', typeof q === 'function' ? q(i) : q, st ? st(i) : i ? '' : 'hot'); return s; };
  var frame = function (x, y, w, q) { return P2('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="82" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="70" rx="9" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', q); };
  S[11] = function () {
    var s = '';
    s += t.txt(X0, 176, 'Your text: 30 pages', 0, B) + row(200, 0) + t.tag('Page 1', X0 + 38, 282, '0 1@page');
    s += t.txt(X0, 386, 'One call can hold', '2@limit~', B) + frame(X0 - 8, 406, 10 * GP + 10, '2@limit 3@context 4@four');
    s += t.tag('Context window', X0 + 106, 516, '3@window') + t.ltag('about 4,000 tokens', X0 + 10 * GP + 24, 441, '4@four') + t.txt(X0 + 10 * GP + 282, 449, 'with little graphics memory', '4@little~');
    s += P2('<path d="M' + (X0 + 10 * GP + 2) + ',190 V396" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="7 6"/>', '5@pages~') + t.tag('Does not fit', X0 + 20 * GP, 290, '5@fit') + P2('<rect x="' + (X0 + 10 * GP + 4) + '" y="188" width="' + (20 * GP - 6) + '" height="64" rx="8" fill="#A06353" fill-opacity=".13"/>', '5@pages~');
    s += t.note(1184, 600, 'Example: about 400 tokens on a page', '4@tokens~', 'end');
    return { s: s };
  };

  var A = { x: 318, y: 392, f: 1.32 }, C = { x: 940, y: 392, f: 1.32 };
  function places(extra) {
    var s = t.room(A, 0, { tone: 'teal' }) + t.room(C, extra || 0, { tone: 'blue' }), a = t.at(A, 40, 14), b = t.at(A, -14, -14), d = t.at(C, 20, -10);
    s += k.solid(k.draw('ShopCopier', a[0], a[1], A.f, {}), t.KP(0));
    return { s: s, b: b, d: d };
  }
  S[12] = function () {
    var q = places(), s = q.s, i, w = 34;
    s += t.who(A, -14, -10, YOU, '0 2@you', { pose: 'carry' }) + t.tag('You', 210, 590, '0 2@you') + t.tag('Scanner', 460, 590, '2@scanner') + t.tag('Office', 780, 590, '2@office');
    s += t.who(C, 16, 14, t.WOM, '0 5@clerk 6@she', { flip: 1 }) + k.solid(k.draw('TrayDesk', q.d[0], q.d[1], C.f, { pile: 0 }), t.KP(0)) + t.tag('Clerk', 1000, 590, '5@clerk');
    s += t.tag('30 pages', 180, 130, '2@thirty') + t.a(560, 236, 690, 236, '2@send~') + t.tag('Some go through together', 420, 130, '3@together') + t.fly('pg12', k.draw('PaperStack', 582, 218, 1.5, { n: 5 }), '2@send~ >5');
    s += k.solid(k.draw('PaperStack', q.d[0] - 26, q.d[1] - 50, 1.15, { n: 4 }), t.KP('4@twelve~')) + t.tag('12 pages', 830, 130, '4@twelve 5@twelve') + t.tag('Page 1 is missing', 1030, 130, '4@one 6@missing');
    s += t.path('M690,290 H572', [560, 290], '5@answer~', GREEN, { a: 180 }) + t.tag('Polite answer', 620, 330, '5@polite') + t.tag('No warning', 620, 382, '6@warning');
    var e = [170, 0];
    return { s: s, go: { 2: function (m) { k.fly('pg12', false, [[0, [0, 0], 1]]); }, 3: function (m) { k.fly('pg12', false, [[0, [0, 0], 1]]); }, 4: function (m) { k.fly('pg12', m, [[0, [0, 0], 1, 'ease-in-out'], [1100, [100, 0], 1], [1400, [110, 0], 0]]); } } };
  };

  S[13] = function () {
    var s = '', cut = function (i) { return i > 0 && i < 25; };
    s += t.txt(X0, 146, 'Your text', 0, B);
    s += row(166, function (i) { return cut(i) || !i ? { on: 0, off: '2@cuts' } : { on: 0 }; }) + row(166, function (i) { return { on: cut(i) || !i ? 2 : 99, wait: L(2, '@cuts') + 500 + i * 25 }; }, function (i) { return 'gone'; });
    s += P2('<rect x="' + X0 + '" y="166" width="7" height="40.5" rx="2" fill="' + NAVY + '"/>', '3@few~');
    s += t.win(96, 288, 420, 230, 'Ollama', 'serve', '0 1@ollama') + t.box(124, 366, 364, 62, '1@runner', 'fill:' + BLUE) + t.txt(306, 405, 'Runner: runs the model', '1@runner~', { a: 'middle' }) + t.ltag('llama.cpp', 124, 470, '2@llama') + t.ltag('No error', 296, 470, '2@error');
    s += t.tag('A few tokens of the start', X0 + 154, 242, '3@start') + t.tag('The end of the text', X0 + 27.3 * GP - 24, 242, '3@end') + t.tag('Cut', X0 + 13 * GP, 186, '2@cuts+700~ 2@cuts');
    s += t.path('M' + (X0 + 27.3 * GP) + ',266 V338 H826', [814, 338], '4@model~', NAVY, { a: 180 }) + t.net(716, 370, .96, 'm13', '4@model', 'Model') + t.path('M716,500 V520 H838', [850, 520], '4@answered~', GREEN);
    s += t.box(858, 470, 300, 100, '4@answered', 'fill:#F0EDE6') + t.lines(884, 500, [240, 210, 130], '4@answered~', '#8793AC') + t.tag('Just as sure', 1008, 606, '4@sure');
    return { s: s, go: { 4: function (m) { if (m) k.pulse('m13', m, [L(4, '@model')]); } } };
  };

  S[14] = function () {
    var s = '', X = 290, u = .098;
    s += t.txt(96, 134, 'Runner for Macs with an Apple chip', '0 1@runner', B) + t.ltag('mlx', 540, 126, '1@apple');
    s += t.txt(96, 214, 'Read', 0, B) + t.bar(X, 180, 7531 * u, 52, '7,531 tokens', '3@seven', '#A9C3AE') + t.dash(X, 180, 7531 * u, 52, '2@mac~ >3@seven') + t.ltag('Nothing cut', X + 7531 * u - 160, 266, '2@not');
    s += t.txt(96, 326, 'Window', 0, B) + t.bar(X, 292, 4096 * u, 52, '4,096 tokens', '4@four', '#A9B9D6') + t.note(1184, 326, 'Real run on the test Mac', '3@seven~', 'end');
    s += k.part('<path d="M96,382 H1184" stroke="#E1DED7" stroke-width="1.6"/>', t.KP(0)) + t.txt(96, 432, 'Your test server: llama.cpp', 0, B);
    s += t.pg(130, 466, 66, '1', '5@one~', 'gone') + t.tag('Page 1', 163, 590, '5@page') + P2('<path d="M214,510 H296" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="7 6"/>', '5@never~') + t.no(322, 510, '5@never~');
    s += t.net(450, 510, .76, 'm14', '0 5@model', 0) + t.a(536, 510, 596, 510, '6@answer~', GREEN) + t.box(608, 462, 280, 96, '6@answer', 'fill:#F0EDE6') + t.lines(634, 490, [220, 200, 110], '6@answer~', '#8793AC') + t.tag('Sounds sure', 1000, 486, '6@confident') + t.tag('No warning', 1000, 540, '6@warning');
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, W = 500, n = ['4k', '8k', '16k', '32k', '64k'], sx = function (i) { return X + 50 + i * 100; };
    s += t.win(X, 110, W, 260, 'Ollama: Settings', 'serve', '0 2@settings') + t.txt(X + 30, 206, 'Context length', 0, B) + P2('<path d="M' + sx(0) + ',256 H' + sx(4) + '" stroke="#C3CAD8" stroke-width="6" stroke-linecap="round"/>', 0) + n.map(function (a, i) { return t.txt(sx(i), 304, a, 0, { a: 'middle' }); }).join('');
    s += k.part('<g id="kn15"><circle cx="' + sx(0) + '" cy="256" r="15" fill="' + NAVY + '" stroke="#fff" stroke-width="3"/></g>', t.KP(0)) + t.tag('32k: enough here', sx(3) - 20, 344, '3@enough');
    s += t.card(X, 412, W, ['A larger window', 'also needs more memory'], '4@memory', RED);
    s += t.paper(650, 110, 534, 236, 'The same text again', '6@same', NAVY) + t.card(650, 110, 534, ['Before: a window of 4k', 'The text has 7,531 tokens'], '0 1@repair >6', RED) + t.row(650, 216, 534, 'Tokens that the model read', '7,531', '7@read') + t.row(650, 270, 534, 'Size of the window', '32,768', '7@size') + t.txt(674, 322, 'It fits', '7@window~', { s: t.bold + ';fill:#4C7A57' }) + t.ok(780, 314, '7@window~');
    s += t.msg(650, 384, ['What is the support reference code?'], '8@ask', { fill: BLUE }) + t.msg(650, 452, ['BLUE-7'], '8@fact', { fill: '#E1ECE2' }) + t.ltag('This fact stands in the first line', 782, 475, '8@know') + t.note(1184, 560, 'Real run on the test Mac', '7@read~', 'end');
    return { s: s, go: { 2: function (m) { var T = L(2, '@move'); k.fly('kn15', m, [[0, [0, 0], 1], [T, [0, 0], 1, 'ease-in-out'], [T + 1300, [300, 0], 1]]); }, 3: st, 4: st, 5: st, 6: st, 7: st, 8: st } };
    function st() { k.fly('kn15', false, [[0, [300, 0], 1]]); }
  };

  S[16] = function () {
    var q = places(), s = q.s;
    s += t.who(A, -14, -10, YOU, '0 2@you', { pose: 'phone' }) + t.who(C, 16, 14, t.WOM, '0 3@clerk 3@she', { flip: 1, pose: 'phone' }) + k.solid(k.draw('TrayDesk', q.d[0], q.d[1], C.f, { pile: 0 }), t.KP(0));
    s += t.tag('This letter: 30 pages', 330, 130, '2@thirty') + t.tag('She counts: 12', 940, 130, '3@twelve') + t.path('M690,236 H572', [560, 236], '3@calls~', GREEN, { a: 180 }) + t.tag('She calls', 620, 280, '3@calls');
    s += t.tag('30 is not 12', 620, 180, '1@gap 1@number') + t.ltag('usage.prompt_tokens: what the model read', 380, 600, '4@tokens');
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 96, W = 700;
    s += t.code(X, 110, W, 'Your script', [['resp = client.chat.completions.create(', 0], ['    model=MODEL, messages=messages)', '0 2@place'], ['print(' + tok.s('"input tokens:"') + ',', '2@print'], ['      resp.usage.prompt_tokens)', '2@number'], ['print(resp.choices[0].message.content)', 0]], '0 1@scripts');
    s += t.ltag('A long text goes in here', 836, 234, '2@long') + t.a(828, 234, 806, 234, '2@long~') + t.ltag('One new line', 836, 292, '2@input') + t.a(828, 292, 806, 292, '2@input~');
    s += t.table(X, 430, 1088, [26, 330, 640], ['Tokens of the text', 'Tokens that it read', 'The answer'], [[['7,531', '7,531', 'All of the text was there'], '3@read'], [['7,531', 'about 2,050', 'A part is missing: do not trust it'], '3@trust']], '3@check~') + t.ok(1150, 508, '3@read~') + t.no(1150, 562, '3@trust~');
    return { s: s };
  };

  S[18] = function () {
    var s = '', W = 530, Z = 654;
    s += t.box(96, 108, W, 176, '0 1@page') + t.txt(120, 146, 'The cut', 0, B) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return t.pg(120 + i * 44, 170, 36, '', 0, i && i < 6 ? 'gone' : i ? '' : 'gone'); }).join('') + t.ltag('No error', 478, 194, '1@error') + t.txt(120, 262, 'It answered from the rest.', '2@rest~');
    s += t.box(Z, 108, W, 176, '3@call') + t.txt(Z + 24, 146, 'One call', '3@call~', B) + t.ltag('Request', Z + 24, 196, '3@request') + t.a(Z + 146, 196, Z + 186, 196, '3@reply~') + t.net(Z + 236, 200, .48, 'm18', '3@reply~', 0) + t.a(Z + 286, 196, Z + 326, 196, '3@reply~', GREEN) + t.ltag('Text', Z + 336, 172, '3@text') + t.ltag('Two counts', Z + 336, 224, '3@counts');
    s += t.box(96, 312, W, 176, '4@model') + t.txt(120, 350, 'The history', '4@model~', B) + [['rules', '#F0EDE6'], ['question', BLUE], ['answer', '#E1ECE2'], ['question', BLUE]].map(function (q, i) { return t.bar(120 + i * 118, 372, 110, 46, q[0], { on: 4, wait: L(4, '@history') + i * 120 }, q[1]); }).join('') + t.txt(120, 462, 'Your code sends it each time.', '4@sends~');
    s += t.box(Z, 312, W, 176, '5@text') + t.txt(Z + 24, 350, 'The check', '5@text~', B) + t.txt(Z + 24, 402, 'Tokens read', '5@tokens~') + t.txt(Z + 24, 450, 'Window', '5@window~') + t.bar(Z + 190, 378, 150, 32, '', '5@tokens~', '#A9C3AE') + t.bar(Z + 190, 426, 300, 32, '', '5@window~', '#A9B9D6');
    s += t.box(96, 518, 1088, 72, '6@run') + t.mono(122, 562, '$ uv run python context_check.py', '6@run~') + t.tag('A real cut on your Mac', 1000, 554, '7@real');
    return { s: s };
  };
})();

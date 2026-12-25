/* Steps 1 to 10: the blank file, the drills, the guess, the pianist, the runner, the warm-up, the comprehension, the blank values, the data drills. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, VI = k.CAST.Victor, BLUE = '#DCE5F4', SAND = '#F0EDE6', OKC = '#E1ECE2', BAD = '#F4E2DD', TAN = '#8793AC', P2 = function (h, q) { return k.part(h, t.KP(q)); };
  // the thirty drills as squares, in three groups; q(i): the time of a group
  var CELLS = function (x, y, w, q, f) { var s = '', i, g; for (i = 0; i < 30; i++) { g = i < 10 ? 0 : i < 22 ? 1 : 2; s += P2('<rect x="' + (x + i * (w + 5) + g * 18) + '" y="' + y + '" width="' + w + '" height="' + w + '" rx="6" fill="' + ((f && f(i)) || ['#C5D3E8', '#A9B9D6', '#7E93B8'][g]) + '"/>', q(g, i)); } return s; };

  S[1] = function () {
    var g = { x: 330, y: 350, f: 1.55 }, s = P2(k.draw('OfficeRoom', g.x, g.y, g.f, { tone: 'sage' }), 0) + t.desk(330, 372, 1.9, VI, '0 1@victor 4@he') + t.tag('Victor', 330, 570, '0 1@victor');
    s += t.txt(690, 140, 'Five lessons', '2@lessons~', B) + [0, 1, 2, 3, 4].map(function (i) { var x = 690 + i * 100, q = { on: 2, wait: L(2, '@five') + i * 220 }; return P2('<rect class="sheet" x="' + x + '" y="164" width="82" height="100" rx="8"/><path d="M' + (x + 14) + ',190 h54 M' + (x + 14) + ',208 h40 M' + (x + 14) + ',226 h48" stroke="#A9B9D6" stroke-width="4" stroke-linecap="round"/>', q) + t.ok(x + 41, 264, { on: 2, wait: L(2, '@clear') + i * 100 }); }).join('');
    s += t.win(690, 320, 494, 200, 'drills.py', 'code', '3@blank') + t.txt(716, 416, '1', '3@blank~', { c: 'k' }) + P2('<path d="M748,394 V422" stroke="' + NAVY + '" stroke-width="3"/>', '3@file~') + t.ltag('One small function?', 780, 470, '4@function') + t.ltag('He needs a search', 690, 570, '4@search');
    return { s: s };
  };

  S[2] = function () {
    var s = '';
    s += t.code(96, 112, 530, 'He can read it', [[tok.k('def') + ' money(amount):', '0'], ['    ' + tok.k('return') + ' ' + tok.s('f"${amount:,.2f}"'), '0 1@read']], '0 1@read', GREEN) + t.ok(590, 146, '1@read~');
    s += t.code(660, 112, 524, 'He cannot write it yet', [[tok.k('def') + ' ...', '1@write'], ['    ?', '1@write~']], '1@cannot', RED) + t.no(1148, 146, '1@write~');
    s += t.man(VI, 220, 560, 1.5, '0 2@he 3@fingers', { pose: 'think' }, 'Victor') + t.mod(980, 400, 300, 'The later labs', '2@labs', BLUE, 'code') + t.tag('He writes the code', 980, 460, '2@write');
    s += t.card(330, 520, 854, ['How does Python get from the page into his fingers?'], '3@python', NAVY) + t.a(400, 306, 400, 506, '3@page~');
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 96;
    s += t.txt(X, 140, 'Thirty drills', '0 2@thirty', B) + CELLS(X, 160, 29, function (g, i) { return { on: 0, now: [] }; });
    s += t.code(X, 226, 744, 'One drill', [[tok.k('def') + ' money(amount):', '3@tiny 4@name'], ['    ' + tok.s('"""d01: money(1234.5) returns "$1,234.50"."""'), '4@short'], ['    ' + tok.k('raise') + ' NotImplementedError', '5@error >5@replaces']], '3@drill', NAVY) + P2(k.hi(X + 12, 388, 720) + k.mono(X + 24, 396, '    ' + tok.k('return') + ' ' + tok.s('f"${amount:,.2f}"')), '5@replaces');
    s += t.man(VI, 640, 440, 1.7, '0 1@lesson >3', { pose: 'think' }, 'Victor') + t.ltag('From memory', 890, 268, '3@memory') + t.a(850, 340, 892, 340, '3@test~') + t.mod(1044, 340, 280, 'A test checks it', '3@test', BLUE, 'code');
    s += t.ltag('The name', 890, 440, '4@name') + t.ltag('The task', 1036, 440, '4@task') + t.card(X, 470, 744, ['In Kotlin: TODO()', 'The body raises an error until he replaces it'], '5@kotlin', TAN) + t.ltag('Now the test can pass', 890, 516, '5@replaces');
    return { s: s };
  };

  S[4] = function () {
    var s = t.man(VI, 640, 330, 1.7, '0 2@victor', { pose: 'think' }, 'Victor'), C = function (x, a, b, q, c) { return t.box(x, 140, 400, 170, q, c ? 'fill:' + c : '') + t.txt(x + 200, 214, a, q.replace(/ .*/, '') + '~', { a: 'middle', s: t.bold }) + t.txt(x + 200, 252, b, q.replace(/ .*/, '') + '~', { a: 'middle' }); };
    s += C(96, 'Read the lessons', 'a second time', '0 3@second') + C(784, 'Answer from memory', 'sometimes wrong', '0 3@answer 4@answer');
    s += t.ok(1184, 140, '4@helps~') + t.txt(96, 436, 'What trains him', '4@more~', B) + t.txt(96, 498, 'Second read', '4@more~') + t.bar(300, 470, 120, 40, '', '4@more~', '#E3DCCD') + t.txt(96, 558, 'From memory', '4@more~') + t.bar(300, 530, 520, 40, 'The effort to remember', '5@effort', '#A9C3AE');
    s += t.ltag('A paste: no effort', 870, 490, '6@paste') + t.note(870, 558, 'Example lengths', '4@more~');
    return { s: s };
  };

  // the pianist
  var PI = { top: '#B0707A', topD: '#93565F', hair: '#3A2A24', cut: 'bun', skin: '#E3BFA2', skinD: '#C79F80', wears: 'blazer', pants: '#4A5265', pantsD: '#3B4254' };
  S[5] = function () {
    var a = { x: 330, y: 376, f: 1.3 }, b = { x: 920, y: 372, f: 1.22 }, s = '';
    s += P2(k.draw('ChoirRoom', a.x, a.y, a.f, {}), 0) + t.who(a, -44, 22, PI, '0 1@pianist 2@she 4@fingers', { flip: 1 }) + t.tag('She plays scales', 330, 556, '2@scales');
    s += P2(k.draw('ConcertHall', b.x, b.y, b.f, {}), '1@concert~') + t.tag('The concert', 910, 556, '1@concert 3@concert') + t.a(586, 400, 650, 400, '4@notes~') + t.tag('Fingers find the notes', 330, 612, '4@fingers >5') + t.tag('The mind is free', 910, 612, '4@mind >6');
    s += t.tag('The drills', 330, 612, '5@drills') + t.tag('The AI code in the later labs', 910, 612, '6@music');
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 96, W = 700;
    s += t.code(X, 112, W, 'Terminal', [['$ uv run python pya/drills/drill.py 1', '0 1@program'], ['d01: money(1234.5) returns "$1,234.50".', '1@drill'], ['(target: 1 min)', '1@clock'], ['Write it, save, then press Return...', '2@types~ 2@saves'], ['d01: PASS in 0:42', '2@pass']], '0 1@program', TAN);
    s += P2('<circle cx="1000" cy="196" r="74" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/><path d="M1000,126 V138 M1000,254 V266 M930,196 H942 M1058,196 H1070" stroke="#8793AC" stroke-width="3"/><path d="M1000,196 V150 M1000,196 L1034,214" stroke="' + NAVY + '" stroke-width="4" stroke-linecap="round"/><circle cx="1000" cy="196" r="5" fill="' + NAVY + '"/>', '1@clock~') + t.tag('One minute', 1000, 306, '1@clock');
    s += t.card(X, 440, 520, ['Type each drill yourself', 'Never paste the answer'], '3@type', GREEN) + t.card(664, 440, 520, ['Open the solution', 'after a pass, or when the time is over'], '4@solution', NAVY) + t.note(X, 586, 'Example time', '2@pass~');
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 96, R = [['money(1234.5)', '"$1,234.50"', 'Format an amount', '2@formats'], ['is_blank("   ")', 'True', 'Is the text blank?', '3@blank'], ['mask("4000123412341234")', '"************1234"', 'Hide a card number', '4@hides'], ['word_counts("Pay now pay")', '{"pay": 2, "now": 1}', 'Count the words', '5@counts']];
    s += t.txt(X, 142, 'Warm-up', '0 1@ten', B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return t.bar(X + 130 + i * 58, 114, 46, 42, '' + (i + 1), { on: 0, now: [] }, '#C5D3E8'); }).join('') + t.ltag('One minute for each', 846, 135, '1@minute');
    s += t.table(X, 186, 1088, [26, 330, 730], ['The task', 'The call', 'The result'], R.map(function (q) { return [[q[2], '', ''], q[3]]; }), '1@basics~', 82) + R.map(function (q, i) { var y = 286 + i * 82; return t.mono(X + 330, y, q[0], q[3] + '~') + t.mono(X + 730, y, q[1], q[3] + '~'); }).join('');
    return { s: s };
  };

  S[8] = function () {
    var s = '', X = 96, W = 1088;
    s += t.paper(X, 112, W, 130, 'Kotlin', '0 2@kotlin', TAN) + t.mono(X + 26, 212, 'bills.filter { it.amount > 80 }.map { it.id }', '0');
    s += t.paper(X, 270, W, 150, 'Python', '3@python', NAVY) + t.box(X + 180, 342, 270, 56, '3@loop', 'fill:' + BLUE) + t.box(X + 462, 342, 316, 56, '3@condition', 'fill:' + SAND) + t.mono(X + 26, 378, '[', '3@python~') + t.mono(X + 46, 378, 'b[' + tok.s('"id"') + ']', '3@writes~') + t.mono(X + 196, 378, tok.k('for') + ' b ' + tok.k('in') + ' bills', '3@loop~') + t.mono(X + 478, 378, tok.k('if') + ' b[' + tok.s('"amount"') + '] &gt; 80', '3@condition~') + t.mono(X + 790, 378, ']', '3@python~');
    s += t.tag('The loop', X + 315, 456, '3@loop') + t.tag('The condition', X + 620, 456, '3@condition') + t.ltag('The list', X, 456, '4@list');
    s += t.txt(X, 536, 'The new list', '4@new~', B) + ['B-101', 'B-103', 'B-105'].map(function (q, i) { return t.bar(X + 170 + i * 150, 504, 136, 50, q, { on: 4, wait: L(4, '@list') + i * 160 }, '#A9C3AE'); }).join('') + t.ltag('List comprehension', 780, 529, '5@list');
    return { s: s };
  };

  S[9] = function () {
    var s = '', X = 96, V = [['""', 'An empty text', '2@empty'], ['0', 'A zero', '2@zero'], ['None', 'A missing value', '2@missing']];
    s += t.paper(400, 116, 330, 270, 'Python condition', '0 2@condition', NAVY) + t.mono(456, 262, tok.k('if') + ' value:', 0);
    s += V.map(function (q, i) { var y = 122 + i * 92; return t.box(X, y, 230, 72, q[2]) + t.mono(X + 18, y + 32, q[0], q[2] + '~') + t.txt(X + 18, y + 60, q[1], q[2] + '~') + t.a(336, y + 36, 390, y + 36, q[2] + '~') + t.a(742, y + 36, 794, y + 36, { on: 2, wait: L(2, '@count') + i * 160 }, RED) + t.box(806, y, 160, 72, { on: 2, wait: L(2, '@false') + i * 160, now: ['2@false'] }, 'fill:' + BAD) + t.txt(886, y + 45, 'False', { on: 2, wait: L(2, '@false') + i * 160 }, { a: 'middle', s: t.bold }); }).join('');
    s += t.man(VI, 1090, 340, 1.4, '0 1@blank', { pose: 'think' }, 'Victor');
    s += t.paper(X, 426, 520, 140, 'Kotlin', '3@kotlin', TAN) + t.mono(X + 26, 526, 'if (text) { }', '3@kotlin~') + t.no(X + 300, 518, '3@allow~') + t.txt(X + 330, 527, 'Not allowed', '3@allow~') + t.card(664, 426, 520, ['Longer than one minute?', 'Repeat the drill tomorrow'], '4@longer', GREEN);
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 96, D = [['B-101', 'Power Co', '84.20'], ['B-102', 'Water Co', '41.75'], ['B-103', 'Power Co', '91.10'], ['B-104', 'Net Co', '59.99'], ['B-105', 'Card Co', '1,250.00'], ['B-106', 'Net Co', '59.99']], T = [['Power Co', '175.30'], ['Water Co', '41.75'], ['Net Co', '119.98'], ['Card Co', '1,250.00']], O = ['B-105', 'B-103', 'B-101', 'B-104', 'B-106', 'B-102'];
    s += t.table(X, 112, 390, [22, 122, 262], ['Bill', 'Company', 'Dollars'], D.map(function (q) { return [q, 0]; }), '0 1@data', 44) + t.a(498, 200, 550, 200, '2@adds~') + t.paper(562, 112, 340, 252, 'Total for each company', '2@adds', NAVY) + T.map(function (q, i) { return t.row(562, 208 + i * 44, 340, q[0], q[1], { on: 2, wait: L(2, '@company') + i * 130 }); }).join('');
    s += t.txt(930, 140, 'By amount', '2@sorts~', B) + O.map(function (q, i) { return t.bar(930, 158 + i * 35, 254 - i * 26, 30, q, { on: 2, wait: L(2, '@sorts') + i * 110 }, i ? '#C5D3E8' : '#A9B9D6'); }).join('') + t.ltag('Two minutes for each', 562, 122, 99);
    s += t.box(X, 450, 304, 66, '3@merges', 'fill:' + SAND) + t.mono(X + 14, 491, 'timeout 5, retries 3', '3@merges~') + t.txt(X + 314, 492, '+', '3@two~', B) + t.box(X + 340, 450, 156, 66, '3@two', 'fill:' + SAND) + t.mono(X + 354, 491, 'timeout 2', '3@two~') + t.a(604, 483, 650, 483, '3@settings~') + t.box(662, 450, 304, 66, '3@settings', 'fill:' + OKC) + t.mono(676, 491, 'timeout 2, retries 3', '3@settings~');
    s += t.box(X, 550, 304, 66, '4@broken', 'fill:' + BAD) + t.mono(X + 14, 591, '{oops', '4@broken~') + t.txt(X + 100, 591, 'broken JSON', '4@broken~') + t.a(604, 583, 650, 583, '4@returns~') + t.txt(X + 340, 591, 'from_json', '4@json~') + t.box(662, 550, 304, 66, '4@empty', 'fill:' + OKC) + t.mono(676, 591, '{}', '4@empty~') + t.ltag('No crash', 984, 583, '4@crash');
    return { s: s };
  };
  k.CELLS = CELLS; k.PIANIST = PI;
})();

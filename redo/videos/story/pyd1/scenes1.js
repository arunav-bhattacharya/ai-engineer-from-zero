/* Steps 1 to 10: the loose file, the rental car, the indent, names and values, two kinds of division, names of arguments. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, code = t.code, V = k.CAST.Victor, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = "#8DA3C4", TEAL = "#5E9698", OL = "#8E9F66", M = { a: "middle" }, BM = { a: "middle", s: t.bold }, F0 = { on: 0 }, BIG = { a: "middle", s: "font-size:36px;font-weight:650" };
  var vic = function (now, x, y, z) { return t.fig(V, x || 180, y || 450, z || 2.3, { on: 0, now: now }, {}) + t.tag("Victor", x || 180, (y || 450) + 72, { on: 0, now: now }); };
  var field = function (x, y, w, h, c, o, st) { return part("<rect class=\"hl\" x=\"" + (x - 5) + "\" y=\"" + (y - 5) + "\" width=\"" + (w + 10) + "\" height=\"" + (h + 10) + "\" rx=\"13\"/><rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"9\" fill=\"" + c + "\"" + (st ? " stroke=\"" + st + "\" stroke-width=\"2\"" : "") + "/>", KP(o)); };

  // step 1: the file and the bill
  S[1] = function () {
    var s = vic(['1@victor', '4@victor']), X = 300, F = ['def late_fee(balance, days_late, rate=0.015, cap=25.0):', '    if days_late <= 0:', '        return 0.0', '    fee = balance * rate', '    return round(min(fee, cap), 2)'];
    s += t.win(X, 112, 884, 290, 'late_fee.py', 'code', { on: 0, now: ['2@file'] }) + F.map(function (q, i) { return code(X + 28, 200 + i * 42, q, F0); }).join('');
    s += [['No braces', '@braces', 390], ['No types', '@types', 540], ['No main function', '@main', 730]].map(function (q) { return t.tag(q[0], q[2], 452, { on: 3, now: ['3' + q[1]], wait: q[1] }); }).join('') + t.tag('The tests pass', 970, 452, { on: 4, now: ['4@tests'], wait: '@tests' }) + t.ok(1092, 444, { on: 4, wait: '@pass' });
    s += t.sheet(X, 500, 264, 104, { on: 5, now: ['5@bill'], wait: '@bill' }) + t.txt(X + 132, 538, 'Fee on the bill', { on: 5, wait: '@bill' }, M) + t.txt(X + 132, 584, '$0', { on: 5, wait: '@zero' }, BIG);
    s += t.ar('M574,552 H596', [608, 552], { on: 7, wait: '@line' }) + t.sheet(620, 500, 244, 104, { on: 7, now: ['7@line'], wait: '@line' }, '#F6F8FC') + t.txt(742, 538, 'One line', { on: 7, wait: '@line' }, M) + code(673, 582, 'fee or 25', { on: 7, wait: '@line' });
    s += t.ar('M874,552 H896', [908, 552], { on: 7, wait: '@charges' }) + t.sheet(920, 500, 264, 104, { on: 7, now: ['7@charges'], wait: '@charges' }, '#F8ECE8') + t.txt(1052, 538, 'The customer pays', { on: 7, wait: '@charges' }, M) + t.txt(1052, 584, '$25', { on: 7, wait: '@charges' }, BIG);
    return { s: s };
  };

  // step 2: six questions
  S[2] = function () {
    var s = vic(['1@developer', '1@he'], 200, 440, 2.7), R = ['Where does a block end?', 'Does Python check types?', 'Which number is the cap?', 'How exact is the money?', 'What happens to a zero?', 'How often does a loop run?'];
    s += t.paper(420, 112, 764, 486, 'What is new for a Kotlin developer?', TEAL, { on: 0, now: ['1@new'] });
    s += R.map(function (q, i) { var y = 222 + i * 66; return part('<rect class="hl" x="438" y="' + (y - 34) + '" width="728" height="54" rx="9"/>' + (i ? '<path class="rule" d="M446,' + (y - 39) + ' H1158"/>' : '') + '<circle cx="472" cy="' + (y - 7) + '" r="19" fill="#DCE5F4"/>' + text(472, y + 1, String(i + 1), BM) + text(512, y, q), KP({ on: 0, now: i === 4 ? ['1@line', '2@question'] : [] })); }).join('');
    s += t.tag('This line charges $25', 1010, 479, { on: 1, now: ['1@line'], wait: '@line' });
    return { s: s };
  };

  // step 3: the rental car
  S[3] = function () {
    var s = t.street(356, 322, 1.14, { car: { now: ['1@car', '6@car'] }, who: { now: ['4@victor', '5@he'] } }), X = 716;
    s += t.tag('Rental car', 370, 166, { on: 0, now: ['1@car'] });
    s += t.sheet(X, 112, 468, 300, { on: 0, now: [] }) + t.dash(X + 234, 246, 1.02, { odd: 1, wheel: { now: ['2@wheel'] }, left: { now: ['4@wipers'] }, right: { now: ['4@lights'] } }) + t.txt(X + 74, 308, 'wipers', { on: 4, wait: '@wipers' }, M) + t.txt(X + 394, 308, 'lights', { on: 4, wait: '@lights' }, M);
    s += t.sheet(96, 486, 528, 112, { on: 2, now: ['2@same'], wait: '@pedals' }) + t.txt(120, 528, 'The same as at home', { on: 2, wait: '@pedals' }, B) + t.txt(120, 570, 'pedals, wheel, road', { on: 2, wait: '@wheel' }) + t.ok(590, 534, { on: 2, wait: '@same' });
    s += t.sheet(656, 486, 528, 112, { on: 3, now: ['3@odd', '5@controls'], wait: '@controls' }, '#F6F8FC') + t.txt(680, 528, 'In an odd place', { on: 3, wait: '@controls' }, B) + t.txt(680, 570, 'a few controls', { on: 3, wait: '@odd' }) + t.tag('Python for Victor', 1060, 542, { on: 6, now: ['6@python'], wait: '@python' });
    return { s: s };
  };

  // step 4: braces and indent
  S[4] = function () {
    var s = '', X = 652, W = 532;
    s += t.win(96, 112, 520, 330, 'Kotlin', 'code', { on: 0, now: ['3@kotlin'] }) + [['if (daysLate <= 0) {'], ['    return 0.0'], ['}'], ['val fee = balance * rate']].map(function (q, i) { return code(124, 212 + i * 54, q[0], { on: 0, now: i === 0 || i === 2 ? ['3@braces'] : [] }, 440); }).join('');
    s += t.win(X, 112, W, 330, 'Python', 'code', { on: 0, now: ['4@python'] });
    s += field(X + 78, 236, 262, 48, '#DCE5F4', { on: 4, now: ['4@lines', '4@under'], wait: '@lines' }) + code(X + 28, 212, 'if days_late <= 0:', { on: 0, now: ['4@colon'] }, 270) + code(X + 28, 266, '    return 0.0', F0) + code(X + 28, 320, 'fee = balance * rate', { on: 0, now: ['5@back'] }, 300);
    s += t.ltag('A colon opens it', X + 312, 206, { on: 4, now: ['4@colon'], wait: '@colon' }) + t.ltag('The block', X + 362, 266, { on: 4, now: ['4@right', '6@space'], wait: '@right' }) + t.ltag('The block ends', X + 330, 320, { on: 5, now: ['5@ends'], wait: '@ends' });
    s += t.sheet(96, 478, 1088, 120, { on: 0, now: ['6@empty', '7@four'] }, '#F6F8FC') + t.txt(120, 546, 'One level', F0, B) + [0, 1, 2, 3].map(function (i) { return part('<rect x="' + (270 + i * 62) + '" y="508" width="52" height="60" rx="7" fill="' + CB + '"/><g>' + text(296 + i * 62, 546, String(i + 1), { a: 'middle', s: 'font-weight:650;fill:#fff' }) + '</g>', KP({ on: 7, wait: L(7, '@four') + i * 160 })); }).join('') + [0, 1, 2, 3].map(function (i) { return part('<rect x="' + (270 + i * 62) + '" y="508" width="52" height="60" rx="7" fill="#DCE5F4"/>' + text(296 + i * 62, 546, String(i + 1), BM), KP({ on: 0, off: '7@four' })); }).join('') + t.txt(560, 546, 'The empty space is a part of the code', { on: 6, now: ['6@part'], wait: '@part' }, B);
    return { s: s };
  };

  // step 5: a file from top to bottom
  S[5] = function () {
    var s = '', R = ['rate = 0.015', 'balance = 400.0', 'fee = balance * rate', 'print(fee)'];
    s += t.win(96, 112, 540, 300, 'a whole program', 'code', { on: 0, now: ['1@file', '2@file'] }) + R.map(function (q, i) { return code(196, 212 + i * 52, q, { on: 0, now: ['2@' + ['runs', 'file', 'top', 'bottom'][i]] }, 420); }).join('') + t.ar('M150,196 V368', [150, 380], { on: 2, wait: '@top', now: ['2@top'] }, NAVY, { a: 90 });
    s += t.paper(676, 112, 508, 300, 'What the file does not need', TEAL, { on: 0, now: ['3@need'] }) + [['a class', '@class'], ['a main function', '@main'], ['a semicolon at the end of a line', 0]].map(function (q, i) { var y = 222 + i * 62; return t.txt(746, y, q[0], q[1] ? { on: 0, now: ['3' + q[1]] } : F0) + t.no(714, y - 7, { on: 3, wait: q[1] || L(3, '@main', 500) }); }).join('');
    s += t.sheet(96, 448, 1088, 150, { on: 0, now: ['4@names'] }) + t.txt(120, 504, 'Kotlin name', F0) + t.txt(120, 562, 'Python name', F0) + code(300, 504, 'lateFee', F0) + code(300, 562, 'late_fee', { on: 4, now: ['4@underscore'], wait: '@small' }, 134) + t.txt(476, 562, 'small letters, and _ between the words', { on: 4, wait: '@underscore' }) + t.tag('The indent makes the block', 1000, 502, { on: 5, now: ['5@indent'], wait: '@indent' });
    return { s: s };
  };

  // step 6: a name has no type
  S[6] = function () {
    var s = vic(['1@victor'], 176, 430, 2.2), X = 300, val = function (y, v, ty, o, w) { return part('<rect class="hl" x="664" y="' + (y - 40) + '" width="500" height="80" rx="13"/><rect class="sheet" x="670" y="' + (y - 34) + '" width="488" height="68" rx="10"/>' + k.mono(698, y + 8, t.py(v)), KP(o)) + t.tag(ty, 1060, y + 8, { on: 6, now: ['6@type'], wait: '@type' }); };
    s += t.sheet(X, 112, 884, 266, { on: 0, now: [] }) + part('<rect class="hl" x="' + (X + 22) + '" y="206" width="218" height="82" rx="13"/><rect x="' + (X + 28) + '" y="212" width="206" height="70" rx="10" fill="#DCE5F4"/>' + k.mono(X + 96, 255, 'total'), KP({ on: 0, now: ['3@name', '4@name'] })) + t.txt(X + 131, 182, 'A name', F0, BM) + t.txt(X + 131, 322, 'no type', { on: 3, wait: '@no', now: ['3@no'] }, M);
    s += val(190, '120', 'int: a number', { on: 0, now: ['5@number', '6@value'] }) + val(302, '"paid"', 'str: a text', { on: 0, now: ['5@text', '6@value'] });
    s += t.ar('M546,238 L638,202', [650, 197], { on: 0, off: '5@later' }, NAVY, { a: -21 }) + t.ar('M546,258 L638,294', [650, 299], { on: 5, wait: '@later' }, NAVY, { a: 21 });
    s += t.win(X, 414, 884, 184, 'The Python prompt', 'code', { on: 0, now: ['7@add'] }) + code(X + 28, 510, '>>> "1" + 1', { on: 0, now: ['7@add'] }, 180) + code(X + 28, 560, 'TypeError: can only concatenate str (not "int") to str', { on: 7, now: ['7@error'], wait: '@stops' }, 780) + t.tag('Python checks when the line runs', 940, 504, { on: 6, now: ['6@checks'], wait: '@checks' });
    return { s: s };
  };

  // step 7: no warning light
  S[7] = function () {
    var s = t.street(356, 322, 1.14, { car: { now: ['1@car', '3@use'] }, who: { now: [] } }), X = 716;
    s += t.tag('Rental car', 370, 166, { on: 0, now: ['1@car'] });
    s += t.sheet(X, 112, 468, 300, { on: 0, now: ['2@warning'] }) + t.dash(X + 234, 240, 1.02, { odd: 1, warn: { now: ['2@light'] } });
    s += t.tag('No warning light', X + 234, 446, { on: 2, now: ['2@warning'], wait: '@warning' });
    s += t.sheet(96, 486, 1088, 112, { on: 4, wait: 0, now: ['4@python'] }) + [['The file starts', 'no error', 4, '@python', '4@python'], ['A wrong line', 'it stays hidden', 5, '@wrong', '5@wrong'], ['A customer needs it', 'now the error comes', 5, '@customer', '5@customer']].map(function (q, i) { var x = 120 + i * 300; return (i ? t.ar('M' + (x - 60) + ',534 H' + (x - 32), [x - 20, 534], { on: q[2], wait: q[3] }) : '') + t.txt(x, 530, q[0], { on: q[2], wait: q[2] === 4 ? 0 : q[3] }, B) + t.txt(x, 568, q[1], { on: q[2], wait: L(q[2], q[3], 400) }); }).join('') + t.tag('Tests find it', 1085, 546, { on: 6, now: ['6@tests'], wait: '@tests' });
    return { s: s };
  };

  // step 8: two kinds of division
  S[8] = function () {
    var s = '', X = function (v) { return 640 + v * 116; }, R = [['7 / 2', '3.5', '3', 3, 2], ['7 // 2', '3', '3', 4, 4], ['-7 // 2', '-4', '-3', 6, 6]], W = ['@normal', '@second', '@minus'], KW = ['@three', '@whole', '@kotlin'];
    s += t.sheet(96, 112, 1088, 282, { on: 0, now: ['1@numbers'] }) + [['You write in Python', 124], ['Python gives', 520], ['Kotlin gives', 850]].map(function (q) { return t.txt(q[1], 152, q[0], F0, B); }).join('') + part('<path class="rule" d="M96,174 H1184"/>', KP(F0));
    s += R.map(function (q, i) { var y = 222 + i * 68; return (i ? part('<path class="rule" d="M120,' + (y - 40) + ' H1160"/>', KP(F0)) : '') + code(124, y, q[0], { on: 0, now: [q[3] + W[i]] }, 130) + code(520, y, q[1], { on: q[3], now: [q[3] + ['@gives', '@whole', '@four'][i]], wait: ['@gives', '@slashes', '@four'][i] }, 100) + code(850, y, q[2], { on: q[4], wait: KW[i], now: [q[4] + KW[i]] }, 80); }).join('') + t.tag('always rounds down', 1040, 282, { on: 5, now: ['5@rounds'], wait: '@rounds' });
    s += t.sheet(96, 430, 1088, 168, { on: 0, now: ['5@down'] }, '#F6F8FC') + part('<path d="M' + X(-4.4) + ',532 H' + X(4.4) + '" stroke="' + NAVY + '" stroke-width="2.4"/>' + [-4, -3, -2, -1, 0, 1, 2, 3, 4].map(function (v) { return '<path d="M' + X(v) + ',523 v18" stroke="' + NAVY + '" stroke-width="2.4"/>' + text(X(v), 574, String(v), M); }).join(''), KP(F0));
    s += part('<circle cx="' + X(3.5) + '" cy="532" r="10" fill="' + TEAL + '"/>', KP({ on: 3, wait: '@five' })) + t.txt(X(3.5), 506, '3.5', { on: 3, wait: '@five', off: '4@second' }, BM) + t.ar('M' + X(3.5) + ',516 Q' + X(3.25) + ',478 ' + (X(3) + 4) + ',504', [X(3), 515], { on: 5, wait: '@rounds' }, NAVY, { a: 110 });
    s += part('<circle cx="' + X(-3.5) + '" cy="532" r="10" fill="' + RED + '"/>', KP({ on: 6, wait: '@minus' })) + t.ar('M' + X(-3.5) + ',516 Q' + X(-3.75) + ',478 ' + (X(-4) + 4) + ',504', [X(-4), 515], { on: 6, wait: '@four' }, NAVY, { a: 110 }) + t.txt(X(-3.5) + 34, 506, 'minus 3.5', { on: 6, wait: '@minus' }, B) + t.tag('The type belongs to the value', 640, 476, { on: 7, now: ['7@type'], wait: '@type' });
    return { s: s };
  };

  var PL = [['1', 'balance', ''], ['2', 'days_late', ''], ['3', 'rate', '0.015'], ['4', 'cap', '25.0']];
  // step 9: 25 goes to the third place
  S[9] = function () {
    var s = '', xs = [96, 374, 652, 930], W = 254;
    s += t.txt(96, 142, 'The function late_fee has four places', F0, B);
    s += PL.map(function (q, i) { return t.sheet(xs[i], 166, W, 176, { on: 0, now: i === 2 ? ['2@rate', '7@third', '8@rate'] : i === 3 ? ['2@cap', '3@cap'] : [] }) + part('<circle cx="' + (xs[i] + 38) + '" cy="204" r="19" fill="#DCE5F4"/>' + text(xs[i] + 38, 212, q[0], BM), F0) + code(xs[i] + 72, 212, q[1], F0) + (q[2] ? t.txt(xs[i] + 24, 258, 'default', { on: 4, now: ['4@default'], wait: '@default' }) + code(xs[i] + 130, 258, q[2], { on: 4, wait: '@default' }) : ''); }).join('') + t.txt(120, 316, 'the open bill', F0) + t.txt(398, 316, 'after the due date', F0) + t.txt(676, 316, 'a part of the bill', { on: 0, off: '8@reads' }) + t.txt(954, 316, 'the highest fee', { on: 3, wait: '@highest' }, B) + t.fig(V, 960, 590, 1.6, { on: 0, off: 6, now: ['1@victor'] }, {});
    s += t.txt(96, 402, 'The calls', F0, B) + t.sheet(96, 424, 520, 76, { on: 0, now: ['4@name'] }) + code(120, 470, 'late_fee(400.0, 3, rate=0.05)', { on: 0, now: ['4@name'] }, 430);
    s += t.sheet(96, 522, 520, 76, { on: 5, now: ['5@names', '6@caller'], wait: '@caller' }) + code(120, 568, 'late_fee(400.0, 3, 25.0)', { on: 5, now: ['6@number'], wait: '@leave' }, 360);
    s += t.ar('M480,550 C640,520 776,470 776,366', [776, 354], { on: 7, wait: '@third', now: ['8@reads'] }, RED, { a: -90 }) + t.tag('the caller means the cap', 1010, 440, { on: 6, now: ['6@cap'], wait: '@means' }) + part('<rect x="700" y="284" width="152" height="44" rx="8" fill="#F8ECE8" stroke="' + RED + '" stroke-width="2"/>' + k.mono(748, 314, '25.0'), KP({ on: 8, wait: '@reads' }));
    s += t.card(800, 504, 384, ['The fee is wrong', 'Nobody complains'], { on: 9, now: ['9@wrong'], wait: '@nobody' }, RED);
    return { s: s };
  };

  // step 10: the star
  S[10] = function () {
    var s = '', X = 96;
    s += t.win(X, 112, 1088, 182, 'The repair', 'code', { on: 0, now: ['1@repair', '2@list'] }) + code(X + 30, 230, 'def late_fee(balance, days_late,', F0) + code(X + 30 + 37 * 13.8, 230, 'rate=0.015, cap=25.0):', F0) + field(574, 199, 50, 48, '#DCE5F4', { on: 2, now: ['2@star'], wait: '@star' }, NAVY) + code(586, 231, '*,', { on: 2, wait: '@star' });
    s += t.ltag('after the star: write the name', 650, 265, { on: 3, now: ['3@after', '3@name'], wait: '@after' }) + t.txt(130, 264, 'before the star: by place', { on: 3, wait: '@after' });
    s += t.sheet(X, 320, 526, 150, { on: 0, now: ['4@call'] }) + t.txt(X + 24, 362, 'A call without the name', F0, B) + code(X + 24, 414, 'late_fee(400.0, 3, 25.0)', { on: 0, now: ['4@call'] }, 356) + t.no(X + 484, 354, { on: 4, wait: '@stops' }) + t.txt(X + 24, 452, 'TypeError', { on: 4, now: ['4@error'], wait: '@error' }, B);
    s += t.sheet(658, 320, 526, 150, { on: 0, now: ['3@write'] }) + t.txt(682, 362, 'A call with the name', F0, B) + code(682, 414, 'late_fee(400.0, 3, cap=25.0)', { on: 0, now: ['3@write'] }, 412) + t.ok(1142, 354, { on: 3, wait: '@name' }) + t.txt(682, 452, '25 goes to the cap', { on: 3, wait: '@name' });
    s += t.sheet(X, 506, 1088, 92, { on: 5, now: ['5@settings'], wait: '@two' }, '#F6F8FC') + [['rate', 130], ['cap', 250]].map(function (q, i) { return part('<rect x="' + (q[1] - 10) + '" y="530" width="100" height="44" rx="8" fill="#DCE5F4"/>' + k.mono(q[1] + (i ? 19 : 12), 559, q[0]), KP({ on: 5, wait: L(5, '@two') + i * 250 })); }).join('') + t.txt(382, 560, 'look alike: both are numbers', { on: 5, wait: '@alike' }) + t.tag('The caller writes the name', 990, 554, { on: 5, now: ['5@write'], wait: '@write' });
    return { s: s };
  };
})();

/* Steps 11 to 19: text and exact money, the zero, the range, the prompt, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, code = t.code, V = k.CAST.Victor, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = "#8DA3C4", TEAL = "#5E9698", OL = "#8E9F66", M = { a: "middle" }, BM = { a: "middle", s: t.bold }, F0 = { on: 0 }, BIG = { a: "middle", s: "font-size:36px;font-weight:650" };
  var vic = function (now, x, y, z) { return t.fig(V, x || 180, y || 450, z || 2.3, { on: 0, now: now }, {}) + t.tag("Victor", x || 180, (y || 450) + 72, { on: 0, now: now }); };
  var field = function (x, y, w, h, c, o, st) { return part("<rect class=\"hl\" x=\"" + (x - 5) + "\" y=\"" + (y - 5) + "\" width=\"" + (w + 10) + "\" height=\"" + (h + 10) + "\" rx=\"13\"/><rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"9\" fill=\"" + c + "\"" + (st ? " stroke=\"" + st + "\" stroke-width=\"2\"" : "") + "/>", KP(o)); };

  // step 11: the f-string
  S[11] = function () {
    var s = '', sq = 34;
    s += t.sheet(96, 112, 420, 120, { on: 0, now: ['1@number'] }) + t.txt(120, 154, 'The program has a number', F0, B) + code(120, 204, 'amount = 1234.5', F0) + t.sheet(764, 112, 330, 120, { on: 3, wait: 0, now: ['3@value'] }) + t.txt(788, 154, 'The customer reads a text', { on: 3, wait: 0 }, B) + code(788, 204, '1234.5', { on: 3, off: '4@adds', wait: '@value' }) + t.fig(t.F2, 1142, 226, 1.02, { on: 0, now: ['1@customer'] }, {}) + code(788, 204, "'$1,234.50'", { on: 4, now: ['4@commas'], wait: '@adds' }, 176) + t.ar('M536,172 H732', [744, 172], { on: 3, wait: 0 });
    s += t.win(96, 272, 1088, 200, 'A string template', 'code', { on: 0, now: ['2@templates'] });
    var big = function (x, w, q, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="354" width="' + (w + 12) + '" height="80" rx="10"/><text class="mono" xml:space="preserve" x="' + x + '" y="408" style="font-size:42px">' + q + '</text>', KP(o)); }, end = '}' + k.tok.s('"'), cw = 25.3, x0 = 380;
    s += big(x0, cw, k.tok.k('f'), { on: 3, now: ['3@letter'], wait: '@letter' }) + big(x0 + cw, cw * 2, k.tok.s('"$'), { on: 0, now: ['3@quotes'] }) + big(x0 + cw * 3, cw * 7, '{amount', { on: 0, now: ['3@value'] }) + big(x0 + cw * 10, cw * 5, ':,.2f', { on: 4, now: ['4@format'], wait: '@format' }) + big(x0 + cw * 10, cw * 2, end, { on: 0, off: '4@format', now: ['3@braces'] }) + big(x0 + cw * 15, cw * 2, end, { on: 4, wait: '@format' });
    s += [['f', 'text with values', 3, '@letter'], ['{ }', 'a value goes inside', 3, '@inside'], [',', 'commas', 4, '@commas'], ['.2f', 'two decimals', 4, '@two']].map(function (q, i) { var x = [96, 344, 662, 880][i], w = [230, 300, 200, 304][i]; return t.sheet(x, 510, w, 88, { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + code(x + 20, 562, q[0], { on: q[2], wait: q[3] }) + t.txt(x + 34 + q[0].length * 13.8, 562, q[1], { on: q[2], wait: q[3] }); }).join('');
    return { s: s };
  };

  // step 12: a tiny error
  S[12] = function () {
    var s = vic(['1@money'], 176, 440, 2.3), X = 300;
    s += t.win(X, 112, 884, 220, 'The Python prompt', 'code', { on: 0, now: ['2@number'] }) + code(X + 30, 216, '>>> 0.1 + 0.2', { on: 0, now: ['3@plus'] }, 210) + part('<rect class="hl" x="' + (X + 18) + '" y="248" width="560" height="60" rx="9"/><text class="mono" xml:space="preserve" x="' + (X + 30) + '" y="288" style="font-size:34px">0.3' + '<tspan fill="' + RED + '">0000000000000004</tspan></text>', KP({ on: 3, now: ['3@not', '4@error'], wait: '@not', cls: 'code keep' })) + t.tag('Not exactly 0.3', 1040, 284, { on: 3, now: ['3@exactly'], wait: '@exactly' });
    s += t.sheet(X, 372, 426, 226, { on: 0, now: ['2@same'] }) + t.txt(X + 24, 414, 'A number with decimals', F0, B) + [['Python', 'float'], ['Kotlin', 'Double']].map(function (q, i) { return t.txt(X + 24, 476 + i * 54, q[0], F0) + code(X + 150, 476 + i * 54, q[1], { on: 0, now: i ? ['2@double'] : ['2@python'] }, 110); }).join('') + t.tag('The same', X + 340, 502, { on: 2, now: ['2@same'], wait: '@same' });
    s += t.sheet(758, 372, 426, 226, { on: 0, now: ['4@money'] }, '#F6F8FC') + t.txt(782, 414, 'Money', F0, B) + t.txt(782, 476, '$0.10 + $0.20', { on: 0, now: ['1@money'] }) + t.txt(782, 542, '$0.30', { on: 0, now: ['4@money'] }, { s: 'font-size:44px;font-weight:650' }) + t.txt(960, 476, 'must be exact', { on: 4, now: ['4@exact'], wait: '@must' }, B) + t.txt(960, 520, 'a tiny error', { on: 4, wait: '@tiny' }) + t.txt(960, 552, 'is too much', { on: 4, wait: '@tiny' });
    return { s: s };
  };

  // step 13: Decimal from text
  S[13] = function () {
    var s = '', X = 660;
    s += t.sheet(96, 112, 1088, 84, { on: 0, now: ['1@decimal'] }) + code(124, 162, 'from decimal import Decimal', { on: 0, now: ['1@decimal'] }, 396) + t.txt(640, 162, 'is like', F0) + code(740, 162, 'BigDecimal', { on: 0, now: ['1@bigdecimal'] }, 162) + t.txt(916, 162, 'in Kotlin', F0);
    s += t.paper(96, 232, 524, 226, 'From a normal number', RED, { on: 0, now: ['2@normal'] }) + code(124, 340, 'Decimal(0.1)', F0) + code(124, 396, '0.10000000000000000555...', { on: 2, wait: '@normal' }) + t.txt(124, 438, 'It copies the error', { on: 2, wait: '@normal' }) + t.no(580, 330, { on: 2, wait: '@normal' });
    s += t.paper(X, 232, 524, 226, 'From a text', TEAL, { on: 0, now: ['2@text'] }) + code(X + 28, 340, 'Decimal("0.10")', { on: 0, now: ['2@text'] }, 232) + code(X + 28, 396, "Decimal('0.10')", { on: 2, wait: '@text' }) + t.txt(X + 28, 438, 'It is exact', { on: 2, wait: '@text' }) + t.ok(X + 484, 330, { on: 2, wait: '@text' });
    s += t.win(96, 494, 1088, 116, '', 'code', { on: 0, now: ['3@decimal'] }) + code(124, 542, '>>> Decimal("0.10") + Decimal("0.20")', F0) + code(124, 588, "Decimal('0.30')", { on: 3, now: ['3@money'], wait: '@decimal' }, 232) + t.tag('Money: Decimal, from text', 990, 560, { on: 3, now: ['3@text'], wait: '@money' });
    return { s: s };
  };

  // step 14: fee or 25
  S[14] = function () {
    var s = vic(['3@guess'], 176, 440, 2.3), X = 300, F = [['0', 6, '@zero'], ['0.0', 6, '@zero'], ['""', 7, '@text'], ['[]', 7, '@list'], ['None', 7, '@none']];
    s += t.sheet(X, 112, 884, 170, { on: 0, now: ['2@code'] }) + t.sheet(X + 28, 146, 180, 104, { on: 0, now: ['1@fee', '10@fee'] }) + t.txt(X + 118, 184, 'Fee on the bill', F0, M) + t.txt(X + 118, 232, '$0', F0, BIG) + t.ar('M' + (X + 222) + ',198 H' + (X + 292), [X + 304, 198], F0) + part('<rect class="hl" x="' + (X + 314) + '" y="150" width="254" height="96" rx="12"/><rect x="' + (X + 320) + '" y="156" width="242" height="84" rx="10" fill="#F6F8FC" stroke="' + CB + '" stroke-width="2"/><text class="mono" xml:space="preserve" x="' + (X + 334) + '" y="209" style="font-size:38px">fee ' + k.tok.k('or') + ' ' + k.tok.n('25') + '</text>', KP({ on: 0, now: ['2@code', '4@line', '8@or'] })) + t.ar('M' + (X + 576) + ',198 H' + (X + 650), [X + 662, 198], F0) + t.sheet(X + 676, 146, 180, 104, { on: 0, now: ['4@charge', '10@pays'] }) + t.txt(X + 766, 184, 'Customer pays', F0, M) + t.txt(X + 766, 232, '?', { on: 0, off: '10@pays' }, BIG) + t.txt(X + 766, 232, '$25', { on: 10, wait: '@pays' }, BIG);
    s += t.tag('Make a guess', X + 442, 318, { on: 3, off: 5, now: ['3@guess'], wait: '@guess' });
    s += t.paper(X, 350, 884, 248, 'What a condition thinks of a value', TEAL, { on: 0, now: ['5@condition'] }) + t.txt(X + 26, 452, 'Counts as false', F0, B) + F.map(function (q, i) { return part('<rect class="hl" x="' + (X + 224 + i * 124) + '" y="418" width="116" height="56" rx="11"/><rect x="' + (X + 229 + i * 124) + '" y="423" width="106" height="46" rx="8" fill="#F8ECE8" stroke="' + RED + '" stroke-width="1.6"/>' + k.mono(X + 282 + i * 124 - q[0].length * 6.9, 453, t.py(q[0])), KP({ on: q[1], now: [q[1] + q[2]], wait: L(q[1], q[2], i === 1 ? 300 : 0) })); }).join('');
    s += t.txt(X + 26, 554, 'The word or', { on: 8, wait: '@word' }, B) + t.pill(X + 226, 548, 'the first value, if it counts as true', '#EDF1F9', { on: 8, wait: '@first', now: ['8@first'] }) + t.pill(X + 640, 548, 'if not: the second', '#DCE5F4', { on: 9, wait: '@second', now: ['9@second'] });
    return { s: s };
  };

  // step 15: a check for None
  S[15] = function () {
    var s = '', R = [['None', '25', '25', '25'], ['0', '0', '25', '0'], ['6.0', '6.0', '6.0', '6.0']], xs = [130, 330, 640, 900];
    s += t.sheet(96, 112, 1088, 300, { on: 0, now: [] }) + part('<path class="rule" d="M96,184 H1184"/>', KP(F0)) + t.txt(xs[0], 156, 'The fee', F0, B) + code(xs[1], 156, 'fee ?: 25', { on: 0, now: ['1@elvis', '2@operator'] }, 148) + t.txt(xs[1] + 148, 156, '(Kotlin)', F0) + code(xs[2], 156, 'fee or 25', { on: 0, now: ['1@line', '3@line'] }, 148) + t.txt(xs[3], 156, 'check for None', { on: 0, now: [] }, B);
    s += R.map(function (q, i) { var y = 232 + i * 68; return (i ? part('<path class="rule" d="M120,' + (y - 42) + ' H1160"/>', KP(F0)) : '') + (i === 1 ? field(xs[2] - 20, y - 32, 150, 48, '#F8ECE8', { on: 3, now: ['3@zero'], wait: '@replaces' }, RED) + field(xs[3] - 20, y - 32, 150, 48, '#E6F0EA', { on: 5, now: ['5@only', '6@zero'], wait: '@only' }, GREEN) : '') + code(xs[0], y, q[0], { on: 0, now: i === 0 ? ['2@null'] : i === 1 ? ['3@zero', '6@zero'] : [] }, 80) + code(xs[1], y, q[1], { on: 2, wait: i ? L(2, '@null', 300 * i) : '@replaces' }) + code(xs[2], y, q[2], { on: 3, wait: L(3, '@replaces', i * 160) }) + code(xs[3], y, q[3], { on: 5, wait: L(5, '@only', i * 200) }); }).join('') + t.tag('a real zero is gone', 700, 450, { on: 3, off: 4, now: ['3@real'], wait: '@real' });
    s += t.win(96, 450, 1088, 148, 'The repair', 'code', { on: 4, now: ['4@repair'], wait: 0 }) + code(126, 556, '25 if fee is None else fee', { on: 4, now: ['4@none', '5@default'], wait: '@repair' }, 384) + t.txt(560, 556, 'Is the fee None?', { on: 4, now: [], wait: '@question' }, B) + t.tag('Zero is a real value', 1030, 556, { on: 6, now: ['6@check'], wait: '@zero' });
    return { s: s };
  };

  // step 16: two ranges
  S[16] = function () {
    var s = vic(['2@victor'], 176, 440, 2.3), X = 300, row = function (y, n, f) { return [1, 2, 3, 4].slice(0, n).map(function (v, i) { var last = i === n - 1, x = X + 330 + i * 102; return part('<circle cx="' + x + '" cy="' + y + '" r="37" fill="#fff" stroke="#8DA3C4" stroke-width="2.2"' + (last ? ' stroke-dasharray="7 6"' : '') + '/>', KP({ on: f.b0, wait: f.w0 })) + (last ? '' : part('<circle cx="' + x + '" cy="' + y + '" r="37" fill="' + f.c + '"/>', KP({ on: f.b, wait: f.w + i * 260 }))) + part('<g>' + text(x, y + 12, String(v), { a: 'middle', s: 'font-size:34px;font-weight:650' + (last ? '' : ';fill:' + f.tc) }) + '</g>', KP({ on: f.b0, wait: f.w0 })) + (last ? t.no(x + 34, y - 32, { on: f.lb, wait: f.lw }) : ''); }).join(''); };
    s += t.sheet(X, 112, 884, 216, { on: 0, now: ['2@range'] }) + code(X + 28, 160, 'for i in range(1, 3):', { on: 0, now: ['2@loop'] }, 312) + t.txt(X + 28, 262, 'A payment tries', F0) + row(254, 3, { b0: 0, w0: 0, b: 3, w: L(3, '@runs'), c: '#DCE5F4', tc: NAVY, lb: 4, lw: '@leaves' }) + t.tag('Only two times', X + 740, 262, { on: 3, now: ['3@two'], wait: '@two' }) + t.ltag('The last number is out', X + 590, 160, { on: 4, now: ['4@last'], wait: '@last' });
    s += t.sheet(X, 352, 884, 74, { on: 5, now: ['5@kotlin'], wait: '@kotlin' }, '#F6F8FC') + t.txt(X + 28, 397, 'Kotlin has the same with', { on: 5, wait: '@kotlin' }) + code(X + 316, 397, '1 until 3', { on: 5, now: ['5@until'], wait: '@until' }, 148);
    s += t.sheet(X, 450, 884, 156, { on: 6, now: ['6@range'], wait: 0 }) + code(X + 28, 490, 'range(1, 4)', { on: 6, now: ['6@range'], wait: 0 }, 176) + row(545, 4, { b0: 6, w0: L(6, '@three'), b: 6, w: L(6, '@three', 200), c: '#DCE5F4', tc: NAVY, lb: 6, lw: '@four' }) + t.tag('Three tries', X + 784, 522, { on: 6, now: ['6@three'], wait: '@three' });
    return { s: s };
  };

  // step 17: the prompt
  S[17] = function () {
    var s = vic(['1@victor', '3@he'], 190, 440, 2.5), X = 336, G = ['>>> for i in range(1, 4):', '...     print(i * 10)', '...', '10', '20', '30'];
    s += t.win(X, 112, 848, 372, 'uv run python', 'code', { on: 0, now: ['2@prompt'] }) + G.map(function (q, i) { return code(X + 30, 212 + i * 48, q, i < 1 ? { on: 0, now: ['2@type', '3@loop'] } : i < 3 ? { on: 2, wait: L(2, '@type') + i * 400 } : { on: 2, now: ['2@answer'], wait: L(2, '@answer') + (i - 3) * 200 }, i < 2 ? 380 : 60); }).join('');
    s += t.ltag('You type a line', X + 480, 212, { on: 2, now: ['2@type'], wait: '@type' }) + t.ltag('Three rounds', X + 480, 404, { on: 2, now: ['2@answer'], wait: '@answer' });
    s += t.sheet(X, 520, 400, 78, { on: 3, now: ['3@tries'], wait: '@tries' }) + t.txt(X + 200, 567, 'First at the prompt', { on: 3, wait: '@tries' }, BM) + t.ar('M' + (X + 414) + ',559 H' + (X + 424), [X + 436, 559], { on: 3, wait: '@puts' }) + t.sheet(X + 448, 520, 400, 78, { on: 3, now: ['3@file'], wait: '@puts' }) + t.txt(X + 648, 567, 'Then in the file', { on: 3, wait: '@file' }, BM) + t.tag('Not sure? Try it', 190, 590, { on: 4, now: ['4@try'], wait: '@sure' });
    return { s: s };
  };

  // step 18: the six rules
  S[18] = function () {
    var s = '', R = [['Blocks', 'the indent is code', 2, '@indent', '2@indent'], ['Types', 'the type lives on the value', 3, '@type', '3@type'], ['Zero', 'counts as false', 4, '@zero', '4@false'], ['Settings and money', 'names, and Decimal', 5, '@name', '5@decimal'], ['Zero is a real value', 'check for None', 6, '@check', '6@none'], ['A range', 'leaves out its end', 7, '@range', '7@end']];
    var C = [[124, ['if days_late <= 0:', '    return 0.0']], [0, ['"1" + 1', 'TypeError']], [0, ['fee or 25']], [0, ['cap=25.0', 'Decimal("0.10")']], [0, ['fee is None']], [0, ['range(1, 4)', '1, 2, 3']]];
    s += R.map(function (q, i) { var x = 96 + (i % 3) * 370, y = 112 + Math.floor(i / 3) * 252; return t.paper(x, y, 348, 226, q[0], [CB, TEAL, RED, OL, GREEN, NAVY][i], { on: 0, now: [q[4]] }) + C[i][1].map(function (c, j) { return code(x + 26, y + 98 + j * 38, c, F0); }).join('') + t.txt(x + 26, y + 194, q[1], { on: q[2], wait: q[3] }, B); }).join('');
    return { s: s };
  };

  // step 19: the practice
  S[19] = function () {
    var s = vic(['2@hand'], 200, 440, 2.7), X = 400;
    s += t.win(X, 112, 784, 486, 'Your first session', 'code', { on: 0, now: ['1@practice', '2@prompt'] }) + ['uv run python', '>>> 7 / 2', '3.5', '>>> 7 // 2', '3', '>>> total = 120', '>>> total = "paid"'].map(function (q, i) { return code(X + 30, 218 + i * 54, q, { on: i < 2 ? 0 : 1, wait: i < 2 ? 0 : L(1, '@practice') + i * 260, now: i === 0 ? ['2@open'] : i === 1 ? ['2@line'] : [] }, 270); }).join('') + t.tag('Type each line by hand', X + 590, 330, { on: 2, now: ['2@type'], wait: '@type' }) + t.tag('Do not paste', X + 590, 400, { on: 2, now: [], wait: '@hand' });
    return { s: s };
  };
})();

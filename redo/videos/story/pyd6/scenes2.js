/* Steps 11 to 19: the frozen bill, the second run, the drills that join ideas, the test first, the slow pass, the questions, the gaps, the pianist again, the recap. */
(function () {
  var k = KIT, S = k.S, t = k.t, L = t.L, B = t.B, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, tok = k.tok, VI = k.CAST.Victor, BLUE = '#DCE5F4', SAND = '#F0EDE6', OKC = '#E1ECE2', BAD = '#F4E2DD', TAN = '#8793AC', P2 = function (h, q) { return k.part(h, t.KP(q)); };

  S[11] = function () {
    var s = '', X = 96, BILL = function (x, st, q, c) { return t.box(x, 370, 300, 130, q, c ? 'fill:' + c : '') + t.txt(x + 22, 410, 'Bill B-1', q.replace(/ .*/, '') + '~', B) + t.txt(x + 22, 446, 'amount 9.50', q.replace(/ .*/, '') + '~') + t.txt(x + 22, 480, 'status ' + st, q.replace(/ .*/, '') + '~', B); };
    s += t.code(X, 112, 560, 'A data class', [['@dataclass(frozen=' + tok.k('True') + ')', '2@frozen'], [tok.k('class') + ' Bill:', '0 1@class'], ['    id: str', '0'], ['    amount: float', '0'], ['    status: str = ' + tok.s('"due"'), '0']].slice(0, 5), '0 1@data', NAVY).replace(/^/, '');
    s += t.man(VI, 1110, 330, 1.5, '0 2@he', { flip: 1 }, 'Victor') + t.mono(690, 176, 'bill.status = ' + tok.s('"paid"'), '2@change~') + t.no(994, 168, '2@change+300~') + t.ltag('Nobody can change it', 690, 226, '2@nobody');
    s += t.box(X, 420, 300, 130, '3@bill') + t.txt(X + 22, 460, 'Bill B-1', '3@bill~', B) + t.txt(X + 22, 496, 'amount 9.50', '3@bill~') + t.txt(X + 22, 530, 'status due', '3@bill~') + t.a(408, 485, 700, 485, '3@copy~') + t.txt(554, 466, 'replace', '3@copy~', { a: 'middle', s: t.bold }) + t.box(712, 420, 300, 130, '3@copy', 'fill:' + OKC) + t.txt(734, 460, 'Bill B-1', '3@copy~', B) + t.txt(734, 496, 'amount 9.50', '3@copy~') + t.txt(734, 530, 'status paid', '3@new~', B) + t.rtag('One new value', 1184, 576, '3@new');
    s += t.txt(X, 610, 'Kotlin', '4@copy~', B) + t.mono(X + 90, 610, 'bill.copy(status = "paid")', '4@copy~');
    return { s: s };
  };

  S[12] = function () {
    var s = '', H = [87, 262, 52, 92, 70, 180, 88, 64, 78, 90, 58, 95], T2 = { 1: 200, 5: 90 }, Y = 470;
    s += t.txt(96, 140, 'Time for each core drill', '0', B) + P2('<path d="M96,' + Y + ' H880 M96,' + (Y - 100) + ' H880" stroke="#C3CAD8" stroke-width="1.6"/>', 0) + t.note(700, Y - 110, 'target: 2 minutes', 0);
    s += H.map(function (h, i) { var x = 104 + i * 65, slow = T2[i]; return P2('<rect x="' + x + '" y="' + (Y - h) + '" width="' + (slow ? 24 : 44) + '" height="' + h + '" rx="5" fill="' + (slow ? '#E3BBA6' : '#C5D3E8') + '"/>', slow ? '0 1@slowest' : 0) + (slow ? P2('<rect x="' + (x + 28) + '" y="' + (Y - slow) + '" width="24" height="' + slow + '" rx="5" fill="#A9C3AE"/>', '2@second~') : '') + P2(k.small(x + 22, Y + 28, '' + (i + 11), 'middle'), 0); }).join('');
    s += t.tag('The two slowest', 330, 240, '1@slowest') + P2('<rect x="940" y="150" width="26" height="26" rx="5" fill="#E3BBA6"/>' + k.text(980, 171, 'First run'), '1@runs~') + P2('<rect x="940" y="196" width="26" height="26" rx="5" fill="#A9C3AE"/>' + k.text(980, 217, 'Second run'), '2@second~');
    s += t.man(VI, 1050, 420, 1.5, '0 1@victor', {}, 'Victor') + t.card(96, 530, 520, ['The gain is the aim', 'Not the pass alone'], '3@gain', GREEN) + t.ltag('One more time today', 650, 573, '4@more') + t.note(1184, 600, 'Example times', '0', 'end');
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, R = [['Check the data', '2@model'], ['Try again', '3@again'], ['Several calls at once', '4@several']];
    s += t.txt(X, 140, 'Stretch: eight drills', '0 1@eight', B) + [23, 24, 25, 26, 27, 28, 29, 30].map(function (n, i) { return t.bar(X + 250 + i * 60, 112, 50, 42, '' + n, 0, '#7E93B8', '#fff'); }).join('') + t.ltag('Three minutes for each', 846, 133, '1@minutes');
    s += R.map(function (q, i) { return P2('<path d="M' + X + ',' + (184 + i * 146) + ' H1184" stroke="#E1DED7" stroke-width="1.6"/>', q[1] + '~') + t.txt(X, 226 + i * 146, q[0], q[1] + '~', B); }).join('');
    s += t.box(X + 280, 200, 250, 60, '2@negative', 'fill:' + SAND) + t.mono(X + 298, 238, 'amount = -1', '2@negative~') + t.a(640, 230, 700, 230, '2@checks~') + t.mod(830, 230, 230, 'Payment', '2@model', BLUE, 'code') + t.no(990, 230, '2@error~') + t.txt(1016, 239, 'greater_than', '2@error~');
    s += t.mod(X + 380, 392, 200, 'Call 1', '3@call', 0, 'serve') + t.no(X + 480, 360, '3@error~') + t.a(590, 392, 660, 392, '3@again~') + t.txt(625, 372, '0.1 s', '3@again~', { a: 'middle' }) + t.mod(766, 392, 190, 'Call 2', '3@again~', 0, 'serve') + t.ok(861, 360, '3@away~') + t.ltag('Only if it can go away', 900, 392, '3@away');
    s += [0, 1, 2].map(function (i) { return t.bar(X + 280, 484 + i * 38, 230 + [60, 0, 110][i], 30, 'Call ' + (i + 1), { on: 4, wait: L(4, '@several') + i * 140 }, '#C5D3E8'); }).join('') + t.a(740, 536, 796, 536, '4@collects~') + t.box(808, 506, 200, 60, '4@results', 'fill:' + OKC) + t.mono(826, 544, '[2, 4, 6]', '4@results~') + t.ltag('coroutines', 1030, 512, '5@coroutines') + t.ltag('async', 1030, 562, '5@async');
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 96, W = 700;
    s += t.paper(X, 112, W, 84, '', '0 1@fails', RED) + t.mono(X + 26, 163, 'd26: FAIL in 2:10', '0') + t.no(X + W - 40, 154, 0) + t.man(VI, 930, 330, 1.7, '0 2@victor', { pose: 'think' }, 'Victor') + t.ltag('The solution?', 990, 220, '2@solution >3') + t.ltag('First the test', 990, 220, '3@test');
    s += t.code(X, 222, W, 'The test of drill 26', [[tok.k('def') + ' test_d26():', '2@test'], ['    ' + tok.k('assert') + ' d.to_cents(' + tok.s('"84.20"') + ') == 8420', '2@first~ 3@exact']], '2@reads', NAVY) + t.tag('The exact call', 390, 412, '3@exact') + t.tag('The result', 650, 412, '3@result');
    s += t.txt(X, 478, 'Thirty tests pass', '4@thirty~', B) + k.CELLS(X, 496, 29, function (g, i) { return { on: 4, wait: L(4, '@end') + i * 45 }; }, function () { return '#A9C3AE'; }) + [31, 32, 33, 34].map(function (n, i) { return t.bar(X + i * 34, 548, 29, 29, '', { on: 5, wait: L(5, '@four') + i * 100 }, '#D5DBE6'); }).join('') + t.txt(X + 150, 571, 'Four more, optional', '5@optional~') + t.note(1184, 560, 'Example time', '0', 'end') + t.ltag('The test before the solution', 640, 610, '6@test');
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, W = 620, G = [['d07  best  38 s  (target  60 s)', '6@shows'], ['d11  best 104 s  (target 120 s)', '6@best'], ['d12  best 240 s  (target 120 s)', '6@drill 7@above']];
    s += t.txt(X, 142, 'All tests pass', '0 1@green', B) + k.CELLS(X, 160, 29, function () { return { on: 0, now: [] }; }, function (i) { return i === 11 ? '#8FB095' : '#A9C3AE'; }) + P2('<rect x="' + (X + 11 * 34 + 14) + '" y="156" width="37" height="37" rx="9" fill="none" stroke="' + RED + '" stroke-width="3"/>', '3@one~') + t.ltag('Ready? Not yet', 330, 134, '2@not');
    s += t.txt(X, 254, 'Drill 12', '3@drill~', B) + t.txt(X + 110, 254, 'target', '3@target~') + t.bar(X + 200, 226, 240, 40, '2 minutes', '3@target~', '#C5D3E8') + t.txt(X + 110, 306, 'Victor', '3@four~') + t.bar(X + 200, 278, 480, 40, '4 minutes', '3@four~', '#E3BBA6') + t.man(VI, 1120, 294, 1.1, '0 1@victor 3@he', {}, 'Victor') + t.ltag('Right, but not fast', 820, 298, '4@right');
    s += t.code(X, 358, W, 'drill.py --log', G, '5@log', NAVY) + t.a(728, 484, 796, 484, '7@goes~') + t.paper(808, 358, 376, 194, 'For tomorrow', '7@drill', GREEN) + t.row(808, 462, 376, 'Drill 12', '', '7@above') + t.note(1184, 600, 'Example times', '3@four~', 'end');
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 96, W = 720, R = [['A function with a default value', '2@default', 'd05', 1], ['Why money needs exact decimals', '3@money', 'd26', 0], ['Sort a list by one field', '4@sort', 'd12', 0]];
    s += t.txt(X, 142, 'From memory, and no clock', '0 1@clock', B) + t.man(VI, 1040, 330, 1.8, '0 1@himself', { pose: 'think' }, 'Victor');
    s += R.map(function (q, i) { var y = 170 + i * 104; return t.box(X, y, W, 80, q[1]) + t.txt(X + 26, y + 49, q[0], q[1] + '~', B) + (q[3] ? t.ok(X + W - 40, y + 40, q[1] + '+900~') : t.box(X + W - 126, y + 14, 102, 52, '5@weak', 'fill:' + BAD) + t.txt(X + W - 75, y + 48, 'weak', '5@weak~', { a: 'middle', s: t.bold })); }).join('');
    s += t.paper(X, 496, W, 100, '', '5@finds', NAVY) + t.txt(X + 26, 554, 'Drills to repeat', '5@finds~', B) + t.bar(X + 250, 522, 110, 50, 'Drill 26', '5@drill~', '#C5D3E8') + t.bar(X + 376, 522, 110, 50, 'Drill 12', '5@drill~', '#C5D3E8') + t.ltag('A slow pass is not finished', 850, 546, '6@slow');
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 180, Y = 520, U = 78, D = [0, 1, 3, 7], q = ['0', '2@day', '2@three', '2@week'], hi = 170, end = [330, 300, 262, 224], pt = function (d) { return X + d * U * 1.28; }, C = ['#8DA3C4', '#8DA3C4', '#8DA3C4', GREEN];
    s += P2('<path d="M' + X + ',140 V' + Y + ' H1170" stroke="#8793AC" stroke-width="2" fill="none"/>', 0) + t.txt(96, 122, 'What Victor remembers', '0 ', B) + t.txt(1170, Y + 70, 'Days', 0, { a: 'end' });
    s += D.map(function (d, i) { var x0 = pt(d), x1 = i < 3 ? pt(D[i + 1]) : 1160, w = x1 - x0; return P2('<path d="M' + x0 + ',' + hi + ' C' + (x0 + w * .25) + ',' + (hi + (end[i] - hi) * .75) + ' ' + (x0 + w * .55) + ',' + end[i] + ' ' + x1 + ',' + (end[i] + 6) + '" stroke="' + C[i] + '" stroke-width="4.5" fill="none" stroke-linecap="round"/>', i ? { on: 3, wait: L(3, '@gap') + (i - 1) * 300 } : '1@waits~') + (i ? P2('<path d="M' + x0 + ',' + (end[i - 1] + 4) + ' V' + (hi + 12) + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="6 6"/><path d="M' + (x0 - 7) + ',' + (hi + 16) + ' L' + x0 + ',' + (hi + 3) + ' L' + (x0 + 7) + ',' + (hi + 16) + ' Z" fill="' + NAVY + '"/>', { on: 4, wait: L(4, '@effort') + (i - 1) * 250 }) : ''); }).join('');
    s += [['Today', 0], ['1 day', 1], ['3 days', 3], ['A week', 7]].map(function (e, i) { return t.tag(e[0], pt(e[1]) + (i ? 0 : -24), Y + 34, i ? q[i] : '0 1@list'); }).join('') + D.slice(1).map(function (d, i) { return P2('<circle cx="' + pt(d) + '" cy="' + Y + '" r="8" fill="' + NAVY + '"/>', q[i + 1] + '~'); }).join('');
    s += t.ltag('He forgets a little', 600, 380, '3@forget') + t.ltag('It takes effort, so it stays longer', 600, 440, '4@longer') + t.note(1170, Y + 100, 'A sketch, not a measurement', '1@waits~', 'end');
    return { s: s };
  };

  S[18] = function () {
    var a = { x: 336, y: 374, f: 1.3 }, s = '', Z = 640, V = 544;
    s += P2(k.draw('ChoirRoom', a.x, a.y, a.f, {}), 0) + t.who(a, -44, 22, k.PIANIST, '0 3@pianist 5@her', { flip: 1 }) + t.tag('From the first note', 330, 566, '3@first') + t.tag('Only to listen: no', 330, 616, '4@listens');
    s += t.paper(Z, 112, V, 200, 'Victor: drill 12', '0 1@old', NAVY) + t.mono(Z + 26, 212, tok.k('def') + ' sort_ids(bills):', 0) + P2(k.mono(Z + 26, 256, '    ' + tok.k('return') + ' ...') + '<path d="M' + (Z + 66) + ',248 h150" stroke="' + RED + '" stroke-width="3"/>', '0 >2@types') + P2(k.mono(Z + 26, 256, '    ' + tok.k('raise') + ' NotImplementedError'), 99) + t.mono(Z + 26, 256, '    rows = sorted(bills, key=...)', '2@types~') + t.ltag('Deleted', Z + 270, 248, '1@deletes >2@types') + t.ltag('Typed again', Z, 350, '2@again');
    s += t.txt(Z, 426, 'The goal', '5@goal~', B) + t.mod(Z + 130, 476, 260, 'The concert', '5@concert', '#EAE4F0', 'chat') + t.mod(Z + 414, 476, 260, 'The AI code', '6@goal', BLUE, 'code') + t.card(Z, 540, V, ['Longer gaps, and always from memory'], '7@gaps', GREEN);
    return { s: s };
  };

  S[19] = function () {
    var s = '', C = [['Type each drill', 'Never paste', '4@type'], ['Read the test first', 'Then the solution', '5@test'], ['Put each slow pass', 'on the list', '6@slow'], ['Repeat it', 'after a day, 3 days, a week', '7@repeat']];
    s += t.man(VI, 180, 330, 1.9, '0 1@fingers', {}, 'Victor') + t.card(330, 120, 854, ['How does Python get into his fingers?', 'Small functions from memory, with a clock and a test'], '0 2@memory', NAVY);
    s += C.map(function (q, i) { var x = 330 + (i % 2) * 435, y = 236 + Math.floor(i / 2) * 116; return t.box(x, y, 419, 100, q[2]) + P2('<circle cx="' + (x + 44) + '" cy="' + (y + 50) + '" r="22" fill="' + BLUE + '"/>' + k.text(x + 44, y + 58, '' + (i + 1), { a: 'middle', s: t.bold }), q[2] + '~') + t.txt(x + 84, y + 44, q[0], q[2] + '~', B) + t.txt(x + 84, y + 78, q[1], q[2] + '~'); }).join('');
    s += t.box(96, 490, 1088, 110, '8@page', 'fill:' + BLUE) + t.txt(122, 534, 'Your first drill', '8@page~', B) + t.mono(122, 574, 'uv run python pya/drills/drill.py 1', '8@first~') + t.ltag('One minute', 760, 546, '9@minute');
    return { s: s };
  };
})();

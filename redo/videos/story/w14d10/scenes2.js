/* Steps 9 to 12: the one cent, calculated; the check that does not see it; the table of the amounts that find it.
   Navy = the whole cents, teal = what stands after the point. Right code = green, wrong code = red. The table of steps 11 and 12 is the same one, at the same place */
(function () {
  var k = KIT, S = k.S, w = k.work, L = k.when, n = k.nums, N = n.C, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = k.tokd, bold = 'font-weight:650', CLAY = '#C07F6E';
  var on = function (a, b, c, d) { var o = { on: a, now: c || [], wait: b === undefined ? 0 : b }; if (d) o.off = d; return o; }, mix = function (a, b) { return Object.assign({}, a, b); }, RED = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; };
  var ask = function (x, y, W, H, o) { return part('<rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 8.2, '?', { a: 'middle', s: bold }), KP(o)); };
  var chip = function (x, y, W, v, c, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 28) + '" width="' + (W + 12) + '" height="56" rx="13"/>' + n.chip(x, y, W, v, c, 44), KP(o)); };
  var sign = function (x, y, q, o) { return part(text(x, y + 9, q, { a: 'middle', s: bold + ';font-size:26px;fill:#4A5876' }), KP(o)); };
  // dollars times one hundred, and the two ways to a whole number. a: the amount, h: the whole part, z: the rest after the point, r and c: right and wrong result
  function calc(y, a, h, z, r, c, o) {
    var zw = 34 + z.length * 13, x = 96 + 100 + 44 + 76 + 44, wh = 34 + h.length * 14;
    return n.eq(96, y, [{ v: a, c: N.blue, w: 98, o: o.a }, '×', { v: 100, w: 76, o: o.m }]) + sign(x - 22, y, '=', o.m) + (o.ask ? ask(x + 2, y, wh + zw, 44, o.ask) : '') + chip(x, y, wh, h, N.navy, o.h) + chip(x + wh + 2, y, zw, z, N.teal, o.z)
      + part(text(96, y + 73, 'Right: nearest cent', B), KP(o.r0)) + sign(x - 22, y + 65, '=', o.r0) + chip(x, y + 65, wh + 20, r, N.green, o.r) + part(text(96, y + 137, 'Wrong: cut the end', B), KP(o.c0)) + sign(x - 22, y + 129, '=', o.c0) + (o.cask ? ask(x, y + 129, wh + 20, 44, o.cask) : '') + chip(x, y + 129, wh + 20, c, N.clay, o.c);
  }

  // step 9: how a cent gets lost
  S[9] = function () {
    var s = '', X = 96, W = 1088, i, j;
    s += w.ide(X, 96, W, 98, 'Payments.kt: from dollars to cents', on(0)) + w.src(X + 12, 168, W - 24, 1, C.k('val') + ' cents = ' + C.f('rint') + '(usd * ' + C.n('100') + ').' + C.f('toInt') + '()', on(0, 0, [], '1@one#2')) + w.src(X + 12, 168, W - 24, 1, C.k('val') + ' cents = (usd * ' + C.n('100') + ').' + C.f('toInt') + '()', on(1, L(1, '@one#2', 0) + 170, ['1@cents', '2@line']), 'bad');
    // one third, and how a computer counts
    s += w.paper(X, 206, 532, 214, 'You: one third', '#CDB88E', on(3, '@one')) + part(text(X + 26, 312, '1 ÷ 3 =', B), KP(on(3, '@third'))) + part('<text x="' + (X + 124) + '" y="313" style="font-size:30px;font-weight:650;fill:' + N.blue + '">0.333</text>', KP(on(3, '@zero'))) + part('<text x="' + (X + 208) + '" y="313" style="font-size:30px;font-weight:650;fill:#8FA9D8">333333…</text>', KP(on(3, '@never'))) + part(text(X + 26, 376, 'It never ends, so you must stop'), KP(on(3, '@ends', ['3@stop'])));
    s += w.paper(652, 206, 532, 214, 'A computer: halves, quarters, eighths', '#8DA3C4', on(4, 0)) + [[2, '@halves', '1/2'], [4, '@quarters', '1/4'], [8, '@eighths', '1/8']].map(function (q, r) { var g = '', y = 289 + r * 36; for (j = 0; j < q[0]; j++) g += '<rect x="' + (740 + j * 416 / q[0]) + '" y="' + (y - 14) + '" width="' + (416 / q[0] - 4) + '" height="28" rx="6" fill="' + (j ? '#C9D8F2' : N.blue) + '"/>'; return part(text(676, y + 8.2, q[2], B) + g, KP(on(4, q[1]))); }).join('') + part(text(676, 404, 'Most amounts in cents do not fit', B), KP(on(5, '@problem', ['5@amounts'])));
    s += n.eq(X, 262, [{ v: '19.99', c: N.blue, w: 98, o: on(1, '@makes', [], 3) }, '×', { v: 100, w: 76, o: on(1, '@cents', [], 3) }, '=', { v: '1999 cents', big: 1, w: 170, o: on(1, '@dollars', ['1@dollars'], 3) }]) + part(text(560, 270, 'This is what we want'), KP(on(1, '@dollars', [], 3))) + w.ltag('What does the computer have in its memory?', X, 350, on(2, '@computer', ['2@stores'], 3));
    var y = 454;
    s += calc(y, '19.99', '1998', '.9999999999998', '1999', '1998', { a: on(6, '@nineteen', ['6@nineteen']), m: on(6, '@times'), ask: on(6, '@hundred', [], 7), h: on(7, '@one', ['7@one']), z: on(7, '@point', ['7@nines']), r0: on(8, '@right'), r: on(8, '@nearest', ['8@nearest']), c0: on(8, '@wrong'), c: on(8, '@cuts', ['8@cuts']) });
    s += w.ltag('A little less than 1999', 800, y, on(6, '@less', ['6@less'])) + w.ltag('One cent is gone', 580, y + 129, on(8, '@one', ['8@gone']));
    return { s: s, dy: 0 };
  };

  // step 10: green, and the bill stays open
  S[10] = function () {
    k.dir = 'helper'; var s = '', X = 96, R = 652, W = 532;
    s += w.term(X, 104, 1088, 124, 'Terminal', on(0)) + w.typ('ty10', X + 12, 170, 1064, '$ uv run python kotlin/parity.py', on(1), 60, 44) + w.cmd(X + 12, 206, 1064, '23/23 tasks the same; Kotlin JUnit 43 tests, 0 failed', on(1, '@twenty', ['1@same', '2@green']));
    s += k.duo(X, 256, W, 'The check is green', 'It says: both sides are equal', on(1, '@same', ['2@check']), GREEN) + k.duo(X, 372, W, 'The fault is there', 'Each $19.99 loses one cent', on(2, '@there', ['2@fault']), CLAY);
    s += w.paper(R, 256, W, 250, 'The bill of the customer', NAVY, on(0)) + [['To pay', '$19.99', 0, 0, []], ['Kotlin sends', '$19.98', 0, 0, []], ['Still open', '$0.01', 0, 0, ['2@customer']], ['Late fee', '$30.00', 2, '@late', ['2@fee']]].map(function (q, i) { return w.row(R, 350 + i * 45, W, q[0], q[1], on(q[2], q[3], q[4])); }).join('');
    return k.typed({ s: s, dy: 6 }, 2);
  };

  // the table of the amounts, for steps 11 and 12
  var table = function (rows) { return n.table({ x: 96, y: 100, w: 1088, rows: rows, rh: 54, head: 54, cols: [{ t: 'Amount', x: 24 }, { t: 'Times 100 in the computer', x: 170, w: 330, c: N.navy }, { t: 'Right code', x: 560, w: 130, c: N.green }, { t: 'Wrong code', x: 730, w: 130, c: N.clay }, { t: 'Finds the fault?', x: 890, w: 170 }] }); };
  var same = function (T, r, v, o) { return part(n.chip(T.X(3), T.Y(r), 130, v, N.grey), KP(o)); }, verdict = function (T, r, yes, o) { return part(text(T.mid(4) + 14, T.Y(r) + 8.2, yes ? 'Yes' : 'No', { a: 'middle', s: yes ? w.G.s : bold }) + (yes ? k.tick(T.mid(4) - 28, T.Y(r)) : ''), KP(o)); };

  // step 11: forty dollars cannot show it, 19.99 can
  S[11] = function () {
    k.dir = 'helper'; var s = '', X = 96, W = 1088, T = table(['$40.00', '$19.99']), Y = 370;
    s += T.sheet(on(0)) + T.heads(on(0)) + T.names(function (r) { return r ? on(5, '@nineteen') : on(1, '@forty'); }, [['1@forty', '2@forty', '4@cannot'], ['5@nineteen', '6@differs']]);
    s += T.ask(0, 1, on(1, '@forty', [], '2@four')) + T.chip(0, 1, '4000', on(2, '@four', ['2@exactly'])) + T.ask(0, 2, on(1, '@codes', [], '2@thousand')) + T.chip(0, 2, '4000', on(2, '@thousand')) + T.ask(0, 3, on(1, '@codes', [], '3@cut')) + same(T, 0, '4000', on(3, '@cut')) + verdict(T, 0, 0, on(4, '@cannot'));
    s += T.chip(1, 1, '1998.9999999999998', on(5, '@cents')) + T.ask(1, 2, on(5, '@cents', [], '6@one#2')) + T.chip(1, 2, '1999', on(6, '@one#2')) + T.ask(1, 3, on(5, '@cents', [], '6@one#3')) + T.chip(1, 3, '1998', on(6, '@one#3')) + verdict(T, 1, 1, on(6, '@differs'));
    // the two old tasks and the sum, then the large cheese
    s += k.duo(X, 306, 346, 'pay-water-40', '$40.00', on(1, '@forty', [], 5), '#8DA3C4') + k.duo(467, 306, 346, 'pay-power-due', 'A full bill', on(1, '@full', [], 5), '#8DA3C4') + k.duo(838, 306, 346, 'The same cents', 'In both codes', on(1, '@same', ['1@same'], 5), '#CDB88E');
    s += n.eq(96, 452, [{ v: 40, c: N.blue, w: 98, o: on(2, '@forty', ['2@forty'], 5) }, '×', { v: 100, w: 76, o: on(2, '@one', ['2@one'], 5) }, '=', { v: 4000, c: N.navy, w: 98, o: on(2, '@four', ['2@exactly'], 5) }]) + part('<rect class="own" x="470" y="430" width="230" height="44" rx="9" fill="#F6F8FC" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="6 5"/>' + text(585, 460, 'Nothing after it', { a: 'middle' }), KP(on(3, '@nothing', ['3@point'], 5))) + w.ltag('The cut takes nothing away', 730, 452, on(3, '@takes', ['3@takes'], 5));
    s += w.block(X, 510, W, 60, 'The large cheese of Peter: it cannot show a small fault', '#F5ECDB', '#CDB88E', on(4, '@large', ['4@cannot'], 6));
    s += k.duo(X, 306, 530, 'pay-water-19-99', 'The new task: pay $19.99', on(5, '@adds', ['5@task'], 6), NAVY);
    s += w.term(X, 300, W, 182, 'Terminal', on(6)) + w.cmd(X + 12, 364, W - 24, '$ uv run python kotlin/parity.py', on(6)) + w.cmd(X + 12, 398, W - 24, RED('DIFF  pay-water-19-99   ask   checks 10/10 vs 9/10'), on(6, '@differs', ['6@differs']), 1) + w.cmd(X + 12, 432, W - 24, 'db differs: python 1999, kotlin 1998', on(6, '@python', ['6@saved'])) + w.cmd(X + 12, 466, W - 24, RED('23/24 tasks the same'), on(6, L(6, '@python', 0) + 500), 1);
    s += k.duo(X, 506, 346, 'Which one is right?', 'The check does not know', on(7, 0, ['7@which']), '#CDB88E', 0, on(7, '@check')) + k.duo(467, 506, 346, 'Zoe reads the task', 'Python is right', on(7, '@zoe', ['7@zoe']), GREEN, 0, on(7, '@python')) + k.duo(838, 506, 346, 'It proves only', 'The cases that you put in', on(8, '@proves', ['8@only']), NAVY, 0, on(8, '@cases'));
    return { s: s, dy: 0 };
  };

  // step 12: choose the amount yourself
  S[12] = function () {
    var s = '', X = 96, T = table(['$40.00', '$19.99', '$1.13', '$1.25']), y = 446, old = on(0);
    s += T.sheet(old) + T.heads(old) + T.names(function (r) { return r < 2 ? old : r === 2 ? on(1, '@one') : on(5, '@one'); }, [['4@forty'], [], ['1@one', '4@finds'], ['5@one', '6@finds']]);
    s += T.chip(0, 1, '4000', old) + T.chip(0, 2, '4000', old) + same(T, 0, '4000', old) + verdict(T, 0, 0, old) + T.chip(1, 1, '1998.9999999999998', old) + T.chip(1, 2, '1999', old) + T.chip(1, 3, '1998', old) + verdict(T, 1, 1, old);
    s += T.ask(2, 1, on(1, '@thirteen', [], '2@twelve')) + T.chip(2, 1, '112.99999999999999', on(2, '@twelve')) + T.ask(2, 2, on(1, '@thirteen', [], '3@thirteen')) + T.chip(2, 2, '113', on(3, '@thirteen')) + T.ask(2, 3, on(1, '@thirteen', [], '4@twelve')) + T.chip(2, 3, '112', on(4, '@twelve')) + T.ask(2, 4, on(1, '@thirteen', [], '4@finds')) + verdict(T, 2, 1, on(4, '@finds'));
    s += T.ask(3, 1, on(5, '@twenty', [], '6@exactly')) + T.chip(3, 1, '125', on(6, '@exactly')) + T.ask(3, 2, on(5, '@twenty', [], '6@exactly')) + T.chip(3, 2, '125', on(6, L(6, '@exactly', 0) + 200)) + T.ask(3, 3, on(5, '@twenty', [], '6@exactly')) + same(T, 3, '125', on(6, L(6, '@exactly', 0) + 400)) + T.ask(3, 4, on(5, '@twenty', [], '6@nothing')) + verdict(T, 3, 0, on(6, '@nothing'));
    s += calc(y, '1.13', '112', '.99999999999999', '113', '112', { a: on(1, '@one', ['1@one'], 5), m: on(2, '@times', [], 5), ask: on(2, '@hundred', [], '2@one#2'), h: on(2, '@one#2', ['2@twelve'], 5), z: on(2, '@point', ['2@nines'], 5), r0: on(3, '@right', [], 5), r: on(3, '@one', ['3@thirteen'], 5), c0: on(3, '@what', [], 5), cask: on(3, '@what', ['3@give'], '4@one'), c: on(4, '@one', ['4@twelve'], 5) });
    // one and a quarter fits
    s += w.paper(X, 412, 1088, 160, '$1.25 is one and a quarter', '#8DA3C4', on(5, 0, [], 7)) + part('<rect x="122" y="492" width="396" height="44" rx="8" fill="' + N.blue + '"/>' + text(320, 522, '1', { a: 'middle', s: bold + ';fill:#fff' }), KP(on(5, '@one#2', [], 7))) + part('<rect x="540" y="492" width="396" height="44" rx="8" fill="#E3EBF9"/>' + [1, 2, 3].map(function (i) { return '<path d="M' + (540 + i * 99) + ',492 v44" stroke="#fff" stroke-width="4"/>'; }).join('') + '<rect x="540" y="492" width="97" height="44" rx="8" fill="' + N.blue + '"/>' + text(588, 522, '1/4', { a: 'middle', s: bold + ';fill:#fff' }), KP(on(5, '@quarter', [], 7))) + w.txt(962, 522, 'It fits exactly', on(6, '@exactly', [], 7), w.G);
    // all amounts up to one hundred dollars
    s += part(text(X, 432, 'All amounts up to $100', B) + text(1184, 432, '10,000 amounts', { a: 'end', s: bold }) + '<rect x="96" y="450" width="1088" height="56" rx="10" fill="#C9D8F2"/>', KP(on(7, '@tried'))) + part(text(670, 486, '9,427 lose nothing', { a: 'middle' }), KP(on(8, '@lose'))) + part('<rect x="96" y="450" width="62.3" height="56" rx="10" fill="' + N.clay + '"/>', KP(on(8, 0))) + w.txt(X, 548, '573 lose a cent', on(8, '@lose', ['8@cent']), w.BAD) + w.ltag('Take more than one amount', X, 600, on(9, '@more', ['9@more']));
    return { s: s, dy: 0 };
  };
})();

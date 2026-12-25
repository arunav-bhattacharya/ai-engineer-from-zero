/* Steps 9 to 16: the three numbers, the two lines, the till, the two parts in code, twenty-nine again, the test, the place of the fault, the rules. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, MIA = t.MIA, tok = k.tok, TEAL = '#5E9698', PLUM = '#84749B';

  // step 9: right, and of the model
  S[9] = function () {
    var s = '', X = 96, W = 640, R = [['Payment', '107.10', 3, '@payment'], ['Fee for the return', '25.00', 4, '@fees'], ['Late fee', '30.00', 4, '@thirty'], ['Total', '162.10', 5, '@total']], M = ['', '0', '30.00', '162.10'];
    s += t.paper(X, 112, W, 440, 'The money of one case', NAVY, o(0, 0, ['1@money', '2@numbers'])) + t.txt(X + 420, 206, 'Right', o(0), { a: 'end', s: t.bold }) + t.txt(X + W - 60, 206, 'The model', o(0), { a: 'end', s: t.bold });
    s += R.map(function (r, i) { var y = 268 + i * 74, tot = i === 3; return (tot ? t.line('M' + (X + 26) + ',' + (y - 44) + ' H' + (X + W - 26), '#C3CAD8', 1.6, o(0)) : '') + t.txt(X + 26, y, r[0], o(0), tot ? B : undefined) + t.txt(X + 420, y, r[1], o(r[2], r[3]), { a: 'end', s: t.bold }) + (i ? t.txt(X + W - 60, y, M[i], o(6, i === 1 ? '@zero' : i === 2 ? '@model' : '@total', []), { a: 'end', s: i === 1 ? 'font-weight:650;fill:#8E4636' : t.bold }) + (i === 1 ? t.no : t.ok)(X + W - 34, y - 8, o(6, i === 1 ? '@zero' : i === 2 ? '@model' : '@total')) : ''); }).join('');
    s += t.net(960, 210, 1, 'm9', o(0, 0, ['6@model']), 'Model') + t.paper(776, 350, 408, 202, 'Other runs', RED, o(0, 0, ['7@other'])) + t.ok(816, 450, o(7, '@corrects')) + t.txt(844, 458, 'corrects one fee', o(7, '@corrects')) + t.no(816, 502, o(7, '@breaks')) + t.txt(844, 510, 'breaks the other one', o(7, '@breaks'));
    s += t.tag('All three right at the same time', X + W / 2, 598, o(2, '@same', ['2@right', '2@same'])) + t.note(1184, 606, 'Real run of the lab, in dollars', o(0), 'end');
    return { s: s, dy: 4 };
  };

  // step 10: one line, two versions
  S[10] = function () {
    var s = '', X = 96, W = 1088, P = [['Version 1', '- {field}: {now} is wrong. Right: {right}', 21, '@twenty', 116], ['Version 2', '- {field} now: {now}. Right: {right}', 5, '@five', 332]];
    s += P.map(function (p, j) { var y = p[4]; return t.sheet(X, y, W, 196, o(0)) + t.txt(X + 26, y + 46, p[0], o(0), B) + k.part('<rect class="hl" x="' + (X + 170) + '" y="' + (y + 16) + '" width="640" height="46" rx="8"/>' + k.mono(X + 184, y + 46, p[1]), t.KP(j ? o(2, '@changes', ['2@line', '4@second']) : o(0, 0, ['2@line', '4@first']))) + t.ok(X + W - 194, y + 38, o(3, L(3, '@right') + j * 250)) + t.txt(X + W - 26, y + 46, 'right number', o(3, L(3, '@right') + j * 250), { a: 'end' }) + t.cells(X + 44, y + 106, 36, 18, function () { return 'off'; }, { on: 0, off: '4' + p[3], step: 0 }, 34, 42) + t.cells(X + 44, y + 106, 36, 18, function (i) { return i < p[2] ? 'ok' : 'bad'; }, { on: 4, wait: p[3], step: 0 }, 34, 42) + t.txt(X + W - 40, y + 136, p[2] + ' of 36', o(4, p[3]), { a: 'end', s: 'font-size:32px;font-weight:650' }); }).join('');
    s += t.tag('A few words: 16 runs', 300, 584, o(5, '@words', ['5@sixteen'])) + t.tag('A sum needs no words', 680, 584, o(6, '@sum', ['6@sum'])) + t.note(1184, 592, 'Real runs on our computer', o(4, '@twenty'), 'end');
    return { s: s };
  };

  // step 11: the waiter and the till
  S[11] = function () {
    var s = '', C = { x: 340, y: 330, f: 1.26, U: 116, V: 76 };
    s += t.rest(C, o(0), o(0, 0, ['2@waiter', '5@waiter'])) + t.till(900, 300, 4.2, o(0, 0, ['3@till', '4@till'])) + t.tag('The till: adds up the bill', 900, 430, o(3, 0, ['3@till']));
    s += t.chip(1040, 166, 130, '162.10', 'a', o(3, '@right', ['3@right']), { h: 54, mid: 1 }) + t.tag('No sums for the waiter', 340, 546 - 20, o(2, '@nobody', ['2@nobody']));
    s += t.sheet(96, 562, 500, 66, o(0)) + t.net(150, 594, .3, 'm11', o(6, '@model', []), 0) + t.txt(206, 603, 'The model: plan and letter', o(6, '@model', ['6@model']), B) + t.sheet(660, 482, 524, 146, o(0)) + t.txt(686, 532, 'Code: facts and money', o(4, '@code', ['4@code']), B) + t.ok(700, 584, o(4, '@code')) + t.txt(728, 592, 'right each time', o(4, '@code'));
    return { s: s };
  };

  // step 12: the code
  S[12] = function () {
    var s = '', X = 96, W = 1088, w = 260;
    s += t.win(X, 112, W, 216, 'The money, in code', 'code', o(0, 0, ['2@money'])) + t.mono(X + 26, 210, 'late = 30 ' + tok.k('if') + ' plan["pay_date"] &gt; bill["due_date"] ' + tok.k('else') + ' 0', o(2, '@lines')) + t.mono(X + 26, 264, 'total = amount + 25 + late', o(2, L(2, '@lines') + 400));
    s += t.chip(X + 640, 236, 130, 'return 25', 'sum', o(3, '@costs', ['3@twenty']), { h: 46, mid: 1 }) + t.chip(X + 786, 236, 130, 'late 30', 'sum', o(4, '@thirty', ['4@thirty']), { h: 46, mid: 1 }) + t.chip(X + 932, 236, 130, 'total', 'a', o(5, '@total', ['5@total']), { h: 46, mid: 1 });
    s += [['facts', 'code copies them', '1@copies', GREEN, 0], ['plan', 'the model', '6@plan', PLUM, 1], ['money', 'code adds it up', '2@works', GREEN, 0], ['letter', 'the model', '6@letter', PLUM, 1]].map(function (q, i) { return t.paper(X + i * 276, 366, w, 210, q[0], q[3], o(0, 0, [q[2]])) + (q[4] ? t.net(X + i * 276 + 60, 490, .4, 'm12' + i, o(0), 0) : t.txt(X + i * 276 + 36, 498, '{ }', o(+q[2][0], q[2].slice(1)), { s: 'font-size:34px;font-weight:650' })) + t.txt(X + i * 276 + 26, 552, q[1], o(+q[2][0], q[2].slice(1)), B); }).join('') + t.note(X, 622, 'Code of the lab, shortened', o(0));
    return { s: s };
  };

  // step 13: as many runs, fewer tokens
  S[13] = function () {
    var s = '', X = 96, W = 700, bar = function (y, n, v, max, w, c, on, wt, nw) { return t.txt(X + 26, y + 8, n, o(0), B) + t.line('M' + (X + 190) + ',' + y + ' h350', '#EEF0F4', 34, o(0)) + k.part('<rect x="' + (X + 178) + '" y="' + (y - 17) + '" width="' + 374 * v / max + '" height="34" rx="8" fill="' + c + '"/>', t.KP(o(on, wt))) + t.txt(X + W - 26, y + 8, w, o(on, wt), { a: 'end', s: t.bold }); };
    s += t.paper(X, 112, W, 226, 'Solved runs, of 36', GREEN, o(0, 0, ['1@runs'])) + bar(222, 'Loop', 29, 36, '29', '#8DA3C4', 1, '@loop') + bar(286, 'New graph', 29, 36, '29', '#93AB90', 1, '@twenty');
    s += t.paper(X, 370, W, 226, 'Tokens for all runs', NAVY, o(0, 0, ['2@tokens'])) + bar(480, 'Loop', 300693, 300693, '300,693', '#8DA3C4', 2, '@tokens') + bar(544, 'New graph', 59368, 300693, '59,368', '#93AB90', 2, '@one');
    s += t.card(836, 112, 348, ['The words of the line', 'do not matter now'], o(3, '@words', ['3@matter']), GREEN) + t.paper(836, 246, 348, 350, '7 runs still stop', RED, o(0, 0, ['4@seven'])) + t.cells(880, 344, 7, 7, function () { return 'bad'; }, { on: 4, wait: '@seven', step: 60 }, 32, 40) + t.txt(862, 432, 'First: add an account', o(5, '@add'), B) + t.net(934, 500, .5, 'm13', o(5, '@model', ['5@model']), 'Small model') + t.txt(1000, 508, 'does not see it', o(5, '@see')) + t.note(X, 634, 'Real runs on our computer', o(1, '@loop'));
    return { s: s };
  };

  // step 14: two ways to repair
  S[14] = function () {
    var s = '', col = function (x, ti, all, c, nw) { return t.paper(x, 112, 524, 384, ti, c, o(0, 0, nw)) + ['plan', 'letter'].map(function (n, i) { var re = all || i; return t.txt(x + 26, 216 + i * 62, n, o(0), B) + t.chip(x + 170, 186 + i * 62, 230, all ? 'model, again' : i ? 'model, again' : 'saved', all || i ? 'q' : 'a', o(all ? 3 : 2, all ? L(3, '@all') + i * 200 : L(2, '@one') + i * 200), { h: 48, mid: 1 }); }).join('') + t.line('M' + (x + 26) + ',318 H' + (x + 498), '#E1DED7', 1.4, o(0)) + t.txt(x + 26, 372, 'Solved', o(0)) + t.txt(x + 498, 372, '29 of 36', o(4, '@same'), { a: 'end', s: t.bold }) + t.txt(x + 26, 440, 'Calls, runs that both solved', o(0)) + t.txt(x + 498, 440, '100', o(5, '@hundred'), { a: 'end', s: 'font-size:34px;font-weight:650' }); };
    s += col(96, 'Repair only the failed part', 0, NAVY, ['2@one']) + col(660, 'Repair all parts', 1, TEAL, ['3@all']);
    s += t.sheet(96, 528, 1088, 84, o(0)) + t.txt(122, 580, 'What made it cheap?', o(0), B) + t.ok(450, 572, o(6, '@prompts')) + t.txt(478, 580, 'small prompts', o(6, '@prompts', ['6@small']), B) + t.ok(720, 572, o(6, '@code')) + t.txt(748, 580, 'two parts in code', o(6, '@code'), B) + t.tag('No saving', 1084, 571, o(5, '@both', ['5@exactly'])) + t.note(1160, 640, 'Real runs on our computer', o(4, '@same'), 'end');
    return { s: s, dy: -2 };
  };

  // step 15: a fault at the start, a fault at the end
  S[15] = function () {
    var s = '', X = 96, W = 1088, N = ['plan', 'money', 'letter'], row = function (y, ti, f, on, nw, wt) { return t.paper(X, y, W, 210, ti, f ? GREEN : RED, o(0, 0, nw)) + N.map(function (n, i) { var x = X + 30 + i * 270; return t.chip(x, y + 92, 214, n, 'w', o(0, 0, [], i < f ? undefined : i === f ? on + wt : i === 1 ? '3@money' : '3@letter'), { h: 80, mid: 1 }) + (i >= f ? t.chip(x, y + 92, 214, n, 'bad', o(i === f ? on : 3, i === f ? wt : i === 1 ? '@money' : '@letter', f ? ['5@letter'] : [on + wt]), { h: 80, mid: 1 }) : '') + (i < 2 ? t.ar('M' + (x + 222) + ',' + (y + 132) + ' h24', [x + 260, y + 132], o(0)) : ''); }).join(''); };
    s += row(112, 'Our real runs: a fault at the start', 0, 2, ['1@repair', '2@part'], '@plan') + t.txt(1022, 252, 'all again', o(3, '@again'), { a: 'middle', s: t.bold }) + t.txt(1022, 218, 'no saving', o(3, '@anyway'), { a: 'middle' });
    s += row(350, 'A fault at the end', 2, 5, ['4@end'], '@letter') + t.txt(1022, 490, '1 call, not 4', o(5, '@one'), { a: 'middle', s: t.bold }) + t.txt(1022, 456, 'big saving', o(5, '@four'), { a: 'middle' });
    s += t.tag('First look where your runs fail', 640, 602, o(6, '@look', ['6@look', '6@fail']));
    return { s: s, dy: 4 };
  };

  // step 16: the graph and the rules
  S[16] = function () {
    var s = '', R = [['Split by what each part reads', 2, '@split'], ['A key for each part', 3, '@key'], ['Copies and sums: code', 4, '@code'], ['Measure where the faults are', 5, '@measure']];
    s += t.graph(130, 106, { facts: o(0, 0, ['2@parts', '4@copy']), plan: o(0, 0, ['2@parts']), money: o(0, 0, ['2@parts', '4@sum']), letter: o(0, 0, ['2@parts', '1@write']) }, { fl: o(0), pm: o(0), ml: o(0), pl: o(0) }, { facts: GREEN, money: GREEN, plan: PLUM, letter: PLUM }) + t.person(MIA, 1080, 356, 1.8, o(0, 0, ['1@app']), {}, 'Mia');
    s += t.sheet(96, 462, 1088, 118, o(0)) + R.map(function (q, i) { var x = i % 2 ? 690 : 136, y = 508 + (i > 1 ? 44 : 0); return t.ok(x, y - 8, o(q[1], q[2])) + t.txt(x + 28, y, q[0], o(q[1], q[2]), B); }).join('') + t.tag('Your task: change one line, and measure again', 640, 616, o(6, '@task', ['6@change', '6@measure']));
    return { s: s };
  };
  t.lazy({"1": ["Checker", "The loop"], "6": ["Checker", "Prompt of money"], "9": ["Other runs"], "12": ["The money, in code"], "13": ["7 runs still stop"]});
})();

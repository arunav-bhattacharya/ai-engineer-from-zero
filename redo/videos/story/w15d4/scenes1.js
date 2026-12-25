/* Steps 1 to 8: the report, the restaurant, the four parts, the graph, the key, the two rounds, the salad, five of thirty-six. */
(function () {
  var k = KIT, S = k.S, t = k.w, o = t.o, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, MIA = t.MIA, TEAL = '#5E9698', PLUM = '#84749B';
  var COOK = { top: '#F1EEE8', topD: '#CBD3E0', hair: '#8A5A3C', cut: 'crop', beard: 1, wears: 'shirt', apron: '#93AB90', pants: '#46506A', pantsD: '#384158' };

  // step 1: eleven fields, one wrong fee
  S[1] = function () {
    var s = '', X = 280, W = 520, F = ['payment_id', 'bill_id', 'return_code', 'amount', 'action', 'from_account', 'pay_date', 'return fee', 'late fee', 'total', 'letter'], Y = 840;
    s += t.person(MIA, 166, 400, 1.8, o(0, 0, ['1@mia']), {}, 'Mia') + t.paper(X, 112, W, 500, 'Report: a payment that came back', NAVY, o(0, 0, ['2@report', '4@report']));
    s += F.map(function (n, i) { var x = X + 24 + (i % 2) * 242, y = 186 + Math.floor(i / 2) * 68, bad = i === 7; return t.chip(x, y, i === 10 ? 472 : 230, n, 'w', o(1, L(1, '@report') + i * 70, i === 9 ? ['2@total'] : i === 10 ? ['2@letter'] : i === 8 || i === 7 ? ['2@fees'] : [], bad ? '3@wrong' : '4@again'), { h: 52 }) + (bad ? t.chip(x, y, 230, n, 'bad', o(3, '@wrong', ['3@wrong', '3@fee', '6@number'], '4@again'), { h: 52 }) : '') + t.chip(x, y, i === 10 ? 472 : 230, n, 'q', o(4, '@again'), { h: 52 }); }).join('');
    s += t.paper(Y, 112, 344, 210, 'Checker', GREEN, o(0, 0, ['3@checker'])) + t.txt(Y + 26, 216, '10 fields', o(3, '@reads')) + t.ok(Y + 170, 208, o(3, '@reads')) + t.txt(Y + 26, 266, 'return fee', o(3, '@wrong'), B) + t.no(Y + 170, 258, o(3, '@wrong'));
    s += t.paper(Y, 354, 344, 258, 'The loop', TEAL, o(0, 0, ['5@loop'])) + t.txt(Y + 26, 454, 'Solves 29 of 36 runs', o(5, '@twenty'), B) + t.txt(Y + 26, 504, '1 wrong number:', o(6, '@number')) + t.txt(Y + 26, 536, 'writes 11 fields again', o(6, '@number'), B) + t.tag('Can it write less?', Y + 172, 580, o(7, 0, ['7@less']));
    return { s: s, dy: 6 };
  };

  // the restaurant
  var C = { x: 366, y: 366, f: 1.32, U: 116, V: 76 }, K = { x: 944, y: 288, f: .9, U: 118, V: 76 };
  t.rest = function (R, mia, waiter) { return t.room('Cafe', R, o(0)) + t.thing('Seated', R, -34, -34, mia, { who: MIA }, 0, 40) + t.thing('CafeTable', R, 0, -34, o(0), { r: 17 }) + t.thing('Waiter', R, 44, -20, waiter, { pose: 'stand', flip: 1 }, 0, 40); };
  // step 2: the steak goes back
  S[2] = function () {
    var s = '';
    s += t.rest(C, o(0, 0, ['1@mia', '2@her']), o(0, 0, ['2@waiter'])) + t.tag('Mia', 206, 594, o(0, 0, ['1@mia'])) + t.tag('The waiter', 360, 594, o(0, 0, ['2@waiter']));
    s += t.room('Kitchen', K, o(0)) + t.who(K, 26, 12, COOK, o(0, 0, ['3@kitchen', '6@kitchen']), {}) + t.tag('The kitchen', 1096, 414, o(0, 0, ['3@kitchen', '6@kitchen']));
    s += t.plate('steak', 746, 520, 3.4, o(3, '@steak', ['3@steak', '5@steak', '6@steak'])) + t.plate('salad', 912, 520, 3.4, o(3, '@salad', ['3@salad', '6@salad'])) + t.till(1096, 546, 1.9, o(0, 0, ['4@till']));
    s += t.tag('The steak', 746, 594, o(3, '@steak', ['3@steak'], '5@back')) + t.tag('Goes back', 746, 594, o(5, '@back', ['5@back', '6@again'])) + t.tag('The salad', 912, 594, o(3, '@salad', ['3@salad'], '6@stays')) + t.tag('Stays', 912, 594, o(6, '@stays', ['6@stays'])) + t.tag('The till', 1096, 610, o(0, 0, ['4@till']));
    s += t.ar('M716,474 C690,440 700,410 742,398', [754, 394], o(5, '@back'), RED, { a: -18 });
    return { s: s };
  };

  // step 3: four parts
  S[3] = function () {
    var s = '', X = 96, Y = 440, V = 744, P = [['1. facts', 'copies the payment, the bill, the code', 4, '@facts', TEAL], ['2. plan', 'what to do, from which account, when', 4, '@plan', PLUM], ['3. money', 'two fees and the total', 5, '@money', RED], ['4. letter', 'the words to the customer', 6, '@letter', NAVY]];
    s += t.win(X, 112, 290, 500, 'Code reads', 'code', o(0, 0, ['2@code'])) + [['payment', '@payment'], ['bill', '@bill'], ['accounts', '@accounts'], ['rules', '@rules']].map(function (q, i) { return t.chip(X + 24, 196 + i * 84, 242, q[0], 'a', o(2, q[1], ['2' + q[1]]), { h: 58 }); }).join('') + t.ar('M396,360 H416', [428, 360], o(3, '@model'));
    s += t.sheet(Y, 112, V, 500, o(0)) + t.txt(Y + 26, 158, 'The model writes', o(0), B) + t.net(Y + V - 70, 156, .42, 'm3', o(0, 0, ['3@model']), 0);
    s += P.map(function (q, i) { return t.chip(Y + 24, 206 + i * 98, V - 48, '', 'off', o(0, 0, [], q[2]), { h: 82, dash: 1 }) + t.card(Y + 24, 204 + i * 98, V - 48, [q[0], q[1]], o(q[2], q[3], [q[2] + q[3]]), q[4]); }).join('');
    return { s: s, dy: 4 };
  };

  // step 4: the graph
  S[4] = function () {
    var s = '', X = 220;
    s += t.win(96 - 16, 230, 124, 150, 'Data', 'data', o(0, 0, ['1@data'])) + t.txt(98, 324, 'read', o(0)) + t.txt(98, 354, 'by code', o(0)) + t.ar('M210,280 H228 V165 H234', [246, 165], o(1, '@data')) + t.ar('M210,330 H228 V365 H234', [246, 365], o(1, '@data'));
    s += t.graph(X + 30, 118, { facts: o(0, 0, ['1@facts', '6@part']), plan: o(0, 0, ['1@plan', '2@plan']), money: o(0, 0, ['2@money', '6@part']), letter: o(0, 0, ['3@letter']) }, { fl: o(3, '@reads'), pm: o(2, '@needs'), ml: o(3, '@reads'), pl: o(3, '@reads') }, { facts: TEAL, plan: PLUM, money: RED, letter: NAVY });
    s += t.tag('A graph', 1130, 318, o(4, '@graph', ['4@graph'])) + t.paper(96, 486, 1088, 128, '', GREEN, o(0, 0, ['5@checker'])) + t.txt(122, 558, 'Checker', o(0), B) + t.chip(260, 524, 270, 'return fee: wrong', 'bad', o(5, '@fault', ['5@field']), { h: 54 }) + t.chip(548, 524, 220, 'total: wrong', 'bad', o(5, L(5, '@fault') + 300), { h: 54 }) + t.ar('M784,551 H832', [844, 551], o(6, '@knows')) + t.tag('Both belong to money', 1006, 551, o(6, '@part', ['6@part']));
    return { s: s, dy: 2 };
  };

  // step 5: from the prompt to the key
  S[5] = function () {
    var s = '', X = 96;
    s += t.paper(X, 112, 330, 250, 'The prompt of money', RED, o(0, 0, ['2@prompt', '6@prompt'])) + t.txt(X + 26, 212, 'Work out the fees', o(0)) + t.txt(X + 26, 246, 'and the total.', o(0)) + t.txt(X + 26, 296, 'Data: amount, plan ...', o(0)) + t.txt(X + 26, 340, 'return fee is wrong', o(6, '@changes', ['6@changes']), { s: 'font-weight:650;fill:#8E4636' });
    s += t.ar('M436,238 H478', [490, 238], o(2, '@key')) + t.sheet(502, 160, 230, 156, o(0)) + t.txt(617, 204, 'Key', o(0), { a: 'middle', s: t.bold }) + t.chip(526, 226, 182, 'a7c1 09', 'sum', o(2, '@key', ['2@key', '4@key'], '6@changes'), { h: 58, mid: 1 }) + t.chip(526, 226, 182, '52fe 81', 'bad', o(6, '@changes', ['6@key']), { h: 58, mid: 1 }) + t.ar('M744,238 H784', [796, 238], o(3, '@saved'));
    s += t.win(808, 112, 376, 250, 'Saved results', 'data', o(0, 0, ['3@saved', '4@looks']), '#F6EBE7') + [['e310 44', 'facts'], ['9b02 7d', 'plan'], ['a7c1 09', 'money']].map(function (q, i) { return t.chip(832, 184 + i * 56, 160, q[0], 'sum', i < 2 ? o(0) : o(3, '@saved', ['4@key', '5@saved']), { h: 44, mid: 1 }) + t.txt(1014, 214 + i * 56, q[1], i < 2 ? o(0) : o(3, '@result')); }).join('');
    s += t.sheet(X, 400, 524, 200, o(0)) + t.txt(X + 26, 448, 'The key is there', o(5, '@there'), B) + t.chip(X + 24, 476, 476, 'take the saved result: no call', 'a', o(5, '@takes', ['5@takes']), { h: 60 }) + t.ok(X + 476, 440, o(5, '@there'));
    s += t.sheet(660, 400, 524, 200, o(0)) + t.txt(686, 448, 'The key is new', o(6, '@key'), B) + t.chip(684, 476, 476, 'the model writes the part again', 'q', o(6, '@runs', ['6@runs']), { h: 60 }) + t.note(X, 632, 'Example keys', o(0));
    return { s: s };
  };

  // step 6: two rounds
  S[6] = function () {
    var s = '', X = 96, W = 760, xs = [X + 250, X + 510], R = ['facts', 'plan', 'money', 'letter'], y = function (i) { return 232 + i * 88; };
    s += t.paper(X, 112, W, 490, '', NAVY, o(0, 0, ['1@case'])) + t.txt(X + 26, 156, 'Part', o(0), B) + t.txt(xs[0], 156, 'First round', o(0), B) + t.txt(xs[1], 156, 'Second round', o(0), B);
    s += R.map(function (n, i) { var m = i === 2, re = i > 1; return t.txt(X + 26, y(i) + 8, n, o(0), B) + t.chip(xs[0], y(i) - 30, 226, 'model writes', 'q', o(2, L(2, '@writes') + i * 200, []), { h: 60, mid: 1 }) + (re ? t.chip(xs[1], y(i) - 30, 226, 'model writes', 'q', o(m ? 5 : 6, '@runs', [m ? '5@runs' : '6@runs']), { h: 60, mid: 1 }) : t.chip(xs[1], y(i) - 30, 226, 'saved', 'a', o(7, i ? '@plan' : '@facts', ['7@keep']), { h: 60, mid: 1 })); }).join('');
    s += t.no(xs[0] + 204, y(2), o(2, '@wrong')) + t.paper(884, 112, 300, 218, 'Checker', RED, o(0, 0, ['2@fields'])) + t.txt(910, 214, 'return fee', o(2, '@wrong')) + t.no(1130, 206, o(2, '@wrong')) + t.txt(910, 258, 'total', o(2, L(2, '@wrong') + 250)) + t.no(1130, 250, o(2, L(2, '@wrong') + 250)) + t.txt(910, 304, 'both in money', o(3, '@money'), B);
    s += t.paper(884, 362, 300, 240, 'Prompt of money', NAVY, o(0, 0, ['4@prompt'])) + t.chip(906, 440, 256, '+ the fault', 'bad', o(4, '@fault', ['4@fault']), { h: 52 }) + t.txt(910, 542, 'so: a new key', o(5, '@key'), B) + t.txt(910, 578, 'letter: new, too', o(6, '@letter'));
    return { s: s, dy: 4 };
  };

  // step 7: the salad is the saved result
  S[7] = function () {
    var s = '', X = [260, 640, 1020], F = 404, W = 320, up = function (i, op) { return t.ar('M' + X[i] + ',' + (F - 12) + ' V356', [X[i], 344], op, NAVY, { a: -90 }); };
    s += t.plate('salad', X[0], 236, 4.6, o(0, 0, ['1@salad'])) + t.plate('steak', X[1], 236, 4.6, o(0, 0, ['2@steak'])) + k.part('<ellipse class="halo" cx="' + X[2] + '" cy="264" rx="66" ry="24"/>' + k.draw('Waiter', X[2], 264, 1.8, { pose: 'stand' }), t.KP(o(0, 0, ['3@waiter']))) + t.chip(X[2] + 66, 190, 96, 'order', 'bad', o(3, '@wrong', ['3@order']), { h: 44, mid: 1 });
    ['The salad stays', 'The steak goes back', 'A wrong order'].forEach(function (q, i) { s += t.tag(q, X[i], 318, o(0)); });
    s += t.win(X[0] - W / 2, F, W, 116, 'Saved result', 'data', o(1, '@saved', ['1@saved', '5@saved']), '#F6EBE7') + t.txt(X[0] - W / 2 + 24, F + 90, 'no call', o(1, '@result'), B) + up(0, o(1, '@saved')) + t.paper(X[1] - W / 2, F, W, 116, 'The part with the fault', RED, o(2, '@part', ['2@fault'])) + t.txt(X[1] - W / 2 + 26, F + 96, 'runs again', o(2, '@fault'), B) + up(1, o(2, '@part')) + t.paper(X[2] - W / 2, F, W, 116, 'A fault in the plan', PLUM, o(4, '@fault', ['4@plan'])) + t.txt(X[2] - W / 2 + 26, F + 96, 'all of it again', o(4, '@plan'), B) + up(2, o(4, '@fault'));
    s += t.sheet(100, 548, 1080, 76, o(0)) + t.no(136, 586, o(5, '@crash')) + t.txt(164, 594, 'After a crash', o(5, '@crash'), B) + t.ar('M346,586 H396', [408, 586], o(6, '@takes')) + t.txt(428, 594, 'the graph takes the saved results and goes on', o(6, '@takes'));
    return { s: s };
  };

  // step 8: the solved runs
  S[8] = function () {
    var s = '', X = 96, W = 1088, row = function (y, ti, n, on, w, c, nw) { return t.paper(X, y, W, 206, ti, c, o(0, 0, nw)) + t.cells(X + 44, y + 96, 36, 18, function () { return 'off'; }, { on: 0, off: on + w, step: 0 }, 36, 44) + t.cells(X + 44, y + 96, 36, 18, function (i) { return i < n ? 'ok' : 'bad'; }, { on: on, wait: w, step: 0 }, 36, 44) + t.txt(X + W - 40, y + 118, n + ' of 36', o(on, w), { a: 'end', s: 'font-size:34px;font-weight:650' }); };
    s += row(112, 'The loop: one long prompt', 29, 4, '@twenty', TEAL, ['1@loop', '4@loop']) + row(342, 'The graph: four small prompts', 5, 5, '@five', NAVY, ['1@graph', '5@graph']) + t.tag('The same model', 960, 148, o(2, '@same', ['2@same'])) + t.tag('More or fewer?', 940, 378, o(3, 0, ['3@guess'], 5));
    s += t.tag('No wrong report goes out', 280, 590, o(6, '@wrong', ['6@wrong'])) + t.tag('31 runs stop', 560, 590, o(6, '@stop', ['6@stop'])) + t.note(1160, 598, 'Real runs on our computer', o(4, '@twenty'), 'end');
    return { s: s };
  };
})();

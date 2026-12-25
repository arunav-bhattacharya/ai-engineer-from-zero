/* Steps 9 to 16: three ends, the red light, the guess, the numbers, the price, the circle, the larger model, the rules. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP, BLUE = '#6E86AB';

  S[9] = function () {
    var s = h.net(170, 330, 1.05, 'b9', { on: 0, now: ['1@run'] }, 'One run'), Q = [['Solved', 'Each field and the letter are right', 2, '@solved', GREEN, 'Nobody has a problem'], ['Stopped', 'It says: I did not finish', 3, '@stopped', BLUE, ''], ['Wrong out', 'It leaves as if it is good', 5, '@wrong', RED, '']];
    Q.forEach(function (q, i) { var y = 124 + i * 166; s += h.ar('M288,330 C330,330 330,' + (y + 47) + ' 364,' + (y + 47), [376, y + 47], { on: 1, wait: L(1, '@three') + i * 200 }) + h.card(392, y, 420, [q[0], q[1]], { on: i ? q[2] : 2, now: [q[2] + q[3]].concat(i === 2 ? ['5@good'] : []), wait: q[3] }, q[4]); });
    s += h.ok(776, 152, { on: 2, wait: '@right' }) + h.no(776, 484, { on: 5, wait: '@answer' });
    s += h.ar('M826,337 H888', [900, 337], { on: 4, wait: '@person' }) + h.person('Mia', 980, 366, 1.05, { on: 4, now: ['4@person'], wait: '@person' }, {}, 'A person takes it');
    s += h.ar('M826,503 H888', [900, 503], { on: 6, wait: '@customer' }) + h.person(h.CUST, 980, 536, 1.05, { on: 6, now: ['6@customer'], wait: '@customer' }, {}, 'Customer trusts it') + h.tag('Nobody sees it', 1100, 624, { on: 6, now: ['6@nobody'], wait: '@nobody' });
    return { s: s, dy: -6, go: { 1: function (m) { if (m) k.pulse('b9', m, [L(1, '@run')]); } } };
  };

  S[10] = function () {
    var a = k.w15road(), R = a.R, s = a.s, c1 = h.at(R, -104, 12), c2 = h.at(R, 104, 24), p = h.at(R, -52, -28, 4);
    s += part(k.halo(c1[0], c1[1], 78, 40) + draw('Car', c1[0], c1[1], R.f * .92, { c: 'blue' }), KP({ on: 0, now: ['2@car'] })) + h.thing('TrafficLight', R, 46, -14, 4, { on: 0, now: [] }, { on: 'red' });
    s += k.solid(draw('Figure', p[0], p[1], 1.35, Object.assign({}, k.CAST.Tom, { pose: 'raise' })), { on: 2, now: ['2@driver'], wait: '@driver' }, k.halo(p[0], p[1], 34, 15));
    s += part(k.halo(c2[0], c2[1], 78, 40) + draw('Car', c2[0], c2[1], R.f * .92, { c: 'brick' }), KP({ on: 4, now: ['4@driver', '5@driver'], wait: '@driver' }));
    s += h.tag('Stops, asks for help', 212, 560, { on: 2, now: ['2@help'], wait: '@stops' }, [p[0], p[1] + 4]) + h.tag('Passes a red light', 560, 604, { on: 4, now: ['4@red'], wait: '@passes' }, h.at(R, 104, 6, 0));
    s += h.card(760, 130, 424, ['Stopped run', 'A bad day, but nobody is hurt', 'A person takes the case'], { on: 3, now: ['3@day', '3@nobody'], wait: '@bad' }, BLUE) + h.card(760, 320, 424, ['Wrong answer goes out', 'It drives on as if all is well', 'Nobody sees the fault'], { on: 5, now: ['5@wrong'], wait: '@wrong' }, RED) + h.tag('Fear this number most', 972, 502, { on: 6, now: ['6@fear'], wait: '@fear' });
    return { s: s };
  };

  S[11] = function () {
    var s = h.person('Mia', 150, 390, 1.75, { on: 0, now: ['1@mia', '2@she'] }), i, j;
    s += h.btxt(400, 150, '12 cases', { on: 0, now: ['2@cases'] });
    for (j = 0; j < 3; j++) { s += h.txt(290, 218 + j * 78, 'Run ' + (j + 1), { on: j ? 2 : 0, wait: j ? L(2, '@three') + j * 200 : 0 }); for (i = 0; i < 12; i++) s += part(k.cell(430 + i * 66, 210 + j * 78, 'blue', 54), KP({ on: j ? 2 : 0, wait: j ? L(2, '@three') + j * 200 + i * 40 : 0 })); }
    s += h.tag('36 runs', 794, 444, { on: 3, now: ['3@thirty'], wait: '@thirty' }) + h.box(null, 'How many are solved?', 594, 510, 400, { on: 4, now: ['4@guess', '5@solved'], wait: '@guess' }, 76);
    return { s: s, dy: 8 };
  };

  S[12] = function () {
    var s = h.btxt(85, 136, '36 runs of the helper of today', { on: 0 }), kind = function (i) { return i < 7 ? ['ok', 1, '@seven'] : i < 21 ? ['blue', 2, '@fourteen'] : ['bad', 3, '@fifteen']; };
    s += h.cells(85, 160, 6, 36, function (i) { return kind(i); }, {}, 56, 25, 10);
    [['Solved', 7, 1, '@seven', '#5B8A62'], ['Stopped', 14, 2, '@fourteen', '#8DA3C4'], ['Wrong out', 15, 3, '@fifteen', RED]].forEach(function (q, i) { var y = 160 + i * 88, o = { on: q[2], now: [q[2] + q[3]].concat(i === 2 ? ['4@two'] : []), wait: q[3] };
      s += h.btxt(560, y + 36, q[0], { on: 0, now: o.now }) + part('<rect x="700" y="' + y + '" width="400" height="54" rx="8" fill="#EEF0F5"/>', KP({ on: 0 })) + h.bar(700, y, q[1] / 15 * 400, 54, { on: q[2], wait: q[3] }, q[4]) + h.btxt(1122, y + 36, String(q[1]), { on: q[2], wait: q[3] }); });
    s += h.tag('2 times as many', 900, 448, { on: 4, now: ['4@two'], wait: '@two' });
    s += part('<path d="M548,264 H536 V374 H548" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 5, wait: '@group' })) + h.card(560, 482, 624, ['One success rate: 7 of 36', 'It puts stopped and wrong into one group'], { on: 5, now: ['5@rate', '5@group'], wait: '@success' }, NAVY);
    s += h.tag('A stop that becomes a wrong answer is worse', 872, 616, { on: 6, now: ['6@worse'], wait: '@change' });
    return { s: s };
  };

  S[13] = function () {
    var s = h.btxt(85, 144, 'Tokens of all 36 runs', { on: 0, now: ['2@all'] }) + part('<rect x="85" y="164" width="1099" height="72" rx="10" fill="#EEF0F5"/>', KP({ on: 0 })), i;
    s += h.bar(85, 164, 1099, 72, { on: 2, wait: '@three' }, '#8DA3C4') + h.btxt(1184, 144, '296,114', { on: 2, wait: '@three' }, 'end');
    for (i = 1; i < 7; i++) s += part('<rect x="' + (85 + i * 157 - 3) + '" y="160" width="6" height="80" fill="#FBFAF7"/>', KP({ on: 3, wait: L(3, '@divides') + i * 90 }));
    s += h.btxt(85, 428, '7 solved runs', { on: 0, now: ['3@seven'] });
    for (i = 0; i < 7; i++) s += part(k.cell(163 + i * 157, 368, 'ok', 62), KP({ on: 0, now: [] })) + h.ar('M' + (163 + i * 157) + ',252 V308', [163 + i * 157, 320], { on: 3, wait: L(3, '@seven') + i * 90 }, null, { a: 90 });
    s += h.paper(85, 446, 500, 150, 'Price of one solved case', '#5E9698', { on: 4, wait: '@one', now: ['4@one', '1@price'] }) + h.btxt(111, 556, '42,302 tokens', { on: 4, now: ['4@tokens'], wait: '@forty' });
    s += h.btxt(660, 470, 'The other 29 runs', { on: 5, now: ['5@failed'], wait: '@runs' });
    for (i = 0; i < 29; i++) s += part(k.cell(676 + (i % 15) * 35, 504 + Math.floor(i / 15) * 38, i < 14 ? 'blue' : 'bad', 30), KP({ on: 5, wait: L(5, '@failed') + i * 25 }));
    s += h.tag('In the price too', 918, 604, { on: 5, now: ['5@price'], wait: '@price' });
    return { s: s };
  };

  S[14] = function () {
    var s = h.btxt(85, 134, 'One run, call by call', { on: 0, now: ['2@run', '2@call'] }), C = ['Customer', 'Payment', 'BILL-100', 'Code', 'Policy 1', 'Policy 2'], i, j, bx = function (t, x, y, c, st) { return h.hl(x, y, 134, 50, 10) + '<rect x="' + x + '" y="' + y + '" width="134" height="50" rx="8" fill="' + c + '" stroke="' + (st || '#B9C1D0') + '" stroke-width="1.6"/>' + text(x + 67, y + 33, t, { a: 'middle' }); };
    for (i = 0; i < 6; i++) s += h.txt(85, 188 + i * 70, 'Call ' + (i + 1), { on: 0, now: i === 0 ? ['3@call'] : i === 1 ? ['5@call'] : [] });
    C.forEach(function (t, j) { s += part(bx(t, 180 + j * 150, 155, j === 2 ? '#F4E2DD' : '#fff', j === 2 ? RED : 0), KP({ on: 2, now: j === 2 ? ['3@bill', '4@name'] : [], wait: L(2, '@call') + j * 130 })); });
    s += h.no(614, 230, { on: 3, wait: '@exist' }) + h.ltag('Only the example of the tool text', 644, 230, { on: 4, now: ['4@example'], wait: '@example' });
    s += part(bx('BILL-702', 180, 225, '#EAF1E8', GREEN), KP({ on: 5, now: ['5@second'], wait: '@second' })) + h.ltag('All the data', 344, 250, { on: 5, now: ['5@data'], wait: '@data' });
    for (i = 0; i < 4; i++) for (j = 0; j < 2; j++) s += part(bx('Policy ' + (j + 1), 180 + j * 150, 295 + i * 70, '#EEF0F5'), KP({ on: 6, now: ['6@policy'], wait: L(6, '@same') + i * 450 + j * 120 }));
    s += part('<path d="M480,320 H560 V530 H498" fill="none" stroke="' + RED + '" stroke-width="2.4" stroke-linejoin="round"/>', { on: 6, wait: '@again', cls: 'draw keep' }) + h.tag('Read before', 654, 426, { on: 6, now: ['6@again'], wait: '@again' });
    s += h.card(800, 380, 384, ['Limit: 6 calls', 'The run ends: stopped'], { on: 6, now: ['6@limit', '6@ends'], wait: '@limit' }, BLUE);
    return { s: s };
  };

  S[15] = function () {
    var s = h.paper(85, 112, 520, 440, 'Wrong fields in 10 reports', RED, { on: 0, now: ['1@report', '1@fields'] });
    [['Pay date', 5, '@pay'], ['Account', 5, '@account'], ['Late fee', 4, '@wrong'], ['Total', 4, '@wrong'], ['Action', 3, '@wrong']].forEach(function (q, i) { var y = 190 + i * 68, w = { on: 2, wait: i < 2 ? q[2] : L(2, '@wrong') + (i - 1) * 200 }; s += h.txt(111, y + 28, q[0], { on: 0, now: i < 2 ? ['2' + q[2]] : [] }) + part('<rect x="240" y="' + y + '" width="290" height="40" rx="7" fill="#EEF0F5"/>', KP({ on: 0 })) + h.bar(240, y, q[1] * 58, 40, w, i < 2 ? RED : '#D9B5AA') + h.btxt(548, y + 28, String(q[1]), w); });
    s += h.net(760, 190, .8, 'b15', { on: 3, now: ['3@model', '4@one'], wait: '@larger' }, 'Larger model') + h.btxt(890, 150, '12 cases, 1 run each', { on: 4, now: ['4@case'], wait: '@run' });
    for (var i = 0; i < 12; i++) s += part(k.cell(910 + (i % 6) * 50, 190 + Math.floor(i / 6) * 50, 'off', 42), KP({ on: 4, wait: L(4, '@run') + i * 40 })) + part(k.cell(910 + (i % 6) * 50, 190 + Math.floor(i / 6) * 50, i < 3 ? 'ok' : 'bad', 42), KP({ on: 5, wait: i < 3 ? L(5, '@three') + i * 120 : L(5, '@nine') + i * 60 }));
    s += h.card(680, 340, 236, ['Solved', '3 of 12'], { on: 5, now: ['5@three'], wait: '@three' }, GREEN) + h.card(948, 340, 236, ['Wrong out', '9 of 12'], { on: 5, now: ['5@nine'], wait: '@nine' }, RED);
    s += h.tag('A larger model alone: no repair', 932, 510, { on: 6, now: ['6@alone'], wait: '@alone' }) + h.note(1184, 580, 'One small measure on our test Mac', { on: 5, wait: '@three' }, 'end');
    return { s: s };
  };

  S[16] = function () {
    var s = h.person('Mia', 150, 380, 1.75, { on: 0, now: ['1@helper', '2@mia'] }), Q = [['1  Contract before the first run', 4, '@contract', '#5E9698'], ['2  Code compares the report', 5, '@code', BLUE], ['3  Count three ends', 6, '@three', RED], ['4  Price by solved runs only', 7, '@divide', '#84749B']];
    [['Solved', 7, GREEN], ['Stopped', 14, BLUE], ['Wrong out', 15, RED]].forEach(function (q, i) { s += h.card(290 + i * 304, 118, 286, [q[0], q[1] + ' of 36'], { on: 0, now: i ? (i === 2 ? ['6@wrong'] : []) : ['1@often', '2@seven'] }, q[2]); });
    s += h.tag('The start for each change', 737, 254, { on: 2, now: ['2@measure'], wait: '@measure' });
    Q.forEach(function (q, i) { s += h.card(290 + (i % 2) * 456, 300 + Math.floor(i / 2) * 84, 438, [q[0]], { on: q[1], now: [q[1] + q[2]], wait: q[2] }, q[3]); });
    s += h.card(290, 484, 894, ['Your task', 'Measure the helper on your own computer. Write down the three ends.'], { on: 8, now: ['8@measure', '8@page'], wait: '@page' }, NAVY);
    return { s: s };
  };
})();

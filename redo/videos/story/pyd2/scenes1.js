/* pyd2, steps 1 to 8: the lost list, slices, a dict, the comprehension, a sum, enumerate. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, t = k.tok, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP, BLUE = '#6E86AB', TEAL = '#5E9698';
  var IDS = ['B-101', 'B-102', 'B-103', 'B-104', 'B-105', 'B-106'], ST = ['due', 'paid', 'due', 'late', 'due', 'due'], AM = ['84.20', '41.75', '91.10', '59.99', '1,250.00', '59.99'];
  k.py2 = { IDS: IDS, ST: ST, AM: AM };

  S[1] = function () {
    var s = h.person('Emma', 162, 330, 1.6, { on: 0, now: ['1@teammate'] }, { pose: 'hold' }, 'Teammate') + h.person('Victor', 1094, 330, 1.6, { on: 0, now: ['1@victor', '4@victor', '7@his'] });
    s += h.paper(300, 112, 660, 300, 'bills.json', TEAL, { on: 0, now: ['1@file', '1@bills'] });
    IDS.forEach(function (q, i) { var x = 326 + (i % 2) * 314, y = 216 + Math.floor(i / 2) * 60; s += h.txt(x, y, q, { on: 1, now: [], wait: L(1, '@six') + i * 70 }) + h.btxt(x + 90, y, AM[i], { on: 1, wait: L(1, '@six') + i * 70 }) + h.txt(x + 206, y, ST[i], { on: 2, wait: L(2, '@open') + i * 60 }, { c: 'k' }); });
    s += h.tag('How much is open?', 630, 390, { on: 2, off: '4@sorts', now: ['2@total'], wait: '@much' });
    s += h.code(290, 440, 676, 'Python', [['bills = bills.sort(', 4, ['4@sorts'], '@sorts'], ['    key=' + t.k('lambda') + ' b: b[' + t.s('"amount"') + '], reverse=' + t.k('True') + ')', 4, ['4@sorts'], L(4, '@sorts') + 120], [t.k('print') + '(bills)', 4, ['4@prints'], '@prints']], { on: 4, late: 1, wait: '@sorts' }, 36);
    s += h.ar('M980,520 H1008', [1020, 520], { on: 5, wait: '@gone' }) + h.box(null, 'None', 1034, 488, 150, { on: 5, now: ['6@none'], wait: '@gone' }, 64) + h.no(1168, 480, { on: 6, wait: '@none' });
    s += h.tag('Where is the list?', 1084, 600, { on: 7, now: ['7@list', 8], wait: '@happened' });
    return { s: s };
  };

  S[2] = function () {
    var s = h.btxt(85, 136, 'bills', { on: 0, now: ['1@list', '2@list'] }), x0 = 85, w = 171;
    s += h.items(x0, 188, w, 74, IDS, [0, 1, 2, 3, 4, 5], { on: 0, ion: 2, iw: '@zero', now: function (i) { return i === 1 ? ['6@one#2'] : i === 2 ? ['6@two#2'] : []; } });
    s += h.tag('Like a mutable list in Kotlin', 1010, 312, { on: 2, off: '5@start', now: ['2@mutable'], wait: '@mutable' });
    s += h.line('M' + (x0 + 178) + ',178 V318', { on: 5, wait: '@start' }, NAVY) + h.ltag('Start is in', x0 + 194, 304, { on: 5, now: ['5@start'], wait: '@start' }) + h.line('M' + (x0 + 548) + ',178 V318', { on: 5, wait: '@stop' }, RED) + h.ltag('Stop is out', x0 + 564, 304, { on: 5, now: ['5@stop', '5@leaves'], wait: '@stop' });
    s += h.code(85, 362, 440, 'A slice', [['bills[' + t.n('1') + ':' + t.n('3') + ']', 4, ['4@slice', '6@slice'], '@slice']], { on: 3, late: 1, now: ['3@way'], wait: '@short' }, 40) + h.ar('M540,448 H604', [616, 448], { on: 6, wait: '@gives' });
    s += h.items(640, 410, w, 74, ['B-102', 'B-103'], [1, 2], { on: 6, ion: 6, iw: '@gives', wait: '@gives', now: function () { return ['6@items']; } }) + h.tag('A new list, 2 items', 818, 536, { on: 6, wait: '@items' });
    return { s: s, dy: 8 };
  };

  S[3] = function () {
    var s = h.btxt(85, 136, 'card, a fake test number', { on: 0, now: ['3@card'] }), D = '4000123412341234'.split(''), i, w = 56, g = 13.5;
    for (i = 0; i < 16; i++) { var x = 85 + i * (w + g), last = i > 11; s += part(h.hl(x, 162, w, 70, 10) + '<rect class="sheet" x="' + x + '" y="162" width="' + w + '" height="70" rx="8"/>' + text(x + w / 2, 206, D[i], { a: 'middle', s: h.bold }), KP({ on: 0, now: last ? (i === 15 ? ['2@last', '4@last'] : ['4@last']) : [] })); if (last) s += h.txt(x + w / 2, 268, '-' + (16 - i), { on: i === 15 ? 2 : 1, wait: i === 15 ? '@minus' : '@negative' }, { a: 'middle' }); }
    s += h.ltag('Count from the end', 590, 262, { on: 1, now: ['1@end'], wait: '@end' });
    s += h.code(85, 306, 640, 'Python', [['card[-' + t.n('4') + ':]', 4, ['4@slice'], '@slice'], [t.s('"*"') + ' * ' + t.n('12') + ' + card[-' + t.n('4') + ':]', 5, ['5@stars'], '@stars']], { on: 3, wait: '@card' }, 52) + h.btxt(780, 412, "'1234'", { on: 4, now: ['4@digits'], wait: '@digits' });
    for (i = 0; i < 16; i++) { var X = 85 + i * (w + g); s += part('<rect class="sheet" x="' + X + '" y="524" width="' + w + '" height="62" rx="8"/>' + text(X + w / 2, i > 11 ? 564 : 570, i > 11 ? D[i] : '*', { a: 'middle', s: h.bold }), KP({ on: 5, wait: L(5, i > 11 ? '@them' : '@stars') + i * 30 })); }
    s += h.ltag('Safe to show', 780, 474, { on: 5, now: ['5@safe'], wait: '@safe' }) + h.tag('Start is in, stop is out', 634, 624, { on: 6, now: ['6@start', '6@stop'], wait: '@start' });
    return { s: s };
  };

  S[4] = function () {
    var s = h.paper(85, 112, 420, 330, 'bill, a dict', TEAL, { on: 0, now: ['1@dict', '2@map'] }), R = [['"id"', '"B-101"'], ['"biller"', '"Power Co"'], ['"amount"', '84.2']];
    R.forEach(function (q, i) { s += part('<rect class="hl" x="97" y="' + (189 + i * 56) + '" width="396" height="44" rx="8"/>', KP({ on: 0 })) + h.txt(111, 220 + i * 56, q[0], { on: 0, now: ['2@keys'] }) + h.btxt(479, 220 + i * 56, q[1], { on: 0, now: ['2@values'] }, 'end'); });
    s += h.no(126, 384, { on: 3, wait: '@status' }) + h.txt(154, 392, 'no key "status"', { on: 3, now: ['3@status'], wait: '@status' });
    s += h.person('Victor', 180, 560, 1.1, { on: 4, now: ['4@he', '5@he'], wait: '@he' }, {}, 0) + h.ltag('Two ways to read', 250, 530, { on: 5, now: ['5@choose'], wait: '@choose' });
    s += h.code(570, 112, 614, 'With brackets', [['bill[' + t.s('"status"') + ']', 6, ['6@brackets'], '@brackets'], ['KeyError: ' + t.s("'status'"), 6, ['6@key', '6@names'], '@key']], { on: 5, late: 1, now: ['6@square'], wait: '@choose' }, 48) + h.no(1146, 146, { on: 6, wait: '@stops' });
    s += h.code(570, 344, 614, 'With get and a default', [['bill.get(' + t.s('"status"') + ', ' + t.s('"due"') + ')', 7, ['7@get'], '@get'], [t.s("'due'"), 8, ['8@due'], '@due']], { on: 7, now: ['7@method'], wait: '@method' }, 48) + h.ok(1146, 378, { on: 8, wait: '@continues' });
    s += h.tag('The program continues', 877, 570, { on: 8, now: ['8@continues'], wait: '@continues' });
    return { s: s };
  };

  S[5] = function () {
    var s = h.btxt(85, 136, 'The same read, two languages', { on: 0 });
    s += h.box('code', 'Kotlin   bill["status"]', 85, 160, 420, { on: 0, now: ['1@kotlin', '2@kotlin'] }, 74) + h.ar('M520,197 H584', [596, 197], { on: 2, wait: '@give' }) + h.box(null, 'null', 612, 160, 180, { on: 2, now: ['2@null'], wait: '@give' }, 74) + h.txt(820, 205, 'it goes on', { on: 2, wait: '@null' });
    s += h.box('code', 'Python   bill["status"]', 85, 254, 420, { on: 0, now: ['3@python'] }, 74) + h.ar('M520,291 H584', [596, 291], { on: 3, wait: '@stop' }) + h.box(null, 'KeyError', 612, 254, 180, { on: 3, now: ['3@stop'], wait: '@stop' }, 74) + h.txt(820, 299, 'it stops', { on: 3, wait: '@program' });
    s += h.person('Victor', 1110, 300, 1.45, { on: 0, now: ['1@him', '6@you'] });
    s += h.card(85, 400, 520, ['The key must exist', 'bill["status"]', 'A fault shows itself'], { on: 4, now: ['4@must', '4@brackets'], wait: '@must' }, RED) + h.card(664, 400, 520, ['The key is optional', 'bill.get("status", "due")', 'You give a default'], { on: 5, now: ['5@optional', '5@get'], wait: '@optional' }, GREEN);
    s += h.tag('A fault?', 345, 578, { on: 6, now: ['6@fault'], wait: '@fault' }) + h.tag('Or a normal case?', 924, 578, { on: 6, now: ['6@normal'], wait: '@normal' });
    return { s: s };
  };

  S[6] = function () {
    var cw = 13.8, x0 = 116, s = h.paper(85, 112, 1099, 198, 'One expression: a comprehension', '#8793AC', { on: 0, now: ['3@comprehension'] }), Y = 244;
    var P3 = [['b["id"]', 1, 7, '#E3ECE1', 'Result', 7, '@front'], ['for b in bills', 9, 14, '#E4EAF5', 'Loop', 5, '@loop'], ['if b["status"] == "due"', 24, 23, '#F2E4DE', 'Filter', 6, '@filter']];
    P3.forEach(function (q, i) { var X = x0 + q[1] * cw * 1.3, W = q[2] * cw * 1.3; s += h.band(X - 5, Y - 34, W + 10, 48, q[3], { on: q[5], now: [q[5] + q[6]], wait: q[6] }) + h.txt(X + W / 2, 292, q[4], { on: q[5], wait: q[6] }, { a: 'middle', s: h.bold }); });
    s += part('<text class="mono" style="font-size:29.9px" xml:space="preserve" x="' + x0 + '" y="' + Y + '">[b[' + t.s('"id"') + '] ' + t.k('for') + ' b ' + t.k('in') + ' bills ' + t.k('if') + ' b[' + t.s('"status"') + '] == ' + t.s('"due"') + ']</text>', { on: 3, wait: '@one', cls: 'code' });
    s += h.tag('filter and map in Kotlin', 634, 236, { on: 2, off: '3@python', now: ['2@filter'], wait: '@filter' }) + h.tag('1 Loop   2 Filter   3 Result', 990, 146, { on: 4, now: ['4@middle'], wait: '@easiest' });
    IDS.forEach(function (q, i) { var X = 85 + i * 185, ok = ST[i] === 'due'; s += part(h.hl(X, 350, 171, 84, 12) + '<rect class="sheet" x="' + X + '" y="350" width="171" height="84" rx="9"/>' + text(X + 85, 384, q, { a: 'middle', s: h.bold }) + text(X + 85, 416, ST[i], { a: 'middle' }), KP({ on: 0, now: ['5@each'].concat(ok ? ['1@due', '6@due'] : []) }));
      if (ok) { s += h.ar('M' + (X + 85) + ',446 V504', [X + 85, 516], { on: 6, wait: L(6, '@due') + i * 60 }, null, { a: 90 }) + part(h.hl(X, 530, 171, 62, 12) + '<rect x="' + X + '" y="530" width="171" height="62" rx="9" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.6"/>' + text(X + 85, 569, "'" + q + "'", { a: 'middle', s: h.bold }), KP({ on: 7, now: ['8@four'], wait: L(7, '@number') + i * 60 })); } else s += h.no(X + 85, 470, { on: 6, wait: L(6, '@due') + 200 }); });
    return { s: s };
  };

  S[7] = function () {
    var s = h.paper(85, 112, 1099, 150, 'A sum with no list', '#8793AC', { on: 0, now: ['1@sum'] }), O = [0, 2, 3, 4, 5], X = [85, 235, 385, 535, 685];
    s += h.mono(110, 220, t.k('sum') + '(b[' + t.s('"amount"') + '] ' + t.k('for') + ' b ' + t.k('in') + ' bills ' + t.k('if') + ' b[' + t.s('"status"') + '] != ' + t.s('"paid"') + ')', 0, 1080);
    O.forEach(function (q, i) { s += part(h.hl(X[i], 316, 136, 66, 12) + '<rect class="sheet" x="' + X[i] + '" y="316" width="136" height="66" rx="9"/>' + text(X[i] + 68, 357, AM[q], { a: 'middle', s: h.bold }), KP({ on: 2, now: [], wait: L(2, '@one') + (4 - i) * 260 })); });
    s += h.btxt(85, 300, 'One value after the other', { on: 2, now: ['2@value'], wait: '@gives' }) + h.ar('M832,349 H888', [900, 349], { on: 3, wait: '@line' }) + h.card(916, 306, 268, ['Open: 5 bills', '1,545.28 dollars'], { on: 3, now: ['3@total'], wait: '@total' }, GREEN);
    s += h.tag('As a sequence in Kotlin', 1040, 440, { on: 2, off: 4, now: ['2@sequence'], wait: '@sequence' });
    s += h.card(85, 450, 530, ['Two loops and two conditions?', 'Write a normal loop'], { on: 4, now: ['4@loops', '4@normal'], wait: '@two' }, RED);
    ['1  Loop', '2  Filter', '3  Result'].forEach(function (q, i) { s += h.box(null, q, 85 + i * 376, 568, 347, { on: 5, now: ['5' + ['@loop', '@filter', '@result'][i]], wait: ['@loop', '@filter', '@result'][i] }, 62); if (i) s += h.ar('M' + (56 + i * 376 + 6) + ',599 H' + (56 + i * 376 + 12), [80 + i * 376, 599], { on: 5, wait: ['@loop', '@filter', '@result'][i] }); });
    return { s: s, dy: 0 };
  };

  S[8] = function () {
    var s = h.code(85, 112, 700, 'Python', [[t.k('for') + ' i, bill ' + t.k('in') + ' enumerate(bills, start=' + t.n('1') + '):', 3, ['3@enumerate', '4@loop'], '@enumerate'], ['    ' + t.k('print') + '(i, bill[' + t.s('"id"') + '])', 3, [], L(3, '@enumerate') + 400]], { on: 2, wait: '@counter' }, 48);
    s += h.paper(840, 112, 344, 452, 'With a number', TEAL, { on: 0, now: ['1@number'] });
    IDS.forEach(function (q, i) { var y = 212 + i * 60; s += h.btxt(870, y, String(i + 1), { on: 1, now: [], wait: L(1, '@one') + i * 130 }) + h.txt(924, y, q, { on: 0 }); });
    s += h.person('Victor', 160, 470, 1.5, { on: 0, now: ['2@victor', '4@he'] }) + h.tag('No counter of his own', 470, 342, { on: 2, off: '3@number', now: ['2@counter'], wait: '@counter' });
    s += part(h.hl(330, 316, 330, 76, 12) + '<rect class="sheet" x="330" y="316" width="330" height="76" rx="10"/>' + text(495, 363, '( 1 , "B-101" )', { a: 'middle', s: h.bold }), KP({ on: 3, now: ['3@pair', '4@pair'], wait: '@number' })) + h.txt(680, 363, 'one pair', { on: 3, wait: '@pair' });
    s += h.ar('M430,406 C430,440 400,440 400,474', [400, 486], { on: 4, wait: '@apart' }, null, { a: 90 }) + h.ar('M540,406 C540,440 590,440 590,474', [590, 486], { on: 4, wait: '@apart' }, null, { a: 90 });
    s += h.card(310, 502, 180, ['i', '1'], { on: 4, now: ['4@names'], wait: '@two' }, BLUE) + h.card(520, 502, 240, ['bill', 'B-101'], { on: 4, now: ['4@names'], wait: '@two' }, BLUE);
    return { s: s };
  };
})();

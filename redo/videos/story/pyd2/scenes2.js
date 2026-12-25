/* pyd2, steps 9 to 15: zip, sort and None, the shelf, sorted, the dataclass, its limit, the rules. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, t = k.tok, GREEN = k.GREEN, NAVY = k.NAVY, RED = h.RED, B = h.B, L = h.L, KP = h.KP, BLUE = '#6E86AB', TEAL = '#5E9698', D = k.py2;

  S[9] = function () {
    var s = h.btxt(85, 160, 'ids', { on: 0, now: ['1@lists'] }) + h.btxt(85, 256, 'amounts', { on: 0, now: ['1@lists'] }), i, cell = function (x, y, w, q, o, c) { return part(h.hl(x, y, w, 62, 12) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="9"' + (c ? ' style="fill:' + c + '"' : '') + '/>' + text(x + w / 2, y + 39, q, { a: 'middle', s: h.bold }), KP(o)); };
    for (i = 0; i < 3; i++) s += cell(220 + i * 200, 120, 180, D.IDS[i], { on: 0, now: i === 2 ? ['4@bill'] : [] });
    for (i = 0; i < 2; i++) s += cell(220 + i * 200, 216, 180, D.AM[i], { on: 0, now: ['3@shorter'] });
    s += h.tag('One is shorter', 710, 247, { on: 3, now: ['3@shorter'], wait: '@shorter' });
    s += h.btxt(85, 378, 'zip', { on: 0, now: ['1@zip', '3@zip'] });
    for (i = 0; i < 2; i++) s += h.ar('M' + (310 + i * 200) + ',290 V326', [310 + i * 200, 338], { on: 2, wait: L(2, '@pairs') + i * 200 }, null, { a: 90 }) + part(h.hl(220 + i * 200, 350, 180, 84, 12) + '<rect class="sheet" x="' + (220 + i * 200) + '" y="350" width="180" height="84" rx="9"/>' + text(310 + i * 200, 384, D.IDS[i], { a: 'middle', s: h.bold }) + text(310 + i * 200, 417, D.AM[i], { a: 'middle' }), KP({ on: 2, now: ['2@pairs'], wait: L(2, '@pairs') + i * 200 }));
    s += h.no(710, 391, { on: 4, wait: '@disappear' }) + h.ltag('B-103 is lost, no message', 740, 391, { on: 4, now: ['4@disappear', '4@nobody'], wait: '@disappear' });
    s += h.person('Victor', 1110, 250, 1.35, { on: 0, now: ['4@nobody'] });
    s += h.code(85, 472, 640, 'With one extra option', [['zip(ids, amounts, strict=' + t.k('True') + ')', 5, ['5@strict', '6@strict'], '@strict']], { on: 5, late: 1, now: ['5@option'], wait: '@option' }, 40) + h.ar('M740,530 H812', [824, 530], { on: 5, wait: '@error' }) + h.box(null, 'ValueError', 840, 496, 220, { on: 5, now: ['5@error'], wait: '@error' }, 68) + h.no(1094, 530, { on: 5, wait: '@error' });
    return { s: s };
  };

  S[10] = function () {
    var s = h.code(85, 112, 680, 'Python', [['bills = bills.sort(', 2, ['2@sort', '3@name'], '@calls'], ['    key=' + t.k('lambda') + ' b: b[' + t.s('"amount"') + '], reverse=' + t.k('True') + ')', 2, ['2@sort'], L(2, '@calls') + 120], [t.k('print') + '(bills[' + t.n('0') + '])', 9, ['9@line'], '@next']], { on: 0 }, 40);
    s += h.person('Victor', 1080, 280, 1.45, { on: 0, now: ['2@victor', '3@he'] });
    s += h.box(null, 'bills', 85, 420, 170, { on: 0, now: ['3@name', '8@name'] }, 74) + h.txt(85, 402, 'The name', { on: 0 });
    s += h.paper(560, 336, 300, 246, 'The list', TEAL, { on: 0, now: ['1@list', '7@list'] });
    [0, 0, 0, 0].forEach(function (q, i) { var old = ['84.20', '41.75', '91.10', '59.99'], nw = ['91.10', '84.20', '59.99', '41.75']; s += h.txt(590, 428 + i * 42, old[i], { on: 0, off: '7@sorts' }) + h.btxt(590, 428 + i * 42, nw[i], { on: 7, now: [], wait: L(7, '@itself') + i * 120 }); });
    s += h.tag('Sorted in its place', 710, 612, { on: 7, now: ['7@place'], wait: '@place' });
    s += part(k.arrow('M270,440 C380,440 440,430 534,430', [546, 430], NAVY, { a: 0 }), { on: 0, off: '8@points', cls: 'keep' }) + h.ar('M270,474 C330,474 300,574 360,574', [372, 574], { on: 8, wait: '@points' }, RED, { a: 0 });
    s += h.box(null, 'What does it return?', 890, 420, 294, { on: 4, off: '6@none', now: ['4@guess', '5@return'], wait: '@guess' }, 74) + h.box(null, 'None', 388, 540, 140, { on: 6, now: ['6@none', '8@none'], wait: '@none' }, 68);
    s += h.card(890, 420, 294, ['It returns None', 'It gives nothing back'], { on: 6, now: ['6@returns', '7@nothing'], wait: L(6, '@none') + 260 }, RED);
    s += h.tag('TypeError here', 620, 280, { on: 9, now: ['9@error', '9@fails'], wait: '@fails' }) + h.tag('The fault is here', 610, 197, { on: 9, now: ['9@fault'], wait: '@fault' });
    return { s: s, dy: 0 };
  };

  S[11] = function () {
    var g = { x: 560, y: 380, f: 1.75 }, mix = [[34, 'b'], [54, 'r'], [24, 's'], [60, 't'], [44, 'v'], [38, 'o'], [28, 'b'], [49, 's']], srt = mix.slice().sort(function (a, b) { return b[0] - a[0]; }), s = '';
    s += part(draw('BookRow', g.x, g.y, g.f, { order: mix }), KP({ on: 0, off: '3@itself', now: ['1@shelf', '2@books'] })) + part(draw('BookRow', g.x, g.y, g.f, { order: srt }), KP({ on: 3, now: ['3@shelf', '4@shelf'], wait: '@itself' }));
    s += h.person('Emma', 320, 470, 1.6, { on: 0, now: ['2@emma', '3@emma', '4@emma'] }) + h.person('Victor', 1010, 330, 1.6, { on: 0, now: ['2@victor', '4@victor', '5@victor'] });
    s += h.tag('The books, in order', 640, 160, { on: 4, now: ['4@order'], wait: '@order' });
    s += part(k.arrow('M400,540 C560,610 780,600 890,470', [898, 459], RED, { a: -55 }), { on: 4, wait: '@gives', cls: 'draw keep' }) + h.tag('Gives nothing back', 660, 596, { on: 4, now: ['4@nothing'], wait: '@nothing' });
    s += h.card(896, 470, 288, ['What Victor got', 'nothing'], { on: 5, now: ['5@writes', '5@nothing'], wait: '@writes' }, RED) + h.tag('bills.sort()', 200, 160, { on: 6, now: ['6@sort'], wait: '@method' });
    return { s: s };
  };

  S[12] = function () {
    var s = h.code(85, 112, 1099, 'Python', [['top = sorted(bills, key=' + t.k('lambda') + ' b: b[' + t.s('"amount"') + '], reverse=' + t.k('True') + ')', 1, ['2@sorted'], '@second']], { on: 0 }, 44);
    s += h.paper(85, 286, 340, 312, 'bills', BLUE, { on: 0, now: ['2@old', '2@list'] }) + h.paper(560, 286, 340, 312, 'top', TEAL, { on: 2, wait: '@returns', now: ['2@new'] });
    ['84.20', '41.75', '91.10', '1,250.00'].forEach(function (q, i) { s += h.txt(111, 384 + i * 54, D.IDS[[0, 1, 2, 4][i]], { on: 0 }) + h.btxt(399, 384 + i * 54, q, { on: 0, now: ['3@amount'] }, 'end'); });
    [['B-105', '1,250.00'], ['B-103', '91.10'], ['B-101', '84.20'], ['B-102', '41.75']].forEach(function (q, i) { s += h.txt(586, 384 + i * 54, q[0], { on: 2, wait: L(2, '@new') + i * 130 }) + h.btxt(874, 384 + i * 54, q[1], { on: 2, now: i ? [] : ['4@largest'], wait: L(2, '@new') + i * 130 }, 'end'); });
    s += h.ar('M440,442 H530', [542, 442], { on: 2, wait: '@returns' }) + h.tag('Stays as it was', 255, 626, { on: 2, now: ['2@leaves'], wait: '@was' }) + h.tag('A new list', 730, 626, { on: 2, now: ['2@new'], wait: '@new' });
    s += h.card(934, 286, 250, ['key', 'the amount'], { on: 3, now: ['3@field', '3@amount'], wait: '@field' }, BLUE) + h.card(934, 396, 250, ['reverse=True', 'largest first'], { on: 4, now: ['4@largest'], wait: '@largest' }, BLUE) + h.card(934, 506, 250, ['bills.sort()', 'store no result'], { on: 5, now: ['5@method', '5@store'], wait: '@changes' }, RED);
    return { s: s };
  };

  S[13] = function () {
    var s = h.box('data', 'bills.json', 85, 124, 220, { on: 0, now: ['1@file', '2@text'] }, 70) + h.ar('M320,159 H374', [386, 159], { on: 2, wait: '@gives' }) + h.box('code', 'Lists and dicts', 402, 124, 280, { on: 2, now: ['2@lists', '5@dict'], wait: '@lists' }, 70) + h.ltag('Enough for a quick script', 716, 159, { on: 3, off: '5@dict', now: ['3@enough'], wait: '@quick' }) + h.ltag('No fixed shape', 716, 159, { on: 5, now: ['5@shape'], wait: '@shape' });
    s += h.line('M542,204 V222', { on: 6, wait: '@writes' });
    s += h.code(85, 232, 597, 'pya/bill.py', [[t.d('@dataclass') + '(frozen=' + t.k('True') + ')', 6, ['6@dataclass', '9@read'], '@dataclass'], [t.k('class') + ' Bill:', 6, ['7@class'], L(6, '@dataclass') + 250], ['    id: str', 8, ['8@fields'], '@fields'], ['    biller: str', 8, ['8@fields'], L(8, '@fields') + 100], ['    amount: float', 8, ['8@fields'], L(8, '@fields') + 200], ['    due: str', 8, ['8@fields'], L(8, '@fields') + 300], ['    status: str = ' + t.s('"due"'), 8, ['8@fields'], L(8, '@fields') + 400]], { on: 6, wait: '@writes' }, 43);
    s += h.paper(85, 232, 597, 300, 'One bill in the file', '#8793AC', { on: 0, off: '6@writes', now: ['2@text'] });
    [['id', 'B-101'], ['biller', 'Power Co'], ['amount', '84.2'], ['status', 'due']].forEach(function (q, i) { s += h.mono(112, 334 + i * 46, (i ? '  ' : '{ ') + t.s('"' + q[0] + '"') + ': ' + (i === 2 ? t.n(q[1]) : t.s('"' + q[1] + '"')) + (i === 3 ? ' }' : ','), { on: 0, off: '6@writes' }); });
    s += h.person('Victor', 1110, 260, 1.2, { on: 0, now: ['2@victor', '6@victor'] });
    s += h.btxt(730, 366, 'Python writes', { on: 8, now: ['8@python'], wait: '@writes' });
    [['The constructor', '@constructor'], ['The print form', '@print'], ['The comparison', '@comparison']].forEach(function (q, i) { s += h.box(null, q[0], 730, 384 + i * 66, 214, { on: 8, now: ['8' + q[1]], wait: q[1] }, 54); });
    s += h.card(964, 384, 220, ['Read-only', 'frozen=True'], { on: 9, now: ['9@read'], wait: '@read' }, BLUE) + h.card(964, 494, 220, ['One change', 'replace(bill, …)'], { on: 9, now: ['9@copy'], wait: '@copy' }, BLUE) + h.tag('data class of Kotlin', 830, 612, { on: 7, now: ['7@data'], wait: '@data' });
    return { s: s };
  };

  S[14] = function () {
    var s = h.box(null, '"oops"', 85, 270, 200, { on: 0, now: ['3@oops'] }, 80) + h.txt(185, 392, 'not a number', { on: 0 }, { a: 'middle' }) + h.ar('M300,310 H424', [436, 310], { on: 3, wait: '@goes' });
    s += h.paper(452, 124, 400, 380, 'Bill', TEAL, { on: 0, now: ['2@dataclass', '4@shape'] });
    [['id', 'str', '"B-101"'], ['amount', 'float', ''], ['status', 'str', '"due"']].forEach(function (q, i) { var y = 232 + i * 84; s += h.btxt(478, y, q[0], { on: 0, now: [] }) + h.txt(596, y, q[1], { on: 0, now: ['2@types'] }, { c: 'k' }) + (q[2] ? h.txt(826, y, q[2], { on: 0 }, { a: 'end' }) : ''); });
    s += part('<rect x="700" y="286" width="140" height="46" rx="8" fill="#F4E2DD"/>' + text(826, 317, '"oops"', { a: 'end', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 3, now: [], wait: '@amount' }));
    s += h.ar('M866,310 H930', [942, 310], { on: 3, wait: '@without' }) + h.card(958, 262, 226, ['No error', 'Python goes on'], { on: 3, now: ['3@error'], wait: '@without' }, RED) + h.tag('Types are not checked', 1040, 168, { on: 2, now: ['2@check'], wait: '@check' });
    s += h.card(200, 540, 420, ['Shape: yes', 'fixed names for the fields'], { on: 4, now: ['4@shape'], wait: '@shape' }, GREEN) + h.card(650, 540, 420, ['Check of the values: no', 'you must do it'], { on: 4, now: ['4@values', '4@check'], wait: '@check' }, RED);
    return { s: s };
  };

  S[15] = function () {
    var s = h.person('Victor', 150, 380, 1.75, { on: 0, now: ['1@list', '2@he'] }), Q = [['sorted(bills)', 'when you want a new list', 3, '@sorted', TEAL], ['bills[1:3]', 'the stop is out', 4, '@slice', BLUE], ['d[key]  or  d.get(key)', 'must exist, or optional', 5, '@brackets', '#84749B'], ['[result  loop  filter]', 'read it from the middle', 6, '@comprehension', GREEN]];
    s += h.box('code', 'bills = bills.sort(…)', 290, 118, 420, { on: 0, now: ['1@list', '2@stored'] }, 70) + h.ar('M724,153 H802', [814, 153], { on: 2, wait: '@returns' }) + h.box(null, 'None', 830, 118, 200, { on: 2, now: ['2@none'], wait: '@returns' }, 70) + h.no(1064, 153, { on: 2, wait: '@none' });
    Q.forEach(function (q, i) { s += h.card(290 + (i % 2) * 456, 234 + Math.floor(i / 2) * 122, 438, [q[0], q[1]], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); });
    s += h.card(290, 492, 894, ['Your task', 'Load the six bills. Filter them, and sort them by hand.'], { on: 7, now: ['7@page', '8@sort'], wait: '@page' }, NAVY);
    return { s: s };
  };
})();

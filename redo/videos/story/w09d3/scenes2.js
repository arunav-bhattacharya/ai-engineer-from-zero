/* Steps 8 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.h9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = t.RED, at = t.at, X = 700, W = 484;
  var ar = function (x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1); return arrow('M' + x1 + ',' + y1 + ' L' + (x2 - 12 * Math.cos(a)).toFixed(1) + ',' + (y2 - 12 * Math.sin(a)).toFixed(1), [x2, y2], c || NAVY, { a: a * 180 / Math.PI }); };

  // step 8: the real run with two bills
  S[8] = function () {
    var s = '', y = [150, 238], P = [['City Power', '$84.20', '@power', 't'], ['Metro Water', '$41.75', '@water', 'b']];
    s += P.map(function (p, i) { return part('<rect class="hl" x="90" y="' + (y[i] - 38) + '" width="292" height="76" rx="13"/><rect class="sheet" x="96" y="' + (y[i] - 32) + '" width="280" height="64" rx="10"/>' + text(116, y[i] + 8.4, p[0]) + text(356, y[i] + 8.4, p[1], { a: 'end', s: t.bold }), KP({ on: 1, now: ['1' + p[2], '3@bill'], wait: p[2] })) + part(ar(384, y[i], 440, y[i]), KP({ on: 3, cls: 'draw keep', wait: L(3, '@worker', 0) + i * 200 })) + t.model(488, y[i], .4, '', { on: 2, now: ['2@worker', '3@worker'], wait: L(2, '@worker', 0) + i * 200 }, 0); }).join('');
    s += part(label(0, 194, 'Worker', null, { left: 540 }), { on: 2, now: ['2@worker', '3@worker'], wait: '@worker' });
    s += t.paper(X, 104, W, 212, 'The brief of each worker', '#8DA3C4', { on: 2, now: ['2@brief'], wait: '@brief' }) + part(['You review the bills for one payee.', 'Write a one-line note: payee, amount', 'due in dollars, anything unusual.', 'Use only the data given.'].map(function (q, i) { return text(X + 26, 196 + i * 33, q); }).join(''), KP({ on: 2, wait: '@one' }));
    s += t.code(96, 340, 1088, 'The output of supervisor.py', [
      ['  ok    Payee City Power has an amount due of $84.20 with no ...', 4, ['4@notes', '4@checker'], '@notes'],
      ['  ok    Payee: Metro Water, amount due in dollars: $41.75, ...', 4, ['4@notes', '4@checker'], L(4, '@notes', 0) + 300],
      ['City Power bill is $84.20.', 5, ['5@summary'], '@summary'], ['Metro Water bill is $41.75.', 5, ['5@summary'], L(5, '@summary', 0) + 200],
      ['[multi] 3 model calls in 1.3 s', 6, ['6@three'], '@three']], { on: 1, wait: '@ran' }, 36);
    s += t.note(96, 634, 'Real run on our computer (qwen3.5:4b). Long lines are cut, and one line of the summary is left out.', { on: 4, wait: '@notes' });
    return { s: s };
  };

  // step 9: the checker, four lines from the file
  S[9] = function () {
    var s = '', T = k.tok, y = function (i) { return 418 + i * 62; }, R = [['$84.20', 'City Power: $84.20 due on its due date.', 'v', 3, '@first', '@passes', '@right'], ['$84.20', 'City Power: $85.20 due on its due date.', 'x', 4, '@second', '@stops', '@more'], ['$41.75', 'Payee Metro Water has an amount due of 41.75 dollars ...', 'x', 5, '@worker', '', '@sign']];
    s += t.code(96, 104, 1088, 'supervisor.py: the checker', [
      [T.k('def') + ' amounts_match(bills, note):', 1, [], 300],
      ['    real = {f' + T.s('"{b[\'amount_due_usd\']:.2f}"') + ' ' + T.k('for') + ' b ' + T.k('in') + ' bills}', 1, ['2@bill'], 500],
      ['    said = set(re.findall(r' + T.s('"\\$(\\d+\\.\\d{2})"') + ', note.replace(' + T.s('","') + ', ' + T.s('""') + ')))', 1, ['2@dollar', '2@takes'], 700],
      ['    ' + T.k('return') + ' bool(said) ' + T.k('and') + ' said &lt;= real', 1, [], 900]], { on: 1, wait: 0 }, 38);
    s += part(text(116, 368, 'In the bill', B) + text(270, 368, 'In the note', B) + text(1064, 368, 'Checker', B) + '<path d="M96,384 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 2, wait: '@note' }));
    s += R.map(function (r, i) { return part('<rect class="hl" x="96" y="' + (y(i) - 28) + '" width="1088" height="56" rx="9"/>' + text(116, y(i) + 8.4, r[0]) + text(270, y(i) + 8.4, r[1]), KP({ on: r[3], now: [r[3] + r[6]], wait: r[4] })) + (i < 2 ? part(t.sq(1088, y(i), r[2]), KP({ on: r[3], wait: r[5] })) : part(t.sq(1088, y(i), 'x'), KP({ on: 6, wait: '@stops' }))); }).join('');
    s += part(label(0, 608, 'A stopped note never reaches the lead agent', null, { left: 96 }), { on: 7, now: ['7@never'], wait: '@never' }) + t.note(1184, 612, 'Notes 1 and 2: our test. Note 3: a real run.', { on: 5, wait: '@runs' }, 'end');
    return { s: s };
  };

  // step 10: the study. One agent is 100, on one scale: 3.7 units for one point
  S[10] = function () {
    var s = '', K = 3.7, x0 = 330, bar = function (y, n, v, tx, o) { return part('<rect class="hl" x="90" y="' + (y - 28) + '" width="1100" height="56" rx="10"/>' + text(x0 - 16, y + 8.4, n, { a: 'end' }) + '<rect class="bar" x="' + x0 + '" y="' + (y - 18) + '" width="' + (v * K).toFixed(1) + '" height="36" rx="6"/>' + text(x0 + v * K + 14, y + 8.4, v + '') + (tx ? text(x0 + v * K + 14 + k.tw(v + '') + 16, y + 8.4, tx, B) : ''), KP(o)); };
    var par = function (x, y) { return [0, 1].map(function (i) { return '<rect x="' + x + '" y="' + (y - 22 + i * 24) + '" width="44" height="20" rx="4" fill="#DDE8D9" stroke="#93AB90" stroke-width="1.4"/>'; }).join(''); }, ch = function (x, y) { return [0, 1, 2].map(function (i) { return '<rect x="' + (x + i * 62) + '" y="' + (y - 10) + '" width="34" height="20" rx="4" fill="#EFE3D0" stroke="#C6AE8A" stroke-width="1.4"/>' + (i ? arrow('M' + (x + i * 62 - 25) + ',' + y + ' H' + (x + i * 62 - 10), [x + i * 62 - 3, y], NAVY, { k: .7, w: 2 }) : ''); }).join(''); };
    s += t.model(230, 214, .8, '', { on: 1, off: 3, now: ['1@one'], wait: 0 }, 'One agent') + part('<g transform="translate(760 180) scale(.5)"><ellipse class="halo" cx="0" cy="110" rx="650" ry="250"/>' + k.net('') + '</g>' + [560, 760, 960].map(function (q) { return ar(760 + (q - 760) * .2, 216, 760 + (q - 760) * .86, 262) + '<g transform="translate(' + q + ' 296) scale(.42)">' + k.net('') + '</g>'; }).join('') + label(0, 180, 'A team', null, { left: 820 }), { on: 1, off: 3, now: ['1@team'], wait: '@team' });
    s += part(text(96, 392, '180 setups', B), KP({ on: 2, off: 3, wait: '@one' })) + part(Array.from({ length: 180 }, function (_, i) { return '<rect x="' + (260 + (i % 36) * 25) + '" y="' + (376 + Math.floor(i / 36) * 25) + '" width="18" height="18" rx="4" fill="#C9D3E6" stroke="#8DA3C4" stroke-width="1"/>'; }).join(''), KP({ on: 2, off: 3, wait: '@one' }));
    s += part(text(96, 134, 'Finance: the parts run at the same time', B) + '<g>' + par(560, 126) + '</g>', KP({ on: 3, wait: '@finance' })) + bar(190, 'One agent', 100, '', { on: 3, wait: '@parts' }) + bar(250, 'Team with a lead', 181, '+81 %', { on: 4, now: ['4@eighty'], wait: '@team' });
    s += part(text(96, 350, 'A plan: each step needs the step before', B) + ch(560, 342), KP({ on: 5, wait: '@plan' })) + bar(406, 'One agent', 100, '', { on: 5, wait: L(5, '@plan', 0) + 300 }) + bar(466, 'Best team', 61, '−39 %', { on: 6, now: ['6@thirty'], wait: '@every' }) + bar(526, 'Worst team', 30, '−70 %', { on: 6, now: ['6@seventy'], wait: L(6, '@every', 0) + 400 });
    s += t.note(96, 606, 'Google Research, January 2026: the results of one agent are set to 100 in each task', { on: 2, wait: '@google' });
    return { s: s };
  };

  // step 11: a mistake in a chain, and how strongly mistakes spread. One scale: 42 units for the value 1
  S[11] = function () {
    var s = '', K = 42, x0 = 390, y = [392, 454, 516], c = [96, 372, 648, 924], card = function (i, a, b, bad, o) { return part('<rect class="hl" x="' + (c[i] - 6) + '" y="112" width="232" height="104" rx="13"/><rect class="sheet" x="' + c[i] + '" y="118" width="220" height="92" rx="10"/>' + text(c[i] + 20, 154, a) + '<text x="' + (c[i] + 20) + '" y="190" style="font-weight:650;fill:' + (bad ? '#8E4636' : '#1F2A44') + '">' + b + '</text>', KP(o)); };
    var link = function (i, o) { return part(arrow('M' + (c[i] + 226) + ',164 H' + (c[i] + 262), [c[i] + 272, 164], NAVY), KP(Object.assign({ cls: 'draw keep' }, o))); };
    s += card(0, 'The bill', '$48.20', 0, { on: 1, now: ['2@bill'], wait: 0 }) + link(0, { on: 2, wait: '@reads' }) + card(1, 'The worker reads', '$482.00', 1, { on: 2, now: ['2@four', '4@three'], wait: '@four' }) + link(1, { on: 3, wait: '@adds' }) + card(2, 'The total', 'has $482.00', 1, { on: 3, now: ['3@total', '4@three'], wait: '@adds' }) + link(2, { on: 3, wait: '@plans' }) + card(3, 'The budget', 'has $482.00', 1, { on: 3, now: ['3@budget', '4@three'], wait: '@plans' });
    var b = { x: 640, y: 500, f: 1.25 }; s += t.bath({ on: 1, off: 5, wait: 0 }, b) + t.pipe(100, { on: 1, off: 5, wait: '@wrong' }, b) + t.tiles(100, { on: 1, off: 5, wait: '@wrong' }, b) + t.tub({ on: 1, off: 5, wait: 0 }, b) + t.cabinet({ cm: 80, away: 40 }, { on: 1, off: 5, wait: '@wrong' }, b) + part(label(0, 344, 'The wrong pipe', at(b, t.U(100) + 4, t.V, t.Z + 5), { left: 860, from: [860, 344] }), { on: 1, off: 5, now: ['1@pipe'], wait: '@wrong' });
    s += part(label(0, 254, 'One wrong number, three places', null, { left: c[1] }), { on: 4, now: ['4@three'], wait: '@three' });
    s += part(text(96, 334, 'How strongly mistakes spread', B), KP({ on: 5, wait: '@study' }));
    s += [['One agent', 1, '1', 5, '@one'], ['Team without a checker', 17.2, '17.2', 6, '@team'], ['A lead agent that checks', 4.4, '4.4', 7, '@lead']].map(function (r, i) { return part('<rect class="hl" x="90" y="' + (y[i] - 28) + '" width="1100" height="56" rx="10"/>' + text(x0 - 16, y[i] + 8.4, r[0], { a: 'end' }) + '<rect class="bar" x="' + x0 + '" y="' + (y[i] - 18) + '" width="' + (r[1] * K).toFixed(1) + '" height="36" rx="6"/>' + text(Math.min(x0 + r[1] * K + 14, 1130), y[i] + 8.4, r[2], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); }).join('');
    s += t.note(96, 582, 'Example bill. The bars: Google Research, “error amplification”, measured in the records of the runs.', { on: 5, wait: '@study' }) + t.note(96, 612, 'They do not count wrong answers.', { on: 5, wait: '@study' });
    return { s: s };
  };

  // step 12: three tasks and their arrows
  S[12] = function () {
    var s = '', i, V = 930, y = [120, 296, 470], C = [['Find the bill', 150], ['Check the amount', 216], ['Send the money', 192], ['Confirm', 112]], x = 96, w12 = ['@finds', '@checks', '@sends', '@confirms'], verdict = function (yy, a, b, o, c) { return t.card(V, yy, 254, [a, b], o, c); };
    s += part(text(96, y[0] + 14, 'Read forty contracts', B), KP({ on: 1, wait: 0 }));
    for (i = 0; i < 40; i++) s += part('<rect x="' + (96 + (i % 20) * 34) + '" y="' + (y[0] + 36 + Math.floor(i / 20) * 36) + '" width="24" height="28" rx="4" fill="#DDE8D9" stroke="#93AB90" stroke-width="1.3"/>', KP({ on: 1, wait: 200 + i * 20 }));
    s += part(label(0, y[0] + 6, 'No arrows', null, { left: 420 }), { on: 2, now: ['2@nothing'], wait: '@nothing' }) + verdict(y[0], 'Split it', '40 workers', { on: 2, now: ['2@split'], wait: '@split' }, GREEN);
    s += part(text(96, y[1] + 14, 'Pay a bill', B), KP({ on: 3, wait: 0 })) + C.map(function (c, j) { var r = t.cell(x, y[1] + 66, c[1], c[0], { on: 3, wait: w12[j] }, 'o') + (j ? part(arrow('M' + (x - 42) + ',' + (y[1] + 66) + ' H' + (x - 16), [x - 5, y[1] + 66], NAVY), KP({ on: 4, cls: 'draw keep', wait: L(4, '@needs', 0) + j * 200 })) : ''); x += c[1] + 46; return r; }).join('');
    s += part(label(0, y[1] + 6, 'Each step needs the step before', null, { left: 420 }), { on: 4, now: ['4@needs'], wait: '@needs' }) + verdict(y[1], 'Do not split it', 'one agent', { on: 4, now: ['4@one'], wait: '@one' }, t.CLAY);
    x = 96; s += part(text(96, y[2] + 14, 'Why was the heating off?', B), KP({ on: 5, now: [], wait: 0 })) + [['Question 1', 140], ['Answer 1', 126], ['Question 2', 140], ['Answer 2', 126]].map(function (c, j) { var r = t.cell(x, y[2] + 66, c[1], c[0], { on: 6, wait: L(6, '@question', 0) + j * 300 }, j % 2 ? '' : 'b') + (j ? part(arrow('M' + (x - 42) + ',' + (y[2] + 66) + ' H' + (x - 16), [x - 5, y[2] + 66], NAVY), KP({ on: 6, wait: L(6, '@question', 0) + j * 300 + 100 })) : ''); x += c[1] + 46; return r; }).join('') + part(k.dots(x - 4, y[2] + 66), KP({ on: 6, wait: '@answer' }));
    s += part(label(0, y[2] + 6, 'The next question comes from the answer', null, { left: 420 }), { on: 6, now: ['6@depends'], wait: '@depends' }) + verdict(y[2], 'Do not split it', 'one agent', { on: 7, now: ['7@one'], wait: '@one' }, t.CLAY);
    return { s: s };
  };

  // step 13: what a worker does not see, and the brief beside the work order
  S[13] = function () {
    var s = '', F = 1.7, y0 = 372, R = [['Goal', 'Paint the walls', 'List the changes in this contract', 4, '@goal'], ['Form', 'Green, two coats', 'Three lists: fees, terms, liability', 5, '@form'], ['Source', 'The paint in the hall', 'Only the text of this contract', 6, '@source'], ['Limit', 'Not the doors', 'No advice', 7, '@limit']], y = function (i) { return 214 + i * 86; };
    s += part(k.halo(190, y0, 34, 15) + draw('Crew', 190, y0, F, { job: 'paint' }), { on: 1, off: 3, now: ['1@painters'], wait: 0 }) + part(k.halo(440, y0, 34, 15) + draw('Crew', 440, y0, F, { job: 'paint', flip: 1, who: t.PAINT2 }), { on: 1, off: 3, now: ['1@painters'], wait: 0 }) + part(k.bubble(192, 172, 'I am in room 1', 192), { on: 1, off: 3, now: ['1@talk'], wait: '@talk' }) + part(k.bubble(438, 172, 'Good, I take 2', 438), { on: 1, off: 3, now: ['1@talk'], wait: L(1, '@talk', 0) + 400 });
    s += t.model(790, 290, .62, 'a13', { on: 1, off: 3, now: ['1@worker', '2@one'], wait: '@worker' }, 'Worker 1') + t.model(1084, 290, .62, 'b13', { on: 1, off: 3, now: ['1@worker', '2@another'], wait: L(1, '@worker', 0) + 200 }, 'Worker 2') + part('<rect x="931" y="170" width="12" height="230" rx="3" fill="#C9BFAE" stroke="#8F836F" stroke-width="1.2"/>', KP({ on: 1, off: 3, wait: '@sees' }));
    s += t.cell(715, 460, 150, '$84.20', { on: 2, off: 3, now: ['2@dollars'], wait: '@dollars' }) + t.cell(1009, 460, 150, '4175 cents', { on: 2, off: 3, now: ['2@cents'], wait: '@cents' }) + part(ar(790, 488, 880, 540) + ar(1084, 488, 994, 540), KP({ on: 2, off: 3, cls: 'draw keep', wait: '@sum' })) + t.cell(842, 566, 190, 'Sum: 4259.20', { on: 2, off: 3, now: ['2@wrong'], wait: '@sum' }, 'x') + part(k.cross(1066, 566), KP({ on: 2, off: 3, wait: '@wrong' })) + t.note(715, 632, 'Example numbers', { on: 2, off: 3, wait: '@dollars' });
    s += t.paper(96, 110, 440, 420, 'Work order: bedroom 1', t.CLAY, { on: 3, now: ['3@order'], wait: '@order' }) + t.paper(640, 110, 544, 420, 'Brief of a worker', '#8DA3C4', { on: 3, now: ['3@brief'], wait: '@brief' });
    s += R.map(function (r, i) { return part('<rect class="hl" x="110" y="' + (y(i) - 34) + '" width="412" height="78" rx="9"/>' + t.small(122, y(i) - 6, r[0]) + text(122, y(i) + 26, r[1]), KP({ on: 3, now: [r[3] + r[4]], wait: L(3, '@four', 0) + i * 200 })) + part(arrow('M540,' + (y(i) + 4) + ' H620', [632, y(i) + 4], NAVY), KP({ on: r[3], cls: 'draw keep', wait: r[4] })) + part('<rect class="hl" x="654" y="' + (y(i) - 34) + '" width="516" height="78" rx="9"/>' + t.small(666, y(i) - 6, r[0]) + text(666, y(i) + 26, r[2]), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); }).join('');
    s += part(label(0, 584, 'A fixed form: code can check it', null, { left: 640 }), { on: 5, now: ['5@check'], wait: '@check' });
    return { s: s };
  };

  // step 14: the invoices, and the cost in tokens. One scale: 5,400 units for one dollar
  S[14] = function () {
    var s = '', K = 5400, x0 = 330, inv = function (i, n, w) { var x = 96 + i * 250; return part('<rect class="hl" x="' + (x - 6) + '" y="104" width="232" height="152" rx="13"/>' + k.paper(x, 110, 220, 146, n, t.CLAY), KP({ on: 1, now: ['1@invoice'], wait: L(1, '@invoice', 0) + i * 220 })) + part(text(x + 26, 204, 'Work') + text(x + 194, 204, w, { a: 'end' }), KP({ on: 1, wait: L(1, '@invoice', 0) + i * 220 })) + part('<rect class="hl" x="' + (x + 14) + '" y="212" width="192" height="34" rx="7"/>' + text(x + 26, 237, 'Trip') + text(x + 194, 237, '$40', { a: 'end' }), KP({ on: 1, now: ['1@trip'], wait: '@trip' })); };
    s += inv(0, 'Painter', '$300') + inv(1, 'Plumber', '$350') + inv(2, 'Tiler', '$400') + t.note(96, 284, 'Example invoices', { on: 1, wait: '@invoice' });
    s += part('<rect class="hl" x="870" y="104" width="318" height="152" rx="13"/><rect class="sheet" x="876" y="110" width="306" height="140" rx="10"/>' + '<g transform="translate(926 180) scale(.4)">' + k.net('') + '</g>' + text(986, 160, 'Each worker:', B) + text(986, 194, '+ its brief') + text(986, 228, '+ its note'), KP({ on: 2, now: ['2@tokens'], wait: '@worker' }));
    s += part(text(96, 334, 'The price of one long statement', B), KP({ on: 3, wait: '@prices' }));
    s += part('<rect class="hl" x="90" y="352" width="1100" height="60" rx="10"/>' + text(x0 - 16, 390, 'One agent', { a: 'end' }) + '<rect x="' + x0 + '" y="362" width="' + .0675 * K + '" height="40" rx="6" fill="#8DA3C4"/>' + text(x0 + .0675 * K + 14, 390, '$0.0675', B), KP({ on: 3, now: ['3@seven'], wait: '@one' }));
    s += [0, 1, 2, 3, 4].map(function (i) { return part('<rect x="' + (x0 + i * .0225 * K) + '" y="430" width="' + (.0225 * K - 3) + '" height="40" rx="5" fill="#A9B5CD"/>', KP({ on: 4, wait: L(4, '@workers', 0) + i * 140 })); }).join('') + part(text(x0 - 16, 458, 'Five workers + lead', { a: 'end' }), KP({ on: 4, wait: '@five' })) + part('<rect x="' + (x0 + .1125 * K) + '" y="430" width="' + .015 * K + '" height="40" rx="5" fill="' + t.CLAY + '"/>', KP({ on: 4, wait: '@lead' })) + part(text(x0 + .1125 * K - 20, 500, 'the lead agent'), KP({ on: 4, wait: '@lead' }));
    s += part(label(0, 450, '$0.1275', null, { left: 1036 }), { on: 4, now: ['4@thirteen'], wait: '@thirteen' });
    s += part(label(0, 552, 'Nearly two times the price', null, { left: 96 }), { on: 5, now: ['5@two'], wait: '@nearly' }) + part(label(0, 552, 'Split only for a better or a faster answer', null, { left: 470 }), { on: 6, now: ['6@split'], wait: '@split' });
    s += t.note(96, 612, 'Example prices: $3 for one million input tokens, $15 for one million output tokens', { on: 3, wait: '@prices' });
    return { s: s };
  };

  // step 15: what to do
  S[15] = function () {
    var s = '', R = [['Write down the parts', 1, '@parts'], ['Draw an arrow to who needs it', 2, '@arrow'], ['No arrow: different workers', 3, '@without'], ['A chain: one agent', 4, '@chain'], ['Check before you build on it', 5, '@check']], a = { x: 800, y: 266, f: .92 }, b = { x: 1050, y: 266, f: .92 }, c = { x: 824, y: 524, f: 1.02 }, ch = ['Pipe', 'Tiles', 'Cabinet'];
    s += R.map(function (r, i) { var Y = 148 + i * 84; return part('<rect class="hl" x="96" y="' + (Y - 32) + '" width="500" height="64" rx="11"/><circle cx="130" cy="' + Y + '" r="18" fill="#E3EAF5"/>' + text(130, Y + 8.4, i + 1, { a: 'middle', s: t.bold }) + text(166, Y + 8.4, r[0]), KP({ on: r[1], now: [r[1]], wait: i ? r[2] : 0 })); }).join('');
    s += [a, b].map(function (g, i) { return t.room(g, { on: 1, now: ['3@different'], wait: 200 + i * 200 }) + t.paint(g, i ? t.P2 : t.P1, 1, { on: 1, wait: 200 + i * 200 }) + t.bed(g, i ? { c: '#C9A6A0', d: '#A9837D' } : { c: '#C3CCDD', d: '#97A5BF' }, { on: 1, wait: 200 + i * 200 }); }).join('');
    s += t.bath({ on: 1, wait: 600 }, c) + t.pipe(80, { on: 1, wait: 600 }, c) + t.tiles(80, { on: 1, now: ['4@chain'], wait: 600 }, c) + t.tub({ on: 1, wait: 600 }, c) + t.cabinet({ cm: 80, pipe: 1 }, { on: 1, wait: 600 }, c) + t.crew(c, 40, -20, { job: 'lead', pose: 'raise', tool: 'tape', flip: 1 }, { on: 1, now: ['5@check'], wait: 600 }, 1.02);
    s += ch.map(function (n, i) { return t.cell(1040, 408 + i * 84, 130, n, { on: 2, now: ['4@chain'], wait: L(2, '@each', 0) + i * 250 }, ['o', 't', ''][i]) + (i ? part(arrow('M1105,' + (408 + i * 84 - 59) + ' V' + (408 + i * 84 - 39), [1105, 408 + i * 84 - 28], NAVY, { a: 90 }), KP({ on: 2, cls: 'draw keep', wait: L(2, '@needs', 0) + i * 250 })) : ''); }).join('');
    return { s: s };
  };
})();

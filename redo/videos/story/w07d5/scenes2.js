/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, t = k.so, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, small = k.small, C = k.CAST;
  var draw = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  var sheet = function (x, y, w, h) { return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; };
  var chip = function (x, y, w, h, s, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (o && o.f || '#DCE5F4') + '" stroke="' + (o && o.l || '#8DA3C4') + '" stroke-width="1.5"/>' + text(x + w / 2, y + h / 2 + 8.2, s, { a: 'middle', s: 'font-weight:650' }); };

  // step 8: forty answers
  S[8] = function () {
    var s = '', X = 108, g = 46, yF = 196, yG = 366, one = function (yy, on, w, st) { return k.cells(X, yy, 20, 20, st, { on: on, wait: w, step: 45 }, 38, g); }, bx = 1104;
    s += part(text(X - 18, yF - 40, '20 answers with one fault', B), KP({ on: 1, wait: '@fault' })) + part(text(X - 18, yG - 40, '20 good answers', B), KP({ on: 1, wait: '@good' }));
    s += one(yF, 1, 0, function () { return 'blue'; }) + one(yG, 1, 300, function () { return 'blue'; });
    s += k.brain(bx, 210, .74, 'n8', { on: 2, now: ['2@judge', '5@judge'], wait: '@judge' }, 'Small judge') + part(label(bx, 352, 'One rule'), { on: 2, now: ['2@rule'], wait: '@rule' });
    s += one(yF, 3, '@found', function (i) { return i < 19 ? 'ok' : 'bad'; }) + part(label(0, 256, '19 found', null, { left: X - 19 }), { on: 3, now: ['3@nineteen', '5@well'], wait: '@nineteen' }) + part(label(0, 256, '1 missed', null, { right: X + 19 * g + 19 }), { on: 3, now: ['3@faults'], wait: '@faults' });
    s += one(yG, 4, '@passed', function (i) { return i < 15 ? 'ok' : 'bad'; }) + part(label(0, 426, '15 passed', null, { left: X - 19 }), { on: 4, now: ['4@fifteen'], wait: '@fifteen' }) + part(label(0, 426, '5 failed', null, { right: X + 19 * g + 19 }), { on: 4, now: ['4@good', '5@fails'], wait: '@good' });
    s += part(sheet(X - 19, 486, 250, 96) + text(X + 5, 524, '34 of 40 right') + text(X + 5, 560, 'One number only', { c: 'k' }), KP({ on: 6, wait: '@total' })) + part(k.cross(X + 229, 490), KP({ on: 6, wait: '@show' }));
    s += [['TPR 95%', 'Share of the faults found'], ['TNR 75%', 'Share of the good ones passed']].map(function (q, i) { var x = 400 + i * 400, w = i ? 382 : 360; return part(sheet(x, 486, w, 96) + t.hl(x + 6, 492, w - 12, 84, 8) + text(x + 26, 524, q[0], B) + text(x + 26, 560, q[1], { c: 'k' }), KP({ on: 6, now: ['6@both'], wait: L(6, '@both') + i * 250 - 300 })); }).join('');
    s += part(small(X - 19, 628, 'Real runs on our computer (qwen3.5:4b)'), KP({ on: 2, wait: '@computer' }));
    return { s: s, go: { 2: function (mv) { k.pulse('n8', mv, [L(2, '@judge', 0)]); } } };
  };

  // step 9: a rule and a larger model. Three rows, two bars out of 20
  S[9] = function () {
    var s = '', X = 90, W = 1096, B1 = 500, B2 = 850, bw = 206, y = function (i) { return 234 + i * 116; }, R = [['Small model', 0, 19, 11], ['Small model', 1, 19, 15], ['Larger model', 1, 20, 19]];
    var frame = function (i, on, w) { var yy = y(i), r = R[i]; return part(sheet(X, yy - 48, W, 96) + '<g transform="translate(' + (X + 58) + ' ' + yy + ') scale(' + (i === 2 ? .58 : .36) + ')">' + k.net('') + '</g>' + text(X + 124, yy - 6, r[0], B), KP({ on: on, wait: w })) + part(text(X + 124, yy + 26, r[1] ? 'with the rule' : '“Is this answer good?”', { c: 'k' }), KP({ on: on, wait: i === 0 ? '@answer' : w })); };
    var bar = function (i, j, on, w, now) { var x = j ? B2 : B1, v = R[i][2 + j]; return part('<rect x="' + x + '" y="' + (y(i) - 16) + '" width="' + bw + '" height="32" rx="6" fill="#EEF0F4"/>', KP({ on: on, wait: w })) + part('<rect class="bar" x="' + x + '" y="' + (y(i) - 16) + '" width="' + bw * v / 20 + '" height="32" rx="6"/>' + text(x + bw + 16, y(i) + 8, v, B), KP({ on: on, wait: w, now: now })); };
    s += part(text(X + 24, 158, 'The judge', B) + text(B1, 158, 'Faults found', B) + text(B2, 158, 'Good answers passed', B), KP({ on: 1, wait: 0 }));
    s += frame(1, 1, 0) + bar(1, 0, 1, 200, []) + bar(1, 1, 1, 200, ['4@saved']);
    s += frame(0, 2, '@took') + bar(0, 0, 3, 0, []) + bar(0, 1, 3, '@eleven', ['3@eleven']) + part(label(0, 350, '+4', null, { right: X + W - 16 }), { on: 4, now: ['4@four'], wait: '@four' });
    s += frame(2, 5, '@larger') + bar(2, 0, 6, '@twenty', ['6@twenty']) + bar(2, 1, 6, '@passed', ['6@passed']);
    s += part(label(0, 578, 'The rule', null, { left: X }), { on: 1, now: ['1@two', '2@rule', '4@rule'], wait: '@two' }) + part(label(0, 578, 'The model', null, { left: X + 136 }), { on: 1, now: ['1@two', '5@model'], wait: '@two' }) + part(small(B1, 586, 'The same 40 answers, on our computer (qwen3.5:4b and 9b)'), KP({ on: 1, wait: 300 }));
    return { s: s };
  };

  // step 10: one example helps more
  S[10] = function () {
    var s = '', X = 90, W = 470, PX = 620, PW = 566, line = function (y, l) { return l.map(function (q, i) { return text(PX + 26, y + i * 31, q, i ? {} : { c: 'k' }); }).join(''); };
    s += k.brain(X + 44, 154, .44, 'n10', { on: 1, now: ['1@judge'], wait: 0 }, 0) + part(text(X + 104, 162, 'The larger judge', B), KP({ on: 1, wait: 0 })) + part(small(X + 300, 161, '(qwen3.5:9b)'), KP({ on: 1, wait: 0 }));
    s += part(sheet(X, 212, W, 96) + t.hl(X + 6, 218, W - 12, 84, 8) + small(X + 26, 246, 'Answer') + text(X + 26, 282, 'There is a fee if you pay late.'), KP({ on: 1, now: ['2@answer'], wait: '@good' }));
    s += part(arrow('M' + (X + W / 2) + ',314 V346', [X + W / 2, 358], NAVY, { a: 90 }), draw({ on: 1, wait: '@failed' })) + part(sheet(X, 364, W, 122), KP({ on: 1, wait: '@failed' })) + part(t.red(X + 62, 400, 'Fail'), KP({ on: 1, off: '6@passed', wait: '@failed' }));
    s += part(t.hl(X + 6, 426, W - 12, 52, 8) + text(X + 26, 460, 'It “fails to specify the amount”'), KP({ on: 3, off: '6@passed', now: ['3@amount', '4@critique'], wait: '@failed' }));
    s += part(chip(X + 26, 379, 84, 42, 'Pass', { f: '#E6EFE6', l: GREEN }) + text(X + 26, 460, 'No wrong fact'), KP({ on: 6, wait: '@passed' })) + part(text(X + 130, 408, 'Nothing changed', { c: 'k' }), KP({ on: 5, off: '6@passed', wait: '@nothing' }));
    s += part(k.draw('AppleNear', X + 44, 582, 1, { r: 26 }) + k.draw('AppleNear', X + 100, 582, 1, { r: 17 }) + text(X + 140, 574, 'Like the size: not the rule'), KP({ on: 4, off: 7, wait: '@size' }));
    s += part(k.paper(PX, 108, PW, 378, 'The prompt', NAVY) + text(PX + 26, 204, 'Every fact in the answer') + text(PX + 26, 236, 'is stated in the context.'), KP({ on: 3, wait: 0 }));
    s += part(t.hl(PX + 12, 254, PW - 24, 106, 8) + line(284, ['A new sentence', 'Do not fail an answer', 'because it is not complete.']), KP({ on: 5, now: ['5@fail'], wait: '@wrote' })) + part(k.xmark(PX + PW - 40, 277), KP({ on: 5, wait: '@nothing' }));
    s += part(t.hl(PX + 12, 368, PW - 24, 106, 8) + line(398, ['A new example', 'PASS: “A card payment has a fee.”', 'It is not complete, but it has no wrong fact.']), KP({ on: 6, now: ['6@example'], wait: '@example' })) + part(k.tick(PX + PW - 40, 391), KP({ on: 6, wait: '@passed' }));
    s += k.person('Peter', 700, 606, .98, { on: 7, now: ['7@peter'], wait: 0 }, { tag: 0 }) + part(k.halo(820, 604, 32, 14) + k.draw('Figure', 820, 606, .98, Object.assign({ flip: 1 }, t.HELPER)), { on: 7, wait: 0, now: ['7@peter'] }) + part(k.draw('AppleNear', 760, 606, 1, { r: 17 }), KP({ on: 7, wait: 100 })) + part(label(0, 572, 'Show an example', null, { left: 890 }), { on: 7, now: ['7@example'], wait: '@example' });
    return { s: s };
  };

  // step 11: the prompt of the judge
  S[11] = function () {
    var s = '', tk = k.tok, X = 88, W = 880, l = function (a, b) { return tk.k(a) + b; }, st = function (a) { return tk.s(a); };
    s += k.code(X, 108, W, 'The prompt of the judge', [
      [l('Criterion:', ' every fact … is stated in the CONTEXT.'), ['2@rule']],
      [l('PASS:', ' all facts are in the context …'), ['3@passes']],
      [l('FAIL:', ' any fact is missing …, changed …'), ['3@fails']],
      ['Ignore tone, length and citation format.', ['5@tone']],
      [l('Example FAIL:', ' context … $30. Answer says … $35.'), ['4@wrong']],
      [l('Example PASS:', ' context says bank payments are free.'), ['4@words']],
      ['  Answer says ' + st('"Paying from your bank costs nothing [1]."'), ['4@words']],
      ['Reply in JSON with ' + st('"critique"') + ' and ' + st('"passed"') + '.', ['6@reply']]], { on: 1, wait: 0, step: 110, colour: NAVY, rows: 39 });
    s += part(small(X, 536, 'Shortened from the real prompt of the lesson'), KP({ on: 1, wait: 300 }));
    s += k.brain(1090, 176, .62, 'n11', { on: 1, now: ['1@judge'], wait: '@judge' }, 'Judge') + part(label(1090, 300, 'One rule'), { on: 2, now: ['2@one'], wait: '@one' });
    s += part(sheet(X, 562, 460, 66) + t.hl(X + 6, 568, 448, 54, 8) + k.mono(X + 24, 603, st('"critique"')) + text(X + 184, 603, 'one sentence, why'), KP({ on: 6, now: ['6@critique'], wait: '@critique' })) + part(sheet(X + 484, 562, 396, 66) + t.hl(X + 490, 568, 384, 54, 8) + k.mono(X + 508, 603, st('"passed"')) + text(X + 648, 603, 'true or false'), KP({ on: 6, now: ['6@verdict'], wait: '@verdict' }));
    s += k.brain(1090, 426, .62, '', { on: 7, now: ['7@judge'], wait: '@second' }, 'Second judge') + part(label(1090, 550, 'Second rule'), { on: 7, now: ['7@rule'], wait: '@rule' });
    return { s: s, go: { 1: function (mv) { k.pulse('n11', mv, [L(1, '@judge', 0)]); } } };
  };

  // step 12: when faults are rare. 50 x 20 dots; 20 are faults
  S[12] = function () {
    var s = '', X = 330, Y = 130, g = 11.6, i, all = '', F = [], G = [], n = 0, pos = function (i) { return [X + (i % 50) * g, Y + Math.floor(i / 50) * g]; }, dot = function (p, r, c, l) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + c + '"' + (l ? ' stroke="' + l + '" stroke-width="1.4"' : '') + '/>'; }, RED = '#B0604F', PX = 976;
    for (i = 0; i < 20; i++) F.push(3 + i * 49 + (i * i * 7 + i * 13) % 47); for (i = 0; G.length < 49; i++) { n = 4 + i * 19 + (i * i * 5 + i * 11) % 17; if (F.indexOf(n) < 0) G.push(n); }
    for (i = 0; i < 1000; i++) all += dot(pos(i), 3.7, '#B4BFD2');
    s += part(k.draw('FarmTree', 160, 270, 1.45), KP({ on: 1, wait: 0 })) + part(k.draw('FarmCrate', 130, 380, 1.2, {}), KP({ on: 1, wait: '@apples' })) + part(k.draw('FarmCrate', 216, 424, 1.2, {}), KP({ on: 1, wait: '@good' })) + part(label(194, 500, 'Almost all good'), { on: 1, now: ['1@good'], wait: '@almost' });
    s += part(all, KP({ on: 2, wait: '@thousand' })) + part(label(0, 384, '1,000 answers', null, { left: X - 4 }), { on: 2, now: ['2@thousand'], wait: '@thousand' });
    s += part(F.map(function (i) { return dot(pos(i), 5.4, RED, '#fff'); }).join(''), KP({ on: 2, wait: '@twenty' })) + part(label(0, 384, '20 faults', null, { left: X + 200 }), { on: 2, now: ['2@fault'], wait: '@twenty' });
    // the ones that the judge takes out: a ring in the field, and a dot in the pile
    var pile = function (j) { return [PX + (j % 10) * 21, 140 + Math.floor(j / 10) * 21]; }, ring = function (i, c) { var p = pos(i); return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7.4" fill="none" stroke="' + c + '" stroke-width="2.2"/>'; };
    s += part(F.slice(0, 18).map(function (i) { return ring(i, RED); }).join(''), KP({ on: 3, wait: '@finds' })) + F.slice(0, 18).map(function (_, j) { return part(dot(pile(j), 8, RED), KP({ on: 3, wait: L(3, '@finds') + j * 60 })); }).join('');
    s += part(G.map(function (i) { return ring(i, NAVY); }).join(''), KP({ on: 4, wait: '@fails' })) + G.map(function (_, j) { return part(dot(pile(j + 18), 8, '#8D9BB5'), KP({ on: 4, wait: L(4, '@fails') + j * 30 })); }).join('');
    s += part(arrow('M' + (X + 49 * g + 14) + ',210 H944', [956, 210], NAVY), draw({ on: 3, wait: '@finds' }));
    s += part(label(0, 446, '90% of 20 faults = 18', null, { left: X - 4 }), { on: 3, now: ['3@eighteen'], wait: '@ninety' }) + part(label(0, 500, '5% of 980 good ones = 49', null, { left: X - 4 }), { on: 4, now: ['4@forty', '6@mistake'], wait: '@five' });
    s += part(label(0, 316, '67 to read', null, { left: PX - 10 }), { on: 5, now: ['5@sixty'], wait: '@sixty' }) + part(text(PX - 6, 368, 'Only 18 have a fault', { s: t.badf }), KP({ on: 5, wait: '@eighteen' }));
    s += part(k.draw('CrateNear', 1064, 496, .84, { sign: 'Juice', c: 'dark' }) + [0, 1, 4, 2, 5, 3, 6, 7].map(function (i) { var q = PRO.crateSpot(i); return k.draw('AppleNear', 1064 + q[0] * .84, 496 + q[1] * .84, 1, { r: 21, k: i === 4 ? 'soft' : i === 3 ? 'hole' : 'good' }); }).join(''), KP({ on: 6, wait: 0 })) + part(label(1064, 624, 'Mostly good ones'), { on: 6, now: ['6@good'], wait: '@good' }) + part(label(0, 554, 'Repair this mistake first', null, { left: X - 4 }), { on: 6, now: ['6@repair'], wait: '@repair' });
    s += part(small(X - 4, 616, 'A calculated example, not a real run'), KP({ on: 3, wait: 0 }));
    return { s: s };
  };

  // step 13: two apples, two answers, in both orders
  S[13] = function () {
    var s = '', P1 = 230, P2 = 420, Y = 504, D = P2 - P1, RX = 660, ap = function (id, x, c, o) { return part('<g id="' + id + '">' + k.draw('AppleNear', x, Y + 6, 1, { r: 32, c: c }) + '</g>', KP(o)); };
    s += part(k.draw('FarmStall', 190, 296, 1.02, {}), KP({ on: 1, wait: '@apples' })) + part(k.draw('SortPlate', P1, Y, 1, { r: 58 }) + k.draw('SortPlate', P2, Y, 1, { r: 58 }), KP({ on: 1, wait: 0 })) + ap('s13a', P1, 'red', { on: 1, wait: 0 }) + ap('s13b', P2, 'green', { on: 1, wait: 0 });
    s += part(label((P1 + P2) / 2, 606, 'Which one tastes better?'), { on: 1, off: '2@first', now: ['1@better'], wait: '@which' });
    s += k.solid(k.draw('Figure', 510, 400, 1.1, Object.assign({ flip: 1 }, t.GUEST)), { on: 2, now: ['2@guest', '3@guest'], wait: '@guest' }, k.halo(510, 400, 34, 15)) + part(label(0, 326, 'Guest', null, { left: 540 }), { on: 2, now: ['2@guest', '3@guest'], wait: '@guest' });
    s += part(label(P1, 566, 'First'), { on: 2, now: ['2@first', '3@order'], wait: '@first' }) + part(label(P2, 566, 'Second'), { on: 2, now: ['3@order'], wait: '@first' }) + part('<circle cx="' + (P1 - 62) + '" cy="450" r="17" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/>' + k.tick(P1 - 63, 450), KP({ on: 2, off: '3@changes', wait: '@likes' })) + part('<circle cx="' + (P1 - 62) + '" cy="450" r="17" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/>' + k.tick(P1 - 63, 450), KP({ on: 3, wait: L(3, '@changes') + 900 }));
    s += k.solid(k.draw('Figure', 414, 392, 1.1, Object.assign({}, C.Peter)), { on: 3, now: ['3@peter'], wait: '@peter' }, k.halo(414, 392, 34, 15)) + part(label(0, 326, 'Peter', null, { right: 386 }), { on: 3, now: ['3@peter'], wait: '@peter' });
    // the judge
    s += k.brain(RX + 60, 158, .56, 'n13', { on: 4, now: ['4@judge'], wait: '@judge' }, 'Judge') + part(label(0, 158, 'Position bias', null, { left: RX + 150 }), { on: 4, now: ['4@position'], wait: '@position' });
    var oy = [294, 356], ord = function (n, a, b, on, w) { var y = oy[n], ca = { f: '#EBD3CB', l: '#A06353' }, cb = { f: '#DDE4CB', l: '#72824E' }; return part(small(RX, y + 8, n ? 'Again' : 'One time') + chip(RX + 104, y - 24, 146, 48, 'Answer ' + a, a === 'A' ? ca : cb) + chip(RX + 262, y - 24, 146, 48, 'Answer ' + b, b === 'A' ? ca : cb), KP({ on: on, wait: w })); }, pick = function (n, a, on, w) { return part(arrow('M' + (RX + 416) + ',' + oy[n] + ' H' + (RX + 434), [RX + 446, oy[n]], GREEN), draw({ on: on, wait: w })) + part(text(RX + 456, oy[n] + 8, a + ' wins', B), KP({ on: on, wait: w })); };
    s += part(small(RX + 177, 256, 'First', 'middle') + small(RX + 335, 256, 'Second', 'middle'), KP({ on: 4, wait: '@two' })) + ord(0, 'A', 'B', 4, '@two') + pick(0, 'A', 4, '@habit') + ord(1, 'B', 'A', 6, '@change') + pick(1, 'B', 6, '@order');
    for (var i = 0; i < 10; i++) s += part('<rect x="' + (RX + i * 34) + '" y="412" width="27" height="27" rx="6" fill="' + (i < 5 ? '#D9A295' : '#E3E6EC') + '" stroke="' + (i < 5 ? BAD : '#B4BDCC') + '" stroke-width="1.5"/>', KP({ on: 5, wait: L(5, '@tests') + i * 60 }));
    s += part(label(0, 426, 'Half changed', null, { left: RX + 354 }), { on: 5, now: ['5@half'], wait: '@half' }) + part(small(RX, 470, 'One model, in tests from 2023'), KP({ on: 5, wait: '@tests' }));
    s += part(label(0, 526, 'The same one two times: it wins', null, { left: RX }), { on: 7, now: ['7@same'], wait: '@same' }) + part(label(0, 584, 'Not the same: a tie', null, { left: RX }), { on: 7, now: ['7@tie'], wait: '@not' });
    var sw = function (mv, a, b, h) { var w = Math.max(200, L(3, '@changes')); [['s13a', D, -h], ['s13b', -D, h * .5]].forEach(function (q) { k.fly(q[0], mv, [[0, [0, 0], 1], [w, [0, 0], 1, 'ease-in-out'], [w + 450, [q[1] / 2, q[2]], 1, 'ease-in-out'], [w + 900, [q[1], 0], 1]]); }); };
    var end = function () { k.fly('s13a', false, [[0, [D, 0], 1]]); k.fly('s13b', false, [[0, [-D, 0], 1]]); };
    return { s: s, go: { 0: function () { k.fly('s13a', false, [[0, [0, 0], 1]]); k.fly('s13b', false, [[0, [0, 0], 1]]); }, 3: function (mv) { sw(mv, 0, 0, 66); }, 4: function (mv) { end(); k.pulse('n13', mv, [L(4, '@judge', 0)]); }, 5: end, 6: end, 7: end } };
  };

  // step 14: try it. Forty answers, your grade and the grade of the judge
  S[14] = function () {
    var s = '', rg = '', X = 440, W = 750, CX = 570, g = 31, bad = [1, 3, 4, 7, 9, 10, 13, 14, 17, 18, 20, 23, 25, 26, 28, 31, 33, 35, 36, 39], dif = [9, 5, 16, 22, 30], later = [22], by = [158, 262], i, cell = function (i, r, st) { return k.cell(CX + (i % 20) * g, by[i < 20 ? 0 : 1] + r * 36, st, 27); }, isBad = function (i) { return bad.indexOf(i) >= 0; }, flip = function (b) { return b ? 'bad' : 'ok'; };
    s += part(k.draw('CrateNear', 246, 340, 1.04, { sign: 'Market' }) + [0, 1, 4, 2, 5, 3, 6, 7].map(function (i) { var q = PRO.crateSpot(i); return k.draw('AppleNear', 246 + q[0] * 1.04, 340 + q[1] * 1.04, 1, { r: [25, 19, 26, 20, 18, 25, 26, 19][i] }); }).join(''), KP({ on: 1, wait: 0 }));
    s += part(sheet(X, 108, W, 240), KP({ on: 1, wait: '@forty' })) + part([0, 1].map(function (b) { return text(X + 26, by[b] + 8, 'You'); }).join(''), KP({ on: 1, wait: '@yourself' })) + part([0, 1].map(function (b) { return text(X + 26, by[b] + 44, 'Judge'); }).join(''), KP({ on: 2, wait: '@judge' }));
    for (i = 0; i < 40; i++) {
      var d = dif.indexOf(i) >= 0, end = later.indexOf(i) >= 0;
      s += part(cell(i, 0, flip(isBad(i))), KP({ on: 1, wait: L(1, '@grade') + i * 28 })) + part(cell(i, 1, flip(d ? !isBad(i) : isBad(i))), KP({ on: 2, off: d && !end ? '5@add' : undefined, wait: L(2, '@judge') + i * 28 }));
      if (d) rg += part('<rect x="' + (CX + (i % 20) * g - 17.5) + '" y="' + (by[i < 20 ? 0 : 1] - 18) + '" width="35" height="72" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 4, off: end ? undefined : '5@add', wait: L(4, '@disagree') - 300 }));
      if (d && !end) s += part(cell(i, 1, flip(isBad(i))), KP({ on: 5, wait: '@add' }));
    }
    s += rg + part(label(0, 402, 'One rule', null, { right: 1190 }), { on: 2, now: ['2@rule'], wait: '@rule' });
    s += part(label(0, 402, 'Faults found: 19 of 20', null, { left: X }), { on: 3, off: '5@count', now: ['3@faults'], wait: '@faults' }) + part(label(0, 402, 'Good passed: 16 of 20', null, { left: X + 292 }), { on: 3, off: '5@count', now: ['3@good'], wait: '@good' });
    s += part(label(0, 402, 'Faults found: 20 of 20', null, { left: X }), { on: 5, now: ['5@count'], wait: '@count' }) + part(label(0, 402, 'Good passed: 19 of 20', null, { left: X + 292 }), { on: 5, now: ['5@count'], wait: '@count' });
    s += part(label(0, 460, 'Read these critiques', null, { left: X }), { on: 4, now: ['4@critique'], wait: '@critique' }) + part(label(0, 460, 'Then add an example', null, { left: X + 292 }), { on: 5, now: ['5@example'], wait: '@example' });
    s += part(text(X, 526, 'Test again:'), KP({ on: 6, wait: 0 })) + ['New model', 'New prompt', 'New bot'].map(function (q, i) { return part(label(0, 518, q, null, { left: X + 146 + [0, 170, 352][i] }), { on: 6, now: ['6@' + ['model', 'prompt', 'bot'][i]], wait: '@' + ['model', 'prompt', 'bot'][i] }); }).join('');
    s += part(label(0, 590, 'Check the judge first, then its numbers', null, { left: X }), { on: 7, now: ['7@check'], wait: '@check' }) + part(small(1190, 598, 'Example numbers', 'end'), KP({ on: 1, wait: '@grade' }));
    return { s: s };
  };
})();

/* Steps 9 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.t8, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, A = t.A, Z = t.Z, at = t.at, KP = t.KP, rep = t.rep;

  // step 9: three checks, then the database
  S[9] = function () {
    var s = '', X = 440, R = [['Is the tool in the list?', 2, '@tool'], ['Is the field filled in?', 3, '@field'], ["Is it a bill of Alice?", 4, '@bill']], y = function (i) { return 216 + i * 64; };
    s += t.card(96, 180, 280, ['Request', 'get_bill', 'BILL-1001'], { on: 1, now: ['1@request'], wait: '@request' }) + part(arrow('M384,244 H412', [424, 244], NAVY), { on: 1, cls: 'draw keep', wait: '@reads' });
    s += part(k.win(X, 112, 380, 276, 'Your code', 'code'), KP({ on: 1, wait: '@code' })) + R.map(function (r, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(i) - 34) + '" width="356" height="52" rx="8"/>' + text(X + 28, y(i), r[0]), KP({ on: r[1], now: [r[1]], wait: 0 })) + part(k.tick(X + 340, y(i) - 8), KP({ on: r[1], wait: L(r[1], r[2], 0) + 500 })); }).join('');
    s += t.db(890, 160, 296, { on: 5, wait: '@database' }, ['6@row']) + part(arrow('M828,244 H862', [874, 244], NAVY), { on: 5, cls: 'draw keep', wait: '@read' });
    s += part(arrow('M1038,344 V432', [1038, 444], GREEN, { a: 90 }), { on: 6, cls: 'draw keep', wait: '@finds' }) + t.card(560, 456, 626, ['City Power, $84.20', 'due on December 28, 2026'], { on: 6, now: ['6@eighty'], wait: '@row' }, GREEN);
    return { s: s };
  };

  // step 10: the result goes back, and the answer
  S[10] = function () {
    var s = '', T = rep('v', 20); T[1] = '-';
    s += t.card(96, 112, 330, ['Question', 'How much is BILL-1001?'], { on: 2, now: ['2@question'], wait: '@question' }, '#A394B8') + t.card(96, 218, 330, ['Request', 'id: ' + t.ID], { on: 2, now: ['2@request', '1@id'], wait: '@request' }) + t.card(96, 324, 330, ['Result: $84.20', 'id: ' + t.ID], { on: 1, now: ['1@row', '1@id'], wait: '@row' }, GREEN);
    s += part(arrow('M438,262 H486', [498, 262], NAVY), { on: 1, cls: 'draw keep', wait: '@model' }) + t.model(602, 244, .92, 'm10', { on: 1, now: ['1@model', '2@model', '3@model'], wait: '@model' });
    s += part(arrow('M704,262 H752', [764, 262], GREEN), { on: 3, cls: 'draw keep', wait: '@answers' }) + part(k.win(778, 112, 406, 300, 'Bill app'), KP({ on: 3, wait: '@answers' })) + part('<rect class="hl" x="790" y="184" width="382" height="140" rx="14"/>' + k.msg(798, 190, ['Bill BILL-1001 is $84.20', 'and is due on December', '28, 2026.'], {}).s, KP({ on: 4, now: [4], wait: 0 }));
    s += part(text(96, 488, 'Twenty tries', B), KP({ on: 5, wait: '@twenty' })) + t.tries(96, 530, T, 20, { on: 5 }, L(5, '@nineteen', 0), 70);
    s += part(label(0, 602, 'Right: 19', null, { left: 96 }), { on: 5, now: ['5@right'], wait: '@right' }) + part(label(0, 602, 'No answer: 1', null, { left: 250 }), { on: 6, now: ['6@stopped'], wait: '@stopped' }) + part(label(0, 602, 'Invented: 0', null, { left: 446 }), { on: 6, now: ['6@invented'], wait: '@invented' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m10', mv, [L(3, '@read', 0)]); } } };
  };

  // step 11: two calls in one reply
  S[11] = function () {
    var s = '', Y = [128, 300], ID = [t.ID1, t.ID2], N = ['BILL-1001', 'BILL-1002'], M = ['$84.20', '$41.75'];
    s += part(k.msg(96, 112, ['How much are the bills', 'BILL-1001 and', 'BILL-1002?'], {}).s, KP({ on: 1, wait: '@two' })) + part(arrow('M214,238 V268', [214, 280], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: 0 }) + t.model(214, 370, .9, 'm11', { on: 2, now: ['2@model'], wait: 0 });
    s += [0, 1].map(function (i) { return part(arrow(['M316,334 H410 Q424,334 424,320 V189 Q424,175 438,175 H446', 'M316,377 H410 Q424,377 424,363 V361 Q424,347 438,347 H446'][i], [458, Y[i] + 47], NAVY), { on: 2, cls: 'draw keep', wait: L(2, '@requests', 0) + i * 500 }) + t.card(470, Y[i], 306, ['get_bill, ' + N[i], 'id: ' + ID[i]], { on: 2, now: ['2@id', '4@request'], wait: L(2, '@requests', 0) + i * 500 }) + part(arrow('M784,' + (Y[i] + 47) + ' H858', [870, Y[i] + 47], GREEN), { on: 3, cls: 'draw keep', wait: L(3, '@results', 0) + i * 500 }) + t.card(882, Y[i], 304, ['Result: ' + M[i], 'id: ' + ID[i]], { on: 3, now: ['3@results', '4@result'], wait: L(3, '@results', 300) + i * 500 }, GREEN); }).join('');
    s += part(label(827, 261, 'Your code'), { on: 3, now: ['3@code'], wait: '@code' }) + part(label(827, 470, 'One request, one result'), { on: 5, now: ['5@one'], wait: '@exactly' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m11', mv, [L(2, '@writes', 0)]); } } };
  };

  // step 12: no result
  S[12] = function () {
    var s = '', G = { x: 290, y: 300, f: 1.04 }, X = 566, d = at(G, 60, 40);
    s += t.shop({ on: 1, wait: 0 }, G, { open: 1 }) + k.solid(draw('Figure', d[0], d[1], G.f, Object.assign({}, t.SELLER)), { on: 1, now: ['2@seller'], wait: 0 }, k.halo(d[0], d[1], 32, 15)) + part(k.msg(196, 444, ['Where is the box', 'for ticket 14?'], {}).s, KP({ on: 2, wait: '@asks' }));
    s += t.model(652, 186, .74, 'm12', { on: 3, now: ['3@model', '5@model'], wait: '@model' }) + [0, 1].map(function (i) { return part('<rect x="790" y="' + (118 + i * 74) + '" width="390" height="58" rx="10" fill="none" stroke="#8793AC" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(812, 155 + i * 74, 'Result ' + (i + 1) + ': missing'), KP({ on: 4, wait: L(4, '@left', 0) + i * 260 })); }).join('');
    s += t.tries(X, 350, rep('', 20), 10, { on: 4 }, L(4, '@twenty', -200), 60) + t.tries(X, 350, rep('x', 8), 10, { on: 5 }, L(5, '@eight', 0), 110) + part(label(0, 460, 'Invented: 8 of 20', null, { left: X }), { on: 5, now: ['5@invented'], wait: '@invented' });
    s += part('<rect class="hl" x="' + (X - 8) + '" y="500" width="376" height="96" rx="14"/>' + k.msg(X, 508, ['BILL-1001: You owe $45.00.', 'BILL-1002: You owe $120.00.'], {}).s, KP({ on: 6, now: [6], wait: '@one' })) + part(k.cross(X + 398, 548), KP({ on: 6, wait: '@nothing' }));
    return { s: s, go: { 5: function (mv) { if (mv) k.pulse('m12', mv, [L(5, '@model', 0)]); } } };
  };

  // step 13: the words of an error
  S[13] = function () {
    var s = '', y = [186, 306, 442], H = [96, 112, 96], c = [116, 576, 930], R = [[['Wrong arguments'], ['no rule'], 6, 3, '@words', '@six'], [['The tool did not run. Call', 'get_bill again with bill_id.'], ['no rule'], 4, 4, '@text', '@four'], [['the same text'], ['If you have no result,', 'say so.'], 0, 5, '@added', 0]];
    s += part(text(c[0], 144, 'Your result says', B) + text(c[1], 144, 'Rule for the model', B) + text(c[2], 144, 'Invented, of 20', B) + '<path d="M96,164 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 3, wait: 0 }));
    s += t.card(96, 196, 290, ['Request', 'get_bill, no bill_id'], { on: 1, off: 3, now: [], wait: 0 }) + part(arrow('M394,243 H468', [480, 243], NAVY), { on: 1, off: 3, cls: 'draw keep', wait: '@code' }) + t.card(492, 196, 290, ['Your code', 'did not run the tool'], { on: 1, off: 3, now: ['1@code', '1@run'], wait: '@code' }) + part(arrow('M790,243 H864', [876, 243], GREEN), { on: 1, off: 3, cls: 'draw keep', wait: '@tool' }) + t.card(888, 196, 296, ['Result', 'Which words are in it?'], { on: 1, off: 3, now: ['1@tool', '2@words', '2@result'], wait: '@tool' }, GREEN);
    s += R.map(function (r, i) { var Y = y[i], m = Y + H[i] / 2, two = function (a, x) { return a.map(function (q, j) { return text(x, m + 8.4 + (j - (a.length - 1) / 2) * 34, q); }).join(''); }; return part('<rect class="hl" x="96" y="' + Y + '" width="1090" height="' + H[i] + '" rx="12"/>' + two(r[0], c[0]) + (i < 2 ? '<g opacity=".8">' + two(r[1], c[1]) + '</g>' : ''), KP({ on: r[3], now: [r[3]], wait: r[4] })) + (i === 2 ? part(two(r[1], c[1]), KP({ on: 5, wait: '@if' })) : ''); }).join('');
    s += [[6, 3, '@six'], [4, 4, '@four'], [0, 6, '@nothing']].map(function (q, i) { var m = y[i] + H[i] / 2; return part('<rect x="' + c[2] + '" y="' + (m - 15) + '" width="' + Math.max(4, q[0] * 26) + '" height="30" rx="5" fill="' + (q[0] ? t.RED : GREEN) + '"/>' + text(c[2] + q[0] * 26 + 20, m + 8.6, q[0], B), KP({ on: q[1], wait: q[2] })); }).join('');
    s += part(k.tick(c[2] + 66, y[2] + 48), KP({ on: 6, wait: '@twenty' }));
    return { s: s };
  };

  // step 14: the right form with a wrong meaning
  S[14] = function () {
    var s = '', X = 96, Y = 330, seq = rep('?', 9).concat(rep('x', 8), rep('v', 3));
    s += part(k.msg(96, 130, ['How much is my water bill?'], {}).s, KP({ on: 2, wait: '@how' })) + part(label(0, 156, 'No ID in it', null, { left: 470 }), { on: 3, now: ['3@no'], wait: '@no' });
    s += part(text(X, Y - 42, 'Twenty tries', B), KP({ on: 4, wait: 0 })) + rep('', 20).map(function (q, i) { return part(t.sq(X + i * 49, Y, ''), KP({ on: 4, wait: i * 30 })); }).join('');
    s += seq.map(function (c, i) { return part(t.sq(X + i * 49, Y, c), KP({ on: i < 9 ? 4 : 5, wait: i < 9 ? L(4, '@nine', 0) + i * 80 : i < 17 ? L(5, '@guessed', 0) + (i - 9) * 80 : L(5, '@three', 0) + (i - 17) * 160 })); }).join('');
    s += part(label(0, 394, 'Asked for the ID: 9', null, { left: X }), { on: 4, now: ['4@asked'], wait: '@asked' }) + part(label(0, 394, 'Guessed: 11, right: 3', null, { left: X + 441 }), { on: 5, now: ['5@guessed', '5@three'], wait: '@guessed' });
    s += t.card(96, 462, 340, ['get_bill', 'bill_id: BILL-1001'], { on: 6, now: ['6@guessed'], wait: '@guessed' }) + part(k.tick(486, 488) + text(512, 496, 'Right form'), KP({ on: 6, wait: '@form' })) + part(k.cross(486, 532) + text(512, 540, 'Bill for power, not for water'), KP({ on: 6, wait: '@code' }));
    s += part(label(0, 604, 'Your code must check it', null, { left: 512 }), { on: 6, now: ['6@mistake'], wait: '@code' });
    return { s: s };
  };

  // step 15: what to do, and the trip
  S[15] = function () {
    var s = '', X = 96, R = [['Find a fact that the model cannot know', 1, '@find'], ['Write a tool: name, description, fields', 2, '@write'], ['Check each request in your code', 3, '@check'], ['Send one result for each request', 4, '@send'], ['No result? The model must say so', 5, '@tell']], M = [964, 206], C = [848, 476];
    s += R.map(function (r, i) { var y = 154 + i * 88; return part('<rect class="hl" x="' + X + '" y="' + (y - 34) + '" width="580" height="68" rx="12"/><circle cx="' + (X + 34) + '" cy="' + y + '" r="18" fill="#E4EAF4"/>' + text(X + 34, y + 8.2, i + 1, { a: 'middle', s: t.bold }) + text(X + 70, y + 8.2, r[0]), KP({ on: r[1], now: [r[1]], wait: r[2] })); }).join('');
    s += t.model(M[0], M[1], .95, 'm15', { on: 1, now: ['1@model', '5@model'], wait: '@model' }) + t.card(C[0], C[1], 232, ['Your code'], { on: 3, now: ['3@code'], wait: '@code' });
    s += part(arrow('M906,344 V452', [906, 464], NAVY, { a: 90 }) + label(0, 402, 'Request', null, { right: 892 }), { on: 3, cls: 'draw keep', wait: '@request' }) + part(arrow('M1022,464 V356', [1022, 344], GREEN, { a: -90 }) + label(0, 402, 'Result', null, { left: 1036 }), { on: 4, cls: 'draw keep', wait: '@result' });
    return { s: s };
  };
})();

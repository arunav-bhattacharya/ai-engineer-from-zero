/* Steps 3, 4 and 12: the price of one question, the bill of a month, and ten questions through the router (labs/w10/price_steps.py).
   Colours: teal = tokens in, ochre = tokens out, violet = the large model, mint = the small model (as in the blocks of the other steps) */
(function () {
  var k = KIT, S = k.S, w = k.work, d = k.dw, n = k.nums, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, label = k.label, X = 96, MB = { a: 'middle', s: B.s }, GM = { a: 'middle', c: 'k' }, LG = '#8A74A8', SM = '#5B9E80', IN = C.teal, OUT = C.ochre;
  var tag = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); };

  // step 3: a small bill for one question
  S[3] = function () {
    var s = '', Y = [258, 340], YS = 434, P1 = 400, TK = 600, ONE = 780, CO = 1040;
    s += d.sheet(X, 108, 1088, 368, { on: 0 }) + d.rule(X + 20, 206, 1048, { on: 0 }) + [[P1, 'Price list', 'for 1,000,000 tokens', '1@list', 0], [TK, 'Tokens', 'one question', '4@number', 0], [ONE, 'One token', 'millionths of $1', '3@one', '@one'], [CO, 'Cost', 'millionths of $1', '4@multiply', '@multiply']].map(function (q, i) { var o = { on: 0, now: [q[3]] }; return part(text(q[0], 148, q[1], MB) + text(q[0], 182, q[2], GM), KP(o)); }).join('');
    [['Tokens in', IN, '$2', 2, 329, 658, '@two', '@two', 5, ['@three', '@two', '@six']], ['Tokens out', OUT, '$10', 10, 25, 250, '@ten', '@ten', 6, ['@twenty', '@ten', '@two']]].forEach(function (q, r) {
      var y = Y[r], b = q[8];
      s += part('<rect x="' + (X + 24) + '" y="' + (y - 9) + '" width="18" height="18" rx="5" fill="' + q[1] + '"/>' + text(X + 54, y + 8.2, q[0], B), KP({ on: 0, now: [b + '@tokens'] })) + d.at(TK, y, q[4], q[1], { on: 0, now: [b + q[9][0]] }, 92, 46);
      s += d.at(P1, y, q[2], 0, { on: 2, now: ['2' + q[6], '3' + q[7]], wait: q[6] }, 92, 46) + d.at(ONE, y, q[3], 0, { on: 3, now: ['3' + q[7], b + q[9][1]], wait: q[7] }, 72, 46);
      s += d.sg((TK + ONE) / 2, y, '×', { on: 4, now: ['4@times'], wait: '@times' }) + d.sg(880, y, '=', { on: 4, wait: '@price' }) + d.ask(CO, y, { on: 4, off: b + q[9][2], now: [], wait: '@price' }, 92, 46) + d.res(CO, y, q[5], { on: b, now: [b + q[9][2], '7@add'], wait: q[9][2] }, 92);
    });
    s += d.rule(900, 387, 264, { on: 7, wait: '@add' }) + d.sg(964, Y[1], '+', { on: 7, wait: '@add' }) + d.tx(X + 54, YS, 'One question', { on: 0, now: ['7@question'] }, B) + d.ask(CO, YS, { on: 0, off: '7@nine', now: [] }, 92, 48) + d.res(CO, YS, 908, { on: 7, now: ['7@nine', '8@that'], wait: '@nine' }, 92);
    s += tag(X, 520, 'Cost = tokens × the price of one token', { on: 4, now: ['4@multiply'], wait: '@multiply' });
    s += d.tx(610, 520, '329 × 2 = 658', { on: 5, now: [], wait: '@six' }) + d.tx(830, 520, '25 × 10 = 250', { on: 6, now: [], wait: '@two' }) + d.tx(X + 1088, 520, '658 + 250 = 908', { on: 7, now: [], wait: '@nine' }, { a: 'end', s: B.s });
    // one cent as a bar: 10,000 millionths. 908 of them
    s += d.tx(X, 578, 'One cent', { on: 8, now: [], wait: 0 }, B) + part('<rect x="216" y="558" width="700" height="40" rx="9" fill="#E1E5EC"/>', KP({ on: 8, now: [], wait: 0 })) + d.bar(216, 578, 63.6, 40, LG, '', { on: 8, now: ['8@less'], wait: '@less' }) + part('<path class="own" d="M286,550 V608" stroke="#33415F" stroke-width="2.500"/>' + text(286, 632, 'a tenth of a cent', { a: 'middle', c: 'k' }), KP({ on: 8, now: [], wait: '@tenth' })) + tag(944, 578, 'Why is the bill high?', { on: 8, now: ['8@why'], wait: '@why' });
    s += w.note(X + 1088, 640, 'Example list prices of the lesson, October 2026', { on: 2, wait: '@two' }, 'end');
    return { s: s, dy: 0 };
  };

  // step 4: a month, the shorter page, the small model
  S[4] = function () {
    var s = '', Y = [326, 404, 482], BX = 760, Z = 1.12, one = 610, bar = function (v, y, c, o) { return d.bar(BX, y, v * Z, 42, c, '', o); };
    s += d.sheet(X, 104, 1088, 136, { on: 0 }) + d.tx(X + 24, 138, 'Questions in a month', { on: 0 }, B) + d.at(460, 138, '10,000', 0, { on: 1, now: ['1@ten'], wait: '@ten' }, 104, 44) + d.sg(538, 138, '×', { on: 1, wait: '@thirty' }) + d.at(604, 138, 30, 0, { on: 1, now: ['1@thirty'], wait: '@thirty' }, 68, 44) + d.sg(664, 138, '=', { on: 1, wait: '@that' }) + d.ask(752, 138, { on: 0, off: '1@three', now: [] }, 130, 46) + d.res(752, 138, '300,000', { on: 1, now: ['1@three', '2@three'], wait: '@three' }, 130) + d.tx(832, 138, '= 0.3 of a million', { on: 2, now: ['2@tenths'], wait: '@three' });
    s += d.tx(X + 24, 204, 'The bill', { on: 0 }, B) + d.at(460, 204, '$908', LG, { on: 2, now: ['2@nine'], wait: '@nine' }, 104, 44) + d.sg(538, 204, '×', { on: 2, wait: '@three' }) + d.at(604, 204, 0.3, 0, { on: 2, now: ['2@tenths'], wait: '@three' }, 68, 44) + d.sg(664, 204, '=', { on: 3, wait: '@that' }) + d.ask(752, 204, { on: 0, off: '3@two', now: [] }, 130, 46) + d.res(752, 204, '$272', { on: 3, now: ['3@two'], wait: '@two' }, 130) + d.tx(832, 204, '$273 with the exact averages', { on: 3, now: ['3@exact'], wait: '@exact' }, { c: 'k' });
    // the three ways: one question, one month
    s += d.sheet(X, 254, 1088, 266, { on: 0 }) + d.tx(one, 278, 'One question', { on: 0 }, GM) + d.tx(BX, 278, 'One month', { on: 0 }, { c: 'k' }) + d.rule(X + 20, 365, 1048, { on: 4, wait: '@makes' }) + d.rule(X + 20, 443, 1048, { on: 8, wait: '@token' });
    s += d.tx(X + 24, Y[0], 'Large model', { on: 0 }, B) + d.res(one, Y[0], 908, { on: 0 }, 92) + d.ask(BX + 52, Y[0], { on: 0, off: '3@two', now: [] }, 104, 42) + bar(272, Y[0], LG, { on: 3, now: ['3@two', '9@full'], wait: '@two' }) + d.tx(BX + 272 * Z + 16, Y[0], '$272', { on: 3, now: ['9@bill'], wait: '@two' }, B);
    s += d.tx(X + 24, Y[1], 'Half the tokens in', { on: 4, now: ['4@half'], wait: '@makes' }, B) + d.at(388, Y[1], 329, IN, { on: 5, now: ['5@three'], wait: '@three' }, 76, 42) + d.sg(450, Y[1], '+', { on: 5, wait: '@out' }) + d.at(508, Y[1], 250, OUT, { on: 5, now: ['5@two'], wait: '@two' }, 72, 42) + d.ask(one, Y[1], { on: 4, off: '6@five', now: ['4@what'], wait: '@what' }, 92, 46) + d.res(one, Y[1], 579, { on: 6, now: ['6@five'], wait: '@five' }, 92) + bar(174, Y[1], LG, { on: 7, now: ['7@one'], wait: '@one' }) + d.tx(BX + 174 * Z + 16, Y[1], '$174', { on: 7, now: ['7@one'], wait: '@one' }, B);
    s += d.tx(X + 24, Y[2], 'Small model', { on: 8, now: ['8@small'], wait: '@small' }, B) + d.tx(486, Y[2], '908 ÷ 20 =', { on: 9, now: [], wait: '@twenty' }, MB) + d.res(one, Y[2], 45, { on: 9, now: [], wait: '@twenty' }, 92) + bar(14, Y[2], SM, { on: 9, now: ['9@fourteen'], wait: '@fourteen' }) + d.tx(BX + 14 * Z + 16, Y[2], '$14', { on: 9, now: ['9@fourteen'], wait: '@fourteen' }, B) + d.tx(BX + 130, Y[2], '272 ÷ 20', { on: 9, now: ['9@divide'], wait: '@divide' });
    s += w.note(X + 24, 284, 'One question: in millionths of $1', { on: 0 });
    // where the 329 comes from: a cost, not the number of the tokens
    s += d.tx(X, 554, 'Cost of the tokens in: 658 ÷ 2 = 329', { on: 5, off: 8, now: ['5@three'], wait: '@now' }) + d.tx(610, 554, 'Cost of the tokens out: still 250', { on: 5, off: 8, now: ['5@still'], wait: '@still' });
    // one token of each model: 20 small squares, and one
    var q0 = function (x, y, c, o) { return part('<rect class="own" x="' + x + '" y="' + (y - 11) + '" width="22" height="22" rx="5" fill="' + c + '"/>', KP(o)); }, i;
    s += d.tx(X, 554, 'One token, large', { on: 8, now: ['8@large'], wait: '@token' }) + d.tx(X, 598, 'One token, small', { on: 8, now: ['8@small'], wait: '@small' }); for (i = 0; i < 20; i++) s += q0(300 + i * 26, 554, LG, { on: 8, now: [], wait: L(8, '@twenty') - 200 + i * 30 }); s += q0(300, 598, SM, { on: 8, now: [], wait: '@small' }) + d.tx(836, 554, '20 times as much', { on: 8, now: ['8@times'], wait: '@times' }, B);
    s += tag(396, 610, 'A shorter prompt: a smaller bill', { on: 10, now: ['10@shorter'], wait: '@changes' }) + tag(792, 610, 'A small model: a very small bill', { on: 10, now: ['10@model'], wait: '@model' });
    return { s: s, dy: 2 };
  };

  // step 12: ten questions, in points
  S[12] = function () {
    var s = '', TX = function (i) { return X + 240 + i * 88; }, U = .88, B0 = 240, YL = 292, YR = 356, i, big = [7, 8, 9];
    s += d.sheet(X, 108, 1088, 136, { on: 0 }) + d.tx(X + 24, 150, 'Ten questions', { on: 0, now: ['1@ten'] }, B) + d.tx(X + 24, 208, 'Points, router', { on: 0, now: ['4@router'] }, B);
    for (i = 0; i < 10; i++) { var up = i > 6, on = i < 7 ? 4 : i < 9 ? 5 : 6, wt = i < 7 ? L(4, '@seven') + i * 90 : i < 9 ? L(5, '@two') + (i - 7) * 150 : '@one'; s += part(k.known('question', TX(i), 150, 46), KP({ on: 1, now: up ? ['8@three'] : [], wait: L(1, '@take') + i * 60 })) + d.ask(TX(i), 208, { on: 1, off: on, now: [], wait: L(1, '@take') + i * 60 }, 74, 44) + d.at(TX(i), 208, [5, 100, 105][i < 7 ? 0 : i < 9 ? 1 : 2], i < 7 ? SM : LG, { on: on, now: [on + ['@seven', '@two', '@one'][i < 7 ? 0 : i < 9 ? 1 : 2]].concat(up ? ['8@three'] : []), wait: wt }, 74, 44); }
    // two bars: 1,000 points and 340 points
    s += d.tx(X, YL, 'Only large', { on: 0, now: ['3@only'] }, B) + d.ask(B0 + 60, YL, { on: 1, off: '3@one', now: [], wait: '@take' }, 118, 44) + d.bar(B0, YL, 1000 * U, 44, LG, '10 × 100 = 1,000', { on: 3, now: ['3@one', '7@thousand'], wait: '@one' });
    s += d.tx(X, YR, 'The router', { on: 0, now: ['1@router'] }, B) + d.ask(B0 + 60, YR, { on: 1, off: 4, now: [], wait: '@take' }, 118, 44) + part('<rect x="' + B0 + '" y="' + (YR - 22) + '" width="' + 1000 * U + '" height="44" rx="8" fill="#EEF0F4"/>', KP({ on: 4, now: [], wait: 0 })) + d.bar(B0, YR, 35 * U, 44, SM, '35', { on: 4, now: ['4@is'], wait: '@is' }) + d.bar(B0 + 35 * U + 1, YR, 200 * U - 2, 44, LG, '200', { on: 5, now: ['5@hundred', '8@almost'], wait: '@that' }) + d.bar(B0 + 235 * U + 1, YR, 105 * U - 2, 44, LG, '105', { on: 6, now: ['6@hundred', '8@almost'], wait: '@that' }) + d.tx(B0 + 340 * U + 18, YR, '340 of 1,000', { on: 7, now: ['7@three'], wait: '@three#2' }, B);
    // prices in points
    s += d.at(X + 74, 430, 'Small 5', SM, { on: 2, now: ['2@five'], wait: '@small' }, 148, 46) + d.at(X + 246, 430, 'Large 100', LG, { on: 2, now: ['2@hundred'], wait: '@large' }, 160, 46);
    [['7 small ones', '7 × 5 =', 35, 4, '@seven', '@is'], ['2 by the rule', '2 × 100 =', 200, 5, '@rule', '@that'], ['1 not sure', '5 + 100 =', 105, 6, '@one', '@that']].forEach(function (q, j) { var y = 424 + j * 48; s += d.tx(460, y, q[0], { on: q[3], now: [], wait: q[4] }) + d.tx(740, y, q[1], { on: q[3], now: [], wait: q[4] }, { a: 'end' }) + d.at(802, y, q[2], j ? LG : SM, { on: q[3], now: [q[3] + q[5], '7@add'], wait: q[5] }, 92, 40); });
    s += part('<path class="own" d="M864,410 q14,0 14,14 v34 q0,14 14,14 q-14,0 -14,14 v34 q0,14 -14,14" fill="none" stroke="#8793AC" stroke-width="2.500"/>', KP({ on: 7, now: [], wait: '@add' })) + d.res(958, 472, 340, { on: 7, now: ['7@three'], wait: '@three#2' }, 92) + d.tx(1016, 472, '= 34%', { on: 7, now: ['7@percent'], wait: '@pay' }, { s: 'font-weight:650;font-size:28px' });
    s += tag(X, 490, 'Not sure: you pay both', { on: 6, now: ['6@both'], wait: '@both' }) + tag(862, 534, 'Three questions, 305 points', { on: 8, now: ['8@three'], wait: '@three' });
    // the real test
    s += d.sheet(X, 562, 720, 76, { on: 9, now: ['9@real'], wait: '@real' }) + d.tx(X + 24, 586, 'The real test: 7 of 24 went up', { on: 9, now: [], wait: '@real' }, B) + d.tx(X + 24, 617, 'Their answers: 53 tokens. The others: 14', { on: 9, now: ['9@longest'], wait: '@longest' }) + d.at(746, 600, '43%', LG, { on: 10, now: ['10@forty'], wait: '@forty' }, 96, 48) + tag(844, 600, 'Does it need to go up?', { on: 10, now: ['10@look'], wait: '@look' });
    s += w.note(X, 540, 'An example with ten questions', { on: 2, wait: '@say' });
    return { s: s, dy: 2 };
  };
})();

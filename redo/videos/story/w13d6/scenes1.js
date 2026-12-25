/* Steps 1 to 9: the three failures, their price, the bakery, the missing rule, the broken rule, the repair. */
(function () {
  var k = KIT, S = k.S, t = k.w, L = t.L, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, ZOE = t.ZOE, hole = t.hole, PX = 812, PW = 372;
  var OKC = '#A9C6AE', BAD = '#D9A092', NEU = '#DDE3EE';

  // step 1
  S[1] = function () {
    var s = t.paper(96, 112, 400, 480, 'First run: 15 tasks', '#8793AC', { on: 0, now: ['1@results', '2@fifteen'] }) + t.gr(116, 200, 3, 5, 72, function (r, c) { return NEU; }, { on: 0 }) + t.gr(116, 200, 3, 5, 72, function (r, c) { return r === 2 && c > 1 ? BAD : OKC; }, { on: 2, wait: '@ran' });
    s += t.bt(120, 470, 'Each task: 3 times', { on: 2, wait: '@three' }) + t.txt(120, 520, '12 pass, 3 fail', { on: 2, wait: '@fail' });
    s += [['Late fee', 'refuses 1 time in 3', 3, '@refuses'], ['Largest payment', 'takes the wrong path', 4, '@wrong'], ['Bitcoin', 'takes the wrong path', 5, '@wrong']].map(function (q, i) { var y = 112 + i * 116; return hole(540, y, 400, 94) + t.card(540, y, 400, [q[0], q[1]], { on: q[2], now: [q[2] + q[3], '6@one'], wait: i === 0 ? '@late' : i === 1 ? '@largest' : '@bitcoin' }, RED); }).join('');
    s += t.person(ZOE, 1076, 380, 1.9, { on: 0, now: ['1@helper', '6@she'] }, { flip: 1 }, 'Zoe') + hole(540, 480, 644, 112) + t.tag('Which one first?', 862, 536, { on: 6, now: ['6@first'], wait: '@which' });
    return { s: s, dy: 6 };
  };

  // step 2: the price
  S[2] = function () {
    var X = 96, W = 1088, C = [470, 700, 900, 1090], s = t.paper(X, 112, W, 316, 'Price = how often x cost', '#5E9698', { on: 0, now: ['1@price'] }) + ['how often', 'cost', 'price', 'order'].map(function (q, i) { return t.note(C[i], 204, q, { on: 0 }, 'middle'); }).join('');
    s += [['Late fee', '1 of 3', '$20', '$6.67', '3', 4, '@late', '@one', '@six'], ['Largest payment', '3 of 3', '$20', '$20.00', '1', 5, '@other', '@each', '@twenty'], ['Bitcoin', '3 of 3', '$20', '$20.00', '1', 5, '@other', '@each', '@twenty']].map(function (q, i) { var y = 254 + i * 62; return t.row(X, y, W, q[0], '', { on: 0, now: [q[5] + q[6]].concat(i ? ['6@two'] : []) }) + t.bt(C[0], y, q[1], { on: 1, now: [q[5] + q[7]], wait: L(1, '@often') + i * 200 }, 'middle') + t.bt(C[1], y, q[2], { on: 3, now: ['3@twenty'], wait: L(3, '@twenty') + i * 120 }, 'middle') + t.bt(C[2], y, q[3], { on: q[5], now: ['5@full'], wait: q[8] }, 'middle') + (i ? t.txt(C[3], y, 'first', { on: 6, wait: '@first' }, { a: 'middle', s: t.OKT }) : t.txt(C[3], y, 'later', { on: 6, wait: '@first' }, { a: 'middle' })); }).join('');
    s += t.card(96, 470, 420, ['A wrong policy answer', 'a complaint, or a fee paid back'], { on: 0, now: ['2@wrong', '2@complaint'] }, RED) + hole(560, 470, 624, 94) + t.box(584, 487, 270, 60, 0, 'Example costs', { on: 3, now: ['3@example', '7@examples'], wait: '@example' }) + t.box(890, 487, 270, 60, 0, 'Support, finance', { on: 7, now: ['7@support'], wait: '@real' });
    return { s: s, dy: 14 };
  };

  // step 3: the card says nothing
  S[3] = function () {
    var s = t.place({ baker: { on: 0, now: ['2@baker', '3@he', '4@he'] } }) + t.put('TierCake', -40, -2, 36, .62, { on: 0, off: '3@nuts' }, { bare: 1 }, 0, 18) + t.put('TierCake', -40, -2, 36, .62, { on: 3, now: ['3@nuts', '4@nuts'], wait: '@nuts' }, { nuts: 1 }, 0, 18) + t.put('Figure', 96, -34, 0, .95, { on: 3, now: ['3@guest'], wait: '@guest' }, Object.assign({ flip: 1 }, t.GU)) + t.put('Figure', -104, -34, 0, .95, { on: 0, now: ['2@zoe'], off: '3@one' }, ZOE);
    var b = t.at(-42, 24, 72), g = t.at(96, -34, 72);
    s += t.pin(640, 128, 'New baker', b, { on: 2, now: ['2@baker'], wait: '@new' }) + t.pin(706, 620, 'Guest: no nuts', [g[0], g[1] + 94], { on: 3, now: ['3@guest'], wait: '@cannot' });
    s += t.paper(PX, 112, PW, 330, 'Recipe card: cake', '#B98F8C', { on: 0, now: ['4@card', '5@card'] }) + ['Eggs, flour, sugar', '40 minutes in the oven'].map(function (q, i) { return t.txt(PX + 24, 212 + i * 46, q, { on: 0 }); }).join('') + t.dash(PX + 24, 296, PW - 48, 110, 'Nuts?', { on: 4, off: '5@write', now: ['4@nothing'], wait: '@nothing' }) + k.part(t.hl(PX + 24, 296, PW - 48, 110) + '<rect x="' + (PX + 24) + '" y="296" width="' + (PW - 48) + '" height="110" rx="10" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + k.text(PX + 44, 340, 'New rule', t.B) + k.text(PX + 44, 378, 'First ask about nuts', {}), { on: 5, now: ['5@rule'], cls: 'keep', wait: '@write' });
    s += hole(PX, 470, PW, 60) + t.res(PX + 34, 477, 'The rule was missing', 0, { on: 4, now: ['4@rule'], wait: '@know' }) + hole(PX, 544, PW, 60) + t.res(PX + 34, 551, 'Fix: write the rule', 1, { on: 5, now: ['5@fix'], wait: '@fix' });
    return { s: s };
  };

  // step 4: the timer
  S[4] = function () {
    var s = t.place({ baker: { on: 0, now: ['1@he', '3@he'] } }) + t.put('Loaf', -40, -2, 36, 1.2, { on: 0, now: ['1@bread'] }, { burnt: 1 }, 0, 20) + t.put('Figure', -104, -34, 0, .95, { on: 0 }, ZOE) + t.put('RingTimer', 44, -2, 36, 1.1, { on: 5, now: ['5@timer'], wait: '@timer' }, { ring: 1 }, 0, 20);
    var b = t.at(-52, -8, 30), r = t.at(56, -10, 40);
    s += t.pin(200, 606, 'Burnt', b, { on: 1, now: ['1@burns'], wait: '@burns' }) + t.pin(690, 620, 'Timer', r, { on: 5, now: ['5@rings'], wait: '@timer' });
    s += t.paper(PX, 112, PW, 200, 'Recipe card: bread', '#B98F8C', { on: 0, now: ['2@card', '3@rule'] }) + t.txt(PX + 24, 212, 'Flour, water, salt', { on: 0 }) + t.txt(PX + 24, 262, '30 minutes in the oven', { on: 2, now: ['2@rule'], wait: '@thirty' }, t.B) + t.ok(PX + PW - 36, 254, { on: 2, wait: '@oven' });
    s += hole(PX, 334, PW, 112) + k.part(t.hl(PX, 334, PW, 112) + '<rect class="sheet" x="' + PX + '" y="334" width="' + PW + '" height="112" rx="12"/><text x="' + (PX + 24) + '" y="406" style="font-weight:700;font-size:40px">30 minutes!</text>', { on: 4, now: ['4@larger'], cls: 'keep', wait: '@larger' }) + t.no(PX + PW - 36, 392, { on: 4, wait: '@not' });
    s += hole(PX, 470, PW, 60) + t.res(PX + 34, 477, 'He forgets the rule', 0, { on: 3, now: ['3@forgets'], wait: '@forgets' }) + hole(PX, 544, PW, 60) + t.res(PX + 34, 551, 'Fix: a timer that rings', 1, { on: 5, now: ['5@helps'], wait: '@rings' });
    return { s: s };
  };

  // step 5: the names
  S[5] = function () {
    var s = t.place({ baker: { on: 0, now: ['1@baker', '6@baker'] } }) + t.put('Loaf', -40, -2, 36, 1.2, { on: 0 }, { good: 1 }, 0, 20) + t.put('Figure', -104, -34, 0, .95, { on: 0 }, ZOE) + t.put('RingTimer', 44, -2, 36, 1.1, { on: 0, now: ['4@timer'] }, { ring: 1 }, 0, 20);
    s += t.pin(640, 128, 'Model', t.at(-42, 24, 72), { on: 1, now: ['1@model', '6@model'], wait: '@model' }) + t.pin(706, 620, 'Check in code', t.at(56, -10, 40), { on: 4, now: ['4@check'], wait: '@check' });
    s += [['Baker', 'model', 1, '@model'], ['Recipe card', 'prompt', 1, '@prompt'], ['Timer', 'check in code', 4, '@check']].map(function (q, j) { var y = 112 + j * 66; return k.part(t.hl(PX, y, PW, 52) + '<rect class="sheet" x="' + PX + '" y="' + y + '" width="' + PW + '" height="52" rx="10"/>' + k.text(PX + 20, y + 34, q[0]), { on: 0, now: [q[2] + q[3]], cls: 'keep' }) + t.txt(PX + PW - 20, y + 34, q[1], { on: q[2], wait: q[3] }, { a: 'end', s: t.bold }); }).join('');
    s += hole(PX, 326, PW, 94) + t.card(PX, 326, PW, ['Specification gap', 'not on the card: write it'], { on: 2, now: ['2@specification'], wait: '@specification' }, '#C9A66B') + hole(PX, 436, PW, 94) + t.card(PX, 436, PW, ['Generalization failure', 'on the card, still breaks'], { on: 3, now: ['3@generalization'], wait: '@generalization' }, RED);
    s += hole(PX, 546, PW, 56) + t.box(PX, 546, PW, 56, 0, 'A model does not learn here', { on: 6, now: ['6@prompt'], wait: '@model' });
    return { s: s };
  };

  // step 6: the missing rule
  S[6] = function () {
    var s = t.answer(96, 190, ['Can I pay my bill', 'with Bitcoin?'], { on: 0, now: ['1@bitcoin'] }, '#DCE5F4') + t.h(330, 392, 220, { on: 0 }) + t.box(406, 176, 230, 88, 'code', 'Router', { on: 0, now: ['2@router'] });
    s += t.box(824, 112, 360, 84, 'data', 'Account path', { on: 0, now: ['2@account'] }) + t.box(824, 244, 360, 84, 'chat', 'Policy path', { on: 0, now: ['2@policy'] }) + t.ar('M650,204 C720,200 740,156 800,154', [812, 154], { on: 2, wait: '@sends' }, RED, { a: 0 }) + t.no(736, 172, { on: 2, wait: '@but' }) + t.ar('M650,236 C720,240 740,284 800,286', [812, 286], { on: 5, wait: '@policy' }, GREEN, { a: 0 }) + t.ok(736, 286, { on: 5, wait: L(5, '@policy') + 300 });
    s += t.paper(96, 366, 1088, 226, 'The prompt of the router', '#A394B8', { on: 0, now: ['3@prompt'] }) + k.part([0, 1].map(function (i) { return '<path d="M124,' + (450 + i * 30) + ' H' + (520 - i * 90) + '" stroke="#C6D0E2" stroke-width="9" stroke-linecap="round"/>'; }).join(''), { on: 0, cls: 'keep' });
    s += t.dash(600, 432, 556, 64, 'A rule about "allowed"? Nothing.', { on: 3, off: '4@writes', now: ['3@nothing'], wait: '@finds' }) + t.res(600, 441, '"Is it allowed?" is a policy question', 1, { on: 4, now: ['4@rule', '5@allowed'], wait: '@writes' }) + t.tag('Specification gap', 230, 548, { on: 4, now: ['4@specification'], wait: '@specification' });
    s += hole(600, 512, 556, 60) + t.box(600, 512, 556, 60, 0, 'Some examples, not the test question', { on: 6, now: ['6@examples'], wait: '@examples' });
    return { s: s, dy: 8 };
  };

  // step 7: the broken rule
  S[7] = function () {
    var X = 620, W = 564, s = t.paper(96, 112, 484, 150, 'The prompt', '#A394B8', { on: 0, now: ['2@prompt'] }) + t.answer(120, 182, ['Use only ids you were given.'], { on: 2, now: ['2@only'], wait: '@use' });
    s += t.paper(96, 284, 484, 308, 'What the search found', '#8793AC', { on: 0, now: ['3@search'] }) + t.src(120, 366, 'late-fees.md#1', { on: 0 }) + t.src(120, 426, 'late-fees.md#0', { on: 0 }) + t.dash(120, 494, 300, 60, 'no late-fees.md#9', { on: 3, now: ['3@never'], wait: '@never' });
    s += t.win(X, 112, W, 270, 'The answer', 'chat', { on: 0, now: ['1@late', '3@answer'] }) + t.ask(X + W - 16, 180, ['How much is the late fee?'], { on: 0 }) + t.answer(X + 16, 248, ['The late fee is $30.'], { on: 3, wait: '@answer' }) + t.src(X + 16, 314, 'late-fees.md#9', { on: 3, now: ['3@source'], wait: '@names' }) + t.no(X + 280, 336, { on: 3, wait: '@never' });
    s += t.v(X + 130, 394, 444, { on: 4, wait: '@check' }) + t.box(X, 456, 260, 84, 'code', 'Check in code', { on: 0, now: ['4@check'] }) + t.h(X + 272, X + 336, 498, { on: 4, wait: '@refuses' }) + hole(X + 350, 456, 214, 84) + t.res(X + 396, 475, 'Refused', 0, { on: 4, now: ['4@refuses'], wait: '@refuses' }) + t.tag('Safe, but no help', X + W / 2, 590, { on: 5, now: ['5@safe', '5@help'], wait: '@safe' });
    return { s: s, dy: 6 };
  };

  // step 8: three fixes
  S[8] = function () {
    var s = [['A larger model', 'a paid call for most messages', 2, '@larger', '@paid'], ['A model as a judge', '100 examples with labels, or more', 3, '@judge', '@hundred'], ['One repair step', 'one local call, only after a failure', 4, '@repair', '@local']].map(function (q, i) { var y = 112 + i * 124; return t.sheet(96, y, 1088, 106, { on: 0, now: [q[2] + q[3]].concat(i === 2 ? ['5@repair'] : []) }) + t.bt(130, y + 62, q[0], { on: 1, wait: L(1, '@three') + i * 260 }) + t.txt(480, y + 62, q[1], { on: q[2], wait: q[4] }) + (i < 2 ? t.no(1130, y + 53, { on: 5, wait: L(5, '@takes') }) : t.ok(1130, y + 53, { on: 5, wait: '@cheapest' })); }).join('');
    s += t.box(96, 506, 520, 84, 'code', 'Before she writes any code', { on: 0, now: ['1@before'] }) + hole(660, 506, 524, 84) + t.res(700, 525, 'The cheapest fix that can work', 1, { on: 5, now: ['5@work'], wait: '@cheapest' });
    return { s: s, dy: 6 };
  };

  // step 9: the repair
  S[9] = function () {
    var A = 360, W = 330, X = 800, V = 384, s = t.net(190, 330, 1, 'n9', { on: 0, now: ['2@model'] }, 'Model');
    s += t.paper(A, 112, W, 150, 'First answer', RED, { on: 0, now: ['3@wrong'] }) + t.src(A + 24, 190, 'late-fees.md#9', { on: 0 }) + t.no(A + W - 36, 212, { on: 0 }) + t.ar('M236,240 C260,200 290,188 336,187', [348, 187], { on: 0 }, NAVY, { a: 0 }) + t.h(A + W + 14, X - 12, 187, { on: 0 }) + t.box(X, 144, V, 84, 'code', 'Check in code', { on: 0, now: ['2@code'] });
    s += t.v(X + V / 2, 240, 276, { on: 2, wait: '@sends' }) + hole(X, 286, V, 76) + t.answer(X, 286, ['late-fees.md#9 is not in the list.', 'Use only #1 or #0.'], { on: 2, now: ['2@message', '3@names', '3@right'], wait: '@message' }, '#DCE5F4') + t.h(X - 14, 296, 330, { on: 2, wait: '@back' });
    s += hole(A, 440, W, 150) + t.paper(A, 440, W, 150, 'Second answer', GREEN, { on: 4, now: ['4@answer', '5@answer'], wait: '@second' }) + t.src(A + 24, 518, 'late-fees.md#1', { on: 4, now: ['4@right'], wait: '@names' }) + t.ok(A + W - 36, 540, { on: 4, wait: '@right' }) + t.ar('M200,460 C220,510 270,515 336,515', [348, 515], { on: 4, wait: '@second' }, NAVY, { a: 0 }) + t.h(A + W + 14, X - 12, 478, { on: 4, wait: '@user' }) + hole(X, 446, V, 64) + t.res(X + 60, 455, 'To the user', 1, { on: 4, now: ['4@user'], wait: '@user' }) + hole(X, 526, V, 64) + t.res(X + 60, 535, 'Wrong again: refuse', 0, { on: 5, now: ['5@refuses'], wait: '@wrong' });
    return { s: s, dy: 6 };
  };
})();

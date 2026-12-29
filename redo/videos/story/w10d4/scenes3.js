/* Steps 9 to 13: the check inside a card number, by hand (labs/w10/luhn_steps.py). First 455, 456 and 545, then the card and the order of the chat.
   Colours: teal = a digit of the number, blue = a digit that is doubled, pale = a digit that stays, green = the check says yes or sees the mistake, clay = wrong */
(function () {
  var k = KIT, S = k.S, w = k.work, d = k.dw, n = k.nums, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, label = k.label, X = 96, MB = { a: 'middle', s: B.s }, CARD = '4111111111111111', ORDER = '1234567890123456', G = { c: 'k' }, GM = { a: 'middle', c: 'k' };
  var tag = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, calc = function (c, i) { var v = +c; if (i % 2) return v; v *= 2; return v > 9 ? v - 9 : v; };
  // sixteen digits in groups of four; f(i): other options for the digit i. the look of w13d2
  var cx = function (i) { return 246 + i * 46 + Math.floor(i / 4) * 14; };
  function digits(y, D, o, f) { return D.split('').map(function (c, i) { return part('<rect class="hl" x="' + (cx(i) - 25) + '" y="' + (y - 27) + '" width="50" height="54" rx="12"/><rect class="own" x="' + (cx(i) - 20) + '" y="' + (y - 22) + '" width="40" height="44" rx="8" fill="#DCEBEB"/>' + text(cx(i), y + 8.2, c, MB), KP(Object.assign({}, o, f ? f(i) : {}))); }).join(''); }
  function counts(y, D, f) { return D.split('').map(function (c, i) { return part('<rect class="hl" x="' + (cx(i) - 25) + '" y="' + (y - 25) + '" width="50" height="50" rx="12"/><rect class="own" x="' + (cx(i) - 20) + '" y="' + (y - 20) + '" width="40" height="40" rx="8" fill="' + (i % 2 ? '#E1E5EC' : C.blue) + '"/>' + text(cx(i), y + 8.2, calc(c, i), { a: 'middle', s: B.s + (i % 2 ? '' : ';fill:#fff') }), KP(f(i))); }).join(''); }

  // step 9: the simple sum, and the mistake that it does not see
  S[9] = function () {
    var s = '', Y = function (r) { return 356 + r * 68; }, DX = [474, 578, 682], SX = 812;
    s += w.txt(X, 148.2, 'A card', { on: 0, now: ['1@card'] }, B) + digits(140, CARD, { on: 0 }, function (i) { return i === 15 ? { now: ['1@last'] } : {}; }) + d.ring(cx(15), 140, { on: 1, wait: '@last' }, 52, 54);
    s += part('<path class="own" d="M' + (cx(0) - 16) + ',192 H' + cx(15) + ' V186" fill="none" stroke="#8DA3C4" stroke-width="4" stroke-linecap="round"/>', KP({ on: 1, wait: '@comes' })) + w.ar('M' + cx(15) + ',192 V188', [cx(15), 174], { on: 1, wait: '@comes' }, '#8DA3C4', { a: -90 }) + tag(1030, 140, 'Check digit', { on: 1, now: ['1@last'], wait: '@last' });
    s += k.duoI('person', X, 212, 520, 'People type long numbers', 'And they make mistakes', { on: 2, now: ['2@people'], wait: '@people' }, 0, { on: 2, now: [], wait: '@mistakes' }) + d.duo(644, 217, 540, 'First try', 'The sum of all digits', { on: 3, now: ['3@adds'], wait: '@simplest' }, C.navy, { on: 3, now: [], wait: '@adds' });
    // what a person types: one digit is wrong
    s += d.tx(X, 380, 'A person', { on: 2, off: 3, now: [], wait: '@type' }) + digits(380, '4111111117111111', { on: 2, off: 3 }, function (i) { return { wait: L(2, '@type') + i * 60, now: [] }; }) + d.at(cx(9), 380, 7, C.clay, { on: 2, off: 3, now: ['2@mistakes'], wait: '@mistakes' }, 40, 44) + tag(1030, 380, 'A mistake', { on: 2, off: 3, now: [], wait: '@mistakes' });
    s += d.sheet(X, 324, 1088, 216, { on: 3, wait: 0 }) + d.rule(X + 20, 390, 1048, { on: 4, wait: '@person' }) + d.rule(X + 20, 458, 1048, { on: 5, wait: '@person' });
    var ROW = [['The right number', '455', 3, ['@four', '@five', '@five#2'], '@fourteen', 14, 0], ['One wrong digit', '456', 4, ['@four', '@five', '@six'], '@fifteen', 15, 0], ['Two digits changed places', '545', 5, ['@five', '@four', '@five#2'], '6@fourteen', 14, C.clay]];
    ROW.forEach(function (q, r) {
      var on = q[2], y = Y(r), so = r === 2 ? 6 : on;
      s += d.tx(X + 24, y, q[0], { on: on, now: [], wait: r ? '@person' : 0 }, B) + q[1].split('').map(function (c, i) { return d.at(DX[i], y, c, r === 1 && i === 2 ? C.clay : C.teal, { on: on, now: [on + q[3][i]].concat(r === 2 && i < 2 ? ['5@places'] : [], r === 0 ? ['3@adds'] : []), wait: q[3][i] }, 66, 46); }).join('');
      s += d.sg((DX[0] + DX[1]) / 2, y, '+', { on: on, wait: ['@adds', '@sum', '@what'][r] }) + d.sg((DX[1] + DX[2]) / 2, y, '+', { on: on, wait: ['@adds', '@sum', '@what'][r] }) + d.sg(742, y, '=', { on: on, wait: ['@adds', '@sum', '@what'][r] });
      s += r === 2 ? d.ask(SX, y, { on: 5, off: '6@fourteen', now: [], wait: '@what' }, 84, 46) + d.at(SX, y, 14, C.clay, { on: 6, now: ['6@fourteen'], wait: '@fourteen' }, 84, 46) : d.res(SX, y, q[5], { on: on, now: [on + q[4]].concat(r ? [] : ['6@fourteen']), wait: q[4] }, 84);
    });
    s += tag(898, Y(1), 'The check sees it', { on: 4, now: ['4@sees'], wait: '@sees' }) + tag(898, Y(2), 'The check misses it', { on: 6, now: ['6@not'], wait: '@not' });
    s += tag(X, 580, 'A sum forgets where a digit stands', { on: 7, now: ['7@forgets'], wait: '@forgets' }) + tag(534, 580, 'So the place must count too', { on: 7, now: ['7@place'], wait: '@place' }) + w.note(X, 636, 'A small example. A real card number has 13 to 19 digits', { on: 3, wait: '@short' });
    return { s: s, dy: 0 };
  };

  // step 10: the place counts. At the left 455, at the right 545, the same three lines for both
  S[10] = function () {
    var s = '', XC = [96, 654], W = 530, Y = [214, 300, 376], CX = function (j, i) { return XC[j] + 244 + i * 92; }, ys = 452, one = [-1, -1];
    [['The right number', '455', [4, 10, 5], [4, 1, 5]], ['Two digits changed places', '545', [5, 8, 5], [5, 8, 5]]].forEach(function (q, j) {
      s += d.sheet(XC[j], 108, W, 388, { on: 0 }) + d.tx(XC[j] + 24, 142, q[0], { on: 0, now: j ? ['6@four'] : ['2@four'] }, B) + d.rule(XC[j] + 20, 172, W - 40, { on: 0 }) + d.tx(XC[j] + 24, Y[0], 'Digits', { on: 0 }) + d.tx(XC[j] + 24, Y[1], 'Doubled', { on: 1, now: ['1@double'], wait: '@double' }) + d.tx(XC[j] + 24, Y[2], 'Over 9: − 9', { on: 3, now: ['3@subtract'], wait: '@subtract' }) + d.rule(XC[j] + 20, 412, W - 40, { on: 0 }) + d.tx(XC[j] + 24, ys, 'Sum', { on: 0 }, B);
      s += q[1].split('').map(function (c, i) { return d.at(CX(j, i), Y[0], c, C.teal, { on: 0, now: j ? (i === 1 ? ['6@four'] : i ? ['6@five'] : ['6@first']) : i === 1 ? ['1@second', '2@five'] : i ? ['1@right', '2@last'] : ['2@four'] }, 66, 46); }).join('');
      s += d.sg(CX(j, 1), 257, '× 2', { on: 1, now: [], wait: '@double' });
      // what each digit gives, from the right to the left
      var on = j ? 6 : 2, wt = j ? ['@first', '@eight', '@stays'] : ['@four#2', '@ten', '@stays'];
      if (j) wt[1] = '@eight';
      s += [2, 1, 0].map(function (i) { var o = { on: on, now: [on + wt[i]], wait: wt[i] }; return d.ask(CX(j, i), Y[1], { on: 1, off: on + wt[i], now: [], wait: '@double' }, 66, 46) + d.at(CX(j, i), Y[1], q[2][i], i === 1 ? C.blue : 0, o, 66, 46); }).join('');
      s += [2, 1, 0].map(function (i) { var a = j ? 6 : 4, z = j ? L(6, wt[i]) + 300 : i === 1 ? L(4, '@one') : L(4, '@one') + 250; return d.ask(CX(j, i), Y[2], { on: 3, off: a, now: [], wait: '@subtract' }, 66, 46) + d.at(CX(j, i), Y[2], q[3][i], i === 1 ? C.blue : 0, { on: a, now: j ? (['7@five#2', '7@eight', '7@five'][i] ? ['7' + ['@five#2', '@eight', '@five'][i]] : []) : ['5' + ['@four', '@one', '@five'][i]].concat(i === 1 ? ['4@one'] : []), wait: z }, 66, 46); }).join('');
      var pl = j ? 7 : 5; s += [0, 1].map(function (i) { return d.sg(CX(j, i) + 46, Y[2], '+', { on: pl, now: [], wait: j ? '@plus' : '@add' }); }).join('');
      s += d.ask(CX(j, 1), ys, { on: 0, off: j ? '7@eighteen' : '5@ten', now: [] }, 92, 48) + (j ? d.res(CX(j, 1), ys, 18, { on: 7, now: ['7@eighteen'], wait: '@eighteen' }, 92) : d.res(CX(j, 1), ys, 10, { on: 5, now: ['5@ten', '7@ten'], wait: '@ten' }, 92)) + d.tx(CX(j, 1) + 60, ys, 'first try: 14', { on: 0, now: [] }, G);
    });
    s += w.ar('M' + (CX(0, 2) + 30) + ',183 H' + (CX(0, 0) - 18), [CX(0, 0) - 30, 183], { on: 1, off: 6, wait: '@right' }, C.blue, { a: 180 });
    // the calculation beside the 10, then the three lines of the rule
    s += d.eq(X, 544, [{ v: 10, c: C.blue, o: { now: ['4@ten#2'], wait: '@ten#2' } }, '−', { v: 9, c: 0, o: { wait: '@minus' } }, '=', { v: 1, r: 1, w: 60, o: { now: ['4@one'], wait: '@one' } }], { on: 4 }) + d.tx(X + 290, 544, '10 is more than 9', { on: 4, now: ['4@more'], wait: '@more' });
    s += tag(654, 544, '10 and 18: the check sees it', { on: 7, now: ['7@sees'], wait: '@sees' });
    s += [['1', 'Double every second digit', X, 1, '@double'], ['2', 'Over 9? Take away 9', 480, 3, '@subtract'], ['3', 'Add all', 800, 3, '@add']].map(function (q) { return k.so.num(q[2] + 15, 610, q[0], { on: q[3], now: [], wait: q[4] }) + d.tx(q[2] + 42, 610, q[1], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, B); }).join('') + tag(990, 610, 'The Luhn check', { on: 8, now: ['8@luhn'], wait: '@luhn' });
    return { s: s, dy: 0 };
  };

  // step 11: the bank chooses the last digit; why nine is taken away
  S[11] = function () {
    var s = '', Y = [288, 362], DX = [330, 414, 498], VX = [640, 724, 808], SX = 960, i;
    s += d.duo(X, 108, 530, 'The rule: the sum must end in 0', 'Good sums: 10, 20, 30 and so on', { on: 0, off: 99, now: ['1@rule', '1@zero'] }, C.green, { on: 1, now: [], wait: '@zero' }) + d.duo(654, 108, 530, 'The bank chooses the last digit', 'So that the sum is good', { on: 2, now: ['2@chooses'], wait: '@bank' }, C.navy, { on: 2, now: [], wait: '@chooses' });
    s += d.sheet(X, 208, 1088, 196, { on: 0 }) + d.rule(X + 20, 250, 1048, { on: 0 }) + d.tx(DX[1], 230, 'Number', { on: 0 }, MB) + d.tx(VX[1], 230, 'What counts', { on: 0 }, MB) + d.tx(SX, 230, 'Sum', { on: 0 }, MB);
    // the number of the bank
    s += d.tx(X + 24, Y[0], 'The bank', { on: 0, now: ['2@bank'] }, B) + d.at(DX[0], Y[0], 4, C.teal, { on: 2, now: ['2@four', '5@four'], wait: '@four' }, 66, 46) + d.at(DX[1], Y[0], 5, C.teal, { on: 2, now: ['2@five', '3@five', '5@five#4'], wait: '@five' }, 66, 46) + d.ask(DX[2], Y[0], { on: 0, off: '5@five', now: ['2@last', '4@which'] }, 66, 46) + d.at(DX[2], Y[0], 5, C.teal, { on: 5, now: ['5@five', '5@number'], wait: '@five' }, 66, 46);
    s += w.ar('M546,' + Y[0] + ' H584', [596, Y[0]], { on: 3, wait: '@second' }) + d.at(VX[1], Y[0], 10, C.blue, { on: 3, off: '3@one', now: ['3@ten'], wait: '@ten' }, 66, 46) + d.at(VX[1], Y[0], 1, C.blue, { on: 3, now: ['3@one', '4@one'], wait: '@one' }, 66, 46) + d.at(VX[0], Y[0], 4, 0, { on: 3, now: ['3@four', '4@four'], wait: '@four' }, 66, 46) + d.ask(VX[2], Y[0], { on: 3, off: '5@five', now: [], wait: '@four' }, 66, 46) + d.at(VX[2], Y[0], 5, 0, { on: 5, now: ['5@five'], wait: '@five' }, 66, 46);
    s += d.ask(SX, Y[0], { on: 2, off: '5@ten', now: [], wait: '@chooses' }, 92, 48) + d.res(SX, Y[0], 10, { on: 5, now: ['5@ten'], wait: '@ten' }, 92) + w.ok(SX + 74, Y[0], { on: 5, now: [], wait: L(5, '@ten') + 300 });
    // before it: good sums and other sums; then the step from five to one
    s += d.tx(X, 456, 'Good sums', { on: 1, off: 3, now: [], wait: '@good' }) + [10, 20, 30].map(function (v, i) { return d.at(436 + i * 96, 456, v, C.green, { on: 1, off: 3, now: ['1@zero'], wait: L(1, '@zero') + i * 100 }, 76, 46); }).join('') + d.tx(X, 530, 'Other sums', { on: 1, off: 3, now: [], wait: '@zero' }) + [11, 18].map(function (v, i) { return d.at(436 + i * 96, 530, v, C.clay, { on: 1, off: 3, now: [], wait: L(1, '@zero') + 250 + i * 80 }, 76, 46); }).join('');
    s += d.eq(X, 456, [{ v: 5, c: C.teal, o: { wait: '@five', now: ['3@five'] } }, '×', { v: 2, c: 0, o: { wait: '@second' } }, '=', { v: 10, c: C.blue, o: { wait: '@ten', now: ['3@ten'] } }], { on: 3, off: 4 }) + d.eq(X, 530, [{ v: 10, c: C.blue, o: { wait: L(3, '@one') - 300 } }, '−', { v: 9, c: 0, o: { wait: L(3, '@one') - 200 } }, '=', { v: 1, r: 1, w: 60, o: { wait: '@one', now: ['3@one'] } }], { on: 3, off: 4 });
    // the calculation of the last digit
    s += d.tx(X, 456, 'Without the last digit', { on: 4, off: 7, now: [], wait: 0 }) + d.eq(400, 456, [{ v: 1, c: C.blue, o: { now: ['4@one'], wait: '@one' } }, '+', { v: 4, c: 0, o: { now: ['4@four'], wait: '@four' } }, '=', { v: 5, r: 1, w: 66, o: { now: ['4@five', '5@five#2'], wait: '@five' } }], { on: 4, off: 7 });
    s += d.tx(X, 530, 'With the last digit', { on: 4, off: 7, now: [], wait: '@which' }) + d.at(430, 530, 5, 0, { on: 4, off: 7, now: ['5@five#2'], wait: '@which' }, 60, 44) + d.sg(481, 530, '+', { on: 4, off: 7, wait: '@which' }) + d.ask(532, 530, { on: 4, off: '5@five#3', now: ['4@digit'], wait: '@which' }, 60, 44) + d.at(532, 530, 5, C.teal, { on: 5, off: 7, now: ['5@five#3'], wait: '@five#3' }, 60, 44) + d.sg(583, 530, '=', { on: 4, off: 7, wait: '@which' }) + d.tx(612, 530, 'a sum that ends in 0', { on: 4, off: '5@ten', now: ['4@zero'], wait: '@makes' }) + d.res(646, 530, 10, { on: 5, off: 7, now: ['5@ten'], wait: '@ten' }, 72);
    s += tag(740, 530, 'The full number: 4 5 5', { on: 5, off: 7, now: ['5@full'], wait: '@full' });
    // the test of 456
    s += d.tx(X + 24, Y[1], 'A test', { on: 6, now: ['6@test'], wait: '@test' }, B) + ['@four', '@five', '@six'].map(function (q, i) { return d.at(DX[i], Y[1], 4 + i, i === 2 ? C.clay : C.teal, { on: 6, now: ['6' + q], wait: q }, 66, 46); }).join('') + w.ar('M546,' + Y[1] + ' H584', [596, Y[1]], { on: 6, wait: '@six#2' }) + [['@four#2', 4], ['@one', 1], ['@six#2', 6]].map(function (q, i) { return d.at(VX[i], Y[1], q[1], i === 1 ? C.blue : 0, { on: 6, now: ['6' + q[0]], wait: q[0] }, 66, 46); }).join('') + [0, 1].map(function (i) { return d.sg(VX[i] + 42, Y[1], '+', { on: 6, wait: '@plus' }) + d.sg(VX[i] + 42, Y[0], '+', { on: 5, wait: '@plus' }); }).join('');
    s += d.at(SX, Y[1], 11, C.clay, { on: 6, now: ['6@eleven'], wait: '@eleven' }, 92, 46) + w.no(SX + 74, Y[1], { on: 6, now: [], wait: '@wrong' }) + d.tx(X, 604, '456: six plus one plus four', { on: 6, off: 7, now: [], wait: '@six#2' }) + d.eq(400, 604, [{ v: 6, c: 0, o: { wait: '@six#2' } }, '+', { v: 1, c: C.blue, o: { wait: '@one' } }, '+', { v: 4, c: 0, o: { wait: '@four#2' } }, '=', { v: 11, c: C.clay, w: 66, o: { wait: '@eleven' } }], { on: 6, off: 7 }) + tag(800, 604, 'It does not end in 0', { on: 6, off: 7, now: ['6@wrong'], wait: '@wrong' });
    // why minus nine: each digit from 0 to 9
    var TX = function (v) { return 384 + v * 84; }, TY = [448, 508, 568], both = L(7, '@both');
    s += d.sheet(X, 420, 1088, 182, { on: 7, now: [], wait: 0 }) + ['The digit', 'Only doubled', 'Minus 9 above 9'].map(function (q, r) { return d.tx(X + 24, TY[r], q, { on: r === 2 ? 8 : 7, now: [r === 2 ? '8@minus' : '7@without'], wait: r === 2 ? '@with' : 0 }, r === 0 ? B : 0); }).join('');
    for (i = 0; i < 10; i++) { var hot = i === 0 || i === 5, dv = 2 * i; s += d.at(TX(i), TY[0], i, C.teal, { on: 7, now: i === 0 ? ['7@zero'] : i === 5 ? ['7@five', '8@five'] : [], wait: i * 40 }, 62, 42).replace(/fill="#EEF0F4"/, 'fill="' + C.teal + '"').replace('fill:#5E6B85', 'font-weight:650;fill:#fff') + part('<rect class="hl" x="' + (TX(i) - 37) + '" y="' + (TY[1] - 27) + '" width="74" height="54" rx="13"/><rect class="own" x="' + (TX(i) - 31) + '" y="' + (TY[1] - 21) + '" width="62" height="42" rx="9" fill="' + (hot ? C.clay : '#E1E5EC') + '"/>' + text(TX(i), TY[1] + 8.2, dv, { a: 'middle', s: B.s + (hot ? ';fill:#fff' : '') }), KP({ on: 7, now: hot ? ['7@end'] : [], wait: i === 0 ? '@zero#2' : i === 5 ? '@ten' : both + i * 40 })) + d.at(TX(i), TY[2], [0, 2, 4, 6, 8, 1, 3, 5, 7, 9][i], C.green, { on: 8, now: ['8@own'], wait: L(8, '@each') - 400 + i * 70 }, 62, 42).replace(/fill="#EEF0F4"/, 'fill="' + C.green + '"').replace('fill:#5E6B85', 'font-weight:650;fill:#fff'); }
    s += tag(X, 625, 'Both end in 0: nobody sees a 5 for a 0', { on: 7, now: ['7@both'], wait: '@both' }) + tag(640, 625, 'Each digit has its own result', { on: 8, now: ['8@own'], wait: '@each' });
    return { s: s, dy: 0 };
  };

  // step 12: the same with the sixteen digits of the chat. The sums 30 and 64
  S[12] = function () {
    var s = '', Y1 = 142, Z1 = 194, Y2 = 288, Z2 = 340, SX = 1122;
    s += d.tx(X, Y1, 'The card', { on: 0, now: ['1@card'] }, B) + digits(Y1, CARD, { on: 0 }, function (i) { return { now: i ? ['1@fifteen'] : ['1@four'] }; }) + d.tx(X, Y2, 'The order', { on: 0, now: ['6@order'] }, B) + digits(Y2, ORDER, { on: 0 }) + d.tx(X, Z1, 'Counts', { on: 0 }, { c: 'k' }) + d.tx(X, Z2, 'Counts', { on: 0 }, { c: 'k' }) + d.tx(SX, 97, 'Sum', { on: 0 }, MB) + d.ask(SX, Y1, { on: 0, off: '4@thirty', now: [] }, 104, 48) + d.ask(SX, Y2, { on: 0, off: '6@sixty', now: [] }, 104, 48);
    s += counts(Z1, CARD, function (i) { return i % 2 ? { on: 2, now: ['2@stay'], wait: L(2, '@ones') + i * 30 } : i ? { on: 3, now: ['3@two'], wait: L(3, '@two') + i * 40 } : { on: 3, now: ['3@four'], wait: '@eight' }; }) + counts(Z2, ORDER, function (i) { return { on: 6, wait: L(6, '@order') + i * 30 }; });
    // three parts of the sum, then the sum
    var P = [['8 ones stay', '8 × 1 =', 8, 0, 2, '@stay', '@eight#2'], ['7 ones doubled', '7 × 2 =', 14, C.blue, 3, '@seven', '@fourteen'], ['The 4 doubled', '4 × 2 =', 8, C.blue, 3, '@four', '@eight']];
    P.forEach(function (q, i) { var x = X + i * 372; s += d.sheet(x, 380, 344, 102, { on: q[4], now: [], wait: q[5] }) + d.tx(x + 24, 404, q[0], { on: q[4], now: [], wait: q[5] }, B) + d.tx(x + 24, 452, q[1], { on: q[4], now: [], wait: q[5] }) + d.at(x + 170, 452, q[2], q[3], { on: q[4], now: [q[4] + q[6], '4' + ['@eight', '@fourteen', '@eight#2'][i]], wait: q[6] }, 70, 42); });
    s += d.eq(X, 522, [{ v: 8, c: 0, o: { now: ['4@eight'], wait: '@eight' } }, '+', { v: 14, c: C.blue, o: { now: ['4@fourteen'], wait: '@fourteen' } }, '+', { v: 8, c: C.blue, o: { now: ['4@eight#2'], wait: '@eight#2' } }], { on: 4 }) + d.sg(390, 522, '=', { on: 4, wait: '@is' }) + d.res(446, 522, 30, { on: 4, now: ['4@thirty'], wait: '@thirty' }, 74) + d.at(SX, Y1, 30, C.green, { on: 4, now: ['4@thirty', '5@thirty'], wait: '@thirty' }, 104, 48) + d.at(SX, Y2, 64, '#5E6B85', { on: 6, now: ['6@sixty'], wait: '@sixty' }, 104, 48);
    s += d.duo(X, 558, 530, '30 ends in 0: a card', 'The code hides the number', { on: 5, now: ['5@zero'], wait: '@ends' }, C.green, { on: 5, now: [], wait: '@hides' }) + d.duo(654, 558, 530, '64 does not end in 0', 'The number stays readable', { on: 6, now: ['6@so'], wait: '@sixty' }, C.navy, { on: 6, now: [], wait: '@stays' });
    return { s: s, dy: 0 };
  };

  // step 13: 4, 5 and each last digit from 0 to 9
  S[13] = function () {
    var s = '', TX = function (v) { return 384 + v * 84; }, TY = [282, 362, 442], i;
    s += d.sheet(X, 108, 1088, 106, { on: 0 }) + [[180, 4, C.teal, '1@four'], [256, 5, C.teal, '1@five']].map(function (q) { return d.at(q[0], 161, q[1], q[2], { on: 0, now: [q[3], '2' + q[3].slice(1)] }, 62, 46); }).join('') + d.ask(332, 161, { on: 0, now: ['1@any'] }, 62, 46) + w.ar('M382,161 H430', [442, 161], { on: 0 });
    s += d.at(490, 161, 4, 0, { on: 0, now: ['2@always'] }, 62, 46) + d.sg(546, 161, '+', { on: 0 }) + d.at(600, 161, 1, C.blue, { on: 0, now: ['2@always'] }, 62, 46) + d.sg(656, 161, '=', { on: 0 }) + d.ask(716, 161, { on: 0, off: '2@always', now: [] }, 76, 46) + d.res(716, 161, 5, { on: 2, now: ['2@always'], wait: '@always' }, 76) + d.tx(774, 161, 'always, for each last digit', { on: 2, now: [], wait: '@always' });
    s += d.sheet(X, 232, 1088, 260, { on: 0 }) + ['The last digit', 'Four and five', 'The sum'].map(function (q, r) { return d.tx(X + 24, TY[r], q, { on: 0, now: [['1@last'], [], ['3@sums']][r] }, r === 1 ? 0 : B); }).join('') + d.rule(X + 20, 402, 1048, { on: 0 });
    for (i = 0; i < 10; i++) { var a = i === 0 ? L(2, '@zero') : i === 1 ? L(2, '@one') : L(2, '@and#2') + i * 50, c = i === 0 ? L(2, '@five#3') : i === 1 ? L(2, '@six') : a + 80, nw = i === 0 ? ['2@zero'] : i === 1 ? ['2@one'] : [];
      s += d.at(TX(i), TY[0], i, C.teal, { on: 0, now: nw }, 62, 42).replace(/fill="#EEF0F4"/, 'fill="' + C.teal + '"').replace('fill:#5E6B85', 'font-weight:650;fill:#fff') + d.at(TX(i), TY[1], '+ 5', 0, { on: 2, now: nw, wait: a }, 62, 42) + d.ask(TX(i), TY[2], { on: 0, off: i < 2 ? '2' + ['@five#3', '@six'][i] : '2@and#2+' + (i * 50 + 60), now: [] }, 62, 42);
      s += part('<rect class="hl" x="' + (TX(i) - 37) + '" y="' + (TY[2] - 27) + '" width="74" height="54" rx="13"/><rect class="own" x="' + (TX(i) - 31) + '" y="' + (TY[2] - 21) + '" width="62" height="42" rx="9" fill="#E1E5EC"/>' + text(TX(i), TY[2] + 8.2, 5 + i, MB), KP({ on: 2, off: i === 5 ? '4@one' : 99, now: i < 2 ? ['2' + ['@five#3', '@six'][i]] : [], wait: c })); }
    s += d.at(TX(5), TY[2], 10, C.green, { on: 4, now: ['4@one', '4@ten'], wait: '@one' }, 62, 42) + d.ring(TX(5), 362, { on: 4, wait: '@one' }, 82, 226, C.green) + tag(X, 522, 'How many sums end in 0?', { on: 3, now: ['3@how'], wait: '@how' }) + tag(430, 522, 'Only one of ten', { on: 4, now: ['4@only'], wait: '@only' }) + tag(650, 522, 'It passes by luck', { on: 4, now: ['4@luck'], wait: '@luck' });
    // ten order numbers
    s += d.tx(X, 570, 'Ten order numbers', { on: 5, now: ['5@order'], wait: '@order' }, B);
    for (i = 0; i < 10; i++) s += part((i === 6 ? '<rect class="own" x="' + (TX(i) - 33) + '" y="537" width="66" height="66" rx="17" fill="none" stroke="' + C.clay + '" stroke-width="4"/>' : '') + k.known('package', TX(i), 570, 50, i === 6 ? { state: 'dead' } : {}), KP({ on: 5, now: [], wait: i === 6 ? '@looks' : L(5, '@order') + i * 70 }));
    s += tag(TX(6) - 60, 626, 'Looks like a card', { on: 5, now: ['5@looks'], wait: '@looks' }) + w.note(X, 640, 'An example: about 1 of 10', { on: 5, wait: '@about' });
    return { s: s, dy: 0 };
  };
})();

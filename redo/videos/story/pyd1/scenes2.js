/* Steps 10 to 17: the star, text and money, fee or 25, the review, the range, when to look twice, dos and don'ts, the whole picture.
   All outputs are real runs with Python 3.13. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.a1, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, M = { a: 'middle' };
  // one red or green line of a change
  var dl = function (x, y, ww, tx, bad, o) { return part('<rect x="' + x + '" y="' + (y - 25) + '" width="' + ww + '" height="36" rx="6" fill="' + (bad ? 'rgba(214,110,90,.20)' : 'rgba(80,170,110,.20)') + '"/><text class="mono" xml:space="preserve" x="' + (x + 14) + '" y="' + y + '" style="fill:' + (bad ? '#F3B3A5' : '#9ED9AE') + '">' + tx + '</text>', Object.assign({ cls: 'code dark' }, o)); };

  // step 10: the star
  S[10] = function () {
    var s = '', X = 96, W = 1088;
    s += w.ide(X, 106, W, 132, 'late_fee.py', { on: 1, now: ['1@python'], wait: 0 }) + dl(X + 12, 182, W - 24, '- def late_fee(balance, days_late, rate=0.015, cap=25.0):', 1, { on: 1, now: [], wait: 0 }) + dl(X + 12, 222, W - 24, '+ def late_fee(balance, days_late, *, rate=0.015, cap=25.0):', 0, { on: 2, now: [], wait: '@star' });
    s += w.term(X, 262, W, 206, 'Two calls', { on: 4, now: ['4@call'], wait: 0 }).replace('>zsh<', '>python<') + [['>>> late_fee(400.0, 3, 25.0)', 4, '@call', ['4@number'], 0], ['<tspan fill="#FFA39A">TypeError: late_fee() takes 2 positional arguments but 3 were given</tspan>', 4, '@stops', ['4@error'], 1], ['>>> late_fee(400.0, 3, cap=25.0)', 5, '@call', ['5@name', '5@cap'], 0], ['6.0', 5, '@easy', ['5@easy'], 0]].map(function (q, i) { return w.cmd(X + 12, 332 + i * 38, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.card(X, 496, 344, ['Kotlin: names are allowed', 'But nobody must use them'], { on: 1, now: ['1@kotlin', '1@nobody'], wait: '@kotlin' }) + w.card(468, 496, 344, ['After the star', 'Each caller writes the name'], { on: 3, now: ['3@star', '3@name'], wait: '@after' }) + w.card(840, 496, 344, ['The error comes first', 'Before a customer pays'], { on: 4, now: ['4@before', '4@customer'], wait: '@before' }, GREEN);
    return { s: s };
  };

  // step 11: text and money
  S[11] = function () {
    var s = '', X = 96, W = 1088, R = [['>>> f"${amount:,.2f}"', 2, '@letter', ['2@letter', '3@format'], 0], ["'$1,234.50'", 3, '@comma', ['3@comma', '3@decimals'], 0], ['>>> 0.1 + 0.2', 4, '@float', ['4@float'], 0], ['<tspan fill="#FFA39A">0.30000000000000004</tspan>', 4, '@tiny', ['4@tiny'], 1], ['>>> Decimal("0.10") + Decimal("0.20")', 5, '@decimal', ['5@decimal', '5@text'], 0], ["Decimal('0.30')", 5, '@build', [], 0]];
    s += w.term(X, 106, W, 300, 'The Python prompt, amount = 1234.5', { on: 1, now: [], wait: 0 }).replace('>zsh<', '>python<') + w.cmd(X + 12, 180, W - 24, '&gt;&gt;&gt; amount = 1234.5', { on: 1, off: '2@letter', now: ['1@number'], wait: '@fee' }) + R.map(function (q, i) { return w.cmd(X + 12, 180 + i * 41, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.card(X, 434, 344, ['Kotlin: "$name"', 'Python: f"{name}"'], { on: 2, now: ['2@templates', '2@kotlin'], wait: '@templates' }) + w.card(468, 434, 344, ['A float is like a Double', 'A tiny error in the end'], { on: 4, now: ['4@float', '4@double'], wait: '@float' }, RED) + w.card(840, 434, 344, ['Real money: Decimal', 'Built from text'], { on: 5, now: ['5@money', '5@build'], wait: '@money' }, GREEN) + w.note(X, 572, 'Real session, Python 3.13', { on: 2, wait: '@letter' });
    return { s: s };
  };

  // step 12: does the first value count as true?
  S[12] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: -9 }, MA = A({ x: 640, y: 246, z: 0 }, T), IN = A({ x: 216, y: 246, z: 20 }, T), NX = A({ x: 378, y: 246, z: 20 }, T), OU = A({ x: 1060, y: 246, z: 20 }, T);
    s += v.scene(v.shade('a12s', 1000, 46, .13) + v.solid('a12i', 'fee: 0', 190, 92, 'mint', { d: 70, fs: 36, r: 22 }) + v.solid('a12m', 'fee or 25', 300, 150, 'violet', { d: 100, fs: 42, r: 28, sub: 'does it count as true?' }) + v.solid('a12o', '25', 190, 92, 'clay', { d: 70, fs: 42, r: 22 }), { on: 0 }, 'a12', [2600, '50% 36%']);
    s += w.card(96, 420, 344, ['Kotlin: fee ?: 25', 'Only null is replaced'], { on: 2, now: ['2@elvis', '2@null'], wait: '@kotlin' }) + w.card(468, 420, 344, ['Yes: the first value', 'No: the second one'], { on: 4, now: ['4@takes', '4@second'], wait: '@does' }) + w.card(840, 420, 344, ['These count as false', '0,  0.0,  "",  [],  None'], { on: 5, now: ['5@zero', '5@text'], wait: '@zero' }, RED) + tag(640, 566, 'The question is not: is it null?', { on: 3, now: ['3@another', '3@true'], wait: '@another' });
    tr.a12s = { 0: AT({ x: 640, y: 374, z: -120 }) }; tr.a12m = { 0: H0, 1: function () { return v.drop(MA, L(1, '@line', 0) - 400, 680, 240); }, 3: function () { return HOP(MA, L(3, '@question', 0)); } }; tr.a12i = { 0: H0, 1: function () { return v.slide(IN, L(1, '@fee', 0), 640, -240); }, 5: function () { var a = L(5, '@zero', 0); return [[0, IN], [a, IN, v.IO], [a + 600, NX]]; }, 6: function () { var a = L(6, '@zero', 0) - 300; a = Math.max(0, a); return [[0, NX], [a, NX, v.IN], [a + 360, A(NX, { x: 560, s: .5, z: -20 })], [a + 380, { o: 0 }]]; } };
    tr.a12o = { 0: H0, 6: function () { var f = A(OU, { x: 780, s: .4, z: -20 }), a = L(6, '@gives', 0); return [[0, A(f, { o: 0 })], [a, A(f, { o: 0 })], [a + 60, f, v.OUT], [a + 640, OU]]; } };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 13: the review
  S[13] = function () {
    var s = '', X = 96, W = 760;
    s += w.pr(X, 106, W, 462, 'Compute the late fee', 41, { on: 1, now: [], wait: 0 }) + w.ide(X + 16, 176, W - 32, 128, 'use_fees.py', { on: 1, now: ['1@line'], wait: 0 }) + dl(X + 28, 246, W - 56, '- charge = fee or 25', 1, { on: 1, now: [], wait: '@line' }) + dl(X + 28, 288, W - 56, '+ charge = 25 if fee is None else fee', 0, { on: 2, now: [], wait: '@repair' });
    s += w.comment(X + 16, 322, W - 32, 'victor', [['A fee of 0 is a real value.', '', { on: 1, now: ['1@zero', '1@real'], wait: '@zero' }], ['Use 25 only if the fee is None.', '', { on: 2, now: ['2@only', '2@none'], wait: '@only' }], ['Please add a test with a fee of 0.', '', { on: 4, now: ['4@test'], wait: '@test' }]], { on: 1, wait: '@comment' }) + w.approved(X + 24, 524, 'Changed, and all tests pass', { on: 5, now: ['5@changes'], wait: '@changes' });
    s += w.who('Victor', 1020, 270, 1.8, { on: 0, now: ['1@victor', '4@he'] }) + w.card(884, 356, 300, ['None is null', 'The check: is None'], { on: 3, now: ['3@none', '3@is'], wait: '@none' }) + w.card(884, 468, 300, ['Fee 0: pay $0', 'No fee set: $25'], { on: 5, now: ['5@customer'], wait: '@customer' }, GREEN);
    return { s: s };
  };

  // step 14: a range leaves out its end
  S[14] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -6 }, px = [250, 450, 650, 850], P2 = function (i) { return A({ x: px[i], y: 216, z: 0 }, T); }, W1 = A({ x: 552, y: 206, z: 20 }, T), W2 = A({ x: 752, y: 206, z: 20 }, T), EN = A({ x: 850, y: 216, z: 0 }, T);
    s += v.scene(v.shade('b14s', 900, 46, .13) + [1, 2, 3].map(function (n, i) { return v.solid('b14a' + i, String(n), 150, 96, i < 2 ? 'mint' : 'white', { d: 76, fs: 44, r: 22, sub: 'try ' + n + (i < 2 ? '' : '?') }); }).join('') + v.solid('b14c', '3', 150, 96, 'mint', { d: 76, fs: 44, r: 22, sub: 'try 3' }) + v.solid('b14d', '4', 150, 96, 'white', { d: 76, fs: 44, r: 22, sub: 'left out' }) + v.solid('b14w', '', 14, 170, 'clay', { d: 110, fs: 10, r: 6 }), { on: 0 }, 'b14', [2600, '44% 34%']);
    s += w.ide(96, 360, 530, 96, 'the loop', { on: 1, off: 5, now: ['1@line', '2@loop'], wait: 0 }) + w.src(108, 434, 506, 1, K('for') + ' i ' + K('in') + ' range(1, 3):', { on: 1, off: 5, now: ['2@range', '3@leaves'], wait: '@line' }) + w.ide(96, 360, 530, 96, 'the loop', { on: 5, now: ['5@range'], wait: 0 }) + w.src(108, 434, 506, 1, K('for') + ' i ' + K('in') + ' range(1, 4):', { on: 5, now: ['5@four'], wait: 0 });
    s += w.card(96, 484, 530, ['Python: range(1, 3) is 1, 2', 'The last number is left out'], { on: 3, now: ['3@range', '3@two'], wait: '@leaves' }, RED) + w.card(654, 360, 530, ['Kotlin: 1..3 is 1, 2, 3', 'The last number is in it'], { on: 4, now: ['4@kotlin', '4@last'], wait: '@kotlin' }) + w.card(654, 484, 530, ['Three tries: range(1, 4)', 'So the end is one more'], { on: 5, now: ['5@three', '5@four'], wait: '@three' }, GREEN);
    tr.b14s = { 0: AT({ x: 560, y: 326, z: -120 }) }; [0, 1, 2].forEach(function (i) { tr['b14a' + i] = { 0: H0, 2: function () { return v.drop(P2(i), L(2, i < 2 ? '@one' : '@three', 0) + (i === 1 ? 300 : 0), 640, 90); } }; }); tr.b14a2[4] = function () { return HOP(P2(2), L(4, '@last', 0)); }; tr.b14a2[5] = function () { return D.gone(P2(2), L(5, '@goes', 0)); };
    tr.b14c = { 0: H0, 5: function () { return D.come(P2(2), L(5, '@goes', 0)); } }; tr.b14d = { 0: H0, 5: function () { return v.slide(EN, L(5, '@four', 0) - 200, 640, 240); } };
    tr.b14w = { 0: H0, 3: function () { return v.drop(W1, L(3, '@out', 0), 600, 70); }, 5: function () { var a = L(5, '@goes', 0) - 200; a = Math.max(0, a); return [[0, W1], [a, W1, v.IO], [a + 600, W2]]; } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 15: when to look twice
  S[15] = function () {
    var s = '', X = 96, W = 1088, X2 = 600, y = function (i) { return 196 + i * 112; }, R = [['The word “or” beside a number', 'fee or 25', 'Can this number be zero?', 'Then check: is None', '@word', '@zero'], ['Two numbers without names', 'late_fee(400.0, 3, 25.0)', 'Which one is which?', 'Then ask for the names', '@names', '@which'], ['A range', 'range(1, 3)', 'How many rounds?', 'The end is left out', '@range', '@rounds'], ['Money', '0.1 + 0.2', 'Is it a Decimal?', 'And built from text?', '@money', '@decimal']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'What you see', { c: 'k' }) + text(X2 + 50, 142, 'What you ask', { c: 'k' }), KP({ on: 1, wait: '@when' }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="470" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + k.mono(X + 28, Y + 42, q[1]), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="574" height="96" rx="12"/>' + k.icon('chat', X2 + 18, Y) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: k.dos([['Try a line at the prompt', 'A guess from Kotlin can be wrong', 1, '@try', '@guess'], ['Give names to settings', 'Two numbers look the same', 2, '@names', '@same'], ['Test a zero and a None', 'No compiler does this check', 3, '@test', '@compiler']],
      [['Use “or” for a default number', 'It replaces a real zero', 4, '@or', '@replaces'], ['Mix tabs and spaces', 'The space is part of the code', 5, '@mix', '@part'], ['Use a float for real money', 'Small errors add up', 6, '@float', '@errors']]) };
  };

  // step 17: four differences
  S[17] = function () {
    var code = function (q) { return '<tspan style="font:500 20px \'JetBrains Mono\',monospace">' + q + '</tspan>'; }, s = '', tr = {}, RP = { x: 640, y: 292, z: 0, rx: -13 }, N = [['4 spaces', 'the block', 'sky', 2, '@space'], ['120', 'has the type', 'violet', 2, '@type'], ['0', 'counts as false', 'sand', 3, '@zero'], ['range(1, 4)', 'is 1, 2, 3', 'mint', 3, '@range']], P = function (i) { return { x: 230 + i * 273, y: 222, z: 74, rx: -13 }; };
    s += v.scene(D.blk('g17r', 1088, 18, 116, D.PALE, '', 9) + N.map(function (q, i) { return v.solid('g17b' + i, q[0], 240, 112, q[2], { d: 86, fs: 32, r: 20, sub: q[1] }); }).join(''), { on: 0 }, 'g17', [2600, '50% 36%']);
    s += tag(640, 346, 'Only a few things are different', { on: 1, now: ['1@few', '1@different'], wait: '@few' });
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 4, wait: 0 }));
    [['Open the prompt: ' + code('uv run python'), 4, '@open'], [code('fee = 0') + ', and then: ' + code('fee or 25'), 5, '@set'], [code('25 if fee is None else fee'), 6, '@repair']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['First 25, then 0', 'Now the zero stays'], { on: 6, now: ['6@zero', '6@stay'], wait: '@zero' }, GREEN);
    tr.g17r = { 0: AT(RP) }; N.forEach(function (q, i) { tr['g17b' + i] = { 0: H0 }; tr['g17b' + i][q[3]] = function () { return v.drop(P(i), L(q[3], q[4], 0), 620, 60); }; });
    return { s: s, go: D.play(tr, 6) };
  };
})();

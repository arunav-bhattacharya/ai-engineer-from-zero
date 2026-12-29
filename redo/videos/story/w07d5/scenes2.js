/* Steps 9 to 15: a clear rule, the reason, rare faults, two answers in both orders, when to use a judge, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4';

  // step 9: three real runs on the same forty answers
  S[9] = function () {
    var s = '', X = 96, W = 1088, Y = 104, H = 124, BX = 684, U = 15, bar = function (y, n, c) { return '<rect x="' + BX + '" y="' + y + '" width="' + 20 * U + '" height="18" rx="9" fill="#E8ECF4"/><rect x="' + BX + '" y="' + y + '" width="' + n * U + '" height="18" rx="9" fill="' + c + '"/>'; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (54 + 3 * H + 8) + '" rx="12"/><path d="M' + X + ',' + (Y + 52) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(X + 28, Y + 35, 'The judge', B) + text(X + 330, Y + 35, 'The same 40 answers', B), KP({ on: 0, now: ['1@counted'] }));
    [['Small model', '“Is this answer good?”', 20, 10, 2, '@rule', 3, '@ten', BAD], ['Small model', 'One clear rule', 18, 16, 4, '@clear', 4, '@sixteen', '#6F93C9'], ['Larger model', 'The same rule', 20, 19, 5, '@larger', 6, '@nineteen', '#5F9A78']].forEach(function (r, i) {
      var y = Y + 56 + i * H; if (i) s += part('<path d="M' + (X + 24) + ',' + y + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 18) + '" width="292" height="86" rx="10"/>' + text(X + 28, y + 54, r[0], B) + text(X + 28, y + 88, r[1], { c: 'k' }), KP({ on: 1, now: [r[4] + r[5]], wait: L(1, '@changed') + i * 300 }));
      s += [['Faults found', r[2], 0, '#8DA3C4'], ['Good answers passed', r[3], 1, r[8]]].map(function (q) { var yy = y + 34 + q[2] * 46, o = { on: r[6], wait: q[2] ? r[7] : i === 2 ? '@twenty' : r[7] }; return part(text(X + 330, yy + 16, q[0]) + bar(yy, q[1], q[3]), KP(o)) + w.txt(X + W - 28, yy + 16, q[1] + ' of 20', { on: r[6], now: q[2] ? [r[6] + r[7]] : [], wait: o.wait }, { a: 'end', s: w.bold }); }).join('');
    });
    s += t.duo(X, 552, 530, 'The rule: 6 good answers more', '16 − 10 = 6, but 2 faults missed', { on: 4, now: ['4@six'], wait: '@saved' }, GREEN) + w.note(X + 560, 594, 'Real runs: qwen3.5:4b and qwen3.5:9b', { on: 3, wait: '@ten' });
    return { s: s };
  };

  // step 10: the reason names another rule; a sentence does not help, an example does
  S[10] = function () {
    var s = '', X = 96, W = 1088;
    s += t.duo(X, 130, 530, 'The counts', 'How often the judge is wrong', { on: 1, off: 2, now: ['1@counts'], wait: 200 }, EDGE, 0, { on: 1, off: 2, wait: '@often' }) + t.duo(X + 558, 130, 530, 'Its reasons', 'Why it is wrong', { on: 1, off: 2, now: ['1@reasons'], wait: '@reasons' }, GREEN, 0, { on: 1, off: 2, wait: '@why' }) + part(k.paper(X, 104, 530, 176, 'The answer of the bot', NAVY), KP({ on: 2, now: ['2@bot'], wait: 0 })) + w.txt(X + 26, 202, 'How much is the late fee?', { on: 2, now: ['2@asked'], wait: '@asked' }, { c: 'k' }) + w.txt(X + 26, 248, '“There is a fee if you pay late.”', { on: 2, now: ['2@fee', '3@word'], wait: '@said' }, B);
    s += part(k.paper(X + 558, 104, 530, 176, 'The reason of the judge', BAD), KP({ on: 3, now: [], wait: 0 })) + w.txt(X + 584, 202, 'Fail', { on: 3, now: ['3@failed'], wait: '@failed' }, w.BAD) + w.txt(X + 584, 248, 'It “fails to specify the amount”', { on: 3, now: ['3@amount'], wait: '@because' });
    s += part(k.paper(X, 306, W, 122, 'The help page: late-fees.md', '#5E9698'), KP({ on: 2, off: 4, now: [], wait: '@if' })) + part('<rect class="hl" x="' + (X + 14) + '" y="371" width="' + (W - 90) + '" height="44" rx="9"/>' + text(X + 26, 402, 'If at least the minimum due has not posted by the due date, <tspan style="font-weight:700">we charge a late fee</tspan>.'), KP({ on: 2, off: 4, now: ['3@page'], wait: '@if' })) + w.ok(X + W - 34, 394, { on: 3, off: 4, wait: '@page' });
    s += t.duo(X, 300, 530, 'Our rule', 'No invented facts', { on: 4, now: ['4@our'], wait: '@our' }, GREEN, 0, { on: 4, wait: '@invented' }) + t.duo(X + 558, 300, 530, 'The rule that it used', 'No missing facts', { on: 4, now: ['4@different'], wait: '@different' }, BAD, 0, { on: 4, wait: '@missing' });
    s += w.ide(X, 414, W, 206, 'The prompt of the judge: two changes, shortened', { on: 5, now: ['5@prompt'], wait: 0 }) + w.src(X + 12, 492, W - 24, 1, 'Do not fail an answer because it is not complete.', { on: 5, now: ['5@short'], wait: '@wrote' }) + part(label(0, 492, 'Fail again', null, { right: 1160 }), { on: 5, now: ['5@again'], wait: '@failed' });
    s += [C.k('Example PASS:') + ' context says a card payment costs $3.', '  Answer says ' + C.s('"A card payment has a fee."')].map(function (q, i) { return w.src(X + 12, 540 + i * 38, W - 24, i + 2, q.replace(/^  /, nb('  ')), { on: 6, now: i ? ['6@short'] : ['6@example'], wait: L(6, '@example') + i * 260 }); }).join('') + part(label(0, 540, 'Pass', null, { right: 1160 }), { on: 7, now: ['7@passed'], wait: '@passed' });
    return { s: s };
  };

  // step 11: a thousand answers, the judge, and the pile of 67 flags
  S[11] = function () {
    var s = '', TW = 560, T = { x: 898, y: 292, rx: -15, ry: -6 }, IN = { x: 236, y: 268, z: 0, rx: -14, ry: 8 }, J = { x: 480, y: 268, z: 10, rx: -14, ry: -2 }, html = '', list = [], a3 = L(3, '@eighteen', -200), a4 = L(4, '@forty', -500);
    html += v.shade('g11s', 1120, 70, .1) + v.solid('g11n', '1,000<br>answers', 240, 210, t.ICE, { d: 150, fs: 36, r: 26 }) + v.glass('g11w', TW, 224, '', { d: 74, r: 24, e: 7 });
    list.push({ id: 'g11s', at: function () { return { x: 640, y: 412, z: -240 }; } }, { id: 'g11n', at: function () { return IN; }, m: { 2: function () { var a = L(2, '@thousand', 0); return [[0, IN], [a, IN, v.IO], [a + 280, mix(IN, { y: IN.y - 16, z: 40 }), v.IO], [a + 720, IN]]; } } }, { id: 'g11w', at: function (n) { return n > 2 && T; } }, { id: 'g11j', at: function (n) { return n > 2 && J; }, m: { 3: function () { return v.drop(J, L(3, '@judge', -200), 700, 190); } } });
    for (var i = 0; i < 67; i++) (function (i) {
      var c = i % 17, r = Math.floor(i / 17), q = v.on(T, { x: -TW / 2 + 38 + c * 30.2, y: -72 + r * 48, z: -16 }), f = i < 18, n1 = f ? 3 : 4, m = {}, O = mix(J, { x: J.x + 40, y: J.y + 10, z: -30, s: .8 });
      html += v.solid('g11t' + i, '', 24, 40, f ? 'clay' : 'sky', { d: 30, r: 7 });
      m[n1] = function () { var a = f ? a3 + i * 60 : a4 + (i - 18) * 27; return [[0, mix(O, { o: 0 })], [a, mix(O, { o: 0 })], [a + 40, O, v.OUT], [a + 520, q]]; };
      list.push({ id: 'g11t' + i, at: function (n) { return n >= n1 && q; }, m: m });
    })(i);
    html += v.solid('g11j', k.signed('judge', 'Judge', 32), 178, 150, 'violet', { d: 110, fs: 33, r: 22 });
    s += w.txt(236, 116, '20 have a fault', { on: 2, now: ['2@fault'], wait: '@twenty' }, { a: 'middle', s: w.bold }) + w.txt(898, 134, 'The judge says: fail', { on: 3, now: [], wait: '@finds' }, { a: 'middle', s: w.bold });
    s += w.txt(236, 414, '1,000 − 20 = 980 are good', { on: 4, now: ['4@good'], wait: '@good' }, { a: 'middle', s: w.bold });
    // one small square is one answer: 1,000 squares, 20 of them with a fault
    var dot = '', red = '', RD = function (i) { return i % 50 === 23; }; for (i = 0; i < 1000; i++) { var d1 = '<rect x="' + (640 + i % 50 * 10.8).toFixed(1) + '" y="' + (158 + Math.floor(i / 50) * 12) + '" width="8.4" height="9" rx="2" fill="'; dot += d1 + '#A9C3E8"/>'; if (RD(i + Math.floor(i / 50) * 17)) red += d1 + '#C0583F"/>'; }
    s += part(dot, KP({ on: 1, off: 3, wait: '@most' })) + part(red, KP({ on: 2, off: 3, wait: '@twenty' })) + w.txt(640, 440, 'One small square is one answer', { on: 1, off: 3, wait: '@most' }, { c: 'k' });
    s += part(label(236, 470, 'Most answers are good'), { on: 1, off: 3, now: ['1@good'], wait: '@most' });
    s += v.scene(html, { on: 0 }, 'g11', [2600, '50% 30%']);
    s += t.duo(96, 446, 344, '18 real faults', 'It missed only two', { on: 3, now: ['3@eighteen'], wait: '@eighteen' }, BAD, 0, { on: 3, wait: '@good' }) + t.duo(468, 446, 344, '49 false alarms', '980 × 5% = 49', { on: 4, now: ['4@forty'], wait: '@forty' }, EDGE, 0, { on: 4, wait: '@forty' }) + t.duo(840, 446, 344, '67 answers to read', '18 + 49, and most are fine', { on: 5, now: ['5@sixty'], wait: '@sixty' }, NAVY, 0, { on: 5, wait: '@sixty' });
    s += t.duo(96, 552, 716, 'Faults are rare?', 'Work on the false alarms first', { on: 6, now: ['6@rare', '6@false'], wait: '@rare' }, GREEN, 0, { on: 6, wait: '@work' }) + w.note(840, 596, 'A calculated example', { on: 2, wait: '@thousand' });
    return { s: s, go: t.act(6, list) };
  };

  // step 12: two answers on two places. The order changes, and the judge takes the first place again
  S[12] = function () {
    var s = '', P = { x: 470, y: 262, rx: -15, ry: -6 }, at = function (x, y, z) { return v.on(P, { x: x, y: y, z: z || 0 }); }, P1 = at(-170, 8), P2 = at(110, 8), FL = at(0, 94), J = { x: 990, y: 266, z: 0, rx: -14, ry: -8 }, w4 = L(4, '@change', -200), hop = function (q, a) { return [[0, q], [a, q, v.IO], [a + 280, mix(q, { y: q.y - 26, z: q.z + 50 }), v.IO], [a + 760, q]]; };
    s += v.scene(v.shade('g12s', 1080, 70, .1) + v.solid('g12f', '', 660, 20, 'slate', { d: 130, r: 10 }) + v.solid('g12b', 'Answer B', 200, 130, 'sand', { d: 60, fs: 31, r: 20 }) + v.solid('g12a', 'Answer A', 200, 130, 'blue', { d: 60, fs: 31, r: 20 }) + v.solid('g12j', k.signed('judge', 'Judge', 34), 200, 150, 'violet', { d: 110, fs: 34, r: 24 }), { on: 0 }, 'g12', [2400, '40% 30%']);
    s += part(label(300, 128, 'First place'), { on: 2, now: ['3@first'], wait: '@both' }) + part(label(580, 128, 'Second place'), { on: 2, now: [], wait: '@both' }) + w.ar('M790,262 H850', [864, 262], { on: 2, wait: '@ask' }) + part(label(990, 128, 'Which is better?'), { on: 2, now: ['2@better'], wait: '@better' });
    s += t.duo(96, 420, 530, 'No clear rule', 'Which one is more friendly?', { on: 1, off: 3, now: ['1@rule'], wait: '@rule' }, BAD, 0, { on: 1, off: 3, wait: '@friendly' }) + t.duo(654, 420, 530, 'So show both answers', 'And ask which one is better', { on: 2, off: 3, now: ['2@both'], wait: '@both' }, GREEN, 0, { on: 2, off: 3, wait: '@ask' });
    s += [['1', 'A first, then B', 'The judge takes A', 3, '@prefer', '@first'], ['2', 'B first, then A', 'Now it takes B', 4, '@two', '@order']].map(function (r, i) { var y = 402 + i * 68; return part('<rect class="sheet" x="96" y="' + y + '" width="1088" height="58" rx="12"/>' + text(160, y + 37, r[1], B), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + t.num(130, y + 29, r[0], { on: r[3], wait: r[4] }) + w.txt(560, y + 37, r[2], { on: r[3], now: [], wait: L(r[3], r[5]) + 300 }); }).join('') + part(label(0, 499, 'Position bias', null, { right: 1160 }), { on: 4, now: ['4@position'], wait: '@position' });
    s += t.duo(96, 544, 530, 'The same answer wins both times', 'It is really better', { on: 5, now: ['5@wins'], wait: '@same' }, GREEN, 0, { on: 5, wait: '@really' }) + t.duo(654, 544, 530, 'Each answer wins one time', 'Call it a tie', { on: 6, now: ['6@each', '6@tie'], wait: '@each' }, BAD, 0, { on: 6, wait: '@tie' });
    return { s: s, dy: -4, go: t.act(6, [{ id: 'g12s', at: function () { return { x: 640, y: 372, z: -220 }; } }, { id: 'g12f', at: function () { return FL; } }, { id: 'g12j', at: function () { return J; }, m: { 2: function () { return hop(J, L(2, '@judge', 0)); } } },
      { id: 'g12a', at: function (n) { return n > 3 ? P2 : P1; }, m: { 3: function () { return hop(P1, L(3, '@first', 0)); }, 4: function () { return [[0, P1], [w4, P1, v.IO], [w4 + 560, mix(at(-30, -30, 150), {}), v.IO], [w4 + 1200, P2]]; } } },
      { id: 'g12b', at: function (n) { return n > 3 ? P1 : P2; }, m: { 4: function () { return [[0, P2], [w4, P2, v.IO], [w4 + 560, mix(at(-30, 0, -110), {}), v.IO], [w4 + 1200, P1]]; } } }]) };
  };

  // step 13: three questions from top to bottom, and the best choice at the right
  S[13] = function () {
    var s = '', X = 146, W = 474, RX = 752, RW = 432, Y = [126, 296, 466], P = [
      ['Can code check the rule?', 'An amount, a link', 'Yes', 'A check in code', 'Fast, and always the same', 2, 3, '@code', '@check', '@same', GREEN],
      ['Must somebody read the text?', 'And the rule is one sentence', 'Yes', 'A judge', 'Measure it before you trust it', 4, 5, '@read', '@judge', '@measure', GREEN],
      ['Do two people disagree?', 'On the same answer', 'Yes', 'Talk about the rule first', 'No judge can guess it', 6, 7, '@people', '@talk', '@guess', NAVY]];
    s += w.who('Olivia', 640, 420, 2.4, { on: 0, off: 2, now: [] }) + part(label(860, 220, 'A judge for this rule?'), { on: 1, off: 2, now: ['1@judge'], wait: '@judge' });
    P.forEach(function (r, i) {
      var y = Y[i], f = { on: 2, now: [r[5]], wait: 200 + i * 150 }, g = { on: r[6], now: [r[6]], wait: r[8] };
      s += t.num(112, y + 47, i + 1, { on: 2, now: [r[5]], wait: 200 + i * 150 }) + t.duo(X, y, W, r[0], r[1], f, EDGE, 0, { on: 2, wait: 300 + i * 150 });
      s += w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, r[2], { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] })));
      s += t.duo(RX, y, RW, r[3], r[4], g, r[10], {}, { on: r[6], wait: r[9] });
      if (i < 2) { var z = { on: [4, 6][i], now: [], wait: 0 }; s += w.ar('M' + (X + 60) + ',' + (y + 104) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 82, y + 140, ['No', 'No'][i], { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 6 };
  };

  // step 14: two columns. Each rule has its reason under it
  S[14] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112, D = [['Do', '#E3EFE3', [
      ['Grade some answers yourself', 'You test the judge with them', 2, '@grade', '@test'],
      ['One judge for each rule', 'A fail has one meaning', 3, '@rule', '@meaning'],
      ['Read each wrong grade', 'Which rule did it use?', 4, '@read', '@which'],
      ['Measure after each change', 'New model, new numbers', 5, '@measure', '@numbers']]],
      ['Do not', '#F6E9E3', [
      ['Report only one number', 'It can hide a blind judge', 7, '@report', '@hide'],
      ['Let a new judge stop a release', 'You do not know its mistakes', 8, '@stop', '@mistakes'],
      ['Test on the examples', 'It already knows the result', 9, '@test', '@knows']]]];
    D.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 6 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? 6 : 1, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 15: the two gates as solid blocks, and the task
  S[15] = function () {
    var s = '', X = 96, TY = 424, ST = [['a', 'Answer', 'sky', 1, '@answer'], ['c', 'Code check', t.ICE, 1, '@code'], ['j', 'LLM judge', 'violet', 1, '@judge'], ['u', 'Customer', 'mint', 1, '@judge']], xs = function (i) { return X + 112 + i * 288; }, at = function (i) { return { x: xs(i), y: 180, z: 0, rx: -16, ry: -3 }; };
    s += v.scene(v.shade('g15g', 1160, 60, .1) + ST.map(function (b) { return v.solid('g15' + b[0], b[0] === 'j' ? k.signed('judge', b[1], 30) : b[1], 212, 100, b[2], { d: 60, fs: 28, r: 18 }); }).join(''), { on: 0 }, 'g15', [2600, '50% 25%']);
    s += [0, 1, 2].map(function (i) { return w.ar('M' + (xs(i) + 122) + ',184 H' + (xs(i) + 152), [xs(i) + 164, 184], { on: 1, wait: 500 + i * 300 }); }).join('');
    s += t.duo(X, 286, 344, 'Code: the form', 'An amount, a link', { on: 2, now: ['2@form'], wait: '@code' }, EDGE) + t.duo(X + 372, 286, 344, 'Judge: the meaning', 'One rule, and the source', { on: 2, now: ['2@meaning'], wait: '@judge' }, GREEN) + t.duo(X + 744, 286, 344, 'Your labels', 'How good is the judge?', { on: 3, now: ['3@labels'], wait: '@labels' }, NAVY, 0, { on: 3, wait: '@trust' });
    s += part(k.paper(X, TY, 1088, 206, 'Your turn: the first test for your judge', NAVY), KP({ on: 4, now: ['6@list'], wait: 0 }));
    [['Take one rule', 'Code cannot check it', 4, '@rule', '@code'], ['Grade ten real answers', 'By hand', 5, '@grade', '@hand'], ['Write down the reasons', 'Why does each one fail?', 5, '@write', '@why']].forEach(function (q, i) { var x = X + 26 + [0, 320, 690][i]; s += t.num(x + 16, TY + 104, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, TY + 112, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, TY + 152, q[1], { on: q[2], wait: q[4] }, { c: 'k' }); });
    return { s: s, dy: 6, go: t.act(6, [{ id: 'g15g', at: function () { return { x: 640, y: 256, z: -120 }; } }].concat(ST.map(function (b, i) { var q = at(i), m = { 1: function () { return v.drop(q, 100 + i * 300, 620, 120); } }; if (i === 1 || i === 2) m[2] = function () { var a = L(2, i === 1 ? '@code' : '@judge', 0); return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - 18, z: 36 }), v.IO], [a + 640, q]]; }; return { id: 'g15' + b[0], at: function () { return q; }, m: m }; }))) };
  };
})();

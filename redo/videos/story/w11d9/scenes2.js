/* Steps 10 to 17: the twelve rows, the test apart, the curve, new words from a model, the two texts, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.w, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd;
  var red = function (s) { return '<tspan fill="#FFA39A">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, q, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(q)); };

  S[10] = function () {
    var s = '', NP = P(1040, 208), c = function (i, q, q2, bad) { return w.cmd(108, 184 + i * 40, 716, q, q2, bad); };
    s += w.term(96, 106, 740, 262, 'Terminal', { on: 0 }) + c(0, "removed: {… 'pii_left': 12, …}", { on: 1, now: ['1@twelve'], wait: '@count' }) + c(1.3, '…omar81' + red('@example!!com') + '!! thx', { on: 3, now: ['4@address'], wait: '@prints' }) + c(2.3, '…rosa11' + red('@example!!com') + '!! thanks', { on: 3, now: ['4@address'], wait: L(3, '@prints') + 300 }) + c(3.3, '…ana37' + red('@example!!com') + '!! thanks!!', { on: 3, now: ['4@address'], wait: L(3, '@prints') + 600 });
    s += w.ide(96, 390, 1088, 132, 'scrub.py', { on: 5, now: ['5@rule'], wait: 0 }) + w.src(110, 462, 1060, 13, '  EMAIL = re.' + C.f('compile') + '(r' + C.s('"[\\w.+-]+@[\\w-]+\\.[\\w.]+"') + ')', { on: 5, wait: 0 }, 'del') + w.src(110, 498, 1060, 13, '  EMAIL = re.' + C.f('compile') + '(r' + C.s('"[\\w.+-]+@[\\w-]+(?:[.!]+\\w+)+"') + ')', { on: 5, now: [], wait: '@repairs' }, 'add');
    s += v.scene(v.solid('n10', '12', 220, 140, v.KIND.hot, { d: 84, fs: 66, r: 30 }) + v.solid('z10', '0', 220, 140, 'mint', { d: 84, fs: 66, r: 30 }), { on: 0 }, 'c10', CAM) + head(1040, 336, 'Rows with personal data', { on: 1, wait: '@twelve' });
    s += u.duo(96, 544, 700, 'Read what your script throws away', 'It shows the mistakes of the script', { on: 7, now: ['7@read'], wait: '@read' }, '#7FA487') + part(label(1000, 590, '@example!!com is now [EMAIL]'), { on: 6, now: ['6@hidden'], wait: '@hidden' });
    return { s: s, dy: 2, go: each(8, function (n, mv) { put('n10', n >= 1 && n < 6 ? NP : off(NP)); put('z10', n >= 6 ? NP : off(NP)); if (n === 1) v.move('n10', mv, v.drop(NP, Math.max(0, L(1, '@twelve') - 100), 700, 110)); if (n === 4) up(mv, 'n10', NP, L(4, '@marks'), 60); if (n === 6) { var a = L(6, '@zero'); v.move('n10', mv, [[0, NP], [a - 200, NP, v.IN], [a + 160, off(NP, { ry: 60 })]]); v.move('z10', mv, [[0, off(NP, { ry: -80 })], [a + 100, off(NP, { ry: -80 })], [a + 220, Object.assign({}, NP, { ry: -70 }), v.OUT], [a + 800, NP]]); } }) };
  };

  // step 11: two boxes. The row that is close to a test message goes out, and one customer stays on one side
  S[11] = function () {
    var s = '', h = '', G1 = P(372, 306), G2 = P(962, 306), CO = ['sky', 'mint', 'violet', 'sand'], TR = [], TE = [];
    N(12).forEach(function (i) { TR.push(v.on(G1, { x: -165 + (i % 4) * 110, y: -84 + Math.floor(i / 4) * 84, z: -14 })); }); N(6).forEach(function (i) { TE.push(v.on(G2, { x: -100 + (i % 3) * 100, y: -46 + Math.floor(i / 3) * 90, z: -14 })); });
    var cT = [0, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1], cE = [2, 2, 3, 3, 2, 3], NR = P(700, 200, { z: 60 }), FALL = P(690, 566, { rz: -10, z: 60 }), START = TR[3];
    h += v.glass('g11', 480, 284, '', { d: 90, r: 34, e: 9 }) + v.glass('e11', 340, 224, '', { d: 90, r: 34, e: 9 }) + TR.map(function (p, i) { return v.solid('r11x' + i, '', 92, 64, i === 3 ? 'slate' : CO[cT[i]], { d: 40, r: 14 }); }).join('') + v.solid('x11', '', 92, 64, v.KIND.hot, { d: 40, r: 14 }) + TE.map(function (p, i) { return v.solid('t11x' + i, '', 84, 64, CO[cE[i]], { d: 40, r: 14 }); }).join('');
    s += head(372, 140, 'Training', { on: 0 }) + head(962, 160, 'Test', { on: 0 }) + v.scene(h, { on: 0 }, 'c11', CAM) + part(label(962, 468, 'Seen before: a false good score'), { on: 2, off: 3, now: ['2@nothing'], wait: '@saw' }) + part(label(700, 624, 'Too close to the test'), { on: 3, now: ['3@close'], wait: '@removes' });
    s += part(label(372, 498, '419 rows'), { on: 4, now: ['4@eighty'], wait: '@eighty' }) + part(label(962, 468, '107 rows'), { on: 4, now: ['4@tests'], wait: '@others' }) + u.duo(96, 540, 440, 'One color, one customer', 'Always on one side', { on: 5, now: ['5@customer'], wait: '@customer' }, '#8FAFE3') + u.duo(860, 540, 324, 'Copies go out first', 'Then comes the split', { on: 6, now: ['6@copies'], wait: '@copies' }, '#7FA487');
    return { s: s, dy: 0, go: each(7, function (n, mv) {
      put('g11', G1); put('e11', G2); TR.forEach(function (p, i) { put('r11x' + i, i === 3 && n >= 3 ? off(p) : p); if (n === 5 && i !== 3) up(mv, 'r11x' + i, p, L(5, '@customer') + cT[i] * 500, 50); }); TE.forEach(function (p, i) { put('t11x' + i, p); if (n === 1) up(mv, 't11x' + i, p, L(1, '@messages') + i * 90, 50); if (n === 5) up(mv, 't11x' + i, p, L(5, '@side') + (cE[i] - 2) * 300, 50); });
      put('x11', n >= 3 ? FALL : off(START)); if (n === 3 && mv) { var a = L(3, '@removes'), way = [[0, START], [a, START, v.IO], [a + 420, Object.assign({}, START, { z: 110, y: START.y - 30 }), v.IO], [a + 900, NR, v.IN], [a + 1500, FALL]]; v.move('r11x3', true, way); v.tint('r11x3', 'x11', way, a + 60, 300); }
      if (n === 6) [0, 1].forEach(function (i) { up(mv, i ? 'e11' : 'g11', i ? G2 : G1, L(6, '@split') + i * 200, 30); });
    }) };
  };

  // step 12: the real curve, and the messages with new words
  S[12] = function () {
    var s = '', base = 540, Z = 3.3, A = b.NEW[0], pc = Math.round(A / 36 * 100), D = [['a12', '96%', 96, 'sky', 636, '104 rows', 4, '@ninety'], ['b12', '100%', 100, 'sky', 772, '209 rows', 4, '@hundred'], ['d12', '100%', 100, 'sky', 908, '419 rows', 4, '@again'], ['n12', pc + '%', pc, v.KIND.hot, 1098, 'New words', 6, '@right']], CP = function (c) { return P(c[4], base - c[2] * Z / 2); };
    s += w.who('Olivia', 180, 330, 2, { on: 0, now: ['1@olivia', '6@she'] }) + u.duo(290, 130, 240, 'Training', '419 rows', { on: 1, now: ['1@four'], wait: '@four' }, NAVY) + u.duo(290, 240, 240, '1/4, 1/2, all', 'Three trainings', { on: 2, now: ['2@quarter'], wait: '@quarter' }, NAVY);
    s += head(772, 132, 'Score on the own test', { on: 3, wait: '@curve' }) + head(1098, 132, 'New messages', { on: 6, wait: '@writes' }) + part('<path d="M560,' + (base + 2) + ' H1190" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 0 })) + v.scene(D.map(function (c) { return v.solid(c[0], c[1], 112, c[2] * Z, c[3], { d: 66, fs: 32, r: 18 }); }).join(''), { on: 0 }, 'c12', CAM) + D.map(function (c, i) { return head(c[4], base + 42, c[5], { on: i === 3 ? 6 : 2, wait: i === 3 ? '@words' : ['@quarter', '@half', '@all'][i] }); }).join('') + w.txt(1098, 616, A + ' of 36 right', { on: 6, now: [], wait: '@right' }, { a: 'middle', s: 'font-weight:700;fill:#8E4636' });
    s += part('<path class="wire" pathLength="1" d="M636,470 C730,440 850,350 908,236" fill="none" stroke="#5C8A67" stroke-width="4" stroke-linecap="round"/>', { on: 3, off: 4, cls: 'draw keep', wait: '@still' }) + part(label(772, 200, 'It still climbs: more rows can help'), { on: 3, off: 4, now: ['3@more'], wait: '@climbs' });
    s += u.duo(96, 414, 434, '“Turn off autopay for gas.”', 'The test, as in the training', { on: 5, now: ['5@same'], wait: '@same' }, '#8FAFE3') + u.duo(96, 524, 434, '“I paid on time and you still …”', 'New words, written by hand', { on: 6, now: ['6@new'], wait: '@new' }, RED) + part(label(772, 624, 'Flat: more of the same does not help'), { on: 5, now: ['5@flat', '7@kind'], wait: '@flat' });
    return { s: s, dy: 2, go: each(8, function (n, mv) { D.forEach(function (c) { put(c[0], n >= c[6] ? CP(c) : off(CP(c))); if (n === c[6]) v.move(c[0], mv, v.drop(CP(c), Math.max(150, Math.max(0, L(n, c[7]) - 200)), 600, 44)); }); if (n === 7) [0, 1, 2].forEach(function (i) { up(mv, D[i][0], CP(D[i]), L(7, '@kind') + i * 130, 50); }); }) };
  };

  // step 13: a model writes rows, a person drops the bad ones, and the score of three files
  S[13] = function () {
    var s = '', base = 540, Z = 5.4, F = [['a13', b.NEW[0], 'slate', 850, '419 rows', 5, '@fifteen'], ['o13', b.NEW[1], 'slate', 984, '+ 98 old', 6, '@fifteen'], ['b13', b.NEW[2], 'mint', 1118, '+ 98 new', 5, '@eighteen']], CP = function (c) { return P(c[3], base - c[1] / 36 * 100 * Z / 2); }, ML = P(226, 200), Q = [['“Is money transferred yet?”', 'payment_status', 'sky'], ['“Halt this transfer.”', 'cancel_payment', 'mint'], ['“STOP THE BILL …”', 'schedule_payment', 'white']], QP = function (i) { return P(570, 152 + i * 96); };
    s += v.scene(v.solid('m13', '<span style="display:flex;flex-direction:column;align-items:center;gap:6px"><svg width="44" height="44" viewBox="-12 -12 24 24" style="overflow:visible">' + k.known('llm', 0, 0, 24) + '</svg><span>Language model</span></span>', 270, 130, 'violet', { d: 84, fs: 31, r: 28 }) + Q.map(function (r, i) { return v.solid('q13' + i, r[0], 330, 76, i === 2 ? 'sand' : r[2], { d: 46, fs: 24, r: 18, sub: r[1] }); }).join('') + v.solid('src13', 'Real messages', 300, 130, 'mint', { d: 84, fs: 33, r: 28, sub: 'The best source' }) + v.solid('x13', Q[2][0], 330, 76, v.KIND.hot, { d: 46, fs: 24, r: 18, sub: Q[2][1] }) + F.map(function (c) { return v.solid(c[0], c[1], 112, c[1] / 36 * 100 * Z, c[2], { d: 66, fs: 46, r: 20 }); }).join(''), { on: 0 }, 'c13', CAM);
    s += part(label(640, 340, 'But they need time'), { on: 1, off: 2, now: ['1@time'], wait: '@need' }) + u.duo(96, 430, 300, '149 rows', 'Written by the model', { on: 3, now: ['3@write'], wait: '@write' }, '#BBA7DB') + w.ar('M408,477 H428', [442, 477], { on: 4, wait: '@drops' }) + u.duo(456, 430, 288, '98 rows', '51 are bad, and go out', { on: 4, now: ['4@drops'], wait: '@drops' }, '#7FA487') + u.duo(96, 540, 648, 'Mark each row of a model', '"source": "synthetic"', { on: 7, now: ['7@real'], wait: '@real' }, '#CDB88E');
    s += head(984, 142, 'Right, of 36 new messages', { on: 5, wait: 0 }) + part('<path d="M780,' + (base + 2) + ' H1190" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 5, wait: 0 })) + F.map(function (c, i) { return head(c[3], base + 42, c[4], { on: c[5], wait: c[6] }); }).join('') + part(label(984, 624, 'A small step, perhaps luck'), { on: 7, now: ['7@little'], wait: '@little' });
    return { s: s, dy: 2, go: each(8, function (n, mv) { var RM = P(640, 226); put('src13', n === 1 ? RM : off(RM)); if (n === 1) v.move('src13', mv, v.drop(RM, L(1, '@real') - 300, 660, 110)); if (n === 2) v.move('src13', mv, [[0, RM, v.IN], [400, off(RM)]]); put('m13', n >= 2 ? ML : off(ML)); if (n === 2) v.move('m13', mv, v.drop(ML, Math.max(100, L(2, '@model') - 300), 660, 100)); var FL = P(570, 356, { rz: 0 }); put('x13', n >= 4 ? FL : off(FL)); Q.forEach(function (r, i) { var hid = i === 2 && n >= 4; put('q13' + i, n >= 2 && !hid ? QP(i) : off(QP(i))); if (n === 2) { var a = Math.max(140, L(2, ['@angry', '@short', '@polite'][i]) - 100), st = off(ML, { s: .6, z: 60 }); v.move('q13' + i, mv, [[0, st], [a, st], [a + 140, Object.assign({}, ML, { s: .6, z: 60 }), v.IO], [a + 800, QP(i)]]); } if (n === 3) up(mv, 'q13' + i, QP(i), L(3, '@reads') + i * 200, 50); });
      if (n === 4 && mv) { var c = L(4, '@label'), way = [[0, QP(2)], [c, QP(2), v.IO], [c + 300, Object.assign({}, QP(2), { z: 70 }), v.IO], [c + 900, FL]]; v.move('q132', true, way); v.tint('q132', 'x13', way, c, 320); }
      F.forEach(function (c, i) { put(c[0], n >= c[5] ? CP(c) : off(CP(c))); if (n === c[5]) v.move(c[0], mv, v.drop(CP(c), Math.max(150, L(n, c[6]) - 300), 700, 110)); }); }) };
  };

  S[14] = function () {
    var s = '', X = [96, 656], W = 528, YP = P(640, 562);
    [['Terms of the large model', NAVY, 2, '@terms', [['A competing model: often not allowed', 3, '@competes'], ['Not clear? Ask your legal team', 4, '@legal']]], ['License of the small model', '#5E9698', 5, '@license', [['May you use it in a product?', 5, '@may'], ['May you change it?', 5, '@do']]]].forEach(function (r, i) {
      s += w.paper(X[i], 214, W, 254, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }) + r[4].map(function (q, j) { return part('<rect class="hl" x="' + (X[i] + 12) + '" y="' + (298 + j * 66) + '" width="' + (W - 24) + '" height="52" rx="10"/>' + text(X[i] + 26, 332 + j * 66, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); }).join('') + w.ok(X[i] + W - 34, 246, { on: 6, wait: L(6, '@both') + i * 250 });
    });
    s += v.scene(v.solid('d14', k.signed('llm', 'Large model', 28).replace('display:inline-flex;', 'display:inline-flex;vertical-align:middle;'), 230, 78, 'violet', { d: 54, fs: 28, r: 20 }) + v.solid('l14', '<span style="display:inline-flex;vertical-align:middle;align-items:center;min-height:28px">late_fee</span>', 170, 66, 'sand', { d: 46, fs: 26, r: 17 }) + v.solid('sm14', k.signed('llm', 'Small model', 28).replace('display:inline-flex;', 'display:inline-flex;vertical-align:middle;'), 230, 78, 'mint', { d: 54, fs: 28, r: 20 }) + v.solid('y14', 'Two times yes', 330, 86, 'blue', { d: 64, fs: 31, r: 24 }), { on: 0 }, 'c14', CAM) + w.ar('M456,148 H504', [518, 148], { on: 1, wait: '@label' }) + w.ar('M722,148 H774', [788, 148], { on: 1, wait: '@distillation' });
    s += part(label(0, 148, 'Distillation', null, { left: 1054 }), { on: 1, now: ['1@distillation'], wait: '@distillation' });
    var Dp = P(324, 148), Lp = P(616, 148), Sp = P(918, 148);
    return { s: s, dy: 6, go: each(7, function (n, mv) { [['d14', Dp, '@large'], ['l14', Lp, '@label'], ['sm14', Sp, '@distillation']].forEach(function (q) { put(q[0], n >= 1 ? q[1] : off(q[1])); if (n === 1) v.move(q[0], mv, v.drop(q[1], Math.max(0, L(1, q[2]) - 100), 620, 80)); }); put('y14', n >= 6 ? YP : off(YP)); if (n === 6) v.move('y14', mv, v.drop(YP, Math.max(0, L(6, '@yes') - 100), 680, 90)); }) };
  };

  S[15] = function () {
    return { s: u.when([
      ['50 examples change nothing?', 'Good ones', 'Yes', 'Look at the task', 'And at the prompt', 2, '@good', 2, '@look', '@prompt', NAVY],
      ['The curve still climbs?', 'From half to all rows', 'Yes', 'Collect more rows', 'Of the same kind', 3, '@climb', 3, '@collect', '@same', GREEN],
      ['Flat, but new ones wrong?', 'As with our 36 messages', 'Yes', 'Find new words', 'Or better labels', 4, '@wrong', 4, '@need', '@labels', GREEN]
    ]) + u.duo(146, 506, 1038, 'How many examples do you need?', 'Start small', { on: 1, off: 5, now: ['1@small'], wait: 200 }, '#8DA3C4') + u.duo(146, 506, 1038, 'Does a prompt already do the job?', 'Then you need no training', { on: 5, now: ['5@prompt'], wait: '@prompt' }, '#8FA3C2', 0, { on: 5, wait: '@no' }), dy: 4 };
  };

  S[16] = function () {
    return { s: u.dos([
      ['Read fifty rows yourself', 'Before you write code', 1, '@read', '@before'],
      ['Hide personal data first', 'No later file has it', 2, '@hide', '@first'],
      ['Remove the copies', 'Then split', 3, '@remove', '@split'],
      ['Test with new words', 'Not only with the old kind', 4, '@test', '@words']], [
      ['Count only the rows', 'Count different sentences', 5, '@rows', '@different'],
      ['Train on unclear labels', 'First, people must agree', 6, '@train', '@agree'],
      ['Throw rows away blindly', 'Look at them first', 7, '@throw', '@look']]), dy: 4 };
  };

  S[17] = function () {
    var s = '', TY = 420, V = [124, 520, 860], BL = [['e17', 'Export', b.PALE, 170, 170, '1,200 rows'], ['h17', 'Hide', 'sky', 402, 170, 'Personal data'], ['k17', 'Copies', 'sand', 634, 170, 'Out'], ['l17', 'Labels', 'violet', 866, 170, 'People agree'], ['t17', 'Train', 'mint', 1096, 170, '419 rows']], BP = BL.map(function (q) { return P(q[3], 210); });
    s += v.scene(BL.map(function (q) { return v.solid(q[0], q[1], q[4], 104, q[2], { d: 68, fs: 29, r: 24, sub: q[5] }); }).join(''), { on: 0 }, 'c17', CAM) + [286, 518, 750, 980].map(function (x, i) { return w.ar('M' + (x - 18) + ',210 H' + (x - 2), [x + 10, 210], { on: i < 1 ? 2 : 3, wait: [L(2, '@goes'), L(3, '@copies'), L(3, '@labels'), L(3, '@apart')][i] }); }).join('');
    s += part(label(980, 320, 'The test stays apart'), { on: 3, now: ['3@test'], wait: '@test' }) + part(label(500, 320, 'The curve: more rows, or other rows?'), { on: 4, now: ['4@curve'], wait: '@curve' }) + part(k.paper(96, TY - 30, 1088, 230, 'Your turn: your own data', NAVY), KP({ on: 5, now: [], wait: 0 })) + part(label(0, 414, 'Read the 12 rows that go out', null, { left: 838 }), { on: 6, now: ['6@twelve'], wait: '@read' });
    [['Data', 'Lab: ft_data', 'Yours', 5, 7, '@own'], ['Rows', '192', '?', 5, 7, '@many'], ['Different sentences', '24', '?', 5, 7, '@different']].forEach(function (r, i) { s += w.txt(V[i], TY + 72, r[0], { on: r[3], wait: L(5, '@turn') + i * 160 }, { c: 'k' }) + w.txt(V[i], TY + 116, r[1], { on: r[3], wait: L(5, '@turn') + 300 + i * 160 }) + w.txt(V[i], TY + 160, r[2], { on: r[4], wait: r[5] }, i ? { c: 'badt', s: w.bold } : B); });
    return { s: s, dy: 4, go: each(8, function (n, mv) { BP.forEach(function (p, i) { put(BL[i][0], p); if (n === 1) v.move(BL[i][0], mv, v.drop(p, 100 + i * 180, 620, 100)); }); if (n === 2) { up(mv, 'e17', BP[0], L(2, '@messages'), 60); up(mv, 'h17', BP[1], L(2, '@goes'), 60); } if (n === 3) { up(mv, 'k17', BP[2], L(3, '@copies'), 60); up(mv, 'l17', BP[3], L(3, '@labels'), 60); } if (n === 4) up(mv, 't17', BP[4], L(4, '@rows'), 60); }) };
  };
})();

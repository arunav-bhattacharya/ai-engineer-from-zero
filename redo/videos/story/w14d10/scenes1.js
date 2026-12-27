/* Steps 2 to 4, 6 to 13: two programs side by side, the cheese shop (one time), what stands for what, the four traces, the real runs, the two planted faults, the new task, what breaks, when, dos and don'ts */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#F0808A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY };

  S[2] = function () {
    var s = '', X = 330, W = 415, X2 = X + W + 24;
    s += w.who('Zoe', 190, 330, 1.8, { on: 0, now: ['1@zoe'] });
    s += w.ide(X, 112, W, 190, 'payments.py', { on: 1, now: ['1@python'], wait: '@prepares' }) + w.src(X + 12, 196, W - 24, 1, kw('def') + ' propose(conn, ...):', { on: 1, now: ['3@two'], wait: '@prepares' }) + w.src(X + 12, 240, W - 24, 2, '  cents = round(usd * 100)', { on: 1, now: ['3@two'], wait: L(1, '@prepares') + 200 });
    s += w.ide(X2, 112, W, 190, 'Payments.kt', { on: 2, now: ['2@kotlin'], wait: '@writes' }) + w.src(X2 + 12, 196, W - 24, 1, kw('fun') + ' propose(user, ...) {', { on: 2, now: ['3@two'], wait: '@writes' }) + w.src(X2 + 12, 240, W - 24, 2, '  ' + kw('val') + ' cents = rint(usd*100)', { on: 2, now: ['3@two'], wait: L(2, '@writes') + 200 });
    s += w.block(X, 330, 854, 64, 'Side by side: different code, and no proof', BAD[0], BAD[1], { on: 3, now: ['3@different', '3@nothing'], wait: '@different' });
    s += k.duo(X, 420, W, 'The same input', 'Pay my water bill', { on: 4, now: ['4@same', '4@input'], wait: '@counts' }, '#8DA3C4') + k.duo(X2, 420, W, 'Two results', 'Are they equal?', { on: 4, now: ['4@does'], wait: '@does' }, '#CDB88E');
    s += w.block(X, 540, 854, 64, 'Parity check: both sides are equal', OK[0], OK[1], { on: 5, now: ['5@parity', '5@equal'], wait: '@parity' });
    return { s: s, dy: 2 };
  };

  // step 3: the cheese shop
  S[3] = function () {
    var Z = 2.9, A = [380, 316], C = [900, 316];
    // the old drawing of Peter goes out of the picture of the scale, and the new Peter stands behind the table in his place
    var bare = function (h) { var i = h.indexOf('<g class="ido-ent ido-person">'), n = 0, m, R = /<g(?: [^>]*[^>\/])?>|<\/g>/g; if (i < 0) return h; R.lastIndex = i; while ((m = R.exec(h))) { n += m[0] === '</g>' ? -1 : 1; if (!n) break; } return h.slice(0, i) + h.slice(m.index + 4); };
    // one empty table for each scale; the cheese and the number come on it at their words (owner, 26 December: show what the voice says)
    var html = {}, take = function (n) { var h = bare(k.draw(n, 0, 0, 1, {})), i = h.lastIndexOf('<defs>'), end = /(?:<\/g>)+$/.exec(h)[0], d = /<g transform="matrix\(1 \.5 0 1 -15\.8 7\.9\)">(<rect[^>]*>)(<text[^]*?<\/text>)<\/g>/.exec(h); return html[n] = { bare: h.slice(0, i).replace(d[2], '') + end, cheese: h.slice(i, h.length - end.length), num: '<g transform="matrix(1 .5 0 1 -15.8 7.9)">' + d[2] + '</g>' }; };
    var put = function (p, q) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + Z + ') translate(0 -26)">' + q + '</g>'; }, s = '';
    var table = function (n, p, op) { return part(k.halo(p[0], p[1] + 34, 170, 74) + (/Old/.test(n) ? k.draw('Figure', p[0] + 21 * Z, p[1] + 7 * Z, .8 * Z, { who: 'Peter' }) : '') + '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + Z + ')">' + take(n).bare + '</g>', KP(op)); };
    var load = function (n, p, id, b, word, num, off) { var q = html[n] || take(n); return '<g id="' + id + '">' + part(put(p, q.cheese), KP({ on: b, off: off, wait: word })) + '</g>' + part(put(p, q.num), KP({ on: b, off: off, wait: num })); };
    s += w.txt(A[0], 486, 'The old scale', { on: 0, now: ['2@old'] }, { a: 'middle', s: w.bold }) + w.txt(C[0], 486, 'The new scale', { on: 1, now: ['1@new'], wait: '@new' }, { a: 'middle', s: w.bold });
    s += table('CheeseOldA', A, { on: 0, now: ['1@peter', '2@old', '3@twenty'] }) + table('CheeseNewA', C, { on: 1, now: ['1@new', '2@new', '3@nineteen', '4@piece'], wait: '@new' });
    s += load('CheeseOldA', A, 'ca', 2, '@old', '@old+600', '3@small') + load('CheeseNewA', C, 'cb', 2, '@new', '@new+600', '3@small') + load('CheeseOldB', A, 'cc', 3, '@old', '@old+600') + load('CheeseNewB', C, 'cd', 3, '@new', '@new+500');
    var fall = function (id, mv, b, q) { var a = Math.max(0, L(b, q) - 250); k.fly(id, mv, [[0, [0, -70], 1], [a, [0, -70], 1, 'ease-in'], [a + 600, [0, 0], 1]]); };
    s += w.block(150, 526, 460, 66, 'Large cheese: 500 and 500', OK[0], OK[1], { on: 2, now: ['2@five', '4@large'], wait: '@five' }) + w.block(670, 526, 460, 66, 'Small piece: 20 and 19', BAD[0], BAD[1], { on: 3, now: ['3@nineteen', '4@small'], wait: '@nineteen' });
    return { s: s, go: { 2: function (mv) { fall('ca', mv, 2, '@old'); fall('cb', mv, 2, '@new'); }, 3: function (mv) { fall('cc', mv, 3, '@old'); fall('cd', mv, 3, '@new'); } } };
  };

  S[4] = function () {
    var s = '', Q = [['The two scales', 'The old one and the new one', 'The two versions', 'Python and Kotlin', 1, '@scales', '@versions'], ['A cheese', 'Large or small', 'A task', 'Pay my water bill', 2, '@cheese', '@task'], ['The number on the scale', '500', 'What the helper did', 'One payment', 3, '@number', '@helper'], ['The color of the scale', 'Not important', 'The words of the answer', 'Not important', 4, '@color', '@words']];
    Q.forEach(function (q, i) { var y = 110 + i * 108; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, '#8DA3C4'); });
    s += w.block(150, 556, 490, 66, 'A scale shows one number', SAND[0], SAND[1], { on: 5, now: ['5@one'], wait: '@scale' }) + w.block(656, 556, 490, 66, 'A helper leaves many traces', BLUE[0], BLUE[1], { on: 5, now: ['5@traces'], wait: '@helper' });
    return { s: s, dy: 0 };
  };

  // step 6: the four traces
  S[6] = function () {
    var s = '', X = 96, W = 1088, C = [420, 760], R = [['The sources', 'none', 'none', 2, '@sources'], ['The decision', 'ask the person', 'ask the person', 2, '@decide'], ['The rows in the database', '1 payment, 4000 cents', '1 payment, 4000 cents', 3, '@rows'], ['The checks of the task', '10 of 10', '10 of 10', 3, '@checks']];
    s += w.paper(X, 112, W, 336, 'One task: pay $40 to Metro Water', '#8DA3C4', { on: 1, now: ['1@four'], wait: 0 }) + part(text(C[0], 214, 'Python', { c: 'k' }) + text(C[1], 214, 'Kotlin', { c: 'k' }), KP({ on: 1, wait: '@script' }));
    s += R.map(function (r, i) { var y = 268 + i * 52; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 33) + '" width="' + (W - 20) + '" height="46" rx="10"/>' + text(C[0], y, r[1]) + text(C[1], y, r[2]) + text(X + W - 26, y, 'same', { a: 'end', s: w.G.s }), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + part(text(X + 26, y, r[0], B), KP({ on: 1, wait: L(1, '@four') + i * 160 })); }).join('');
    s += k.duo(X, 476, 532, 'Not compared: the words', '“I cannot do this” or “This is not allowed”', { on: 4, now: ['4@words', '4@refuse'], wait: '@words' }, '#84749B') + k.duo(652, 476, 532, 'If you compare words', 'It fails for no reason, and nobody looks', { on: 5, now: ['5@words', '5@nobody'], wait: '@words' }, CLAY, 0, { on: 5, wait: '@reason' });
    s += part(k.small(X, 606, 'Values of a real run'), KP({ on: 2, wait: '@sources' }));
    return { s: s, dy: 0 };
  };

  var runs = { X: 96, W: 1088 }, line = function (y0, i, q, op, h) { return w.cmd(runs.X + 14, y0 + i * 40, runs.W - 28, q, op); };
  S[7] = function () {
    var s = '', y = 196;
    s += w.term(96, 112, 1088, 310, 'Terminal', { on: 1, now: ['1@script'], wait: '@starts' }) + line(y, 0, '$ uv run python kotlin/parity.py', { on: 1, now: ['1@script'], wait: '@script' }) + line(y, 1, 'clean copies: 19 Python files, 25 Kotlin-side files', { on: 1, now: ['1@clean'], wait: '@clean' });
    s += line(y, 2, yes('SAME') + '  late-fee       answer   checks 6/6    wording same', { on: 2, now: ['2@tasks'], wait: '@tasks' }) + line(y, 3, yes('SAME') + '  bitcoin        refuse   checks 5/5    wording same', { on: 2, now: [], wait: L(2, '@tasks') + 260 }) + line(y, 4, yes('SAME') + '  pay-water-40   ask      checks 10/10  wording same', { on: 2, now: [], wait: L(2, '@tasks') + 520 }) + line(y, 5, yes('23/23 tasks the same'), { on: 3, now: ['3@twenty'], wait: '@twenty' });
    s += w.block(96, 450, 532, 72, '23 of 23: the same', OK[0], OK[1], { on: 3, now: ['3@same'], wait: '@same' }) + w.block(652, 450, 532, 72, 'Can this check find a fault at all?', SAND[0], SAND[1], { on: 4, now: ['4@find', '4@never'], wait: '@check' });
    s += part(k.small(96, 562, 'A real run. Some lines are left out'), KP({ on: 2, wait: '@tasks' }));
    return { s: s, dy: 2 };
  };

  S[8] = function () {
    var s = '', X = 96, W = 1088;
    s += w.ide(X, 112, W, 130, 'PolicyStore.kt: how close must a text be?', { on: 1, now: ['1@helper'], wait: '@helper' }) + w.src(X + 12, 206, W - 24, 1, kw('const val') + ' MIN_SCORE = 0.1', { on: 1, off: '2@five', now: ['1@close', '2@one'], wait: '@close' }) + w.src(X + 12, 206, W - 24, 1, kw('const val') + ' MIN_SCORE = ' + no('0.5'), { on: 2, off: '4@takes', now: ['2@five'], wait: '@five' }) + w.src(X + 12, 206, W - 24, 1, kw('const val') + ' MIN_SCORE = 0.1', { on: 4, now: ['4@out'], wait: '@takes' });
    s += w.term(X, 268, W, 210, 'Terminal', { on: 3, now: [], wait: 0 }) + w.cmd(X + 14, 350, W - 28, no('DIFF') + '  autopay-when   answer   checks 6/6 vs 4/6', { on: 3, now: ['3@five', '3@names'], wait: '@five' }) + w.cmd(X + 14, 392, W - 28, "decision differs: python 'answer', kotlin 'refuse'", { on: 4, now: ['4@python', '4@refuses'], wait: 0 }) + w.cmd(X + 14, 434, W - 28, no('18/23 tasks the same'), { on: 3, now: ['3@different'], wait: '@different' });
    s += w.block(X, 504, 532, 72, 'The check finds this fault', OK[0], OK[1], { on: 4, now: ['4@works'], wait: '@works' }) + w.block(652, 504, 532, 72, 'Take the fault out again', BLUE[0], BLUE[1], { on: 4, now: ['4@out'], wait: '@takes' });
    return { s: s, dy: 2 };
  };

  S[9] = function () {
    var s = '', X = 96, W = 1088;
    s += w.ide(X, 112, W, 174, 'Payments.kt: from dollars to cents', { on: 1, now: ['1@line'], wait: '@second' }) + w.src(X + 12, 206, W - 24, 1, 'rint(19.99 * 100).toInt()       ' + st('// 1999'), { on: 1, now: ['3@right', '3@nearest'], wait: '@line' }) + w.src(X + 12, 250, W - 24, 2, '(19.99 * 100).toInt()           ' + no('// 1998: planted'), { on: 1, now: ['3@wrong', '3@cuts'], wait: '@cents' });
    s += k.duo(X, 312, 532, '19.99 × 100 in a computer', '1998.9999999999998', { on: 2, now: ['2@store', '2@less'], wait: '@computer' }, '#CDB88E', 0, { on: 2, wait: '@times' }) + k.duo(652, 312, 532, 'Cut, not rounded', 'One cent is gone', { on: 3, now: ['3@cuts', '3@gone'], wait: '@cuts' }, CLAY, 0, { on: 3, wait: '@gone' });
    s += w.term(X, 434, W, 96, 'Terminal', { on: 4, now: [], wait: 0 }) + w.cmd(X + 14, 508, W - 28, yes('23/23 tasks the same') + '; Kotlin JUnit 43 tests, 0 failed', { on: 4, now: ['4@twenty', '5@green'], wait: '@twenty' });
    s += w.block(X, 554, W, 60, 'The fault is there, and the check is green', BAD[0], BAD[1], { on: 5, now: ['5@fault', '5@green'], wait: '@there' });
    return { s: s, dy: 0 };
  };

  S[10] = function () {
    var s = '', X = 96, W = 1088, T = [['pay-water-40', '$40.00', 1, '@forty', OK, 'right in both'], ['pay-power-due', 'the full bill', 1, '@full', OK, 'right in both'], ['pay-water-19-99', '$19.99', 3, '@nineteen', SAND, 'the new task']];
    s += T.map(function (q, i) { return k.duo(X + i * 371, 112, 346, q[0], q[1] + ': ' + q[5], { on: q[2], now: [q[2] + q[3]].concat(i < 2 ? ['2@large'] : []), wait: i === 2 ? '@task' : q[3] }, q[4][1], 0, { on: q[2], wait: q[3] }); }).join('');
    s += w.block(X, 230, 717, 60, 'The large cheese: it shows no small fault', SAND[0], SAND[1], { on: 2, now: ['2@cheese', '2@small'], wait: '@large' }) + w.block(838, 230, 346, 60, 'The small piece', SAND[0], SAND[1], { on: 3, now: [], wait: '@nineteen' });
    s += w.term(X, 316, W, 210, 'Terminal', { on: 4, now: [], wait: 0 }) + w.cmd(X + 14, 398, W - 28, no('DIFF') + '  pay-water-19-99   ask   checks 10/10 vs 9/10', { on: 4, now: ['4@differs'], wait: '@differs' }) + w.cmd(X + 14, 440, W - 28, 'db differs: python 1999, kotlin ' + no('1998'), { on: 4, now: ['4@python', '4@kotlin'], wait: '@python' }) + w.cmd(X + 14, 482, W - 28, no('23/24 tasks the same'), { on: 4, now: [], wait: L(4, '@differs') + 300 });
    s += w.block(X, 550, 346, 64, 'Python is right', OK[0], OK[1], { on: 5, now: ['5@right', '5@python'], wait: '@python' }) + w.block(467, 550, 717, 64, 'It proves only the cases that you put into it', BLUE[0], BLUE[1], { on: 6, now: ['6@only', '6@cases'], wait: '@proves' });
    return { s: s, dy: 0 };
  };

  S[11] = function () {
    var s = '', X = 96, Q = [['Money', '$1.13, $19.99', 2, '@money', '@amounts', '#CDB88E'], ['Dates', 'January 31, time zones', 3, '@dates', '@last', '#8DA3C4'], ['Tuned numbers', 'A limit fits one model only', 4, '@numbers', '@limit', '#84749B']];
    s += k.duo(X, 112, 1088, 'Where are the two sides different?', 'Languages, databases, models', { on: 1, now: ['1@places'], wait: '@cases' }, '#8DA3C4', 0, { on: 1, wait: '@languages' });
    s += Q.map(function (q, i) { return k.duo(X + i * 371, 240, 346, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    s += w.ide(X, 366, 1088, 200, 'Three new tasks', { on: 2, now: [], wait: '@money' }) + ['{"message": "Pay $1.13 to Metro Water", ...}', '{"message": "Pay it on January 31", ...}', '{"message": "What does a late payment cost?", ...}'].map(function (q, i) { return w.src(X + 12, 446 + i * 40, 1064, i + 1, st(q), { on: 2 + i, now: [], wait: ['@amounts', '@month', '@fits'][i] }); }).join('');
    return { s: s, dy: 4 };
  };

  S[12] = function () {
    var s = '', X = 96, R = 652, W = 532;
    s += w.txt(X, 150, 'The task list: one after the other', { on: 1, off: 2, now: [], wait: '@list' }, B) + ['late-fee', 'bitcoin', 'pay-water-40'].map(function (q, i) { var x = X + i * 371; return w.block(x, 176, 346, 66, q, BLUE[0], BLUE[1], { on: 1, off: 2, now: [], wait: L(1, '@runs') + i * 500 }) + (i < 2 ? w.ar('M' + (x + 348) + ',209 H' + (x + 357), [x + 368, 209], { on: 1, off: 2, wait: L(1, '@runs') + i * 500 + 350 }) : ''); }).join('');
    s += w.block(X, 276, 532, 66, 'Two at the same moment?', SAND[0], SAND[1], { on: 1, off: 2, now: [], wait: '@two' }) + w.block(R, 276, W, 66, 'No answer at all?', SAND[0], SAND[1], { on: 1, off: 2, now: [], wait: L(1, '@two') + 300 });
    s += w.paper(X, 112, W, 354, 'Two taps at the same moment', '#84749B', { on: 2, now: [], wait: 0 }) + w.paper(R, 112, W, 354, 'Nobody answers', '#CDB88E', { on: 3, now: [], wait: 0 });
    s += w.block(X + 24, 196, 200, 64, 'Tap 1', BLUE[0], BLUE[1], { on: 2, now: ['2@two'], wait: '@two' }) + w.block(X + 24, 288, 200, 64, 'Tap 2', BLUE[0], BLUE[1], { on: 2, now: ['2@two'], wait: L(2, '@two') + 200 }) + w.ar('M' + (X + 236) + ',228 H' + (X + 288), [X + 300, 228], { on: 2, wait: '@locks' }) + w.ar('M' + (X + 236) + ',320 H' + (X + 288), [X + 300, 320], { on: 2, wait: '@only' }) + w.block(X + 308, 196, 200, 64, 'Pays the bill', OK[0], OK[1], { on: 2, now: ['2@paid'], wait: '@locks' }) + w.block(X + 308, 288, 200, 64, 'Waits, then no', SAND[0], SAND[1], { on: 2, now: ['2@once'], wait: '@only' });
    s += w.txt(X + 24, 420, 'The lock: SELECT ... FOR UPDATE', { on: 2, now: ['2@database'], wait: '@locks' }, B);
    s += w.block(R + 24, 196, 484, 64, 'A payment waits for a yes', BLUE[0], BLUE[1], { on: 3, now: ['3@approve'], wait: '@approve' }) + w.block(R + 24, 288, 484, 64, 'After 15 minutes: expired', SAND[0], SAND[1], { on: 4, now: ['4@fifteen', '4@end'], wait: '@fifteen' }) + w.txt(R + 24, 420, 'No money moves', { on: 4, now: ['4@money'], wait: '@money' }, B);
    s += w.block(X, 494, 1088, 72, 'Silence is never a yes: write a test for it', OK[0], OK[1], { on: 5, now: ['5@never', '5@test'], wait: '@never' });
    return { s: s, dy: 2 };
  };

  S[13] = function () {
    var s = '', X = 146, W = 490, RX = 766, RW = 418, Y = [116, 256, 396], P = [['Another language or library?', 'Or another database', 'A parity check', 'It must work as before', 2, '@change', '@use', '#7FA487'], ['Another AI model?', 'Then the words change', 'Test the quality', 'With real answers', 3, '@model', '@quality', '#84749B'], ['A new feature?', 'The old version has no answer', 'Normal tests', 'You write what is right', 4, '@new', '@normal', '#8DA3C4']];
    P.forEach(function (r, i) { var y = Y[i], g = { on: r[4], now: [r[4] + r[6]], wait: r[6] };
      s += k.num(112, y + 47, i + 1, { on: 1, wait: 200 + i * 240 }) + k.duo(X, y, W, r[0], r[1], { on: 1, now: [r[4] + r[5]], wait: 500 + i * 420 }, '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: w.bold }), KP(Object.assign({}, g, { now: [] }))) + k.duo(RX, y, RW, r[2], r[3], g, r[7]); });
    return { s: s, dy: 14 };
  };

  S[14] = function () {
    return { s: k.dos([
      ['Give both the same files', 'A copy gets old', 2, '@give', '@old'],
      ['Compare decisions and rows', 'The customer feels these', 3, '@compare', '@feels'],
      ['Plant a fault', 'Does the check find it?', 4, '@plant', '@finds'],
      ['Add the difficult cases', '$19.99, January 31, two taps', 5, '@add', '@round']], [
      ['Compare the words', 'Two good answers can differ', 6, '@compare', '@two'],
      ['Trust the new green tests alone', 'They do not know the old version', 7, '@trust', '@know'],
      ['Take silence as a yes', 'No answer moves no money', 8, '@silence', '@answer'],
      ['Move all users at once', 'Keep the old version ready', 9, '@move', '@keep']]), dy: 2 };
  };
})();

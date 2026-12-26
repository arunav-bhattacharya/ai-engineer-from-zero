/* Steps 10 to 18: code compares, three ends, the first number, the price, one run, the larger model, when, dos and don'ts, the whole picture.
   The numbers are the measure d1 today (36 runs, qwen3.5:4b) and one run for each case with qwen3.5:9b. The six calls are a real run of C-02. */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.h, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, OKC = '#7FB894', BADC = '#D58A78', MID = '#E2C58F';

  // step 10: field by field
  S[10] = function () {
    var s = '', X = 96, W = 700, y = function (i) { return 204 + i * 52; }, R = [['pay_date', '2027-01-06', '2027-01-06', 1], ['return_fee_usd', '25.00', '25.00', 1], ['late_fee_usd', '0.00', '30.00', 0], ['total_usd', '94.25', '124.25', 0]];
    s += part('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="282" rx="14"/>' + text(X + 24, 146, 'Case C-01', B) + text(X + 270, 146, 'Right answer', { c: 'k' }) + text(X + 470, 146, 'Report', { c: 'k' }) + '<path d="M' + (X + 20) + ',164 H' + (X + W - 20) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: '@report' }));
    s += R.map(function (q, i) { return part('<rect class="hl' + (q[3] ? '' : ' hbad') + '" x="' + (X + 10) + '" y="' + (y(i) - 31) + '" width="' + (W - 20) + '" height="46" rx="9"/>', KP({ on: 3, now: q[3] ? [] : ['3@late'], wait: '@compares' })) + w.txt(X + 24, y(i), q[0], { on: 1, wait: '@report' }) + w.txt(X + 270, y(i), q[1], { on: 2, now: [], wait: '@right' }, B) + w.txt(X + 470, y(i), q[2], { on: 1, wait: '@report' }, q[3] ? {} : BD) + (q[3] ? w.ok : w.no)(X + W - 40, y(i) - 8, { on: 3, wait: L(3, '@field', 0) + i * 260 }); }).join('');
    s += w.who('Mia', 1090, 240, 1.6, { on: 0, now: ['1@mia', '2@mia'] }) + w.card(824, 312, 360, ['solved() in the project', 'Code, and not a person'], { on: 2, now: ['2@code'], wait: '@code' });
    s += w.card(X, 420, 530, ['The letter: total, day, approval', 'Simple rules check these three'], { on: 4, now: ['4@rules', '4@letter'], wait: '@rules' }) + w.card(654, 420, 530, ['The helper never sees it', 'The right answer stays in the test'], { on: 5, now: ['5@helper', '5@answer'], wait: '@helper' }, GREEN) + w.note(X, 546, 'Real report of the helper', { on: 1, wait: '@report' });
    return { s: s };
  };

  // step 11: three boxes
  S[11] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: 0 }, N = [['Solved', 'mint', 230, 2, '@solved'], ['Stopped', 'sand', 640, 3, '@stopped'], ['Wrong out', 'clay', 1050, 4, '@wrong']], G = function (i) { return A({ x: N[i][2], y: 250, z: 0 }, T); }, r = function (i, j) { return v.on(G(i), { x: 0, y: 58 - j * 62, z: -8 }); };
    s += v.scene(v.shade('t11s', 1080, 46, .13) + N.map(function (q, i) { return [0, 1].map(function (j) { return v.solid('t11r' + i + j, 'Run', 210, 50, q[1], { d: 56, fs: 24, r: 14 }); }).join('') + v.glass('t11g' + i, 290, 240, D.txt(0, -84, 30, q[0], '#17233F', 700), { d: 100, r: 28, e: 8 }); }).join(''), { on: 0 }, 't11', [2600, '50% 38%']);
    s += w.card(96, 424, 344, ['Each field is right', 'And the letter is right'], { on: 2, now: ['2@field', '2@letter'], wait: '@field' }, GREEN) + w.card(468, 424, 344, ['“I did not finish”', 'A person takes the case'], { on: 3, now: ['3@did', '3@person'], wait: '@did' }) + w.card(840, 424, 344, ['It left as if it was good', 'Nobody sees it'], { on: 4, now: ['4@left', '5@nobody'], wait: '@left' }, RED) + tag(1012, 572, 'The number to fear', { on: 5, now: ['5@fear', '5@number'], wait: '@number' });
    tr.t11s = { 0: AT({ x: 640, y: 398, z: -110 }) }; N.forEach(function (q, i) { tr['t11g' + i] = { 0: H0, 1: function () { return v.slide(G(i), 300 + i * 320, 660, 200); } }; [0, 1].forEach(function (j) { tr['t11r' + i + j] = { 0: H0 }; tr['t11r' + i + j][q[3]] = function () { return v.drop(r(i, j), L(q[3], q[4], 0) + j * 460, 600, 230); }; }); });
    tr.t11g2[5] = function () { return HOP(G(2), L(5, '@fear', 0), 70); };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 12: 36 runs
  S[12] = function () {
    var s = '', X = 96, a = [], i, rep = function (c, n) { var q = []; while (n--) q.push(c); return q; }, Y = 340;
    s += w.term(X, 106, 1088, 196, 'Terminal of Mia', { on: 1, now: ['1@runs'], wait: '@mia' }) + w.cmd(X + 12, 180, 1064, '$ uv run python -m w15.d1_start', { on: 1, wait: '@runs' }) + w.cmd(X + 12, 222, 1064, 'C-01  wrong out  5 calls    wrong out  3 calls    wrong out  5 calls', { on: 1, wait: '@three' }) + w.cmd(X + 12, 264, 1064, 'd1 today: solved 7 of 36, wrong out 15, stopped 14', { on: 3, now: ['3@seven', '3@fourteen', '3@fifteen'], wait: 0 });
    s += t.runs(X, Y, rep('#D5DCE8', 36), 18, 27, { on: 1, off: '3@seven', wait: '@makes' }) + w.txt(760, Y + 40, '12 cases, 3 runs each', { on: 1, off: '3@seven', wait: '@makes' });
    s += t.runs(X, Y, rep(OKC, 7), 18, 27, { on: 3, wait: '@seven' }) + t.runs(X, Y, rep('none', 7).concat(rep(MID, 11)).concat(rep(MID, 3)), 18, 27, { on: 3, wait: '@fourteen' }) + t.runs(X, Y, rep('none', 21).concat(rep(BADC, 15)), 18, 27, { on: 3, wait: '@fifteen' });
    s += [['7 solved', OKC, '@seven'], ['14 stopped', MID, '@fourteen'], ['15 wrong out', BADC, '@fifteen']].map(function (q, i) { return part('<rect x="' + [740, 866, 1018][i] + '" y="' + (Y + 14) + '" width="18" height="18" rx="5" fill="' + q[1] + '"/>' + text([764, 890, 1042][i], Y + 32, q[0]), KP({ on: 3, wait: q[2] })); }).join('');
    s += w.card(X, 438, 344, ['Only one number: 19%', 'It hides the other two'], { on: 4, now: ['4@nineteen', '4@hides'], wait: '@nineteen' }, RED) + w.card(468, 438, 716, ['A change: 14 stopped runs become 14 wrong answers', 'Still 19%, but now 29 customers get a wrong letter'], { on: 5, now: ['5@change', '6@worse'], wait: '@change' }, RED) + tag(640, 470, 'How many are solved?', { on: 2, off: 3, now: ['2@solved'], wait: '@guess' }) + w.note(X, 582, 'Real runs, qwen3.5:4b, three runs for each case', { on: 3, wait: 0 });
    return { s: s };
  };

  // step 13: all tokens, divided by the solved runs
  S[13] = function () {
    var s = '', tr = {}, T = { rx: -10, ry: -9 }, PA = A({ x: 300, y: 226, z: 0 }, T), PB = A({ x: 660, y: 226, z: 0 }, T), PC = A({ x: 1010, y: 226, z: 0 }, T);
    s += v.scene(v.shade('z13s', 980, 46, .12) + v.solid('z13a', '296,114 tokens', 330, 116, 'sky', { d: 80, fs: 34, r: 24, sub: 'all 36 runs' }) + v.solid('z13b', '7', 130, 116, 'mint', { d: 80, fs: 46, r: 24, sub: 'solved' }) + v.solid('z13c', '42,302 tokens', 320, 116, 'violet', { d: 80, fs: 34, r: 24, sub: 'one solved case' }), { on: 0 }, 'z13', [2600, '50% 34%']);
    s += w.txt(520, 240, '÷', { on: 3, wait: '@divides' }, { s: 'font-weight:700;font-size:52px' }) + w.txt(764, 240, '=', { on: 4, wait: '@one' }, { s: 'font-weight:700;font-size:52px' }) + w.who('Mia', 170, 470, 1.4, { on: 0, now: ['1@mia', '3@she'] });
    s += w.card(330, 400, 410, ['Token', 'A small piece of text'], { on: 1, off: 3, now: ['1@tokens', '1@pieces'], wait: '@tokens' }) + w.card(330, 400, 410, ['Not divided by 36', 'That hides the failed runs'], { on: 3, now: ['3@not'], wait: '@not' }, RED) + w.card(774, 400, 410, ['29 runs were not solved', 'You paid for them too'], { on: 5, now: ['5@failed', '5@cost'], wait: '@failed' }) + w.note(330, 540, 'Real measure of the 36 runs', { on: 2, wait: '@three' });
    tr.z13s = { 0: AT({ x: 640, y: 346, z: -110 }) }; tr.z13a = { 0: H0, 2: function () { return v.slide(PA, L(2, '@all', 0), 640, -260); } }; tr.z13b = { 0: H0, 3: function () { return v.drop(PB, L(3, '@seven', 0), 640, 220); } }; tr.z13c = { 0: H0, 4: function () { return v.slide(PC, L(4, '@forty', 0) - 200, 640, 260); } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 14: six real calls
  S[14] = function () {
    var s = '', X = 96, W = 1088, P = 'get_policy returned-payments; get_policy late-fees', R = [['call 1: get_customer CUS-202; get_payment PAY-302; get_bill BILL-100; ...', 2, '@first', ['2@bill'], 1], ['call 2: get_bill BILL-702', 5, '@second', ['5@right'], 0], ['call 3: ' + P, 6, '@reads', ['6@again'], 0], ['call 4: ' + P, 6, '@same', ['6@again'], 0], ['call 5: ' + P, 6, '@policy', ['6@again'], 0], ['call 6: ' + P, 6, '@again', ['6@again'], 0], ['stop: steps. This run: stopped', 6, '@limit', ['6@ends'], 1]];
    s += w.term(X, 106, W, 350, '$ uv run python -m w15.d1_start C-02', { on: 1, now: ['1@run'], wait: '@prints' }) + R.map(function (q, i) { return w.cmd(X + 12, 182 + i * 41, W - 24, q[0], { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('');
    s += w.card(X, 484, 344, ['BILL-100 does not exist', 'It is the tool example'], { on: 3, now: ['3@example', '4@cause'], wait: '@example' }, RED) + w.card(468, 484, 344, ['After call 2', 'All the data is there'], { on: 5, now: ['5@data'], wait: '@data' }) + w.card(840, 484, 344, ['No number shows this', 'Read some runs'], { on: 7, now: ['7@rate', '7@read'], wait: '@rate' }, GREEN) + w.note(X, 622, 'Real run, qwen3.5:4b, lines shortened', { on: 2, wait: '@first' });
    return { s: s };
  };

  // step 15: the larger model
  S[15] = function () {
    var s = '', X = 96, rep = function (c, n) { var q = []; while (n--) q.push(c); return q; }, row = function (y, n, d, C, o, o2, r) { return w.txt(X + 24, y, n, o, B) + w.txt(X + 24, y + 34, d, o, { c: 'k' }) + t.runs(X + 290, y - 20, C, 18, 25, o2) + w.txt(1160, y + 8, r, o2, { a: 'end' }); };
    s += part('<rect class="sheet" x="' + X + '" y="106" width="1088" height="230" rx="14"/><path d="M116,218 H1164" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: 0 }));
    s += row(154, 'qwen3.5:4b', '3 runs for each case', rep(OKC, 7).concat(rep(MID, 14)).concat(rep(BADC, 15)), { on: 1, wait: 0 }, { on: 1, wait: 0 }, '7 of 36') + row(262, 'qwen3.5:9b', '1 run for each case', rep(OKC, 3).concat(rep(BADC, 9)), { on: 1, wait: '@larger' }, { on: 3, wait: '@three' }, '3 of 12');
    s += w.card(X, 366, 530, ['No circle', 'An answer after 2 or 3 calls'], { on: 2, now: ['2@circle', '2@answers'], wait: '@never' }) + w.card(654, 366, 530, ['9 of 12 are wrong answers', 'They all go out'], { on: 4, now: ['4@nine', '4@out'], wait: '@nine' }, RED) + w.card(X, 480, 530, ['A larger model alone', 'It is no cure'], { on: 5, now: ['5@model', '5@cure'], wait: '@larger' }, RED) + w.card(654, 480, 530, ['Code around the model', 'Stop a circle, check the report'], { on: 6, now: ['6@code', '6@check'], wait: '@code' }, GREEN) + w.note(X, 620, 'Real runs on our computer. Green: solved. Sand: stopped. Red: wrong out', { on: 1, wait: 0 });
    return { s: s };
  };

  // step 16: when is it worth the work
  S[16] = function () {
    var s = '', X = 96, W = 1088, X2 = 600, y = function (i) { return 200 + i * 132; }, R = [['One question, one answer', '“When does AutoPay run?”', 'A list of test questions', 'Each one is right or wrong', '@question', '@list', 0], ['Many steps', 'Read, compute, write', 'A run contract, three ends', 'Solved, stopped, wrong out', '@many', '@contract', 1], ['A wrong answer costs money', 'Or the trust of a customer', 'Also more runs for each case', 'One run can be luck', '@money', '@run', 1]];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="446" rx="14"/>' + text(X + 28, 142, 'Your helper', { c: 'k' }) + text(X2 + 50, 142, 'This fits', { c: 'k' }), KP({ on: 0 }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 50) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 34) + '" width="470" height="100" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 44, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 34) + '" width="574" height="100" rx="12"/>' + (q[6] ? k.tick(X2 + 18, Y) : k.icon('chat', X2 + 18, Y)) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 44, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    s += tag(640, 592, 'Write it before you change the prompt: then you can compare', { on: 5, now: ['5@before', '5@compare'], wait: '@before' });
    return { s: s };
  };

  // step 17: dos and don'ts
  S[17] = function () {
    return { s: k.dos([['Write the contract first', 'Later, it fits the answers', 1, '@write', '@later'], ['Let code compare the fields', 'A model likes its own answer', 2, '@code', '@likes'], ['Read some runs call by call', 'A number shows no cause', 3, '@read', '@cause']],
      [['Mix stopped and wrong', 'Only one harms the customer', 4, '@stopped', '@harms'], ['Trust one run', 'The next one can end differently', 5, '@trust', '@next'], ['Forget the failed runs', 'You paid for them', 6, '@failed', '@paid']]) };
  };

  // step 18: contract, code, three boxes
  S[18] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: 0, z: 0 }, CT = A({ x: 214, y: 220 }, A(T, { z: 40 })), CD = A({ x: 520, y: 220 }, A(T, { z: 40 })), N = [['Solved', 'mint'], ['Stopped', 'sand'], ['Wrong out', 'clay']], p = function (i) { return A({ x: 930, y: 148 + i * 74, z: 0 }, T); };
    s += v.scene(v.shade('e18s', 1040, 46, .12) + v.solid('e18a', 'Run contract', 230, 112, 'blue', { d: 74, fs: 29, r: 22, sub: 'what done means' }) + v.solid('e18b', 'Code', 200, 112, 'white', { d: 74, fs: 30, r: 22, sub: 'compares' }) + N.map(function (q, i) { return v.solid('e18n' + i, q[0], 300, 56, q[1], { d: 56, fs: 26, r: 15 }); }).join(''), { on: 0 }, 'e18', [2600, '50% 34%']);
    s += w.ar('M344,220 H394', [406, 220], { on: 2, wait: '@code' }) + [0, 1, 2].map(function (i) { var y = 148 + i * 74; return w.ar('M640,220 C700,220 690,' + y + ' 750,' + y, [764, y], { on: 2, wait: L(2, '@three', 0) + i * 200 }); }).join('') + tag(930, 356, 'One change, and which number moves?', { on: 3, now: ['3@change', '3@number'], wait: '@change' });
    s += part(k.paper(96, 396, 1088, 214, '', NAVY) + text(124, 438, 'Your turn', B) + '<path class="rule" d="M124,456 H1156"/>', KP({ on: 4, wait: 0 }));
    [['Write: what does done mean?', 5, '@done'], ['Write: what is not allowed, when to stop', 5, '@not'], ['Run it 10 times, and count three ends', 6, '@ten']].forEach(function (q, i) { var Y = 488 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 480, 356, ['10 runs', '? solved, ? stopped, ? wrong'], { on: 6, now: ['6@count'], wait: '@count' }, GREEN);
    tr.e18s = { 0: AT({ x: 640, y: 344, z: -110 }) }; tr.e18a = { 0: H0, 1: function () { return v.slide(CT, L(1, '@contract', 0), 640, -240); } }; tr.e18b = { 0: H0, 2: function () { return v.slide(CD, L(2, '@code', 0), 640, 240); } };
    N.forEach(function (q, i) { tr['e18n' + i] = { 0: H0, 2: function () { return v.slide(p(i), L(2, '@three', 0) + i * 200, 640, 240); } }; });
    return { s: s, go: D.play(tr, 6) };
  };
})();

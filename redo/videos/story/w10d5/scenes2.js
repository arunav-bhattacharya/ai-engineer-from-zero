/* Steps 10 to 17: the better rule, the pull request, the gateway, no second payment, the limit, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.v10, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, o, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(o)); };

  S[13] = function () {
    var s = '', W1 = P(826, 414), W2 = P(1064, 414), sr = function (y, n, q, o, kd) { return w.src(110, y, 1060, n, q, o, kd); };
    s += k.part(k.label(640, 144, 'Two wrong answers: which ones?', null, {}), { on: 1, off: 2, now: ['1@wrong'], wait: '@two' });
    [['The daughter', '“My daughter is 14 …”', 2, '@daughter'], ['The family', '“… our three children, 9, 11 and 13 …”', 2, '@family']].forEach(function (r, i) { s += u.duo(96 + i * 556, 112, 532, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, RED) + w.no(600 + i * 556, 144, { on: r[2], wait: r[3] }); });
    s += w.ide(96, 232, 1088, 122, 'router.py', { on: 0, now: ['3@rule'] }) + sr(314, 4, '            ' + ['compare', 'explain'].map(function (q) { return C.s('"' + q + '"'); }).join(', ') + '))', { on: 0, off: '3@words' }) + sr(314, 4, '            ' + ['compare', 'explain', 'child', 'daughter'].map(function (q) { return C.s('"' + q + '"'); }).join(', ') + '))', { on: 3, wait: '@words', now: [] }, 'add');
    s += v.scene(v.solid('w10', 'child', 200, 70, 'mint', { d: 50, fs: 29, r: 18 }) + v.solid('x10', 'daughter', 220, 70, 'mint', { d: 50, fs: 29, r: 18 }), { on: 0 }, 'c10', CAM) + part(label(306, 414, 'Both need the age of a child'), { on: 3, now: ['3@age'], wait: '@age' });
    [['After the change', '0 wrong, cost: 49%', 4, '@now', '#7FA487', 96], ['The daughter', 'Not sure: a person answers', 5, '@person', '#CDB88E', 466], ['The next month', 'New questions for the test', 6, '@new', NAVY, 836]].forEach(function (r) { s += u.duo(r[5], 496, 348, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4]); });
    return { s: s, dy: 2, go: each(7, function (n, mv) { [['w10', W1, '@child#2'], ['x10', W2, '@daughter']].forEach(function (q) { put(q[0], n >= 3 ? q[1] : off(q[1])); if (n === 3) v.move(q[0], mv, v.slide(q[1], L(3, '@daughter') - (q[0] === 'w10' ? 500 : 0), 640, 200)); }); }) };
  };

  S[14] = function () {
    var s = '', X = 96, W = 700, V = [X + 26, X + 330, X + 510], CX = 1010, base = 560, Z = 1.35, C3 = [['a11', '$273', 273, 'violet', 890, 'Large', 2, '@seventy'], ['b11', '$14', 14, 'mint', 1010, 'Small', 3, '@fourteen'], ['d11', '$135', 135, 'sky', 1130, 'Router', 4, '@thirty']], CP = function (c) { return P(c[4], base - c[2] * Z / 2); };
    s += w.pr(X, 106, W, 362, 'Route easy questions to a small model', 88, { on: 0, now: ['1@pull'] }) + ['', 'Bill, one month', 'Wrong answers'].map(function (q, i) { return q ? w.txt(V[i], 208, q, { on: 1, wait: '@table' }, { c: 'k' }) : ''; }).join('');
    [['Only large', '$273', '0 of 24', 2, '@large'], ['Only small', '$14', '4 of 24', 3, '@small'], ['Router, new rule', '$135', '0 of 24', 4, '@router']].forEach(function (r, i) { var y = 260 + i * 56; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 34) + '" width="' + (W - 24) + '" height="50" rx="9"/>' + text(V[0], y, r[0], B) + text(V[1], y, r[1], { s: 'font-size:27px;font-weight:700' }) + text(V[2], y, r[2], { s: 'font-weight:650;fill:' + (i === 1 ? '#8E4636' : '#4C7A57') }), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })); });
    s += w.approved(X + 24, 436, 'teammate approved these changes', { on: 5, now: ['5@approves'], wait: '@approves' }) + u.duo(X, 500, 700, 'evals/choir.jsonl: 24 questions', 'Each new mistake becomes one more question', { on: 6, now: ['6@questions'], wait: '@questions' }, '#7FA487') + w.note(X, 634, 'Example: 10,000 questions a day, with the list prices of two paid models', { on: 1, wait: '@month' });
    s += head(CX, 142, 'The bill for one month', { on: 2, wait: 0 }) + part('<path d="M810,' + (base + 2) + ' H1200" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 0 })) + v.scene(C3.map(function (c) { return v.solid(c[0], c[2] < 50 ? '' : c[1], 98, c[2] * Z, c[3], { d: 58, fs: 27, r: c[2] < 50 ? 7 : 16 }); }).join(''), { on: 0 }, 'c11', CAM) + head(1010, base - 42, '$14', { on: 3, wait: '@fourteen' }) + C3.map(function (c) { return head(c[4], base + 40, c[5], { on: c[6], wait: c[7] }); }).join('');
    return { s: s, dy: 0, go: each(7, function (n, mv) { C3.forEach(function (c) { put(c[0], n >= c[6] ? CP(c) : off(CP(c))); if (n === c[6]) v.move(c[0], mv, v.drop(CP(c), Math.max(200, L(n, c[7]) - 500), 700, 110)); if (n === 5) up(mv, c[0], CP(c), L(5, '@cost') + c[6] * 120 - 240, 40); }); }) };
  };

  // step 15: a function in one app, or a gateway for many
  S[15] = function () {
    var s = '', A1 = P(212, 236), R1 = P(212, 344), AP = N(3).map(function (i) { return P(600, 186 + i * 82); }), GW = P(820, 268), MS = P(1070, 210), ML = P(1070, 326);
    s += head(212, 134, 'One app', { on: 1, now: ['2@one'], wait: '@two' }) + head(840, 134, 'Many apps', { on: 1, now: ['3@many'], wait: L(1, '@two') + 350 }) + part('<path d="M446,120 V600" stroke="#D5DEEC" stroke-width="2"/>', KP({ on: 1, wait: '@two' }));
    // the two places where the router can live, before each one gets its answer
    s += [[87, 308, 250, 72, '@run', '2@function'], [735, 158, 170, 220, L(1, '@two') + 350, '3@gateway']].map(function (q) { return part('<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="18" fill="#FFFFFF" stroke="#6E8FC9" stroke-width="2.4" stroke-dasharray="9 8"/>' + text(q[0] + q[2] / 2, q[1] + q[3] / 2 + 8, 'Router?', { a: 'middle', s: B.s }), KP({ on: 1, off: q[5], wait: q[4] })); }).join('');
    s += v.scene(v.solid('a12', 'Choir app', 250, 72, b.PALE, { d: 54, fs: 27, r: 18 }) + v.solid('r12', k.signed('router', 'looks_hard()', 30), 250, 72, 'sky', { d: 54, fs: 27, r: 18 }) + N(3).map(function (i) { return v.solid('p12' + i, ['Choir app', 'Shop', 'Help desk'][i], 170, 60, b.PALE, { d: 44, fs: 24, r: 16 }); }).join('') + v.solid('g12', 'Gateway', 170, 220, 'blue', { d: 74, fs: 30, r: 26, sub: 'LiteLLM' }) + v.solid('m12', k.signed('llm', 'Small', 30), 170, 80, 'mint', { d: 54, fs: 27, r: 20 }) + v.solid('l12', k.signed('llm', 'Large', 32), 190, 100, 'violet', { d: 60, fs: 30, r: 22 }), { on: 0 }, 'c12', CAM);
    s += N(3).map(function (i) { return w.ar('M698,' + (186 + i * 82) + ' H708', [722, 186 + i * 82], { on: 4, wait: L(4, '@requests') + i * 100 }); }).join('') + w.ar('M920,216 H958', [972, 216], { on: 4, wait: '@calls' }) + w.ar('M920,326 H950', [964, 326], { on: 4, wait: '@calls' });
    s += u.duo(96, 430, 326, 'In your own code', 'No new server', { on: 2, now: ['2@function'], wait: '@function' }, '#7FA487') + w.ide(480, 416, 430, 198, 'config.yaml', { on: 5, now: ['5@file'], wait: '@file' }) + ['model_list:', '  - model_name: small', '  - model_name: large'].map(function (q, i) { return w.src(494, 496 + i * 38, 402, 0, q.replace(/(\w+):/, function (a, g) { return C.p(g) + ':'; }), { on: 5, wait: L(5, '@models') + i * 180 }); }).join('');
    s += w.card(934, 424, 250, ['One place counts', 'Cost of each app', 'One limit for each'], { on: 5, now: ['5@cost'], wait: '@counts' }, '#8FA3C2') + part(label(246, 578, 'The test stays your job'), { on: 6, now: ['6@test'], wait: '@test' });
    return { s: s, dy: 2, go: each(7, function (n, mv) {
      put('a12', A1); put('r12', n >= 2 ? R1 : off(R1)); if (n === 2) { up(mv, 'a12', A1, L(2, '@app'), 50); v.move('r12', mv, v.drop(R1, L(2, '@function'), 620, 90)); }
      AP.forEach(function (p, i) { put('p12' + i, n >= 1 ? p : off(p)); if (n === 1) v.move('p12' + i, mv, v.drop(p, L(1, '@two') + 350 + i * 160, 600, 80)); if (n === 3) up(mv, 'p12' + i, p, L(3, '@many') + i * 120, 50); if (n === 4) up(mv, 'p12' + i, p, L(4, '@apps') + i * 120, 50); }); put('g12', n >= 3 ? GW : off(GW)); if (n === 3) v.move('g12', mv, v.slide(GW, L(3, '@gateway'), 700, 220)); if (n === 4) up(mv, 'g12', GW, L(4, '@server'), 60);
      [['m12', MS], ['l12', ML]].forEach(function (q, i) { put(q[0], n >= 3 ? q[1] : off(q[1])); if (n === 3) v.move(q[0], mv, v.drop(q[1], L(3, '@models') + i * 200, 620, 90)); });
    }) };
  };

  // step 16: three ways not to pay again
  S[16] = function () {
    var s = '', X = [262, 640, 1018], Y = 236, D = [['Cache', 'The finished answer', 'sky', 3, '@cache', 'No model, no cost'], ['Known start', 'The page of facts', 'sand', 5, '@page', 'Much less'], ['Batch', 'Work for tomorrow', 'violet', 6, '@work', 'Half the price']], DP = function (i) { return P(X[i], Y); }, QX = 612, QY = [170, 256, 342, 466], QP = function (i) { return P(QX, QY[i]); }, MP = P(1064, 256), RP = function (i) { return P(846, QY[i]); }, CI = P(262, 236, { s: .5 });
    s += v.scene(D.map(function (r, i) { return v.solid('d13' + i, i ? r[0] : k.signed('cache', 'Cache', 38), 300, 130, r[2], { d: 84, fs: 34, r: 28, sub: r[1] }); }).join('') + [0, 1, 2, 3].map(function (i) { return v.solid('q13' + i, i < 3 ? 'When do we come?' : 'What do I owe?', 280, 66, i < 3 ? b.PALE : 'sand', { d: 46, fs: 25, r: 18 }) + v.solid('r13' + i, 'Answer', 126, 54, i < 3 ? 'mint' : 'sand', { d: 40, fs: 24, r: 15 }); }).join('') + v.solid('a13', 'Answer', 126, 54, 'mint', { d: 40, fs: 24, r: 15 }) + v.solid('m13', k.signed('llm', 'Model', 40), 216, 150, 'violet', { d: 80, fs: 34, r: 28 }), { on: 0 }, 'c13', CAM) + part(label(1046, 382, 'Paid again and again'), { on: 1, off: 3, wait: '@again' }) + part(label(1064, 382, 'It works one time'), { on: 3, off: 4, now: ['3@without'], wait: '@without' }) + part(label(910, 540, 'Only for this person'), { on: 4, off: 5, now: ['4@owe'], wait: '@person' });
    D.forEach(function (r, i) { s += part('<rect class="hl" x="' + (X[i] - 172) + '" y="334" width="344" height="74" rx="18"/><rect class="sheet" x="' + (X[i] - 166) + '" y="340" width="332" height="62" rx="16"/>' + text(X[i], 380, r[5], { a: 'middle', s: 'font-size:27px;font-weight:700;fill:#4C7A57' }), KP({ on: r[3], now: [r[3] + ['@without', '@less', '@half'][i]], wait: ['@without', '@less', '@half'][i] })); });
    s += part('<rect class="sheet" x="96" y="434" width="332" height="96" rx="16"/>', KP({ on: 2, off: 4, wait: L(2, '@when') - 150 })) + part('<rect class="sheet" x="96" y="434" width="332" height="180" rx="16"/>', KP({ on: 4, wait: 0 })) + w.txt(122, 476, 'When do we come?', { on: 2, now: [], wait: '@when' }, B) + w.txt(122, 508, 'Same answer for all', { on: 3, wait: '@next' }, { c: 'k' }) + w.ok(400, 468, { on: 3, wait: '@store' }) + w.txt(122, 560, 'What do I owe?', { on: 4, wait: '@never' }, B) + w.txt(122, 592, 'Never store this one', { on: 4, wait: '@never' }, { c: 'k' }) + w.no(400, 552, { on: 4, wait: '@what' });
    s += part('<rect class="hl" x="468" y="428" width="344" height="140" rx="18"/><rect class="sheet" x="474" y="434" width="332" height="128" rx="16"/>' + text(500, 476, 'First: a long page', B) + text(500, 508, 'The same for each question', { c: 'k' }) + text(500, 542, 'Last: the question', B), KP({ on: 5, now: ['5@facts'], wait: '@facts' })) + part('<rect class="hl" x="846" y="428" width="344" height="140" rx="18"/><rect class="sheet" x="852" y="434" width="332" height="128" rx="16"/>' + text(878, 476, 'A test in the night', B) + text(878, 508, 'A report for each month', { c: 'k' }) + text(878, 542, 'Not a live chat', B), KP({ on: 6, now: ['6@wait'], wait: '@wait' }));
    s += part(label(640, 602, 'The provider stores it'), { on: 5, now: ['5@providers'], wait: '@providers' });
    return { s: s, dy: 2, go: each(7, function (n, mv) {
      // sentences 2 to 4: only the first question goes to the model; its answer goes into the cache, and the cache answers the others
      var trip = function (id, A, Z, at, d) { v.move(id, mv, b.hid([[0, off(A)], [at, off(A)], [at + 140, A, v.IO], [at + 140 + d, Z]])); };
      put('m13', n >= 1 && n < 5 ? MP : off(MP)); put('a13', off(CI)); [0, 1, 2, 3].forEach(function (i) { var qn = i < 3 ? 2 : 4, rn = i < 3 ? 3 : 4; put('q13' + i, n >= qn && n < 5 ? QP(i) : off(QP(i))); put('r13' + i, n >= rn && n < 5 ? RP(i) : off(RP(i))); });
      if (n === 1) v.move('m13', mv, v.drop(MP, 200, 620, 100)); if (n === 2) { up(mv, 'm13', MP, L(2, '@ask'), 40); [0, 1, 2].forEach(function (i) { v.move('q13' + i, mv, v.drop(QP(i), L(2, '@many') + i * 260, 560, 90)); }); }
      if (n === 3 && mv) { up(mv, 'm13', MP, 100, 60); trip('r130', P(1064, 256, { s: .5 }), RP(0), Math.max(100, L(3, '@first') - 200), 620); var c = L(3, '@cache') + 200; v.move('a13', true, b.hid([[0, off(RP(0))], [c, off(RP(0))], [c + 140, RP(0), v.IO], [c + 900, CI], [c + 980, off(CI)]])); [1, 2].forEach(function (i) { trip('r13' + i, CI, RP(i), L(3, '@gets') + i * 260 - 260, 760); }); }
      if (n === 4 && mv) { v.move('q133', true, v.drop(QP(3), Math.max(100, L(4, '@person') - 200), 600, 90)); up(mv, 'm13', MP, L(4, '@what'), 60); trip('r133', P(1064, 256, { s: .5 }), RP(3), L(4, '@what') + 100, 700); }
      if (n === 5 && mv) ['m13', 'q130', 'q131', 'q132', 'q133', 'r130', 'r131', 'r132', 'r133'].forEach(function (id, i) { var p = i ? i < 5 ? QP(i - 1) : RP(i - 5) : MP; v.move(id, true, b.hid([[0, p, v.IN], [360, off(p)]])); });
      D.forEach(function (r, i) { put('d13' + i, n >= r[3] ? DP(i) : off(DP(i))); if (n === r[3]) v.move('d13' + i, mv, v.drop(DP(i), Math.max(100, L(n, r[4]) - 200), 680, 100)); }); }) };
  };

  // step 17: the cost of the day fills a glass
  S[17] = function () {
    var s = '', GX = 300, GP = { x: GX, y: 356, rx: -6, ry: -14 }, GH = 440, HB = GH - 24;
    var K = [['f0', .4, 'mint'], ['f1', .4, 'sand'], ['f2', .2, v.KIND.hot]], at = [0, .4, .8], pos = function (i) { return v.on(GP, { x: 0, y: HB / 2 - HB * (at[i] + K[i][1] / 2), z: -20 }); }, ON = [2, 3, 4], TX = ['', '80%', '100%'];
    s += v.scene(v.glass('g14', 270, GH, '', { d: 90, r: 30, e: 9 }) + K.map(function (q, i) { return v.solid(q[0], TX[i], 226, HB * q[1] - 8, q[2], { d: 56, fs: 34, r: 16 }); }).join(''), { on: 0 }, 'c14', CAM) + head(GX, 116, 'Cost of this day', { on: 2, wait: '@cost' }) + part(label(GX, 612, 'Limit: 10 dollars a day'), { on: 2, now: ['2@limit'], wait: '@limit' });
    s += w.ide(500, 106, 684, 120, 'a program with a fault', { on: 1, now: [], wait: '@program' }) + w.src(512, 190, 660, 1, C.k('while') + ' ' + C.k('True') + ': ask(question)', { on: 1, now: ['1@ask'], wait: '@ask' });
    s += u.duo(500, 252, 684, '80%: a message to Olivia', 'She looks for the reason', { on: 3, now: ['3@message'], wait: '@message' }, '#CDB88E') + u.duo(500, 366, 684, '100%: the way to the large model closes', 'Each question goes to the small model', { on: 4, now: ['4@way'], wait: '@way' }, RED);
    s += part('<rect class="hl" x="494" y="474" width="696" height="106" rx="18"/><rect class="sheet" x="500" y="480" width="684" height="94" rx="16"/>' + text(524, 520, 'Why must I pay $13 this month?', B) + text(524, 554, '“12 dollars for the lost book of notes …”', { s: 'fill:#8E4636' }), KP({ on: 5, now: ['5@student'], wait: '@student' })) + w.no(1152, 512, { on: 5, wait: '@wrong' }) + part(label(842, 612, 'Money: safe. Answers: not safe.'), { on: 6, now: ['6@money'], wait: '@protects' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { put('g14', GP); K.forEach(function (q, i) { put(q[0], n >= ON[i] ? pos(i) : off(pos(i))); if (n === ON[i]) v.move(q[0], mv, v.drop(pos(i), Math.max(100, L(n, ['@adds', '@eighty', '@one'][i])), 700, 150)); }); if (n === 6) up(mv, 'f2', pos(2), L(6, '@limit'), 60); }) };
  };

  S[18] = function () {
    return { s: u.when([
      ['Is your bill small?', 'A few dollars a month', 'Yes', 'Take one good model', 'No router', 2, '@small', 2, '@take', '@do', NAVY],
      ['Is the small model enough?', 'All test questions right', 'Yes', 'Use only the small one', 'And test it again', 3, '@questions', 3, '@use', '@only', NAVY],
      ['Many easy, a few hard?', 'As in the choir app', 'Yes', 'Build a router', 'With a test', 4, '@hard', 4, '@build', '@router', GREEN]
    ]) + w.who('Olivia', 640, 430, 2.2, { on: 0, off: 2 }) + part(label(930, 250, 'Is a router worth the work?'), { on: 1, off: 2, now: ['1@worth'], wait: '@worth' }) + u.duo(146, 506, 1038, 'Can a wrong answer hurt a person?', 'Then this topic always goes to the large model', { on: 5, now: ['5@hurt'], wait: '@wrong' }, RED, 0, { on: 5, wait: '@always' }), dy: 4 };
  };

  S[19] = function () {
    return { s: u.dos([
      ['Measure the tokens first', 'Then change something', 1, '@measure', '@before'],
      ['Start with a simple rule', 'Read what it gets wrong', 2, '@simple', '@read'],
      ['Show cost and wrong answers', 'In one table', 3, '@cost', '@together'],
      ['Test again', 'After a new model or price', 4, '@test', '@model']], [
      ['Wait for “not sure”', 'A small model often sounds sure', 5, '@hope', '@says'],
      ['Store a personal answer', 'It belongs to one person', 6, '@store', '@person'],
      ['Celebrate a smaller bill', 'Read the answers first', 7, '@celebrate', '@read']], { second: 5 }), dy: 4 };
  };

  S[20] = function () {
    var s = '', TY = 420, V = [124, 540, 860], BL = [['q17', 'Question', b.PALE, 176, 230, 170, 84], ['h17', 'Cache', 'sand', 406, 230, 170, 84], ['t17', 'Router', 'blue', 646, 230, 190, 110], ['m17', 'Small model', 'mint', 960, 300, 230, 84], ['l17', 'Large model', 'violet', 980, 162, 270, 100]], BP = BL.map(function (q) { return P(q[3], q[4]); });
    s += v.scene(BL.map(function (q) { return v.solid(q[0], { h17: 1, t17: 1, m17: 1, l17: 1 }[q[0]] ? k.signed({ h17: 'cache', t17: 'router' }[q[0]] || 'llm', q[1], 30) : q[1], q[5], q[6], q[2], { d: 66, fs: 27, r: 22 }); }).join(''), { on: 0 }, 'c17', CAM) + w.ar('M272,230 H294', [308, 230], { on: 2, wait: '@first' }) + w.ar('M502,230 H526', [540, 230], { on: 2, wait: '@router' }) + w.ar('M752,250 C780,270 800,296 820,298', [834, 299], { on: 3, wait: '@small' }, GREEN, { a: 6 }) + w.ar('M752,210 C780,196 796,170 812,166', [826, 163], { on: 3, wait: '@large' }, NAVY, { a: -12 }) + w.ar('M1096,268 C1130,256 1140,238 1130,226', [1122, 216], { on: 3, wait: '@up' }, '#A06353', { a: -130 });
    s += part(label(390, 346, 'A limit for each day'), { on: 4, now: ['4@limit'], wait: '@limit' }) + part(label(690, 346, 'A test for the answers'), { on: 4, now: ['4@test'], wait: '@test' });
    s += part(k.paper(96, TY, 1088, 210, 'Your turn: twenty real questions', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Question', 'When does it start?', 'Yours', 5, 6, '@questions'], ['Small model', 'Right', '?', 5, 7, '@small'], ['Large model', 'Right', '?', 5, 7, '@large']].forEach(function (r, i) { s += w.txt(V[i], TY + 100, r[0], { on: r[3], wait: L(5, '@turn') - 200 + i * 120 }, { c: 'k' }) + w.txt(V[i], TY + 142, r[1], { on: r[3], wait: L(5, '@turn') + 40 + i * 120 }) + w.txt(V[i], TY + 184, r[2], { on: r[4], wait: r[5] }, B); });
    return { s: s, dy: 4, go: each(8, function (n, mv) { BP.forEach(function (p, i) { put(BL[i][0], p); if (n === 1) v.move(BL[i][0], mv, v.drop(p, 100 + i * 180, 620, 100)); }); if (n === 2) { up(mv, 'h17', BP[1], L(2, '@cache'), 60); up(mv, 't17', BP[2], L(2, '@router'), 60); } if (n === 3) { up(mv, 'm17', BP[3], L(3, '@small'), 60); up(mv, 'l17', BP[4], L(3, '@large'), 60); } }) };
  };
})();

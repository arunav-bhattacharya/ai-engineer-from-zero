/* Steps 2 to 9: the test, the kitchen (steps 3 and 4 only), the limits, the three answers of a tool, the repeats, the saved file, the swap. */
(function () {
  var k = KIT, S = k.S, t = k.a1, w = k.work, v = k.studio, d = k.d3, L = k.when, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, BLUE = '#8DA3C4', VIO = '#84749B', PX = 566, PW = 618, z = [0, 0];
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); };
  // one step of the plan as a solid block, seen from the front: number and word
  var blk = function (id, n, word, c, W, H) { return v.solid(id, n + '', W || 150, H || 96, c || 'sky', { d: 34, fs: 32, sub: word }); };
  var hop = function (id, A, a, up) { v.move(id, true, [[0, A], [a, A, v.IO], [a + 240, Object.assign({}, A, { y: A.y - (up || 18) }), v.IO], [a + 540, A]]); };
  var R = { rx: -10, ry: -12 }, at = function (x, y, m) { return Object.assign({ x: x, y: y }, R, m); };
  // 36 runs as solid cells: 12 cases in a row, 3 times each. L: the colour of each cell
  k.cells36 = function (p, x, y, L, dy) { return { html: L.map(function (c, i) { return v.solid(p + i, '', 30, 30, c, { d: 18, fs: 20 }); }).join(''), at: function (i) { return at(x + (i % 12) * 40, y + Math.floor(i / 12) * (dy || 42)); } }; };

  // step 2: the score of the test
  S[2] = function () {
    var s = '', X = 254, L36 = Array.from({ length: 36 }, function (q, i) { return i < 7 ? 'mint' : i < 22 ? 'clay' : 'sand'; }), F = k.cells36('m2', 272, 330, L36), CX = X + 540, g = function (n, a, b) { return n >= (a < 7 ? 4 : a < 22 ? 4 : 5); };
    s += w.who('Mia', 150, 350, 2, { on: 0, now: ['1@mia', '3@mia'] });
    s += w.card(X, 112, 456, ['The helper', 'Works on long payment cases'], { on: 1, now: ['1@helper'], wait: '@helper' }, NAVY) + w.card(X + 474, 112, 456, ['It reads, then it writes', 'Customer, bill, rules: a report'], { on: 2, now: ['2@asks', '2@report'], wait: '@asks' }, NAVY);
    s += part(text(X, 278, '12 cases, 3 times each', B), KP({ on: 3, now: [], wait: '@twelve' }));
    s += [['7 right', 4, '@seven', 'mint'], ['15 with a wrong report', 4, '@fifteen', 'clay'], ['14 in a circle', 5, '@fourteen', 'sand']].map(function (q, i) { var y = 318 + i * 42; return part('<rect class="hl" x="' + (CX - 12) + '" y="' + (y - 24) + '" width="350" height="40" rx="9"/><rect x="' + CX + '" y="' + (y - 14) + '" width="22" height="22" rx="6" fill="' + { mint: '#8CCBA5', clay: '#C9604A', sand: '#8CC5CC' }[q[3]] + '"/>' + text(CX + 36, y + 5, q[0], B), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); }).join('');
    s += w.term(X, 476, 930, 150, 'One run in the circle', { on: 5, now: [], wait: '@asks' }) + [0, 1, 2].map(function (i) { return w.cmd(X + 12 + i * 306, 552, 300, 'get_policy late-fees', { on: 5, now: ['5@rule'], wait: L(5, '@rule', 0) + i * 350 }); }).join('') + w.cmd(X + 12, 596, 906, 'stop: 6 calls used up, no report', { on: 5, now: ['5@six'], wait: '@six' });
    s += v.scene(F.html, { on: 0 }, 'q2c', d.CAM);
    var cut = { 4: [0, 22], 5: [22, 36] };
    return { s: s, dy: 4, go: d.go(6, function (n) { L36.forEach(function (c, i) { put('m2' + i, n >= (i < 22 ? 4 : 5), F.at(i)); }); }, {
      4: function () { for (var i = 0; i < 22; i++) v.move('m2' + i, true, v.drop(F.at(i), (i < 7 ? L(4, '@seven', 0) + i * 60 : L(4, '@fifteen', 0) + (i - 7) * 50), 340, 80)); },
      5: function () { for (var i = 22; i < 36; i++) v.move('m2' + i, true, v.drop(F.at(i), L(5, '@fourteen', 0) + (i - 22) * 50, 340, 80)); }
    }) };
  };

  // step 3: the kitchen
  S[3] = function () {
    var z = 1.24, X = 744, W = 440, s = t.kit(376, 380, z, { cook: ['1@cook', '5@cook'], timer: ['2@timer'], slips: ['3@orders'], store: ['4@store'], ring: { on: 2, off: 3, wait: '@rings' }, dark: { on: 3, off: 4, wait: '@light' }, id: 'cook3' });
    s += part(label(376, 600, 'Cook'), { on: 0, now: ['1@cook', '3@cook', '5@cook'] }) + part('<g id="jar3"><rect x="470" y="388" width="24" height="26" rx="6" fill="#C97B5F" stroke="#24345A" stroke-width="1.4"/><rect x="468" y="382" width="28" height="9" rx="4" fill="#F3F6FB" stroke="#24345A" stroke-width="1.4"/></g>', { on: 4, wait: '@gives' });
    s += w.card(X, 118, W, ['Without a good kitchen', 'Burned pans, and lost orders'], { on: 1, off: 2, now: ['1@wrong'], wait: '@without' }, BAD) + w.card(X, 118, W, ['A timer rings', 'When a pan stays too long'], { on: 2, now: ['2@timer', '2@pan'], wait: '@timer' }, NAVY) + w.card(X, 236, W, ['The orders hang on a board', 'The cook reads them and goes on'], { on: 3, now: ['3@orders', '3@reads'], wait: '@orders' }, NAVY) + w.card(X, 354, W, ['The store', 'Each thing only one time'], { on: 4, now: ['4@store', '4@one'], wait: '@store' }, NAVY) + w.card(X, 472, W, ['The cook does the same work', 'The kitchen makes it safe'], { on: 5, now: ['5@same', '5@safe'], wait: '@same' }, GREEN);
    return { s: s, dy: 4, go: { 3: function (mv) { var a = L(3, '@reads', 0) - 500; k.fly('cook3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 900, t.toBoard, 1]]); }, 4: function (mv) { var a = L(4, '@gives', 0) + 250; k.fly('jar3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 450, [-60, -84], 1, 'ease-in-out'], [a + 900, [-108, -58], 1]]); } } };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 106, H = 98, R = [['The cook', 'The model', 'It decides the next call', 2, '@cook', '@model', 'model'], ['The kitchen', 'The harness', 'All the code around the model', 2, '@kitchen', '@harness', 'code'], ['The timer, the store', 'A limit, a stop for repeats', 'They end the circle', 3, '@timer', '@limit', 'serve'], ['The orders on the board', 'The saved state', 'All that the run knows so far', 4, '@orders', '@saved', 'doc']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (52 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 52) + ' h' + W + '"/>' + text(X + 28, Y + 35, 'In the kitchen', B) + text(M + 40, Y + 35, 'For the helper', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 52 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 16) + '" width="430" height="66" rx="9"/>' + text(X + 28, y + 57, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 7) + '" width="516" height="84" rx="9"/>' + text(M + 40, y + 42, r[1], B) + k.icon(r[6], M + 508, y + 48), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 75, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 49) + ' H' + (M - 12), [M, y + 49], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 594, 'Different: no part of this harness reads the answer', null, { left: X }), { on: 5, now: ['5@reads'], wait: '@part' });
    return { s: s, dy: 6 };
  };

  // step 5: the harness around the loop, and four limits that go in
  S[5] = function () {
    var s = '', G = at(400, 262), N = ['12 calls', '40,000 tokens', '3 minutes', '5 s for a tool'], LP = at(238, 260, { z: -26 }), P = function (i) { return at(420 + (i % 2) * 176, 218 + Math.floor(i / 2) * 84, { z: -20 }); };
    s += part(label(400, 402, 'The harness'), { on: 1, now: ['1@harness', '5@harness'], wait: '@harness' });
    s += w.card(832, 118, 352, ['The loop stays the same', 'The harness goes around it'], { on: 1, now: ['1@loop', '1@around'], wait: '@loop' }, NAVY) + w.card(832, 236, 352, ['Calls and tokens', 'No run costs too much'], { on: 2, now: ['2@twelve', '3@cost'], wait: '@twelve' }, NAVY) + w.card(832, 354, 352, ['Time', 'For the run, and for each tool'], { on: 4, now: ['4@minutes', '5@five'], wait: '@third' }, NAVY);
    s += w.card(85, 470, 640, ['At a limit, the run ends with a clear reason', 'For example: stop: tokens'], { on: 6, now: ['6@reason'], wait: '@limit' }, GREEN) + w.card(742, 470, 442, ['Then a person takes the case', 'The customer still gets an answer'], { on: 6, now: ['6@person'], wait: '@person' }, GREEN);
    s += v.scene(v.glass('g5', 630, 220, '', { d: 118, r: 30, e: 8, step: 5 }) + v.solid('l5', 'Loop', 150, 130, 'blue', { d: 56, fs: 34 }) + N.map(function (q, i) { return v.solid('n5' + i, q, 164, 66, ['sky', 'sky', 'sand', 'sand'][i], { d: 34, fs: i === 1 ? 20 : 23 }); }).join(''), { on: 0 }, 'q5c', d.CAM);
    var W0 = [[2, '@twelve'], [3, '@forty'], [4, '@three'], [5, '@five']], mv = {};
    W0.forEach(function (q, i) { mv[q[0]] = function () { v.move('n5' + i, true, v.drop(P(i), L(q[0], q[1], 0), 480, 180)); }; });
    mv[1] = function () { v.move('l5', true, v.drop(LP, 200, 520, 160)); var a = Math.max(900, L(1, '@harness', 0)); v.move('g5', true, [[0, at(400, 262, { z: 200, s: .001 })], [a, at(400, 262, { z: 200, s: .001 }), v.OUT], [a + 260, at(400, 262, { z: 200 }), v.IO], [a + 900, G]]); };
    return { s: s, dy: 4, go: d.go(6, function (n) { put('l5', n >= 1, LP); put('g5', n >= 1, G); N.forEach(function (q, i) { put('n5' + i, n >= 2 + i, P(i)); }); }, mv) };
  };

  // step 6: three cases, and what the model reads
  S[6] = function () {
    var s = '', X = 85, W = 1099, Y = 106, H = 106, c = [113, 460], Q = [['The tool finds the bill', 'get_bill BILL-702', 'amount: 162.10, due: June 24', 2, '@finds', '@data', 1], ['The bank has no such bill', 'get_bill BILL-100', 'No record BILL-100', 3, '@bank', '@record', 1], ['It hangs, or sends no data', 'nobody knows', 'FAILED: get_bill gave no answer in 5 s.', 4, '@hangs', '5@failed', 0]];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (54 + 3 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 54) + ' h' + W + '"/>' + text(c[0], Y + 36, 'What happens', B) + text(c[1], Y + 36, 'What the model reads', B), KP({ on: 1, wait: 0 }));
    Q.forEach(function (r, i) { var y = Y + 54 + i * H, m = String(r[5]).match(/^(\d)(@.*)$/), on = m ? +m[1] : r[3], wt = m ? m[2] : r[5]; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 1, wait: 0 })) : '') + part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 12) + '" width="334" height="82" rx="9"/>' + text(c[0], y + 47, r[0], B) + k.small(c[0], y + 80, r[1]), KP({ on: 1, now: [r[3] + r[4]], wait: L(1, '@three', 0) + i * 300 })) + part('<rect x="' + c[1] + '" y="' + (y + 24) + '" width="696" height="58" rx="10" fill="' + (r[6] ? '#0B0F14' : '#5A2018') + '"/><text class="mono" x="' + (c[1] + 20) + '" y="' + (y + 61) + '" style="font-size:22px;fill:' + (r[6] ? '#3DDC55' : '#FFD9CF') + '">' + r[2] + '</text>', KP({ on: on, now: [on + wt], wait: wt })); });
    s += w.card(X, 500, 540, ['“No record” is an answer', 'The bank does not have this bill'], { on: 3, off: '6@invent', now: ['3@real'], wait: '@real' }, GREEN) + w.card(X + 559, 500, 540, ['“Failed” means: nobody knows', 'Do not guess the data'], { on: 5, now: ['5@guess', '6@invent'], wait: '@guess' }, BAD);
    s += w.note(X, 622, 'Texts of the lab, made shorter', { on: 2, wait: '@data' }) + w.card(X, 500, 540, ['Invented: “The bill is $120.00.”', 'It sounds just as sure'], { on: 6, now: ['6@invent'], wait: '@invent' }, BAD);
    return { s: s, dy: 0 };
  };

  // step 7: the list of calls. A repeat goes back; after two, the tools are gone
  S[7] = function () {
    var s = '', G = at(330, 258), N = ['Customer', 'Late fees', 'Returns'], P = function (i) { return at(328, 200 + i * 60, { z: -24 }); }, M0 = at(720, 258), RP = at(720, 258, { z: 90 }), BK = at(560, 336, { z: 40 }), TL = at(1010, 196), WR = at(1010, 312);
    s += part(label(330, 402, 'Calls with a result'), { on: 1, now: ['1@list', '2@list', '6@list'], wait: '@list' }) + part(label(720, 402, 'Model'), { on: 1, now: ['2@model', '4@model'], wait: 0 });
    s += w.card(85, 450, 352, ['Not run again', 'You already have this'], { on: 3, now: ['2@run', '3@have'], wait: '@answers' }, BAD) + w.card(459, 450, 352, ['After two repeats: no tools', 'The model can only write'], { on: 5, now: ['5@repeats', '5@write'], wait: '@two' }, NAVY) + w.card(832, 450, 352, ['A call that failed', 'It can run again'], { on: 6, now: ['6@failed', '6@second'], wait: '@failed' }, GREEN);
    s += part(label(640, 600, 'A text is only a request'), { on: 4, now: ['4@request'], wait: '@text' });
    s += v.scene(v.glass('g7', 270, 230, '', { d: 104, r: 26, e: 8, step: 5 }) + N.map(function (q, i) { return v.solid('n7' + i, q, 180, 50, 'mint', { d: 30, fs: 25 }); }).join('') + v.solid('m7', 'Model', 170, 120, 'violet', { d: 54, fs: 34 }) + v.solid('r7', 'Late fees', 132, 48, 'clay', { d: 28, fs: 25 }) + v.solid('t7', 'Tools', 150, 74, 'sky', { d: 40, fs: 30 }) + v.solid('w7', 'Report', 150, 74, 'mint', { d: 40, fs: 30 }), { on: 0 }, 'q7c', d.CAM);
    var back = function (a) { return [[0, Object.assign({}, M0, { z: 1, s: .001 })], [a, Object.assign({}, M0, { z: 1, s: .001 }), v.OUT], [a + 220, at(660, 250, { z: 80 }), v.IO], [a + 760, at(530, 262, { z: 60 }), v.OUT], [a + 1000, at(560, 262, { z: 70 }), 'ease-in'], [a + 1450, BK]]; };
    return { s: s, dy: 4, go: d.go(6, function (n) { put('g7', n >= 1, G); N.forEach(function (q, i) { put('n7' + i, n >= 1, P(i)); }); put('m7', n >= 1, M0); put('r7', n >= 2 && n < 5, BK); put('t7', n >= 1 && n < 5, TL); put('w7', n >= 5, WR); }, {
      1: function () { v.move('g7', true, [[0, at(330, 258, { ry: -50, z: -160 }), v.OUT], [1000, G]]); N.forEach(function (q, i) { v.move('n7' + i, true, v.drop(P(i), L(1, '@list', 0) + i * 260, 440, 130)); }); },
      2: function () { v.move('r7', true, back(L(2, '@asks', 0))); }, 4: function () { v.move('r7', true, back(L(4, '@ask', 0))); },
      5: function () { var a = L(5, '@takes', 0), b = Math.max(a + 900, L(5, '@write', 0)); v.move('t7', true, [[0, TL], [a, TL, 'ease-in'], [a + 420, at(1180, 120, { z: 40 }), 'ease-in'], [a + 560, at(1220, 100, { z: 40, s: .001 })]]); v.move('r7', true, [[0, BK], [300, BK, 'ease-in'], [560, Object.assign({}, BK, { s: .001, o: 0 })]]); v.move('w7', true, [[0, at(760, 280, { s: .001 })], [b, at(760, 280, { s: .001 }), v.OUT], [b + 260, at(830, 290, { z: 60 }), v.IO], [b + 850, WR]]); }
    }) };
  };

  // step 8: the file, and a new program that reads it
  S[8] = function () {
    var s = '', PR = at(230, 252), G = at(640, 252), IN = function (i) { return at(560 + i * 158, 250, { z: -26 }); }, NP = at(1050, 252), DN = at(230, 292, { z: 20 });
    s += part(label(230, 392, 'Program'), { on: 1, now: ['1@run'], wait: 0 }) + part(label(640, 392, 'The file'), { on: 2, now: ['2@file', '4@file'], wait: '@file' }) + part(label(1050, 392, 'New program'), { on: 4, now: ['4@new'], wait: '@new' });
    s += w.card(85, 446, 352, ['In the file', 'Messages, results, tokens'], { on: 3, now: ['3@messages', '3@results', '3@tokens'], wait: '@messages' }, NAVY) + w.card(459, 446, 352, ['Not again: the calls before', 'Only the open call runs again'], { on: 5, now: ['5@before', '5@open'], wait: '@calls' }, GREEN) + w.card(832, 446, 352, ['A payment needs more', 'A key stops the second one'], { on: 6, now: ['6@payment', '6@key'], wait: '@payment' }, BAD);
    s += part(label(640, 596, 'Save before each call to the model'), { on: 2, now: ['2@before'], wait: '@before' });
    s += v.scene(v.solid('p8', 'Run', 170, 110, 'blue', { d: 56, fs: 36 }) + v.solid('x8', 'Stopped', 170, 110, 'clay', { d: 56, fs: 32 }) + v.glass('g8', 370, 170, '', { d: 106, r: 26, e: 8, step: 5 }) + [0, 1].map(function (i) { return v.solid('c8' + i, 'Call ' + (i + 1), 138, 78, 'mint', { d: 40, fs: 28 }); }).join('') + v.solid('n8', 'Run', 170, 110, 'blue', { d: 56, fs: 36 }), { on: 0 }, 'q8c', d.CAM);
    return { s: s, dy: 6, go: d.go(6, function (n) { put('p8', n === 2 || n === 3, PR); put('x8', n === 1 || n >= 4, DN); put('g8', n >= 2, G); [0, 1].forEach(function (i) { put('c8' + i, n >= 2, IN(i)); }); put('n8', n >= 4, NP); }, {
      1: function () { var a = Math.max(1000, L(1, '@stop', 0)); d.swap('p8', 'x8', v.drop(PR, 200, 520, 160).concat([[a, PR, 'ease-in'], [a + 320, at(230, 300, { z: 20 }), v.OUT], [a + 520, DN]]), a + 200); },
      2: function () { d.swap('x8', 'p8', [[0, DN], [100, DN, v.IO], [500, PR]], 300); v.move('g8', true, v.slide(G, 0, 640, 220)); [0, 1].forEach(function (i) { var a = Math.max(800, L(2, '@writes', 0)) + i * 700; v.move('c8' + i, true, [[0, at(260, 252, { s: .001 })], [a, at(260, 252, { s: .001 }), v.OUT], [a + 240, at(330, 220, { z: 70 }), v.IO], [a + 950, IN(i)]]); }); },
      4: function () { d.swap('p8', 'x8', [[0, PR], [100, PR, 'ease-in'], [420, at(230, 300, { z: 20 }), v.OUT], [620, DN]], 300); v.move('n8', true, v.drop(NP, Math.max(700, L(4, '@new', 0)), 480, 160)); [0, 1].forEach(function (i) { hop('c8' + i, IN(i), L(4, '@reads', 0) + i * 200, 16); }); }
    }) };
  };

  // step 9: the new file, then the swap
  S[9] = function () {
    var s = '', OLD = at(330, 236), NEW = at(790, 236), H1 = at(790, 270), OFF = at(330, 120, { z: -40, s: .001 });
    s += part(label(330, 352, 'C-02.json, the good file'), { on: 2, now: ['2@good', '3@old'], wait: '@good' }) + part(label(790, 352, 'C-02.new'), { on: 3, off: '4@takes', now: ['3@new'], wait: '@new' });
    s += part(arrow('M680,236 H470', [450, 236], GREEN), { on: 4, off: '4@takes+700', cls: 'draw keep', wait: '@complete' });
    s += w.card(85, 410, 540, ['A half file', 'Nobody can read it'], { on: 1, now: ['1@half'], wait: '@half' }, BAD) + w.card(644, 410, 540, ['First write beside it', 'The old one stays as it is'], { on: 3, now: ['3@beside', '3@stays'], wait: '@beside' }, GREEN);
    s += w.card(85, 526, 540, ['Atomic', 'It happens fully, or not at all'], { on: 5, now: ['5@fully', '5@atomic'], wait: '@step' }, NAVY) + w.card(644, 526, 540, ['At each moment', 'One good file is there'], { on: 6, now: ['6@good'], wait: '@moment' }, GREEN);
    s += v.scene(v.solid('h9', 'Half', 170, 70, 'clay', { d: 44, fs: 32 }) + v.solid('o9', 'Call 2', 190, 140, 'mint', { d: 50, fs: 36 }) + v.solid('m9', 'Half', 190, 70, 'sand', { d: 50, fs: 32 }) + v.solid('n9', 'Call 3', 190, 140, 'blue', { d: 50, fs: 36 }), { on: 0 }, 'q9c', d.CAM);
    // sentence 1: the program writes the file, and it stops in the middle
    var PG = at(390, 250);
    s += v.scene(v.solid('p9', 'Program', 230, 104, 'blue', { d: 50, fs: 32 }) + v.solid('p9x', 'Stopped', 230, 104, 'clay', { d: 50, fs: 32 }), { on: 0, off: 2 }, 'p9c', d.CAM) + part(arrow('M520,250 H664', [680, 250], NAVY), { on: 1, off: 2, cls: 'draw keep', wait: '@program' });
    return { s: s, dy: 0, go: d.go(6, function (n) { put('p9', 0, PG); put('p9x', n >= 1, PG); put('h9', n === 1, at(780, 250)); put('o9', n >= 2 && n < 4, OLD); put('m9', n === 3, H1); put('n9', n >= 4, OLD); }, {
      1: function () { var a = L(1, '@writes', -200); d.swap('p9', 'p9x', [[0, at(390, 200, { o: 0 })], [120, at(390, 200, { o: 0 }), 'ease-in'], [600, PG], [a, PG, v.IO], [a + 200, at(390, 238, { z: 40 }), v.IO], [a + 480, PG]], a + 200); v.move('h9', true, v.drop(at(780, 250), L(1, '@half', 0), 480, 160)); }, 2: function () { v.move('o9', true, v.drop(OLD, L(2, '@good', -300), 500, 160)); }, 3: function () { v.move('m9', true, v.drop(H1, L(3, '@new', 0), 480, 150)); },
      4: function () { var a = L(4, '@complete', 0), b = Math.max(a + 700, L(4, '@takes', 0)); d.swap('m9', 'n9', [[0, H1], [a, H1, v.IO], [a + 360, NEW], [b, NEW, v.IO], [b + 300, at(700, 220, { z: 90 }), v.IO], [b + 900, OLD]], a + 340); v.move('o9', true, [[0, OLD], [b, OLD, 'ease-in'], [b + 600, at(330, 130, { z: -40 }), 'ease-in'], [b + 720, OFF]]); }
    }) };
  };
})();

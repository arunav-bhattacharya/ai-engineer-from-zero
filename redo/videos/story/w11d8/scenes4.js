/* Steps 16 to 18: a smaller file, and guessed words by hand (labs/w11/trip_steps.py). Step 21: the load balancer */
(function () {
  var k = KIT, S = k.S, t = k.v8, w = k.work, v = k.studio, d = k.d3, L = k.when, e = k.dw, C = k.nums.C, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, bold = 'font-weight:650';
  var none = function (P) { return Object.assign({}, P, { o: 0 }); }, put = function (id, y, P) { v.move(id, false, [[0, y ? P : none(P)]]); }, at = function (x, y, m) { return Object.assign({ x: x, y: y, rx: -10, ry: -12 }, m); }, q = function (on, wt, now, off) { return { on: on, off: off || 0, wait: wt, now: now || [] }; };

  // step 16: the same weights with 4 bits, and the two trips on one scale (16 GB and 4 GB at 3,350 GB in one second)
  S[16] = function () {
    var s = '', BIG = at(210, 250), SM = at(470, 250), u = 88, X = 680;
    s += part(text(96, 134, 'The first way: a smaller file', B), KP(q(1, '@first', ['1@smaller']))) + part(label(238, 372, '16 bits for each weight'), q(1, '@file', ['2@sixteen'])) + part(label(470, 372, '4 bits'), q(2, '@four', ['2@four', '3@quarter']));
    s += e.sheet(652, 110, 532, 288, q(1, '@trips')) + e.tx(680, 144, 'One trip of the weights', q(1, '@trips'), B) + e.bar(X, 202, 4.78 * u, 50, C.violet, '16 GB: 5 thousandths of a second', q(1, '@trips', ['1@cheaper'])) + e.tx(X, 262, 'With 4 bits', q(2, '@four'), B) + e.ask(X + 55, 308, q(2, '@four', [], '3@only'), 110, 50) + e.bar(X, 308, 1.195 * u, 50, C.green, '4 GB', q(3, '@only', ['3@quarter'])) + e.tx(X + 124, 308, 'a quarter of the bytes', q(3, '@quarter')) + e.tx(X, 368, 'So more trips fit into one second', q(3, '@bytes'), { c: 'k' });
    s += e.duo(96, 426, 532, 'Quantization', 'Each weight gets fewer bits', q(2, '@called', ['2@quantization']), C.violet, q(2, '@called')) + e.duo(652, 426, 532, 'Test it', 'The answers can get a little worse', q(3, '@test', ['3@test']), C.clay, q(3, '@worse'));
    s += e.duo(96, 536, 1088, 'The second way: fewer trips', 'It comes next', q(1, '@two', ['1@two']), '#8793AC', q(1, '@ways'));
    s += v.scene(v.solid('kw11', 'Weights', 190, 150, 'violet', { d: 88, fs: 32 }) + v.solid('ks11', 'Weights', 118, 62, 'violet', { d: 38, fs: 24 }), { on: 0 }, 'q11c', d.CAM);
    return { s: s, dy: 0, go: d.go(3, function (n) { put('kw11', 1, BIG); put('ks11', n >= 2, SM); }, {
      2: function () { var a = L(2, '@four', 0); v.move('ks11', true, [[0, at(210, 250, { z: 10, s: .001 })], [a, at(210, 250, { z: 10, s: .001 }), v.OUT], [a + 260, at(250, 250, { z: 80, s: 1.2 }), v.IO], [a + 900, SM]]); }
    }) };
  };

  // step 17: three words, three trips; then all words at once; then the small model guesses
  S[17] = function () {
    var s = '', G = ['your', 'payment', 'is', 'open'], X0 = 316, U = 290, i, ys = 196;
    s += e.sheet(96, 110, 1088, 166, q(1, 0)) + e.tx(120, 138, 'One word after the other', q(1, 0), B) + e.tx(120, ys + 12, 'Large model', q(1, 0));
    for (i = 0; i < 3; i++) { var on = i ? 2 : 1; s += e.bar(X0 + i * U, ys + 12, 128, 50, C.violet, 'trip ' + (i + 1), i === 2 ? q(2, '@three', ['3@trips']) : q(1, i ? '@own' : '@each', ['3@trips'])) + w.ar('M' + (X0 + i * U + 134) + ',' + (ys + 12) + ' h12', [X0 + i * U + 156, ys + 12], i === 2 ? q(3, 0) : q(i ? 2 : 1, i ? '@two' : '@word')) + (i === 2 ? e.ask(X0 + i * U + 208, ys + 12, q(2, '@three', ['2@cannot'], 3), 98, 46) : '') + e.at(X0 + i * U + 208, ys + 12, 'word ' + (i + 1), C.green, i === 2 ? q(3, 0, ['3@words']) : q(i ? 2 : 1, i ? '@two' : '@word', i ? ['2@two', '2@without'] : []), 98, 46); }
    s += e.tx(X0 + 2 * U, 258, 'needs word 2', q(2, '@cannot', []), { c: 'k' }) + e.at(1108, 138, '3 trips', 0, q(3, '@trips', ['3@trips']), 110, 42);
    s += e.duo(96, 312, 1088, 'Why does each word need its own trip?', 'The second way: fewer trips', q(1, '@why', ['1@why'], 4), C.navy, q(1, '@why', [], 4)) + e.duo(96, 416, 1088, 'Word 3 comes after word 2', 'Without word 2, the model cannot begin', q(2, '@after', ['2@without'], 4), C.clay, q(2, '@without', [], 4));
    s += e.sheet(96, 296, 1088, 114, q(4, 0)) + e.tx(120, 324, 'All words are there', q(4, 0), B) + e.tx(120, 370, 'Large model', q(4, 0));
    for (i = 0; i < 4; i++) s += e.at(X0 + 49 + i * 108, 370, 'word ' + (i + 1), 0, q(4, L(4, '@words', 0) + i * 130, ['4@already']), 98, 46);
    s += w.ar('M' + (X0 + 432) + ',370 h24', [X0 + 470, 370], q(4, '@take')) + e.bar(X0 + 482, 370, 128, 50, C.violet, 'trip 1', q(4, '@one', ['4@one'])) + e.at(1108, 324, '1 trip', C.green, q(4, '@trip', ['4@trip']), 110, 42);
    s += e.sheet(96, 430, 1088, 176, q(5, 0)) + k.llm(186, 494, .66, 'sm17', q(5, 0, ['5@small']), 'Small model') + e.tx(X0, 462, 'It guesses the next four words', q(5, '@guesses'), B);
    for (i = 0; i < 4; i++) s += e.ask(X0 + 76 + i * 166, 516, q(5, L(5, '@four', 0) + i * 140, [], '6@' + G[i]), 152, 52) + e.at(X0 + 76 + i * 166, 516, G[i], C.teal, q(6, '@' + G[i], ['6@' + G[i]]), 152, 52);
    s += e.tx(X0, 578, 'Few weights: each of its trips is short', q(5, '@fast', []), { c: 'k' }) + w.note(1184, 632, 'Our example', q(5, '@guesses'), 'end');
    return { s: s, dy: 0 };
  };

  // step 18: one trip of the large model checks the four guesses
  S[18] = function () {
    var s = '', G = ['your', 'payment', 'is', 'open'], O = ['your', 'payment', 'was', '?'], X = function (i) { return 428 + i * 186; }, y = [198, 278, 396], W = 152, i;
    s += e.sheet(96, 110, 1088, 326, { on: 0 }) + e.rule(116, 154, 1048, { on: 0 }) + [0, 1, 2, 3].map(function (j) { return e.tx(X(j), 134, 'Place ' + (j + 1), Object.assign({ on: 0 }, { now: j === 0 ? ['3@one'] : j === 1 ? ['3@two'] : j === 2 ? ['4@place'] : [] }), { a: 'middle', s: bold }); }).join('');
    s += e.tx(120, y[0] - 14, 'Small model:', { on: 0 }, B) + e.tx(120, y[0] + 18, 'its guess', { on: 0 }, { c: 'k' }) + e.tx(120, y[1] - 14, 'Large model:', q(1, '@large'), B) + e.tx(120, y[1] + 18, 'its own word', q(1, '@large'), { c: 'k' }) + e.tx(120, y[2], 'What stays', q(1, '@keeps'), B);
    var K = ['@your', '@payment'];
    for (i = 0; i < 4; i++) s += e.at(X(i), y[0], G[i], C.teal, { on: 0, off: i === 3 ? '5@goes' : 0, now: ['1@known'].concat(i < 2 ? ['3' + K[i]] : i === 2 ? ['4@is', '5@wrong'] : ['5@guess']) }, W, 54);
    s += e.at(X(3), y[0], 'open', 0, q(5, '@goes', []), W, 54);
    for (i = 0; i < 3; i++) s += e.ask(X(i), y[1], q(1, L(1, '@checks', 0) + i * 120, ['2@own'], i < 2 ? '3' + K[i] : '4@was'), W, 54) + e.at(X(i), y[1], O[i], C.violet, i < 2 ? q(3, K[i], ['3' + K[i]]) : q(4, '@was', ['4@was']), W, 54);
    s += e.ask(X(3), y[1], q(1, L(1, '@checks', 0) + 360, ['2@own'], '5@wrong'), W, 54) + e.tx(X(3), y[1], 'of no use', q(5, '@use'), { a: 'middle', c: 'k' });
    s += [0, 1].map(function (j) { return w.ok(X(j) + 62, y[0] - 26, q(3, '@same', [], 0)) + e.at(X(j), y[2], G[j], C.green, q(3, '@stay', ['3@stay', '7@good']), W, 54); }).join('') + w.no(X(2) + 62, y[0] - 26, q(4, '@is')) + e.at(X(2), y[2], 'was', C.green, q(4, '@takes', ['4@takes', '7@own']), W, 54) + e.tx(X(3), y[2], 'out', q(5, '@goes'), { a: 'middle', c: 'k' });
    // the trip
    s += e.bar(X(0) - 76, 334, X(3) - X(0) + 152, 36, C.violet, 'one trip for all four places', q(1, '@one', ['1@one', '2@trip']));
    s += e.sheet(96, 452, 1088, 76, q(6, 0)) + e.tx(120, 490, 'Words from this one trip', q(6, 0), B) + e.ask(470, 490, q(6, '@many', ['6@many'], '7@three'), 90, 46) + e.res(470, 490, 3, q(7, '@three', ['7@three']), 90) + e.tx(540, 490, '2 guesses + 1 own word', q(7, '@guesses')) + e.tx(842, 490, 'Without guesses:', q(7, '@without'), {}) + e.at(1108, 490, '3 trips', 0, q(7, '@needs', ['7@trips']), 110, 44);
    s += e.duo(96, 546, 532, 'The text does not change', 'Each word is a word of the large model', q(8, '@text', ['8@text']), C.green, q(8, '@each')) + e.duo(652, 546, 532, 'Good with few users', 'With a full chip, it costs too much', q(9, '@helps', ['9@few']), C.navy, q(9, '@full'));
    return { s: s, dy: 0 };
  };

  // step 21: two more servers, the load balancer in front of them, and the alert
  S[21] = function () {
    var s = k.list8([{ q: [0, 0], a: [0, 0] }, { q: [0, 0], a: [0, 0] }, { now: ['1@three'], q: [1, '@what'], a: [3, '@starts'] }, { now: ['7@four'], q: [7, '@how'], a: [8, '@alert'] }]), PX = 566, PW = 618, SX = [668, 875, 1082], l = function (y, n, a, o) { return w.src(PX + 12, y, PW - 24, n, a, o); }, WAY = SX.map(function (x) { return 'M875,180 C875,212 ' + x + ',196 ' + x + ',226'; });
    s += w.card(PX, 106, 302, ['More places', 'Each word too slow'], { on: 2, off: '4@front', now: ['2@places', '2@slow'], wait: '@places' }, BAD) + w.card(PX + 316, 106, 302, ['A smaller file', 'It needs a new test'], { on: 2, off: '4@front', now: ['2@smaller', '2@test'], wait: '@smaller' }, BAD);
    s += part(k.known('service', 740, 142, 64) + text(786, 138, 'Load balancer', B) + text(786, 168, 'A server with few users gets it', { c: 'k' }), KP(q(4, '@load', ['4@load', '5@program']))) + WAY.map(function (p, i) { return w.ar(p, [SX[i], 238], q(5, L(5, '@sends', 0) + i * 160), NAVY, { a: 90 }); }).join('') + [0, 1, 2, 3, 4, 5].map(function (i) { return k.dot('rq' + i, '#2F74DA'); }).join('');
    s += SX.map(function (x, i) { return part(k.small(x, 380, ['5 users', '5 users', '6 users'][i], 'middle'), KP(q(6, '@five'))); }).join('');
    s += w.ide(PX, 400, PW, 108, 'alert.yml', { on: 8, now: ['8@alert'], wait: '@adds' }, 'the alert') + l(476, 3, 'expr: vllm:num_requests_waiting &gt; 0', { on: 8, now: ['8@waits'], wait: '@request' });
    s += w.pr(PX, 524, PW, 104, 'Two more servers at noon', 92, { on: 9, now: [], wait: '@teammate' }) + w.approved(PX + 20, 602, 'Kate approved these changes', { on: 9, wait: '@yes' }) + part(label(0, 590, 'The first word is fast', null, { left: 85 }), { on: 9, now: ['9@fast'], wait: '@fast' });
    s += v.scene(SX.map(function (x, i) { return v.solid('s14' + i, 'Server ' + (i + 1), 164, 92, i ? 'mint' : 'blue', { d: 46, fs: 28 }); }).join(''), { on: 0 }, 'q14c', d.CAM);
    var P = function (i) { return { x: SX[i], y: 296, rx: -10, ry: -12 }; }, send = function (mv) { [0, 1, 2, 3, 4, 5].forEach(function (i) { k.along('rq' + i, WAY[i % 3], mv, L(5, '@sends', 0) + 300 + i * 330, 620); }); }, quiet = function () { [0, 1, 2, 3, 4, 5].forEach(function (i) { k.see('rq' + i, 0); }); };
    var go = d.go(9, function (n) { SX.forEach(function (x, i) { put('s14' + i, n >= (i ? 3 : 1), P(i)); }); if (n !== 5) quiet(); }, { 1: function () { v.move('s140', true, v.drop(P(0), L(1, '@what', 0), 460, 140)); }, 3: function () { [1, 2].forEach(function (i) { v.move('s14' + i, true, v.drop(P(i), L(3, i === 1 ? '@two' : '@more', 0), 460, 140)); }); } }), g5 = go[5];
    go[5] = function (mv) { g5(mv); send(mv); }; return { s: s, dy: 0, go: go };
  };
})();

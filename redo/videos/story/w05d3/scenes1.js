/* Steps 2 to 9: the changed line, two libraries (steps 3 and 4 only), what the model does, two directions, the label, run or rent, the length of a vector. */
(function () {
  var k = KIT, S = k.S, t = k.w6, w = k.work, v = k.studio, d = k.d3, L = t.L, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = w.KP, B = w.B, TEAL = '#5E9698', BLUE = '#8DA3C4', VIO = '#84749B';
  var gone = { x: 640, y: 300, o: 0 };

  // step 2: the issue, the diff, the two lines that are different
  S[2] = function () {
    var s = '', X = 254, W = 418, R = 700, V = 484, y = function (i) { return 356 + i * 38; };
    s += w.who('Sam', 150, 350, 2, { on: 0, now: ['1@sam', '3@sam'] });
    s += w.issue(X, 106, W, 284, 'Bot reads wrong pages', 214, { on: 2, now: ['2@issue'], wait: '@issue' }, { repo: 'bill-app / help-bot', by: 'yesterday' }) + w.comment(X + 16, 240, W - 32, 'support', [['Asked', 'Can I skip the late fee?', { on: 2, wait: '@says' }], ['Page used', 'Debit card', { on: 2, now: ['2@wrong'], wait: '@wrong' }, '#8E4636']], { on: 2, wait: '@github' });
    s += w.term(R, 106, V, 170, 'Terminal', { on: 3, now: ['3@compares'], wait: '@tests' }) + w.cmd(R + 12, 178, V - 24, '$ uv run pytest -q', { on: 3, wait: '@tests' }) + w.cmd(R + 12, 214, V - 24, '18 passed', { on: 3, now: ['3@pass'], wait: '@pass' }) + w.cmd(R + 12, 250, V - 24, '$ git diff HEAD~1 config.toml', { on: 3, now: ['3@compares'], wait: '@compares' });
    s += w.ide(R, 292, V, 306, 'config.toml', { on: 3, wait: '@version' }, 'the last change');
    [['[pages]', 1, 0, 3], ['model = ' + C.s('"nomic-embed-text"'), 2, 0, 3, ['5@pages', '5@old']], ['', 3, 0, 3], ['[questions]', 4, 0, 3], ['model = ' + C.s('"nomic-embed-text"'), 5, 'del', 3, ['4@another']], ['model = ' + C.s('"embeddinggemma-2"'), 5, 'add', 4, ['4@new', '4@name']]].forEach(function (q, i) { if (q[0]) s += w.src(R + 12, y(i) + 14, V - 24, q[1], q[0], { on: q[3], now: q[4] || [], wait: q[3] === 4 ? '@new' : '@version' }, q[2]); });
    s += part(label(X + W / 2, 440, 'Two different names'), { on: 5, now: ['5@old'], wait: '@old' }) + w.note(X, 634, 'Example names and numbers', { on: 2, wait: '@says' });
    var A2 = { x: 470, y: 250, rx: -14 }, put2 = function (y) { v.move('a2', false, [[0, y ? A2 : Object.assign({}, A2, { o: 0 })]]); };
    s += v.scene(v.solid('a2', 'Help bot', 280, 104, 'blue', { d: 50, fs: 34, r: 20 }), { on: 0, off: '2@issue' }, 'q2c', d.CAM);
    return { s: s, dy: 6, go: d.go(5, function (n) { put2(n >= 1); }, { 1: function () { v.move('a2', true, v.drop(A2, L(1, '@runs', -100), 640, 140)); } }) };
  };

  // step 3: one number in two libraries
  S[3] = function () {
    var s = '', G = { x: 313, y: 396, f: 1.25 }, T = { x: 967, y: 396, f: 1.25 }, c4 = t.shelf(G, 2, 84), t4 = t.shelf(T, 2, 84), U = 34, V = 6, bk = t.at(G, U + 11, V + 4, 56), from = t.at(G, 58, 48, 34), OFF = [from[0] - bk[0], from[1] - bk[1]], WAY = [-112, 0];
    // Sam starts between the two libraries, then he stands at shelf 40 of the city, then he walks to shelf 40 of his town
    s += t.fig({ x: 640, y: 486, f: 1.3 }, 0, 0, { on: 0, off: '2@city', now: ['1@sam'] }, k.CAST.Sam) + t.tag(640, 526, 'Sam', { on: 0, off: '2@city', now: ['1@sam'] });
    s += t.room(G, { on: 0 }, Object.assign({ fs: 20 }, t.CITY), ['1@libraries', '2@library']) + t.tag(G.x, 574, 'City library', { on: 2, now: ['2@city'], wait: '@city' }) + t.ring(G, 2, { on: 2, wait: '@stands' }) + t.tag(0, 134, 'Shelf 40: water taps', { on: 2, now: ['2@forty'], wait: '@stands' }, { left: 250, from: [c4[0] + 16, 154], to: [c4[0] + 16, c4[1]] });
    s += t.fig(G, U, V, { on: 2, off: '3@goes', now: ['2@he'], wait: '@city' }, Object.assign({}, k.CAST.Sam, { pose: 'type' })) + part('<g id="book3">' + '<g transform="translate(' + bk[0] + ' ' + bk[1] + ') skewY(10)"><rect x="-11" y="-15" width="24" height="30" rx="2.4" fill="#F7F5F1" stroke="#4A5E82" stroke-width="1.2"/><rect x="-13" y="-15" width="23" height="30" rx="2.4" fill="#8DA3C4" stroke="#4A5E82" stroke-width="1.2"/><path d="M-9,-14.500 V14.500" stroke="#6E86AB" stroke-width="2"/><rect x="-5" y="-9" width="11" height="6" rx="1" fill="#fff"/></g>' + '</g>', KP({ on: 2, off: '3@goes', now: ['2@book'], wait: '@finds' }));
    s += part('<rect class="hl" x="597" y="285" width="86" height="66" rx="16"/><rect class="sheet" x="604" y="292" width="72" height="52" rx="6"/>' + text(640, 326, '40', { a: 'middle', s: t.bold }), KP({ on: 2, now: ['2@forty', '3@forty', '5@number'], wait: '@forty' })) + t.go('M534,318 H580', [594, 318], { on: 2, wait: '@forty' });
    s += t.room(T, { on: 0 }, Object.assign({ fs: 20 }, t.TOWN), ['1@libraries', '3@town']) + t.tag(T.x, 574, 'Library of his town', { on: 3, now: ['3@town'], wait: '@town' }) + t.go('M688,318 H728', [742, 318], { on: 3, wait: '@walks' });
    s += t.ring(T, 2, { on: 3, wait: '@forty' }) + '<g id="sam3">' + t.fig(T, U, V, { on: 3, off: '4@full', now: ['3@he'], wait: '@small' }, k.CAST.Sam) + t.fig(T, U, V, { on: 4, now: ['4@full'], wait: '@full' }, Object.assign({}, k.CAST.Sam, { pose: 'sad' })) + '</g>' + t.tag(0, 134, 'Shelf 40: cook books', { on: 4, now: ['4@cook'], wait: '@cook' }, { right: 1184, from: [t4[0] + 16, 154], to: [t4[0] + 16, t4[1]] });
    s += t.tag(640, 622, 'Each library has its own system', { on: 5, now: ['5@system'], wait: '@system' });
    return { s: s, go: { 2: function (mv) { var a = t.L(2, '@book', -100); k.fly('book3', mv, [[0, OFF, 1], [a, OFF, 1, 'ease-in-out'], [a + 800, [0, 0], 1]]); }, 3: function (mv) { var a = t.L(3, '@walks', -100); k.fly('sam3', mv, [[0, WAY, 1], [a, WAY, 1, 'ease-in-out'], [a + 1000, [0, 0], 1]]); } } };
  };

  // step 4: the parts and their names
  S[4] = function () {
    var s = '', X = 85, W = 1099, M = 634, Y = 112, H = 118, R = [['A library with its own system', 'Embedding model', 'It gives each text a place', 2, '@library', '@embedding', 'model'], ['The number of a shelf', 'Vector', 'The list of numbers of one text', 3, '@number', '@vector', 'data'], ['Two libraries', 'Two models', 'One for pages, one for questions', 4, '@libraries', '@models', 'model']];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (58 + 3 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 58) + ' h' + W + '"/>' + text(X + 28, Y + 38, 'In the story', B) + text(M + 40, Y + 38, 'In the help bot', B), KP({ on: 0 }));
    R.forEach(function (r, i) { var y = Y + 58 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '');
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y + 24) + '" width="430" height="70" rx="9"/>' + text(X + 28, y + 67, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + part('<rect class="hl" x="' + (M + 22) + '" y="' + (y + 12) + '" width="516" height="94" rx="9"/>' + text(M + 40, y + 52, r[1], B) + k.icon(r[6], M + 508, y + 58), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(M + 40, y + 86, r[2], { on: r[3], wait: r[5] + '+400' }, { c: 'k' }) + w.ar('M546,' + (y + 59) + ' H' + (M - 12), [M, y + 59], { on: r[3], now: [r[3] + r[5]], wait: r[5] }); });
    s += part(label(0, 588, 'Different: nobody can explain each number', null, { left: X }), { on: 5, now: ['5@nobody'], wait: '@nobody' });
    return { s: s, dy: 6 };
  };

  // step 5: a text goes into the box of glass, a row of numbers comes out
  S[5] = function () {
    var s = '', G = { x: 632, y: 232, rx: -10, ry: -16 }, N = ['0.010', '0.007', '−0.163', '...'], out = function (i) { return { x: 880 + i * 92, y: 232, rx: -10, ry: -16, z: 0 }; }, IN = { x: 205, y: 232, rx: -10, ry: -16 }, MID = v.on(G, { x: 0, y: 0, z: -40 }), BAR = function (y) { return { x: 470, y: y, rx: -12, ry: -9 }; }, ch = function (i) { return { x: 205, y: 172 + i * 62, rx: -10, ry: -16 }; };
    s += part(label(632, 372, 'Embedding model'), { on: 1, now: ['1@embedding', '3@smaller'], wait: '@embedding' }) + part(label(205, 372, 'Text'), { on: 1, now: ['1@text'], wait: '@text' }) + part(label(1018, 372, 'Vector: 768 numbers'), { on: 1, now: ['1@vector', '2@seven'], wait: '@vector' });
    s += w.txt(96, 466, '3 words', { on: 2, wait: '@words' }) + w.txt(96, 536, '3 paragraphs', { on: 2, wait: '@paragraphs' }) + part(label(470, 598, 'Always the same length'), { on: 2, now: ['2@paragraphs'], wait: '@paragraphs+500' });
    s += w.card(742, 424, 442, ['It writes no words', 'Much smaller than a chat model'], { on: 3, now: ['3@writes', '3@smaller'], wait: '@writes' }, VIO) + w.card(742, 534, 442, ['Same text, same vector', 'So make it one time, and save it'], { on: 4, now: ['4@same', '4@saves'], wait: '@same' }, GREEN);
    s += v.scene(v.glass('g5', 268, 212, '<svg class="a" style="left:-110px;top:-95px;overflow:visible;transform:translateZ(-52px)" width="220" height="190" viewBox="-110 -95 220 190">' + k.net('net5') + '</svg>', { d: 104, r: 30, e: 9, step: 5 }) + d.piece('t5', 190, 116, 30, 16, 'violet', '<div class="a" style="inset:0;display:flex;align-items:center;justify-content:center;font-size:25px;font-weight:650;color:#2A2147"><span class="t">Help page</span></div>') + [0, 1, 2].map(function (i) { return v.solid('c5' + i, 'Chunk ' + (i + 1), 170, 48, 'violet', { d: 26, fs: 22 }); }).join('') + N.map(function (q, i) { return v.solid('n5' + i, q, 84, 74, 'sky', { d: 30, fs: 22 }); }).join('') + v.solid('b5a', '768 numbers', 400, 42, 'sky', { d: 30, fs: 22 }) + v.solid('b5b', '768 numbers', 400, 42, 'sky', { d: 30, fs: 22 }), { on: 0 }, 'g5c', d.CAM);
    var put = function (id, y, P) { v.move(id, false, [[0, y ? P : Object.assign({}, P, { o: 0 })]]); };
    return { s: s, dy: 6, go: d.go(5, function (n) { put('g5', 1, G); put('t5', n < 5, IN); [0, 1, 2].forEach(function (i) { put('c5' + i, n >= 5, ch(i)); }); N.forEach(function (q, i) { put('n5' + i, n >= 1, out(i)); }); put('b5a', n >= 2, BAR(460)); put('b5b', n >= 2, BAR(530)); }, {
      1: function () { var a = L(1, '@text', 0), b = Math.max(a + 1500, L(1, '@vector', 100)); v.move('g5', true, [[0, Object.assign({}, G, { ry: -52, z: -160 }), v.OUT], [1100, G]]);
        // the text goes through the box and comes back to its place, the numbers come out at the other side
        v.move('t5', true, [[0, Object.assign({}, IN, { x: IN.x - 90, o: 0 })], [200, Object.assign({}, IN, { x: IN.x - 90, o: 0 }), v.OUT], [700, IN], [a, IN, v.IO], [a + 900, Object.assign({}, MID, { s: .8 }), v.IO], [a + 1300, Object.assign({}, MID, { s: .8 }), v.IO], [a + 2200, IN]]);
        N.forEach(function (q, i) { var Z = out(i), M = Object.assign({}, MID, { s: .5, o: 0 }), c = b + i * 170; v.move('n5' + i, true, [[0, M], [c, M, v.OUT], [c + 120, Object.assign({}, MID, { s: .6 }), v.OUT], [c + 800, Z]]); }); },
      2: function () { v.move('b5a', true, v.slide(BAR(460), L(2, '@words', 0), 620, -260)); v.move('b5b', true, v.slide(BAR(530), L(2, '@paragraphs', 0), 620, -260)); },
      5: function () { var a = L(5, '@cut', 0); v.move('t5', true, [[0, IN], [a, IN, v.IO], [a + 260, Object.assign({}, IN, { z: 60 })], [a + 261, Object.assign({}, IN, { z: 60, s: .001 })]]); [0, 1, 2].forEach(function (i) { var A = Object.assign({}, IN, { y: IN.y + (i - 1) * 42, z: 60 }); v.move('c5' + i, true, [[0, Object.assign({}, A, { o: 0 })], [a + 259, Object.assign({}, A, { o: 0 })], [a + 260, A, v.OUT], [a + 900, ch(i)]]); }); N.forEach(function (q, i) { var Z = out(i), b = L(5, '@own', 0) + i * 90; v.move('n5' + i, true, [[0, Z], [b, Z, v.IO], [b + 220, Object.assign({}, Z, { y: Z.y - 18 }), v.IO], [b + 480, Z]]); }); }
    }) };
  };

  // step 6: the floor of the opening. One model points to the right page, another model does not
  S[6] = function () {
    var P = { x: 890, y: 392, rx: 56, s: .82 }, F = d.floor('f6', P, d.arrow('f6a', 330, 38, 'blue') + d.arrow('f6b', 330, 38, 'clay')), s = '', X = 85, W = 432, g0 = F.deg(0), g1 = 12, R = [['Late fees', '0.83', '0.1'], ['AutoPay', '0.57', '0.1'], ['Your PIN', '0.44', '0.0'], ['Debit card', '0.41', '0.2']];
    s += w.paper(X, 112, W, 262, 'Score of each chunk', NAVY, { on: 3, now: ['3@score'], wait: '@score' }) + R.map(function (q, i) { return w.row(X, 208 + i * 44, W, q[0], '', { on: 3, now: i ? [] : ['3@higher'], wait: L(3, '@score', 0) + i * 160 }) + part(text(X + W - 24, 208 + i * 44, q[1], { a: 'end', s: w.bold }), KP({ on: 3, off: '6@score', wait: L(3, '@score', 0) + 200 + i * 160 })) + part(text(X + W - 24, 208 + i * 44, 'noise', { a: 'end', c: 'badt' }), KP({ on: 6, wait: '@score+450' })); }).join('');
    s += part(label(0, 134, 'Can I skip the late fee?', null, { left: 754 }), { on: 2, now: ['2@question'], wait: '@question' });
    s += w.card(X, 398, W, ['Old model: 768 numbers', 'New model: 768 numbers'], { on: 5, now: ['5@both', '5@compare'], wait: '@both' }, BAD) + part(label(0, 538, 'Same length: no error', null, { left: X }), { on: 5, now: ['5@still'], wait: '@still' });
    s += w.chip(X, 588, 632, 'ERROR: different vector dimensions 768 and 1536', { on: 7, now: ['7@error'], wait: '@another' });
    s += part(label(960, 614, 'One model'), { on: 2, off: 4, now: ['2@model'], wait: '@model' }) + part(label(960, 614, 'Another model'), { on: 4, now: ['4@another'], wait: '@another+400' });
    s += v.scene(F.html, { on: 0 }, 'f6c', d.CAM);
    var A = function (r, o) { return F.arrow(r, o ? {} : { o: 0 }); };
    return { s: s, dy: 6, go: d.go(7, function (n) { F.rest({ good: n >= 2 && n < 4 }); v.move('f6a', false, [[0, A(n < 2 ? -90 : g0, n > 0 && n < 4)]]); v.move('f6b', false, [[0, A(-g1, n >= 4)]]); }, {
      1: function () { var a = L(1, '@arrow', 0); v.move('f6', true, [[0, Object.assign({}, P, { rx: 74, z: -200 }), v.OUT], [1100, P]]); v.move('f6a', true, [[0, F.arrow(-90, { s: .2, o: 0 })], [a, F.arrow(-90, { s: .2, o: 0 }), v.OUT], [a + 160, F.arrow(-90, { s: .5 }), v.OUT], [a + 700, A(-90, 1)]]); },
      2: function () { var a = L(2, '@points', -200); v.move('f6a', true, [[0, A(-90, 1)], [a, A(-90, 1), v.IO], [a + 700, A(g0 - 4, 1), v.IO], [a + 1000, A(g0, 1)]]); F.turn(0, a + 900); },
      4: function () { var a = L(4, '@directions', 0), way = [[0, A(g0, 1)], [a, A(g0, 1), v.IO], [a + 1200, A(-g1 + 6, 1), v.IO], [a + 1600, A(-g1, 1)]]; d.swap('f6a', 'f6b', way, a + 600); },
      6: function () { var a = L(6, '@noise', -200); v.move('f6b', true, [[0, A(-g1, 1)], [a, A(-g1, 1), v.IO], [a + 260, A(-g1 - 9, 1), v.IO], [a + 560, A(-g1 + 7, 1), v.IO], [a + 900, A(-g1, 1)]]); }
    }) };
  };

  // step 7: each text gets its label as a solid block in front
  S[7] = function () {
    var s = '', T = [[210, 'Chunk', 'search_document:', 'You can skip one late fee every 12 months.', 640, '@chunk', '@document'], [342, 'Question', 'search_query:', 'Can I skip the late fee?', 400, '@question', '@query']], P = function (i, x, W) { return { x: x + W / 2, y: T[i][0], rx: -12, ry: -7 }; }, LW = 268, X0 = 96;
    s += T.map(function (q, i) { return w.txt(X0, q[0] - 48, q[1], { on: 0, now: [] }, B); }).join('');
    s += w.txt(X0 + LW + 24, 294, 'Short: it asks', { on: 3, wait: '@short' }, { c: 'k' }) + w.txt(X0 + LW + 24, 162, 'Longer: it tells', { on: 3, wait: '@longer' }, { c: 'k' }) + part(label(1010, 342, 'These two belong together'), { on: 4, now: ['4@together'], wait: '@together' });
    s += w.paper(X0, 470, 620, 150, 'Score of the right chunk', NAVY, { on: 5, now: [], wait: '@test' }) + w.row(X0, 562, 620, 'With both labels', '0.83', { on: 5, wait: '@test+300' }) + w.row(X0, 602, 620, 'Question without its label', '0.81', { on: 5, now: ['5@down'], wait: '@score' }, w.BAD);
    s += part(label(0, 492, 'No error', null, { left: 748 }), { on: 5, now: ['5@error'], wait: '@error' }) + w.note(748, 552, 'Real run: nomic-embed-text', { on: 5, wait: '@score' }) + part(label(0, 598, 'Read the page of your model', null, { left: 748 }), { on: 6, now: ['6@read'], wait: '@read' });
    s += v.scene(T.map(function (q, i) { return v.solid('t7' + i, q[3], q[4], 58, i ? 'sky' : 'sand', { d: 34, fs: 24 }) + v.solid('l7' + i, q[2], LW, 58, 'violet', { d: 34, fs: 24 }); }).join(''), { on: 0 }, 'q7c', d.CAM);
    var A = [0, 1].map(function (i) { return P(i, X0, T[i][4]); }), Z = [0, 1].map(function (i) { return P(i, X0 + LW + 12, T[i][4]); }), LP = [0, 1].map(function (i) { return P(i, X0, LW); }), off = function (i) { return Object.assign({}, LP[i], { y: LP[i].y - 90, z: 160, o: 0 }); };
    return { s: s, dy: 6, go: d.go(6, function (n) { [0, 1].forEach(function (i) { v.move('t7' + i, false, [[0, n < 1 ? A[i] : Z[i]]]); v.move('l7' + i, false, [[0, n < 1 ? off(i) : LP[i]]]); }); }, {
      1: function () { [0, 1].forEach(function (i) { var a = L(1, '@label', i * 220); v.move('t7' + i, true, v.slide(A[i], 100 + i * 260, 620, -300).concat([[a - 300, A[i], v.IO], [a + 250, Z[i]]])); v.move('l7' + i, true, [[0, off(i)], [a, off(i), v.IN], [a + 420, LP[i], v.OUT], [a + 500, Object.assign({}, LP[i], { y: LP[i].y - 4 }), 'ease-in'], [a + 580, LP[i]]]); }); },
      4: function () { [0, 1].forEach(function (i) { var a = L(4, '@labels', 0) + i * 180; v.move('l7' + i, true, [[0, LP[i]], [a, LP[i], v.IO], [a + 260, Object.assign({}, LP[i], { z: 50 }), v.IO], [a + 560, LP[i]]]); }); },
      5: function () { var a = L(5, '@leaves', 0), b = Math.max(a + 2600, L(5, '@error', 300)); v.move('l71', true, [[0, LP[1]], [a, LP[1], v.IO], [a + 600, off(1)], [b, off(1), v.IN], [b + 420, LP[1]]]); }
    }) };
  };

  // step 8: two ways, one question at a time
  S[8] = function () {
    var s = '', X = 85, W = 1099, Y = 112, H = 88, c = [113, 380, 800], R = [['A call', 'Costs nothing', 'You pay for each token', [3, '@costs'], [4, '@pay']], ['Your text', 'It stays with you', 'It goes to another company', [3, '@stays'], [4, '@internet']], ['10,000 pages', 'Only the time of your computer', 'About 16 cents', [3, '@nothing'], [5, '@sixteen']], ['Examples', 'nomic-embed-text, bge-m3', 'text-embedding-3-small', [2, '@ollama'], [5, '@small']]];
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (70 + 4 * H) + '" rx="12"/><path class="rule" d="M' + X + ',' + (Y + 70) + ' h' + W + '"/>', KP({ on: 0 }));
    s += part('<rect class="hl" x="' + (c[1] - 18) + '" y="' + (Y + 8) + '" width="400" height="54" rx="9"/>' + k.icon('ollama', c[1] + 14, Y + 35) + text(c[1] + 42, Y + 43, 'On your own computer', B), KP({ on: 1, now: ['2@run', '2@own'], wait: '@run' })) + part('<rect class="hl" x="' + (c[2] - 18) + '" y="' + (Y + 8) + '" width="376" height="54" rx="9"/>' + k.icon('model', c[2] + 14, Y + 35) + text(c[2] + 42, Y + 43, 'Rented over the internet', B), KP({ on: 1, now: ['4@rent'], wait: '@two' }));
    R.forEach(function (r, i) { var y = Y + 70 + i * H; s += (i ? part('<path class="rule" d="M' + (X + 24) + ',' + y + ' h' + (W - 48) + '"/>', KP({ on: 0 })) : '') + part(text(c[0], y + 53, r[0], B), KP({ on: 0 })) + [1, 2].map(function (j) { var o = r[j + 2]; return part('<rect class="hl" x="' + (c[j] - 18) + '" y="' + (y + 16) + '" width="' + (j === 1 ? 400 : 376) + '" height="58" rx="9"/>' + text(c[j], y + 53, r[j]), KP({ on: o[0], now: [o.join('')], wait: o[1] })); }).join(''); });
    s += part(label(0, 578, 'The real cost: make all vectors again', null, { left: X }), { on: 6, now: ['6@time', '6@again'], wait: '@time' }) + w.note(1184, 585, 'List price, October 2026', { on: 5, wait: '@sixteen' }, 'end');
    return { s: s, dy: 6 };
  };

  // step 9: a short and a long vector, and the box of the index
  S[9] = function () {
    var s = '', U = .24, X = 96, H = 62, wd = function (n) { return n * U; }, at = function (a, n, y, m) { return Object.assign({ x: X + (a + n / 2) * U, y: y, rx: -13, ry: -6 }, m); }, GY = 436, TR = { x: X + 1000 * U, y: GY, rx: -13, ry: -6 };
    s += w.txt(X, 134, 'Small model', { on: 1, wait: '@one' }, B) + w.txt(X, 262, 'Large model', { on: 3, wait: '@large' }, B);
    s += part(text(1184, 192, '1 million vectors: 3 GB', { a: 'end' }), KP({ on: 2, now: ['2@three'], wait: '@three' })) + part(text(1184, 262, '1 million vectors: 12 GB', { a: 'end' }), KP({ on: 3, now: ['3@four'], wait: '@four' }));
    s += part(label(0, 514, 'Index in Postgres: 2,000 numbers at most', null, { left: X }), { on: 4, now: ['4@index', '4@two'], wait: '@index' }) + part(label(0, 514, 'It does not fit', null, { left: 804 }), { on: 5, off: 6, now: ['5@fit'], wait: '@fit' });
    s += w.card(X, 545, 440, ['Ask for fewer numbers', 'dimensions = 1536'], { on: 6, now: ['6@fewer'], wait: '@ask' }, GREEN) + w.card(X + 468, 545, 516, ['Half the space for each number', 'halfvec: up to 4,000 numbers'], { on: 6, now: ['6@half'], wait: '@store' }, NAVY);
    s += v.scene(v.solid('a9', '768 numbers', wd(768), H, 'sky', { d: 40, fs: 22 }) + v.glass('g9', wd(2000) + 26, H + 34, '', { d: 74, r: 22, e: 7, step: 4 }) + v.solid('b9', '3,072 numbers', wd(2000) - 4, H, 'blue', { d: 40, fs: 24 }) + v.solid('n9', '2,000 numbers', wd(2000) - 4, H, 'blue', { d: 40, fs: 24 }) + v.solid('c9', '', wd(1072), H, 'blue', { d: 40 }) + v.solid('x9', 'Too long', wd(1072), H, 'clay', { d: 40, fs: 24 }) + v.solid('m9', '1,536 numbers', wd(1536), H, 'mint', { d: 40, fs: 24 }), { on: 0 }, 'q9c', d.CAM);
    var T1 = 192, T2 = 320, one = function (id, y, P) { v.move(id, false, [[0, y ? P : Object.assign({}, P, { o: 0 })]]); }, inn = { z: -16 }, FL = { x: 1010, y: 446, z: 30, rx: -13, ry: -6, s: .96 };
    return { s: s, dy: 6, go: d.go(6, function (n) { one('a9', n >= 1, at(0, 768, T1)); one('g9', n >= 4, TR); one('b9', n >= 3 && n < 5, at(0, 2000, T2)); one('n9', n === 5, at(0, 2000, GY, inn)); one('c9', n >= 3 && n < 5, at(2000, 1072, T2)); one('x9', n === 5, FL); one('m9', n >= 6, at(0, 1536, GY, inn)); }, {
      1: function () { v.move('a9', true, v.slide(at(0, 768, T1), 300, 700, -260)); },
      3: function () { var a = L(3, '@three', 0); v.move('b9', true, v.slide(at(0, 2000, T2), a, 800, 420)); v.move('c9', true, v.slide(at(2000, 1072, T2), a, 800, 420)); },
      4: function () { var a = L(4, '@index', 0), U0 = Object.assign({}, TR, { ry: -40, z: -160, o: 0 }); v.move('g9', true, [[0, U0], [a, U0, v.OUT], [a + 900, TR]]); },
      5: function () { var a = 200, A = at(0, 2000, T2), Z = at(0, 2000, GY, inn), c = at(2000, 1072, T2), e = at(2000, 1072, GY, inn), b = Math.max(a + 1100, L(5, '@fit', -200)); d.swap('b9', 'n9', [[0, A], [a, A, v.IO], [a + 900, Z], [b, Z], [b + 60, Z]], b); v.move('c9', true, [[0, c], [a, c, v.IO], [a + 900, e], [b, e], [b + 1, Object.assign({}, e, { s: .001 })]]); v.move('x9', true, [[0, Object.assign({}, e, { o: 0 })], [b - 1, Object.assign({}, e, { o: 0 })], [b, e, v.IO], [b + 300, Object.assign({}, e, { x: e.x + 14, y: e.y - 16, z: 50 }), v.IN], [b + 760, FL]]); },
      6: function () { var a = L(6, '@fewer', 0), Z = at(0, 2000, GY, inn); v.move('n9', true, [[0, Z], [a, Z, v.IN], [a + 420, Object.assign({}, Z, { y: Z.y - 110, o: 0 })]]); v.move('m9', true, v.drop(at(0, 1536, GY, inn), a + 380, 620)); }
    }) };
  };
})();

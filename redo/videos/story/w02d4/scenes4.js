/* Steps 15 to 20 and 22 to 24: why large numbers win, arrows, divide by the length, the angle, one pair in the training */
(function () {
  var k = KIT, S = k.S, w = k.work, e = k.e4, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, label = k.label, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, bold = e.bold, B = e.B, M = { a: 'middle', s: bold }, eas = 'cubic-bezier(.4,0,.3,1)';

  // step 15: each number counts how often a text speaks about a topic
  S[15] = function () {
    var T = e.topics(2, ['Short page', 'Long page', 'The question']), s = '', X = 906;
    var say = function (r, c, m, i, o) { return part('<rect x="' + (X + i * 44) + '" y="' + (T.Y(r) - 18) + '" width="36" height="36" rx="8" fill="' + e.TOP[c].c + '"/>', KP(o)); };
    s += T.base({ on: 0 }, [['4@page'], ['1@long', '6@page', '8@wins'], ['3@question']]) + T.head(0, { on: 0 }) + T.head(1, { on: 2, wait: '@payment' }) + T.head(2, { on: 2, wait: '@login' });
    s += T.ptsHead('Points', { on: 0 }) + T.ptsAsk(0, { on: 1, wait: '@points', off: '5@one#4' }) + T.ptsAsk(1, { on: 1, wait: '@points', off: '7@three#4' });
    s += w.ltag('Most points = the right page?', 96, 440, { on: 1, off: 2, now: ['1@right'], wait: '@points' }) + part(text(X, 150, 'It speaks about', B), KP({ on: 2, wait: '@each' })) + w.ltag('A number = how often', 96, 440, { on: 2, off: 5, now: ['2@counts'], wait: '@number' });
    s += part(text(X, 414, 'One block = one time', { c: 'k' }), KP({ on: 2, wait: '@counts' }));
    s += say(2, 0, 0, 0, { on: 3, wait: '@payment' }) + T.chip(2, 1, 1, { on: 3, wait: '@one#2' }) + T.chip(2, 2, 0, { on: 3, wait: '@zero' });
    s += say(0, 0, 0, 0, { on: 4, wait: '@payment' }) + T.chip(0, 1, 1, { on: 4, wait: '@one' }) + T.chip(0, 2, 0, { on: 4, wait: '@zero' });
    s += T.rules(['5@one', '7@one'], ['5@so', '7@so'], 0, 0).replace(/data-on="0"/g, 'data-on="5"') + T.pair(0, 1, 5, 0, '5@zero') + T.pair(0, 2, 5, '@zero', '5@so') + T.prod(1, 1, 1, 1, 5, '@one', '@one#3', 6) + T.prod(2, 0, 0, 0, 5, '@zero', '@zero#3', 6) + T.sum(1, 5, '@so', '@one#4', 6) + T.pts(0, 1, { on: 5, wait: '@one#4+300' });
    s += [0, 1, 2].map(function (i) { return say(1, 0, 0, i, { on: 6, wait: L(6, '@three', 0) + i * 140 }) + say(1, 1, 0, i + 3, { on: 6, now: [], wait: L(6, '@three#2', 0) + i * 140 }); }).join('') + T.chip(1, 1, 3, { on: 6, wait: '@three#3' }) + T.chip(1, 2, 3, { on: 6, wait: '@three#4' });
    s += T.pair(1, 1, 7, 0, '7@zero') + T.pair(1, 2, 7, '@zero', '7@so') + T.prod(1, 1, 3, 3, 7, '@one', '@three#2') + T.prod(2, 0, 3, 0, 7, '@zero', '@zero#2') + T.sum(3, 7, '@so', '@three#4') + T.pts(1, 3, { on: 7, now: ['8@wins'], wait: '@three#4+300' });
    s += part('<rect class="own" x="' + (X + 128) + '" y="' + (T.Y(1) - 24) + '" width="132" height="48" rx="12" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 8, off: 9, wait: '@half' })) + w.ltag('Half of it: login', X, 460, { on: 8, now: ['8@half'], wait: '@half' }) + w.ltag('The wrong page comes first', 96, 590, { on: 8, now: ['8@wrong'], wait: '@wrong' });
    s += T.ring(1, 1, { on: 9, wait: '@numbers' }) + T.ring(1, 2, { on: 9, wait: '@numbers' }) + w.ltag('Large numbers give many points', 440, 590, { on: 9, now: ['9@large'], wait: '@numbers' });
    return { s: s };
  };

  // the plane of steps 16 to 18, always at the same place. up: the question lies a little higher, because it has the same direction as the short page
  var PX = 140, PY = 556, U = 126, UP = 14;
  function plane() { var P = n.plane(PX, PY, U, 3, { on: 0 }), H = n.plane(PX, PY - UP, U, 3, {}); return { P: P, q: function (o, t) { return H.arrow(1, 0, e.Q, o, t === 0 ? '' : 'Question', [14, 2]); }, sh: function (o) { return P.arrow(1, 0, e.SHORT, o) + part(text(PX + U / 2, PY + 60, 'Short page', M), KP(o)); }, two: function (o, t) { return P.arrow(2, 0, '#8CBFC0', o) + part(text(PX + 1.72 * U, PY + 60, '2 times', M), KP(o)); }, lo: function (o) { return P.arrow(3, 3, e.LONG, o, 'Long page', [-148, 10]); }, x: function (o) { return part(text(PX + 3 * U + 24, PY + 8, 'Payment', B), KP(o)); }, y: function (o) { return part(text(PX, PY - 3 * U - 26, 'Login', M), KP(o)); } }; }
  var RX = 672, RW = 512;

  // step 16: two numbers are an arrow
  S[16] = function () {
    var G = plane(), P = G.P, s = P.s + G.x({ on: 1, wait: '@payment' }) + G.y({ on: 1, wait: '@login' }), a1 = P.at(1, 0), q1 = [a1[0], a1[1] - UP], a2 = P.at(2, 0), a3 = P.at(3, 3), c3 = P.at(3, 0);
    var T = n.table({ x: RX, y: 112, w: RW, cols: [{ t: 'Text', x: 24 }, { t: 'Payment', x: 280, w: 90, c: C.teal }, { t: 'Login', x: 400, w: 90, c: C.ochre }], rows: ['The question', 'Short page', 'Long page'] }), y4 = T.bottom + 46;
    s += T.sheet({ on: 0 }) + T.colhl(1, ['1@payment'], { off: 2 }) + T.colhl(2, ['1@login'], { off: 2 }) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + T.head(2, { on: 0 }) + T.names({ on: 0 }, [['2@question'], ['2@short'], ['3@long']]) + part('<rect class="sheet" x="' + RX + '" y="' + (y4 - 34) + '" width="' + RW + '" height="68" rx="12"/><rect class="hl" x="' + (RX + 12) + '" y="' + (y4 - 24) + '" width="' + (RW - 24) + '" height="48" rx="8"/>' + text(RX + 24, y4 + 8.2, 'Short page, 2 times'), KP({ on: 6, now: ['6@two'], wait: '@text' }));
    [[1, 0], [1, 0], [3, 3]].forEach(function (v, r) { s += T.chip(r, 1, v[0], { on: 0 }) + T.chip(r, 2, v[1], { on: 0 }); });
    s += e.dash('M' + PX + ',' + q1[1] + ' H' + (q1[0] - 12), e.Q, { on: 2, off: '4@arrow', wait: '@one' }) + e.dot(q1, e.Q, { on: 2, off: '4@arrow', wait: '@one' }) + e.dot(a1, e.SHORT, { on: 2, off: '4@arrow', wait: '@short' });
    s += e.dash('M' + PX + ',' + (PY - 3) + ' H' + c3[0], e.LONG, { on: 3, off: 5, wait: '@three' }) + e.dash('M' + c3[0] + ',' + (PY - 3) + ' V' + (a3[1] + 12), e.LONG, { on: 3, off: 5, wait: '@three#2' }) + e.dot(a3, e.LONG, { on: 3, off: '4@each', wait: '@up' });
    s += G.q({ on: 4, wait: '@arrow' }) + G.sh({ on: 4, wait: '@arrow+300' }) + G.lo({ on: 4, wait: '@each' });
    s += w.ltag('The same way', RX, 456, { on: 5, off: 7, now: ['5@same'], wait: '@same' }) + w.ltag('Another way', RX + 230, 456, { on: 5, off: 7, now: ['5@another'], wait: '@another' });
    s += part(n.chip(T.X(1), y4, 90, 2, C.teal), KP({ on: 6, wait: '@two#2' })) + part(n.chip(T.X(2), y4, 90, 0, C.ochre), KP({ on: 6, wait: '@zero' })) + e.dot(a2, '#8CBFC0', { on: 6, off: '7@arrow', wait: '@zero' }) + G.two({ on: 7, wait: '@arrow' }) + w.ltag('Longer, but the same way', RX, 456, { on: 7, now: ['7@same'], wait: '@longer' });
    s += w.ltag('Direction = what it is about', RX, 510, { on: 8, now: ['8@direction'], wait: '@direction' }) + w.ltag('Length = how large the numbers are', RX, 564, { on: 8, now: ['8@length'], wait: '@length' }) + w.ltag('Use only the direction', RX, 618, { on: 9, now: ['9@direction'], wait: '@only' });
    return { s: s };
  };

  // the table of steps 17 and 18: points, length, score
  var TT = function (r2) { return n.table({ x: RX, y: 112, w: RW, cols: [{ t: 'Text', x: 24 }, { t: 'Points', x: 256, w: 72, c: C.blue }, { t: 'Length', x: 342, w: 72, c: '#6B7B96' }, { t: 'Score', x: 428, w: 72, c: C.navy }], rows: ['Short page', r2] }); };

  // step 17: divide by the length
  S[17] = function () {
    var G = plane(), s = G.P.s + G.x({ on: 0 }) + G.y({ on: 0 }) + G.lo({ on: 0 }) + G.q({ on: 0, now: ['8@arrow'] }) + G.two({ on: 0 }) + G.sh({ on: 0 }), T = TT('Short page, 2 times'), y = [342, 396, 504, 558];
    s += T.sheet({ on: 0 }) + T.colhl(1, ['1@points', '4@points'], {}) + T.colhl(2, ['3@long', '4@length'], {}) + T.names({ on: 0 }, [['2@short', '5@short', '7@both'], ['2@text', '6@same', '7@both']]) + T.head(0, { on: 0 }) + T.head(1, { on: 0 }) + T.head(2, { on: 0 }) + T.head(3, { on: 0 });
    s += T.ask(0, 1, { on: 1, off: '2@one', wait: '@points' }) + T.ask(1, 1, { on: 1, off: '2@two#3', wait: '@points' }) + T.chip(0, 1, 1, { on: 2, wait: '@one' }) + e.ex(RX, y[0], '1 × 2', 2, C.blue, { on: 2, wait: '@one#2' }, { on: 2, wait: '@two#3' }, 80, 60) + T.chip(1, 1, 2, { on: 2, wait: '@two#3+200' }) + w.txt(RX + 172, y[0] + 8.4, 'question × page', { on: 2, wait: '@one#2' }, { c: 'k' });
    s += T.chip(0, 2, 1, { on: 3, wait: '@arrow' }) + T.chip(1, 2, 2, { on: 3, wait: '@two' }) + w.ltag('Length: 2 times', RX, y[1], { on: 3, now: ['3@two'], wait: '@two' }) + w.ltag('Points: 2 times', RX + 230, y[1], { on: 3, now: ['3@points'], wait: '@points' });
    s += w.ltag('Divide by the length', RX, 450, { on: 4, now: ['4@division'], wait: '@division' });
    s += T.ask(0, 3, { on: 4, off: '5@is', wait: '@away' }) + T.ask(1, 3, { on: 4, off: '6@one', wait: '@away' }) + e.ex(RX, y[2], '1 ÷ 1', 1, C.navy, { on: 5, wait: '@one' }, { on: 5, wait: '@is' }, 80, 60) + T.chip(0, 3, 1, { on: 5, wait: '@is+250' }) + e.ex(RX, y[3], '2 ÷ 2', 1, C.navy, { on: 6, wait: '@two#2' }, { on: 6, wait: '@one' }, 80, 60) + T.chip(1, 3, 1, { on: 6, wait: '@one+250' });
    s += T.ring(0, 3, { on: 7, off: 8, wait: '@same#2' }) + T.ring(1, 3, { on: 7, off: 8, wait: '@same#2' }) + w.ltag('Same topic, same score', RX, 614, { on: 7, now: ['7@same'], wait: '@same' });
    s += part('<rect class="hl" x="' + (RX + 242) + '" y="478" width="270" height="106" rx="14"/><rect class="sheet" x="' + (RX + 248) + '" y="484" width="258" height="94" rx="12"/>' + text(RX + 270, 522, 'The question', B) + text(RX + 270, 558, 'Its length is 1, too'), KP({ on: 8, now: ['8@question'], wait: '@question' }));
    return { s: s };
  };

  // step 18: the length of the long page
  S[18] = function () {
    var G = plane(), P = G.P, s = P.s + G.x({ on: 0 }) + G.y({ on: 0 }) + G.q({ on: 0 }) + G.sh({ on: 0 }) + G.lo({ on: 0 }), T = TT('Long page'), c = P.at(3, 0), a = P.at(3, 3), y = [342, 396, 450, 504], x1 = RX + 198;
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['7@short'], ['1@long', '6@divided']]) + T.heads({ on: 0 }) + [1, 2, 3].map(function (q) { return T.chip(0, q, 1, { on: 0 }); }).join('');
    s += T.chip(1, 1, 3, { on: 1, wait: '@three' }) + T.ask(1, 2, { on: 1, off: '5@four', wait: '@how' }) + T.ask(1, 3, { on: 1, off: '6@seven', wait: '@how' });
    // the two sides, and the direct way
    s += e.dash('M' + PX + ',' + (PY - 3) + ' H' + c[0], C.teal, { on: 1, wait: '@long#2' }) + e.dash('M' + c[0] + ',' + PY + ' V' + a[1], C.ochre, { on: 1, wait: '@long#2' }) + part(text(PX + 2.5 * U, PY - 16, '3', M), KP({ on: 1, wait: '@long#2' })) + part(text(c[0] + 22, PY - 1.5 * U + 8, '3', M), KP({ on: 1, wait: '@long#2' }));
    s += w.ltag('Not 3 + 3 = 6', RX, y[0], { on: 2, off: 3, now: ['2@six'], wait: '@not' }) + w.ltag('The direct way', 164, 300, { on: 2, off: 3, now: ['2@direct'], wait: '@direct' });
    s += w.ltag('1. Times itself', RX, y[0], { on: 3, now: ['3@itself', '4@three'], wait: '@multiply' }) + w.ltag('2. Add', RX, y[1], { on: 3, now: ['3@add', '4@eighteen'], wait: '@add' }) + w.ltag('3. Square root', RX, y[2], { on: 3, now: ['3@square', '5@root'], wait: '@square' });
    s += e.ex(x1 - 24, y[0], '3 × 3', 9, C.teal, { on: 4, wait: '@three' }, { on: 4, wait: '@nine' }, 86) + e.ex(x1 + 144, y[0], '3 × 3', 9, C.ochre, { on: 4, wait: '@login' }, { on: 4, wait: '@login+300' }, 86);
    s += e.ex(x1, y[1], '9 + 9', 18, '#6B7B96', { on: 4, wait: '@nine#2' }, { on: 4, wait: '@eighteen' }, 100, 80) + e.ex(x1, y[2], '√18', '4.24', '#6B7B96', { on: 5, wait: '@root' }, { on: 5, wait: '@four' }, 100, 80) + T.chip(1, 2, '4.24', { on: 5, wait: '@length' });
    s += w.ltag('4. Divide', RX, y[3], { on: 6, now: ['6@divide'], wait: '@divide' }) + e.ex(x1, y[3], '3 ÷ 4.24', '0.71', C.navy, { on: 6, wait: '@three' }, { on: 6, wait: '@seven' }, 100, 80) + T.chip(1, 3, '0.71', { on: 6, wait: '@seven+300' });
    s += w.ltag('The right page wins', RX, 558, { on: 7, now: ['7@wins'], wait: '@right' }) + w.ltag('Cosine', RX, 614, { on: 8, now: ['8@cosine'], wait: '@cosine' }) + w.txt(RX + 112, 622.4, '= points ÷ both lengths', { on: 8, wait: '@divide' }, B);
    return { s: s };
  };

  var AN = function (a, b) { return Math.atan2(b, a) * 180 / Math.PI; };
  // step 19: the angle and the score
  S[19] = function () {
    var P = n.plane(PX, PY, 92, 4, { on: 0 }), s = P.s, SX = 770, SY = 566, SW = 350, one = { on: 0, off: 2 }, o2 = { on: 5, wait: 0 }, H = n.plane(PX, PY, 92, 4, {});
    var T1 = n.table({ x: RX, y: 112, w: RW, cols: [{ t: 'Text', x: 24 }, { t: 'Payment', x: 250, w: 100, c: C.teal }, { t: 'Login', x: 384, w: 100, c: C.ochre }], rows: ['The question', 'Page about login'] }), T2 = n.table({ x: RX, y: 112, w: RW, cols: [{ t: 'Text', x: 24 }, { t: 'Number 1', x: 240, w: 104, c: '#6B7B96' }, { t: 'Number 2', x: 380, w: 104, c: '#6B7B96' }], rows: ['First text', 'Second text'] });
    // the arrows of the step before
    s += P.arrow(1, 0, e.Q, one, 'Question', [54, -14]) + P.arrow(3, 3, e.LONG, one, 'Long page', [12, 0]) + P.arc(0, 45, 130, { on: 1, off: 2, wait: '@angle' }) + part(text(278, 500, 'Angle', B), KP({ on: 1, off: 2, wait: '@angle' })) + e.scale(SX, SY, SW, { on: 0 }) + e.mark(SX, SY, SW, .71, '0.71', { on: 0, off: 2, now: ['1@score'] }) + w.ltag('A smaller angle = a higher score', RX, 180, { on: 1, off: 2, now: ['1@small'], wait: '@small' });
    // a right angle
    var a = { on: 2, off: 5 };
    s += T1.sheet({ on: 2, off: 5, wait: 0 }) + T1.names({ on: 2, off: 5, wait: 0 }, [['2@question'], ['2@page']]) + T1.heads({ on: 2, off: 5, wait: 0 }) + T1.chip(0, 1, 1, { on: 2, off: 5, wait: '@one' }) + T1.chip(0, 2, 0, { on: 2, off: 5, wait: '@zero' }) + T1.chip(1, 1, 0, { on: 2, off: 5, wait: '@zero#2' }) + T1.chip(1, 2, 1, { on: 2, off: 5, wait: '@one#2' });
    s += P.arrow(1, 0, e.Q, { on: 2, off: 5, now: ['4@right'], wait: '@one' }, 'Question', [14, -14]) + P.arrow(0, 1, C.ochre, { on: 2, off: 5, wait: '@one#2' }, 'Page about login', [14, 4]);
    s += e.ex(RX, 342, '1 × 0', 0, '#5E6B85', { on: 3, off: 5, wait: '@one' }, { on: 3, off: 5, wait: '@zero#2' }) + e.ex(RX + 200, 342, '0 × 1', 0, '#5E6B85', { on: 3, off: 5, wait: '@zero#3' }, { on: 3, off: 5, wait: '@zero#4' }) + e.ex(RX, 400, '0 + 0', 0, '#5E6B85', { on: 3, off: 5, wait: '@so' }, { on: 3, off: 5, wait: '@zero#5' }) + e.mark(SX, SY, SW, 0, '0', { on: 3, off: 5, now: ['3@zero#5'], wait: '@zero#5+300' });
    s += P.arc(0, 90, 46, { on: 4, off: 5, wait: '@up' }) + w.ltag('No common topic', RX + 200, 400, { on: 4, off: 5, now: ['4@common'], wait: '@no' });
    // two other texts
    s += T2.sheet(o2) + T2.names(o2, [['6@first'], ['6@second']]) + T2.heads(o2) + [['1', '@one'], ['2', '@two'], ['3', '@three'], ['4', '@four']].map(function (q, i) { return T2.chip(i >> 1, 1 + i % 2, +q[0], { on: 6, wait: q[1] }); }).join('') + e.dot(P.at(1, 2), NAVY, { on: 6, off: '7@arrow', wait: '@two' }) + e.dot(P.at(3, 4), '#8A93A8', { on: 6, off: '7@zero', wait: '@four' });
    s += P.arrow(3, 4, '#8A93A8', { on: 7, wait: '@zero' }, 'Second', [14, 6]) + P.arrow(1, 2, NAVY, { on: 7, wait: '@arrow' }, 'First', [-66, 0]) + P.arc(AN(3, 4), AN(1, 2), 160, { on: 8, wait: '@angle' }) + k.work.ltag('Small angle', 270, 500, { on: 8, now: ['8@angle'], wait: '@angle' });
    s += e.open(SX + SW / 2, SY - 58, { on: 9, wait: '@score' }) + w.ltag('Near 0, or near 1?', RX, 342, { on: 9, now: ['9@near'], wait: '@near' });
    return { s: s };
  };

  // step 20: the same calculation for two arrows
  S[20] = function () {
    var x0 = 130, y0 = 384, u = 62, P = n.plane(x0, y0, u, 4, { on: 0 }), G2 = '#8A93A8', s = P.s + P.arrow(3, 4, G2, { on: 0 }, 'Second', [14, 6]) + P.arrow(1, 2, NAVY, { on: 0 }, 'First', [-42, -14]) + P.arc(AN(3, 4), AN(1, 2), 112, { on: 0 }), X = 552, SX = 180, SY = 540, SW = 270;
    var T = n.table({ x: X, y: 112, w: 632, cols: [{ t: 'Text', x: 24 }, { t: 'Number 1', x: 190, w: 100, c: '#6B7B96' }, { t: 'Number 2', x: 330, w: 100, c: '#6B7B96' }, { t: 'Length', x: 494, w: 100, c: '#6B7B96' }], rows: ['First text', 'Second text'] }), y = [334, 381, 428, 475, 522, 569], c = [X + 140, X + 306, X + 458];
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['4@first'], ['2@second']]) + T.heads({ on: 0 }) + T.chip(0, 1, 1, { on: 0 }) + T.chip(0, 2, 2, { on: 0 }) + T.chip(1, 1, 3, { on: 0 }) + T.chip(1, 2, 4, { on: 0 }) + e.scale(SX, SY, SW, { on: 0 }) + T.ask(0, 3, { on: 1, off: '4@two#3' }) + T.ask(1, 3, { on: 1, off: '3@five#3' });
    var nm = function (i, t, on, at) { return w.txt(X, y[i] + 8.4, t, { on: on, wait: at }, B); }, ex = function (col, i, t, v, on, a, b, cl, ew, cw) { return e.ex(c[col], y[i], t, v, cl || '#6B7B96', { on: on, wait: a }, { on: on, wait: b }, ew || 84, cw || 54); };
    s += T.ring(0, 1, { on: 1, off: '1@two', wait: '@one' }) + T.ring(1, 1, { on: 1, off: '1@two', wait: '@one' }) + T.ring(0, 2, { on: 1, off: '1@together', wait: '@two' }) + T.ring(1, 2, { on: 1, off: '1@together', wait: '@two' });
    s += nm(0, 'Points', 1, '@points') + ex(0, 0, '1 × 3', 3, 1, '@one', '@three#2', C.blue) + ex(1, 0, '2 × 4', 8, 1, '@two', '@eight', C.blue) + ex(2, 0, '3 + 8', 11, 1, '@together', '@eleven', C.blue, 96, 62);
    s += nm(1, 'Second', 2, '@second') + ex(0, 1, '3 × 3', 9, 2, '@three', '@nine') + ex(1, 1, '4 × 4', 16, 2, '@four', '@sixteen') + ex(2, 1, '9 + 16', 25, 3, '@nine', '@twenty', 0, 96, 62) + ex(2, 2, '√25', 5, 3, '@square', '@five#3', 0, 96, 62) + T.chip(1, 3, 5, { on: 3, wait: '@five#3+250' });
    s += nm(3, 'First', 4, '@first') + ex(0, 3, '1 × 1', 1, 4, '@one', '@one#3') + ex(1, 3, '2 × 2', 4, 4, '@two', '@four') + ex(2, 3, '1 + 4', 5, 4, '@sum', '@five', 0, 96, 62) + ex(2, 4, '√5', '2.24', 4, '@square', '@two#3', 0, 96, 62) + T.chip(0, 3, '2.24', { on: 4, wait: '@two#3+250' });
    s += nm(5, 'Divide', 5, '@divide') + e.ex(c[0] - 30, y[5], '5 × 2.24', '11.2', '#6B7B96', { on: 5, wait: '@five' }, { on: 5, wait: '@eleven' }, 114, 70) + e.ex(c[2] - 60, y[5], '11 ÷ 11.2', '0.98', C.navy, { on: 6, wait: '@eleven' }, { on: 7, wait: '@zero' }, 150, 72) + T.ring(0, 3, { on: 5, off: 6, wait: '@both' }) + T.ring(1, 3, { on: 5, off: 6, wait: '@both' });
    s += e.open(c[2] + 136, y[5], { on: 6, off: '7@zero', wait: '@point' }, 1, 72) + part(text(SX + SW, SY - 28, 'Same direction', { a: 'end', s: bold }), KP({ on: 7, off: '7@zero', wait: '@same' })) + e.mark(SX, SY, SW, .98, '0.98', { on: 7, now: ['7@zero'], wait: '@zero+300' });
    s += w.ltag('The same formula for 768 numbers', 96, 622, { on: 8, now: ['8@formula'], wait: '@formula' }) + w.ltag('Emma: the length is 1, so multiply and add', X + 60, 622, { on: 9, now: ['9@length'], wait: '@length' });
    return { s: s };
  };

  // step 22: one pair before and after a small change. A full dot is the question, a white one is its answer, as in step 21
  S[22] = function () {
    var u = 340, x0 = 150, y0 = 570, P = n.plane(x0, y0, u, 1, { on: 0 }), X = 640, s = P.s, q0 = P.at(1, 0), a0 = P.at(0, 1), q1 = P.at(.8, .2), a1 = P.at(.2, .8), SX = 740, SY = 560, SW = 380, m5 = L(5, '@move', 0);
    var T = n.table({ x: X, y: 112, w: 544, cols: [{ t: 'Text', x: 24 }, { t: 'Number 1', x: 230, w: 110, c: '#6B7B96' }, { t: 'Number 2', x: 390, w: 110, c: '#6B7B96' }], rows: ['The question', 'Its answer'] }), V = function (r, c, v, on, at, off) { return T.soft(r, c, v, { on: on, wait: at, off: off }, 1); };
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['1@question', '3@question', '6@question'], ['1@answer', '3@answer', '7@answer']]) + T.heads({ on: 0 }) + [[0, 1, '3@one'], [0, 2, '3@zero'], [1, 1, '3@zero#2'], [1, 2, '3@one#2']].map(function (q) { return T.ask(q[0], q[1], { on: 1, wait: '@two', off: q[2] }); }).join('');
    s += k.llm(x0 + u / 2, 370, .9, '', { on: 1, off: 3, now: ['2@model'], wait: '@numbers' }, 'Embedding model') + w.ltag('At the start: random places', X, 342, { on: 2, off: 4, now: ['2@random'], wait: '@random' });
    s += V(0, 1, 1, 3, '@one', '6@eight') + V(0, 2, 0, 3, '@zero', '6@two') + V(1, 1, 0, 3, '@zero#2', '7@two') + V(1, 2, 1, 3, '@one#2', '7@eight') + P.arrow(1, 0, e.Q, { on: 3, off: '5@move', wait: '@one' }) + P.arrow(0, 1, e.ANS, { on: 3, off: '5@move', wait: '@one#2' });
    s += e.ex(X, 342, '1 × 0', 0, '#5E6B85', { on: 4, off: 5, wait: '@one' }, { on: 4, off: 5, wait: '@zero#2' }) + e.ex(X + 220, 342, '0 × 1', 0, '#5E6B85', { on: 4, off: 5, wait: '@zero#3' }, { on: 4, off: 5, wait: '@zero#4' }) + e.scale(SX, SY, SW, { on: 4, wait: '@score' }) + e.mark(SX, SY, SW, 0, '0', { on: 4, off: '5@move', now: ['4@score'], wait: '@zero#5' }) + w.ltag('A pair, but the score is 0', X, 400, { on: 4, off: 5, now: ['4@pair'], wait: '@but' });
    // the change: the old places stay as pale rings, and the dots move
    s += part([[q0, e.Q], [a0, e.ANS]].map(function (q) { return '<circle class="own" cx="' + q[0][0] + '" cy="' + q[0][1] + '" r="8" fill="#fff" stroke="' + q[1] + '" stroke-width="2.500" stroke-dasharray="4 4"/>'; }).join(''), KP({ on: 5, wait: '@move' })) + w.ltag('One small change of the model', X, 342, { on: 5, off: 8, now: ['5@changes'], wait: '@changes' });
    s += P.arrow(.8, .2, e.Q, { on: 6, wait: '@eight' }) + P.arrow(.2, .8, e.ANS, { on: 7, wait: '@eight' }) + e.dash('M' + q1[0] + ',' + (q1[1] + 12) + ' V' + y0, e.Q, { on: 6, off: 8, wait: '@eight' }) + e.dash('M' + (q1[0] - 12) + ',' + q1[1] + ' H' + x0, e.Q, { on: 6, off: 7, wait: '@two' }) + e.dash('M' + a1[0] + ',' + (a1[1] + 12) + ' V' + y0, e.ANS, { on: 7, off: 8, wait: '@two' }) + e.dash('M' + (a1[0] - 12) + ',' + a1[1] + ' H' + x0, e.ANS, { on: 7, off: 8, wait: '@eight' });
    s += V(0, 1, .8, 6, '@eight') + V(0, 2, .2, 6, '@two') + V(1, 1, .2, 7, '@two') + V(1, 2, .8, 7, '@eight');
    s += part('<g id="t22q"><circle class="own" cx="' + q0[0] + '" cy="' + q0[1] + '" r="11" fill="' + e.Q + '" stroke="#fff" stroke-width="2"/>' + text(q0[0] + 20, q0[1] - 14, 'Question', B) + '</g>', KP({ on: 3, wait: '@one' })) + part('<g id="t22a"><circle class="own" cx="' + a0[0] + '" cy="' + a0[1] + '" r="10" fill="#fff" stroke="' + e.Q + '" stroke-width="4.500"/>' + text(a0[0] + 20, a0[1] - 10, 'Answer', B) + '</g>', KP({ on: 3, wait: '@zero#2' }));
    s += e.ex(X, 342, '0.8 × 0.2', '0.16', C.blue, { on: 8, wait: '@eight' }, { on: 8, wait: '@one' }, 120, 76) + e.ex(X + 262, 342, '0.2 × 0.8', '0.16', C.blue, { on: 8, wait: '@second' }, { on: 8, wait: '@same' }, 120, 76) + e.ex(X, 396, '0.16 + 0.16', '0.32', C.blue, { on: 9, wait: '@sum' }, { on: 9, wait: '@three' }, 252, 76) + e.ex(X, 450, '0.32 ÷ 0.68', '0.47', C.navy, { on: 9, wait: '@divided' }, { on: 9, wait: '@four' }, 252, 76) + w.txt(X + 352, 444, '0.68: both', { on: 9, wait: '@divided' }, { c: 'k' }) + w.txt(X + 352, 472, 'lengths, multiplied', { on: 9, wait: '@divided' }, { c: 'k' });
    s += e.mark(SX, SY, SW, .47, '0.47', { on: 9, now: ['10@half'], wait: '@four+300' }) + w.ar('M' + SX + ',' + (SY - 20) + ' H' + (SX + SW * .47 - 26), [SX + SW * .47 - 14, SY - 20], { on: 10, wait: '@moved' }, GREEN, { w: 4 }) + w.ar('M' + (SX + SW * .47 + 16) + ',' + (SY - 20) + ' H' + (SX + SW - 22), [SX + SW - 10, SY - 20], { on: 10, wait: '@next' }, '#8793AC', { dash: 1 }) + w.ltag('One small change', 164, 624, { on: 10, now: ['10@change'], wait: '@change' });
    var dq = [q1[0] - q0[0], q1[1] - q0[1]], da = [a1[0] - a0[0], a1[1] - a0[1]], go = {}, i;
    for (i = 0; i <= 10; i++) (function (b) { go[b] = function (mv) { [['t22q', dq], ['t22a', da]].forEach(function (q) { if (mv && b === 5) k.fly(q[0], mv, [[0, [0, 0], 1], [m5, [0, 0], 1, eas], [m5 + 900, q[1], 1]]); else k.fly(q[0], false, [[0, b < 5 ? [0, 0] : q[1], 1]]); }); }; })(i);
    return { s: s, go: go };
  };

  // step 23: only closer is wrong. All texts at one place, then the second rule
  S[23] = function () {
    var D = [['q', 'The question', [230, 420], [300, 330], 0], ['a', 'Its answer', [430, 260], [370, 280], 1], ['b', 'A recipe for bread', [470, 470], [480, 500], 2], ['c', 'Another answer', [250, 200], [160, 190], 3]], Z = [400, 340], OFF = [[-9, 7], [9, -7], [9, 9], [-9, -9]], COL = [C.blue, C.blue, C.violet, C.ochre], s = '', X = 780, W = 404, y = function (i) { return 206 + i * 54; };
    s += part('<rect class="sheet" x="96" y="112" width="640" height="432" rx="14"/>' + text(120, 150, 'The places of the texts', B), KP({ on: 0 }));
    s += e.dash('M242,410 L418,271', C.blue, { on: 1, off: 2, wait: '@closer' }) + w.ar('M334,304 L345,297', [354, 291], { on: 6, wait: '@closer' }, GREEN, { a: -36, w: 3 });
    D.forEach(function (q, i) { var c = COL[i]; s += part('<g id="t23' + q[0] + '"><circle class="own" cx="' + q[2][0] + '" cy="' + q[2][1] + '" r="13" fill="' + (i === 1 || i === 3 ? '#fff' : c) + '" stroke="' + (i === 1 || i === 3 ? c : '#fff') + '" stroke-width="' + (i === 1 || i === 3 ? 5 : 2) + '"/></g>', KP({ on: 0 })); [[2, { on: 0, off: '2@same' }], [3, { on: 5, wait: '@away+80' }]].forEach(function (z) { var p = q[z[0]], lf = z[0] === 3 && i === 0; s += part(text(p[0] + (lf ? -24 : 24), p[1] + 8.4, q[1], { a: lf ? 'end' : 'start', s: bold }), KP(z[1])); }); });
    s += part(text(Z[0], Z[1] + 62, 'All texts at the same place', M), KP({ on: 2, off: '5@move', wait: '@same+900' }));
    s += w.paper(X, 112, W, 252, 'Score with the question', NAVY, { on: 1, wait: 0 }) + ['Its answer', 'A recipe for bread', 'Another answer'].map(function (q, i) { var o = { on: 1, now: [['6@answer'], ['3@recipe'], ['6@answers']][i], wait: 0 }; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(i) - 24) + '" width="' + (W - 24) + '" height="48" rx="9"/>' + text(X + 24, y(i) + 8.4, q), KP(o)) + part(text(X + W - 60, y(i) + 8.4, '?', M), KP({ on: 1, off: '2@score', wait: 0 })) + part(text(X + W - 60, y(i) + 8.4, '1', M), KP({ on: 2, off: '5@move', wait: L(2, '@score', 0) + 300 + i * 160 })) + part(text(X + W - 60, y(i) + 8.4, i ? 'low' : 'high', { a: 'middle', s: bold + ';fill:' + (i ? '#4A5876' : '#3E8159') }), KP({ on: 5, wait: '@away+80' })); }).join('');
    s += w.ltag('No page is nearer', X, 404, { on: 4, off: 5, now: ['4@cannot'], wait: '@search' }) + w.ltag('1. A pair: closer', X, 460, { on: 1, now: ['1@closer', '6@closer'], wait: '@closer' }) + w.ltag('2. Not a pair: away', X, 516, { on: 5, now: ['5@away', '6@away'], wait: '@rule' });
    s += w.ar('M318,347 L447,469', [456, 477], { on: 6, wait: '@away' }, '#8793AC', { a: 43.4, dash: 1 }) + w.ar('M286,316 L188,217', [180, 209], { on: 6, wait: '@away+300' }, '#8793AC', { a: 225, dash: 1 });
    var go = {}, i, d = function (a, b) { return [b[0] - a[0], b[1] - a[1]]; };
    for (i = 0; i <= 6; i++) (function (b) { go[b] = function (mv) { D.forEach(function (q, j) { var id = 't23' + q[0], z = d(q[2], [Z[0] + OFF[j][0], Z[1] + OFF[j][1]]), f = d(q[2], q[3]), a; if (mv && b === 2) { a = L(2, '@same', 0); k.fly(id, mv, [[0, [0, 0], 1], [a, [0, 0], 1, eas], [a + 900, z, 1]]); } else if (mv && b === 5) { a = L(5, '@move', 0) - 200; k.fly(id, mv, [[0, z, 1], [a, z, 1, eas], [a + 1000, f, 1]]); } else k.fly(id, false, [[0, b < 2 ? [0, 0] : b < 5 ? z : f, 1]]); }); }; })(i);
    return { s: s, go: go };
  };

  // step 24: two questions, one answer
  S[24] = function () {
    var s = '', card = function (id, x, y, wd, a, b, c, o) { return part('<g id="' + id + '"><rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (wd + 12) + '" height="100" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + wd + '" height="88" rx="12"/><circle class="own" cx="' + (x + 30) + '" cy="' + (y + 44) + '" r="11" fill="' + (c ? '#fff' : C.blue) + '" stroke="' + (c ? C.blue : '#fff') + '" stroke-width="' + (c ? 4.5 : 2) + '"/>' + text(x + 56, y + 37, a, { c: 'k' }) + text(x + 56, y + 69, b, B) + '</g>', KP(o)); }, WQ = 400, AX = 740, AY = 316, Y1 = 150, Y2 = 482, to1 = [AX - 96, 186 - Y1], to2 = [AX - 96, 446 - Y2];
    s += part(label(410, 250, 'rejected'), { on: 0, off: 2, now: ['1@rejected'] }) + part(text(640, 262, '=', { a: 'middle', s: bold + ';font-size:40px' }), KP({ on: 1, off: 2, wait: '@mean' })) + part(label(870, 250, 'declined'), { on: 0, off: 2, now: ['1@declined'] }) + w.tag('Who tells this to the program?', 640, 340, { on: 1, off: 2, now: ['1@program'], wait: '@tells' }) + w.tag('Nobody', 640, 398, { on: 1, off: 2, now: ['1@nobody'], wait: '@nobody' });
    s += part([[Y1, 1], [Y2, 1]].map(function (q) { return '<rect class="own" x="96" y="' + q[0] + '" width="' + WQ + '" height="88" rx="12" fill="none" stroke="#B9C5DA" stroke-width="2" stroke-dasharray="7 7"/>' + text(96 + WQ / 2, q[0] + 52, 'The place before', { a: 'middle', c: 'k' }); }).join(''), KP({ on: 4, wait: '@there' }));
    s += w.ar('M504,194 C640,194 620,340 716,344', [730, 344], { on: 3, off: '4@moves', wait: '@give' }) + w.ar('M504,526 C640,526 620,380 716,376', [730, 376], { on: 3, off: '4@moves', wait: '@both' });
    s += card('t24a', AX, AY, 444, 'The answer', 'Ask your bank for the reason', 1, { on: 3, now: ['3@ask', '4@answer', '5@answer'], wait: '@answer' }) + card('t24q', 96, Y1, WQ, 'Question 1', 'My card was rejected', 0, { on: 2, now: ['2@card', '4@first', '5@questions'], wait: '@one' }) + card('t24r', 96, Y2, WQ, 'Question 2', 'My payment was declined', 0, { on: 2, now: ['2@payment', '4@second', '5@questions'], wait: '@other' });
    s += w.who('Emma', 296, 392, 1.5, { on: 6, now: ['6@emma'], wait: 0 }) + w.ltag('Near each other', AX, 596, { on: 5, now: ['5@near#2'], wait: '@also' }) + w.ltag('Other words, but a near place', 96, 614, { on: 6, now: ['6@words'], wait: '@finds' });
    var go = {}, i; for (i = 0; i <= 6; i++) (function (b) { go[b] = function (mv) { [['t24q', to1, '@first'], ['t24r', to2, '@second']].forEach(function (q) { if (mv && b === 4) { var a = L(4, q[2] === '@first' ? '@moves' : '@one', 0); k.fly(q[0], mv, [[0, [0, 0], 1], [a, [0, 0], 1, eas], [a + 1100, q[1], 1]]); } else k.fly(q[0], false, [[0, b < 4 ? [0, 0] : q[1], 1]]); }); }; })(i);
    return { s: s, go: go };
  };
})();

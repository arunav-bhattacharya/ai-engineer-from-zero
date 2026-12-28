/* The 3D diagrams: the graph of the four parts in step 5 (who reads whom), step 18 (the whole picture). Steps 7 and 15 are in scenes4.js */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, BLUE = C.BLUE, CLAY = C.CLAY, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var tiny = function (P) { return Object.assign({}, P, { s: .001 }); }, P3 = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -12, ry: -10 }; };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 14, z: (q.z || 0) + 40 }), v.IO], [a + 640, q]]); };
  var N = ['Facts', 'Plan', 'Money', 'Letter'], POS = [P3(230, 176), P3(230, 330), P3(620, 330), P3(1020, 250)], SZ = [190, 100];
  // the solids of one graph: id + n + colour. co: the colours that a node can have
  var graph = function (id, co) { return N.map(function (n, i) { return co[i].map(function (c) { return v.solid(id + i + c, n, SZ[0], SZ[1], c, { d: 56, r: 18, fs: 28 }); }).join(''); }).join(''); };
  var put = function (id, co, now) { N.forEach(function (n, i) { co[i].forEach(function (c) { v.move(id + i + c, false, [[0, now[i] === c ? POS[i] : GONE]]); }); }); };
  var swap = function (id, i, a, b, at) { var P = POS[i]; v.move(id + i + a, true, [[0, P], [at, P], [at + 1, tiny(P)]]); v.move(id + i + b, true, [[0, tiny(P)], [at, tiny(P)], [at + 1, P, v.IO], [at + 240, Object.assign({}, P, { y: P.y - 14, z: 40 }), v.IO], [at + 640, P]]); };
  var AR = { pm: ['M342,330 H494', [506, 330], 0], ml: ['M732,318 C800,308 850,290 896,272', [906, 267], -24], fl: ['M342,176 C560,160 760,180 896,226', [906, 231], 22], pl: ['M342,300 C520,234 740,226 894,246', [905, 249], 10] };
  var arrow = function (n, op, c) { var a = AR[n]; return w.ar(a[0], a[1], op, c || NAVY, { a: a[2] }); };

  S[5] = function () {
    var s = '', co = [['sky'], ['sky'], ['sky'], ['sky']];
    s += v.scene(v.shade('q5s', 1000, 44, .1) + graph('q5', co), { on: 0 }, 'q5cam', CAM);
    s += arrow('pm', { on: 3, wait: '@needs' }) + arrow('ml', { on: 4, wait: '@reads' }) + arrow('fl', { on: 4, wait: L(4, '@reads') + 200 }) + arrow('pl', { on: 4, wait: L(4, '@reads') + 400 });
    s += [['Facts', 'Copy the data', 2, '@facts', '#8DA3C4'], ['Plan', 'What to do, on which day', 2, '@plan', '#8DA3C4'], ['Money', 'Fees and a total', 3, '@money', '#8DA3C4'], ['Letter', 'To the customer', 4, '@letter', '#8DA3C4']].map(function (q, i) { return k.duo(96 + i * 278, 420, 254, q[0], i === 1 ? 'What to do' : q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += w.block(96, 428, 1088, 66, 'Each part: a small prompt, and only the data that it needs', BLUE[0], BLUE[1], { on: 1, off: 2, now: ['1@prompt'], wait: '@small' });
    s += w.block(96, 540, 532, 64, 'The arrows make a graph', BLUE[0], BLUE[1], { on: 4, now: ['4@graph'], wait: '@graph' }) + w.block(652, 540, 532, 64, 'Each field belongs to one part', OK[0], OK[1], { on: 5, now: ['5@belongs', '5@part'], wait: '@belongs' });
    function rest() { v.move('q5s', false, [[0, P3(620, 396, -220)]]); put('q5', co, ['sky', 'sky', 'sky', 'sky']); }
    return { s: s, dy: 2, go: { 0: rest, 1: function (mv) { rest(); N.forEach(function (n, i) { v.move('q5' + i + co[i][0], mv, v.drop(POS[i], L(1, '@four') + i * 200, 560, 40)); }); }, 2: function (mv) { rest(); up('q50sky', mv, POS[0], L(2, '@facts')); up('q51sky', mv, POS[1], L(2, '@plan')); }, 3: function (mv) { rest(); up('q52sky', mv, POS[2], L(3, '@money')); }, 4: function (mv) { rest(); up('q53sky', mv, POS[3], L(4, '@letter')); }, 5: rest } };
  };

  k.g4 = { graph: graph, put: put, swap: swap, up: up, arrow: arrow, P3: P3, tiny: tiny, POS: POS, N: N, CAM: CAM, GONE: GONE };     // for scenes4.js

  S[18] = function () {
    var s = '', co = [['mint'], ['violet'], ['mint'], ['violet']];
    s += v.scene(v.shade('q8s', 1000, 44, .1) + graph('q8', co), { on: 0 }, 'q8cam', CAM) + ['pm', 'ml', 'fl', 'pl'].map(function (n) { return arrow(n, { on: 2, wait: '@letter' }); }).join('');
    s += w.block(96, 408, 346, 54, 'Green: code', OK[0], OK[1], { on: 1, now: ['1@code'], wait: '@code' }) + w.block(467, 408, 346, 54, 'Violet: the model', C.VIO[0], C.VIO[1], { on: 2, now: ['2@model'], wait: '@model' }) + w.ar('M1020,306 V322', [1020, 334], { on: 2, wait: '@checker' }, NAVY, { a: 90 }) + w.block(838, 340, 346, 50, 'The checker: names faults', BLUE[0], BLUE[1], { on: 2, now: ['2@checker'], wait: '@checker' }) + w.block(838, 408, 346, 54, 'Only what failed runs again', SAND[0], SAND[1], { on: 3, now: ['3@failed'], wait: '@failed' });
    s += part('<rect x="96" y="486" width="1088" height="124" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 532, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 524, 1, { on: 4, wait: '@take' }) + w.txt(314, 532, 'Take one prompt that asks for several things', { on: 4, now: [], wait: '@take' }) + k.num(286, 576, 2, { on: 5, wait: 0 }) + w.txt(314, 584, 'Which of them is only a copy or a sum? Take it out', { on: 5, wait: '@copy' });
    function rest(n) { v.move('q8s', false, [[0, P3(620, 396, -220)]]); N.forEach(function (q, i) { v.move('q8' + i + co[i][0], false, [[0, i % 2 === 0 || n > 1 ? POS[i] : GONE]]); }); }
    return { s: s, dy: 0, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('q80mint', mv, v.drop(POS[0], L(1, '@code'), 560, 40)); v.move('q82mint', mv, v.drop(POS[2], L(1, '@sum'), 560, 40)); }, 2: function (mv) { rest(2); v.move('q81violet', mv, v.drop(POS[1], L(2, '@plan'), 560, 40)); v.move('q83violet', mv, v.drop(POS[3], L(2, '@letter'), 560, 40)); }, 3: function (mv) { rest(2); up('q81violet', mv, POS[1], L(3, '@failed')); up('q83violet', mv, POS[3], L(3, '@read')); }, 4: function () { rest(2); }, 5: function () { rest(2); } } };
  };
})();

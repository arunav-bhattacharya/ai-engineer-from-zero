/* The 3D diagrams: the graph of the four parts in step 5 (who reads whom), step 7 (one round), step 13 (the place of the fault), step 16 (the whole picture) */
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
    var s = '', co = [['sky'], ['violet'], ['sand'], ['mint']];
    s += v.scene(v.shade('q5s', 1000, 44, .1) + graph('q5', co), { on: 0 }, 'q5cam', CAM);
    s += arrow('pm', { on: 3, wait: '@needs' }) + arrow('ml', { on: 4, wait: '@reads' }) + arrow('fl', { on: 4, wait: L(4, '@reads') + 200 }) + arrow('pl', { on: 4, wait: L(4, '@reads') + 400 });
    s += [['Facts', 'Copy the data', 2, '@facts', '#8DA3C4'], ['Plan', 'What to do, on which day', 2, '@plan', '#84749B'], ['Money', 'Fees and a total', 3, '@money', '#CDB88E'], ['Letter', 'To the customer', 4, '@letter', '#7FA487']].map(function (q, i) { return k.duo(96 + i * 278, 420, 254, q[0], i === 1 ? 'What to do' : q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); }).join('');
    s += w.block(96, 428, 1088, 66, 'Each part: a small prompt, and only the data that it needs', BLUE[0], BLUE[1], { on: 1, off: 2, now: ['1@prompt'], wait: '@small' });
    s += w.block(96, 540, 532, 64, 'The arrows make a graph', BLUE[0], BLUE[1], { on: 4, now: ['4@graph'], wait: '@graph' }) + w.block(652, 540, 532, 64, 'Each field belongs to one part', OK[0], OK[1], { on: 5, now: ['5@belongs', '5@part'], wait: '@belongs' });
    function rest() { v.move('q5s', false, [[0, P3(620, 396, -220)]]); put('q5', co, ['sky', 'violet', 'sand', 'mint']); }
    return { s: s, dy: 2, go: { 0: rest, 1: function (mv) { rest(); N.forEach(function (n, i) { v.move('q5' + i + co[i][0], mv, v.drop(POS[i], L(1, '@four') + i * 200, 560, 40)); }); }, 2: function (mv) { rest(); up('q50sky', mv, POS[0], L(2, '@facts')); up('q51violet', mv, POS[1], L(2, '@plan')); }, 3: function (mv) { rest(); up('q52sand', mv, POS[2], L(3, '@money')); }, 4: function (mv) { rest(); up('q53mint', mv, POS[3], L(4, '@letter')); }, 5: rest } };
  };

  // step 7: blue = from the first round, clay = wrong, sand = runs again, mint = saved
  S[7] = function () {
    var s = '', co = [['sky', 'mint'], ['sky', 'mint'], ['sky', 'clay', 'sand'], ['sky', 'sand']];
    s += v.scene(v.shade('q7s', 1000, 44, .1) + graph('q7', co), { on: 0 }, 'q7cam', CAM) + ['pm', 'ml', 'fl', 'pl'].map(function (n) { return arrow(n, { on: 0 }); }).join('');
    s += w.txt(620, 424, 'wrong fee', { on: 1, off: 3, wait: '@wrong' }, { a: 'middle', s: w.BAD.s }) + w.txt(620, 424, 'new key', { on: 3, now: ['3@key'], wait: '@new' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(1020, 344, 'runs again', { on: 4, now: ['4@again'], wait: '@again' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(230, 424, 'the same keys', { on: 5, now: ['5@keys'], wait: '@keys' }, { a: 'middle', s: w.G.s });
    s += k.duo(96, 456, 532, 'Round 1: 4 parts', 'The model writes all of them', { on: 1, now: ['1@four'], wait: '@model' }, '#8DA3C4', 0, { on: 1, wait: '@four' }) + k.duo(652, 456, 532, 'Round 2: money and letter', 'Facts and plan cost nothing', { on: 3, now: ['3@runs', '4@letter'], wait: '@runs' }, '#CDB88E', 0, { on: 3, wait: '@again' });
    s += part(k.small(96, 594, 'The fault and the last version go into the prompt of the part'), KP({ on: 2, now: [], wait: '@puts' }));
    function rest(m, l, f) { v.move('q7s', false, [[0, P3(620, 396, -220)]]); put('q7', co, [f || 'sky', f || 'sky', m, l]); }
    return { s: s, dy: 2, go: { 0: function () { rest('sky', 'sky'); }, 1: function (mv) { rest('clay', 'sky'); if (mv) swap('q7', 2, 'sky', 'clay', L(1, '@wrong')); }, 2: function (mv) { rest('clay', 'sky'); up('q72clay', mv, POS[2], L(2, '@money')); }, 3: function (mv) { rest('sand', 'sky'); if (mv) swap('q7', 2, 'clay', 'sand', L(3, '@runs')); }, 4: function (mv) { rest('sand', 'sand'); if (mv) swap('q7', 3, 'sky', 'sand', L(4, '@runs')); }, 5: function (mv) { rest('sand', 'sand', 'mint'); if (mv) { swap('q7', 0, 'sky', 'mint', L(5, '@facts')); swap('q7', 1, 'sky', 'mint', L(5, '@plan')); } } } };
  };

  // step 13: a fault in the plan, and a fault in the letter
  S[13] = function () {
    var s = '', co = [['mint'], ['mint', 'clay', 'sand'], ['mint', 'sand'], ['mint', 'sand', 'clay']];
    s += v.scene(v.shade('q9s', 1000, 44, .1) + graph('q9', co), { on: 0 }, 'q9cam', CAM) + ['pm', 'ml', 'fl', 'pl'].map(function (n) { return arrow(n, { on: 0 }); }).join('');
    s += w.txt(230, 424, 'again', { on: 1, off: 2, wait: '@run' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(1020, 344, 'again', { on: 1, off: 2, wait: L(1, '@run') + 260 }, { a: 'middle', s: 'font-weight:650' });
    s += w.txt(230, 424, 'the fault', { on: 3, off: 5, now: ['3@fault'], wait: '@plan' }, { a: 'middle', s: w.BAD.s }) + w.txt(620, 424, 'again', { on: 4, off: 5, wait: '@money' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(1020, 344, 'again', { on: 4, off: 5, wait: '@letter' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(1020, 344, 'the fault', { on: 5, off: '5@start', wait: '@end' }, { a: 'middle', s: w.BAD.s });
    s += k.duo(96, 452, 346, 'Only the failed part', '100 calls', { on: 2, now: ['2@both'], wait: '@result' }, '#7FA487', 0, { on: 2, wait: '@hundred' }) + k.duo(467, 452, 346, 'All model parts again', '100 calls', { on: 2, now: ['2@both'], wait: 0 }, '#8DA3C4', 0, { on: 2, wait: '@hundred' }) + k.duo(838, 452, 346, 'Fault at the end', '1 call for the repair', { on: 5, now: ['5@cheap'], wait: '@end' }, '#CDB88E', 0, { on: 5, wait: '@cheap' });
    s += w.block(96, 562, 1088, 58, 'Fault at the start: nearly everything runs again', BAD[0], BAD[1], { on: 5, off: 6, now: [], wait: '@start' });
    s += w.block(96, 562, 1088, 58, 'Here the small prompts and the code saved the money', SAND[0], SAND[1], { on: 6, now: ['6@prompts', '6@code'], wait: '@prompts' });
    function rest(p, m, l) { v.move('q9s', false, [[0, P3(620, 396, -220)]]); put('q9', co, ['mint', p, m, l]); }
    return { s: s, dy: 0, go: { 0: function () { rest('mint', 'mint', 'mint'); }, 1: function (mv) { rest('sand', 'mint', 'sand'); if (mv) { swap('q9', 1, 'mint', 'sand', L(1, '@run')); swap('q9', 3, 'mint', 'sand', L(1, '@run') + 260); } }, 2: function (mv) { rest('mint', 'mint', 'mint'); if (mv) { swap('q9', 1, 'sand', 'mint', 200); swap('q9', 3, 'sand', 'mint', 300); } }, 3: function (mv) { rest('clay', 'mint', 'mint'); if (mv) swap('q9', 1, 'mint', 'clay', L(3, '@plan')); }, 4: function (mv) { rest('clay', 'sand', 'sand'); if (mv) { swap('q9', 2, 'mint', 'sand', L(4, '@money')); swap('q9', 3, 'mint', 'sand', L(4, '@letter')); } },
      5: function (mv) { rest('clay', 'sand', 'sand'); if (!mv) return; var a = L(5, '@fault'), b = L(5, '@start'), P1 = POS[1], P2 = POS[2], P = POS[3], hop = function (id, at, on) { v.move(id, true, on ? [[0, tiny(P)], [at, tiny(P)], [at + 1, P], [b, P], [b + 1, tiny(P)]] : 0); };
        v.move('q91clay', true, [[0, P1], [a, P1], [a + 1, tiny(P1)], [b, tiny(P1)], [b + 1, P1]]); v.move('q91mint', true, [[0, tiny(P1)], [a, tiny(P1)], [a + 1, P1], [b, P1], [b + 1, tiny(P1)]]); v.move('q92sand', true, [[0, P2], [a, P2], [a + 1, tiny(P2)], [b, tiny(P2)], [b + 1, P2]]); v.move('q92mint', true, [[0, tiny(P2)], [a, tiny(P2)], [a + 1, P2], [b, P2], [b + 1, tiny(P2)]]); v.move('q93sand', true, [[0, P], [a, P], [a + 1, tiny(P)], [b, tiny(P)], [b + 1, P]]); hop('q93clay', a, 1); }, 6: function () { rest('mint', 'mint', 'mint'); } } };
  };

  S[16] = function () {
    var s = '', co = [['mint'], ['violet'], ['mint'], ['violet']];
    s += v.scene(v.shade('q8s', 1000, 44, .1) + graph('q8', co), { on: 0 }, 'q8cam', CAM) + ['pm', 'ml', 'fl', 'pl'].map(function (n) { return arrow(n, { on: 2, wait: '@letter' }); }).join('');
    s += w.block(96, 408, 346, 54, 'Green: code', OK[0], OK[1], { on: 1, now: ['1@code'], wait: '@code' }) + w.block(467, 408, 346, 54, 'Violet: the model', C.VIO[0], C.VIO[1], { on: 2, now: ['2@model'], wait: '@model' }) + w.ar('M1020,306 V322', [1020, 334], { on: 2, wait: '@checker' }, NAVY, { a: 90 }) + w.block(838, 340, 346, 50, 'The checker: names faults', BLUE[0], BLUE[1], { on: 2, now: ['2@checker'], wait: '@checker' }) + w.block(838, 408, 346, 54, 'Only what failed runs again', SAND[0], SAND[1], { on: 3, now: ['3@failed'], wait: '@failed' });
    s += part('<rect x="96" y="486" width="1088" height="124" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 532, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 524, 1, { on: 4, wait: '@take' }) + w.txt(314, 532, 'Take one prompt that asks for several things', { on: 4, now: [], wait: '@take' }) + k.num(286, 576, 2, { on: 5, wait: 0 }) + w.txt(314, 584, 'Which of them is only a copy or a sum? Take it out', { on: 5, wait: '@copy' });
    function rest(n) { v.move('q8s', false, [[0, P3(620, 396, -220)]]); N.forEach(function (q, i) { v.move('q8' + i + co[i][0], false, [[0, i % 2 === 0 || n > 1 ? POS[i] : GONE]]); }); }
    return { s: s, dy: 0, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); v.move('q80mint', mv, v.drop(POS[0], L(1, '@code'), 560, 40)); v.move('q82mint', mv, v.drop(POS[2], L(1, '@sum'), 560, 40)); }, 2: function (mv) { rest(2); v.move('q81violet', mv, v.drop(POS[1], L(2, '@plan'), 560, 40)); v.move('q83violet', mv, v.drop(POS[3], L(2, '@letter'), 560, 40)); }, 3: function (mv) { rest(2); up('q82mint', mv, POS[2], L(3, '@failed')); up('q83violet', mv, POS[3], L(3, '@read')); }, 4: function () { rest(2); }, 5: function () { rest(2); } } };
  };
})();

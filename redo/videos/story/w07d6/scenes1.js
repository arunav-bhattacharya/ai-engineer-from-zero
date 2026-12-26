/* Steps 2 to 9: the issue, the tent (one time), the score of the search, the score of the answer */
(function () {
  var k = KIT, S = k.S, t = k.ra, q3 = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, IO = 'ease-in-out', small = k.small, RED = '#C07F6E', put = q3.put, off = q3.off, up = q3.up, CAM = q3.CAM, TX = q3.TX;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; };

  // step 2: the issue, the four texts
  S[2] = function () {
    var s = '', X = 660, W = 524, T = [['scheduled-payments.md', '“up to 60 days ahead”', 5, '@sixty'], ['autopay.md', '“from $25 to $5,000”', 6, '@five'], ['autopay.md', '“Turning AutoPay off”', 3, ''], ['cutoff-times.md', '“on time if it posts by 11:59 pm”', 3, '']];
    s += w.issue(96, 106, 536, 316, 'Wrong payment limit', 58, { on: 0, now: ['1@issue'] }, { repo: 'bill-app / support-bot', by: 'today' }) + w.comment(112, 236, 504, 'support', [['The bot: up to $5,000', '', { on: 1, wait: '@issue' }], ['The help page: up to $10,000', '', { on: 1, wait: '@list' }], ['Larger model: the same $5,000', '', { on: 2, now: ['2@same'], wait: '@same' }, '']], { on: 0 });
    s += w.who('Jack', 180, 574, 1.6, { on: 0, now: ['1@jack', '4@jack'] }) + part('<rect class="hl" x="284" y="452" width="354" height="138" rx="18"/><rect class="sheet" x="290" y="458" width="342" height="126" rx="16"/>' + text(314, 496, 'The customer asked', { c: 'k' }) + text(314, 532, 'How far ahead?', B) + text(314, 566, 'How much at once?', B), KP({ on: 3, now: ['3@customer'], wait: '@asked' }));
    s += part(text(X, 134, 'What the search gave to the model', B), KP({ on: 4, wait: '@prints' })) + T.map(function (r, i) { return u.duo(X, 158 + i * 104, W, r[0], r[1], { on: 4, now: r[3] ? [r[2] + r[3]] : [], wait: L(4, '@four') + i * 200 }, i === 0 ? '#7FA487' : i === 1 ? RED : '#8FA3C2'); }).join('');
    s += w.ok(X + W - 30, 202, { on: 5, wait: '@right' }) + w.no(X + W - 30, 306, { on: 6, wait: '@five' }) + part(label(X + W / 2, 600, 'No text about the most for one payment'), { on: 6, now: ['6@no'], wait: '@no' });
    return { s: s, dy: 2 };
  };

  // the hut of the meadow gets a halo and its name
  function store(o) { var a = t.at(t.HUT[0], t.HUT[1]); return part(label(0, 124, 'Store room', [a[0] - 34, a[1] - 90], { left: 90 }), o); }
  function name(u, v, x, y, n, o) { var a = t.at(u, v); return part(label(x, y, n, [a[0], a[1] + 6]), o); }
  var J = [-96, -74], PK = [-62, -6], BD = [160, -36];

  S[3] = function () {
    var s = '', b0 = t.at(-26, -44), b1 = t.at(108, -84), X = 800, card = function (y, no, a, o) { return part(t.hl(X - 6, y - 6, 332, 80) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="320" height="68" rx="10"/><circle cx="' + (X + 38) + '" cy="' + (y + 34) + '" r="16" fill="#EDF1F8"/>' + text(X + 38, y + 42, no, { a: 'middle', s: 'font-weight:650' }) + text(X + 72, y + 42, a), KP(o)); };
    s += t.meadow({ on: 0 }) + store({ on: 0 });
    s += t.tent('up', { on: 2, off: '3@falls', now: ['2@builds'], wait: '@builds' }) + t.tent('down', { on: 3, now: ['3@falls'], wait: L(3, '@falls') + 60 });
    s += t.on('Figure', PK[0], PK[1], { on: 0, now: ['2@person'] }, t.PACK) + t.on('Figure', J[0], J[1], { on: 0, off: '3@jack', now: ['1@jack'] }, k.CAST.Jack) + name(J[0], J[1], 178, 560, 'Jack', { on: 1, now: ['1@jack', '3@jack', '4@he'], wait: '@jack' });
    s += t.on('Figure', J[0], J[1], { on: 3, now: ['3@jack', '4@he'], wait: L(3, '@jack') + 100 }, Object.assign({}, k.CAST.Jack, { pose: 'hold', thing: t.BOOK }));
    s += '<g id="bag3">' + part(k.halo(b0[0], b0[1], 52, 24) + k.draw('CampBag', b0[0], b0[1], t.M.f), { on: 2, now: ['2@bag'], off: '4@looks+500', wait: '@bag', cls: 'keep' }) + '</g>' + t.on('CampBag', -8, -84, { on: 4, now: ['4@bag'], wait: L(4, '@looks') + 300 }, { open: 1 }, [52, 24]);
    s += t.on('Figure', BD[0], BD[1], { on: 2, now: ['2@another', '3@builder'], wait: '@another' }, Object.assign({ flip: 1 }, t.BUILD)) + name(BD[0], BD[1], 650, 610, 'The builder', { on: 2, now: ['2@another', '3@builder'], wait: '@another' });
    s += card(130, 1, 'Pack the bag', { on: 2, now: ['2@packs', '4@bag'], wait: '@packs' }) + part(arrow('M960,208 V234', [960, 246], NAVY, { a: 90 }), KP({ on: 2, cls: 'draw keep', wait: '@another' })) + card(258, 2, 'Build the tent', { on: 2, now: ['2@builds', '3@builder'], wait: '@builds' }) + part(arrow('M960,336 V362', [960, 374], BAD, { a: 90 }), KP({ on: 3, cls: 'draw keep', wait: '@falls' })) + part('<rect class="bad" x="' + X + '" y="386" width="320" height="68" rx="10"/>' + text(X + 72, 428, 'The tent falls down', { s: t.badf }) + k.xmark(X + 38, 420), KP({ on: 3, wait: '@falls' }));
    s += part(label(0, 516, 'A better builder?', null, { left: X }), { on: 3, now: ['3@teach'], wait: '@teach' }) + part(label(0, 572, 'First: look into the bag', null, { left: X }), { on: 4, now: ['4@looks'], wait: '@looks' });
    var b2 = t.at(-8, -84), e = [b2[0] - b0[0], b2[1] - b0[1]], d = [b1[0] - b0[0], b1[1] - b0[1]], end = function () { k.fly('bag3', false, [[0, d, 1]]); };
    return { s: s, go: { 0: function () { k.fly('bag3', false, [[0, [0, 0], 1]]); }, 1: function () { k.fly('bag3', false, [[0, [0, 0], 1]]); }, 2: function (mv) { var a = L(2, '@another'); k.fly('bag3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, IO], [a + 1100, d, 1]]); }, 3: end, 4: function (mv) { var a = Math.max(100, L(4, '@looks') - 700); k.fly('bag3', mv, [[0, d, 1], [a, d, 1, IO], [a + 900, e, 1]]); } } };
  };

  // the four parts, large, with their names
  var PARTS = [['CampPoles', 'Poles', .92, 4], ['CampCloth', 'Cloth', 1.15, 8], ['CampPegs', 'Pegs', 1.25, 2], ['CampRopes', 'Ropes', 1.1, 6]];

  S[4] = function () {
    var s = '', X = 780, y = function (i) { return 214 + i * 72; }, w4 = ['@poles', '@cloth', '@pegs', '@ropes'], G = [[-8, -84], [54, -84], [100, -88], [136, -86]], st = t.at(-112, 44);
    s += t.meadow({ on: 0 }) + part(k.halo(st[0], st[1], 100, 56) + k.draw('CampHut', st[0], st[1], t.M.f), KP({ on: 3, now: ['3@store'], wait: 0 })) + t.tent('down', { on: 0 }) + store({ on: 3, now: ['3@store'], wait: '@store' });
    s += t.on('Figure', J[0], J[1], { on: 0, now: ['1@jack'] }, Object.assign({}, k.CAST.Jack, { pose: 'carry', slip: 1 })) + name(J[0], J[1], 178, 560, 'Jack', { on: 0, now: ['1@jack'] });
    s += part(k.paper(X, 110, 400, 400, 'Parts list: large tent', '#8E9F66'), KP({ on: 1, wait: '@list' }));
    PARTS.forEach(function (p, i) { s += part(k.hi(X + 14, y(i), 372, i === 3 ? 0 : 0) + k.draw(p[0], X + 84, y(i) + p[3], p[2]) + text(X + 160, y(i) + 8, p[1]), KP({ on: 1, wait: L(1, '@parts') + i * 160 })); });
    s += t.on('CampBag', G[0][0], G[0][1], { on: 0, now: ['1@bag'] }, { open: 1 }, [52, 24]) + name(G[0][0], G[0][1], 372, 610, 'The bag', { on: 0, now: ['1@bag'] });
    [0, 1, 2].forEach(function (i) { s += t.on(PARTS[i][0], G[i + 1][0], G[i + 1][1], { on: 2, now: ['2' + w4[i]], wait: w4[i] }, {}, [40, 18]) + part(k.tick(X + 350, y(i)), KP({ on: 2, wait: w4[i] })); });
    s += part('<rect x="' + (X + 14) + '" y="' + (y(3) - 32) + '" width="372" height="64" rx="8" fill="none" stroke="' + BAD + '" stroke-width="2.2"/>' + k.xmark(X + 350, y(3)), KP({ on: 2, wait: '@ropes' })) + t.on('Figure', BD[0], BD[1], { on: 0, now: ['3@builder'] }, Object.assign({ flip: 1 }, t.BUILD));
    s += part(text(X, 624, 'More practice') + k.xmark(X + 176, 616), KP({ on: 3, wait: '@practice' })) + t.good(X, 562, 'Repair the packing', { on: 3, wait: '@mistake' });
    return { s: s };
  };
  S[5] = function () {
    var s = '', X = [176, 394, 612, 830, 1066], Y = 290, Z = 440, A = function (i, y, o) { return part(arrow('M' + (X[i] + (i === 0 ? 84 : 60)) + ',' + y + ' H' + (X[i + 1] - (i === 3 ? 126 : 72)), [X[i + 1] - (i === 3 ? 114 : 60), y], '#8DA3C4'), KP(Object.assign({ cls: 'draw keep' }, o))); }, up = function (i, d, o, h) { return part(k.halo(X[i], Y, h || 40, 18) + d, o); }, lab = function (i, y, n, o) { return part(label(X[i], y, n), o); };
    s += up(1, k.draw('Figure', X[1], Y, 1.5, t.PACK), { on: 0, now: ['2@person'] }) + lab(1, 336, 'The packer', { on: 0, now: ['2@person'] }) + up(3, k.draw('Figure', X[3], Y, 1.5, Object.assign({}, t.BUILD)), { on: 0, now: ['3@builder'] }) + lab(3, 336, 'The builder', { on: 0, now: ['3@builder'] });
    s += up(0, k.draw('CampHut', X[0], Y - 28, 1.02), { on: 2, now: [], wait: 0 }, 90) + lab(0, 336, 'Store room', { on: 2, now: [], wait: 0 }) + A(0, 262, { on: 2, wait: '@search' });
    s += part([0, 1, 2].map(function (i) { return k.page(X[0] - 13 + i * 13, Z - 9 + i * 9, 1.35); }).join('') + label(X[0], 528, 'Help pages'), { on: 2, now: [], wait: 0 }) + part('<ellipse class="halo" cx="' + X[1] + '" cy="' + Z + '" rx="60" ry="50"/>' + t.lens(X[1] - 5, Z - 6, 1.1) + label(X[1], 528, 'Search'), { on: 2, now: ['2@search'], wait: '@search' }) + A(0, Z, { on: 2, wait: '@search' });
    s += up(2, k.draw('CampBag', X[2], Y - 22, 1.5), { on: 2, now: ['2@bag'], wait: '@bag' }, 66) + lab(2, 336, 'The bag', { on: 2, now: ['2@bag'], wait: '@bag' }) + A(1, 262, { on: 2, wait: '@bag' }) + A(1, Z, { on: 2, wait: '@texts' });
    s += part('<rect class="sheet" x="' + (X[2] - 56) + '" y="' + (Z - 52) + '" width="112" height="104" rx="10"/>', KP({ on: 2, wait: '@texts' })) + lab(2, 528, 'Four texts', { on: 2, now: ['2@texts'], wait: '@texts' }) + [0, 1, 2, 3].map(function (i) { return part(k.page(X[2] - 24 + (i % 2) * 48, Z - 24 + (i > 1 ? 48 : 0), .76, '#8DA3C4'), KP({ on: 2, wait: L(2, '@four') + i * 130 })); }).join('');
    s += k.brain(X[3], Z, .66, 'n5', { on: 3, now: ['3@model'], wait: '@model' }, 0) + lab(3, 528, 'The model', { on: 3, now: ['3@model'], wait: '@model' }) + A(2, 262, { on: 3, wait: '@builder' }) + A(2, Z, { on: 3, wait: '@model' });
    s += up(4, k.draw('CampTent', X[4], Y - 38, .9, { ropes: 1 }), { on: 3, now: ['3@tent'], wait: '@tent' }, 112) + lab(4, 336, 'The tent', { on: 3, now: ['3@tent'], wait: '@tent' }) + part('<rect class="sheet" x="' + (X[4] - 62) + '" y="' + (Z - 46) + '" width="124" height="92" rx="12"/><path d="M' + (X[4] - 42) + ',' + (Z - 20) + ' h84 M' + (X[4] - 42) + ',' + Z + ' h84 M' + (X[4] - 42) + ',' + (Z + 20) + ' h50" stroke="#C3CAD8" stroke-width="6" stroke-linecap="round"/>', KP({ on: 3, wait: '@answer' })) + lab(4, 528, 'The answer', { on: 3, now: ['3@answer'], wait: '@answer' }) + A(3, 262, { on: 3, wait: '@tent' }) + A(3, Z, { on: 3, wait: '@answer' });
    s += part(k.slip(120, 606, 1.2, '#8E9F66') + label(0, 606, 'The parts list', null, { left: 152 }), { on: 4, now: ['4@list'], wait: '@parts' }) + part(text(346, 616, '=', { s: 'font-size:30px;font-weight:650' }), KP({ on: 4, wait: '@writes' })) + part(label(0, 606, 'The right texts of a question', null, { left: 384 }), { on: 4, now: ['4@texts'], wait: '@writes' }) + part(text(760, 614, 'A person writes it', B), KP({ on: 4, wait: '@person' }));
    return { s: s, dy: 0 };
  };

  // step 6: the four texts in the glass, the two that the question needs, and the scores
  S[6] = function () {
    var s = '', h = '', GP = { x: 560, y: 330, rx: -8, ry: -12 }, C = [['Planning', 'blue'], ['AutoPay', 'white'], ['AutoPay off', 'white'], ['On time', 'white']], it = function (i) { return v.on(GP, { x: 0, y: -108 + i * 72, z: -16 }); }, need = function (i) { return P(212, 266 + i * 96); }, RX = 800, W = 384;
    h += v.glass('g6', 304, 324, '', { d: 80, r: 28, e: 8 }) + C.map(function (c, i) { return v.solid('t6' + i, c[0], 262, 56, c[1], { d: 44, fs: 24, r: 14 }); }).join('') + ['Planning', 'Limits'].map(function (c, i) { return v.solid('n6' + i, c, 218, 60, 'blue', { d: 50, fs: 25, r: 15 }); }).join('') + v.solid('k6', 'Limits', 218, 60, v.KIND.hot, { d: 50, fs: 25, r: 15 });
    s += v.scene(h, { on: 0 }, 'c6', CAM) + part(text(212, 190, 'The question needs', { a: 'middle', s: B.s }), KP({ on: 2, wait: '@needs' })) + part(text(560, 146, 'The search brought', { a: 'middle', s: B.s }), KP({ on: 0 })) + w.ok(212, 224 - 2, { on: 9 });
    s += part(label(212, 430, 'Missing'), { on: 3, now: ['3@one'], wait: '@one' });
    [['Recall', 'Of what you need, how much came?', '1 of 2', 4, '@recall', '@two', 1], ['Precision', 'Of what came, how much is useful?', '1 of 4', 5, '@precision', '@four', 2], ['Place of the first right text', 'First is best', '1st', 6, '@place', '@first', 3]].forEach(function (r, i) { var y = 112 + i * 156; s += part('<rect class="hl" x="' + (RX - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="148" rx="18"/><rect class="sheet" x="' + RX + '" y="' + y + '" width="' + W + '" height="136" rx="16"/>' + text(RX + 24, y + 38, r[0], B) + text(RX + 24, y + 70, r[1], { c: 'k', s: 'font-size:21px' }), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + part(text(RX + 24, y + 116, r[2], { s: 'font-size:34px;font-weight:700' }), KP({ on: r[3], wait: r[3] === 6 ? '@better' : r[5] })); });
    var go = {}; N(7).forEach(function (n) { go[n] = function (mv) {
      put('g6', GP); C.forEach(function (c, i) { put('t6' + i, it(i)); }); [0, 1].forEach(function (i) { put('n6' + i, n >= 2 && !(i && n >= 3) ? need(i) : off(need(i))); }); put('k6', n >= 3 ? need(1) : off(need(1)));
      if (n === 1) C.forEach(function (c, i) { v.move('t6' + i, mv, v.drop(it(i), 200 + (3 - i) * 260, 560, 120)); });
      if (n === 2) [0, 1].forEach(function (i) { v.move('n6' + i, mv, v.slide(need(i), L(2, i ? '@limits' : '@planning'), 620, -160)); });
      if (n === 3 && mv) { up(mv, 't60', it(0), L(3, '@one'), 80); var a = L(3, '@one', 100), way = [[0, need(1)], [a, need(1), v.IO], [a + 300, Object.assign({}, need(1), { z: 60 }), v.IO], [a + 800, need(1)]]; v.move('n61', true, way); v.tint('n61', 'k6', way, a, 300); }
      if (n === 4) { up(mv, 'n60', need(0), L(4, '@need')); up(mv, 'k6', need(1), L(4, '@need') + 200); } if (n === 5) C.forEach(function (c, i) { up(mv, 't6' + i, it(i), L(5, '@came') + i * 140, 50); }); if (n === 6) up(mv, 't60', it(0), L(6, '@first'), 80);
    }; });
    s = s.replace(w.ok(212, 222, { on: 9 }), '');
    return { s: s, dy: 2, go: go };
  };

  // step 7: the real result for eighteen questions
  S[7] = function () {
    var s = '', base = 530, Z = 3, C = [['h7', '100%', 100, 'sky', 850, 'Hit rate', 4, '@least'], ['r7', '94%', 94.4, 'blue', 988, 'Recall', 4, '@recall'], ['m7', '0.89', 89, 'violet', 1126, 'Place', 4, '@percent']], CP = function (c) { return P(c[4], base - c[2] * Z / 2); };
    s += w.term(96, 112, 646, 396, 'Terminal', { on: 0 }) + w.cmd(108, 186, 622, '$ uv run python evals/retrieval_eval.py', { on: 1, now: ['1@test'], wait: '@test' }) + [['MISS  cutoff-9pm', 5, '@two'], ['MISS  schedule-limits', 5, '@two+300']].map(function (r, i) { return w.cmd(108, 232 + i * 34, 622, red(r[0]), { on: r[1], now: i ? ['6@one'] : [], wait: r[2] }, i); }).join('') + [['18 answerable cases, k=4', 3, '@eighteen'], ['hit@4     100%', 4, '@least'], ['recall@4   94%', 4, '@recall'], ['MRR       0.89', 4, '@percent']].map(function (r, i) { return w.cmd(108, 318 + i * 36 + (i ? 8 : 0), 622, r[0], { on: r[1], now: i ? [r[1] + r[2]] : ['3@eighteen'], wait: r[2] }); }).join('');
    s += u.duo(96, 530, 308, 'evals/testset.jsonl', 'The right texts are in it', { on: 2, now: ['2@names'], wait: '@written' }, NAVY) + u.duo(428, 530, 314, 'No chat model', 'All searches: 0.6 seconds', { on: 3, now: ['3@second'], wait: '@no' }, '#7FA487') + part(label(988, 622, 'schedule-limits: our customer'), { on: 6, now: ['6@customer'], wait: '@customer' });
    s += part('<path d="M770,' + (base + 2) + ' H1190" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 4, wait: 0 })) + w.who('Jack', 1035, 578, 1.5, { on: 0, off: '4@least', now: ['1@jack'] }) + part(text(1035, 200, '18 questions', { a: 'middle', s: B.s }), KP({ on: 1, off: '4@least', wait: '@eighteen' })) + v.scene(N(18).map(function (i) { return v.solid('e7' + i, '?', 48, 48, 'blue', { d: 34, fs: 24, r: 13 }) + v.solid('k7' + i, '', 48, 48, 'sky', { d: 34, fs: 24, r: 13 }); }).join('') + C.map(function (c) { return v.solid(c[0], c[1], 108, c[2] * Z, c[3], { d: 66, fs: 27, r: 16 }); }).join(''), { on: 0 }, 'c7', CAM) + C.map(function (c) { return part(text(c[4], base + 40, c[5], { a: 'middle', s: B.s }), KP({ on: 4, wait: c[7] })); }).join('');
    var go = {}; N(7).forEach(function (n) { go[n] = function (mv) { N(18).forEach(function (i) { var p = P(900 + (i % 6) * 54, 262 + Math.floor(i / 6) * 66), e = 'e7' + i, q = 'k7' + i; put(e, n === 1 || n === 2 ? p : off(p)); put(q, n === 3 ? p : off(p)); if (n === 1) v.move(e, mv, v.drop(p, L(1, '@eighteen') + i * 70, 460, 80)); if (n === 3 && mv) { var a = L(3, '@all') + i * 60, way = k.b7.hid([[0, p], [a, p, v.IO], [a + 200, Object.assign({}, p, { z: 50 }), v.IO], [a + 520, p]]); v.move(e, true, way); v.tint(e, q, way, a, 200); } if (n === 4 && mv) v.move(q, true, k.b7.hid([[0, p], [Math.max(100, L(4, '@least') - 400), p, v.IN], [Math.max(100, L(4, '@least') - 400) + 420, off(p)]])); }); C.forEach(function (c) { put(c[0], n >= 4 ? CP(c) : off(CP(c))); if (n === 4) v.move(c[0], mv, v.drop(CP(c), L(4, c[7]), 680, 110)); }); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 8: the claims of the answer and their sources
  S[8] = function () {
    var s = '', h = '', cl = function (i) { return P(256, 300 + i * 136); }, tx = function (i) { return P(884, 196 + i * 92); }, A0 = P(256, 368), SRC = ['Planning: 60 days ahead', 'AutoPay: $25 to $5,000', 'AutoPay off', 'On time'];
    h += v.solid('a8', 'The answer', 300, 210, 'white', { d: 66, fs: 28, r: 22 }) + [['60 days ahead', 'mint'], ['AutoPay: $5,000', 'sky']].map(function (c, i) { return v.solid('q8' + i, c[0], 292, 84, c[1], { d: 58, fs: 26, r: 18 }); }).join('') + SRC.map(function (c, i) { return v.solid('t8' + i, c, 348, 62, i < 2 ? ['mint', 'sky'][i] : 'white', { d: 48, fs: 24, r: 15 }); }).join('');
    s += v.scene(h, { on: 0 }, 'c8', CAM) + part(text(256, 214, 'Two claims', { a: 'middle', s: B.s }), KP({ on: 2, wait: '@claims' })) + part(text(884, 140, 'The four texts', { a: 'middle', s: B.s }), KP({ on: 2, wait: '@four' }));
    s += w.ar('M424,292 C540,288 560,204 676,198', [692, 197], { on: 4, wait: '@first' }, GREEN, { a: -4 }) + w.ar('M424,430 C540,428 560,298 676,290', [692, 289], { on: 5, wait: L(5, '@this') - 500 }, GREEN, { a: -4 }) + w.ok(1106, 196, { on: 4, wait: '@first' }) + w.ok(1106, 288, { on: 5, wait: '@text' });
    s += part('<rect class="hl" x="90" y="534" width="560" height="92" rx="18"/><rect class="sheet" x="96" y="540" width="548" height="80" rx="16"/>' + text(122, 589, 'Faithfulness: claims with a source', B), KP({ on: 3, now: ['3@faithfulness'], wait: '@share' })) + part(text(620, 592, '2 of 2', { a: 'end', s: 'font-size:32px;font-weight:700' }), KP({ on: 5, wait: '@too' }));
    var go = {}; N(6).forEach(function (n) { go[n] = function (mv) {
      put('a8', n >= 2 ? off(A0) : A0); [0, 1].forEach(function (i) { put('q8' + i, n >= 2 ? cl(i) : off(cl(i))); }); SRC.forEach(function (c, i) { put('t8' + i, n >= 2 ? tx(i) : off(tx(i))); });
      if (n === 1) up(mv, 'a8', A0, L(1, '@half'));
      if (n === 2 && mv) { var a = L(2, '@claims', 100); v.move('a8', true, [[0, A0], [a, A0], [a + 160, off(A0)]]); [0, 1].forEach(function (i) { v.move('q8' + i, true, [[0, off(P(256, 330 + i * 76))], [a, off(P(256, 330 + i * 76))], [a + 140, P(256, 326 + i * 84), v.OUT], [a + 700, cl(i)]]); }); SRC.forEach(function (c, i) { v.move('t8' + i, true, v.slide(tx(i), L(2, '@four') + i * 130, 600, 180)); }); }
      if (n === 4) { up(mv, 'q80', cl(0), L(4, '@sixty')); up(mv, 't80', tx(0), L(4, '@first')); } if (n === 5) { up(mv, 'q81', cl(1), L(5, '@five')); up(mv, 't81', tx(1), L(5, '@text')); }
    }; });
    return { s: s, dy: 2, go: go };
  };

  // step 9: faithful and wrong
  S[9] = function () {
    var s = '', X = [96, 652], W = 532, big = 'font-size:52px;font-weight:700', Y = 190;
    s += w.phone(88, 106, 290, { on: 0 }, { h: 236, name: 'Bill app' }) + w.chat(88, 106, 290, [{ me: 1, t: 'How much at once?', o: { on: 0 } }, { t: 'AutoPay: $5,000', o: { on: 0, now: ['1@autopay'] } }]) + part(label(514, 232, 'Not the question', null, {}), { on: 1, now: ['1@not'], wait: '@not' });
    s += part('<rect class="hl" x="' + (X[1] - 6) + '" y="106" width="' + (W + 12) + '" height="212" rx="18"/>' + k.paper(X[1], 112, W, 200, 'Faithfulness', '#8FA3C2') + text(X[1] + 26, 210, 'Did the model make something up?'), KP({ on: 1, now: ['1@faithful', '2@faithfulness'], wait: '@faithful' })) + part(text(X[1] + 26, 280, '2 of 2', { s: big }) + text(X[1] + 190, 276, 'Nothing made up', { s: 'font-weight:650;fill:#4C7A57' }), KP({ on: 2, wait: '@finds' }));
    s += part('<rect class="hl" x="90" y="344" width="544" height="252" rx="18"/>' + k.paper(96, 350, W, 240, 'Facts of a right answer', NAVY), KP({ on: 3, now: ['3@facts'], wait: '@writes' })) + [['60 days', '@sixty', 1], ['$10,000', '@ten', 0]].map(function (r, i) { var y = 458 + i * 62; return part('<rect class="hl" x="108" y="' + (y - 34) + '" width="508" height="52" rx="10"/>' + text(122, y, r[0], { s: 'font-size:28px;font-weight:650' }), KP({ on: 3, now: ['3' + r[1]], wait: r[1] })) + (r[2] ? w.ok(586, y - 8, { on: 4, wait: '@looks' }) : w.no(586, y - 8, { on: 4, wait: '@one' })); }).join('');
    s += part('<rect class="hl" x="' + (X[1] - 6) + '" y="344" width="' + (W + 12) + '" height="252" rx="18"/>' + k.paper(X[1], 350, W, 240, 'Correctness', RED) + text(X[1] + 26, 448, 'Are the facts in the answer?'), KP({ on: 4, now: ['5@correctness'], wait: '@finds' })) + part(text(X[1] + 26, 520, '1 of 2', { s: big + ';fill:#8E4636' }), KP({ on: 4, wait: '@one' })) + part(text(X[1] + 26, 564, 'Code finds clear facts', { c: 'k' }), KP({ on: 5, wait: '@code' }));
    return { s: s, dy: 2 };
  };
})();

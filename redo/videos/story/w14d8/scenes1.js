/* Steps 2 to 9: the draft, the café (one time), what a run is, the list, the three rules, the numbers, the check */
(function () {
  var k = KIT, S = k.S, t = k.w3, b = k.b7, w = k.work, u = k.dv, v = k.studio, part = k.part, label = k.label, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, RED = '#C07F6E', put = b.put, off = b.off, up = b.up, CAM = b.CAM, C = k.tokd;
  var red = function (s) { return '<tspan fill="#FFA39A">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); }, N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }, each = function (n, f) { var go = {}; N(n).forEach(function (i) { go[i] = function (mv) { f(i, mv); }; }); return go; };
  var head = function (x, y, s, q, a) { return part(text(x, y, s, { a: a || 'middle', s: B.s }), KP(q)); }, clay = function (mv, a, bl, p, at, d) { if (!mv) return; var way = b.hid([[0, p], [at, p, v.IO], [at + 260, Object.assign({}, p, { z: 60 }), v.IO], [at + 740, p]]); v.move(a, true, way); v.tint(a, bl, way, at, d || 300); };

  S[2] = function () {
    var s = '', D = [['AI helper for bills', '10 of 10 access cases hold', 3, '@helper', 'sky'], ['Search', '40% better', 3, '@search', 'sand'], ['Team of 12', '“Led AI adoption”', 4, '@team', 'violet'], ['Research agent', '5 supported, 4 refuted, 3 open', 4, '@research', 'mint']], Y = function (i) { return 156 + i * 104; }, AT = function (i) { return P(560, Y(i)); };
    s += w.who('Zoe', 200, 340, 2.1, { on: 0, now: ['1@zoe'] }) + u.duo(96, 420, 262, 'A chart', 'Three months ago', { on: 2, now: ['2@chart'], wait: '@chart' }, '#CDB88E') + u.duo(96, 530, 262, 'The data', 'It is gone', { on: 2, now: ['2@data'], wait: '@data' }, RED);
    s += v.scene(D.map(function (r, i) { return v.solid('d2' + i, r[0], 330, 78, r[4], { d: 62, fs: 28, r: 22 }); }).join(''), { on: 0 }, 'c2', CAM) + D.map(function (r, i) { return w.txt(752, Y(i) + 8, r[1], { on: r[2], wait: L(r[2], r[3]) + 400 }, { c: 'k' }) + (i === 3 || !i ? w.ok(1160, Y(i), { on: 6, wait: L(6, '@yes') + i * 100 }) : part('<circle cx="1160" cy="' + Y(i) + '" r="17" fill="#fff" stroke="#C07F6E" stroke-width="1.8"/>' + text(1160, Y(i) + 8, '?', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 5, wait: L(5, '@each') + i * 220 }))); }).join('');
    s += part(label(790, 566, 'Can I print this number again today?'), { on: 5, now: ['5@print'], wait: '@question' });
    return { s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { put('d2' + i, n >= r[2] ? AT(i) : off(AT(i))); if (n === r[2]) v.move('d2' + i, mv, v.slide(AT(i), Math.max(80, L(n, r[3]) - 200), 640, 200)); if (n === 6 && (i === 3 || !i)) up(mv, 'd2' + i, AT(i), L(6, '@yes') + i * 100, 70); }); }) };
  };

  // the café, one time
  S[3] = function () {
    var x = 700, s = '<g transform="translate(0 -8)">' + t.room('Cafe', { on: 0, now: [] }) + t.seat(t.GUEST, ['3@guest', '4@guest']) + '<g id="pl3">' + t.thing('PlateBack', 46, -34, 28, { on: 3, wait: '@gets' }, { left: .5 }, 0, 0) + '</g></g>', gp = t.at(t.N, 16, -36), c0 = t.at(t.N, 46, -34, 28), c1 = t.at(t.N, 20, 40, 44), g3 = L(3, '@gets', 0);
    s += t.paper(x, 104, 484, 216, 'The menu', '#B98D5E', { on: 1, now: ['1@menu'], wait: '@photos' });
    [['soup', 'Soup'], ['pasta', 'Pasta'], ['salad', 'Salad']].forEach(function (q, i) { s += t.photo(x + 24 + i * 151, 170, 134, 96, q[0], i === 1 ? 3.9 : 2.6, { on: 1, now: i === 1 ? ['2@photo'] : [], wait: L(1, '@photos') + i * 200 }) + t.txt(x + 91 + i * 151, 300, q[1], { on: 1, wait: L(1, '@photos') + i * 200 }, { a: 'middle' }) + part('<circle cx="' + (x + 142 + i * 151) + '" cy="186" r="17" fill="#fff" stroke="#C07F6E" stroke-width="1.8"/>' + text(x + 142 + i * 151, 194, '?', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 4, off: 5, wait: L(4, '@doubts') + i * 200 })); });
    s += t.photo(x + 24, 346, 170, 118, 'pasta', 5, { on: 2, now: ['2@large'], wait: '@shows' }) + t.txt(x + 109, 500, 'From the web', { on: 2, wait: '@shows' }, { a: 'middle' }) + t.txt(x + 242, 418, '≠', { on: 3, wait: '@small' }, { a: 'middle', s: 'font-weight:650;font-size:44px;fill:#8E4636' }) + part(draw('Dish', x + 376, 440, 2.9, { dish: 'pasta' }), KP({ on: 3, wait: '@small' })) + t.txt(x + 376, 500, 'The dish', { on: 3, wait: '@small' }, { a: 'middle' });
    s += u.duo(x, 520, 484, 'A photo of the real dish', 'From its own kitchen', { on: 5, now: ['5@dish'], wait: '@takes' }, '#7FA487') + part(label(230, 594, 'Guest', [gp[0], gp[1] - 2]), { on: 3, now: ['3@guest'], wait: '@guest' });
    // the plate comes from the counter to his table
    return { s: s, dy: 2, go: { 3: function (mv) { var d = [c1[0] - c0[0], c1[1] - c0[1]]; k.fly('pl3', mv, [[0, d, 1], [g3, d, 1, 'ease-in-out'], [g3 + 800, [0, 0], 1]]); } } };
  };

  S[4] = function () {
    var s = '', Y = function (i) { return 112 + i * 128; };
    [['The menu', 'The guest reads it', 'The résumé', 'The engineer reads it', 1, '@menu', '@is', '#7FA487'], ['One photo', 'It promises a dish', 'One line', 'It promises a result', 1, '@photo', '@line', '#8FAFE3'], ['The kitchen', 'The dish is made here', 'A clean folder', 'A new copy of the project', 2, '@kitchen', '@folder', '#BBA7DB'], ['The dish', 'What comes out', 'The run', 'One command, and the line it prints', 3, '@dish', '@run', '#CDB88E']].forEach(function (r, i) {
      var y = Y(i); s += u.duo(96, y, 474, r[0], r[1], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, '#8DA3C4') + w.ar('M586,' + (y + 47) + ' H646', [660, y + 47], { on: r[4], wait: r[6] }) + u.duo(676, y, 508, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7]);
    });
    return { s: s, dy: 6 };
  };

  S[5] = function () {
    k.dir = 'projects';
    var s = '', D = [['Clean folder', 'sky', 2, '@clean', 'A new copy'], ['One command', 'violet', 3, '@command', 'Everybody can type it'], ['One result', 'mint', 4, '@result', 'One line of text']], X = function (i) { return 250 + i * 390; }, AT = function (i) { return P(X(i), 200); };
    s += v.scene(D.map(function (r, i) { return v.solid('e5' + i, String(i + 1), 270, 130, 'slate', { d: 84, fs: 52, r: 30 }) + v.solid('d5' + i, i === 1 ? k.over('shell', r[0], 38) : r[0], 270, 130, r[1], { d: 84, fs: 34, r: 30 }); }).join(''), { on: 0 }, 'c5', CAM) + [0, 1].map(function (i) { return w.ar('M' + (X(i) + 166) + ',200 H' + (X(i) + 212), [X(i) + 226, 200], { on: i + 3, wait: D[i + 1][3] }); }).join('') + D.map(function (r, i) { return w.txt(X(i), 316, r[4], { on: r[2], wait: L(r[2], r[3]) + 400 }, { a: 'middle', c: 'k' }); }).join('');
    s += w.term(96, 356, 664, 170, 'A clean folder', { on: 3, now: [], wait: '@one' }) + w.typ('ty5', 108, 436, 640, '$ uv run python -m helper.protected_check', { on: 3, now: [], wait: '@one' }, 800, 42) + w.cmd(108, 484, 640, 'helper.protected: 10 of 10 cases hold', { on: 4, now: ['4@ten'], wait: '@ten' });
    s += u.duo(96, 356, 664, 'An old file on your laptop', 'The project works only there', { on: 2, off: 3, now: [], wait: '@old' }, RED);
    s += u.duo(780, 356, 404, 'A picture of a chart', 'Not a run', { on: 5, now: ['5@picture'], wait: '@picture' }, RED) + u.duo(780, 464, 404, 'The memory of a colleague', 'Not a run', { on: 5, now: ['5@memory'], wait: '@memory' }, RED) + w.no(1150, 386, { on: 5, wait: '@picture' }) + w.no(1150, 494, { on: 5, wait: '@memory' }) + part(label(640, 590, 'The reader can start it'), { on: 6, now: ['6@start'], wait: '@reader' });
    return k.typed({ s: s, dy: 2, go: each(7, function (n, mv) { D.forEach(function (r, i) { put('d5' + i, n >= r[2] ? AT(i) : off(AT(i))); put('e5' + i, n >= 1 && n < r[2] ? AT(i) : off(AT(i))); if (n === 1) v.move('e5' + i, mv, v.drop(AT(i), L(1, '@three') - 500 + i * 220, 620, 110)); if (n === r[2]) clay(mv, 'e5' + i, 'd5' + i, AT(i), Math.max(80, L(n, r[3]) - 200)); if (n === 6) up(mv, 'd5' + i, AT(i), L(6, '@start') + i * 200, 60); }); }) }, 6);
  };

  S[6] = function () {
    var s = '', D = [['Helper', 'sky'], ['Search', 'sand'], ['Research', 'mint'], ['Research', 'mint'], ['All projects', 'violet']], SB = ['Access test', 'Right text', 'Claims', 'Release gate', 'Clean folder'], X = function (i) { return 192 + i * 224; }, AT = function (i) { return P(X(i), 176); };
    s += v.scene(D.map(function (r, i) { return v.solid('d6' + i, r[0], 192, 96, r[1], { d: 66, fs: 29, r: 24, sub: SB[i] }); }).join(''), { on: 0 }, 'c6', CAM);
    s += w.ide(96, 262, 700, 330, 'career/evidence.json', { on: 1, now: ['1@file'], wait: '@file' }) + [['{ "id": "retrieval.hybrid",', 2, '@name'], ['  "line": "recall@2 8/8  MRR 0.94",', 2, '@line'], ['  "skills": ["python", "rag", "evals"],', 3, '@skills'], ['  "data": "synthetic" }', 4, '@data']].map(function (r, i) { return w.src(110, 356 + i * 54, 672, i + 1, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, 1); }).join('');
    s += u.duo(830, 262, 354, 'What it prints', 'And its name', { on: 2, now: ['2@prints'], wait: '@prints' }, '#CDB88E') + u.duo(830, 372, 354, 'What it shows', 'Skills, such as search or tests', { on: 3, now: ['3@search'], wait: '@shows' }, '#8FAFE3') + u.duo(830, 482, 354, 'Which data', 'Real, or made by a program', { on: 4, now: ['4@real'], wait: '@real' }, '#BBA7DB');
    s += part(label(446, 626, 'Each line of the résumé gets the name of one run'), { on: 5, now: ['5@name'], wait: '@each' }) + part(label(1007, 626, 'One hour'), { on: 6, now: ['6@hour'], wait: '@hour' });
    return { s: s, dy: -4, go: each(7, function (n, mv) { D.forEach(function (r, i) { put('d6' + i, n >= 1 ? AT(i) : off(AT(i))); if (n === 1) v.move('d6' + i, mv, v.drop(AT(i), L(1, '@five') + i * 200 - 100, 600, 90)); if (n === 2 && i === 1) up(mv, 'd61', AT(1), L(2, '@entry'), 80); if (n === 5) up(mv, 'd6' + i, AT(i), L(5, '@name') + i * 130, 60); }); }) };
  };

  S[7] = function () {
    k.dir = 'projects';
    var s = '', D = [['1  A run?', 'sky', 2, '@name', 'The project works', 'in a clean folder'], ['2  The numbers?', 'sand', 3, '@number', 'Each one stands in', 'the result of the run'], ['3  The data?', 'violet', 4, '@data', 'The line says it, if a', 'program made the data']], X = function (i) { return 260 + i * 380; }, AT = function (i) { return P(X(i), 190); };
    s += v.scene(D.map(function (r, i) { return v.solid('d7' + i, r[0], 296, 116, r[1], { d: 80, fs: 32, r: 28 }) + v.solid('x7' + i, r[0], 296, 116, v.KIND.hot, { d: 80, fs: 32, r: 28 }); }).join(''), { on: 0 }, 'c7', CAM) + D.map(function (r, i) { return w.txt(X(i), 302, r[4], { on: r[2], wait: L(r[2], r[3]) + 300 }, { a: 'middle' }) + w.txt(X(i), 336, r[5], { on: r[2], wait: L(r[2], r[3]) + 300 }, { a: 'middle' }); }).join('');
    s += w.term(96, 380, 740, 172, 'Terminal of Zoe', { on: 1, now: ['1@script'], wait: 0 }) + w.typ('ty7a', 108, 446, 716, '$ uv run python -m career.check \\', { on: 1, now: [], wait: 0 }, 420, 44) + w.typ('ty7b', 108, 480, 716, '    --resume career/resume_draft.json', { on: 1, now: [], wait: 400 + 32 * 44 }, 420 + 32 * 44, 44) + w.cmd(108, 522, 716, red('FAIL  … number not in the run: 40'), { on: 5, now: ['5@reason'], wait: '@red' }, 1);
    s += u.duo(872, 380, 312, 'Plain code', 'No model', { on: 6, now: ['6@plain'], wait: '@model' }, '#8DA3C4') + u.duo(872, 490, 312, 'The same answer', 'Each time', { on: 6, now: ['6@same'], wait: '@same' }, '#7FA487');
    return k.typed({ s: s, dy: 4, go: each(7, function (n, mv) { D.forEach(function (r, i) { var bad = n >= 5 && i === 1; put('d7' + i, n >= r[2] && !bad ? AT(i) : off(AT(i))); put('x7' + i, bad ? AT(i) : off(AT(i))); if (n === r[2]) v.move('d7' + i, mv, v.drop(AT(i), Math.max(80, L(n, r[3]) - 200), 640, 120)); }); if (n === 5) clay(mv, 'd71', 'x71', AT(1), L(5, '@fails')); }) }, 6);
  };

  // step 8: only the numbers
  S[8] = function () {
    var s = '', RX = [760, 900, 1050], RT = ['2', '8', '0.94'], A = P(330, 286), R = function (i) { return P(RX[i], 286); }, Q = P(190, 484), QR = P(900, 286);
    s += u.duo(96, 112, 500, 'The line', '“Improved retrieval accuracy by 40%”', { on: 1, now: ['1@forty'], wait: '@forty' }, '#CDB88E') + u.duo(640, 112, 544, 'The result of the run', 'recall@2 8/8  MRR 0.94', { on: 2, now: ['2@result'], wait: '@result' }, '#8FAFE3');
    s += v.scene(v.solid('a8', '40', 150, 96, 'sand', { d: 70, fs: 46, r: 24 }) + v.solid('ax8', '40', 150, 96, v.KIND.hot, { d: 70, fs: 46, r: 24 }) + RT.map(function (q, i) { return v.solid('r8' + i, q, 116, 96, 'sky', { d: 70, fs: 40, r: 24 }); }).join('') + v.solid('q8', '8', 116, 96, 'mint', { d: 70, fs: 46, r: 24 }), { on: 0 }, 'c8', CAM);
    s += part(label(330, 374, '40 is left: no proof'), { on: 4, now: ['4@left'], wait: '@forty' }) + part('<path d="M96,406 H1184" stroke="#DDE4F0" stroke-width="2"/>', KP({ on: 5, wait: 0 })) + w.txt(290, 474, 'The new line: “right text for 8 of 8 synthetic questions”', { on: 5, now: [], wait: '@writes' }, B) + w.txt(290, 510, 'Nothing is left', { on: 5, now: [], wait: L(5, '@eight') + 1500 }, { c: 'k' }) + w.ok(1150, 486, { on: 5, wait: L(5, '@eight') + 1500 });
    s += u.duo(96, 546, 1088, 'The script compares numbers only', 'Is the sentence true? You must read it', { on: 6, now: ['6@sentence'], wait: '@script' }, RED);
    return { s: s, dy: -2, go: each(7, function (n, mv) { put('a8', n >= 2 && n < 4 ? A : off(A)); put('ax8', n >= 4 ? A : off(A)); RT.forEach(function (q, i) { put('r8' + i, n >= 2 ? R(i) : off(R(i))); if (n === 2) v.move('r8' + i, mv, v.drop(R(i), L(2, '@result') + 200 + i * 200, 600, 100)); if (n === 3) up(mv, 'r8' + i, R(i), L(3, '@removes') + i * 420, 80); }); if (n === 2) v.move('a8', mv, v.drop(A, L(2, '@numbers') - 100, 600, 100)); if (n === 4) clay(mv, 'a8', 'ax8', A, L(4, '@forty')); put('q8', off(Q)); if (n === 5 && mv) { var a = L(5, '@eight'); v.move('q8', true, b.hid([[0, off(Q)], [a - 300, off(Q)], [a + 200, Q], [a + 700, Q, v.IO], [a + 1450, Object.assign({}, QR, { z: 80 }), v.IN], [a + 1750, off(QR)]])); up(mv, 'r81', R(1), a + 1450, 70); } }) };
  };

  S[9] = function () {
    k.dir = 'projects';
    var s = '', D = [['Helper', 2, '@helper'], ['Search', 3, '@search'], ['Team', 4, '@team'], ['Research', 1, '@passes']], X = function (i) { return 214 + i * 284; }, AT = function (i) { return P(X(i), 170); };
    s += v.scene(D.map(function (r, i) { return v.solid('d9' + i, r[0], 220, 92, 'slate', { d: 66, fs: 32, r: 24 }) + v.solid('y9' + i, r[0], 220, 92, i === 3 ? 'mint' : v.KIND.hot, { d: 66, fs: 32, r: 24 }); }).join(''), { on: 0 }, 'c9', CAM);
    s += w.term(96, 250, 1088, 236, 'Terminal of Zoe', { on: 1, now: ['1@check'], wait: 0 }) + w.cmd(108, 316, 1064, '$ uv run python -m career.check --resume career/resume_draft.json', { on: 1, now: [], wait: 0 }) + [[red('résumé: 1 of 4 statements link to a run'), 1, '@one'], [red('FAIL  Built a bill-pay helper …      (synthetic data not marked)'), 2, '@hides'], [red('FAIL  Improved retrieval …  40% …    (number not in the run: 40)'), 3, '@forty'], [red('FAIL  Led AI adoption across a team  (no run)'), 4, '@no']].map(function (r, i) { return w.cmd(108, 352 + i * 36, 1064, r[0], { on: r[1], now: [r[1] + r[2]], wait: r[2] }, 1); }).join('');
    s += [['Say “synthetic”', 'Helper'], ['Take the number of the run', 'Search'], ['Another place', 'Team']].map(function (r, i) { return u.duo(96 + i * 370, 506, 348, r[0], r[1], { on: 5, now: [], wait: L(5, '@each') + i * 240 }, '#7FA487'); }).join('');
    return { s: s, dy: 2, go: each(6, function (n, mv) { D.forEach(function (r, i) { var c = n >= r[1]; put('d9' + i, c ? off(AT(i)) : AT(i)); put('y9' + i, c ? AT(i) : off(AT(i))); if (n === r[1]) clay(mv, 'd9' + i, 'y9' + i, AT(i), L(n, r[2])); }); }) };
  };
})();

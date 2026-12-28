/* Steps 10 to 17: the weak design, the talk, the size, the filter, the checks, when, dos and don'ts, the whole picture.
   The points are real runs of cases/score.py. Sizes: 30 million x (4 x 768 + 8) bytes, and 30 million x (768 / 8 + 8) bytes (pgvector docs). */
(function () {
  var k = KIT, S = k.S, t = k.c3, h = k.w, w = k.work, o = k.w.o, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { a = Math.max(0, a); return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };
  var K = C.k, F = C.f, Q = C.s, ZOE = k.CAST.Zoe, FIVE = ['Assumptions', 'Flow', 'Tests', 'Failures', 'Cost'], T5 = { rx: -12, ry: -5 };
  // a time line with parts: P = [[from, to, colour, name, step, word]] in minutes; M minutes in all
  var span = function (x, y, W, M, P) { return part('<rect x="' + x + '" y="' + (y - 17) + '" width="' + W + '" height="34" rx="17" fill="#E6EBF4"/>', KP({ on: 0 })) + P.map(function (p) { var a = x + W * p[0] / M, b = W * (p[1] - p[0]) / M; return part('<rect x="' + (a + 2) + '" y="' + (y - 17) + '" width="' + (b - 4) + '" height="34" rx="12" fill="' + p[2] + '"/>', KP({ on: p[4], wait: p[5] })) + (p[3] ? w.txt(a + b / 2, y + 52, p[3], { on: p[4], now: [], wait: p[5] }, { a: 'middle', s: w.bold }) : ''); }).join(''); };

  // step 10: the weak design gets three parts
  S[10] = function () {
    var s = '', X = 96, W = 700, R = [['Assumptions', 0, '60 reviews a day, a person approves', '@many'], ['Flow', 1, 'The assistant reads the code and writes comments.', 0], ['Tests', 0, '20 old reviews with a known bug', '@right'], ['Failures', 1, 'If it fails, we retry.', 0], ['Cost', 0, '$0.03 for one review', '@cost']], y = function (i) { return 174 + i * 64; };
    s += part('<rect class="sheet" x="' + X + '" y="106" width="1088" height="356" rx="14"/>', KP({ on: 1, wait: 0 }));
    s += R.map(function (q, i) { return (i ? part('<path d="M' + (X + 24) + ',' + (y(i) - 42) + ' H1160" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: 0 })) : '') + w.txt(X + 28, y(i), q[0], { on: 1, wait: 0 }, B) + (q[1] ? w.txt(X + 220, y(i), q[2], { on: i === 1 ? 1 : 2, now: [], wait: i === 1 ? '@reads' : '@fails' }) : part('<rect class="hl hbad" x="' + (X + 206) + '" y="' + (y(i) - 34) + '" width="700" height="50" rx="10"/>' + text(X + 220, y(i), '?', { s: w.bold + ';fill:#8E4636' }), KP({ on: 1, off: '5@adds', now: ['4' + q[3]], wait: 0 })) + w.txt(X + 220, y(i), q[2], { on: 5, now: [], wait: L(5, i === 0 ? '@numbers' : i === 2 ? '@test' : '@cost', 0) }, GD))
      + part('<circle cx="1130" cy="' + (y(i) - 8) + '" r="19" fill="' + (q[1] ? '#F3E8CF' : '#F6DDD5') + '"/>' + text(1130, y(i), String(q[1]), { a: 'middle', s: w.bold }), KP({ on: 3, off: q[1] ? undefined : '5@adds', wait: L(3, '@gets', 0) + i * 100 })) + (q[1] ? '' : part('<circle cx="1130" cy="' + (y(i) - 8) + '" r="19" fill="#DDEFE2"/>' + text(1130, y(i), '2', { a: 'middle', s: w.bold }), KP({ on: 5, wait: L(5, i === 0 ? '@numbers' : i === 2 ? '@test' : '@cost', 0) + 260 }))); }).join('');
    s += w.txt(882, y(1), 'A strong model.', { on: 2, now: [], wait: '@strong' });
    s += w.card(X, 488, 344, ['2 of 10', 'It sounds good, but it fails'], { on: 3, now: ['3@two'], wait: '@two' }, RED) + w.card(468, 488, 344, ['Nobody knows', 'How many? How good?'], { on: 4, now: ['4@nobody'], wait: '@many' }) + w.card(840, 488, 344, ['8 of 10: it passes', 'The idea is the same'], { on: 5, now: ['5@passes', '5@same'], wait: '@passes' }, GREEN) + w.note(X, 620, 'Real points of the script', { on: 3, wait: '@two' });
    return { s: s };
  };

  // step 11: ten minutes
  S[11] = function () {
    var s = '', X = 96, W = 1088;
    s += w.txt(X, 176, '10 minutes', { on: 1, wait: '@say' }, B) + span(X, 220, W, 10, [[0, 2, '#8FB0E3', '2 min', 2, '@first'], [2, 7, '#A99BD6', '5 min', 3, '@five'], [7, 10, '#7FB894', '3 min', 4, '@three']]);
    s += w.card(X, 318, 344, ['The problem', 'And its numbers'], { on: 2, now: ['2@problem', '2@numbers'], wait: '@problem' }) + w.card(468, 318, 344, ['The flow', 'And the worst failure'], { on: 3, now: ['3@flow', '3@failure'], wait: '@flow' }) + w.card(840, 318, 344, ['Tests, cost', 'And the next step'], { on: 4, now: ['4@tests', '4@next'], wait: '@tests' });
    s += w.card(X, 446, 530, ['“It is cheap.”', 'This is an opinion'], { on: 5, now: ['5@opinion'], wait: '@without' }, RED) + w.card(654, 446, 530, ['“One review costs three cents.”', 'This is a design'], { on: 5, now: ['5@number'], wait: '@says' }, GREEN);
    return { s: s };
  };

  // step 12: from documents to gigabytes
  S[12] = function () {
    var s = '', tr = {}, T = { rx: -11, ry: -7 }, P1 = A({ x: 210, y: 236, z: 0 }, T), P2 = A({ x: 560, y: 236, z: 0 }, T), P3 = A({ x: 940, y: 218, z: 0 }, T), P4 = A({ x: 1130, y: 300, z: 60 }, T);
    s += v.scene(v.shade('gbs', 1040, 46, .13) + v.solid('gba', '10 million', 250, 100, 'slate', { d: 70, fs: 34, r: 22, sub: 'documents' }) + v.solid('gbb', '30 million', 250, 100, 'violet', { d: 70, fs: 34, r: 22, sub: 'vectors, 3 kB each' }) + v.solid('gbc', '92 GB', 270, 210, 'clay', { d: 120, fs: 52, r: 30, sub: '32 bits for each number' }) + v.solid('gbd', '3 GB', 116, 74, 'mint', { d: 50, fs: 30, r: 18 }), { on: 0 }, 'gb', [2600, '46% 36%']);
    s += w.ar('M352,236 H408', [420, 236], { on: 4, wait: '@makes' }) + w.txt(372, 214, '× 3', { on: 2, now: ['2@three'], wait: '@three' }, B) + w.ar('M704,236 H766', [778, 236], { on: 4, wait: '@together' }) + tag(1068, 376, '1 bit for each number', { on: 5, now: ['5@one', '5@bit'], wait: '@bit' });
    s += w.card(96, 424, 344, ['One text, one vector', 'Numbers for its meaning'], { on: 3, now: ['3@vector', '3@meaning'], wait: '@vector' }) + w.card(468, 424, 344, ['30,000,000 × 3,080 bytes', 'About 92 gigabytes'], { on: 4, now: ['4@ninety'], wait: '@ninety' }) + w.card(840, 424, 344, ['Smaller, but not free', 'Some detail is lost'], { on: 5, now: ['5@detail'], wait: '@detail' }) + tag(640, 566, 'One minute, and the size decides the design', { on: 6, now: ['6@decides', '6@minute'], wait: '@decides' });
    // one document of the ten million: three pieces of text come out of it, and each piece becomes a list of numbers. They go when the block of the vectors comes
    var OUT = { off: '4@makes' }, ln = function (x, y, ws) { return '<path d="' + ws.map(function (q, i) { return 'M' + x + ',' + (y + i * 11) + ' h' + q; }).join(' ') + '" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>'; }, PY = [164, 214, 264];
    s += part('<rect class="hl" x="424" y="150" width="112" height="172" rx="14"/><rect class="sheet" x="430" y="156" width="100" height="160" rx="8"/>' + PY.map(function (y) { return ln(444, y + 10, [72, 72, 46]); }).join(''), KP(A(OUT, { on: 2, now: ['2@document'], wait: '@takes' }))) + w.txt(480, 350, 'One document', A(OUT, { on: 2, wait: '@takes' }), { a: 'middle' });
    PY.forEach(function (y, i) { s += part('<g id="pc12' + i + '"><rect class="hl" x="597" y="' + (y - 3) + '" width="98" height="46" rx="9"/><rect x="600" y="' + y + '" width="92" height="40" rx="7" fill="#E6EDF9" stroke="#8DA3C4" stroke-width="1.400"/>' + ln(610, y + 9, [72, 72, 46]) + '</g>', KP(A(OUT, { on: 2, now: ['2@pieces', '3@piece'], wait: L(2, '@three', 0) + i * 160 }))) + w.ar('M708,' + (y + 20) + ' h34', [754, y + 20], A(OUT, { on: 3, wait: L(3, '@becomes', 0) + i * 160 })) + part(k.mono(768, y + 28, ['[0.12, -0.48, …]', '[0.31, 0.07, …]', '[-0.22, 0.56, …]'][i]), KP(A(OUT, { on: 3, now: [], wait: L(3, '@becomes', 0) + i * 160 }))); });
    tr.gbs = { 0: AT({ x: 600, y: 366, z: -120 }) }; tr.gba = { 0: H0, 1: function () { return v.slide(P1, L(1, '@example', 0), 640, -240); }, 2: function () { return HOP(P1, L(2, '@three', 0)); } }; tr.gbb = { 0: H0, 4: function () { return v.slide(P2, L(4, '@thirty', 0), 640, 200); } }; tr.gbc = { 0: H0, 4: function () { return v.drop(P3, L(4, '@ninety', 0), 700, 40); } }; tr.gbd = { 0: H0, 5: function () { return v.drop(P4, L(5, '@three', 0), 620, 80); } };
    var go = D.play(tr, 6), g2 = go[2];
    go[2] = function (mv) { g2(mv); PY.forEach(function (y, i) { var t = Math.max(1, L(2, '@three', 0) + i * 160); k.fly('pc12' + i, mv, [[0, [-166, 0], 1], [t, [-166, 0], 1, 'cubic-bezier(.45,0,.35,1)'], [t + 700, [0, 0], 1]]); }); };
    return { s: s, go: go };
  };

  // step 13: filter first
  S[13] = function () {
    var s = '', X = 96, W = 1088, pg = function (x, y, c, op) { return part('<rect x="' + x + '" y="' + y + '" width="40" height="50" rx="7" fill="' + c + '"/><path d="M' + (x + 9) + ',' + (y + 16) + ' h22 M' + (x + 9) + ',' + (y + 26) + ' h22 M' + (x + 9) + ',' + (y + 36) + ' h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', KP(op)); }, i, row = function (y, n, a, b, st, wa, wb) { return part('<rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="130" rx="14"/>' + text(X + 24, y + 38, n, B), KP({ on: st, wait: 0 })) + w.txt(X + 24, y + 92, a, { on: st, now: [], wait: wa }) + w.txt(X + 640, y + 92, b, { on: st === 2 ? 2 : 4, now: [], wait: wb }); };
    s += row(150, 'First search, then filter', 'Search', 'Filter', 2, '@search', '@take') + row(300, 'First filter, then search', 'Filter', 'Search', 4, '@filter', '@search');
    for (i = 0; i < 10; i++) s += pg(X + 130 + i * 47, 203, '#D58A78', { on: 2, wait: L(2, '@search', 0) + i * 60 }) + pg(X + 130 + i * 47, 353, '#8FB0E3', { on: 4, wait: L(4, '@filter', 0) + i * 60 }) + (i < 7 ? pg(X + 750 + i * 47, 353, '#7FB894', { on: 4, wait: L(4, '@search', 0) + 200 + i * 60 }) : '');
    s += part('<rect x="' + (X + 750) + '" y="199" width="310" height="58" rx="10" fill="none" stroke="#D58A78" stroke-width="2.4" stroke-dasharray="8 7"/>' + text(X + 905, 236, 'an empty page', { a: 'middle', s: w.bold + ';fill:#8E4636' }), KP({ on: 3, wait: '@empty' }));
    s += tagL(X, 122, 'Each user may see only some documents', { on: 1, now: ['1@user', '1@some'], wait: '@each' }) + w.card(X, 456, 530, ['All ten results are forbidden', 'The user gets nothing'], { on: 3, now: ['3@forbidden', '3@user'], wait: '@forbidden' }, RED) + w.card(654, 456, 530, ['The database filters first', 'It searches only in the rest'], { on: 4, now: ['4@database', '4@rest'], wait: '@database' }, GREEN) + tag(640, 594, 'You find it in the part about failures', { on: 5, now: ['5@trap', '5@failures'], wait: '@find' });
    return { s: s };
  };

  // step 14: the list with a lock
  S[14] = function () {
    var s = '', tr = {}, T = { rx: -10, ry: 12 }, G = A({ x: 300, y: 274, z: 0 }, T), at = function (j) { return v.on(G, { x: 0, y: -42 + j * 64, z: -10 }); }, E = [A({ x: 760, y: 214, z: 0, rx: -10, ry: -9 }), A({ x: 1050, y: 214, z: 0, rx: -10, ry: -9 })];
    s += v.scene(v.shade('v14s', 1000, 46, .13) + ['The code runs', 'The result is near', 'The report is there'].map(function (q, j) { return v.solid('v14c' + j, q, 330, 52, 'mint', { d: 46, fs: 25, r: 14 }); }).join('') + v.glass('v14g', 430, 310, D.txt(0, -114, 29, 'Checks from the paper', '#17233F', 700), { d: 96, r: 30, e: 8 }) + v.solid('v14p', 'Paper', 210, 110, 'slate', { d: 74, fs: 32, r: 22, sub: 'one result' }) + v.solid('v14q', 'Code', 210, 110, 'violet', { d: 74, fs: 32, r: 22, sub: 'the same result?' }) + v.solid('v14a', 'Small run', 230, 104, 'sky', { d: 74, fs: 30, r: 22, sub: 'cheap' }) + v.solid('v14b', 'Full run', 230, 104, 'violet', { d: 74, fs: 30, r: 22, sub: 'expensive' }), { on: 0 }, 'v14', [2600, '50% 38%']);
    s += w.card(620, 116, 564, ['An agent reads a paper', 'It writes code for one result'], { on: 1, off: 6, now: ['1@agent', '1@paper'], wait: '@agent' }) + w.card(620, 228, 564, ['A study: 21 of 100 points', 'The best agent, 20 papers'], { on: 2, off: 6, now: ['2@best', '2@twenty'], wait: '@study' }, RED) + w.ar('M880,214 H904', [916, 214], { on: 6, wait: '@before' });
    s += w.card(96, 474, 344, ['A researcher approves', 'Then the list is closed'], { on: 4, now: ['4@researcher', '4@cannot'], wait: '@researcher' }, GREEN) + w.card(468, 474, 344, ['Its own checks at the end', 'It can choose easy ones'], { on: 5, now: ['5@own', '5@easy'], wait: '@own' }, RED) + w.card(840, 474, 344, ['A small run first', 'It stops a wrong program'], { on: 6, now: ['6@small', '6@expensive'], wait: '@small' }) + w.note(96, 606, 'Study: PaperBench, 2025', { on: 2, wait: '@study' });
    tr.v14s = { 0: H0, 3: AT({ x: 560, y: 452, z: -110 }) }; tr.v14g = { 0: H0, 3: function () { return v.slide(G, L(3, '@plans', 0), 660, -240); }, 4: function () { return HOP(G, L(4, '@approves', 0)); } }; [0, 1, 2].forEach(function (j) { tr['v14c' + j] = { 0: H0, 3: function () { return v.slide(at(j), L(3, '@checks', 0) + j * 300, 600, -200); } }; });
    [['v14p', 200, '@paper'], ['v14q', 440, '@code']].forEach(function (q) { var p = A(G, { x: q[1], y: 236 }); tr[q[0]] = { 0: H0, 1: function () { return v.slide(p, L(1, q[2], 0), 620, -200); }, 3: function () { return D.gone(p, Math.max(0, L(3, '@plans', 0) - 200)); } }; });
    tr.v14a = { 0: H0, 6: function () { return v.slide(E[0], L(6, '@small', 0), 620, 240); } }; tr.v14b = { 0: H0, 6: function () { return v.slide(E[1], L(6, '@expensive', 0) - 200, 620, 240); } };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 15: how much design
  S[15] = function () {
    var s = '', X = 96, W = 1088, X2 = 600, y = function (i) { return 196 + i * 112; }, R = [['An interview', '20 or 45 minutes', 'All five parts', 'Say the names first', '@interview', '@names', 1], ['It takes more than some days', 'A new service, a new bot', 'A short design file', 'Before you build', '@days', '@before', 1], ['A small change', 'One prompt, one tool', 'Five lines in the pull request', 'One for each part', '@small', '@five', 1], ['Something new', 'Nobody knows if it works', 'First a short test', 'Then the design', '@new', '@test', 0]];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'Your case', { c: 'k' }) + text(X2 + 50, 142, 'How much design', { c: 'k' }), KP({ on: 0 }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: n === 3 ? '@work' : q[4] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="470" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[4]], wait: n === 3 ? '@work' : q[4] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="574" height="96" rx="12"/>' + (q[6] ? k.tick(X2 + 18, Y) : k.icon('code', X2 + 18, Y)) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: k.dos([['Write five headings first', 'An empty one asks for an answer', 1, '@write', '@empty'], ['Start with numbers', 'The size decides the design', 2, '@numbers', '@size'], ['Keep the last five minutes', 'For failures and cost', 3, '@keep', '@failures']],
      [['Use all the time for boxes', 'They hide what is missing', 4, '@time', '@hide'], ['Say: a strong model is right', 'That is no test', 5, '@strong', '@test'], ['Write only for the points', 'A person will ask you why', 6, '@points', '@why']]) };
  };

  // step 17: five filled places
  S[17] = function () {
    var s = '', tr = {}, RP = { x: 640, y: 284, z: 0, rx: -13 }, C5 = ['sky', 'violet', 'mint', 'slate', 'blue'], P = function (i) { return { x: 200 + i * 220, y: 222, z: 60, rx: -13 }; };
    s += v.scene(D.blk('e17r', 1088, 18, 116, D.PALE, '', 9) + FIVE.map(function (q, i) { return v.solid('e17b' + i, k.over(['settings', 'pipeline', 'test', 'alarm', 'cost'][i], q, 34), 194, 104, C5[i], { d: 86, fs: 26, r: 18 }); }).join(''), { on: 0 }, 'e17', [2600, '50% 36%']);
    s += tagL(96, 344, 'No part is empty', { on: 1, now: ['1@empty'], wait: '@no' }) + tag(640, 344, 'Model: language. Code: exact work', { on: 2, now: ['2@model', '2@code'], wait: '@language' }) + tagR(1184, 344, 'And a test', { on: 2, now: ['2@test'], wait: '@test' });
    s += part(k.paper(96, 386, 1088, 214, '', NAVY) + text(124, 428, 'Your turn', B) + '<path class="rule" d="M124,446 H1156"/>', KP({ on: 3, wait: '@take' }));
    [['Set a clock to 20 minutes', 3, '@clock'], ['Write the five headings', 4, '@write'], ['One or two lines below each of them', 4, '@lines']].forEach(function (q, i) { var Y = 478 + i * 42; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="640" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += w.card(800, 470, 356, ['One part is empty?', 'Think about this one next'], { on: 5, now: ['5@empty', '5@next'], wait: '@empty' }, GREEN);
    tr.e17r = { 0: AT(RP) }; FIVE.forEach(function (q, i) { tr['e17b' + i] = { 0: H0, 1: function () { return v.drop(P(i), L(1, '@five', 0) - 400 + i * 260, 620, 60); } }; });
    return { s: s, go: D.play(tr, 5) };
  };
})();

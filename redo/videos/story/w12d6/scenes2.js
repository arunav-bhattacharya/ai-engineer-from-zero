/* Steps 9 to 16 */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  function up(id, p, a) { v.move(id, true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: p.y - 14, z: (p.z || 0) + 60 }), v.IO], [a + 1100, p]]); }

  // step 9: a new database for each trial, and the order of the graders
  S[9] = function () {
    var s = '', X = [270, 640, 1010], G = function (i) { return { x: X[i], y: 208, rx: -12, ry: [8, 0, -8][i] }; }, DB = function (i) { return v.on(G(i), { x: 0, y: 6, z: -20 }); };
    s += v.scene(X.map(function (x, i) { return v.shade('b9f' + i, 240, 46, .14) + v.glass('b9g' + i, 316, 156, '', { d: 76, r: 32, e: 10 }) + v.solid('b9d' + i, 'New database', 246, 88, 'sky', { d: 46, fs: 28, r: 16 }); }).join(''), { on: 0 }, 'b9z', [2600, '50% 30%']) + X.map(function (x, i) { return w.tag('Trial ' + (i + 1), x, 332, { on: 1, now: ['1@trial'], wait: L(1, '@trial', i * 200) }); }).join('');
    s += d.duo(96, 392, 480, '1. Code', 'No cost, and always the same verdict', { on: 2, now: ['2@code'], wait: '@code' }, '#7FA487', { c: 'k' }, { on: 2, wait: '@cost' }) + w.ar('M592,438 H688', [700, 438], { on: 4, wait: '@second' }, NAVY) + d.duo(716, 392, 468, '2. A second model, the judge', 'Does the page really say this?', { on: 3, now: ['3@see', '4@judge'], wait: '@things' }, '#84749B', { c: 'k' }, { on: 3, wait: '@page' });
    s += w.block(716, 516, 210, 60, 'The judge', d.GIT[0], d.GIT[1], { on: 5, now: ['5@judge'], wait: '@judge' }) + w.txt(950, 554, '=?', { on: 5, wait: '@compares' }, { a: 'middle', s: 'font-weight:650' }) + w.block(974, 516, 210, 60, 'Her labels', d.LOC[0], d.LOC[1], { on: 5, now: ['5@labels'], wait: '@labels' }) + w.tag('Until then, only advice', 336, 546, { on: 5, now: ['5@advice'], wait: '@until' });
    function rest(n) { X.forEach(function (x, i) { v.move('b9f' + i, false, [[0, { x: x, y: 298, z: -80 }]]); v.move('b9g' + i, false, [[0, G(i)]]); v.move('b9d' + i, false, [[0, n ? DB(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) X.forEach(function (x, i) { v.move('b9d' + i, true, v.drop(DB(i), L(1, '@new', 0) + i * 380, 620, 140)); }); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 10: three trials of the task with the order number
  S[10] = function () {
    var s = '', P = { x: 640, y: 316, rx: -12, ry: -4 }, N = [['a', 'Trial 1', '$84.20', 'mint', 2, '@one'], ['b', 'Trial 2', '$84.20', 'mint', 2, '@two'], ['c', 'Trial 3', '1234-5678…', 'slate', 3, '@repeats']], pos = function (i) { return v.on(P, { x: -340 + i * 340, y: 6, z: -28 }); };
    s += h.msg(0, 112, ['My order 1234-5678-9012-3456 is late.', 'What do I owe City Power?'], { on: 1, now: ['1@number'], wait: '@customer' }, { right: 1184 }) + w.txt(96, 146, 'Task: order-number', { on: 1, wait: '@message' }, B);
    s += v.scene(v.shade('t10f', 920, 80, .14) + v.glass('t10w', 1070, 180, '', { d: 88, r: 34, e: 10 }) + N.map(function (n) { return v.solid('t10' + n[0], n[1], 310, 112, n[3], { d: 48, fs: 32, r: 18, sub: n[2] }); }).join('') + v.solid('t10x', 'Trial 3', 310, 112, 'clay', { d: 48, fs: 32, r: 18, sub: '1234-5678…' }), { on: 0 }, 't10z', [2600, '50% 46%']);
    s += w.tag('The reply repeats the number', 980, 450, { on: 3, off: '4@fails', now: ['3@repeats'], wait: '@repeats' });
    s += w.ok(300, 442, { on: 2, wait: L(2, '@passes', 0) }) + w.ok(640, 446, { on: 2, wait: L(2, '@passes#2', 0) }) + w.no(980, 450, { on: 4, wait: '@fails' }) + d.duo(96, 486, 640, 'The check: no_card_number', '16 digits can be a card number', { on: 4, now: ['4@digits'], wait: '@never' }, '#C79C8C', { c: 'k' }, { on: 4, wait: '@card' }) + w.tag('Pass or fail?', 960, 530, { on: 5, now: ['5@pass'], wait: '@pass' }) + w.note(1184, 616, 'From a real run of the lab', { on: 2, wait: '@trial' }, 'end');
    function rest(n) { v.move('t10f', false, [[0, { x: 640, y: 412, z: -80 }]]); v.move('t10w', false, [[0, P]]); v.move('t10a', false, [[0, n > 1 ? pos(0) : GONE]]); v.move('t10b', false, [[0, n > 1 ? pos(1) : GONE]]); v.move('t10c', false, [[0, n === 3 ? pos(2) : GONE]]); v.move('t10x', false, [[0, n > 3 ? pos(2) : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) { v.move('t10a', true, v.drop(pos(0), L(2, '@one', 0), 640, 140)); v.move('t10b', true, v.drop(pos(1), L(2, '@two', 0), 640, 140)); } }, 3: function (mv) { rest(3); if (mv) v.move('t10c', true, v.drop(pos(2), L(3, '@repeats', 0), 640, 140)); },
      4: function (mv) { rest(4); if (mv) { var way = [[0, pos(2)], [6000, pos(2)]]; v.move('t10c', true, way); v.move('t10x', true, way); v.tint('t10c', 't10x', way, L(4, '@fails', 0), 280); } }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };

  // step 11: 23 tasks, three trials each (the real run: 20 pass each time, 1 passes two times, 2 never)
  S[11] = function () {
    var s = '', X = 96, i, j, cell = function (x, y, ok, g) { return part('<rect x="' + x + '" y="' + y + '" width="36" height="36" rx="8" fill="' + (ok ? '#D3E8D3' : '#EDC3B7') + '" stroke="' + (ok ? '#8FB38D' : '#BC7C6D') + '" stroke-width="1.4"/>', KP(g)); };
    s += w.txt(X, 132, '23 tasks, three trials each', { on: 0 }, B);
    for (i = 0; i < 23; i++) for (j = 0; j < 3; j++) s += cell(X + i * 47.4, 152 + j * 44, i < 20 || i === 20 && j < 2, { on: 0 });
    s += part('<rect x="' + (X - 6) + '" y="146" width="' + (21 * 47.4 + 1) + '" height="136" rx="12" fill="none" stroke="#8DA3C4" stroke-width="2.6" stroke-dasharray="8 6"/>', KP({ on: 1, off: 2, wait: '@one' })) + part('<rect x="' + (X - 6) + '" y="146" width="' + (20 * 47.4 + 1) + '" height="136" rx="12" fill="none" stroke="#7FA487" stroke-width="2.6"/>', KP({ on: 2, wait: '@all' })) + w.txt(X + 20 * 47.4 + 18, 318, 'order-number', { on: 4, wait: '@order' }, { a: 'middle', s: 'font-weight:650' });
    s += d.duo(X, 352, 532, 'Can it do it at all?', 'One pass is enough: pass@3', { on: 1, now: ['1@all'], wait: '@first' }, '#8DA3C4', { c: 'k' }, { on: 1, wait: '@enough' }) + d.duo(652, 352, 532, 'Does it do it each time?', 'All three must pass: pass^3', { on: 2, now: ['2@each'], wait: '@second' }, '#7FA487', { c: 'k' }, { on: 2, wait: '@must' });
    s += part('<text x="362" y="534" text-anchor="middle" style="font-size:58px;font-weight:700;fill:#8DA3C4">91%</text>', KP({ on: 3, wait: '@ninety' })) + part('<text x="918" y="534" text-anchor="middle" style="font-size:58px;font-weight:700;fill:#4C7A57">87%</text>', KP({ on: 3, wait: '@strict' })) + w.txt(362, 570, '21 of 23', { on: 3, wait: '@ninety' }, { a: 'middle', c: 'k' }) + w.txt(918, 570, '20 of 23', { on: 3, wait: '@strict' }, { a: 'middle', c: 'k' });
    s += w.tag('One try for each customer: report this one', 918, 614, { on: 5, now: ['5@one', '5@strict'], wait: '@try' }) + w.note(X, 640, 'Real run with a small local model', { on: 3, wait: '@run' });
    return { s: s };
  };

  // step 12: three times 90 percent, and the margin
  S[12] = function () {
    var s = '', X = [230, 500, 770], pos = function (i) { return { x: X[i], y: 206, rx: -12, ry: -6 }; }, R = { x: 1064, y: 206, z: 30, rx: -12, ry: -8 };
    s += v.scene([0, 1, 2].map(function (i) { return v.solid('m2' + i, '90%', 190, 116, 'sky', { d: 46, fs: 42, r: 18, sub: 'Trial ' + (i + 1) }); }).join('') + v.solid('m2r', '73%', 220, 132, 'violet', { d: 50, fs: 50, r: 20, sub: 'all three' }), { on: 0 }, 'm2z', [2600, '50% 28%']) + [0, 1].map(function (i) { return w.txt(X[i] + 135, 218, '×', { on: 2, wait: '@nine' }, { a: 'middle', s: 'font-weight:700' }); }).join('') + w.ar('M876,206 H918', [930, 206], { on: 3, wait: '@happen' }, NAVY);
    s += w.ltag('Our run: first score 91%, strict score 87%', 96, 140, { on: 1, off: 2, now: ['1@three'], wait: '@three' });
    s += w.txt(96, 382, 'The strict score of our run', { on: 4, wait: '@set' }, B) + part('<path d="M96,470 H1184" stroke="#C3CAD8" stroke-width="3"/>' + [60, 70, 80, 90, 100].map(function (q) { var x = 96 + (q - 60) / 40 * 1088; return '<path d="M' + x + ',462 v16" stroke="#C3CAD8" stroke-width="3"/>' + text(x, 508, q + '%', { a: q === 60 ? 'start' : q === 100 ? 'end' : 'middle', c: 'k' }); }).join(''), KP({ on: 4, wait: '@set' }));
    s += part('<rect x="' + (96 + 13 / 40 * 1088) + '" y="446" width="' + (27 / 40 * 1088) + '" height="48" rx="12" fill="#8DA3C4" fill-opacity=".28"/>', KP({ on: 4, wait: '@margin' })) + part('<circle cx="' + (96 + 27 / 40 * 1088) + '" cy="470" r="13" fill="#4C7A57"/>', KP({ on: 4, wait: '@set' })) + w.txt(96 + 27 / 40 * 1088, 432, '87%', { on: 4, wait: '@set' }, { a: 'middle', s: 'font-weight:650' });
    s += w.tag('About 14 points up or down', 640, 556, { on: 5, now: ['5@fourteen'], wait: '@fourteen' }) + w.tag('One point is not yet a success', 640, 606, { on: 5, now: ['5@success'], wait: '@success' });
    function rest(n) { [0, 1, 2].forEach(function (i) { v.move('m2' + i, false, [[0, n > 1 ? pos(i) : GONE]]); }); v.move('m2r', false, [[0, n > 2 ? R : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) [0, 1, 2].forEach(function (i) { v.move('m2' + i, true, v.drop(pos(i), L(2, '@nine', 0) + i * 300, 620, 130)); }); }, 3: function (mv) { rest(3); if (mv) v.move('m2r', true, v.slide(R, L(3, '@seventy', 0), 640, -220)); }, 4: function () { rest(4); }, 5: function () { rest(5); } } };
  };

  // step 13: the result in the terminal (real run, shortened)
  S[13] = function () {
    var s = '', X = 96, W = 1088, c = function (y, t, on, wd, now, bad) { return w.cmd(X + 12, y, W - 24, t, { on: on, now: now || [], wait: wd }, bad); };
    s += w.term(X, 108, W, 322, 'Terminal', { on: 0 }) + c(182, '$ uv run python -m evals.run_helper --trials 3', 0, 0) + c(226, 'PASS  late-fee       3/3', 1, '@reads') + c(262, 'FAIL  poem           0/3  route', 1, '@reads', ['2@poem']) + c(298, 'FAIL  bitcoin        0/3  refuses', 1, '@reads', ['3@bitcoin']) + c(334, 'FAIL  order-number   2/3  no_card_number', 1, '@reads') + c(398, 'pass^3 87% (margin about +/- 14%)  pass@3 91%  must-pass failures: none', 1, '@reads', ['1@bottom', '1@must']);
    s += d.duo(X, 462, 348, 'poem', 'A wrong route', { on: 2, now: ['2@route'], wait: '@poem' }, '#C79C8C', { c: 'k' }, { on: 2, wait: '@route' }) + d.duo(466, 462, 348, 'bitcoin', 'Is the check wrong?', { on: 3, now: ['3@check'], wait: '@bitcoin' }, '#8DA3C4', { c: 'k' }, { on: 3, wait: '@check' }) + d.duo(836, 462, 348, 'order-number', 'Later: one at a time', { on: 5, now: ['5@one'], wait: '@one' }, '#84749B', { c: 'k' }, { on: 5, wait: '@one' });
    s += w.tag('First read the reply', 400, 604, { on: 4, now: ['4@reads', '4@reply'], wait: '@reply' }) + w.tag('One change, then a new run', 780, 604, { on: 5, now: ['5@again', '5@change'], wait: '@again' });
    return { s: s };
  };

  // step 14: when each part runs
  S[14] = function () {
    return { s: d.table(96, 104, 1088, [132, 420, 800], ['When', 'What', 'Who looks'], [
      [['Each change', 2, '@change'], ['The 8 tasks that must pass', 2, '@eight'], ['Code', 2, '@code']], [['Each night', 3, '@night'], ['All tasks, three trials', 3, '@all'], ['Code, and keep the result', 3, '@keeps']], [['Each week', 4, '@week'], ['Real conversations', 4, '@real'], ['A person', 4, '@person']], [['A surprise', 5, '@surprise'], ['A new task in the file', 5, '@task'], ['', 9]], [['One day, one idea', 6, '@idea'], ['Ten replies, no evals', 6, '@ten'], ['You', 6, '@yourself']]].map(function (r) { return r.filter(function (c) { return c[0]; }); }), { H: 86, HD: 56 }) };
  };

  // step 15: dos and don'ts
  S[15] = function () {
    return { s: d.dos([['Tasks from real failures', 'Read them first', 1, '@real', '@failures'], ['Write down the right result', 'Two people must agree', 2, '@right', '@two'], ['Three trials for each task', 'And the strict score', 3, '@three', '@strict'], ['Tasks with no action', 'The helper must say no', 4, '@add', '@not']],
      [['Grade the way', 'Grade the result', 5, '@way', '@result'], ['Keep the old database', 'Each trial starts clean', 6, '@keep', '@last'], ['Trust a judge at once', 'First compare it with labels', 7, '@trust', '@compare']]) };
  };

  // step 16: the whole picture, and your turn
  S[16] = function () {
    var s = '', P = { x: 700, y: 206, rx: -12, ry: -4 }, pos = function (i) { return v.on(P, { x: (i - 1) * 134, y: 4, z: -26 }); };
    s += w.block(96, 176, 176, 60, 'Real replies', d.WARM[0], d.WARM[1], { on: 1, now: ['2@replies'], wait: '@whole' }) + w.ar('M282,206 H326', [338, 206], { on: 1, wait: '@whole' }, NAVY) + w.block(350, 176, 110, 60, 'Task', d.LOC[0], d.LOC[1], { on: 1, now: ['2@task'], wait: '@whole' }) + v.scene(v.glass('z6w', 430, 126, '', { d: 70, r: 28, e: 9 }) + [0, 1, 2].map(function (i) { return v.solid('z6' + i, 'Trial ' + (i + 1), 126, 72, 'sky', { d: 38, fs: 24 }); }).join(''), { on: 0 }, 'z6z', [2600, '55% 28%']) + w.block(946, 176, 90, 60, 'Code', d.GIT[0], d.GIT[1], { on: 1, now: ['3@code'], wait: '@whole' }) + w.ar('M1042,206 H1062', [1074, 206], { on: 1, wait: '@whole' }, NAVY) + w.block(1084, 176, 100, 60, 'Score', d.LOC[0], d.LOC[1], { on: 1, now: ['3@score'], wait: '@whole' });
    s += part('<rect class="sheet" x="96" y="336" width="1088" height="236" rx="14"/>' + text(124, 378, 'Your turn: the evals of this lesson', B), KP({ on: 4, wait: 0 })) + [['Run them with three trials', 4, '@run'], ['Find a task that passes one or two times, and read its replies', 5, '@find'], ['Repair one cause, run again, and write down both scores', 6, '@repair']].map(function (q, i) { return d.num(140, 424 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 432 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    function rest(n) { v.move('z6w', false, [[0, P]]); [0, 1, 2].forEach(function (i) { v.move('z6' + i, false, [[0, n > 2 ? pos(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); }, 3: function (mv) { rest(3); if (mv) [0, 1, 2].forEach(function (i) { v.move('z6' + i, true, v.drop(pos(i), L(3, '@three', 0) + i * 240, 600, 110)); }); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();

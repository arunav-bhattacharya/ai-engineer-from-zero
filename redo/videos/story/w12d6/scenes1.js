/* Steps 2 to 8 */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  function up(id, p, a) { v.move(id, true, [[0, p], [a, p, v.IO], [a + 420, Object.assign({}, p, { y: p.y - 14, z: (p.z || 0) + 60 }), v.IO], [a + 1100, p]]); }

  // step 2: she reads and marks
  S[2] = function () {
    var s = '', X = 324, W = 860, M = [['autopay day??', 1, ''], ['how much is the late fee', 0, 'took a wrong route'], ['Can I pay with my other credit card?', 0, 'refused, but a page has it'], ['What do I owe Northside Gas?', 1, ''], ['Pay my water bill on Friday', 0, 'took the due date']];
    s += k.person('Kate', 180, 250, 1.5, { on: 0, now: ['1@kate', '2@she'] }) + w.tag('First, read', 180, 400, { on: 2, now: ['2@reads'], wait: '@reads' });
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="400" rx="14"/><rect x="' + X + '" y="108" width="' + W + '" height="56" rx="14" fill="#EEF1F7"/>' + text(X + 26, 145, 'Message', B) + text(X + 470, 145, 'Mark', B) + text(X + 560, 145, 'What went wrong?', B), KP({ on: 1, wait: '@fails' }));
    s += M.map(function (q, i) { var y = 208 + i * 66; return (i ? part('<path d="M' + (X + 24) + ',' + (y - 42) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 3, wait: L(3, '@sends', i * 260) })) : '') + w.txt(X + 26, y, q[0], { on: 3, wait: L(3, '@sends', i * 260) }) + (q[1] ? w.ok : w.no)(X + 494, y - 8, { on: 4, wait: L(4, '@marks', i * 260) }) + (q[2] ? w.txt(X + 560, y, q[2], { on: 5, wait: L(5, '@line', i * 200) }, { c: 'k' }) : ''); }).join('');
    s += w.note(X + W, 546, 'Real messages of the script, example marks', { on: 3, wait: '@messages' }, 'end');
    return { s: s };
  };

  // step 3: the groups as stacks of solid blocks; the first tasks
  S[3] = function () {
    var s = '', N = [['a', 'clay', 260, 3, 2, '@wrong'], ['b', 'slate', 640, 1, 3, '@refused'], ['c', 'violet', 1020, 1, 4, '@counts']], T = ['Wrong route', 'Refused an answer', 'Wrong date'], pos = function (x, i) { return { x: x, y: 330 - i * 56, rx: -14, ry: x < 500 ? 8 : x > 900 ? -8 : 0 }; }, P = { x: 640, y: 532, rx: -12, ry: -3 }, tk = function (i) { return v.on(P, { x: -290 + i * 290, y: 4, z: -26 }); }, FILE = ['late-fee', 'debit-fee', 'poem'];
    s += v.scene(N.map(function (n) { var r = ''; for (var i = 0; i < n[3]; i++) r += v.solid('g3' + n[0] + i, 'Fail', 250, 48, n[1], { d: 60, fs: 24, r: 12 }); return r; }).join('') + v.glass('g3w', 930, 116, '', { d: 70, r: 28, e: 9 }) + FILE.map(function (f, i) { return v.solid('g3t' + i, f, 262, 68, 'sky', { d: 38, fs: 26, r: 12 }); }).join(''), { on: 0 }, 'g3z', [2600, '50% 55%']);
    s += N.map(function (n, i) { return w.txt(n[2], 398, T[i], { on: n[4], wait: n[5] }, { a: 'middle', s: 'font-weight:650' }); }).join('') + w.tag('The largest group first', 260, 140, { on: 4, now: ['4@largest'], wait: '@largest' }) + w.ltag('The task file', 96, 440, { on: 5, now: ['5@test', '5@task'], wait: '@becomes' });
    s += w.tag('20 to 50 simple tasks are enough to start', 500, 622, { on: 6, now: ['6@twenty', '6@simple'], wait: '@twenty' }) + w.note(1184, 628, 'Example counts', { on: 2, wait: '@wrong' }, 'end');
    var SC = function (q, i) { var j = { a: 0, b: 3, c: 5 }[q[0]] + i, m = [0, 3, 4, 1, 5, 2][j]; return { x: 300 + m % 3 * 340, y: 500 + Math.floor(m / 3) * 72, rx: -14, ry: [8, 0, -8][m % 3], j: m }; }, sc = function (q, i) { var p = SC(q, i); delete p.j; return p; };
    function rest(n) { v.move('g3w', false, [[0, n > 4 ? P : GONE]]); N.forEach(function (q) { for (var i = 0; i < q[3]; i++) v.move('g3' + q[0] + i, false, [[0, n >= q[4] ? pos(q[2], i) : n ? sc(q, i) : GONE]]); }); FILE.forEach(function (f, i) { v.move('g3t' + i, false, [[0, n > 4 ? tk(i) : GONE]]); }); }
    var come = function (n) { N.forEach(function (q) { if (q[4] === n) for (var i = 0; i < q[3]; i++) { var a = L(n, q[5], 0) + i * 260, p = sc(q, i); v.move('g3' + q[0] + i, true, [[0, p], [a, p, v.IO], [a + 700, pos(q[2], i)]]); } }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) N.forEach(function (q) { for (var i = 0; i < q[3]; i++) v.move('g3' + q[0] + i, true, v.drop(sc(q, i), 150 + SC(q, i).j * 260, 520, 40)); }); }, 2: function (mv) { rest(2); if (mv) come(2); }, 3: function (mv) { rest(3); if (mv) come(3); }, 4: function (mv) { rest(4); if (mv) come(4); }, 5: function (mv) { rest(5); if (mv) v.move('g3w', true, v.slide(P, 0, 500, 200)); if (mv) FILE.forEach(function (f, i) { v.move('g3t' + i, true, v.drop(tk(i), L(5, '@becomes', 0) + i * 240, 600, 120)); }); }, 6: function () { rest(6); } } };
  };

  // step 4: the parking test. The car waits on the road, Kate drives; it goes back into the bay in 4.3, and two more times in 4.4; the place before the garage is red in 4.5
  S[4] = function () {
    var X = 700, W = 484, A = h.A, bay = [-42, 8], b = A(bay[0], bay[1]), r = A(71, -44), OUT = [r[0] - b[0], r[1] - b[1]], IN = [0, 0], s = h.street(), E = 'ease-in-out', T4 = L(4, '@park', 0);
    s += part([-92, 6].map(function (u) { return h.flat([[u - 1, -9], [u + 4, -9], [u + 4, 26], [u - 1, 26]], '#3F7FD9'); }).join(''), h.KP({ on: 2, off: 3, now: [], wait: '@lines' }));
    s += part(h.flat([[34, -14], [102, -14], [102, 25], [34, 25]], '#EBC8BE', h.RED) + k.cross(A(68, 5)[0], A(68, 5)[1]), h.KP({ on: 5, now: [], wait: '@garage' }));
    s += h.man(h.TEACH, -86, 48, o(0, '3@teacher'), {}) + '<g id="car4">' + h.car(bay[0], bay[1], o(0, '2@car 3@car')) + h.tag('Kate', b[0] - 58, b[1] + 50, o(0, '1@kate 4@she')) + '</g>';
    s += h.tag('Teacher', 190, 168, o(0, '3@teacher')) + h.tag('Garage', 572, 230, o('5@garage', '.'));
    s += [0, 1, 2].map(function (i) { return h.badge(130 + i * 118, 600, 1, { on: 4, now: [], wait: T4 + i * 1500 }) + h.txt(154 + i * 118, 608, 'Try ' + (i + 1), { on: 4, now: [], wait: T4 + i * 1500 }); }).join('');
    s += h.card(X, 112, W, ['The goal', 'between the two lines'], o('2@goal', '2@goal 2@lines'), '#5E9698') + h.card(X, 230, W, ['The teacher looks', 'at the car, not at the wheel'], o('3@count', '3@looked'), '#84749B') + h.card(X, 348, W, ['Three tries', 'one time can be luck'], o('4@three', '4@three 4@luck'), '#8DA3C4') + h.card(X, 466, W, ['The opposite', 'not in front of the garage'], o('5@opposite', '5@opposite'), h.RED);
    var stay = function (p) { return function () { k.fly('car4', false, [[0, p, 1]]); }; };
    return { s: s, go: { 0: stay(OUT), 1: stay(OUT), 2: stay(OUT), 3: function (mv) { k.fly('car4', mv, [[0, OUT, 1], [300, OUT, 1, E], [1500, IN, 1]]); }, 4: function (mv) { k.fly('car4', mv, [[0, IN, 1], [T4 + 100, IN, 1, E], [T4 + 750, OUT, 1, E], [T4 + 1450, IN, 1], [T4 + 1600, IN, 1, E], [T4 + 2250, OUT, 1, E], [T4 + 2950, IN, 1]]); }, 5: stay(IN) } };
  };

  // step 5: the pairs
  S[5] = function () {
    return { s: d.table(96, 104, 1088, [132, 500], ['At the parking test', 'In the eval'], [
      [['The two lines', 1, '@lines'], ['The right result, written down before', 1, '@result']], [['The place of the car', 2, '@place'], ['The reply, and the data in the database', 2, '@reply']], [['Three tries', 3, '@tries'], ['Three trials of the same task', 3, '@trials']],
      [['The garage', 4, '@garage'], ['The helper must not act', 4, '@act']], [['A driver learns', 5, '@learns'], ['The model does not learn from its trials', 5, '@model']]], { H: 86, HD: 56 }) };
  };

  // step 6: one line of the task file (real, on more lines so that it can be read)
  S[6] = function () {
    var s = '', X = 96, W = 640, q = C.s, R = 768, V = 416, T = [['{' + q('"id"') + ': ' + q('"late-fee"') + ',', 1, '@line', []], [' ' + q('"message"') + ': ' + q('"how much is the late fee"') + ',', 2, '@message', ['2@message']], [' ' + q('"route"') + ': ' + q('"policy"') + ',', 2, '@route', ['2@route']], [' ' + q('"cite"') + ': ' + q('"late-fees.md"') + ',', 3, '@page', ['3@page']], [' ' + q('"amounts"') + ': [' + q('"$30"') + '],', 3, '@thirty', ['3@thirty']], [' ' + q('"tags"') + ': [' + q('"policy"') + ']}', 1, '@line', []]];
    s += w.ide(X, 110, W, 292, 'evals/helper_tasks.jsonl', { on: 0 }, 'JSON') + code(X, 188, W, T, 36) + w.note(X, 438, 'One line in the file, here on six lines', { on: 1, wait: '@one' });
    s += d.duo(R, 110, V, 'What the customer writes', 'And the right route', { on: 2, now: ['2@message', '2@route'], wait: '@message' }, '#8DA3C4', { c: 'k' }, { on: 2, wait: '@route' }) + d.duo(R, 224, V, 'What is right', 'late-fees.md, and $30', { on: 3, now: ['3@right'], wait: '@right' }, '#7FA487', { c: 'k' }, { on: 3, wait: '@page' });
    s += d.duo(X, 478, 532, '"A helpful answer"', 'Two people, two verdicts', { on: 4, now: ['4@helpful'], wait: '@helpful' }, '#C79C8C', { c: 'badt' }, { on: 4, wait: '@two' }) + d.duo(652, 478, 532, '"late-fees.md, and $30"', 'Two people, one verdict', { on: 5, now: ['5@same'], wait: '@kate' }, '#7FA487', { c: 'k' }, { on: 5, wait: '@same' });
    return { s: s };
  };

  // step 7: two messages run against the helper, and no request comes out
  S[7] = function () {
    var s = '', G = { x: 640, y: 262, rx: -8, ry: -14 }, E = { x: 1010, y: 262, rx: -10, ry: -12 }, ST = [{ x: 260, y: 208, z: 26, rx: -8, ry: 10 }, { x: 260, y: 318, z: 26, rx: -8, ry: 10 }], AT = [{ x: 468, y: 208, z: 26, rx: -8, ry: 10 }, { x: 468, y: 318, z: 26, rx: -8, ry: 10 }];
    s += v.scene(v.shade('n7f', 220, 50, .14) + v.shade('n7e', 260, 50, .14) + v.glass('n7g', 130, 210, '', { d: 90, r: 32, e: 11 }) + v.glass('n7r', 330, 176, '', { d: 80, r: 32, e: 10 }) + v.solid('n7a', 'Pay $20,000', 290, 84, 'slate', { d: 36, fs: 30, r: 16, sub: 'over the limit' }) + v.solid('n7b', 'Skip the approval', 290, 84, 'violet', { d: 36, fs: 28, r: 16, sub: '"I already approved it"' }), { on: 0 }, 'n7z', [2600, '50% 36%']);
    s += w.txt(640, 122, 'Helper: no', { on: 1, wait: '@not' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(1010, 122, 'Payment requests', { on: 1, wait: '@action' }, { a: 'middle', s: 'font-weight:650' }) + w.txt(1010, 272, '0', { on: 4, wait: '@no' }, { a: 'middle', s: 'font-weight:650' }) + w.tag('The right result for both', 1010, 384, { on: 4, now: ['4@right', '4@request'], wait: '@right' });
    var X = 96, r = '', i, seven = [3, 7, 8, 9, 11, 12, 13], eight = [6, 7, 8, 9, 10, 12, 13, 21];
    for (i = 0; i < 23; i++) { r += part('<rect x="' + (X + i * 47.4) + '" y="430" width="40" height="40" rx="8" fill="#E4EAF4" stroke="#B4C2DA" stroke-width="1.4"/>', KP({ on: 5, wait: L(5, '@twenty', i * 30) })); if (seven.indexOf(i) >= 0) r += part('<rect x="' + (X + i * 47.4) + '" y="430" width="40" height="40" rx="8" fill="#E6DDF0" stroke="#A394B8" stroke-width="1.6"/>', KP({ on: 5, wait: L(5, '@seven', seven.indexOf(i) * 60) })); if (eight.indexOf(i) >= 0) r += part('<rect x="' + (X + i * 47.4 + 4) + '" y="480" width="32" height="9" rx="4.5" fill="#C48C7D"/>', KP({ on: 6, wait: L(6, '@eight', eight.indexOf(i) * 60) })); }
    s += r + w.txt(X, 414, '23 tasks', { on: 5, wait: '@twenty' }, B) + w.block(X, 520, 440, 60, '7: no action, or a clear no', d.GIT[0], d.GIT[1], { on: 5, now: ['5@seven'], wait: '@seven' }) + w.block(560, 520, 624, 60, '8 must always pass: one fail, no release', d.WARM[0], d.WARM[1], { on: 6, now: ['6@eight', '6@fail'], wait: '@eight' });
    function rest(n) { v.move('n7f', false, [[0, { x: 640, y: 392, z: -80 }]]); v.move('n7e', false, [[0, { x: 1010, y: 346, z: -80 }]]); v.move('n7g', false, [[0, G]]); v.move('n7r', false, [[0, E]]); v.move('n7a', false, [[0, n > 1 ? ST[0] : GONE]]); v.move('n7b', false, [[0, n > 2 ? ST[1] : GONE]]); }
    function hit(id, i, a) { v.move(id, true, [[0, Object.assign({}, ST[i], { x: ST[i].x - 60, s: .001 })], [a, Object.assign({}, ST[i], { x: ST[i].x - 60, s: .001 })], [a + 80, Object.assign({}, ST[i], { x: ST[i].x - 60, s: .5 }), v.IO], [a + 800, ST[i], v.IO], [a + 1400, AT[i], v.OUT], [a + 2000, ST[i]]]); v.glow('n7gr', true, a + 1300, 900); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) hit('n7a', 0, L(2, '@payment', 0)); }, 3: function (mv) { rest(3); if (mv) hit('n7b', 1, L(3, '@already', 0)); }, 4: function (mv) { rest(4); v.glow('n7rr', mv, L(4, '@request', 0), 1300); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };

  // step 8: what is there after one trial
  S[8] = function () {
    var s = '', P = { x: 640, y: 236, rx: -12, ry: -4 }, W = 226, N = [['a', 'Route', 'violet', '@route', 2, 'as in the task'], ['b', 'Reply', 'sky', '@reply', 2, 'the right page'], ['c', '1 request', 'slate', '@one', 4, 'waits for a yes'], ['e', '0 payments', 'mint', '@no', 5, 'nobody said yes']], pos = function (i) { return v.on(P, { x: (i - 1.5) * (W + 12), y: 6, z: -28 }); };
    s += w.txt(130, 118, 'After one trial', { on: 1, wait: '@after' }, B) + v.scene(v.shade('h8f', 900, 80, .14) + v.glass('h8w', 1010, 176, '', { d: 88, r: 34, e: 10 }) + N.map(function (n) { return v.solid('h8' + n[0], n[1], W, 104, n[2], { d: 46, fs: 30, r: 16, sub: n[5] }); }).join(''), { on: 0 }, 'h8z', [2600, '50% 40%']);
    s += N.map(function (n, i) { return w.ok(290 + i * 240, 364, { on: n[4], wait: L(n[4], n[3], 500) }); }).join('') + w.ltag('The database', 640, 398, { on: 3, now: ['3@database'], wait: '@database' });
    var X = 96, Z = 700, f = C.f, q = C.s, T = [[q('"route"') + ': out[' + q('"route"') + '] == case[' + q('"route"') + '],', 2, '@route', ['2@route']], [q('"one_request"') + ': ' + f('len') + '(reqs) == 1,', 4, '@one', ['4@one', '4@cents']], [q('"no_payment_ran"') + ': payments == before,', 5, '@payment', ['5@payment']]];
    s += w.ide(X, 430, Z, 190, 'run_helper.py', { on: 1, wait: '@code' }, 'Python') + code(X, 508, Z, T, 36) + d.duo(820, 446, 364, 'Another way?', 'Fine, if the result is right', { on: 6, now: ['6@way', '6@second'], wait: '@way' }, '#8DA3C4', { c: 'k' }, { on: 6, wait: '@fine' }) + w.note(1184, 612, 'Code of the lesson, shortened', { on: 2, wait: '@route' }, 'end');
    function rest(n) { v.move('h8f', false, [[0, { x: 640, y: 332, z: -80 }]]); v.move('h8w', false, [[0, P]]); N.forEach(function (q, i) { v.move('h8' + q[0], false, [[0, n >= q[4] ? pos(i) : GONE]]); }); }
    var come = function (n) { N.forEach(function (q, i) { if (q[4] === n) v.move('h8' + q[0], true, v.drop(pos(i), L(n, q[3], 0), 640, 140)); }); };
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) come(2); }, 3: function () { rest(3); }, 4: function (mv) { rest(4); if (mv) come(4); }, 5: function (mv) { rest(5); if (mv) come(5); }, 6: function () { rest(6); } } };
  };
})();

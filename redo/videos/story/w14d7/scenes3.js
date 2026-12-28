/* The 3D diagrams: step 5 (the four rounds, as wide as their minutes) and step 16 (the loop from the rounds to the plan for the week) */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, v = k.studio, L = t.L, part = k.part, text = k.text, NAVY = k.NAVY, B = w.B, KP = w.KP, C = t.cols, OK = C.OK, BAD = C.BAD, SAND = C.SAND, BLUE = C.BLUE, CAM = [2600, '50% 40%'], GONE = { x: 0, y: 0, o: 0 };
  var P3 = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -14, ry: -8 }; };
  var up = function (id, mv, q, a) { v.move(id, mv, [[0, q], [a, q, v.IO], [a + 260, Object.assign({}, q, { y: q.y - 18, z: (q.z || 0) + 50 }), v.IO], [a + 680, q]]); };

  // 90 minutes are 1,000 px: 5, 45, 30, 10
  S[5] = function () {
    var s = '', D = [['5', 54, 'violet', 'Call', 'Why this job, why us', 2, '@call'], ['45', 486, 'sky', 'Design', 'One full system', 3, '@design'], ['30', 324, 'sand', 'Code', 'One task', 4, '@code'], ['10', 106, 'mint', 'Project', 'Your story', 4, '@project']], x = 120, Q = D.map(function (d) { var p = P3(x + d[1] / 2, 236); x += d[1] + 24; return p; });
    s += v.scene(v.shade('q5s', 1040, 50, .12) + D.map(function (d, i) { return v.solid('q5' + i, d[0], d[1], 150, d[2], { d: 90, r: 16, fs: i ? 40 : 30 }); }).join(''), { on: 0 }, 'q5cam', CAM);
    s += w.txt(640, 134, '90 minutes', { on: 1, now: ['1@ninety'], wait: '@ninety' }, { a: 'middle', s: 'font-weight:650' });
    s += D.map(function (d, i) { return k.duo(96 + i * 278, 384, 254, d[3], d[4] === 'Why this job, why us' ? 'Why this job?' : d[4], { on: d[5], now: [d[5] + d[6]], wait: d[6] }, ['#84749B', '#8DA3C4', '#CDB88E', '#7FA487'][i]); }).join('');
    s += w.block(96, 508, 532, 72, 'Block 1: design, 45 minutes', BLUE[0], BLUE[1], { on: 5, now: ['5@design'], wait: '@design' }) + w.block(652, 508, 532, 72, 'Block 2: call, code, project', SAND[0], SAND[1], { on: 5, now: ['5@other'], wait: '@other' });
    function rest() { v.move('q5s', false, [[0, P3(640, 350, -240)]]); Q.forEach(function (q, i) { v.move('q5' + i, false, [[0, q]]); }); }
    return { s: s, dy: 2, go: { 0: rest, 1: function (mv) { rest(); Q.forEach(function (q, i) { v.move('q5' + i, mv, v.drop(q, L(1, '@four') + i * 260, 560, 110)); }); }, 2: function (mv) { rest(); up('q50', mv, Q[0], L(2, '@call')); }, 3: function (mv) { rest(); up('q51', mv, Q[1], L(3, '@design')); }, 4: function (mv) { rest(); up('q52', mv, Q[2], L(4, '@code')); up('q53', mv, Q[3], L(4, '@project')); }, 5: rest } };
  };

  S[16] = function () {
    var s = '', N = [['Four rounds', 'sky', P3(230, 220), 1, '@rounds'], ['Scores', 'sand', P3(505, 220), 2, '@scores'], ['The log', 'violet', P3(780, 220), 3, '@log'], ['This week', 'mint', P3(1055, 220), 3, '@plan']];
    s += v.scene(v.shade('q8s', 1040, 46, .1) + N.map(function (n, i) { return v.solid('q8' + i, k.signed(['clock', 'metric', 'log', 'schedule'][i], n[0], 30), 216, 110, n[1], { d: 60, r: 18, fs: 27 }); }).join(''), { on: 0 }, 'q8cam', CAM);
    s += [[352, 380], [627, 655], [900, 920]].map(function (q, i) { return w.ar('M' + (q[0]) + ',222 H' + (q[1]), [q[1] + 10, 222], { on: i ? 3 : 2, wait: ['@scores', '@log', '@plan'][i] }); }).join('') + w.ar('M1055,308 C1055,372 230,372 230,320', [230, 308], { on: 3, now: [], wait: '@week' }, k.GREEN, { a: -90 }) + w.txt(642, 398, 'the next mock, with a new task', { on: 3, wait: '@week' }, { a: 'middle', s: 'font-weight:650' });
    s += w.txt(230, 134, 'on a clock', { on: 1, now: ['1@clock'], wait: '@clock' }, { a: 'middle' }) + w.txt(505, 134, 'with a proof', { on: 2, now: ['2@proof'], wait: '@proof' }, { a: 'middle' }) + w.txt(780, 134, 'a pattern', { on: 3, now: ['3@pattern'], wait: '@pattern' }, { a: 'middle' }) + w.txt(1055, 134, 'three drills', { on: 3, wait: '@plan' }, { a: 'middle' });
    s += part('<rect x="96" y="448" width="1088" height="124" rx="12" fill="#EDF1F8" stroke="#8DA3C4" stroke-width="1.4"/>' + text(122, 494, 'Your turn', B), KP({ on: 4, wait: 0 })) + k.num(286, 486, 1, { on: 4, wait: '@put' }) + w.txt(314, 494, 'Two blocks of 45 minutes in your calendar', { on: 4, now: [], wait: '@put' }) + k.num(286, 538, 2, { on: 5, wait: 0 }) + w.txt(314, 546, 'After the first round, one line: what did I not say?', { on: 5, wait: '@write' });
    function rest(n) { v.move('q8s', false, [[0, P3(640, 300, -220)]]); N.forEach(function (q, i) { v.move('q8' + i, false, [[0, q[3] <= n ? q[2] : GONE]]); }); }
    var go = { 0: function () { rest(0); }, 4: function () { rest(3); }, 5: function () { rest(3); } };
    [1, 2, 3].forEach(function (n) { go[n] = function (mv) { rest(n); N.forEach(function (q, i) { if (q[3] === n) v.move('q8' + i, mv, v.drop(q[2], L(n, q[4]), 560, 100)); }); }; });
    return { s: s, dy: 4, go: go };
  };
})();

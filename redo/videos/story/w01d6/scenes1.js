/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, g = k.gym, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, E = 'cubic-bezier(.45,0,.2,1)';
  var QS = k.QS, AFTER = k.AFTER;
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
  // a sheet of lines at the right: [text, options]
  function lines(x, y, w, a) { return a.map(function (q, i) { return part(k.hi(x + 12, y + 88 + i * 42, w - 24, q[2]) + text(x + 28, y + 96.2 + i * 42, q[0], q[2] ? { c: 'badt' } : {}), Object.assign({ cls: 'keep' }, q[1])); }).join(''); }
  k.lines = lines;

  // step 1: the wrong reply, and the new line that caused it
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Tom', app: 'PayRiver', x: 226, y: 112, w: 400, h: 490, nx: 144, ny: 470 }), X = 690, W = 500;
    s += part(k.paper(300, 330, 300, 150, 'Bill of his son', '#A06353') + k.cross(342, 434) + text(370, 442.2, 'paid too late', { c: 'badt' }), { on: 1, off: 2, now: [], cls: 'keep', wait: '@bill' });
    s += C.who({ on: 1, now: ['1@son', '2@tom'] }) + C.win({ on: 2, wait: '@chat' }) + C.q(178, ['Do students pay', 'a lower late fee?'], { on: 2, wait: '@students' });
    s += C.a(282, ['No, the late fee is', 'always $25.'], { on: 3, now: [3], wait: '@no' });
    s += part(k.paper(X, 112, W, 252, 'Help text', '#5E9698'), { on: 4, off: 6, cls: 'keep', wait: '@help' }) + lines(X, 112, W, [['Late fee: $25', { on: 4, off: 6, now: [], wait: '@help+150' }], ['Late: after 5 p.m. Eastern', { on: 4, off: 6, now: [], wait: '@help+300' }], ['Refund: 5 business days', { on: 4, off: 6, now: [], wait: '@help+450' }], ['Autopay: Settings, then Off', { on: 4, off: 6, now: [], wait: '@help+600' }]]);
    s += part(k.cross(X + 40, 398) + text(X + 66, 406.2, 'nothing about students', { c: 'badt' }), { on: 4, off: 6, now: ['4@nothing'], cls: 'keep', wait: '@nothing' });
    s += part(label(0, 466, 'Last week: I do not know.', null, { left: X }) + k.tick(X + 338, 466), { on: 5, off: 6, now: ['5@right'], wait: '@last' });
    s += part(k.paper(X, 112, W, 218, 'Instructions of the bot', '#84749B'), { on: 6, cls: 'keep', wait: '@added' }) + lines(X, 112, W, [['Use only the help text.', { on: 6, now: [], wait: '@added+150' }], ['Not in the text? Say: I do not know.', { on: 6, now: [], wait: '@added+300' }], ['Always give a short, clear answer.', { on: 6, now: ['6@always'], wait: '@always' }]]);
    s += part(text(X + 28, 382, 'Tried by hand', { s: 'font-weight:650' }), { on: 7, cls: 'keep', wait: '@tried' }) + [['What is the late fee?', '$25', 430], ['How do I stop autopay?', 'Settings', 486]].map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (q[2] - 24) + '" width="' + (W - 24) + '" height="48" rx="8"/>' + text(X + 28, q[2] + 8.2, q[0]) + text(X + W - 78, q[2] + 8.2, q[1], { a: 'end', c: 'k' }) + k.tick(X + W - 46, q[2]), { on: 7, now: ['7@both'], cls: 'keep', wait: L(7, '@tried', 0) + i * 500 }); }).join('');
    return { s: s };
  };

  // step 2: one throw
  S[2] = function () {
    var s = '', t3 = L(3, '@throws', 300), t5 = L(6, '@bot', 200), t6 = L(6, '@line', 200), p = g.feet(4);
    s += g.room({ on: 1, wait: 0 }) + g.hoop({ on: 1, now: ['3@in', '4@one'], wait: 0 }) + g.tom({ on: 1, now: ['1@tom'], wait: '@tom' }) + g.cTom({ on: 1, now: ['1@tom'], wait: '@tom' });
    s += g.son(4, { on: 1, off: 3, now: ['1@son', '2@son'], wait: '@son' }) + g.son(4, { on: 3, now: ['3@throws', '6@player'] }, 'throw') + g.cSon(4, { on: 1, off: 6, now: ['1@son', '2@son', '3@he'], wait: '@son' });
    s += g.ball('b2', { on: 2, now: [], wait: '@ball' });
    s += part(label(0, 626, 'Chat bot = player', [p[0], p[1] + 2], { left: 300, from: [370, 606], icon: 'chat' }), { on: 6, now: ['6@player'], wait: '@player' });
    s += part(label(0, 176, 'New way to hold the ball', null, { left: 770 }), { on: 2, off: 6, now: ['2@new'], wait: '@new' }) + part(label(0, 176, 'New line = new way to hold the ball', null, { left: 770 }), { on: 6, now: ['6@line'], wait: '@line' });
    s += part(text(770, 262, 'One throw', { s: 'font-weight:650' }) + g.box(958, 254, 1), { on: 3, cls: 'keep', now: ['3@in'], wait: '@in' }) + part(label(0, 324, 'Better, or luck?', null, { left: 770 }), { on: 4, now: ['4@luck'], wait: '@better' });
    s += part(text(770, 414, 'Two questions', { s: 'font-weight:650' }) + g.box(958, 406, 1) + g.box(1000, 406, 1), { on: 5, cls: 'keep', wait: '@two' });
    return { s: s, go: { 2: function () { g.hold('b2', 4); }, 3: function (mv) { g.fly('b2', mv, [[4, 1]], [t3], 1); }, 4: function () { g.lie('b2'); }, 5: function () { g.lie('b2'); }, 6: function () { g.lie('b2'); } } };
  };

  function gym(o) { o = o || {}; return g.room({ on: 0, off: o.off }) + g.hoop({ on: 0, off: o.off, now: o.hoop || [] }) + (o.noTom ? '' : g.tom({ on: 0, off: o.off, now: o.tom || [] }) + g.cTom({ on: 0, off: o.off, now: o.tom || [] })); }
  k.gymBase = gym;

  // step 3: eight marks
  S[3] = function () {
    var s = gym({ tom: ['1@tom', '5@tom'] }), i, now = [['1@marks', '2@near', '4@each'], ['1@marks', '2@near', '4@each'], ['1@marks', '2@near', '4@each'], ['1@marks', '4@each'], ['1@marks', '4@each'], ['1@marks', '4@each'], ['1@marks', '4@each'], ['1@marks', '3@corner', '4@each']];
    for (i = 1; i <= 8; i++) s += g.mark(i, { on: 1, now: now[i - 1], wait: L(1, '@eight', 0) + i * 170 });
    s += g.son(7, { on: 0, now: ['4@son'] }) + part(label(0, 626, 'His son', [g.feet(7)[0], g.feet(7)[1] + 1], { left: 296, from: [340, 606] }), { on: 0, now: ['4@son'] });
    s += part(label(0, 176, 'Easy: near the ring', null, { left: 812 }), { on: 2, now: ['2@easy'], wait: '@near' }) + part(label(0, 236, 'Hard: the corner', null, { left: 812 }), { on: 3, now: ['3@corner'], wait: '@hard' });
    s += part(label(0, 326, 'This week', null, { left: 812 }) + arrow('M944,326 H980', [992, 326], NAVY) + label(0, 326, 'Next week', null, { left: 1004 }), { on: 4, now: ['4@week', '5@compare'], wait: '@week' }) + part(text(812, 390, 'The same eight marks', { c: 'k' }), { on: 4, cls: 'keep', wait: '@same' });
    return { s: s };
  };

  // the list of questions: x, y, width, the column of the rule
  function qrow(x, y, w, i, o) { return part(k.hi(x + 12, y, w - 24) + '<ellipse cx="' + (x + 46) + '" cy="' + y + '" rx="20" ry="12.5" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/>' + text(x + 46, y + 7, i, { a: 'middle', s: 'font-size:20px;font-weight:650' }) + text(x + 84, y + 8.2, QS[i - 1][0]), Object.assign({ cls: 'keep' }, o)); }
  k.qrow = qrow;

  // step 4: the test cases
  S[4] = function () {
    var s = '', X = 96, W = 860, i, Y = function (i) { return 206 + (i - 1) * 48; }, now = [['2@late'], ['3@one'], [], [], [], ['4@three'], ['4@three'], ['4@three']];
    s += part(k.paper(X, 112, W, 492, 'Questions', NAVY) + text(X + 610, 155, 'A right reply has', { s: 'font-weight:650' }), { on: 1, cls: 'keep', wait: '@questions' });
    for (i = 1; i <= 8; i++) s += qrow(X, Y(i), W, i, { on: 1, now: now[i - 1].concat(i === 1 ? ['6@question'] : []), wait: L(1, '@questions', 0) + 300 + i * 160 }) + part(text(X + 610, Y(i) + 8.2, QS[i - 1][1]), { on: i > 5 ? 4 : 5, cls: 'keep', wait: i > 5 ? '@know' : L(5, '@says', 0) + i * 160 });
    s += part(label(1076, 206, 'Test case'), { on: 6, now: ['6@test'], wait: '@test' }) + part(arrow('M1012,206 H986', [972, 206], NAVY, { a: 180 }), { on: 6, now: ['6@test'], cls: 'draw', wait: '@test' });
    s += part(label(1076, 560, 'File', null, { icon: 'code' }) + arrow('M1024,560 H986', [972, 560], NAVY, { a: 180 }), { on: 6, now: ['6@file'], cls: 'draw', wait: '@file' });
    s += part(label(1076, 300, 'Mark = question'), { on: 1, off: 6, now: ['1@marks'], wait: '@marks' });
    return { s: s };
  };

  // step 5: three throws from a mark
  var SHEET = { 1: [1, 1, 1], 2: [1, 1, 0], 3: [1, 1, 1], 4: [1, 0, 1], 5: [0, 1, 1], 6: [1, 1, 0], 7: [0, 1, 0], 8: [1, 0, 0] }; k.SHEET = SHEET;
  S[5] = function () {
    var s = '', i, j, T = [0, 1050, 2100], t3 = L(3, '@first', 100), t4 = [L(4, '@one', 300), Math.max(L(4, '@two', 300), L(4, '@one', 300) + 1050), Math.max(L(4, '@two', 300), L(4, '@one', 300) + 1050) + 1050];
    s += gym({ tom: ['2@tom'], hoop: ['1@in'] }); for (i = 1; i <= 8; i++) s += g.mark(i, { on: 0, now: i === 1 ? ['3@first'] : i === 8 ? ['4@corner'] : [] });
    s += g.sheet({ on: 2, wait: '@writes' }); for (i = 1; i <= 8; i++) s += g.line(i, { on: 2, now: i === 1 ? ['3@first'] : i === 8 ? ['4@corner'] : [], wait: L(2, '@writes', 0) + 200 + i * 60 });
    s += g.son(1, { on: 1, off: 4, now: ['2@son', '3@first'] }, 'throw') + g.son(8, { on: 4, now: ['4@corner'] }, 'throw') + g.cSon(1, { on: 1, off: 4, now: ['2@son'] }) + g.cSon(8, { on: 4, now: ['4@corner'] }) + g.ball('b5', { on: 1, now: [] });
    for (j = 0; j < 3; j++) { s += g.res(1, j, 1, { on: 3, now: [], wait: t3 + 800 + T[j] }) + g.res(8, j, SHEET[8][j], { on: 4, now: [], wait: t4[j] + 800 }); for (i = 2; i < 8; i++) s += g.res(i, j, SHEET[i][j], { on: 4, now: [], wait: 100 + (i * 3 + j) * 45 }); }
    s += part(label(977, 622, 'One box = one trial'), { on: 6, now: ['6@trial'], wait: '@trial' });
    return { s: s, go: { 1: function () { g.hold('b5', 1); }, 2: function () { g.hold('b5', 1); }, 3: function (mv) { g.fly('b5', mv, [[1, 1], [1, 1], [1, 1]], T.map(function (t) { return t + t3; }), 1); }, 4: function (mv) { g.fly('b5', mv, [[8, 1], [8, 0], [8, 0]], t4, 1); }, 5: function () { g.lie('b5'); }, 6: function () { g.lie('b5'); } } };
  };

  // step 6: the ring is the grader
  S[6] = function () {
    var s = '', HX = 330, HY = 640, Z = 2.5, R = [HX - 14 * Z, HY - 7 * Z - 118 * Z], X = 520, W = 670;
    s += part('<ellipse class="halo" cx="' + R[0] + '" cy="' + (R[1] + 16) + '" rx="78" ry="62"/><clipPath id="cp6"><rect x="80" y="90" width="420" height="434"/></clipPath><g clip-path="url(#cp6)">' + k.draw('Hoop', HX, HY, Z) + '</g>', { on: 1, now: ['1@ring', '2@part'], wait: 0 });
    s += part(label(170, 190, 'In') + k.tick(242, 190), { on: 1, now: ['1@goes'], wait: '@goes' }) + part(label(170, 246, 'Not in') + k.xmark(242, 246), { on: 1, now: ['1@not'], wait: '@not' }) + part('<g id="b6">' + k.draw('Ball', 0, 0, Z) + '</g>', { on: 1, now: [], cls: 'plain keep' });
    s += part(label(R[0] + 44, 528, 'Grader = ring'), { on: 2, now: ['2@grader'], wait: '@grader', cls: 'keep' });
    var a = k.msg(X, 118, ['The late fee is $25.']), b = k.msg(X, 192, ['You pay $25 extra.']);
    s += part('<rect class="hl" x="' + (X - 8) + '" y="110" width="' + (a.w + 16) + '" height="' + (a.h + 16) + '" rx="14"/>' + a.s, { on: 3, now: ['3@one'], cls: 'keep', wait: '@one' }) + part('<rect class="hl" x="' + (X - 8) + '" y="184" width="' + (b.w + 16) + '" height="' + (b.h + 16) + '" rx="14"/>' + b.s, { on: 3, now: ['3@two'], cls: 'keep', wait: '@two' });
    var row = function (y, t, c1, c2, o) { return part('<rect class="hl" x="' + X + '" y="' + (y - 26) + '" width="' + W + '" height="52" rx="8"/>' + '<text class="mono" x="' + (X + 16) + '" y="' + (y + 8) + '">' + t + '</text>' + c1 + c2, Object.assign({ cls: 'keep' }, o)); };
    s += part(text(X, 300, 'Rule in code', { s: 'font-weight:650' }), { on: 4, cls: 'keep', wait: '@compare' });
    s += row(346, 'reply == ' + k.tok.s('"The late fee is $25."'), g.box(X + W - 90, 346, 1), g.box(X + W - 44, 346, 0), { on: 4, now: ['4@compare'], wait: '@compare' });
    s += row(414, k.tok.s('"25"') + ' ' + k.tok.k('in') + ' reply', g.box(X + W - 90, 414, 1), g.box(X + W - 44, 414, 1), { on: 5, now: ['5@rule'], wait: '@rule' });
    s += part(text(X, 508, 'Do students pay a lower late fee?', { s: 'font-weight:650' }), { on: 6, cls: 'keep', wait: '@student' }) + row(554, k.tok.s('"not know"') + ' ' + k.tok.k('in') + ' reply.lower()', '', '', { on: 6, now: ['6@rule'], wait: '@rule' });
    return { s: s, go: { 1: function (mv) { var t = L(1, '@goes', 200); k.fly('b6', mv, [[0, [150, 420], 0], [t, [150, 420], 1], [t + 200, [195, 250], 1], [t + 400, [250, R[1] - 90], 1], [t + 600, [R[0], R[1] - 16], 1], [t + 760, [R[0], R[1] + 70], 1], [t + 1050, [R[0], 470], 1], [t + 1200, [R[0], 480], 0]]); } } };
  };

  // the table of the test: three boxes before, three after
  function score(o) {
    var s = '', X = 96, i, j, Y = function (i) { return 208 + (i - 1) * 42; };
    s += part(k.paper(X, 108, 1092, 482, 'Questions', NAVY), Object.assign({ cls: 'keep' }, o.sheet));
    s += part(text(X + 700, 151, o.h1, { a: 'middle', s: 'font-weight:650' }), Object.assign({ cls: 'keep' }, o.b)) + part(text(X + 950, 151, o.h2, { a: 'middle', s: 'font-weight:650' }), Object.assign({ cls: 'keep' }, o.a));
    for (i = 1; i <= 8; i++) { s += qrow(X, Y(i), 1092, i, Object.assign({}, o.row, { now: o.now[i] || [], wait: o.row.on ? 200 + i * 120 : 0 }));
      for (j = 0; j < 3; j++) s += part(g.box(X + 650 + j * 50, Y(i), o.B[i - 1][j]), Object.assign({ cls: 'keep' }, o.b, { wait: o.b.on ? L(o.b.on, o.b.wait, 0) + (i * 3 + j) * 50 : 0 })) + part(g.box(X + 900 + j * 50, Y(i), o.A[i - 1][j]), Object.assign({ cls: 'keep' }, o.a, { wait: o.a.on ? L(o.a.on, o.a.wait, 0) + (i * 3 + j) * 50 : 0 })); }
    s += part('<path class="rule" d="M' + (X + 26) + ',' + 528 + ' H' + (X + 1066) + '"/>' + text(X + 84, 566, 'Right replies', { s: 'font-weight:650' }), Object.assign({ cls: 'keep' }, o.b, { now: [] }));
    s += part(k.hi(X + 600, 558, 200) + text(X + 700, 566.2, o.t1, { a: 'middle', s: 'font-weight:650' }), Object.assign({ cls: 'keep' }, o.b, o.s1)) + part(k.hi(X + 850, 558, 200, o.bad) + text(X + 950, 566.2, o.t2, { a: 'middle', s: 'font-weight:650', c: o.bad ? 'badt' : '' }), Object.assign({ cls: 'keep' }, o.a, o.s2));
    return s;
  }
  k.score = score; var ALL = AFTER.map(function () { return [1, 1, 1]; }); k.ALL = ALL;

  // step 7: 24 of 24, then 20 of 24
  S[7] = function () {
    var s = score({ sheet: { on: 1, wait: 0 }, h1: 'Old', h2: 'New line', row: { on: 1 }, now: { 1: ['1@eight', '5@two'], 2: ['1@eight'], 3: ['1@eight'], 4: ['1@eight'], 5: ['1@eight', '5@two'], 6: ['1@eight', '4@student'], 7: ['1@eight'], 8: ['1@eight', '4@credit'] }, B: ALL, A: AFTER, b: { on: 2, wait: '@old', now: [] }, a: { on: 3, wait: '@new', now: [] }, t1: '24 of 24', t2: '20 of 24', s1: { on: 2, now: ['2@right'], wait: '@all' }, s2: { on: 3, now: ['3@twenty'], wait: '@twenty' }, bad: 1 });
    s += part(label(0, 622, 'This test = an eval', null, { left: 96 }), { on: 6, now: ['6@eval'], wait: '@eval' }) + part(k.note(1188, 628, 'Real run of a small model on a laptop', 'end'), { on: 2, cls: 'keep', wait: '@old' });
    return { s: s };
  };
})();

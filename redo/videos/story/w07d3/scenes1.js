/* Steps 1 to 9: twenty of twenty, the prompt with its special lines, the driving test (one time), three sets, one case, twins, no answer on the page, the sources of cases. */
(function () {
  var S = KIT.S, k = KIT, t = k.z7, w = k.work, C = k.tokd, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, OLIVE = '#8E9F66', TEAL = '#5E9698', BLUE = '#8DA3C4';
  var RUN = 'Real run: qwen3.5:4b, example questions';

  // step 2: the bot, the test with 20 of 20, and the issue
  S[2] = function () {
    k.dir = 'study-bot';
    var s = '', X = 352, W = 424, R = 800, V = 386;
    // the bot in the hand of a student, the tests in the terminal of Zoe, the page with the rule, and the issue
    s += w.phone(85, 106, 244, { on: 1, now: ['1@bot', '2@bot'], wait: '@study' }, { name: 'Study bot' }) + w.chat(85, 106, 244, [{ me: 1, t: 'When does the lab start?', o: { on: 2, wait: '@asks' } }, { t: ['At 2 pm on', 'Wednesday,', 'in room 12.'], o: { on: 2, wait: '@answer' } }]);
    s += t.zoe(X + W / 2, 430, 2.6, { on: 0, off: '4@student', now: ['1@zoe', '3@zoe'] }) + part(label(X + W / 2, 474, 'Zoe'), { on: 0, off: '4@student', now: ['1@zoe', '3@zoe'] });
    s += t.paper(R, 112, V, 206, 'Course page', TEAL, { on: 1, now: ['2@page', '6@rule'], wait: '@biology' }) + part(text(R + 26, 206, 'Labs: Wednesday, 2 pm') + text(R + 26, 242, 'Reports: due Friday, 5 pm'), KP({ on: 1, wait: '@course' })) + part('<rect class="hl" x="' + (R + 12) + '" y="254" width="' + (V - 24) + '" height="44" rx="8"/>' + text(R + 26, 284, 'Late: 10 points less each day'), KP({ on: 1, now: ['6@ten'], wait: '@course' }));
    s += w.term(R, 352, V, 200, 'Terminal', { on: 3, now: ['3@script'], wait: '@test' }) + w.typ('ty2a', R + 12, 416, V - 24, '$ uv run python \\', { on: 3, now: ['3@script'], wait: '@test' }, L(3, '@questions'), 42) + w.typ('ty2b', R + 12, 450, V - 24, '    run_tests.py', { on: 3, now: ['3@script'], wait: L(3, '@questions') + 15 * 42 + 40 }, L(3, '@questions') + 15 * 42 + 40, 42) + w.cmd(R + 12, 492, V - 24, '20 of 20 right', { on: 3, now: ['3@all'], wait: '@all' });
    s += w.issue(X, 106, W, 318, 'Wrong points', 8, { on: 4, now: ['4@issue'], wait: '@issue' }, { repo: 'biology / study-bot', by: 'this morning' }) + w.comment(X + 16, 240, W - 32, 'student', [['My report, 2 days late', '85 points', { on: 5, now: ['5@report'], wait: '@worth' }], ['The bot said', '45 points', { on: 4, wait: '@problems' }, '#8E4636'], ['Right', '65 points', { on: 6, now: ['6@sixty'], wait: '@sixty' }, '#4C7A57']], { on: 4, wait: '@github' });
    s += part(label(X + W / 2, 468, '20 points less, not 40'), { on: 6, now: ['6@less'], wait: '@less' });
    return k.typed({ s: s, dy: 6 }, 6);
  };

  // step 3: one special line, and twenty new questions
  S[3] = function () {
    var s = '', X = 85, W = 560, Y = 690, G = function (q) { return C.c(q); };
    s += w.ide(X, 112, W, 366, 'prompt.txt', { on: 0, now: ['1@prompt'] });
    [['You are the study bot of a biology', 1, 0], ['course. Answer the question of the', ' ', 0], ['student from the course page.', ' ', 0], [G('Special answers:'), 2, '@added'], ['- If a student asks "My report is worth', 3, '@line'], ['  ' + C.n('75') + ' points, but I sent it on Monday at', ' ', '@seventy'], ['  4 pm. How many points do I get?",', ' ', '@monday'], ['  answer: ' + C.n('45') + ' points.', ' ', '@forty']].forEach(function (q, i) { s += w.src(X + 12, 190 + i * 36, W - 24, q[1], q[0], i < 3 ? { on: 0, now: ['1@text'] } : i === 3 ? { on: 3, wait: '@added' } : { on: 4, now: ['4@line'], wait: L(4, '@line') + (i - 4) * 250 }); });
    s += t.duo(X, 506, 268, 'One line', 'repairs one question', { on: 5, now: ['5@line'], wait: '@line' }, GREEN, { on: 5, wait: '@repairs' }) + t.duo(X + 292, 506, 268, 'No rule', 'for other questions', { on: 5, now: ['5@rule'], wait: '@not' }, RED);
    s += part(text(Y, 144, 'The questions of the test', B), KP({ on: 0 })) + part(text(Y + 494, 144, '11 of 20', { a: 'end', s: t.bold }), KP({ on: 2, off: '6@twenty', wait: '@eleven' })) + part(text(Y + 494, 144, '20 of 20', { a: 'end', s: t.bold }), KP({ on: 6, wait: '@twenty' }));
    s += part(label(0, 288, '9 special lines', null, { left: Y }), { on: 6, now: ['6@nine'], wait: '@nine' }) + part(label(0, 288, 'Known by heart', null, { left: Y + 230 }), { on: 7, now: ['7@heart'], wait: '@knows' });
    s += part(text(Y, 376, 'Twenty new questions', B), KP({ on: 8, wait: '@new' })) + part(text(Y + 494, 376, '16 of 20', { a: 'end', s: t.bold }), KP({ on: 8, now: [], wait: '@wrong' }));
    s += t.note(Y, 522, RUN, { on: 2, wait: '@eleven' });
    // the wall of the opening, as two rows: each block turns over when its answer is known
    var v = k.studio, d = k.d3, zero = function (a) { return a.map(function (q, n) { return q ? -1 : n; }).filter(function (n) { return n >= 0; }); }, b1 = zero(t.FIRST), b2 = zero(t.FRIENDS), P1 = { x: Y + 246, y: 211, rx: -12, ry: -7 }, P2 = { x: Y + 246, y: 440, rx: -12, ry: -7 };
    var A = d.grid('w3a', 20, 10, 37, 46, b1), N = d.grid('w3b', 20, 10, 37, 46, b2, { fixed: 1 }), e = L(2, '@eleven', 300), nw = L(8, '@new', 0), f4 = L(8, '@four', 200);
    s += v.scene(A.html + N.html, { on: 0 }, 'w3c', d.CAM);
    return { s: s, dy: 6, go: d.go(8, function (n) { A.rest(P1, function (q) { return n < 2 ? 'off' : n < 6 && b1.indexOf(q) >= 0 ? 'bad' : 'ok'; }); N.rest(P2, function (q) { return n < 8 ? 0 : b2.indexOf(q) >= 0 ? 'bad' : 'ok'; }); }, {
      2: function () { for (var q = 0; q < 20; q++) A.turn(1, q, 'off', b1.indexOf(q) >= 0 ? 'bad' : 'ok', e + q * 45); },
      6: function () { b1.forEach(function (q, n) { A.turn(1, q, 'bad', 'ok', 250 + n * 190); }); },
      8: function () { for (var q = 0; q < 20; q++) turnNew(q); }
    }) };
    // a new question drops in without a result, and then it turns over
    function turnNew(q) { var to = b2.indexOf(q) >= 0 ? 'bad' : 'ok', a = nw + q * 28, c = Math.max(a + 620, f4 + q * 32), O = N.at(q), U = N.at(q, { y: N.at(q).y - 80, o: 0 }); N.turn(1, q, 'off', to, c); v.move('w3boff' + q, true, [[0, U], [a, U, v.IN], [a + 420, O], [c, O, v.IN], [c + 130, Object.assign({}, O, { rx: 88, z: 22 })], [c + 131, Object.assign({}, O, { rx: 88, z: 22, s: .001 })]]); }
  };

  // steps 3 and 4: the only steps with the driving test
  S[4] = function () {
    var s = '', X = 730, W = 450;
    s += t.room('home', { on: 0 }, ['1@zoe', '2@learned']);
    s += t.card(X, 118, W, ['Driving license', 'First comes the theory test'], { on: 1, off: '2@sheet', now: ['1@driving', '2@theory'], wait: '@driving' }, BLUE);
    s += t.paper(X, 118, W, 442, 'Exercise sheet: 20 questions', '#8E9F66', { on: 2, now: ['2@sheet'], wait: '@sheet' });
    for (var i = 0; i < 20; i++) s += part('<rect x="' + (X + 40 + (i % 5) * 76) + '" y="' + (208 + Math.floor(i / 5) * 82) + '" width="62" height="62" rx="10" fill="#F1F3F7" stroke="#C3CAD8" stroke-width="1.4"/>' + text(X + 71 + (i % 5) * 76, 247 + Math.floor(i / 5) * 82, String(i + 1), { a: 'middle' }), KP({ on: 2, off: '3@back', wait: L(2, '@twenty') + i * 40 }));
    // the back of the sheet: each question has its answer
    for (var j = 0; j < 20; j++) s += part('<rect x="' + (X + 40 + (j % 5) * 76) + '" y="' + (208 + Math.floor(j / 5) * 82) + '" width="62" height="62" rx="10" fill="#E4EFE6" stroke="#A9C7B0" stroke-width="1.4"/>' + text(X + 71 + (j % 5) * 76, 247 + Math.floor(j / 5) * 82, (j + 1) + ' ' + 'BACABCBACCABABCACBBA'[j], { a: 'middle', s: 'font-weight:600' }), KP({ on: 3, off: '4@picture', wait: L(3, '@back') + 150 + j * 20 }));
    s += part(label(0, 608, 'Answers on the back', null, { left: X }), { on: 3, now: ['3@back'], wait: '@back' });
    s += part(label(0, 608, 'Known by heart', null, { left: X + 268 }), { on: 3, off: '6@twenty', now: ['3@heart'], wait: '@heart' });
    s += t.road(X + W / 2, 314, .96, 'left', { on: 4, now: ['4@crossing'], wait: '@picture' });
    s += part(label(0, 458, 'From the left', null, { left: X + 82 }), { on: 4, now: ['4@left'], wait: '@left' });
    s += t.row(X, 526, W, 'Who goes first?', 'I go first', { on: 5, now: ['5@first'], wait: '@said' });
    s += part(k.bubble(363, 172, 'I go first'), KP({ on: 5, off: 6, wait: '@said' }));
    s += t.big(X + W, 620, '20 of 20', { on: 6, wait: '@twenty' }, 'end');
    return { s: s };
  };

  S[5] = function () {
    var s = '', A = 812, C = 1066;
    s += t.room('school', { on: 0 }, ['1@she', '3@zoe']);
    s += t.road(A, 206, .76, 'left', { on: 0 }) + part(text(A, 322, 'Her sheet', { a: 'middle', s: t.bold }), KP({ on: 0 })) + part(text(A, 354, 'I go first', { a: 'middle' }), KP({ on: 0 }));
    s += t.road(C, 206, .76, 'right', { on: 2, now: ['2@picture', '2@right'], wait: '@picture' }) + part(text(C, 322, 'Practice test', { a: 'middle', s: t.bold }), KP({ on: 2, wait: '@picture' }));
    s += part(text(C, 354, 'I go first', { a: 'middle' }), KP({ on: 3, wait: '@first' })) + part(k.cross(C + 74, 346), KP({ on: 4, wait: '@wrong' }));
    s += part(label(C - 26, 402, 'The other car goes first'), { on: 4, now: ['4@right'], wait: '@car' }) + t.note(698, 409, 'Rule on a crossing', { on: 4, wait: '@car' }) + t.note(698, 435, 'with no signs', { on: 4, wait: '@car' });
    s += t.paper(698, 462, 212, 122, 'Score', '#5E9698', { on: 5, now: ['5@score'], wait: '@score' }) + t.big(724, 564, '13 of 20', { on: 5, wait: '@thirteen' });
    s += t.card(928, 476, 256, ['Knows the answers', 'Not the rules'], { on: 6, now: ['6@rules'], wait: '@answers' }, RED) + t.note(698, 616, 'Example score', { on: 5, wait: '@thirteen' });
    return { s: s };
  };

  // step 6: three sets, and the thing of the driving test for each one
  S[6] = function () {
    var s = '', xs = [85, 465, 845], W = 339, c = [OLIVE, TEAL, NAVY], nm = ['exercise sheet', 'practice test', 'real test'], set = ['Repair set', 'Choice set', 'Holdout'];
    var ob = [[4, '@exercise'], [6, '@practice'], [8, '@real']], st = [[4, '@repair'], [6, '@choice'], [8, '@holdout']];
    var row = [['Read each wrong answer', [5, '@read'], 'Change the bot', [5, '@change']], ['See only the score', [7, '@score'], 'Choose a version', [7, '@choose']], ['Keep it closed', [8, '@hold'], 'Open it at the end', [8, '@end']]];
    // 1 to 3: what a test case is
    s += part(text(290, 446, 'The bot knows these 20 questions', { a: 'middle' }), KP({ on: 1, off: 4, wait: '@knows' }));
    s += t.paper(560, 178, 560, 208, 'One test case', NAVY, { on: 2, off: 4, now: ['2@test', '2@case'], wait: '@test' }) + t.row(560, 284, 560, 'Question', 'When does the lab start?', { on: 2, off: 4, now: ['2@question'], wait: '@question' }) + t.row(560, 342, 560, 'Right answer', '2 pm', { on: 2, off: 4, now: ['2@answer'], wait: '@answer' });
    s += part(label(840, 446, 'Three sets of test cases'), { on: 3, off: 4, now: ['3@three'], wait: '@three' });
    xs.forEach(function (x, i) {
      var m = x + W / 2, r = row[i];
      s += part(text(m, 302, 'Like the ' + nm[i], { a: 'middle' }), KP({ on: ob[i][0], wait: ob[i][1] }));
      s += t.paper(x, 322, W, 196, set[i], c[i], { on: st[i][0], now: [st[i].join('')], wait: st[i][1] });
      [0, 2].forEach(function (q) { s += t.row(x, 428 + q * 26, W, r[q], '', { on: r[q + 1][0], now: [r[q + 1].join('')], wait: r[q + 1][1] }); });
    });
    s += part(label(840, 508, 'Each case is in one set only'), { on: 3, off: 4, now: ['3@one'], wait: '@each' });
    // the wall of the opening goes into the first box of glass. The two other boxes get twenty new blocks each
    var v = k.studio, d = k.d3, W0 = { x: 290, y: 272, rx: -10, ry: -18, s: 1.08 }, PO = xs.map(function (x) { return { x: x + W / 2, y: 196, rx: -10, ry: -15, s: .64 }; }), GR = ['a', 'b', 'c'].map(function (q, i) { return d.grid('w6' + q, 20, 5, 43, 50, [], { kinds: [i ? 'off' : 'ok'], off: i === 1 ? 'sky' : 'violet', d: 22 }); }), BT = [4, 6, 8];
    var glass = function (i) { return v.glass('w6g' + i, 280, 230, '', { d: 62, r: 26, e: 8, step: 5 }); }, inn = function (P) { return Object.assign(v.on(P, { x: 0, y: 0, z: -14 }), { s: P.s * .95 }); }, gone = { x: 640, y: 200, o: 0 }, KEYP = v.on(PO[2], { x: 0, y: 0, z: 30 });
    s += v.scene(glass(0) + glass(1) + glass(2) + GR.map(function (g) { return g.html; }).join('') + '<div class="a" id="w6k" style="left:-27px;top:-27px">' + d.LOCK + '</div>', { on: 0 }, 'w6s', [2600, '50% 30%']);
    return { s: s, dy: 24, go: d.go(8, function (n) {
      GR[0].rest(n < 4 ? W0 : inn(PO[0]), function () { return 'ok'; }); GR[1].rest(inn(PO[1]), function () { return n < 6 ? 0 : 'off'; }); GR[2].rest(inn(PO[2]), function () { return n < 8 ? 0 : 'off'; });
      PO.forEach(function (P, i) { v.move('w6g' + i, false, [[0, n < BT[i] ? gone : P]]); }); v.move('w6k', false, [[0, n < 8 ? gone : KEYP]]);
    }, {
      4: function () { var a = L(4, '@repair', 300), P = PO[0]; v.move('w6g0', true, [[0, Object.assign({}, P, { ry: -48, z: -160, o: 0 })], [120, Object.assign({}, P, { ry: -48, z: -160, o: 0 }), v.OUT], [900, P]]); v.move('w6a', true, [[0, W0], [Math.max(200, a - 700), W0, v.IO], [Math.max(200, a - 700) + 620, Object.assign({}, inn(P), { y: P.y - 40, z: 190 }), v.IO], [Math.max(200, a - 700) + 1150, inn(P)]]); },
      6: function () { box(1); fill(1, L(6, '@choice', 500)); }, 8: function () { box(2); fill(2, L(8, '@holdout', 500)); var a = L(8, '@hold', 0), U = Object.assign({}, KEYP, { y: KEYP.y - 70, z: 160, o: 0 }); v.move('w6k', true, [[0, U], [a, U, v.IN], [a + 420, KEYP]]); }
    }) };
    function fill(i, a) { for (var q = 0; q < 20; q++) GR[i].drop(1, 19 - q, 'off', a + q * 24, 48); }
    function box(i) { var P = PO[i], F = Object.assign({}, P, { ry: -48, z: -160, o: 0 }); v.move('w6g' + i, true, [[0, F], [120, F, v.OUT], [900, P]]); }
  };

  // step 8: the case in its file, and what each part is for
  S[8] = function () {
    var s = '', X = 85, W = 690, R = 806, V = 378, i = 0, F = function (a, o) { i++; return w.src(X + 12, 190 + (i - 1) * 36, W - 24, i === 1 ? 20 : i === 2 ? 21 : ' ', a, o); }, q = C.s, p = C.p;
    s += w.issue(R, 112, V, 356, 'Wrong points', 8, { on: 0, off: '3@question', now: ['1@issue'] }, { repo: 'biology / study-bot' }) + w.comment(R + 16, 246, V - 32, 'student', [['My report is worth 85'], ['points, but I sent it on'], ['Sunday at 3 pm. How'], ['many points do I get?']], { on: 0, off: '3@question' });
    s += w.ide(X, 112, W, 396, 'testset.jsonl', { on: 0, now: ['2@file'] }, 'the repair set');
    s += F('{' + p('"id"') + ': ' + q('"tutor-email"') + ', ' + p('"question"') + ': ' + q('"Can I ...'), { on: 0 }) + F('{' + p('"id"') + ': ' + q('"late-sunday"') + ',', { on: 1, now: ['2@line'], wait: '@test' });
    s += [' ' + p('"question"') + ': ' + q('"My report is worth 85 points,'), q('   but I sent it on Sunday at 3 pm.'), q('   How many points do I get?"') + ','].map(function (a) { return F(a, { on: 3, now: ['3@question'], wait: '@question' }); }).join('');
    s += F(' ' + p('"type"') + ': ' + q('"answer"') + ',', { on: 4, now: ['4@type'], wait: '@type' }) + F(' ' + p('"must_include"') + ': [' + q('"65"') + '],', { on: 5, now: ['5@fact', '6@answer'], wait: '@fact' }) + F(' ' + p('"expected_sources"') + ':', { on: 7, now: ['7@source'], wait: '@source' }) + F('   [' + q('"course-page.md &gt; Reports"') + ']}', { on: 7, now: ['7@source'], wait: '@source' });
    [['Question', 'The words of the student', 3, '@question', '@words', BLUE], ['Type', 'The page has the answer', 4, '@type', '@page', TEAL], ['Fact', 'It must be in the answer', 5, '@fact', '@must', NAVY], ['Source', 'Where the rule is', 7, '@source', '@where', OLIVE]].forEach(function (a, j) { s += t.duo(R, 112 + j * 107, V, a[0], a[1], { on: a[2], now: [a[2] + a[3]], wait: a[3] }, a[5], { on: a[2], wait: a[4] }); });
    s += t.card(X, 530, 330, ['Both answers are right:', '“65” and “20 less, so 65”'], { on: 6, now: ['6@many'], wait: '@many' }, GREEN);
    s += t.card(X + 360, 530, 330, ['A script checks it', 'Is 65 in the answer?'], { on: 8, now: ['8@script'], wait: '@script' }, NAVY);
    return { s: s, dy: 6 };
  };

  // step 9: twin cases
  S[9] = function () {
    var s = '', X = 85, W = 1099, R = 640, F = 880;
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="338" rx="12"/><path class="rule" d="M' + X + ',170 H' + (X + W) + ' M' + X + ',310 H' + (X + W) + '"/>' + text(X + 28, 150, 'Two twin cases', B), KP({ on: 0, now: [] })) + part(text(R, 150, 'Right answer', B), KP({ on: 5, wait: '@right' })) + part(text(F, 150, 'The first bot says', B), KP({ on: 6, wait: '@first' }));
    s += t.card(X + 28, 190, 470, ['What is a twin?', 'One detail changes, the answer changes'], { on: 1, off: 3, now: ['1@twin', '2@detail'], wait: '@twin' });
    [['9:10', 3, '@nine'], ['9:20', 4, '@nine']].forEach(function (q, i) {
      var y = 228 + i * 140, on = q[1];
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 50) + '" width="' + (W - 20) + '" height="124" rx="10"/>' + text(X + 28, y, 'I arrive at the exam at'), KP({ on: on, now: i ? ['7@second'] : [], wait: i ? '@twin' : '@one' }));
      s += part(label(0, y - 8, q[0], null, { left: X + 292 }), { on: on, now: [on + '@nine'], wait: q[2] }) + part(text(X + 28, y + 44, 'Can I still start?'), KP({ on: on, wait: i ? '@question' : '@can' }));
      s += t.big(R, y + 24, i ? 'No' : 'Yes', { on: 5, wait: i ? '@no' : '@yes' }) + t.big(F, y + 24, 'No', { on: 6, wait: i ? L(6, '@both') : '@no' }) + t.badge(F + 88, y + 12, i, { on: 6, wait: i ? L(6, '@both') + 200 : L(6, '@no') + 200 });
    });
    s += part(text(F + 128, 248, 'Fault', w.BAD), KP({ on: 6, wait: '@both' })) + part(text(F + 128, 388, 'Looks right', w.G), KP({ on: 7, wait: '@right' }));
    s += t.duo(X, 482, 560, 'Course page', 'More than 15 minutes late: you cannot start', { on: 0, now: ['5@page'] }, TEAL) + t.duo(X + 590, 482, 509, 'Only the second question?', 'Then the fault stays hidden', { on: 7, now: ['7@fault'], wait: '@only' }, RED, { on: 7, wait: '@fault' });
    s += t.note(X, 616, 'Real run: qwen3.5:4b', { on: 6, wait: '@first' });
    return { s: s, dy: 6 };
  };

  // step 10: a question with no answer on the page
  S[10] = function () {
    var s = '', Y = 392, V = 792, q = C.s, p = C.p;
    s += w.phone(85, 106, 262, { on: 0 }, { name: 'Study bot' }) + w.chat(85, 106, 262, [{ me: 1, t: 'Can I write an email to the tutor?', o: { on: 1, now: ['2@asks'], wait: '@questions' } }, { hot: 1, t: 'Yes, you can contact the tutor during their office hours on Tuesdays ...', o: { on: 4, now: ['4@yes'], wait: '@first' } }]);
    s += t.paper(Y, 112, V, 188, 'Course page', TEAL, { on: 0, now: ['1@page'] }) + part('<rect class="hl" x="' + (Y + 12) + '" y="184" width="' + (V - 24) + '" height="92" rx="8"/>' + text(Y + 26, 220, 'Help: The tutor is in room 7 on Tuesday from 10 am to 12 noon.') + text(Y + 26, 258, '(no word about an email)', { c: 'k' }), KP({ on: 0, now: ['3@room'] }));
    s += part(label(0, 340, 'The bot invented this answer', null, { left: Y }), { on: 4, now: ['4@invented'], wait: '@invented' }) + w.note(Y + V, 347, 'Real run: qwen3.5:4b', { on: 4, wait: '@first' }, 'end');
    s += w.ide(Y, 384, 440, 196, 'testset.jsonl', { on: 5, now: ['5@type'], wait: '@so' }, 'one more case') + w.src(Y + 12, 462, 416, 18, p('"question"') + ': ' + q('"Can I write'), { on: 5, wait: '@so' }) + w.src(Y + 12, 500, 416, ' ', q('  an email to the tutor?"') + ',', { on: 5, wait: '@so' }) + w.src(Y + 12, 538, 416, ' ', p('"type"') + ': ' + q('"refuse"'), { on: 5, now: ['5@refuse'], wait: '@refuse' });
    s += t.card(Y + 466, 384, 326, ['The bot must say:', 'It is not on the page.'], { on: 5, now: ['5@say'], wait: '@must' }, GREEN) + t.card(Y + 466, 488, 326, ['A bot that always answers', 'A good score, and wrong'], { on: 6, now: ['6@score'], wait: '@always' }, C.BAD || '#C07F6E');
    return { s: s, dy: 6 };
  };

  // step 11: where cases come from: failures, real questions, drafts of a model
  S[11] = function () {
    var s = '', X = 85, W = 548, D = 690, V = 494;
    [['Real failures', 'Wrong points for a late report', 'github', 2, ['2@best', '2@issue'], '@failures', '@issue', 0], ['Real questions', 'where do i find the tutor', 'chat', 3, ['3@questions', '3@mistakes'], '@next', '@type', 0]].forEach(function (q, i) {
      var y = 112 + i * 150; s += part('<rect class="hl" x="' + (X - 7) + '" y="' + (y - 7) + '" width="' + (W + 14) + '" height="146" rx="14"/><rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="132" rx="10"/><path d="M' + X + ',' + (y + 10) + ' v112" stroke="' + [RED, NAVY][i] + '" stroke-width="4" stroke-linecap="round"/>' + text(X + 24, y + 42, (i + 1) + '  ' + q[0], B) + k.icon(q[2], X + W - 34, y + 34), KP({ on: i ? 3 : 0, now: q[4], wait: i ? q[5] : 0 }));
      s += part('<rect x="' + (X + 24) + '" y="' + (y + 66) + '" width="' + (k.tw(q[1]) + 32) + '" height="46" rx="14" fill="#DCE5F4"/>' + text(X + 40, y + 97, q[1]), KP({ on: i ? 3 : 1, wait: i ? q[6] : '@real' }));
    });
    s += part(label(0, 340, 'No names', null, { right: X + W - 20 }), { on: 3, now: ['3@private'], wait: '@private' });
    s += part('<rect class="hl" x="' + (D - 7) + '" y="105" width="' + (V + 14) + '" height="164" rx="14"/><rect class="sheet" x="' + D + '" y="112" width="' + V + '" height="150" rx="10"/><path d="M' + D + ',122 v130" stroke="#84749B" stroke-width="4" stroke-linecap="round"/>' + text(D + 24, 154, '3  Drafts of a model', B) + k.logo('qwen', D + 48, 212, 40) + text(D + 84, 220, 'Qwen'), KP({ on: 4, now: ['4@model', '8@model'], wait: '@model' })) + part(text(D + 200, 206, '9 drafts') + t.small(D + 200, 238, 'Real run: qwen3.5:4b'), KP({ on: 4, wait: '@draft' }));
    s += w.issue(D, 112, V, 356, 'Wrong points', 8, { on: 0, off: '4@model', now: ['2@failures', '2@issue'] }, { repo: 'biology / study-bot' }) + w.comment(D + 16, 246, V - 32, 'student', [['My report was 2 days late.'], ['The bot said', '45 points', 0, '#8E4636'], ['Right', '65 points', 0, '#4C7A57']], { on: 0, off: '4@model' });
    s += t.card(D, 290, V - 60, ['Why is my late report for Lab 3', 'still marked incomplete ...?'], { on: 6, now: ['6@asks'], wait: '@student' }, GREEN) + t.badge(D + V - 26, 336, 1, { on: 6, wait: '@keep' });
    s += t.card(D, 408, V - 60, ['im late for the lab and forgot', 'my microscope lol ...'], { on: 7, now: ['7@microscope'], wait: '@another' }, RED) + t.badge(D + V - 26, 454, 0, { on: 7, wait: '@nobody' });
    s += t.card(X, 408, 258, ['Question', 'The model drafts it'], { on: 8, now: ['8@question'], wait: '@model' }, BLUE) + t.card(X + 290, 408, 258, ['Right answer', 'You, from the page'], { on: 8, now: ['8@you'], wait: '@you' }, NAVY);
    s += part(label(640, 580, 'Both from one model: its mistake looks like the truth'), { on: 9, now: ['9@mistake'], wait: '@both' });
    return { s: s, dy: 14 };
  };
})();

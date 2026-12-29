/* Steps 2 to 8: the check in code, the farm, what each part means, the prompt of the judge, its two verdicts, the forty answers, the lazy judge */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4';

  // step 2: the check in code, its result, and what it cannot see
  S[2] = function () {
    k.dir = 'help-bot'; var s = '', X = 262, W = 922;
    s += w.who('Olivia', 158, 440, 1.6, { on: 0, now: ['1@olivia', '7@olivia'] });
    s += w.ide(X, 104, W, 150, 'test_help_bot.py', { on: 0, now: ['1@test', '2@line'] }) + ['reply = ' + C.f('ask') + '(' + C.s('"How much is the late fee?"') + ')', C.k('assert') + ' ' + C.s('"$30"') + ' ' + C.k('in') + ' reply'].map(function (q, i) { return w.src(X + 12, 184 + i * 40, W - 24, i + 1, q, { on: 1 + i, now: i ? ['2@code', '2@thirty'] : [], wait: [L(1, '@wrote'), L(2, '@line')][i] }); }).join('');
    s += w.term(X, 268, W, 126, 'Terminal: the last line of the output', { on: 3, now: [], wait: 0 }) + w.typ('ty2', X + 12, 334, W - 24, '$ uv run pytest test_help_bot.py', { on: 3, now: ['3@check'], wait: 0 }, 60, 40) + w.cmd(X + 12, 370, W - 24, '==================== 1 passed in 0.15s =====================', { on: 3, now: ['3@same'], wait: '@nothing' });
    s += part(k.paper(X, 410, 450, 222, 'Code can check the form', GREEN), KP({ on: 4, now: ['4@code'], wait: 0 })) + [['An amount', '@amount'], ['A date', '@date'], ['A link', '@link'], ['A length', '@length']].map(function (q, i) { var x = X + 30 + (i % 2) * 214, y = 504 + (i > 1 ? 60 : 0); return w.ok(x + 12, y, { on: 4, wait: q[1] }) + w.txt(x + 38, y + 8, q[0], { on: 4, now: ['4' + q[1]], wait: q[1] }); }).join('');
    s += part(k.paper(X + 472, 410, 450, 222, 'Somebody must read', NAVY), KP({ on: 5, now: ['5@fact', '6@read'], wait: 0 })) + w.txt(X + 498, 510, 'Is each fact on the help page?', { on: 5, wait: '@fact' }) + w.txt(X + 498, 554, '10 answers: Olivia reads them', { on: 7, now: ['7@ten'], wait: '@ten' }) + w.txt(X + 498, 598, 'Thousands: nobody can', { on: 7, now: ['7@thousands'], wait: '@thousands' }, w.BAD);
    return k.typed({ s: s }, 7);
  };

  // step 3: the farm, one time
  S[3] = function () {
    var s = '', M = t.M[0], J = t.J[0], bad = [1, 3, 8, 9, 11], she = ['2@helper', '3@her', '5@she', '6@she'];
    s += t.barn({ room: { on: 0 }, peter: { on: 0, now: ['1@peter', '3@he', '4@notebook'] }, table: { on: 0 }, helper: { on: 2, now: she, wait: '@helper' }, market: { on: 2, wait: '@crates' }, juice: { on: 2, wait: '@crates' } }, 10) + t.helperName({ on: 2, now: she, wait: '@helper' });
    s += t.near({ on: 0 }) + t.crates({ on: 0 }) + part(label(M, 573, 'Good apples'), { on: 2, off: 5, now: ['2@good'], wait: '@good' }) + part(label(J, 573, 'Bad apples'), { on: 2, off: 5, now: ['2@bad'], wait: '@bad' });
    // sentence 2: she puts good apples into one crate and bad ones into the other. They are gone when Peter gives her the twelve
    var two = [[0, 'M', 0, '@good', 0], [5, 'M', 1, '@good', 250], [1, 'J', 0, '@bad', 0], [3, 'J', 1, '@bad', 250]];
    two.forEach(function (q, n) { var z = t.spot(q[0], q[1], q[2]); s += part('<g id="s3z' + n + '">' + t.apple(q[0], z[0], z[1]) + '</g>', KP({ on: 2, off: 3, wait: L(2, q[3]) + q[4] })); });
    s += part(label((M + J) / 2, 170, 'Too many apples for one person'), { on: 1, off: 2, now: ['1@cannot'], wait: '@cannot' });
    t.order.forEach(function (i) { var q = t.row(i); s += part('<g id="s3a' + i + '">' + t.apple(i, q[0], q[1]) + t.tag(i, q[0], q[1]) + '</g>', KP({ on: 3, wait: L(3, '@twelve') + i * 70 })); });
    s += part(k.halo(1074, 158, 84, 40) + k.draw('CheckBook', 1074, 164, 1.8), { on: 4, off: '5@five', now: ['4@notebook'], wait: '@notebook' }) + part(label(1074, 230, 'His notebook'), { on: 4, off: '5@five', now: ['4@notebook'], wait: '@notebook' }) + t.book({ on: 5, now: [], wait: '@five' });
    s += part(bad.map(function (i) { return t.ring(i, NAVY); }).join(''), KP({ on: 5, off: 6, wait: '@bad' })) + part(label(J, 573, '5 of 6 found'), { on: 5, now: ['5@five'], wait: '@bad' }) + part(t.ring(6, BAD), KP({ on: 5, wait: '@market' })) + part(t.red(M, 573, 'One bad apple'), KP({ on: 5, wait: '@market' }));
    s += part(t.SMALL.map(function (i) { return t.ring(i, BAD); }).join(''), KP({ on: 6, wait: '@three' })) + part(t.red(J, 516, '3 good, but small'), KP({ on: 6, wait: '@three' }));
    var to = function (i) { var a = t.row(i), b = t.spot(i); return [b[0] - a[0], b[1] - a[1]]; }, all = function (f) { t.A.forEach(function (_, i) { f('s3a' + i, i); }); }, end = function () { all(function (id, i) { k.fly(id, false, [[0, to(i), 1]]); }); };
    return { s: s, go: { 2: function (mv) { two.forEach(function (q, n) { var a = L(2, q[3], 0) + q[4]; k.fly('s3z' + n, mv, [[0, [0, -130], 1], [a, [0, -130], 1, 'ease-in'], [a + 500, [0, 0], 1]]); }); }, 0: function () { all(function (id) { k.fly(id, false, [[0, [0, 0], 1]]); }); }, 5: function (mv) { all(function (id, i) { var d = to(i), a = 100 + i * 110; k.fly(id, mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 300, [d[0] * .5, Math.min(d[1] * .5, 20) - 24], 1, 'ease-in-out'], [a + 600, d, 1]]); }); }, 6: end } };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 92, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 5 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'On the farm', B) + text(C2, Y + 36, 'In your tests', B), KP({ on: 0 }));
    [['The apples', 'The answers of the bot', 'Thousands of them', 1, '@apples', '@answers', '@bot'], ['The new helper', 'The judge', 'A second model', 1, '@helper', '@judge', '@judge'], ['The notebook of Peter', 'Your labels', 'Grades that you gave yourself', 2, '@notebook', '@answers', '@label'], ['A bad apple at the market', 'A missed fault', 'The customer reads it', 3, '@bad', '@fault', '@see'], ['A good apple in the wrong crate', 'A false alarm', 'Somebody reads it for nothing', 4, '@good', '@false', '@alarm']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 28) + '" width="390" height="56" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 40) + '" width="520" height="80" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 26, r[2], { on: r[3], wait: L(r[3], r[6]) + 300 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: the prompt of the judge as a tray of glass, the judge, and its verdict
  S[5] = function () {
    var s = '', X = 96, W = 1088, Y = 320, TW = 680, P = { x: 446, y: 210, rx: -14, ry: -5 }, BL = [['r', 'Rule', 'slate', 2, '@rule'], ['s', 'Source', 'sand', 3, '@source'], ['q', 'Question', 'sky', 3, '@question'], ['a', 'Answer', 'blue', 3, '@answer']], pos = {}, J = { x: 900, y: 210, z: -10, rx: -14, ry: -5 }, V = { x: 1090, y: 214, z: 20, rx: -14, ry: -5 };
    BL.forEach(function (b, i) { pos[b[0]] = v.on(P, { x: -TW / 2 + 98 + i * 161, y: 0, z: -16 }); });
    s += w.txt(X, 120, 'The prompt of the judge', { on: 0, now: ['1@prompt'] }, B) + v.scene(v.shade('g5g', 1060, 60, .1) + v.glass('g5w', TW, 122, '', { d: 74, r: 24, e: 7 }) + BL.map(function (b) { return v.solid('g5e' + b[0], '?', 146, 92, 'white', { d: 44, fs: 30, r: 14 }) + v.solid('g5' + b[0], b[1], 146, 92, b[2], { d: 44, fs: 27, r: 14 }); }).join('') + v.solid('g5v', 'Fail', 124, 80, 'clay', { d: 34, fs: 29, r: 16 }) + v.solid('g5j', k.signed('judge', 'Judge', 30), 170, 128, 'violet', { d: 74, fs: 30, r: 22 }), { on: 0 }, 'g5', [2600, '50% 25%']);
    s += w.ide(X, Y, W, 218, 'judge.py: the real text, shortened', { on: 2, now: [], wait: 0 }) + [['Criterion: every fact in the ANSWER is stated in the CONTEXT.', 2, '@rule', ['2@rule', '4@rule']], [C.k('&lt;context&gt;') + ' The late fee is $30.', 3, '@source', ['3@source']], [C.k('&lt;question&gt;') + ' How much is the late fee?', 3, '@question', ['3@question']], [C.k('&lt;answer&gt;') + ' The late fee is $30, and it doubles after 60 days.', 3, '@answer', ['3@answer']]].map(function (q, i) { return w.src(X + 12, Y + 80 + i * 38, W - 24, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('') + part(label(0, Y + 80, 'Only one', null, { right: 1160 }), { on: 4, now: ['4@one'], wait: '@one' });
    s += t.duo(X, 545, 530, 'A reason, then pass or fail', 'One clear decision', { on: 5, now: ['5@reason', '5@pass'], wait: '@reason' }, GREEN, 0, { on: 5, wait: '@pass' }) + t.duo(X + 558, 545, 530, 'No grade from 1 to 5', 'What does a 3 mean?', { on: 6, now: ['6@grade', '6@three'], wait: '@grade' }, BAD, 0, { on: 6, wait: '@nobody' });
    var hop = function (q, a) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - 20, z: q.z + 40 }), v.IO], [a + 640, q]]; };
    return { s: s, go: t.act(6, [{ id: 'g5g', at: function () { return { x: 640, y: 296, z: -200 }; } }, { id: 'g5w', at: function () { return P; } }, { id: 'g5j', at: function () { return J; }, m: { 1: function () { return hop(J, L(1, '@model', 0)); }, 5: function () { return hop(J, L(5, '@judge', 0)); } } }, { id: 'g5v', at: function (n) { return n > 4 && V; }, m: { 5: function () { var a = L(5, '@pass', 0), I = mix(J, { y: J.y + 10, z: -30 }); return [[0, mix(I, { o: 0 })], [a, mix(I, { o: 0 })], [a + 60, I, v.OUT], [a + 800, V]]; } } }].concat(BL.map(function (b, i) { return { id: 'g5e' + b[0], at: function (n) { return n > 0 && n < b[3] && pos[b[0]]; }, m: { 1: function () { return v.drop(pos[b[0]], L(1, '@four', 0) + i * 200, 520, 30); } } }; }), BL.map(function (b) { var m = {}; m[b[3]] = function () { return v.drop(pos[b[0]], L(b[3], b[4], 0), 640, 150); }; if (b[0] === 'r') m[4] = function () { return hop(pos.r, L(4, '@rule', 0)); }; return { id: 'g5' + b[0], at: function (n) { return n >= b[3] && pos[b[0]]; }, m: m }; }))) };
  };

  // step 6: the two verdicts in the terminal
  S[6] = function () {
    k.dir = 'help-bot'; var s = '', X = 262, W = 922, ln = function (y, q, o, bad) { return w.cmd(X + 12, y, W - 24, nb(q), o, bad); };
    s += w.who('Olivia', 158, 440, 1.6, { on: 0, now: ['1@olivia'] });
    s += w.term(X, 104, W, 344, 'Terminal: the judge', { on: 0, now: ['1@judge'] }) + w.typ('ty6', X + 12, 170, W - 24, '$ uv run python evals/judge.py', { on: 1, now: ['1@judge'], wait: 0 }, L(1, '@gives'), 42) + ln(206, 'judge: ollama qwen3.5:9b', { on: 1, wait: '@same' });
    // real run, 28 December 2026: one line for each answer, broken here into rows
    s += w.cmd(X + 72, 252, W - 84, '| The late fee is $30 [1].', { on: 2, now: [], wait: '@first' }) + ln(252, 'PASS', { on: 2, wait: '@passes' }) + ln(286, '     | All facts in the answer are supported by the context. …', { on: 2, now: ['2@passes'], wait: '@passes' });
    s += w.cmd(X + 72, 334, W - 84, '| The late fee is $30, and it doubles after 60 days [1].', { on: 3, now: ['3@sixty'], wait: '@second' }) + w.cmd(X + 12, 334, W - 24, '<tspan fill="#FFA39A">FAIL</tspan>', { on: 4, wait: '@fail' }) + ln(368, '     | … does not provide any information about the fee doubling', { on: 4, now: ['4@reason'], wait: '@reason' }, 1) + ln(402, '     | or a 60-day timeline. This is an unsupported fact.', { on: 4, now: ['4@invented'], wait: '@reason' }, 1);
    s += w.note(X, 474, 'Real run. The reasons are shortened', { on: 2, wait: '@first' });
    s += t.duo(X, 498, 446, 'Answer 1', 'The late fee is $30.', { on: 1, off: 5, now: ['1@two', '2@first'], wait: '@two' }, EDGE) + t.duo(X + 476, 498, 446, 'Answer 2', 'And it doubles after 60 days.', { on: 1, off: 5, now: ['1@two', '3@second'], wait: L(1, '@two') + 300 }, EDGE);
    s += t.duo(X, 498, 446, 'Code: green', 'It finds the $30', { on: 5, now: ['5@code'], wait: '@code' }, EDGE) + t.duo(X + 476, 498, 446, 'The judge: fail', 'It reads both texts', { on: 5, now: ['5@judge'], wait: '@judge' }, GREEN) + w.txt(X, 630, 'How often is the judge wrong?', { on: 6, now: ['6@wrong'], wait: '@often' }, B);
    return k.typed({ s: s, dy: 4 }, 6);
  };

  // step 7: forty answers in two trays of glass. Mint: the judge is right. Clay: the judge is wrong
  S[7] = function () {
    var s = '', TW = 500, P = [{ x: 350, y: 268, rx: -16, ry: -5 }, { x: 930, y: 268, rx: -16, ry: -5 }], html = '', list = [], WR = [[6, 13], [2, 8, 11, 17]], tile = function (id, kind) { return v.solid(id, '', 38, 46, kind, { d: 34, r: 9 }); };
    s += [['20 with a fault', '@fault'], ['20 good', '@good']].map(function (q, i) { return w.txt([350, 930][i], 156, q[0], { on: 2, now: ['2' + q[1]], wait: q[1] }, { a: 'middle', s: w.bold }); }).join('');
    P.forEach(function (T, j) {
      html += v.shade('g7s' + j, 520, 60, .1) + v.glass('g7w' + j, TW, 142, '', { d: 74, r: 24, e: 7 }); list.push({ id: 'g7s' + j, at: function () { return { x: T.x, y: 368, z: -200 }; } }, { id: 'g7w' + j, at: function () { return T; } });
      for (var i = 0; i < 20; i++) (function (i) {
        var q = v.on(T, { x: -TW / 2 + 45 + (i % 10) * 45.5, y: i < 10 ? -29 : 29, z: -16 }), id = 'g7' + 'ab'[j] + i, wrong = WR[j].indexOf(i), n1 = 4 + j, a = function () { return L(n1, j ? '@sixteen' : '@eighteen', -200) + (i % 10) * 60 + (i > 9 ? 90 : 0); }, b = function () { return L(n1, j ? '@four' : '@two', -100) + wrong * 180; }, F = { x: T.x + (wrong - (WR[j].length - 1) / 2) * 76, y: 424, z: 40, rx: -14, rz: 0 }, m = {};
        html += tile(id, j ? 'sky' : 'sand') + tile(id + 'r', wrong < 0 ? 'mint' : 'clay');
        m[2] = function () { return v.drop(q, L(2, j ? '@good' : '@fault', 0) + (i % 10) * 40 + (i > 9 ? 160 : 0), 520, 110); }; m[n1] = function () { return t.goes(q, wrong < 0 ? a() : b()); };
        list.push({ id: id, at: function (n) { return n > 1 && n < n1 && q; }, m: m }); var r = {}; r[n1] = function () { var c = wrong < 0 ? a() : b(); return t.comes(q, c, wrong < 0 ? [[c + 260, mix(q, { z: q.z + 22 }), v.IO], [c + 560, q]] : [[c + 420, mix(q, { z: q.z + 90, y: q.y + 20 }), 'ease-in'], [c + 860, F, v.OUT], [c + 960, mix(F, { y: F.y - 8 }), v.IN], [c + 1060, F]]); };
        list.push({ id: id + 'r', at: function (n) { return n >= n1 && (wrong < 0 ? q : F); }, m: r });
      })(i);
    });
    s += v.scene(html, { on: 0 }, 'g7', [2600, '50% 30%']);
    s += t.duo(330, 484, 620, 'Peter tested his helper', 'You test the judge in the same way', { on: 1, off: 2, now: ['1@judge', '1@helper'], wait: '@find' }, EDGE, 0, { on: 1, off: 2, wait: '@judge' }) + part(label(640, 430, '40 answers, graded by hand'), { on: 2, off: 4, now: ['2@forty', '2@hand'], wait: '@forty' });
    s += t.duo(96, 484, 508, '18 of 20 faults found', 'Two bad answers went through', { on: 4, now: ['4@eighteen', '6@two'], wait: '@eighteen' }, GREEN, 0, { on: 4, wait: '@two' }) + t.duo(676, 484, 508, '16 of 20 good answers passed', 'Four false alarms', { on: 5, now: ['5@sixteen', '6@two'], wait: '@sixteen' }, BAD, 0, { on: 5, wait: '@four' });
    s += t.duo(330, 484, 620, 'The judge now: a small model', 'qwen3.5:4b, with the same clear rule', { on: 3, off: 4, now: ['3@small'], wait: '@small' }, EDGE) + w.note(96, 612, 'Real run: qwen3.5:4b with one clear rule', { on: 4, wait: '@eighteen' });
    return { s: s, go: t.act(6, list) };
  };

  // step 8: a judge that lets all pass
  S[8] = function () {
    var s = '', X = 96, i, bad = [17, 34, 58, 71, 96], cell = function (i, f, e) { return '<rect x="' + (X + 28 + (i % 20) * 31) + '" y="' + (176 + Math.floor(i / 20) * 40) + '" width="25" height="32" rx="6" fill="' + f + '" stroke="' + e + '" stroke-width="1.4"/>'; }, g = '', b = '';
    for (i = 0; i < 100; i++) if (bad.indexOf(i) < 0) g += cell(i, '#DCEBDD', '#9DBB9F'); else b += cell(i, '#E6B3A4', '#A8604F');
    s += part(k.paper(X, 104, 676, 286, '100 answers', NAVY), KP({ on: 0, now: [] })) + part(g, KP({ on: 1, now: [], wait: '@share' })) + part(b, KP({ on: 2, wait: '@five' })) + part(label(0, 128, '5 with a fault', null, { right: X + 652 }), { on: 2, now: ['2@fault', '5@faults'], wait: '@five' });
    s += t.duo(800, 104, 384, 'A lazy judge', 'It reads nothing', { on: 3, now: ['3@lazy'], wait: '@lazy' }, EDGE, 0, { on: 3, wait: '@read' }) + w.term(800, 224, 384, 166, 'Its verdicts', { on: 3, now: ['3@pass'], wait: '@each' }) + ['pass  pass  pass', 'pass  pass  …'].map(function (q, i) { return w.cmd(812, 298 + i * 40, 360, nb(q), { on: 3, wait: L(3, '@pass') + i * 250 }); }).join('');
    s += [['One number', 'You agree', '95 of 100', 1, '@share', '@ninety', w.G, ['1@agree', '4@ninety'], 4], ['Two numbers', 'Faults found', '0 of 5', 5, '@found', '@none', w.BAD, ['5@none', '6@fault'], 5], ['', 'Good answers passed', '95 of 95', 6, '@good', '@good', w.G, ['6@good'], 6]].map(function (r, i) { var y = 414 + i * 70; return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 4) + '" width="1100" height="68" rx="12"/><rect class="sheet" x="' + X + '" y="' + y + '" width="1088" height="60" rx="12"/>' + text(X + 28, y + 38, r[0], { c: 'k' }) + text(X + 300, y + 38, r[1], B), KP({ on: r[3], now: r[7], wait: r[4] })) + w.txt(X + 1060, y + 38, r[2], { on: r[8], wait: r[5] }, { a: 'end', s: r[6].s }); }).join('') + w.txt(X + 1060, 452, '? of 100', { on: 1, off: '4@ninety', wait: '@share' }, { a: 'end', s: w.bold });
    return { s: s };
  };
})();

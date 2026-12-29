/* Steps 2 to 9: five scripts, the inspection of a car (one time), the parts, the cases, the runner, the adapter, the trials.
   The cases, names and results are real runs of labs/evals with qwen3.5:4b. */
(function () {
  var k = KIT, S = k.S, t = k.o7, h = k.h, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; }, AT = function (p) { return function () { return [[0, p]]; }; };
  var tag = function (x, y, s, o) { return part(label(x, y, s), o); }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x }), o); };

  // step 2: the issue, and five scripts: one ran
  S[2] = function () {
    var s = '', X = 96, W = 660;
    s += w.issue(X, 106, W, 168, 'No next step after a bounced payment', 64, { on: 3, now: ['3@issue'], wait: '@support' }, { repo: 'bill-app / help-bot', by: 'support' }) + w.comment(X, 106, W, 'Daniel', [['Shorter answers', 'merged', { on: 0, off: '3@support', now: ['1@change'] }, '#8250DF']], { on: 0, off: '3@support' });
    s += [['doc', 'Help pages', X, '@help'], ['model', 'AI model', X + 230, '@model'], ['chat', 'Answer', X + 460, '@answer']].map(function (q, i) { return part('<rect class="hl" x="' + (q[2] - 6) + '" y="210" width="212" height="72" rx="16"/><rect class="sheet" x="' + q[2] + '" y="216" width="200" height="60" rx="12"/>' + (i === 1 ? k.known('llm', q[2] + 32, 246, 34) : k.icon(q[0], q[2] + 32, 246)) + text(q[2] + 60, 254, q[1], B), KP({ on: 2, off: '3@support', now: ['2' + q[3]], wait: q[3] })) + (i ? w.ar('M' + (q[2] - 28) + ',246 H' + (q[2] - 16), [q[2] - 6, 246], { on: 2, off: '3@support', wait: q[3] }) : ''); }).join('');
    s += w.win(X, 306, W, 296, 'Five scripts', 'test', { on: 4, now: ['4@five', '7@five'], wait: '@five' });
    [['check_source.py', 'ok', '@one'], ['check_facts.py', 'did not run', '@five'], ['check_length.py', 'did not run', '@five'], ['check_card.py', 'did not run', '@five'], ['check_refusal.py', 'did not run', '@five']].forEach(function (q, i) { var y = 388 + i * 44; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 28) + '" width="' + (W - 24) + '" height="42" rx="9"/>' + k.mono(X + 30, y, q[0]), KP({ on: 4, now: i === 0 ? ['4@one', '5@script'] : i === 1 ? ['6@facts'] : [], wait: L(4, '@five', 0) + 200 + i * 130 })) + w.txt(X + W - 30, y, q[1], { on: 4, now: [], wait: L(4, q[2], 0) + (i ? 200 + i * 130 : 0) }, { a: 'end', s: i ? 'fill:#59636E' : GD.s }); });
    s += w.who('Daniel', 976, 300, 2.1, { on: 0, now: [1, '7@person'] }) + w.card(790, 388, 394, ['Is there a source?', 'Yes, so it is green'], { on: 5, now: ['5@source'], wait: '@source' }, GREEN) + w.card(790, 500, 394, ['Is the right fact there?', 'Nobody asked'], { on: 6, now: ['6@fault'], wait: '@facts' }, RED);
    return { s: s };
  };

  // the garage: the car, the inspector and his list. r: 1 ok, 2 a small fault, 0 bad
  var garage = function (o) {
    var g = { x: 350, y: 396, f: 1.25 }, I = { top: '#6E86AB', topD: '#566E93', hair: '#33302F', cut: 'short', flip: 1 }, c = h.at(g, -16, 14), p = h.at(g, 62, 14), d = h.at(g, 38, -68), car = function (f, q, id) { return part((id ? '<g id="' + id + '">' : '') + k.halo(c[0], c[1] + 8, 84, 40) + draw('Car', c[0], c[1], g.f * 1.5, f) + (id ? '</g>' : ''), KP(q)); };
    return part(k.under(g.x, g.y, 124, 76, g.f) + draw('Workshop', g.x, g.y, g.f), KP({ on: 0 })) + o.cars.map(function (q) { return car(q[0], q[1], q[2]); }).join('') + k.solid(draw('Inspector', p[0], p[1], g.f * 1.1, I), { on: 0, now: o.who }, k.halo(p[0], p[1], 34, 15)) + h.tag('Inspector', 516, 606, { on: 0, now: o.who }, [p[0], p[1] + 5])
      // the driver stands in front of the car; o.paper: the sheet goes from the inspector to the driver
      + k.solid(draw('Figure', d[0], d[1], g.f * 1.1, { who: 'cu7', pose: o.paper ? 'type' : 'stand' }), o.driver, k.halo(d[0], d[1], 34, 15)) + h.tag('Driver', 300, 606, o.driver, [d[0], d[1] + 5])
      + (o.paper ? part('<g id="paper7">' + k.page(d[0] + 22, d[1] - 62, .62) + '</g>', KP(o.paper)) : '');
  }, OUT = [-52, -30], PX = 720, PW = 464, yy = function (i) { return 206 + i * 48; };

  // step 3: one visit, the full list
  S[3] = function () {
    var s = garage({ cars: [[{ c: 'blue' }, { on: 0, now: ['1@car', '3@car'] }]], who: ['2@inspector', '3@inspector'], driver: { on: 6, now: ['6@driver'], wait: '@driver' }, paper: { on: 6, now: ['6@paper'], wait: '@gets' } });
    s += h.paper(PX, 112, PW, 330, 'The list', '#5E9698', { on: 2, now: ['2@list', '4@list'], wait: '@list' });
    [['Lights', 2, '@lights'], ['Tires', 2, '@tires'], ['Brakes', 2, '@brakes'], ['Mirrors', 2, '@many'], ['Horn', 2, '@points']].forEach(function (q, i) { var o = { on: q[1], now: ['2' + q[2]].concat(i ? [] : ['5@lamp']), wait: q[2] }; s += h.row(PX, yy(i), PW, q[0], i ? '' : 'small', o).replace('>small<', '><') + (i ? h.ok(PX + PW - 44, yy(i) - 8, { on: 4, wait: L(4, '@covers', 0) + i * 260 }) : h.no(PX + PW - 44, yy(i) - 8, { on: 4, wait: L(4, '@covers', 0) - 260 })); });
    s += h.tag('Evening: 1 car waits', 206, 560, { on: 3, off: 4, now: ['3@late'], wait: '@late' });
    s += h.tag('1 small lamp', PX + PW / 2, 492, { on: 5, now: ['5@small'], wait: '@small' }) + w.card(PX, 530, PW, ['The car can go', 'One paper, all results'], { on: 5, now: ['6@paper', '6@result'], wait: '@pass' }, GREEN);
    return { s: s, go: { 6: function (mv) { var a = L(6, '@paper', -150), f = [62, -46]; k.fly('paper7', mv, [[0, f, 1], [a, f, 1, 'ease-in-out'], [a + 800, [0, 0], 1]]); } } };
  };

  // step 4: bad brakes stop the car
  S[4] = function () {
    var s = garage({ cars: [[{ c: 'sage', wheel: 0 }, { on: 1, off: '4@brakes', now: ['1@car', '2@car'], wait: 0 }, 'car4a'], [{ c: 'sage' }, { on: 4, now: ['4@car'], wait: '@comes' }, 'car4b']], who: ['3@inspector', '5@inspector'], driver: { on: 3, now: ['3@driver', '4@driver'], wait: '@driver' } });
    s += h.paper(PX, 112, PW, 330, 'The list', '#5E9698', { on: 0, now: ['5@first'] });
    ['Lights', 'Tires', 'Brakes', 'Mirrors', 'Horn'].forEach(function (q, i) { var x = PX + PW - 44, y = yy(i) - 8; s += h.row(PX, yy(i), PW, q, '', { on: 0, now: i === 2 ? ['1@brakes', '2@brakes'] : [] }) + (i === 2 ? h.no : h.ok)(x, y, { on: 1, off: 4, wait: i === 2 ? '@brakes' : L(1, '@rest', 0) + i * 120 }) + h.ok(x, y, { on: 5, wait: L(5, '@starts', 0) + 200 + i * 420 }); });
    s += h.tag('Stays off the road', PX + PW / 2, 492, { on: 2, off: 4, now: ['2@road'], wait: '@road' }) + w.card(PX, 530, PW, ['The rule stays the same', 'For each driver'], { on: 3, now: ['3@rule'], wait: '@rule' }) + h.tag('The full list again', PX + PW / 2, 492, { on: 5, now: ['5@again'], wait: '@again' }) + h.tag('Brakes repaired', PX + PW / 2, 492, { on: 4, off: 5, now: ['4@comes'], wait: '@comes' });
    // another car comes in; it goes out for the repair, the place is empty for a moment, and it comes back
    return { s: s, go: { 1: function (mv) { var a = L(1, '@next', 0); k.fly('car4a', mv, [[0, OUT, 0], [a, OUT, 0, 'ease-out'], [a + 900, [0, 0], 1]]); }, 4: function (mv) { var b = L(4, '@comes', -100); k.fly('car4a', mv, [[0, [0, 0], 1], [150, [0, 0], 1, 'ease-in'], [900, OUT, 0]]); k.fly('car4b', mv, [[0, OUT, 0], [b, OUT, 0, 'ease-out'], [b + 900, [0, 0], 1]]); } } };
  };

  // step 5: the parts
  S[5] = function () { return { s: t.pairs([['The car', 'Your bot', 'after each change', 1, '@inspection', '@bot', '#D8E3F5'], ['The points of the list', 'Cases', 'fixed questions with their facts', 2, '@points', '@cases', '#F0E6D6'], ['A few small faults', 'Gate', 'enough cases must pass', 3, '@rule', '@gate', '#E7E0F1'], ['The brakes', 'Must-pass cases', 'one fail stops the change', 4, '@brakes', '@must', '#F4E2DD'], ['The new visit', 'New run', 'all cases, after each repair', 5, '@visit', '@run', '#DDEBDD']], 'The inspection', 'The eval suite') }; };

  // step 6: the test set is a tray of glass with 21 blocks; one comes out
  S[6] = function () {
    k.dir = 'help-bot'; var s = '', tr = {}, G = { x: 344, y: 362, z: 0, rx: -14, ry: 16 }, n = 21, pos = function (i, m) { return v.on(G, A({ x: -168 + i % 7 * 56, y: -92 + Math.floor(i / 7) * 76, z: -14 }, m)); }, X = 660, W = 524, ONE = 8, NO = [18, 19, 20], i;
    s += v.scene(v.shade('t6s', 520, 46, .15) + Array.apply(null, Array(n)).map(function (_, j) { return v.solid('t6c' + j, '', 44, 58, NO.indexOf(j) >= 0 ? 'violet' : 'slate', { d: 40, r: 10 }); }).join('') + v.glass('t6g', 470, 312, '', { d: 84, r: 30, e: 8 }), { on: 0 }, 't6', [2600, '30% 42%']);
    s += w.ide(X, 106, W, 274, 'testset.jsonl', { on: 2, now: ['2@case'], wait: 0 }, 'one of 21 cases');
    [['"question":', 2, '@question', []], ['  ' + C.s('"My payment bounced.'), 2, '@question', ['2@question']], ['   ' + C.s('Will you try it again?"'), 2, '@question', []], ['"must_include": [' + C.s('"new payment"') + ']', 2, '@fact', ['2@fact', '3@words']], ['"expected_sources":', 2, '@page', ['2@page']], ['  [' + C.s('"failed-payments.md"') + ']', 2, '@page', []]].forEach(function (q, j) { s += w.src(X + 12, 176 + j * 36, W - 24, j + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); });
    s += w.term(X, 392, W, 196, 'Look for wrong cases', { on: 5, now: ['5@script'], wait: '@small' }) + ['$ uv run python \\', '    evals/lint_testset.py'].map(function (q, n) { return w.cmd(X + 12, 458 + n * 34, W - 24, q, { on: 5, wait: L(5, '@small') + n * 120 }); }).join('') + w.cmd(X + 12, 526, W - 24, "21 cases: {'answer': 18, 'refuse': 3}", { on: 5, now: [], wait: '@fact' }) + w.cmd(X + 12, 562, W - 24, 'No problems found.', { on: 5, now: ['6@case'], wait: '@help' });
    s += tag(344, 596, '21 cases', { on: 1, now: ['1@twenty'], wait: '@twenty' }) + tagL(96, 128, '18 need an answer', { on: 4, now: ['4@eighteen'], wait: '@eighteen' }) + tagL(356, 128, '3: “I do not know”', { on: 4, now: ['4@three'], wait: '@three' }) + tag(922, 618, 'First the list, then the bot', { on: 6, now: ['6@fault'], wait: '@look' });
    tr.t6g = { 0: AT(G) }; tr.t6s = { 0: AT({ x: 350, y: 548, z: -90 }) };
    for (i = 0; i < n; i++) (function (j) { tr['t6c' + j] = { 0: H0, 1: function () { return v.drop(pos(j), L(1, '@file', 0) + j * 60, 520, 190); } }; if (NO.indexOf(j) >= 0) tr['t6c' + j][4] = function () { return HOP(pos(j), L(4, '@three', 0) + (j - 18) * 140); }; })(i);
    var out = v.on(G, { x: 278, y: -70, z: 30 }); tr['t6c' + ONE][2] = function () { var a = L(2, '@case', 0), p = pos(ONE); return [[0, p], [a, p, v.IO], [a + 620, out]]; }; tr['t6c' + ONE][4] = function () { return [[0, out], [100, out, v.IO], [700, pos(ONE)]]; };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 7: a case goes to the bot, four checks look at the answer
  S[7] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -10 }, Q0 = A({ x: 206, y: 292, z: 0 }, T), AN = A({ x: 716, y: 292, z: 0 }, T), CK = [['Source', '@source'], ['Facts', '@facts'], ['Length', '@length'], ['Card number', '@card']], cp = function (i, m) { return A(A({ x: 1050, y: 212 + i * 58, z: 0 }, T), m); };
    s += w.chip(96, 128, 500, '$ uv run python evals/run_evals.py', { on: 0, now: ['1@command', '1@runner'] });
    s += v.scene(v.shade('r7s', 980, 46, .13) + v.solid('r7q', 'Will you try it again?', 236, 92, 'slate', { d: 52, fs: 22, r: 16, sub: 'one case' }) + v.solid('r7a', 'No, we do not retry it.', 252, 92, 'sky', { d: 52, fs: 22, r: 16, sub: 'the answer' }) + CK.map(function (q, i) { return v.solid('r7c' + i, q[0], 224, 46, 'mint', { d: 44, fs: 23, r: 12 }); }).join('') + v.solid('r7x', 'Facts', 224, 46, 'clay', { d: 44, fs: 23, r: 12 }), { on: 0 }, 'r7', [2600, '50% 40%']);
    s += k.llm(466, 286, .98, 'b7', { on: 0, now: ['2@bot'] }, 'Help bot') + w.ar('M338,292 H372', [384, 292], { on: 2, wait: '@sends' }) + w.ar('M548,292 H570', [582, 292], { on: 3, wait: 0 }) + w.ar('M858,292 H908', [920, 292], { on: 3, wait: '@check' });
    s += w.term(96, 452, 1088, 156, 'Scorecard', { on: 5, now: ['5@scorecard'], wait: '@prints' }) + [['PASS  autopay-when       1/1', 0], ['FAIL  bounced-retry      0/1  includes_facts: missing [' + "'new payment'" + ']', 1]].map(function (q, i) { return w.cmd(108, 524 + i * 44, 1064, q[0], { on: 5, now: i ? ['5@result'] : [], wait: L(5, '@scorecard', 0) + i * 380 }, q[1]); }).join('');
    // the fifth script of step 2 belongs to the three cases with no answer
    s += w.card(96, 500, 560, ['And the fifth script, the refusal?', 'It checks the 3 cases with “I do not know”'], { on: 3, off: 5, now: [], wait: L(3, '@card', 0) + 500 });
    s += tagR(1184, 446, '1 failed check: the case fails', { on: 4, off: 5, now: ['4@fails'], wait: '@fails' });
    tr.r7s = { 0: AT({ x: 640, y: 420, z: -90 }) }; tr.r7q = { 0: H0, 2: function () { return v.slide(Q0, L(2, '@case', 0), 700, -240); } }; tr.r7a = { 0: H0, 3: function () { return v.slide(AN, 0, 700, -200); } };
    CK.forEach(function (q, i) { tr['r7c' + i] = { 0: H0, 3: function () { return v.slide(cp(i), L(3, q[1], 0), 620, 240); } }; }); tr.r7x = { 0: H0 };
    var end = function () { v.move('r7c1', false, H0()); v.move('r7x', false, [[0, cp(1, { x: 1032, z: 40 })]]); };
    return { s: s, go: D.play(tr, 5, { 4: function (mv) { if (!mv) return end(); var a = L(4, '@failed', 0); D.swap('r7c1', 'r7x', cp(1), a, [[a + 700, cp(1, { x: 1032, z: 40 })]]); }, 5: end }) };
  };

  // step 8: the adapter stands between the checks and the bot
  S[8] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -10 }, CK = ['Source', 'Facts', 'Length', 'Card number'], cp = function (i) { return A({ x: 214, y: 162 + i * 66, z: 0 }, T); }, AD = A({ x: 610, y: 261, z: 10 }, T), OLD = A({ x: 1024, y: 261, z: 0 }, T), NEW = A(OLD, { y: 440 });
    s += v.scene(v.shade('a8s', 1000, 46, .13) + CK.map(function (q, i) { return v.solid('a8c' + i, q, 216, 48, 'mint', { d: 46, fs: 23, r: 12 }); }).join('') + v.solid('a8a', 'Adapter', 210, 150, 'violet', { d: 66, fs: 29, r: 20, sub: 'bot.py' }) + v.solid('a8o', 'Bot of today', 226, 130, 'sky', { d: 60, fs: 26, r: 20 }) + v.solid('a8n', 'New bot', 226, 130, 'slate', { d: 60, fs: 26, r: 20, sub: 'another form' }), { on: 0 }, 'a8', [2600, '50% 36%']);
    s += [0, 1, 2, 3].map(function (i) { var y = 162 + i * 66; return w.ar('M336,' + y + ' C560,' + y + ' 700,440 880,440', [894, 440], { on: 2, off: 3, wait: L(2, '@check', 0) + i * 140 }, RED) + w.ar('M336,' + y + ' C400,' + y + ' 410,261 472,261', [486, 261], { on: 3, wait: '@adapter' }); }).join('') + w.ar('M730,261 H880', [894, 261], { on: 3, wait: '@calls' });
    s += tag(610, 474, '4 checks, 4 faults', { on: 2, off: 3, now: ['2@breaks'], wait: '@breaks' }) + tag(610, 384, 'Only this file changes', { on: 5, now: ['5@changes'], wait: '@changes' }) + tag(214, 432, 'Stay as they are', { on: 5, now: ['5@stay'], wait: '@stay' });
    s += w.txt(96, 482, 'The fixed form that the checks get', { on: 4, wait: '@form' }, B) + [['question', '@question', 96, 236], ['answer', '@answer', 356, 236], ['chunks', '@text', 616, 270, 'the found text'], ['cited', '@sources', 910, 274, 'the sources']].map(function (q) { return part('<rect class="hl" x="' + (q[2] - 6) + '" y="496" width="' + (q[3] + 12) + '" height="100" rx="16"/><rect class="sheet" x="' + q[2] + '" y="502" width="' + q[3] + '" height="88" rx="12"/>' + k.mono(q[2] + 22, 538, '"' + q[0] + '"') + text(q[2] + 22, 572, q[4] || (q[0] === 'answer' ? 'what the bot says' : 'from the case'), { c: 'k' }), KP({ on: 4, now: ['4' + q[1]], wait: q[1] })); }).join('');
    tr.a8s = { 0: AT({ x: 640, y: 414, z: -90 }) }; CK.forEach(function (q, i) { tr['a8c' + i] = { 0: AT(cp(i)) }; }); tr.a8o = { 0: AT(OLD), 5: function () { var a = L(5, '@new', 0) - 500; a = Math.max(0, a); return [[0, OLD], [a, OLD, v.IN], [a + 520, A(OLD, { x: OLD.x + 260, o: 0 })]]; } };
    tr.a8n = { 0: H0, 1: function () { return v.drop(NEW, L(1, '@new', 0), 700, 200); }, 3: function () { return [[0, NEW, v.IN], [420, A(NEW, { x: NEW.x + 260, o: 0 })]]; }, 5: function () { return v.drop(OLD, L(5, '@bot', 0), 700, 200); } }; tr.a8a = { 0: H0, 3: function () { return v.drop(AD, L(3, '@file', 0), 700, 220); }, 5: function () { return HOP(AD, L(5, '@adapter', 0), 70); } };
    return { s: s, go: D.play(tr, 5) };
  };

  // step 9: three trials of one case
  S[9] = function () {
    k.dir = 'help-bot';
    var s = '', tr = {}, T = { rx: -12, ry: 0 }, Q0 = A({ x: 214, y: 384, z: 0 }, T), y = [288, 384, 480], TR = [['Trial 1', 'Make a new payment', 'mint'], ['Trial 2', 'Try it later', 'clay'], ['Trial 3', 'Make a new payment', 'mint']], tp = function (i, m) { return A(A({ x: 750, y: y[i], z: 0 }, T), m); };
    s += w.term(96, 104, 700, 128, 'Terminal', { on: 0 }) + w.cmd(108, 172, 676, '$ uv run python evals/run_evals.py', { on: 0, now: ['3@option'] }) + w.cmd(648, 172, 60, '\\', { on: 3, wait: '@adds' }) + w.typ('ty9', 108, 206, 676, '    --trials 3', { on: 3, now: ['3@trials'], wait: '@option' }, L(3, '@command', 0), 60);
    s += part(label(0, 206, 'Each case runs 3 times', null, { left: 830 }), { on: 3, now: ['3@three'], wait: '@number' });
    s += v.scene(v.shade('d9s', 900, 46, .13) + v.solid('d9q', 'Will you try it again?', 250, 104, 'slate', { d: 56, fs: 23, r: 16, sub: 'one case' }) + TR.map(function (q, i) { return v.solid('d9t' + i, q[1], 270, 76, q[2], { d: 46, fs: 24, r: 16, sub: q[0] }); }).join(''), { on: 0 }, 'd9', [2600, '46% 50%']);
    s += k.llm(466, 378, .98, 'b9', { on: 0, now: ['1@model'] }, 'Help bot') + w.ar('M346,384 H372', [384, 384], { on: 0 }) + y.map(function (q, i) { return w.ar('M548,384 C580,384 560,' + q + ' 588,' + q, [600, q], { on: 2, wait: L(2, '@three', 0) + i * 300 }) + (i === 1 ? w.no : w.ok)(926, q, { on: 4, wait: L(4, '@passes', 0) + i * 200 }); }).join('');
    s += part(label(1066, 336, '2 of 3 trials pass'), { on: 4, now: ['4@two'], wait: '@two' }) + part(label(1066, 432, 'Does the case pass?'), { on: 4, off: 5, now: ['4@case#2'], wait: '@does' }) + part(label(1066, 432, 'The case fails'), { on: 5, now: ['5@no'], wait: '@no' }) + tag(214, 278, 'Example answers', { on: 1, wait: '@another' });
    s += w.card(96, 544, 530, ['A customer gets one answer', 'And not the best of three'], { on: 5, now: ['5@one'], wait: '@customer' }, RED) + w.card(654, 544, 530, ['Pass = all 3 trials pass', 'Good and bad: look at this case'], { on: 6, now: ['6@all', '7@look'], wait: '@all' }, GREEN);
    tr.d9s = { 0: AT({ x: 560, y: 560, z: -90 }) }; tr.d9q = { 0: AT(Q0), 2: function () { var a = L(2, '@three', 0); return [[0, Q0], [a, Q0, v.IO], [a + 180, A(Q0, { x: 232 }), v.IO], [a + 380, Q0]]; } };
    TR.forEach(function (q, i) { tr['d9t' + i] = { 0: H0, 2: function () { return v.slide(tp(i), L(2, '@three', 0) + 260 + i * 340, 680, -220); } }; }); tr.d9t1[4] = function () { return HOP(tp(1), L(4, '@two', 0) + 300); };
    return k.typed({ s: s, go: D.play(tr, 7) }, 7);
  };
})();

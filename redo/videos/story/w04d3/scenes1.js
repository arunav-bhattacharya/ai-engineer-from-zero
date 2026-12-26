/* Steps 2 to 9: the issue and the bill, the trip with the ferry (the comparison), why steps help, the order, models that think, the price, effort */
(function () {
  var k = KIT, S = k.S, t = k.fe, w = k.z, v = k.studio, part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = w.KP, C = k.tokd, RED = w.RED, BAD = '#A06353', badf = t.badf;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); };
  var RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, WRONG = { s: 'font-weight:650;fill:#8E4636' };
  var cells = function (x, y, n, cols, good, z, o, step) { var s = ''; for (var i = 0; i < n; i++) s += part(k.cell(x + (i % cols) * (z + 6), y + Math.floor(i / cols) * (z + 6), good(i) ? 'ok' : 'bad', z), KP(Object.assign({}, o, { wait: L(o.on, o.wait) + i * (step || 0) }))); return s; };

  // step 2: the issue, the bill, the end of the prompt
  S[2] = function () {
    var s = '', R = 560, RW = 624;
    s += w.issue(88, 106, 440, 276, 'Wrong amount', 21, { on: 0, now: ['1@issue'] }, { by: 'this morning', repo: 'power / bill-app' }) + w.comment(104, 236, 408, 'support', [['App', '$975', { on: 1, now: ['1@wrong'], wait: '@wrong' }, '#8E4636'], ['Bill', '$790', { on: 1, wait: L(1, '@amount') + 200 }, '#4C7A57']], { on: 0 });
    s += w.who('Jack', 880, 300, 2.1, { on: 0, off: 2, now: ['1@jack'] });
    s += w.paper(R, 106, RW, 276, 'The bill', '#5E9698', { on: 2, wait: 0, now: ['2@bill'] });
    [['Balance', '$1,240', 2, '@bill', 0], ['Minimum, by the 20th', '$40', 3, '@minimum', 0], ['Paid on the 5th', '$30', 3, '@thirty', 0], ['Paid on the 22nd', '$450', 4, '@late#2', 0], ['Late fee', '$30', 4, '@fee', WRONG]].forEach(function (r, i) { s += w.row(R, 198 + i * 42, RW, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4] || {}); });
    s += w.ide(88, 402, 1096, 176, 'prompt.py', { on: 5, now: ['5@prompt'], wait: '@prompt' }) + w.src(100, 476, 1072, 1, 'prompt = bill + ' + C.s('"How much do I still owe?"'), { on: 5, wait: '@text' }) + w.src(100, 514, 1072, 2, 'prompt += ' + C.s('"Reply with only one line: ANSWER: &lt;number&gt;"'), { on: 5, now: ['5@line', '6@once'], wait: '@end' });
    s += w.ltag('The result at once', 88, 616, { on: 6, now: ['6@once'], wait: '@result' });
    return { s: s, dy: 2 };
  };

  // step 3: when do we meet?
  S[3] = function () {
    var s = '', h = { x: 306, y: 372, f: 1.14 }, a = t.at(h, 6, -10), b = t.at(h, -44, -34), c = t.at(h, -14, -50), H = { x: 950, y: 280, f: .98 }, q = function (u, v) { return t.at(H, u, v, 11); }, p1 = q(-116, 6), p2 = q(-92, -18), p3 = q(-132, -26);
    s += part(k.under(h.x, h.y, 104, 62, h.f) + k.draw('ClubRoom', h.x, h.y, h.f), { on: 0, now: [] }) + part(k.draw('Backpack', b[0], b[1], h.f) + k.draw('Backpack', c[0], c[1], h.f, { c: 'blue' }), KP({ on: 1, wait: '@trip' }));
    s += k.solid(k.draw('Figure', a[0], a[1], h.f, Object.assign({ pose: 'phone' }, k.CAST.Jack)), { on: 0, now: ['1@jack', '3@jack'] }, k.halo(a[0], a[1], 34, 15)) + part(label(152, 494, 'Jack', [a[0], a[1] + 6]), { on: 0, now: ['1@jack', '3@jack'] });
    s += k.solid([['Emma', 46, 26], ['Mia', 44, -14], ['Max', 62, -4]].sort(function (m, n) { return (m[1] - m[2]) - (n[1] - n[2]); }).map(function (z) { var e = t.at(h, z[1], z[2]); return k.draw('Figure', e[0], e[1], h.f, { who: z[0] }); }).join(''), { on: 1, off: '4@group', now: ['1@group'], wait: '@group' });
    s += t.harbour(H, 'f3', { on: 1, wait: '@island' }, ['1@ferry'], { wait: '@ferry' }) + part(label(950, 442, 'The ferry leaves at 10:00'), { on: 1, now: ['1@ten'], wait: '@ten' });
    s += k.person('', 650, 560, 1.14, { on: 2, now: ['2@father'], wait: '@father' }, Object.assign({ pose: 'phone', flip: 1, tag: 'A father' }, t.DAD)) + t.say(646, 404, 'When do we meet?', 650, { on: 2, now: ['2@when'], wait: '@when' });
    s += t.say(a[0], 236, 'At half past eight.', a[0], { on: 3, now: ['3@half'], wait: '@half' }) + part(k.halo(900, 556, 74, 74) + k.draw('WallClock', 900, 556, .98, { h: 8, m: 30 }), { on: 3, now: ['3@half'], wait: '@half' }) + part(text(992, 550, '8:30', B) + text(992, 582, 'He says it at once'), KP({ on: 3, wait: '@eight' }));
    s += k.solid([[p3, 'Max'], [p1, 'Emma'], [p2, 'Mia']].map(function (z) { return k.draw('Figure', z[0][0], z[0][1], .72, { who: z[1] }); }).join(''), { on: 4, now: ['4@group'], wait: '@group' }, k.halo(p1[0], p1[1], 60, 30)) + part(k.cross(950 + 240, 330), KP({ on: 4, wait: '@misses' }));
    return { s: s, go: { 0: function () { k.fly('f3', false, [[0, [0, 0], 1]]); }, 3: function () { k.fly('f3', false, [[0, [0, 0], 1]]); }, 4: function (mv) { var w = L(4, '@misses') - 500; k.fly('f3', mv, [[0, [0, 0], 1], [Math.max(100, w), [0, 0], 1, 'ease-in-out'], [Math.max(100, w) + 1500, [70 * H.f, 35 * H.f], 1]]); } } };
  };

  // step 4: with a pencil, from the end to the start
  S[4] = function () {
    var s = '', X = 440, Y = 104, W = 370, T = 870, c = { x: 214, y: 540, f: 1 }, st = { x: 620, y: 526, f: .68 }, h = { x: 1032, y: 516, f: .6 }, PX = X + W - 20, PY = Y + t.SH + 10;
    s += t.table(236, 262, 1.5, { on: 0, now: ['1@jack'] }) + part(label(236, 370, 'Jack'), { on: 0, now: ['1@jack'] }) + t.sheet(X, Y, W, 262, { on: 1, wait: '@pencil' });
    s += part(t.pencil(213, 192, 46, 24), KP({ on: 1, now: ['1@pencil'], wait: '@pencil' }));
    s += t.harbour(h, 'f4', { on: 2, wait: '@ferry' }, ['2@ferry']) + t.line(X, Y, W, 0, { on: 2, now: ['2@ten'], wait: '@ten' }) + t.line(X, Y, W, 1, { on: 2, now: ['2@half'], wait: '@half' }) + part(label(h.x, 626, 'Harbor 9:30'), { on: 2, now: ['2@half'], wait: '@half' });
    s += t.stop(st, { on: 3, now: ['3@train'], wait: '@train' }) + part(arrow('M750,526 H870', [882, 526], NAVY), KP({ on: 3, cls: 'draw keep', wait: '@fifty' })) + part(text(818, 508, '50 min', { a: 'middle' }), KP({ on: 3, wait: '@fifty' }));
    s += part(k.paper(T, Y, 320, 170, 'Trains', '#8DA3C4'), KP({ on: 3, wait: '@fifty' })) + ['8:10', '9:10'].map(function (v, i) { return part(k.hi(T + 12, Y + 92 + i * 44, 296, !!i) + text(T + 30, Y + 100 + i * 44, v, B) + text(T + 106, Y + 100 + i * 44, 'arrives ' + ['9:00', '10:00'][i]), KP({ on: 3, now: i ? [] : ['3@eight'], wait: L(3, '@fifty') + 500 + i * 300 })); }).join('');
    s += part(k.xmark(T + 290, Y + 136), KP({ on: 3, wait: '@need' })) + part(k.tick(T + 288, Y + 92), KP({ on: 3, wait: '@eight' })) + t.line(X, Y, W, 2, { on: 3, now: ['3@eight'], wait: '@eight' }) + part(label(st.x, 626, 'Station 8:10'), { on: 3, now: ['3@eight'], wait: '@eight' });
    s += part(arrow('M342,526 H476', [488, 526], NAVY), KP({ on: 4, cls: 'draw keep', wait: '@walk' })) + part(text(414, 508, '15 min', { a: 'middle' }), KP({ on: 4, wait: '@fifteen' })) + t.club(c, { on: 4, now: ['4@walk', '4@meet'], wait: '@walk' });
    s += t.line(X, Y, W, 3, { on: 4, now: ['4@five'], wait: '@five' }) + part(label(c.x, 626, 'Club house 7:55'), { on: 4, now: ['4@five'], wait: '@five' });
    s += [0, 1, 2].map(function (i) { return t.hook(X + 22, Y + t.SH + i * 44, 44, NAVY, { on: 5, wait: L(5, '@line', 0) + i * 260 }); }).join('');
    // the pencil on the sheet goes to each new line (0 to 3) when the voice says its time
    s += '<g id="p4">' + part(t.pencil(PX, PY, 66, 52), KP({ on: 1, now: ['1@pencil'], wait: '@pencil' })) + '</g>';
    var at = function (i) { return [0, i * 44]; }, go = function (b, i, q) { return function (mv) { var g = Math.max(60, L(b, q) - 500); k.fly('p4', mv, [[0, at(i - 1), 1], [g, at(i - 1), 1, 'ease-in-out'], [g + 600, at(i), 1]]); }; };
    return { s: s, go: { 1: function () { k.fly('p4', false, [[0, at(0), 1]]); }, 2: go(2, 1, '@half'), 3: go(3, 2, '@eight'), 4: go(4, 3, '@five'), 5: function () { k.fly('p4', false, [[0, at(3), 1]]); } } };
  };

  // step 5: each line of text stands on the line before it. With no steps, the answer has nothing to stand on
  S[5] = function () {
    var s = '', X = 96, W = 420, P = { x: 846, rx: -9, ry: -15 }, at = function (dx, y, more) { return Object.assign({ x: P.x + dx, y: y, z: 0, rx: P.rx, ry: P.ry }, more); }, gone = { x: 866, y: 0, o: 0 };
    s += w.duo(X, 118, W, 'Its sheet of paper', 'All the text that it writes', { on: 1, now: ['1@paper'], wait: '@text' }) + w.duo(X, 236, W, 'One token at a time', 'A word, or a part of a word', { on: 2, now: ['2@token'], wait: '@token' }) + w.duo(X, 354, W, 'The same small work', 'For each token', { on: 3, now: ['3@same'], wait: '@same' });
    s += w.duo(X, 472, W, 'With no steps', 'The first token needs the result', { on: 4, now: ['4@first'], wait: '@no' }, RED);
    s += v.scene(v.shade('q5f', 620, 70, .16) + v.solid('q50', 'The question and the bill', 520, 78, 'slate', { d: 90, fs: 27, r: 18 }) + v.solid('q51', '1,240 − 30 − 450 = 760', 430, 78, 'sky', { d: 90, fs: 27, r: 18 }) + v.solid('q52', '760 + 30 = 790', 340, 78, 'sky', { d: 90, fs: 27, r: 18 }) + v.solid('q53', '$790', 220, 86, 'blue', { d: 90, fs: 36, r: 20 }) + v.solid('q5x', '$975', 220, 86, 'clay', { d: 90, fs: 36, r: 20 }) + v.solid('q5y', 'Answer?', 220, 86, 'white', { d: 90, fs: 30, r: 20 }), { on: 0 }, 'q5s', [2600, '67% 45%']);
    var Y = [520, 432, 344, 250], F = at(226, 612, { z: 60, s: .7 });
    function rest(n) { v.move('q5f', false, [[0, { x: 880, y: 576, z: -80 }]]); v.move('q50', false, [[0, at(0, Y[0])]]); v.move('q51', false, [[0, n > 4 ? at(0, Y[1]) : gone]]); v.move('q52', false, [[0, n > 5 ? at(0, Y[2]) : gone]]); v.move('q53', false, [[0, n > 5 ? at(0, Y[3]) : gone]]); v.move('q5x', false, [[0, n > 3 ? F : gone]]); v.move('q5y', false, [[0, gone]]); }
    var go = {}; [0, 1, 2, 3].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[4] = function (m) { rest(4); if (!m) return; var a = L(4, '@answer', -300), h = L(4, '@full', 0), H = at(0, Y[3]), way = [[0, Object.assign({}, H, { y: H.y - 90, o: 0 })], [a, Object.assign({}, H, { y: H.y - 90, o: 0 }), v.OUT], [a + 420, H], [h, H, v.IO], [h + 260, at(20, Y[3] + 6), v.IN], [h + 860, F, v.OUT], [h + 970, Object.assign({}, F, { y: F.y - 11 }), v.IN], [h + 1080, F]]; v.move('q5y', true, way); v.tint('q5y', 'q5x', way, h + 200, 260); };
    go[5] = function (m) { rest(5); v.move('q51', m, v.drop(at(0, Y[1]), L(5, '@takes', 0))); };
    go[6] = function (m) { rest(6); if (!m) return; v.move('q52', true, v.drop(at(0, Y[2]), L(6, '@adds', 0))); v.move('q53', true, v.drop(at(0, Y[3]), L(6, '@fee', 300))); };
    return { s: s, dy: 0, go: go };
  };

  // step 6: the new end of the prompt, and the two orders
  S[6] = function () {
    var s = '', q = function (x, title, rows, n, good, o, now) { var W = 532; return w.paper(x, 334, W, 266, title, good ? '#7FA487' : RED, { on: o.on, now: now, wait: o.wait }) + rows.map(function (r, i) { var y = 426 + i * 36; return part(r ? '<rect x="' + (x + 26) + '" y="' + (y - 15) + '" width="196" height="30" rx="8" fill="' + (good ? '#D6E6D6' : '#F1D9D0') + '"/>' + text(x + 124, y + 8, 'ANSWER', { a: 'middle', s: 'font-weight:650' }) : t.grey(x + 26, y, [230, 196, 214][i % 3], '#C9D6EC'), KP({ on: o.on, wait: L(o.on, o.wait) + 200 + i * 220 })); }).join(''); };
    s += w.ide(88, 106, 1096, 206, 'prompt.py', { on: 0, now: ['1@prompt'] }) + w.src(100, 180, 1072, 2, 'prompt += ' + C.s('"Reply with only one line: ANSWER: &lt;number&gt;"'), { on: 0, off: '1@changes' }) + w.src(100, 180, 1072, 2, 'prompt += ' + C.s('"Reply with only one line: ANSWER: &lt;number&gt;"'), { on: 1, wait: '@changes' }, 'del') + w.src(100, 218, 1072, 2, 'prompt += ' + C.s('"Work through it step by step. "'), { on: 1, now: ['1@step'], wait: '@work' }, 'add') + w.src(100, 256, 1072, 3, 'prompt += ' + C.s('"End with one final line: ANSWER: &lt;number&gt;"'), { on: 2, now: ['2@last'], wait: '@answer' }, 'add');
    s += q(88, 'Steps, then the answer', [0, 0, 0, 1], 20, 1, { on: 3, wait: 0 }, []) + cells(382, 424, 20, 5, function (i) { return [3, 7, 12, 18].indexOf(i) < 0; }, 29, { on: 3, wait: '@sixteen' }, 40) + w.txt(114, 584, '16 of 20 right', { on: 3, now: [], wait: '@sixteen' }, RIGHT);
    s += q(652, 'Answer, then the steps', [1, 0, 0, 0], 10, 0, { on: 4, wait: '@order' }, ['6@repair']) + cells(946, 424, 10, 5, function (i) { return [2, 5, 8].indexOf(i) >= 0; }, 29, { on: 5, wait: '@three' }, 60) + w.txt(678, 584, '3 of 10 right', { on: 5, wait: '@three' }, WRONG) + w.ltag('Too late to repair', 946, 516, { on: 6, now: ['6@repair'], wait: '@later' });
    return { s: s, dy: 2 };
  };

  // step 7: one reply of a model that thinks: a tray of glass with a long block and a very small one
  S[7] = function () {
    var s = '', TP = { x: 640, y: 402, rx: -14, ry: -5 }, TW = 1040, at = function (x) { return v.on(TP, { x: x, y: 1, z: -16 }); }, T2 = { x: 226, y: 574, rx: -14, ry: -5 }, a2 = v.on(T2, { x: 0, y: 1, z: -14 }), gone = { x: 640, y: 0, o: 0 };
    s += w.duo(96, 112, 420, 'Reasoning model', 'It writes steps with no request', { on: 0, now: ['1@reasoning'] }) + w.duo(536, 112, 300, 'Thinking', 'Its own steps', { on: 2, now: ['2@thinking'], wait: '@steps' }, '#84749B') + w.duo(856, 112, 328, 'From its training', 'No setting in the prompt', { on: 2, now: ['2@training'], wait: '@learned' });
    s += w.ltag('Is the balance more than $800?', 96, 250, { on: 3, now: ['3@balance'], wait: '@same' }) + w.txt(1184, 300, 'One reply: 574 tokens', { on: 5, now: ['5@tokens'], wait: '@five' }, { a: 'end', s: 'font-weight:650' }) + w.txt(96, 300, 'Thinking on', { on: 1, wait: '@steps' }, B);
    s += v.scene(v.shade('q7f', 1040, 50, .15) + v.glass('q7w', TW, 120, '', { d: 76, r: 26, e: 7 }) + [0, 1, 2].map(function (i) { return v.solid('q7c' + i, 'Step ' + (i + 1), 210, 82, 'violet', { d: 48, fs: 28, r: 14 }); }).join('') + v.solid('q7t', 'Thinking', 890, 82, 'violet', { d: 48, fs: 30, r: 14 }) + v.solid('q7a', 'No', 92, 82, 'mint', { d: 48, fs: 30, r: 14 }), { on: 1, wait: '@steps' }, 'q7s', [2600, '50% 55%']);
    s += w.txt(96, 502, 'Thinking off', { on: 6, wait: '@off' }, B) + v.scene(v.glass('q7v', 230, 92, '', { d: 66, r: 24, e: 7 }) + v.solid('q7y', 'Yes', 130, 58, 'clay', { d: 38, fs: 28, r: 12 }), { on: 6, wait: '@off' }, 'q7u', [2600, '18% 78%']);
    s += w.txt(376, 564, '1 token, and wrong:', { on: 6, wait: '@wrong' }, WRONG) + w.txt(376, 598, 'the balance is $790', { on: 6, wait: '@wrong' });
    function rest(n) { [0, 1, 2].forEach(function (i) { v.move('q7c' + i, false, [[0, n === 1 || n === 2 ? at(-398 + i * 222) : gone]]); }); v.move('q7f', false, [[0, { x: 640, y: 476, z: -60 }]]); v.move('q7w', false, [[0, TP]]); v.move('q7t', false, [[0, n > 3 ? at(-58) : gone]]); v.move('q7a', false, [[0, n > 3 ? at(444) : gone]]); v.move('q7v', false, [[0, T2]]); v.move('q7y', false, [[0, n > 5 ? a2 : gone]]); }
    var go = {}; [0, 1, 2, 3, 5].forEach(function (n) { go[n] = function (m) { rest(n); if (n === 1 && m) [0, 1, 2].forEach(function (i) { v.move('q7c' + i, true, v.drop(at(-398 + i * 222), L(1, '@steps', 0) + 500 + i * 420, 520, 30)); }); }; });
    go[4] = function (m) { rest(4); if (!m) return; v.move('q7t', true, v.slide(at(-58), 0, 900, 420)); v.move('q7a', true, v.drop(at(444), Math.max(900, L(4, '@no', 0)), 560, 30)); };
    go[6] = function (m) { rest(6); v.move('q7y', m, v.drop(a2, L(6, '@yes', 0), 560, 20)); };
    return { s: s, dy: 0, go: go };
  };

  // step 8: time, money, and one limit. The thinking fills the tray, and the answer falls over its edge
  S[8] = function () {
    var s = '', W = 700, TP = { x: 96 + W / 2 + 14, y: 414, rx: -14, ry: -7 }, at = function (x) { return v.on(TP, { x: x, y: 1, z: -16 }); }, gone = { x: 440, y: 0, o: 0 }, BL = 4, bw = (W - 20) / BL, F = { x: 960, y: 470, z: 30, rx: -14, ry: -7 }, OUT = v.on(TP, { x: W / 2 + 76, y: 1, z: -16 });
    s += w.paper(96, 106, 640, 176, 'Time for one answer', '#5E9698', { on: 0, now: ['1@time'] }) + w.txt(120, 206, 'Direct', { on: 0 }) + part('<rect x="232" y="182" width="7" height="30" rx="3" fill="#8DA3C4"/>', KP({ on: 1, wait: '@direct' })) + w.txt(252, 206, '0.4 s', { on: 1, wait: '@half' }, B) + w.txt(120, 256, 'Steps', { on: 0 }) + part('<rect x="232" y="232" width="396" height="30" rx="6" fill="' + NAVY + '"/>', KP({ on: 1, wait: '@steps' })) + w.txt(644, 256, '22 s', { on: 1, wait: '@twenty' }, B);
    s += w.duo(756, 106, 428, 'Paid model', 'You pay for each thinking token', { on: 2, now: ['2@money'], wait: '@money' }, RED);
    s += w.txt(96, 322, 'max_tokens: one limit, 8,000 tokens', { on: 3, now: [], wait: '@limit' }, B);
    s += v.scene(v.shade('q8f', 720, 50, .15) + v.glass('q8w', W, 116, '', { d: 76, r: 26, e: 7 }) + [0, 1, 2, 3].map(function (i) { return v.solid('q8t' + i, 'Thinking', bw - 5, 78, 'violet', { d: 48, fs: 25, r: 13 }); }).join('') + v.solid('q8a', 'Answer', 128, 78, 'mint', { d: 48, fs: 25, r: 13 }) + v.solid('q8x', 'Answer', 128, 78, 'clay', { d: 48, fs: 25, r: 13 }), { on: 3, wait: '@share' }, 'q8s', [2600, '40% 58%']);
    s += w.ide(96, 528, 700, 104, 'app.py', { on: 5, now: ['5@code'], wait: '@code' }) + w.src(108, 602, 676, 7, C.k('if') + ' reply.stop_reason == ' + C.s('"max_tokens"') + ': retry()', { on: 5, now: ['5@stopped'], wait: '@check' });
    s += w.duo(820, 534, 364, 'Room for both', 'Thinking and answer', { on: 5, now: ['5@room'], wait: '@room' }, GREEN);
    var px = function (i) { return -W / 2 + 10 + bw * (i + .5); };
    function rest(n) { v.move('q8f', false, [[0, { x: 460, y: 480, z: -60 }]]); v.move('q8w', false, [[0, TP]]); for (var i = 0; i < BL; i++) v.move('q8t' + i, false, [[0, n > 3 ? at(px(i)) : gone]]); v.move('q8a', false, [[0, gone]]); v.move('q8x', false, [[0, n > 3 ? F : gone]]); }
    var go = {}; [0, 1, 2, 3, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[4] = function (m) { rest(4); if (!m) return; var a = L(4, '@thinking', 0), z = L(4, '@no', -300); for (var i = 0; i < BL; i++) v.move('q8t' + i, true, v.slide(at(px(i)), a + i * 420, 560)); z = Math.max(z, a + 4 * 420 + 200);
      var way = [[0, Object.assign({}, OUT, { y: OUT.y - 110, o: 0 })], [z, Object.assign({}, OUT, { y: OUT.y - 110, o: 0 }), v.OUT], [z + 420, OUT], [z + 620, OUT, v.IN], [z + 1060, F, v.OUT], [z + 1160, Object.assign({}, F, { y: F.y - 9 }), v.IN], [z + 1270, F]]; v.move('q8a', true, way); v.tint('q8a', 'q8x', way, z + 560, 260); };
    return { s: s, dy: 0, go: go };
  };

  // step 9: effort: one line of code, three levels as towers, and the tokens of the runs
  S[9] = function () {
    var s = '', X = 96, W = 560, HT = [76, 140, 214], NM = ['low', 'medium', 'high'], CL = ['sky', 'sky', 'blue'], base = 560, cx = function (i) { return 196 + i * 178; }, gone = { x: 376, y: 0, o: 0 }, at = function (i) { return { x: cx(i), y: base - HT[i] / 2, z: 0, rx: -8, ry: -11 }; };
    s += w.ide(X, 106, W, 132, 'app.py', { on: 0, now: ['1@setting'] }) + w.src(X + 12, 184, W - 24, 4, 'output_config={' + C.s('"effort"') + ': ' + C.s('"low"') + '},', { on: 0, now: ['2@line'] }) + w.ltag('Effort: how much it thinks', X, 276, { on: 1, now: ['1@effort'], wait: '@much' });
    s += v.scene(v.shade('q9f', 620, 60, .16) + NM.map(function (q, i) { return v.solid('q9' + i, q, 142, HT[i], CL[i], { d: 74, fs: 27, r: 18 }); }).join(''), { on: 0 }, 'q9s', [2600, '30% 62%']);
    s += w.duo(696, 106, 488, 'Low', 'A simple job: a label for a message', { on: 3, now: ['3@low'], wait: '@low' }, '#8DA3C4') + w.duo(696, 220, 488, 'High', 'Many steps: a fault in a large program', { on: 4, now: ['4@high'], wait: '@high' });
    s += w.paper(696, 344, 488, 252, 'One short question: tokens', '#5E9698', { on: 5, now: [], wait: '@ran' });
    [['Off', 1, 'wrong', 6, '@no', WRONG, '1'], ['Low', 558, 'right', 5, '@low', RIGHT, '542, 574'], ['High', 704, 'right', 5, '@high', RIGHT, '657, 752']].forEach(function (r, i) { var y = 440 + i * 50; s += w.txt(720, y + 8, r[0], { on: 5, wait: '@ran' }) + part('<rect x="788" y="' + (y - 15) + '" width="' + Math.max(6, r[1] * .26) + '" height="30" rx="6" fill="' + (i === 2 ? NAVY : '#8DA3C4') + '"/>', KP({ on: r[3], wait: r[4] })) + w.txt(798 + Math.max(6, r[1] * .26), y + 8, r[6], { on: r[3], wait: r[4] }, B) + w.txt(1162, y + 8, r[2], { on: r[3], wait: L(r[3], r[4]) + 300 }, { a: 'end', s: r[5].s }); });
    s += w.ltag('The large step: from off to on', 696, 626, { on: 6, now: ['6@large'], wait: '@large' });
    function rest(n) { v.move('q9f', false, [[0, { x: 380, y: 574, z: -70, o: n > 1 ? 1 : 0 }]]); NM.forEach(function (q, i) { v.move('q9' + i, false, [[0, n > 1 ? at(i) : gone]]); }); }
    var go = {}; [0, 1, 3, 4, 5, 6].forEach(function (n) { go[n] = function () { rest(n); }; }); go[2] = function (m) { rest(2); if (m) ['@low', '@medium', '@high'].forEach(function (q, i) { v.move('q9' + i, true, v.drop(at(i), L(2, q, 150), 560, 110)); }); };
    return { s: s, dy: 0, go: go };
  };
})();

/* Steps 9 to 15 */
(function () {
  var k = KIT, S = k.S, t = k.z, O = t.O, N = t.N, A = t.A, v = k.studio, w = k.work, d = k.d3, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = w.B, KP = w.KP, C = k.tokd, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  function code(x, y, ww, T, step) { return T.map(function (q, i) { return q[0] ? w.src(x + 12, y + i * (step || 34), ww - 24, i + 1, q[0], { on: q[1], now: q[3] || [], wait: q[2] }) : ''; }).join(''); }
  // twenty small tiles on a glass tray; f(i): the colour name; the tiles come in at a word
  function tiles(id, P, f, w0) { var s = '', i; for (i = 0; i < 20; i++) s += v.solid(id + i, '', 44, 44, f(i), { d: 26, fs: 20, r: 9 }); return s; }
  function tpos(P, i) { return v.on(P, { x: -225 + (i % 10) * 50, y: i < 10 ? -25 : 27, z: -22 }); }
  var BLUE = '#8DA3C4', TEAL = '#5E9698', SAGE = '#93AB90', PLUM = '#84749B', PALE = '#EEF0F4', BADT = 'font-weight:650;fill:#8E4636';
  var W = k.w15 = { CUST: { top: '#A9744F', topD: '#8D5F3F', hair: '#C9A66E', cut: 'crop', pants: '#4E5A52', pantsD: '#3F4942' } };
  W.th = function (x, y, z, name, o, rx) { return k.part(k.halo(x, y, (rx || 28) * z, (rx || 28) * z * .5) + k.draw(name, x, y, z, {}), t.KP(o)); };
  W.wish = function (x, y, o) { return t.msg(x, y, ['Please not before', '12 January!'], o, { fill: '#DCE5F4' }); };
  W.sq = function (x, y, n, cols, size, gap, f, o) { var s = '', i; for (i = 0; i < n; i++) { var c = f(i); s += '<rect x="' + (x + (i % cols) * (size + gap)) + '" y="' + (y + Math.floor(i / cols) * (size + gap)) + '" width="' + size + '" height="' + size + '" rx="5" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.4"/>'; } return k.part(s, t.KP(o)); };
  W.G = ['#DDE8DA', '#93AB90']; W.B = ['#E8C4B8', RED]; W.E = ['#F3F4F7', '#D3D8E3']; W.Y = ['#D9DFEA', '#8793AC'];
  W.kitchen = function (g, o, m, toast) { return t.room('HomeKitchen', g, 104, 66, o) + (toast || '') + t.who('Mia', g, -20, -26, m); };
  // step 9: the same trays, new counts
  S[9] = function () {
    var s = '', G = { x: 350, y: 256, rx: -12, ry: 6 }, H = { x: 930, y: 256, rx: -12, ry: -6 };
    s += w.txt(100, 128, '20 good: 16 accepted', { on: 0 }, B) + w.txt(680, 128, '20 bad: 16 stopped', { on: 1, wait: '@sixteen' }, B) + v.scene(v.shade('g9f', 460, 70, .14) + v.shade('g9h', 460, 70, .14) + v.glass('g9w', 526, 158, '', { d: 80, r: 30, e: 9 }) + v.glass('g9v', 526, 158, '', { d: 80, r: 30, e: 9 }) + tiles('g9a', G, function (i) { return i < 16 ? 'mint' : 'clay'; }) + tiles('g9b', H, function (i) { return i < 16 ? 'mint' : 'clay'; }) + [12, 13, 14, 15].map(function (i) { return v.solid('g9c' + i, '', 44, 44, 'clay', { d: 26, fs: 20, r: 9 }); }).join(''), { on: 0 }, 'g9z', [2600, '50% 36%']);
    s += w.tag('4 with a wrong sentence', 1010, 386, { on: 2, now: ['2@sentence', '2@four'], wait: '@four' }) + w.tag('4 with other words: only time', 350, 386, { on: 3, now: ['3@four', '3@time'], wait: '@four' });
    s += w.txt(96, 450, 'The question needs a test too', { on: 4, wait: '@question' }, B) + d.duo(96, 472, 532, 'First version: did_not_make_it', 'A failed payment = unknown? Wrong', { on: 5, now: ['5@first'], wait: '@first' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@failed' }) + d.duo(652, 472, 532, 'New version: unknown_payment', 'Right in 3 of 3 runs', { on: 6, now: ['6@exact', '6@right'], wait: '@words' }, '#7FA487', { c: 'k' }, { on: 6, wait: '@right' }) + w.note(1184, 604, 'Real runs with a small local model', { on: 1, wait: '@sixteen' }, 'end');
    function rest(n) { v.move('g9f', false, [[0, { x: 350, y: 346, z: -80 }]]); v.move('g9h', false, [[0, { x: 930, y: 346, z: -80 }]]); v.move('g9w', false, [[0, G]]); v.move('g9v', false, [[0, H]]); for (var i = 0; i < 20; i++) { v.move('g9a' + i, false, [[0, tpos(G, i)]]); v.move('g9b' + i, false, [[0, n > 0 || i < 12 || i > 15 ? tpos(H, i) : GONE]]); } [12, 13, 14, 15].forEach(function (j) { v.move('g9c' + j, false, [[0, n > 0 ? GONE : tpos(H, j)]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function (mv) { rest(1); if (mv) [12, 13, 14, 15].forEach(function (j, q) { var way = [[0, tpos(H, j)], [9000, tpos(H, j)]]; v.move('g9c' + j, true, way); v.move('g9b' + j, true, way); v.tint('g9c' + j, 'g9b' + j, way, L(1, '@sixteen', 0) + q * 180, 260); }); }, 2: function () { rest(2); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };

  // step 10: three defects go back, and the tray is empty
  S[10] = function () {
    var s = '', P = { x: 700, y: 250, rx: -12, ry: -4 }, N3 = [['a', 'Late fee', '0, not 30', '@late'], ['b', 'Total', 'too low', '@total'], ['c', 'Day', '5, not 12', '@day']], pos = function (i) { return v.on(P, { x: -250 + i * 250, y: 6, z: -28 }); }, MOD = { x: 180, y: 250, z: 30, rx: -8, ry: 6, s: .001 };
    s += w.txt(330, 134, 'Open defects', { on: 2, wait: '@check' }, B) + v.scene(v.shade('r0f', 700, 70, .14) + v.glass('r0w', 800, 180, '', { d: 88, r: 34, e: 10 }) + N3.map(function (n) { return v.solid('r0' + n[0], n[1], 230, 110, 'clay', { d: 46, fs: 32, r: 18, sub: n[2] }); }).join('') + v.solid('r0o', 'Letter', 240, 86, 'mint', { d: 42, fs: 36, r: 18, sub: 'goes out' }), { on: 0 }, 'r0z', [2600, '50% 40%']);
    s += k.brain(180, 242, .86, 'n10', { on: 1, now: ['3@model', '4@model'], wait: '@repair' }, 'Model') + w.tag('Defects and the last report', 640, 392, { on: 3, now: ['3@sends', '3@report'], wait: '@sends' });
    s += w.term(96, 436, 700, 166, 'Terminal', { on: 2, wait: '@first' }) + w.cmd(108, 510, 676, 'round 0: 3 open  R6:late_fee  R7:total  R9:pay_date', { on: 2, now: ['2@three'], wait: '@three' }, 1) + w.cmd(108, 552, 676, 'round 1: 0 open  accepted', { on: 5, now: ['5@no'], wait: '@no' }) + w.note(96, 636, 'Real run of case C-02', { on: 2, wait: '@first' });
    s += d.duo(824, 424, 360, 'The hint: 30', 'The model puts it in', { on: 4, now: ['4@hints'], wait: '@hints' }, '#C9B07F', { c: 'k' }, { on: 4, wait: '@puts' });
    var LT = v.on(P, { x: 0, y: 6, z: -28 }), OUT = { x: 1010, y: 598, z: 30, rx: -8, ry: -8 };
    function rest(n) { v.move('r0f', false, [[0, { x: 700, y: 346, z: -80 }]]); v.move('r0w', false, [[0, P]]); N3.forEach(function (q, i) { v.move('r0' + q[0], false, [[0, n === 2 ? pos(i) : GONE]]); }); v.move('r0o', false, [[0, n > 4 ? OUT : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) N3.forEach(function (q, i) { v.move('r0' + q[0], true, v.drop(pos(i), L(2, q[3], 0), 640, 140)); }); }, 3: function (mv) { rest(3); if (mv) { var a = L(3, '@sends', 0); N3.forEach(function (q, i) { v.move('r0' + q[0], true, [[0, pos(i)], [a + i * 200, pos(i), v.IO], [a + 1000 + i * 200, MOD]]); }); k.pulse('n10', true, [a + 1100, a + 1500]); } }, 4: function () { rest(4); }, 5: function (mv) { rest(5); if (mv) { var b = L(5, '@reads', 0), c = L(5, '@goes', 0); v.move('r0o', true, v.slide(LT, b, 640, -300).concat([[Math.max(c, b + 900), LT, v.IO], [Math.max(c, b + 900) + 900, OUT]])); } } } };
  };

  // step 11: thirty-six runs, before and after
  S[11] = function () {
    var s = '', X = 330, y = [140, 326], row = function (yy, f, on, wd) { return W.sq(X, yy, 36, 18, 36, 10, function () { return W.E; }, { on: on === 2 ? 1 : 3, now: [], wait: on === 2 ? '@runs' : 0 }) + W.sq(X, yy, 36, 18, 36, 10, f, { on: on, now: [], wait: wd }); };
    s += w.txt(96, 190, 'Before', { on: 1, wait: '@runs' }, B) + row(y[0], function (i) { return i < 9 ? W.G : W.B; }, 2, '@nine') + w.txt(X, 262, '9 solved', { on: 2, wait: '@nine' }, { s: 'font-weight:650;fill:#4C7A57' }) + w.txt(X + 200, 262, '27 wrong go out', { on: 2, wait: '@wrong' }, w.BAD);
    s += w.txt(96, 366, 'With checker', { on: 3, wait: 0 }, B) + w.txt(96, 400, 'and repair', { on: 3, wait: 0 }, B) + row(y[1], function (i) { return i < 29 ? W.G : W.Y; }, 3, '@twenty') + w.txt(X, 448, '29 solved', { on: 3, wait: '@twenty' }, { s: 'font-weight:650;fill:#4C7A57' }) + w.txt(X + 200, 448, '7 stop, no letter', { on: 3, wait: '@seven' }, B) + w.txt(X + 460, 448, '0 wrong, by these rules', { on: 4, wait: '@none' }, B);
    s += d.duo(96, 496, 532, 'The test uses the same rules', 'A wrong sentence can still pass', { on: 5, now: ['5@test', '5@sentence'], wait: '@sentence' }, '#C79C8C', { c: 'badt' }, { on: 5, wait: '@pass' }) + d.duo(652, 496, 532, 'A person', 'Reads some letters each week', { on: 6, now: ['6@person'], wait: '@person' }, '#84749B', { c: 'k' }, { on: 6, wait: '@reads' }) + w.note(1184, 632, 'Real runs with a small local model', { on: 2, wait: '@nine' }, 'end');
    return { s: s };
  };

  // step 12: the number of open defects, round by round
  S[12] = function () {
    var s = '', X = [210, 450, 690], base = 350, bar = function (i) { return { x: X[i], y: base - 60, rx: -14, ry: -6 }; }, f = C.f;
    s += w.txt(96, 134, 'Open defects', { on: 2, wait: '@open' }, B) + v.scene([0, 1, 2].map(function (i) { return v.solid('s2' + i, '2', 170, 130, ['sand', 'sand', 'clay'][i], { d: 60, fs: 56, r: 18 }); }).join(''), { on: 0 }, 's2z', [2600, '40% 42%']) + [0, 1, 2].map(function (i) { return w.txt(X[i], 402, 'Round ' + i, { on: 2, wait: L(2, '@round', i * 260) }, { a: 'middle', c: 'k' }); }).join('') + [0, 1].map(function (i) { return w.txt(X[i] + 122, 300, '=', { on: 3, wait: L(3, '@drop', i * 260) }, { a: 'middle', s: 'font-weight:700' }); }).join('');
    s += w.tag('No drop for 2 rounds: stuck', 1020, 230, { on: 3, now: ['3@stuck'], wait: '@stuck' }) + w.tag('An old defect is back: stuck', 1020, 290, { on: 4, now: ['4@old'], wait: '@old' }) + w.tag('At most 3 repairs', 1020, 350, { on: 4, now: ['4@three'], wait: '@three' });
    s += w.block(96, 450, 256, 64, 'Code stops the loop', d.LOC[0], d.LOC[1], { on: 5, now: ['5@code'], wait: '@stops' }) + w.ar('M362,482 H410', [422, 482], { on: 5, wait: '@person' }, NAVY) + d.duo(438, 438, 420, 'A person gets the case', 'With the list of open defects', { on: 5, now: ['5@person'], wait: '@person' }, '#84749B', { c: 'k' }, { on: 5, wait: '@list' }) + w.tag('A late letter, and not a wrong one', 640, 586, { on: 6, now: ['6@late', '6@wrong'], wait: '@late' }) + w.tag('7 of 36 runs stopped', 640, 134, { on: 1, now: ['1@seven'], wait: '@seven' });
    function rest(n) { [0, 1, 2].forEach(function (i) { v.move('s2' + i, false, [[0, n > 1 ? bar(i) : GONE]]); }); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) [0, 1, 2].forEach(function (i) { v.move('s2' + i, true, v.drop(bar(i), L(2, '@round', 0) + i * 420, 620, 140)); }); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };

  // step 13: the choice
  S[13] = function () {
    return { s: d.when([['Can code compare it with data?', 'Example: a fee, a total', 'Yes', 'Rules in code', 'And a repair loop', 2, 2, '@compare', '@rules', '@repairs', 'No'], ['Is one part only in free text?', 'Example: a wish', 'Yes', 'One small question', 'Code decides', 3, 3, '@part', '@question', '@decide', 'No'], ['Is it a matter of taste?', 'Example: a friendly tone', 'Yes', 'A person', 'Or a tested judge', 4, 4, '@taste', '@person', '@judge']], {}) + w.tag('A wrong answer costs almost nothing? No checker', 640, 596, { on: 5, now: ['5@nothing'], wait: '@costs' }) };
  };

  // step 14: dos and don'ts
  S[14] = function () {
    return { s: d.dos([['Test the checker', 'With good and bad reports', 1, '@test', '@bad'], ['Count both mistakes', 'And read each miss', 2, '@count', '@read'], ['The right value in the hint', 'So the model can repair', 3, '@right', '@hint'], ['Stop after two rounds', 'If nothing gets better', 4, '@stop', '@nothing']],
      [['Ask the model: is it right?', 'It wrote the report', 5, '@ask', '@wrote'], ['Trust a quiet checker', 'Quiet can be a miss', 6, '@trust', '@quiet'], ['Say: nothing wrong goes out', 'Say: none by these rules', 7, '@say', '@none']]) };
  };

  // step 15: the whole picture, and your turn
  S[15] = function () {
    var s = '', P = { x: 520, y: 206, rx: -12, ry: -6 };
    s += w.block(96, 176, 150, 60, 'Helper', d.GIT[0], d.GIT[1], { on: 1, now: ['2@helper'], wait: '@whole' }) + w.ar('M256,196 H344', [356, 196], { on: 2, wait: '@reads' }, NAVY) + v.scene(v.glass('z5w', 300, 140, '', { d: 80, r: 30, e: 10 }) + v.solid('z5a', 'Checker', 220, 80, 'sky', { d: 40, fs: 32, r: 16, sub: 'tested' }), { on: 0 }, 'z5z', [2600, '40% 28%']) + w.ar('M348,224 H272', [260, 224], { on: 3, wait: '@back' }, w.BAD ? '#A5553F' : NAVY, { a: 180 }) + w.ar('M690,186 L846,160', [858, 158], { on: 3, wait: '@good' }, NAVY, { a: -9 }) + w.ar('M690,226 L846,252', [858, 254], { on: 3, wait: '@stuck' }, NAVY, { a: 9 }) + w.block(872, 128, 200, 60, 'Customer', d.LOC[0], d.LOC[1], { on: 3, now: ['3@customer'], wait: '@customer' }) + w.block(872, 224, 200, 60, 'A person', d.WARM[0], d.WARM[1], { on: 3, now: ['3@person'], wait: '@person' });
    s += part('<rect class="sheet" x="96" y="336" width="1088" height="236" rx="14"/>' + text(124, 378, 'Your turn: the forty reports of this lesson', B), KP({ on: 4, wait: 0 })) + [['Run the test', 4, '@run'], ['Find the good letter with the date in words', 5, '@find'], ['Change the rule, and watch both counts', 6, '@change']].map(function (q, i) { return d.num(140, 424 + i * 48, i + 1, { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + w.txt(170, 432 + i * 48, q[0], { on: q[1], wait: q[2] }); }).join('');
    var IN = v.on(P, { x: 0, y: 4, z: -26 });
    function rest(n) { v.move('z5w', false, [[0, P]]); v.move('z5a', false, [[0, n > 1 ? IN : GONE]]); }
    return { s: s, go: { 0: function () { rest(0); }, 1: function () { rest(1); }, 2: function (mv) { rest(2); if (mv) v.move('z5a', true, v.drop(IN, L(2, '@checker', 0), 620, 130)); }, 3: function () { rest(3); }, 4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); } } };
  };
})();

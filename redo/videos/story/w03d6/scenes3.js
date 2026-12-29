/* Steps 10 and 14: the parts of the prompt as solid blocks, as in the opening. */
(function () {
  var k = KIT, S = k.S, t = k.t3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, w = k.work, d = k.d3, KP = w.KP, C = k.tokd;
  var v = k.studio, GONE = { x: 0, y: 0, o: 0 };

  // step 10: the cache keeps the finished work
  S[10] = function () {
    var s = '';
    s += part('<rect class="sheet" x="560" y="112" width="630" height="300" rx="14"/>' + text(584, 150, 'Server', B), { on: 1, cls: 'keep', wait: '@server' }) + t.model(690, 252, .8, 'm8', { on: 1, now: ['6@model'], wait: '@server' });
    s += v.scene(v.glass('k8w', 340, 236, '', { d: 74, r: 24, e: 8 }) + [['a', 'Instructions', 'violet'], ['b', 'The chat until now', 'sky']].map(function (q) { return v.solid('k8' + q[0], q[1], 276, 78, q[2], { d: 44, fs: 23, sub: 'finished work' }); }).join('') + [['p', 'Instructions', 'violet'], ['q', 'The chat until now', 'sky'], ['r', 'New question', 'blue']].map(function (q) { return v.solid('k8' + q[0], q[1], 316, 54, q[2], { d: 36, fs: 23 }); }).join(''), { on: 0 }, 'k8c', [2600, '50% 38%']) + part(arrow('M766,274 H822', [834, 274], NAVY), { on: 1, cls: 'draw keep', wait: '@numbers' });
    s += part(label(1004, 448, 'Prompt cache'), { on: 2, now: ['2@prompt', '4@cache'], wait: '@prompt' });
    s += part(text(104, 142, 'Prompt', B), { on: 3, cls: 'keep', wait: '@prompt' }) + part(arrow('M438,256 H594', [606, 256], NAVY), { on: 3, cls: 'draw keep', wait: '@sends' });
    s += part(label(0, 516, 'cache = keeps finished work', null, { left: 96 }), { on: 4, now: ['4@keeps'], wait: '@keeps' }) + part(label(0, 516, 'Like the column with the balances', null, { left: 454 }), { on: 5, now: ['5@column'], wait: '@column' });
    s += part(k.cross(108, 584) + text(134, 592.2, 'The cache does not keep answers', { s: 'fill:' + BAD }), { on: 6, cls: 'keep', wait: '@answers' });
    var W0 = { x: 1004, y: 274, rx: -12, ry: 8 }, IN = [-46, 48].map(function (y) { return v.on(W0, { x: 0, y: y, z: -18 }); }), OUT = [178, 250, 322].map(function (y) { return { x: 262, y: y + 12, rx: -14, ry: 6 }; });
    var rest = function (n) { v.move('k8w', false, [[0, W0]]); ['a', 'b'].forEach(function (q, i) { v.move('k8' + q, false, [[0, n ? IN[i] : GONE]]); }); ['p', 'q', 'r'].forEach(function (q, i) { v.move('k8' + q, false, [[0, n > 2 ? OUT[i] : GONE]]); }); };
    return { s: s, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; var a = L(1, '@numbers', 0), M = { x: 700, y: 262, z: 40, rx: -12, ry: 8, s: .5, o: 0 }; ['a', 'b'].forEach(function (q, i) { v.move('k8' + q, true, [[0, M], [a + i * 500, M, v.IO], [a + i * 500 + 160, Object.assign({}, M, { x: 730, o: 1 }), v.IO], [a + i * 500 + 900, IN[i]]]); }); },
      2: function (mv) { rest(2); v.glow('k8wr', mv, L(2, '@prompt', 0), 1400); },
      3: function (mv) { rest(3); if (mv) ['p', 'q', 'r'].forEach(function (q, i) { v.move('k8' + q, true, v.slide(OUT[i], L(3, '@text', 0) + i * 220, 560, -160)); }); },
      4: function (mv) { rest(4); v.glow('k8wr', mv, L(4, '@keeps', 0), 1400); }, 5: function () { rest(5); },
      6: function () { rest(6); }
    } };
  };

  // step 14: the time goes to the end, and the same four questions (real output of w03/usage_log.py)
  S[14] = function () {
    k.dir = 'tea';
    var s = '', X = 96, W = 600, R = 720, RW = 464, G = [['2798', '0'], ['54', '2794'], ['62', '2844'], ['56', '2902']], N = [['Instructions', d.CLI, 2, '@instructions'], ['Long documents', d.CLI, 2, '@documents'], ['The chat until now', d.GREY, 3, '@chat'], ['New question', d.LOC, 3, '@question'], ['Time', d.WARM, 1, '@last']], y = function (i) { return 280 + i * 62; };
    s += w.ide(X, 110, W, 142, 'prompt.py', { on: 0 }, 'Python') + w.src(X + 12, 188, W - 24, 1, C.k('f') + C.s('"Time: ') + '{now}' + C.s('"'), { on: 0, now: ['1@time'] }, 'del') + w.src(X + 12, 226, W - 24, 9, 'question += ' + C.k('f') + C.s('" (Time: ') + '{now}' + C.s(')"'), { on: 1, now: ['1@last'], wait: '@last' }, 'add');
    s += v.scene(N.map(function (q, i) { return v.solid('n12' + i, q[0], 320, 50, ['violet', 'sand', 'sky', 'blue', 'mint'][i], { d: 34, fs: 23 }); }).join('') + v.solid('n12x', 'Time', 320, 50, 'clay', { d: 34, fs: 23 }), { on: 0 }, 'n12c', [2600, '22% 58%']);
    s += part('<path d="M442,' + y(0) + ' h12 V' + (y(2) + 50) + ' h-12" fill="none" stroke="#5E9698" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>', KP({ on: 4, wait: '@start' })) + w.tag('Prefix', 536, y(1) + 25, { on: 4, now: ['4@prefix'], wait: '@prefix' }) + w.txt(476, y(4) + 33, 'Changes each time', { on: 3, wait: '@last' }, { c: 'k' });
    s += w.term(R, 110, RW, 240, 'The same four questions', { on: 5, now: ['5@asks'], wait: 0 }) + w.typ('ty14', R + 12, 172, RW - 24, '$ uv run python shop_chat.py', { on: 5, now: ['5@asks'], wait: 0 }, 60, 42) + G.map(function (g, i) { return w.cmd(R + 12, 210 + i * 36, RW - 24, 'new ' + g[0] + (g[0].length < 3 ? '  ' : '') + '   cached ' + g[1], { on: 5, now: i ? ['5@large'] : [], wait: L(5, '@questions', 0) + 400 + i * 300 }); }).join('');
    s += w.tag('From question 2 on: the cache works', R + RW / 2, 386, { on: 5, now: ['5@cache'], wait: '@cache' }) + w.ide(R, 420, RW, 142, 'On Claude: one setting', { on: 6, now: ['6@setting'], wait: '@claude' }) + w.src(R + 12, 498, RW - 24, 1, 'cache_control={', { on: 6, now: ['6@control'], wait: '@control' }) + w.src(R + 12, 534, RW - 24, 2, '  ' + C.s('"type"') + ': ' + C.s('"ephemeral"') + '}', { on: 6, now: ['6@control'], wait: '@control' });
    s += w.note(R + RW, 610, 'Real run on our computer, shortened', { on: 5, wait: '@questions' }, 'end');
    var pose = function (i) { return { x: 262, y: y(i) + 27, rx: -14, ry: 6 }; }, rest = function (n) { [0, 1, 2, 3].forEach(function (i) { v.move('n12' + i, false, [[0, pose(n ? i : i + 1)]]); }); v.move('n124', false, [[0, n ? pose(4) : GONE]]); v.move('n12x', false, [[0, n ? GONE : pose(0)]]); };
    var hop = function (i, a) { var p = pose(i); v.move('n12' + i, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { z: 60, y: p.y - 6 }), v.IO], [a + 860, p]]); };
    return k.typed({ s: s, go: {
      0: function () { rest(0); },
      1: function (mv) {      // the time leaves the first place, all others move up, and it lands at the end
        rest(1); if (!mv) return; var a = L(1, '@moves', 0), p = pose(0), q = pose(4), out = Object.assign({}, p, { x: 420, z: 120, rz: 4 }), low = Object.assign({}, q, { x: 420, z: 120, rz: -3 });
        [0, 1, 2, 3].forEach(function (i) { v.move('n12' + i, true, [[0, pose(i + 1)], [a + 500 + i * 90, pose(i + 1), v.IO], [a + 1050 + i * 90, pose(i)]]); });
        v.move('n12x', true, [[0, p], [a, p, v.IO], [a + 520, out, v.IO], [a + 1300, low], [a + 1500, Object.assign({}, low, { o: 0 })]]); v.move('n124', true, [[0, Object.assign({}, low, { o: 0 })], [a + 1200, Object.assign({}, low, { o: 0 })], [a + 1400, low, v.IO], [a + 1950, q]]);
      },
      2: function (mv) { rest(2); if (mv) { hop(0, L(2, '@instructions', 0)); hop(1, L(2, '@documents', 0)); } }, 3: function (mv) { rest(3); if (mv) { hop(2, L(3, '@chat', 0)); hop(3, L(3, '@question', 0)); } },
      4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); }
    } }, 6);
  };
})();

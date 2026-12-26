/* Steps 4, 8 and 12: the parts of the prompt as solid blocks, as in the opening. */
(function () {
  var k = KIT, S = k.S, t = k.t3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, w = k.work, d = k.d3, KP = w.KP, C = k.tokd;
  var v = k.studio, GONE = { x: 0, y: 0, o: 0 };

  // step 4: each question brings the old blocks again
  S[4] = function () {
    var X = 270, z = .063, R = [[1, '1,300', 3, '@first', '@thousand', 214], [2, '1,900', 4, '@second', '@nine', 284], [3, '2,500', 5, 0, 0, 354], [20, '12,700', 5, '@twenty', '@twelve', 470]], Q = [], html = '', TOT = [1300, 1900, 2500, 12700];
    var s = t.model(1080, 270, .8, 'm3', { on: 1, now: ['1@model', '6@model'], wait: 0 }) + part(label(0, 270, 'No memory of the chat', null, { left: 722 }), { on: 1, now: ['1@not'], wait: '@not' });
    s += part([['Instructions', '#CDBBDD'], ['Old questions', '#B4CDF6'], ['Old answers', '#A9D3BD'], ['New question', NAVY]].map(function (q, i) { var x = 96 + [0, 196, 408, 602][i]; return '<rect x="' + x + '" y="122" width="24" height="24" rx="5" fill="' + q[1] + '"/>' + text(x + 34, 142.2, q[0]); }).join(''), { on: 1, cls: 'keep', wait: 0 });
    // the parts of each question, as solid blocks. The 19 old questions and answers of question 20 are one block with stripes
    [[['v', 1000], ['n', 300]], [['v', 1000], ['q', 300], ['a', 300], ['n', 300]], [['v', 1000], ['q', 300], ['a', 300], ['q', 300], ['a', 300], ['n', 300]], [['v', 1000], ['x', 11400], ['n', 300]]].forEach(function (row, r) { var at = 0; row.forEach(function (b, i) { var id = 'q4' + r + i, w = b[1] * z - 2; Q.push([id, r, at, b[1], i]); html += v.solid(id, b[0] === 'x' ? '<i style="position:absolute;inset:1px;border-radius:7px;background:repeating-linear-gradient(90deg,#C8DCFB 0 17.4px,#fff 17.4px 18.9px,#C7E9D6 18.9px 36.3px,#fff 36.3px 37.8px)"></i>' : '', w, 40, { v: 'violet', n: 'blue', q: 'sky', a: 'mint', x: 'sky' }[b[0]], { d: 32, r: 8 }); at += b[1]; }); });
    s += v.scene(html, { on: 0 }, 'q4c', [2600, '45% 48%']);
    s += d.duo(96, 200, 560, 'With each new question', 'The program sends the full chat again', { on: 2, off: 3, now: ['2@new'], wait: '@each' }, NAVY, 0, { on: 2, off: 3, wait: '@sends' });
    s += R.map(function (r, i) { return part((r[3] ? '<rect class="hl" x="84" y="' + (r[5] - 24) + '" width="' + (r[0] > 9 ? 150 : 150) + '" height="48" rx="10"/>' : '') + text(96, r[5] + 8.2, 'Question ' + r[0]), { on: r[2], now: r[3] ? [r[2] + r[3]] : [], cls: 'keep', wait: r[3] }) + part(text(X + TOT[i] * z + 20, r[5] + 8.2, r[1], { s: bold }), { on: r[2], cls: 'keep', wait: r[4] }); }).join('');
    s += part([0, 1, 2].map(function (i) { return '<circle cx="' + (150 + i * 20) + '" cy="412" r="4.5" fill="#8793AC"/>'; }).join(''), { on: 5, cls: 'keep', wait: 0 });
    s += part(label(0, 570, 'All 20 questions: 140,000 input tokens', null, { left: 96 }), { on: 6, now: ['6@hundred'], wait: '@hundred' });
    var pose = function (q) { return { x: X + (q[2] + q[3] / 2) * z, y: R[q[1]][5], rx: -18, ry: 0 }; }, rest = function (n) { Q.forEach(function (q) { v.move(q[0], false, [[0, n >= R[q[1]][2] ? pose(q) : GONE]]); }); };
    // the old blocks come down from the question before, and the new blocks slide in
    var fill = function (r, a) { Q.filter(function (q) { return q[1] === r; }).forEach(function (q) { var p = pose(q), old = r && r < 3 && q[4] < 2 * r; if (!old) return v.move(q[0], true, v.slide(p, a + (r && r < 3 ? 620 : 0) + q[4] * 90, 520, 180)); var u = Object.assign({}, p, { y: R[r - 1][5], z: 30 }); v.move(q[0], true, [[0, Object.assign({}, u, { o: 0 })], [a, Object.assign({}, u, { o: 0 })], [a + 60, u, v.IO], [a + 620, p]]); }); };
    return { s: s, go: {
      0: function () { rest(0); }, 1: function () { rest(1); }, 2: function () { rest(2); },
      3: function (mv) { rest(3); if (mv) fill(0, L(3, '@first', 0)); }, 4: function (mv) { rest(4); if (mv) fill(1, L(4, '@second', 0)); },
      5: function (mv) { rest(5); if (mv) { fill(2, 200); fill(3, Math.max(1500, L(5, '@twenty', 0))); } }, 6: function () { rest(6); }
    } };
  };

  // step 8: the cache keeps the finished work
  S[8] = function () {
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
      1: function (mv) { rest(1); if (!mv) return; k.pulse('m8', mv, [L(1, '@numbers', 0)]); var a = L(1, '@numbers', 0), M = { x: 700, y: 262, z: 40, rx: -12, ry: 8, s: .5, o: 0 }; ['a', 'b'].forEach(function (q, i) { v.move('k8' + q, true, [[0, M], [a + i * 500, M, v.IO], [a + i * 500 + 160, Object.assign({}, M, { x: 730, o: 1 }), v.IO], [a + i * 500 + 900, IN[i]]]); }); },
      2: function (mv) { rest(2); v.glow('k8wr', mv, L(2, '@prompt', 0), 1400); },
      3: function (mv) { rest(3); if (mv) ['p', 'q', 'r'].forEach(function (q, i) { v.move('k8' + q, true, v.slide(OUT[i], L(3, '@text', 0) + i * 220, 560, -160)); }); },
      4: function (mv) { rest(4); v.glow('k8wr', mv, L(4, '@keeps', 0), 1400); }, 5: function () { rest(5); },
      6: function (mv) { rest(6); if (mv) k.pulse('m8', mv, [L(6, '@model', 0)]); }
    } };
  };

  // step 12: the time goes to the end, and the same four questions (real output of w03/usage_log.py)
  S[12] = function () {
    var s = '', X = 96, W = 600, R = 720, RW = 464, G = [['2798', '0'], ['54', '2794'], ['62', '2844'], ['56', '2902']], N = [['Instructions', d.CLI, 2, '@instructions'], ['Long documents', d.CLI, 2, '@documents'], ['The chat until now', d.GREY, 3, '@chat'], ['New question', d.LOC, 3, '@question'], ['Time', d.WARM, 1, '@last']], y = function (i) { return 280 + i * 62; };
    s += w.ide(X, 110, W, 142, 'prompt.py', { on: 0 }, 'Python') + w.src(X + 12, 188, W - 24, 1, C.k('f') + C.s('"Time: ') + '{now}' + C.s('"'), { on: 0, now: ['1@time'] }, 'del') + w.src(X + 12, 226, W - 24, 9, 'question += ' + C.k('f') + C.s('" (Time: ') + '{now}' + C.s(')"'), { on: 1, now: ['1@last'], wait: '@last' }, 'add');
    s += v.scene(N.map(function (q, i) { return v.solid('n12' + i, q[0], 320, 50, ['violet', 'sand', 'sky', 'blue', 'mint'][i], { d: 34, fs: 23 }); }).join('') + v.solid('n12x', 'Time', 320, 50, 'clay', { d: 34, fs: 23 }), { on: 0 }, 'n12c', [2600, '22% 58%']);
    s += part('<path d="M442,' + y(0) + ' h12 V' + (y(2) + 50) + ' h-12" fill="none" stroke="#5E9698" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>', KP({ on: 4, wait: '@start' })) + w.tag('Prefix', 536, y(1) + 25, { on: 4, now: ['4@prefix'], wait: '@prefix' }) + w.txt(476, y(4) + 33, 'Changes each time', { on: 3, wait: '@last' }, { c: 'k' });
    s += w.term(R, 110, RW, 240, 'The same four questions', { on: 5, now: ['5@asks'], wait: 0 }) + w.cmd(R + 12, 172, RW - 24, '$ uv run python shop_chat.py', { on: 5, now: ['5@asks'], wait: 0 }) + G.map(function (g, i) { return w.cmd(R + 12, 210 + i * 36, RW - 24, 'new ' + g[0] + (g[0].length < 3 ? '  ' : '') + '   cached ' + g[1], { on: 5, now: i ? ['5@large'] : [], wait: L(5, '@questions', 0) + i * 300 }); }).join('');
    s += w.tag('From question 2 on: the cache works', R + RW / 2, 386, { on: 5, now: ['5@cache'], wait: '@cache' }) + w.ide(R, 420, RW, 142, 'On Claude: one setting', { on: 6, now: ['6@setting'], wait: '@claude' }) + w.src(R + 12, 498, RW - 24, 1, 'cache_control={', { on: 6, now: ['6@control'], wait: '@control' }) + w.src(R + 12, 534, RW - 24, 2, '  ' + C.s('"type"') + ': ' + C.s('"ephemeral"') + '}', { on: 6, now: ['6@control'], wait: '@control' });
    s += w.note(R + RW, 610, 'Real run on our computer', { on: 5, wait: '@questions' }, 'end');
    var pose = function (i) { return { x: 262, y: y(i) + 27, rx: -14, ry: 6 }; }, rest = function (n) { [0, 1, 2, 3].forEach(function (i) { v.move('n12' + i, false, [[0, pose(n ? i : i + 1)]]); }); v.move('n124', false, [[0, n ? pose(4) : GONE]]); v.move('n12x', false, [[0, n ? GONE : pose(0)]]); };
    var hop = function (i, a) { var p = pose(i); v.move('n12' + i, true, [[0, p], [a, p, v.OUT], [a + 260, Object.assign({}, p, { z: 60, y: p.y - 6 }), v.IO], [a + 860, p]]); };
    return { s: s, go: {
      0: function () { rest(0); },
      1: function (mv) {      // the time leaves the first place, all others move up, and it lands at the end
        rest(1); if (!mv) return; var a = L(1, '@moves', 0), p = pose(0), q = pose(4), out = Object.assign({}, p, { x: 420, z: 120, rz: 4 }), low = Object.assign({}, q, { x: 420, z: 120, rz: -3 });
        [0, 1, 2, 3].forEach(function (i) { v.move('n12' + i, true, [[0, pose(i + 1)], [a + 500 + i * 90, pose(i + 1), v.IO], [a + 1050 + i * 90, pose(i)]]); });
        v.move('n12x', true, [[0, p], [a, p, v.IO], [a + 520, out, v.IO], [a + 1300, low], [a + 1500, Object.assign({}, low, { o: 0 })]]); v.move('n124', true, [[0, Object.assign({}, low, { o: 0 })], [a + 1200, Object.assign({}, low, { o: 0 })], [a + 1400, low, v.IO], [a + 1950, q]]);
      },
      2: function (mv) { rest(2); if (mv) { hop(0, L(2, '@instructions', 0)); hop(1, L(2, '@documents', 0)); } }, 3: function (mv) { rest(3); if (mv) { hop(2, L(3, '@chat', 0)); hop(3, L(3, '@question', 0)); } },
      4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); }
    } };
  };
})();

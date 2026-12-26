/* Steps 9 to 16: the real comparison, one piece at a time, another test, the pull request, the log, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, z = k.z, w = k.work, u = k.dv, v = k.low, t = k.b6, draw = k.draw, part = k.part, label = k.label, text = k.text, L = z.L, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = z.B, KP = z.KP, RED = z.RED, OK = z.OK, NO = z.NO, C = k.tokd, put = t.put, off = t.off, PC = t.PC, CAM = t.CAM;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); };

  // step 9: ten questions for both searches
  S[9] = function () {
    var s = '', base = 540, Z = 300, C = [['o9', '0.90', .9, 'sky', 856, 'Old search'], ['n9', '0.80', .8, 'blue', 1062, 'New search'], ['m9', '0.80', .8, 'hot', 1062, '']], CP = function (c) { return P(c[4], base - c[2] * Z / 2); };
    s += w.term(96, 112, 620, 300, 'Terminal', { on: 2, wait: 0 }) + w.cmd(108, 186, 596, '$ uv run python -m rag.compare', { on: 2, now: ['2@program'], wait: 400 }) + w.cmd(108, 224, 596, '10 customer questions', { on: 3, wait: '@both' }) + w.cmd(108, 260, 596, 'v1 vector  hit@4 10/10   MRR 0.90', { on: 3, now: ['3@ten'], wait: '@same' }) + w.cmd(108, 296, 596, 'v2 hybrid  hit@4 10/10   MRR ' + red('0.80'), { on: 3, now: ['3@ten', '4@falls'], wait: '@same+300' }) + w.cmd(108, 350, 596, '# v1: old search, v2: new search', { on: 3, wait: '@both' });
    s += z.paper(96, 112, 620, 306, 'The questions, and the page with the answer', NAVY, { on: 1, off: 2, wait: '@writes' }) + [['Until when can I pay?', 'cutoff-times.md', '@writes'], ['Can you waive the late fee?', 'late-fees.md', '@ten'], ['How do I turn on autopay?', 'autopay.md', '@each'], ['... and 7 more', '', '@page']].map(function (q, i) { return z.row(96, 214 + i * 52, 620, q[0], q[1], { on: 1, off: 2, wait: q[2] }); }).join('');
    s += w.card(96, 440, 298, ['Ten questions', 'Each with its page'], { on: 1, now: ['1@ten'], wait: '@ten' }, NAVY) + w.card(418, 440, 298, ['Two of ten', 'From place 1 to 2'], { on: 5, now: ['5@moved'], wait: '@two' }, RED);
    s += part(label(406, 580, 'The small tests did not show it'), { on: 6, now: ['6@small'], wait: '@small' }) + part(text(960, 150, 'Mean reciprocal rank', { a: 'middle', s: B.s }), KP({ on: 4, wait: '@number' })) + part('<path d="M756,' + (base + 2) + ' H1184" stroke="#B4C1D6" stroke-width="2"/>', KP({ on: 0 })) + w.who('Olivia', 960, 470, 2.6, { on: 0, off: '4@number', now: ['1@olivia'] });
    s += v.scene(C.map(function (c) { return v.solid(c[0], c[1], 142, c[2] * Z, c[3] === 'hot' ? v.KIND.hot : c[3], { d: 74, fs: 34, r: 18 }); }).join(''), { on: 0 }, 'c9', CAM) + C.slice(0, 2).map(function (c) { return part(text(c[4], base + 42, c[5], { a: 'middle', s: B.s }), KP({ on: 4, wait: '@number' })); }).join('') + w.note(1184, 634, 'Real run: 9 pages, 34 chunks', { on: 3, wait: '@both' }, 'end');
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { put('o9', n >= 4 ? CP(C[0]) : off(CP(C[0]))); put('n9', off(CP(C[1]))); put('m9', n >= 4 ? CP(C[2]) : off(CP(C[2]))); if (n === 4 && mv) { v.move('o9', true, v.drop(CP(C[0]), L(4, '@number'), 700, 100)); var w9 = v.drop(CP(C[1]), L(4, '@number') + 260, 700, 100), e = w9[w9.length - 1][0]; w9.push([Math.max(e + 400, L(4, '@eight') + 500), CP(C[1])]); v.move('n9', true, w9); v.move('m9', true, w9); v.tint('n9', 'm9', w9, Math.max(e, L(4, '@eight')), 380); } }; });
    return { s: s, dy: 2, go: go };
  };

  // step 10: one piece at a time comes on the old bot
  S[10] = function () {
    var s = '', X = 96, W = 700, V = [X + 26, X + 204, X + 420, X + 562], BX = 992, BY = 456, h = '', ON = [0, 1], pc = function (j) { return P(BX, BY - 96 - j * 56); }, F = P(1096, 594), E = P(876, 594);
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="396" rx="16"/><path d="M' + X + ',164 H' + (X + W) + '" stroke="#DCE5F2" stroke-width="2"/>' + ['Piece', 'Test', 'Before', 'After'].map(function (q, i) { return text(V[i], 146, q, { c: 'k' }); }).join(''), KP({ on: 2, wait: 0 }));
    var row = function (i, a, bt, c, d, col, o) { var y = 214 + i * 82; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 36) + '" width="' + (W - 20) + '" height="72" rx="12"/><rect x="' + V[0] + '" y="' + (y - 11) + '" width="22" height="22" rx="7" fill="' + col + '"/>' + text(V[0] + 34, y + 8, a, B) + text(V[1], y + 8, bt), KP({ on: o[0], now: [o[0] + o[1]], wait: o[1] })) + part(text(V[2], y + 8, c), KP({ on: o[2], wait: o[3] })) + part(text(V[3], y + 8, d[0], { s: B.s + ';fill:' + (d[1] === 1 ? '#4C7A57' : d[1] ? '#59636E' : '#8E4636') }), KP({ on: o[4], wait: o[5] })) + (d[1] === 2 ? '' : d[1] ? w.ok(X + W - 34, y, { on: o[4], wait: o[5] }) : w.no(X + W - 34, y, { on: o[4], wait: o[5] })); };
    s += row(0, 'Rewriter', '5 short questions', '4 of 5', ['5 of 5', 1], '#D8C8EF', [2, '@rewriter', 2, '@before', 2, '@five#2']) + row(1, 'Filter', 'The staff code', 'told it', ['stops it', 1], '#E8D7B4', [3, '@filter', 3, '@told', 4, '@stays']) + row(2, 'Gate 1', 'Football', 'stops it', ['no change', 2], '#B1DDC5', [5, '@gate', 5, '@old', 5, '@nothing']) + row(3, 'New search', '10 questions', '0.90', ['0.80', 0], '#5B91E6', [6, '@search', 6, '@number', 6, '@smaller']);
    s += part(label(X + W / 2, 552, 'Two pieces help, two do not'), { on: 6, now: ['6@out'], wait: '@stays' }) + w.note(X, 634, 'Real runs on a laptop', { on: 2, wait: '@five' }) + part(label(BX, 560, 'The old bot'), { on: 1, off: 2, now: ['1@bot'], wait: '@old' });
    h += t.bot('b10', 220, 136, 'white') + ON.map(function (i, j) { return v.solid('p10' + j, PC[i][0], 200, 48, PC[i][1], { d: 64, fs: 24, r: 14 }); }).join('') + v.solid('g10', 'Gate 1', 200, 48, 'mint', { d: 64, fs: 24, r: 14 }) + v.solid('f10', 'Gate 1', 200, 48, 'slate', { d: 64, fs: 24, r: 14 }) + v.solid('x10', 'New search', 200, 48, 'blue', { d: 64, fs: 24, r: 14 }) + v.solid('y10', 'New search', 200, 48, v.KIND.hot, { d: 64, fs: 24, r: 14 });
    s += v.scene(h, { on: 0 }, 'c10', CAM);
    var BP = P(BX, BY), T = pc(2), at = { 2: [0, '@rewriter'], 3: [1, '@filter'] }, need = [2, 3], go = {}, away = function (mv, a1, a2, F, a, e) { var dr = v.drop(T, Math.max(50, a), 680, 110), fl = v.fall(T, F, e, 1000), way = dr.concat(fl.slice(1).filter(function (q) { return q[0] > dr[dr.length - 1][0]; })); v.move(a1, true, way); v.tint(a1, a2, way, e, 300); };
    [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) {
      put('b10', BP); put('g10', off(T)); put('f10', n >= 5 ? E : off(E)); [0, 1].forEach(function (j) { put('p10' + j, n >= need[j] ? pc(j) : off(pc(j))); }); put('x10', off(T)); put('y10', n >= 6 ? F : off(F));
      if (n === 1) t.up(mv, 'b10', BP, L(1, '@old')); if (at[n]) v.move('p10' + at[n][0], mv, v.drop(pc(at[n][0]), L(n, at[n][1]), 680, 120)); if (n === 4) t.up(mv, 'p101', pc(1), L(4, '@filter'));
      if (n === 5 && mv) { var a5 = L(5, '@gate', -200); away(mv, 'g10', 'f10', E, a5, Math.max(a5 + 1100, L(5, '@football'))); }
      if (n === 6 && mv) { var a = L(6, '@search', -200); away(mv, 'x10', 'y10', F, a, Math.max(a + 1000, L(6, '@smaller'))); }
    }; });
    return { s: s, dy: 2, go: go };
  };

  // step 11: another test, with other words
  S[11] = function () {
    var s = '', h = '', TR = [{ x: 640, y: 432, rx: -10, ry: -6 }, { x: 640, y: 560, rx: -10, ry: -6 }], sl = function (d, i) { return v.on(TR[d], { x: -364 + i * 104, y: 0, z: -14 }); }, GOT = [5, 8];
    [0, 1].forEach(function (d) { h += v.glass('w' + 11 + d, 850, 86, '', { d: 60, r: 20, e: 7 }); for (var i = 0; i < 8; i++) h += v.solid('e11' + d + i, i < GOT[d] ? 'Found' : 'Missed', 92, 56, i < GOT[d] ? 'mint' : v.KIND.hot, { d: 34, fs: 21, r: 12 }); });
    s += w.phone(88, 106, 240, { on: 3, off: '5@finds', wait: 0 }, { h: 250, name: 'Bill app' }) + w.chat(88, 106, 240, [{ me: 1, t: 'Can you remove the fee for my overdue bill?', o: { on: 3, off: '5@finds', now: ['3@overdue'], wait: L(3, '@customer') + 400 } }]);
    s += part('<rect class="hl" x="834" y="112" width="350" height="190" rx="18"/>' + k.paper(840, 118, 344, 178, 'late-fees.md', NAVY) + text(866, 214, 'You can ask us to waive') + text(866, 250, 'one <tspan style="font-weight:700">late</tspan> fee.'), KP({ on: 2, now: ['3@late'], wait: '@pages' }));
    s += part(label(590, 182, 'overdue = late?'), { on: 3, now: ['3@late'], wait: '@late' }) + u.duo(400, 214, 380, 'The same words', 'No text with “overdue”', { on: 4, now: ['4@same'], wait: '@same' }, '#C07F6E') + part(label(0, 134, 'It depends on your pages', null, { left: 400 }), { on: 2, now: [], wait: 0 }) + u.duo(96, 118, 560, 'The new search: worse here', 'It depends on your pages and questions', { on: 1, off: 2, now: ['1@search', '1@depends'], wait: 200 }, '#CDB88E');
    s += v.scene(h, { on: 0 }, 'c11', CAM);
    s += part(text(218, 366, 'Same words: 5 of 8', B), KP({ on: 6, wait: '@five' })) + part(text(218, 494, 'Words and meaning: 8 of 8', B), KP({ on: 5, wait: '@finds' })) + w.note(1184, 634, 'Example test of the lesson, with a word list in place of a model', { on: 2, wait: '@test' }, 'end');
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { [0, 1].forEach(function (d) { var b = d ? 5 : 6, wd = d ? '@finds' : '@five', on = n >= b; put('w11' + d, on ? TR[d] : off(TR[d])); if (n === b) v.move('w11' + d, mv, v.slide(TR[d], Math.max(0, L(n, wd) - 500), 600, 160)); for (var i = 0; i < 8; i++) { put('e11' + d + i, on ? sl(d, i) : off(sl(d, i))); if (n === b) v.move('e11' + d + i, mv, v.drop(sl(d, i), L(n, wd) + 100 + i * 110, 460, 100)); } }); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 12: the smaller pull request
  S[12] = function () {
    var s = '', X = 96, W = 724, V = [X + 26, X + 206, X + 440, X + 590], R = [['Rewriter', '5 short questions', '4 of 5', '5 of 5'], ['Filter', 'The staff code', 'told it', 'stops it']];
    s += w.pr(X, 106, W, 318, 'Rewriter and filter', 95, { on: 0, now: ['1@pull'] }) + ['Piece', 'Test', 'Before', 'After'].map(function (q, i) { return w.txt(V[i], 206, q, { on: 1, wait: '@smaller' }, { c: 'k' }); }).join('');
    s += R.map(function (r, i) { var y = 256 + i * 54, wt = ['@rewriter', '@filter'][i]; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 32) + '" width="' + (W - 24) + '" height="48" rx="9"/>' + text(V[0], y, r[0], B), KP({ on: 1, now: ['1' + wt], wait: wt })) + w.txt(V[1], y, r[1], { on: 2, wait: '@test' }) + w.txt(V[2], y, r[2], { on: 2, wait: '@before' }) + w.txt(V[3], y, r[3], { on: 2, wait: '@after' }, z.OK ? { s: z.OK } : B); }).join('');
    s += w.approved(X + 24, 386, 'teammate approved these changes', { on: 3, now: ['3@approves'], wait: '@approves' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="452" width="' + (W + 12) + '" height="104" rx="18"/><rect class="sheet" x="' + X + '" y="458" width="' + W + '" height="92" rx="14"/><text class="mono" x="' + (X + 26) + '" y="498" style="font-size:20px">rag/compare.py</text>' + text(X + 26, 532, 'The ten questions stay for the next change', { c: 'k' }), KP({ on: 5, now: ['5@questions'], wait: '@ten' }));
    s += part(text(1012, 138, 'Each one needs a test', { a: 'middle', s: B.s }), KP({ on: 4, wait: '@wait' })) + w.who('Olivia', 1012, 330, 2.4, { on: 0, off: '4@other', now: ['1@olivia', '2@she'] });
    s += v.scene([2, 3, 4, 5].map(function (i, j) { return v.solid('l12' + j, PC[i][0], 250, 74, PC[i][1], { d: 70, fs: 26, r: 18 }); }).join(''), { on: 0 }, 'c12', CAM);
    var LP = function (j) { return P(1012, 216 + j * 104); }, go = {}; [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { [0, 1, 2, 3].forEach(function (j) { put('l12' + j, n >= 4 ? LP(j) : off(LP(j))); if (n === 4) v.move('l12' + j, mv, v.slide(LP(j), L(4, '@other') + j * 200, 660, 160)); }); }; });
    return { s: s, dy: 2, go: go };
  };

  // step 13: one line of the log
  S[13] = function () {
    var s = '', X = 96, W = 640, RX = 764, RW = 420, y = function (i) { return 186 + i * 42; }, F = [['{"question": "and on weekends?",', '3@question'], [' "search": "What about payment', '3@rewritten'], ['            deadlines on weekends?",', '3@rewritten'], [' "best_cos": 0.705,', ''], [' "retrieved": ["cutoff-times.md#1",', '4@chunks'], ['   "scheduled-payments.md#0", ...],', '4@chunks'], [' "cited": ["cutoff-times.md#1", ...],', '4@name'], [' "note": "ok",', '5@note'], [' "seconds": 7.28}', '6@time']];
    s += w.term(X, 112, W, 452, 'rag/log.jsonl: one line, in rows', { on: 2, now: ['2@log'], wait: 0 }) + F.map(function (f, i) { return w.cmd(X + 12, y(i), W - 24, f[0], { on: 2, now: f[1] ? [f[1]] : [], wait: L(2, '@log') + i * 160 }); }).join('');
    s += [['1. The rewrite', 'Same meaning?', 3, '@compares', '@meaning'], ['2. The chunks', 'The right one, and named?', 4, '@reads', '@right'], ['3. The note', 'Did a gate stop it?', 5, '@note', '@gate'], ['4. The time', 'What does each piece cost?', 6, '@last', '@costs']].map(function (r, i) { return u.duo(RX, 112 + i * 116, RW, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, NAVY, 0, { on: r[2], wait: r[4] }); }).join('');
    s += w.card(RX, 112, RW, ['A customer: wrong answer', 'Where does Olivia look first?'], { on: 0, off: '3@compares', now: ['1@wrong'] }, RED) + w.note(X, 604, 'Real line from the bot of the lesson', { on: 2, wait: '@line' });
    return { s: s, dy: 2 };
  };

  // step 14: how much test
  S[14] = function () {
    return { s: u.when([
      ['Only the look of the chat?', 'For example a new color', 'Yes', 'Look at it one time', 'Then you are done', 2, '@color', 2, '@look', '@done', GREEN],
      ['Search, prompt or model?', 'Each answer can change', 'Yes', 'Your questions, two times', 'Before and after it', 3, '@search', 3, '@questions', '@before', NAVY],
      ['Private data or money?', 'A wrong answer hurts', 'Yes', 'Questions to refuse', 'The bot must say no', 4, '@private', 4, '@add', '@refused', NAVY]
    ]) + part(label(640, 566, 'Ten questions: a difference of one can be luck'), { on: 5, now: ['5@luck'], wait: '@ten' }), dy: 40 };
  };

  S[15] = function () {
    return { s: u.dos([
      ['Keep the old bot', 'Without it, no comparison', 1, '@keep', '@because'],
      ['Ask the same questions', 'Before and after each change', 2, '@same', '@before'],
      ['Take questions from the log', 'The words of your customers', 3, '@take', '@words'],
      ['Write the numbers down', 'Into the pull request', 4, '@numbers', '@pull']], [
      ['Turn on six pieces at once', 'Nobody finds the bad one', 5, '@turn', '@six'],
      ['Keep a piece for its work', 'The numbers decide', 6, '@keep', '@work'],
      ['Trust a good feeling', 'Three questions are too few', 7, '@trust', '@three']]), dy: 4 };
  };

  // step 16: the loop, and your turn
  S[16] = function () {
    var s = '', TY = 420, V = [124, 560, 860], N4 = [['One change', 'violet', 206], ['Same questions', 'sky', 495], ['Two numbers', 'blue', 784], ['Keep or drop', 'mint', 1073]], BP = N4.map(function (q) { return P(q[2], 208); }), wd = ['@change', '@questions', '@numbers', '@keep'], st = [2, 2, 3, 3];
    s += v.scene(N4.map(function (q, i) { return v.solid('a16' + i, q[0], 212, 96, q[1], { d: 74, fs: 25, r: 20 }); }).join(''), { on: 0 }, 'c16', CAM) + [[318, 370], [607, 659], [896, 948]].map(function (q, i) { return w.ar('M' + q[0] + ',208 H' + (q[1] - 14), [q[1], 208], { on: st[i + 1], wait: wd[i + 1] }); }).join('');
    s += w.ar('M1073,276 C1073,366 206,366 206,290', [206, 276], { on: 4, wait: '@next' }, NAVY, { a: 270 }) + part(label(640, 352, 'The log brings the next questions'), { on: 4, now: ['4@log'], wait: '@log' });
    s += part(k.paper(96, TY, 1088, 210, 'Your turn: a bot or a search of your own', NAVY), KP({ on: 5, now: [], wait: 0 }));
    [['Question', 'I sent it at 9 pm. Does today count?', 'Your ten questions', 5, 6, '@questions'], ['Page', 'cutoff-times.md', '?', 5, 6, '@page'], ['Place in the list', '1', '?', 5, 7, '@place']].forEach(function (r, i) { s += w.txt(V[i], TY + 100, r[0], { on: r[3], wait: L(5, '@turn') + i * 160 }, { c: 'k' }) + w.txt(V[i], TY + 142, r[1], { on: r[3], wait: L(5, '@turn') + 300 + i * 160 }) + w.txt(V[i], TY + 184, r[2], { on: r[4], wait: r[5] }, i ? { c: 'badt', s: w.bold } : B); });
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { BP.forEach(function (p, i) { put('a16' + i, p); if (n === 1) v.move('a16' + i, mv, v.drop(p, 150 + i * 200, 620, 110)); if (n === st[i]) t.up(mv, 'a16' + i, p, L(n, wd[i])); }); }; });
    return { s: s, dy: 4, go: go };
  };
})();

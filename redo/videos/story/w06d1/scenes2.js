/* Steps 18 to 24: the merged list, one query in Postgres, forty questions, the test, when to use it, the rules, the whole path */
(function () {
  var k = KIT, S = k.S, t = k.w6, w = k.z, v = k.studio, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = w.KP, RED = w.RED, LN = k.lane, C = k.tokd;
  var L = function (b, q, d) { return k.when(b, q, 0) + (d || 0); }, RIGHT = { s: 'font-weight:650;fill:#4C7A57' }, WRONG = { s: 'font-weight:650;fill:#8E4636' };

  // step 18: two rows of texts, and the merged row below them
  S[18] = function () {
    var s = '', Y = [176, 278, 424], P = { rx: -13, ry: -6 }, at = function (r, i) { return Object.assign({ x: 296 + i * 96 + (r === 2 && i > 3 ? 26 : 0), y: Y[r], z: 0 }, P); }, gone = { x: 500, y: 0, o: 0 }, sol = function (id, q) { return v.solid('m0' + id, q, 86, 54, q === 'R03' ? 'blue' : id.charAt(0) === 'w' ? 'slate' : 'sky', { d: 38, fs: 22, r: 11 }); };
    s += w.txt(96, Y[0] + 8, 'By words', { on: 0, now: [] }, B) + w.txt(96, Y[1] + 8, 'By meaning', { on: 0, now: [] }, B) + w.txt(96, Y[2] + 8, 'Merged', { on: 2, now: [], wait: '@moves' }, B) + [0, 1, 2, 3, 4, 5].map(function (i) { return w.txt(296 + i * 96, 132, i + 1, { on: 0 }, { a: 'middle', c: 'k' }); }).join('');
    s += v.scene(v.shade('m0f', 680, 44, .14) + [0, 1, 2, 3, 4, 5].map(function (i) { return sol('w' + i, ['R06', 'R03'][i] || ''); }).join('') + LN.MEAN.map(function (q) { return sol('a' + q, q); }).join('') + LN.BOTH.map(function (q) { return sol('b' + q, q); }).join('') + v.solid('m0g', '', 16, 116, 'violet', { d: 76, r: 6 }), { on: 0 }, 'm0s', [2600, '42% 42%']);
    s += w.tag('From 6 to 3', 488, 350, { on: 2, now: ['2@three'], wait: '@three' }) + w.txt(440, 510, 'The model reads these four', { on: 4, now: [], wait: '@four' }, { a: 'middle', s: B.s }) + part('<rect class="own" x="246" y="388" width="196" height="78" rx="16" fill="none" stroke="#4680DB" stroke-width="4"/>', KP({ on: 3, off: 4, wait: '@two' })) + w.ltag('On both lists too', 246, 510, { on: 3, off: 4, now: ['3@both'], wait: '@good' });
    s += w.phone(918, 106, 248, { on: 0, now: [] }, { name: 'Support bot' }) + w.chat(918, 106, 248, [{ me: 1, t: 'My payment came back with the code R03. Why?', o: { on: 1, now: ['1@question'], wait: '@question' } }, { t: 'The bank could not find an account with that number.', o: { on: 5, now: ['5@bank'], wait: '@bank' } }]);
    s += k.duoI('llm', 96, 538, 400, 'The same model', 'Only its four texts are new', { on: 5, now: ['5@model'], wait: '@model' }) + w.note(520, 612, 'Real order: nomic-embed-text and BM25', { on: 1, wait: '@both' });
    function rest(n) { v.move('m0f', false, [[0, { x: 540, y: 464, z: -60, o: n > 1 ? 1 : 0 }]]); for (var i = 0; i < 6; i++) v.move('m0w' + i, false, [[0, n > 0 ? at(0, i) : gone]]); LN.MEAN.forEach(function (q, i) { v.move('m0a' + q, false, [[0, n > 0 ? at(1, i) : gone]]); }); LN.BOTH.forEach(function (q, i) { v.move('m0b' + q, false, [[0, n > 1 ? at(2, i) : gone]]); }); v.move('m0g', false, [[0, n > 3 ? Object.assign({}, at(2, 3), { x: 645, y: Y[2] - 8, ry: -30 }) : gone]]); }
    var go = {}; [0, 3, 5].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[1] = function (m) { rest(1); if (!m) return; var a = L(1, '@both', 0); for (var i = 0; i < 6; i++) { v.move('m0w' + i, true, v.drop(at(0, i), a + i * 90, 520, 70)); v.move('m0a' + LN.MEAN[i], true, v.drop(at(1, i), a + 400 + i * 90, 520, 70)); } };
    go[2] = function (m) { rest(2); if (!m) return; var a = L(2, '@moves', 0); LN.BOTH.forEach(function (q, i) { var p = at(1, LN.MEAN.indexOf(q)), e = at(2, i), h = q === 'R03', b = a + (h ? 700 : i * 90); v.move('m0b' + q, true, [[0, Object.assign({}, p, { o: 0 })], [b, Object.assign({}, p, { o: 0 }), v.IO], [b + (h ? 560 : 380), Object.assign({}, P, { x: (p.x + e.x) / 2, y: (p.y + e.y) / 2 - (h ? 20 : 0), z: h ? 130 : 40 }), v.IN], [b + (h ? 1100 : 760), e]]); }); };
    go[4] = function (m) { rest(4); if (!m) return; var a = L(4, '@four', 200), e = Object.assign({}, at(2, 3), { x: 645, y: Y[2] - 8, ry: -30 }); v.move('m0g', true, v.drop(e, a, 520, 120)); };
    return { s: s, dy: 0, go: go };
  };

  // step 19: one query: two lists, one join
  S[19] = function () {
    k.LINES['$ psql help < hybrid.sql'] = k.LINES['$ psql help &lt; hybrid.sql']; // the plain sign, so that the cursor counts one letter for it
    k.dir = 'bot'; var s = '', X = 96, W = 660, R = 776, RW = 408, D = function (n, st, o) { return w.src(X + 12, 318 + (n - 1) * 34, W - 24, n, st, o); };
    s += w.win(X, 106, W, 126, 'Postgres: help_texts', 'postgres', { on: 0, now: ['1@postgres'] }) + [['id', 96, 1, '@texts', 0], ['body', 172, 1, '@texts', 300], ['tsv: words', 274, 3, '@text', 0], ['embedding: pgvector', 458, 2, '@column', 0]].map(function (q) { return part('<rect class="hl" x="' + (q[1] + 14) + '" y="178" width="' + (k.tw(q[0]) + 28) + '" height="42" rx="10"/>' + text(q[1] + 28, 207, q[0], B), KP({ on: q[2], now: q[2] === 2 ? ['2@column'] : q[2] === 3 ? ['3@search'] : [], wait: L(q[2], q[3]) + q[4] })); }).join('');
    s += w.ide(X, 246, W, 346, 'hybrid.sql', { on: 3, now: ['3@query'], wait: '@query' }) + D(1, C.k('WITH') + ' kw ' + C.k('AS') + ' ( ... ' + C.f('ts_rank_cd') + '(tsv, q) ... ),', { on: 3, now: ['3@one#2', '5@rare'], wait: '@one#2' }) + D(2, '     vec ' + C.k('AS') + ' ( ... embedding &lt;=&gt; q ... )', { on: 3, now: ['3@pgvector'], wait: '@pgvector' });
    s += D(3, C.k('SELECT') + ' id, kw.rnk ' + C.k('AS') + ' kw, vec.rnk ' + C.k('AS') + ' vec,', { on: 4, wait: '@joins' }) + D(4, '  ' + C.f('COALESCE') + '(' + C.n('1.0') + ' / (' + C.n('60') + ' + kw.rnk), ' + C.n('0') + ')', { on: 4, now: ['4@adds'], wait: '@adds' }) + D(5, '  + ' + C.f('COALESCE') + '(' + C.n('1.0') + ' / (' + C.n('60') + ' + vec.rnk), ' + C.n('0') + ') ' + C.k('AS') + ' rrf', { on: 4, now: ['4@adds'], wait: L(4, '@adds') + 250 }) + D(6, C.k('FROM') + ' kw ' + C.k('FULL OUTER JOIN') + ' vec ' + C.k('USING') + ' (id)', { on: 4, now: ['4@joins'], wait: '@lists' }) + D(7, C.k('ORDER BY') + ' rrf ' + C.k('DESC LIMIT') + ' ' + C.n('4') + ';', { on: 4, wait: L(4, '@adds') + 600 }) + w.note(X, 622, 'Short form, with a demo table of 4 texts. The full file is on the page', { on: 3, wait: '@query' });
    s += w.term(R, 236, RW, 272, 'Terminal', { on: 4, now: ['4@text'], wait: 0 }) + w.typ('ty19', R + 12, 308, RW - 24, '$ psql help < hybrid.sql', { on: 4, wait: 0 }, L(4, '@joins') - 200, 45) + [' id  | kw | vec |  rrf   ', '-----+----+-----+--------', ' R03 |  1 |   3 | 0.0323', ' R01 |    |   1 | 0.0164', ' R02 |    |   2 | 0.0161', ' fee |    |   4 | 0.0156', '(4 rows)'].map(function (l, i) { return w.cmd(R + 12, 337 + i * 25, RW - 24, l, { on: 4, now: i === 2 ? ['4@text'] : [], wait: L(4, '@place') + 200 + i * 140 }); }).join('');
    s += w.duo(R, 122, RW, 'No new server', 'Texts and numbers in one table', { on: 1, now: ['1@server'], wait: '@server' }, GREEN);
    s += w.duo(R, 518, RW, 'ts_rank: no weight for rare words', 'BM25: extension pg_textsearch', { on: 5, now: ['5@rare', '6@extension'], wait: '@look' }, RED, { on: 6, wait: '@real' });
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 20: the counts of forty questions
  S[20] = function () {
    var s = '', X = 96, W = 600, N = [31, 26, 33], U = 9.2, base = 516, cx = function (i) { return 800 + i * 156; }, at = function (i) { return { x: cx(i), y: base - N[i] * U / 2, z: 0, rx: -8, ry: -11 }; }, gone = { x: 960, y: 0, o: 0 }, Q = [X + 326, X + 438, X + 548];
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="' + (W + 14) + '" height="334" rx="20"/><rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="320" rx="16"/><path d="M' + X + ',176 H' + (X + W) + ' M' + (X + 24) + ',262 H' + (X + W - 24) + ' M' + (X + 24) + ',348 H' + (X + W - 24) + '" stroke="#D5DEEC" stroke-width="1.8"/>' + text(X + 28, 152, 'Right text in first 4', { c: 'k' }), KP({ on: 0, now: ['1@forty'] })) + [['words', 0], ['meaning', 1], ['merge', 2]].map(function (q) { return w.txt(Q[q[1]], 152, q[0], { on: q[1] === 2 ? 4 : 2, wait: ['@words', '@meaning', '@merge'][q[1]] }, { a: 'middle', s: B.s }); }).join('');
    [['20 with a code', [20, 12, 20], 2, '@code', ['@twenty', '@twelve'], '@merge'], ['20 in everyday words', [11, 14, 13], 3, '@everyday', ['@eleven', '@fourteen'], '@merge'], ['All 40', [31, 26, 33], 4, '@merge', ['@merge', '@merge'], '@thirty']].forEach(function (r, i) { var y = 228 + i * 86; s += w.txt(X + 28, y, r[0], { on: i < 2 ? 1 : 4, now: i < 2 ? [r[2] + r[3]] : [], wait: i < 2 ? L(1, '@forty') + i * 260 : r[3] }, i === 2 ? B : {}); r[1].forEach(function (n, j) { var best = n === Math.max.apply(null, r[1]), o = j === 2 ? { on: 4, now: i === 2 ? ['4@thirty'] : [], wait: r[5] } : { on: r[2], now: i < 2 ? [r[2] + r[4][j]] : [], wait: i === 0 && j === 0 ? '@right' : r[4][j] }; s += part('<rect class="hl" x="' + (Q[j] - 38) + '" y="' + (y - 34) + '" width="76" height="50" rx="12"/><text x="' + Q[j] + '" y="' + (y + 2) + '" text-anchor="middle" style="font-size:30px;font-weight:650;fill:' + (best ? '#2F7A54' : '#1B2C52') + '">' + n + '</text>', KP(o)); }); });
    s += v.scene(v.shade('f12f', 520, 56, .16) + ['sky', 'violet', 'blue'].map(function (c, i) { return v.solid('f12' + i, N[i], 126, N[i] * U, c, { d: 74, fs: 34, r: 16 }); }).join(''), { on: 0 }, 'f12s', [2600, '75% 44%']) + ['words', 'meaning', 'merge'].map(function (q, i) { return w.txt(cx(i), 572, q, { on: 4, now: [], wait: '@merge' }, { a: 'middle', s: 'font-weight:650;font-size:25px' }); }).join('');
    s += w.duo(X, 466, W, 'Not the best in each row', 'Count with your own questions', { on: 5, now: ['5@win', '5@count'], wait: '@win' }, '#84749B') + w.note(X, 600, 'Our test: 20 texts, 40 questions', { on: 1, wait: '@forty' });
    function rest(n) { v.move('f12f', false, [[0, { x: 956, y: base + 14, z: -70, o: n > 3 ? 1 : 0 }]]); [0, 1, 2].forEach(function (i) { v.move('f12' + i, false, [[0, n > 3 ? at(i) : gone]]); }); }
    var go = {}; [0, 1, 2, 3, 5].forEach(function (n) { go[n] = function () { rest(n); }; }); go[4] = function (m) { rest(4); if (m) [0, 1, 2].forEach(function (i) { v.move('f12' + i, true, v.drop(at(i), i < 2 ? 150 + i * 220 : L(4, '@thirty', 100), 640, 50)); }); };
    return { s: s, dy: 0, go: go };
  };

  // step 21: the questions as a test, and the pull request
  S[21] = function () {
    k.dir = 'bot'; var s = '', X = 96, W = 640, R = 760, RW = 424, D = function (y, n, st, o) { return w.src(X + 12, y, W - 24, n, st, o); };
    s += w.ide(X, 106, W, 176, 'questions.py', { on: 0, now: ['1@questions'] }) + [['"What does R03 mean?"', '"R03"'], ['"Did you cancel it yourselves?"', '"R06"']].map(function (q, i) { return D(180 + i * 34, i + 1, '(' + C.s(q[0]) + ', ' + C.s(q[1]) + '),', { on: 1, now: ['1@text'], wait: L(1, '@test') + i * 350 }); }).join('') + D(248, 3, C.c('# 38 more'), { on: 1, wait: '@text' });
    s += w.ide(X, 296, W, 176, 'test_search.py', { on: 2, now: ['2@test'], wait: '@test' }) + D(370, 1, 'hits = ' + C.f('sum') + '(right ' + C.k('in') + ' search(q)[:' + C.n('4') + ']', { on: 2, now: ['2@counts'], wait: '@counts' }) + D(404, 2, '           ' + C.k('for') + ' q, right ' + C.k('in') + ' QUESTIONS)', { on: 2, wait: L(2, '@counts') + 250 }) + D(438, 3, C.k('assert') + ' hits &gt;= ' + C.n('33'), { on: 4, now: ['4@lower'], wait: '@thirty' });
    s += w.term(X, 488, W, 136, 'Terminal: the last line, shortened', { on: 2, off: '4@later', now: ['4@thirty'], wait: 0 }) + w.typ('ty21', X + 12, 560, W - 24, '$ uv run pytest test_search.py', { on: 2, off: '4@later', wait: 0 }, L(2, '@test'), 45) + w.cmd(X + 12, 596, W - 24, '<tspan fill="#7FD88F">1 passed</tspan>', { on: 4, off: '4@later', wait: '@thirty' });
    s += w.duo(X, 494, W, 'A later change makes it lower?', 'The test fails', { on: 4, now: ['4@fails'], wait: '@later' }, RED, { on: 4, wait: '@fails' });
    s += w.paper(R, 106, RW, 190, 'Right text in the first 4', '#5E9698', { on: 3, now: [], wait: 0 }) + w.row(R, 208, RW, 'Only meaning', '26 of 40', { on: 3, now: ['3@twenty'], wait: '@meaning' }) + w.row(R, 258, RW, 'With the merge', '33 of 40', { on: 4, now: ['4@thirty'], wait: '@merge' }, RIGHT);
    // the mark of the pull request is a part of its own: Open, and then Merged when Sam closes the issue
    var open = '', pr = w.pr(R, 316, RW, 118, 'Hybrid search', 18, { on: 5, now: ['5@pull'], wait: '@teammate' }).replace(/<rect [^>]*height="32" rx="16"[^>]*>[\s\S]*?Open<\/text>/, function (q) { open = q; return ''; });
    if (!open) throw new Error('no mark Open in the pull request');
    s += pr + part(open, KP({ on: 5, off: '5@sam', wait: '@teammate' })) + part('<rect x="' + (R + RW - 122) + '" y="328" width="106" height="32" rx="16" fill="#8250DF"/><text x="' + (R + RW - 69) + '" y="351" text-anchor="middle" style="font-size:20px;font-weight:600;fill:#fff">Merged</text>', KP({ on: 5, wait: '@sam+300' })) + w.approved(R + 22, 402, 'A teammate approved it', { on: 5, now: [], wait: '@yes' }) + w.issue(R, 454, RW, 136, 'Bot does not know R03', 17, { on: 5, now: ['5@closes'], wait: '@closes' }, { repo: 'pay-app / support-bot', state: 'closed' });
    return k.typed({ s: s, dy: 2 }, 5);
  };

  // step 22: when you need both searches
  S[22] = function () {
    var X = 146, W = 540, RX = 800, RW = 384, s = w.who('Sam', 640, 420, 2.6, { on: 0, off: 2, now: [] }) + w.ltag('One search, or both?', 720, 210, { on: 1, off: 2, now: ['1@hybrid'], wait: '@need' });
    [['Codes or names, and everyday words', 'Support, products, orders', 'Hybrid search', 'Both, then the merge', 2, '@codes', '@both', NAVY], ['Only everyday words', 'People describe a problem', 'Search by meaning', 'Often enough', 3, '@everyday', '@search', NAVY], ['One exact order in a table', 'You have the full number', 'A database query', 'WHERE id = ...', 4, '@exact', '@query', GREEN], ['All texts fit into one prompt', 'Such as ten short pages', 'No search', 'Send all of them', 5, '@fit', '@need', GREEN]].forEach(function (r, i) { var y = 112 + i * 124;
      s += w.num(112, y + 47, i + 1, { on: 2, wait: 200 + i * 150 }) + w.duo(X, y, W, r[0], r[1], { on: 2, now: [r[4] + r[5]], wait: 200 + i * 150 }, r[7] === GREEN ? GREEN : '#8DA3C4') + w.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], { on: r[4], wait: r[6] }) + w.duo(RX, y, RW, r[2], r[3], { on: r[4], now: [r[4] + r[6]], wait: r[6] }, r[7] === GREEN ? '#7FA487' : NAVY); });
    return { s: s, dy: 2 };
  };

  S[23] = function () {
    return { s: w.rules(110, 112, [
      ['Cut all words in the same way', 'The question and the texts', 1, '@cut', '@same'],
      ['Take more than 4 from each list', 'For example 20, then merge', 2, '@take', '@twenty'],
      ['Merge by place', 'The rule is RRF', 3, '@merge', '@place'],
      ['Count after each change', 'With real questions', 4, '@count', '@real']],
      [['Add the two scores', 'Their scales are different', 5, '@add', '@scales'],
      ['Change the number 60 first', 'Look at the two lists', 6, '@change', '@look'],
      ['Call the Postgres search BM25', 'It has no weight for rare words', 7, '@search', '@bm25'],
      ['Trust one good question', 'The next one can fail', 8, '@trust', '@good']]), dy: 4 };
  };

  // step 24: the whole path as blocks: the question, two searches, the merge, four texts
  S[24] = function () {
    var s = '', P = { rx: -11, ry: -8 }, at = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); }, gone = { x: 600, y: 0, o: 0 }, TP = { x: 1042, y: 268, rx: -12, ry: -8 }, tx = function (i) { return v.on(TP, { x: -93 + i * 62, y: 1, z: -14 }); };
    s += w.ar('M262,252 C300,252 296,190 326,190', [338, 190], { on: 2, wait: '@goes' }) + w.ar('M262,284 C300,284 296,348 326,348', [338, 348], { on: 2, wait: '@goes' }) + w.ar('M556,190 C592,190 588,252 616,252', [628, 252], { on: 3, wait: '@merge' }) + w.ar('M556,348 C592,348 588,286 616,286', [628, 286], { on: 3, wait: '@merge' }) + w.ar('M812,268 H866', [878, 268], { on: 4, wait: '@first' });
    s += v.scene(v.solid('h0', 'Question', 156, 84, 'slate', { d: 60, fs: 25, r: 15 }) + v.solid('h1', 'Words', 196, 84, 'blue', { d: 60, fs: 25, r: 15, sub: 'BM25' }) + v.solid('h2', 'Meaning', 196, 84, 'violet', { d: 60, fs: 25, r: 15, sub: 'vectors' }) + v.solid('h3', 'Merge', 166, 104, 'mint', { d: 60, fs: 27, r: 17, sub: 'by place' }) + v.glass('hg', 288, 128, '', { d: 76, r: 26, e: 7 }) + [1, 2, 3, 4].map(function (i) { return v.solid('hx' + i, i, 54, 82, i === 3 ? 'blue' : 'sky', { d: 44, fs: 26, r: 11 }); }).join(''), { on: 0 }, 'h16', [2600, '50% 37%']);
    s += w.txt(1042, 384, 'Four texts for the model', { on: 4, now: [], wait: '@model' }, { a: 'middle', s: B.s }) + part(k.known('llm', 880, 376, 40), KP({ on: 4, wait: '@model' })) + w.txt(720, 356, 'one list', { on: 3, now: [], wait: '@one' }, { a: 'middle', s: B.s });
    s += w.paper(96, 466, 1088, 170, 'Your turn', NAVY, { on: 5, now: [], wait: 0 });
    [['10 questions of users', '5 with a code or a name', 5, '@write'], ['Both searches', 'note the place in each list', 6, '@run'], ['Merge, count again', 'right text in the first 4', 7, '@merge']].forEach(function (r, i) { var x = 112 + i * 354; s += w.num(x + 15, 565, i + 1, { on: r[2], wait: r[3] }) + part('<rect class="hl" x="' + (x + 36) + '" y="538" width="306" height="86" rx="9"/>' + text(x + 46, 574, r[0], B) + text(x + 46, 608, r[1]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); });
    function rest(n) { v.move('h0', false, [[0, at(174, 268)]]); v.move('h1', false, [[0, n > 1 ? at(448, 190) : gone]]); v.move('h2', false, [[0, n > 1 ? at(448, 348) : gone]]); v.move('h3', false, [[0, n > 2 ? at(720, 268) : gone]]); v.move('hg', false, [[0, n > 3 ? TP : gone]]); [1, 2, 3, 4].forEach(function (i) { v.move('hx' + i, false, [[0, n > 3 ? tx(i - 1) : gone]]); }); }
    var go = {}; [0, 1, 5, 6, 7].forEach(function (n) { go[n] = function () { rest(n); }; });
    go[2] = function (m) { rest(2); v.move('h1', m, v.drop(at(448, 190), L(2, '@words', 100), 600, 90)); v.move('h2', m, v.drop(at(448, 348), L(2, '@meaning', 100), 600, 90)); }; go[3] = function (m) { rest(3); v.move('h3', m, v.drop(at(720, 268), L(3, '@merge', 100), 600, 110)); };
    go[4] = function (m) { rest(4); if (!m) return; v.move('hg', true, [[0, Object.assign({}, TP, { o: 0, z: -90 })], [80, Object.assign({}, TP, { o: 0, z: -90 }), v.OUT], [600, TP]]); [1, 2, 3, 4].forEach(function (i) { v.move('hx' + i, true, v.drop(tx(i - 1), 620 + i * 170, 480, 80)); }); };
    return { s: s, dy: 0, go: go };
  };
})();

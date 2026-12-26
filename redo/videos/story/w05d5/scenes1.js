/* Steps 2 to 10: the issue and the log, the swimming competition (one time), the parts, the sum, the length, similarity or distance, the query, the test.
   The numbers are real: nomic-embed-text on six pages, Postgres with pgvector. */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = k.when, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, C = k.tokd, SEA = '#8DA3C4', LEAF = '#93AB90', G = { s: t.bold + ';fill:#4C7A57' }, BAD = { s: t.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; };

  // step 2: the issue, the page with the answer, the log of the search
  S[2] = function () {
    var s = '', X = 96, W = 640, Y = function (i) { return 470 + i * 34; };
    s += w.issue(X, 106, W, 250, 'The bot does not know AutoPay', 48, { on: 0, now: ['2@issue'] }, { repo: 'bill-app / help-bot', by: 'support' }) + w.comment(X + 16, 236, W - 32, 'support', [['When does automatic payment happen?', 'I do not know.', { on: 2, now: ['2@bot'], wait: '@bot' }, '#8E4636']], { on: 2, wait: '@issue' });
    s += w.paper(766, 106, 418, 150, 'autopay.md', LEAF, { on: 3, now: ['3@page', '3@answer'], wait: '@answer' }) + w.txt(790, 206, 'AutoPay runs 2 days', { on: 3, wait: '@answer' }) + w.txt(790, 238, 'before your due date.', { on: 3, wait: '@answer' });
    s += w.who('Daniel', 976, 560, 2.5, { on: 0, now: [1, '3@daniel', '4@he', '6@he'] });
    s += w.term(X, 380, W, 236, 'search.log', { on: 4, now: ['4@log'], wait: '@opens' });
    ['question: When does automatic payment happen?', '1  0.458  cafeteria.md  The office cafeteria ...', '2  0.448  card-fee.md   Debit card payments ...', '3  0.433  accounts.md   You can pay from ...'].forEach(function (l, i) { s += w.cmd(X + 12, Y(i), W - 24, l, { on: 4, now: i === 1 ? ['4@lunch', '5@highest'] : [], wait: L(4, '@log', 0) + 200 + i * 180 }); });
    s += part(label(0, 296, 'What does 0.458 mean?', null, { right: 1184 }), { on: 6, now: ['6@number'], wait: '@number' });
    return { s: s, dy: 4 };
  };

  // step 3: a low time wins, and high points win
  S[3] = function () {
    var s = t.pool(['2@you', '3@you']), X = 744, W = 440;
    s += t.paper(X, 108, W, 236, 'Race: seconds', SEA, o(2, '@race', ['2@race', '4@times'])) + t.race(X, 108, W, [['2', '52'], ['1', '58'], ['3', '71']], { on: 2, wait: '@time', off: '4@high' }) + t.race(X, 108, W, [['3', '71'], ['1', '58'], ['2', '52']], { on: 4, wait: '@high' }, 0, 'bad');
    s += t.paper(X, 372, W, 236, 'Diving: points', LEAF, o(3, '@diving', ['3@diving'])) + t.race(X, 372, W, [['5', '88'], ['4', '74'], ['6', '60']], { on: 3, wait: '@points' });
    s += t.tag('Two kinds of numbers', 230, 520, o(1, '@two', ['1@two'])) + t.tag('Low wins', X + W - 74, 134, o(2, '@lowest', ['2@lowest'], '4@high')) + t.tag('Slowest first', X + W - 90, 134, o(4, '@high', ['5@slowest'])) + t.tag('High wins', X + W - 76, 398, o(3, '@highest', ['3@highest'])) + t.note(X, 634, 'Example numbers', o(2, '@time'));
    return { s: s };
  };

  // step 4: three medals on a slow day, and the limit of the final
  S[4] = function () {
    var s = t.pool([]), X = 744, W = 440;
    s += t.tag('A slow day', 230, 520, o(2, '@slow', ['2@slow', '4@slow']));
    s += t.paper(X, 108, W, 236, 'Race: seconds', SEA, o(0, 0, ['1@medals'])) + [['3', '71'], ['1', '74'], ['5', '80']].map(function (q, i) { var y = 184 + i * 50; return t.chip(X + 20, y, W - 40, '', 'w', o(0), { h: 42 }) + t.txt(X + 80, y + 29, 'Swimmer ' + q[0], o(0)) + t.txt(X + W - 36, y + 29, q[1], o(0), { a: 'end', s: t.bold }) + t.medal(X + 48, y + 21, i + 1, o(1, L(1, '@three', 0) + i * 220, ['2@three'])); }).join('');
    s += t.paper(X, 372, W, 186, 'National final', NAVY, o(3, '@national', ['3@final'])) + t.txt(X + 26, 470, 'Limit: faster than 60 seconds', o(3, '@limit'), B) + t.no(X + 40, 512, o(4, '@nobody')) + t.txt(X + 66, 520, 'Nobody goes to the final', o(4, '@nobody'), {});
    return { s: s + t.note(X, 590, 'Example numbers', o(0)) };
  };

  // step 5: the parts of the competition and the parts of the search
  S[5] = function () {
    var s = '', X = 96, X2 = 560, y = function (i) { return 192 + i * 82; }, R = [['A race', 'One question', '', 1, '@race', '@question', '#D8E3F5'], ['A swimmer', 'One help page', '', 1, '@swimmers', '@pages', '#D8E3F5'], ['The time', 'Distance', 'how far away: low is good', 2, '@time', '@distance', '#DDE9F3'], ['The points', 'Similarity', 'how close: high is good', 3, '@points', '@similarity', '#DDEBDD'], ['Three medals', 'Top k', 'how many pages you keep', 4, '@medals', '@top', '#E7E0F1'], ['The limit', 'Threshold', 'how good a page must be', 5, '@limit', '@threshold', '#F0E6D6']];
    s += w.txt(X + 20, 140, 'The competition', { on: 0 }, B) + w.txt(X2 + 24, 140, 'The search', { on: 0 }, B);
    R.forEach(function (q, i) { var Y = y(i);
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (Y - 38) + '" width="332" height="76" rx="16"/><rect class="sheet" x="' + X + '" y="' + (Y - 32) + '" width="320" height="64" rx="12"/>' + text(X + 24, Y + 8, q[0]), KP({ on: i ? q[3] : 0, now: [q[3] + q[4]], wait: i ? q[4] : 0 }));
      s += w.ar('M430,' + Y + ' H532', [544, Y], { on: q[3], wait: q[5] }) + part('<rect class="hl" x="' + (X2 - 6) + '" y="' + (Y - 38) + '" width="636" height="76" rx="16"/><rect x="' + X2 + '" y="' + (Y - 32) + '" width="624" height="64" rx="12" fill="' + q[6] + '"/>' + text(X2 + 24, Y + 8, q[1], B) + (q[2] ? text(X2 + 210, Y + 8, q[2]) : ''), KP({ on: q[3], now: [q[3] + q[5]], wait: q[5] })); });
    return { s: s };
  };

  // step 6: three numbers for each text, and the sum
  S[6] = function () {
    var s = '', D = k.d3, v = k.studio, X0 = 300, CW = 116, tr = {}, Q = ['0.8', '0.6', '0'], PG = [['Page A', ['0.6', '0.8', '0'], ['0.48', '0.48', '0'], '0.96', 5, '@page', 'mint'], ['Page B', ['1', '0', '0'], ['0.8', '0', '0'], '0.80', 6, '@page', 'sky'], ['Page C', ['0', '0.6', '0.8'], ['0', '0.36', '0'], '0.36', 6, '@page', 'slate']], y = [156, 292, 398, 504], svg = '';
    var cell = function (id, q, c) { return v.solid(id, q, CW - 12, 58, c, { d: 28, fs: 26, r: 12 }); }, at = function (i, yy) { return { x: X0 + i * CW, y: yy, z: 0, rx: -15 }; };
    s += w.txt(96, 164, 'Question', { on: 0 }, B) + w.txt(250, 164, 'When does automatic payment happen?', { on: 0, off: '2@list' }) + w.txt(710, 144, 'Each text is a vector', { on: 2, now: [], wait: '@vector' }, { c: 'k' }) + w.txt(710, 178, 'Example with 3 numbers', { on: 3, wait: '@three' }, { c: 'k' });
    Q.forEach(function (q, i) { var id = 'n6q' + i; svg += cell(id, q, 'blue'); tr[id] = { 0: H0, 2: function () { return v.drop(at(i, y[0]), L(2, '@list', 0) + i * 160, 620, 110); }, 4: function () { var a = L(4, '@multiply', 0) + i * 420; return [[0, at(i, y[0])], [a, at(i, y[0]), v.IO], [a + 300, Object.assign(at(i, y[0]), { y: y[0] + 24, z: 50 }), v.IO], [a + 720, at(i, y[0])]]; } }; });
    PG.forEach(function (p, r) {
      s += w.txt(96, y[r + 1] + 8, p[0], { on: 3, now: [], wait: L(3, '@take', 0) + r * 120 }, B);
      p[1].forEach(function (q, i) { var id = 'n6p' + r + i; svg += cell(id, q, p[6]); tr[id] = { 0: H0, 3: function () { return v.slide(at(i, y[r + 1]), L(3, '@take', 0) + r * 140 + i * 90, 620, 260); } }; if (!r) tr[id][4] = function () { var a = L(4, '@multiply', 0) + i * 420; return [[0, at(i, y[1])], [a, at(i, y[1]), v.IO], [a + 300, Object.assign(at(i, y[1]), { y: y[1] - 24, z: 50 }), v.IO], [a + 720, at(i, y[1])]]; }; });
      s += w.txt(646, y[r + 1] + 8, p[2].join(' + '), { on: r ? 6 : 4, now: r ? [] : ['4@add'], wait: r ? L(6, r === 1 ? '@page' : '@only', 0) : '@add' }) + w.txt(912, y[r + 1] + 8, '=', { on: r ? 6 : 5, wait: r ? L(6, r === 1 ? '@zero' : '@only', 0) : '@zero' });
      s += part('<rect class="hl" x="954" y="' + (y[r + 1] - 32) + '" width="112" height="64" rx="14"/><rect x="960" y="' + (y[r + 1] - 26) + '" width="100" height="52" rx="10" fill="' + (r ? '#E3E9F3' : '#DDEBDD') + '"/>' + text(1010, y[r + 1] + 9, p[3], { a: 'middle', s: t.bold }), KP({ on: r ? 6 : 5, now: r ? [] : ['5@zero', '7@page'], wait: r ? L(6, r === 1 ? '@zero' : '@only', 200) : '@zero' }));
    });
    s += v.scene(svg, { on: 0 }, 'n6', [2600, '32% 30%']) + part(label(1010, 580, 'Dot product'), { on: 7, now: ['7@dot'], wait: '@dot' }) + w.ok(1092, y[1], { on: 7, wait: '@closest' }) + w.ltag('Embedding model', 96, 598, { on: 2, now: ['2@model'], wait: '@model' });
    return { s: s, go: D.play(tr, 7) };
  };

  // step 7: the long vector wins, then all vectors get the length one
  S[7] = function () {
    var D = k.d3, v = k.studio, s = '', tr = {}, O = [150, 500], U = 300, A = [['q', 'Question', .8, .6, 'blue'], ['a', 'Page A', .6, .8, 'mint'], ['b', 'Page B', 1, 0, 'sky']];
    // a thick arrow from the point O: a long solid block, turned; its middle is half its length away from O
    var ARM = function (i, len) { var q = A[i], g = Math.atan2(q[3], q[2]); return { x: O[0] + Math.cos(g) * U * len / 2, y: O[1] - Math.sin(g) * U * len / 2, z: 0, rx: 0, rz: -g * 180 / Math.PI }; };
    var arm = function (id, i, len) { return v.solid(id, '', U * len, 24, A[i][4], { d: 26, r: 12 }); };
    var TIP = function (i, len) { var q = A[i]; return [O[0] + q[2] * U * len, O[1] - q[3] * U * len]; }, nm = function (i, len, op, now) { var p = TIP(i, len); return part(label(0, i === 2 ? p[1] + 38 : p[1] - 26, A[i][1], null, i === 2 ? { right: p[0] + 10 } : { left: p[0] - 30 }), Object.assign({ now: now || [] }, op)); };
    s += v.scene(v.shade('v7s', 460, 40, .14) + arm('v7q', 0, 1) + arm('v7a', 1, 1) + arm('v7b', 2, 1) + arm('v7l', 2, 2), { on: 0 }, 'v7', [2600, '36% 60%']);
    s += nm(0, 1, { on: 0 }) + nm(1, 1, { on: 0 }) + nm(2, 1, { on: 0, off: '1@long' }) + nm(2, 2, { on: 1, off: '5@give', wait: '@long' }, ['1@page', '4@page']) + nm(2, 1, { on: 5, wait: '@one' });
    var X = 830, R = [['Page A', '0.96', '0.96', 'mint'], ['Page B', '0.80', '1.60', 'sky']];
    s += w.paper(X, 112, 354, 226, 'Dot product', NAVY, { on: 0, now: ['3@score'] }) + w.row(X, 218, 354, 'Page A', '0.96', { on: 0 }) + w.row(X, 268, 354, '', '0.80', { on: 0, off: '3@one' }) + w.row(X, 268, 354, '', '1.60', { on: 3, off: 6, now: ['3@one', '4@wins'], wait: '@one' }, { s: BAD.s }) + w.row(X, 268, 354, '', '0.80', { on: 6, wait: 0 }) + part(text(X + 24, 268, 'Page B'), KP({ on: 0 }));
    s += part(text(X + 24, 316, 'Page B wins: it is long', { s: BAD.s }), KP({ on: 4, off: 6, wait: '@wins' })) + part(text(X + 24, 316, 'Page A wins again', G), KP({ on: 6, wait: '@direction' }));
    s += w.card(X, 372, 354, ['Normalize', 'Each vector: length 1'], { on: 5, now: ['5@length', '5@normalizing'], wait: '@length' }) + w.card(X, 490, 354, ['Cosine similarity', 'Only the direction counts', '1: the same direction'], { on: 6, now: ['6@cosine', '7@one'], wait: '@cosine' });
    s += w.tag('The same direction', 460, 590, { on: 2, off: '5@give', now: ['2@same'], wait: '@same' }) + w.tag('Lower than 1: further apart', 420, 590, { on: 7, now: ['7@lower', '7@further'], wait: '@lower' });
    var P1 = ARM(2, 1), P2 = ARM(2, 2), small = function (p, z) { return Object.assign({}, p, { s: z }); };
    tr.v7s = { 0: function () { return [[0, { x: O[0] + 190, y: O[1] + 26, z: -60 }]]; } };
    [['v7q', 0], ['v7a', 1]].forEach(function (q) { tr[q[0]] = { 0: function () { return [[0, ARM(q[1], 1)]]; }, 6: function () { var a = L(6, '@direction', 0) + q[1] * 200, p = ARM(q[1], 1); return [[0, p], [a, p, v.IO], [a + 260, Object.assign({}, p, { z: 60 }), v.IO], [a + 640, p]]; } }; });
    // the long one grows out of the short one, and goes back
    tr.v7b = { 0: function () { return [[0, P1]]; }, 1: function () { var a = L(1, '@long', 0); return [[0, P1], [a + 700, P1], [a + 701, small(P1, .001)]]; }, 5: function () { var a = L(5, '@give', 0); return [[0, small(P1, .001)], [a + 700, small(P1, .001)], [a + 701, P1]]; } };
    tr.v7l = { 0: H0, 1: function () { var a = L(1, '@long', 0); return [[0, Object.assign({}, P1, { s: .5, o: 0 })], [a, Object.assign({}, P1, { s: .5, o: 0 })], [a + 40, Object.assign({}, P1, { s: .5 }), v.IO], [a + 900, P2]]; }, 5: function () { var a = L(5, '@give', 0); return [[0, P2], [a, P2, v.IO], [a + 720, small(P1, .5)], [a + 740, small(P1, .001)], [a + 760, Object.assign({}, P1, { s: .001, o: 0 })]]; } };
    return { s: s, go: D.play(tr, 7) };
  };

  // step 8: one page with two numbers, and two lists with the good end at the other side
  S[8] = function () {
    var D = k.d3, v = k.studio, s = '', tr = {}, X = 96, W = 520, X2 = 664, PG = [['AutoPay', '0.74', '0.26'], ['Cutoff', '0.71', '0.29'], ['Late fee', '0.59', '0.41'], ['Bank', '0.57', '0.43'], ['Card', '0.55', '0.45'], ['Lunch', '0.54', '0.46']], y = function (i) { return 210 + i * 62; }, svg = '';
    s += w.txt(X, 134, 'Similarity: high is good', { on: 0, now: [] }, B) + w.txt(X2, 134, 'Distance: low is good', { on: 2, now: [], wait: '@distance' }, B) + w.txt(X, 164, 'Your own code', { on: 1, wait: '@similarity' }, { c: 'k' }) + w.txt(X2, 164, 'A database', { on: 2, wait: '@database' }, { c: 'k' });
    var row = function (id, q, n, c) { return v.solid(id, '<span style="display:inline-block;width:300px;text-align:left">' + q[0] + '</span><b>' + n + '</b>', 420, 50, c, { d: 34, fs: 24, r: 12 }); }, at = function (x, i) { return { x: x + 214, y: y(i), z: 0, rx: -14, ry: 0 }; };
    PG.forEach(function (q, i) { var c = i ? 'white' : 'blue', j = 5 - i; svg += row('q8a' + i, q, q[1], i ? D.PALE : 'blue') + row('q8b' + i, q, q[2], i ? D.PALE : 'blue');
      tr['q8a' + i] = { 0: H0, 1: function () { return v.slide(at(X, i), L(1, '@number', 0) + i * 130, 620, -260); } };
      tr['q8b' + i] = { 0: H0, 2: function () { return v.slide(at(X2, j), L(2, '@distance', 0) + i * 130, 620, 260); } };
      if (!i) { tr.q8a0[4] = tr.q8a0[6] = null; } });
    var hop = function (p, a) { return [[0, p], [a, p, v.IO], [a + 260, Object.assign({}, p, { z: 60 }), v.IO], [a + 680, p]]; };
    tr.q8a0[4] = function () { return hop(at(X, 0), L(4, '@autopay', 0)); }; tr.q8a0[6] = function () { return hop(at(X, 0), L(6, '@highest', 0)); }; tr.q8b0[5] = function () { return hop(at(X2, 5), L(5, '@distance', 0)); }; tr.q8b0[6] = function () { return hop(at(X2, 5), L(6, '@lowest', 0)); };
    s += v.scene(svg, { on: 0 }, 'q8', [2600, '50% 40%']);
    s += w.tag('distance = 1 − similarity', 640, 612, { on: 3, off: '5@distance', now: ['3@one'], wait: '@one' }) + w.tag('1 − 0.74 = 0.26', 640, 612, { on: 5, now: ['5@distance', '5@point'], wait: '@distance' }) + w.tag('Best', X + 474, y(0) + 2, { on: 1, now: ['6@highest'], wait: '@high' }) + w.tag('Best', X2 + 474, y(5) + 2, { on: 2, now: ['6@lowest'], wait: '@low' }) + w.note(1184, 636, 'Real numbers, high to low', { on: 1, wait: '@number' }, 'end');
    return { s: s, go: D.play(tr, 6) };
  };

  // step 9: the query, the result, one wrong word
  S[9] = function () {
    var s = '', X = 96, W = 600, y = function (i) { return 182 + i * 40; }, RX = 730, RW = 454, K = C.k;
    var line = function (i, h, op, kind) { return w.src(X + 12, y(i), W - 24, i + 1, h, op, kind); };
    s += w.ide(X, 106, W, 270, 'find_pages.py', { on: 0, now: ['1@query'] }, 'the search of the bot');
    s += line(0, K('SELECT') + ' source,', { on: 0 }) + line(1, '       embedding &lt;=&gt; q ' + K('AS') + ' score', { on: 0, off: '5@real', now: ['2@distance', '2@score'] }) + line(1, '       embedding &lt;=&gt; q ' + K('AS') + ' distance', { on: 5, now: ['5@real'], wait: '@real' }) + line(2, K('FROM') + ' help_pages', { on: 0 });
    s += line(3, K('ORDER BY') + ' score ' + K('DESC'), { on: 0, off: '5@takes', now: ['3@sorts', '3@high'] }) + line(3, K('ORDER BY') + ' distance', { on: 5, now: ['5@takes', '6@lowest'], wait: '@takes' }) + line(4, K('LIMIT') + ' ' + C.n('3'), { on: 0 });
    s += w.term(RX, 106, RW, 200, 'Result, old query', { on: 4, now: ['4@largest'], wait: 0 }) + [['0.458  cafeteria.md', 1], ['0.448  card-fee.md'], ['0.433  accounts.md']].map(function (q, i) { return w.cmd(RX + 12, 176 + i * 38, RW - 24, q[0], { on: 4, now: q[1] ? ['4@lunch'] : [], wait: L(4, '@page', 0) + i * 150 }, q[1]); }).join('');
    s += w.term(RX, 330, RW, 200, 'Result, new query', { on: 6, now: ['6@now'], wait: 0 }) + [['0.258  autopay.md', 1], ['0.290  cutoff.md'], ['0.412  late-fee.md']].map(function (q, i) { return w.cmd(RX + 12, 400 + i * 38, RW - 24, q[0], { on: 6, now: q[1] ? ['6@autopay', '6@lowest'] : [], wait: L(6, '@now', 0) + 200 + i * 150 }); }).join('');
    s += w.card(X, 400, 288, ['&lt;=&gt; in Postgres', 'Cosine distance', 'Low is good'], { on: 2, now: ['2@cosine'], wait: '@postgres' }, GREEN) + w.card(X + 312, 400, 288, ['DESC', 'From high to low', 'Wrong for a distance'], { on: 3, now: ['3@high'], wait: '@high' }, RED);
    s += part(label(0, 584, 'One word was wrong', null, { left: X }), { on: 5, now: ['5@word'], wait: '@word' }) + w.note(1184, 584, 'Real run with six pages', { on: 4, wait: '@page' }, 'end');
    return { s: s };
  };

  // step 10: the test, its failure, its pass, the pull request
  S[10] = function () {
    var s = '', X = 96, W = 664, y = function (i) { return 178 + i * 38; }, K = C.k, Q = C.s, RX = 784, RW = 400;
    s += w.ide(X, 106, W, 210, 'test_find_pages.py', { on: 0, now: ['1@test'] }) + [['QUESTION = ' + Q('"When does automatic payment happen?"'), 0, ['2@question']], [K('def') + ' ' + C.f('test_the_right_page_comes_first') + '():', 0, []], ['    pages = search(QUESTION)', '@asks', ['2@asks']], ['    ' + K('assert') + ' pages[0][0] == ' + Q('"autopay.md"'), '@checks', ['2@checks']]].map(function (q, i) { return w.src(X + 12, y(i), W - 24, i + 1, q[0], { on: i > 1 ? 2 : 0, now: q[2], wait: q[1] }); }).join('');
    s += w.term(X, 338, W, 262, '$ uv run pytest', { on: 3, wait: 0 }) + w.cmd(X + 12, 404, W - 24, 'old query', { on: 3, wait: '@old' }) + w.cmd(X + 12, 440, W - 24, "assert 'cafeteria.md' == 'autopay.md'", { on: 3, now: ['3@names'], wait: '@names' }, 1) + w.cmd(X + 12, 476, W - 24, '1 failed', { on: 3, now: ['3@fails'], wait: '@fails' }, 1) + w.cmd(X + 12, 526, W - 24, 'new query', { on: 4, wait: '@new' }) + w.cmd(X + 12, 562, W - 24, '1 passed', { on: 4, now: ['4@passes'], wait: '@passes' });
    s += w.who('Daniel', 976, 262, 1.7, { on: 0, off: 5, now: [1] }) + w.pr(RX, 106, RW, 330, 'Sort by distance', 49, { on: 5, now: ['5@pull'], wait: 0 }) + part(text(RX + 22, 200, 'find_pages.py', B) + text(RX + 22, 312, 'test_find_pages.py', B), KP({ on: 5, now: [], wait: '@files' }));
    s += part('<rect x="' + (RX + 22) + '" y="218" width="356" height="30" rx="6" fill="#FBE3DD"/><rect x="' + (RX + 22) + '" y="252" width="356" height="30" rx="6" fill="#DDF1E3"/>' + k.mono(RX + 32, 240, '- ORDER BY score DESC') + k.mono(RX + 32, 274, '+ ORDER BY distance') + '<rect x="' + (RX + 22) + '" y="328" width="356" height="30" rx="6" fill="#DDF1E3"/>' + k.mono(RX + 32, 350, '+ QUESTION = "When ..."'), KP({ on: 5, wait: '@files' }));
    s += w.approved(RX + 24, 404, 'A teammate approved it', { on: 5, wait: '@teammate' }) + part(label(RX + RW / 2, 484, 'The test tells the reason'), { on: 5, now: ['5@reason'], wait: '@reason' });
    return { s: s };
  };
})();

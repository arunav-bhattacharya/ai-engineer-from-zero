/* Steps 2 to 5, 15 and 16: the issue and the log, the swimming competition (one time), the parts, the query, the test.
   The numbers are real: nomic-embed-text on six pages, Postgres with pgvector. */
(function () {
  var k = KIT, S = k.S, t = k.w, w = k.work, o = t.o, L = k.when, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, C = k.tokd, SEA = '#8DA3C4', LEAF = '#93AB90', G = { s: t.bold + ';fill:#4C7A57' }, BAD = { s: t.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; };

  // step 2: the issue, the page with the answer, the log of the search
  S[2] = function () {
    var s = '', X = 96, W = 640, Y = function (i) { return 484 + i * 34; }; k.dir = 'help-bot';
    s += w.issue(X, 106, W, 250, 'The bot does not know AutoPay', 48, { on: 0, now: ['2@issue'] }, { repo: 'bill-app / help-bot', by: 'support' }) + w.comment(X + 16, 236, W - 32, 'support', [['When does automatic payment happen?', 'I do not know.', { on: 2, now: ['2@bot'], wait: '@bot' }, '#8E4636']], { on: 2, wait: '@issue' });
    s += w.paper(766, 106, 418, 150, 'autopay.md', LEAF, { on: 3, now: ['3@page', '3@answer'], wait: '@answer' }) + w.txt(790, 206, 'AutoPay runs 2 days', { on: 3, wait: '@answer' }) + w.txt(790, 238, 'before your due date.', { on: 3, wait: '@answer' });
    s += w.who('Daniel', 976, 560, 2.5, { on: 0, now: [1, '3@daniel', '4@he', '6@he'] });
    s += w.term(X, 380, W, 236, 'Terminal', { on: 4, now: [], wait: 0 }) + w.typ('ty2', X + 12, 450, W - 24, '$ tail -4 search.log', { on: 4, now: ['4@log'], wait: 0 }, 120, 44);
    ['question: When does automatic payment happen?', '1  0.458  cafeteria.md  The office cafeteria ...', '2  0.448  card-fee.md   Debit card payments ...', '3  0.433  accounts.md   You can pay from ...'].forEach(function (l, i) { s += w.cmd(X + 12, Y(i), W - 24, l, { on: 4, now: i === 1 ? ['4@lunch', '5@highest'] : [], wait: L(4, '@search', 0) + i * 160 }); });
    s += part(label(0, 296, 'What does 0.458 mean?', null, { right: 1184 }), { on: 6, now: ['6@number'], wait: '@number' });
    return k.typed({ s: s, dy: 4 }, 6);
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

  // step 15: the query, the result, one wrong word
  S[15] = function () {
    var s = '', X = 96, W = 556, y = function (i) { return 182 + i * 40; }, RX = 676, RW = 508, K = C.k; k.dir = 'help-bot';
    var line = function (i, h, op, kind) { return w.src(X + 12, y(i), W - 24, i + 1, h, op, kind); };
    s += w.ide(X, 106, W, 270, 'find_pages.py', { on: 0, now: ['1@query'] }, 'the search of the bot');
    s += line(0, K('SELECT') + ' source,', { on: 0 }) + line(1, '       embedding &lt;=&gt; q ' + K('AS') + ' score', { on: 0, off: '5@real', now: ['2@distance', '2@score'] }) + line(1, '       embedding &lt;=&gt; q ' + K('AS') + ' distance', { on: 5, now: ['5@real'], wait: '@real' }) + line(2, K('FROM') + ' help_pages', { on: 0 });
    s += line(3, K('ORDER BY') + ' score ' + K('DESC'), { on: 0, off: '5@takes', now: ['3@sorts', '3@high'] }) + line(3, K('ORDER BY') + ' distance', { on: 5, now: ['5@takes', '6@lowest'], wait: '@takes' }) + line(4, K('LIMIT') + ' ' + C.n('3'), { on: 0 });
    s += w.who('Daniel', 930, 330, 2.1, { on: 0, off: '3@good', now: [1] });
    s += w.term(RX, 106, RW, 210, 'Terminal', { on: 4, now: [], wait: 0 }) + w.typ('ty15a', RX + 12, 176, RW - 24, '$ uv run python find_pages.py', { on: 4, wait: 0 }, 80, 42) + [['0.458  cafeteria.md', 1], ['0.448  card-fee.md'], ['0.433  accounts.md']].map(function (q, i) { return w.cmd(RX + 12, 214 + i * 38, RW - 24, q[0], { on: 4, now: q[1] ? ['4@largest', '4@lunch'] : [], wait: L(4, '@largest', 0) + 320 + i * 150 }, q[1]); }).join('');
    s += w.term(RX, 340, RW, 210, 'Terminal', { on: 5, now: [], wait: '@gives' }) + w.typ('ty15b', RX + 12, 410, RW - 24, '$ uv run python find_pages.py', { on: 5, wait: '@gives' }, L(5, '@column', 0) + 200, 42) + [['0.258  autopay.md', 1], ['0.290  cutoff.md'], ['0.412  late-fee.md']].map(function (q, i) { return w.cmd(RX + 12, 448 + i * 38, RW - 24, q[0], { on: 6, now: q[1] ? ['6@autopay', '6@lowest'] : [], wait: L(6, '@now', 0) + 100 + i * 150 }); }).join('');
    s += w.card(X, 400, 268, ['&lt;=&gt; in Postgres', 'Cosine distance', 'Low is good'], { on: 2, now: ['2@cosine'], wait: '@postgres' }, GREEN) + part(k.logo('postgres', X + 238, 432, 30), KP({ on: 2, wait: '@postgres' })) + w.card(X + 288, 400, 268, ['DESC', 'From high to low', 'Wrong for a distance'], { on: 3, now: ['3@high'], wait: '@high' }, RED);
    s += part(label(0, 584, 'One word was wrong', null, { left: X }), { on: 5, now: ['5@word'], wait: '@word' }) + w.note(1184, 584, 'Real run with six pages', { on: 4, wait: '@page' }, 'end');
    return k.typed({ s: s }, 6);
  };

  // step 16: the test, its failure, its pass, the pull request
  S[16] = function () {
    var s = '', X = 96, W = 664, y = function (i) { return 178 + i * 38; }, K = C.k, Q = C.s, RX = 784, RW = 400, TX = X + 462; k.dir = 'help-bot';
    s += w.ide(X, 106, W, 210, 'test_find_pages.py', { on: 0, now: ['1@test'] }) + [['QUESTION = ' + Q('"When does automatic payment happen?"'), 0, ['2@question']], [K('def') + ' ' + C.f('test_the_right_page_comes_first') + '():', 0, []], ['    pages = search(QUESTION)', '@asks', ['2@asks']], ['    ' + K('assert') + ' pages[0][0] == ' + Q('"autopay.md"'), '@checks', ['2@checks']]].map(function (q, i) { return w.src(X + 12, y(i), W - 24, i + 1, q[0], { on: i > 1 ? 2 : 0, now: q[2], wait: q[1] }); }).join('');
    s += w.term(X, 338, W, 262, 'Terminal', { on: 3, wait: 0 }) + w.typ('ty16a', X + 12, 404, 440, '$ uv run pytest', { on: 3, wait: 0 }, 60, 44) + w.cmd(TX, 404, 190, '# old query', { on: 3, wait: '@old' }) + w.cmd(X + 12, 440, W - 24, '1 failed', { on: 3, now: ['3@fails'], wait: '@fails' }, 1) + w.cmd(X + 12, 476, W - 24, "assert 'cafeteria.md' == 'autopay.md'", { on: 3, now: ['3@names'], wait: '@names' }, 1) + w.typ('ty16b', X + 12, 526, 440, '$ uv run pytest', { on: 4, wait: 0 }, 60, 44) + w.cmd(TX, 526, 190, '# new query', { on: 4, wait: '@new' }) + w.cmd(X + 12, 562, W - 24, '1 passed', { on: 4, now: ['4@passes'], wait: '@passes' });
    s += w.who('Daniel', 976, 262, 1.7, { on: 0, off: '4@passes+200', now: [1] }) + w.pr(RX, 106, RW, 330, 'Sort by distance', 49, { on: 5, now: ['5@pull'], wait: 0 }) + part(text(RX + 22, 200, 'find_pages.py', B) + text(RX + 22, 312, 'test_find_pages.py', B), KP({ on: 5, now: [], wait: '@files' }));
    s += part('<rect x="' + (RX + 22) + '" y="218" width="356" height="30" rx="6" fill="#FBE3DD"/><rect x="' + (RX + 22) + '" y="252" width="356" height="30" rx="6" fill="#DDF1E3"/>' + k.mono(RX + 32, 240, '- ORDER BY score DESC') + k.mono(RX + 32, 274, '+ ORDER BY distance') + '<rect x="' + (RX + 22) + '" y="328" width="356" height="30" rx="6" fill="#DDF1E3"/>' + k.mono(RX + 32, 350, '+ QUESTION = "When ..."'), KP({ on: 5, wait: '@files' }));
    s += w.approved(RX + 24, 404, 'A teammate approved it', { on: 5, wait: '@teammate' }) + part(label(RX + RW / 2, 484, 'The test tells the reason'), { on: 5, now: ['5@reason'], wait: '@reason' });
    return k.typed({ s: s }, 5);
  };
})();

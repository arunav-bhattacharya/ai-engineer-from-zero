/* Steps 11 to 18: the hunks, the rest of the file, the crash in two lanes, the score, the recap, the lab. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, C = z.C, BLUE = '#8DA3C4', TEAL = '#5E9698', X = 96, W = 1088;
  var strip = function (x, y, w, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="11" rx="5.5" fill="' + c + '"/>', KP(o)); };

  S[11] = function () {
    var s = '', Y = 112, H = 396;
    s += z.paper(X, Y, 330, H, 'git diff', '#8793AC', { on: 0, now: ['1@change', '2@git'] }) + [0, 1, 2].map(function (i) { var y = 200 + i * 98, w = L(2, '@blocks') + i * 200; return part('<rect class="hl" x="' + (X + 16) + '" y="' + (y - 6) + '" width="298" height="90" rx="12"/><rect x="' + (X + 22) + '" y="' + y + '" width="286" height="78" rx="9" fill="#fff" stroke="' + BLUE + '" stroke-width="1.8"/>' + text(X + 38, y + 30, 'hunk ' + (i + 1), B), KP({ on: 2, wait: w, now: i ? ['3@hunk'] : ['3@hunk', '4@one'] })) + strip(X + 38, y + 50, 220 - i * 40, '#C9D3E4', { on: 2, wait: w }) ; }).join('');
    s += z.ar('M436,239 H484', [496, 239], { on: 4, wait: '@one' }) + z.win(508, Y, 270, H, 'The model', 'model', { on: 0, now: ['4@model', '5@it'] }) + z.net(643, 260, 1, 'n11', { on: 0 }, 0) + z.txt(643, 392, 'reads one hunk', { on: 4, wait: '@hunk' }, { a: 'middle' }) + z.txt(643, 440, 'copies the faulty line', { on: 5, wait: '@copies' }, { a: 'middle', s: B.s });
    s += z.ar('M788,239 H836', [848, 239], { on: 5, wait: '@line' }) + z.paper(860, Y, 324, 186, 'What it gives back', NAVY, { on: 0, now: ['5@line'] }) + part(k.mono(884, 210, 'for i in range(1,'), { cls: 'keep', on: 5, wait: '@faulty' }) + part(k.mono(884, 240, '    len(bills)):'), { cls: 'keep', on: 5, wait: '@faulty' }) + z.txt(884, 278, 'no line number', { on: 6, wait: '@number' }, { s: NO });
    s += z.ar('M1022,304 V320', [1022, 330], { on: 7, wait: '@finds' }, NAVY, { a: 90 }) + z.paper(860, 342, 324, 166, 'What code does', GREEN, { on: 0, now: ['7@code'] }) + z.txt(884, 440, 'finds the copied line', { on: 7, wait: '@finds' }) + z.txt(884, 482, 'line 3', { on: 7, wait: '@counts' }, { s: OK });
    s += z.ltag('A hunk: one block of changed lines', X, 572, { on: 3, now: ['3@hunk'], wait: '@hunk' }) + z.ltag('The model judges, and code counts', 640, 572, { on: 7, now: ['7@counts'], wait: '@counts' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', w = 526, Z = 658;
    s += z.paper(X, 112, w, 226, 'One long text', RED, { on: 0, now: ['2@text'] }) + part(k.mono(X + 24, 214, 'git diff ' + '[name]'), { cls: 'keep', on: 0 }) + z.txt(X + 24, 262, 'A strange name:', { on: 2, wait: '@strange' }) + z.card(X + 210, 238, 260, 40, 'can start a second one', C.r, { on: 2, wait: '@start' }) + z.badge(X + w - 40, 144, 0, { on: 2, wait: '@never' }) + z.txt(X + 24, 314, 'Never build a command this way', { on: 2, wait: '@never' }, { s: NO });
    s += z.paper(Z, 112, w, 226, 'A list of parts', GREEN, { on: 0, now: ['1@careful'] }) + ['git', 'diff', 'name'].map(function (t, i) { return z.card(Z + 24 + i * 128, 190, 112, 48, t, C.b, { on: 0 }); }).join('') + z.txt(Z + 24, 290, 'A name stays a name', { on: 1, wait: '@careful' }, { s: OK }) + z.badge(Z + w - 40, 144, 1, { on: 1, wait: '@careful' });
    s += z.sheet(X, 372, 700, 244, { on: 0, now: ['4@file'] }) + z.txt(X + 26, 416, 'The whole file', { on: 0 }, B) + z.card(X + 26, 440, 420, 56, 'the hunk: the first place', C.b, { on: 0, now: ['4@see'] }) + strip(X + 30, 514, 380, '#D9DFEA', { on: 0 }) + strip(X + 30, 536, 300, '#D9DFEA', { on: 0 }) + z.card(X + 26, 558, 420, 44, 'the second place', C.x, { on: 4, now: ['4@hidden'], wait: '@places' }) + z.txt(X + 470, 474, 'the model sees it', { on: 0 }, { s: OK }) + z.txt(X + 470, 586, 'stays hidden', { on: 4, wait: '@hidden' }, { s: NO });
    s += z.net(1006, 452, .9, 'n12', { on: 0, now: ['4@model', '5@model'] }, 0) + z.tag('The model judges', 1006, 550, { on: 5, now: ['5@model'], wait: '@judge' }) + z.tag('Code counts', 1006, 600, { on: 5, now: ['5@code'], wait: '@count' });
    return { s: s };
  };

  // two workers, one after the other, and the results that Temporal keeps. wait: the time without work
  var lanes = function (wait) {
    var s = '', o = function (a, b, n) { return wait ? { on: 0, now: n || [] } : { on: a, wait: b, now: n || [] }; }, c = function (x, y, w, t, col, op) { return z.card(x, y, w, 46, t, col, op); };
    s += z.sheet(X, 112, W, 180, { on: 0, now: [] }) + z.txt(X + 26, 156, 'The first worker', { on: 0 }, B) + c(X + 26, 206, 200, 'read the change', C.g, { on: 0, now: wait ? [] : ['3@git'] }) + c(X + 262, 176, 180, 'hunk 1', C.b, { on: 0, now: wait ? [] : ['4@work'] }) + c(X + 262, 234, 180, 'hunk 2', C.b, { on: 0, now: wait ? [] : ['4@work'] });
    s += part('<path d="M' + (X + 470) + ',164 V290" stroke="' + RED + '" stroke-width="3" stroke-dasharray="9 7"/>', KP(o(1, '@killed'))) + z.badge(X + 470, 150, 0, o(1, '@killed')) + z.txt(X + 494, 236, 'killed', o(1, '@killed', wait ? ['2@died'] : ['1@killed']), { s: NO });
    s += z.sheet(X, 324, W, 180, { on: 0, now: wait ? ['1@worker'] : ['2@one'] }) + z.txt(X + 26, 368, 'The new worker', { on: 0 }, B);
    return s;
  };

  S[13] = function () {
    var s = lanes(0);
    s += z.sheet(X + 640, 140, 422, 124, { on: 0, now: ['3@temporal'] }) + z.txt(X + 664, 180, 'Temporal has the result', { on: 0 }, B) + z.badge(X + 680, 224, 1, { on: 3, wait: '@result' }) + z.txt(X + 708, 232, 'read the change', { on: 3, wait: '@result' });
    s += z.card(X + 26, 418, 200, 46, 'read: not again', C.n, { on: 3, now: ['3@again'], wait: '@not' }) + z.card(X + 640, 388, 190, 46, 'hunk 1 again', C.b, { on: 4, now: ['4@again'], wait: '@two' }) + z.card(X + 640, 446, 190, 46, 'hunk 2 again', C.b, { on: 4, now: ['4@again'], wait: L(4, '@two') + 200 }) + z.card(X + 262, 418, 180, 46, 'hunk 3', C.g, { on: 5, now: ['5@hunk'], wait: '@started' }) + z.txt(X + 464, 449, 'one time', { on: 5, wait: '@one' }, { s: OK });
    s += z.ltag('We stopped it on purpose', X, 566, { on: 1, now: ['1@purpose'], wait: '@purpose' }) + z.ltag('Only the lost steps run again', X + 380, 566, { on: 4, now: ['4@only'], wait: '@only' });
    return { s: s };
  };

  S[14] = function () {
    var s = lanes(1), a = X + 262;
    s += z.txt(X + 640, 190, 'Temporal does not see it', { on: 2, wait: '@cannot' }, B) + z.txt(X + 640, 236, 'It waits for the time limit', { on: 3, wait: '@waits' });
    s += part('<rect x="' + a + '" y="398" width="560" height="52" rx="9" fill="#F1F3F7"/>', KP({ on: 0 })) + z.txt(X + 26, 432, 'The two hunks', { on: 0, now: ['1@hunks'] }) + z.card(a, 398, 560, 52, 'nothing happens: 5 minutes', C.r, { on: 4, off: '5@now', now: ['4@five', '4@still'], wait: '@five' }) + z.card(a, 398, 224, 52, '2 minutes', C.g, { on: 5, now: ['5@two'], wait: L(5, '@now') + 300 }) + z.card(X + 850, 398, 212, 52, 'hunks 1 and 2', C.b, { on: 4, off: '5@now', wait: '@review' }) + z.card(a + 240, 398, 212, 52, 'hunks 1 and 2', C.b, { on: 5, wait: L(5, '@now') + 700 }) + z.note(a, 484, 'The wait before the two hunks run again', { on: 3, wait: '@waits' });
    s += z.tags(X, 566, [['Each hunk: a step of its own', { on: 6, now: ['6@step'], wait: '@hunk' }], ['The limit: a little above the slowest step', { on: 6, now: ['6@limit'], wait: '@limit' }]]);
    return { s: s };
  };

  // twelve changes of each kind, and one bar
  var set = function (y, t, col, o) { var i, g = ''; for (i = 0; i < 12; i++) g += '<rect x="' + (X + 330 + i * 60) + '" y="' + y + '" width="46" height="40" rx="7" fill="' + col[0] + '" stroke="' + col[1] + '" stroke-width="1.8"/>'; return z.txt(X + 26, y + 28, t, { on: 0 }, B) + part(g, KP(o)); };
  var row = function (y, t, n, col, on, w) { return z.txt(X + 26, y + 26, t, { on: 0 }) + part('<rect x="' + (X + 330) + '" y="' + y + '" width="540" height="38" rx="7" fill="#F1F3F7"/>', KP({ on: 0 })) + part('<rect x="' + (X + 330) + '" y="' + y + '" width="' + n * 15 + '" height="38" rx="7" fill="' + col + '"/>', KP({ on: on, wait: w })) + z.txt(X + 890, y + 27, n + ' of 36', { on: on, wait: w }, B); };

  S[15] = function () {
    var s = '';
    s += z.sheet(X, 112, W, 190, { on: 0, now: ['4@changes'] }) + z.txt(X + 26, 152, 'The test: 24 small changes, 3 runs each', { on: 0 }, B) + set(174, 'With a known fault', C.r, { on: 4, now: ['4@fault'], wait: '@twelve' }) + set(238, 'Good changes', C.g, { on: 4, now: ['4@good'], wait: '@good' });
    s += z.sheet(X, 336, W, 196, { on: 0, now: ['6@faults'] }) + z.txt(X + 26, 382, 'Faults that the model found', { on: 0 }, B) + row(406, 'The small model', 33, NAVY, 6, '@thirty') + row(468, 'The larger model', 19, BLUE, 7, '@nineteen');
    s += z.ltag('Can the team trust it?', X, 588, { on: 2, now: ['2@trust'], wait: '@trust' }) + z.ltag('Only a measurement can say that', X + 290, 588, { on: 3, now: ['3@measurement'], wait: '@measurement' }) + z.note(1184, 596, 'qwen3.5:4b and qwen3.5:9b', { on: 5, wait: '@models' }, 'end');
    return { s: s };
  };

  S[16] = function () {
    var s = '', b = function (y0, t, r, n) { return z.sheet(X, y0, W, 184, { on: 0, now: n }) + z.txt(X + 26, y0 + 40, t, { on: 0 }, B) + r; };
    s += b(112, 'Faults that the model found', row(174, 'The small model', 33, NAVY, 0, 0) + row(236, 'The larger model', 19, BLUE, 0, 0), ['1@better', '5@faults']);
    s += b(320, 'False alarms: good changes that it reported', row(382, 'The small model', 28, RED, 2, '@twenty') + row(444, 'The larger model', 2, '#C98F80', 4, '@two'), ['2@changes', '4@alarms', '7@alarms']);
    s += z.txt(1098, 201, 'better?', { on: 1, off: '2@reported', wait: '@seems' }) + z.txt(1098, 409, 'no use', { on: 3, wait: '@nothing' }, { s: NO }) + z.txt(1098, 471, 'quiet', { on: 5, wait: '@quiet' }, { s: OK });
    s += z.tags(X, 564, [['The report: a comment for a person', { on: 6, now: ['6@comment'], wait: '@comment' }], ['Olivia decides', { on: 6, now: ['6@decides'], wait: '@decides' }], ['Count both numbers', { on: 7, now: ['7@count'], wait: '@count' }]]);
    return { s: s };
  };

  S[17] = function () {
    var s = z.flow(112, 150, [{ t: 'Event', ic: 'serve', sub: ['one commit'], w: 210, g: 58, o: { on: 0, now: ['1@event'] } }, { t: 'The hook', ic: 'code', sub: ['checks, gives an id,', 'replies at once'], w: 250, g: 58, o: { on: 0, now: ['2@hook'] } }, { t: 'The worker', ic: 'model', sub: ['one hunk', 'at a time'], w: 220, g: 58, o: { on: 0, now: ['3@worker'] } }, { t: 'The review', ic: 'chat', sub: ['a person decides'], w: 234, o: { on: 0, now: ['1@review', '6@person'] } }]);
    s += z.atDesk('Olivia', 1040, 440, 1.8, { on: 0, now: ['6@person'] }) + z.tag('Olivia', 1040, 548, { on: 0, now: ['6@person'] }) + z.paper(X, 304, 760, 308, 'Three rules', NAVY, { on: 0 }) + [['The id comes from the commit.', 4, '@make'], ['Never report success for lost work.', 5, '@never'], ['Count false alarms, and let a person decide.', 6, '@count']].map(function (q, i) { var y = 422 + i * 68; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 36) + '" width="' + 736 + '" height="56" rx="8"/>' + text(X + 76, y, q[0]), KP({ on: q[1], now: [q[1]], wait: q[2] })) + z.badge(X + 44, y - 8, 1, { on: q[1], wait: q[2] }); }).join('');
    return { s: s };
  };

  S[18] = function () {
    var s = z.atDesk('Olivia', 290, 380, 2.5, { on: 0, now: ['1@lab'] }) + z.tag('Your turn', 290, 556, { on: 0, now: ['1@lab'] }), Z = 540, V = 644;
    s += z.code(Z, 112, V, 'Terminal', [['uv run python w09/review_sender.py --twice', 2, ['2@send'], '@send']], { on: 0 }, 46);
    s += z.win(Z, 290, V, 260, 'The page of Temporal', 'data', { on: 0, now: ['2@reviews'] }) + z.txt(Z + 26, 392, 'Reviews for this commit', { on: 0 }, B) + part('<text x="' + (Z + 26) + '" y="480" style="font-size:52px;font-weight:650;fill:' + NAVY + '">?</text>', KP({ on: 0 })) + z.txt(Z + 90, 474, 'Count them: one is right', { on: 2, wait: '@count' }, { s: OK });
    return { s: s };
  };
})();
KIT.z.late({"3": ["A file with findings"], "8": ["2  What it says"], "10": ["Reply: error", "Reply: success"], "11": ["What it gives back", "What code does"], "17": ["Three rules"]});

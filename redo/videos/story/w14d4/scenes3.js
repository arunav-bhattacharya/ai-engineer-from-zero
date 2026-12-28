/* Steps 2 and 5 with their new sentences, and the KV cache from the ground up: step 10 key and value, step 11 the work that it saves, step 12 the memory that it needs (128 KB for a token, from labs/w02/model_math.py).
   Colours: teal = key, ochre = value, blue = query, violet = work */
(function () {
  var k = KIT, S = k.S, h = k.h, w = k.work, d = k.d3, n = k.nums, e = k.dw, C = n.C, L = e.L, B = e.B, KP = w.KP, part = k.part, text = k.text, X0 = 96, MB = { a: 'middle', s: B.s }, KC = { a: 'middle', c: 'k' };

  // step 2: the pull request with the question and the long answer
  S[2] = function () {
    var X = 324, W = 860, s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['1@zoe', '4@zoe', '6@zoe'] });
    s += w.pr(X, 110, W, 126, 'Answer policy questions in the chat', 143, { on: 2, now: ['2@pull'], wait: '@pull' }) + w.txt(X + 24, 206, 'The bot reads the help pages. No cache.', { on: 2, wait: '@pull' }) + d.duo(X, 256, W, 'Teammate', 'Why no semantic cache here?', { on: 2, now: ['2@teammate', '5@same'], wait: '@teammate' }, '#84749B', { c: 'k' }, { on: 2, wait: '@why' });
    // what such a cache does: a similar question comes, and the old answer goes out again
    var O = function (z, nw) { return { on: 3, off: 4, now: nw || [], wait: z }; };
    s += part(k.known('cache', X + 40, 446, 58), KP(O('@cache'))) + e.duo(X + 96, 404, 230, 'Old answers', 'kept in the cache', O('@keeps', ['3@keeps', '3@old']), C.ochre) + e.duo(X + 96, 506, 300, 'A similar question', '“Is a late fee normal?”', O('@similar', ['3@similar']), C.blue) + w.ar('M730,548 C790,548 800,446 846,446', [860, 446], O('@gives')) + e.duo(872, 404, 312, 'The old answer', 'It goes out again', O('@again', ['3@again']), C.ochre);
    s += w.paper(X, 366, 545, 160, 'Zoe: 12 lines', '#C48C7D', { on: 4, now: ['4@twelve'], wait: '@twelve' }) + h.raw([0, 1, 2, 3].map(function (i) { return '<rect x="' + (X + 26) + '" y="' + (436 + i * 21) + '" width="' + [500, 470, 506, 330][i] + '" height="10" rx="5" fill="#E3D3CE"/>'; }).join(''), { on: 4, wait: '@lines' }) + w.tag('The same question again', 1036, 446, { on: 5, now: ['5@again'], wait: '@asks' });
    s += d.duo(96, 544, 532, 'She knows the words', 'She cannot yet explain them short', { on: 6, now: ['6@knows', '6@explain'], wait: '@knows' }, '#8DA3C4', { c: 'k' }, { on: 6, wait: '@explain' }) + w.tag('Interview soon', 190, 476, { on: 1, off: 6, now: ['1@interview'], wait: '@interview' });
    return { s: s };
  };

  // step 5: the quiz
  S[5] = function () {
    k.dir = 'interview'; var X = 324, W = 860, s = w.who('Zoe', 190, 280, 1.6, { on: 0, now: ['1@zoe', '3@she', '4@she'] }), c = function (y, t, o, bad) { return w.cmd(X + 12, y, W - 24, bad ? '<tspan fill="#FFA39A">' + t + '</tspan>' : t, o, bad); };
    s += w.term(X, 110, W, 390, 'Terminal of Zoe', { on: 0 }) + w.typ('t5', X + 12, 184, W - 24, '$ uv run python quiz.py --n 5', { on: 1, now: ['1@quiz', '2@five'], wait: 0 }, 420, 46) + c(230, '[1/5] Query expansion evidence', { on: 1, now: ['1@card'], wait: '@card' }) + c(268, '  Answer out loud, then press Return.', { on: 3, now: ['3@answers'], wait: '@answers' }) + c(306, '  Back: Helps weak retrievers, can hurt strong ones', { on: 3, now: ['3@back'], wait: '@back' });
    s += c(344, '  Did you get every point? [y/n] n', { on: 4, now: ['4@yes'], wait: '@say' }, 1) + w.cmd(X + 12, 402, W - 24, '$ uv run python quiz.py --misses', { on: 5, now: ['5@list'], wait: '@list' }) + c(440, '1 miss(es)  Query expansion evidence', { on: 5, now: ['5@missed'], wait: '@missed' }, 1);
    s += [1, 2, 3, 4, 5].map(function (q, i) { return e.at(X + 80 + i * 175, 556, 'Card ' + q, i ? 0 : C.blue, { on: 2, off: 6, now: i ? [] : ['2@one'], wait: L(2, '@five#2') + i * 200 }, 130, 52) + (i ? w.ar('M' + (X + 80 + i * 175 - 106) + ',556 h12', [X + 80 + i * 175 - 80, 556], { on: 2, off: 6, wait: L(2, '@one') + i * 120 }) : ''); }).join('');
    s += w.tag('Limit: one minute', 190, 470, { on: 3, now: ['3@minute'], wait: '@minute' }) + w.tag('Be honest', 190, 520, { on: 4, now: ['4@honest'], wait: '@honest' }) + w.tag('Next time: the missed cards come first', 754, 550, { on: 6, now: ['6@first'], wait: '@next' }) + w.note(1184, 620, 'Real output, shortened', { on: 1, wait: '@card' }, 'end');
    return k.typed({ s: s }, 6);
  };

  // step 10: key, value and query, and what stays in the memory
  S[10] = function () {
    var s = '', cx = [300, 412, 524, 636], N = ['late', 'fee', 'is', 'due'], SH = ['20%', '50%', '10%', '20%'], q = 790, y = [148, 228, 314, 398];
    s += e.sheet(X0, 110, 768, 334, { on: 0 }) + e.tx(120, y[0], 'Token', { on: 0 }, B) + N.map(function (t, i) { return e.at(cx[i], y[0], t, 0, { on: 0, now: ['6@back'] }, 94, 44); }).join('');
    s += e.tx(120, y[1], 'K: key', { on: 1, now: ['1@key'], wait: '@key' }, B) + e.tx(120, y[2], 'V: value', { on: 1, now: ['1@value'], wait: '@value' }, B);
    s += N.map(function (t, i) { return e.at(cx[i], y[1], 'K', C.teal, { on: 2, now: ['2@key', '4@key', '5@key', '6@key'], wait: L(2, '@key') + i * 110 }, 94, 48) + e.at(cx[i], y[2], 'V', C.ochre, { on: 3, now: ['3@value', '4@value', '5@value', '6@value'], wait: L(3, '@value') + i * 110 }, 94, 48) + e.at(cx[i], y[3], SH[i], C.blue, { on: 4, now: ['4@share'], wait: L(4, '@share') + i * 110 }, 94, 44); }).join('');
    s += part('<path d="M716,124 V430" stroke="#C3CDDF" stroke-width="2.4" stroke-dasharray="7 6"/>', KP({ on: 4, wait: '@new' })) + e.at(q, y[0], 'today', C.navy, { on: 4, now: ['4@new'], wait: '@new' }, 104, 44) + e.at(q, y[1], 'Q', C.blue, { on: 4, off: '6@new', now: ['4@query'], wait: '@query' }, 104, 48) + w.ar('M' + q + ',256 C' + q + ',271 780,271 760,271 H266', [252, 271], { on: 4, off: '5@what', wait: '@compares' }, C.blue) + e.tx(120, y[3], 'Its share', { on: 4, wait: '@share' }, B) + e.tx(q, y[3], 'example', { on: 4, now: [], wait: '@share' }, KC);
    s += e.at(q, y[1], 'K', C.teal, { on: 6, now: [], wait: L(6, '@new') + 260 }, 104, 48) + e.at(q, y[2], 'V', C.ochre, { on: 6, now: [], wait: L(6, '@new') + 360 }, 104, 48);
    s += part('<rect class="own" x="236" y="192" width="464" height="158" rx="16" fill="none" stroke="' + C.green + '" stroke-width="4"/>', KP({ on: 5, wait: '@keeps' }));
    s += [['Key', 'What a token is', 2, '@says', C.teal, 2, '@is'], ['Value', 'What it gives to others', 3, '@gives', C.ochre, 3, '@others'], ['The query', 'What it looks for', 4, '@query', C.blue, 4, '@compares']].map(function (r, i) { return e.duo(884, 110 + i * 116, 300, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }, r[4], { on: r[5], wait: r[6] }); }).join('');
    s += e.duo(X0, 460, 532, 'What: it keeps each key and value', 'Attention needs both', { on: 5, now: ['5@keeps'], wait: '@what' }, C.green, { on: 5, wait: '@attention' }) + e.duo(652, 460, 532, 'A token looks only back', 'New tokens do not change the old lists', { on: 6, now: ['6@back', '6@change'], wait: '@looks' }, C.navy, { on: 6, wait: '@change' }) + e.duo(X0, 560, 1088, 'Why: no second calculation', 'So the reply is faster', { on: 7, now: ['7@again'], wait: '@why' }, C.green, { on: 7, wait: '@faster' });
    return { s: s, dy: 0 };
  };

  // step 11: the work, counted in lists
  S[11] = function () {
    var s = '', y = [244, 300, 356], XA = 318, XB = 744, u = 46, cA = 636, cB = 1062, i;
    var cell = function (x, yy, c, o) { return part('<rect class="hl" x="' + (x - 4) + '" y="' + (yy - 22) + '" width="44" height="44" rx="11"/><rect x="' + x + '" y="' + (yy - 18) + '" width="36" height="36" rx="8" fill="' + c + '"/>', KP(o)); }, kept = function (x, yy, o) { return part('<rect class="own" x="' + (x + 1) + '" y="' + (yy - 17) + '" width="34" height="34" rx="8" fill="#F1F6F3" stroke="' + C.green + '" stroke-width="2" stroke-dasharray="5 5"/>', KP(o)); };
    s += e.tx(X0, 134, 'Text', { on: 0, now: ['1@text'] }, B) + ['late', 'fee', 'is'].map(function (t, j) { return e.at(204 + j * 92, 134, t, C.navy, { on: 0, now: j ? [] : ['1@text'] }, 82, 44); }).join('') + e.tx(496, 134, 'Reply', { on: 1, now: ['1@reply'], wait: '@reply' }, B) + [1, 2, 3].map(function (t, j) { return e.at(610 + j * 92, 134, 'new ' + t, C.blue, { on: 1, now: j ? [] : ['1@reply'], wait: L(1, '@reply') + j * 140 }, 82, 44); }).join('');
    s += e.sheet(X0, 172, 1088, 282, { on: 0 }) + e.rule(116, 218, 1048, { on: 0 }) + e.tx(120, 196, 'Tokens to calculate', { on: 0, now: ['1@work'] }, B) + e.tx(450, 196, 'No cache', { on: 0, now: ['2@no'] }, MB) + e.tx(876, 196, 'With the cache', { on: 0, now: ['5@cache'] }, MB) + part('<path d="M702,184 V442" stroke="#DDE4F0" stroke-width="2"/>', KP({ on: 0 })) + y.map(function (yy, r) { return e.tx(120, yy, 'New token ' + (r + 1), { on: 0 }); }).join('');
    // no cache: all lists each time
    [[3, 2, '@three'], [4, 3, '@four'], [5, 3, '@five']].forEach(function (q, r) { for (i = 0; i < q[0]; i++) s += cell(XA + i * u, y[r], C.violet, { on: q[1], now: [q[1] + q[2]], wait: L(q[1], q[2]) + i * 80 - 160 }); s += e.at(cA, y[r], q[0], 0, { on: q[1], now: [q[1] + q[2], '4' + q[2]], wait: q[2] }, 64, 42); });
    s += e.rule(116, 390, 1048, { on: 4, wait: 0 }) + e.tx(120, 422, 'Together', { on: 4, now: [], wait: 0 }, B) + e.tx(cA - 50, 422, '3 + 4 + 5 =', { on: 4, now: [], wait: '@three' }, { a: 'end' }) + e.res(cA, 422, 12, { on: 4, now: ['4@twelve', '7@twelve'], wait: '@twelve' }, 74);
    // with the cache: the old lists stay
    for (i = 0; i < 3; i++) s += cell(XB + i * u, y[0], C.violet, { on: 5, now: ['5@three'], wait: L(5, '@three') + i * 80 });
    s += e.at(cB, y[0], 3, 0, { on: 5, now: ['5@one', '7@three'], wait: '@one' }, 64, 42);
    [1, 2].forEach(function (r) { for (i = 0; i < 2 + r; i++) s += kept(XB + i * u, y[r], { on: 6, now: [], wait: '@after' }); s += cell(XB + (2 + r) * u, y[r], C.violet, { on: 6, now: ['6@own'], wait: L(6, '@adds') + (r - 1) * 200 }) + e.at(cB, y[r], 1, 0, { on: 6, now: ['7@one' + (r > 1 ? '#2' : '')], wait: L(6, '@own') + (r - 1) * 200 }, 64, 42); });
    s += e.ask(cB, 422, { on: 6, off: '7@five', now: ['6@much'], wait: '@how' }, 74, 46) + e.tx(cB - 50, 422, '3 + 1 + 1 =', { on: 7, now: [], wait: '@three' }, { a: 'end' }) + e.res(cB, 422, 5, { on: 7, now: ['7@five'], wait: '@five' }, 74) + part('<rect class="own" x="744" y="466" width="26" height="26" rx="7" fill="#F1F6F3" stroke="' + C.green + '" stroke-width="2" stroke-dasharray="5 5"/>' + text(782, 487, 'kept from before', { c: 'k' }), KP({ on: 6, off: 9, wait: '@after' }));
    s += part('<rect x="' + X0 + '" y="482" width="36" height="36" rx="8" fill="' + C.violet + '"/>' + text(X0 + 50, 508, 'One token: its key and its value'), KP({ on: 1, off: 8, wait: '@case' }));
    // one more token
    s += e.duo(X0, 474, 560, 'A longer reply', 'The difference gets larger', { on: 8, off: 9, now: ['8@longer'], wait: '@longer' }, C.navy, { on: 8, off: 9, wait: '@larger' });
    s += e.sheet(X0, 474, 1088, 72, { on: 9, wait: 0 }) + e.tx(120, 510, 'One more token', { on: 9, now: [], wait: 0 }, B); for (i = 0; i < 6; i++) s += cell(XA + i * u - 6, 510, C.violet, { on: 9, now: ['9@six'], wait: L(9, '@six') - 200 + i * 60 }) + (i < 5 ? kept(XB + i * u, 510, { on: 9, now: [], wait: '@only' }) : cell(XB + i * u, 510, C.violet, { on: 9, now: ['9@one#2'], wait: '@one#2' }));
    s += e.at(cA, 510, 6, 0, { on: 9, now: ['9@six'], wait: '@six' }, 64, 42) + e.at(cB, 510, 1, C.green, { on: 9, now: ['9@one#2'], wait: '@one#2' }, 64, 42) + w.tag('12 tokens, or only 5', 640, 592, { on: 7, now: ['7@not'], wait: '@not' });
    return { s: s, dy: 6 };
  };

  // step 12: the memory, from one token to one user
  S[12] = function () {
    var s = '', i, G = '', y = [286, 348, 410], A = [430, 548, 676, 798, 930];
    s += e.tx(X0, 134, 'One token', { on: 0, now: ['2@one'] }, B) + e.at(290, 134, 'fee', 0, { on: 0, now: ['2@token'] }, 90, 46);
    s += part('<rect class="own" x="' + X0 + '" y="188" width="22" height="22" rx="6" fill="' + C.teal + '"/>' + text(X0 + 32, 207, 'key') + '<rect class="own" x="' + (X0 + 88) + '" y="188" width="22" height="22" rx="6" fill="' + C.ochre + '"/>' + text(X0 + 120, 207, 'value'), KP({ on: 3, wait: '@key' }));
    for (i = 0; i < 32; i++) { var x = 372 + (i % 16) * 38, yy = 114 + Math.floor(i / 16) * 52; s += part('<rect class="own" x="' + x + '" y="' + yy + '" width="34" height="44" rx="8" fill="#F1F4F9" stroke="#C3CDDF" stroke-width="1.4"/>', KP({ on: 3, now: [], wait: L(3, '@thirty') + i * 18 })) + part('<rect class="own" x="' + (x + 5) + '" y="' + (yy + 7) + '" width="24" height="13" rx="4" fill="' + C.teal + '"/>', KP({ on: 3, now: [], wait: L(3, '@key') + i * 12 })) + part('<rect class="own" x="' + (x + 5) + '" y="' + (yy + 24) + '" width="24" height="13" rx="4" fill="' + C.ochre + '"/>', KP({ on: 3, now: [], wait: L(3, '@value') + i * 12 })); }
    s += e.tx(372 + 8 * 38, 236, '32 blocks', { on: 3, now: ['3@blocks'], wait: '@blocks' }, KC) + e.sg(1002, 160, '=', { on: 4, wait: '@one' }) + e.ask(1100, 160, { on: 2, off: '4@one', now: ['2@number'], wait: '@where' }, 150, 50) + e.res(1100, 160, '128 KB', { on: 4, now: ['4@one'], wait: '@one' }, 150);
    s += e.sheet(X0, 252, 1088, 192, { on: 5, wait: 0 }) + e.rule(116, 317, 1048, { on: 5, wait: 0 }) + e.rule(116, 379, 1048, { on: 5, wait: 0 });
    var row = function (r, name, on, a, wa, b, wb, res, wr, onr, cb) { onr = onr || on; var N = wr.length; return e.tx(120, y[r], name, { on: on, now: [], wait: on === 5 ? 0 : wa }, B) + e.at(A[0], y[r], a, 0, { on: on, now: [on + wa], wait: wa }, 166, 44) + e.sg(A[1] - 18, y[r], '×', { on: on, wait: wb }) + e.at(A[2] - 40, y[r], b, cb || 0, { on: on, now: [on + wb], wait: wb }, 170, 44) + e.sg(A[3] - 40, y[r], '=', { on: onr, wait: wr }) + e.res(A[4] - 30, y[r], res, { on: onr, now: [onr + wr], wait: wr }, 216); };
    s += row(0, 'A short text', 5, '1,000 tokens', '@thousand', '128 KB', '@need', '128 MB', '@one#2') + row(1, 'The longest text', 6, '128 times', '@one', '1,000 tokens', '@times', '128,000 tokens', '@long') + row(2, 'Its memory', 7, '128 times', '@one', '128 MB', '@one#2', '16,384 MB', '@sixteen');
    s += e.sg(1032, y[2], '=', { on: 8, wait: '@are' }) + e.at(1108, y[2], '16 GB', C.violet, { on: 8, now: ['8@sixteen#2'], wait: '@sixteen#2' }, 110, 46);
    // from the numbers of one block to 128 KB
    s += e.tx(X0, 300, 'One block: 2 lists × 1,024 numbers × 2 bytes = 4 KB', { on: 4, off: 5, now: ['4@four'], wait: '@each' }) + e.tx(X0, 352, '32 blocks × 4 KB = 128 KB', { on: 4, off: 5, now: [], wait: '@thirty' }, B);
    // the users
    s += e.duo(X0, 474, 1088, 'About 16 GB', 'For one text as long as a thick book', { on: 1, off: 8, now: ['1@sixteen', '7@sixteen'], wait: '@number' }, C.violet, { on: 1, off: 8, wait: '@book' });
    var bx = 330, bw = 284; s += e.tx(X0, 502, 'Example: 32 GB', { on: 8, now: ['9@memory'], wait: '@two' }, B) + part('<rect class="own" x="' + (bx - 8) + '" y="466" width="' + (2 * bw + 16) + '" height="72" rx="15" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="2.4"/>', KP({ on: 8, now: [], wait: '@two' })) + [0, 1].map(function (j) { return e.bar(bx + j * bw + 2, 502, bw - 4, 52, C.violet, 'User ' + (j + 1) + ': 16 GB', { on: 8, now: ['8@need'], wait: L(8, '@two') + 150 + j * 300 }); }).join('') + e.bar(bx + 2 * bw + 18, 502, 258, 52, C.clay, 'User 3: no room', { on: 9, now: ['9@full'], wait: '@each' });
    s += e.duo(X0, 556, 1088, 'The limit: it grows with the text and with each user', 'The memory of the machine is soon full', { on: 9, now: ['9@grows'], wait: '@limit' }, C.clay, { on: 9, wait: '@memory' });
    return { s: s, dy: 0 };
  };
})();

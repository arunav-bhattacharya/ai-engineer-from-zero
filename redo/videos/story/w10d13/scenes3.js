/* Steps 9 and 10: how much luck can do. Step 9: the chance of each score of a prompt that is right for 65% of all messages (binomial, 20 messages): 15 or more in 24.5% of the runs, 19 or more in 0.2%.
   Step 10: five such prompts: 100 experiments, 75, 57, 43, 32 and 24 without a lucky prompt */
(function () {
  var k = KIT, S = k.S, w = k.work, n = k.nums, d = k.dw, C = n.C, L = d.L, B = d.B, KP = w.KP, part = k.part, text = k.text, t = k.g, MB = { a: 'middle', s: B.s }, BLUE = '#7F9CCB', LUCK = C.ochre;

  S[9] = function () {
    var s = '', X = function (q) { return 164 + (q - 7) * 76; }, base = 462, ch, i;
    // the exact chances of 7 to 20 right answers, in 1 of 1,000 runs
    ch = { 7: 4, 8: 14, 9: 34, 10: 69, 11: 116, 12: 161, 13: 184, 14: 171, 15: 127, 16: 74, 17: 32, 18: 10, 19: 2, 20: 0 };
    s += part('<path d="M112,' + (base + 1) + ' H1168" stroke="#4A5876" stroke-width="2.4"/>', KP({ on: 0 }));
    for (i = 7; i <= 20; i++) s += d.at(X(i), base + 32, i, i === 13 ? C.navy : 0, { on: 0, now: i === 13 ? ['2@thirteen'] : i === 15 ? ['5@fifteen'] : i === 19 ? ['6@nineteen'] : [] }, 62, 42);
    s += d.tx(600, base + 72, 'Right answers of 20', { on: 0 }, MB);
    s += part('<path d="M' + (X(15) - 38) + ',196 V' + (base + 56) + '" stroke="#2F6FD6" stroke-width="3" stroke-dasharray="8 7" fill="none"/>', KP({ on: 1, wait: '@margin' })) + part(k.label(0, 176, 'The margin: 15 or more', null, { left: X(15) - 40 }), { on: 1, now: ['1@margin'], wait: '@margin' });
    s += w.ltag('A new prompt, not better at all', 96, 130, { on: 1, now: ['1@better'], wait: '@take' });
    s += d.eq(96, 204, [{ v: '65%', c: C.navy, w: 84, o: { wait: '@sixty' } }, '×', { v: 20, c: 0, w: 70, o: { wait: '@messages' } }, '=', { v: 13, r: 1, w: 80, o: { now: ['2@thirteen'], wait: '@thirteen' } }], { on: 2 }) + d.tx(424, 204, 'on average', { on: 2, now: [], wait: '@average' });
    // two sets, one easy and one hard; they go when the bars come
    s += [[15, 'More easy messages', '@easy', C.teal], [11, 'More hard messages', '@hard', C.violet]].map(function (q, j) { var o = { on: 3, off: 5, now: ['3' + q[2]], wait: q[2] }; return d.bar(X(q[0]) - 31, base - 32, 62, 48, q[3], q[0], o) + d.tx(j ? X(11) : X(15) - 28, base - 82, q[1], Object.assign({}, o, { now: [] }), { a: j ? 'middle' : 'start', s: B.s }); }).join('');
    s += [['M' + (X(13) + 40) + ',300 H' + (X(16) - 26), X(16) - 12, 'up', 0, X(15) + 6], ['M' + (X(13) - 40) + ',300 H' + (X(10) + 26), X(10) + 12, 'down', 180, X(12) - 50]].map(function (q, j) { return w.ar(q[0], [q[1], 300], { on: 4, off: 5, wait: '@' + q[2] }, null, { a: q[3] }) + d.tx(q[4], 272, q[2], { on: 4, off: 5, wait: '@' + q[2] }, MB); }).join('') + d.at(X(13), 300, 'luck', C.ochre, { on: 4, off: 5, now: ['4@luck'], wait: '@luck' }, 72, 44);
    // all possible scores
    for (i = 7; i <= 20; i++) s += ch[i] ? part((i > 14 ? '<rect class="hl" x="' + (X(i) - 34) + '" y="' + (base - Math.max(3, ch[i] * 1.06) - 5) + '" width="68" height="' + (Math.max(3, ch[i] * 1.06) + 8) + '" rx="10"/>' : '') + '<rect x="' + (X(i) - 29) + '" y="' + (base - Math.max(3, ch[i] * 1.06)) + '" width="58" height="' + Math.max(3, ch[i] * 1.06) + '" rx="' + (ch[i] > 12 ? 6 : 1.5) + '" fill="' + (i > 14 ? LUCK : BLUE) + '"/>', KP({ on: 5, now: i > 14 ? ['5@fifteen'] : [], wait: L(5, '@calculated') + (i - 7) * 70 })) : '';
    s += d.tx(112, 330, 'Taller bar: more runs', { on: 5, now: [], wait: '@possible' });
    s += part(k.label(0, 268, '15 or more: 1 of 4 runs', null, { left: X(15) - 20 }), { on: 5, now: ['5@one', '7@win'], wait: '@one' }) + part(k.label(0, 394, '19 or more: 2 of 1,000', null, { right: X(20) + 32 }) + '<path class="lead" d="M' + X(19) + ',418 V' + (base - 10) + '"/>', { on: 6, now: ['6@two'], wait: '@two' });
    s += t.duo(96, 556, 532, 'The short examples: 19', 'They are not only lucky', { on: 7, now: ['7@examples'], wait: '@examples' }, C.green, 0, { on: 7, wait: '@not' }) + t.duo(652, 556, 532, 'A win by two messages', 'It can be luck', { on: 7, now: ['7@win'], wait: '@win' }, C.clay, 0, { on: 7, wait: '@can' });
    return { s: s, dy: -6 };
  };

  S[10] = function () {
    var s = '', X = 96, u = 44, i, ord = [], sd = 7, z, tm = [], left = [75, 57, 43, 32, 24], P = [[3, '@twenty'], [4, '@quarter'], [5, '@each'], [5, '@takes'], [6, '@only']];
    for (i = 0; i < 100; i++) ord.push(i); for (i = 99; i > 0; i--) { sd = (sd * 1103 + 377) % 9973; var j = sd % (i + 1); z = ord[i]; ord[i] = ord[j]; ord[j] = z; }
    for (i = 0; i < 100; i++) tm[ord[i]] = i < 25 ? 0 : i < 43 ? 1 : i < 57 ? 2 : i < 68 ? 3 : i < 76 ? 4 : -1;
    var cell = function (q, c, f, o) { var x = X + 22 + (q % 10) * u, y = 174 + Math.floor(q / 10) * u; return part('<rect x="' + x + '" y="' + y + '" width="37" height="37" rx="8" fill="' + c + '"/>' + (f ? '<path d="M' + (x + 11) + ',' + (y + 19) + ' l6,6 l10,-12" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : ''), KP(o)); };
    s += d.sheet(X, 108, 484, 518, { on: 0 }) + d.tx(X + 24, 142, '100 experiments', { on: 0, now: ['2@hundred'] }, B);
    var cnt = [0, 0, 0, 0, 0];
    for (i = 0; i < 100; i++) { var e = tm[i]; if (e < 0) { s += cell(i, '#A9C0E6', 0, { on: 0, now: [] }); continue; } var at = L(P[e][0], P[e][1]) + (e === 4 ? -500 : 0) + cnt[e]++ * 26; s += cell(i, '#A9C0E6', 0, { on: 0, now: [] }) + cell(i, LUCK, 1, { on: P[e][0], now: [], wait: Math.max(0, at) }); }
    // the table: what each new prompt leaves
    var T = n.table({ x: 612, y: 108, w: 572, rows: ['Prompt 1', 'Prompt 2', 'Prompt 3', 'Prompt 4', 'Prompt 5'], rh: 54, cols: [{ t: 'New prompt', x: 24 }, { t: 'Lucky', x: 230, w: 90 }, { t: 'No luck so far', x: 420, w: 100 }] }), W0 = ['@first', '@second', '@each', '@each', '@five'];
    s += T.sheet({ on: 1, wait: 0 }) + T.names(function (r) { return { on: 1, wait: L(1, '@five') + r * 110 }; }, [['3@first'], ['4@second']]) + T.head(0, { on: 1, wait: 0 }) + T.head(1, { on: 1, now: ['1@margin'], wait: '@margin' }) + T.head(2, { on: 2, now: ['2@no'], wait: '@no' });
    [[25, 3, '@twenty', '@seventy'], [18, 4, '@quarter', '@fifty'], [14, 5, '@quarter', L(5, '@quarter') + 350], [11, 5, '@rest', L(5, '@rest') + 350], [8, 6, '@only', '@twenty']].forEach(function (q, r) {
      s += T.ask(r, 1, { on: 1, off: q[1] + (r === 4 ? '@only' : q[2]), now: [], wait: L(1, '@reach') + r * 60 }) + T.ask(r, 2, { on: 2, off: q[1] + (typeof q[3] === 'number' ? q[2] + '+350' : q[3]), now: r === 4 ? ['5@five'] : [], wait: '@no' });
      s += d.at(T.mid(1), T.Y(r), q[0], LUCK, { on: q[1], now: [q[1] + q[2]], wait: q[2] }, 90) + d.res(T.mid(2), T.Y(r), left[r], { on: q[1], now: [q[1] + (typeof q[3] === 'number' ? q[2] : q[3])], wait: q[3] }, 100);
    });
    s += w.ltag('About a quarter goes away each time', 612, 480, { on: 4, off: 6, now: ['4@quarter', '5@quarter'], wait: '@quarter' });
    s += t.duo(612, 455, 572, '76 of 100: a lucky winner', 'It is not better than the old prompt', { on: 6, now: ['6@seventy', '7@luck'], wait: '@seventy' }, C.clay, 0, { on: 6, wait: '@not' }) + t.duo(612, 559, 572, 'So the winner needs new messages', 'The holdout stays closed until then', { on: 8, now: ['8@winner'], wait: '@winner' }, C.green, 0, { on: 8, wait: '@holdout' });
    return { s: s, dy: -8 };
  };
})();

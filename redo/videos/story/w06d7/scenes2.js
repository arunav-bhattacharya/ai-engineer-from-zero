/* Steps 10 to 17: three steps for an honest answer, the prompt, the lowest score, the source and the claim, the count, framework and cache, the price of a part, the end of the interview. */
(function () {
  var k = KIT, S = k.S, t = k.a1, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, KATE = k.CAST.Kate, tok = k.tok, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  var CB = '#8DA3C4', TEAL = '#5E9698', OL = '#8E9F66', OKF = '#E1ECE2';

  // step 10: name both, say what differs, measure
  S[10] = function () {
    var s = '', X = 300, W = 884, col = function (x, name, o, ids) { return t.sheet(x, 396, 300, 176, o) + t.txt(x + 24, 434, name, { on: o.on, wait: o.wait }, B); };
    s += t.fig(KATE, 176, 420, 1.6, { on: 0, now: ['1@kate', '2@she'] }, {}, 'Kate');
    [['1. Name both results', '2@names', '@names', 'fewer failures, and more failures', '7@name'], ['2. Say what differs', '3@differs', '@says', 'the first search was weak, or strong', '7@differs'], ['3. Say how you measure', '4@measures', '@says', 'on your own questions', '7@measure']].forEach(function (q, i) { var y = 112 + i * 80, n = +q[1][0]; s += t.sheet(X, y, W, 66, { on: n, wait: q[2], now: [q[1], q[4]] }) + t.txt(X + 26, y + 42, q[0], { on: n, wait: q[2] }, B) + t.txt(X + 340, y + 42, q[3], { on: n, wait: '@' + q[1].split('@')[1] }); });
    s += t.sheet(X, 372, W, 212, { on: 5, wait: 0, now: [] }, '#F6F8FC') + part(k.page(X + 82, 450, 1, CB) + k.page(X + 98, 460, 1, CB) + k.page(X + 114, 470, 1, CB) + text(X + 98, 540, 'Own questions', { a: 'middle' }), KP({ on: 5, off: 6, wait: '@own' }));
    [['With reranking', 420, '@with'], ['Without it', 520, '@without']].forEach(function (q) { s += t.ar('M' + (X + 184) + ',' + (q[1] === 420 ? 462 : 486) + ' C' + (X + 230) + ',' + (q[1] === 420 ? 462 : 486) + ' ' + (X + 220) + ',' + (q[1] + 4) + ' ' + (X + 268) + ',' + (q[1] + 4), [X + 280, q[1] + 4], { on: 5, off: 6, wait: q[2] }) + t.ltag(q[0], X + 290, q[1] + 4, { on: 5, off: 6, now: ['5' + q[2]], wait: q[2] }) + t.ar('M' + (X + 510) + ',' + (q[1] + 4) + ' H' + (X + 568), [X + 580, q[1] + 4], { on: 5, off: 6, wait: '@compares' }) + t.ltag('Score', X + 592, q[1] + 4, { on: 5, off: 6, now: ['5@scores'], wait: '@compares' }); });
    s += t.tag('Compare', X + 790, 474, { on: 5, off: 6, now: ['5@compares'], wait: '@compares' });
    s += t.txt(X + 26, 424, 'The same three steps for', { on: 6, wait: '@same' }, B) + [['Query expansion', 0], ['Rerankers of vendors', 236], ['Agents or RAG', 520]].map(function (q, i) { return t.ltag(q[0], X + 26 + q[1], 490, { on: 6, now: ['6@topic'], wait: L(6, '@topic') + i * 180 }); }).join('');
    s += t.card(X, 400, 428, ['One study', 'Reranking: fewer failures'], { on: 0, off: 5, now: ['1@study', '2@both'] }, GREEN) + t.card(X + 456, 400, 428, ['Another study', 'Reranking: more failures'], { on: 0, off: 5, now: ['1@study', '2@both'] }, RED);
    return { s: s };
  };

  // step 11: the prompt from top to bottom
  S[11] = function () {
    var s = '', X = 330, W = 470, Z = 850, R = [['[fees.md#1]', 'The late fee is $30 ...'], ['[codes.md#1]', 'R01 Insufficient funds ...'], ['[codes.md#3]', 'R03 No account found ...'], ['[cutoff.md#0]', 'Pay before the cutoff ...']];
    s += t.fig(KATE, 176, 420, 1.6, { on: 0, now: ['1@kate'] }, {}, 'Kate') + t.paper(X, 108, W, 510, 'The prompt', '#8793AC', { on: 0, now: ['2@prompts'] });
    R.forEach(function (q, i) { var y = 212 + i * 48, w = q[0].length * 13.8; s += part('<path d="M' + (X + 212) + ',' + (y - 8) + ' h' + [210, 180, 220, 190][i] + '" stroke="#D3D8E3" stroke-width="7" stroke-linecap="round"/>', KP({ on: 0 })) + part(k.hi(X + 14, y - 8, 190) + '<text x="' + (X + 24) + '" y="' + y + '" class="mono" style="font-size:20px">' + q[0] + '</text>', { cls: 'code keep', on: 2, now: ['2@ids'], wait: L(2, '@source') + i * 120 }); });
    s += part('<rect class="hl" x="' + (X + 18) + '" y="404" width="434" height="96" rx="10"/><rect class="sheet" x="' + (X + 24) + '" y="410" width="422" height="84" rx="8"/>' + text(X + 42, 446, 'If the docs do not have it, say:') + text(X + 42, 478, "I don't know based on the docs.", B), KP({ on: 3, now: ['3@refusal', '4@sentence'], wait: '@exact' }));
    s += t.txt(X + 26, 540, 'Question: Can I get a waiver?', { on: 0 }, B) + t.note(X + 26, 594, 'Example prompt, shortened', { on: 0 });
    s += t.card(Z, 410, 334, ['Code finds it', 'It never changes'], { on: 4, now: ['4@code'], wait: '@code' }, GREEN) + t.tag('Source ids', Z + 74, 212, { on: 2, off: 5, now: ['2@ids'], wait: '@ids' });
    s += part('<rect x="' + (X - 10) + '" y="232" width="' + (W + 20) + '" height="100" rx="10" fill="none" stroke="' + RED + '" stroke-width="2.6" stroke-dasharray="9 7"/>', KP({ on: 5, wait: '@middle' })) + t.tag('Less attention here', Z + 126, 282, { on: 5, now: ['5@attention'], wait: L(5, '@middle') }) + t.tag('So the best text goes first', Z + 166, 346, { on: 6, now: ['6@rerank'], wait: '@reason' });
    return { s: s };
  };

  // step 12: a lowest score; the log gives the first tests
  S[12] = function () {
    var s = '', X = 96, W = 520, sc = function (v) { return X + 40 + v * 440; }, Z = 680, V = 504, P = [[.86, 'A'], [.71, 'B'], [.62, 'C'], [.34, 'D'], [.21, 'E']], y = 300, QS = ['Late fee?', 'Pay twice?', 'AutoPay?', 'Hello', 'Due date?'];
    s += t.sheet(X, 112, W, 372, { on: 0 }) + t.txt(X + 24, 152, 'Scores of the search results', { on: 0 }, B) + part('<path d="M' + sc(0) + ',' + y + ' H' + sc(1) + '" stroke="#C3CAD8" stroke-width="4" stroke-linecap="round"/>' + text(sc(0), y + 44, '0', { a: 'middle' }) + text(sc(1), y + 44, '1', { a: 'middle' }), KP({ on: 0 }));
    s += P.map(function (p) { return part('<circle cx="' + sc(p[0]) + '" cy="' + y + '" r="11" fill="' + CB + '" stroke="#fff" stroke-width="2"/>', KP({ on: 0 })); }).join('') + part(P.slice(3).map(function (p) { return '<circle cx="' + sc(p[0]) + '" cy="' + y + '" r="12" fill="' + RED + '" stroke="#fff" stroke-width="2"/>'; }).join(''), KP({ on: 2, wait: '@below' }));
    s += part('<path d="M' + sc(.5) + ',226 V372" stroke="' + NAVY + '" stroke-width="3" stroke-dasharray="8 6"/>', KP({ on: 1, wait: '@lowest' })) + t.tag('Lowest score', sc(.5), 204, { on: 1, now: ['1@lowest'], wait: '@lowest' }) + t.tag('Refuse', sc(.24), 400, { on: 2, now: ['2@refuses'], wait: '@refuses' }) + t.tag('Answer', sc(.76), 400, { on: 2, wait: '@refuses' }) + t.note(X + 24, 460, 'Example scores', { on: 0 });
    s += t.paper(Z, 112, 220, 372, 'The log', '#8793AC', { on: 0, now: ['3@work', '5@log'] }) + t.paper(Z + 284, 112, 220, 372, 'Test set', TEAL, { on: 5, wait: 0, now: ['3@evals', '5@test'] });
    for (var i = 0; i < 5; i++) { var yy = 200 + i * 54; s += part('<rect x="' + (Z + 22) + '" y="' + yy + '" width="176" height="38" rx="10" fill="#DCE5F4"/>' + text(Z + 36, yy + 27, QS[i]), KP({ on: 0 })); if (i !== 3) { var ty = 200 + (i > 3 ? 3 : i) * 54; s += part('<rect x="' + (Z + 306) + '" y="' + ty + '" width="142" height="38" rx="10" fill="#DCE5F4"/>' + text(Z + 316, ty + 27, QS[i]) + k.tick(Z + 474, ty + 19), KP({ on: 5, wait: L(5, '@become') + i * 160 })); } }
    s += t.ar('M' + (Z + 230) + ',300 H' + (Z + 262), [Z + 274, 300], { on: 5, wait: '@become' }) + t.card(Z, 520, V, ['Eval: a test that you can repeat', 'It checks an AI feature after each change'], { on: 4, now: ['4@eval'], wait: '@eval' }, TEAL);
    return { s: s };
  };

  // step 13: the id exists, but the text says something else
  S[13] = function () {
    var s = '', X = 96, W = 500, Z = 690, V = 494;
    s += t.sheet(X, 112, W, 168, { on: 0, now: [] }) + part(text(X + 24, 152, 'Answer of the bot', B) + k.msg(X + 24, 178, ['You can ask for two waivers', 'a year [fees.md#1].']).s, KP({ on: 0 }));
    s += t.sheet(Z, 112, V, 168, { on: 0, now: ['2@source'] }) + part(text(Z + 24, 152, 'Source fees.md#1', B) + text(Z + 24, 200, 'The late fee is $30. You can ask') + text(Z + 24, 234, 'for one waiver a year.'), KP({ on: 0 })) + t.ar('M608,196 H664', [676, 196], { on: 1, wait: '@one' });
    s += t.sheet(X, 340, W, 190, { on: 0, now: ['2@code'] }) + part(k.icon('code', X + 42, 382, 1.2) + text(X + 72, 390, 'Code', B) + text(X + 24, 440, 'Does fees.md#1 exist?'), KP({ on: 0 })) + t.ok(X + 440, 432, { on: 2, wait: '@exists' }) + t.tag('Yes', X + 60, 490, { on: 2, now: ['2@exists'], wait: '@exists' });
    s += t.sheet(Z, 340, V, 190, { on: 0, now: ['3@eval'] }) + part(k.icon('data', Z + 42, 382, 1.2) + text(Z + 72, 390, 'Eval', B) + text(Z + 24, 440, 'Does the text support the answer?'), KP({ on: 0 })) + t.no(Z + 440, 432, { on: 3, wait: '@supports' }) + t.tag('No: one waiver, and not two', Z + 200, 490, { on: 3, now: ['3@supports'], wait: '@supports' });
    s += t.note(X, 580, 'Example answer', { on: 0 });
    return { s: s };
  };

  // step 14: a count
  S[14] = function () {
    var s = '', X = 96, i, Z = 640, V = 544, due = [2, 5, 9, 12, 14, 19, 23, 28, 31], hit = [5, 12, 20, 31], cell = function (i) { return [X + 24 + (i % 6) * 72, 184 + Math.floor(i / 6) * 48]; };
    s += part(k.msg(Z, 112, ['How many bills are overdue?'], { fill: '#DCE5F4' }).s, KP({ on: 2, wait: '@how' })) + t.sheet(X, 112, 480, 380, { on: 0 }) + t.txt(X + 24, 154, 'All bills', { on: 0 }, B);
    for (i = 0; i < 36; i++) { var c = cell(i), d = due.indexOf(i) >= 0; s += part('<rect x="' + c[0] + '" y="' + c[1] + '" width="62" height="36" rx="6" fill="' + (d ? '#F4E2DD' : '#fff') + '" stroke="' + (d ? RED : '#C3CAD8') + '" stroke-width="1.6"/><path d="M' + (c[0] + 12) + ',' + (c[1] + 18) + ' h38" stroke="' + (d ? RED : '#D3D8E3') + '" stroke-width="5" stroke-linecap="round"/>', KP({ on: 0 })); if (hit.indexOf(i) >= 0) s += part('<rect x="' + (c[0] - 4) + '" y="' + (c[1] - 4) + '" width="70" height="44" rx="9" fill="none" stroke="' + NAVY + '" stroke-width="3.4"/>', KP({ on: 3, off: '4@needs', wait: L(3, '@few') + hit.indexOf(i) * 100 })); }
    s += part('<rect x="' + (X + 14) + '" y="174" width="452" height="300" rx="12" fill="none" stroke="' + GREEN + '" stroke-width="3.4"/>', KP({ on: 4, wait: '@query' })) + t.note(X, 524, 'Example bills. Brick colour: overdue', { on: 0 });
    s += t.tag('The search: 4 rows', 212, 570, { on: 3, now: ['3@few'], wait: '@few' }) + t.tag('A query: every row', 474, 570, { on: 4, now: ['4@query'], wait: '@query' }) + t.tag('One more tool', Z + 90, 196, { on: 1, off: 5, now: ['1@tool'], wait: '@tool' });
    s += t.card(Z, 252, V, ['The search gives 4 rows', 'Only 3 of them are overdue', 'But all bills together: 9 are overdue'], { on: 3, off: 4, now: ['3@rows'], wait: '@few' }, RED);
    s += t.paper(Z, 236, V, 170, 'Database query', '#8793AC', { on: 4, wait: '@needs', now: ['4@query', '5@model'] }) + t.mono(Z + 24, 334, tok.k('SELECT') + ' count(*) ' + tok.k('FROM') + ' bills', { on: 5, wait: '@writes' }) + t.mono(Z + 24, 374, tok.k('WHERE') + ' status = ' + tok.s("'overdue'"), { on: 5, wait: L(5, '@writes') + 250 });
    s += part('<rect x="' + (Z - 16) + '" y="220" width="' + (V + 26) + '" height="202" rx="16" fill="none" stroke="' + NAVY + '" stroke-width="4"/>', KP({ on: 5, wait: '@walls' })) + t.txt(Z, 470, 'The walls', { on: 5, wait: '@walls' }, B) + [['Read only', '@read', 0], ['Row limit', '@rows', 152], ['Time limit', '@time', 302]].map(function (q) { return t.ltag(q[0], Z + q[2], 516, { on: 6, now: ['6' + q[1]], wait: q[1] }); }).join('');
    return { s: s };
  };

  // step 15: a framework, a cache with three checks
  S[15] = function () {
    var s = '', X = 96, W = 500, Z = 640, V = 544;
    s += t.paper(X, 112, W, 436, 'Framework', OL, { on: 0, now: ['1@framework'] }) + t.txt(X + 26, 214, 'Own code', { on: 2, wait: '@saves' }) + t.bar(X + 26, 228, 440, 34, CB, { on: 2, wait: '@saves' }) + t.txt(X + 26, 304, 'With a framework: about half', { on: 2, wait: '@half' }) + t.bar(X + 26, 318, 220, 34, OL, { on: 2, wait: '@half' });
    s += t.txt(X + 26, 402, 'Hidden choices (LlamaIndex)', { on: 2, wait: '@hides' }, B) + t.ltag('2 pieces', X + 26, 448, { on: 2, now: ['2@pieces', '3@choices'], wait: '@many' }) + t.ltag('1,024 tokens each', X + 160, 448, { on: 2, now: ['3@choices'], wait: '@pieces' }) + t.tag('Kate checks them', X + W / 2, 508, { on: 3, now: ['3@kate'], wait: '@checks' });
    s += t.paper(Z, 112, V, 436, 'Cache: earlier answers', TEAL, { on: 4, wait: 0, now: ['4@cache'] }) + part(k.msg(Z + 24, 196, ['How much is the late fee?'], { fill: '#DCE5F4' }).s, KP({ on: 4, wait: 0 })) + part(k.msg(Z + 24, 252, ['The late fee is $30.'], { fill: OKF }).s + text(Z + 290, 283, 'an old answer'), KP({ on: 4, wait: '@answers' })) + t.txt(Z + 26, 342, 'Safe only when', { on: 5, wait: '@safe' }, B);
    s += [['The question is close enough', 6, '@close', '@question'], ['The reader has the same rights', 7, '@rights', '@reader'], ['Each source is still current', 8, '@current', '@source']].map(function (q, i) { var y = 392 + i * 54; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 33) + '" width="' + (V - 24) + '" height="48" rx="8"/><rect x="' + (Z + 28) + '" y="' + (y - 23) + '" width="30" height="30" rx="6" fill="#fff" stroke="#B9C1D0" stroke-width="1.6"/>' + text(Z + 76, y, q[0]), KP({ on: 5, now: [q[1] + q[3]], wait: L(5, '@three') + i * 150 })) + t.ok(Z + 42, y - 8, { on: q[1], wait: q[2] }); }).join('');
    s += t.fig(KATE, 910, 470, 2.7, { on: 0, off: 4, now: ['3@kate'] }, {}) + t.tag('Kate', 910, 548, { on: 0, off: 4, now: ['3@kate'] });
    s += t.note(X, 588, 'Numbers from the lesson about frameworks', { on: 2, wait: '@half' });
    return { s: s };
  };

  // step 16: the price of each technique
  S[16] = function () {
    var s = '', X = 96, P = ['Bot', 'Keywords', 'Reranking', 'SQL', 'Cache'], x = X, bx = [];
    s += t.txt(X, 140, 'The parts of the bot', { on: 0 }, B);
    P.forEach(function (q, i) { var w = k.tw(q) + 60; bx.push([x, w]); s += t.sheet(x, 164, w, 70, i ? { on: 1, now: [], wait: L(1, '@adds') + i * 220 - 220 } : { on: 0 }) + part(text(x + w / 2, 207, q, { a: 'middle' }), KP(i ? { on: 1, wait: L(1, '@adds') + i * 220 - 220 } : { on: 0 })); if (i) s += t.ar('M' + (x - 42) + ',199 H' + (x - 20), [x - 8, 199], { on: 1, wait: L(1, '@adds') + i * 220 - 220 }); x += w + 50; });
    [['Time', '@time', NAVY], ['Cost', '@cost', RED], ['Parts to look after', '@parts', OL]].forEach(function (q, i) { var y = 300 + i * 56; s += t.txt(X, y + 8, q[0], { on: 1, wait: q[1] }) + t.bar(X + 240, y - 16, 160, 32, q[2], { on: 1, wait: q[1] }) + t.bar(X + 406, y - 16, 380 - i * 40, 32, q[2], { on: 1, wait: L(1, q[1]) + 350 }); });
    s += t.note(X + 880, 308, 'A sketch, not to scale', { on: 1, wait: '@cost' });
    s += t.fig(KATE, 160, 616, 1.4, { on: 0, now: [] }, {}) + t.card(270, 498, 380, ['A failure that you saw', 'on your own questions'], { on: 2, now: ['2@failure'], wait: '@failure' }, RED) + t.ar('M664,544 H738', [750, 544], { on: 2, wait: '@asks' }) + t.card(766, 498, 380, ['One new technique', 'and then the test again'], { on: 2, now: ['2@add'], wait: '@add' }, GREEN);
    return { s: s };
  };

  // step 17: the end of the interview, and the lab
  S[17] = function () {
    var X = 640, W = 544, s = t.talk(330, 356, 1.18, ['1@kate', '2@she'], []), R = [['Measure first, on real questions', 3, '@measure'], ['Ask where the right text is', 4, '@ask'], ['Repair the stage that failed', 4, '@repair'], ['Name both studies, then measure', 5, '@name'], ['Add only for a failure you saw', 6, '@add']];
    s += t.tag('Kate', 200, 582, { on: 0, now: ['1@kate', '2@she'] }) + t.tag('Interviewer', 420, 582, { on: 0 }) + t.tag('She chooses one repair', X + W / 2, 130, { on: 2, now: ['2@one'], wait: '@chooses' }) + t.paper(X, 172, W, 334, 'Her short answer', TEAL, { on: 0 });
    s += R.map(function (q, i) { var y = 272 + i * 48; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 31) + '" width="' + (W - 24) + '" height="44" rx="8"/><circle cx="' + (X + 42) + '" cy="' + (y - 8) + '" r="14" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.6"/>' + k.tick(X + 42, y - 8) + text(X + 72, y, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); }).join('');
    s += t.card(X, 540, W, ['Now: rebuild the search from memory', 'until all 9 checks pass'], { on: 7, now: ['7@lab', '8@rebuild'], wait: '@lab' }, NAVY);
    return { s: s };
  };
})();

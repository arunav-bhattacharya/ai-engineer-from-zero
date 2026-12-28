/* Steps 9 to 17: the second gate, the log, a sentence with no id, the quote, the wrong sentence, the link, when, dos and don'ts, the whole picture.
   The replies, the log lines and the counts are real runs of the lesson. */
(function () {
  var k = KIT, S = k.S, t = k.o4, w = k.work, L = k.when, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, RED = w.RED, B = w.B, KP = w.KP, C = k.tokd, D = k.d3, v = k.studio, GD = { s: w.bold + ';fill:#4C7A57' }, BD = { s: w.bold + ';fill:#8E4636' };
  var H0 = function () { return [[0, { o: 0 }]]; }, A = function (p, m) { return Object.assign({}, p, m); }, HOP = function (p, a, z) { return [[0, p], [a, p, v.IO], [a + 240, A(p, { z: (p.z || 0) + (z || 46), y: p.y - 6 }), v.IO], [a + 620, p]]; };
  var mono = function (q) { return '<span style="font-family:\'JetBrains Mono\',monospace;letter-spacing:0;font-size:.92em">' + q + '</span>'; }, tagL = function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); }, tagR = function (x, y, s, o) { return part(label(0, y, s, null, { right: x, icon: o.icon }), o); };

  // step 9: the ids of a reply go to the list of the ids that were sent
  S[9] = function () {
    var s = '', tr = {}, X = 96, W = 520, y = function (i) { return 176 + i * 37; }, K = C.k, F = C.f, SENT = ['late-fees.md#0', 'late-fees.md#1', 'late-fees.md#2', 'cutoff-times.md#1'], G = { x: 968, y: 256, z: 0, rx: -10, ry: -14 }, slot = function (i, m) { return v.on(G, A({ x: 0, y: -52 + i * 54, z: -12 }, m)); };
    s += w.ide(X, 106, W, 246, 'grounded.py', { on: 0, now: ['2@victor'] }, 'gate 2') + [['cited = ' + F('cited_ids') + '(reply)', 0, 0, ['2@takes']], [K('if not') + ' cited:', 0, 0, ['5@no']], ['    ' + K('return') + ' REFUSAL', 0, 0, ['5@either']], [K('if not') + ' cited &lt;= sent:', 0, 0, ['3@compares', '4@never']], ['    ' + K('return') + ' REFUSAL', 0, 0, ['4@customer']]].map(function (q, i) { return w.src(X + 12, y(i), W - 24, i + 1, q[0], { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += w.txt(X, 382, 'The pattern for an id in brackets', { on: 2, now: [], wait: '@expression' }) + w.chip(X, 414, W, 'r"\\[([^\\[\\]]+)\\]"', { on: 2, wait: '@expression' });
    s += w.txt(X, 472, 'Reply A', { on: 1, wait: '@reply' }, B) + w.txt(X, 502, 'You can ask us to waive one late fee', { on: 1, wait: '@reply' }) + w.txt(X, 542, 'every 12 months', { on: 1, wait: '@reply' }) + t.id(X + 200, 537, 'late-fees.md#2', { on: 1, now: ['1@ids'], wait: '@ids' });
    s += w.txt(X, 594, 'Reply B', { on: 4, wait: '@reply' }, B) + t.id(X + 200, 588, 'late-fees.md#9', { on: 4, now: ['4@id'], wait: '@id' }, 1);
    s += w.txt(572, 596, 'Reply C', { on: 5, wait: '@reply' }, B) + w.txt(670, 596, 'no id', { on: 5, wait: '@no' }, BD);
    s += v.scene(v.shade('q9s', 420, 44, .14) + SENT.map(function (q, i) { return v.solid('q9i' + i, mono(q), 300, 46, 'sand', { d: 44, fs: 24 }); }).join('') + v.solid('q9m', mono('late-fees.md#2'), 300, 46, 'mint', { d: 44, fs: 24 }) + v.glass('q9g', 368, 296, D.txt(0, -112, 24, 'The ids that we sent'), { d: 82, r: 28, e: 8 }) + v.solid('q9a', mono('late-fees.md#2'), 252, 46, 'blue', { d: 22, fs: 23 }) + v.solid('q9b', mono('late-fees.md#9'), 252, 46, 'blue', { d: 22, fs: 23 }) + v.solid('q9x', mono('late-fees.md#9'), 252, 46, 'clay', { d: 22, fs: 23 }), { on: 0 }, 'q9', [2600, '74% 34%']);
    s += tagR(1184, 470, 'Reply A: found, it goes out', { on: 3, now: ['3@both'], wait: '@both' }) + tagR(1184, 622, 'Gate 2: no second model', { on: 6, icon: 'guardrail', now: ['6@gate', '6@second'], wait: '@gate' }) + w.txt(706, 546, 'Refusal', { on: 4, now: [], wait: '@customer' }, BD);
    var S0 = { x: 420, y: 534, z: 40, s: .8 }, S1 = { x: 420, y: 588, z: 40, s: .8 }, OUT = { x: 966, y: 546, z: 60, rx: -6, rz: 0 }, SEE = slot(3, { x: -222, y: 176, z: 60 });
    tr.q9g = { 0: function () { return [[0, G]]; } }; tr.q9s = { 0: function () { return [[0, { x: 980, y: 420, z: -90 }]]; } }; SENT.forEach(function (q, i) { tr['q9i' + i] = { 0: function () { return [[0, slot(i)]]; }, 3: function () { return HOP(slot(i), L(3, '@sent', 0) + i * 140); } }; });
    tr.q9m = { 0: H0, 3: function () { var a = L(3, '@compares', 0) + 900, p = slot(2, { z: -8 }); return [[0, A(p, { o: 0 })], [a, A(p, { o: 0 })], [a + 260, p]]; } };
    tr.q9i2[3] = function () { var a = L(3, '@compares', 0) + 1160, p = slot(2); return [[0, p], [a, p], [a + 1, A(p, { s: .001 })], [a + 20, A(p, { s: .001, o: 0 })]]; };
    tr.q9a = { 0: H0, 3: function () { var a = L(3, '@compares', 0), p = slot(2, { z: 60 }); return [[0, A(S0, { o: 0 })], [a, A(S0, { o: 0 })], [a + 120, S0, v.IO], [a + 900, p], [a + 1160, A(p, { o: 0 })]]; } };
    tr.q9b = { 0: H0 }; tr.q9x = { 0: H0 };
    var gone = function () { v.move('q9b', false, H0()); v.move('q9x', false, [[0, OUT]]); };
    return { s: s, go: D.play(tr, 6, { 4: function (mv) { if (!mv) return gone(); var a = L(4, '@id', 0), b = Math.max(a + 900, L(4, '@never', 0)); v.move('q9b', true, [[0, A(S1, { o: 0 })], [a, A(S1, { o: 0 })], [a + 120, S1, v.IO], [a + 800, SEE], [b + 270, SEE], [b + 271, A(SEE, { s: .001 })]]); v.move('q9x', true, [[0, A(SEE, { o: 0, s: 1.006 })], [b, A(SEE, { o: 0, s: 1.006 })], [b + 250, A(SEE, { s: 1.006 }), v.IN], [b + 760, OUT, v.OUT], [b + 860, A(OUT, { y: OUT.y - 8 }), v.IN], [b + 960, OUT]]); }, 5: gone, 6: gone }) };
  };

  // step 10: the log, and what was wrong in a hundred replies
  S[10] = function () {
    var s = '', X = 96, W = 1088, bad = [11, 23, 34, 47, 58, 66, 79, 92];
    s += w.term(X, 106, W, 170, 'bot.log', { on: 0, now: ['1@log'] }) + [["stopped  gate 2: unknown ids ['failed-paypayments.md#2']", 1, '@reply', ['3@letter', '1@reason']], ["stopped  gate 2: unknown ids ['autopay.md#2']", 1, '@reason', ['4@copied']]].map(function (q, i) { return w.cmd(X + 12, 186 + i * 44, W - 24, '<tspan fill="#FFA39A">' + q[0] + '</tspan>', { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += w.txt(X, 326, '100 replies, 8 stopped', { on: 2, wait: '@hundred' }, B) + t.grid(X, 346, 100, 20, function (i) { return bad.indexOf(i) >= 0; }, { on: 2, wait: '@hundred' }, 24);
    s += w.card(730, 312, 454, ['4 times: a wrong letter', 'failed-paypayments.md'], { on: 3, now: ['3@four'], wait: '@four' }, RED) + w.card(730, 426, 454, ['4 times: the example', 'Copied from the rules'], { on: 4, now: ['4@other', '4@check'], wait: '@other' }, RED);
    s += part('<rect class="hl" x="90" y="538" width="636" height="68" rx="16"/><rect class="sheet" x="96" y="544" width="624" height="56" rx="12"/>' + text(120, 580, 'The customer sees: “I do not know”'), KP({ on: 5, now: ['5@refusal'], wait: '@refusal' })) + w.note(1184, 590, 'Real test with a small model', { on: 2, wait: '@hundred' }, 'end');
    return { s: s };
  };

  // step 11: a real reply with one sentence that has no id
  S[11] = function () {
    var s = '', X = 96, W = 700, R = [['No, you cannot pay with Bitcoin.', '', 3, '@bitcoin'], ['We do not accept credit cards,', 'gift cards, or cash.', 0, 0, 'payment-methods.md#2']];
    s += w.win(X, 106, W, 262, 'One reply, and gate 2 says ok', 'chat', { on: 0, now: ['1@gate'] });
    s += part('<rect class="hl hbad" x="' + (X + 14) + '" y="176" width="' + (W - 28) + '" height="58" rx="10"/>' + text(X + 34, 213, 'No, you cannot pay with Bitcoin.', B), KP({ on: 0, now: ['3@starts', '3@bitcoin', '5@sentence'] })) + w.txt(X + 500, 213, 'no id', { on: 3, now: [], wait: '@id' }, BD);
    s += w.txt(X + 34, 274, 'Bill Pay does not accept gift cards or cash.', { on: 0 }) + t.id(X + 34, 322, 'payment-methods.md#2', { on: 0, now: ['1@one'] });
    s += w.card(824, 106, 360, ['46 replies passed', '12 had a sentence', 'with no id'], { on: 2, now: ['2@twelve'], wait: '@forty' }, RED) + w.card(824, 260, 360, ['Bitcoin', 'In no help page'], { on: 4, now: ['4@says'], wait: '@help' }, RED);
    s += w.ide(X, 396, W, 122, 'grounded.py', { on: 5, now: ['5@function'], wait: '@second' }) + w.src(X + 12, 470, W - 24, 1, C.f('uncited') + '(reply)  ' + C.c('# the sentences with no id'), { on: 5, wait: '@function' }) + w.chip(X, 556, W, "['No, you cannot pay with Bitcoin.']", { on: 5, wait: '@looks' });
    s += w.card(824, 396, 360, ['Mark it', 'The reader sees the gap'], { on: 6, now: ['6@mark'], wait: '@mark' }) + w.card(824, 510, 360, ['Or refuse', 'If a mistake is expensive'], { on: 6, now: ['6@refuse'], wait: '@refuse' }) + w.note(X, 616, 'Real reply, shortened', { on: 0 });
    return { s: s };
  };

  // step 12: one line in three blocks, and two checks
  S[12] = function () {
    var s = '', tr = {}, T = { rx: -12, ry: -8 }, P1 = A({ x: 640, y: 172, z: 0 }, T), P2 = A({ x: 330, y: 306, z: 0 }, T), P3 = A({ x: 818, y: 306, z: 0 }, T);
    s += v.scene(v.shade('l12s', 900, 44, .13) + v.solid('l12a', 'You can ask us to waive one late fee every 12 months', 860, 74, 'sky', { d: 56, fs: 27, r: 16 }) + v.solid('l12b', mono('late-fees.md#2'), 300, 74, 'blue', { d: 56, fs: 26, r: 16 }) + v.solid('l12c', '“You can ask us to waive one late fee every 12 months.”', 646, 74, 'sand', { d: 56, fs: 23, r: 16 }), { on: 0 }, 'l12', [2600, '50% 36%']);
    s += w.txt(196, 114, 'The sentence', { on: 0 }, { c: 'k' }) + w.txt(180, 372, 'The id', { on: 1, wait: '@id' }, { c: 'k' }) + w.txt(496, 372, 'The quote: the exact words of the source', { on: 2, wait: '@exact' }, { c: 'k' });
    s += w.card(96, 404, 384, ['Did we send this id?', 'Yes'], { on: 4, now: ['4@send'], wait: '@send' }, GREEN) + w.ok(446, 424, { on: 4, wait: '@send+500' }) + w.card(504, 404, 680, ['Are these words in that chunk?', 'Yes, word for word'], { on: 4, now: ['4@words'], wait: '@words' }, GREEN) + w.ok(1150, 424, { on: 4, wait: '@words+500' });
    s += w.txt(96, 552, '50 replies: 46 with only right lines', { on: 5, wait: '@fifty' }, B) + t.grid(96, 572, 50, 25, function (i) { return [9, 21, 33, 44].indexOf(i) >= 0; }, { on: 5, wait: '@fifty' }, 19) + tagR(1184, 560, 'A wrong line: drop it', { on: 6, now: ['6@drop'], wait: '@drop' }) + tagR(1184, 612, 'Or ask the model again', { on: 6, now: ['6@again'], wait: '@ask' });
    s += part(label(1016, 306, 'The sentence can be wrong'), { on: 1, off: 2, now: ['1@wrong'], wait: '@wrong' });
    tr.l12s = { 0: H0, 2: function () { var p = { x: 650, y: 366, z: -90 }; return [[0, A(p, { o: 0 })], [1800, A(p, { o: 0 })], [2300, p]]; } };
    tr.l12a = { 0: function () { return [[0, P1]]; } }; tr.l12b = { 0: H0, 1: function () { return v.slide(P2, L(1, '@id', 0), 700, -260); }, 4: function () { return HOP(P2, L(4, '@send', 0)); } }; tr.l12c = { 0: H0, 2: function () { return v.slide(P3, L(2, '@exact', 0), 760, 300); }, 4: function () { return HOP(P3, L(4, '@words', 0)); } };
    return { s: s, go: D.play(tr, 6) };
  };

  // step 13: the sentence and its quote do not say the same
  S[13] = function () {
    var s = '', tr = {}, PA = { x: 346, y: 206, z: 0, rx: -11, ry: 12 }, PQ = { x: 916, y: 206, z: 0, rx: -11, ry: -12 };
    s += v.scene(v.shade('w13s', 1000, 50, .13) + v.solid('w13a', 'A debit card is free', 430, 124, 'sky', { d: 60, fs: 30, r: 20 }) + v.solid('w13x', 'A debit card is free', 430, 124, 'clay', { d: 60, fs: 30, r: 20 }) + v.solid('w13q', '“Debit card payments post faster”', 470, 124, 'sand', { d: 60, fs: 26, r: 20 }), { on: 0 }, 'w13', [2600, '50% 34%']);
    s += w.txt(346, 120, 'The sentence', { on: 1, wait: '@example' }, { a: 'middle', c: 'k' }) + w.txt(916, 120, 'The quote', { on: 3, wait: '@quote' }, { a: 'middle', c: 'k' });
    s += w.term(96, 330, 520, 170, 'The check in code', { on: 4, wait: 0 }) + w.cmd(108, 398, 496, 'id     payment-methods.md#1  ok', { on: 4, now: ['4@id'], wait: '@id' }) + w.cmd(108, 436, 496, 'quote  in the chunk          ok', { on: 4, now: ['4@words'], wait: '@words' }) + w.cmd(108, 474, 496, 'result                       ok', { on: 4, now: ['4@fault'], wait: '@finds' });
    s += w.who('Victor', 1090, 530, 1.7, { on: 0, now: ['1@fault', '6@person'] }) + w.card(650, 344, 340, ['A person compares', '“free” is not in the quote'], { on: 6, now: ['6@person'], wait: '@person' }, GREEN) + part(k.known('approval', 960, 374, 34), KP({ on: 6, wait: '@person' })) + w.card(650, 460, 340, ['A second model', 'For many replies'], { on: 6, now: ['6@model'], wait: '@model' }) + part(k.known('llm', 960, 490, 34), KP({ on: 6, wait: '@model' }));
    s += part(label(631, 300, 'Side by side'), { on: 5, now: ['5@side'], wait: '@side' }) + w.note(96, 560, 'Example. The same page also says: $3 per payment', { on: 6, wait: '@compare' });
    tr.w13s = { 0: function () { return [[0, { x: 640, y: 288, z: -90 }]]; } }; tr.w13a = { 0: H0, 1: function () { return v.slide(PA, L(1, '@example', 0), 760, -240); }, 2: function () { return HOP(PA, L(2, '@free', 0)); }, 5: function () { return HOP(PA, L(5, '@sentence', 0)); } }; tr.w13x = { 0: H0 };
    tr.w13q = { 0: H0, 3: function () { return v.slide(PQ, L(3, '@quote', 0), 760, 300); }, 5: function () { return HOP(PQ, L(5, '@source', 0)); } };
    var end = function () { v.move('w13a', false, H0()); v.move('w13x', false, [[0, PA]]); };
    return { s: s, go: D.play(tr, 6, { 6: function (mv) { if (!mv) return end(); var a = L(6, '@compare', 0); D.swap('w13a', 'w13x', PA, a, [[a + 520, A(PA, { z: 50 }), v.IO], [a + 900, PA]]); } }) };
  };

  // step 14: the id is a link, and the page has the same words
  S[14] = function () {
    var s = '', PX = 96, X = 560, W = 624;
    s += w.phone(PX, 100, 262, { on: 0, now: ['1@chat'] }, { name: 'Help bot' }) + w.chat(PX, 100, 262, [{ me: 1, t: ['Can I get my late', 'fee back?'], o: { on: 2, now: ['2@customer'], wait: '@can' } }, { t: ['You can ask us to', 'waive one late fee', 'every 12 months.'], o: { on: 3, now: ['3@waive'], wait: '@says' } }]);
    s += part('<rect class="hl" x="112" y="406" width="230" height="48" rx="16"/><rect class="sheet" x="118" y="412" width="196" height="36" rx="12"/>' + '<text x="136" y="437" style="font-size:20px;font-weight:650;fill:#2F6FE0;text-decoration:underline">Late fees, part 2</text>', KP({ on: 3, now: ['5@link', '1@link'], wait: '@months' }));
    s += w.ar('M374,430 C450,430 470,330 532,306', [544, 302], { on: 5, wait: '@tap' });
    s += w.paper(X, 106, W, 330, 'Help: Late fees', '#5E9698', { on: 5, now: ['5@opens'], wait: '@opens' }) + [['When a late fee applies', 0], ['Fee amount', 0], ['Courtesy waiver', 1]].map(function (q, i) { var y = 206 + i * 50; return q[1] ? part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 30) + '" width="' + (W - 28) + '" height="132" rx="12"/>' + text(X + 28, y, q[0], B) + text(X + 28, y + 38, 'You can ask us to waive one late fee') + text(X + 28, y + 72, 'every 12 months.'), KP({ on: 5, now: ['5@words'], wait: '@piece' })) : part(text(X + 28, y, q[0], { c: 'k' }), KP({ on: 5, wait: '@opens' })); }).join('');
    s += w.who('Victor', 470, 300, 1.7, { on: 0, off: 5, now: ['1@victor'] }) + w.ide(X, 106, W, 122, 'chat.html', { on: 0, off: 5, now: ['1@link'] }) + w.src(X + 12, 180, W - 24, 1, '&lt;a href=' + C.s('"/late-fees#2"') + '&gt;Late fees, part 2&lt;/a&gt;', { on: 0, off: 5, now: ['1@id'] }) + w.card(X, 262, W, ['To waive a fee', 'The company does not take it'], { on: 4, off: 5, now: ['4@waive'], wait: '@waive' });
    s += w.card(X, 466, 300, ['Only named sources', 'Not all 4 chunks'], { on: 6, now: ['6@sources'], wait: '@sources' }, GREEN) + w.card(X + 324, 466, 300, ['Under a refusal', 'No source'], { on: 6, now: ['6@refusal'], wait: '@refusal' }, RED);
    return { s: s };
  };

  // step 15: what each kind of answer needs
  S[15] = function () {
    var s = '', X = 96, W = 1088, X2 = 640, y = function (i) { return 196 + i * 112; }, R = [['From your documents', 'A help page, a contract', 'An id behind each sentence', 'Gate 1 and gate 2', 1, '@documents', '@id'], ['Money or health', 'A fee, a dose of a medicine', 'The exact words too', 'And a person who compares', 1, '@money', '@exact'], ['One value of a database', 'A balance, a date', 'Show the value', 'No citation', 0, '@value', '@show'], ['A new text', 'A birthday poem', 'No source', 'Nothing to prove', 0, '@new', '@needs']];
    s += part('<rect class="sheet" x="' + X + '" y="108" width="' + W + '" height="502" rx="14"/>' + text(X + 28, 142, 'The answer', { c: 'k' }) + text(X2 + 50, 142, 'What it needs', { c: 'k' }), KP({ on: 1, wait: '@when' }));
    R.forEach(function (q, i) { var Y = y(i), n = i + 2;
      if (i) s += part('<path d="M' + (X + 24) + ',' + (Y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: n, wait: q[5] }));
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (Y - 32) + '" width="500" height="96" rx="12"/>' + text(X + 28, Y + 8, q[0], B) + text(X + 28, Y + 42, q[1], { c: 'k' }), KP({ on: n, now: [n + q[5]], wait: q[5] }));
      s += part('<rect class="hl" x="' + (X2 - 10) + '" y="' + (Y - 32) + '" width="534" height="96" rx="12"/>' + k.tick(X2 + 18, Y) + text(X2 + 50, Y + 8, q[2], B) + text(X2 + 50, Y + 42, q[3], { c: 'k' }), KP({ on: n, now: [n + q[6]], wait: q[6] })); });
    return { s: s };
  };

  // step 16: dos and don'ts
  S[16] = function () {
    return { s: k.dos([['Use ids that stay the same', 'An old log is still useful', 1, '@give', '@old'], ['Show one example of the id', 'A wish is not enough', 2, '@show', '@wish'], ['Log each stopped reply', 'You must see the fault', 3, '@write', '@see']],
      [['Trust the prompt alone', 'It asks. Code can check', 4, '@trust', '@ask'], ['Take a real id as a proof', 'The chunk can say something else', 5, '@take', '@chunk'], ['Show sources under a refusal', 'Nothing stands on them', 6, '@show', '@nothing']]) };
  };

  // step 17: one answer goes through four stops
  S[17] = function () {
    var s = '', tr = {}, X = [300, 530, 760, 990], RP = { x: 640, y: 262, z: 14, rx: -13 }, N = [['Gate 1', 'A chunk near', 'the question?', 2, '@gate'], ['Gate 2', 'Did we send', 'this id?', 3, '@gate'], ['The quote', 'Words in', 'the chunk?', 4, '@quote'], ['Compare', 'Do they support', 'the sentence?', 5, '@person']], P = function (x) { return { x: x, y: 214, z: 6, rx: -13 }; }, GT = function (i, dy) { return { x: X[i] + 4, y: 215 - (dy || 0), z: 0, rx: -13, ry: -24 }; };
    s += v.scene(D.blk('z17r', 1080, 20, 96, D.PALE, '', 10) + [0, 1, 2, 3].map(function (i) { return D.blk('z17g' + i, 14, 92, 84, v.BLOCK.blue, '', 7); }).join('') + v.solid('z17a', k.signed('answer', 'Answer', 26), 144, 62, 'white', { d: 40, fs: 24, r: 14 }) + v.solid('z17m', k.signed('answer', 'Answer', 26), 144, 62, 'mint', { d: 40, fs: 24, r: 14 }), { on: 0 }, 'z17', [2600, '50% 34%']);
    N.forEach(function (q, i) { s += part(label(X[i], 312, q[0], null, { icon: ['guardrail', 'guardrail', null, 'approval'][i] }), { on: i ? q[3] : 1, now: [q[3] + q[4]], wait: i ? q[4] : 300 }) + w.txt(X[i], 356, q[1], { on: q[3], wait: L(q[3], q[4], 0) + 300 }, { a: 'middle' }) + w.txt(X[i], 386, q[2], { on: q[3], wait: L(q[3], q[4], 0) + 300 }, { a: 'middle' }); });
    s += part(k.paper(96, 420, 1088, 196, '', NAVY) + text(124, 462, 'Your turn', B) + '<path class="rule" d="M124,480 H1156"/>', KP({ on: 6, wait: 0 }));
    [['Take one answer of your own bot', 6, '@take'], ['Open its source, and read both', 6, '@open'], ['Do they say the same?', 7, '@same']].forEach(function (q, i) { var Y = 510 + i * 38; s += part('<rect class="hl" x="112" y="' + (Y - 19) + '" width="620" height="38" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    tr.z17r = { 0: function () { return [[0, RP]]; } }; [0, 1, 2, 3].forEach(function (i) { tr['z17g' + i] = { 0: function () { return [[0, GT(i)]]; } }; tr['z17g' + i][i + 2] = function () { var a = L(i + 2, i === 3 ? '@words' : i === 2 ? '@words' : i ? '@send' : '@near', 0); return [[0, GT(i)], [a, GT(i), v.IO], [a + 420, GT(i, 58)], [a + 1300, GT(i, 58), v.IO], [a + 1700, GT(i)]]; }; });
    var ST = [186, 415, 645, 875, 1106]; tr.z17a = { 0: H0, 1: function () { return v.slide(P(ST[0]), 0, 700, -200); } }; [2, 3, 4].forEach(function (n) { tr.z17a[n] = function () { var a = L(n, ['@near', '@send', '@words'][n - 2], 0) + 380; return [[0, P(ST[n - 2])], [a, P(ST[n - 2]), v.IO], [a + 900, P(ST[n - 1])]]; }; });
    tr.z17m = { 0: H0 }; var end = function () { v.move('z17a', false, H0()); v.move('z17m', false, [[0, P(ST[4])]]); };
    return { s: s, go: D.play(tr, 7, { 5: function (mv) { if (!mv) return end(); var a = L(5, '@words', 0) + 380; v.move('z17a', true, [[0, P(ST[3])], [a, P(ST[3]), v.IO], [a + 900, P(ST[4])], [a + 1170, P(ST[4])], [a + 1171, A(P(ST[4]), { s: .001 })]]); var m = A(P(ST[4]), { s: 1.006 }); v.move('z17m', true, [[0, A(m, { o: 0 })], [a + 900, A(m, { o: 0 })], [a + 1150, m]]); }, 6: end, 7: end }) };
  };
})();

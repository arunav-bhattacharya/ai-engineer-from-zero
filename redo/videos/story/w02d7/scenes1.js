/* Steps 1 to 9: Helen and her question, the path from prompt to reply, the seven functions, the mixed questions. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, G = t.G = { x: 340, y: 392, f: 1.52 }, tok = k.tok;
  var SIX = [['Tokens', '@tokens'], ['Windows', '@windows'], ['Attention', '@attention'], ['Embeddings', '@embeddings'], ['Prices', '@prices'], ['Training', '@training']];

  // step 1: Helen asks; six pieces with no line between them
  S[1] = function () {
    var s = t.office(G, { on: 0 }) + t.man(G, 8, -28, 'Helen', { on: 0, now: ['1@helen'] }), X = 676;
    s += t.tag('Helen', 340, 606, { on: 0, now: ['1@helen'] });
    s += part(label(X + 56, 150, 'Prompt'), { on: 2, now: ['2@prompt'], wait: '@prompt' }) + t.right(X + 116, X + 178, 150, { on: 2, wait: '@between' }) + part('<rect x="' + (X + 186) + '" y="118" width="130" height="64" rx="12" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(X + 251, 160, '?', { a: 'middle', s: 'font-size:30px;font-weight:650' }), KP({ on: 2, wait: '@between' })) + t.right(X + 326, X + 388, 150, { on: 2, wait: '@reply' }) + part(label(X + 440, 150, 'Reply'), { on: 2, now: ['2@reply'], wait: '@reply' });
    SIX.forEach(function (q, i) {
      var x = X + (i % 2) * 262, y = 240 + Math.floor(i / 2) * 96;
      s += part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="246" height="78" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="234" height="66" rx="11"/>' + text(x + 24, y + 42, q[0], B), KP({ on: 3, now: ['3' + q[1]], wait: q[1] })) + t.ok(x + 202, y + 33, { on: 4, wait: L(4, '@know') + i * 80 });
    });
    s += t.ltag('Six ideas, no line between them', X, 562, { on: 5, now: ['5@separate'], wait: '@separate' }) + t.ltag('Helen needs one story', X, 614, { on: 5, now: ['5@story'], wait: '@needs' });
    return { s: s };
  };

  // step 2: the pieces become one line, then the test
  S[2] = function () {
    var s = '', X = 96, w = 158, g = 28;
    s += t.txt(X, 140, 'What happens between a prompt and its reply?', { on: 0 }, B) + part('<path d="M' + X + ',156 H' + (X + k.tw('What happens between a prompt and its reply?') + 8) + '" stroke="' + NAVY + '" stroke-width="3" stroke-linecap="round"/>', KP({ on: 3, wait: '@question' }));
    SIX.forEach(function (q, i) {
      var x = X + i * (w + g);
      s += part('<rect class="hl" x="' + (x - 5) + '" y="205" width="' + (w + 10) + '" height="70" rx="13"/><rect class="sheet" x="' + x + '" y="210" width="' + w + '" height="60" rx="11"/>' + text(x + w / 2, 248, q[0], { a: 'middle', s: t.bold }), KP({ on: 0, now: ['1@joins'] }));
      if (i) s += part('<path d="M' + (x - g + 1) + ',240 h' + (g - 2) + '" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 1, wait: L(1, '@joins') + i * 120 }));
    });
    s += t.paper(X, 336, 690, 206, 'The test', t.TEAL, { on: 1, now: ['1@tests'], wait: '@then' }) + t.row(X, 432, 690, '1. Explain the whole path, with no notes', '', { on: 2, now: ['2@explain'], wait: '@explain' }) + t.row(X, 492, 690, '2. Use the path to find a fault', '', { on: 2, now: ['2@fault'], wait: '@use' });
    s += t.pers(1010, 552, 1.75, { on: 1, now: ['1@you'], wait: '@then' }) + t.tag('Helen waits for the answer', 1010, 600, { on: 3, now: ['3@question'], wait: '@question' });
    return { s: s };
  };
  t.pers = function (x, y, z, o, f) { return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, k.CAST.Helen, f)), KP(o)); };

  var SIXT = ['When', 'is', 'my', 'bill', 'due', '?'];
  // step 3: question, tokenizer, window
  S[3] = function () {
    var s = '', y = 158;
    s += t.pers(140, 250, 1.35, { on: 0, now: ['1@helen'] }) + t.tag('Helen', 140, 288, { on: 0, now: ['1@helen'] });
    s += t.msg(216, y - 23, ['When is my bill due?'], { on: 0, now: ['1@when'] }, { fill: '#DCE5F4' }) + t.right(502, 560, y, { on: 2, wait: '@tokenizer' });
    s += t.win(576, 112, 210, 92, '', 'code', { on: 2, now: ['2@tokenizer'], wait: '@tokenizer' }) + part(k.icon('code', 612, y, 1.1), KP({ on: 2, wait: '@tokenizer' })) + t.txt(640, y + 8, 'Tokenizer', { on: 2, wait: '@tokenizer' }, B);
    var W = k.words(576, 256, SIXT, { gap: 10 }), e = W[5].x + W[5].w; s += t.down(680, 210, 230, { on: 2, wait: '@cuts' });
    W.forEach(function (q, i) { s += part(q.s, { on: 2, now: ['2@pieces'], wait: L(2, '@six') + i * 110 }); });
    s += t.txt(e + 26, 264, 'About 6 tokens', { on: 2, wait: '@six' });
    s += t.sheet(216, 356, 968, 200, { on: 0, now: ['3@window'] }) + t.txt(240, 396, 'Context window', { on: 0 }, B) + t.down(680, 284, 346, { on: 3, wait: '@go' });
    W = k.words(240, 448, SIXT, { gap: 8, pad: 22 }); W.forEach(function (q) { s += part(q.s, KP({ on: 3, wait: L(3, '@window') + 300 })); }); e = W[5].x + W[5].w;
    s += t.txt(1160, 396, 'All that the model can see', { on: 4, wait: '@all' }, { a: 'end' }) + part(k.slot(e + 16, 448, 1160 - e - 16, 'Room for the reply'), KP({ on: 4, wait: '@reply' }));
    s += t.note(240, 526, 'Example: a window of 4,000 tokens, not drawn to scale', { on: 4, wait: '@all' });
    s += t.tag('The reply needs room too', 940, 606, { on: 4, now: ['4@reply'], wait: '@reply' });
    return { s: s };
  };

  // step 4: attention, layers, scores, pick, loop
  S[4] = function () {
    var s = '', X = 96, W = k.words(X, 226, SIXT, { gap: 12 }), a = W[4], b = W[3], e = W[5].x + W[5].w, i;
    W.forEach(function (q, j) { s += part(q.s, KP({ on: 0, now: j === 4 ? ['2@due'] : j === 3 ? ['2@bill'] : [] })); });
    s += t.ar('M' + a.cx + ',200 C' + a.cx + ',150 ' + b.cx + ',150 ' + b.cx + ',188', [b.cx, 201], { on: 2, wait: '@links' }, NAVY, { a: 90 }) + t.tag('Attention', X + 58, 140, { on: 1, now: ['1@attention'], wait: '@attention' });
    for (i = 0; i < 4; i++) s += part('<rect class="sheet pile" x="' + (X + i * 14) + '" y="' + (312 + i * 20) + '" width="' + (e - X - 42) + '" height="66" rx="10" style="fill:#EDF1F8"/>', KP({ on: 3, wait: L(3, '@repeats') + i * 160 }));
    s += t.txt(X + 70, 416, 'Many layers', { on: 3, wait: '@layers' }, B) + t.down(X + 180, 258, 302, { on: 3, wait: '@repeats' });
    // the scores
    var x = 610, w = 380; s += t.right(e + 14, x - 12, 226, { on: 4, wait: '@last' }) + t.paper(x, 118, w, 262, 'Score of each next token', t.PLUM, { on: 0, now: ['4@score'] });
    [['Your', .62], ['It', .22], ['The', .1]].forEach(function (q, j) { var y = 214 + j * 52; s += t.txt(x + 28, y + 8, q[0], { on: 0 }, B) + t.rect(x + 104, y - 15, 250 * q[1], 30, j ? '#B9C5DA' : NAVY, { on: 4, wait: L(4, '@score') + 200 + j * 140 }); });
    s += t.note(x + 28, 364, 'Example chances', { on: 4, wait: '@score' });
    s += part(k.words(1060, 215, ['Your'], { pad: 34 })[0].s, KP({ on: 5, now: ['5@one', '5@picked'], wait: '@one' })) + t.right(x + w + 14, 1048, 215, { on: 5, wait: '@one' });
    s += t.ar('M1106,186 V104 H' + W[5].cx + ' V188', [W[5].cx, 201], { on: 5, wait: '@goes' }, GREEN, { a: 90 });
    s += t.tag('Then again', 1106, 290, { on: 6, now: ['6@again'], wait: '@starts' });
    var P5 = [['Tokens', '@tokens'], ['Window', '@window'], ['Attention', '@attention'], ['Scores', '@scores'], ['One pick', '@pick']];
    P5.forEach(function (q, j) { var xx = X + j * 224; s += part('<rect class="hl" x="' + (xx - 5) + '" y="533" width="184" height="74" rx="13"/><rect class="sheet" x="' + xx + '" y="538" width="174" height="64" rx="11"/>' + text(xx + 87, 578, q[0], { a: 'middle', s: t.bold }), KP({ on: 0, now: ['7' + q[1]] })); if (j) s += t.right(xx - 46, xx - 8, 570, { on: 0 }); });
    s += t.txt(X, 510, 'One path', { on: 0 }, B);
    return { s: s };
  };

  var FN = [['count_tokens', 'How many tokens a text is', 7, '@count'], ['cost', 'What a call costs', 7, '@price'], ['softmax', 'Scores to probabilities', 8, '@scores'], ['top_p', 'Only the best tokens', 8, '@best'], ['notes_that_fit', 'Notes in one window', 9, '@notes'], ['cosine', 'Compares two meanings', 10, '@compare'], ['attention', 'Joins the tokens', 10, '@attention']];
  // step 5: heard it, use it; then the seven functions
  S[5] = function () {
    var s = '', X = 96;
    s += t.card(X, 118, 330, ['You heard the path'], { on: 0, now: ['1@heard'] }, t.GREY) + t.card(X, 200, 330, ['Can you use it?'], { on: 2, now: ['2@use'], wait: '@use' }, NAVY);
    s += t.txt(X, 326, 'How useful for learning', { on: 0 }, B);
    s += t.rect(X, 348, 330, 54, '#E6EFE6', { on: 3, wait: '@practice' }, GREEN) + t.txt(X + 20, 383, 'Practice test', { on: 3, wait: '@practice' }) + t.txt(X + 310, 383, 'most', { on: 3, wait: '@most' }, { a: 'end', s: t.bold });
    s += t.rect(X, 416, 330, 54, '#F1F3F7', { on: 4, wait: '@second' }, '#C3CAD8') + t.txt(X + 20, 451, 'Second reading', { on: 4, wait: '@second' }) + t.txt(X + 310, 451, 'least', { on: 4, wait: '@least' }, { a: 'end', s: t.bold });
    s += t.note(X, 502, 'Review by Dunlosky and others, 2013', { on: 3, wait: '@review' });
    s += t.paper(480, 118, 704, 442, 'rebuild.py', t.TEAL, { on: 0, now: ['5@rebuild', '6@file'] }) + t.tag('7 functions, only a hint in each', 990, 156, { on: 6, now: ['6@seven'], wait: '@seven' });
    FN.forEach(function (q, i) { var y = 222 + i * 50; s += part('<rect class="hl" x="492" y="' + (y - 32) + '" width="680" height="46" rx="8"/>' + k.mono(504, y, q[0]), KP({ on: 0, now: [q[2] + q[3]] })) + t.txt(770, y, q[1], { on: q[2], wait: q[3] }); });
    return { s: s };
  };

  // step 6: a stub, the check, the order of the work
  S[6] = function () {
    var s = '', X = 96;
    s += t.code(X, 116, 640, 'rebuild.py', [[tok.k('def') + ' cost(tokens_in, tokens_out,'], ['         price_in, price_out):'], [tok.s('    """dollars for one request"""')], ['    ' + tok.k('raise') + ' NotImplementedError']], { on: 0, now: ['1@function'] }, { rows: 38 });
    s += t.tag('2 to 8 lines of your own', 250, 392, { on: 1, now: ['1@lines'], wait: '@lines' });
    s += t.code(790, 116, 394, 'check_rebuild.py', [['ok     count_tokens', 2, ['2@numbers'], '@numbers'], ['ok     cost', 2, ['2@numbers'], '@numbers'], ['WRONG  softmax', 2, ['2@wrong'], '@which'], ['todo   top_p', 2, [], '@which']], { on: 2, now: ['2@script'], wait: '@script' }, { c: t.PLUM });
    s += t.right(746, 778, 230, { on: 2, wait: '@checks' }) + t.note(790, 380, 'Example: first lines of the output', { on: 2, wait: '@which' });
    s += t.no(X + 14, 470, { on: 3, wait: '@not' }) + t.txt(X + 42, 478, 'Do not look back first', { on: 3, wait: '@not' }, B);
    s += t.card(X, 526, 420, ['1. Write what you remember'], { on: 4, now: ['4@write'], wait: '@write' }) + t.right(530, 578, 556, { on: 4, wait: '@then' }) + t.card(594, 526, 420, ['2. Read only the one lesson'], { on: 4, now: ['4@lesson'], wait: '@then' }, t.TEAL);
    return { s: s };
  };

  // step 7: mixed questions and the study
  S[7] = function () {
    var s = '', X = 96, q = [['Why does turn 30 cost more?', t.TEAL], ['Why is Hindi more expensive?', t.PLUM], ['When do you pick a local model?', t.OLIVE], ['Why can shapes be right and data wrong?', t.RED]];
    q.forEach(function (c, i) { var p = [[X, 118], [X, 198], [X, 278], [X, 358]][i]; s += t.card(p[0], p[1], 524, [c[0]], { on: i < 2 ? 0 : 1, now: ['1@questions'], wait: i < 2 ? 0 : 200 * i }, c[1]); });
    s += t.tag('Which lesson? It does not say', 270, 466, { on: 1, now: ['1@lesson'], wait: '@which' }) + t.ltag('Mix them', X, 526, { on: 2, now: ['2@mixed'], wait: '@mixed' });
    s += t.txt(680, 146, 'Test a week later', { on: 0 }, B);
    var base = 520, u = 4.6; s += part('<path d="M680,' + base + ' H1184" stroke="#B9C1D0" stroke-width="2" stroke-linecap="round"/>', KP({ on: 0 }));
    s += t.txt(790, 556, 'Mixed', { on: 0 }, { a: 'middle' }) + t.rect(720, base - 63 * u, 140, 63 * u, NAVY, { on: 4, wait: '@sixty' }) + t.txt(790, base - 63 * u - 14, '63 %', { on: 4, wait: '@sixty' }, { a: 'middle', s: t.bold });
    s += t.txt(1050, 556, 'One kind at a time', { on: 0 }, { a: 'middle' }) + t.rect(980, base - 20 * u, 140, 20 * u, '#B9C5DA', { on: 5, wait: '@twenty' }) + t.txt(1050, base - 20 * u - 14, '20 %', { on: 5, wait: '@twenty' }, { a: 'middle', s: t.bold });
    s += t.note(680, 604, 'Rohrer and Taylor, 2007', { on: 3, wait: '@study' });
    return { s: s };
  };

  // step 8: thirty turns. Real numbers of the page: turn 1 sends 560 tokens, turn 30 sends 9,550; each turn adds 310
  S[8] = function () {
    var s = '', X = 96, bx = 520, base = 540, w = 17.2, i, v, h = function (n) { return (560 + 310 * (n - 1)) * .0385; };
    s += t.win(X, 116, 344, 400, 'Chat, 30 turns', 'chat', { on: 0, now: ['2@chat'] }) + t.msg(0, 184, ['Turn 1'], { on: 2, wait: '@thirty' }, { right: X + 328 }) + t.msg(0, 244, ['Turn 2'], { on: 2, wait: '@thirty' }, { right: X + 328 }) + t.msg(0, 304, ['Turn 3'], { on: 2, wait: '@turns' }, { right: X + 328 }) + t.txt(X + 272, 390, '. . .', { on: 2, wait: '@turns' }, { a: 'middle', s: t.bold }) + t.msg(0, 428, ['Turn 30'], { on: 2, wait: '@short' }, { right: X + 328 });
    s += t.tag('Your guess?', 268, 566, { on: 3, now: ['3@guess'], wait: '@guess' });
    s += t.txt(bx, 140, 'Tokens that your code sends', { on: 0 }, B) + part('<path d="M' + bx + ',' + base + ' H1184" stroke="#B9C1D0" stroke-width="2"/>', KP({ on: 0 }));
    for (i = 1; i <= 30; i++) { v = i === 1 || i === 3 || i === 30; s += t.rect(bx + 6 + (i - 1) * 21.6, base - h(i), w, h(i), i === 30 ? NAVY : '#B9C5DA', i === 3 ? { on: 4, wait: L(4, '@three') } : i === 30 ? { on: 4, wait: '@thirty' } : { on: 5, wait: L(5, '@whole') + i * 40 }); }
    s += t.txt(bx + 58, 574, '3', { on: 4, wait: '@three' }, { a: 'middle' }) + t.txt(1148, 574, '30', { on: 4, wait: '@thirty' }, { a: 'middle' });
    s += t.tag('The whole chat, each time', 700, 222, { on: 5, now: ['5@whole'], wait: '@whole' }) + part(label(0, 400, 'Turn 1: 560', [bx + 14, base - 26], { left: bx, from: [bx + 14, 420] }), { on: 6, now: ['6@five'], wait: '@first' }) + t.tag('Turn 30: 9,550', 1010, 182, { on: 7, now: ['7@nine'], wait: '@about' });
    s += t.note(bx, 616, 'Example of the page: short messages of the same size', { on: 6, wait: '@example' });
    return { s: s };
  };

  // step 9: Hindi and English, and the stop of a question
  S[9] = function () {
    var s = '', X = 96;
    s += t.txt(X, 140, 'The same sentence', { on: 0 }, B) + t.txt(X, 188, 'English', { on: 0 }) + t.dots(X + 110, 170, 7, 15, 26, '#8DA3C4', { on: 1, wait: '@sentence' }) + t.txt(X + 348, 192, '7 tokens', { on: 3, wait: '@english' }, B);
    s += t.txt(X, 246, 'Hindi', { on: 0 }) + t.dots(X + 110, 228, 29, 15, 26, NAVY, { on: 1, wait: '@hindi' }, 25) + t.txt(X + 604, 262, '29 tokens', { on: 3, wait: '@hindi' }, B) + t.tag('About 4 times as many', 1000, 254, { on: 3, now: ['3@four'], wait: '@four' });
    s += t.note(X, 322, 'Tokenizer cl100k_base, real count of the page', { on: 3, wait: '@test' });
    var P5 = ['Tokenizer', 'Window', 'Attention', 'Scores', 'Pick'];
    P5.forEach(function (q, j) { var xx = X + j * 224; s += ''; });
    P5.forEach(function (q, j) { var xx = X + j * 224; s += part('<rect class="hl" x="' + (xx - 5) + '" y="495" width="184" height="74" rx="13"/><rect class="sheet" x="' + xx + '" y="500" width="174" height="64" rx="11"/>' + text(xx + 87, 540, q, { a: 'middle', s: t.bold }), KP({ on: 2, now: j ? [] : ['2@tokenizer', '4@idea'], wait: L(2, '@tokenizer') + j * 60 })); if (j) s += part('<path d="M' + (xx - 44) + ',532 h38" stroke="#B9C1D0" stroke-width="2.4"/>', KP({ on: 2, wait: L(2, '@tokenizer') + j * 60 })); });
    s += t.card(X, 384, 420, ['Why does Hindi cost more?'], { on: 0, now: ['1@why'] }, t.PLUM) + t.down(X + 87, 452, 490, { on: 2, wait: '@tokenizer' });
    s += t.tag('First: which idea?', 660, 414, { on: 4, now: ['4@which'], wait: '@which' }) + t.tag('Half of the answer', 930, 414, { on: 5, now: ['5@half'], wait: '@half' });
    return { s: s };
  };
})();
KIT.w3.mid({ 5: 40, 6: 20, 7: 20, 9: 35 });

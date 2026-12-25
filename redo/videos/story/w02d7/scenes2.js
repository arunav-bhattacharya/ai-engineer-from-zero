/* Steps 10 to 17: numbers to remember, the quiet traps, the answer for Helen, the first two functions. */
(function () {
  var S = KIT.S, k = KIT, t = k.w3, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, KP = t.KP, L = t.L, G = t.G, tok = k.tok, X = 96;

  // step 10: characters, small window, large window (drawn to scale)
  S[10] = function () {
    var s = '';
    s += t.txt(X, 144, 'Numbers to keep', { on: 0 }, B) + part('<path class="rule" d="M' + X + ',164 H1184"/>', KP({ on: 0 }));
    ['b', 'i', 'l', 'l'].forEach(function (c, i) { s += part('<rect x="' + (X + i * 58) + '" y="190" width="50" height="54" rx="8" fill="#fff" stroke="#C3CAD8" stroke-width="1.5"/>' + text(X + 25 + i * 58, 225, c, { a: 'middle' }), KP({ on: 0 })); });
    s += t.right(X + 244, X + 304, 217, { on: 2, wait: '@token' }) + part(label(0, 217, '1 token', null, { left: X + 318 }), { on: 2, now: ['2@token'], wait: '@token' }) + t.txt(X + 450, 225, 'about 4 characters, in English', { on: 2, wait: '@characters' });
    s += t.track(X, 460, 1088, 40) + t.track(X, 562, 1088, 40);
    s += part(k.dev('serve', X + 54, 348, 1), KP({ on: 3, wait: '@ollama' })) + t.txt(X + 128, 334, 'Ollama', { on: 3, wait: '@ollama' }, B) + t.txt(X + 128, 368, 'runs models on your laptop', { on: 3, wait: '@runs' });
    s += t.txt(X, 446, 'Window on most laptops', { on: 0 }) + t.rect(X, 460, 1088 * .004, 40, NAVY, { on: 4, wait: '@four' }) + t.ltag('about 4,000 tokens', X + 18, 480, { on: 4, now: ['4@four'], wait: '@four' });
    s += t.txt(X, 548, 'Window of a large hosted model', { on: 0 }) + t.rect(X, 562, 1088, 40, '#8DA3C4', { on: 5, wait: '@reach' }) + part(text(X + 24, 590, 'about 1,000,000 tokens', { s: 'font-weight:650;fill:#fff' }), KP({ on: 5, wait: '@reach' })) + t.note(1184, 634, 'Both bars on one scale. October 2026', { on: 5, wait: '@reach' }, 'end');
    return { s: s };
  };

  // step 11: price, and an estimate
  S[11] = function () {
    var s = '', u = 520;
    s += t.txt(X, 144, 'Price of a small hosted model, for 1 million tokens', { on: 0 }, B);
    s += t.track(X + 100, 176, 988, 40) + t.track(X + 100, 236, 988, 40);
    s += t.txt(X, 202, 'Input', { on: 0 }) + t.rect(X + 100, 176, u / 5, 40, '#8DA3C4', { on: 1, wait: '@ten' }) + t.txt(X + 100 + u / 5 + 16, 204, '$0.10', { on: 1, wait: '@ten' }, B);
    s += t.txt(X, 262, 'Output', { on: 0 }) + t.rect(X + 100, 236, u, 40, NAVY, { on: 2, wait: '@five' }) + t.txt(X + 116 + u, 264, '$0.50', { on: 2, wait: '@five' }, B) + t.tag('5 times', X + 800, 256, { on: 2, now: ['2@five'], wait: '@five' });
    s += t.note(X, 312, 'Haiku 5.5 and GPT-6 Luna, list prices, October 2026', { on: 1, wait: '@ten' });
    s += part('<path class="rule" d="M' + X + ',340 H1184"/>', KP({ on: 0 })) + t.txt(X, 386, 'An estimate, with no code', { on: 0 }, B);
    s += part(k.page(X + 30, 460, 1.5), KP({ on: 0 })) + t.txt(X + 80, 454, '4,000', { on: 4, wait: '@four' }, B) + t.txt(X + 80, 486, 'characters', { on: 4, wait: '@characters' });
    s += t.right(X + 220, X + 340, 462, { on: 5, wait: '@about' }) + t.txt(X + 280, 444, '÷ 4', { on: 5, wait: '@about' }, { a: 'middle', s: t.bold }) + t.card(X + 356, 426, 230, ['1,000 tokens'], { on: 5, now: ['5@thousand'], wait: '@thousand' }, NAVY);
    s += t.right(X + 600, X + 670, 462, { on: 5, wait: '@fits' }) + t.rect(X + 686, 430, 402, 60, '#fff', { on: 5, wait: '@fits' }, '#8DA3C4') + t.rect(X + 690, 434, 98, 52, NAVY, { on: 5, wait: L(5, '@fits') + 300 }) + t.txt(X + 686, 524, 'Window: 4,000 tokens', { on: 5, wait: '@window' }) + t.tag('It fits', X + 1032, 566, { on: 5, now: ['5@fits'], wait: '@fits' });
    return { s: s };
  };

  // step 12: what changes a rough number
  S[12] = function () {
    var s = '', y0 = 200, u = 420 / 4;
    s += t.txt(X, 144, 'The same meaning, other counts', { on: 0 }, B) + t.txt(X, y0 + 28, 'Your rule', { on: 0 }) + t.rect(X + 230, y0, u, 40, '#8DA3C4', { on: 0 }) + t.tag('Rough', X + 420, y0 + 20, { on: 1, now: ['1@rough'], wait: '@rough' }) + t.tag('Prices change', X + 580, y0 + 20, { on: 1, now: ['1@prices'], wait: '@prices' });
    s += t.track(X + 230, y0 + 68, 858, 40) + t.track(X + 230, y0 + 136, 858, 40);
    s += t.txt(X, y0 + 96, 'Newer tokenizer', { on: 0 }) + t.rect(X + 230, y0 + 68, u * 1.3, 40, '#8DA3C4', { on: 2, wait: '@newer' }) + t.txt(X + 230 + u * 1.3 + 16, y0 + 96, 'about 30 % more (Claude)', { on: 2, wait: '@different' }) + t.txt(X, y0 + 164, 'Hindi', { on: 0 }) + t.rect(X + 230, y0 + 136, u * 4.1, 40, NAVY, { on: 2, wait: '@language' }) + t.txt(X + 230 + u * 4.1 + 16, y0 + 164, 'about 4 times', { on: 2, wait: '@language' });
    s += part('<path class="rule" d="M' + X + ',424 H1184"/>', KP({ on: 0 }));
    [['1. Estimate', 'With the rough numbers', '@first', t.GREY], ['2. Measure', 'Count the real tokens', '@measure', NAVY], ['3. Promise', 'Now give a budget', '@promise', GREEN]].forEach(function (q, i) { var x = X + i * 378; s += t.card(x, 470, 332, [q[0], q[1]], { on: 3, now: ['3' + q[2]], wait: q[2] }, q[3]); if (i) s += t.right(x - 40, x - 10, 517, { on: 3, wait: q[2] }); });
    return { s: s };
  };

  // step 13: loud and quiet. The prompt is longer than the window: its first lines go
  S[13] = function () {
    var s = '', x = 470, w = 400, R = '#F4E2DD', row = function (y, a, o, c) { return part('<rect x="' + (x + 14) + '" y="' + y + '" width="' + (w - 28) + '" height="50" rx="8" fill="' + (c || '#EEF2F9') + '"/>' + text(x + 32, y + 33, a), KP(o)); };
    s += t.card(X, 118, 312, ['Error', 'The program stops'], { on: 0, now: ['1@stop'] }, t.RED) + t.tag('You see it at once', X + 156, 252, { on: 1, now: ['1@see'], wait: '@see' });
    s += t.card(X, 330, 312, ['No error', 'The program goes on'], { on: 2, now: ['2@no', '2@error'], wait: '@dangerous' }, NAVY);
    s += t.txt(x, 146, 'The prompt of Helen', { on: 0 }, B) + row(166, 'Rules', { on: 0, off: '5@disappear' }, '#DCE5F4') + row(222, 'Older messages', { on: 0, off: '5@disappear' });
    s += part('<rect x="' + (x + 14) + '" y="166" width="' + (w - 28) + '" height="106" rx="8" fill="' + R + '" stroke="' + t.RED + '" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(x + w / 2, 227, 'Cut', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 5, wait: L(5, '@disappear') + 400 }));
    s += row(292, 'Documents', { on: 0 }) + row(348, 'New messages', { on: 0 }) + row(404, 'The question', { on: 0 });
    s += part('<rect x="' + x + '" y="280" width="' + w + '" height="186" rx="12" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP({ on: 3, wait: '@window' })) + t.tag('Small window', x + 90, 496, { on: 3, now: ['3@window'], wait: '@window' }) + t.tag('Too long', x + w - 64, 140, { on: 3, now: ['3@long'], wait: '@long' });
    s += t.tag('Ollama says nothing', 1040, 220, { on: 4, now: ['4@nothing'], wait: '@cut' }) + t.right(878, 916, 372, { on: 5, wait: '@answer' }) + t.msg(932, 342, ['A sure answer,', 'with no rules'], { on: 5, now: ['5@sure'], wait: '@answer' }) + t.tag('They blame the model', 1040, 496, { on: 6, now: ['6@blame'], wait: '@people' });
    return { s: s };
  };

  // step 14: a table of quiet traps
  S[14] = function () {
    var s = '', W = 1088, r = [['A budget', 'It counts words', 'Count tokens', 2, '@budget', '@tokens'], ['A limit for meaning', 'Copied, with no test', 'Test it on your own pairs', 3, '@limit', '@tests'], ['A model', 'It is famous', 'Test it on your questions', 4, '@team', '@famous'], ['Attention code', 'Shapes right, data wrong', 'Check the data too', 5, '@shapes', '@data']];
    s += t.sheet(X, 118, W, 396, { on: 0, now: ['1@traps'] }) + part(text(X + 28, 158, 'What', B) + text(X + 330, 158, 'The quiet trap', B) + text(X + 700, 158, 'What helps', B) + '<path class="rule" d="M' + X + ',180 H' + (X + W) + '"/>', KP({ on: 0 }));
    r.forEach(function (q, i) { var y = 232 + i * 76; s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 41) + '" width="' + (W - 24) + '" height="64" rx="8"/>' + text(X + 28, y, q[0], B) + text(X + 366, y, q[1]) + k.xmark(X + 340, y - 8), KP({ on: q[3], now: [q[3] + q[4]], wait: q[4] })) + t.txt(X + 700, y, q[2], { on: q[3], wait: q[5] }); if (i) s += part('<path class="rule" d="M' + (X + 20) + ',' + (y - 47) + ' H' + (X + W - 20) + '"/>', KP({ on: 0 })); });
    s += t.tag('No error in any of them', X + 146, 570, { on: 1, now: ['1@same'], wait: '@same' });
    return { s: s };
  };

  // step 15: the number that shows the fault. Real run of the page: a window of 512
  S[15] = function () {
    var s = '';
    s += t.card(X, 118, 260, ['Your call'], { on: 0, now: ['1@call'] }, t.GREY) + t.right(372, 430, 148, { on: 1, wait: '@succeeds' }) + t.card(446, 118, 260, ['It succeeds'], { on: 1, now: ['1@succeeds'], wait: '@succeeds' }, GREEN) + t.ok(680, 148, { on: 1, wait: '@succeeds' }) + t.right(722, 780, 148, { on: 1, wait: '@answer' }) + t.card(796, 118, 300, ['A worse answer'], { on: 1, now: ['1@worse'], wait: '@answer' }, t.RED);
    s += t.paper(X, 250, 760, 232, 'One long prompt, a window of 512', t.PLUM, { on: 0 }) + t.row(X, 348, 760, 'Tokens that the model reads', '512', { on: 2, now: ['2@token', '3@tokens'], wait: '@number' }) + t.row(X, 400, 760, 'The fact that you ask for', 'lost', { on: 2, wait: '@fault' }) + t.row(X, 452, 760, 'Error', 'none', { on: 2, wait: '@fault' });
    s += t.note(X, 516, 'Real run of the page: context_cut.py', { on: 2, wait: '@number' });
    s += t.pers(1010, 480, 1.75, { on: 0 }) + t.tag('The cheapest check', 1010, 540, { on: 2, now: ['2@cheapest'], wait: '@cheapest' });
    s += t.ltag('Wrong answer? Count the tokens first', X, 584, { on: 3, now: ['3@measure'], wait: '@wrong' });
    return { s: s };
  };

  // step 16: the answer for Helen
  S[16] = function () {
    var s = t.office(G, { on: 0 }) + t.man(G, 8, -28, 'Helen', { on: 0, now: ['1@helen'] }, { mood: 'happy' }) + t.tag('Helen', 340, 606, { on: 0, now: ['1@helen'] }), x = 676, w = 508;
    s += t.paper(x, 112, w, 294, 'From prompt to reply', t.TEAL, { on: 0, now: ['1@answer'] });
    [['1. Text becomes tokens', 2, '@text'], ['2. Tokens fill a window', 2, '@fill'], ['3. Attention joins them', 3, '@attention'], ['4. Scores, and one pick', 3, '@scores'], ['5. Then again', 4, '@again']].forEach(function (q, i) { s += t.row(x, 208 + i * 44, w, q[0], '', { on: q[1], now: [q[1] + q[2]], wait: q[2] }); });
    s += t.ltag('From memory', x, 454, { on: 5, now: ['5@memory'], wait: '@practice' }) + t.ltag('Mixed', x + 190, 454, { on: 5, now: ['5@mix'], wait: '@mix' }) + t.ltag('A few rough numbers', x, 510, { on: 6, now: ['6@numbers'], wait: '@few' });
    s += t.ltag('Wrong answer? Count the tokens first', x, 566, { on: 7, now: ['7@count'], wait: '@wrong' });
    return { s: s };
  };

  // step 17: the first two functions
  S[17] = function () {
    var s = '', q = tok;
    s += t.code(X, 116, 640, 'rebuild.py', [[q.k('def') + ' count_tokens(text):', 1, ['2@two'], '@functions'], ['    ' + q.k('raise') + ' NotImplementedError', 1, [], '@functions'], ['', 1], [q.k('def') + ' cost(tokens_in, tokens_out,', 1, ['2@two'], '@functions'], ['         price_in, price_out):', 1, [], '@functions'], ['    ' + q.k('raise') + ' NotImplementedError', 1, [], '@functions']], { on: 0, now: ['1@file'] }, { c: t.TEAL });
    s += t.tag('Your code goes here', 250, 470, { on: 2, now: ['2@write'], wait: '@write' }) + t.right(748, 782, 220, { on: 2, wait: '@two' });
    s += t.code(798, 116, 386, 'What you want to see', [['ok     count_tokens', 2, [], '@two'], ['ok     cost', 2, [], '@two'], ['...', 2, [], '@two'], ['2 of 7 ok', 2, ['2@notes'], '@two']], { on: 0 }, { c: GREEN });
    s += t.tag('No notes', 900, 390, { on: 2, now: ['2@notes'], wait: '@notes' });
    return { s: s };
  };
})();
KIT.w3.mid({ 11: 20, 12: 30, 13: 55, 14: 40, 15: 20, 17: 70 });

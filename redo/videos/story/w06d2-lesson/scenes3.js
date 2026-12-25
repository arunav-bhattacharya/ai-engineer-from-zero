/* Steps 4, 14, 15 and 17 */
(function () {
  var k = KIT, S = k.S, t = k.r2, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = t.KP, N = t.N, slot = t.slot, R = t.ORDER.indexOf('R11'), SO = t.sorted(t.POINTS);
  var ring = function (x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + (c || NAVY) + '" stroke-width="2.4"/>'; };

  // step 4: why not all twenty texts
  S[4] = function () {
    var s = '', Y = 188, M = 390, PX = 640, MX = 1080, m = Math.ceil(14 / 2) - 1;
    // the twenty short texts, all of them for the model
    s += part(N(20).map(function (i) { return '<text x="' + slot(i).toFixed(1) + '" y="128" text-anchor="middle" class="k" style="font-size:20px">' + (i + 1) + '</text>' + t.chip(slot(i), Y, t.ORDER[i], i === R); }).join(''), KP({ on: 0, off: '2@real' }));
    s += part(ring(slot(0) - 34, Y - 44, 54.6 * 19 + 68, 88), KP({ on: 1, off: '2@real', wait: '@all' })) + part(arrow('M' + (PX + 100) + ',238 V304', [PX + 100, 316], NAVY, { a: 90 }), KP({ on: 1, off: '2@real', cls: 'draw keep', wait: '@all' }));
    s += part('<rect class="sheet" x="' + PX + '" y="322" width="200" height="136" rx="10"/>' + t.lines(PX + 22, 344, 156, 5, 22), KP({ on: 1, off: '2@real', wait: '@all' })) + part(label(PX + 100, 492, 'All 20 in the prompt'), { on: 1, off: '2@real', now: ['1@twenty'], wait: '@twenty' });
    s += t.model(MX, M, .95, 'n4', { on: 1, now: ['1@model', '4@model'], wait: '@model' }) + part(arrow('M' + (PX + 212) + ',' + M + ' H' + (MX - 100), [MX - 88, M], NAVY), KP({ on: 1, off: '2@real', cls: 'draw keep', wait: '@model' })) + part(arrow('M' + (PX + 212) + ',' + M + ' H' + (MX - 100), [MX - 88, M], NAVY), KP({ on: 3, cls: 'draw keep', wait: '@prompt' }));
    s += part(k.tick(110, M) + text(134, M + 8.2, 'Possible for 20 short texts', B), KP({ on: 2, off: '2@real', wait: '@possible' }));
    // a real help center: many long texts
    s += N(36).map(function (i) { var x = 122 + (i % 9) * 46, y = 168 + Math.floor(i / 9) * 84; return part('<rect x="' + (x - 18) + '" y="' + (y - 34) + '" width="36" height="68" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + t.lines(x - 12, y - 25, 24, 5, 11.5, '#C9D1DF'), KP({ on: 2, wait: L(2, '@real', 0) + 500 + i * 34 })); }).join('');
    s += part(label(0, 492, 'Thousands of long texts', null, { left: 100 }), { on: 2, now: ['2@thousands'], wait: '@thousands' });
    // the long prompt: the right text is in its middle
    s += part(arrow('M530,' + M + ' H' + (PX - 24), [PX - 12, M], NAVY), KP({ on: 3, cls: 'draw keep', wait: '@each' })) + part('<rect class="sheet" x="' + PX + '" y="122" width="200" height="450" rx="10"/>' + N(14).map(function (i) { return i === m || i === m + 1 ? '' : t.lines(PX + 22, 142 + i * 30, 156, 2, 13); }).join(''), KP({ on: 3, off: '4@few', wait: '@each' }));
    s += part('<rect x="' + (PX + 14) + '" y="' + (136 + m * 30) + '" width="172" height="56" rx="7" fill="#E9ECF2" stroke="#8793AC" stroke-width="1.4"/>' + text(PX + 100, 136 + m * 30 + 36, 'R11', { a: 'middle', s: 'fill:#5D6A84' }), KP({ on: 3, off: '4@few', wait: '@each' }));
    s += part(label(0, 544, 'Money', null, { left: 100 }), { on: 3, now: ['3@money'], wait: '@money' }) + part(label(0, 544, 'Time', null, { left: 212 }), { on: 3, now: ['3@time'], wait: '@time' });
    s += part(label(0, 230, 'Easy to miss', [PX + 189, 136 + m * 30 + 20], { left: 880, from: [896, 250] }), { on: 3, off: '4@few', now: ['3@miss'], wait: '@miss' });
    // only four places
    s += N(4).map(function (i) { return part('<rect x="' + (PX + 14 + (i % 2) * 94) + '" y="' + (M - 104 + Math.floor(i / 2) * 94) + '" width="78" height="84" rx="8" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="7 6"/>', KP({ on: 4, wait: L(4, '@few', 0) + 500 + i * 130 })); }).join('');
    s += part(label(PX + 100, 492, 'Only a few texts'), { on: 4, now: ['4@few'], wait: '@texts' }) + part(label(PX + 100, 544, 'The right ones'), { on: 4, now: ['4@right'], wait: '@right' });
    s += part('<circle cx="572" cy="' + (M - 52) + '" r="25" fill="#fff" stroke="' + NAVY + '" stroke-width="2.2"/><text x="572" y="' + (M - 40.5) + '" text-anchor="middle" style="font-size:33px;font-weight:650;fill:' + NAVY + '">?</text>', KP({ on: 5, wait: '@who' })) + part(label(0, 602, 'Who reads each text with care?', null, { left: 100 }), { on: 5, now: ['5@care'], wait: '@read' });
    return { s: s, go: { 1: function (mv) { k.pulse('n4', mv, [L(1, '@twenty', 0)]); } } };
  };

  // step 14: three kinds of second step
  S[14] = function () {
    var s = '', X = [180, 440, 690, 930], y = [206, 280, 354], ok = 'fill:' + GREEN + ';font-weight:650', no = 'fill:' + BAD + ';font-weight:650', cell = function (r, c, q, b, w, st) { return part(text(X[c], y[r] + 8.2, q, { s: st || '' }), KP({ on: b, wait: w })); };
    s += part('<rect class="sheet" x="96" y="112" width="1090" height="280" rx="12"/><path class="rule" d="M96,170 H1186 M96,243 H1186 M96,317 H1186"/>' + text(X[0], 149, 'Second step', B) + text(X[1], 149, 'You need', B) + text(X[2], 149, 'Time', B) + text(X[3], 149, 'Your texts', B), KP({ on: 0 }));
    s += [[2, '@chat', 'Chat model', 'model'], [3, '@cross', 'Small cross-encoder', 'model'], [4, '@rented', 'A rented one', 'serve']].map(function (q, i) { return part(k.hi(106, y[i], 1070) + (i === 2 ? k.icon('serve', 140, y[i], 1.25) : '<rect x="119" y="' + (y[i] - 21) + '" width="42" height="42" rx="8" fill="#fff" stroke="#C3CAD8" stroke-width="1.4"/><g transform="translate(140 ' + y[i] + ') scale(' + (i ? .16 : .25) + ')">' + k.net('') + '</g>') + text(X[0], y[i] + 8.2, q[2], B), KP({ on: q[0], now: [q[0] + q[1]], wait: q[1] })); }).join('');
    s += part(N(3).map(function (i) { return '<text x="140" y="' + (y[i] + 8.2) + '" text-anchor="middle" class="k">' + (i + 1) + '</text>'; }).join(''), KP({ on: 1, off: 2, wait: '@three' }));
    s += cell(0, 1, 'nothing new', 2, '@nothing') + cell(0, 2, 'slow', 2, '@slow', no) + cell(0, 3, 'stay with you', 2, '@slow');
    s += cell(1, 1, 'one more model', 3, '@encoder') + cell(1, 2, 'fast', 3, '@encoder', ok) + cell(1, 3, 'stay with you', 3, '@computer');
    s += cell(2, 1, 'a key of your own', 4, '@company') + cell(2, 2, 'over the network', 4, '@runs') + cell(2, 3, 'go to a company', 4, '@gets', no);
    // each company praises its own model
    s += N(3).map(function (i) { var x = 96 + i * 196; return part(k.dev('serve', x + (k.tw('I am the best') + 36) / 2, 474, .9) + k.msg(x, 526, 'I am the best', { fill: ['#DCE5F4', '#E9E3EF', '#EAF1E8'][i] }).s, KP({ on: 5, wait: L(5, '@company', 0) + i * 420 })); }).join('') + part(label(0, 612, 'Each one praises its own model', null, { left: 96 }), { on: 5, now: ['5@best'], wait: '@best' });
    s += part(label(0, 440, 'Try two of them', null, { left: 790 }), { on: 6, now: ['6@two'], wait: '@two' }) + part(arrow('M870,464 V492', [870, 504], NAVY, { a: 90 }), KP({ on: 6, cls: 'draw keep', wait: '@your' })) + part(label(0, 526, 'With your own questions', null, { left: 790 }), { on: 6, now: ['6@questions'], wait: '@your' }) + part(arrow('M870,550 V578', [870, 590], NAVY, { a: 90 }), KP({ on: 6, cls: 'draw keep', wait: '@keep' })) + part(label(0, 612, 'Keep the one that finds more', null, { left: 790 }), { on: 6, now: ['6@finds'], wait: '@keep' });
    return { s: s };
  };

  // step 15: points are not percent. Real points of the two questions
  S[15] = function () {
    var s = '', X = [96, 656], W = 530, y = [386, 432], side = function (j, b, w, name, q, rows) {
      var x = X[j];
      s += part(text(x, 226, name, B) + k.msg(x, 242, q, { fill: '#DCE5F4' }).s, KP({ on: b, wait: w[0] })) + part('<rect class="sheet" x="' + x + '" y="336" width="' + W + '" height="152" rx="10"/>' + text(x + W - 22, 366, 'Points', { a: 'end', c: 'k' }), KP({ on: b, wait: w[1] }));
      rows.forEach(function (r, i) { var yy = 398 + i * 56; s += part(k.hi(x + 12, yy, W - 24) + text(x + 66, yy + 8.2, r[0] + '  ' + r[1]), KP({ on: b, now: r[5] ? [b + r[5]] : [], wait: r[3] })) + part(text(x + W - 30, yy + 8.2, r[2], { a: 'end', s: t.bold }), KP({ on: b, wait: r[4] })) + part(r[6] ? k.tick(x + 38, yy) : k.xmark(x + 38, yy), KP({ on: b, wait: r[7] })); });
    };
    s += part('<rect class="sheet" x="96" y="112" width="' + (k.tw('9 of 10 points = 90 %') + 52) + '" height="60" rx="10"/>' + text(122, 150, '8 of 10 points = 80 %'), KP({ on: 1, wait: '@points' })) + part('<path d="M112,162 L' + (96 + k.tw('9 of 10 points = 90 %') + 36) + ',122" stroke="' + BAD + '" stroke-width="3.2" stroke-linecap="round"/>', KP({ on: 1, wait: '@not' })) + part(label(0, 142, 'Not a percent', null, { left: 420 }), { on: 1, now: ['1@percent'], wait: '@percent' });
    side(0, 2, ['@question', '@text'], 'Emma’s question', ['I agreed to 40 dollars, but', 'you tried to take 60.'], [['R11', 'Payment does not match', '9', '@text', '@text', '', 1, '@text'], ['R24', 'Paid two times', '8', '@double', '@eight', '@double', 0, '@wrong']]);
    side(1, 3, ['@question', '@late'], 'A question about a salary', ['My salary came in today,', 'but it still failed.'], [['R01', 'Insufficient funds', '9', '@salary', '@salary', '', 0, '@salary'], ['R09', 'Funds not ready', '2', '@right', '@two', '@right', 1, '@right']]);
    s += part(label(0, 530, 'Points give an order', null, { left: 96 }), { on: 4, now: ['4@order'], wait: '@order' }) + part(label(0, 530, 'Points do not prove an answer', null, { left: 656 }), { on: 4, now: ['4@prove'], wait: '@not' });
    s += part(label(0, 598, 'Fast search', null, { left: 656 }) + arrow('M824,598 H838', [850, 598], NAVY) + '<circle cx="880" cy="598" r="22" fill="#fff" stroke="' + BAD + '" stroke-width="2.2"/><text x="880" y="608" text-anchor="middle" style="font-size:28px;font-weight:650;fill:' + BAD + '">?</text>' + arrow('M912,598 H936', [948, 598], NAVY), KP({ on: 5, wait: '@one' })) + part(label(0, 598, 'Second step', null, { left: 958 }), { on: 5, now: ['5@second'], wait: '@second' });
    s += part(t.small(96, 634, 'Real points of qwen3.5:4b on our computer'), KP({ on: 2, wait: '@points' }));
    return { s: s };
  };

  // step 17: when to leave the second step out
  S[17] = function () {
    var s = '', y = [186, 292], A = t.BEFORE, C = t.AFTER, W = t.FELL, one = N(20).filter(function (i) { return A[i] === 1; }), card = function (x, b, w, name, c) { return part(k.paper(x, 408, 534, 160, name, c), KP({ on: b, wait: w })); };
    s += part(text(96, y[0] - 38, 'Fast search alone: the place of the right text') + N(20).map(function (i) { return t.cell(i, y[0], A[i], A[i] < 5); }).join(''), KP({ on: 0 })) + part(text(96, y[1] - 38, 'With the second step'), KP({ on: 1, wait: '@second' })) + N(20).map(function (i) { return part(t.cell(i, y[1], C[i], C[i] < 5), KP({ on: 1, wait: L(1, '@second', 0) + i * 40 })); }).join('');
    s += one.map(function (i, j) { return part(ring(slot(i) - 25, y[0] - 25, 50, 50), KP({ on: 2, cls: 'keep plain', off: i === W ? '3@one' : undefined, wait: L(2, '@place', 0) + j * 60 })); }).join('') + part(label(0, 350, 'Place 1 can only stay or fall', null, { left: 96 }), { on: 2, now: ['2@fall'], wait: '@stay' });
    s += part(ring(slot(W) - 25, y[0] - 25, 50, 50, BAD) + ring(slot(W) - 25, y[1] - 25, 50, 50, BAD), KP({ on: 3, cls: 'keep plain', wait: '@one' })) + part(label(0, 350, 'From place 1 to place 5', null, { left: slot(W) - 27 }), { on: 3, now: ['3@one'], wait: '@one' });
    s += card(96, 4, '@study', 'A study of bank reports', '#C08A77') + part(text(122, 544, 'Its first search was already strong'), KP({ on: 4, wait: '@first' })) + part(k.xmark(132, 494) + text(154, 502, 'Worse results', { s: 'font-weight:650;fill:' + BAD }), KP({ on: 4, wait: '@worse' }));
    s += card(652, 5, '@another', 'Another study', '#93AB90') + part(text(678, 502, 'Right text not in the first 20') + k.tick(688, 536) + text(710, 544, 'Fewer misses: 2.9 % → 1.9 %', { s: 'font-weight:650;fill:' + GREEN }), KP({ on: 5, wait: '@fewer' }));
    s += part(label(0, 612, 'Count it with your own questions', null, { left: 96 }), { on: 6, now: ['6@count'], wait: '@count' }) + part(t.small(1186, 618, 'FinRAG-QA, 2026. Anthropic, 2024.', 'end'), KP({ on: 5, wait: '@study' }));
    return { s: s };
  };
})();

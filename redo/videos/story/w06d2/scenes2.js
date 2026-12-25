/* Steps 8 to 14 */
(function () {
  var k = KIT, S = k.S, t = k.r2, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = t.KP, N = t.N, IO = 'ease-in-out', slot = t.slot, R = t.ORDER.indexOf('R11'), SO = t.sorted(t.POINTS);
  var paper = function (x, y, w, h) { return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>'; };

  // step 8: the café and the search side by side
  S[8] = function () {
    var s = '', y = [176, 266, 356, 446, 536], X = 610, W = 912, row = function (i, b, pic, a, c, wa, wb, right) {
      return part(pic, { on: b, now: [b + wa], wait: wa }) + part(label(0, y[i], a, null, { left: 220 }), { on: b, now: [b + wa], wait: wa }) + part(arrow('M' + (240 + k.tw(a) + 24) + ',' + y[i] + ' H' + (X - 34), [X - 22, y[i]], NAVY), KP({ on: b, cls: 'draw keep', wait: wb })) + part(label(0, y[i], c, null, { left: X }), { on: b, now: [b + wb], wait: wb }) + part(right, KP({ on: b, wait: wb }));
    };
    s += part(text(96, 126, 'In the café', B) + text(X, 126, 'In the search', B), KP({ on: 1, wait: '@search' }));
    s += row(0, 2, paper(120, y[0] - 32, 58, 64) + '<path d="M120,' + (y[0] - 24) + ' a8,8 0 0 1 8,-8 h42 a8,8 0 0 1 8,8 Z" fill="#6B87B5"/>' + t.lines(130, y[0] - 12, 38, 3, 13, '#8793AC'), 'The job sheet', 'The question', '@sheet', '@question', k.msg(W, y[0] - 22, '40, not 60', { fill: '#DCE5F4' }).s);
    s += row(1, 2, k.halo(149, y[1] + 34, 30, 13) + k.draw('Figure', 149, y[1] + 36, 1, t.MAN), 'A person', 'A help text', '@person', '@help', paper(W, y[1] - 30, 130, 60) + t.lines(W + 14, y[1] - 14, 100, 2, 20, '#B9C5DA'));
    s += row(2, 3, k.halo(149, y[2] + 22, 38, 15) + k.draw('CafeTable', 149, y[2] + 24, 1, { r: 15 }) + k.draw('CvPile', 149, y[2] - 3, 1, { n: 200, h: .14 }), 'The quick look', 'The fast search', '@look', '@fast', '');
    s += part(N(20).map(function (i) { return '<rect x="' + (W + i % 10 * 18) + '" y="' + (y[2] - 18 + Math.floor(i / 10) * 20) + '" width="14" height="16" rx="3" fill="' + t.W + '"/>'; }).join('') + text(W + 192, y[2] + 8.2, '20'), KP({ on: 3, wait: '@twenty' }));
    s += row(3, 4, k.halo(149, y[3] + 32, 44, 15) + k.draw('Seated', 126, y[3] + 32, .82, { who: Object.assign({ pose: 'type' }, k.CAST.Emma) }) + k.draw('CafeTable', 149, y[3] + 33, .82) + k.draw('Seated', 172, y[3] + 34, .82, { flip: 1, who: Object.assign({ pose: 'type' }, t.MAN) }), 'The talk', 'The second step', '@talk', '@second', '');
    s += t.model(W + 38, y[3], .44, 'n8', { on: 4, now: ['4@model'], wait: '@model' }, 0) + part(text(W + 90, y[3] + 8.2, 'reads both'), KP({ on: 4, wait: '@together' }));
    s += row(4, 5, k.halo(149, y[4] + 34, 48, 12) + N(4).map(function (i) { var q = t.who(SO[i]); return k.draw('Cook', 116 + i * 22, y[4] + 36, .92, { apron: '#5B7195', top: '#F1EEE8', topD: '#C9CEDA', hair: ['#2F2A2A', '#8A6A4A', '#B08A5A', '#5B4436'][i], skin: i ? '#E3B99A' : '#A97C5F' }); }).join(''), 'Four jobs', 'Four texts for the model', '@jobs', '@texts', '');
    s += part('<rect x="' + (X - 13) + '" y="' + (y[3] - 40) + '" width="560" height="80" rx="12" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="8 7"/>', KP({ on: 6, wait: '@second' })) + part(label(0, 616, 'Reranking', null, { left: X }), { on: 6, now: ['6@reranking'], wait: '@reranking' }) + part(label(0, 616, 'rank: place', null, { left: X + 162 }), { on: 6, now: ['6@place'], wait: '@rank' }) + part(label(0, 616, 're: again', null, { left: X + 326 }), { on: 6, now: ['6@again'], wait: '@re' });
    return { s: s, go: { 4: function (mv) { k.pulse('n8', mv, [L(4, '@reads', 0)]); } } };
  };

  // step 9: two ways to read
  S[9] = function () {
    var s = '', X = 700, y = [222, 402], q = ['I agreed to 40', 'dollars, but you', 'tried to take 60.'], d = ['The amount or the', 'date is not the one', 'that you approved.'], tx = function (x, yy, A) { return A.map(function (a, i) { return text(x, yy + i * 31, a); }).join(''); };
    s += part('<path d="M654,112 V560" stroke="#C3CAD8" stroke-width="1.6"/>' + text(96, 130, 'Fast step', B) + text(X, 130, 'Second step', B), KP({ on: 1, wait: '@two' }));
    s += [['@question', q, 'a', '#DCE5F4', '@alone'], ['@text', d, 'b', '#E9E3EF', '@each']].map(function (r, i) {
      return part(paper(96, y[i] - 60, 240, 120) + tx(114, y[i] - 22, r[1]), KP({ on: 2, wait: r[0] })) + part(arrow('M343,' + y[i] + ' H358', [370, y[i]], NAVY), KP({ on: 2, cls: 'draw keep', wait: r[0] })) + t.model(426, y[i], .54, 'n9' + r[2], { on: 2, now: ['2' + r[4], '3@two'], wait: r[0] }, 0) + part(arrow('M482,' + y[i] + ' H502', [514, y[i]], NAVY) + N(4).map(function (j) { return '<rect x="' + (521 + j * 26) + '" y="' + (y[i] - 15) + '" width="22" height="30" rx="4" fill="' + r[3] + '" stroke="#8793AC" stroke-width="1"/>'; }).join(''), KP({ on: 2, wait: L(2, r[0], 0) + 500 }));
    }).join('');
    s += part(arrow('M568,' + (y[0] + 24) + ' V282', [568, 292], NAVY, { a: 90 }) + arrow('M568,' + (y[1] - 24) + ' V342', [568, 332], NAVY, { a: -90 }), KP({ on: 2, cls: 'draw keep', wait: L(2, '@each', 0) + 900 })) + part(text(568, 320, 'compare', { a: 'middle' }), KP({ on: 2, wait: L(2, '@each', 0) + 900 }));
    s += part(label(0, 520, 'Bi-encoder', null, { left: 96 }), { on: 3, now: ['3@bi'], wait: '@bi' }) + part(label(0, 520, 'bi: two texts, apart', null, { left: 268 }), { on: 3, now: ['3@means'], wait: '@means' });
    s += part(paper(X, 162, 300, 260) + tx(X + 20, 206, q) + '<path d="M' + (X + 18) + ',292 H' + (X + 282) + '" stroke="#D5DAE4" stroke-width="1.5"/>' + tx(X + 20, 332, d), KP({ on: 4, wait: '@question' })) + part(arrow('M' + (X + 308) + ',292 H' + (X + 330), [X + 342, 292], NAVY), KP({ on: 4, cls: 'draw keep', wait: '@time' })) + t.model(X + 406, 292, .66, 'n9c', { on: 4, now: ['4@model', '6@reads'], wait: '@reads' }, 0);
    s += part('<rect x="' + (X + 22 + k.tw('I agreed to')) + '" y="184" width="36" height="30" rx="5" fill="none" stroke="' + NAVY + '" stroke-width="2"/>', KP({ on: 5, wait: '@forty' })) + part('<rect x="' + (X + 22 + k.tw('tried to take')) + '" y="246" width="40" height="30" rx="5" fill="none" stroke="' + NAVY + '" stroke-width="2"/>', KP({ on: 5, wait: '@sixty' })) + part('<rect x="' + (X + 14) + '" y="309" width="' + (k.tw('The amount') + 9) + '" height="31" rx="5" fill="none" stroke="' + NAVY + '" stroke-width="2"/><rect x="' + (X + 21 + k.tw('date')) + '" y="340" width="' + (k.tw('is not the one') + 10) + '" height="31" rx="5" fill="none" stroke="' + NAVY + '" stroke-width="2"/>', KP({ on: 5, wait: '@amount' }));
    s += part('<path d="M' + (X + 262) + ',200 C' + (X + 290) + ',240 ' + (X + 290) + ',300 ' + (X + 262) + ',340" fill="none" stroke="' + NAVY + '" stroke-width="2.2"/>', KP({ on: 5, cls: 'draw keep', wait: '@amount' })) + part(label(0, 466, 'The words meet', null, { left: X }), { on: 5, now: ['5@meet'], wait: '@meet' });
    s += part(label(0, 520, 'Cross-encoder', null, { left: X }), { on: 6, now: ['6@cross'], wait: '@cross' }) + part(label(0, 520, 'across both texts', null, { left: X + 206 }), { on: 6, now: ['6@across'], wait: '@across' });
    s += part(arrow('M' + (X + 406) + ',350 V388', [X + 406, 400], NAVY, { a: 90 }), KP({ on: 7, cls: 'draw keep', wait: '@gives' })) + part(label(X + 406, 428, 'One number'), { on: 7, now: ['7@number'], wait: '@number' });
    return { s: s, go: { 2: function (mv) { k.pulse('n9a', mv, [L(2, '@question', 0) + 300]); k.pulse('n9b', mv, [L(2, '@text', 0) + 300]); }, 4: function (mv) { k.pulse('n9c', mv, [L(4, '@time', 0)]); } } };
  };

  // step 10: Emma's question again
  S[10] = function () {
    var s = '', Y = 166, Z = 330, go = {}, C = 740;
    s += t.places(120, { on: 1, wait: 0 }) + N(20).map(function (i) { return part('<rect x="' + (slot(i) - 24) + '" y="' + (Y - 34) + '" width="48" height="68" rx="6" fill="none" stroke="#C3CAD8" stroke-width="1.3" stroke-dasharray="4 4"/>', KP({ on: 1, wait: 0 })); }).join('');
    s += N(20).map(function (i) { return part(text(slot(i), Y + 64, t.POINTS[i], { a: 'middle', s: i === R ? t.bold + ';fill:' + GREEN : '' }), KP({ on: 3, wait: L(3, '@points', 0) + i * 60 - 700 })); }).join('');
    s += t.model(194, 490, .72, 'n10', { on: 2, now: ['2@model', '3@read'], wait: '@model' }, 'Small chat model') + part(k.msg(330, 444, ['I agreed to 40 dollars, but', 'you tried to take 60.'], { fill: '#DCE5F4' }).s, KP({ on: 3, now: ['3@question'], wait: '@each' })) + part(text(330, 552, '+ one text at a time'), KP({ on: 3, wait: '@together' }));
    s += part(text(96, 282, 'The new order', B), KP({ on: 4, wait: '@moved' })) + t.cut(290, 372, { on: 4, wait: '@one' }) + N(20).map(function (i) { return part('<g id="d1' + i + '">' + t.chip(0, 0, t.ORDER[i], i === R) + '</g>', KP({ on: 1, wait: 0 })); }).join('');
    s += part(label(0, 402, 'From place 6 to place 1', null, { left: 96 }), { on: 4, off: 5, now: ['4@one'], wait: '@one' });
    s += part(k.win(C, 390, 456, 190, 'Support bot'), KP({ on: 5, wait: '@bot' })) + part('<rect class="hl" x="' + (C + 10) + '" y="450" width="436" height="122" rx="14"/>' + k.msg(C + 18, 458, ['R11 Payment does not match: The', 'amount or the date is not the one', 'that you approved. Contact support.']).s, KP({ on: 5, now: ['5@amount'], wait: '@says' }));
    s += N(5).map(function (i) { return part('<circle cx="' + (C + 18 + i * 40) + '" cy="616" r="15" fill="#fff" stroke="' + GREEN + '" stroke-width="2"/><g transform="translate(' + (C + 17 + i * 40) + ' 616) scale(.72)">' + k.tick(0, 0) + '</g>', KP({ on: 6, wait: L(6, '@five', 0) + i * 200 })); }).join('') + part(label(0, 616, 'Right in 5 of 5 tries', null, { left: C + 206 }), { on: 6, now: ['6@right'], wait: '@right' });
    s += part(t.small(96, 634, 'Real points of qwen3.5:4b on our computer'), KP({ on: 3, wait: '@points' }));
    [1, 2, 3].forEach(function (b) { go[b] = function (mv) { N(20).forEach(function (i) { k.fly('d1' + i, false, [[0, [slot(i), Y], 1]]); }); if (b === 3) k.pulse('n10', mv, [L(3, '@read', 0), L(3, '@together', 0), L(3, '@gave', 0)]); }; });
    go[4] = function (mv) { SO.forEach(function (i, j) { var T = L(4, '@moved', 0) + (i === R ? 0 : 500 + j * 40); k.fly('d1' + i, mv, [[0, [slot(i), Y], 1], [T, [slot(i), Y], 1, IO], [T + 1100, [slot(j), Z], 1]]); }); };
    [5, 6].forEach(function (b) { go[b] = function () { SO.forEach(function (i, j) { k.fly('d1' + i, false, [[0, [slot(j), Z], 1]]); }); }; });
    return { s: s, go: go };
  };

  // step 11: twenty questions. Real places of the right text, before and after
  S[11] = function () {
    var A = [5, 2, 1, 1, 2, 5, 1, 1, 1, 1, 6, 3, 2, 1, 5, 8, 11, 1, 5, 1], C = [1, 2, 1, 1, 1, 1, 1, 1, 5, 1, 1, 1, 3, 1, 1, 2, 4, 1, 2, 1], W = 8;
    var s = '', y = [274, 432], cell = function (i, yy, v, on) { return '<rect x="' + (slot(i) - 23) + '" y="' + (yy - 23) + '" width="46" height="46" rx="7" fill="' + (on ? '#DCE5F4' : '#fff') + '" stroke="' + (on ? '#8DA3C4' : '#C3CAD8') + '" stroke-width="1.5"/>' + (v ? '<text x="' + slot(i).toFixed(1) + '" y="' + (yy + 8.2) + '" text-anchor="middle"' + (on ? '' : ' style="fill:' + BAD + '"') + '>' + v + '</text>' : ''); };
    s += part(text(96, 134, '20 questions in everyday words: the place of the right text', B), KP({ on: 1, wait: '@twenty' })) + N(20).map(function (i) { return part(cell(i, y[0], 0, 0), KP({ on: 1, off: '3@fast', wait: L(1, '@twenty', 0) + i * 50 })); }).join('');
    s += part('<rect x="96" y="160" width="22" height="22" rx="5" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>' + text(130, 179, 'in the first four'), KP({ on: 2, now: [], wait: '@first' })) + part('<rect x="330" y="160" width="22" height="22" rx="5" fill="#fff" stroke="#C3CAD8" stroke-width="1.5"/>' + text(364, 179, 'too low'), KP({ on: 2, wait: '@four' }));
    s += part(text(96, y[0] - 38, 'Fast search alone'), KP({ on: 3, wait: '@fast' })) + N(20).map(function (i) { return part(cell(i, y[0], A[i], A[i] < 5), KP({ on: 3, wait: L(3, '@fast', 0) + i * 70 })); }).join('') + part(label(0, 336, '13 of 20', null, { left: 96 }), { on: 3, now: ['3@thirteen'], wait: '@thirteen' });
    s += part(text(96, y[1] - 38, 'With the second step'), KP({ on: 4, wait: '@second' })) + N(20).map(function (i) { return part(cell(i, y[1], C[i], C[i] < 5), KP({ on: 4, wait: L(4, '@second', 0) + i * 70 })); }).join('') + part(label(0, 494, '19 of 20', null, { left: 96 }), { on: 4, now: ['4@nineteen'], wait: '@nineteen' });
    s += part('<rect x="' + (slot(W) - 28) + '" y="' + (y[0] - 28) + '" width="56" height="56" rx="10" fill="none" stroke="' + BAD + '" stroke-width="2.4"/><rect x="' + (slot(W) - 28) + '" y="' + (y[1] - 28) + '" width="56" height="56" rx="10" fill="none" stroke="' + BAD + '" stroke-width="2.4"/>', KP({ on: 5, wait: '@worse' })) + part(label(0, 494, 'From place 1 to place 5', null, { left: slot(W) - 28 }), { on: 5, now: ['5@five'], wait: '@five' });
    s += part(text(96, 560, 'Points for this question:', B), KP({ on: 6, wait: '@gave' })) + part(text(400, 560, 'four other texts 9, 8, 8, 8'), KP({ on: 6, wait: '@other' })) + part(text(710, 560, 'the right text 2', { s: 'font-weight:650;fill:' + BAD }), KP({ on: 6, wait: '@points' })) + part(label(0, 606, 'The second step can also be wrong', null, { left: 96 }), { on: 6, now: ['6@wrong'], wait: '@wrong' });
    s += part(t.small(1190, 634, 'Real run on our computer, judge: qwen3.5:4b', 'end'), KP({ on: 3, wait: '@fast' }));
    return { s: s };
  };

  // step 12: the price is time
  S[12] = function () {
    var s = '', X = 420, y = [216, 290], z = 30, card = [96, 474, 852], cw = 343, cy = 392;
    s += part(k.msg(96, 118, 'I agreed to 40 dollars, …', { fill: '#DCE5F4' }).s, KP({ on: 1, wait: '@question' })) + part('<path d="M' + X + ',120 V318" stroke="#8793AC" stroke-width="1.8"/>', KP({ on: 1, wait: '@comes' })) + part(label(0, 141, 'The user waits', null, { left: X + 16 }), { on: 1, now: ['1@waits'], wait: '@waits' });
    s += part(text(96, y[0] + 8.2, 'Fast search', B) + t.bar(X, y[0], 3, t.W, 32) + text(X + 18, y[0] + 8.2, 'less than 0.1 seconds'), KP({ on: 2, wait: '@fast' })) + part(text(96, y[1] + 8.2, 'Chat model, 20 texts', B), KP({ on: 3, wait: '@chat' }));
    s += part('<g id="w12"><rect class="bar" x="' + X + '" y="' + (y[1] - 16) + '" width="600" height="32" rx="5"/></g>', { on: 3, now: ['3@twenty#2'], wait: '@twenty', cls: 'draw' }) + part(text(X + 616, y[1] + 8.2, 'about 20 s', B), KP({ on: 3, wait: '@seconds' })) + part(label(0, 338, 'Too long for a chat', null, { left: X }), { on: 4, now: ['4@long'], wait: '@long' });
    s += [[5, '@encoder', 'A small cross-encoder', '#93AB90'], [7, '@rent', 'A rented one', '#A394B8']].map(function (q, i) { var x = 96 + i * 556; return part(k.paper(x, 384, 536, 170, q[2], q[3]), KP({ on: q[0], wait: q[1] })); }).join('');
    s += part(text(118, 474, 'gives one number, writes no text'), KP({ on: 5, now: [], wait: '@number' })) + part(k.hi(110, 511, 508) + text(118, 519, '1,800 texts in one second', B), KP({ on: 6, now: ['6@thousand'], wait: '@thousand' }));
    s += part(text(674, 474, '20 texts for each question'), KP({ on: 7, wait: '@rent' })) + part(k.hi(666, 511, 508) + text(674, 519, '1,000 questions: $0.43', B), KP({ on: 7, now: ['7@cents'], wait: '@cost' }));
    s += part(t.small(96, 586, 'Speed on a graphics card, from the page of ms-marco-MiniLM-L6-v2'), KP({ on: 6, wait: '@thousand' })) + part(t.small(96, 614, 'Price: an example price of rerank-3 with 400 tokens for each text'), KP({ on: 7, wait: '@cost' }));
    return { s: s };
  };

  // step 13: the pool
  S[13] = function () {
    var s = '', Y = 186, fr = function (n, c) { return '<rect x="' + (slot(0) - 34) + '" y="' + (Y - 46) + '" width="' + (54.6 * (n - 1) + (n < 20 ? 61.3 : 68)) + '" height="92" rx="12" fill="none" stroke="' + (c || NAVY) + '" stroke-width="2.4"/>'; }, e = [212, 560];
    s += t.places(128, { on: 1, wait: 0 }) + N(20).map(function (i) { return part(t.chip(slot(i), Y, t.ORDER[i], i === R), KP({ on: 1, wait: 0 })); }).join('');
    s += part(fr(20), KP({ on: 2, off: '3@five', wait: '@group' })) + part(label(0, 262, 'The pool', null, { left: 88 }), { on: 2, now: ['2@pool'], wait: '@pool' }) + part(fr(5), KP({ on: 3, off: '6@twenty', wait: '@five' })) + part(label(0, 262, 'Place 6 stays outside', null, { left: slot(R) - 26 }), { on: 3, off: '6@twenty', now: ['3@outside'], wait: '@outside' });
    s += part(arrow('M' + slot(2) + ',290 V332', [slot(2), 344], NAVY, { a: 90 }), KP({ on: 1, cls: 'draw keep', wait: '@reads' })) + part(label(0, 370, 'The second step', null, { left: 130 }), { on: 1, now: ['1@second', '4@second'], wait: '@reads' }) + part(label(0, 370, 'It never sees R11', null, { left: slot(R) - 26 }), { on: 4, off: '6@twenty', now: ['4@never'], wait: '@never' });
    s += part(k.halo(e[0] + 18, e[1] + 4, 62, 26) + k.draw('Seated', e[0] - 20, e[1], 1.2, { who: Object.assign({ pose: 'type' }, k.CAST.Emma) }) + k.draw('CafeTable', e[0] + 20, e[1] + 2, 1.2) + k.draw('CvPile', e[0] + 20, e[1] - 30.4, 1.2, { n: 180, h: .14 }), { on: 5, now: ['5@emma'], wait: '@emma' }) + part(label(0, 520, 'Emma can go back to the pile', null, { left: 300 }), { on: 5, now: ['5@back'], wait: '@back' }) + part(label(0, 572, 'A reranker cannot', null, { left: 300 }), { on: 5, now: ['5@reranker'], wait: '@reranker' });
    s += part(fr(20, GREEN), KP({ on: 6, wait: '@twenty' })) + part(label(0, 262, 'Place 6 is in the pool now', null, { left: slot(R) - 26 }), { on: 6, now: ['6@twenty'], wait: '@twenty' }) + part(label(0, 370, 'Look at these 20 texts first', null, { left: slot(R) - 26 }), { on: 6, now: ['6@look'], wait: '@look' });
    return { s: s };
  };

  // step 14: try it
  S[14] = function () {
    var s = '', y = [212, 296, 380, 464], X = 890, f = [136, 236, 336, 436, 536], chk = function (i) { return '<rect x="122" y="' + (y[i] - 14) + '" width="28" height="28" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>'; };
    s += part(k.paper(96, 106, 560, 416, 'Do it for your own bot', '#5B7195'), KP({ on: 1, wait: '@take' })) + [['Print 20 texts for each of 10 questions', 1, '@print', '@twenty'], ['Right text missing: repair the search', 2, '@repair', '@search'], ['Right text too low: add a second step', 3, '@add', '@step'], ['Count with it and without it', 4, '@count', '@without']].map(function (q, i) { return part(k.hi(110, y[i], 532) + chk(i) + text(170, y[i] + 8.2, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })) + part(k.tick(135, y[i]), KP({ on: q[1], cls: 'draw keep', wait: q[3] })); }).join('');
    s += [['Fast search', 1, '@print', ['2@search']], ['20 texts', 1, '@twenty', ['1@twenty']], ['Second step', 3, '@add', ['3@add']], ['4 texts', 3, '@step', []], ['Chat model', 3, '@step', ['6@answer']]].map(function (q, i) { return part(label(X, f[i], q[0]), { on: q[1], now: q[3], wait: q[2] }) + (i ? part(arrow('M' + X + ',' + (f[i - 1] + 24) + ' V' + (f[i] - 36), [X, f[i] - 24], NAVY, { a: 90 }), KP({ on: q[1], cls: 'draw keep', wait: q[2] })) : ''); }).join('');
    s += part('<path d="M' + (X + 66) + ',' + f[1] + ' H1060 V' + f[3] + ' H' + (X + 74) + '" fill="none" stroke="' + GREEN + '" stroke-width="2.2" stroke-dasharray="8 6"/>' + arrow('M' + (X + 80) + ',' + f[3] + ' H' + (X + 74), [X + 62, f[3]], GREEN, { a: 180 }) + '<rect x="1002" y="' + (f[2] - 20) + '" width="116" height="40" rx="6" fill="#FBFAF7"/>', KP({ on: 5, wait: '@use' })) + part(label(1060, f[2], 'If it fails'), { on: 5, now: ['5@fails'], wait: '@fails' });
    s += part(label(0, 584, 'Your user always gets an answer', null, { left: 96 }), { on: 6, now: ['6@always'], wait: '@always' });
    return { s: s };
  };
})();

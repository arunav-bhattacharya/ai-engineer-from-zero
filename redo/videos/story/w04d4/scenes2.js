/* Steps 12 to 15 and 17 to 23: the name of the work, the repair (choose, shorten, order), the test, too little, the log, the coding assistant, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.c4, w = k.work, h = k.hw, KP = w.KP, C2 = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, C = t.C, IO = 'ease-in-out';

  // step 12: the name of the work, and its four parts
  S[12] = function () {
    var s = '', X = 330, W = 300, N = [['Instructions', C.ins], ['Help pages', C.pages], ['Summary', C.sum], ['Last messages', C.chat], ['The question', C.q]], RX = 730, y = function (i) { return 126 + i * 126; };
    s += part(label(0, 134, 'Context engineering', null, { left: 96 }), { on: 1, now: ['1@context'], wait: '@context' }) + w.txt(X, 202, 'The context', { on: 2, wait: '@context' }, B);
    s += w.txt(X, 598, 'All the text of one call', { on: 2, wait: '@call' }, { c: 'k' }) + w.block(96, 356, 168, 80, 'Your code', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@code'], wait: '@code' }, 'source') + w.ar('M274,396 H306', [318, 396], { on: 3, now: ['3@fills'], wait: '@fills' });
    [['Choose', 'The pages that it needs', 4, '@choose', '@pages'], ['Shorten', 'The old part of the chat', 5, '@shorten', '@old'], ['Order', 'The question goes last', 6, '@put', '@order'], ['Count', 'The size of each part', 7, '@count', '@each']].forEach(function (q, i) { s += h.num(RX, y(i) + 47, i + 1, { on: 3, wait: k.when(3, '@four', 0) + i * 200 }) + h.duo(RX + 36, y(i), 418, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, NAVY, {}, { on: q[2], wait: q[4] }); });
    // the pile of the opening: each part of the text is one solid block
    var K = ['violet', 'sand', 'mint', 'sky', 'blue'], SG = ['prompt', 'document', 0, 'message', 'question'], H8 = [[], [[4, L(4, '@pages', 0)]], [[5, L(5, '@old', 0)]], [[5, L(5, '@shorten', 0)]], []];
    var D = k.blocks('c8', N.map(function (q, i) { return { k: i, t: SG[i] ? k.signed(SG[i], q[0], 28) : q[0], w: W, h: 56, c: K[i], d: 60, p: { x: X + W / 2, y: 261 + i * 66 }, b: i ? 1 : 0, at: 200 + i * 330, way: 'side', dx: -160, hop: [[2, L(2, '@text', 0) + i * 110], [3, L(3, '@fills', 0) + i * 110]].concat(H8[i], [[6, L(6, '@order', 0) + i * 70], [7, L(7, '@count', 0) + i * 160]]) }; }), { on: 0 }, [2200, '36% 45%']);
    return { s: s + D.s, dy: 4, go: D.all(7) };
  };
  // step 13: choose the pages
  S[13] = function () {
    var s = '', i, g = '', X = 96, Y = 178, cell = function (j) { return [X + 22 + (j % 26) * 20.6, Y + 8 + Math.floor(j / 26) * 24.4]; }, HIT = [[62, 'Due dates'], [185, 'Late fee'], [251, 'Returned payments']], OLD = 67, box = function (j, c) { var q = cell(j); return '<rect x="' + q[0] + '" y="' + q[1] + '" width="14" height="18" rx="2.5" fill="' + c + '"/>'; };
    for (i = 0; i < 338; i++) g += box(i, '#DDE4F0');
    s += part(k.paper(X, 106, 576, 410, 'The manual', '#5B7195'), { on: 1, cls: 'keep', wait: 0 }) + part(g, { on: 1, cls: 'keep', wait: 0 }) + part(text(790, 134, 'The new context', B), { on: 1, cls: 'keep', wait: '@text' });
    s += part('<rect x="' + (X + 14) + '" y="' + (Y + 4) + '" width="26" height="328" rx="6" fill="' + NAVY + '" fill-opacity=".16" id="scan8"/>', { on: 2, off: 3, cls: 'keep', wait: '@searches' }) + w.chip(X, 558, 440, C2.f('search') + '(manual, ' + C2.s('"late fee"') + ')', { on: 2, now: ['2@searches'], wait: '@searches' });
    s += HIT.map(function (h, i) { var q = cell(h[0]); return part('<rect x="' + (q[0] - 3) + '" y="' + (q[1] - 3) + '" width="20" height="24" rx="4" fill="' + NAVY + '"/>', { on: 2, cls: 'keep', wait: L(2, '@match', 0) + i * 260 }) + t.block(790, 156 + i * 68, 400, 54, h[1], C.pages, { on: 3, now: ['3@three#2'], wait: L(3, '@three#2', 0) + i * 260 }, { b: i === 1 }); }).join('') + part(arrow('M684,250 H766', [778, 250], NAVY), { on: 3, cls: 'draw keep', wait: '@three#2' });
    s += part(label(0, 388, '3 of 338 pages', null, { left: 790 }), { on: 3, now: ['3@three#2'], wait: '@go' });
    var o = cell(OLD); s += part('<rect x="' + (o[0] - 3) + '" y="' + (o[1] - 3) + '" width="20" height="24" rx="4" fill="#F0D9D4" stroke="' + BAD + '" stroke-width="1.6"/>', { on: 4, cls: 'keep', wait: '@old' }) + part('<path d="M' + (o[0] - 6) + ',' + (o[1] - 6) + ' l26,30 m0,-30 l-26,30" stroke="' + BAD + '" stroke-width="3" stroke-linecap="round"/>', { on: 4, cls: 'keep', wait: L(4, '@old', 0) + 700 }) + part(label(0, 456, 'Delete the old fee page', null, { left: 790 }), { on: 4, now: ['4@deletes'], wait: '@old' }) + part(label(0, 512, 'Repair it in the manual', null, { left: 790 }), { on: 5, now: ['5@repair'], wait: '@repair' });
    return { s: s, go: { 2: function (mv) { var a = L(2, '@searches', 0); k.fly('scan8', mv, [[0, [0, 0], 1], [a + 300, [0, 0], 1, IO], [a + 2600, [518, 0], 1]]); } } };
  };

  // step 14: the short chat
  S[14] = function () {
    var s = '', X = 96, W = 380, i, w, g = ['', ''], y = function (j) { return 160 + j * 11.6 + (j > 27 ? 12 + (j - 28) * 9 : 0); };
    for (i = 0; i < 32; i++) { w = 130 + (i * 67) % 120; g[i > 27 ? 1 : 0] += '<rect x="' + (i % 2 ? X + 20 : X + W - 20 - w) + '" y="' + y(i) + '" width="' + w + '" height="' + (i > 27 ? 14 : 8) + '" rx="' + (i > 27 ? 5 : 3.5) + '" fill="' + (i % 2 ? '#D9D3C6' : '#B9CAE8') + '"/>'; }
    s += part('<rect class="sheet" x="' + X + '" y="106" width="' + W + '" height="480" rx="12"/>' + text(X + 20, 140, '32 messages', B), { on: 1, cls: 'keep', wait: '@chat' }) + part(g[0], { on: 1, cls: 'keep', wait: '@wrote' }) + part('<rect class="hl" x="' + (X + 8) + '" y="' + (y(28) - 8) + '" width="' + (W - 16) + '" height="' + (y(31) - y(28) + 32) + '" rx="8"/>' + g[1], { on: 1, now: ['2@four'], cls: 'keep', wait: '@thirty' });
    s += part(label(0, y(29) + 14, 'Word for word', null, { left: 560 }), { on: 2, now: ['2@word'], wait: '@word' }) + part(arrow('M486,' + (y(29) + 14) + ' H536', [548, y(29) + 14], NAVY), { on: 2, cls: 'draw keep', wait: '@word' });
    s += part('<path d="M482,162 h12 V474 h-12" fill="none" stroke="#A394B8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' + arrow('M494,250 H536', [548, 250], '#84749B'), { on: 3, cls: 'draw keep', wait: '@older' }) + part(k.paper(560, 106, 630, 244, 'Summary of the older 28', '#A394B8'), { on: 3, cls: 'keep', wait: '@summary' });
    s += [['“… set up AutoPay for her phone bill …”', 0, 0], ['“The initial payment failed on ', 'October 3', ' …”'], ['“… and provided reference number ', 'BP-48213', '.”'], ['“… added her electricity bill …”', 0, 0]].map(function (q, i) { var yy = 204 + i * 40, x1 = 584 + k.tw(q[0]) * .98; return part(text(584, yy, q[0] + (q[1] ? '<tspan style="' + bold + ';fill:' + NAVY + '">' + q[1] + '</tspan>' + q[2] : '')), { on: 3, cls: 'keep', wait: L(3, '@older', 0) + 200 + i * 300 }); }).join('');
    s += part(label(0, 388, 'Keep dates, amounts and numbers', null, { left: 560 }), { on: 4, now: ['4@exactly'], wait: '@keep' });
    s += part(t.bar(560, 448, 470, C.chat, 24) + text(1190, 456.2, '470 tokens', { a: 'end' }), { on: 5, off: '5@ninety', cls: 'keep', wait: '@seventy' }) + part(t.bar(560, 448, 470, '#D5E0D2', 24) + t.bar(560, 448, 91, '#A394B8', 24) + text(1190, 456.2, '91, not 470', { a: 'end', s: bold }), { on: 5, cls: 'keep', wait: '@ninety' });
    s += part(label(0, 612, 'The full chat stays in the database', null, { left: 560, icon: 'data' }), { on: 6, now: ['6@database'], wait: '@database' });
    return { s: s };
  };

  // step 15: the order
  S[15] = function () {
    var s = '', X = 116, W = 440, y = function (i) { return 116 + i * 78; }, N = [['Instructions', C.ins, 1, '@instructions'], ['3 help pages', C.pages, 2, '@pages'], ['Summary of the older chat', C.sum, 2, '@summary'], ['The last 4 messages', C.chat, 2, '@last'], ['The question', C.q, 3, '@question']], X2 = 640, BW = 520;
    s += w.ar('M86,120 V478', [86, 490], { on: 1, wait: '@order' }, NAVY, { a: 90 });
    s += part(label(0, y(0) + 31, 'The same each time', null, { left: X2 }), { on: 1, now: ['1@same'], wait: '@same' }) + part(label(0, y(4) + 31, 'Close to the answer', null, { left: 176 + 400 }), { on: 3, off: 6, now: ['3@close'], wait: '@close' });
    s += w.paper(X2, 194, 544, 160, 'A test of Anthropic, long documents', '#5B7195', { on: 4, now: ['4@tested'], wait: '@tested' }) + part(k.tick(X2 + 34, 298) + text(X2 + 58, 306.2, 'Question at the end') + text(X2 + 520, 306.2, 'up to 30% better', { a: 'end', s: bold + ';fill:' + GREEN }), KP({ on: 5, wait: '@end' }));
    ['Call 1', 'Call 2', 'Call 3'].forEach(function (q, i) { var yy = 436 + i * 46, o = KP({ on: 6, wait: L(6, '@start', 0) + i * 250 }); s += part(text(X2, yy + 8, q) + t.bar(X2 + 80, yy, 300, C.ins, 32) + t.bar(X2 + 384, yy, 160, [NAVY, '#8DA3C4', C.pages][i], 32), o); });
    s += w.txt(X2 + 80, 402, 'The same start', { on: 6, wait: '@start' }, B) + w.txt(X2 + 384, 402, 'New', { on: 6, wait: '@start' }, B) + w.tag('Each call costs less', X2 + 272, 596, { on: 6, now: ['6@less'], wait: '@costs' });
    var K = ['violet', 'sand', 'mint', 'sky', 'blue'], SG = ['prompt', 'document', 0, 'message', 'question'], D = k.blocks('c11', N.map(function (q, i) { return { k: i, t: SG[i] ? k.signed(SG[i], q[0], 28) : q[0], w: W, h: 60, c: K[i], d: 60, p: { x: X + W / 2, y: y(i) + 31 }, b: i ? q[2] : 0, at: i ? L(q[2], q[3], 0) : 0, way: 'side', dx: 190, hop: i ? [] : [[1, L(1, '@instructions', 0)], [6, L(6, '@start', 0)]] }; }), { on: 0 }, [2200, '28% 45%']);
    return { s: s + D.s, go: D.all(6) };
  };

  // step 17: the test, the pull request, the closed issue
  S[17] = function () {
    k.dir = 'bill-app';
    var s = '', X = 96, W = 620, z = (W - 0) / 41136, RX = 776, RW = 408, row = function (y, a, b, u) { return a.map(function (v, i) { return part(t.res(X + i * 62.4, y, 56, v === 35 ? 0 : 1, v === 35 ? BAD : GREEN), KP({ on: b, wait: L(b, u, 0) + i * 120 })); }).join(''); };
    // the two texts of the test stand there from the first sentence, and each result comes at its word
    s += w.paper(X, 108, W, 156, 'Test: “How much is my late fee?”', '#8DA3C4', { on: 0, now: ['1@asks'] });
    [['Full manual', '41,136 tokens', '4 of 10 right', 1, '@before', 2, '@four', w.BAD], ['New context', '519 tokens', '10 of 10 right', 1, '@after', 3, '@all', w.G]].forEach(function (q, i) { var y = 202 + i * 40; s += w.txt(X + 24, y, q[0], { on: q[3], wait: q[4] }, B) + w.txt(X + 370, y, q[1], { on: q[3], wait: q[4] }, { a: 'end' }) + w.txt(X + 410, y, q[2], { on: q[5], wait: q[6] }, q[7]); });
    s += w.txt(X, 312, 'Before the repair', { on: 1, wait: '@before' }, B) + row(348, t.BEFORE, 2, '@four') + w.txt(X, 412, 'After the repair', { on: 1, wait: '@after' }, B) + row(448, [25, 25, 25, 25, 25, 25, 25, 25, 25, 25], 3, '@all');
    s += part(t.bar(X, 522, W, '#C07F6E', 28), KP({ on: 4, wait: '@old' })) + part('<text x="' + (X + W - 16) + '" y="530" text-anchor="end" style="fill:#fff;font-weight:650">about 41,000 tokens</text>', KP({ on: 4, wait: '@forty' })) + part(t.bar(X, 566, 519 * z, GREEN, 28) + text(X + 24, 574.2, '519 tokens', { s: bold }), KP({ on: 4, wait: '@five' })) + part(k.note(X + W, 624, 'Real run of a small model on our computer', 'end'), KP({ on: 2, wait: '@four' }));
    s += w.pr(RX, 108, RW, 204, 'Fix the context', 58, { on: 5, now: ['5@pull'], wait: '@pull' }) + w.txt(RX + 24, 206, 'Choose the pages again,', { on: 5, wait: '@page' }) + w.txt(RX + 24, 240, 'shorten the chat', { on: 5, wait: '@page' }) + w.txt(RX + 24, 286, 'Waits for a yes', { on: 5, off: '6@yes', wait: '@new' }, { c: 'k' }) + w.approved(RX + 24, 279, 'max approved', { on: 6, wait: '@yes' });
    // the pull request is merged before the issue is closed
    s += part('<rect x="' + (RX + RW - 134) + '" y="116" width="126" height="40" fill="#fff"/><rect x="' + (RX + RW - 134) + '" y="120" width="122" height="32" rx="16" fill="#8250DF"/>' + k.real.pull(RX + RW - 114, 136, '#fff') + '<text x="' + (RX + RW - 99) + '" y="143" style="font-size:20px;fill:#fff;font-weight:600">Merged</text>', KP({ on: 6, wait: L(6, '@yes', 450) }));
    s += w.who('Max', RX + 64, 500, 1.2, { on: 6, now: ['6@teammate'], wait: 0 }, {}, 'Teammate') + part(k.bubble(RX + 64, 326, 'Yes'), KP({ on: 6, now: ['6@yes'], wait: '@yes' })) + w.issue(RX + 148, 396, RW - 148, 136, 'Wrong late fee', 57, { on: 6, off: '6@closed', now: [], wait: '@issue' }, { repo: 'bill-app / support' }) + w.issue(RX + 148, 396, RW - 148, 136, 'Wrong late fee', 57, { on: 6, now: ['6@closed'], wait: '@closed' }, { repo: 'bill-app / support', state: 'closed' });
    s += w.tag('The same model, a new text', RX + RW / 2, 596, { on: 7, now: ['7@text'], wait: '@same' });
    return { s: s };
  };

  // step 18: too little
  S[18] = function () {
    var s = '', X = 420;
    s += t.block(96, 112, 270, 46, 'Instructions', C.ins, { on: 0 }) + t.block(96, 168, 270, 46, 'Due dates', C.pages, { on: 0 }) + t.block(96, 280, 270, 46, 'The question', C.q, { on: 0 }, { b: 1 }) + t.block(96, 224, 270, 46, 'Late fee', C.pages, { on: 0, off: '2@removed' }) + part('<rect x="96" y="224" width="270" height="46" rx="8" fill="none" stroke="' + BAD + '" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(122, 255.2, 'Late fee', { s: 'fill:' + BAD }) + k.xmark(338, 247), KP({ on: 2, wait: '@removed' }));
    s += part(text(X, 134, '10 tries without the fee page', B), KP({ on: 2, wait: '@asked' })) + [1, 1, 1, 1, 1, '5%', 1, 1, 1, 1].map(function (v, i) { return part(t.res(X + i * 77, 176, 70, v, v === 1 ? GREEN : BAD), KP({ on: v === 1 ? 3 : 4, wait: v === 1 ? L(3, '@nine', 0) + i * 120 : '@one' })); }).join('');
    s += part(k.tick(X + 12, 238) + text(X + 36, 246.2, '9 say: the text does not give the amount'), KP({ on: 3, wait: '@text' })) + part(k.cross(X + 14, 288) + text(X + 40, 296.2, '1 made it up: “The fee is 5% of the total bill …”', { s: 'fill:' + BAD }), KP({ on: 4, wait: '@five' }));
    s += part('<path d="M96,366 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 5 })) + k.llm(196, 496, .9, 'm12', { on: 5, now: ['5@model'], wait: 0 }) + w.tag('A page is missing', 196, 402, { on: 5, off: 6, now: ['5@missing'], wait: '@missing' });
    s += w.ar('M264,470 H452', [464, 470], { on: 6, now: ['6@look'], wait: '@look' }) + w.txt(364, 456, 'Look for it', { on: 6, wait: '@look' }, { a: 'middle' }) + w.ar('M464,514 H276', [264, 514], { on: 6, now: ['6@search'], wait: '@search' }, GREEN, { a: 180 }) + w.txt(364, 548, 'The page', { on: 6, wait: '@search' }, { a: 'middle' });
    s += w.win(478, 412, 330, 160, 'Tool: search', 'find', { on: 6, now: ['6@tool'], wait: '@tool' }) + part(k.input(498, 492, 290, 'late fee'), KP({ on: 6, wait: '@search' })) + w.ar('M820,490 H868', [880, 490], { on: 6, wait: '@manual' }) + w.paper(892, 412, 292, 160, 'The manual', C.pages, { on: 6, now: ['6@manual'], wait: '@manual' }) + w.txt(918, 520, 'Late fee: $25', { on: 6, wait: '@manual' }, w.G);
    return { s: s };
  };

  // step 19: the log
  S[19] = function () {
    var s = '', X = 96, R = [['Monday', 25, 91, 53, 14, 280], ['Tuesday', 25, 84, 61, 19, 312], ['Wednesday', 25, 97, 48, 11, 296], ['Thursday', 25, 91, 53, 14, 40474]], CX = [430, 560, 694, 822], H = ['Rules', 'Summary', 'Chat', 'Question'], y = function (i) { return 238 + i * 54; }, f = function (v) { return String(v).replace(/(\d)(\d{3})$/, '$1,$2'); }, w = function (v) { return Math.min(186, v * .115); };
    s += part(k.paper(X, 106, 1094, 356, 'Tokens in each part of the text', '#5B7195') + H.map(function (h, i) { return text(CX[i], 200, h, { a: 'end', c: 'k' }); }).join('') + text(930, 200, 'Pages', { a: 'end', c: 'k' }), { on: 1, cls: 'keep', wait: 0 }) + part(label(0, 516, 'See the fault before the customers', null, { left: X }), { on: 1, off: 6, now: ['1@see'], wait: '@see' });
    s += R.map(function (r, i) { var bad = i === 3; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y(i) - 24) + '" width="1070" height="48" rx="8"/>' + text(X + 26, y(i) + 8.2, r[0], B) + [1, 2, 3, 4].map(function (j) { return text(CX[j - 1], y(i) + 8.2, f(r[j]), { a: 'end' }); }).join('') + text(930, y(i) + 8.2, f(r[5]), { a: 'end', s: bold + (bad ? ';fill:' + BAD : '') }) + t.bar(954, y(i), bad ? 220 : w(r[5]), bad ? BAD : C.pages, 24) + (bad ? '<path d="M1094,' + (y(i) + 16) + ' l12,-32 h12 l-12,32 Z" fill="#fff"/><path d="M1094,' + (y(i) + 16) + ' l12,-32 M1106,' + (y(i) + 16) + ' l12,-32" stroke="' + BAD + '" stroke-width="2" stroke-linecap="round"/>' : ''), { on: bad ? 4 : i ? 3 : 2, now: bad ? ['4@jump'] : [], cls: 'keep', wait: bad ? '@changes' : i ? L(3, '@days', 0) + i * 300 : '@log' }); }).join('');
    s += part('<path d="M1016,212 V' + (y(3) + 30) + '" stroke="' + NAVY + '" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>' + text(1016, 200, 'Limit', { a: 'middle', s: bold }), { on: 5, cls: 'keep', wait: '@limit' }) + part(label(0, 516, 'Over the limit: a warning', null, { left: 888 }), { on: 5, now: ['5@warn'], wait: '@warn' });
    s += part(label(0, 516, '1 token = about 4 letters', null, { left: X }), { on: 6, now: ['6@token'], wait: '@token' }) + part(k.note(X, 572, 'An example of a log. The last bar is cut, because it is too long for the picture.'), { on: 3, cls: 'keep', wait: '@days' });
    return { s: s };
  };

  // step 20: the coding assistant
  S[20] = function () {
    var s = '', X = 96, W = 540, R = 676, RW = 508, ry = function (i) { return 170 + i * 84; };
    s += w.claude(X, 108, W, 300, { on: 0, now: ['1@code', '2@claude'] }, { cwd: '~/bill-app' }) + w.ask(X + 12, 250, W - 24, { on: 0, off: '2@asks' });
    s += w.you(X + 12, 246, W - 24, 'add a page: all late fees', { on: 2, off: '7@starts', now: [], wait: '@asks' }) + w.did(X + 12, 292, W - 24, 'Write', 'late_fees.py', { on: 2, off: '7@starts', now: ['2@copies'], wait: '@copies' }, 1) + w.out(X + 12, 328, W - 24, 'copies the old way', { on: 2, off: '7@starts', now: ['2@copies'], wait: L(2, '@copies', 0) + 300 }, 1);
    s += w.you(X + 12, 246, W - 24, '/clear', { on: 7, now: ['7@new'], wait: '@starts' }) + w.you(X + 12, 290, W - 24, 'add the page, see api.py and fees.py', { on: 7, now: ['7@two'], wait: '@names' }) + w.did(X + 12, 336, W - 24, 'Write', 'late_fees.py', { on: 8, wait: '@code' }) + w.out(X + 12, 372, W - 24, 'follows the rule', { on: 8, now: ['8@follows'], wait: '@follows' });
    s += w.paper(R, 108, RW, 408, 'The context of Claude Code', '#8DA3C4', { on: 3, now: [], wait: '@context' });
    [['Project rules: CLAUDE.md', 'A page calls the API', '@project'], ['The chat', 'Add a page: all late fees', '@chat'], ['A file: old-guide.md', 'A page reads the database', '@files'], ['Results of commands', 'Tests, lists of files', '@command']].forEach(function (q, i) {
      var y = ry(i), o = { on: 3, now: i === 0 ? ['3' + q[2], '4@rules', '6@rules'] : i === 2 ? ['3' + q[2], '4@old'] : ['3' + q[2]], wait: q[2] }, z = { on: 3, wait: q[2], off: i === 2 ? '4@disagrees' : 99 };
      if (i === 2) { o.off = '6@deletes'; }
      if (i) s += part('<path d="M' + (R + 24) + ',' + (y + 2) + ' H' + (R + RW - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 3, wait: '@context' }));
      s += part('<rect class="hl" x="' + (R + 10) + '" y="' + (y + 8) + '" width="' + (RW - 20) + '" height="72" rx="9"/>' + text(R + 26, y + 38, q[0], B), KP(o)) + part(text(R + 26, y + 69, q[1], { c: 'k' }), KP(z));
      if (i === 2) s += part(text(R + 26, y + 69, q[1], w.BAD) , KP({ on: 4, off: '6@deletes', wait: '@disagrees' })) + w.no(R + RW - 40, y + 42, { on: 4, off: '6@deletes', wait: '@disagrees' }) + part('<g opacity=".55">' + text(R + 26, y + 52, 'old-guide.md: deleted', { s: 'text-decoration:line-through' }) + '</g>', KP({ on: 6, wait: '@deletes' }));
      if (!i) s += w.ok(R + RW - 40, y + 42, { on: 8, wait: '@one' });
    });
    s += h.duo(R, 540, RW, '“Claude may pick one arbitrarily”', 'Documentation of Claude Code', { on: 5, now: ['5@claude'], wait: '@documentation' }, '#C07F6E');
    s += w.paper(X, 424, W, 210, 'Grace repairs the context', '#7FA487', { on: 6, wait: 0 });
    [['Delete the old guide', 6, '@deletes'], ['Keep the rules short and new', 6, '@keeps'], ['New chat, name two files', 7, '@starts']].forEach(function (q, i) { s += w.ok(X + 38, 516 + i * 42, { on: q[1], wait: q[2] }) + w.txt(X + 64, 524 + i * 42, q[0], { on: q[1], wait: q[2] }); });
    return { s: s, dy: 2 };
  };

  // step 21: three questions
  S[21] = function () {
    return { s: h.ask3([['Is the text short and the same?', 'For example: translate one sentence', 'Yes', 'Write good instructions', 'You need nothing more', 2, 3, '@same', '@write', '@nothing'],
      ['Does the text change each time?', 'Pages, messages, results', 'Yes', 'Context engineering in code', 'Choose, shorten, order, count', 4, 5, '@pages', '@code', '@choose', 'Then'],
      ['Does one task run for an hour?', 'The text grows at each step', 'Yes', 'Summary and notes too', 'The model writes notes to a file', 6, 7, '@text', '@summary', '@notes']], '@three'), dy: 4 };
  };

  // step 22: dos and don'ts
  S[22] = function () {
    return { s: h.dos([['Read the full text first', 'The fault is often there', 2, '@read', '@fault'], ['Repair a page at its source', 'Or it comes back', 3, '@repair', '@comes'], ['Same parts first, question last', 'Better answers, lower cost', 4, '@same', '@question'], ['Give each part a limit', 'Write its size to your log', 5, '@limit', '@write']],
      [['Send everything to be safe', 'More text can hide the right line', 6, '@everything', '@hide'], ['Put the time or a name on top', 'Then the start is new in each call', 7, '@time', '@start'], ['Trust a summary for amounts', 'Look in the full chat', 8, '@trust', '@look'], ['Cut the fact that it needs', 'The model can make one up', 9, '@cut', '@make']]), dy: 4 };
  };

  // step 23: the whole picture, and the work for today
  S[23] = function () {
    var s = '', Y = 122, X = 540, W = 270, N = [['Instructions', C.ins, 3, '@instructions'], ['3 help pages', C.pages, 2, '@pages'], ['Summary', C.sum, 2, '@chat'], ['Last messages', C.chat, 2, '@chat'], ['The question', C.q, 3, '@question']];
    s += w.block(96, 140, 182, 66, 'The manual', '#EEF2FA', C.pages, { on: 0 , now: ['2@pages'] }, 'document') + w.block(96, 302, 182, 66, 'The chat', '#EDF3EC', C.chat, { on: 0, now: ['2@chat'] }, 'message') + w.block(332, 221, 166, 66, 'Your code', '#DCE5F4', '#8DA3C4', { on: 1, now: ['2@code'], wait: 200 }, 'source');
    s += w.ar('M286,173 C316,173 300,240 312,240', [324, 240], { on: 1, now: ['2@pages'], wait: 400 }) + w.ar('M286,335 C316,335 300,268 312,268', [324, 268], { on: 1, now: ['2@chat'], wait: 400 }) + w.ar('M506,254 H516', [528, 254], { on: 1, wait: 700 });
    s += w.ar('M822,254 H862', [874, 254], { on: 1, wait: 1000 }) + k.llm(930, 254, .8, 'm17', { on: 1, now: ['4@model'], wait: 900 }) + w.ar('M988,254 H1016', [1028, 254], { on: 4, now: ['4@answers'], wait: '@answers' }, GREEN) + w.block(1040, 221, 144, 66, 'Answer', '#E3EFE3', '#7FA487', { on: 4, now: ['4@answers'], wait: '@answers' }, 'answer');
    s += w.tag('Each part counted', 1066, 146, { on: 3, now: ['3@counts'], wait: '@counts' });
    s += w.paper(96, 424, 1088, 206, 'Your turn, with your own program', NAVY, { on: 5, wait: 0 });
    [['Take one bad answer', 'of your own program', 5, '@bad'], ['Print the full text', 'and read all of it', 6, '@print'], ['Take out the rest', 'and ask again', 7, '@take']].forEach(function (q, i) { var x = 124 + i * 354; s += h.num(x + 14, 532, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, 540, q[0], { on: q[2], wait: q[3] }, B) + w.txt(x + 44, 576, q[1], { on: q[2], wait: q[3] }, { c: 'k' }); });
    var K = ['violet', 'sand', 'mint', 'sky', 'blue'], SG = ['prompt', 'document', 0, 'message', 'question'], D = k.blocks('c18', N.map(function (q, i) { return { k: i, t: SG[i] ? k.signed(SG[i], q[0], 26) : q[0], w: W, h: 47, c: K[i], d: 48, p: { x: X + W / 2, y: Y + 24 + i * 54 }, b: 1, at: 600 + i * 160, way: 'side', dx: -120, hop: [[q[2], L(q[2], q[3], 0)], [4, L(4, '@reads', 0) + i * 90]] }; }), { on: 0 }, [2200, '50% 36%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();

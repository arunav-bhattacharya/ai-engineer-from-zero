/* Steps 1 to 9: the two faults, one step of training, habit and fact, the post office, the signs. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', X = 96, W = 1088;
  // an arrow that is thick or thin: a push
  var push = z.push = function (x, y, w, t, c, o) { return part('<path d="M' + x + ',' + (y - t / 2) + ' h' + (w - 14) + ' v' + (-t * .5) + ' l14,' + t + ' l-14,' + t + ' v' + (-t * .5) + ' h' + (14 - w) + ' Z" fill="' + c + '" stroke="none"/>', KP(o)); };

  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Olivia', app: 'Support bot', x: 236, y: 112, w: 420, h: 480, nx: 148, ny: 450 }), Z = 700, V = 484;
    s += C.who({ on: 0, now: ['1@olivia'] }) + C.win({ on: 0, now: ['1@bot'] }) + C.q(188, ['Stop my water payment.'], { on: 0 }) + C.a(252, ['Label: payment_status'], { on: 0, now: ['3@wrong'] }) + C.q(342, ['What is the late fee?'], { on: 0 }) + C.a(406, ['The late fee is $25.'], { on: 0, now: ['3@invents'] }) + z.note(236, 620, 'Example messages', { on: 0 });
    s += z.paper(Z, 112, V, 206, 'Two faults', RED, { on: 0, now: ['2@faults'] }) + z.row(Z, 214, V, 'Labels', 'wrong', { on: 3, now: ['3@labels'], wait: '@wrong' }, NO) + z.row(Z, 272, V, 'Late fee', 'invented', { on: 3, now: ['3@fee'], wait: '@invents' }, NO);
    s += z.tile(Z, 354, V, 110, 'chat', 'A teammate', ['Let us fine-tune the model.'], { on: 4, now: ['4@teammate', '4@tune'], wait: '@teammate' }) + z.tile(Z, 500, V, 110, 'model', 'Fine-tuning', ['more training on your own examples'], { on: 5, now: ['5@training', '5@examples'], wait: '@tuning' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', w = 312;
    s += z.win(X, 140, w, 220, 'Fault 1: the labels', 'chat', { on: 0, now: ['1@faults'] }) + z.msg(X + 14, 214, ['Stop my water payment.'], { on: 0 }, { fill: '#DCE5F4' }) + z.txt(X + 26, 318, 'wrong label', { on: 0 }, { s: NO });
    s += z.win(X + W - w, 140, w, 220, 'Fault 2: the fee', 'chat', { on: 0, now: ['1@faults'] }) + z.msg(X + W - w + 24, 214, ['The late fee is $25.'], { on: 0 }) + z.txt(X + W - w + 26, 318, 'no page says that', { on: 0 }, { s: NO });
    s += z.win(500, 140, 280, 220, 'Training', 'model', { on: 0, now: ['1@training'] }) + z.net(640, 262, .85, 'n2', { on: 0 }, 0) + z.txt(640, 344, 'costs work', { on: 1, wait: '@costs' }, { a: 'middle' });
    s += z.ar('M490,250 H436', [418, 250], { on: 1, wait: '@one' }, NAVY, { a: 180 }) + z.ar('M790,250 H844', [862, 250], { on: 1, wait: '@one' });
    s += z.sheet(X, 420, W, 190, { on: 2, now: [2] }) + [['1', 'Which fault does the training repair?', '@which'], ['2', 'When is it worth the work?', '@worth']].map(function (q, i) { var y = 474 + i * 72; return part('<circle cx="' + (X + 52) + '" cy="' + y + '" r="24" fill="#DCE5F4" stroke="' + BLUE + '" stroke-width="1.8"/>' + text(X + 52, y + 8, q[0], { a: 'middle', s: B.s }), KP({ on: 2, wait: i ? q[2] : 0 })) + z.txt(X + 100, y + 8, q[1], { on: 2, wait: q[2] }, B); }).join('');
    return { s: s };
  };

  S[3] = function () {
    var s = '', Y = 112;
    s += z.paper(X, Y, 320, 190, 'One example', NAVY, { on: 0, now: ['1@example'] }) + z.txt(X + 24, 214, 'Stop my water payment.', { on: 0 }) + z.txt(X + 24, 264, 'cancel_payment', { on: 0 }, { s: OK });
    s += z.ar('M428,207 H466', [478, 207], { on: 1, wait: '@model' }) + z.win(490, Y, 300, 190, 'The model', 'model', { on: 0, now: ['1@training', '2@weights'] }) + z.net(640, 226, .82, 'n3', { on: 0 }, 0);
    s += z.ar('M802,207 H840', [852, 207], { on: 1, wait: '@measures' }) + z.paper(864, Y, 320, 190, 'Its answer', RED, { on: 1, now: ['1@answer'], wait: '@measures' }) + z.txt(888, 214, 'payment_status', { on: 1, wait: '@measures' }, { s: NO }) + z.txt(888, 264, 'far off', { on: 1, wait: '@far' });
    s += z.sheet(X, 346, 694, 264, { on: 0, now: ['2@moves'] }) + z.txt(X + 26, 392, 'The weights: numbers in the model', { on: 0, now: [] }, B) + [0, 1, 2, 3].map(function (i) { var y = 432 + i * 42, a = [330, 470, 250, 540][i], b = [22, -20, 24, -22][i]; return part('<path d="M' + (X + 40) + ',' + y + ' H' + (X + 640) + '" stroke="#D3D8E3" stroke-width="5" stroke-linecap="round"/><circle cx="' + (X + a) + '" cy="' + y + '" r="12" fill="#fff" stroke="' + BLUE + '" stroke-width="2.4"/>', KP({ on: 0 })) + part('<circle cx="' + (X + a + b) + '" cy="' + y + '" r="12" fill="' + NAVY + '"/>', KP({ on: 2, wait: L(2, '@tiny') + i * 160 })); }).join('');
    s += z.txt(826, 392, 'Hundreds of examples', { on: 3, now: ['3@hundreds'], wait: '@repeats' }, B) + z.gh(826, 410, 358, 90, { on: 3 }) + k.cells(850, 436, 20, 10, function () { return 'blue'; }, { on: 3, wait: '@repeats', step: 70 }, 24, 34) + z.ltag('Labels, or the fee?', 826, 560, { on: 4, now: [4, 5], wait: '@guess' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', w = 526, Z = 658;
    s += z.paper(X, 104, w, 400, 'The labels: a habit', GREEN, { on: 0, now: ['1@labels', '3@habit'] }) + ['payment_status', 'schedule_payment', 'cancel_payment', 'autopay', 'late_fee', 'card_update'].map(function (t, i) { var y = 206 + i * 48; return part(k.mono(X + 24, y, t), { cls: 'keep', on: 0 }) + push(X + 290, y - 8, 180, 16, '#93AB90', { on: 2, wait: L(2, '@push' + (0 ? '' : 'es')) + i * 90 }); }).join('');
    s += z.paper(Z, 104, w, 170, 'The fee: a fact', RED, { on: 0, now: ['4@fact', '4@fee'] }) + z.txt(Z + 24, 206, 'The late fee', { on: 0 }) + push(Z + 290, 198, 80, 5, RED, { on: 5, wait: '@weak' }) + z.txt(Z + 390, 206, 'weak', { on: 5, wait: '@weak' }) + z.txt(Z + 24, 252, 'It changes, the model keeps the old one', { on: 6, now: [], wait: '@old' }, { s: NO });
    s += z.paper(Z, 316, 186, 188, 'Document', NAVY, { on: 7, now: ['7@document'], wait: '@document' }) + z.txt(Z + 24, 416, ['Late fee:', '$15'], { on: 7, wait: '@document' }) + z.ar('M' + (Z + 198) + ',410 H' + (Z + 272), [Z + 284, 410], { on: 8, wait: '@adds' }, GREEN) + z.tag('RAG', Z + 241, 450, { on: 9, now: ['9@rag'], wait: '@rag' }) + z.tile(Z + 296, 316, 230, 188, 'chat', 'The request', [], { on: 8, now: ['8@question'], wait: '@adds' }) + z.txt(Z + 316, 408, ['the question', '+ the passage'], { on: 8, wait: '@adds' });
    s += z.ltag('Fine-tune for habits', X, 566, { on: 10, now: ['10@habits'], wait: '@fine' }) + z.ltag('Use RAG for facts', Z, 566, { on: 10, now: ['10@facts'], wait: '@use' });
    return { s: s };
  };

  // the post office. d.n: letters in the boxes from the start; d.more: they fill later
  var R = { x: 350, y: 396, f: 1.42 }, post = function (d) {
    var s = part(k.under(R.x, R.y, 104, 66, R.f) + draw('PostRoom', R.x, R.y, R.f, { n: d.n }), KP({ on: 0, now: d.now || [] }));
    (d.more || []).forEach(function (q) { s += part(draw('PostRoom', R.x, R.y, R.f, { n: q[0] }), KP(q[1])); });
    return s;
  }, DAN = function (u, v, o, f) { var a = z.at(R, u, v); return z.person('Daniel', a[0], a[1], R.f, o, f || {}, 0); };

  S[5] = function () {
    var s = '', t = z.at(R, 56, -12), d = z.at(R, -30, 14), Z = 720, V = 464;
    s += post({ n: 2, now: ['2@boxes'], more: [[6, { on: 3, wait: '@reads' }], [18, { on: 4, wait: '@hundreds' }]] }) + DAN(-30, 14, { on: 0, now: ['1@daniel', '2@he'] }) + z.tag('Daniel', d[0] - 46, d[1] + 34, { on: 0, now: ['1@daniel'] });
    s += part(k.halo(t[0], t[1], 54, 28) + draw('ShopTable', t[0], t[1], R.f) + draw('LetterHeap', t[0], t[1] - 27 * R.f, R.f, { n: 5 }), KP({ on: 0, now: ['2@letter'] })) + z.tag('Six boxes, one for each kind', 384, 606, { on: 2, now: ['2@six', '2@boxes'], wait: '@six' });
    s += z.paper(Z, 116, V, 226, 'First day: with a list', RED, { on: 0, now: ['3@first', '3@list'] }) + ['Read the letter', 'Read the list', 'Find the box'].map(function (q, i) { return z.txt(Z + 26, 218 + i * 46, (i + 1) + '   ' + q, { on: 3, wait: L(3, '@reads') + i * 260 }); }).join('') + z.rtag('slow', Z + V - 24, 264, { on: 3, now: ['3@slow'], wait: '@slow' });
    s += z.paper(Z, 384, V, 226, 'After hundreds of letters', GREEN, { on: 0, now: ['4@hundreds'] }) + ['Read the letter', 'The hand finds the box'].map(function (q, i) { return z.txt(Z + 26, 486 + i * 46, (i + 1) + '   ' + q, { on: 4, wait: L(4, '@hand') + i * 260 }); }).join('') + z.rtag('a habit', Z + V - 24, 580, { on: 4, now: ['4@without'], wait: '@without' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', c = z.at(R, 14, -8), q = z.at(R, 24, -8), pc = z.at(R, -6, -8), g = z.at(R, 76, -12), d = z.at(R, 8, 18), Z = 720, V = 464, H = 33 * R.f;
    s += post({ n: 18 }) + DAN(8, 18, { on: 0, now: ['2@daniel', '3@he'] }) + part(k.halo(c[0], c[1], 74, 38) + draw('ShopCounter', c[0], c[1], R.f), KP({ on: 0 })) + part(draw('PriceBook', q[0], q[1] - H, R.f), KP({ on: 0, now: ['3@book'] })) + part(draw('ParcelBox', pc[0], pc[1] - H, R.f * .72, { flat: 1 }), KP({ on: 0, now: ['1@parcel'] }));
    s += z.person('Grace', g[0], g[1], R.f, { on: 0, now: ['1@customer'] }, { flip: 1 }, 0) + z.tag('Customer', g[0], g[1] + 36, { on: 0, now: ['1@customer'] });
    s += z.msg(Z, 118, ['What does this parcel cost?'], { on: 1, now: ['1@price'], wait: '@asks' }, { fill: '#DCE5F4' }) + z.ltag('No guess from memory', Z, 208, { on: 2, now: ['2@guess'], wait: '@not' });
    s += z.paper(Z, 256, V, 260, 'The price book', TEAL, { on: 0, now: ['3@book'] }) + [['Letter', '1.00'], ['Small parcel', '4.50'], ['Large parcel', '9.00']].map(function (r, i) { return z.row(Z, 358 + i * 50, V, r[0], r[1], { on: 3, now: i === 1 ? ['3@number'] : [], wait: L(3, '@opens') + i * 160 }); }).join('') + z.note(Z + 24, 500, 'Example numbers', { on: 3, wait: '@opens' });
    s += z.ltag('A new price: replace one page', Z, 566, { on: 4, now: ['4@replaces', '4@page'], wait: '@changes' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', w = 526, Z = 658, a = 230, b = 850;
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="' + (w + 14) + '" height="206" rx="15"/><rect class="sheet" x="' + X + '" y="112" width="' + w + '" height="192" rx="12"/>' + draw('Figure', a - 40, 284, 2, k.CAST.Daniel) + draw('LetterHeap', a + 90, 240, 3.2, { n: 5 }) + text(X + 312, 200, 'Practice with', B) + text(X + 312, 234, 'many letters', B), KP({ on: 0, now: ['1@practice'] }));
    s += part('<rect class="hl" x="' + (Z - 7) + '" y="105" width="' + (w + 14) + '" height="206" rx="15"/><rect class="sheet" x="' + Z + '" y="112" width="' + w + '" height="192" rx="12"/>' + draw('PriceBook', Z + 150, 214, 6) + text(Z + 312, 200, 'A look into', B) + text(Z + 312, 234, 'the price book', B), KP({ on: 0, now: ['2@book'] }));
    s += z.ar('M359,318 V346', [359, 358], { on: 1, wait: '@fine' }, NAVY, { a: 90 }) + z.tile(X, 370, w, 116, 'model', 'The fine-tune', ['right box = right label'], { on: 1, now: ['1@tune', '1@label'], wait: '@fine' }) + z.ar('M921,318 V346', [921, 358], { on: 2, wait: '@document' }, NAVY, { a: 90 }) + z.tile(Z, 370, w, 116, 'data', 'RAG', ['price book = your document'], { on: 2, now: ['2@rag', '2@document'], wait: '@document' });
    s += z.sheet(X, 520, W, 98, { on: 0, now: ['3@rule', '4@model'] }) + z.txt(X + 26, 578, 'A new rule', { on: 0 }, B) + z.txt(X + 210, 578, 'Daniel: one email', { on: 3, wait: '@email' }) + z.txt(X + 560, 578, 'The model: another training run', { on: 4, wait: '@another' }, { s: NO });
    return { s: s };
  };

  S[8] = function () {
    var s = '', w = 340, x = function (i) { return X + i * 374; };
    s += [['Narrow', 'one job', '@narrow'], ['Stable', 'the job stays the same', '@same'], ['Frequent', 'it runs very often', '@often']].map(function (q, i) { return z.tile(x(i), 112, w, 118, '', q[0], [], { on: 0, now: ['3' + q[2]] }) + z.txt(x(i) + 20, 196, q[1], { on: 3, wait: q[2] }) + z.badge(x(i) + w - 38, 150, 1, { on: 3, wait: q[2] }); }).join('');
    s += z.sheet(X, 268, W, 210, { on: 0, now: ['4@prompt'] }) + z.txt(X + 26, 316, 'The text of one call', { on: 0 }, B) + [['A normal model', 560, 350], ['A trained model', 90, 414]].map(function (q, i) { return z.txt(X + 26, q[2] + 26, q[0], { on: 0 }) + part('<rect x="' + (X + 240) + '" y="' + q[2] + '" width="' + q[1] + '" height="38" rx="7" fill="#DCE5F4" stroke="' + BLUE + '" stroke-width="1.4"/>' + text(X + 240 + (i ? 45 : 280), q[2] + 27, i ? 'short' : 'long rules for the labels', { a: 'middle' }) + '<rect x="' + (X + 248 + q[1]) + '" y="' + q[2] + '" width="130" height="38" rx="7" fill="#F0EDE6" stroke="#CFC8BA" stroke-width="1.4"/>' + text(X + 313 + q[1], q[2] + 27, 'message', { a: 'middle' }), KP(i ? { on: 4, wait: '@short' } : { on: 0 })); }).join('') + z.rtag('cheaper and faster', X + W - 24, 433, { on: 4, now: ['4@cheaper'], wait: '@cheaper' });
    s += z.tile(X, 512, 526, 108, 'model', 'A small model', [], { on: 0, now: ['5@small'] }) + z.txt(X + 20, 596, 'can learn one narrow job', { on: 5, wait: '@learn' }) + z.ltag('Is it worth the work?', 658, 566, { on: 2, now: ['2@worth'], wait: '@worth' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', w = 500, Z = 640, V = 544;
    s += z.paper(X, 112, w, 430, 'Do not train', RED, { on: 0, now: ['1@wrong'] }) + [['The job is broad', 2, '@broad'], ['The rules change often', 2, '@rules'], ['No exact answers', 3, '@examples'], ['Only pages of documentation', 4, '@pages']].map(function (q, i) { var y = 222 + i * 80; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 38) + '" width="' + (w - 24) + '" height="60" rx="8"/>' + text(X + 72, y, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })) + z.badge(X + 40, y - 8, 0, { on: q[1], wait: q[2] }); }).join('');
    s += z.paper(Z, 112, V, 430, 'Your data decides the kind', GREEN, { on: 0, now: ['5@data'] }) + [['Exact answers', 'It learns to copy them', 6, '@exact', '@copy'], ['Pairs: better and worse', 'It learns a tone', 7, '@pairs', '@tone'], ['A program that scores', 'It learns from the scores', 8, '@program', '@learns']].map(function (q, i) { var y = 214 + i * 112; return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y - 34) + '" width="' + (V - 24) + '" height="94" rx="8"/>' + text(Z + 72, y, q[0], B), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + k.cells(Z + 40, y - 8, 1, 1, function () { return ['ok', 'blue', 'blue'][i]; }, { on: q[2], wait: q[3] }, 34, 40) + z.txt(Z + 72, y + 38, q[1], { on: q[2], wait: q[4] }); }).join('');
    s += z.tags(X, 594, [['Narrow', { on: 9, now: ['9@narrow'], wait: '@narrow' }], ['Stable', { on: 9, now: ['9@stable'], wait: '@stable' }], ['Frequent', { on: 9, now: ['9@frequent'], wait: '@frequent' }]]);
    return { s: s };
  };
})();

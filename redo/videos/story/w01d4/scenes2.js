/* Steps 8 to 15 */
(function () {
  var k = KIT, S = k.S, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, w = k.law, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, T = k.P.T, E = 'cubic-bezier(.45,0,.2,1)', B = 'font-weight:650', Q1 = 'I was charged twice. When do', Q2 = 'I get my money back?';

  // step 8: real scores of nomic-embed-text for this question
  S[8] = function () {
    var s = '', M = k.msg(96, 130, [Q1, Q2], { fill: '#DCE5F4' }), R = [['Refunds', .724, '0.72'], ['Autopay', .606, '0.61'], ['Late fee', .586, '0.59'], ['Cutoff', .572, '0.57'], ['Statements', .531, '0.53']], BX = 80, BY = 318, i;
    s += part(k.dev('serve', 200, 360, 1.3) + label(200, 460, 'Code = assistant'), { on: 1, off: 3, now: [1], wait: '@code' });
    s += part('<rect class="ring" x="91" y="125" width="' + (M.w + 10) + '" height="86" rx="17"/>' + M.s, { on: 0, now: ['2@question', '5@charged'], cls: 'keep' });
    s += w.model(610, 168, .72, 'm8', { on: 2, now: ['2@model'], wait: '@turns' }, 'Small model') + part(arrow('M' + (M.w + 110) + ',168 H520', [532, 168], NAVY), { on: 2, now: ['2@turns'], cls: 'draw', wait: '@turns' }) + part(arrow('M692,168 H768', [780, 168], NAVY), { on: 2, now: ['2@list'], cls: 'draw', wait: '@list' });
    s += part('<rect class="sheet" x="796" y="136" width="394" height="64" rx="10"/><rect class="ring" x="793" y="133" width="400" height="70" rx="12"/><text class="mono" x="816" y="176">768 numbers [ … ]</text>', { on: 2, now: ['2@numbers', '3@list'], cls: 'keep', wait: '@numbers' });
    R.forEach(function (r, i) {
      s += k.bars(BX, BY + i * 58, 720, [[r[0], r[1], r[2], { on: 3, off: i > 1 ? 7 : 99, now: i ? i === 1 ? ['7@two'] : [] : ['4@refund', '5@says', '7@two'], cls: 'keep', wait: L(3, '@each', 0) + i * 220 }]], 1);
      if (i > 1) s += '<g opacity=".34">' + k.bars(BX, BY + i * 58, 720, [[r[0], r[1], r[2], { on: 7, cls: 'keep plain' }]], 1) + '</g>';
    });
    s += part(k.note(BX + 190, BY + 5 * 58 - 6, 'Real scores of a small model on five chunks'), { on: 3, cls: 'keep', wait: '@score' });
    s += part(label(1000, 318, '“charged twice”'), { on: 5, off: 7, now: ['5@charged', '6@meaning'], wait: '@charged' }) + part(label(1000, 434, '“duplicate payment”'), { on: 5, off: 7, now: ['5@duplicate', '6@meaning'], wait: '@duplicate' }) + part('<path d="M1000,338 V414" stroke="' + NAVY + '" stroke-width="2.4"/>' + text(1016, 384, 'same idea'), { on: 6, off: 7, now: ['6@meaning'], cls: 'keep', wait: '@meaning' });
    s += part('<path d="M842,300 h16 v92 h-16" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round"/>' + label(0, 346, 'Best two: keep', null, { left: 874 }), { on: 7, now: ['7@two'], wait: '@two' }) + part(text(874, 498, 'Stay in the store', { c: 'k' }), { on: 7, cls: 'keep', wait: '@leaves' });
    return { s: s, go: { 2: function (mv) { k.pulse('m8', mv, [L(2, '@turns'), L(2, '@numbers')]); } } };
  };

  // two pages of the case, drawn flat and large
  function casePage(x, t, c, l, id, now, o) { var up = '<g transform="translate(0 40)">'; return part(up + k.sheet(x, 236, 236, 214, 0) + k.tab(x + 14, 236, t, c) + text(x + 22, 274, l[0], { s: B }) + '<path class="rule" d="M' + (x + 22) + ',290 H' + (x + 214) + '"/></g>', Object.assign({ cls: 'keep' }, o)) + part(up + '<rect class="hl" x="' + (x + 10) + '" y="300" width="216" height="' + (l.length * 32 - 18) + '" rx="6"/>' + l.slice(1).map(function (q, i) { return text(x + 22, 328 + i * 32, q); }).join('') + '</g>', Object.assign({ cls: 'keep', now: now }, o)); }
  S[9] = function () {
    var s = '';
    s += w.room({ on: 0 }) + w.table({ on: 0 }) + w.folder({ on: 0 }) + w.man({ on: 0, now: ['1@lawyer', '4@lawyer', '5@he', '6@lawyer'] }, { pages: 1 }) + w.kate({ on: 0, now: ['5@kate'] }) + w.nKate({ on: 0, now: ['5@kate'] }) + w.nMan({ on: 0, off: 4, now: ['1@lawyer'] }) + w.nMan({ on: 6, now: ['6@lawyer'] });
    s += w.says('“When do I get my money back?”', { on: 0, off: 4, now: ['1@question'] });
    s += casePage(706, 'Deposit', T.teal, ['Contract', 'The landlord pays', 'the deposit back', 'within 30 days.'], 'a', ['1@pages', '2@landlord', '4@thirty', '5@page'], { on: 1, wait: '@two' }) + casePage(964, 'Report', T.olive, ['Last day', 'No damage', 'in the flat.'], 'b', ['1@pages', '3@no'], { on: 1, wait: '@pages' });
    s += part(label(0, 176, '“You get it within 30 days.”', [w.desk[0] + 32, w.desk[1] - 146], { left: 430, from: [470, 196] }), { on: 4, off: 6, now: ['4@you'], wait: '@you' });
    s += part(arrow('M824,506 V536', [824, 548], NAVY, { a: 90 }) + label(824, 574, 'Proof for the landlord'), { on: 5, off: 6, now: ['5@proof'], cls: 'draw', wait: '@proof' });
    s += part(label(945, 574, 'Same lawyer, new pages'), { on: 6, now: ['6@same', '6@pages'], wait: '@same' });
    return { s: s };
  };

  // step 10: the prompt in three blocks. The text is the prompt of the small RAG program, the reply is real
  S[10] = function () {
    var s = '', X = 540, W = 650, Y = 104, fs = 'font-size:22px', ln = function (y, t, b) { return text(X + 30, y, t, { s: fs + (b ? ';font-weight:700' : '') }); }, blk = function (y, h, a) { return '<rect class="hl" x="' + (X + 14) + '" y="' + y + '" width="' + (W - 28) + '" height="' + h + '" rx="8"/><rect class="hl bar" x="' + (X + 14) + '" y="' + y + '" width="4" height="' + h + '" rx="2"/>' + a; };
    s += part(k.halo(270, 340, 190, 88) + draw('LawDesk', 270, 330, 3, { who: 0, pages: 1 }), { on: 0, now: ['1@desk'] }) + part(label(270, 484, 'Desk = prompt', null, { icon: 'chat' }), { on: 1, now: ['1@desk', '1@prompt'], wait: '@desk' });
    s += part(k.paper(X, Y, W, 412, 'Prompt', NAVY), { on: 1, cls: 'keep', wait: '@prompt' });
    s += part(blk(172, 70, ln(200, 'Answer using ONLY the context below. If the context') + ln(230, 'does not contain the answer, say: I don’t know.')), { on: 2, now: ['2@rule', '5@reads'], cls: 'keep', wait: '@rule' });
    s += part(blk(252, 164, ln(280, 'Context:', 1) + ln(310, '- Refunds: a duplicate payment is refunded to your') + ln(340, '&#160;&#160;bank account within 5 business days.') + ln(370, '- Autopay: you can turn on autopay to pay the') + ln(400, '&#160;&#160;statement balance on the due date.')), { on: 3, now: ['3@two', '5@reads', '6@first'], cls: 'keep', wait: '@two' });
    s += part(blk(426, 72, ln(455, 'Question: I was charged twice. When do I get') + ln(485, 'my money back?')), { on: 4, now: [4, '5@reads'], cls: 'keep', wait: '@question' });
    s += w.model(270, 582, .62, 'm10', { on: 5, now: ['5@model'], wait: '@model' }, 0) + part(text(186, 590, 'Model', { a: 'end' }), { on: 5, cls: 'keep', wait: '@model' });
    s += part(arrow('M528,460 H440 a16,16 0 0 0 -16,16 V540 a16,16 0 0 1 -16,16 H354', [342, 556], NAVY, { a: 180 }), { on: 5, now: ['5@reads'], cls: 'draw', wait: '@reads' }) + part(arrow('M344,606 H514', [526, 606], GREEN), { on: 5, now: ['5@answer'], cls: 'draw', wait: '@answer' });
    s += part('<rect class="ring" x="' + (X - 4) + '" y="559" width="622" height="54" rx="16"/>' + k.msg(X, 563, 'You will get your money back within 5 business days.', { fill: '#DDE9DF' }).s, { on: 5, now: ['5@within', 6], cls: 'keep', wait: '@within' }) + part(k.note(X, 638, 'Real prompt and real reply of a small model'), { on: 5, cls: 'keep', wait: '@within' });
    return { s: s, go: { 5: function (mv) { k.pulse('m10', mv, [L(5, '@reads'), L(5, '@answer')]); } } };
  };

  // step 11: the words of the name
  S[11] = function () {
    var s = '', X = [250, 640, 1030], H = [['Retrieval', 2], ['Augmented', 3], ['Generation', 4]], y3 = 400, F = ['get the pages', 'add them', 'write the answer'];
    H.forEach(function (h, i) { s += part('<rect class="card" x="' + (X[i] - 110) + '" y="128" width="220" height="54" rx="10"/>' + text(X[i], 164, h[0], { a: 'middle', s: 'font-size:28px;font-weight:650' }), { on: 1, now: [['1@retrieval', '1@augmented', '1@generation'][i], ['2@retrieval', '3@augmented', '4@generation'][i]], wait: ['@retrieval', '@augmented', '@generation'][i] }); });
    ['Search', 'Prompt', 'Model'].forEach(function (n, i) { s += part(label(X[i], 400, n, null, { icon: ['code', 'chat', 'model'][i] }) + (i < 2 ? arrow('M' + (X[i] + 90) + ',400 H' + (X[i + 1] - 102), [X[i + 1] - 90, 400], NAVY) : ''), { on: 1, off: 2, now: [], wait: 0 }); });
    s += part(text(640, 300, 'RAG', { a: 'middle', s: 'font-size:46px;font-weight:650;fill:' + NAVY }), { on: 1, off: 2, now: [], cls: 'keep', wait: '@rag' });
    s += part(k.halo(X[0], y3, 60, 26) + draw('Figure', X[0], y3, 2, Object.assign({ pose: 'carry', slip: 1, paper: '#5E9698' }, w.AIDE)), { on: 2, off: 5, now: ['2@assistant'], wait: '@assistant' }) + part(label(X[0], 460, 'Search = assistant', null, { icon: 'code' }), { on: 2, off: 5, now: ['2@search', '2@assistant'], wait: '@search' });
    s += part(k.halo(X[1], y3 - 26, 120, 52) + draw('LawDesk', X[1], y3 - 36, 2, { who: 0, pages: 1 }), { on: 3, off: 5, now: ['3@desk'], wait: '@desk' }) + part(label(X[1], 460, 'Prompt = desk', null, { icon: 'chat' }), { on: 3, off: 5, now: ['3@prompt', '3@desk'], wait: '@prompt' });
    s += part(k.halo(X[2], y3, 60, 26) + draw('Figure', X[2], y3, 2, Object.assign({ flip: 1 }, w.LAW)), { on: 4, off: 5, now: ['4@lawyer'], wait: '@lawyer' }) + part(label(X[2], 460, 'Model = lawyer', null, { icon: 'model' }), { on: 4, off: 5, now: ['4@model', '4@lawyer'], wait: '@model' });
    F.forEach(function (t, i) { s += part(text(X[i], 214, t, { a: 'middle', c: 'k' }), { on: i + 2, cls: 'keep', wait: ['@gets', '@added', '@writes'][i] }); });
    // 5 and 6: a rule changes
    s += part(k.paper(116, 290, 268, 200, 'Refunds', '#A06353') + k.hi(128, 386, 244, 1) + '<path d="M158,386 h' + k.tw('5 days') + '" stroke="' + k.BAD + '" stroke-width="2.4"/>' + text(156, 394, '5 days', { c: 'k' }) + text(250, 394, '3 days', { s: B }), { on: 5, now: ['5@rule'], cls: 'keep', wait: '@changes' }) + part(k.note(156, 460, 'Example of a new rule'), { on: 5, cls: 'keep', wait: '@changes' });
    s += part(arrow('M400,386 H496', [508, 386], NAVY), { on: 5, now: ['5@prepares'], cls: 'draw', wait: '@prepares' }) + part(k.dev('serve', 640, 372, 1.3) + label(640, 460, 'Prepare it again'), { on: 5, now: ['5@prepares'], wait: '@prepares' });
    s += part(arrow('M730,386 H860', [872, 386], GREEN) + text(800, 370, 'new rule', { a: 'middle' }), { on: 6, now: ['6@new'], cls: 'draw', wait: '@next' }) + w.model(1030, 372, .95, '', { on: 6, now: ['6@model'], wait: '@next' }, 0) + part(label(1030, 482, 'Same model'), { on: 6, now: ['6@model'], wait: '@model' });
    return { s: s, dy: 40 };
  };

  // step 12: from rag_mini.py
  S[12] = function () {
    var s = '', K = k.tok.k, D = k.tok.d, st = k.tok.s, X = 96, W = 1090;
    s += k.code(X, 110, W, 'rag_mini.py', [
      [K('def') + ' retrieve(question, k=TOP_K):', ['1@search']],
      ['    q = embed([question], QUERY_PREFIX)[' + k.tok.n('0') + ']', [2]],
      ['    scored = [(cosine(q, v), doc) ' + K('for') + ' doc, v ' + K('in') + ' zip(DOCS, DOC_VECS)]', [3]],
      ['    ' + K('return') + ' sorted(scored, reverse=' + K('True') + ')[:k]', [4]],
      [K('def') + ' answer(question):'],
      ['    hits = retrieve(question)'],
      ['    context = ' + st('"\\n"') + '.join(' + st('f"- {doc}"') + ' ' + K('for') + ' _, doc ' + K('in') + ' hits)', [5]]
    ], { on: 1, wait: 0, step: 90 });
    [['Question → numbers', 2, '@numbers'], ['Cosine = score', 3, '@cosine'], ['Sort, keep the best 2', 4, '@sorts'], ['Best chunks → prompt', 5, '@text']].reduce(function (x, q) { var ww = k.tw(q[0]) + 30; s += part(label(0, 590, q[0], null, { left: x }), { on: q[1], now: [q[1]], wait: q[2] }); return x + ww + 22; }, X);
    return { s: s, dy: 20 };
  };

  // step 13: 0.889 for two texts that say the opposite; then a wrong chunk in the prompt
  S[13] = function () {
    var s = '', X1 = 120, X2 = 700, Y = 150;
    s += part('<rect class="sheet" x="' + X1 + '" y="' + Y + '" width="460" height="84" rx="10"/><rect class="ring" x="' + (X1 - 3) + '" y="' + (Y - 3) + '" width="466" height="90" rx="12"/>' + text(X1 + 230, Y + 51, 'the payment was good', { a: 'middle', s: 'font-size:27px' }), { on: 1, off: 4, now: ['2@good'], cls: 'keep', wait: '@two' });
    s += part('<rect class="sheet" x="' + X2 + '" y="' + Y + '" width="460" height="84" rx="10"/><rect class="ring" x="' + (X2 - 3) + '" y="' + (Y - 3) + '" width="466" height="90" rx="12"/>' + text(X2 + 230, Y + 51, 'the payment was bad', { a: 'middle', s: 'font-size:27px' }), { on: 1, off: 4, now: ['2@bad'], cls: 'keep', wait: '@texts' });
    s += part(label(640, 290, 'Opposite meaning'), { on: 2, off: 4, now: ['2@opposite'], wait: '@opposite' });
    s += k.bars(100, 390, 1060, [['Score', .889, '0.89', { on: 3, off: 4, now: [3], wait: '@score' }]], 1) + part(k.note(290, 450, '0 = not close') + k.note(1016, 450, '1 = the same', 'end') + k.note(640, 520, 'Real score of the small model', 'middle'), { on: 3, off: 4, cls: 'keep', wait: '@score' });
    // 4 to 6
    s += part(k.win(100, 140, 380, 300, 'Vector database', 'data', '#F6EBE7'), { on: 4, cls: 'keep', wait: 0 }) + part(k.hi(114, 232, 352) + text(134, 240, 'The right chunk') + k.tick(440, 231), { on: 4, now: ['4@right'], cls: 'keep', wait: 0 }) + part(text(134, 296, 'A wrong chunk'), { on: 4, cls: 'keep', wait: 0 }) + part(text(134, 352, 'A wrong chunk'), { on: 4, cls: 'keep', wait: 0 }) + part(label(290, 484, 'Stays in the store'), { on: 4, now: ['4@leave'], wait: '@leave' });
    s += part(arrow('M496,290 H624', [636, 290], NAVY) + text(566, 272, 'Search', { a: 'middle' }), { on: 4, now: ['4@search', '6@search'], cls: 'draw', wait: '@search' });
    s += part(k.paper(652, 170, 230, 240, 'Prompt', NAVY) + text(678, 262, 'The rule') + text(678, 366, 'The question'), { on: 4, cls: 'keep', wait: '@search' }) + part(k.hi(664, 306, 206, 1) + text(678, 314, 'A wrong chunk', { c: 'badt' }), { on: 4, now: ['4@wrong', '5@never'], cls: 'keep', wait: '@wrong' });
    s += part(arrow('M898,290 H946', [958, 290], NAVY), { on: 5, now: [], cls: 'draw', wait: 0 }) + w.model(1066, 276, .95, 'm13', { on: 5, now: ['5@model'], wait: '@model' }) + part(arrow('M1066,400 V442', [1066, 454], NAVY, { a: 90 }), { on: 5, now: [], cls: 'draw', wait: '@cannot' }) + part(k.cross(964, 484) + text(990, 492, 'No right answer', { c: 'badt' }), { on: 5, now: ['5@answer'], cls: 'keep', wait: '@answer' });
    s += part(label(640, 584, 'Most bad answers start in the search'), { on: 6, now: [6], wait: '@start' });
    return { s: s, dy: 30, go: { 5: function (mv) { k.pulse('m13', mv, [L(5, '@model')]); } } };
  };

  // step 14: no chunk has the answer. Two real replies of qwen3.5:4b, without and with the rule
  S[14] = function () {
    var s = '', X = 690, W = 510, R = X + W - 14;
    s += w.room({ on: 0 }) + w.table({ on: 0 }) + w.folder({ on: 0 }) + w.man({ on: 0, now: ['2@lawyer', '2@he'] }) + w.kate({ on: 0, now: ['2@kate'] }) + w.nKate({ on: 0, now: ['2@kate'] }) + w.nMan({ on: 0, off: 2 }) + w.nMan({ on: 4, wait: 0 });
    s += part(k.sheet(850, 220, 190, 210, 0) + '<rect x="850" y="220" width="190" height="210" rx="6" fill="#FBFAF7" stroke="' + k.BAD + '" stroke-width="2" stroke-dasharray="8 7"/>' + k.xmark(945, 325), { on: 1, off: 4, now: ['1@no'], cls: 'keep', wait: '@no' }) + part(label(945, 474, 'No page about it'), { on: 1, off: 4, now: ['1@page'], wait: '@page' });
    s += part(label(0, 176, '“Please bring me that page.”', [w.desk[0] + 32, w.desk[1] - 146], { left: 430, from: [470, 196] }), { on: 2, off: 4, now: ['2@asks'], wait: '@asks' });
    s += w.model(945, 580, .55, 'm14', { on: 3, off: 4, now: ['3@model'], wait: '@model' }, 0) + part(text(1010, 588, 'It can guess', { c: 'badt' }), { on: 3, off: 4, now: ['3@guess'], cls: 'keep', wait: '@guess' });
    s += part(k.win(X, 106, W, 506, 'PayRiver support bot'), { on: 4, cls: 'keep', wait: 0 }) + part(k.msg(0, 170, 'Can I pay my bill with bitcoin?', { right: R }).s, { on: 4, cls: 'keep', wait: '@can' }) + part(k.xmark(X + 30, 246) + text(X + 50, 254, 'No chunk about it', { c: 'badt' }), { on: 4, now: ['4@no'], cls: 'keep', wait: '@no' });
    s += part(text(X + 16, 304, 'Without a rule', { c: 'k' }), { on: 5, cls: 'keep', wait: '@without' }) + part('<rect class="ring" x="' + (X + 11) + '" y="313" width="' + (k.tw('… no, you cannot pay your bill') + 46) + '" height="86" rx="17"/>' + k.msg(X + 16, 318, ['… no, you cannot pay your bill', 'with Bitcoin.'], { fill: '#F4E2DD' }).s, { on: 5, now: ['5@no'], cls: 'keep', wait: '@no' });
    s += part(k.hi(X + 8, 453, W - 16).replace(/height="40"/g, 'height="66"').replace(/y="433"/g, 'y="420"') + text(X + 16, 446, 'With the rule: no answer in the text,', { c: 'k' }) + text(X + 16, 476, 'then say that you do not know', { c: 'k' }), { on: 6, now: ['6@rule'], cls: 'keep', wait: '@rule' }) + part('<rect class="ring" x="' + (X + 11) + '" y="491" width="' + (k.tw('I don’t know.') + 46) + '" height="56" rx="17"/>' + k.msg(X + 16, 496, 'I don’t know.', { fill: '#DDE9DF' }).s, { on: 7, now: [7], cls: 'keep', wait: '@said' });
    s += part(k.note(X, 638, 'Real replies of a small model'), { on: 5, cls: 'keep', wait: '@no' });
    return { s: s, go: { 3: function (mv) { k.pulse('m14', mv, [L(3, '@guess')]); } } };
  };

  // step 15: all of it
  S[15] = function () {
    var s = '', Y1 = 190, Y2 = 400, pg = function (x, y) { return k.page(x - 22, y + 5, 1.1) + k.page(x, y, 1.1) + k.page(x + 22, y - 5, 1.1); };
    var ch = function (x, y, c) { return [0, 1, 2].map(function (i) { return '<rect x="' + (x - 40) + '" y="' + (y - 32 + i * 23) + '" width="80" height="18" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.4"/><rect x="' + (x - 40) + '" y="' + (y - 32 + i * 23) + '" width="6" height="18" rx="2" fill="' + [T.brick.m, T.plum.m, T.teal.m][i] + '"/>'; }).join(''); };
    var node = function (x, y, g, t, o) { return part('<ellipse class="halo" cx="' + x + '" cy="' + y + '" rx="58" ry="52"/>' + g + label(x, y + 66, t), o); }, ar = function (a, b, y, o) { return part(arrow('M' + a + ',' + y + ' H' + (b - 12), [b, y], NAVY), Object.assign({ cls: 'draw' }, o)); };
    s += part(text(96, 124, 'Before: one time', { c: 'k' }), { on: 1, cls: 'keep', wait: 0 }) + part(text(96, 336, 'For each question', { c: 'k' }), { on: 2, cls: 'keep', wait: '@each' });
    s += node(230, Y1, pg(230, Y1), 'Documents', { on: 1, now: ['1@documents', '4@documents'], wait: 0 }) + ar(312, 484, Y1, { on: 1, now: ['1@cuts'], wait: '@cuts' }) + node(566, Y1, ch(566, Y1), 'Chunks', { on: 1, now: ['1@chunks'], wait: '@chunks' }) + ar(644, 818, Y1, { on: 1, now: ['1@gives'], wait: '@gives' }) + node(920, Y1, k.dev('bill', 920, Y1, .9), 'Chunks and numbers', { on: 1, now: ['1@numbers'], wait: '@numbers' });
    s += node(160, Y2, k.dev('chat', 160, Y2, .85), 'Question', { on: 2, now: ['2@question'], wait: '@question' }) + ar(222, 330, Y2, { on: 2, now: ['2@finds'], wait: '@finds' }) + node(410, Y2, ch(410, Y2), 'Closest chunks', { on: 2, now: ['2@closest', '3@chunk', '6@chunks'], wait: '@closest' });
    s += part(arrow('M920,278 V296 a14,14 0 0 1 -14,14 H424 a14,14 0 0 0 -14,14 V336', [410, 350], NAVY, { a: 90 }), { on: 2, now: ['2@finds', '6@search'], cls: 'draw', wait: '@finds' });
    s += ar(488, 580, Y2, { on: 2, now: ['2@puts'], wait: '@puts' }) + node(640, Y2, k.page(640, Y2, 1.35, NAVY), 'Prompt', { on: 2, now: ['2@prompt', '4@prompt', '5@prompt'], wait: '@prompt' });
    s += ar(700, 776, Y2, { on: 3, now: [], wait: '@model' }) + node(860, Y2, '<g transform="translate(860 ' + (Y2 - 4) + ') scale(.68)">' + k.net('m15') + '</g>', 'Model', { on: 3, now: ['3@model'], wait: '@model' }) + ar(934, 1030, Y2, { on: 3, now: [], wait: '@answers' }) + node(1100, Y2, k.dev('chat', 1100, Y2, .85), 'Answer', { on: 3, now: ['3@answers', '5@answer'], wait: '@answers' });
    s += part(label(640, 552, 'Few documents: send them all'), { on: 4, off: 5, now: [4], wait: '@all' });
    s += part(k.cross(330, 580) + text(356, 588, 'First change the prompt', { c: 'badt' }), { on: 5, now: ['5@change'], cls: 'keep', wait: '@change' }) + part(label(0, 580, 'First print the found chunks', null, { left: 690 }), { on: 6, now: [6], wait: '@print' });
    return { s: s, dy: 30, go: { 3: function (mv) { k.pulse('m15', mv, [L(3, '@model'), L(3, '@answers')]); } } };
  };
})();

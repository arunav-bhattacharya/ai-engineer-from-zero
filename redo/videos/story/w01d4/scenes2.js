/* Steps 9 to 16: the scores, the code, the prompt, the first run, a wrong answer and its repair, when to use RAG, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, P = k.P, w4 = k.work, part = k.part, draw = k.draw, label = k.label, arrow = k.arrow, text = k.text, w = k.law, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, KP = k.keep, C = k.tokd, T = P.T, E = 'cubic-bezier(.45,0,.2,1)', bold = 'font-weight:650', Q1 = 'I was charged twice. When do', Q2 = 'I get my money back?';
  var L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  // step 10: real scores of nomic-embed-text for this question
  S[10] = function () {
    var s = '', M = k.msg(96, 118, [Q1, Q2], { fill: '#DCE5F4' }), R = [['Refunds', .724, '0.72'], ['Autopay', .606, '0.61'], ['Late fee', .586, '0.59'], ['Cutoff', .572, '0.57'], ['Statements', .531, '0.53']], BX = 80, BY = 288, i;
    s += part('<rect class="ring" x="91" y="113" width="' + (M.w + 10) + '" height="86" rx="17"/>' + M.s, KP({ on: 0, now: ['1@question', '2@question'] }));
    s += w4.term(96, 300, 760, 150, 'Terminal', { on: 0, off: 3, now: ['1@program'] }) + w4.cmd(108, 374, 736, '$ python ask.py "I was charged twice.', { on: 0, off: 3 }) + w4.cmd(108, 412, 736, '  When do I get my money back?"', { on: 0, off: 3 });
    s += k.brain(610, 150, .72, 'm8', { on: 2, now: ['2@model'], wait: '@turns' }, 'Small model') + w4.ar('M' + (M.w + 110) + ',156 H520', [532, 156], { on: 2, wait: '@turns' }) + w4.ar('M692,156 H768', [780, 156], { on: 2, wait: '@list' });
    s += part('<rect class="sheet" x="796" y="124" width="388" height="64" rx="10"/><rect class="ring" x="793" y="121" width="394" height="70" rx="12"/><text class="mono" x="816" y="164">768 numbers [ … ]</text>', KP({ on: 2, now: ['2@numbers', '3@list'], wait: '@list' }));
    s += [['4@refund', 0], ['5@autopay', 1]].map(function (q) { return part(k.hi(BX, BY + q[1] * 58, 780), KP({ on: 3, now: [q[0]] })); }).join('') + part(label(0, 288, 'First', null, { left: 920 }), { on: 4, off: 6, now: ['4@first'], wait: '@first' }) + part(label(0, 346, 'Only second', null, { left: 920 }), { on: 5, off: 6, now: ['5@second'], wait: '@second' });
    R.forEach(function (r, i) {
      s += k.bars(BX, BY + i * 58, 900, [[r[0], r[1], r[2], { on: 3, off: i > 1 ? 6 : 99, now: i ? i === 1 ? ['5@autopay', '6@two'] : [] : ['4@refund', '6@two'], cls: 'keep', wait: L(3, '@each') + i * 220 }]], 1);
      if (i > 1) s += '<g opacity=".34">' + k.bars(BX, BY + i * 58, 900, [[r[0], r[1], r[2], { on: 6, cls: 'keep plain' }]], 1) + '</g>';
    });
    s += part(k.note(BX + 190, BY + 5 * 58 - 2, 'Real scores of the small model.'), KP({ on: 3, wait: '@score' }));
    s += part('<path d="M886,270 h16 v92 h-16" fill="none" stroke="' + NAVY + '" stroke-width="2.4" stroke-linejoin="round"/>' + label(0, 316, 'Best two: keep', null, { left: 920 }), { on: 6, now: ['6@two'], wait: '@two' }) + part(text(920, 468, 'Stay in the store', { c: 'k' }), KP({ on: 6, wait: '@leaves' }));
    return { s: s, dy: 10, go: { 2: function (mv) { k.pulse('m8', mv, [L(2, '@turns'), L(2, '@list')]); } } };
  };

  // step 11: the search in ask.py
  S[11] = function () {
    var s = '', X = 96, W = 1088, y = 190, D = [
      [C.k('def') + ' ' + C.f('retrieve') + '(question, k=' + C.n('2') + '):', ['1@search'], 1],
      ['    q = embed([question], ' + C.s('"search_query: "') + ')[' + C.n('0') + ']', [2], 1],
      ['    store = json.load(open(' + C.s('"store.json"') + '))', [], 1],
      ['    scored = [(cosine(q, v), doc) ' + C.k('for') + ' doc, v ' + C.k('in') + ' store]', [3], 1],
      ['    ' + C.k('return') + ' sorted(scored, reverse=' + C.k('True') + ')[:k]', [4], 1],
      0,
      [C.k('def') + ' ' + C.f('answer') + '(question):', [], 1],
      ['    hits = retrieve(question)', [], 1],
      ['    context = ' + C.s('"\\n"') + '.join(' + C.k('f') + C.s('"- {doc}"') + ' ' + C.k('for') + ' _, doc ' + C.k('in') + ' hits)', [5], 1]];
    s += w4.ide(X, 108, W, 420, 'ask.py', { on: 0 });
    D.forEach(function (d, i) { if (d) s += w4.src(X + 12, y + i * 38, W - 24, i + 1, d[0], { on: 0, now: d[1] }); });
    [['Question → numbers', 2, '@numbers'], ['Cosine = score', 3, '@cosine'], ['Sort, keep the best 2', 4, '@sorts'], ['Best chunks → prompt', 5, '@text']].reduce(function (x, q) { var ww = k.tw(q[0]) + 30; s += part(label(0, 584, q[0], null, { left: x }), { on: q[1], now: [q[1]], wait: q[2] }); return x + ww + 22; }, X);
    return { s: s, dy: 6 };
  };

  // step 12: the prompt in three blocks. The text is the prompt of ask.py, the reply is real
  S[12] = function () {
    var s = '', X = 540, W = 650, Y = 104, fs = 'font-size:22px', ln = function (y, t, b) { return text(X + 30, y, t, { s: fs + (b ? ';font-weight:700' : '') }); }, blk = function (y, h, a) { return '<rect class="hl" x="' + (X + 14) + '" y="' + y + '" width="' + (W - 28) + '" height="' + h + '" rx="8"/><rect class="hl bar" x="' + (X + 14) + '" y="' + y + '" width="4" height="' + h + '" rx="2"/>' + a; };
    s += part(k.dev('serve', 240, 170, 1) + label(240, 240, 'ask.py'), { on: 0, now: ['1@program'] }) + w4.ar('M308,170 H514', [526, 170], { on: 1, wait: '@writes' }) + part(text(414, 156, 'writes', { a: 'middle' }), KP({ on: 1, wait: '@writes' }));
    s += part(k.paper(X, Y, W, 412, 'Prompt', NAVY), KP({ on: 1, wait: '@writes' }));
    s += part(blk(172, 70, ln(200, 'Answer using ONLY the context below. If the context') + ln(230, 'does not contain the answer, say: I don’t know.')), KP({ on: 1, now: ['2@rule', '5@reads'], wait: '@rule' }));
    s += part(blk(252, 164, ln(280, 'Context:', 1) + ln(310, '- Refunds: a duplicate payment is refunded to your') + ln(340, '&#160;&#160;bank account within 5 business days.') + ln(370, '- Autopay: you can turn on autopay to pay the') + ln(400, '&#160;&#160;statement balance on the due date.')), KP({ on: 3, now: ['3@two', '5@reads', '6@first'], wait: '@two' }));
    s += part(blk(426, 72, ln(455, 'Question: I was charged twice. When do I get') + ln(485, 'my money back?')), KP({ on: 4, now: [4, '5@reads'], wait: '@question' }));
    [['1 · The rule', 1, '@rule', 207], ['2 · The two chunks', 3, '@two', 334], ['3 · The question', 4, '@question', 462]].forEach(function (q) { });
    s += k.brain(240, 378, 1, 'm10', { on: 5, now: ['5@model', '7@model'], wait: '@model' }, 'Model') + w4.ar('M526,370 H368', [356, 370], { on: 5, wait: '@reads' }, NAVY, { a: 180 }) + w4.ar('M352,430 C450,430 430,588 514,588', [526, 588], { on: 5, wait: '@answer' }, GREEN);
    s += part('<rect class="ring" x="' + (X - 4) + '" y="559" width="592" height="54" rx="16"/>' + k.msg(X, 563, 'You will get your money back within 5 business days.', { fill: '#DDE9DF' }).s, KP({ on: 5, now: ['5@within', 6], wait: '@within' })) + part(k.note(X, 638, 'Real prompt and real reply: qwen3.5:9b'), KP({ on: 5, wait: '@within' }));
    s += w4.tag('Same model, new prompt', 240, 566, { on: 7, now: ['7@same', '7@prompt'], wait: '@same' });
    return { s: s, go: { 5: function (mv) { k.pulse('m10', mv, [L(5, '@reads'), L(5, '@answer')]); } } };
  };

  // step 13: both programs in one terminal. Every line is real output, long lines are cut
  S[13] = function () {
    var s = '', X = 96, W = 770, y = 172, R = 896, RW = 288, cm = function (i, t, o) { s += w4.cmd(X + 12, y + i * 34.6, W - 24, t, o); };
    s += w4.term(X, 108, W, 510, 'Terminal: payriver', { on: 0 });
    cm(0, '$ ls', { on: 0 }); cm(1, 'ask.py  docs  index.py  rag.py', { on: 0 });
    cm(2, '$ python index.py', { on: 3, now: ['3@starts'], wait: '@starts' }); cm(3, '5 chunks, 768 numbers each', { on: 3, now: ['3@five'], wait: '@five' });
    cm(4, '$ python ask.py "I was charged twice.', { on: 4, now: [4], wait: '@starts' }); cm(5, '  When do I get my money back?"', { on: 4, now: [4], wait: '@starts' });
    cm(6, '0.72  Refunds: a duplicate payment is refunded to your ...', { on: 5, now: ['5@chunks'], wait: '@shows' }); cm(7, '0.61  Autopay: you can turn on autopay to pay the ...', { on: 5, now: ['5@chunks'], wait: '@two' });
    cm(8, 'Answer: You will get your money back within 5 business days.', { on: 5, now: ['5@answer'], wait: '@answer' });
    cm(9, '$ python ask.py "Can I pay my bill with bitcoin?"', { on: 6, now: ['6@asks'], wait: '@asks' });
    cm(10, '0.65  Autopay: you can turn on autopay to pay the ...', { on: 7, now: ['7@chunk'], wait: '@chunk' }); cm(11, '0.56  Cutoff: payments made after 5 pm Eastern post on ...', { on: 7, now: ['7@chunk'], wait: '@chunk' }); cm(12, "Answer: I don't know.", { on: 7, now: ['7@says', 8], wait: '@says' });
    s += w4.laptop(R + 20, 120, 248, { on: 0, now: ['1@laptop'] }) + part(k.halo(R + 144, 196, 30, 14) + text(R + 144, 190, 'Files, code', { a: 'middle' }) + text(R + 144, 222, 'and models', { a: 'middle' }), KP({ on: 0 })) + w4.tag('No text leaves it', R + 144, 336, { on: 1, now: ['1@no'], wait: '@no' });
    s += w4.win(R, 376, RW, 170, 'Ollama', 'ollama', { on: 2, now: ['2@ollama'], wait: '@ollama' }) + w4.row(R, 466, RW, 'Small', 'nomic', { on: 2, now: ['2@small'], wait: '@both' }) + w4.row(R, 518, RW, 'Answers', 'qwen3.5:9b', { on: 2, now: ['2@answers'], wait: '@both' });
    s += w4.tag('An honest answer', R + 144, 592, { on: 8, now: ['8@honest'], wait: '@good' });
    return { s: s };
  };

  // step 14: the right chunk is third. One changed line in the file, and it is first. All scores and replies are real
  S[14] = function () {
    var s = '', PX = 96, PW = 244, X = 380, W = 560, TW2 = 388, R2 = 796, bar = function (x, y, i, n, v, t, o, bad) { s += part(k.hi(x, y, TW2, bad) + text(x + 14, y + 8, i, { c: 'k' }) + text(x + 42, y + 8, n) + '<rect x="' + (x + 180) + '" y="' + (y - 12) + '" width="122" height="24" rx="6" fill="#EEF0F4"/><rect class="bar" x="' + (x + 180) + '" y="' + (y - 12) + '" width="' + 122 * v + '" height="24" rx="6"/>' + text(x + TW2 - 14, y + 8, t, { a: 'end', s: bold }), KP(o)); };
    s += w4.phone(PX, 104, PW, { on: 0 }, { name: 'PayRiver' }) + w4.chat(PX, 104, PW, [{ me: 1, t: 'When can I see my bill?', o: { on: 1, wait: '@when' } }]) + w4.chat(PX, 104, PW, [{ t: 'I don’t know.', hot: 1, o: { on: 2, off: '7@bot', now: ['2@bot'], wait: '@bot' } }], { at: 186 }) + w4.chat(PX, 104, PW, [{ t: 'You can see your bill on the first day of each month.', o: { on: 7, now: ['7@answers'], wait: '@bot' } }], { at: 186 });
    s += part(k.tick(292, 294), k.keep ? k.keep({ on: 7, wait: '@first' }) : { on: 7, wait: '@first' });
    s += part(text(X, 134, 'The chunks for this question', { s: bold }), KP({ on: 3, now: [], wait: '@prints' }));
    bar(X, 178, '1', 'Autopay', .652, '0.652', { on: 3, wait: '@prints' }); bar(X, 226, '2', 'Late fee', .632, '0.632', { on: 3, wait: '@prints+250' }); bar(X, 286, '3', 'Statements', .625, '0.625', { on: 3, now: ['4@right', '5@low'], wait: '@prints+500' }, 1);
    s += part('<path d="M' + X + ',256 H' + (X + TW2) + '" stroke="' + BAD + '" stroke-width="2.6" stroke-dasharray="9 7"/>', KP({ on: 4, wait: '@only' })) + part(text(X + 14, 334, 'Not in the prompt', { c: 'badt' }), KP({ on: 4, wait: '@only' }));
    s += w4.ide(X, 362, W, 170, 'docs/payment-rules.md', { on: 2, now: ['2@rules', '5@rule'], wait: '@rules' }) + w4.src(X + 12, 436, W - 24, 0, 'Statements: your', { on: 2, wait: '@rules' }) + w4.src(X + 12, 474, W - 24, 0, 'monthly statement is ready ...', { on: 2, off: '6@adds', now: ['5@statement'], wait: '@rules' }) + w4.src(X + 12, 474, W - 24, ' ', 'monthly statement is ready ...', { on: 6, wait: '@adds' }, 'del') + w4.src(X + 12, 510, W - 24, ' ', 'monthly statement (your bill) ...', { on: 6, now: ['6@words'], wait: '@adds' }, 'add');
    s += w4.chip(X, 578, 250, '$ python index.py', { on: 6, now: ['6@runs'], wait: '@runs' });
    s += part(text(R2, 134, 'After the change', { s: bold }), KP({ on: 7, wait: 0 })); bar(R2, 178, '1', 'Statements', .76, '0.760', { on: 7, now: ['7@best'], wait: '@now' }); bar(R2, 226, '2', 'Autopay', .652, '0.652', { on: 7, wait: '@now+250' });
    s += w4.tag('Most bad answers start in the search', 940, 578, { on: 8, now: ['8@search'], wait: '@search' }) + w4.note(X, 632, 'Real scores and replies of two small models', { on: 3, wait: '@prints' });
    return { s: s };
  };

  // step 15: three questions from top to bottom, and the best choice at the right
  S[15] = function () {
    var s = '', X = 146, W = 500, RX = 762, RW = 422, Y = [126, 296, 466];
    s += [['chat', 'A support bot', '@bot', 1, 260], ['data', 'The search of a wiki', '@wiki', 1, 640], ['code', 'Docs of a project', '@project', 2, 1020]].map(function (q) { return part(k.dev(q[0] === 'chat' ? 'chat' : q[0] === 'data' ? 'bill' : 'serve', q[4], 300, 1.4) + label(q[4], 400, q[1]), { on: q[3] === 1 && q[4] === 260 ? 0 : q[3], off: 3, now: [q[3] + q[2]], wait: q[4] === 260 ? 0 : q[2] }); }).join('') + part(text(640, 190, 'Where you meet RAG', { a: 'middle', s: 'font-size:28px;font-weight:650' }), KP({ on: 0, off: 3 }));
    [['Do all documents fit in one prompt?', 'A few pages of rules', 'Send all of them', 'You need no search', 4, 5, '@documents', '@fit', '@send', '@search', GREEN],
      ['Is the answer a value in a table?', 'The balance of a customer', 'A database query', 'It gives the exact value', 6, 7, '@value', '@balance', '@query', '@exact', GREEN],
      ['Many documents, many changes?', 'A help center, company rules', 'Use RAG', 'After a change: index.py again', 8, 9, '@many', '@change', '@rag', '@first', NAVY]].forEach(function (r, i) {
      var y = Y[i], f = { on: r[4], now: [r[4]], wait: 0 }, g = { on: r[5], now: [r[5]], wait: r[8] };
      s += k.num(112, y + 47, i + 1, { on: 3, wait: '@three+' + i * 250 }) + k.duo(X, y, W, r[0], r[1], f, '#8DA3C4', 0, { on: r[4], wait: r[7] });
      s += w4.ar('M' + (X + W + 10) + ',' + (y + 47) + ' H' + (RX - 24), [RX - 12, y + 47], g, r[10]) + part(text((X + W + RX) / 2, y + 34, 'Yes', { a: 'middle', s: bold }), KP(Object.assign({}, g, { now: [] })));
      s += k.duo(RX, y, RW, r[2], r[3], g, r[10] === NAVY ? NAVY : '#7FA487', {}, { on: r[5], wait: r[9] });
      if (i < 2) { var z = { on: [6, 8][i], wait: 0 }; s += w4.ar('M' + (X + 60) + ',' + (y + 102) + ' V' + (Y[i + 1] - 20), [X + 60, Y[i + 1] - 8], z, '#8793AC', { a: 90 }) + part(text(X + 80, y + 142, 'No', { c: 'k' }), KP(z)); }
    });
    return { s: s, dy: 10 };
  };

  // step 16: two columns. Each rule has its reason under it
  S[16] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', [
      ['Print the chunks and scores', 'See what the model reads', 2, '@print', 2, '@see'], ['Use only the chunks', 'Or say “I don’t know”', 3, '@tell', 3, '@say'],
      ['Show the chunk', 'A person can check the answer', 4, '@show', 4, '@check'], ['Prepare again after a change', 'Or the bot gives the old rule', 5, '@run', 5, '@old']]],
    ['Do not', '#F6E9E3', [
      ['Change the prompt first', 'Look at the search', 6, '@change', 6, '@look'], ['Mix two embedding models', 'Their numbers do not fit', 7, '@use', 8, '@fit'],
      ['Trust a score alone', 'Close can mean the opposite', 9, '@trust', 9, '@opposite'], ['Trust each document', 'It can hold an instruction', 10, '@trust', 10, '@hold']]]].forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], { s: bold }), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], { s: bold }), KP({ on: r[2], now: r[4] === r[2] ? [r[2]] : [r[2], r[4]], wait: r[3] })) + part(text(x + 62, y + 82, r[1], { c: 'k' }), KP({ on: r[4], wait: r[5] }));
      });
    });
    return { s: s, dy: 4 };
  };

  // step 17: the two lanes, and three things to do
  S[17] = function () {
    var s = '', Y1 = 170, Y2 = 366, pg = function (x, y) { return k.page(x - 22, y + 5, 1.1) + k.page(x, y, 1.1) + k.page(x + 22, y - 5, 1.1); };
    var ch = function (x, y) { return [0, 1, 2].map(function (i) { return '<rect x="' + (x - 40) + '" y="' + (y - 32 + i * 23) + '" width="80" height="18" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.4"/><rect x="' + (x - 40) + '" y="' + (y - 32 + i * 23) + '" width="6" height="18" rx="2" fill="' + [T.brick.m, T.plum.m, T.teal.m][i] + '"/>'; }).join(''); };
    var node = function (x, y, g, t, o) { return part('<ellipse class="halo" cx="' + x + '" cy="' + y + '" rx="58" ry="50"/>' + g + label(x, y + 62, t), o); }, ar = function (a, b, y, o) { return w4.ar('M' + a + ',' + y + ' H' + (b - 12), [b, y], o); };
    s += part(text(96, 112, 'index.py: before anyone asks', { c: 'k' }), KP({ on: 0 })) + part(text(96, 308, 'ask.py: for each question', { c: 'k' }), KP({ on: 0 }));
    s += node(230, Y1, pg(230, Y1), 'Documents', { on: 0, now: ['2@documents', '4@documents'] }) + ar(312, 484, Y1, { on: 2, wait: '@cuts' }) + node(566, Y1, ch(566, Y1), 'Chunks', { on: 2, now: ['2@chunks'], wait: '@chunks' }) + ar(644, 818, Y1, { on: 2, wait: '@gives' }) + node(920, Y1, '', 'Chunks and numbers', { on: 2, now: ['2@numbers'], wait: '@numbers' });
    s += node(160, Y2, k.dev('chat', 160, Y2, .85), 'Question', { on: 3, now: ['3@question'], wait: '@question' }) + ar(222, 330, Y2, { on: 3, wait: '@finds' }) + node(410, Y2, '', 'Closest chunks', { on: 3, now: ['3@closest', '4@chunk'], wait: '@closest' });
    s += w4.ar('M920,254 C920,300 410,268 410,302', [410, 314], { on: 3, wait: '@finds' }, NAVY, { a: 90 });
    s += ar(488, 580, Y2, { on: 3, wait: '@puts' }) + node(640, Y2, '', 'Prompt', { on: 3, now: ['3@prompt'], wait: '@prompt' });
    s += ar(700, 776, Y2, { on: 4, wait: '@model' }) + node(860, Y2, '<g transform="translate(860 ' + (Y2 - 4) + ') scale(.68)">' + k.net('m15') + '</g>', 'Model', { on: 4, now: ['4@model'], wait: '@model' }) + ar(934, 1030, Y2, { on: 4, wait: '@answers' }) + node(1100, Y2, k.dev('chat', 1100, Y2, .85), 'Answer', { on: 4, now: ['4@answers', '4@answer'], wait: '@answers' });
    // the store and the prompt are of glass. The two closest chunks go from one to the other
    var v = k.studio, doc = function (c) { return v.icon('doc', 24, c).replace('margin-left:auto', ''); }, GA = { x: 920, y: Y1 - 2, rx: -12, ry: -12 }, GB = { x: 636, y: Y2 - 2, rx: -12, ry: -12 }, ia = function (i) { return v.on(GA, { x: -57 + i * 38, y: 0, z: -12 }); }, ib = function (i) { return v.on(GB, { x: [-36, -8, 14, 38][i], y: 0, z: -12 }); }, cl = function (i) { return { x: 388 + i * 46, y: Y2 - 2, rx: -12, ry: -12 }; }, q3 = L(3, '@closest') - 300, p3 = Math.max(q3 + 1000, L(3, '@puts'));
    s += v.scene(v.glass('s7a', 176, 78, '', { d: 44, r: 18, e: 5 }) + v.glass('s7b', 116, 78, '', { d: 44, r: 18, e: 5 }) + [0, 1, 2, 3].map(function (i) { return v.solid('s7c' + i, doc(i === 1 ? '#fff' : '#6B5A38'), 34, 54, i === 1 ? 'blue' : 'sand', { d: 28, r: 8 }); }).join('') + [1, 2].map(function (i) { return v.solid('s7d' + i, doc(i === 1 ? '#fff' : '#6B5A38'), 34, 54, i === 1 ? 'blue' : 'sand', { d: 28, r: 8 }); }).join('') + v.solid('s7r', '', 18, 54, 'violet', { d: 28, r: 6 }) + v.solid('s7e', '', 18, 54, 'blue', { d: 28, r: 6 }) + v.solid('s7f', '', 18, 54, 'sand', { d: 28, r: 6 }) + v.solid('s7q', '', 18, 54, 'sky', { d: 28, r: 6 }), { on: 0 }, 's7z', k.cam3);
    s += part(text(96, 494, 'Your turn', { s: bold }), KP({ on: 5, wait: '@now' }));
    [['Take one text file', 'With some rules or notes', 5, '@take', '@rules'], ['Write one question', 'With words that it lacks', 6, '@write', '@words'], ['Run the program', 'Look at the best chunks', 7, '@run', '@look']].forEach(function (q, i) { var x = 96 + i * 372; s += k.duo(x, 512, 344, q[0], q[1], { on: q[2], now: [q[2]], wait: q[3] }, NAVY, 0, { on: q[2], wait: q[4] }); if (i) s += w4.ar('M' + (x - 24) + ',559 H' + (x - 18), [x - 5, 559], { on: q[2], wait: q[3] }); });
    var n2 = L(2, '@gives'), g3 = p3;
    return { s: s, dy: 6, go: k.d3(7, [['s7a', [[2, GA, 'drop', n2]]], ['s7b', [[3, GB, 'drop', g3 - 500]]]].concat([0, 1, 2, 3].map(function (i) { return ['s7c' + i, [[2, ia(i), 'drop', n2 + 450 + i * 120]]]; }), [1, 2].map(function (i) { return ['s7d' + i, [[3, cl(i - 1), 'go', q3 + i * 120, 800, ia(i)]]]; }), [['s7r', [[3, ib(0), 'drop', g3]]], ['s7e', [[3, ib(1), 'go', g3 + 200, 700, cl(0)]]], ['s7f', [[3, ib(2), 'go', g3 + 320, 700, cl(1)]]], ['s7q', [[3, ib(3), 'drop', g3 + 700]]]]), { 4: function (mv) { k.pulse('m15', mv, [L(4, '@model'), L(4, '@answers')]); } }) };
  };
})();

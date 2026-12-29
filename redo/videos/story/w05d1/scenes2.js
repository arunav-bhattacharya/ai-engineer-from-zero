/* Steps 12, 13 and 17 to 22: the map, the script, the repair, a new rule, training, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.h5, w = k.work, h = k.hw, KP = w.KP, C2 = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out';
  var LN = function (x, y, s, o) { return w.txt(x, y, s, o, { c: 'k' }); };

  // step 12: the map
  S[12] = function () {
    var s = '', G = 96, SX = 420, P = 716;
    s += w.win(G, 108, 236, 190, 'Git project', 'git', { on: 0, now: ['2@text', '2@git'] }) + w.txt(G + 24, 200, 'docs/', { on: 1, wait: '@leo' }, B) + w.txt(G + 24, 234, 'autopay.md', { on: 2, wait: '@text' }) + w.txt(G + 24, 268, 'fees.md …', { on: 2, wait: '@files' });
    s += w.ar('M344,203 H394', [406, 203], { on: 3, wait: '@reads' }) + w.block(SX, 166, 190, 74, 'Script', '#DCE5F4', '#8DA3C4', { on: 3, now: ['3@script', '7@script', '8@two'], wait: '@script' }, 'source') + w.ar('M622,203 H690', [702, 203], { on: 3, wait: '@writes' });
    s += w.win(P, 108, 468, 190, 'The store: Postgres + pgvector', 'postgres', { on: 3, now: ['3@store', '4@postgres', '4@pgvector'], wait: '@store' }) + part(['A piece', 'Its page', 'Its numbers'].map(function (q, i) { return text(P + 24 + [0, 150, 296][i], 200, q, { c: 'k' }); }).join(''), KP({ on: 3, wait: '@store+400' })) + part(['AutoPay …', 'autopay.md', '0.03, 0.02 …'].map(function (q, i) { return text(P + 24 + [0, 150, 296][i], 240, q); }).join('') + ['Late fee …', 'fees.md', '0.04, 0.04 …'].map(function (q, i) { return text(P + 24 + [0, 150, 296][i], 276, q); }).join(''), KP({ on: 4, wait: '@database' }));
    s += w.who('Customer', 430, 520, 1.35, { on: 5, now: ['5@customer'], wait: 0 }, Object.assign({}, t.GUEST, { who: 'cu4' })) + w.ar('M484,474 H700', [712, 474], { on: 5, wait: '@question' }) + w.txt(596, 460, 'Question', { on: 5, wait: '@question' }, { a: 'middle' }) + w.block(726, 436, 180, 76, 'Bill app', '#DCE5F4', '#8DA3C4', { on: 5, now: ['5@app', '6@app'], wait: '@app' }, 'phone');
    s += w.ar('M780,426 V324', [780, 312], { on: 5, wait: '@asks' }, NAVY, { a: -90 }) + w.ar('M852,310 V414', [852, 426], { on: 5, wait: '@best' }, GREEN, { a: 90 }) + w.txt(766, 376, 'Search', { on: 5, now: ['7@search'], wait: '@asks' }, { a: 'end' }) + w.txt(870, 376, 'Best pieces', { on: 5, wait: '@pieces' });
    s += k.llm(1106, 474, .95, 'm9', { on: 6, now: ['6@model'], wait: '@model' }) + w.ar('M918,474 H1030', [1042, 474], { on: 6, wait: '@sends' });
    s += w.who('Leo', 150, 480, 1.35, { on: 0, now: ['1@leo', '7@leo'] }) + w.ltag('Leo writes: script, search', 96, 622, { on: 7, now: ['7@writes'], wait: '@writes' }) + w.txt(440, 630, 'The rest is ready to use', { on: 7, wait: '@ready' }) + w.ltag('You write both, later in this section', 780, 622, { on: 8, now: ['8@yourself'], wait: '@write' });
    return { s: s };
  };

  // step 13: the script fills the store
  S[13] = function () {
    var s = '', X = 96, W = 560, ln = function (i) { return 190 + i * 38; }, R = 700, RW = 484, T = [['Turning AutoPay on', 1], ['When AutoPay runs', 0], ['Turning AutoPay off', 1]];
    s += w.ide(X, 108, W, 254, 'ingest.py', { on: 0, now: ['1@script'] }, 'Python') + w.src(X + 12, ln(0), W - 24, 1, C2.k('for') + ' page ' + C2.k('in') + ' pages:', { on: 0, now: ['1@change'] }) + w.src(X + 12, ln(1), W - 24, 2, '    ' + C2.k('for') + ' piece ' + C2.k('in') + ' ' + C2.f('cut') + '(page):', { on: 0, now: ['2@cuts'] }) + w.src(X + 12, ln(2), W - 24, 3, '        numbers = ' + C2.f('embed') + '(piece)', { on: 0, now: ['3@turns', '4@model'] }) + w.src(X + 12, ln(3), W - 24, 4, '        ' + C2.f('save') + '(piece, page, numbers)', { on: 0, now: ['5@writes'] });
    s += w.paper(R, 108, RW, 254, 'autopay.md', '#5B7195', { on: 1, now: [], wait: '@pages' }) + T.map(function (q, i) { var y = 176 + i * 60; return part(text(R + 26, y + 26, '## ' + q[0], q[1] ? {} : B), KP({ on: 1, off: '2@cuts', wait: '@pages' })) + t.block(R + 18, y, RW - 36, 48, q[0], t.IN, { on: 2, now: q[1] ? [] : ['3@piece'], wait: L(2, '@cuts', 0) + i * 200 }, { b: !q[1] }); }).join('');
    s += t.emb(200, 466, .9, { on: 3, now: ['3@embedding', '4@model'], wait: '@embedding' }) + w.ar('M260,470 H290', [302, 470], { on: 3, wait: '@turns' }) + part(['0.03', '0.02', '−0.19'].map(function (q, i) { return '<rect x="' + (316 + i * 88) + '" y="449" width="80" height="42" rx="6" fill="#EEF2F9"/>' + text(316 + i * 88 + 40, 478, q, { a: 'middle' }); }).join('') + text(590, 476, '…'), KP({ on: 3, wait: '@numbers' })) + part(label(0, 405, 'Close meaning, close numbers', null, { left: 302 }), { on: 4, now: ['4@similar'], wait: '@similar' });
    s += w.win(R, 396, RW, 150, 'Postgres: one row', 'postgres', { on: 5, now: ['5@row'], wait: '@writes' }) + ['When AutoPay …', 'autopay.md', '0.03 …'].map(function (q, i) { return w.txt(R + 24 + [0, 200, 344][i], 484, q, { on: 5, wait: ['@piece', '@page', '@numbers'][i] }, i ? {} : B) + LN(R + 24 + [0, 200, 344][i], 522, ['Piece', 'Page', 'Numbers'][i], { on: 5, wait: ['@piece', '@page', '@numbers'][i] }); }).join('');
    s += w.chip(R, 588, 484, '3 pages, 7 pieces', { on: 6, now: ['6@seven'], wait: '@three' }) + w.note(X, 622, 'Short form of the code. Real numbers of a small run.', { on: 1 });
    return { s: s, dy: 2 };
  };

  // step 17: the same question
  S[17] = function () {
    k.dir = 'bot';
    var s = '', X = 96, W = 1088, y = function (i) { return 184 + i * 38; }, U = W - 24;
    s += w.term(X, 108, W, 280, 'Terminal of Leo', { on: 0, now: ['1@terminal'] }) + w.typ('ty17', X + 12, y(0), U, '$ python ask.py "When does AutoPay run, and what if that day is a holiday?"', { on: 1, now: ['1@question'], wait: 0 }, 120, 43);
    s += w.cmd(X + 12, y(1), U, '0.86  autopay.md  When AutoPay runs', { on: 2, now: ['2@right'], wait: '@three' }) + w.cmd(X + 12, y(2) - 6, U, '0.78  autopay.md  Turning AutoPay off', { on: 2, wait: L(2, '@three', 0) + 200 }) + w.cmd(X + 12, y(3) - 12, U, '0.66  autopay.md  Turning AutoPay on', { on: 2, wait: L(2, '@three', 0) + 400 });
    s += w.cmd(X + 12, y(4) - 8, U, '&gt; AutoPay runs 2 days before the due date, but if that day falls on a weekend or', { on: 3, now: ['3@two'], wait: '@says' }) + w.cmd(X + 12, y(5) - 14, U, '  holiday, it runs the business day before. [autopay.md]', { on: 3, now: ['3@holiday', '4@page'], wait: '@holiday' });
    s += w.txt(X, 436, '10 tries', { on: 5, wait: '@asked' }, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part(t.res(X + 112 + i * 56, 428, 50, 1, GREEN), KP({ on: 5, wait: L(5, '@all', 0) + i * 90 })); }).join('') + w.txt(790, 436, '10 right, before: 0', { on: 5, wait: '@right' }, w.G);
    s += w.pr(X, 474, 480, 116, 'Search the help pages', 49, { on: 6, now: ['6@pull'], wait: '@pull' }) + w.txt(X + 24, 566, 'Waits for a yes', { on: 6, off: '6@yes', wait: '@pull' }, { c: 'k' }) + w.approved(X + 24, 559, 'max approved', { on: 6, wait: '@yes' }) + w.who('Teammate', 664, 566, 1.0, { on: 6, now: ['6@teammate'], wait: 0 }, k.CAST.Max) + part(k.bubble(740, 500, 'Yes'), KP({ on: 6, now: ['6@yes'], wait: '@yes' })) + w.issue(830, 474, 354, 136, 'Wrong holiday rule', 48, { on: 6, off: '6@closed', now: [], wait: '@issue' }, { repo: 'bill-app / support' }) + w.issue(830, 474, 354, 136, 'Wrong holiday rule', 48, { on: 6, now: ['6@closed'], wait: '@closed' }, { repo: 'bill-app / support', state: 'closed' });
    return k.typed({ s: s }, 6);
  };

  // step 18: a page changes
  S[18] = function () {
    k.dir = 'bot';
    var s = '', X = 96, W = 1088, U = W - 24, y = function (i) { return 372 + i * 36; };
    s += w.ide(X, 108, W, 178, 'docs/autopay.md', { on: 0, now: ['2@line'] }) + w.src(X + 12, 190, U, 4, '## When AutoPay runs', { on: 0 }) + w.src(X + 12, 226, U, 5, 'AutoPay runs 2 days before the due date. If that day is …', { on: 0, now: ['1@two'] , off: '2@edits' }) + w.src(X + 12, 226, U, 5, 'AutoPay runs 2 days before the due date. If that day is …', { on: 2, wait: '@edits' }, 'del') + w.src(X + 12, 262, U, 5, 'AutoPay runs 3 days before the due date. If that day is …', { on: 2, now: ['2@line'], wait: '@edits' }, 'add');
    s += w.term(X, 300, W, 208, 'Terminal of Leo', { on: 2, now: [], wait: '@leo' }) + w.typ('ty18', X + 12, y(0), U, '$ python ingest.py', { on: 2, now: ['2@script'], wait: '@leo' }, L(2, '@runs', 0), 45) + w.cmd(X + 12, y(1), U, '3 pages, 7 pieces', { on: 3, now: ['3@store'], wait: '@numbers' });
    s += w.cmd(X + 12, y(2), U, '$ python ask.py "When does AutoPay run, and what if that day is a holiday?"', { on: 4, wait: '@asked' }) + w.cmd(X + 12, y(3), U, '&gt; AutoPay runs 3 days before the due date, but if that day falls on a weekend or …', { on: 4, now: ['4@three'], wait: '@answers' });
    s += w.txt(X, 566, '10 tries', { on: 4, wait: '@ten' }, B) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return part(t.res(X + 112 + i * 56, 558, 50, 1, GREEN), KP({ on: 4, wait: L(4, '@ten', 0) + i * 90 })); }).join('') + w.txt(790, 566, '10 times: 3 days', { on: 4, wait: '@three' }, w.G);
    s += w.ok(X + 12, 614, { on: 5, wait: '@nobody' }) + w.txt(X + 40, 622, 'No training', { on: 5, wait: '@trained' }) + w.ok(X + 212, 614, { on: 5, wait: '@nobody#2' }) + w.txt(X + 240, 622, 'No new code', { on: 5, wait: '@changed' }) + w.note(1184, 622, 'Real run of a small model, shortened', { on: 4, wait: '@asked' }, 'end');
    return k.typed({ s: s, dy: 2 }, 5);
  };

  // step 19: what training is good for
  S[19] = function () {
    var s = '', X = 96, W = 528, R = 656, row = function (x, y, ok, q, o, now) { return part('<rect class="hl' + (ok ? '' : ' hbad') + '" x="' + (x + 12) + '" y="' + (y - 30) + '" width="' + (W - 24) + '" height="46" rx="8"/>' + (ok ? k.tick(x + 38, y - 8) : k.xmark(x + 38, y - 8)) + text(x + 66, y, q), KP(Object.assign({}, o, { now: now || [] }))); };
    s += k.llm(190, 176, 1.05, 'm14', { on: 0, now: ['1@model', '2@numbers'] }) + part(label(0, 150, 'Fine-tuning: more examples', null, { left: 330 }), { on: 2, now: ['2@tuning'], wait: '@fine' }) + part(label(0, 214, 'Each one moves the numbers a little', null, { left: 330 }), { on: 2, now: ['2@little'], wait: '@little' });
    s += w.paper(X, 318, W, 188, 'Good for a habit', '#7FA487', { on: 3, now: [], wait: '@good' }) + row(X, 422, 1, 'A friendly tone', { on: 3, wait: '@friendly' }, ['3@friendly']) + row(X, 474, 1, 'Always the same three lines', { on: 3, wait: '@same' }, ['3@three']);
    s += w.paper(R, 318, W, 240, 'Weak for facts', '#C07F6E', { on: 4, now: [], wait: '@facts' }) + row(R, 422, 0, 'One fact changes almost nothing', { on: 4, wait: '@one' }, ['4@nothing']) + row(R, 474, 0, 'In a study, RAG was right more often', { on: 5, wait: '@study' }, ['5@rag']) + row(R, 526, 0, 'It cannot show the page', { on: 6, wait: '@cannot' }, ['6@page']);
    s += w.note(R, 600, 'Study: Ovadia and others, 2023', { on: 5, wait: '@study' });
    return { s: s };
  };

  // step 20: four questions
  S[20] = function () {
    return { s: h.grid(96, 116, 1088, [122, 560, 934], ['Your question', 'If yes', 'The way'], [
      { on: 1, c: [['Is all the text under the line?', 0], ['Put it all in the prompt', '@put', 2], ['Long context', '@stop', 2, B]] },
      { on: 1, c: [['Over the line, or new each week?', 300], ['Search for each question', '@change', 3], ['RAG', '@rag', 3, B]] },
      { on: 1, c: [['Must it show its page?', 600], ['Each piece knows its page', '@show', 4], ['RAG', '@rag', 4, B]] },
      { on: 1, c: [['Only another style?', 900], ['A better prompt first', '@better', 5], ['Then fine-tuning', '@training', 5, B]] }], 96), dy: 4 };
  };

  // step 21: dos and don'ts
  S[21] = function () {
    return { s: h.dos([['Look at the found pieces first', 'The fault is often there', 2, '@answer', '@search'], ['Allow “I do not know”', 'With a wrong page: 10 of 10', 3, '@ten', '@know'], ['Show the page with each answer', 'So people can check it', 5, '@show', '@check'], ['Run the script after a change', 'Then the store has the new text', 6, '@run', '@changes']],
      [['Build a search for a few pages', 'The prompt is enough', 7, '@build', '@few'], ['Train for facts that change', 'A new page is enough', 8, '@train', '@change'], ['Mix two embedding models', 'Their numbers do not fit', 9, '@two', '@numbers'], ['Put a secret page in the store', 'The chat can show it', 10, '@secret', '@show']]), dy: 4 };
  };

  // step 22: the whole picture, and the work for today
  S[22] = function () {
    var s = '', b = function (x, y, W, q, f, c, o, i) { return w.block(x, y, W, 64, q, f, c, o, i); };
    s += b(96, 132, 176, 'Help pages', '#EEF2FA', '#8DA3C4', { on: 0, now: ['2@pages'] }, 'document') + w.ar('M280,164 H290', [300, 164], { on: 1, wait: 300 }) + b(312, 132, 130, 'Script', '#DCE5F4', '#8DA3C4', { on: 1, now: ['2@script'], wait: 300 }, 'source') + w.ar('M452,164 H474', [486, 164], { on: 1, wait: 600 }) + b(498, 132, 228, 'Store: Postgres', '#E3EFE3', '#7FA487', { on: 1, now: ['2@store'], wait: 600 }, 'database');
    s += b(96, 300, 160, 'Question', '#fff', NAVY, { on: 1, now: ['3@question'], wait: 900 }, 'question') + w.ar('M266,332 H474', [486, 332], { on: 1, wait: 1000 }) + b(498, 300, 210, 'Bill app', '#DCE5F4', '#8DA3C4', { on: 1, now: ['3@app'], wait: 1000 }, 'phone') + w.ar('M560,292 V218', [560, 206], { on: 3, wait: '@finds' }, NAVY, { a: -90 }) + w.ar('M640,204 V278', [640, 290], { on: 3, wait: '@pieces' }, GREEN, { a: 90 }) + w.txt(658, 256, 'Best pieces', { on: 3, wait: '@best' });
    s += w.ar('M718,332 H738', [750, 332], { on: 3, wait: '@puts' }) + w.txt(770, 400, 'The prompt', { on: 3, wait: '@prompt' }, B) + w.ar('M1042,332 H1058', [1070, 332], { on: 3, wait: '@prompt' }) + k.llm(1122, 330, .78, 'm17', { on: 1, now: ['4@model'], wait: 1200 }) + w.ar('M1122,262 V212', [1122, 200], { on: 4, wait: '@answers' }, GREEN, { a: -90 }) + b(874, 126, 310, 'Answer [autopay.md]', '#E3EFE3', '#7FA487', { on: 4, now: ['4@answers', '4@page'], wait: '@answers' }, 'answer');
    s += w.paper(96, 432, 1088, 196, 'Your turn, with your own documents', NAVY, { on: 5, wait: 0 });
    [['Count the pages', 'of your documents', 5, '@count'], ['Multiply by 800', 'Under 200,000 tokens?', 6, '@multiply'], ['All in one prompt', 'and ask a question', 7, '@put']].forEach(function (q, i) { var x = 124 + i * 354; s += h.num(x + 14, 538, i + 1, { on: q[2], wait: q[3] }) + w.txt(x + 44, 546, q[0], { on: q[2], wait: q[3] }, B) + LN(x + 44, 582, q[1], { on: q[2], wait: q[3] }); });
    var G = { x: 896, y: 332, rx: -13, ry: -8 }, D = k.blocks('r18', [{ k: 'g', glass: 1, w: 272, h: 88, p: G, b: 3, at: L(3, '@best', 0), way: 'side', dx: 100 }, { k: 'p', t: 'Pieces', w: 104, h: 56, c: 'sand', p: k.studio.on(G, { x: -64, y: 1, z: -14 }), b: 3, at: L(3, '@puts', 0), way: [660, 332], hop: [[4, L(4, '@reads', 0)]] }, { k: 'q', t: 'Question', w: 120, h: 56, c: 'sky', p: k.studio.on(G, { x: 54, y: 1, z: -14 }), b: 3, at: L(3, '@prompt', 0), way: [660, 332], hop: [[4, L(4, '@reads', 0) + 160]] }], { on: 0 }, [2600, '65% 40%']);
    return { s: s + D.s, dy: 2, go: D.all(7) };
  };
})();

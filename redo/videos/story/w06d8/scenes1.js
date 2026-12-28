/* Steps 2 to 5 and 7: the issue, the kitchen (one time), what stands for what, the five stages, four packages of LangChain */
(function () {
  var k = KIT, S = k.S, t = k.w, h = k.h, w = k.work, o = t.o, L = t.L, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = w.B, KP = w.KP, CLAY = '#C07F6E';
  var BLUE = ['#DCE5F4', '#8DA3C4'], OK = ['#E3EFE3', '#7FA487'], BAD = ['#F6E9E3', '#C79C8C'], SAND = ['#F5ECDB', '#CDB88E'], VIO = ['#EDE6F6', '#BBA7DB'];
  var no = function (q) { return '<tspan fill="#FFA39A">' + q + '</tspan>'; }, yes = function (q) { return '<tspan fill="#8FE3A0">' + q + '</tspan>'; }, kw = function (q) { return '<tspan fill="#D08A5E">' + q + '</tspan>'; }, st = function (q) { return '<tspan fill="#7EC699">' + q + '</tspan>'; };
  t.cols = { BLUE: BLUE, OK: OK, BAD: BAD, SAND: SAND, VIO: VIO, CLAY: CLAY, no: no, yes: yes, kw: kw, st: st };

  S[2] = function () {
    var s = '';
    s += w.who('Grace', 170, 330, 1.7, { on: 0, now: ['1@grace', '4@grace'] }) + k.duo(300, 160, 440, 'The help bot', '129 lines, by hand', { on: 0, now: ['1@bot'] }, '#8DA3C4');
    s += w.issue(300, 284, 884, 150, 'Move the bot to a framework?', 88, { on: 2, now: ['2@issue'], wait: '@teammate' }, { repo: 'bill-app / help-bot', by: 'a teammate' });
    s += w.block(770, 160, 200, 94, 'Less code', SAND[0], SAND[1], { on: 2, now: ['2@less'], wait: '@less' }) + w.block(984, 160, 200, 94, 'Better answers', SAND[0], SAND[1], { on: 2, now: ['2@better'], wait: '@better' });
    [['Her own code', '@same', 0], ['LangChain', '@langchain', 3], ['LlamaIndex', '@llamaindex', 3]].forEach(function (q, i) { s += w.block(300 + i * 302, 470, 280, 70, q[0], i ? BLUE[0] : OK[0], i ? BLUE[1] : OK[1], { on: i ? 3 : 4, now: i ? ['3' + q[1]] : ['4@same'], wait: q[1] }); });
    s += w.txt(300, 592, 'The same bot, three times. Then she measures.', { on: 4, now: ['4@measures'], wait: '@builds' }, B);
    return { s: s, dy: 2 };
  };

  // step 3: Grace cooks, buys a kit, and finds the salt
  S[3] = function () {
    var R = h.R, X = 740, W = 440, s = h.put('GraceKitchen', R, 0, 0, 0, { on: 0 }) + h.inr('Grace', R, -10, -6, { on: 0, now: ['1@grace', '4@she', '5@she'] }, { pose: 'type' }) + h.counter({ on: 0 });
    s += h.on('Greens', -8, { on: 1, off: '1@cuts', now: [], wait: 0 }, { k: .72 }) + h.on('CutBoard', -8, { on: 1, off: 2, now: ['1@cuts'], wait: '@cuts' }, { k: .72 }) + h.on('MealBox', 12, { on: 2, off: '5@sauce', now: ['2@box'], wait: '@box' }, { open: 1, k: .8 }) + h.on('Curry', -16, { on: 3, now: ['3@dinner', '4@salty'], wait: '@dinner' });
    s += t.tag('Grace', 210, 612, o(0, 0, ['1@grace'])) + t.tag('A meal kit', 420, 612, o(2, '@kit', ['2@kit']));
    s += k.duo(X, 118, W, 'By hand', 'She cuts each vegetable', { on: 1, now: ['1@cuts'], wait: '@cooks' }, '#8E9F66');
    // the board, large, with the knife that cuts
    s += h.box(X, 236, W, 236, { on: 1, off: 2, now: ['1@cuts'], wait: '@cuts' }) + part(draw('CutBoard', X + W / 2, 368, 4.1, { flat: 1 }) + '<g id="kn">' + draw('CookKnife', X + W / 2 + 6, 366, 3.4) + '</g>', KP({ on: 1, off: 2, now: ['1@cuts'], wait: '@cuts' }));
    // she holds the bag of sauce and reads its back
    var hd = h.at(R, -10, -6), bag = [hd[0] + 22, hd[1] - 66];
    s += part('<path d="M' + (bag[0] + 8) + ',' + (bag[1] - 14) + ' L' + X + ',248 V400 Z" fill="' + NAVY + '" fill-opacity=".07"/>', KP({ on: 5, now: [], wait: '@reads' })) + h.pic('KitBag', bag[0], bag[1], 1.25, { on: 5, now: ['5@sauce'], wait: '@sauce' }, { kind: 'sauce' }, 18);
    s += h.box(X, 236, W, 176, { on: 2, off: 5, now: ['2@measured'], wait: '@kit' }) + [['veg', 'Vegetables', '@everything'], ['rice', 'Rice', '@cut'], ['sauce', 'Sauce', '@measured']].map(function (q, i) { return h.pic('KitBag', X + 84 + i * 136, 350, 2.2, { on: 2, off: 5, wait: q[2] }, { kind: q[0] }, 16) + h.txt(X + 84 + i * 136, 394, q[1], { on: 2, off: 5, wait: q[2] }, h.MID); }).join('');
    s += w.ok(X + 14, 456, { on: 3, wait: '@less' }) + w.txt(X + 40, 464, 'Less work', { on: 3, wait: '@less' }, B) + w.no(X + 234, 456, { on: 4, wait: '@salty' }) + w.txt(X + 260, 464, 'Too salty', { on: 4, now: ['4@salt'], wait: '@salty' }, w.BAD);
    s += w.paper(X, 236, W, 176, 'The back of the bag', CLAY, { on: 5, now: ['5@back'], wait: 0 }) + t.txt(X + 26, 338, 'Tomato, onion, spices', o(5, '@bag')) + w.row(X, 386, W, 'Salt', '6 g', { on: 5, now: ['5@letters'], wait: '@back' });
    s += part(k.small(X, 508, 'Example number'), KP({ on: 5, wait: '@back' }));
    return { s: s, go: { 1: function (mv) { var a = L(1, '@cuts', 0) + 300, q = [[0, [0, -26], 1]], i; for (i = 0; i < 4; i++) q.push([a + i * 360, [i * 9, -26 + i * 4], 1], [a + i * 360 + 180, [i * 9, i * 4], 1]); k.fly('kn', mv, q); } } };
  };

  S[4] = function () {
    var s = '', Q = [['The box', 'Somebody packed it', 'The framework', 'A library that somebody wrote', 1, '@box', '@framework'], ['The cut vegetables', 'Less work for Grace', 'The ready parts', 'Less code for Grace', 1, '@vegetables', '@parts'], ['The salt in the sauce', 'Nobody asked her', 'A default', 'A choice that somebody made', 2, '@salt', '@default']];
    Q.forEach(function (q, i) { var y = 112 + i * 112; s += k.duo(150, y, 420, q[0], q[1], { on: q[4], now: [q[4] + q[5]], wait: q[5] }, '#A06353') + w.ar('M590,' + (y + 47) + ' H698', [710, y + 47], { on: q[4], wait: q[6] }) + k.duo(726, y, 420, q[2], q[3], { on: q[4], now: [q[4] + q[6]], wait: q[6] }, '#8DA3C4'); });
    s += part('<rect class="sheet" x="150" y="456" width="996" height="164" rx="12"/>' + text(176, 498, 'One thing is different', B), KP({ on: 3, now: ['3@different'], wait: 0 }));
    s += w.txt(176, 548, 'The bag:', { on: 3, wait: '@bag' }, B) + w.txt(370, 548, 'you read the salt on its back', { on: 3, now: ['3@salt'], wait: '@bag' }) + w.txt(176, 594, 'A framework:', { on: 4, wait: 0 }, B) + w.txt(370, 594, 'you must print what it sends to the model', { on: 4, now: ['4@ask'], wait: '@only' });
    return { s: s, dy: 0 };
  };

  // step 5: the five stages, and the names in both frameworks
  S[5] = function () {
    var s = '', X = 96, W = 1088, C = [X + 210, X + 544, X + 878], H = 76, Q = [['Load the pages', 'loader', 'reader', 2, '@loads', 'document'], ['Cut them into pieces', 'text splitter', 'node parser', 2, '@cuts', 'chunk'], ['Turn pieces into numbers', 'embeddings', 'embedding', 2, '@numbers', 'embedding'], ['Search the best pieces', 'vector store', 'retriever', 3, '@searches', 'find'], ['Write the answer', 'chat model', 'query engine', 3, '@writes', 'llm']];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="462" rx="12"/>' + text(C[1], 154, 'The bot of Grace', { a: 'middle', s: w.bold }) + '<path d="M' + (X + 24) + ',174 H' + (X + W - 24) + '" stroke="#DCE4F1" stroke-width="2"/>', KP({ on: 0, now: [] })) + w.txt(C[0], 154, 'LangChain', { on: 4, now: ['4@framework'], wait: 0 }, { a: 'middle', s: w.bold }) + w.txt(C[2], 154, 'LlamaIndex', { on: 4, now: ['4@framework'], wait: 200 }, { a: 'middle', s: w.bold });
    Q.forEach(function (q, i) { var y = 184 + i * H, g = function (j) { return { on: 4, now: i === 1 ? ['5' + (j ? '@parser' : '@splitter')] : [], wait: L(4, '@part') + i * 180 + j * 90 }; };
      s += w.block(C[1] - 175, y + 4, 350, 60, q[0], BLUE[0], BLUE[1], { on: q[3], now: [q[3] + q[4]], wait: q[4] }, q[5]) + w.block(C[0] - 128, y + 4, 268, 60, q[1], OK[0], OK[1], g(0)) + w.block(C[2] - 140, y + 4, 280, 60, q[2], VIO[0], VIO[1], g(1)); });
    Q.forEach(function (q, i) { s += k.num(X + 48, 184 + i * H + 34, i + 1, { on: 1, wait: L(1, '@five') + i * 180 }); });
    s += w.txt(X, 618, 'The same way to an answer.', { on: 6, now: ['6@same'], wait: '@way' }, B) + w.txt(X + 340, 618, 'You save the code between the parts.', { on: 6, now: ['6@code'], wait: '@saves' });
    return { s: s, dy: 2 };
  };

  // step 7: four packages, no agent, one gap
  S[7] = function () {
    var s = '', X = 96, W = 690, R = 806, RW = 378, src = function (i, q, op) { return w.src(X + 12, 194 + i * 40, W - 24, i + 1, q, op); };
    s += w.ide(X, 112, W, 246, 'fw/lc_rag.py', { on: 0, now: ['1@langchain'] });
    [['langchain.chat_models', 'init_chat_model'], ['langchain_core...', 'InMemoryVectorStore'], ['langchain_ollama', 'OllamaEmbeddings'], ['langchain_text_splitters', '...']].forEach(function (q, i) { s += src(i, kw('from') + ' ' + q[0] + ' ' + kw('import') + ' ' + q[1], { on: 1, now: ['1@four'].concat(i === 2 ? ['4@embedding', '6@part'] : []), wait: L(1, '@family') + i * 260 }); });
    s += k.duoI('agent', R, 112, RW, 'An agent', 'It chooses its next step', { on: 2, now: ['2@agent'], wait: '@agent' }, 0, { on: 2, wait: '@chooses' }) + k.duo(R, 234, RW, 'Her bot', 'Always: search, then answer', { on: 3, now: ['3@always'], wait: 0 }, '#7FA487') + w.no(R + RW - 34, 144, { on: 3, wait: '@no' });
    s += part('<rect class="sheet" x="' + X + '" y="386" width="1088" height="116" rx="12"/>', KP({ on: 4, wait: '@prefix' })) + w.txt(X + 26, 430, 'A question:', { on: 4, wait: '@prefix' }, B) + w.chip(X + 180, 422, 560, 'search_query: How much is the late fee?', { on: 4, now: ['4@prefix', '5@question'], wait: L(4, '@prefix') + 200 }) + w.txt(X + 26, 478, 'A page:', { on: 5, wait: '@page' }, B) + w.chip(X + 180, 470, 560, 'search_document: The late fee is $30.', { on: 5, now: ['5@page'], wait: '@page' }) + w.txt(X + 770, 454, 'The prefix comes first', { on: 5, now: ['5@prefix'], wait: '@prefix' });
    s += w.block(X, 530, 532, 78, 'LangChain adds no prefix, and says nothing', BAD[0], BAD[1], { on: 6, now: ['6@error'], wait: 0 }) + w.block(652, 530, 532, 78, 'Grace adds it in a small class', OK[0], OK[1], { on: 6, now: ['6@herself'], wait: '@adds' });
    return { s: s, dy: 2 };
  };
})();

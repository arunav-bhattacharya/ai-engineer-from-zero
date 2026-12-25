/* Steps 1 to 10: the offer of the teammate, the five stages, the four choices, the meal kit, LangChain, the defaults of LlamaIndex. */
(function () {
  var k = KIT, S = k.S, h = k.h, part = k.part, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, B = h.B, tok = k.tok, R = h.R, L = h.L, GR = k.CAST.Grace;
  var MATE = { top: '#7C93A3', topD: '#637987', hair: '#5B4032', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  // ready parts that connect: four blocks
  var blocks = function (x, y, w, o, list) { return list.map(function (t, i) { return h.cell(x + (i % 2) * (w / 2 + 6), y + Math.floor(i / 2) * 62, w / 2 - 6, 50, t, Object.assign({}, o, { wait: (typeof o.wait === 'string' ? k.when(o.on, o.wait) : 0) + i * 200 }), '#F3EEF6', h.PLUM); }).join(''); };

  S[1] = function () {
    var s = '', X = 230, W = 380, Z = 800, V = 370;
    s += h.fig('Grace', 150, 420, 1.45, { on: 0, now: ['1@grace', '5@grace', '6@she'] }, { pose: 'type' }) + h.win(X, 118, W, 350, 'Help bot of Acme BillPay', 'chat', { on: 0, now: ['1@bot', '5@bot'] }) + h.raw(k.msg(0, 192, ['How much is the late fee?'], { right: X + W - 18 }).s + k.msg(X + 18, 260, ['The late fee is $30. [1]']).s + k.input(X + 18, 404, W - 36), { on: 0 });
    s += h.tag('Built by hand', X + W / 2, 512, { on: 1, now: ['1@hand'], wait: '@hand' });
    s += h.fig(MATE, 700, 420, 1.45, { on: 2, now: ['2@teammate', '4@teammate'], wait: '@teammate' }, {}, 'A teammate') + h.win(Z, 118, V, 230, 'Framework', 'code', { on: 2, now: ['2@framework', '3@framework'], wait: '@framework' }, '#F3EEF6') + blocks(Z + 22, 194, V - 44, { on: 3, now: ['3@parts'], wait: '@ready' }, ['Loader', 'Splitter', 'Store', 'Model']);
    s += h.ltag('Less code', Z, 398, { on: 4, now: ['4@less'], wait: '@less' }) + h.ltag('Better answers?', Z + 150, 398, { on: 4, now: ['4@better', '5@better'], wait: '@better' });
    s += h.txt(Z + 6, 466, 'Build the same bot two times,', { on: 6, wait: '@builds' }) + h.txt(Z + 6, 500, 'then measure', { on: 6, wait: '@measures' }, B);
    s += h.card(X, 556, 760, ['What do you gain, and what does it decide without you?'], { on: 7, now: ['7@decide', 8], wait: '@gain' });
    return { s: s };
  };

  // the five stages with their pictures; X = middle of each one
  var ST = ['Load', 'Chunk', 'Embed', 'Search', 'Answer'], ic = function (i, x, y) {
    if (i === 0) return k.page(x - 26, y, 1.2, '#5E9698') + k.page(x + 26, y, 1.2, '#5E9698');
    if (i === 1) return [0, 1, 2].map(function (j) { return '<rect x="' + (x - 46) + '" y="' + (y - 34 + j * 25) + '" width="92" height="19" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.4"/>' + h.bar(x - 38, y - 24.5 + j * 25, 56 + j * 8, '#A9C4C6').replace('height="10"', 'height="6"').replace(/y="([\d.]+)"/, function (m, v) { return 'y="' + (+v + 2) + '"'; }); }).join('');
    if (i === 2) return '<g class="mono">' + ['0.12', '-0.40', '0.77'].map(function (t, j) { return '<text class="mono" x="' + x + '" y="' + (y - 16 + j * 28) + '" text-anchor="middle">' + t + '</text>'; }).join('') + '</g>';
    if (i === 3) return '<circle cx="' + (x - 6) + '" cy="' + (y - 6) + '" r="24" fill="#DCE5F4" stroke="' + NAVY + '" stroke-width="3"/><path d="M' + (x + 12) + ',' + (y + 12) + ' l20,20" stroke="' + NAVY + '" stroke-width="6" stroke-linecap="round"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(.56)">' + k.net('') + '</g>';
  };
  S[2] = function () {
    var s = '', xs = [180, 410, 640, 870, 1100], w = ['@loads', '@cuts', '@numbers', '@searches', '@answers'], b = [4, 4, 4, 5, 5];
    s += h.card(90, 116, 420, ['Search the help docs,', 'then answer from the pieces'], { on: 0, now: ['1@searches'] }) + h.ar([[524, 163], [640, 163]], { on: 2, wait: '@rag' }) + h.tag('RAG', 690, 163, { on: 2, now: ['2@rag'], wait: '@rag' });
    s += h.fig('Grace', 1110, 214, 1.05, { on: 0, now: ['3@grace'] }, {}, 0) + h.txt(1060, 180, 'five stages', { on: 3, wait: '@five' }, { a: 'end', s: h.B.s });
    xs.forEach(function (x, i) { s += h.box(x - 90, 300, 180, 240, { on: 0, now: ['3@five', b[i] + w[i]] }) + h.txt(x, 350, ST[i], { on: 0 }, { a: 'middle', s: h.B.s }) + h.raw(ic(i, x, 440), { on: b[i], wait: w[i] }) + (i ? h.ar([[x - 136, 420], [x - 97, 420]], { on: b[i], wait: w[i] }) : ''); });
    s += h.note(640, 584, 'Example numbers', { on: 4, wait: '@numbers' }, 'middle');
    return { s: s };
  };

  S[3] = function () {
    var s = '', X = 90, xs = [116, 330, 540], rows = [['Load', 'loader', 'reader'], ['Chunk', 'text splitter', 'node parser'], ['Embed', 'embedder', 'embedder'], ['Search', 'vector store', 'retriever'], ['Answer', 'chat model', 'engine']], Z = 820, V = 360;
    s += h.box(X, 116, 660, 440, { on: 0 }) + h.txt(xs[0], 160, 'Her stage', { on: 0 }, B) + h.txt(xs[1], 160, 'LangChain', { on: 1, wait: '@langchain' }, B) + h.txt(xs[2], 160, 'LlamaIndex', { on: 1, wait: '@langchain+900' }, B) + h.raw('<path class="rule" d="M' + X + ',182 H' + (X + 660) + '"/>', { on: 0 });
    rows.forEach(function (r, i) { var y = 232 + i * 70; s += part(k.hi(X + 10, y - 8, 640) + text(xs[0], y, r[0], B), { cls: 'keep', on: 0 }) + h.txt(xs[1], y, r[1], { on: 2, wait: L(2, '@ready') + i * 200 }) + h.txt(xs[2], y, r[2], { on: 2, wait: L(2, '@ready') + 100 + i * 200 }); });
    s += h.txt(Z, 160, 'Four choices', { on: 3, wait: '@four' }, B);
    [['Size of a chunk', 4, '@chunk'], ['Number of chunks', 5, '@many'], ['The prompt', 6, '@prompt'], ['When to refuse', 7, '@refuse']].forEach(function (c, i) { s += h.card(Z, 196 + i * 92, V, [c[0]], { on: 3, now: [c[1] + c[2]], wait: k.when(3, '@four', 0) + i * 200 }); });
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 440, W = 380, ch = ['Size of a chunk', 'Number of chunks', 'The prompt', 'When to refuse'];
    s += h.fig('Grace', 180, 380, 1.6, { on: 0, now: ['1@grace', '2@own'] }) + h.win(970, 240, 210, 170, 'Framework', 'code', { on: 0, now: ['1@framework'] }, '#F3EEF6') + h.txt(1075, 350, 'decides for her', { on: 1, wait: '@makes' }, { a: 'middle' });
    ch.forEach(function (c, i) { var y = 130 + i * 86; s += h.card(X, y, W, [c], { on: 0, now: ['1@choices', '2@choices'] }) + h.ar([[960, 326], [890, 326], [890, y + 30], [X + W + 10, y + 30]], { on: 1, off: '2@own', wait: L(1, '@makes') + i * 150 }, h.PLUM) + h.ar([[270, 300], [350, 300], [350, y + 30], [X - 10, y + 30]], { on: 2, wait: L(2, '@own') + 350 + i * 150 }, NAVY); });
    s += h.tag('A framework saves code', 330, 560, { on: 2, now: ['2@saves'], wait: '@saves' }) + h.tag('Quality comes from your choices', 760, 560, { on: 2, now: ['2@quality'], wait: '@quality' });
    return { s: s };
  };

  // the kitchen: the room, Grace behind the counter
  h.kitchen = function (now, o, u) { return h.put('GraceKitchen', R, 0, 0, 0, { on: 0 }) + h.inr('Grace', R, u === undefined ? -4 : u, -6, { on: 0, now: now }, o) + h.counter({ on: 0 }); };
  S[5] = function () {
    var s = h.kitchen(['1@grace', '2@she'], { pose: 'type' }, -16), X = 740, W = 440, y0 = 340;
    s += h.on('Greens', -8, { on: 2, off: 3, now: ['2@cuts'], wait: '@vegetable' }, { k: .72 }) + h.on('MealBox', 12, { on: 3, now: ['3@box', '6@box'], wait: '@box' }, { open: 1, k: .8 });
    s += h.tag('Grace', 210, 612, { on: 0, now: ['1@grace', '2@she'] }) + h.card(X, 118, W, ['By hand', 'She cuts everything herself'], { on: 2, now: ['2@cuts'], wait: '@cuts' }, h.OLIVE);
    s += h.box(X, 250, W, 190, { on: 3, now: ['3@kit', '6@box'], wait: '@kit' }) + h.txt(X + 26, 290, 'Meal kit', { on: 3, wait: '@kit' }, B) + [['veg', 'Vegetables', '@vegetables'], ['rice', 'Rice', '@rice'], ['sauce', 'Sauce', '@bag']].map(function (q, i) { return h.pic('KitBag', X + 84 + i * 136, 384, 2.2, { on: 3, now: ['6@bag'], wait: q[2] }, { kind: q[0] }, 16) + h.txt(X + 84 + i * 136, 424, q[1], { on: 3, wait: q[2] }, h.MID); }).join('');
    s += h.ltag('Less work', X, 484, { on: 4, now: ['4@less'], wait: '@less' }) + h.ok(X + 164, 484, { on: 4, wait: '@less' }) + h.ltag('Better taste', X + 220, 484, { on: 5, now: ['5@better'], wait: '@better' }) + h.no(X + 404, 484, { on: 5, wait: '@not' }) + h.txt(X, 540, 'The recipe decides the taste', { on: 5, wait: '@recipe' });
    s += h.lead('Box = framework', 420, 612, h.at(R, 18, -47, 38), { on: 6, now: ['6@framework'], wait: '@framework' }) + h.ltag('Bag = ready part', X, 612, { on: 6, now: ['6@part'], wait: '@bag' });
    return { s: s };
  };

  S[6] = function () {
    var s = '', X = 90, W = 600, Z = 760, V = 420;
    s += h.paper(X, 116, W, 330, 'LangChain: a set of packages', h.PLUM, { on: 0, now: ['1@langchain', '2@set'] });
    [['langchain-text-splitters', 'cuts'], ['langchain-ollama', 'embeds'], ['langchain-core', 'stores'], ['langchain', 'connects the model']].forEach(function (q, i) { var y = 218 + i * 58; s += h.mono(X + 26, y, q[0], { on: 2, wait: L(2, '@packages') + i * 250 }) + h.txt(X + W - 26, y, q[1], { on: 2, wait: L(2, '@four') + i * 250 }, { a: 'end' }); });
    s += h.tag('Four packages', X + W / 2, 494, { on: 2, now: ['2@four'], wait: '@four' });
    s += h.paper(Z, 116, V, 200, 'An agent', h.GREY, { on: 3, now: ['3@agent'] }) + h.cell(Z + 26, 208, 130, 60, 'Model', { on: 3, wait: '@model' }) + h.cell(Z + V - 156, 208, 130, 60, 'Tools', { on: 3, wait: '@tools' }) + h.ar([[Z + 164, 224], [Z + V - 164, 224]], { on: 3, wait: '@calls' }) + h.ar([[Z + V - 164, 252], [Z + 164, 252]], { on: 3, wait: '@loop' }) + h.note(Z + V / 2, 300, 'again and again', { on: 3, wait: '@loop' }, 'middle');
    s += h.paper(Z, 366, V, 180, 'Her bot', h.TEAL, { on: 4, now: ['4@bot'] }) + h.cell(Z + 26, 456, 150, 60, '1  Search', { on: 4, now: ['4@searches'], wait: '@searches' }) + h.cell(Z + V - 176, 456, 150, 60, '2  Answer', { on: 4, now: ['4@answers'], wait: '@answers' }) + h.ar([[Z + 184, 486], [Z + V - 184, 486]], { on: 4, wait: '@answers' });
    s += h.tag('No agent needed', Z + V / 2, 596, { on: 5, now: ['5@agent'], wait: '@no' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', X = 90, Z = 820;
    s += h.cell(X, 130, 330, 76, 'A piece of the docs', { on: 0 }, '#fff', h.TEAL, B) + h.ar([[X + 338, 168], [Z - 180, 168]], { on: 1, wait: '@part' }) + h.net(Z - 80, 168, .74, 'm7', { on: 0, now: ['2@embedding', '2@model'] }, 'Embedding model') + h.ar([[Z + 6, 168], [Z + 90, 168]], { on: 2, wait: '@turns' }) + h.raw('<text class="mono" x="' + (Z + 110) + '" y="160">0.12 -0.40</text><text class="mono" x="' + (Z + 110) + '" y="196">0.77 ...</text>', { on: 2, wait: '@numbers' }) + h.note(Z + 110, 230, 'Example numbers', { on: 2, wait: '@numbers' });
    s += part(k.mono(X, 262, tok.s('search_document: ')) + '', h.KP({ on: 2, wait: '@prefix' })) + h.ltag('Prefix', X + 250, 254, { on: 2, now: ['2@prefix', '3@prefix'], wait: '@prefix' });
    s += h.code(X, 316, 1090, 'Her few lines (shortened)', [[tok.k('class') + ' NomicEmbeddings(OllamaEmbeddings):', 3, ['3@part'], '@langchain'], ['  ' + tok.k('def') + ' embed_documents(self, texts):', 3, [], '@adds'], ['    ' + tok.k('return') + ' super().embed_documents([' + tok.s('"search_document: "') + ' + t ' + tok.k('for') + ' t ' + tok.k('in') + ' texts])', 3, ['3@prefix', '3@lines'], '@prefix']], { on: 3, wait: '@langchain' });
    s += h.tag('No setting for it', 1050, 346, { on: 3, now: ['3@setting'], wait: '@no' });
    s += h.tag('Take only what you need', 270, 576, { on: 4, now: ['4@take'], wait: '@take' }) + h.tag('Check what a part does not do', 640, 576, { on: 4, now: ['4@check'], wait: '@check' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m7', mv, [L(2, '@turns')]); } } };
  };

  // nine files on the left, the pieces, the model
  var files = function (x, y, o) { return [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return h.raw(k.page(x + (i % 3) * 54, y + Math.floor(i / 3) * 70, 1, '#5E9698'), Object.assign({}, o, { wait: (typeof o.wait === 'string' ? k.when(o.on, o.wait) : 0) + i * 60 })); }).join(''); };
  S[8] = function () {
    var s = '', X = 90, y = 330;
    s += h.win(X, 116, 1090, 108, 'LlamaIndex', 'code', { on: 0, now: ['1@llamaindex'] }, '#F3EEF6') + h.txt(X + 230, 150, 'No settings', { on: 2, wait: '@nothing' }, B) + h.ok(X + 390, 142, { on: 2, wait: '@works' }) + h.txt(X + 416, 150, 'works at once', { on: 2, wait: '@works' });
    s += h.txt(X + 26, 202, 'Default: a choice that the framework makes when you do not', { on: 3, wait: '@default' });
    s += h.box(X, 250, 300, 270, { on: 0, now: ['6@nine'] }) + h.txt(X + 150, 290, '9 help files', { on: 0 }, { a: 'middle', s: h.B.s }) + files(X + 96, 344, { on: 0 });
    s += h.box(X + 400, 250, 300, 270, { on: 5, now: ['5@chunks', '6@piece'] }) + h.txt(X + 550, 290, 'Large chunks', { on: 5, off: '6@piece', wait: '@large' }, { a: 'middle', s: h.B.s }) + h.txt(X + 550, 290, '9 pieces', { on: 6, wait: L(6, '@piece') + 300 }, { a: 'middle', s: h.B.s }) + files(X + 496, 344, { on: 6, wait: '@stays' }) + h.ar([[X + 310, 385], [X + 390, 385]], { on: 5, wait: '@cuts' });
    s += h.net(1040, 350, .84, 'm8', { on: 0, now: ['7@model'] }) + h.ar([[X + 710, 385], [946, 385]], { on: 7, wait: '@reads' }) + [0, 1].map(function (i) { return part('<rect class="hl" x="' + (X + 496 + i * 54 - 26) + '" y="312" width="52" height="64" rx="8"/><rect x="' + (X + 496 + i * 54 - 25) + '" y="313" width="50" height="62" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', h.KP({ on: 7, wait: '@two' })); }).join('') + h.tag('Only 2 pieces', 1040, 496, { on: 7, now: ['7@two'], wait: '@two' });
    s += h.tag('A default is also a choice', X + 550, 580, { on: 3, now: ['3@choice', '4@framework'], wait: '@choice' });
    return { s: s };
  };

  // four people at a table
  h.table4 = function (x, y, z, o, plates) {
    var w = [MATE, GR, { top: '#93AB90', topD: '#748D72', hair: '#C2A27E', cut: 'bob', wears: 'jumper', pants: '#4F5668', pantsD: '#3E4556' }, { top: '#C9A27E', topD: '#A98460', hair: '#3A2C26', cut: 'curly', skin: '#A97C5F', skinD: '#946A50', wears: 'tee', pants: '#5B6478', pantsD: '#4A5265' }];
    var at = [[-62, -24, 0], [58, -26, 1], [-78, 14, 0], [76, 14, 1]], one = function (i) { return draw('Seated', x + at[i][0] * z, y + at[i][1] * z, z, { who: w[i], flip: at[i][2] }); };
    return h.raw(one(0) + one(1) + draw('CafeTable', x, y + 10 * z, z, { r: 38 }) + one(2) + one(3), o);
  };
  S[9] = function () {
    var s = '', T = [360, 400], z = 1.9, X = 770, pl = [[-26, -26], [24, -26], [-30, -8], [30, -8]];
    s += h.table4(T[0], T[1], z, { on: 0 });
    pl.forEach(function (p, i) { s += h.pic('Curry', T[0] + p[0] * z, T[1] + p[1] * z, z * .92, { on: 3, now: i < 2 ? ['3@two', '4@plates'] : [], wait: L(3, i < 2 ? '@fills' : '@four') + i * 120 }, { empty: i > 1 }, 14); });
    s += h.tag('Four people', 360, 560, { on: 3, now: ['3@four'], wait: '@four' }) + h.tag('Two full plates', 360, 614, { on: 3, now: ['3@two', '4@two'], wait: '@two' });
    s += h.pic('MealBox', X + 40, 300, 3.1, { on: 0, off: '5@takes', now: ['1@kit', '2@box', '5@number'] }, { no: 2 }, 30) + h.pic('MealBox', X + 40, 300, 3.1, { on: 5, wait: L(5, '@takes') + 350 }, { no: 4 }, 30);
    s += h.ltag('For two persons', X + 180, 200, { on: 2, off: '5@takes', now: ['2@two'], wait: '@two' }) + h.txt(X + 180, 262, 'nobody asked her', { on: 2, off: '5@takes', wait: '@nobody' }) + h.ltag('For four persons', X + 180, 200, { on: 5, now: ['5@four'], wait: L(5, '@takes') + 400 });
    s += h.card(X, 420, 410, ['2 plates = 2 pieces', 'the model reads two by default'], { on: 4, now: ['4@pieces', '4@model'], wait: '@pieces' }, h.PLUM) + h.txt(X, 560, 'Read the number, then set your own', { on: 5, wait: '@reads' }, B);
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 90, W = 1090, line = function (y, t, n, keep, o, c, col, a, b) {
      var w = n > 9 ? 13 : 13, i, q = ''; for (i = 0; i < n; i++) q += '<rect x="' + (X + 420 + i * 15.6) + '" y="' + (y + 24) + '" width="' + w + '" height="' + (n > 9 ? 26 : 58) + '" rx="3" fill="' + (i < keep ? NAVY : '#C9D3E4') + '"/>';
      return h.box(X, y, W, 104, Object.assign({}, o, { now: a })) + h.txt(X + 26, y + 46, t[0], o, B) + h.txt(X + 26, y + 80, t[1], o) + h.raw(q, Object.assign({}, o, b)) + h.txt(X + W - 26, y + 46, n + ' pieces', Object.assign({}, o, b), h.END) + h.txt(X + W - 26, y + 80, keep + ' go to the model', Object.assign({}, o, b), { a: 'end' });
    };
    s += line(116, ['With the defaults', 'one piece for each file'], 9, 2, { on: 0 }, 0, 0, ['4@default']) + line(240, ['Her own bot', 'one piece for each heading'], 34, 4, { on: 0 }, 0, 0, ['1@bot'], { on: 2, wait: '@thirty' });
    s += h.txt(X, 400, 'Words for the model', { on: 3, wait: '@text' }, B) + [['Defaults', 163, 416, '#A9C4C6'], ['Her bot', 83, 462, NAVY]].map(function (q) { return h.raw(text(X, q[2] + 25, q[0]) + '<rect x="' + (X + 120) + '" y="' + q[2] + '" width="' + q[1] * 2.6 + '" height="34" rx="6" fill="' + q[3] + '"/>' + text(X + 134 + q[1] * 2.6, q[2] + 25, String(q[1])), { on: 3, wait: '@text' }); }).join('');
    s += h.card(740, 384, 440, ['Short docs: the default works', 'Answer in 3 places: 2 are too few'], { on: 4, now: ['5@not'], wait: '@works' }, h.OLIVE);
    s += h.tag('Her size, her number', 210, 580, { on: 6, now: ['6@size', '6@number'], wait: '@size' }) + h.tag('Find each default, then decide', 690, 580, { on: 7, now: [7], wait: '@find' });
    return { s: s };
  };
})();

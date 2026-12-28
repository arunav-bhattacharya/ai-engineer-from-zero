/* Steps 9 to 17: the weights, the page of the model, the second model, data and cost, memory, when, dos and don'ts, the whole picture */
(function () {
  var k = KIT, S = k.S, t = k.h, w = k.work, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L, bold = t.bold;
  // a small table: cols = [[x, title, anchor]], rows = [[cells, on, word, now, bad column]]; y0: the head, g: the height of a row
  var table = function (X, Y, W, cols, g, o) { return t.sheet(X, Y, W, 56 + g[0] * g[1], o) + part(cols.map(function (c) { return text(c[0], Y + 38, c[1], { c: 'k', a: c[2] || '' }); }).join('') + '<path d="M' + (X + 24) + ',' + (Y + 56) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o.on ? { on: o.on, wait: o.wait } : { on: 0 })); };
  var band = function (X, y, W, h, cells, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (X + 12) + '" y="' + (y - h / 2) + '" width="' + (W - 24) + '" height="' + h + '" rx="9"/>' + cells.map(function (c) { return text(c[0], y + 8, c[1], { a: c[2] || '', s: c[3] || '' }); }).join(''), KP(o)); };
  S[10] = function () {
    var s = '', X = 330, N = ['0.12', '-0.48', '0.07', '0.91', '-0.33', '0.25', '0.64', '-0.02', '0.18', '-0.75', '0.39', '0.56'];
    s += t.txt(X, 134, 'Open model', { on: 0 }, { a: 'middle', s: t.bold }) + t.laptop(X, 178, 400, 264, { on: 0, now: ['3@disk'] }) + t.txt(X - 180, 214, 'The weights', { on: 2, wait: '@weights' }, B);
    s += N.map(function (n, i) { return part(k.mono(X - 180 + (i % 4) * 95, 262 + Math.floor(i / 4) * 40, n), KP({ on: 2, wait: L(2, '@weights', 200 + i * 60) })); }).join('') + t.note(X - 180, 424, 'Example numbers', { on: 2, wait: '@numbers' });
    s += t.tag('A file on your own disk', X, 524, { on: 3, now: ['3@file'], wait: '@file' });
    s += t.net(X, 288, .8, 'nb', { on: 0, off: '2@weights', now: ['1@model'] }, 'Model of the ticket bot') + t.txt(980, 134, 'Closed model', { on: 4, wait: '@closed' }, { a: 'middle', s: t.bold }) + t.sheet(800, 156, 384, 312, { on: 4, wait: '@closed', now: ['4@servers'] }, 'fill:#F6F8FC') + t.txt(824, 194, 'Servers of the vendor', { on: 4, wait: '@servers' }) + t.net(992, 300, .95, 'n11', { on: 4, now: ['4@model'], wait: '@closed' }, 'Weights stay here');
    s += t.win(560, 536, 230, 94, 'Your code', 'code', { on: 4, now: ['4@code'], wait: '@code' }) + t.ar('M800,584 C930,584 992,560 992,494', [992, 482], { on: 4, wait: '@reaches' }, NAVY, { a: -90 }) + t.tag('Network', 1086, 580, { on: 4, now: ['4@network'], wait: '@network' });
    s += t.tag('Whose model is it?', 646, 126, { on: 1, now: ['1@whose'], wait: '@whose' }) + t.tag('The bot of Kate', X, 588, { on: 5, now: ['5@bot', '5@computer'], wait: '@kate' });
    return { s: s };
  };

  // step 11: the page of the model, and three licenses
  S[11] = function () {
    var s = '', X = 96, W = 500, Z = 626, V = 558, R = [['Qwen, Gemma 4, gpt-oss', 'Apache 2.0: change it, sell it,', 'keep the notices', 5, '@change', '5@sell'], ['DeepSeek V4', 'MIT: the same freedom', '', 5, '@notices', ''], ['Llama 4', 'Its own: above 700 million users', 'a month, a separate license', 7, '@one', '7@separate']];
    s += w.win(X, 106, W, 330, 'Hugging Face', 'huggingface', { on: 0, now: ['1@page', '2@hugging'] }) + w.txt(X + 26, 206, 'Qwen/Qwen3.5-9B', { on: 0 }, B) + t.note(X + W - 26, 206, 'one of many models', { on: 2, wait: '@share' }, 'end');
    [['Size', '9 billion weights', '@size'], ['Files', 'the weights, to download', '@files'], ['License', 'apache-2.0', '@license']].forEach(function (q, i) { var y = 262 + i * 60; s += t.txt(X + 26, y + 8, q[0], { on: 0, off: 3 }, { c: 'k' }) + part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 26) + '" width="' + (W - 24) + '" height="50" rx="8"/>' + text(X + 26, y + 8, q[0], { c: 'k' }) + text(X + 130, y + 8, q[1], B), KP({ on: 3, now: i === 2 ? ['3@license', '4@license', '5@one'] : ['3' + q[2]], wait: q[2] })); });
    s += t.sheet(Z, 106, V, 400, { on: 4, now: [], wait: '@license' }) + t.txt(Z + 26, 146, 'What the license allows', { on: 4, wait: '@license' }, B);
    R.forEach(function (q, i) { var y = 180 + i * 108; s += part('<path d="M' + (Z + 24) + ',' + (y - 14) + ' H' + (Z + V - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 4, wait: '@license' })) + part('<rect class="hl' + (i === 2 ? ' hbad' : '') + '" x="' + (Z + 12) + '" y="' + (y - 8) + '" width="' + (V - 24) + '" height="98" rx="9"/>' + (i === 2 ? k.xmark(Z + 36, y + 14) : k.tick(Z + 36, y + 14)) + text(Z + 62, y + 22, q[0], B) + text(Z + 62, y + 52, q[1]) + (q[2] ? text(Z + 62, y + 80, q[2]) : ''), KP({ on: q[3], now: q[5] ? [q[5]] : [], wait: q[4] })); });
    s += t.ltag('A download is not a permission', X, 490, { on: 4, now: ['4@may'], wait: '@may' }) + t.ltag('Others add limits', Z, 556, { on: 6, now: ['6@limits'], wait: '@limits' }) + t.ltag('Read the license first', X, 556, { on: 8, now: ['8@license'], wait: '@read' });
    return { s: s };
  };

  // step 12: the same test, a smaller model
  S[12] = function () {
    var s = '', X = 96, W = 1088, c = [[X + 28, 'Model'], [620, 'Memory for the weights'], [1010, 'Right labels']], Y = 372;
    k.dir = 'ticket-bot';
    s += w.term(X, 106, W, 216, 'Terminal of Kate', { on: 0, now: ['1@tests'] }) + w.cmd(X + 12, 176, W - 24, '$ LLM_MODEL=qwen3.5:4b uv run python ticket_test.py', { on: 1, now: ['1@smaller', '2@name'], wait: '@smaller' }) + w.cmd(X + 12, 214, W - 24, 'better prompt: 28 of 30 right', { on: 4, now: ['4@twenty'], wait: '@twenty' }) + w.cmd(X + 12, 250, W - 24, '<tspan fill="#FFA39A">  autopay -> late_fee  On which day does AutoPay run?</tspan>', { on: 4, now: ['4@mistakes', '5@questions'], wait: '@mistakes' }, 1) + w.cmd(X + 12, 286, W - 24, '<tspan fill="#FFA39A">  autopay -> late_fee  AutoPay is on, but nothing was paid this month.</tspan>', { on: 4, now: ['4@mistakes', '5@questions'], wait: '@mistakes+300' }, 1);
    s += table(X, 346, W, c, [3, 60], { on: 0, now: [] });
    s += band(X, 432, W, 50, [[c[0][0], 'qwen3.5:9b', '', bold], [c[1][0], '7.6 GB'], [c[2][0], '30 of 30', '', t.GOODT.s]], { on: 0, now: ['7@larger', '7@thirty'] });
    s += band(X, 490, W, 50, [[c[0][0], 'qwen3.5:4b', '', bold], [c[1][0], '4.0 GB']], { on: 1, now: ['3@smaller', '3@half'], wait: '@smaller' }) + t.txt(c[2][0], 498, '28 of 30', { on: 4, wait: '@twenty' }, { s: t.BADT.s });
    s += band(X, 548, W, 50, [[c[0][0], 'A closed model', '', bold], [c[1][0], 'none: it runs at the vendor'], [c[2][0], 'your own run']], { on: 8, now: ['8@closed'], wait: '@closed' });
    s += t.ltag('Each model needs its own run', X, 612, { on: 6, now: ['6@each'], wait: '@each' }) + t.note(1184, 620, 'Real runs on our computer', { on: 4, wait: '@twenty' }, 'end');
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, W = 1088, a = X + 26, b = 430, c = 810, y = [246, 366, 486], o = function (n, w, h) { return { on: n, now: [n + (h || w)], wait: w }; };
    s += t.sheet(X, 112, W, 440, { on: 0, now: [] }) + t.txt(a, 158, 'Question', { on: 0 }, B) + k.icon('data', 0, 0).replace(/.*/, '') + t.txt(b, 158, 'Open model, your machine', { on: 0 }, B) + t.txt(c, 158, 'Closed model at the vendor', { on: 0 }, B) + t.line('M' + X + ',182 H' + (X + W) + ' M' + (b - 26) + ',112 V552 M' + (c - 26) + ',112 V552', { on: 0 }, '#E3E0D9') + t.line('M' + X + ',306 H' + (X + W) + ' M' + X + ',426 H' + (X + W), { on: 0 }, '#EFEDE8');
    var cell = function (x, y, w, l, o, f) { return part('<rect class="hl" x="' + (x - 14) + '" y="' + (y - 44) + '" width="' + w + '" height="88" rx="10"/>' + l.map(function (q, i) { return text(x, y + 8 + (l.length > 1 ? i * 32 - 16 : 0), q, f); }).join(''), KP(o)); };
    s += cell(a, y[0], 280, ['Where does', 'the data go?'], o(1, '@data')) + cell(b, y[0], 352, ['Customer messages', 'stay here'], o(2, '@message', '@never')) + cell(c, y[0], 380, ['The vendor reads', 'the message'], o(3, '@reads'));
    s += cell(a, y[1], 280, ['How does', 'the cost grow?'], o(4, '@cost')) + cell(b, y[1], 352, ['Hardware first, then', 'each token is cheap'], o(5, '@hardware')) + cell(c, y[1], 380, ['A bill for each token'], o(6, '@bills'));
    s += cell(a, y[2], 280, ['Who can take', 'it away?'], { on: 7, wait: '@vendor', now: [] }) + cell(c, y[2], 380, ['The vendor can', 'retire the model'], o(7, '@retire')) + cell(b, y[2], 352, ['You keep your file'], o(7, '@keep'));
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 96, U = 34, y1 = 356, y2 = 476;
    s += t.txt(X, 134, 'What must fit in memory', { on: 0 }, B) + t.card(X, 156, 250, ['The weights'], { on: 0, now: ['2@weights'] }, NAVY) + t.txt(X + 264, 194, '+', { on: 2, wait: '@so' }, B) + t.card(X + 292, 156, 330, ['The working data'], { on: 2, now: ['2@working'], wait: '@working' }, '#B98D5E') + t.tag('Memory: the price', 1068, 186, { on: 1, now: ['1@memory'], wait: '@memory' });
    s += t.txt(X, 282, 'Number of weights', { on: 3, off: '4@eight', wait: '@first' }, B) + t.txt(X, 282, '8 billion weights', { on: 4, wait: '@eight' }, B) + t.txt(X + 220, 282, '× bytes for each weight', { on: 3, wait: '@multiplication' });
    s += t.sheet(X + 230, y1 - 46, 16 * U, 44, { on: 5, wait: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.sheet(X + 230, y2 - 58, 16 * U, 44, { on: 6, wait: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.txt(X + 214, y1 - 15, '2 bytes', { on: 5, wait: 0 }, { a: 'end' }) + part('<rect x="' + (X + 230) + '" y="' + (y1 - 46) + '" width="' + 16 * U + '" height="44" rx="7" fill="#8DA3C4"/>', KP({ on: 5, wait: '@needs' })) + t.txt(X + 230 + 16 * U + 16, y1 - 15, '16 GB', { on: 5, wait: '@sixteen' }, B);
    s += t.txt(X + 214, y2 - 27, '4 bits: half a byte', { on: 6, wait: 0 }, { a: 'end' }) + part('<rect x="' + (X + 230) + '" y="' + (y2 - 58) + '" width="' + 4 * U + '" height="44" rx="7" fill="' + NAVY + '"/>', KP({ on: 6, wait: '@needs' })) + t.txt(X + 230 + 4 * U + 16, y2 - 27, '4 GB', { on: 6, wait: '@only' }, B);
    s += t.tag('Some quality is lost', X + 910, y2 - 36, { on: 7, now: ['7@quality'], wait: '@loses' }) + t.tag('Run your eval on the form that you ship', X + 520, 548, { on: 7, now: ['7@eval'], wait: '@eval' });
    return { s: s };
  };

  S[15] = function () {
    var s = '', X = 96, U = 23, x0 = 300, y = [196, 252, 308], sum = [436, 512], W = 26.8 * U;
    s += t.txt(X, 134, 'Working data of an 8 billion model', { on: 0 }, B) + [['4,096 tokens', .5, '0.5 GB', 2, '@notes'], ['32,768 tokens', 4.3, '4.3 GB', 2, '@grow'], ['131,072 tokens', 17, '17 GB', 3, '@adds']].map(function (q, i) { return t.txt(x0 - 16, y[i] + 8, q[0], { on: 0 }, { a: 'end' }) + part('<rect class="hl" x="' + (x0 - 6) + '" y="' + (y[i] - 23) + '" width="' + (q[1] * U + 12) + '" height="46" rx="9"/><rect x="' + x0 + '" y="' + (y[i] - 17) + '" width="' + q[1] * U + '" height="34" rx="' + Math.min(6, q[1] * 6) + '" fill="#D3B48C"/>', KP({ on: q[3], now: i === 2 ? ['3@seventeen', '4@more'] : [], wait: q[4] })) + t.txt(x0 + q[1] * U + 14, y[i] + 8, q[2], { on: q[3], wait: q[4] }, B); }).join('');
    s += t.tag('More than the model: 4 GB', 1010, 252, { on: 4, now: ['4@model'], wait: '@more' }) + t.note(1184, 134, 'Example shape of the lesson', { on: 0 }, 'end');
    s += t.txt(X, 382, 'Memory for the graphics processor of a Mac with 32 GB', { on: 0 }, B) + part('<rect x="' + x0 + '" y="' + (sum[0] - 30) + '" width="' + W + '" height="' + (sum[1] - sum[0] + 60) + '" rx="8" fill="#EEF0F4"/>', KP({ on: 5, wait: '@seven' })) + t.line('M' + (x0 + W) + ',' + (sum[0] - 38) + ' V' + (sum[1] + 38), { on: 5, wait: '@seven' }, NAVY, 2.6) + t.ltag('About 27 GB', x0 + W + 40, 392, { on: 5, now: ['5@seven'], wait: '@seven' });
    [['Weights in 4 bits', 4, 1], ['Weights in 16 bits', 16, 0]].forEach(function (q, i) { var yy = sum[i], o = { on: 0 }, p = { on: 6, wait: L(6, '@text', i * 250) }; s += t.txt(x0 - 16, yy + 8, q[0], { on: 0 }, { a: 'end' }) + t.rect(x0, yy - 19, q[1] * U, 38, i ? '#8DA3C4' : NAVY, o) + t.rect(x0 + q[1] * U + 2, yy - 19, 17 * U, 38, '#D3B48C', p) + (i ? t.txt(x0 + 33 * U + 16, yy + 8, '33 GB', { on: 7, wait: '@fit' }, t.BADT) : t.txt(x0 + 21 * U + 14, yy + 8, '21 GB', { on: 7, wait: '@fit' }, t.GOODT)); });
    s += t.tag('Weights and text together', x0 + 180, 594, { on: 6, now: ['6@together'], wait: '@together' }) + t.tag('Both must fit', x0 + 480, 594, { on: 7, now: [7], wait: '@both' });
    return { s: s };
  };

  // step 16: a table that fills row by row
  S[16] = function () {
    var s = '', X = 96, W = 1088, X2 = 640, Q = [['The model does not know the rule', 'A clearer prompt', 2, '@rule', '@prompt', '#8DA3C4'], ['It needs a fact that changes', 'RAG', 3, '@fact', '@rag', '#5E9698'], ['A habit is wrong after a better prompt', 'Fine-tuning', 4, '@habit', '@training', RED], ['Data must stay inside the company', 'An open model', 5, '@data', '@open', '#5E9698'], ['A hard job: quality matters most', 'A closed model', 6, '@hard', '@closed', NAVY]];
    s += part(k.paper(X, 106, W, 470, '', NAVY) + text(X + 28, 150, 'What you see', { c: 'k' }) + text(X2 + 70, 150, 'What fits', { c: 'k' }), KP({ on: 1, wait: '@which' }));
    Q.forEach(function (q, i) {
      var y = 206 + i * 80;
      s += part('<path d="M' + (X + 24) + ',' + (y - 40) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 1, wait: '@which' }));
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 30) + '" width="486" height="60" rx="9"/>' + text(X + 28, y + 8, q[0]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + t.ar('M606,' + y + ' H662', [676, y], { on: q[2], wait: q[4] });
      s += part('<rect class="hl" x="' + (X2 + 52) + '" y="' + (y - 30) + '" width="430" height="60" rx="9"/><path d="M' + (X2 + 56) + ',' + (y - 18) + ' v36" stroke="' + q[5] + '" stroke-width="5" stroke-linecap="round"/>' + text(X2 + 74, y + 8, q[1], B), KP({ on: q[2], now: [q[2] + q[4]].concat(i > 2 ? ['7@both'] : []), wait: q[4] }));
    });
    s += t.ltag('Many teams use both kinds', X, 614, { on: 7, now: ['7@both'], wait: '@both' });
    return { s: s };
  };

  // step 17: two columns, each rule with its reason
  S[17] = function () {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 148, c2 = [['Do', '#E3EFE3', [
      ['Write the test before the fix', 'A good guess is not a score', 2, '@write', '@because'],
      ['Change one thing at a time', 'Then you know what helped', 3, '@change', '@know'],
      ['Test the size that you will run', 'A smaller form loses some quality', 4, '@test', '@because']]],
      ['Do not', '#F6E9E3', [
      ['Train facts into a model', 'The old fact can stay in it', 5, '@train', '@because'],
      ['Use a download with no license check', 'It can have limits for a product', 6, '@use', '@read'],
      ['Forget what training costs', 'A new model: train again', 7, '@forget', '@when']]]];
    c2.forEach(function (c, j) {
      var x = X[j];
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 3 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? 5 : 0, wait: 0 }));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? 5 : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 10) + '" width="' + (W - 20) + '" height="' + (H - 20) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 58) : k.tick(x + 35, y + 58)) + text(x + 62, y + 66, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + w.txt(x + 62, y + 102, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return { s: s, dy: 4 };
  };

  // step 18: the order of the fixes, the file with the choice, and the work for the viewer
  S[18] = function () {
    var s = '', X = 96, A = [['Score: 10 or 30 tickets', '@score', 2, '#5E9698'], ['Prompt: a rule, two examples', '@prompt', 2, '#8DA3C4'], ['RAG: for facts', '@rag', 3, '#5E9698'], ['Training: a habit that stays wrong', '@training', 3, RED]], T = [['Write 10 real messages, with the right label', 6, '@write'], ['Run them, and note the score', 7, '@run'], ['Add one clear rule, and run the same 10', 8, '@add']];
    // the order of the fixes is a stair: each block comes at its word
    var v = k.studio, D = k.d3, tr = {}, CO = ['mint', 'sky', 'sand', 'violet'];
    s += v.scene(v.shade('t18s', 560, 44, .15) + A.map(function (q, i) { return v.solid('t18b' + i, '<span style="display:inline-block;width:392px;text-align:left"><b style="display:inline-block;width:32px">' + (i + 1) + '</b>' + q[0] + '</span>', 440, 58, CO[i], { d: 54, fs: 23, r: 13 }); }).join(''), { on: 0 }, 't18', [2600, '30% 30%']);
    A.forEach(function (q, i) { var p = { x: X + 226 + i * 30, y: 136 + i * 66, z: i * 16, rx: -14, ry: -8 }; tr['t18b' + i] = { 0: function () { return [[0, i ? { o: 0 } : p]]; } }; tr['t18b' + i][q[2]] = function () { var a = L(q[2], q[1], 0); return i ? v.slide(p, a, 680, -260) : [[0, p], [a, p, v.IO], [a + 240, Object.assign({}, p, { z: 50 }), v.IO], [a + 560, p]]; }; });
    tr.t18s = { 0: function () { return [[0, { o: 0 }]]; }, 3: function () { var p = { x: X + 300, y: 384, z: -90 }; return [[0, Object.assign({ o: 0 }, p)], [900, Object.assign({ o: 0 }, p)], [1400, p]]; } };
    s += w.ide(720, 106, 464, 256, 'docs/model.md', { on: 4, now: ['4@file', '5@file'], wait: '@writes' }, 'the choice') + [['model:    qwen3.5:9b', '@model'], ['license:  Apache 2.0', '@license'], ['score:    30 of 30', '@score'], ['tried:    qwen3.5:4b, 28 of 30', '@score+500'], ['why:      the most right labels', '5@why']].map(function (q, i) { var z = i === 4; return w.src(732, 186 + i * 36, 440, i + 1, q[0], { on: z ? 5 : 4, now: [z ? '5@why' : '4' + q[1].split('+')[0]], wait: z ? '@why' : q[1] }); }).join('');
    s += part(k.paper(X, 402, 1088, 226, '', NAVY) + text(X + 28, 444, 'Your turn', B) + '<path class="rule" d="M' + (X + 28) + ',462 H1156"/>', KP({ on: 6, wait: 0 }));
    T.forEach(function (q, i) { var Y = 498 + i * 44; s += part('<rect class="hl" x="112" y="' + (Y - 21) + '" width="640" height="42" rx="8"/><circle cx="140" cy="' + Y + '" r="15" fill="' + NAVY + '"/><text x="140" y="' + (Y + 7.4) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(170, Y + 8, q[0]), KP({ on: q[1], now: [q[1] + q[2]], wait: q[2] })); });
    s += t.txt(800, 508, 'First run', { on: 7, wait: '@run' }) + t.rect(930, 484, 130, 34, '#8DA3C4', { on: 7, wait: '@score' }) + t.txt(1074, 508, '? of 10', { on: 7, wait: '@score' }, B) + t.txt(800, 572, 'New rule', { on: 8, wait: '@rule' }) + t.rect(930, 548, 190, 34, '#7FA487', { on: 8, wait: '@run' }).replace('width="190"', 'width="136"') + t.txt(1074, 572, '? of 10', { on: 8, wait: '@run' }, B);
    return { s: s, go: D.play(tr, 8) };
  };
})();

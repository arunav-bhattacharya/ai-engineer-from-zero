/* Steps 11 to 19: open and closed weights, licenses, quality, data and cost, memory, and the order of the fixes. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L;

  // step 11: who holds the weights
  S[11] = function () {
    var s = '', X = 330, N = ['0.12', '-0.48', '0.07', '0.91', '-0.33', '0.25', '0.64', '-0.02', '0.18', '-0.75', '0.39', '0.56'];
    s += t.txt(X, 134, 'Open model', { on: 0 }, { a: 'middle', s: t.bold }) + t.laptop(X, 178, 400, 264, { on: 0, now: ['2@disk'] }) + t.txt(X - 180, 214, 'The weights', { on: 1, wait: '@weights' }, B);
    s += N.map(function (n, i) { return part(k.mono(X - 180 + (i % 4) * 95, 262 + Math.floor(i / 4) * 40, n), KP({ on: 1, wait: L(1, '@weights', 200 + i * 60) })); }).join('') + t.note(X - 180, 424, 'Example numbers', { on: 1, wait: '@numbers' });
    s += t.tag('A file on your own disk', X, 524, { on: 2, now: ['2@file'], wait: '@file' });
    s += t.txt(980, 134, 'Closed model', { on: 0 }, { a: 'middle', s: t.bold }) + t.sheet(800, 156, 384, 312, { on: 0, now: ['3@servers'] }, 'fill:#F6F8FC') + t.txt(824, 194, 'Servers of the vendor', { on: 0 }) + t.net(992, 300, .95, 'n11', { on: 3, now: ['3@model'], wait: '@closed' }, 'Weights stay here');
    s += t.win(560, 536, 230, 94, 'Your code', 'code', { on: 3, now: ['3@code'], wait: '@code' }) + t.ar('M800,584 H992 V494', [992, 482], { on: 3, wait: '@reaches' }, NAVY, { a: -90 }) + t.tag('Network', 1086, 560, { on: 3, now: ['3@network'], wait: '@network' });
    return { s: s };
  };

  // step 12: open weights are not open source
  S[12] = function () {
    var s = '', X = 96, W = 1088, c1 = 800, c2 = 1050, y = [276, 356, 436];
    s += t.msg(X, 112, ['I can download it, so it is open source.'], { on: 0, now: ['1@people'] }, { fill: '#F0EDE6' }) + t.no(X + 480, 136, { on: 2, wait: '@more' });
    s += t.sheet(X, 184, W, 296, { on: 0, now: [] }) + t.txt(X + 26, 222, 'What the release shares', { on: 0 }, B) + t.txt(c1, 222, 'Open weights', { on: 0 }, { a: 'middle', s: t.bold }) + t.txt(c2, 222, 'Open source', { on: 0 }, { a: 'middle', s: t.bold }) + t.line('M' + X + ',240 H' + (X + W), { on: 0 }, '#E3E0D9');
    [['The weights', 1, '@model', '@model'], ['The code', 3, '@code', '@code'], ['Details about the training data', 3, '@detail', '@detail']].forEach(function (q, i) { s += t.row(X, y[i] + 8, W, q[0], '', { on: q[1], now: i ? [q[1] + q[2]] : [], wait: q[2] }) + (i ? part('<path d="M' + (c1 - 12) + ',' + y[i] + ' h24" stroke="#B9C1D0" stroke-width="3" stroke-linecap="round"/>', KP({ on: q[1], wait: L(q[1], q[2], 250) })) : t.ok(c1, y[i], { on: 1, wait: '@download' })) + t.ok(c2, y[i], { on: i ? q[1] : 2, wait: i ? L(q[1], q[2], 250) : '@definition' }); });
    s += t.note(X, 516, 'The Open Source AI Definition of the OSI', { on: 2, wait: '@definition' }) + t.tag('This course says: open weights', c1 - 70, 566, { on: 4, now: ['4@weights'], wait: '@weights' });
    return { s: s };
  };

  // step 13: licenses
  S[13] = function () {
    var s = '', X = 96, W = 1088, a = X + 26, b = 480, c = 720, R = [['gpt-oss, Gemma 4, Qwen 3.6', 'Apache 2.0', 'Change it and sell your', 'product: keep the notices', 2, '@some'], ['DeepSeek V4', 'MIT', 'The same freedom', '', 2, '@sell'], ['Llama 4', 'Its own', 'Above 700 million users a month:', 'a separate license', 4, '@one']];
    s += t.sheet(X, 112, W, 368, { on: 0, now: [] }) + t.txt(a, 150, 'Model', { on: 0 }, B) + t.txt(b, 150, 'License', { on: 0 }, B) + t.txt(c, 150, 'What it says', { on: 0 }, B) + t.line('M' + X + ',168 H' + (X + W), { on: 0 }, '#E3E0D9');
    R.forEach(function (q, i) { var y = 220 + i * 102, o = { on: q[4], now: i === 1 ? ['2@sell'] : i ? ['3@limits', '4@model'] : ['2@licenses'], wait: q[5] }; if (i === 2) o = { on: 3, now: ['3@limits', '4@model'], wait: '@limits' };
      s += part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 42) + '" width="' + (W - 20) + '" height="' + 90 + '" rx="9"/>' + text(a, y + 8, q[0]) + text(b, y + 8, q[1], B), KP(o)); s += t.txt(c, q[3] ? y - 8 : y + 8, q[2], i === 2 ? { on: 4, wait: '@needs' } : { on: 2, wait: i ? '@sell' : '@change' }) + (q[3] ? t.txt(c, y + 24, q[3], i === 2 ? { on: 4, wait: '@separate' } : { on: 2, wait: '@keep' }, i === 2 ? t.BADT : B) : ''); });
    s += t.tag('A download is not a permission', 280, 536, { on: 1, now: ['1@free'], wait: '@free' }) + t.tag('Read the license first', 900, 536, { on: 5, now: ['5@license'], wait: '@read' });
    return { s: s };
  };

  // step 14: four months behind
  S[14] = function () {
    var s = '', X = 270, U = 96, y = [236, 330];
    s += t.txt(96, 134, 'Quality of the best models', { on: 0, now: [] }, B) + t.tag('Which one fits?', 1070, 126, { on: 2, now: ['2@fits'], wait: '@fits' });
    s += t.txt(X - 20, y[0] + 8, 'Closed', { on: 0 }, { a: 'end' }) + t.txt(X - 20, y[1] + 8, 'Open', { on: 0 }, { a: 'end' }) + t.line('M' + X + ',' + y[0] + ' H1150 M' + X + ',' + y[1] + ' H1150', { on: 0 }, '#C3CAD8', 3);
    s += [0, 1].map(function (j) { var c = j ? '#5E9698' : NAVY; return part([1, 3.4, 5].map(function (m) { var x = X + (m + (j ? 4 : 0)) * U - 70; return '<circle cx="' + x + '" cy="' + y[j] + '" r="13" fill="' + c + '"/>'; }).slice(0, j ? 3 : 3).join(''), KP({ on: 4, wait: j ? '@each' : '@best' })); }).join('');
    var x0 = X + U - 70, x1 = x0 + 4 * U; s += t.line('M' + x0 + ',' + (y[0] + 20) + ' V' + (y[1] + 44) + ' M' + x1 + ',' + (y[1] + 18) + ' V' + (y[1] + 44), { on: 5, wait: '@four' }, '#8793AC', 1.8) + t.ar('M' + x0 + ',' + (y[1] + 44) + ' H' + (x1 - 12), [x1, y[1] + 44], { on: 5, wait: '@four' }) + t.tag('About 4 months', (x0 + x1) / 2, y[1] + 84, { on: 5, now: ['5@months'], wait: '@four' }) + t.note(1150, y[1] + 90, 'Epoch AI, on average', { on: 5, wait: '@four' }, 'end');
    s += t.card(96, 500, 330, ['A small and clear job', 'one label for each ticket'], { on: 0, now: ['6@job', '6@labels'] }, '#84749B') + t.ar('M440,547 H484', [498, 547], { on: 6, wait: '@often' }) + t.tag('The gap often does not matter', 700, 547, { on: 6, now: ['6@matter'], wait: '@often' }) + t.tag('Your eval decides', 1060, 547, { on: 7, now: [7], wait: '@eval' });
    return { s: s };
  };

  // step 15: a table with three questions
  S[15] = function () {
    var s = '', X = 96, W = 1088, a = X + 26, b = 430, c = 810, y = [246, 366, 486], o = function (n, w, h) { return { on: n, now: [n + (h || w)], wait: w }; };
    s += t.sheet(X, 112, W, 440, { on: 0, now: [] }) + t.txt(a, 158, 'Question', { on: 0 }, B) + k.icon('data', 0, 0).replace(/.*/, '') + t.txt(b, 158, 'Open model, your machine', { on: 0 }, B) + t.txt(c, 158, 'Closed model at the vendor', { on: 0 }, B) + t.line('M' + X + ',182 H' + (X + W) + ' M' + (b - 26) + ',112 V552 M' + (c - 26) + ',112 V552', { on: 0 }, '#E3E0D9') + t.line('M' + X + ',306 H' + (X + W) + ' M' + X + ',426 H' + (X + W), { on: 0 }, '#EFEDE8');
    var cell = function (x, y, w, l, o, f) { return part('<rect class="hl" x="' + (x - 14) + '" y="' + (y - 44) + '" width="' + w + '" height="88" rx="10"/>' + l.map(function (q, i) { return text(x, y + 8 + (l.length > 1 ? i * 32 - 16 : 0), q, f); }).join(''), KP(o)); };
    s += cell(a, y[0], 280, ['Where does', 'the data go?'], o(1, '@data')) + cell(b, y[0], 352, ['The message of Kate', 'stays here'], o(2, '@message', '@never')) + cell(c, y[0], 380, ['The vendor reads', 'the message'], o(3, '@reads'));
    s += cell(a, y[1], 280, ['How does', 'the cost grow?'], o(4, '@cost')) + cell(b, y[1], 352, ['Hardware first, then', 'each token is cheap'], o(5, '@hardware')) + cell(c, y[1], 380, ['A bill for each token'], o(6, '@bills'));
    s += cell(a, y[2], 280, ['Who can take', 'it away?'], { on: 7, wait: '@vendor', now: [] }) + cell(c, y[2], 380, ['The vendor can', 'retire the model'], o(7, '@retire')) + cell(b, y[2], 352, ['You keep your file'], o(7, '@keep'));
    return { s: s };
  };

  // step 16: both kinds
  S[16] = function () {
    var s = '';
    s += t.sheet(96, 124, 640, 440, { on: 0, now: ['2@inside'] }, 'fill:#F6F8FC;stroke-dasharray:7 7') + t.txt(122, 166, 'Your company', { on: 0 }, B) + t.win(136, 260, 230, 150, 'Your app', 'chat', { on: 0, now: ['1@teams'] }) + part('<path d="M160,340 h130 M160,364 h90" stroke="#C3CAD8" stroke-width="7" stroke-linecap="round"/>', KP({ on: 0 }));
    s += t.net(1010, 250, 1, 'n16a', { on: 1, now: ['1@both', '2@closed'], wait: '@both' }, 'Closed model') + t.ar('M380,300 C520,300 640,236 868,236', [882, 236], { on: 2, wait: '@closed' }) + t.tag('Quality matters most', 1010, 408, { on: 2, now: ['2@quality'], wait: '@quality' });
    s += t.net(590, 430, .8, 'n16b', { on: 1, now: ['1@both', '2@open'], wait: '@both' }, 'Open model') + t.ar('M380,376 C420,376 440,424 476,424', [490, 424], { on: 2, wait: '@open' }, NAVY, { a: 0 }) + t.tag('Data must stay inside', 262, 520, { on: 2, now: ['2@data'], wait: '@data' });
    return { s: s };
  };

  // step 17: eight billion weights
  S[17] = function () {
    var s = '', X = 96, U = 34, y1 = 356, y2 = 476;
    s += t.txt(X, 134, 'What must fit in memory', { on: 0 }, B) + t.card(X, 156, 250, ['The weights'], { on: 0, now: ['2@weights'] }, NAVY) + t.txt(X + 264, 194, '+', { on: 2, wait: '@so' }, B) + t.card(X + 292, 156, 330, ['The working data'], { on: 2, now: ['2@working'], wait: '@working' }, '#B98D5E') + t.tag('Memory: the price', 1068, 186, { on: 1, now: ['1@memory'], wait: '@memory' });
    s += t.txt(X, 282, 'Number of weights', { on: 3, off: '4@eight', wait: '@first' }, B) + t.txt(X, 282, '8 billion weights', { on: 4, wait: '@eight' }, B) + t.txt(X + 220, 282, '× bytes for each weight', { on: 3, wait: '@multiplication' });
    s += t.sheet(X + 230, y1 - 46, 16 * U, 44, { on: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.sheet(X + 230, y2 - 58, 16 * U, 44, { on: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.txt(X + 214, y1 - 15, '2 bytes', { on: 0 }, { a: 'end' }) + part('<rect x="' + (X + 230) + '" y="' + (y1 - 46) + '" width="' + 16 * U + '" height="44" rx="7" fill="#8DA3C4"/>', KP({ on: 5, wait: '@needs' })) + t.txt(X + 230 + 16 * U + 16, y1 - 15, '16 GB', { on: 5, wait: '@sixteen' }, B);
    s += t.txt(X + 214, y2 - 27, '4 bits: half a byte', { on: 0 }, { a: 'end' }) + part('<rect x="' + (X + 230) + '" y="' + (y2 - 58) + '" width="' + 4 * U + '" height="44" rx="7" fill="' + NAVY + '"/>', KP({ on: 6, wait: '@needs' })) + t.txt(X + 230 + 4 * U + 16, y2 - 27, '4 GB', { on: 6, wait: '@only' }, B);
    s += t.tag('Some quality is lost', X + 910, y2 - 36, { on: 7, now: ['7@quality'], wait: '@loses' }) + t.tag('Run your eval on the form that you ship', X + 520, 548, { on: 7, now: ['7@eval'], wait: '@eval' });
    return { s: s };
  };

  // step 18: the working data, and the limit of the Mac
  S[18] = function () {
    var s = '', X = 96, U = 23, x0 = 300, y = [196, 252, 308], sum = [436, 512], W = 26.8 * U;
    s += t.txt(X, 134, 'Working data of an 8 billion model', { on: 0 }, B) + [['4,096 tokens', .5, '0.5 GB', 2, '@notes'], ['32,768 tokens', 4.3, '4.3 GB', 2, '@grow'], ['131,072 tokens', 17, '17 GB', 3, '@adds']].map(function (q, i) { return t.txt(x0 - 16, y[i] + 8, q[0], { on: 0 }, { a: 'end' }) + part('<rect class="hl" x="' + (x0 - 6) + '" y="' + (y[i] - 23) + '" width="' + (q[1] * U + 12) + '" height="46" rx="9"/><rect x="' + x0 + '" y="' + (y[i] - 17) + '" width="' + q[1] * U + '" height="34" rx="' + Math.min(6, q[1] * 6) + '" fill="#D3B48C"/>', KP({ on: q[3], now: i === 2 ? ['3@seventeen', '4@more'] : [], wait: q[4] })) + t.txt(x0 + q[1] * U + 14, y[i] + 8, q[2], { on: q[3], wait: q[4] }, B); }).join('');
    s += t.tag('More than the model: 4 GB', 1010, 252, { on: 4, now: ['4@model'], wait: '@more' }) + t.note(1184, 134, 'Example shape of the lesson', { on: 0 }, 'end');
    s += t.txt(X, 382, 'Memory for the graphics processor of a Mac with 32 GB', { on: 0 }, B) + part('<rect x="' + x0 + '" y="' + (sum[0] - 30) + '" width="' + W + '" height="' + (sum[1] - sum[0] + 60) + '" rx="8" fill="#EEF0F4"/>', KP({ on: 5, wait: '@seven' })) + t.line('M' + (x0 + W) + ',' + (sum[0] - 38) + ' V' + (sum[1] + 38), { on: 5, wait: '@seven' }, NAVY, 2.6) + t.ltag('About 27 GB', x0 + W + 40, 392, { on: 5, now: ['5@seven'], wait: '@seven' });
    [['Weights in 4 bits', 4, 1], ['Weights in 16 bits', 16, 0]].forEach(function (q, i) { var yy = sum[i], o = { on: 0 }, p = { on: 6, wait: L(6, '@text', i * 250) }; s += t.txt(x0 - 16, yy + 8, q[0], { on: 0 }, { a: 'end' }) + t.rect(x0, yy - 19, q[1] * U, 38, i ? '#8DA3C4' : NAVY, o) + t.rect(x0 + q[1] * U + 2, yy - 19, 17 * U, 38, '#D3B48C', p) + (i ? t.txt(x0 + 33 * U + 16, yy + 8, '33 GB', { on: 7, wait: '@fit' }, t.BADT) : t.txt(x0 + 21 * U + 14, yy + 8, '21 GB', { on: 7, wait: '@fit' }, t.GOODT)); });
    s += t.tag('Weights and text together', x0 + 180, 594, { on: 6, now: ['6@together'], wait: '@together' }) + t.tag('Both must fit', x0 + 480, 594, { on: 7, now: [7], wait: '@both' });
    return { s: s };
  };

  // step 19: the order, and the task
  S[19] = function () {
    var s = t.person(KA, 160, 440, 1.7, { on: 0, now: ['1@kate'] }, { pose: 'phone' }, 'Kate'), X = 300, W = 470;
    [['1', 'The prompt, with an eval', '@prompt', 1, '@prompt', NAVY], ['2', 'Facts: a document and RAG', '@facts', 3, '@document', '#5E9698'], ['3', 'Habits: training, as the last step', '@training', 2, '@last', RED]].forEach(function (q, i) { var y = 150 + i * 92; s += t.sheet(X, y - 36, W, 72, { on: 0, now: [q[3] + q[4]] }) + t.num(X + 38, y, q[0], { on: 0 }, q[5]) + t.txt(X + 72, y + 8, q[1], { on: q[3], wait: q[2] }); });
    s += t.card(X, 400, W, ['Before you ship an open model', 'Read its license'], { on: 4, now: ['4@license'], wait: '@read' }, '#84749B') + t.card(X, 520, W, ['Memory', 'Count the weights and the text'], { on: 5, now: ['5@memory'], wait: '@count' }, '#B98D5E');
    s += t.win(820, 112, 364, 350, 'Now you', 'code', { on: 6, now: ['6@page'] }) + [['Write 3 refund tickets', '@three'], ['Run them: note the labels', '@tickets'], ['Add one clear rule', '@add'], ['Compare the labels', '@compare']].map(function (q, i) { return part('<rect class="hl" x="832" y="' + (176 + i * 66) + '" width="340" height="56" rx="9"/><rect x="846" y="' + (192 + i * 66) + '" width="24" height="24" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.8"/>' + text(884, 212 + i * 66, q[0]), KP({ on: 7, now: ['7' + q[1]], wait: q[1] })); }).join('');
    return { s: s };
  };
})();

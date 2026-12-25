/* Steps 10 to 18: the second look, the codebook, the cut, the index that grows, the plan and the task. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SAM = k.CAST.Sam, L = k.L, PQ = '#5E9698';

  // step 10: the website and the search
  S[10] = function () {
    var s = t.txt(96, 134, 'On the website', { on: 0 }, B) + t.txt(700, 134, 'In the search', { on: 0 }, B), y = [228, 388, 544], i;
    s += t.line('M96,308 H1184 M96,468 H1184', { on: 0 }, '#E3E0D9');
    for (i = 0; i < 5; i++) s += t.photo(96 + i * 66, y[0] - 24, 58, i, { on: 0, now: ['2@photos'] });
    s += t.paper(700, y[0] - 62, 330, 124, 'Small codes', NAVY, { on: 2, now: ['2@codes'], wait: '@codes' }) + t.mono(724, y[0] + 40, '1 0 1 0 1 1 0 1', { on: 2, wait: '@codes' }) + t.tag('Memory', 1110, y[0], { on: 2, now: ['2@memory'], wait: '@memory' });
    s += t.sheet(96, y[1] - 56, 316, 112, { on: 3, now: ['3@pages'], wait: '@full' }) + t.photo(110, y[1] - 40, 100, 7, { on: 3, wait: '@full' }) + t.txt(228, y[1] - 8, 'Size, price', { on: 3, wait: '@pages' }) + t.txt(228, y[1] + 26, 'and rooms', { on: 3, wait: '@pages' });
    s += t.paper(700, y[1] - 62, 330, 124, 'Full vectors', PQ, { on: 3, now: ['3@vectors'], wait: '@full#2' }) + t.mono(724, y[1] + 40, '0.4123 -0.2087 ...', { on: 3, wait: '@full#2' }) + t.tag('Disk', 1110, y[1], { on: 3, now: ['3@disk'], wait: '@disk' });
    s += t.person(SAM, 140, y[2] + 46, 1.35, { on: 0, now: ['1@sam', '4@his', '5@sam'] }, {}) + t.txt(228, y[2] + 8, 'The second look of Sam', { on: 4, wait: '@second' }, B) + t.card(700, y[2] - 47, 330, ['Rescore', 'rank the best 30 again'], { on: 4, now: ['4@rescore'], wait: '@rescore' }, '#84749B');
    [y[0], y[1], y[2]].forEach(function (q, j) { s += t.ar('M' + (j < 2 ? 440 : 520) + ',' + q + ' H670', [684, q], { on: 2 + j, wait: ['@are', '@are', '@is'][j] }); });
    s += t.tag('He sees: not clear', 206, y[0] + 58, { on: 5, now: ['5@clear'], wait: '@sees' }) + t.tag('No sign', 1110, y[0] + 50, { on: 5, now: ['5@sign'], wait: '@sign' });
    return { s: s };
  };

  // step 11: product quantization
  S[11] = function () {
    var s = '', X = 96, C = ['#8DA3C4', '#93AB90', '#C48C7D', '#A394B8', '#5E9698', '#D3B48C', '#6E86AB', '#8E9F66'], i;
    s += t.txt(X, 134, 'One bit per number: 96 bytes', { on: 0 }) + t.tag('Product quantization', 1020, 126, { on: 3, now: ['3@product'], wait: '@product' }) + t.tag('More of the meaning?', 1020, 126, { on: 2, off: '3@yes', now: ['2@meaning'], wait: '@more' });
    for (i = 0; i < 8; i++) s += t.strip(X + i * 122, 170, 112, 42, 8, (function (c) { return function (j) { return j % 2 ? c : c + 'BB'; }; })(C[i]), { on: i ? 0 : 0, now: i === 2 ? ['7@piece'] : ['4@pieces'] });
    s += t.txt(X + 8 * 122 + 8, 199, '... 96', { on: 4, wait: '@ninety' }, B) + t.txt(X + 366, 250, 'One vector, cut into pieces of 8 numbers', { on: 4, wait: '@pieces' });
    s += t.paper(X, 304, 470, 284, 'Codebook for piece 3', C[2], { on: 5, now: ['5@list', '6@codebook'] }) + [0, 1, 2, 3].map(function (r) { var y = 404 + r * 48, hot = r === 2; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 28) + '" width="446" height="42" rx="8"/>' + text(X + 30, y, ['0', '1', '2', '...  255'][r], B) + (r < 3 ? [0, 1, 2, 3, 4, 5, 6, 7].map(function (j) { return '<rect x="' + (X + 120 + j * 36) + '" y="' + (y - 22) + '" width="32" height="28" rx="4" fill="' + ['#EBD3CB', '#D9A598', '#C48C7D', '#A06353'][(j * j + j * r + 2 * r) % 4 ] + '"/>'; }).join('') : ''), KP({ on: 5, now: hot ? ['7@similar'] : [], wait: L(5, '@typical', r * 160) })); }).join('');
    s += t.ar('M' + (X + 300) + ',222 V276', [X + 300, 290], { on: 7, off: 99, wait: '@piece' }, C[2], { a: 90 });
    s += t.ar('M580,494 H700', [714, 494], { on: 7, wait: '@number' }, C[2]) + t.card(728, 448, 330, ['Piece 3 is: 2', 'the number of its entry'], { on: 7, now: ['7@number'], wait: '@number' }, C[2]) + t.tag('1 byte', 1120, 494, { on: 8, now: ['8@byte'], wait: '@one#2' }) + t.tag('From your own data', 850, 330, { on: 5, now: ['5@data'], wait: '@data' });
    s += t.card(X, 330, 520, ['One bit for each number', '8 numbers: 8 bits, so 1 byte'], { on: 0, off: 5, now: [1] }, '#8DA3C4') + t.card(X + 552, 330, 520, ['Product quantization', '8 numbers: 1 piece, and also 1 byte'], { on: 3, off: 5, now: ['3@product'], wait: '@product' }, C[2]);
    return { s: s };
  };

  // step 12: four numbers for the recall
  S[12] = function () {
    var s = t.txt(96, 134, 'Recall at the same 96 bytes', { on: 0 }, B), x0 = 396, U = 7, R = [['One bit', 42.2, '42 %', 0, 0, '#B9C5DA'], ['One bit, with a rescore', 88.1, '88 %', 0, 0, '#B9C5DA'], ['Codebook', 55.1, '55 %', 2, '@fifty', '#8DA3C4'], ['Codebook, with a rescore', 96.5, '97 %', 3, '@ninety', NAVY]];
    R.forEach(function (q, i) { var y = 176 + i * 74 + (i > 1 ? 20 : 0); s += t.txt(x0 - 18, y + 27, q[0], { on: 0 }, { a: 'end' }) + t.sheet(x0, y, 100 * U, 40, { on: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.bar(x0, y, q[1] * U, q[5], { on: q[3], now: i > 1 ? [i + '@' + (i === 2 ? 'fifty' : 'ninety')] : [], wait: q[4] }, 40) + t.txt(x0 + 100 * U + 14, y + 28, q[2], { on: q[3], wait: q[4] }, B); });
    s += t.tag('The math is slower', 210, 560, { on: 4, now: ['4@slower'], wait: '@slower' }) + t.tag('It learns from your data', 520, 560, { on: 5, now: ['5@learns'], wait: '@learns' }) + t.tag('More meaning, same space', 870, 560, { on: 5, now: ['5@meaning'], wait: '@more' }) + t.note(96, 626, 'Real run on a synthetic test index', { on: 0 });
    return { s: s };
  };

  // step 13: the first numbers
  S[13] = function () {
    var s = '', X = 96, W = 1050, i, lines = [280, 250, 262, 180];
    s += t.txt(X, 134, 'One vector of 768 numbers', { on: 0 }, B) + t.strip(X, 156, W / 3 - 4, 56, 32, function (j) { return j % 3 ? '#3A4F7E' : '#5B7195'; }, { on: 0, now: ['2@first', '4@keep'] }) + t.strip(X + W / 3, 156, W * 2 / 3, 56, 64, function (j) { return j % 3 ? '#C3D3E8' : '#D5DFEE'; }, { on: 0, now: ['1@numbers'], off: '4@drop' }) + part('<rect x="' + (X + W / 3) + '" y="156" width="' + W * 2 / 3 + '" height="56" rx="8" fill="none" stroke="#B9C1D0" stroke-width="1.8" stroke-dasharray="7 7"/>' + text(X + W * 2 / 3, 192, 'dropped', { a: 'middle', c: 'k' }), KP({ on: 4, wait: L(4, '@drop', 350) }));
    s += t.tag('Most of the meaning', X + 175, 252, { on: 2, now: ['2@meaning'], off: 4, wait: '@most' }) + t.tag('The first 256 numbers', X + 175, 252, { on: 4, now: ['4@two'], wait: '@first' });
    s += t.sheet(X, 316, 420, 282, { on: 0, now: ['3@news'] }) + t.txt(X + 26, 360, 'NEWS', { on: 0 }, { c: 'k' }) + part('<rect class="hl" x="' + (X + 14) + '" y="374" width="392" height="82" rx="8"/>' + text(X + 26, 406, 'Storm closes the harbour', B) + text(X + 26, 440, 'until Friday, says the city', B), KP({ on: 0, now: ['3@facts', '3@line'] })) + part(lines.map(function (w, j) { return '<path d="M' + (X + 26) + ',' + (484 + j * 26) + ' h' + (w + 60) + '" stroke="#D3D8E3" stroke-width="8" stroke-linecap="round"/>'; }).join(''), KP({ on: 0 }));
    s += t.card(600, 340, 420, ['The main facts come first', 'the rest is detail'], { on: 3, now: ['3@first'], wait: '@facts' }, '#84749B') + t.ar('M530,386 H574', [586, 386], { on: 3, wait: '@facts' }) + t.card(600, 480, 420, ['Such a model has a name', 'Matryoshka model'], { on: 4, now: ['4@model'], wait: '@model' }, NAVY);
    return { s: s };
  };

  // step 14: length one, then one byte
  S[14] = function () {
    var s = '', cx = 230, cy = 300, r = 128, X = 500, U = 640 / 3072;
    s += t.txt(96, 134, 'The cut vector', { on: 0 }, B) + part('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="#C3CAD8" stroke-width="1.8" stroke-dasharray="7 7"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#8793AC"/>', KP({ on: 0 }));
    s += t.ar('M' + cx + ',' + cy + ' L' + (cx + 50) + ',' + (cy - 42), [cx + 60, cy - 50], { on: 0, off: '1@length' }, '#8793AC', { a: -40 }) + t.ar('M' + cx + ',' + cy + ' L' + (cx + 87) + ',' + (cy - 73), [cx + 97, cy - 82], { on: 1, wait: '@length' }, NAVY, { a: -40 }) + t.tag('Length 1 again', cx, cy + r + 40, { on: 1, now: ['1@length'], wait: '@length' }) + t.txt(96, cy + r + 104, 'Now the scores are comparable', { on: 1, wait: '@scores' });
    s += t.txt(X, 134, 'Two ways together', { on: 0 }, B) + [['The whole vector: 768 numbers of 4 bytes', 3072, '3,072 bytes', '#8DA3C4', '@combine'], ['The first 256 numbers', 1024, '1,024 bytes', PQ, '@two']].map(function (q, i) { return t.txt(X, 186 + i * 104, q[0], { on: 2, wait: q[4] }) + t.bar(X, 200 + i * 104, q[1] * U, q[3], { on: 2, wait: q[4] }) + t.txt(X + (i ? q[1] * U + 14 : 18), 228 + i * 104, q[2], { on: 2, wait: q[4] }, B); }).join('');
    s += t.txt(X, 394, 'And one byte for each number', { on: 3, wait: '@one' }) + t.bar(X, 408, 256 * U, NAVY, { on: 3, now: ['3@byte'], wait: '@one' }) + t.txt(X + 256 * U + 14, 436, '256 bytes: 12 times smaller', { on: 3, wait: '@twelve' }, B);
    s += t.tag('Only if the model was trained for the cut', X + 230, 540, { on: 4, now: ['4@trained'], wait: '@model' });
    return { s: s };
  };

  // step 15: the index grows
  S[15] = function () {
    var s = '', X = 96, i, rnd = function (a) { var q = Math.sin(a * 91.7) * 4375.5; return q - Math.floor(q); }, y = [206, 306, 406];
    s += t.txt(X, 134, 'Rows', { on: 0 }, B) + t.txt(X + 150, 134, 'Short list', { on: 0 }, B) + t.txt(X + 300, 134, 'Recall', { on: 0 }, B) + t.line('M' + X + ',152 H700', { on: 0 }, '#D3D8E3');
    [['20,000', '30', 88.1, '88 %', 1, '@good', NAVY], ['50,000', '30', 54.9, '55 %', 3, '@falls', RED], ['50,000', '100', 99.4, '99 %', 6, '@one', GREEN]].forEach(function (q, j) { s += t.txt(X, y[j] + 8, q[0], { on: j === 1 ? 2 : q[4], wait: j === 1 ? '@fifty' : q[5] }) + t.txt(X + 150, y[j] + 8, q[1], { on: j === 1 ? 2 : q[4], wait: j === 1 ? '@changes' : q[5] }) + t.bar(X + 300, y[j] - 20, q[2] * 2.6, q[6], { on: q[4], now: j ? [q[4] + (j === 1 ? '@fifty' : '@ninety')] : ['1@good'], wait: j === 1 ? '@fifty' : j ? '@ninety' : q[5] }, 40) + t.txt(X + 300 + q[2] * 2.6 + 14, y[j] + 8, q[3], { on: q[4], wait: j === 1 ? '@fifty' : j ? '@ninety' : q[5] }, B); });
    s += t.sheet(780, 112, 404, 404, { on: 0, now: [] });
    for (i = 0; i < 95; i++) { var a = rnd(i + 1) * 6.283, d = 178 * Math.sqrt(rnd(i + 200)), more = i > 37; if (d < 16) continue; s += part('<circle cx="' + (982 + d * Math.cos(a)).toFixed(1) + '" cy="' + (314 + d * Math.sin(a)).toFixed(1) + '" r="6.5" fill="' + (more ? '#8DA3C4' : '#5B7195') + '"/>', KP(more ? { on: 2, wait: L(2, '@grows', (i - 37) * 12) } : { on: 0 })); }
    s += part('<circle cx="982" cy="314" r="11" fill="' + RED + '" stroke="#fff" stroke-width="2.4"/>', KP({ on: 0 })) + t.line('M982,240 a74,74 0 1 0 .1,0 Z', { on: 0, off: '6@one' }, NAVY, 2.4) + t.line('M982,178 a136,136 0 1 0 .1,0 Z', { on: 6, wait: '@one' }, GREEN, 2.8);
    s += t.tag('Question, and its short list', 982, 556, { on: 0, now: [] }) + t.tag('More close neighbors', 232, 500, { on: 5, now: ['5@neighbors'], wait: '@close' }) + t.tag('30 are not enough', 510, 500, { on: 5, now: ['5@thirty'], wait: '@thirty' }) + t.tag('Why?', 220, 570, { on: 4, now: [4], off: 6 }) + t.note(X, 632, 'Real runs, one bit with a rescore. The dots are a sketch', { on: 1, wait: '@good' });
    return { s: s };
  };

  // step 16: more flats
  S[16] = function () {
    var s = t.home(0, ['4@sam']) + t.tag('Sam', 392, 624, { on: 0, now: ['4@sam'] }), X = 730, i;
    s += t.win(X, 104, 454, 330, 'Flats: small photos', 'chat', { on: 0, now: ['1@website'] });
    for (i = 0; i < 40; i++) { var old = i < 8; s += t.photo(X + 18 + (i % 8) * 53, 168 + Math.floor(i / 8) * 51, 46, i, old ? { on: 0 } : { on: 1, now: i === 39 ? ['3@best', '4@it'] : ['2@photos'], wait: L(1, '@grows', (i - 8) * 35) }, old ? 0 : 1); }
    s += t.tag('They look nearly the same', X + 170, 470, { on: 2, now: ['2@same'], off: 3, wait: '@same' }) + t.tag('The best flat: number 40', X + 170, 470, { on: 3, now: ['3@forty'], wait: '@forty' });
    s += part('<path d="M' + X + ',528 h136" stroke="#8DA3C4" stroke-width="20" stroke-linecap="butt"/>', KP({ on: 3, wait: '@thirty' })) + part('<path d="M' + X + ',588 h453" stroke="' + GREEN + '" stroke-width="20"/>', KP({ on: 4, wait: '@one' })) + t.txt(X + 150, 536, '30 pages: it is not there', { on: 3, wait: '@thirty' }) + t.line('M' + (X + 181) + ',566 V604', { on: 4, wait: '@finds' }, NAVY, 4) + t.txt(X, 632, '100 pages: he finds it', { on: 4, wait: '@finds' });
    return { s: s };
  };

  // step 17: the plan
  S[17] = function () {
    var s = '', X = 96, U = 760 / 3072;
    s += t.txt(X, 134, 'Memory, for 1 billion tickets', { on: 0 }, B) + t.bar(X, 156, 3072 * U, '#D5DFEE', { on: 0 }, 44) + t.txt(X + 18, 186, 'Full vectors: 3 TB', { on: 0 }) + t.bar(X, 218, 96 * U, NAVY, { on: 1, now: ['1@bits'], wait: '@bits' }, 44) + t.txt(X + 96 * U + 14, 248, 'Bits: 96 GB', { on: 1, wait: '@ninety' }, B) + t.bar(X, 280, 256 * U, PQ, { on: 2, now: ['2@links'], wait: '@links' }, 44) + t.txt(X + 256 * U + 14, 310, 'Links: 256 GB', { on: 2, wait: '@two' }, B);
    s += t.txt(X, 390, 'A cheaper disk', { on: 0 }, B) + t.sheet(X, 412, 3072 * U, 44, { on: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.bar(X, 412, 3072 * U, '#C9DAC7', { on: 3, now: ['3@full'], wait: '@disk' }, 44) + t.txt(X + 18, 442, 'Full vectors: only the rescore reads them', { on: 3, wait: '@rescore' });
    s += t.card(900, 156, 284, ['A few million vectors?', 'Keep them as they are', 'They fit in memory'], { on: 4, now: ['4@million', '5@fit'], wait: '@million' }, '#84749B');
    s += t.tag('Measure on your own vectors', X + 175, 540, { on: 6, now: ['6@measure'], wait: '@measure' }) + t.tag('Measure again when they grow', X + 560, 540, { on: 6, now: ['6@again'], wait: '@again' });
    return { s: s };
  };

  // step 18: the order and the task
  S[18] = function () {
    var s = t.person(SAM, 156, 440, 1.7, { on: 0, now: [] }, {}, 'Sam'), X = 300, W = 470;
    s += t.card(X, 112, W, ['How small?', 'As small as your recall allows'], { on: 0, now: ['1@small', '2@recall'] }, '#84749B');
    [['1', 'One byte for each number: 4 times', '@one', 3, '@byte', '#8DA3C4'], ['2', 'Tiny codes, and always a rescore', '@tiny', 4, '@tiny', NAVY], ['3', 'It grows: take more candidates', '@grows', 5, '@candidates', PQ]].forEach(function (q, i) { var y = 278 + i * 92; s += t.sheet(X, y - 36, W, 72, { on: 0, now: [q[3] + q[4]] }) + t.num(X + 38, y, q[0], { on: 0 }, q[5]) + t.txt(X + 72, y + 8, q[1], { on: q[3], wait: q[2] }); });
    s += t.win(820, 112, 364, 300, 'Now you', 'code', { on: 7, now: ['7@task'] }) + [['Shrink the index', '@shrink'], ['Let it grow: 50,000 rows', '@grow'], ['Bring the recall back', '@bring']].map(function (q, i) { return part('<rect class="hl" x="832" y="' + (180 + i * 72) + '" width="340" height="56" rx="9"/><rect x="846" y="' + (196 + i * 72) + '" width="24" height="24" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.8"/>' + text(884, 216 + i * 72, q[0]), KP({ on: 8, now: ['8' + q[1]], wait: q[1] })); }).join('') + t.note(820, 446, 'Synthetic index: yours will differ', { on: 6, wait: '@artificial' });
    return { s: s };
  };
})();

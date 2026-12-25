/* Steps 1 to 9: ten years of tickets, the photos of flats, the size of the index, one byte, one bit and the rescore. */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, SAM = k.CAST.Sam, L = k.L, PQ = '#5E9698';
  var MAN = { top: '#A394B8', topD: '#84749B', hair: '#5B4032', cut: 'bob', wears: 'blazer', skin: '#E3B999', skinD: '#C99B7C', pants: '#465069', pantsD: '#394259' };
  var R = t.R = { x: 392, y: 402, f: 1.8, n: 'Study', U: 92, V: 60, o: { tone: 'sage' } };
  // a photo of a house with flats, w wide. (x, y): its left top corner
  var TONE = ['brick', 'teal', 'blue', 'olive', 'plum', 'sage'];
  t.photo = function (x, y, w, i, o, same) { var h = w * .8; return part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - 4) + '" width="' + (w + 8) + '" height="' + (h + 8) + '" rx="8"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#E4ECF5" stroke="#B9C5DA" stroke-width="1.2"/><path d="M' + (x + .6) + ',' + (y + h * .72) + ' h' + (w - 1.2) + ' v' + h * .26 + ' h' + (1.2 - w) + ' Z" fill="#D7E2D2"/>' + draw('HomeHouse', x + w / 2, y + h * .78, w / 190, { flats: same || i % 2, tone: same ? 'blue' : TONE[i % 6] }), KP(o)); };
  // n squares in a row that show a recall: the first a of them are found
  t.ten = function (x, y, n, a, o, z) { return k.cells(x + (z || 34) / 2, y, n, n, function (i) { return i < a ? 'ok' : 'bad'; }, o, z || 34, (z || 34) + 6); };
  // a strip of numbers as small boxes; f(i): its fill
  t.strip = function (x, y, w, h, n, f, o) { var g = w / n, s = ''; for (var i = 0; i < n; i++) s += '<rect x="' + (x + i * g).toFixed(1) + '" y="' + y + '" width="' + (g - (g > 8 ? 2 : .8)).toFixed(1) + '" height="' + h + '" rx="' + (g > 8 ? 2.5 : .5) + '" fill="' + f(i) + '"/>'; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 11) + '" height="' + (h + 12) + '" rx="8"/>' + s, KP(o)); };
  t.bar = function (x, y, w, c, o, h) { h = h || 38; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="9"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(6, w / 2) + '" fill="' + c + '"/>', KP(o)); };

  // step 1: the wish and the size
  S[1] = function () {
    var s = t.person(SAM, 150, 330, 1.5, { on: 0, now: ['1@sam'] }, {}, 'Sam') + t.win(252, 112, 330, 254, 'Help bot', 'chat', { on: 0, now: ['1@bot'] }) + t.msg(0, 184, ['Why did I pay twice?'], { on: 0 }, { right: 566 }) + t.msg(268, 252, ['Let me look for', 'a similar ticket.'], { on: 0 }, {}), i;
    s += t.person(MAN, 720, 330, 1.5, { on: 0, now: ['2@manager'] }, { flip: 1 }, 'Product manager') + t.msg(820, 150, ['Search every ticket', 'of the last ten years.'], { on: 3, now: ['3@ticket'], wait: '@every' }, { fill: '#DCE5F4' });
    for (i = 0; i < 14; i++) s += part(k.page(112 + i * 33, 474 + (i % 2) * 5, .74, '#9FB0CC'), KP({ on: 0 }));
    s += t.ltag('1 billion chunks', 96, 542, { on: 4, now: ['4@billion', '4@chunks'], wait: '@billion' });
    s += t.ar('M566,476 H608', [622, 476], { on: 5, wait: '@index' }) + t.bar(636, 452, 440, '#8DA3C4', { on: 5, now: ['5@index', '5@terabytes'], wait: '@index' }, 48) + t.txt(656, 484, 'Search index in memory', { on: 5, wait: '@index' }, B) + t.txt(1092, 484, '3.3 TB', { on: 5, wait: '@three' }, B);
    s += t.dev('serve', 676, 570, .9, { on: 6, now: ['6@server'], wait: '@server' }) + t.txt(756, 578, 'No normal server has this much', { on: 6, wait: '@server' }) + t.no(728, 532, { on: 6, wait: L(6, '@server', 300) });
    return { s: s };
  };

  // step 2: less detail
  S[2] = function () {
    var s = t.paper(96, 118, 470, 170, 'One vector now', NAVY, { on: 0, now: ['1@vector'] }) + t.mono(120, 222, '0.0312  -0.0874   0.1120', { on: 0 }) + t.mono(120, 260, '-0.0459  0.0021  ...', { on: 0 });
    s += t.ar('M580,204 H700', [714, 204], { on: 1, wait: '@store' }) + t.paper(728, 118, 330, 170, 'With less detail', PQ, { on: 0, now: ['1@detail'] }) + t.mono(752, 222, '0.03 -0.09 0.11', { on: 1, wait: '@less' }) + t.mono(752, 260, '-0.05 0.00 ...', { on: 1, wait: '@less' }) + t.note(96, 320, 'Example numbers', { on: 0 });
    s += t.paper(96, 362, 470, 226, 'What the search finds', '#8793AC', { on: 0, now: ['2@search'] }) + [['1  Paid the wrong bill'], ['2  Paid too late'], ['3  Where is my bill?']].map(function (q, i) { return t.row(96, 466 + i * 46, 470, q[0], '', { on: 2, wait: L(2, '@search', 150 + i * 120) }); }).join('');
    s += t.card(728, 420, 330, ['Paid twice', 'the right ticket'], { on: 2, now: ['2@right'], wait: '@miss' }, RED) + t.no(1058, 420, { on: 2, wait: '@miss' }) + t.tag('How small, before the search is too bad?', 890, 572, { on: 3, now: [3, 4], wait: '@small' });
    return { s: s };
  };

  // step 3: small photos of flats
  t.home = function (o1, n1) { return t.room(R, { on: 0 }) + t.thing(R, 'LapDesk', 10, -4, 0, { on: 0, now: n1 }, { who: SAM }, 42); };
  S[3] = function () {
    var s = t.home(0, ['1@sam', '2@he', '4@he']) + t.tag('Sam', 392, 624, { on: 0, now: ['1@sam', '2@he', '4@he'] }), X = 730, i;
    s += t.win(X, 104, 454, 232, 'Flats: small photos', 'chat', { on: 0, now: ['2@website'] });
    for (i = 0; i < 10; i++) s += t.photo(X + 20 + (i % 5) * 84, 172 + Math.floor(i / 5) * 78, 74, i, { on: i < 5 ? 1 : 2, now: i === 7 ? ['3@photo'] : [], wait: i < 5 ? L(1, '@flat', i * 90) : L(2, '@photo', i * 60) });
    s += t.tag('Too small for a choice', X + 140, 372, { on: 3, now: ['3@choice'], off: 4, wait: '@enough' });
    s += t.paper(X, 358, 454, 222, 'Full page of one flat', PQ, { on: 4, now: ['4@page'], wait: '@opens' }) + t.photo(X + 24, 440, 150, 7, { on: 4, wait: '@page' }) + t.row(X + 180, 474, 264, 'Size', '62 m²', { on: 4, now: ['4@size'], wait: '@size' }) + t.row(X + 180, 526, 264, 'Price', '900 a month', { on: 4, now: ['4@price'], wait: '@price' });
    s += t.tag('Only the best 30', X + 100, 614, { on: 4, now: ['4@thirty'], wait: '@thirty' }) + t.note(X + 454, 620, 'Example flat', { on: 4, wait: '@page' }, 'end');
    return { s: s };
  };

  // step 4: where the terabytes come from
  S[4] = function () {
    var s = t.card(96, 116, 280, ['One chunk', 'I paid my bill twice ...'], { on: 0, now: ['1@chunk'] }, '#8793AC') + t.ar('M390,162 H458', [472, 162], { on: 1, wait: '@vector' }) + t.strip(486, 138, 560, 48, 28, function (i) { return ['#8DA3C4', '#C3D3E8', '#6E86AB', '#D5DFEE', '#A9BEDC'][(i * 7 + i * i) % 5]; }, { on: 1, now: ['1@vector', '1@numbers'], wait: '@vector' }) + t.txt(1062, 170, '... 768', { on: 2, wait: '@seven' }, B), X = 96, U = 750 / 3070;
    s += t.txt(486, 234, '768 numbers × 4 bytes = 3,072 bytes', { on: 2, wait: '@four' }, B);
    s += t.txt(X, 318, 'For 1 billion vectors', { on: 0 }, B) + t.sheet(X, 340, 3070 * U, 52, { on: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.bar(X, 340, 3070 * U, '#8DA3C4', { on: 3, now: ['3@terabytes'], wait: '@vectors' }, 52) + t.txt(X + 3070 * U + 18, 374, '3.07 TB', { on: 3, wait: '@three' }, B) + t.txt(X + 20, 374, 'The numbers', { on: 3, wait: '@vectors' });
    var P = [[270, 480], [350, 452], [420, 500], [330, 530], [500, 462], [470, 548], [570, 520]], E = [[0, 1], [0, 3], [1, 2], [1, 3], [2, 3], [2, 4], [2, 5], [4, 6], [5, 6]];
    s += part('<path d="' + E.map(function (e) { return 'M' + P[e[0]] + ' L' + P[e[1]]; }).join(' ') + '" stroke="#5E9698" stroke-width="2.2" fill="none"/>', KP({ on: 4, wait: '@links' })) + part(P.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#fff" stroke="' + NAVY + '" stroke-width="2.4"/>'; }).join(''), KP({ on: 0 })) + t.tag('Links', 160, 500, { on: 4, now: ['4@links'], wait: '@links' });
    s += t.bar(660, 474, 256 * U, PQ, { on: 5, now: ['5@links'], wait: '@links' }, 52) + t.txt(660 + 256 * U + 18, 508, '256 GB more', { on: 5, wait: '@two' }, B) + t.note(96, 618, 'The counts of the Faiss guide, with 32 links for each vector', { on: 4, wait: '@links' });
    return { s: s };
  };

  // step 5: four ways and the recall
  S[5] = function () {
    var s = '', X = 96, W = 640, Z = 780, N = [['One byte for each number', '4 times'], ['One bit for each number', '32 times'], ['One byte for a piece of 8', '32 times'], ['Fewer numbers', 'the cut decides']];
    s += t.sheet(X, 112, W, 316, { on: 0, now: ['1@bits'] }) + t.txt(X + 24, 152, 'What it stores', { on: 0 }, B) + t.txt(X + W - 24, 152, 'Smaller', { on: 0 }, { a: 'end', s: t.bold }) + t.line('M' + X + ',172 H' + (X + W), { on: 0 }, '#E3E0D9') + N.map(function (q, i) { return t.row(X, 218 + i * 56, W, q[0], '', { on: 0, now: ['6@saves'] }) + t.txt(X + W - 24, 218 + i * 56, q[1], { on: 3, wait: L(3, '@four', i * 260) }, { a: 'end', s: t.bold }); }).join('');
    s += t.tag('Quantization: fewer bits', X + 150, 482, { on: 2, now: ['2@quantization'], wait: '@quantization' }) + t.note(X, 560, 'Test index: 20,000 vectors', { on: 3, wait: '@test' });
    s += t.paper(Z, 112, 404, 240, 'Recall', PQ, { on: 4, now: ['4@recall'] }) + t.txt(Z + 26, 214, 'The true best 10', { on: 5, wait: '@true' }) + k.cells(Z + 43, 252, 10, 10, function (i) { return i === 7 ? 'bad' : 'ok'; }, { on: 5, wait: '@best', step: 90 }, 30, 35) + t.txt(Z + 26, 318, 'Still found: 9 of 10', { on: 5, wait: '@finds' }, B);
    s += t.note(Z, 384, 'Example', { on: 5, wait: '@best' }) + t.tag('Saves memory', Z + 82, 482, { on: 6, now: ['6@memory'], wait: '@memory' }) + t.tag('Loses something', Z + 302, 482, { on: 6, now: ['6@loses'], wait: '@loses' }) + t.tag('Measure the loss', Z + 200, 552, { on: 7, now: [7], wait: '@measure' });
    return { s: s };
  };

  // step 6: one byte
  S[6] = function () {
    var s = '', X = 150, W = 980, y = 392, i, d = '', v = function (z) { return X + (z + .12) / .24 * W; };
    s += t.person(SAM, 1110, 262, 1.6, { on: 0, now: [] }, { flip: 1 }, 'Sam') + t.strip(96, 128, 280, 68, 4, function () { return '#8DA3C4'; }, { on: 0, now: ['1@gentle'] }) + t.txt(96, 236, 'One number: 4 bytes', { on: 0 }) + t.ar('M394,162 H482', [496, 162], { on: 2, wait: '@one' }) + t.strip(512, 128, 70, 68, 1, function () { return NAVY; }, { on: 2, now: ['2@byte'], wait: '@one' }) + t.txt(512, 236, '1 byte', { on: 2, wait: '@byte' }, B) + t.tag('256 different values', 790, 162, { on: 3, now: ['3@values'], wait: '@two' });
    for (i = 0; i <= 48; i++) d += 'M' + (X + i * W / 48).toFixed(1) + ',' + (y - 13) + ' v26 ';
    s += t.txt(96, 326, 'The third number, in all chunks', { on: 0 }, B) + t.line('M' + X + ',' + y + ' H' + (X + W), { on: 0 }, '#8793AC', 3) + t.tag('-0.12', X, y + 52, { on: 4, now: ['4@smallest'], wait: '@smallest' }) + t.tag('0.12', X + W, y + 52, { on: 4, now: ['4@largest'], wait: '@largest' }) + t.line(d, { on: 4, wait: '@steps' }, '#8DA3C4', 1.6);
    s += part('<circle class="halo" cx="' + v(.031) + '" cy="' + y + '" r="24"/><circle cx="' + v(.031) + '" cy="' + y + '" r="10" fill="' + NAVY + '" stroke="#fff" stroke-width="2.4"/>', { on: 5, now: ['5@step'], wait: '@then' }) + t.txt(v(.031), y - 30, '0.031', { on: 5, wait: '@then' }, { a: 'middle', s: t.bold }) + t.ar('M' + v(.031) + ',' + (y + 28) + ' V' + (y + 90), [v(.031), y + 104], { on: 5, wait: '@store' }, NAVY, { a: 90 }) + t.tag('Store only: step 160', v(.031), y + 132, { on: 5, now: ['5@step'], wait: '@store' });
    s += t.note(96, 626, 'Steps are drawn larger here: the real range has 255 steps', { on: 4, wait: '@steps' });
    return { s: s };
  };

  // step 7: what one byte costs
  S[7] = function () {
    var s = '', X = 96, U = 7.2, y = 470, x0 = 170, W = 380, i;
    s += t.txt(X, 134, 'Test index', { on: 0 }, B) + t.bar(X, 156, 61.4 * U, '#8DA3C4', { on: 0, now: [] }) + t.txt(X + 61.4 * U + 14, 184, '61.4 MB', { on: 0 }, B) + t.sheet(X, 210, 61.4 * U, 38, { on: 0, now: [] }, 'fill:#F1F0EC;stroke:#D9DDE6') + t.bar(X, 210, 15.4 * U, NAVY, { on: 1, now: ['1@smaller'], wait: '@four' }) + t.txt(X + 15.4 * U + 14, 238, '15.4 MB', { on: 1, wait: '@four' }, B);
    s += t.paper(760, 112, 424, 172, 'Close neighbors', '#8793AC', { on: 0, now: ['2@neighbors'] }) + t.row(760, 212, 424, 'Ticket A', '', { on: 0 }) + t.row(760, 258, 424, 'Ticket B', '', { on: 0 }) + t.txt(1150, 212, '1, now 2', { on: 2, wait: '@change' }, { a: 'end', s: t.bold }) + t.txt(1150, 258, '2, now 1', { on: 2, wait: '@change' }, { a: 'end', s: t.bold });
    s += t.txt(X, 346, 'Recall: 92 %', { on: 3, wait: '@recall' }, B) + k.cells(X + 190, 338, 12, 12, function (j) { return j === 8 ? 'bad' : 'ok'; }, { on: 4, wait: '@one', step: 60 }, 34, 40) + t.txt(X + 670, 346, '1 of 12 is gone', { on: 4, wait: '@gone' });
    s += t.line('M' + x0 + ',' + y + ' H' + (x0 + W), { on: 0 }, '#C3CAD8', 5) + t.line('M' + x0 + ',' + y + ' H' + (x0 + W), { on: 5, wait: '@range' }, NAVY, 5) + t.txt(X, y - 46, 'The range, from many vectors', { on: 0 }, B) + t.line('M' + x0 + ',' + (y - 16) + ' v32 M' + (x0 + W) + ',' + (y - 16) + ' v32', { on: 5, wait: '@range' }, NAVY, 3);
    s += part([20, 90, 160, 240, 330].map(function (q) { return '<circle cx="' + (x0 + q) + '" cy="' + y + '" r="8" fill="#fff" stroke="' + NAVY + '" stroke-width="2.4"/>'; }).join(''), KP({ on: 5, wait: '@vectors' }));
    s += part('<circle cx="' + (x0 + W + 90) + '" cy="' + y + '" r="9" fill="' + RED + '"/>', KP({ on: 6, wait: '@outside' })) + t.ar('M' + (x0 + W + 76) + ',' + y + ' H' + (x0 + W + 22), [x0 + W + 9, y], { on: 6, wait: '@cut' }, RED, { a: 180 }) + t.tag('Outside: cut off', 830, y, { on: 6, now: ['6@outside'], wait: '@outside' }) + t.tag('Try one byte first', 210, 572, { on: 7, now: [7], wait: '@first' });
    return { s: s };
  };

  // step 8: one bit
  S[8] = function () {
    var N = ['0.4', '-0.2', '0.1', '-0.7', '0.3', '0.05', '-0.1', '0.6'], s = t.txt(96, 134, 'One vector (8 of its numbers)', { on: 0 }, B), X = 96, U = 1000 / 3072;
    N.forEach(function (n, i) { var x = X + i * 132, up = n[0] !== '-'; s += t.sheet(x, 156, 116, 56, { on: 0, now: [] }) + part('<text class="mono" x="' + (x + 58) + '" y="192" text-anchor="middle">' + n + '</text>', KP({ on: 0 })) + t.ar('M' + (x + 58) + ',222 V252', [x + 58, 266], { on: 2, wait: L(2, '@bit', i * 70) }, NAVY, { a: 90 }) + part('<rect x="' + (x + 30) + '" y="274" width="56" height="50" rx="8" fill="' + (up ? NAVY : '#fff') + '" stroke="' + NAVY + '" stroke-width="1.8"/><text x="' + (x + 58) + '" y="307" text-anchor="middle" style="font-weight:650;fill:' + (up ? '#fff' : NAVY) + '">' + (up ? 1 : 0) + '</text>', KP({ on: 2, wait: L(2, '@bit', 150 + i * 70) })); });
    s += t.tag('1: above zero, 0: not', 226, 368, { on: 3, now: ['3@zero'], wait: '@above' }) + t.note(1152, 134, 'Example numbers', { on: 0 }, 'end');
    s += t.bar(X, 412, 3072 * U, '#8DA3C4', { on: 0, now: ['4@vector'] }) + t.txt(X + 18, 440, '3,072 bytes', { on: 0 }, B) + t.bar(X, 468, 96 * U, NAVY, { on: 4, now: ['4@smaller'], wait: '@thirty' }) + t.txt(X + 96 * U + 14, 496, '96 bytes: 32 times smaller', { on: 4, wait: '@thirty' }, B);
    s += t.txt(X, 582, 'The true best 10', { on: 0 }) + k.cells(X + 230, 574, 10, 10, function () { return 'off'; }, { on: 0 }, 36, 42) + t.tag('How many does it still find?', 900, 574, { on: 6, now: [6], wait: '@many' });
    return { s: s };
  };

  // step 9: the rescore
  S[9] = function () {
    var s = '', X = 96, y = 250, i;
    s += t.txt(X, 134, 'Bits alone', { on: 0 }, B) + k.cells(X + 187, 126, 10, 10, function (j) { return j < 4 ? 'ok' : 'bad'; }, { on: 1, wait: '@only', step: 50 }, 34, 40) + t.txt(X + 590, 134, '42 %', { on: 1, wait: '@forty' }, t.BADT) + t.tag('One bit: large or tiny?', 1060, 126, { on: 2, now: ['2@bit'], off: 4, wait: '@bit' }) + t.tag('A second look', 1090, 126, { on: 3, now: ['3@second'], off: 8, wait: '@second' }).replace('data-off="8"', 'data-off="99"').replace(/^/, '');
    s = s.replace('data-off="4"', 'data-off="3"');
    s += t.paper(X, 220, 250, 190, 'Bits in memory', NAVY, { on: 0, now: ['4@bits'] }) + part([0, 1, 2].map(function (j) { return k.mono(X + 26, 312 + j * 34, ['1 0 1 0 1 1', '1 0 0 0 1 0', '0 1 1 0 0 1'][j]); }).join(''), KP({ on: 0 }));
    s += t.ar('M360,315 H436', [450, 315], { on: 4, wait: '@find' });
    for (i = 0; i < 30; i++) s += part('<rect x="' + (466 + (i % 6) * 36) + '" y="' + (240 + Math.floor(i / 6) * 32) + '" width="30" height="24" rx="4" fill="#C3D3E8" stroke="#8DA3C4" stroke-width="1.2"/>', KP({ on: 4, wait: L(4, '@thirty', i * 20) }));
    s += t.tag('30 candidates', 571, 436, { on: 4, now: ['4@candidates'], wait: '@thirty' }) + t.ar('M690,315 H756', [770, 315], { on: 5, wait: '@reads' }) + t.paper(784, 220, 400, 190, 'Full vectors, ranked again', PQ, { on: 5, now: ['5@full'] }) + part([['0.4123 -0.2087', 1], ['0.3981 -0.1933', 2], ['0.3802 -0.2210', 3]].map(function (q, j) { return k.mono(810, 312 + j * 34, q[0]); }).join(''), KP({ on: 5, wait: '@vectors' })) + [1, 2, 3].map(function (q, j) { return t.txt(1140, 312 + j * 34, String(q), { on: 5, wait: L(5, '@ranks', j * 150) }, B); }).join('');
    s += t.tag('Rescore', 984, 436, { on: 6, now: ['6@rescore'], wait: '@rescore' });
    s += t.txt(X, 528, 'Bits and rescore', { on: 7, wait: '@now' }, B) + k.cells(X + 217, 520, 10, 10, function (j) { return j < 9 ? 'ok' : 'bad'; }, { on: 7, wait: '@recall', step: 50 }, 34, 40) + t.txt(X + 620, 528, '88 %', { on: 7, wait: '@eighty' }, t.GOODT) + t.note(X, 632, 'Real run on a synthetic test index, squares rounded', { on: 1, wait: '@only' });
    s += t.tag('Small codes: find', X + 112, 580, { on: 8, now: ['8@small'], wait: '@small' }) + t.tag('Full vectors: rank', X + 372, 580, { on: 8, now: ['8@full'], wait: '@full' });
    return { s: s };
  };
})();

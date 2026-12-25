/* Steps 1 to 8: the folder, the two programs, the health book, the chunks, the three files, two models. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  var FILES = ['autopay.md', 'cutoff-times.md', 'failed-payments.md', 'late-fees.md', 'payment-methods.md', 'scheduled-payments.md', 'security.md'];
  var file = function (x, y, t, p, w) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 21) + '" width="' + (w || 340) + '" height="42" rx="8"/>' + k.page(x + 18, y, .62) + text(x + 46, y + 8, t), KP(p)); };
  k.h.FILES = FILES; k.h.file = file;
  S[1] = function () {
    var s = h.person('Nina', 160, 480, 1.4, o(0, '1@nina 2@she'), { pose: 'phone' }) + h.win(262, 112, 400, 420, 'Help bot', 'chat', o(0, '1@bot 4@bot')) + part(k.input(278, 470, 368), KP(o(0)));
    s += h.msg(0, 190, ['Can you waive my late fee?'], o('1@can'), { right: 648 }) + h.tag('Cancel it?', 160, 590, o('2@cancel', '.')) + h.msg(276, 270, ['. . .'], o('4@bot'));
    s += h.paper(800, 112, 384, 420, 'Folder with help pages', C.sand, o(0, '3@seven 5@folder'));
    FILES.forEach(function (f, i) { s += file(826, 204 + i * 46, f, o(0, i === 3 ? '3@seven 3@one 5@files' : '3@seven 5@files'), 336); });
    s += part(k.arrow('M674,330 H772', [784, 330], NAVY, { dash: 1 }), KP(o('4@search'))) + h.badge(728, 330, 0, o('4@search')) + h.tag('Only files', 992, 580, o('5@only', '.'));
    s += h.card(262, 566, 520, ['What must you build?'], o('6@what', '6@what 7@question'));
    return { s: s };
  };
  S[2] = function () {
    var s = h.paper(96, 112, 560, 196, 'late-fees.md', C.sand, o(0, '1@page')) + h.skel(122, 188, [430, 300], o(0), 0, 20) + part('<rect x="114" y="224" width="522" height="70" rx="8" fill="#DCE5F4"/>' + text(126, 254, 'You can ask us to waive one late fee') + text(126, 284, 'every 12 months.'), KP(o('2@sentence')));
    s += h.tag('One sentence', 780, 260, o('2@one', '.')) + h.tag('Two programs', 1060, 260, o('3@two', '.'));
    s += h.win(96, 356, 290, 150, 'Ingest', 'code', o('3@two', '3@programs 4@ingest')) + h.txt(122, 450, 'Reads the pages', o('3@programs')) + h.tag('Before any question', 241, 552, o('5@before', '.'));
    s += h.ar('M398,430 H470', [482, 430], o('6@turns')) + h.paper(496, 356, 290, 150, 'Index', C.teal, o('6@index', '.')) + [0, 1].map(function (i) { return part([0, 1, 2, 3, 4, 5].map(function (j) { return '<rect x="' + (524 + j * 40) + '" y="' + (434 + i * 32) + '" width="34" height="24" rx="5" fill="' + (j % 2 ? '#DCE5F4' : '#C6DAD8') + '"/>'; }).join(''), KP(o('6@index'))); }).join('');
    s += h.win(894, 356, 290, 150, 'Search', 'code', o('3@two', '3@programs 7@search')) + h.ar('M882,430 H810', [798, 430], o('7@search'), { a: 180 }) + h.txt(920, 450, 'Reads the index', o('3@programs')) + h.tag('For each question', 1039, 552, o('8@each', '.'));
    s += part('<rect x="894" y="592" width="290" height="46" rx="9" fill="none" stroke="#8793AC" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(1039, 623, 'Part two: the answer', { a: 'middle' }), KP(o('9@answer')));
    return { s: s };
  };
  var list = function (x, y, w, t, rows, p, c) { return h.paper(x, y, w, 90 + rows.length * 46, t, c, p); };
  S[3] = function () {
    var s = h.home('1@nina 2@she 2@read') + h.tag('Nina', 190, 610, o(0, '1@nina')) + h.tag('Health book', 330, 610, o(0, '1@book')) + h.tag('600 pages', 506, 610, o('2@six', '.')), X = 730, W = 454;
    s += h.tag('A cough', X + 66, 132, o('2@cough', '.'));
    s += h.paper(X, 176, W, 212, 'List of words, at the back', C.plum, o('3@list', '.')) + h.row(X, 276, W, 'back pain', 'page 48', o('3@words')) + h.row(X, 322, W, 'cough', 'page 212', o('3@words', '4@cough')) + h.row(X, 368, W, 'fever', 'page 240', o('3@words'));
    s += h.ar('M957,400 V426', [957, 438], o('5@opens'), { a: 90 }) + h.paper(X, 450, W, 118, 'Page 212: Cough', C.teal, o('5@page', '5@page')) + h.skel(X + 28, 532, [380, 300], o('5@page'), 0, 20);
    s += h.ltag('List = index', X, 614, o('6@list', '.')) + h.ltag('Its maker = ingest', X + 190, 614, o('6@ingest', '6@somebody 6@ingest'));
    return { s: s };
  };
  S[4] = function () {
    var s = h.paper(96, 112, 420, 420, 'Folder with help pages', C.sand, o(0, '1@pages 5@folder')), X = 580, W = 604;
    FILES.forEach(function (f, i) { s += file(122, 204 + i * 46, f, o(0, '1@read')); });
    s += h.ltag('Acme BillPay: not a real company', X, 132, o('2@company', '.'));
    s += h.paper(X, 176, W, 250, 'Look for', NAVY, o('3@search', '.'));
    [['Old versions', '@versions'], ['Copies', '@copies'], ['Text that does not belong there', '@text']].forEach(function (q, i) { var y = 278 + i * 50; s += h.txt(X + 26, y, q[0], o('3' + q[1])) + h.b(X + W - 90, y, 'none', o('4@clean'), 'end') + h.badge(X + W - 50, y - 8, 1, o('4@clean')); });
    s += h.ltag('Clean folder', X, 490, o('5@folder', '.')) + h.ar('M758,490 H820', [832, 490], o('5@good')) + h.ltag('Good index', 846, 490, o('5@index', '.')) + h.note(96, 566, 'Result of the check on our computer', o('4@clean'));
    return { s: s };
  };
  var H4 = [['When a late fee applies', 'If at least the minimum due has not posted ...'], ['Fee amount', 'The late fee is $30.'], ['Courtesy waiver', 'You can ask us to waive one late fee ...'], ['Credit reporting', 'We report a payment as late only when ...']];
  S[5] = function () {
    var s = h.paper(96, 112, 420, 452, 'late-fees.md', C.sand, o(0, '2@page')), X = 640, W = 544;
    H4.forEach(function (q, i) { var y = 206 + i * 92; s += part(k.mono(122, y, tok.k('##')) + text(160, y, q[0], B), KP(o(0, ''))) + h.skel(122, y + 24, [330, 240], o(0), 0, 20); if (i) s += part('<path class="wire" pathLength="1" d="M104,' + (y - 34) + ' H508" stroke="' + h.RED + '" stroke-width="2.6" fill="none"/>', Object.assign({}, o('2@cuts'), { cls: 'draw keep', wait: k.when(2, '@cuts') + i * 220 })); });
    s += h.tag('One time', 306, 606, o('1@one', '.'));
    H4.forEach(function (q, i) { var y = 112 + i * 100, p = Object.assign(o('3@chunk', '3@chunk'), { wait: k.when(3, '@chunk') + i * 160 }); s += h.sheet(X, y, W, 84, p) + h.txt(X + 24, y + 66, q[1], Object.assign({}, p, { now: [] })) + h.b(X + 24, y + 34, q[0], Object.assign({}, p, { now: [] , off: '4@title' })) + part('<rect x="' + (X + 14) + '" y="' + (y + 7) + '" width="' + (k.tw('Late fees > ' + q[0]) + 34) + '" height="36" rx="7" fill="#DCE5F4"/>' + text(X + 24, y + 34, 'Late fees &gt; ' + q[0], B), KP(Object.assign(o('4@title'), { wait: k.when(4, '@title') + 150 + i * 120 }))); });
    s += h.ar('M528,310 H612', [624, 310], o('3@chunk')) + h.tag('7 pages', 740, 562, o('3@seven', '.')) + h.ar('M800,562 H852', [864, 562], o('3@twenty')) + h.tag('27 chunks', 950, 562, o('3@twenty', '.')) + h.tag('Title and heading first', 880, 614, o('4@heading', '.'));
    return { s: s };
  };
  S[6] = function () {
    var s = '', i, Y = 358, x = [96, 470, 844], W = 340, c = [C.teal, C.sand, C.plum], F = ['vectors.npy', 'chunks.json', 'meta.json'];
    s += part([2, 1, 0].map(function (j) { return '<rect class="sheet pile" x="' + (96 + j * 10) + '" y="' + (128 + j * 10) + '" width="250" height="100" rx="10"/>'; }).join('') + text(120, 166, 'Late fees >', B) + text(120, 200, 'Courtesy waiver', B), KP(o(0, ''))) + h.tag('27 chunks', 230, 282, o(0, '1@chunk 4@chunks'));
    s += h.ar('M386,180 H494', [506, 180], o('1@model')) + h.net(590, 180, .8, '', o(0, '1@model')) + h.tag('nomic-embed-text', 590, 282, o(0, '1@model')) + h.tag('1 request', 440, 226, o('4@one', '.'));
    s += h.ar('M676,180 H750', [762, 180], o('1@vector')) + h.sheet(776, 144, 408, 70, o('1@vector', '1@vector 2@list 3@numbers')) + h.mono(800, 187, '0.02 -0.05 0.01 0.07 ...', o('1@vector')) + h.tag('768 numbers', 860, 256, o('2@seven', '.')) + h.tag('The meaning', 1052, 256, o('3@meaning', '.')) + h.note(1184, 304, 'Example numbers', o('1@vector'), 'end');
    F.forEach(function (f, j) { s += h.paper(x[j], Y, W, 224, f, c[j], o('5@files', '5@files ' + ['6@vectors', '6@texts', '6@settings'][j])); });
    ['fee', 'waiver', 'report', 'bank'].forEach(function (t, j) { var y = Y + 92 + j * 36, hot = j === 2, n = j + 3, q = o('6@vectors'), q2 = o('6@texts'); s += part((hot ? '' : '') + text(x[0] + 26, y + 8, n, B) + [0, 1, 2, 3, 4, 5].map(function (m) { return '<rect x="' + (x[0] + 60 + m * 42) + '" y="' + (y - 12) + '" width="36" height="24" rx="5" fill="' + ['#DCE5F4', '#C6DAD8', '#E2DAEA'][(m + j) % 3] + '"/>'; }).join(''), KP(q)) + part(text(x[1] + 26, y + 8, n, B) + '<path d="M' + (x[1] + 60) + ',' + y + ' h' + [210, 160, 230, 180][j] + '" stroke="#D3D8E3" stroke-width="8" stroke-linecap="round"/>', KP(q2)); if (hot) [0, 1].forEach(function (m) { s += part('<rect x="' + (x[m] + 14) + '" y="' + (y - 19) + '" width="' + (W - 28) + '" height="38" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP(o(m ? '8@text' : '8@row'))); }); });
    s += h.txt(x[2] + 26, Y + 100, 'model', o('6@settings')) + h.txt(x[2] + 26, Y + 140, 'size', o('6@settings')) + h.txt(x[2] + 26, Y + 180, 'prefixes', o('6@settings'));
    s += h.tag('The same order', 453, 624, o('7@same', '.')) + h.tag('Slow work first', 1014, 624, o('9@slow', '.'));
    return { s: s };
  };
  // a map of meaning: three words in a model
  var map = function (x, t, pts, c, p, q) { return h.paper(x, 262, 350, 290, t, c, p) + pts.map(function (a) { return part('<circle cx="' + (x + a[0]) + '" cy="' + (262 + a[1]) + '" r="9" fill="' + c + '"/>' + text(x + a[0] + 18, 262 + a[1] + 8, a[2]), KP(q)); }).join(''); };
  S[7] = function () {
    var s = h.paper(96, 112, 300, 118, 'meta.json', C.plum, o(0, '1@file 1@settings')) + h.txt(122, 206, 'model, size, prefixes', o(0)) + h.tag('Stops the worst bug', 548, 170, o('1@worst', '.'));
    s += h.person({ top: '#8D8A6B', topD: '#737054', hair: '#3B2E28', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' }, 172, 500, 1.35, o('2@teammate', '.'), {}, 'A teammate');
    s += map(320, 'Model A: saved index', [[70, 110, 'late fee'], [96, 160, 'waiver'], [190, 240, 'AutoPay']], C.teal, o(0, '3@index'), o(0)) + map(780, 'Model B: questions', [[190, 110, 'late fee'], [60, 170, 'AutoPay'], [170, 240, 'waiver']], h.RED, o('2@changes', '2@model 2@questions'), o('3@forgets'));
    s += h.tag('Old', 495, 598, o('3@saved', '.')) + h.tag('New', 955, 598, o('2@changes', '2@changes')) + part(text(725, 420, '≠', { a: 'middle', s: 'font-size:44px;font-weight:650' }), KP(o('4@different'))) + h.note(1184, 634, 'Example maps', o('4@ideas'), 'end');
    return { s: s };
  };
  S[8] = function () {
    var s = '', X = 96, Z = 660, W = 524, vec = function (x, y, n, c, t, p) { return part('<rect x="' + x + '" y="' + y + '" width="' + n + '" height="34" rx="6" fill="' + c + '"/>' + text(x + n + 14, y + 25, t), KP(p)); };
    s += h.tag('Model A made the index, model B reads the question', 420, 134, o(0, '1@guess')) + h.tag('Error?', 830, 134, o('2@error', '.'));
    s += h.paper(X, 180, W, 330, 'Different sizes', C.teal, o(0, '3@different')) + h.txt(X + 26, 278, 'Index', o(0)) + vec(X + 140, 254, 210, '#8DA3C4', '512', o(0)) + h.txt(X + 26, 328, 'Question', o(0)) + vec(X + 140, 304, 315, '#C48C7D', '', o(0)) + part(text(X + 160, 329, '768'), KP(o(0)));
    s += part('<rect x="' + (X + 16) + '" y="372" width="' + (W - 32) + '" height="112" rx="10" fill="#F6E9E4"/>' + k.mono(X + 28, 404, tok.k('ValueError')) + text(X + 28, 438, 'Question vector has 768 dims,') + text(X + 28, 470, 'index has 512. Rebuild the index.'), KP(o('3@sizes')));
    s += h.paper(Z, 180, W, 330, 'Equal sizes', h.RED, o(0, '4@equal')) + h.txt(Z + 26, 278, 'Index', o(0)) + vec(Z + 140, 254, 290, '#8DA3C4', '768', o(0)) + h.txt(Z + 26, 328, 'Question', o(0)) + vec(Z + 140, 304, 290, '#C48C7D', '768', o(0));
    s += h.b(Z + 26, 398, 'No error', o('4@no')) + h.b(Z + 160, 398, 'The scores are noise', o('5@noise')) + part('<rect x="' + (Z + 16) + '" y="420" width="' + (W - 32) + '" height="66" rx="10" fill="#F6E9E4"/>' + text(Z + 30, 461, 'Security &gt; New devices', B), KP(o('6@page')));
    s += h.person('Nina', 880, 604, .8, o('6@nina', '.'), { pose: 'phone' }, 0) + h.ltag('My late fee?', 920, 580, o('6@fee', '.')) + h.tag('It stops: good', X + W / 2, 556, o('3@sizes', '.')) + h.badge(1140, 580, 0, o('6@not'));
    return { s: s };
  };
})();

/* Steps 9 to 16: the old list, the settings file, the search, the minimum, the file, the copy, the two programs. */
(function () {
  var k = KIT, S = k.S, h = k.h, o = h.o, C = h.C, B = h.B, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, tok = k.tok;
  S[9] = function () {
    var s = h.home('1@book 2@nina 3@she'), X = 730, W = 454;
    s += h.tag('Nina', 190, 610, o(0, '2@nina')) + h.tag('Health book', 330, 610, o(0, '1@book', '2@new')) + h.tag('The new edition', 350, 610, o('2@new', '2@new 2@edition'));
    s += h.card(X, 112, W, ['Old edition', 'cough: on page 212'], o(0, '', '2@new'), C.plum) + h.card(X, 112, W, ['New edition', 'cough: now on page 230'], o('2@another', '.', 3), C.teal);
    s += h.paper(X, 112, W, 212, 'List of the old book', C.plum, o('3@list', '3@list 6@list')) + h.row(X, 212, W, 'back pain', 'page 48', o('3@list')) + h.row(X, 258, W, 'cough', 'page 212', o('3@list', '4@page')) + h.row(X, 304, W, 'fever', 'page 240', o('3@list'));
    s += h.ar('M957,336 V368', [957, 380], o('4@sends'), { a: 90 }) + h.paper(X, 392, W, 124, 'New book, page 212: Burns', h.RED, o('5@page', '5@page 5@burns')) + h.skel(X + 28, 478, [380, 300], o('5@page'), 0, 20) + h.badge(X + W - 40, 428, 0, o('5@burns'));
    s += h.ltag('No alarm', X, 566, o('5@alarm', '.')) + h.ltag('Good list: "for edition 2"', X, 622, o('6@name', '.'));
    return { s: s };
  };
  S[10] = function () {
    var X = 400, W = 530, L = function (a, b) { return tok.s('"' + a + '"') + ': ' + b; }, s = h.code(X, 128, W, 'meta.json (shortened)', [[L('embed_provider', tok.s('"ollama"')), '1@settings'], [L('embed_model', tok.s('"nomic-embed-text"')), '1@settings', '1@name 2@name 4@model'], [L('dims', tok.n('768')), '1@settings', '3@size'], [L('query_prefix', tok.s('"search_query: "')), '1@settings'], [L('chunks', tok.n('27')), '1@settings']], o(0, '1@file'), 44, C.plum);
    s += h.win(96, 180, 200, 130, 'Ingest', 'code', o(0, '1@ingest')) + h.txt(122, 280, 'writes', o('1@writes')) + h.ar('M308,250 H376', [388, 250], o('1@writes'));
    s += h.win(984, 180, 200, 130, 'Search', 'code', o(0, '2@search')) + h.txt(1010, 280, 'reads', o('2@reads')) + h.ar('M972,250 H954', [942, 250], o('2@reads'), { a: 180 });
    s += h.card(400, 460, 530, ['Another size? Stop', '"Rebuild the index."'], o('3@stops', '3@checks 3@stops'), h.RED);
    s += h.badge(200, 600, 1, o('4@index')) + h.ltag('Read the model from the index', 230, 600, o('4@index', '.')) + h.badge(700, 600, 0, o('4@never')) + h.ltag('Not from the settings of the moment', 730, 600, o('4@moment', '.'));
    return { s: s };
  };
  S[11] = function () {
    var s = h.person('Nina', 150, 330, 1.15, o(0, '1@nina'), { pose: 'phone' }, 0) + h.msg(190, 150, ['Can you waive', 'my late fee?'], o(0, '1@asks 2@question'), { fill: '#DCE5F4' }), i, v = [.3, .22, .36, .28, .33, .25, .31, .4, .2, .35, .29, .44, .66, .62, .74, .47, .3, .26, .38, .24, .33, .41, .27, .36, .22, .3, .25], b4 = [12, 13, 14, 15];
    s += h.ar('M402,190 H440', [452, 190], o('2@model')) + h.net(530, 190, .62, '', o(0, '2@model')) + h.tag('The same model', 530, 268, o('2@same', '.')) + h.ar('M604,190 H652', [664, 190], o('2@vector')) + h.sheet(678, 156, 250, 68, o('2@vector', '2@vector')) + h.mono(700, 198, '0.04 -0.02 ...', o('2@vector'));
    s += h.b(96, 420, 'A score for each of the 27 rows', o('3@score'));
    for (i = 0; i < 27; i++) { var x = 96 + i * 21, H = v[i] * 190; s += part('<rect x="' + x + '" y="' + (600 - H) + '" width="16" height="' + H + '" rx="3" fill="#B9C5DA"/>', KP(Object.assign(o('3@rows'), { wait: k.when(3, '@rows') + i * 45 }))); if (b4.indexOf(i) >= 0) s += part('<rect x="' + x + '" y="' + (600 - H) + '" width="16" height="' + H + '" rx="3" fill="' + NAVY + '"/>', KP(o('4@best'))); }
    s += part('<path d="M90,' + (600 - 95) + ' H668" stroke="' + h.RED + '" stroke-width="2.2" stroke-dasharray="7 6"/>', KP(o('5@minimum'))) + h.note(96, 632, 'Example scores. The minimum is 0.5.', o('5@minimum'));
    s += h.paper(720, 290, 464, 300, 'The best four', NAVY, o('4@keeps', '4@four')) + [['Courtesy waiver', '0.74', '6@waiver'], ['Fee amount', '0.66'], ['When a late fee applies', '0.62']].map(function (q, i) { return h.row(720, 390 + i * 48, 464, q[0], q[1], Object.assign(o('4@four', q[2]), { wait: k.when(4, '@four') + i * 120 })); }).join('') + h.row(720, 534, 464, 'Credit reporting', '0.47', o('4@four')) + part('<path d="M740,526 H1164" stroke="' + h.RED + '" stroke-width="3" stroke-linecap="round"/>', KP(o('5@drops')));
    s += h.tag('This is the text for Nina', 952, 626, o('6@nina', '.'));
    return { s: s };
  };
  S[12] = function () {
    var L = function (a, b) { return tok.s('"' + a + '"') + ': ' + b; }, s = h.code(96, 112, 560, 'One result', [[L('id', tok.s('"late-fees.md#2"')), 0], [L('text', tok.s('"Late fees &gt; Courtesy ..."')), 0, '1@text'], [L('source', tok.s('"late-fees.md"')), 0, '1@source'], [L('score', '...'), 0, '1@score']], o(0, '1@result'), 42, C.teal);
    s += h.tag('Enough for the written answer', 900, 190, o('2@nothing', '2@answer'));
    var X = 130, U = 1000, px = function (v) { return X + U * v; }, dot = function (v, c, p) { return part('<circle cx="' + px(v) + '" cy="480" r="12" fill="' + c + '" stroke="#fff" stroke-width="2"/>', KP(p)); };
    s += part('<path d="M' + X + ',480 H' + px(1) + '" stroke="#D3D8E3" stroke-width="6" stroke-linecap="round"/>' + text(X, 524, '0', { a: 'middle' }) + text(px(1), 524, '1', { a: 'middle' }), KP(o(0)));
    s += part('<path d="M' + px(.5) + ',436 V508" stroke="' + h.RED + '" stroke-width="3" stroke-dasharray="7 6"/>' + text(px(.5), 536, '0.5', { a: 'middle', s: h.bold }), KP(o('3@zero', '', '6@limit'))) + h.tag('Only a guess', px(.5), 404, o('3@guess', '.', '6@limit'));
    [.38, .42, .46].forEach(function (v, i) { s += dot(v, h.RED, Object.assign(o('5@note'), { wait: k.when(5, '@note') + 500 + i * 160 })); }); [.66, .7, .75, .79].forEach(function (v, i) { s += dot(v, GREEN, Object.assign(o('5@note'), { wait: k.when(5, '@note') + i * 160 })); });
    s += h.tag('No page answers', 420, 590, o('4@not', '.')) + h.tag('A page answers', 860, 590, o('4@answer', '.')) + part('<path d="M' + px(.575) + ',436 V508" stroke="' + NAVY + '" stroke-width="4"/>', KP(o('6@limit'))) + h.tag('The limit', px(.575), 404, o('6@limit', '6@limit 7@minimum')) + h.note(1184, 632, 'Example scores', o('5@score'), 'end');
    return { s: s };
  };
  S[13] = function () {
    var s = h.paper(96, 112, 480, 250, 'vectors.npy', C.teal, o(0, '3@vectors')) + h.txt(122, 212, '27 rows × 768 numbers × 4 bytes', o(0, '3@all')) + h.b(122, 262, 'about 83 KB', o('3@eighty')) + h.b(122, 318, 'One search: a few microseconds', o('4@search'));
    s += h.sheet(720, 112, 464, 250, o(0, '1@database 5@database')) + part('<g transform="translate(830 236) scale(4.6)"><path d="M-8,-6 V6.5 a8,3 0 0 0 16,0 V-6" fill="#EBD3CB" stroke="#A06353" stroke-width=".5"/><ellipse cx="0" cy="-6" rx="8" ry="3" fill="#fff" stroke="#A06353" stroke-width=".5"/></g>', KP(o(0))) + h.b(910, 200, 'Database server', o(0)) + h.b(910, 246, 'No, not now', o('2@no')) + h.txt(910, 292, 'Nothing to speed up', o('5@nothing')) + h.txt(910, 332, 'Later, if the bot grows', o('6@later'));
    s += h.win(96, 440, 300, 120, 'Other programs', 'code', o(0, '8@programs')) + h.txt(122, 534, 'ask for four chunks', o(0, '', 8)) + h.txt(122, 534, 'stay the same', o('8@same')) + h.ar('M408,500 H496', [508, 500], o(0)) + h.win(522, 440, 300, 120, 'retrieve.py', 'code', o(0, '7@file')) + h.txt(548, 534, 'searches the vectors', o(0, '', 7)) + h.txt(548, 534, 'only this file changes', o('7@only')) + h.ar('M834,500 H902', [914, 500], o('7@changes')) + h.sheet(928, 440, 256, 120, o('7@changes')) + h.b(1056, 508, 'File or database', o('7@changes'), 'middle');
    return { s: s };
  };
  S[14] = function () {
    var f = function (x, t, c, p) { return h.paper(x, 128, 400, 210, t, c, p); }, s = f(96, 'late-fees.md', C.sand, o(0, '2@pages 3@page')) + f(784, 'Index', C.teal, o(0, '2@index'));
    s += h.b(122, 236, 'Fee amount', o(0)) + h.txt(122, 280, 'The late fee is $30.', o(0, '', '3@changes')) + h.b(122, 280, 'The late fee is $35.', Object.assign(o('3@changes'), { wait: k.when(3, '@changes') + 400 })) + h.b(810, 236, 'Fee amount', o(0)) + h.txt(810, 280, 'The late fee is $30.', o(0, '3@old', '7@again'));
    s += h.b(810, 280, 'The late fee is $35.', Object.assign(o('7@again'), { wait: k.when(7, '@again') + 400 })) + h.tag('A copy', 640, 190, o('2@copy', '.')) + h.ar('M508,240 H760', [772, 240], o('2@copy')) + h.tag('The old fee', 984, 380, o('3@old', '3@old', '7@again')) + h.note(96, 374, 'Example change', o('3@changes'));
    s += h.win(784, 430, 400, 90, 'Search', 'code', o(0, '3@bot 4@search')) + h.ar('M1140,418 V362', [1140, 350], o('4@search'), { a: -90 }) + part(k.arrow('M772,476 H296 V396', [296, 384], NAVY, { dash: 1, a: -90 }), KP(o('4@reads'))) + h.badge(530, 476, 0, o('4@never'));
    s += h.b(96, 578, '1. Delete the index', o('6@delete')) + h.b(360, 578, '2. Build it again', o('6@build')) + h.sheet(600, 544, 584, 56, o('7@run', '7@run')) + h.mono(622, 580, tok.d('$') + ' uv run python -m rag.ingest', o('7@run')) + h.tag('Cheap', 150, 526, o('5@cheap', '.'));
    return { s: s };
  };
  S[15] = function () {
    var s = '', y1 = 200, y2 = 500;
    s += h.win(96, 112, 220, 80, 'Ingest', 'code', o(0, '1@programs 2@one')) + h.tag('Before the question', 206, 236, o('2@before', '.')) + h.win(96, 452, 220, 80, 'Search', 'code', o(0, '1@programs 3@other')) + h.tag('For each question', 206, 576, o('3@each', '.'));
    s += h.ar('M328,152 H388', [400, 152], o('4@cuts')) + h.card(414, 122, 190, ['27 chunks'], o('4@cuts', '4@cuts'), C.sand) + h.ar('M616,152 H670', [682, 152], o('4@turns')) + h.net(750, 152, .5, '', o('4@turns', '4@vector')) + h.ar('M812,152 H872', [884, 152], o('4@vector'));
    s += h.paper(898, 112, 286, 260, 'Index', C.teal, o('4@vector', '4@vector 5@saves')) + h.txt(924, 214, '27 vectors', o('4@vector')) + h.txt(924, 262, '27 texts', o('5@saves')) + h.b(924, 324, 'name of the model', o('5@name'));
    s += h.ar('M328,492 H388', [400, 492], o('6@search')) + h.net(470, 492, .5, '', o('6@same', '6@model')) + h.tag('The same model', 470, 562, o('6@same', '.')) + part('<path class="wire" pathLength="1" d="M886,324 H470 V424" stroke="' + NAVY + '" stroke-width="2.4" fill="none"/><path class="tip" d="M0,0 L-13,-6.5 L-10,0 L-13,6.5 Z" transform="translate(470 436) rotate(90)" fill="' + NAVY + '"/>', Object.assign({}, o('6@same'), { cls: 'draw keep' }));
    s += h.ar('M532,492 H622', [634, 492], o('6@keeps')) + h.card(648, 462, 200, ['The best four'], o('6@best', '.')) + h.ar('M860,492 H912', [924, 492], o('6@drops')) + h.card(938, 462, 246, ['No weak ones'], o('6@drops', '.'), h.RED);
    s += part(k.arrow('M1040,440 V396', [1040, 384], GREEN, { a: -90 }), Object.assign({}, o('7@edit'), { cls: 'draw keep' })) + h.tag('After an edit: build again', 1040, 576, o('7@build', '.'));
    return { s: s };
  };
  S[16] = function () {
    var P = tok.d('$') + ' uv run python -m rag.', s = h.person('Nina', 160, 440, 1.4, o(0), { pose: 'phone' }) + h.code(270, 112, 914, 'The task', [[P + 'make_docs', 0], [P + 'ingest', 0, '2@build'], [P + 'retrieve ' + tok.s('"Can you waive my late fee?"'), 0], [P + 'retrieve ' + tok.s('"Who won the 1998 World Cup?"'), '2@ask', '2@question']], o(0, '1@task'), 48, NAVY);
    s += h.tag('No page answers this', 1010, 430, o('2@no', '.')) + h.sheet(270, 480, 560, 70, o('2@set', '2@set')) + h.mono(294, 524, 'MIN_SCORE = ' + tok.n('0.5'), o('2@set')) + h.txt(560, 524, 'your own number', o('2@minimum'));
    return { s: s };
  };
})();

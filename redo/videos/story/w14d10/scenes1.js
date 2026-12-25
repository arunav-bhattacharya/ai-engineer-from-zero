/* Steps 1 to 9: the question, what moves, the two kitchens, the recorded replies, one set of files. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', GREY = '#8793AC', X = 96, W = 1088;
  k.CAST.Interviewer = { top: '#3F6B7A', topD: '#305663', hair: '#8C9099', cut: 'short', wears: 'cardigan', glasses: 1, pants: '#4A5265', pantsD: '#3B4254' };
  k.CAST.Owner = { top: '#7C6A8E', topD: '#665676', hair: '#6B4A3A', cut: 'long', pants: '#4A5265', pantsD: '#3B4254' };
  z.C = { b: ['#DCE6F5', '#8DA3C4'], g: ['#E6F0E4', '#5C8A67'], r: ['#F7E6E0', '#C07F6E'], n: ['#F1F3F7', '#B9C1D0'], v: ['#EAE6F1', '#84749B'], x: ['#fff', '#C07F6E', 1] };
  z.card = function (x, y, w, h, s, c, o, mono) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="11"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"' + (c[2] ? ' stroke-dasharray="6 5"' : '') + '/>' + (mono ? k.mono(x + 16, y + h / 2 + 8, s) : text(x + w / 2, y + h / 2 + 8, s, { a: 'middle' })), KP(o)); };
  z.big = function (x, y, s, o, c, f) { return part('<text x="' + x + '" y="' + y + '" style="font-size:' + (f || 44) + 'px;font-weight:700;fill:' + (c || NAVY) + '">' + s + '</text>', KP(o)); };
  var gate = z.gate = function (x, y, w, h, title, sub, o) { return z.gh(x, y, w, h, o) + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><path d="M' + (x + w / 2 - 34) + ',' + (y + 20) + ' v42 M' + (x + w / 2 + 34) + ',' + (y + 20) + ' v42" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/><path d="M' + (x + w / 2 - 28) + ',' + (y + 33) + ' h56 M' + (x + w / 2 - 28) + ',' + (y + 49) + ' h56" stroke="#8DA3C4" stroke-width="4"/>' + text(x + w / 2, y + 98, title, { a: 'middle', s: B.s }) + (sub ? text(x + w / 2, y + 130, sub, { a: 'middle' }) : ''), KP(o)); };
  // the two versions of the helper
  z.py = function (x, y, w, h, o, t) { return z.win(x, y, w, h, t || 'The Python helper', 'code', o); };
  z.kt = function (x, y, w, h, o, t) { return z.win(x, y, w, h, t || 'The Kotlin helper', 'code', o, '#EAE6F1'); };

  S[1] = function () {
    var s = '', Z = 470;
    s += z.person('Zoe', 180, 330, 2.5, { on: 0, now: ['1@zoe'] }) + z.person('Interviewer', 1090, 330, 2.5, { on: 0, now: ['1@interview', '4@interviewer'] }, { flip: 1 });
    s += z.py(310, 124, 640, 212, { on: 0, now: ['1@helper', '3@python'] }) + z.txt(336, 224, 'Answers questions about bills', { on: 2, now: [], wait: '@answers' }) + z.txt(336, 276, 'Prepares payments', { on: 2, wait: '@prepares' }) + z.rtag('written in Python', 926, 268, { on: 3, now: ['3@python'], wait: '@written' }) + z.badge(910, 216, 1, { on: 4, wait: '@likes' });
    s += z.kt(310, 420, 640, 150, { on: 4, now: ['4@team', '4@java'], wait: '@team' }, 'The platform of the team: the JVM') + z.tags(336, 524, [['Java', { on: 4, now: ['4@java'], wait: '@java' }], ['Kotlin', { on: 4, now: ['4@kotlin'], wait: '@kotlin' }]]) + z.ar('M630,340 V402', [630, 414], { on: 5, wait: '@helper' }, NAVY, { a: 90 }) + z.ltag('Can the helper run there?', 648, 378, { on: 5, now: ['5@run'], wait: '@run' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', w = 520, Z = 664, Y = 300;
    s += z.py(X, 112, w, 150, { on: 0, now: ['3@old'] }, 'Old: Python') + z.txt(X + 26, 214, 'pays and refuses', { on: 0 }) + z.kt(Z, 112, w, 150, { on: 1, now: ['1@kotlin', '3@new'], wait: '@write' }, 'New: Kotlin') + z.txt(Z + 26, 214, 'must do exactly the same', { on: 3, wait: 200 }, B);
    s += z.sheet(X, Y, W, 210, { on: 2, now: ['2@money'], wait: '@handles' }) + z.txt(X + 26, Y + 46, 'The helper handles money', { on: 2, wait: '@handles' }, B) + [['A payment that Nina approved', 1, '@pay'], ['A payment that nobody approved', 0, '@refuse']].map(function (q, i) { var y = Y + 110 + i * 56; return z.txt(X + 26, y, q[0], { on: 3, wait: q[2] }) + z.txt(X + 480, y, q[1] ? 'pays' : 'refuses', { on: 3, wait: q[2] }, { s: q[1] ? OK : NO }) + z.txt(X + 800, y, q[1] ? 'pays?' : 'refuses?', { on: 3, wait: '@old' }, B); }).join('') + z.note(X + 480, Y + 46, 'Old', { on: 3, wait: '@pay' }) + z.note(X + 800, Y + 46, 'New', { on: 3, wait: '@old' });
    s += z.ltag('How does she prove it?', X, 572, { on: 4, now: ['4@prove', '5@question'], wait: '@prove' });
    return { s: s };
  };

  S[3] = function () {
    var s = '', Y = 236, bx = 740;
    s += z.kt(X, 112, W, 300, { on: 0, now: ['1@again', '5@service'] }, 'The service: written again in Kotlin');
    s += z.card(X + 26, Y, 130, 56, 'message', z.C.n, { on: 1, now: ['3@message'], wait: '@helper' }) + z.ar('M256,264 H284', [296, 264], { on: 3, wait: '@guard' }) + z.card(300, Y, 150, 56, 'Guard', z.C.b, { on: 3, now: ['3@guard'], wait: '@guard' }) + z.txt(300, 340, 'checks it', { on: 3, wait: '@checks' }) + z.ar('M454,264 H494', [506, 264], { on: 3, wait: '@router' }) + z.card(510, Y, 150, 56, 'Router', z.C.b, { on: 3, now: ['3@router'], wait: '@router' }) + z.txt(510, 340, 'picks a path', { on: 3, wait: '@chooses' });
    s += [['policy answer', 186], ['account answer', 256], ['payment', 326]].map(function (q, i) { var y = q[1] - 8 + 4; return z.ar('M664,264 C700,264 700,' + (y + 26) + ' 726,' + (y + 26), [738, y + 26], { on: 3, wait: L(3, '@where') + i * 150 }) + z.card(742, y, 190, 52, q[0], i === 2 ? z.C.r : z.C.n, { on: 3, now: i === 2 ? ['4@payment'] : [], wait: L(3, '@where') + i * 150 }); }).join('') + z.ar('M936,348 H962', [974, 348], { on: 4, wait: '@person' }) + z.card(978, 322, 180, 52, 'a person: yes?', z.C.g, { on: 4, now: ['4@person', '4@approves'], wait: '@person' });
    s += z.py(X, 456, 520, 150, { on: 6, now: ['6@python', '6@training'], wait: '@training' }, 'Stays in Python') + z.txt(X + 26, 562, 'The training of models', { on: 6, wait: '@models' }) + z.net(760, 530, .5, 'n3', { on: 6, now: ['6@model'], wait: '@calls' }, 0) + z.txt(836, 540, 'The service only calls a model', { on: 6, wait: '@calls' });
    return { s: s };
  };

  S[4] = function () {
    var s = '', w = 520, Z = 664;
    s += z.code(X, 112, w, 'Python', [['if amount &gt; limit:', 1, ['2@compare'], 300], ['    refuse("too much")', 1, ['2@line'], 300]], { on: 0, now: ['3@two'] }, 44) + z.code(Z, 112, w, 'Kotlin', [['require(amount &lt;= limit) {', 1, ['2@compare'], '@versions'], ['    "too much" }', 1, ['2@line'], '@versions']], { on: 0, now: ['3@two'] }, 44) + z.ltag('Two languages, the same work: no proof', X, 316, { on: 3, now: ['3@nothing', '6@no'], wait: '@proves' }) + z.note(Z, 324, 'Example code', { on: 1 });
    s += z.sheet(X, 372, 260, 210, { on: 4, now: ['4@test', '5@inputs', '7@shared'], wait: '@needs' }) + z.txt(X + 26, 418, 'One test', { on: 4, wait: '@test' }, B) + z.txt(X + 26, 466, ['the same inputs', 'for both versions'], { on: 5, wait: '@same' });
    s += [['Python version', 384], ['Kotlin version', 510]].map(function (q, i) { return z.ar('M360,' + 477 + ' C400,477 400,' + (q[1] + 30) + ' 436,' + (q[1] + 30), [448, q[1] + 30], { on: 5, wait: '@both' }) + z.card(452, q[1], 210, 60, q[0], i ? z.C.v : z.C.b, { on: 5, wait: '@both' }) + z.ar('M666,' + (q[1] + 30) + ' C730,' + (q[1] + 30) + ' 740,477 772,477', [784, 477], { on: 5, wait: '@compares' }); }).join('') + z.sheet(788, 372, 396, 210, { on: 5, now: ['5@compares', '7@proof'], wait: '@compares' }) + z.txt(814, 418, 'Compare', { on: 5, wait: '@compares' }, B) + z.txt(814, 466, 'what each one did', { on: 5, wait: '@did' }) + z.badge(832, 528, 1, { on: 7, wait: '@shared' }) + z.txt(860, 536, 'a proof', { on: 7, wait: '@proof' }, { s: OK });
    return { s: s };
  };

  // the two kitchens of the restaurant: R the first one, N the new one
  var R = { x: 292, y: 356, f: 1.16 }, N = { x: 988, y: 356, f: 1.16 };
  var COOK = [{ cap: 1, hair: '#5B4032', cut: 'bun', top: '#93AB90', topD: '#748D72' }, { cap: 1, hair: '#2E2622', cut: 'short', skin: '#A8714C', top: '#8DA3C4', topD: '#6E86AB', flip: 1 }];
  function kit(G, i, o, oc) { var c = z.at(G, -26, 2); return part(draw('TwinKitchen', G.x, G.y, G.f, { t: i ? 'blue' : 'sage', no: i ? 2 : 0 }), KP(o)) + z.person('Cook', c[0], c[1], G.f * 1.08, oc, COOK[i], 0); }

  S[5] = function () {
    var s = '';
    s += kit(R, 0, { on: 0, now: [] }, { on: 0, now: [] }) + z.tag('The first kitchen', 292, 578, { on: 0, now: ['1@restaurant'] });
    s += kit(N, 1, { on: 1, wait: '@second' }, { on: 1, wait: '@second' }) + z.tag('The new kitchen', 988, 578, { on: 1, now: ['1@second', '3@new'], wait: '@second' });
    s += part(draw('CreamSoup', 640, 226, 2.6, { steam: 1 }), KP({ on: 2, now: [], wait: '@meals' })) + z.tag('The same meals', 640, 278, { on: 2, now: ['2@meals'], wait: '@same' });
    s += z.person('Owner', 640, 480, 1.7, { on: 3, now: ['3@owner'], wait: '@owner' }, null, 'The owner');
    return { s: s };
  };

  S[6] = function () {
    var s = '', pl = function (G) { return z.at(G, 6, 34, 34); }, a = [560, 566], b = [720, 566];
    s += kit(R, 0, { on: 0 }, { on: 0, now: ['2@cook', '4@one'] }) + kit(N, 1, { on: 0 }, { on: 0, now: ['2@cook', '4@other'] });
    s += part(draw('RecipeBook', 640, 176, 1.7), KP({ on: 1, off: 3, wait: '@recipe' })) + part(draw('OrderSlip', 640, 258, 1.5), KP({ on: 1, off: 3, wait: '@order' })) + z.tag('One book, one order', 640, 300, { on: 1, off: 3, now: ['1@book', '1@order'], wait: '@book' }) + z.ar('M584,216 H556', [544, 216], { on: 1, off: 3, wait: '@gives' }, NAVY, { a: 180 }) + z.ar('M696,216 H726', [738, 216], { on: 1, off: 3, wait: '@gives' });
    s += z.tag('In a different way', 292, 578, { on: 2, off: 3, now: ['2@different'], wait: '@different' }) + z.tag('In a different way', 988, 578, { on: 2, off: 3, now: ['2@different'], wait: '@different' });
    s += z.person('Owner', 640, 440, 1.7, { on: 3, now: ['3@owner', '5@owner'] }, null, 0) + part(draw('CreamSoup', a[0], a[1], 3.2), KP({ on: 3, now: ['6@plates'], wait: '@two' })) + part(draw('CreamSoup', b[0], b[1], 3.2), KP({ on: 3, now: ['6@plates'], wait: '@plates' })) + z.tag('Compare the plates', 640, 618, { on: 3, now: ['3@plates', '6@plates'], wait: '@side' });
    s += z.msg(100, 536, ['Fresh cream, a slow fire,', 'and a family recipe ...'], { on: 4, now: ['5@words'], wait: '@talks' }, 'you') + z.msg(960, 560, ['Soup.'], { on: 4, now: ['5@words'], wait: '@says' }, 'you') + z.badge(424, 566, 0, { on: 5, wait: '@not' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', RX = 620, V = 564, y = function (i) { return 128 + i * 128; };
    var T = [['The two kitchens', 'the Python and the Kotlin version', 1, '@kitchens', '@python', '1@version'], ['The book and the order', 'the test files', 2, '@book', '@test', '2@files'], ['The plate', 'what the helper did', 3, '@plate', '@what', '3@did']];
    s += part(draw('TwinKitchen', 200, 200, .56, { t: 'sage' }), KP({ on: 0, now: ['1@kitchens'] })) + part(draw('TwinKitchen', 426, 200, .56, { t: 'blue', no: 2 }), KP({ on: 0, now: ['1@kitchens'] })) + part(draw('RecipeBook', 250, 392, 1.5), KP({ on: 2, wait: '@recipe' })) + part(draw('OrderSlip', 380, 392, 1.5), KP({ on: 2, wait: '@order' })) + part(draw('CreamSoup', 312, 502, 3), KP({ on: 3, wait: '@plate' }));
    s += [186, 376, 500].map(function (Y, i) { var q = T[i]; return z.ar('M560,' + Y + ' H604', [616, Y], { on: q[2], wait: q[4] }) + z.tile(RX, Y - 52, V, 104, i === 0 ? 'code' : i === 1 ? 'data' : 'serve', q[0], [q[1]], { on: q[2], now: [q[5]], wait: q[4] }); }).join('');
    s += z.ltag('The owner: taste, an opinion', X, 606, { on: 4, now: ['4@taste', '4@opinion'], wait: '@judges' }) + z.ltag('Zoe: exact names and rows, to the cent', RX, 606, { on: 5, now: ['5@exact', '5@cent'], wait: '@compares' });
    return { s: s };
  };

  S[8] = function () {
    var s = '', i, sq = '', C = 408;
    for (i = 0; i < 23; i++) sq += '<rect x="' + (X + 26 + (i % 8) * 44) + '" y="' + (184 + Math.floor(i / 8) * 44) + '" width="34" height="34" rx="6" fill="#DCE6F5" stroke="#8DA3C4" stroke-width="1.6"/>';
    s += z.sheet(X, 112, C, 214, { on: 0, now: ['2@tasks'] }) + z.txt(X + 26, 158, '23 tasks, and what each checks', { on: 0 }, B) + part(sq, KP({ on: 2, wait: '@twenty' }));
    s += z.paper(X, 366, C, 240, 'Recorded replies', VIO, { on: 3, now: ['3@recorded', '5@recorded', '7@words'], wait: '@file' }) + z.txt(X + 26, 470, 'Answers of a model, from earlier', { on: 4, wait: '@answers' }) + z.msg(X + 26, 506, ['The late fee is $25 ...'], { on: 4, wait: '@earlier' });
    s += [['The Python helper', 136], ['The Kotlin helper', 304]].map(function (q, j) { var y = q[1], f = j ? z.kt : z.py; return z.ar('M508,' + (j ? 420 : 219) + ' C560,' + (j ? 420 : 219) + ' 560,' + (y + 68) + ' 596,' + (y + 68), [608, y + 68], { on: j ? 5 : 1, wait: j ? '@plays' : '@both' }) + f(612, y, 300, 136, { on: j ? 1 : 0, wait: j ? '@both' : 0, now: j ? ['5@kotlin', '7@both'] : ['7@both'] }) + (j ? z.txt(638, y + 98, 'the same test', { on: 1, wait: '@same', off: '5@plays' }) : '') + z.txt(638, y + 98, j ? 'plays them back' : 'the same test', { on: j ? 5 : 1, wait: j ? '@plays' : '@same' }); }).join('');
    s += z.sheet(952, 136, 232, 304, { on: 6, now: ['6@test'], wait: '@needs' }) + z.txt(978, 182, 'The test needs', { on: 6, wait: '@needs' }, B) + ['no model', 'no key', 'no network'].map(function (t, j) { return z.badge(994, 236 + j * 62, 1, { on: 6, wait: ['@model', '@key', '@network'][j] }) + z.txt(1022, 244 + j * 62, t, { on: 6, wait: ['@model', '@key', '@network'][j] }); }).join('');
    s += z.ltag('Both get exactly the same words', 612, 530, { on: 7, now: ['7@exactly', '7@words'], wait: '@exactly' });
    return { s: s };
  };

  S[9] = function () {
    var s = '', w = 330, Z = 550, V = 634;
    var file = function (x, y, a, b, o) { return z.paper(x, y, 250, 116, a, b ? RED : BLUE, o) + z.txt(x + 26, y + 100, b || 'late fee: $25', { on: o.on, wait: o.wait, off: o.off }, b ? { s: NO } : undefined); };
    s += z.sheet(X, 112, W, 224, { on: 0, now: ['2@copy'] }) + z.txt(X + 26, 158, 'With a copy', { on: 0 }, B);
    s += file(X + 200, 186, 'Python: tasks', 0, { on: 0, now: ['1@files'], off: '3@corrects' }) + file(X + 200, 186, 'Python: tasks', 'late fee: $30', { on: 3, now: ['3@corrects'], wait: '@corrects' }) + z.ar('M550,244 H606', [618, 244], { on: 1, wait: '@copy' }) + z.txt(558, 222, 'copy', { on: 1, wait: '@copy' }) + file(622, 186, 'Kotlin: tasks', 0, { on: 1, now: ['3@other'], wait: '@kotlin' }) + z.ltag('forgotten', 898, 224, { on: 3, now: ['3@forgets'], wait: '@forgets' }) + z.txt(898, 288, 'two different tests', { on: 4, now: [], wait: '@different' }, { s: NO });
    s += z.sheet(X, 372, W, 236, { on: 5, now: ['5@original', '6@one'] }) + z.txt(X + 26, 418, 'One set', { on: 5, wait: 300 }, B) + z.paper(494, 398, 300, 184, 'evals/', GREEN, { on: 5, now: ['5@files', '6@files'], wait: '@reads' }) + z.mono(520, 500, 'helper_tasks.jsonl', { on: 5, wait: '@original' }) + z.mono(520, 544, 'recorded/', { on: 5, wait: '@original' });
    s += z.card(170, 462, 210, 60, 'Python version', z.C.b, { on: 5, wait: 500 }) + z.ar('M384,492 H476', [488, 492], { on: 5, wait: 700 }) + z.card(918, 462, 210, 60, 'Kotlin version', z.C.v, { on: 5, now: ['5@kotlin'], wait: '@kotlin' }) + z.ar('M914,492 H812', [800, 492], { on: 5, wait: '@reads' }, NAVY, { a: 180 });
    return { s: s };
  };
})();

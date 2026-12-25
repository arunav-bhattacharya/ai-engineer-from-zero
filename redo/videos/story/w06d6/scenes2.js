/* Steps 9 to 17: the cake of Helen, one change for each cake, the same parts in the bot, keyword and hybrid search, the log, the next step. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw;
  var FR = [{ top: '#B4705A', topD: '#965944', hair: '#3A2C26', cut: 'long', wears: 'dress' }, { top: '#93AB90', topD: '#748D72', hair: '#8C9099', cut: 'crop', wears: 'jumper' }, { top: '#8E78A8', topD: '#745F8E', hair: '#2F2624', cut: 'bun', skin: '#A97C5F', skinD: '#946A50', wears: 'cardigan' }, { top: '#C9A57E', topD: '#A98459', hair: '#5B4032', cut: 'short', wears: 'shirt', beard: 1 }];

  S[9] = function () {
    var s = '', R = { x: 350, y: 378, f: 1.42 }, X = 740, W = 444, a = z.at(R, -72, 10), h = z.at(R, -18, 4), t = z.at(R, 44, -26), c = [t[0], t[1] - 28 * R.f];
    s += part(k.under(R.x, R.y, 104, 66, R.f) + draw('HomeKitchen', R.x, R.y, R.f), KP({ on: 0 })) + part(k.halo(a[0], a[1], 46, 24) + draw('CakeOven', a[0], a[1], R.f), KP({ on: 0, now: ['2@heat'] })) + z.person('Helen', h[0], h[1], R.f, { on: 0, now: ['1@helen', '2@she', '4@she'] }, {}, 0) + part(draw('ShopTable', t[0], t[1], R.f), KP({ on: 0 }));
    s += part(draw('HomeCake', c[0], c[1], R.f), KP({ on: 1, off: '2@wanted', wait: '@apple' })) + part(k.halo(c[0], c[1], 40, 18) + draw('HomeCake', c[0], c[1], R.f, { flat: 1 }), KP({ on: 3, now: ['3@flat'], wait: '@cake' })) + z.tag('Flat and dry', c[0] + 30, 590, { on: 3, now: ['3@flat'], wait: '@flat' });
    s += z.paper(X, 116, W, 254, 'New recipe', RED, { on: 0, now: ['2@better'] }) + [['Flour', 'new', '@flour'], ['Sugar', 'less', '@sugar'], ['Heat', 'more', '@heat']].map(function (q, i) { return z.row(X, 218 + i * 52, W, q[0], q[1], { on: 2, now: ['2' + q[2]], wait: q[2] }) + part(text(X + W / 2 + 10, 218 + i * 52, '?', B), KP({ on: 4, wait: L(4, '@which') + i * 180 })); }).join('');
    s += z.ltag('Three changes on one day', X, 414, { on: 4, now: ['4@three'], wait: '@three' }) + z.paper(X, 464, W, 150, 'Old recipe', GREEN, { on: 0, now: ['5@old', '5@card'] }) + z.txt(X + 26, 566, 'kept for the comparison', { on: 5, wait: '@kept' });
    return { s: s };
  };

  S[10] = function () {
    var s = '', X = 640, W = 544, cx = 330, cy = 470, q = [[-170, -40], [-66, -86], [70, -86], [172, -40]], t = [cx, cy - 30 * 2.1];
    s += [0, 1, 2, 3].map(function (i) { return part(k.halo(cx + q[i][0], cy + q[i][1], 44, 21) + draw('Figure', cx + q[i][0], cy + q[i][1], 1.55, Object.assign({ flip: i > 1 ? 1 : 0 }, FR[i])), KP({ on: 2, now: ['2@friends'], wait: L(2, '@same') + i * 160 })); }).join('');
    s += k.solid(draw('KitchenTable', cx, cy, 2.1), { on: 0 }) + part(k.halo(t[0], t[1], 56, 24) + draw('HomeCake', t[0], t[1], 2), KP({ on: 1, now: ['1@cake'], wait: '@cake' })) + z.tag('The same four friends', cx, 612, { on: 2, now: ['2@friends'], wait: '@friends' });
    s += z.sheet(X, 130, W, 326, { on: 0 }) + z.txt(X + 24, 172, 'One change', { on: 0 }, B) + z.txt(X + 270, 172, 'Points', { on: 0 }, B) + part('<path class="rule" d="M' + X + ',194 H' + (X + W) + '"/>', KP({ on: 0 }));
    var row = function (i, a, p, c, o, op, tag, ot, f) { var y = 244 + i * 84; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 38) + '" width="' + (W - 20) + '" height="60" rx="8"/>' + text(X + 24, y, a), KP(o)) + z.bar(X + 270, y - 24, p * 13, 34, c, String(p), op) + (tag ? z.txt(X + 424, y, tag, ot, { s: f }) : ''); };
    s += row(0, 'none: old recipe', 6, '#A9B5CD', { on: 0 }, { on: 2, wait: '@points' }) + row(1, 'new flour', 8, '#93AB90', { on: 1, now: ['1@flour', '3@points'], wait: '@flour' }, { on: 3, wait: '@points' }, 'stays', { on: 3, wait: '@stayed' }, OK) + row(2, 'less sugar', 5, RED, { on: 4, now: ['4@sugar'], wait: '@sugar' }, { on: 4, wait: '@points' }, 'goes out', { on: 4, wait: '@dropped' }, NO);
    s += z.note(X, 490, 'Example points, 10 is the best', { on: 2, wait: '@points' }) + z.ltag('One change, one effect', X, 540, { on: 5, now: ['5@effect'], wait: '@now' });
    return { s: s };
  };

  S[11] = function () {
    var s = '', x = function (i) { return 96 + i * 278; }, w = 254, Y = 420, i;
    s += part('<rect class="hl" x="' + (x(0) + 34) + '" y="137" width="186" height="216" rx="14"/>' + k.paper(x(0) + 41, 144, 172, 202, '', GREEN) + '<path d="M' + (x(0) + 64) + ',190 h110 M' + (x(0) + 64) + ',218 h126 M' + (x(0) + 64) + ',246 h90 M' + (x(0) + 64) + ',274 h118" stroke="#B9C1D0" stroke-width="5" stroke-linecap="round"/>' + draw('HomeCake', x(0) + 127, 330, 1.1), KP({ on: 0, now: ['2@recipe'] })) + z.tag('Old recipe', x(0) + 127, 384, { on: 0, now: ['2@recipe'] });
    s += [0, 1, 2, 3].map(function (j) { var p = [[-78, -22], [-28, -46], [28, -46], [78, -22]][j]; return part(k.halo(x(1) + 127 + p[0], 346 + p[1], 34, 16) + draw('Figure', x(1) + 127 + p[0], 346 + p[1], 1.5, Object.assign({ flip: j > 1 ? 1 : 0 }, FR[j])), KP({ on: 0, now: ['3@friends'] })); }).join('') + z.tag('Four friends', x(1) + 127, 384, { on: 0, now: ['3@friends'] });
    s += part([6, 8, 5].map(function (p, j) { return '<rect x="' + (x(2) + 50 + j * 56) + '" y="' + (344 - p * 23) + '" width="42" height="' + p * 23 + '" rx="6" fill="' + ['#A9B5CD', '#93AB90', RED][j] + '"/>'; }).join(''), KP({ on: 0 })) + z.tag('Points', x(2) + 127, 384, { on: 0, now: ['4@points'] });
    s += part(k.halo(x(3) + 127, 330, 60, 26) + draw('FlourBag', x(3) + 127, 334, 4.2), KP({ on: 0, now: ['5@change'] })) + z.tag('One change', x(3) + 127, 384, { on: 0, now: ['5@change'] });
    s += [['model', 'The old bot', 'ask_v1.py', 2, '@bot'], ['chat', 'Test questions', 'the same each time', 3, '@questions'], ['data', 'Two numbers', 'hit rate and rank', 4, '@hit'], ['code', 'One feature', 'then measure', 5, '@feature']].map(function (q, j) { return z.ar('M' + (x(j) + 127) + ',412 V444', [x(j) + 127, 456], { on: q[3], wait: q[4] }, NAVY, { a: 90 }) + z.tile(x(j), Y + 46, w, 112, q[0], q[1], [q[2]], { on: q[3], now: [q[3] + q[4]], wait: q[4] }); }).join('');
    s += z.tag('A test can run again and again', 640, 622, { on: 6, now: ['6@hundred'], wait: '@test' });
    return { s: s };
  };

  S[12] = function () {
    var s = '', X = 96, W = 520, Z = 664;
    s += z.person('Helen', 150, 266, 1.15, { on: 0, now: ['4@helen'] }, { pose: 'phone' }) + z.msg(230, 142, ['What is the fee for an <tspan style="font-weight:700">overdue</tspan> bill?'], { on: 4, now: ['4@overdue'], wait: '@asks' }, { fill: '#DCE5F4' }) + z.paper(Z + 100, 112, 420, 150, 'late-fees.md', '#8793AC', { on: 0, now: ['4@pages'] }) + z.txt(Z + 126, 214, 'The <tspan style="font-weight:700">late</tspan> fee is $25.', { on: 0 });
    s += z.win(X, 356, W, 250, 'Keyword search', 'code', { on: 1, now: ['2@keyword'], wait: '@search' }) + z.txt(X + 26, 452, 'Finds the same words', { on: 2, wait: '@same' }) + z.txt(X + 26, 498, 'overdue: on no page', { on: 5, wait: '@nothing' }, { s: NO }) + z.msg(X + 26, 526, ['I do not know.'], { on: 6, now: ['6@know'], wait: '@says' });
    s += z.win(Z, 356, W, 250, 'Hybrid search', 'model', { on: 1, now: ['3@hybrid'], wait: '@complex' }) + z.txt(Z + 26, 452, 'Finds the same words', { on: 3, wait: '@this' }) + z.txt(Z + 26, 498, 'and the same meaning', { on: 3, wait: '@meaning' }, B) + z.ltag('overdue = late', Z + 26, 550, { on: 3, now: ['3@meaning'], wait: '@meaning' });
    s += z.ar('M1050,346 V286', [1050, 274], { on: 6, wait: '@although' }, GREEN, { a: -90 });
    return { s: s };
  };

  S[13] = function () {
    var s = '', X = 96, c = X + 330, g = 78, on = function (b, w) { return { on: b, wait: w }; };
    s += z.txt(X, 146, 'Nine questions, eight with an answer', { on: 0, now: [] }, B) + k.cells(c + 330, 138, 9, 9, function (i) { return i < 8 ? 'blue' : 'off'; }, { on: 1, wait: '@nine', step: 60 }, 34, 42);
    s += z.sheet(X, 190, 1088, 116, { on: 0, now: ['2@keyword'] }) + z.txt(X + 26, 256, 'Keyword search', { on: 0 }, B) + k.cells(c, 248, 8, 8, function () { return 'off'; }, { on: 0, step: 0 }, 52, g) + k.cells(c, 248, 8, 8, function (i) { return i < 5 ? 'ok' : 'bad'; }, { on: 2, wait: '@finds', step: 110 }, 52, g) + z.ltag('5 of 8', c + 8 * g, 248, { on: 2, now: ['2@five'], wait: '@five' });
    s += z.sheet(X, 336, 1088, 116, { on: 0, now: ['3@hybrid'] }) + z.txt(X + 26, 402, 'Hybrid search', { on: 0 }, B) + k.cells(c, 394, 8, 8, function () { return 'off'; }, { on: 0, step: 0 }, 52, g) + k.cells(c, 394, 8, 8, function () { return 'ok'; }, { on: 3, wait: '@finds', step: 110 }, 52, g) + z.ltag('8 of 8', c + 8 * g, 394, { on: 3, now: ['3@all'], wait: '@all' });
    s += z.paper(X, 488, 640, 128, 'A list by hand, in place of a model', '#8793AC', { on: 0, now: ['4@list'] }) + z.mono(X + 26, 588, 'overdue, late      charge, fee', { on: 4, wait: '@words' }) + z.note(1184, 610, 'keyword_vs_hybrid.py, right page in the top 2', { on: 2, wait: '@finds' }, 'end');
    return { s: s };
  };

  S[14] = function () {
    var s = '', X = 96;
    s += z.msg(X, 126, ['Can I <tspan style="font-weight:700">pay</tspan> with crypto?'], { on: 0, now: ['2@crypto'] }, { fill: '#DCE5F4' }) + z.txt(X + 4, 210, 'No page has the answer', { on: 0 });
    s += z.tile(X, 270, 260, 70, 'code', 'Keyword search', [], { on: 0, now: ['2@both'] }) + z.tile(X, 372, 260, 70, 'model', 'Hybrid search', [], { on: 0, now: ['1@hybrid', '2@both'] }) + z.ar('M364,305 H470 V340 H512', [524, 340], { on: 2, wait: '@both' }) + z.ar('M364,407 H470 V372 H512', [524, 372], { on: 2, wait: '@both' });
    s += z.paper(540, 262, 400, 190, 'payment-methods.md', '#8793AC', { on: 0, now: ['2@page'] }) + z.txt(566, 368, '<tspan style="font-weight:700">Pay</tspan> from a US checking', { on: 2, wait: '@wrong' }) + z.txt(566, 402, 'or savings account.', { on: 2, wait: '@wrong' }) + z.ltag('The word pay is there', 676, 226, { on: 2, now: ['2@word'], wait: '@word' }) + z.ltag('Wrong answer', 976, 356, { on: 2, now: ['2@wrong'], wait: '@wrong' });
    s += z.gate(540, 492, 214, 132, 'Minimum score', '', { on: 3, now: ['3@score'], wait: '@minimum' }) + z.txt(786, 556, 'It can stop this answer', { on: 3, wait: '@stop' }, B) + z.badge(1086, 548, 1, { on: 3, wait: '@stop' });
    s += z.ltag('Hybrid wins: other words', X, 540, { on: 4, now: ['4@wins'], wait: '@hybrid' }) + z.ltag('same meaning', X, 594, { on: 4, now: ['4@different'], wait: '@different' });
    return { s: s };
  };

  var LOG = function (x, y, w, rows, o) { return z.paper(x, y, w, 76 + rows.length * 62, 'log.jsonl: one turn', '#8793AC', o) + rows.map(function (q, i) { return part(k.hi(x + 12, y + 98 + i * 62, w - 24) + k.mono(x + 24, y + 106 + i * 62, q[0]), { cls: 'code', on: q[1], now: q[2], wait: q[3] }); }).join(''); };
  S[15] = function () {
    var s = '', X = 96, W = 640, Z = 800;
    s += z.person('Helen', 990, 440, 2.6, { on: 0, off: '5@search', now: ['1@helen'] }, { pose: 'phone' }, 0);
    s += z.tags(X, 132, [['Wrong answer for Helen', { on: 0, now: ['1@wrong'] }], ['Why?', { on: 2, now: ['2@reason'], wait: '@reason' }], ['Read the log', { on: 3, now: ['3@log'], wait: '@read' }]]);
    s += LOG(X, 180, W, [['"question": "and on weekends?"', 4, ['4@line'], '@writes'], ['"search": "Do payments made ..."', 4, ['5@search'], '@writes'], ['"retrieved": ["cutoff-times.md#1"]', 4, ['6@back'], '@writes'], ['"cited": ["cutoff-times.md#1"]', 4, ['6@name'], '@field'], ['"note": "ok"', 4, ['7@gate'], '@field'], ['"seconds": 2.4', 4, ['8@seconds'], '@field']], { on: 0, now: ['3@log'] });
    s += [[1, 'What did the search get?', '5@search'], [2, 'Which chunks came back?', '6@back'], [3, 'Which ones are named?', '6@name'], [4, 'Which gate refused?', '7@gate'], [5, 'How long?', '8@seconds']].map(function (q) { var y = 278 + q[0] * 62, b = +q[2][0]; return z.ar('M744,' + y + ' H782', [794, y], { on: b, wait: q[2].slice(1) }) + z.ltag(q[1], 806, y, { on: b, now: [q[2]], wait: q[2].slice(1) }); }).join('');
    return { s: s };
  };

  S[16] = function () {
    var s = '', X = 96, w = 342, x = function (i) { return X + i * 373; };
    s += z.tile(x(0), 120, w, 130, 'code', '1  The rewrite', ['Same meaning?'], { on: 0, now: ['1@rewrite'] }) + z.tile(x(1), 120, w, 130, 'data', '2  The chunks', ['Is the right one there?'], { on: 0, now: ['2@chunks'] }) + z.tile(x(2), 120, w, 130, 'model', '3  The gate', ['Is the minimum score right?'], { on: 0, now: ['3@score'] });
    s += z.ar('M442,185 H452', [464, 185], { on: 2, wait: '@check' }) + z.ar('M815,185 H825', [837, 185], { on: 3, wait: '@gate' });
    s += z.paper(X, 300, 700, 220, 'The price of a feature', '#5E9698', { on: 0, now: ['4@price'] }) + z.row(X, 404, 700, 'With the extra sorting', 'seconds?', { on: 5, now: ['5@with'], wait: '@extra' }) + z.row(X, 462, 700, 'Without it', 'seconds?', { on: 5, now: ['5@without'], wait: '@without' }) + z.ltag('The same question', X + 740, 404, { on: 5, now: ['5@same'], wait: '@same' }) + z.ltag('Compare the seconds', X + 740, 462, { on: 5, now: ['5@seconds'], wait: '@compare' });
    s += z.ltag('Keep the log', X, 580, { on: 6, now: ['6@log'], wait: '@keep' }) + z.ar('M' + (X + k.tw('Keep the log') + 38) + ',580 H' + (X + k.tw('Keep the log') + 82), [X + k.tw('Keep the log') + 94, 580], { on: 6, wait: '@next' }) + z.ltag('Your next test questions', X + k.tw('Keep the log') + 106, 580, { on: 6, now: ['6@test'], wait: '@next' });
    return { s: s };
  };

  S[17] = function () {
    var s = '', X = 96, W = 380, Z = 560, V = 624;
    s += z.win(X, 112, 440, 160, 'The old bot', 'model', { on: 0, now: ['1@both'] }) + z.win(X, 300, 440, 160, 'The new bot', 'model', { on: 0, now: ['1@new', '1@both'] }) + [204, 392].map(function (q) { return k.cells(X + 40, q + 12, 8, 8, function () { return 'blue'; }, { on: 1, wait: L(1, '@measure'), step: 60 }, 40, 51); }).join('');
    s += z.paper(Z + 40, 112, V - 40, 348, 'How to know it', '#5E9698', { on: 0 }) + [['The same questions for both', 1, '@same'], ['All pieces together', 2, '@together'], ['One feature at a time', 3, '@one'], ['Keep what moves the numbers', 3, '@keep'], ['Wrong answer: log, then rewrite', 4, '@log']].map(function (q, i) { return z.row(Z + 40, 214 + i * 54, V - 40, q[0], '', { on: q[1], now: [q[1] + q[2]], wait: q[2] }) + z.badge(Z + V - 40, 206 + i * 54, 1, { on: q[1], wait: L(q[1], q[2]) + 200 }); }).join('');
    s += z.paper(X, 496, 1088, 130, 'The task', NAVY, { on: 0, now: ['5@task'] }) + z.txt(X + 26, 598, 'Write ten questions, and note the numbers of the old search and the new one', { on: 6, wait: '@write' });
    return { s: s };
  };
})();
KIT.z.late({"1": ["The pieces of your new bot"], "4": ["rag/ask_v1.py"], "5": ["1  Filter", "2  Search: the order"], "6": ["Log: one line for this turn"], "7": ["Hit rate", "Mean reciprocal rank"], "9": ["New recipe", "Old recipe"], "13": ["A list by hand, in place of a mode"], "15": ["log.jsonl: one turn"], "16": ["The price of a feature"], "17": ["The task"]});

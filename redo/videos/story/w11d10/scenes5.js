/* Steps 16 to 20: a table that does not fit, one row by hand, two tiles, the note, and the name FlashAttention. Numbers: labs/w11/cache_and_tiles.py (e to the power 3 is 20.09, shown as 20) */
(function () {
  var k = KIT, S = k.S, w = k.work, e = k.dw, n = k.nums, C = n.C, part = k.part, text = k.text, KP = w.KP, B = w.B, L = e.L, bold = 'font-weight:650', KC = { a: 'middle', c: 'k' }, X0 = 96;
  var q = function (on, wt, now, off) { return { on: on, off: off || 0, wait: wt, now: now || [] }; };
  // the table of all pairs: N x N fields; the fields under the diagonal have a score, because a token looks only back
  var pairs = function (x, y, z, N, c) { var s = '<rect class="own" x="' + x + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="6" fill="#F4F1F8" stroke="#A394B8" stroke-width="1.6"/>', u = z / N, i, j; for (i = 0; i < N; i++) for (j = 0; j <= i; j++) s += '<rect class="own" x="' + (x + j * u + 1).toFixed(1) + '" y="' + (y + i * u + 1).toFixed(1) + '" width="' + (u - 2).toFixed(1) + '" height="' + (u - 2).toFixed(1) + '" rx="2" fill="' + (c || C.violet) + '"/>'; return s; };

  // step 16. The three areas at the right have one scale: 80 GB = 460 x 340, the table 2 GB = 62 x 62, the fast memory 20 MB = 6.3 x 6.3
  S[16] = function () {
    var s = '', MX = 420, MY = 150, F = [1040, 262];
    s += part(text(X0, 134, 'All tokens of the text', B) + '<g>' + Array.from({ length: 10 }, function (_, i) { return '<rect class="own" x="' + (X0 + i * 26) + '" y="150" width="22" height="22" rx="5" fill="' + C.navy + '"/>'; }).join('') + '</g>', KP(q(1, '@texts', ['1@read'])));
    s += part(pairs(X0, 186, 258, 12), KP(q(2, '@table', ['2@table', '3@table', '9@part']))) + e.tx(X0 + 129, 470, 'all pairs of tokens', q(2, '@compare'), KC);
    s += e.duo(X0, 500, 300, 'One table: 2 GB', 'For 32,000 tokens', q(3, '@two', ['3@two']), C.violet, q(3, '@thirty'));
    s += [2, 1].map(function (j) { return part('<rect class="own" x="' + (X0 + 258 + 4) + '" y="' + (186 + j * 8) + '" width="' + (j * 9) + '" height="258" rx="3" fill="#C8BCD8" stroke="#fff" stroke-width="1.4"/>', KP(q(4, L(4, '@head') + j * 200))); }).join('') + e.duo(MX, 500, 764, 'Each head in each layer needs one such table', 'So there are many of them', q(4, '@head', ['4@head', '4@layer'], 5), C.violet, q(4, '@needs', [], 5));
    s += e.duo(MX, 186, 764, 'For each new token, the chip reads the texts', 'It reads the key and the value of each old token', q(1, '@read', ['1@read'], 5), C.navy, q(1, '@read', [], 5)) + e.duo(MX, 290, 764, 'It compares all tokens with each other', 'One score for each pair', q(2, '@compare', ['2@compare'], 5), C.violet, q(2, '@table', [], 5));
    s += e.sheet(MX, 394, 764, 84, q(3, '@thirty', [], 5)) + e.at(MX + 90, 436, '32,768', 0, q(3, '@thirty', ['3@thirty'], 5), 120, 44) + e.sg(MX + 172, 436, '×', q(3, '@tokens', [], 5)) + e.at(MX + 254, 436, '32,768', 0, q(3, '@tokens', ['3@tokens'], 5), 120, 44) + e.sg(MX + 336, 436, '×', q(3, '@table', [], 5)) + e.at(MX + 418, 436, '2 bytes', 0, q(3, '@table', [], 5), 120, 44) + e.sg(MX + 500, 436, '=', q(3, '@two', [], 5)) + e.res(MX + 600, 436, '2 GB', q(3, '@two', ['3@two'], 5), 130) + e.tx(MX + 676, 436, 'about', q(3, '@two', [], 5), { c: 'k' });
    // the two memories
    s += part('<rect class="hl" x="' + (MX - 7) + '" y="' + (MY - 7) + '" width="474" height="334" rx="20"/><rect class="own" x="' + MX + '" y="' + MY + '" width="460" height="320" rx="16" fill="#EDF1F8" stroke="#8793AC" stroke-width="2.4"/>', KP(q(5, '@large', ['5@slow']))) + e.tx(MX, 134, 'Large memory: slow', q(5, '@large'), B) + e.tx(MX + 24, MY + 292, '80 GB', q(5, '@large'), { c: 'k' });
    s += e.sheet(940, MY, 244, 320, q(5, '@other')) + e.tx(940, 134, 'Fast memory', q(5, '@other'), B) + e.tx(1062, MY + 34, 'ten times faster', q(5, '@ten'), KC) + e.at(1062, MY + 86, 'math units', C.blue, q(5, '@other'), 180, 48);
    s += part('<rect class="own" x="' + (1062 - 3.2) + '" y="' + (MY + 180) + '" width="6.4" height="6.4" fill="' + C.green + '"/><path d="M1062,' + (MY + 192) + ' V' + (MY + 220) + '" stroke="#1E3566" stroke-width="2.4"/>', KP(q(6, '@small', ['6@small']))) + e.tx(1062, MY + 242, '20 MB', q(6, '@twenty'), { a: 'middle', s: bold }) + e.tx(1062, MY + 278, 'for the full chip', q(6, '@full'), KC);
    // the table in its true size: first at the fast memory (it does not fit), then in the slow one, and back
    s += part('<rect class="own" x="' + (1062 - 31) + '" y="' + (MY + 152) + '" width="62" height="62" rx="4" fill="#C0583F" fill-opacity=".16" stroke="#C0583F" stroke-width="3" stroke-dasharray="7 5"/>', KP(q(7, '@table', [], 8)));
    s += part('<g id="t16">' + pairs(630, MY + 152, 62, 6) + '</g>', KP(q(8, '@table'))) + e.tx(661, MY + 126, 'the table: 2 GB', q(8, '@table'), KC);
    s += w.ar('M930,' + (MY + 166) + ' H714', [702, MY + 166], q(8, '@writes'), C.clay, { a: 180 }) + e.tx(816, MY + 150, 'write', q(8, '@writes'), KC) + w.ar('M702,' + (MY + 202) + ' H918', [930, MY + 202], q(8, '@reads'), C.clay) + e.tx(816, MY + 226, 'read', q(8, '@reads'), KC);
    s += e.duo(MX, 500, 764, 'The table does not fit into the fast memory', '2 GB is about one hundred times 20 MB', q(7, '@fit', ['7@fit'], 9), C.clay, q(7, '@fit', [], 9)) + e.tx(MX, 612, 'The three areas are drawn to one scale', q(6, '@twenty'), { c: 'k' });
    s += e.duo(MX, 500, 764, 'Can the chip work with a small part?', 'Then nothing goes to the slow memory', q(9, '@part', ['9@part']), C.blue, q(9, '@table')) + part('<rect class="own" x="' + (X0 - 4) + '" y="' + 396 + '" width="96" height="52" rx="8" fill="none" stroke="#4680DB" stroke-width="4"/>', KP(q(9, '@small')));
    return { s: s, dy: 0 };
  };

  // the row with its four tokens: the same table in steps 17, 18 and 19
  var cols = function () { return [{ t: 'Old token', x: 24, a: 'start' }, { t: 'Score', x: 142, w: 74, c: C.blue }, { t: 'e to the power', x: 282, w: 74, c: C.violet }, { t: 'Value', x: 420, w: 74, c: C.ochre }, { t: 'Part of mix', x: 532, w: 90, c: C.green }]; };
  var ROW = function (y) { return n.table({ x: X0, y: y || 118, w: 654, cols: cols(), rows: ['Token 1', 'Token 2', 'Token 3', 'Token 4'], rh: 62, head: 60 }); }, SC = [3, 0, 0, 0], P = [20, 1, 1, 1], V = [1, 0, 1, 0], M = [20, 0, 1, 0], RX = 780, RW = 404;
  var line = function (y, a, v, o, o2, c) { return e.tx(RX + 24, y, a, o, B) + e.res(RX + RW - 72, y, v, o2 || o, 100); };

  // step 17: the full row
  S[17] = function () {
    var T = ROW(), s = T.sheet({ on: 0 }, 58), y = T.bottom + 24, r;
    s += T.names(function (r) { return q(1, L(1, '@four') + r * 160); }, [['7@twenty', '7@one'], ['9@two'], ['8@third'], ['9@two']]) + T.head(0, q(1, '@old')) + T.head(1, q(1, '@old')) + T.head(2, q(4, '@power')) + T.head(3, q(6, '@values')) + T.head(4, q(7, '@multiply'));
    for (r = 0; r < 4; r++) s += T.ask(r, 1, q(1, L(1, '@four') + r * 160, [], '3@three')) + T.chip(r, 1, SC[r], q(3, r === 0 ? '@three' : r === 3 ? '@zero#2' : L(3, '@zero') + (r - 1) * 300, r ? ['5@zero'] : ['3@three', '5@three']))
      + T.ask(r, 2, q(4, '@power', [], r ? '5@one' : '5@twenty')) + T.chip(r, 2, P[r], q(5, r ? L(5, '@one') + r * 120 : '@twenty', r ? (r === 2 ? ['5@one', '8@one'] : ['5@one']) : ['5@twenty', '7@twenty'])) + T.chip(r, 3, V[r], q(6, ['@one#2', '@zero', '@one#3', '@zero#2'][r], [['7@value'], ['9@zero'], ['8@one#2'], ['9@zero']][r])) + T.ask(r, 4, q(7, '@multiply', [], ['7@twenty#2', '9@nothing', '8@one#2', '9@nothing'][r])) + T.put(r, 4, M[r], q([7, 9, 8, 9][r], ['@twenty#2', '@nothing', '@one#2', '@nothing'][r], [['7@twenty#2'], ['9@nothing'], ['8@one#2'], ['9@nothing']][r]), 1);
    s += T.sum(2, 23, q(5, '@twenty#2', ['5@sum', '10@sum'])) + T.sum(4, 21, q(10, '@twenty', ['10@mix']), 0);
    s += e.sheet(RX, 118, RW, 92, q(1, 0)) + e.tx(RX + 24, 148, 'One row of the large table', q(1, '@row', ['1@row']), B) + part(pairs(RX + 90, 246, 224, 8, '#CFC6DC') + '<rect class="own" x="' + (RX + 86) + '" y="327" width="232" height="34" rx="8" fill="none" stroke="#4680DB" stroke-width="4.4"/>', KP(q(1, '@table', [], '4@next'))) + e.tx(RX + 24, 180, 'Our own small numbers', q(2, '@numbers'));
    s += e.sheet(RX, 226, RW, 128, q(4, '@next')) + e.tx(RX + 24, 256, 'e to the power of the score', q(4, '@power', ['4@power']), B) + e.tx(RX + 24, 290, 'A high score counts much more', q(4, '@high')) + e.tx(RX + 24, 324, '3 gives about 20, and 0 gives 1', q(5, '@twenty'), { c: 'k' });
    s += e.sheet(RX, 370, RW, 128, q(7, 0)) + e.tx(RX + 24, 400, 'How much does its value count?', q(7, 0), B) + e.tx(RX + 24, 434, 'As much as the result says', q(7, '@counts')) + e.tx(RX + 24, 468, 'result × value = its part of the mix', q(7, '@multiply'), { c: 'k' });
    s += e.sheet(X0, 514, 1088, 84, q(10, 0)) + e.tx(120, 556, 'The result of the full row', q(10, 0), B) + e.tx(470, 556, 'mix', q(10, '@twenty'), { c: 'k' }) + e.at(570, 556, 21, C.green, q(10, '@twenty', ['10@twenty']), 90, 48) + e.sg(642, 556, '÷', q(10, '@divide')) + e.tx(676, 556, 'sum', q(10, '@sum'), { c: 'k' }) + e.at(776, 556, 23, C.violet, q(10, '@sum', ['10@sum']), 90, 48) + e.sg(848, 556, '=', q(10, '@sum')) + e.ask(930, 556, q(10, '@divide', [], '10@point'), 110, 50) + e.res(930, 556, '0.91', q(10, '@point', ['10@point']), 110);
    s += w.note(X0, 634, 'Results are rounded', q(5, '@twenty')) + e.tx(470, 626, 'Each token gets its share: token 1 counts 20 of 23', q(10, '@divide'));
    return { s: s, dy: 0 };
  };

  // the finished table of the row, with a gap between the two tiles
  var DONE = function (T) { var s = T.sheet({ on: 0 }, 0), r; s += T.heads({ on: 0 }); for (r = 0; r < 4; r++) s += T.chip(r, 1, SC[r], { on: 0 }) + T.chip(r, 2, P[r], { on: 0 }) + T.chip(r, 3, V[r], { on: 0 }) + T.put(r, 4, M[r], { on: 0 }, 1); return s; };
  var tile = function (T, t, o, c) { return part('<rect class="own" x="' + (X0 + 8) + '" y="' + (T.Y(t * 2) - 29) + '" width="638" height="120" rx="13" fill="none" stroke="' + (c || '#4680DB') + '" stroke-width="4"/>', KP(o)); };

  // step 18: a result for each tile, and the middle of the two
  S[18] = function () {
    var T = ROW(), s = DONE(T) + T.names({ on: 0 }, []), y = [T.Y(0) - 31 + 62, T.Y(2) + 31], card = function (t, sum, mix, res, on, a) { var Y = T.Y(t * 2) + 31 - 62; return e.sheet(RX, Y + 3, RW, 118, q(2, 0)) + e.tx(RX + 24, Y + 32, 'Tile ' + (t + 1), q(2, 0), B) + e.tx(RX + 130, Y + 32, 'sum ' + sum, q(on, a[0], [])) + e.tx(RX + 260, Y + 32, 'mix ' + mix, q(on, a[1], [])) + e.at(RX + 60, Y + 84, mix, C.green, q(a[3], a[4], [a[3] + a[4]]), 72, 44) + e.sg(RX + 118, Y + 84, '÷', q(a[3], a[5])) + e.at(RX + 176, Y + 84, sum, C.violet, q(a[3], a[5], [a[3] + a[5]]), 72, 44) + e.sg(RX + 236, Y + 84, '=', q(a[3], a[5])) + e.ask(RX + 312, Y + 84, q(3, '@each', [], a[3] + a[6]), 110, 46) + e.res(RX + 312, Y + 84, res, q(a[3], a[6], [a[3] + a[6], '7@two']), 110); };
    s += e.sheet(RX, 118, RW, 52, q(1, '@fast')) + e.tx(RX + 24, 144, 'Fast memory: only 2 tokens', q(1, '@fast', ['1@room']), B);
    s += tile(T, 0, q(1, '@cut', ['4@one'])) + tile(T, 1, q(1, '@two#2'), '#8793AC');
    s += card(0, 21, 20, '0.95', 4, ['@sum', '@mix', 0, 5, '@twenty', '@divided', '@zero']) + card(1, 2, 1, '0.5', 6, ['@sum', '@mix', 0, 6, '@mix', '@sum', '@zero']);
    s += e.duo(X0, T.bottom + 20, 654, 'First try: a result for each tile', 'Then take the middle of the two results', q(3, '@first', ['3@result'], 7), C.navy, q(3, '@middle', [], 7));
    var Y = T.bottom + 62; s += e.sheet(X0, T.bottom + 20, 1088, 84, q(7, 0)) + e.tx(120, Y, 'The middle', q(7, 0), B) + e.tx(270, Y, '(0.95 + 0.5) ÷ 2 =', q(7, '@middle')) + e.res(536, Y, '0.73', q(7, '@seven', ['7@seven']), 110) + e.tx(700, Y, 'The full row', q(8, '@right'), B) + e.res(906, Y, '0.91', q(8, '@point', ['8@point']), 110) + e.tx(976, Y, 'is right', q(8, '@point'));
    s += e.duo(X0, T.bottom + 122, 1088, 'Tile 2 has only low scores: 0 and 0', 'But now it counts as much as tile 1', q(9, '@low', ['9@low']), C.clay, q(9, '@counts')) + T.ring(2, 1, q(9, '@low')) + T.ring(3, 1, q(9, '@scores'));
    return { s: s, dy: 0 };
  };

  // step 19: the note in the fast memory
  S[19] = function () {
    var T = ROW(), s = DONE(T) + T.names({ on: 0 }, []), Y0 = 118, a = Y0 + 94, b = Y0 + 160, c1 = RX + 300, bt = T.bottom;
    s += tile(T, 0, q(1, 0, ['2@one'], '2@leaves')) + tile(T, 0, q(2, '@leaves'), '#C3CDDF') + tile(T, 1, q(3, '@tile', [])) + part(text(X0 + 644, T.bottom + 28, 'In the fast memory now: tile 1', { a: 'end', c: 'k' }), KP(q(1, '@note', [], '2@leaves'))) + part(text(X0 + 644, T.bottom + 28, 'In the fast memory now: tile 2', { a: 'end', c: 'k' }), KP(q(3, '@tile', [], 5)));
    s += e.sheet(RX, Y0, RW, 262, q(1, '@write')) + e.tx(RX + 24, Y0 + 36, 'The note', q(1, '@note', ['1@note', '7@note']), B) + e.tx(RX + 380, Y0 + 36, 'in the fast memory', q(1, '@note'), { a: 'end', c: 'k' }) + e.rule(RX + 20, Y0 + 62, RW - 40, q(1, '@write'));
    s += e.tx(RX + 24, a, 'Sum', q(1, '@sum'), B) + e.tx(RX + 24, b, 'Mix', q(1, '@mix'), B);
    s += e.ask(c1, a, q(1, '@sum', [], '2@sum'), 120, 50) + e.ask(c1, b, q(1, '@mix', [], '2@mix'), 120, 50);
    s += e.at(c1, a, 21, C.violet, q(2, '@sum', ['2@sum'], '3@sum'), 120, 50) + e.at(c1, b, 20, C.green, q(2, '@mix', ['2@mix'], '3@mix'), 120, 50);
    s += e.tx(c1 - 74, a, '21 + 2 =', q(3, '@sum'), { a: 'end' }) + e.ask(c1, a, q(3, '@sum', [], '4@twenty'), 120, 50) + e.tx(c1 - 74, b, '20 + 1 =', q(3, '@mix'), { a: 'end' }) + e.ask(c1, b, q(3, '@mix', [], '4@mix'), 120, 50);
    s += e.at(c1, a, 23, C.violet, q(4, '@twenty', ['4@sum', '5@divide']), 120, 50) + e.at(c1, b, 21, C.green, q(4, '@mix', ['4@mix', '5@divide']), 120, 50);
    s += e.tx(RX + 24, Y0 + 226, 'Not divided yet', q(1, '@divide', ['1@divide'], 5), { c: 'k' }) + e.tx(RX + 24, Y0 + 226, 'Divide one time, at the end', q(5, 0, ['5@one']), B);
    s += e.duo(X0, 494, 1088, 'The first try gave 0.73, but the full row gives 0.91', 'Each tile was divided alone', q(1, '@change', ['1@change'], 5), C.clay, q(1, '@divide', [], 5));
    var Y = 494; s += e.sheet(X0, Y - 42, 1088, 88, q(5, 0)) + e.tx(120, Y, 'Two tiles and a note', q(5, 0), B) + e.at(446, Y, 21, C.green, q(5, 0), 80, 48) + e.sg(512, Y, '÷', q(5, 0)) + e.at(578, Y, 23, C.violet, q(5, 0), 80, 48) + e.sg(644, Y, '=', q(5, 0)) + e.ask(726, Y, q(5, 0, ['5@what'], '6@zero'), 116, 50) + e.res(726, Y, '0.91', q(6, '@zero', ['6@zero']), 116) + e.tx(840, Y, 'The full row', q(6, '@same'), B) + e.res(1080, Y, '0.91', q(6, '@same', ['6@same']), 116);
    s += e.duo(X0, 556, 1088, 'No tile must see all the scores', 'The note carries the sum and the mix to the end', q(7, '@tile', ['7@carries']), C.green, q(7, '@note'));
    return { s: s, dy: 0 };
  };

  // step 20: the name; one tile after the other goes through the fast memory
  S[20] = function () {
    var s = '', X = 96, Y = 146, z = 280, u = z / 4, i, TL = [[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3], [2, 3], [3, 3]], FX = 520, FW = 270;
    s += e.tx(X, 128, 'The table, in tiles', q(1, 0), B) + part(pairs(X, Y, z, 16, '#CFC6DC'), KP(q(1, 0))) + part([1, 2, 3].map(function (j) { return '<path class="own" d="M' + (X + j * u) + ',' + Y + ' v' + z + ' M' + X + ',' + (Y + j * u) + ' h' + z + '" stroke="#fff" stroke-width="5"/>'; }).join('') + '<rect class="own" x="' + X + '" y="' + Y + '" width="' + z + '" height="' + z + '" rx="6" fill="none" stroke="#A394B8" stroke-width="1.6"/>', KP(q(1, 0)));
    s += part('<g id="fr20"><rect class="own" x="' + X + '" y="' + Y + '" width="' + u + '" height="' + u + '" rx="8" fill="' + C.blue + '" fill-opacity=".45" stroke="#2F62C0" stroke-width="4.4"/></g>', KP(q(2, '@computes')));
    s += e.sheet(FX, Y, FW, z, q(1, 0)) + e.tx(FX + FW / 2, 128, 'Fast memory', q(1, 0, ['2@memory']), { a: 'middle', s: bold }) + e.at(FX + FW / 2, Y + 100, 'one tile', C.blue, q(1, '@flashattention', ['2@tile']), 160, 110) + e.tx(FX + FW / 2, Y + 200, 'ten times faster', q(2, '@ten'), KC) + e.tx(FX + FW / 2, Y + 240, 'no table to write', q(2, '@faster'), KC) + w.ar('M410,250 H498', [510, 250], q(2, '@one'));
    s += e.sheet(870, Y, 314, z, q(1, 0)) + e.tx(870, 128, 'The note', q(1, 0, ['3@three']), B) + w.ar('M800,250 H848', [860, 250], q(3, '@keeps')) + [['Sum', C.violet, 4, '@sum'], ['Mix', C.green, 4, '@mix'], ['Largest score', C.navy, 4, '@largest']].map(function (r, j) { return (j === 2 ? e.ask(1027, Y + 52 + j * 88, q(1, L(1, '@flashattention') + 600, ['3@three'], r[2] + r[3]), 250, 66) : '') + e.at(1027, Y + 52 + j * 88, r[0], r[1], j === 2 ? q(r[2], r[3], ['4@largest', '5@it']) : q(1, L(1, '@flashattention') + j * 300, ['3@three', '4' + r[3]]), 250, 66); }).join('');
    s += e.duo(X, 448, 346, 'FlashAttention', 'One tile, then the next one', q(1, '@flashattention', ['1@flashattention']), C.blue, q(2, '@tile')) + e.duo(467, 448, 346, 'The same end result', 'Only the way is different', q(3, '@end', ['3@same']), C.green, q(3, '@same')) + e.duo(838, 448, 346, 'The largest score', 'No number gets too large', q(5, '@results', ['5@never']), C.navy, q(5, '@large')) + e.duo(X, 552, 1088, 'In most servers, this is already on', 'You only need its name', q(6, '@already', ['6@already']), C.green, q(6, '@name'));
    return { s: s, dy: 0, go: (function () { var g = {}, at = function (i) { return [TL[i][0] * u, TL[i][1] * u]; }; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { g[n] = function (mv) { var A, K, j; if (n < 2) return k.fly('fr20', false, [[0, at(0), 1]]); if (n > 3) return k.fly('fr20', false, [[0, at(9), 1]]); var from = n === 2 ? 0 : 5, to = n === 2 ? 5 : 9, a = L(n, n === 2 ? '@one' : '@between') + 300; if (!mv) return k.fly('fr20', false, [[0, at(to), 1]]); K = [[0, at(from), 1]]; for (j = from + 1; j <= to; j++) { K.push([a + (j - from - 1) * 520, at(j - 1), 1, 'cubic-bezier(.4,0,.2,1)'], [a + (j - from - 1) * 520 + 340, at(j), 1]); } k.fly('fr20', mv, K); }; }); return g; })() };
  };
})();

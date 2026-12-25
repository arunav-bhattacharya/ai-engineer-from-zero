/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.d9, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, IO = 'ease-in-out', LIVE = t.LIVE, DEAD = t.DEAD;
  var N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; };

  // step 1: the bill
  S[1] = function () {
    var s = '', X = 720, c = k.chatPlace({ name: 'Grace', app: 'Help bot of the school', x: 232, y: 106, w: 440, h: 400, nx: 150, ny: 420 }), gone = function (i) { return i * 7 % 10 < 3; }, grid = function (f, q) { return N(100).filter(f).map(function (i) { return '<rect x="' + (X + 4 + i % 20 * 23.2).toFixed(1) + '" y="' + (150 + Math.floor(i / 20) * 26) + '" width="17" height="19" rx="2.4" fill="' + q + '"/>'; }).join(''); };
    s += c.who({ on: 1, now: ['1@grace', '4@grace', '5@she'] }) + c.win({ on: 1, wait: '@bot' }) + c.q(190, ['Is there school on the', 'Monday after the trip?'], { on: 2, wait: '@parents' });
    s += part(text(X, 134, '10,000 short texts', B), { on: 3, cls: 'keep', wait: '@ten' }) + part(grid(function (i) { return !gone(i); }, LIVE), { on: 3, cls: 'keep', wait: '@ten' }) + part(grid(gone, LIVE), { on: 3, off: '4@deletes', cls: 'keep', wait: '@ten' }) + part(grid(gone, '#ECE8E1'), { on: 4, cls: 'keep', wait: '@deletes' }) + part(label(0, 306, '3,000 deleted', null, { left: X }), { on: 4, now: ['4@deletes'], wait: '@deletes' });
    s += part(k.paper(X, 356, 226, 150, 'Bill, month 1', '#5B7195') + t.bar(X + 24, 452, 178, '#8DA3C4', 28), { on: 3, cls: 'keep', wait: '@pays' }) + part(k.paper(X + 244, 356, 226, 150, 'Bill, month 2', '#5B7195') + t.bar(X + 268, 452, 178, '#C07F6E', 28), { on: 5, cls: 'keep', wait: '@bill' }) + part(label(0, 548, 'The same', null, { left: X + 244 }), { on: 5, now: ['5@same'], wait: '@same' });
    return { s: s };
  };

  // the bars of the real test. n: how many of the five rows; z: the first step that shows them
  var MB = [['10,000 texts', 83.5, '84 MB'], ['3,000 deleted', 83.5, '84 MB'], ['1,000 changed', 91.8, '92 MB'], ['Normal cleanup', 91.8, '92 MB'], ['Full cleanup', 58.4, '58 MB']], bx = 330, zx = 7.9, by = function (i) { return 158 + i * 62; };
  function rowMB(i, c, o) { return part(text(96, by(i) + 8.2, MB[i][0], B), Object.assign({}, o, { cls: 'keep' })) + part(t.bar(bx, by(i), MB[i][1] * zx, c, 36), Object.assign({}, o, { cls: 'keep' })) + part(text(bx + MB[i][1] * zx + 14, by(i) + 8.2, MB[i][2], B), Object.assign({}, o, { cls: 'keep' })); }
  t.rowMB = rowMB; t.by = by; t.bx = bx; t.zx = zx;

  // step 2: our own test
  S[2] = function () {
    var s = '', e = bx + 83.5 * zx;
    s += rowMB(0, LIVE, { on: 2, wait: '@ten' }) + rowMB(1, DEAD, { on: 3, wait: '@deleted' }) + rowMB(2, DEAD, { on: 4, wait: '@changed' });
    s += part('<path d="M' + e + ',126 V304" stroke="' + NAVY + '" stroke-width="2" stroke-dasharray="6 6"/>', { on: 3, cls: 'keep', wait: '@size' });
    s += part(label(0, 372, 'A delete saves nothing', null, { left: bx }), { on: 5, now: ['5@nothing'], wait: '@delete' }) + part(label(0, 372, 'A change costs more space', null, { left: bx + 330 }), { on: 5, now: ['5@more'], wait: '@change' });
    s += part(t.small(96, 622, 'Real run on our computer: Postgres with pgvector, 768 numbers for each text, automatic cleanup off'), { on: 1, cls: 'keep', wait: '@real' });
    s += part(k.halo(420, 520, 120, 56) + k.draw('CashBook', 420, 516, 4.2), { on: 6, now: ['6@list'], wait: '@list' }) + part(label(0, 516, 'A list on paper', null, { left: 570 }), { on: 6, now: ['6@paper'], wait: '@list' }) + t.fig(230, 540, 1.7, k.CAST.Grace, 0, { on: 6, now: ['6@grace'], wait: '@look' });
    return { s: s };
  };

  // the strip of small pages under the room
  var sx = function (i) { return 96 + i * 47; }, SY = 556, strip = function (i, f, c) { return t.mini(sx(i), SY, 40, 78, f, c); };
  var X = 660, Y = 106;

  // step 3: the member book
  S[3] = function () {
    var s = '', H = 420, g = [470, 452];
    s += part(k.draw('SwimHall', 352, 340, 1.24, { swim: 3 }), { on: 1, off: 2, cls: 'keep', wait: 0 }) + t.fig(490, 430, 1.24, k.CAST.Grace, 0, { on: 1, off: 2, now: ['1@grace'], wait: 0 }) + part(label(0, 520, 'Swim club', null, { left: 96 }), { on: 1, off: 2, now: ['1@swim'], wait: '@members' }) + part(label(0, 520, 'Grace', [490, 430], { left: 440, from: [466, 500] }), { on: 1, off: 2, now: ['1@grace'], wait: '@grace' });
    s += t.room({ on: 2, wait: 0 }) + t.table({ on: 2, now: ['2@she'], wait: 0 }) + t.tag('The member book', -10, -6, 29, 96, { on: 2, now: ['2@notebook'], wait: '@list' });
    s += part(t.sheet(X, Y, H, 1), { on: 2, cls: 'keep', wait: '@paper' }) + part(k.hi(X + 12, t.y(Y, 0) - 8, 506), { on: 3, off: 4, cls: 'keep', wait: '@line' }) + part(t.row(X, Y, 0, t.M[0]), { on: 3, cls: 'keep', wait: '@line' }) + N(9).map(function (i) { return part(t.row(X, Y, i + 1, t.M[i + 1]), { on: 4, cls: 'keep', wait: L(4, '@lines', 0) + i * 140 }); }).join('');
    s += part(label(0, 566, 'The next free line', null, { left: X }), { on: 4, now: ['4@free'], wait: '@next' });
    s += N(10).map(function (i) { return part(strip(i, t.all), { on: 5, cls: 'keep', wait: L(5, '@hundred', 0) + i * 110 }); }).join('') + part(label(0, 566, '100 members = 10 pages', null, { left: X + 230 }), { on: 5, now: ['5@pages'], wait: '@ten' });
    return { s: s };
  };

  // step 4: a line through the name
  S[4] = function () {
    var s = '', H = 420, d = [0, 3, 6], m = [1, 9], Z = 540;
    s += t.room({ on: 1, wait: 0 }) + t.table({ on: 1, now: ['2@grace', '3@she', '5@she'], wait: 0 }) + part(t.sheet(X, Y, H, 1) + t.M.map(function (r, i) { return t.row(X, Y, i, r); }).join(''), { on: 1, cls: 'keep', wait: 0 });
    s += N(10).map(function (i) { return part(strip(i, t.all), { on: 1, cls: 'keep', wait: 0 }); }).join('');
    s += t.tag('30 members leave', -10, -6, 29, 96, { on: 1, off: 4, now: ['1@leave'], wait: '@thirty' });
    s += d.map(function (i, n) { return part(t.strike(X, Y, i), { on: 3, cls: 'draw keep', wait: L(3, '@line', 0) + n * 420 }); }).join('') + part(N(10).map(function (p) { return strip(p, function (j) { return t.left(p * 10 + j) ? DEAD : 0; }, 0); }).join(''), { on: 3, cls: 'keep', wait: L(3, '@name', 0) });
    s += t.tag('10 new phone numbers', -10, -6, 29, 96, { on: 4, off: 6, now: ['4@phone'], wait: '@ten' }) + m.map(function (i, n) { return part(t.strike(X, Y, i), { on: 5, cls: 'draw keep', wait: L(5, '@crosses', 0) + n * 1500 }); }).join('');
    s += part('<rect x="' + X + '" y="' + Z + '" width="530" height="96" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.5"/>', { on: 5, cls: 'keep', wait: '@writes' }) + part(text(X + 26, Z + 38, 'Page 11', B), { on: 5, cls: 'keep', wait: '@writes' }) + [['Ben Cole', '555-0177'], ['Omar Lund', '555-0162']].map(function (r, n) { return part(text(X + 160, Z + 38 + n * 36, r[0]) + text(X + 504, Z + 38 + n * 36, r[1], { a: 'end', s: bold }), { on: 5, cls: 'keep', wait: L(5, '@writes', 0) + 300 + n * 900 }); }).join('');
    s += part(N(10).map(function (p) { return strip(p, function (j) { return t.moved(p * 10 + j) ? DEAD : 0; }, 0); }).join(''), { on: 5, cls: 'keep', wait: '@old' }) + part(strip(10, t.all), { on: 5, cls: 'keep', wait: '@end' });
    s += part(label(0, 520, '11 pages, but only 70 members', null, { left: 96 }), { on: 6, now: ['6@eleven'], wait: '@eleven' });
    return { s: s };
  };

  // step 5: the copy
  S[5] = function () {
    var s = '', px = function (i) { return X + i * 48; }, A = 150, Z = 330, b = t.at(58, -44), f0 = t.at(-24, -4, 28), id = 'old5', live = function (p) { return function (j) { return t.left(p * 10 + j) || t.moved(p * 10 + j) ? DEAD : LIVE; }; };
    s += t.room({ on: 1, wait: 0 }) + t.table({ on: 1, off: 2, now: ['1@she'], wait: 0 }) + t.table({ on: 2, off: '5@goes', now: ['2@she', '3@she', '4@table'], wait: 0 }, { two: 1 }) + t.table({ on: 5, wait: '@goes' }, { book: 'new' });
    s += part(k.draw('PaperBin', b[0], b[1], t.F), { on: 1, cls: 'keep', wait: 0 }) + part('<g id="' + id + '">' + k.draw('CashBook', 0, 0, t.F * .96) + '</g>', { on: 5, cls: 'keep', wait: 0 });
    s += part(text(X, 134, 'The old book: 11 pages', B) + N(11).map(function (p) { return t.mini(px(p), A, 41, 82, p < 10 ? live(p) : t.all); }).join(''), { on: 1, off: '5@bin', cls: 'keep', wait: 0 }) + part(label(0, 270, 'Her eyes pass 40 dead lines', null, { left: X }), { on: 1, off: '5@bin', now: ['1@dead'], wait: '@dead' });
    s += part(text(X, Z + 42, 'The new book', B), { on: 2, off: 3, cls: 'keep', wait: '@new' }) + part(text(X, Z + 42, 'The new book: 7 pages', B), { on: 3, cls: 'keep', wait: '@seven' }) + N(7).map(function (p) { return part(t.mini(px(p), Z + 58, 41, 82, function () { return 0; }), { on: 2, cls: 'keep', wait: L(2, '@new', 0) + p * 60 }) + N(10).map(function (j) { return part(t.mini(px(p), Z + 58, 41, 82, function (q) { return q === j ? LIVE : 0; }, 0), { on: 3, cls: 'keep', wait: L(3, '@copies', 0) + (p * 10 + j) * 38 }); }).join(''); }).join('');
    s += part(arrow('M' + (X + 440) + ',250 V376', [X + 440, 388], NAVY, { a: 90 }), { on: 3, off: '5@bin', cls: 'draw keep', wait: '@only' }) + part(label(0, 510, 'Only the live lines', null, { left: X }), { on: 3, now: ['3@live'], wait: '@live' });
    s += t.tag('Both books on the table', -10, -8, 29, 96, { on: 4, off: '5@goes', now: ['4@both'], wait: '@both' }) + part(label(0, 520, 'The old book', [b[0], b[1] - 20], { left: 440, from: [466, 500] }), { on: 5, now: ['5@old'], wait: '@bin' });
    return { s: s, go: { 5: function (mv) { var a = L(5, '@goes', 0); k.fly(id, mv, [[0, f0, 0], [a, f0, 0], [a + 60, f0, 1, IO], [a + 700, [(f0[0] + b[0]) / 2 + 30, f0[1] - 60], 1, IO], [a + 1300, [b[0], b[1] - 44], 1, IO], [a + 1500, [b[0], b[1] - 30], 0]]); } } };
  };

  // step 6: the same parts in the database
  S[6] = function () {
    var s = '', y = [208, 330, 444, 558], P1 = function (yy, i, x) { return '<rect x="96" y="' + (yy - 27) + '" width="380" height="54" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.5"/>' + text(118, yy + 8.2, t.M[i][0]) + text(454, yy + 8.2, t.M[i][1], { a: 'end' }) + (x ? '<path d="M110,' + yy + ' H462" stroke="#A8503F" stroke-width="2.4"/>' : ''); };
    var seg = function (x, yy, f) { return '<g transform="translate(' + x + ' ' + (yy - 40) + ') scale(.92)">' + t.seg(0, 0, f) + '</g>'; }, dead = function (m) { return t.rk(2, m) < 40 ? DEAD : LIVE; }, w = ['2@row', '3@segment', '4@tombstone', '5@compaction'], O = 600;
    s += part(text(96, 134, 'The member book', B), { on: 1, cls: 'keep', wait: 0 }) + part(text(O, 134, 'The database', B), { on: 1, cls: 'keep', wait: '@database' });
    s += part(P1(y[0], 0), { on: 2, cls: 'keep', wait: '@line' }) + part(t.mini(96, y[1] - 44, 60, 88, t.all) + text(180, y[1] + 8.2, 'One page'), { on: 3, cls: 'keep', wait: '@page' }) + part(P1(y[2], 3, 1), { on: 4, cls: 'keep', wait: '@line' }) + part(t.mini(96, y[3] - 44, 60, 88, function (j) { return j % 3 ? LIVE : DEAD; }) + arrow('M168,' + y[3] + ' H206', [218, y[3]], NAVY) + t.mini(230, y[3] - 44, 60, 88, t.all) + text(314, y[3] + 8.2, 'Clean pages'), { on: 5, cls: 'keep', wait: '@copy' });
    s += [2, 3, 4, 5].map(function (b, i) { return part(arrow('M494,' + y[i] + ' H568', [580, y[i]], NAVY), { on: b, cls: 'draw keep', wait: ['@one#2', '@segment', '@mark', '@compaction'][i] }); }).join('');
    s += part('<rect x="' + O + '" y="' + (y[0] - 48) + '" width="390" height="96" rx="8" fill="#fff" stroke="' + LIVE + '" stroke-width="1.6"/>' + text(O + 18, y[0] - 14, 'The office is open 8:00 to 12:00.'), { on: 2, cls: 'keep', wait: '@row' }) + part(t.vec(O + 18, y[0] + 23, ['−0.042', '0.014', '−0.175', '−0.003']), { on: 2, cls: 'keep', wait: '@vector' });
    s += part(seg(O, y[1], t.all) + text(O + 104, y[1] + 8.2, 'with its own index'), { on: 3, cls: 'keep', wait: '@segment' }) + part('<rect x="' + O + '" y="' + (y[2] - 27) + '" width="390" height="54" rx="8" fill="#F7EFEC" stroke="' + DEAD + '" stroke-width="1.6"/>' + '<g fill-opacity=".6">' + text(O + 18, y[2] + 8.2, 'The office is closed on Friday.') + '</g>', { on: 4, cls: 'keep', wait: '@mark' }) + part(seg(O, y[3], dead) + arrow('M' + (O + 96) + ',' + y[3] + ' H' + (O + 134), [O + 146, y[3]], NAVY) + seg(O + 160, y[3], t.all), { on: 5, cls: 'keep', wait: '@compaction' });
    s += ['Row', 'Segment', 'Tombstone', 'Compaction'].map(function (q, i) { return part(label(0, y[i], q, null, { left: 1022 }), { on: i + 2, now: [w[i]], wait: w[i].slice(1) }); }).join('');
    return { s: s };
  };

  // the eleven segments. st: 0 = all live, 1 = deleted, 2 = deleted and changed
  function segs(Y0, o, st) { return N(st === 2 ? 11 : 10).map(function (i) { return part(t.seg(96 + i * 100, Y0, function (m) { var q = t.rk(i, m); return i < 10 && st && q < t.DEL[i] + (st === 2 ? t.CHG[i] : 0) ? DEAD : LIVE; }), Object.assign({ cls: 'keep' }, o, typeof o.each === 'number' ? { wait: o.from + i * o.each } : {})); }).join(''); }
  t.segs = segs; t.N = N;

  // step 7: count the rows
  S[7] = function () {
    var s = '', y = [330, 396, 462], z = .066, x = 270, row = function (i, n, c, o) { return part(t.bar(x, y[i], n * z, c, 36) + text(x + n * z + 14, y[i] + 8.2, n.toLocaleString('en-US'), B), Object.assign({ cls: 'keep' }, o)); };
    s += segs(124, { on: 2, each: 90, from: L(2, '@fill', 0) - 700 }, 0) + part(N(10).map(function (i) { return t.seg(96 + i * 100, 124, function (m) { return t.rk(i, m) < t.DEL[i] ? DEAD : 0; }, 0); }).join(''), { on: 3, cls: 'keep', wait: '@deletes' });
    s += part(N(10).map(function (i) { return t.seg(96 + i * 100, 124, function (m) { var q = t.rk(i, m); return q >= t.DEL[i] && q < t.DEL[i] + t.CHG[i] ? DEAD : 0; }, 0); }).join(''), { on: 4, cls: 'keep', wait: '@dead' }) + part(t.seg(1096, 124, t.all), { on: 4, cls: 'keep', wait: '@adds' });
    s += part(t.small(96, 246, '10 segments, 1,000 rows in each. One mark is 10 rows.'), { on: 2, cls: 'keep', wait: '@segments' }) + part(t.small(1184, 246, 'New rows', 'end'), { on: 4, cls: 'keep', wait: '@adds' });
    s += part(['Stored', 'Live', 'Dead'].map(function (q, i) { return text(96, y[i] + 8.2, q, B); }).join(''), { on: 2, cls: 'keep', wait: '@fill' }) + row(0, 10000, '#5B7195', { on: 2, off: '4@adds', wait: '@fill' }) + row(1, 10000, LIVE, { on: 2, off: '3@deletes', wait: '@fill' }) + row(2, 0, DEAD, { on: 2, off: '3@deletes', wait: '@fill' }) + row(1, 7000, LIVE, { on: 3, wait: '@deletes' }) + row(2, 3000, DEAD, { on: 3, off: '4@dead', wait: '@deletes' }) + row(2, 4000, DEAD, { on: 4, wait: '@dead' }) + row(0, 11000, '#5B7195', { on: 4, wait: '@adds' });
    s += part(label(0, 540, '3,000 tombstones', null, { left: x }), { on: 3, now: ['3@tombstone'], wait: '@tombstone' }) + part(label(0, 540, '1,000 changed', null, { left: x + 240 }), { on: 4, now: ['4@changes'], wait: '@changes' }) + part(label(0, 540, '36% of the store is dead', null, { left: x + 446 }), { on: 6, now: ['6@third'], wait: '@more' });
    s += part(t.small(96, 622, 'Real counts of our small program. It has no vectors, only rows.'), { on: 1, cls: 'keep', wait: '@program' });
    return { s: s };
  };

  // step 8: the copy job
  S[8] = function () {
    var s = '', b0 = 424, z = 4.1, D = [38, 40, 40, 40, 38, 40, 41, 42, 40, 42, 0], E5 = [5, 4, 5, 4, 5, 5, 5, 6, 5, 7], cx = function (i) { return 140 + i * 100; }, col = function (i, v, c) { return '<rect x="' + (cx(i) - 26) + '" y="' + (b0 - Math.max(3, v * z)).toFixed(1) + '" width="52" height="' + Math.max(3, v * z).toFixed(1) + '" rx="3" fill="' + c + '"/>' + text(cx(i), b0 - v * z - 9, v + '%', { a: 'middle', s: bold }); }, off = '6@five';
    s += part(N(11).map(function (i) { return t.seg(cx(i) - 44, 112, function (m) { return i < 10 && t.rk(i, m) < t.DEL[i] + t.CHG[i] ? DEAD : LIVE; }); }).join(''), { on: 1, off: off, cls: 'keep', wait: 0 });
    s += part('<path d="M96,' + b0 + ' H1184" stroke="#8793AC" stroke-width="1.6"/>', { on: 2, cls: 'keep', wait: '@looks' }) + N(11).map(function (i) { return part(col(i, D[i], i < 10 ? DEAD : LIVE), { on: 2, off: off, cls: 'keep', wait: L(2, '@looks', 0) + i * 110 }); }).join('') + part(text(1184, 452, 'Dead share of each segment', { a: 'end', s: bold }), { on: 2, cls: 'keep', wait: '@dead' });
    s += part('<path d="M96,' + (b0 - 20 * z) + ' H1184" stroke="' + NAVY + '" stroke-width="2.6" stroke-dasharray="8 6"/>', { on: 3, cls: 'keep', wait: '@limit' }) + part(text(1184, b0 - 20 * z - 40, 'Limit:', { a: 'end', s: bold }) + text(1184, b0 - 20 * z - 10, '20%', { a: 'end', s: bold }), { on: 3, cls: 'keep', wait: '@twenty' });
    s += N(7).map(function (i) { return part(t.seg(cx(i) - 44, 476, t.all), { on: 4, off: off, cls: 'keep', wait: L(4, '@copies', 0) + i * 260 }); }).join('') + part(label(0, 500, '11 segments become 7', null, { left: 812 }), { on: 5, off: off, now: ['5@eleven'], wait: '@eleven' }) + part(label(0, 546, 'No dead row', null, { left: 812 }), { on: 5, off: off, now: ['5@no'], wait: '@no' });
    s += part(N(10).map(function (i) { return t.seg(cx(i) - 44, 112, function (m) { return t.rk(i, m) < E5[i] ? DEAD : LIVE; }); }).join(''), { on: 6, cls: 'keep', wait: '@five' }) + N(10).map(function (i) { return part(col(i, E5[i], DEAD), { on: 6, cls: 'keep', wait: L(6, '@five', 0) + i * 60 }); }).join('') + part(label(0, 500, 'Only 5% deleted: no copy', null, { left: 96 }), { on: 6, now: ['6@five'], wait: '@no' }) + part(label(0, 500, 'All the dead rows stay', null, { left: 430 }), { on: 6, now: ['6@stay'], wait: '@all' });
    s += part(t.small(96, 622, 'Real counts of our small program, with the default limit of Qdrant'), { on: 2, cls: 'keep', wait: '@dead' });
    return { s: s };
  };
})();

/* Steps 2 to 8: the size of the table, the member book (one time), the same parts in the database, the tower of segments, the copy, the dead rows of the table */
(function () {
  var k = KIT, S = k.S, t = k.d9, w = k.work, u = k.dv, v = k.low, KP = w.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, LIVE = t.LIVE, DEAD = t.DEAD, put = t.put, off = t.off;
  var N = function (n) { for (var i = 0, a = []; i < n; i++) a.push(i); return a; }; t.N = N;
  var red = function (s) { return '<tspan fill="#FFA39A">' + s + '</tspan>'; };

  // step 2: the app, Grace, the size of the table
  S[2] = function () {
    k.dir = 'card-app';
    var s = '', X = 560, W = 624;
    s += w.phone(88, 106, 238, { on: 0, now: ['1@app'] }) + w.chat(88, 106, 238, [{ me: 1, t: 'How do I stop my card?', o: { on: 0 } }, { t: 'Open Cards, then tap Freeze.', o: { on: 1, now: ['1@answers'], wait: '@answers' } }]);
    s += w.who('Grace', 446, 420, 2.1, { on: 0, now: ['1@grace', '3@grace'] });
    s += w.term(X, 106, W, 330, 'Postgres: the size of help_texts', { on: 2, now: ['3@terminal'], wait: 0 }) + w.typ('ty2', X + 12, 180, W - 24, '$ psql support', { on: 2, now: ['2@postgres'], wait: 0 }, L(2, '@postgres', 0) - 200, 46);
    s += w.cmd(X + 12, 222, W - 24, ' step                 |  size', { on: 3, wait: '@size' }) + w.cmd(X + 12, 254, W - 24, '----------------------+-------', { on: 3, wait: '@size' }) + w.cmd(X + 12, 292, W - 24, ' 10,000 texts         | 84 MB', { on: 3, now: ['4@before'], wait: '@table' }) + w.cmd(X + 12, 332, W - 24, ' after the delete     | 84 MB', { on: 4, now: ['4@after'], wait: '@after' }) + w.cmd(X + 12, 372, W - 24, red(' after 1,000 changes  | 92 MB'), { on: 5, now: ['5@corrections'], wait: '@after' }, 1);
    s += u.duo(X, 462, 300, '3,000 texts deleted', 'Not one megabyte less', { on: 4, now: ['4@delete'], wait: '@delete' }, '#C07F6E') + u.duo(X + 324, 462, 300, '1,000 texts changed', '8 megabytes more', { on: 5, now: ['5@corrections'], wait: '@corrections' }, '#C07F6E');
    s += part(label(X + W / 2, 600, 'Where are the old texts now?'), { on: 6, now: ['6@where'], wait: '@where' }) + w.note(96, 636, 'Real sizes in a short table: Postgres 18, pgvector 1.0.0', { on: 3, wait: '@table' });
    return k.typed({ s: s, dy: 2 }, 6);
  };

  // step 3: the member book
  var X = 660, Y = 106;
  S[3] = function () {
    var s = t.room({ on: 0 }) + t.table({ on: 0, now: ['1@grace'] }) + t.tag('The member book', -10, -6, 29, 96, { on: 1, now: ['1@book'], wait: '@book' }), Z = 540, d = [0, 3, 6], m = [1, 9];
    s += part(t.sheet(X, Y, 420, 1), KP({ on: 0 })) + N(10).map(function (i) { return part(t.row(X, Y, i, t.M[i]), KP({ on: i ? 2 : 1, wait: i ? L(2, '@line') + i * 130 : '@list' })); }).join('');
    s += d.map(function (i, n) { return part(t.strike(X, Y, i), { on: 3, cls: 'draw keep', wait: L(3, '@line') + n * 420 }); }).join('') + m.map(function (i, n) { return part(t.strike(X, Y, i), { on: 4, cls: 'draw keep', wait: L(4, '@crosses') + n * 700 }); }).join('');
    s += part('<rect class="sheet" x="' + X + '" y="' + Z + '" width="530" height="92" rx="12"/>' + text(X + 26, Z + 38, 'Page 11', B), KP({ on: 4, now: ['4@end'], wait: '@writes' })) + [['Ben Cole', '555-0177'], ['Omar Lund', '555-0162']].map(function (r, n) { return part(text(X + 160, Z + 38 + n * 36, r[0]) + text(X + 504, Z + 38 + n * 36, r[1], { a: 'end' }), KP({ on: 4, wait: L(4, '@writes') + 300 + n * 500 })); }).join('');
    s += part(label(0, 578, 'This place is lost', null, { left: 96 }), { on: 3, off: 4, now: [], wait: '@nobody' });
    s += part(label(0, 578, 'More pages, fewer members', null, { left: 96 }), { on: 5, now: ['5@longer'], wait: '@longer' });
    return { s: s };
  };

  // step 4: the copy onto clean pages
  S[4] = function () {
    var s = '', px = function (i) { return X + i * 48; }, A = 160, Q = 392, dead = function (p) { return function (j) { return t.left(p * 10 + j) || t.moved(p * 10 + j) ? DEAD : LIVE; }; };
    s += t.room({ on: 0 }) + t.table({ on: 0, off: '1@new', now: ['1@grace'] }, { book: 0 }) + t.table({ on: 1, now: ['1@grace', '3@both'], wait: '@new' }, { book: 'new' });
    // the old book lies on the table until the copy is complete; then it goes into the paper bin
    var OB = t.at(-24, -4, 28.2), BN = t.at(-64, -26), IN = [BN[0] - OB[0], BN[1] - 34 - OB[1]], bin = function (o, f) { return part(k.halo(BN[0], BN[1], 27, 13) + k.draw('PaperBin', BN[0], BN[1], t.F * .92, f || {}), KP(o)); };
    s += bin({ on: 0, off: '4@bin+350', now: ['4@paper'] }) + bin({ on: 4, now: ['4@paper'], wait: '@bin+350' }, { full: 1 }) + part('<g id="old4">' + k.draw('CashBook', OB[0], OB[1], t.F, { s: .96 }) + '</g>', KP({ on: 0 }));
    s += part(text(X, 140, 'The old book: 11 pages', B), KP({ on: 0, now: [] })) + part(N(11).map(function (p) { return t.mini(px(p), A, 41, 82, p < 10 ? dead(p) : t.all); }).join(''), KP({ on: 0, off: '4@bin' })) + part('<g opacity=".25">' + N(11).map(function (p) { return t.mini(px(p), A, 41, 82, p < 10 ? dead(p) : t.all); }).join('') + '</g>', KP({ on: 4, wait: '@bin' }));
    s += part(text(X, Q - 20, 'The new book: 7 pages', B), KP({ on: 1, wait: '@new' })) + N(7).map(function (p) { return part(t.mini(px(p), Q, 41, 82, t.all), KP({ on: 1, wait: L(1, '@copies') + p * 170 })); }).join('');
    s += part(arrow('M' + (X + 330) + ',260 V360', [X + 330, 373], NAVY, { a: 90 }), { on: 1, cls: 'draw keep', wait: '@copies' }) + part(label(0, 312, 'Only the live lines', null, { left: X + 60 }), { on: 1, now: ['1@live'], wait: '@live' });
    s += part(label(0, 524, 'Space for two books', null, { left: X }), { on: 3, now: ['3@space'], wait: '@space' }) + part(label(0, 524, 'Old book: gone', null, { left: X + 270 }), { on: 4, now: ['4@bin'], wait: '@bin+350' });
    return { s: s, go: { 4: function (mv) { var a = L(4, '@goes', 0), z = L(4, '@paper', 0); k.fly('old4', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [Math.max(z, a + 500), [IN[0] * .75, IN[1] - 34], 1, 'ease-in'], [Math.max(z, a + 500) + 300, IN, 0]]); } } };
  };

  // the tower of segments in full size: each slab has its live part and two parts that can die
  var TX = 300, TW = 420, TY = 556, TS = 41, G = { rx: -8, ry: -12 }, seg = function (i) { return { x: TX, y: TY - i * TS }; };
  var PC = [['l', .6, 'sky'], ['c', .1, 'sky'], ['d', .3, 'sky']];
  function pose(i, j) { var P = Object.assign(seg(i), G), x0 = [0, .6, .7][j]; return v.on(P, { x: -TW / 2 + (x0 + PC[j][1] / 2) * TW, y: 0, z: 0 }); }

  // step 8: count the rows
  S[8] = function () {
    k.dir = 'card-app';
    var s = '', RX = 700, W = 484, h = '';
    N(10).forEach(function (i) { PC.forEach(function (p, j) { var q = 'q6' + p[0] + i, wd = p[1] * TW - 3; h += t.slab(q, j ? '' : 'Segment ' + (i + 1), wd, 36, 'sky', { d: 44, fs: 20, r: 7 }) + (j ? t.slab(q + 'x', '', wd, 36, 'slate', { d: 44, r: 7 }) : ''); }); });
    h += t.slab('q6n', 'Segment 11: 1,000 new rows', TW - 3, 36, 'blue', { d: 44, fs: 20, r: 7 });
    s += v.scene(h, { on: 0 }, 'c6', t.CAM) + w.term(96, 118, 560, 170, 'A small program', { on: 1, off: 2, now: [], wait: 300 }) + w.typ('ty8', 108, 196, 536, '$ uv run python segment_sim.py', { on: 1, off: 2, now: ['1@program'], wait: 300 }, L(1, '@program', 0) - 100, 44) + part(label(376, 336, 'It works like such a database'), { on: 1, off: 2, now: ['1@database'], wait: '@database' }) + w.note(96, 626, 'Counted by segment_sim.py, the program of this page', { on: 1, wait: '@program' });
    var row = function (y, a, vals, c) { return part('<rect class="hl" x="' + (RX + 12) + '" y="' + (y - 32) + '" width="' + (W - 24) + '" height="52" rx="10"/><rect x="' + (RX + 26) + '" y="' + (y - 18) + '" width="24" height="24" rx="7" fill="' + c + '"/>' + text(RX + 66, y + 2, a, B), KP({ on: 2, now: vals.map(function (q) { return q[1] + q[2]; }), wait: '@ten' })) + vals.map(function (q, i) { var n = vals[i + 1]; return part(text(RX + W - 28, y + 4, q[0], { a: 'end', s: 'font-weight:700;font-size:30px' }), KP(Object.assign({ on: q[1], wait: q[2] }, n ? { off: n[1] + n[2] } : {}))); }).join(''); };
    s += part('<rect class="sheet" x="' + RX + '" y="118" width="' + W + '" height="244" rx="14"/>' + text(RX + 26, 160, 'Rows in the store', B), KP({ on: 2, wait: 0 }));
    s += row(222, 'Live', [['10,000', 2, '@ten'], ['7,000', 3, '@three']], '#B4CDF6') + row(278, 'Dead', [['0', 2, '@fill'], ['3,000', 3, '@tombstone'], ['4,000', 4, '@dead']], '#B4C1D6') + row(334, 'Stored', [['10,000', 2, '@segments'], ['11,000', 4, '@adds']], NAVY);
    s += u.duo(RX, 392, W, 'A delete', 'The row stays, with a tombstone', { on: 3, now: ['3@tombstone'], wait: '@deletes' }, '#8FA3C2') + u.duo(RX, 494, W, 'A change', 'One dead row, and one new row', { on: 4, now: ['4@new'], wait: '@changes' }, '#5B91E6');
    s += part(label(RX + W / 2, 616, '36% dead: each search steps over them'), { on: 6, now: ['6@third'], wait: '@third' });
    var go = {}; N(7).forEach(function (n) { go[n] = function (mv) {
      N(10).forEach(function (i) { PC.forEach(function (p, j) { var id = 'q6' + p[0] + i, Q = pose(i, j), g = j && n >= (j === 2 ? 3 : 4); put(id, n >= 2 ? (g ? off(Q) : Q) : off(Q)); if (j) put(id + 'x', g ? Q : off(Q)); });
        if (n === 2) PC.forEach(function (p, j) { v.move('q6' + p[0] + i, mv, v.drop(pose(i, j), L(2, '@ten') + i * 150, 460, 110)); });
        [[3, 2, '@tombstone'], [4, 1, '@dead']].forEach(function (q) { if (n !== q[0] || !mv) return; var Q = pose(i, q[1]), id = 'q6' + PC[q[1]][0] + i, a = L(n, q[2], n === 3 ? 900 : 300) + i * 70, way = [[0, Q], [a, Q, v.IO], [a + 260, Object.assign({}, Q, { z: 40 }), v.IO], [a + 640, Q]]; v.move(id, true, way); v.tint(id, id + 'x', way, a + 40, 260); }); });
      var T = Object.assign(seg(10), G); put('q6n', n >= 4 ? T : off(T)); if (n === 4) v.move('q6n', mv, v.drop(T, L(4, '@adds'), 700, 60));
    }; });
    return k.typed({ s: s, dy: 2, go: go }, 6);
  };

  // step 9: the copy. The ten old segments have 6,000 live rows: they become six full ones. Segment 11 has no dead row, so it stays as it is (segment_sim.py: 10 rebuilt, 7 left)
  S[9] = function () {
    var s = '', AX = 268, BX = 1012, W = 300, H = 32, SY = 548, ST = 36, h = '', A = function (i) { return { x: AX, y: SY - i * ST, rx: -8, ry: -12 }; }, NB = function (i) { return { x: BX, y: SY - i * ST, rx: -8, ry: -12 }; }, LW = .6 * W;
    N(10).forEach(function (i) { h += t.slab('a7' + i, '', LW - 3, H, 'sky', { d: 44, r: 7 }) + t.slab('x7' + i, '', .4 * W - 2, H, 'slate', { d: 44, r: 7 }); }); h += t.slab('a710', 'Segment 11', W, H, 'blue', { d: 44, fs: 20, r: 7 }); N(6).forEach(function (i) { h += t.slab('b7' + i, 'Only live rows', W, H, 'mint', { d: 44, fs: 20, r: 7 }); }); h += v.solid('j7', 'Copy job', 188, 104, 'white', { d: 70, fs: 26, r: 22, sub: 'compaction' });
    s += v.scene(h, { on: 0 }, 'c7', t.CAM) + part(text(AX - 160, 140, 'Before: 11 segments', B), KP({ on: 0, now: [] })) + part(text(BX - 160, 140, 'After: 7 segments', B), KP({ on: 5, now: ['5@seven'], wait: '@seven' }));
    s += part(label(640, 200, 'Not after each delete'), { on: 1, off: 4, now: ['1@not'], wait: '@not' }) + part(label(640, 446, 'Limit in Qdrant: 20% dead'), { on: 3, now: ['3@twenty', '4@over'], wait: '@limit' });
    s += w.ar('M452,330 H522', [536, 330], { on: 2, wait: '@looks' }) + w.ar('M746,330 H812', [826, 330], { on: 4, wait: '@copies' }, GREEN);
    s += part(label(AX, 612, 'Ten of them: about 40% dead'), { on: 2, now: ['2@dead'], wait: '@dead' }) + part(label(640, 540, '6 new ones + segment 11 = 7'), { on: 5, off: 6, now: ['5@seven'], wait: '@seven' }) + part(label(BX, 612, 'No dead row'), { on: 5, now: ['5@no'], wait: '@no' }) + u.duo(500, 500, 280, 'Only 5% deleted?', 'The dead rows stay', { on: 6, now: [6], wait: '@five' }, '#C07F6E');
    var J = { x: 640, y: 328, rx: -8, ry: -12 }, pa = function (i) { return v.on(A(i), { x: -W / 2 + LW / 2, y: 0, z: 0 }); }, pxx = function (i) { return v.on(A(i), { x: W / 2 - .2 * W, y: 0, z: 0 }); }, go = {};
    N(7).forEach(function (n) { go[n] = function (mv) {
      put('j7', n >= 2 ? J : off(J)); N(10).forEach(function (i) { put('a7' + i, n >= 4 ? off(pa(i)) : pa(i)); put('x7' + i, n >= 4 ? off(pxx(i)) : pxx(i)); }); put('a710', n >= 4 ? NB(6) : A(10)); N(6).forEach(function (i) { put('b7' + i, n >= 4 ? NB(i) : off(NB(i))); });
      if (n === 2) v.move('j7', mv, v.drop(J, L(2, '@background'), 700, 120)); if (n === 3) t.up(mv, 'j7', J, L(3, '@limit'));
      if (n === 4 && mv) { var a = L(4, '@copies'), e = L(4, '@removes'); N(6).forEach(function (i) { var c = a + i * 230; v.move('b7' + i, true, [[0, off({ x: 640, y: 330, rx: -8, ry: -12, s: .4 })], [c, off({ x: 640, y: 330, rx: -8, ry: -12, s: .4 })], [c + 100, { x: 700, y: 320, z: 60, rx: -8, ry: -12, s: .6 }, v.IO], [c + 720, NB(i)]]); });
        N(10).forEach(function (i) { [['a7' + i, pa(i)], ['x7' + i, pxx(i)]].forEach(function (q) { v.move(q[0], true, [[0, q[1]], [e + i * 50, q[1]], [e + i * 50 + 450, off(q[1], { y: q[1].y + 30 })]]); }); }); v.move('a710', true, [[0, A(10)], [e, A(10), v.IO], [e + 420, { x: 640, y: 256, z: 60, rx: -8, ry: -12 }, v.IO], [e + 840, NB(6)]]); }
    }; });
    s += part('<rect x="' + (AX - 160) + '" y="170" width="330" height="404" rx="18" fill="none" stroke="#B9C6DA" stroke-width="2" stroke-dasharray="7 7"/>' + text(AX, 376, 'Free again', { a: 'middle', s: 'font-weight:650;fill:#4C7A57' }), KP({ on: 4, wait: L(4, '@removes') + 700 }));
    return { s: s, dy: 2, go: go };
  };

})();

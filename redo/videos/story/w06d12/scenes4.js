/* Steps 10 to 13, 16 and 17: one query for each hop, the rounds by hand, a circle, the real query, a hub, a limit for a hub. The rounds: labs/w06/walk_steps.py. The paths: labs/w06/hub_cost.py */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, g = k.g12, n = k.nums, C = n.C, C2 = k.tokd, KP = w.KP, part = k.part, text = k.text, L = g.L, B = g.B, M = g.M, X = 96, K = C2.k, q = C2.s, GR = '#3F8F5F', RED = '#C0583F', VI = '#84749B', BL = '#4B7BD0', TE = '#5E9698', BLUE = '#8DA3C4';
  var LK = [['Orchard Water', 'ClearPath'], ['RiverPay', 'Harbor Bank'], ['ClearPath', 'Cedar Bank']];
  // the table with the three links, always at the same place. hl: the lights of the rows
  function links(hl) {
    var T = n.table({ x: X, y: 112, w: 462, head: 56, rh: 60, cols: [{ t: 'From', x: 24, w: 184 }, { t: 'To', x: 252, w: 184 }], rows: ['', '', ''] });
    T.all = T.sheet({ on: 0 }) + T.names({ on: 0 }, hl) + [0, 1].map(function (c) { return part(text(T.mid(c), 149, ['From', 'To'][c], M), KP({ on: 0 })); }).join('') + LK.map(function (r, i) { return r.map(function (s, c) { return part(n.chip(T.X(c), T.Y(i), 184, s, g.COL[s]), KP({ on: 0 })) + (c ? '' : w.ar('M' + (X + 214) + ',' + T.Y(i) + ' h20', [X + 246, T.Y(i)], { on: 0 }, '#8793AC')); }).join(''); }).join('');
    return T;
  }

  // step 10: two queries, only the name is different
  S[10] = function () {
    var s = '', T = links([['3@link', '3@starts'], [], ['4@link', '4@starts', '5@link']]), QX = 600, QW = 400, RX = 1110, qy = [112, 292], nm = ['Orchard Water', 'ClearPath'], res = ['ClearPath', 'Cedar Bank'];
    s += T.all + part('<rect class="own" x="' + (X - 5) + '" y="107" width="472" height="266" rx="16" fill="none" stroke="#4680DB" stroke-width="3.5"/>', KP({ on: 2, off: 3, wait: '@table' }));
    s += h.duo(QX, 112, 584, 'The question', 'Which bank gets the money for Orchard Water?', { on: 1, off: 3, now: ['1@program'], wait: 0 }, BLUE) + h.duo(QX, 232, 584, 'The plan', 'One link after the other, step by step', { on: 1, off: 3, now: ['1@step', '2@queries'], wait: '@query' }, BL);
    var pr = { on: 0, off: 3 }; s += w.txt(X, 470, 'The walk', pr, B) + [['Orchard Water', 210, 190], ['ClearPath', 640, 160], ['Cedar Bank', 1070, 160]].map(function (z, i) { return g.name(z[1] + (i ? 0 : 30), 530, z[2], z[0], pr) + (i ? w.ar('M' + (i === 1 ? 350 : 734) + ',530 H' + (i === 1 ? 534 : 964), [i === 1 ? 546 : 976, 530], pr, '#8793AC') + w.txt(i === 1 ? 446 : 855, 512, 'hop ' + i, pr, M) : ''); }).join('');
    nm.forEach(function (m, i) {
      var on = 3 + i, y = qy[i], o = { on: on, wait: i ? '@second' : '@first' };
      s += w.ide(QX, y, QW, 150, 'Query ' + (i + 1), o) + w.src(QX + 8, y + 82, QW - 16, 1, K('SELECT') + ' dst ' + K('FROM') + ' links', o) + part('<rect class="own" x="' + (QX + 60) + '" y="' + (y + 104) + '" width="' + (12 * (m.length + 15) + 12) + '" height="32" rx="6" fill="#4B7BD0" fill-opacity="0"/>', KP(o)) + w.src(QX + 8, y + 120, QW - 16, 2, K('WHERE') + ' src = ' + q("'" + m + "'") + ';', Object.assign({}, o, { wait: i ? '@name' : '@starts' }));
      s += part('<rect class="own" x="' + (QX + 8 + 58 + 12 * 12 - 6) + '" y="' + (y + 102) + '" width="' + (12 * (m.length + 2) + 5) + '" height="36" rx="8" fill="none" stroke="#76A7F0" stroke-width="3.5"/>', KP({ on: 7, wait: '@name' }));
      s += w.ar('M' + (QX + QW + 8) + ',' + (y + 75) + ' h14', [QX + QW + 34, y + 75], { on: i ? 5 : 3, wait: i ? '@one' : '@finds' }) + w.txt(RX, y + 34, 'Result', { on: i ? 5 : 3, wait: i ? '@one' : '@finds' }, { a: 'middle', c: 'k' }) + g.name(RX, y + 75, 148, res[i], { on: i ? 5 : 3, now: i ? ['5@cedar'] : ['3@clearpath', '4@name', '8@result'], wait: i ? '@cedar' : '@clearpath' });
    });
    // the name goes from the first result into the second query: by hand, and at the end by the program
    s += w.ar('M1110,216 C1110,290 976,240 976,350 C976,392 976,410 966,411', [954, 412], { on: 4, off: 8, wait: '@puts' }, '#8793AC', { a: 180, dash: 1 }) + w.ar('M1110,216 C1110,290 976,240 976,350 C976,392 976,410 966,411', [954, 412], { on: 8, wait: '@result' }, GR, { a: 180, w: 3.4 });
    s += w.ltag('Two queries: the right bank', X, 420, { on: 5, now: ['5@right'], wait: '@two' });
    s += part('<rect class="own" x="' + QX + '" y="472" width="' + QW + '" height="68" rx="12" fill="#F6F9FE" stroke="#8DA3C4" stroke-width="2" stroke-dasharray="7 6"/>' + text(QX + 24, 514, 'Query 3, with one more name', B), KP({ on: 6, wait: '@third' })) + w.ltag('Somebody copies each name by hand', X, 484, { on: 6, now: ['6@copy'], wait: '@copy' });
    s += w.ltag('Only the name is different', QX, 586, { on: 7, now: ['7@different'], wait: '@only' }) + w.ltag('The program can put it in', X, 586, { on: 8, now: ['8@program'], wait: '@program' });
    return { s: s };
  };

  // step 11: the same table, and one line for each round
  S[11] = function () {
    var s = '', T = links([['3@fits'], ['7@riverpay'], ['4@fits']]), R = n.table({ x: 600, y: 112, w: 584, head: 56, rh: 60, cols: [{ t: 'Round', x: 24, w: 60 }, { t: 'Name that goes in', x: 124, w: 190 }, { t: 'New name', x: 368, w: 190 }], rows: ['', '', ''] }), cell = function (r, c, name, o) { return g.name(R.mid(c), R.Y(r), 184, name, o); };
    s += T.all + T.frame('fr11', { on: 3, off: '3@fits', wait: '@compares' }) + T.frame('fr12', { on: 5, off: 7, wait: '@which' });
    s += R.sheet({ on: 0 }) + R.colhl(1, ['1@takes']) + R.colhl(2, ['1@new']) + [0, 1, 2].map(function (c) { return part(text(R.mid(c), 149, ['Round', 'Goes in', 'New name'][c], M), KP({ on: 0 })); }).join('');
    s += [0, 1, 2].map(function (r) { return R.put(r, 0, r + 1, { on: r ? r + 3 : 1, wait: r ? 0 : '@rounds' }, 1); }).join('');
    s += g.open(R.mid(1), R.Y(0), 184, { on: 1, off: '2@orchard', wait: '@round' }) + g.open(R.mid(2), R.Y(0), 184, { on: 1, off: '3@clearpath', wait: '@new' }) + cell(0, 1, 'Orchard Water', { on: 2, now: ['2@orchard', '3@name'], wait: '@orchard' }) + cell(0, 2, 'ClearPath', { on: 3, now: ['3@clearpath'], wait: '@clearpath' });
    var into = function (r, on, a) { var y0 = R.Y(r - 1), y1 = R.Y(r), x0 = 600 + 368 + 3, x1 = 600 + 124 + 187; return w.ar('M' + (x0 - 2) + ',' + (y0 + 8) + ' C' + (x0 - 30) + ',' + (y0 + 14) + ' ' + (x1 + 32) + ',' + (y1 - 14) + ' ' + (x1 + 16) + ',' + (y1 - 7), [x1 + 5, y1 - 2], { on: on, wait: a }, '#8793AC', { a: 155 }); };
    s += into(1, 4, '@clearpath') + cell(1, 1, 'ClearPath', { on: 4, now: ['4@clearpath'], wait: L(4, '@clearpath', 150) }) + cell(1, 2, 'Cedar Bank', { on: 4, now: ['4@cedar'], wait: '@cedar' });
    s += into(2, 5, '@cedar') + cell(2, 1, 'Cedar Bank', { on: 5, now: ['5@cedar'], wait: L(5, '@cedar', 150) }) + g.open(R.mid(2), R.Y(2), 184, { on: 5, off: '6@no', wait: '@which' }) + part(n.chip(R.mid(2) - 92, R.Y(2), 184, 'nothing', 0), KP({ on: 6, off: '8@finds', now: ['6@nothing'], wait: '@no' }));
    s += w.ltag('Nothing new: stop', 952, 420, { on: 6, off: 8, now: ['6@stops'], wait: '@nothing' }) + part('<rect class="own" x="' + (T.X(1) - 6) + '" y="' + (T.Y(1) - 26) + '" width="196" height="52" rx="13" fill="none" stroke="#C0583F" stroke-width="3.5"/>', KP({ on: 7, off: 8, wait: '@harbor' })) + w.ltag('Never reached: no round has “RiverPay”', X, 420, { on: 7, off: 8, now: ['7@never'], wait: '@reached' });
    // one more link
    var ny = 440, o8 = { on: 8, wait: '@add' };
    s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (ny - 40) + '" width="474" height="80" rx="17"/><rect class="sheet" x="' + X + '" y="' + (ny - 34) + '" width="462" height="68" rx="12"/>' + n.chip(T.X(0), ny, 184, 'Cedar Bank', g.COL['Cedar Bank']) + n.chip(T.X(1), ny, 184, 'a new place', '#5E6B85'), KP(Object.assign({ now: ['8@link'] }, o8))) + w.ar('M' + (X + 214) + ',' + ny + ' h20', [X + 246, ny], o8, '#8793AC') + w.txt(X, 506, 'One more link', o8, { c: 'k' }) + g.name(R.mid(2), R.Y(2), 184, 'a new place', { on: 8, now: ['8@place#2'], wait: '@finds' }, '#5E6B85');
    // the names that the walk has reached
    var Z = [['Orchard Water', 2, '@list', 190], ['ClearPath', 3, L(3, '@clearpath', -150), 150], ['Cedar Bank', 4, L(4, '@cedar', 100), 150], ['a new place', 8, L(8, '@finds', 200), 160]], x = 292;
    s += w.txt(X, 588, 'The walk so far', { on: 1, wait: '@rounds' }, B) + Z.map(function (z, i) { var r = (i ? w.ar('M' + (x - 38) + ',580 h16', [x - 10, 580], { on: z[1], wait: z[2] }, '#8793AC') : '') + g.name(x + z[3] / 2, 580, z[3], z[0], { on: z[1], now: i ? [] : ['2@list'], wait: z[2] }, z[0] === 'a new place' ? '#5E6B85' : 0); x += z[3] + 48; return r; }).join('') + w.txt(X, 632, 'The list at the start has one name', { on: 2, off: 3, wait: '@list' }, { c: 'k' });
    var e = 'cubic-bezier(.4,0,.3,1)';
    return { s: s, go: { 3: function (mv) { var a = L(3, '@compares'), b = L(3, '@fits'), d = Math.max(200, (b - a) / 3.4); k.fly('fr11', mv, mv ? [[0, T.way(0), 1], [a + d, T.way(0), 1, e], [a + d + 250, T.way(1), 1], [a + 2 * d, T.way(1), 1, e], [a + 2 * d + 250, T.way(2), 1]] : [[0, T.way(2), 1]]); }, 5: function (mv) { var a = L(5, '@which'); k.fly('fr12', mv, mv ? [[0, T.way(0), 1], [a + 350, T.way(0), 1, e], [a + 600, T.way(1), 1], [a + 950, T.way(1), 1, e], [a + 1200, T.way(2), 1]] : [[0, T.way(2), 1]]); }, 6: function () { k.fly('fr12', false, [[0, T.way(2), 1]]); } } };
  };

  // step 12: a link that goes back, the path, and a limit
  S[12] = function () {
    var s = '', Y = 206, XS = g.XS, I = ['Orchard Water', 'ClearPath', 'Cedar Bank'].map(function (z, i) { return g.ent('n' + i, z, XS[i], Y, 0, 0); });
    s += w.ar('M357,' + Y + ' H503', [515, Y], { on: 0 }) + w.ar('M767,' + Y + ' H913', [925, Y], { on: 0, now: ['2@cedar'] }) + w.ar('M600,268 C560,322 320,322 264,276', [254, 267], { on: 1, now: ['1@orchard', '2@orchard', '6@leads'], wait: '@clearpath' }, RED, { a: 222, w: 3.2 }) + w.txt(436, 338, 'the new link', { on: 1, wait: '@clearpath' }, { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) + g.pin('p12', { on: 2, off: 5, wait: 0 }) + g.pin('p12b', { on: 5, off: 7, wait: 0 });
    // the rounds with no path
    var T = n.table({ x: X, y: 366, w: 560, head: 48, rh: 46, cols: [{ t: 'Round', x: 24, w: 60 }, { t: 'Goes in', x: 120, w: 184 }, { t: 'New name', x: 348, w: 184 }], rows: ['', '', '', ''] }), o0 = { on: 2, off: 5, wait: 0 }, nm = function (r, c, z, o, f) { return part('<rect class="hl' + (f ? ' hbad' : '') + '" x="' + (T.X(c) - 5) + '" y="' + (T.Y(r) - 22) + '" width="194" height="44" rx="11"/>' + n.chip(T.X(c), T.Y(r), 184, z, g.COL[z], 36), KP(o)); };
    s += T.sheet(o0) + [0, 1, 2].map(function (c) { return T.head(c, o0, ['Round', 'Goes in', 'New name'][c]); }).join('') + [[0, 2, 2, '@two'], [2, 3, 3, '@three'], [3, 4, 3, '@again']].map(function (r) { return T.put(r[0], 0, r[1], { on: r[2], off: 5, wait: r[3] }, 1); }).join('');
    s += nm(0, 1, 'ClearPath', { on: 2, off: 5, wait: '@clearpath' }) + nm(0, 2, 'Cedar Bank', { on: 2, off: 5, wait: '@cedar' }) + nm(1, 2, 'Orchard Water', { on: 2, off: 5, now: ['2@again'], wait: '@orchard' }, 1) + nm(2, 1, 'Orchard Water', { on: 3, off: 5, wait: '@orchard' }) + nm(2, 2, 'ClearPath', { on: 3, off: 5, wait: '@clearpath' }) + nm(3, 1, 'ClearPath', { on: 3, off: 5, wait: '@again' }) + nm(3, 2, 'Orchard Water', { on: 3, off: 5, wait: L(3, '@again', 250) });
    s += w.ltag('This never ends', 700, 432, { on: 3, off: 4, now: ['3@never'], wait: '@never' }) + h.duo(700, 380, 484, 'Each row keeps its path', 'All the names on the way to it', { on: 4, off: 7, now: ['4@path'], wait: '@row' }, BL) + h.duo(700, 380, 484, 'Stop 1: the path', 'It stops a circle', { on: 7, now: ['7@stops'], wait: '@path' }, TE);
    // round two again, with the path
    var o5 = { on: 5, off: 7, wait: 0 }, py = 452, ch = function (x, z, o) { return g.name(x, py, 184, z, o); };
    s += part('<rect class="sheet" x="' + X + '" y="380" width="560" height="206" rx="12"/>' + text(X + 24, 414, 'Round 2: the path', B), KP(o5)) + ch(X + 116, 'Orchard Water', { on: 5, off: 7, now: ['5@orchard', '6@already'], wait: '@orchard' }) + w.ar('M' + (X + 214) + ',' + py + ' h20', [X + 246, py], { on: 5, off: 7, wait: '@then' }, '#8793AC') + ch(X + 344, 'ClearPath', { on: 5, off: 7, wait: '@clearpath' });
    s += w.txt(X + 24, 538, 'New name', { on: 6, off: 7, wait: '@new' }, B) + ch0(X + 344, 530, 'Orchard Water', { on: 6, off: 7, wait: '@orchard' }) + w.no(X + 470, 530, { on: 6, off: 7, wait: '@drops' }) + w.ltag('Already in the path: the row is dropped', 700, 530, { on: 6, off: 7, now: ['6@already', '6@drops'], wait: '@already' });
    function ch0(x, y, z, o) { return part('<rect class="own" x="' + (x - 97) + '" y="' + (y - 25) + '" width="194" height="50" rx="12" fill="none" stroke="#C0583F" stroke-width="3.5"/>' + n.chip(x - 92, y, 184, z, g.COL[z]), KP(o)); }
    // two stops
    s += part(text(X, 414, 'New names, on and on', B), KP({ on: 7, wait: '@walk' })) + [0, 1, 2, 3, 4, 5].map(function (i) { return part('<rect class="own" x="' + (X + i * 78) + '" y="438" width="48" height="36" rx="9" fill="#8793AC" fill-opacity="' + (1 - i * .14) + '"/>', KP({ on: 7, wait: L(7, '@on', i * 170) })) + w.ar('M' + (X + 53 + i * 78) + ',456 h6', [X + 72 + i * 78, 456], { on: 7, wait: L(7, '@on', i * 170 + 80) }, '#8793AC', { k: .8 }); }).join('');
    s += h.duo(700, 496, 484, 'Stop 2: a limit for the hops', 'Never more rounds than this limit', { on: 8, now: ['8@limit'], wait: '@second' }, TE) + part('<path class="own" d="M' + (X + 146) + ',428 v56" stroke="#3F8F5F" stroke-width="5" stroke-linecap="round"/>', KP({ on: 8, wait: '@limit' }));
    s += [['2 hops', 'limit 2', 9, 530], ['3 hops', 'limit 3', 10, 594]].map(function (z) { var y0 = z[3], x0 = X + 210; return w.txt(X, y0 + 8, z[2] === 9 ? 'Now' : 'More hops', { on: z[2], wait: z[2] === 9 ? '@two' : '@three' }, B) + part(n.chip(x0, y0, 130, z[0], BL, 40), KP({ on: z[2], wait: z[2] === 9 ? '@two' : '@three' })) + w.ar('M' + (x0 + 138) + ',' + y0 + ' h34', [x0 + 184, y0], { on: z[2], wait: '@limit' }, '#8793AC') + part(n.chip(x0 + 192, y0, 130, z[1], TE, 40), KP({ on: z[2], wait: '@limit' })); }).join('');
    var y = Y - 60, at = function (id, x) { return function () { g.jump(id, false, y, [[0, x]]); }; };
    var D = k.blocks('c12', I, { on: 0 }, [2800, '50% 35%']);
    return { s: s + D.s, go: D.all(10, { 2: function (mv) { g.jump('p12', mv, y, mv ? [[0, XS[1]], [L(2, '@orchard'), XS[0]]] : [[0, XS[0]]]); }, 3: function (mv) { g.jump('p12', mv, y, mv ? [[0, XS[0]], [L(3, '@clearpath'), XS[1]], [L(3, '@again'), XS[0]], [L(3, '@never'), XS[1]]] : [[0, XS[1]]]); }, 4: at('p12', XS[1]), 5: function (mv) { g.jump('p12b', mv, y, mv ? [[0, XS[0]], [L(5, '@then'), XS[1]]] : [[0, XS[1]]]); }, 6: at('p12b', XS[1]) }) };
  };

  // step 13: the walk as one real query. The short form has no path
  S[13] = function () {
    var s = '', Y = 178, XS = g.XS, N = ['Orchard Water', 'ClearPath', 'Cedar Bank'], bt = [3, 4, 4], wd = ['@orchard', '@clearpath', '@cedar'], EY = 296, EW = 640;
    var I = N.map(function (z, i) { return g.ent('n' + i, z, XS[i], Y, bt[i], L(bt[i], wd[i]), i ? {} : { hop: [[3, L(3, '@orchard') + 900]] }); });
    s += w.ar('M357,' + Y + ' H503', [515, Y], { on: 3, wait: '@link' }) + w.ar('M767,' + Y + ' H913', [925, Y], { on: 4, wait: '@again' }) + w.txt(436, Y - 24, 'hop 1', { on: 3, now: ['3@link'], wait: '@link' }, M) + w.txt(846, Y - 24, 'hop 2', { on: 4, now: ['4@again'], wait: '@again' }, M);
    s += [['Round 1', 'Orchard Water', 'ClearPath'], ['Round 2', 'ClearPath', 'Cedar Bank']].map(function (z, i) { var x = [X, 660][i], o = { on: 0, off: 3, now: ['1@rounds'] }; return part('<rect class="hl" x="' + (x - 6) + '" y="132" width="536" height="92" rx="17"/><rect class="sheet" x="' + x + '" y="138" width="524" height="80" rx="12"/>' + text(x + 22, 186, z[0], B) + n.chip(x + 126, 178, 176, z[1], g.COL[z[1]]) + n.chip(x + 340, 178, 164, z[2], g.COL[z[2]]), KP(o)) + w.ar('M' + (x + 308) + ',178 h14', [x + 334, 178], { on: 0, off: 3 }, '#8793AC'); }).join('') + h.duo(760, EY, 424, 'A recursive query', 'It starts again from its own result', { on: 2, off: 3, now: ['2@recursive'], wait: '@recursive' }, BL);
    s += w.ide(X, EY, EW, 290, 'walk.sql', { on: 1, now: ['1@query'], wait: '@writes' }, 'SQL') + [[K('WITH RECURSIVE') + ' walk (name, hop, note) ' + K('AS') + ' (', 1, '@query', ['2@recursive']], ['  ' + K('SELECT') + ' ' + q("'Orchard Water'") + ', 0, ' + K('NULL::bigint'), 1, '@postgres', ['3@starts']], ['  ' + K('UNION ALL SELECT') + ' dst, hop + 1, note_id', 2, '@result', ['4@same', '6@number']], ['  ' + K('FROM') + ' walk ' + K('JOIN') + ' links ' + K('ON') + ' src = name', 2, L(2, '@result', 350), ['2@starts', '3@takes']], ['  ' + K('WHERE') + ' hop &lt; 2', 2, '@again', ['5@limit']], [') ' + K('SELECT') + ' * ' + K('FROM') + ' walk;', 2, L(2, '@again', 350), ['6@back']]].map(function (r, i) { return w.src(X + 10, EY + 82 + i * 36, EW - 20, i + 1, r[0], { on: r[1], now: r[3], wait: r[2] }); }).join('') + w.note(X, 622, 'Short form: the full query of the page also has the path', { on: 2, wait: 0 });
    var T = n.table({ x: 760, y: EY, w: 424, head: 50, rh: 42, cols: [{ t: 'name', x: 20 }, { t: 'hop', x: 230, w: 64 }, { t: 'note', x: 326, w: 72 }], rows: N });
    s += T.sheet({ on: 3, wait: '@starts' }) + T.head(0, { on: 3, wait: '@starts' }) + T.head(1, { on: 3, wait: '@starts' }) + T.head(2, { on: 6, wait: '@number' }) + N.map(function (z, r) { var o = { on: bt[r], wait: L(bt[r], wd[r], 250) }; return part('<rect class="hl" x="772" y="' + (T.Y(r) - 19) + '" width="400" height="38" rx="8"/>' + text(780, T.Y(r) + 8.2, z, B), KP(Object.assign({ now: r ? ['4' + wd[r]] : ['3@orchard'] }, o))) + T.put(r, 1, r, o) + (r ? T.put(r, 2, r === 1 ? 50 : 79, { on: 6, wait: r === 1 ? '@number' : L(6, '@number', 250) }, 1) : ''); }).join('');
    s += part('<rect class="own" x="1078" y="' + (T.Y(1) - 21) + '" width="88" height="84" rx="12" fill="none" stroke="#4680DB" stroke-width="3.5"/>', KP({ on: 6, wait: '@numbers' })) + w.ltag('Two hops: stop', 760, 524, { on: 5, off: 7, now: ['5@stops'], wait: '@limit' });
    s += k.llmSmall(782, 550, { on: 7, now: ['7@model'], wait: '@model' }) + w.txt(822, 542, 'Notes 50 and 79', { on: 7, wait: '@notes' }, B) + w.txt(822, 576, 'go to the model', { on: 7, wait: '@notes' }, { c: 'k' }) + w.ar('M1010,550 H1022', [1034, 550], { on: 7, wait: '@answers' }) + g.name(1112, 550, 140, 'Cedar Bank', { on: 7, now: ['7@cedar'], wait: '@cedar' });
    var D = k.blocks('w7', I, { on: 0 }, [2800, '50% 30%']); return { s: s + D.s, go: D.all(7) };
  };
  k.llmSmall = function (x, y, o) { return part('<rect class="hl" x="' + (x - 34) + '" y="' + (y - 34) + '" width="68" height="68" rx="18"/>' + k.known('llm', x, y, 56), KP(o)); };

  // step 16: one hundred people around you, and then one shared computer
  S[16] = function () {
    var s = '', CX = 370, CY = 392, A = [], i, a, ring = function (N, rx, ry, off) { for (var j = 0; j < N; j++) { a = (off + j * 360 / N) * Math.PI / 180; A.push([CX + rx * Math.cos(a), CY + ry * Math.sin(a)]); } }, PX = 760, PC = [PX, CY];
    ring(3, 78, 74, -90); [-90, 30, 150].forEach(function (b) { [-34, 0, 34].forEach(function (d) { a = (b + d) * Math.PI / 180; A.push([CX + 150 * Math.cos(a), CY + 138 * Math.sin(a)]); }); }); ring(40, 212, 182, 4); ring(47, 266, 226, 0);
    var ln = function (p, z, o, c, wd) { return part('<path class="own" d="M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ' L' + z[0].toFixed(1) + ',' + z[1].toFixed(1) + '" stroke="' + c + '" stroke-width="' + wd + '"/>', KP(o)); }, dots = function (P, r, c, o) { return part('<g class="own">' + P.map(function (p) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="1.5"/>'; }).join('') + '</g>', KP(o)); };
    // 1: what a hub is
    for (i = 0; i < 20; i++) { a = i * 18 * Math.PI / 180; s += ln([CX, CY], [CX + 210 * Math.cos(a), CY + 180 * Math.sin(a)], { on: 1, off: 2, wait: L(1, '@many', i * 40) }, '#8DA3C4', 2.4) + dots([[CX + 210 * Math.cos(a), CY + 180 * Math.sin(a)]], 11, '#A9B8CF', { on: 1, off: 2, wait: L(1, '@many', i * 40) }); }
    s += part('<g class="own"><rect x="' + (CX - 72) + '" y="' + (CY - 30) + '" width="144" height="60" rx="16" fill="#4B7BD0"/></g>' + text(CX, CY + 8.2, 'One name', { a: 'middle', s: 'font-weight:650;fill:#fff' }), KP({ on: 1, off: 2, wait: '@one' })) + h.duo(780, 112, 404, 'Hub', 'One name with very many links', { on: 1, now: ['1@hub'], wait: '@hub' }, BL);
    // 2 to 4: you, three people, nine more
    s += A.slice(3, 12).map(function (p, j) { return ln(A[Math.floor(j / 3)], p, { on: 4, wait: L(4, '@second', j * 60) }, VI, 2.6); }).join('') + A.slice(0, 3).map(function (p, j) { return ln([CX, CY], p, { on: 3, wait: L(3, '@hop', j * 120) }, TE, 3.4); }).join('');
    A.forEach(function (p, j) { s += ln(p, PC, { on: 5, wait: L(5, '@link', j * 9) }, '#C9D2E1', 1.3); });
    s += ln([CX, CY], PC, { on: 6, wait: '@computer' }, RED, 4) + dots(A, 9, '#C3CDDE', { on: 2, wait: '@hundred' });
    s += A.slice(0, 3).map(function (p, j) { return dots([p], 14, TE, { on: 3, wait: L(3, '@reaches', j * 160) }); }).join('') + A.slice(3, 12).map(function (p, j) { return dots([p], 12, VI, { on: 4, off: '8@ninety', wait: L(4, '@reaches', j * 90) }); }).join('');
    for (i = 0; i < 9; i++) s += dots(A.slice(3).filter(function (_, j) { return j % 9 === i; }), 11, RED, { on: 8, wait: L(8, '@ninety', i * 90) });
    s += part('<g class="own"><circle cx="' + CX + '" cy="' + CY + '" r="25" fill="#1E3566" stroke="#fff" stroke-width="2"/></g>' + text(CX, CY + 7.4, 'you', { a: 'middle', s: 'font-weight:650;fill:#fff;font-size:21px' }), KP({ on: 2, wait: L(2, '@each') })) + part('<rect class="hl" x="' + (PX - 42) + '" y="' + (CY - 42) + '" width="84" height="84" rx="22"/>' + k.known('laptop', PX, CY, 68), KP({ on: 5, now: ['6@computer', '7@computer', '8@name'], wait: '@computer' })) + w.txt(PX, CY + 66, 'shared', { on: 5, wait: '@computer' }, M) + w.txt(PX, CY + 94, 'computer', { on: 5, wait: '@computer' }, M);
    s += w.txt(96, 130, '100 people, 3 links each', { on: 2, now: ['2@hundred'], wait: '@hundred' }, B);
    // the count
    var RXX = 860, ey = [282, 372];
    s += w.txt(RXX, 252, 'Hop 1', { on: 3, wait: '@first' }, B) + g.name(RXX + 40, 292, 72, 3, { on: 3, now: ['3@three', '6@three'], wait: '@three' }, TE) + w.txt(RXX + 92, 300, 'people', { on: 3, wait: '@three' }) + w.txt(RXX + 176, 300, '+ computer', { on: 6, now: ['6@computer'], wait: '@computer' }, B);
    s += w.txt(RXX, 358, 'Hop 2, from your three people', { on: 4, off: 99, wait: '@second' }, B) + n.eq(RXX + 4, 398, [{ v: 3, c: TE, o: { wait: '@three#2' } }, '×', { v: 3, c: VI, o: { wait: '@three#3' } }, '=', { v: 9, big: 1, o: { wait: '@nine' } }], { on: 4 });
    s += w.txt(RXX, 464, 'Hop 2, from the computer', { on: 7, wait: '@hop' }, B) + g.open(RXX + 46, 504, 84, { on: 7, off: '8@ninety', wait: '@what' }) + g.name(RXX + 46, 504, 84, 99, { on: 8, now: ['8@ninety'], wait: '@ninety' }, RED) + w.txt(RXX + 104, 512, 'all other people', { on: 8, wait: '@people' });
    s += w.ltag('Everybody: this says nothing', RXX - 20, 580, { on: 9, now: ['9@nothing'], wait: '@everybody' });
    return { s: s };
  };

  // step 17: a real count with 2,000 people, on one scale
  S[17] = function () {
    k.dir = 'help-bot';
    var s = '', BX = 520, BW = 460, MAX = 14030, T = n.table({ x: X, y: 224, w: 1088, head: 54, rh: 64, cols: [{ t: '2,000 people, 3 links each', x: 24 }, { t: 'Paths with 3 hops', x: 424, w: 200 }], rows: ['No shared computer', 'With one shared computer', 'At most 10 links at each step'] });
    s += w.term(X, 108, 1088, 98, 'Terminal', { on: 1, wait: 0 }) + w.typ('ty17', X + 12, 178, 1064, '$ uv run python hub_cost.py', { on: 1, wait: 0 }, 120, 44);
    s += T.sheet({ on: 1, wait: '@test' }) + T.head(0, { on: 1, wait: '@people' }) + T.head(1, { on: 1, wait: '@paths' });
    [[35, 1, '@each', '@thirty', TE, '35'], [14030, 2, '@computer', '@fourteen', RED, '14,030'], [117, 5, '@ten', '@one', GR, '117']].forEach(function (z, r) {
      var on2 = [1, 3, 6][r], y = T.Y(r), wd = Math.max(4, BW * z[0] / MAX), o = { on: on2, wait: z[3] };
      s += part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 25) + '" width="1064" height="50" rx="8"/>' + text(X + 24, y + 8.2, T_ROWS[r]), KP({ on: z[1], now: [[], ['3@same'], ['6@same']][r], wait: z[2] })) + part('<rect x="' + BX + '" y="' + (y - 14) + '" width="' + BW + '" height="28" rx="6" fill="#EEF0F4"/>', KP({ on: z[1], wait: z[2] }));
      s += r ? g.open(1090, y, 120, { on: z[1], off: on2 + z[3], wait: z[2] }) : '';
      s += part('<clipPath id="b17c' + r + '"><rect class="own" x="' + BX + '" y="' + (y - 16) + '" width="' + BW + '" height="32"/></clipPath><g clip-path="url(#b17c' + r + ')"><g id="b17' + r + '"><rect x="' + BX + '" y="' + (y - 14) + '" width="' + wd + '" height="28" rx="' + Math.min(6, wd / 2) + '" fill="' + z[4] + '"/></g></g>', KP(o)) + g.name(1090, y, 120, z[5], Object.assign({ now: [on2 + z[3]] }, o), z[4]);
    });
    s += w.ltag('One computer, a link to each person', X, 530, { on: 2, off: 4, now: ['2@link'], wait: '@link' }) + w.ltag('It reached all the people', 620, 530, { on: 3, off: 4, now: ['3@all'], wait: '@reached' });
    s += h.duo(X, 496, 342, 'Limit the hops', 'Two or three', { on: 4, now: ['4@hops'], wait: '@limit' }, TE) + h.duo(462, 496, 356, 'Limit the links', 'At each step', { on: 4, now: ['4@links'], wait: '@limit#2' }, TE);
    s += part(text(850, 534, 'From the computer', B), KP({ on: 5, wait: '@computer' })) + part(n.chip(850, 572, 96, '2,000', RED), KP({ on: 5, wait: '@computer' })) + w.ar('M954,572 h24', [990, 572], { on: 5, wait: '@only' }, '#8793AC') + g.name(1050, 572, 96, '10', { on: 5, now: ['5@ten#2'], wait: '@ten#2' }, GR);
    s += w.ltag('The price: some links are missing', X, 624, { on: 7, now: ['7@misses'], wait: '@misses' }) + w.ltag('Keep the newest links', 520, 624, { on: 7, now: ['7@newest'], wait: '@choose' });
    return k.typed({ s: s, go: { 3: function (mv) { var a = L(3, '@fourteen'); k.fly('b171', mv, [[0, [-BW, 0], 1], [a, [-BW, 0], 1, 'cubic-bezier(.3,0,.3,1)'], [a + 1100, [0, 0], 1]]); } } }, 7);
  };
  var T_ROWS = ['No shared computer', 'With one shared computer', 'At most 10 links at each step'];
})();

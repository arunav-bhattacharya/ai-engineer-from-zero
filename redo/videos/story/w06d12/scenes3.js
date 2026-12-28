/* Steps 3 and 5 to 8: points for each note by hand, an entity, a link, a hop, a knowledge graph. The table of the points: labs/w06/walk_steps.py */
(function () {
  var k = KIT, S = k.S, w = k.work, h = k.hw, t = k.q12, g = k.g12, n = k.nums, C = n.C, KP = w.KP, part = k.part, text = k.text, L = g.L, B = g.B, M = g.M, X = 96, GR = '#3F8F5F', RED = '#C0583F', VI = '#84749B', BL = '#4B7BD0', TE = '#5E9698';

  // step 3: one point for each word of the question that stands in the note
  S[3] = function () {
    var s = '', qx = 270, qy = 150, Q0 = 'Which ', Q1 = 'bank settles the payments to ', T = n.table({ x: X, y: 208, w: 1088, head: 60, rh: 72, cols: [{ t: 'Note', x: 24 }, { t: 'Orchard Water', x: 640, w: 74, c: BL }, { t: 'Bank', x: 830, w: 74, c: TE }, { t: 'Points', x: 970, w: 74, c: '#1E3566' }], rows: ['', '', ''] }), tx = X + 24, ty = function (r) { return T.Y(r) + 8.2; };
    var N = [['Payments to ', 'Orchard Water', ' go through ', 'ClearPath', '.'], ['', 'ClearPath', ' settles its payments at ', 'Cedar Bank', '.'], ['', 'RiverPay', ' settles its payments at ', 'Harbor Bank', '.']];
    s += part('<rect class="hl" x="' + (X - 7) + '" y="105" width="1102" height="84" rx="17"/><rect class="sheet" x="' + X + '" y="112" width="1088" height="70" rx="12"/>' + text(X + 24, qy + 6, 'The question', B), KP({ on: 0, now: ['1@question', '2@question'] }));
    s += g.mark(qx, qy + 6, Q0 + Q1, 'Orchard Water', BL, { on: 2, wait: '@orchard' }) + g.mark(qx, qy + 6, Q0, 'bank', TE, { on: 2, wait: '@bank' }) + w.txt(qx, qy + 6, Q0 + Q1 + 'Orchard Water?', { on: 0 });
    s += T.sheet({ on: 0 }) + T.names({ on: 0 }, [['1@note', '4@first'], ['5@second', '6@note'], ['7@third']]) + T.head(0, { on: 0 }) + T.head(1, { on: 3, wait: '@point' }) + T.head(2, { on: 3, wait: L(3, '@point', 160) }) + T.head(3, { on: 3, wait: L(3, '@point', 320) });
    // the marks in the notes: the words of the question, and at the end the name that helps
    s += g.mark(tx, ty(0), N[0][0], 'Orchard Water', BL, { on: 4, wait: '@orchard' }) + g.mark(tx, ty(1), 'ClearPath settles its payments at Cedar ', 'Bank', TE, { on: 6, wait: '@bank' }) + g.mark(tx, ty(2), 'RiverPay settles its payments at Harbor ', 'Bank', TE, { on: 8, wait: '@bank' });
    s += g.mark(tx, ty(0), N[0].slice(0, 3).join(''), 'ClearPath', VI, { on: 10, wait: '@clearpath' }, .34) + g.mark(tx, ty(1), '', 'ClearPath', VI, { on: 10, wait: L(10, '@clearpath', 200) }, .34);
    s += N.map(function (q, r) { return w.txt(tx, ty(r), q.join(''), { on: 0 }); }).join('');
    var ask = function (r, off) { return T.ask(r, 3, { on: 3, off: off, wait: L(3, '@point', 320 + r * 120) }); }, row = function (r, v, on, a, b) { return T.chip(r, 1, v[0], { on: on, wait: a }) + T.chip(r, 2, v[1], { on: on, wait: b }); };
    s += ask(0, '4@one') + ask(1, '6@one') + ask(2, '8@one') + row(0, [1, 0], 4, L(4, '@orchard', 250), L(4, '@clearpath')) + T.chip(0, 3, 1, { on: 4, wait: '@one' }) + row(1, [0, 1], 6, L(6, '@one', -350), L(6, '@one', -350)) + T.chip(1, 3, 1, { on: 6, wait: '@one' }) + T.ring(2, 3, { on: 7, off: 8, wait: '@many' }) + row(2, [0, 1], 8, L(8, '@one', -200), L(8, '@one', -200)) + T.chip(2, 3, 1, { on: 8, wait: '@one' });
    s += w.ltag('Settles: the network pays the money out there', X, 546, { on: 6, off: 7, now: ['6@means'], wait: '@settles' });
    s += g.box(tx, ty(1), 'ClearPath settles its payments at ', 'Cedar Bank', GR, { on: 8, off: 10, wait: '@right' }) + g.box(tx, ty(2), 'RiverPay settles its payments at ', 'Harbor Bank', RED, { on: 8, off: 10, wait: '@wrong' }) + part('<rect class="own" x="1054" y="' + (T.Y(1) - 28) + '" width="98" height="128" rx="14" fill="none" stroke="#C0583F" stroke-width="3.5"/>', KP({ on: 8, off: 10, wait: '@same' })) + w.ltag('The right bank and a wrong one: the same points', 620, 546, { on: 8, off: 9, now: ['8@same'], wait: '@same' });
    s += w.ltag('A real search compares the meaning: the same problem', X, 546, { on: 9, off: 10, now: ['9@problem'], wait: '@meaning' });
    s += w.ltag('The question has no “ClearPath”', X, 546, { on: 10, now: ['10@not'], wait: '@question' }) + w.ltag('The first note has it', 500, 546, { on: 10, now: ['10@first'], wait: '@first' });
    s += w.ltag('1. Read the first note', X, 612, { on: 11, now: ['11@read'], wait: '@read' }) + w.ar('M372,612 H414', [426, 612], { on: 11, wait: '@before' }) + w.ltag('2. Look for “ClearPath”', 440, 612, { on: 11, now: ['11@look'], wait: '@look' }) + w.ar('M728,612 H770', [782, 612], { on: 11, wait: '@second' }) + w.ltag('3. Find the second note', 796, 612, { on: 11, now: ['11@second'], wait: '@second' });
    return { s: s };
  };

  // step 5: two notes with the same name get one place for it
  S[5] = function () {
    var s = '', FX = 206, NX = [372, 790], NW = 394, NY = 112, I, Y = 446, line = function (x, y, a, b, mk, o) { return mk + w.txt(x, y, a + b, o); };
    s += t.sheet(X, 112, 220, 512, { on: 0 }, 'Your family');
    s += t.man(FX - 44, 262, .98, t.FAM.karl, { on: 0, now: ['1@tree', '5@person'] }) + w.txt(FX - 4, 250, 'Karl', { on: 0 }, B) + w.ar('M162,286 V318', [162, 330], { on: 0 }, '#A06353', { a: 90 }) + w.txt(180, 316, 'mother', { on: 0 }, { c: 'k' });
    s += t.man(FX - 44, 416, .98, t.FAM.anna, { on: 0, now: ['1@tree', '5@person'] }) + w.txt(FX - 4, 404, 'Anna', { on: 0 }, B) + w.ar('M162,436 V464', [162, 476], { on: 0 }, '#A06353', { a: 90 }) + w.txt(180, 462, 'lived in', { on: 0 }, { c: 'k' }) + t.place('Village', FX, 556, .5, { on: 0, now: ['1@tree', '5@village'] }) + w.txt(FX, 610, 'Oakfield', { on: 0 }, M);
    [['Note 1', 'Payments to Orchard Water', 'go through ', 'ClearPath', '.'], ['Note 2', '', '', 'ClearPath', ' settles its']].forEach(function (q, i) {
      var x = NX[i], o = { on: 0, now: ['1@notes', '3@both', '4@both'] }, yy = NY + (i ? 88 : 122);
      s += w.paper(x, NY, NW, 150, q[0], '#8793AC', o) + g.mark(x + 24, yy, q[2], 'ClearPath', VI, { on: 2, wait: L(2, '@clearpath', i * 250) }, .34) + w.txt(x + 24, NY + 88, i ? 'ClearPath settles its' : q[1], { on: 0 }) + w.txt(x + 24, NY + 122, i ? 'payments at Cedar Bank.' : q[2] + q[3] + q[4], { on: 0 });
    });
    s += w.ltag('For a program: only words in two texts', NX[0], 306, { on: 2, off: 3, now: ['2@words'], wait: '@program' }) + w.ltag('The same network', NX[0], 306, { on: 3, off: 4, now: ['3@same'], wait: '@same' });
    s += w.ar('M569,276 C569,330 640,356 700,382', [712, 389], { on: 4, wait: '@point' }, NAV(), { a: 30 }) + w.ar('M987,276 C987,330 916,356 856,382', [844, 389], { on: 4, wait: L(4, '@point', 250) }, NAV(), { a: 150 });
    s += w.tag('One place for this name', 778, 536, { on: 3, off: '5@orchard', now: ['3@place', '4@meet'], wait: '@place' });
    s += h.duo(372, 544, 394, 'Entity', 'A thing with a name', { on: 5, now: ['5@entity'], wait: '@entity' }, BL) + w.ltag('Three entities', 800, 591, { on: 6, now: ['6@three'], wait: '@three' });
    I = [g.ent('a', 'Orchard Water', 494, Y, 5, L(5, '@orchard'), { w: 232, fs: 28, hop: [[6, L(6, '@orchard')]] }), g.ent('b', 'ClearPath', 778, Y, 3, L(3, '@place'), { w: 232, fs: 28, hop: [[4, L(4, '@meet')], [6, L(6, '@clearpath')]] }), g.ent('d', 'Cedar Bank', 1062, Y, 6, L(6, '@cedar'), { w: 232, fs: 28 })];
    var D = k.blocks('e5', I, { on: 0 }, [2800, '60% 60%']); return { s: s + D.s, go: D.all(6) };
  };
  function NAV() { return '#8793AC'; }

  // step 6: a link has a type and a direction
  S[6] = function () {
    var s = '', Y = 256, XS = g.XS, y2 = 528, I = ['Orchard Water', 'ClearPath', 'Cedar Bank'].map(function (q, i) { return g.ent('n' + i, q, XS[i], Y, 0, 0, { hop: [[1, L(1, i === 0 ? '@orchard' : '@clearpath')]].slice(0, i < 2 ? 1 : 0) }); });
    s += g.open(436, Y, 112, { on: 1, off: '2@line', wait: '@use' }, 'uses?') + g.open(436, Y + 54, 112, { on: 1, off: '2@line', wait: '@own' }, 'owns?');
    s += w.ar('M357,' + Y + ' H503', [515, Y], { on: 2, now: ['2@link', '4@link'], wait: '@line' }) + w.txt(435, Y - 24, 'paid through', { on: 2, wait: '@paid' }, M) + part('<rect class="own" x="360" y="' + (Y - 54) + '" width="150" height="44" rx="11" fill="none" stroke="#4680DB" stroke-width="3.5"/>', KP({ on: 2, off: 3, wait: '@paid' })) + w.ltag('Link: a line between two entities', X, 358, { on: 2, off: 4, now: ['2@link'], wait: '@link' }) + w.ltag('Type: what the line means', 520, 358, { on: 2, off: 4, now: ['2@type', '3@type'], wait: '@type' });
    // the family: from Anna to Karl, and from Anna to the village
    var f = { on: 3, off: 4, wait: '@family' };
    s += t.sheet(X, 410, 1088, 196, f, 'The family tree') + t.ent(300, y2, 'Karl', f, '#A06353') + t.ent(640, y2, 'Anna', f, '#A06353') + t.ent(1000, y2, 'Oakfield', f, '#A06353') + w.ar('M584,' + y2 + ' H368', [356, y2], { on: 3, off: 4, wait: '@mother' }, '#A06353', { a: 180 }) + w.txt(468, y2 - 20, 'mother of', { on: 3, off: 4, wait: '@mother' }, M) + w.ar('M696,' + y2 + ' H908', [920, y2], { on: 3, off: 4, wait: '@lives' }, '#A06353') + w.txt(806, y2 - 20, 'lives in', { on: 3, off: 4, wait: '@lives' }, M);
    // each link comes from a note
    [['Note 1', 'Payments to Orchard Water', 'go through ClearPath.', 238, 4, '@first', 435], ['Note 2', 'ClearPath settles its', 'payments at Cedar Bank.', 648, 5, '@second', 845]].forEach(function (q) { var o = { on: q[4], now: [q[4] + '@note'], wait: q[5] }; s += w.paper(q[3], 400, 394, 150, q[0], '#8793AC', o) + w.txt(q[3] + 24, 488, q[1], o) + w.txt(q[3] + 24, 522, q[2], o) + w.ar('M' + q[6] + ',390 V286', [q[6], 274], { on: q[4], wait: '@gives' }, '#8793AC', { a: -90 }); });
    s += w.ar('M767,' + Y + ' H913', [925, Y], { on: 5, now: ['5@settles'], wait: '@settles' }) + w.txt(845, Y - 24, 'settles at', { on: 5, wait: '@settles' }, M);
    s += w.tag('from', XS[0], 142, { on: 6, now: ['6@first'], wait: '@first' }) + w.ar('M280,142 H594', [606, 142], { on: 6, wait: '@first' }, null, {}) + w.tag('to', XS[1], 142, { on: 6, now: ['6@second'], wait: '@second' });
    var D = k.blocks('l6', I, { on: 0 }, [2800, '50% 35%']); return { s: s + D.s, go: D.all(6) };
  };

  // step 7: a marker goes from name to name, and a table counts the hops and the notes
  S[7] = function () {
    var s = '', Y = 252, XS = g.XS, T = n.table({ x: X, y: 392, w: 1088, head: 56, rh: 62, cols: [{ t: 'Where is the answer?', x: 24 }, { t: 'Hops', x: 440, w: 80, c: BL }, { t: 'Notes', x: 620, w: 80, c: TE }, { t: 'Who finds it?', x: 800, w: 250 }], rows: ['One link away: ClearPath', 'Two links away: Cedar Bank'] }), I = ['Orchard Water', 'ClearPath', 'Cedar Bank'].map(function (q, i) { return g.ent('n' + i, q, XS[i], Y, 0, 0); });
    s += w.ar('M357,' + Y + ' H503', [515, Y], { on: 0, now: ['1@links', '2@step'] }) + w.ar('M767,' + Y + ' H913', [925, Y], { on: 0, now: ['1@links'] }) + w.txt(436, Y + 34, 'paid through', { on: 0 }, { a: 'middle', c: 'k' }) + w.txt(846, Y + 34, 'settles at', { on: 0 }, { a: 'middle', c: 'k' });
    s += w.txt(436, Y - 26, 'hop 1', { on: 2, now: ['2@hop'], wait: '@hop' }, M) + w.txt(846, Y - 26, 'hop 2', { on: 2, wait: '@two' }, M) + g.pin('p7', { on: 1, wait: '@question' });
    s += w.txt(436, Y + 72, 'from note 1', { on: 4, wait: '@note' }, M) + w.txt(846, Y + 72, 'from note 2', { on: 4, wait: L(4, '@note', 250) }, M);
    s += T.sheet({ on: 1, wait: '@far' }) + T.names({ on: 1, wait: '@far' }, [['3@first', '5@answer'], ['1@answer', '3@second', '4@answer']]) + T.head(0, { on: 1, wait: '@far' }) + T.head(1, { on: 1, wait: '@links' }) + T.head(2, { on: 4, wait: '@note' }) + T.head(3, { on: 5, wait: '@normal' });
    s += T.ask(1, 1, { on: 1, off: '2@two', wait: '@links' }) + T.ask(0, 1, { on: 1, off: '3@clearpath', wait: '@links' }) + T.chip(1, 1, 2, { on: 2, wait: '@two' }) + T.chip(0, 1, 1, { on: 3, wait: '@clearpath' }) + T.chip(1, 2, 2, { on: 4, wait: '@two#2' }) + T.chip(0, 2, 1, { on: 5, wait: '@one#2' }) + T.put(0, 3, 'The normal search', { on: 5, wait: '@normal' }, 1) + T.put(1, 3, 'A walk along the links', { on: 5, wait: L(5, '@find') }, 1);
    var D = k.blocks('h7', I, { on: 0 }, [2800, '50% 40%']), y = Y - 60, at = function (x) { return function (mv) { g.jump('p7', false, y, [[0, x]]); }; };
    return { s: s + D.s, go: D.all(5, { 0: at(XS[0]), 1: at(XS[0]), 2: at(XS[0]), 3: function (mv) { if (!mv) return g.jump('p7', false, y, [[0, XS[2]]]); g.jump('p7', true, y, [[0, XS[0]], [L(3, '@first', 100), XS[1]], [L(3, '@second', 100), XS[2]]]); }, 4: at(XS[2]), 5: at(XS[2]) }) };
  };

  // step 8: all links together, and no way to the wrong bank
  S[8] = function () {
    var s = '', Y = 212, Y2 = 392, XS = g.XS, I = ['Orchard Water', 'ClearPath', 'Cedar Bank'].map(function (q, i) { return g.ent('n' + i, q, XS[i], Y, 0, 0, i ? {} : { hop: [[3, L(3, '@orchard')]] }); });
    I.push(g.ent('r', 'RiverPay', XS[1], Y2, 1, L(1, '@riverpay')), g.ent('x', 'Harbor Bank', XS[2], Y2, 1, L(1, '@harbor'), { hop: [[3, L(3, '@harbor')], [4, L(4, '@name')]] }));
    s += part('<rect class="own" x="78" y="112" width="1124" height="364" rx="26" fill="none" stroke="#4680DB" stroke-width="3.5"/>', KP({ on: 2, wait: '@together' })) + w.ltag('A knowledge graph', X, 510, { on: 2, now: ['2@knowledge'], wait: '@knowledge' });
    s += w.ar('M357,' + Y + ' H503', [515, Y], { on: 0, now: ['5@follows'] }) + w.ar('M767,' + Y + ' H913', [925, Y], { on: 0, now: ['5@follows'] }) + w.txt(436, Y - 26, 'paid through', { on: 0 }, M) + w.txt(846, Y - 26, 'settles at', { on: 0 }, M) + w.ar('M767,' + Y2 + ' H913', [925, Y2], { on: 1, wait: '@settles' }) + w.txt(846, Y2 - 26, 'settles at', { on: 1, wait: '@settles' }, M);
    s += part(k.arrow('M230,274 C230,340 300,392 501,392', [515, 392], '#C0583F', { dash: 1 }), { on: 3, off: '4@no', cls: 'keep', wait: '@way' }) + g.open(250, 418, 72, { on: 3, off: '4@no', wait: '@way' }) + w.ltag('No link to here', 260, 392, { on: 4, now: ['4@no'], wait: '@no' });
    s += w.ltag('The program cannot name Harbor Bank', 400, 510, { on: 4, now: ['4@cannot'], wait: '@program' });
    s += h.duo(X, 552, 530, 'You', 'You know which line to follow', { on: 5, now: ['5@know'], wait: '@you' }, '#8DA3C4') + h.duo(654, 552, 530, 'A query', 'It follows all lines of a name', { on: 5, now: ['5@all'], wait: '@query' }, BL);
    var D = k.blocks('k8', I, { on: 0 }, [2800, '50% 45%']); return { s: s + D.s, go: D.all(5) };
  };
})();

/* Steps 2 to 8: the pull request, the cake (one time), one question through the six pieces, the two numbers */
(function () {
  var k = KIT, S = k.S, z = k.z, w = k.work, u = k.dv, v = k.low, t = k.b6, draw = k.draw, part = k.part, label = k.label, text = k.text, L = z.L, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = z.B, KP = z.KP, RED = z.RED, OK = z.OK, NO = z.NO, C = k.tokd, put = t.put, off = t.off, PC = t.PC, CAM = t.CAM;
  var red = function (s) { return '<tspan fill="#FF6B5E">' + s + '</tspan>'; }, G = { rx: -8, ry: -12 }, P = function (x, y, m) { return Object.assign({ x: x, y: y }, G, m); };

  // step 2: the pull request with six pieces
  S[2] = function () {
    var s = '', X = 500, W = 684, F = [['rag/rewrite.py', 'Rewriter', '@rewriter'], ['rag/acl.py', 'Filter', '@filter'], ['rag/hybrid.py', 'New search', '@search'], ['rag/rerank.py', 'Sorter', '@sorter'], ['rag/grounded.py', 'Two gates', '@gates']];
    s += w.phone(88, 106, 222, { on: 0, now: ['1@app'] }, { h: 420, name: 'Bill app' }) + w.chat(88, 106, 222, [{ me: 1, t: 'Until when can I pay?', o: { on: 0 } }, { t: 'Before 8 pm Eastern.', o: { on: 1, now: ['2@answers'], wait: '@bot' } }]);
    s += w.who('Olivia', 405, 430, 1.7, { on: 0, now: ['1@olivia', '4@olivia', '5@olivia'].slice(0, 1) });
    s += v.scene(v.solid('t20', 'Help pages', 170, 92, 'sand', { d: 70, fs: 25, r: 18 }) + v.solid('t21', 'Search', 150, 92, 'blue', { d: 70, fs: 25, r: 18 }) + v.solid('t22', 'AI model', 150, 92, 'violet', { d: 70, fs: 25, r: 18 }), { on: 0, off: '3@opens' }, 'c2', CAM) + w.ar('M698,270 H734', [748, 270], { on: 2, off: '3@opens', wait: '@search' }) + w.ar('M932,270 H966', [980, 270], { on: 2, off: '3@opens', wait: '@right' }) + part(label(842, 400, 'The right texts for the answer'), { on: 2, off: '3@opens', now: ['2@right'], wait: '@right' });
    s += w.pr(X, 106, W, 322, 'New help bot', 94, { on: 3, now: ['3@pull'], wait: '@opens' });
    s += F.map(function (f, i) { var y = 196 + i * 42; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y - 21) + '" width="' + (W - 24) + '" height="42" rx="8"/><text class="mono" x="' + (X + 26) + '" y="' + (y + 7) + '" style="font-size:20px">' + f[0] + '</text>' + text(X + 330, y + 8, f[1], B) + '<text x="' + (X + W - 26) + '" y="' + (y + 7) + '" text-anchor="end" style="font-size:20px;font-weight:650;fill:#1F883D">new</text>', KP({ on: 3, now: ['3' + f[2]], wait: f[2] })); }).join('');
    s += w.approved(X + 22, 408, 'All small tests passed', { on: 4, now: [], wait: '@green' }) + w.comment(X, 452, W, 'teammate', [['Is this bot better than the old one?', '', { on: 4, now: ['4@better'], wait: '@teammate' }]], { on: 4, wait: '@teammate' });
    s += part(label(X + W / 2, 600, 'No answer: nobody ran all six together'), { on: 5, now: ['5@nobody'], wait: '@answer' });
    var TP = [P(598, 270), P(836, 270), P(1070, 270)], tw = [[2, '@pages'], [2, '@search'], [1, '@model']], go = {};
    [0, 1, 2, 3, 4, 5].forEach(function (n) { go[n] = function (mv) { TP.forEach(function (p, i) { put('t2' + i, n >= (i === 2 ? 0 : 1) ? p : off(p)); if (n === 1 && i < 2) v.move('t2' + i, mv, v.drop(p, L(1, '@help') + (1 - i) * 400, 640, 120)); if (n === 2) t.up(mv, 't2' + i, p, L(2, ['@pages', '@search', '@model'][i])); }); }; });
    return { s: s, dy: 2, go: go };
  };

  var FR = [{ top: '#B4705A', topD: '#965944', hair: '#3A2C26', cut: 'long', wears: 'dress' }, { top: '#93AB90', topD: '#748D72', hair: '#8C9099', cut: 'crop', wears: 'jumper' }, { top: '#8E78A8', topD: '#745F8E', hair: '#2F2624', cut: 'bun', skin: '#A97C5F', skinD: '#946A50', wears: 'cardigan' }, { top: '#C9A57E', topD: '#A98459', hair: '#5B4032', cut: 'short', wears: 'shirt', beard: 1 }];
  // steps 3 to 5: the cake, one time
  S[3] = function () {
    var s = '', R = { x: 350, y: 378, f: 1.42 }, X = 740, W = 444, a = z.at(R, -72, 10), h = z.at(R, -18, 4), t = z.at(R, 44, -26), c = [t[0], t[1] - 28 * R.f];
    s += part(k.under(R.x, R.y, 104, 66, R.f) + draw('HomeKitchen', R.x, R.y, R.f), KP({ on: 0 })) + part(k.halo(a[0], a[1], 46, 24) + draw('CakeOven', a[0], a[1], R.f), KP({ on: 0, now: ['2@heat'] })) + z.person('Olivia', h[0], h[1], R.f, { on: 0, now: ['1@olivia', '2@she', '4@she'] }, {}, 0) + part(draw('ShopTable', t[0], t[1], R.f), KP({ on: 0 }));
    s += part(draw('HomeCake', c[0], c[1], R.f), KP({ on: 0, off: '3@flat' })) + part(k.halo(c[0], c[1], 40, 18) + draw('HomeCake', c[0], c[1], R.f, { flat: 1 }), KP({ on: 3, now: ['3@flat'], wait: '@flat' })) + z.tag('Flat and dry', c[0] + 30, 590, { on: 3, now: ['3@flat'], wait: '@flat' });
    s += part(label(236, 590, 'Olivia', [h[0], h[1] + 6], { from: [250, 572] }), { on: 0, now: ['1@olivia', '2@she', '4@she'] }) + part(k.halo(c[0] + 66, c[1] + 34, 24, 12) + draw('FlourBag', c[0] + 66, c[1] + 38, 1.7), KP({ on: 2, now: ['2@flour'], wait: '@flour' }));
    s += z.paper(X, 116, W, 254, 'New recipe', RED, { on: 1, wait: '@kitchen', now: ['2@better'] }) + [['Flour', 'new', '@flour'], ['Sugar', 'less', '@sugar'], ['Heat', 'more', '@heat']].map(function (q, i) { return z.row(X, 218 + i * 52, W, q[0], q[1], { on: 2, now: ['2' + q[2]], wait: q[2] }) + part(text(X + W / 2 + 10, 218 + i * 52, '?', B), KP({ on: 4, wait: L(4, '@which') + i * 180 })); }).join('');
    s += z.ltag('Three changes on one day', X, 414, { on: 4, now: ['4@three'], wait: '@three' }) + w.card(X, 470, W, ['Flat and dry', 'Which change was it?'], { on: 4, now: ['4@change'], wait: '@which' }, RED);
    return { s: s };
  };

  S[4] = function () {
    var s = '', X = 640, W = 544, cx = 330, cy = 470, q = [[-170, -40], [-66, -86], [70, -86], [172, -40]], t = [cx, cy - 30 * 2.1];
    s += [0, 1, 2, 3].map(function (i) { var x = cx + q[i][0], y = cy + q[i][1], side = i > 1 ? -1 : 1, fig = function (o) { return k.halo(x, y, 44, 21) + draw('Figure', x, y, 1.55, Object.assign({ flip: i > 1 ? 1 : 0 }, o, FR[i])); };
      return part(fig({}), KP({ on: 2, off: '2@ate', now: ['2@friends'], wait: L(2, '@same') + i * 160 })) + part(fig({ pose: 'type' }) + draw('CakePiece', x + side * 17 * 1.55, y - 56 * 1.55, 1.75), KP({ on: 2, now: ['2@each'], wait: '@ate' })); }).join('');
    s += k.solid(draw('KitchenTable', cx, cy, 2.1), { on: 0 }) + part(k.halo(t[0], t[1], 56, 24) + draw('HomeCake', t[0], t[1], 2), KP({ on: 0, off: '2@ate', now: ['1@cake'] })) + part(draw('CutCake', t[0], t[1], 2), KP({ on: 2, off: '4@came', wait: '@ate' })) + part(draw('HomeCake', t[0], t[1], 2), KP({ on: 4, off: '4@points', wait: '@came' })) + part(draw('CutCake', t[0], t[1], 2), KP({ on: 4, wait: '@points' })) + z.tag('The same four friends', cx, 612, { on: 2, now: ['2@friends'], wait: '@friends' });
    s += z.sheet(X, 130, W, 326, { on: 0 }) + z.txt(X + 24, 172, 'One change', { on: 0 }, B) + z.txt(X + 270, 172, 'Points', { on: 0 }, B) + part('<path class="rule" d="M' + X + ',194 H' + (X + W) + '"/>', KP({ on: 0 }));
    var row = function (i, a, p, c, o, op, tag, ot, f) { var y = 244 + i * 84; return part('<rect class="hl" x="' + (X + 10) + '" y="' + (y - 38) + '" width="' + (W - 20) + '" height="60" rx="8"/>' + text(X + 24, y, a), KP(o)) + z.bar(X + 270, y - 24, p * 13, 34, c, String(p), op) + (tag ? z.txt(X + 424, y, tag, ot, { s: f }) : ''); };
    s += row(0, 'none: old recipe', 6, '#A9B5CD', { on: 0, now: ['1@old'] }, { on: 1, wait: '@old' }) + row(1, 'new flour', 8, '#93AB90', { on: 1, now: ['1@flour', '2@points', '3@points'], wait: '@new' }, { on: 2, wait: '@points' }, 'stays', { on: 3, wait: '@stayed' }, OK) + row(2, 'less sugar', 5, RED, { on: 4, now: ['4@sugar'], wait: '@sugar' }, { on: 4, wait: '@points' }, 'goes out', { on: 4, wait: '@dropped' }, NO);
    s += z.note(X, 490, 'Example points, 10 is the best', { on: 1, wait: '@old' }) + z.ltag('One change, one effect', X, 540, { on: 4, now: ['4@dropped'], wait: '@dropped' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', x = function (i) { return 96 + i * 278; }, w = 254, Y = 420, i;
    s += part('<rect class="hl" x="' + (x(0) + 34) + '" y="137" width="186" height="216" rx="14"/>' + k.paper(x(0) + 41, 144, 172, 202, '', GREEN) + '<path d="M' + (x(0) + 64) + ',190 h110 M' + (x(0) + 64) + ',218 h126 M' + (x(0) + 64) + ',246 h90 M' + (x(0) + 64) + ',274 h118" stroke="#B9C1D0" stroke-width="5" stroke-linecap="round"/>' + draw('HomeCake', x(0) + 127, 330, 1.1), KP({ on: 0, now: ['2@recipe'] })) + z.tag('Old recipe', x(0) + 127, 384, { on: 0, now: ['2@recipe'] });
    s += [0, 1, 2, 3].map(function (j) { var p = [[-78, -22], [-28, -46], [28, -46], [78, -22]][j]; return part(k.halo(x(1) + 127 + p[0], 346 + p[1], 34, 16) + draw('Figure', x(1) + 127 + p[0], 346 + p[1], 1.5, Object.assign({ flip: j > 1 ? 1 : 0 }, FR[j])), KP({ on: 0, now: ['3@friends'] })); }).join('') + z.tag('Four friends', x(1) + 127, 384, { on: 0, now: ['3@friends'] });
    s += part([6, 8, 5].map(function (p, j) { return '<rect x="' + (x(2) + 50 + j * 56) + '" y="' + (344 - p * 23) + '" width="42" height="' + p * 23 + '" rx="6" fill="' + ['#A9B5CD', '#93AB90', RED][j] + '"/>'; }).join(''), KP({ on: 0 })) + z.tag('Points', x(2) + 127, 384, { on: 0, now: ['4@points'] });
    s += part(k.halo(x(3) + 127, 330, 60, 26) + draw('FlourBag', x(3) + 127, 334, 4.2), KP({ on: 0, now: ['5@change'] })) + z.tag('One change', x(3) + 127, 384, { on: 0, now: ['5@change'] });
    s += [['model', 'The old bot', 'ask_v1.py', 2, '@bot'], ['chat', 'Test questions', 'the same each time', 3, '@questions'], ['data', 'Two numbers', 'from compare.py', 4, '@numbers'], ['code', 'One new piece', 'then the test', 5, '@piece']].map(function (q, j) { return z.ar('M' + (x(j) + 127) + ',412 V444', [x(j) + 127, 456], { on: q[3], wait: q[4] }, NAVY, { a: 90 }) + z.tile(x(j), Y + 46, w, 112, q[0], q[1], [q[2]], { on: q[3], now: [q[3] + q[4]], wait: q[4] }); }).join('');
    s += z.tag('A test can run again and again', 640, 622, { on: 5, wait: '@bot' });
    return { s: s };
  };
  // step 6: a question goes through the rewriter, the filter and the search
  S[6] = function () {
    var s = '', BX = [486, 748, 1010], Y = 206, h = '', BP = BX.map(function (x) { return P(x, Y); }), Q0 = { x: 262, y: 330, z: 60, s: .6 }, pg = function (i) { return P(748, 356 + i * 46); }, ch = function (i) { return P(1010, 356 + i * 52); };
    s += w.phone(88, 106, 250, { on: 0, now: ['2@customer'] }, { name: 'Bill app' }) + w.chat(88, 106, 250, [{ me: 1, t: 'Until when can I pay?', o: { on: 0 } }, { t: 'Before 8 pm Eastern on a business day.', o: { on: 0 } }, { me: 1, t: 'and on weekends?', o: { on: 2, now: ['2@weekends'], wait: '@types' } }]);
    [0, 1, 2].forEach(function (i) { h += v.solid('s6' + i, PC[i][0], 190, 92, PC[i][1], { d: 74, fs: 26, r: 20 }); });
    ['autopay.md', 'cutoff-times.md', 'late-fees.md', 'and 5 more'].forEach(function (q, i) { h += v.solid('g6' + i, q, 206, 38, 'white', { d: 36, fs: 21, r: 10 }); }); h += t.slab('g6x', 'staff-waivers.md', 206, 38, '', { gone: 1, d: 36, fs: 21, r: 10 }) + v.solid('g6y', 'staff-waivers.md', 206, 38, 'sand', { d: 36, fs: 21, r: 10 });
    ['cutoff-times #1', 'scheduled #0', 'scheduled #1', 'cutoff-times #2'].forEach(function (q, i) { h += v.solid('h6' + i, q, 214, 44, i ? 'sky' : 'blue', { d: 40, fs: 21, r: 12 }); });
    h += v.card('q6', '?', { kind: 'me', fs: 34, h: 58, w: 58, pad: 19, d: 10 });
    s += v.scene(h, { on: 0 }, 'c6', CAM) + w.ar('M592,206 H622', [636, 206], { on: 4, wait: '@filter' }) + w.ar('M854,206 H884', [898, 206], { on: 5, wait: '@search' });
    s += part('<rect class="hl" x="363" y="331" width="246" height="184" rx="18"/><rect class="sheet" x="370" y="338" width="232" height="170" rx="14"/>' + ['What about', 'payment deadlines', 'on weekends?'].map(function (q, i) { return text(486, 392 + i * 38, q, { a: 'middle', s: 'font-weight:650;font-size:22px' }); }).join(''), KP({ on: 3, now: ['3@full'], wait: '@full' }));
    s += part(label(748, 612, 'Not for customers'), { on: 4, now: ['4@customer'], wait: '@customer' }) + part(label(1010, 582, 'Four chunks'), { on: 5, off: '6@pieces', now: ['5@four'], wait: '@four' }) + part(label(1040, 582, 'Chunk: a piece of a page'), { on: 6, now: ['6@chunk'], wait: '@pieces' });
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) {
      BP.forEach(function (p, i) { put('s6' + i, p); }); [0, 1, 2, 3].forEach(function (i) { put('g6' + i, n >= 4 ? pg(i) : off(pg(i))); put('h6' + i, n >= 5 ? ch(i) : off(ch(i))); }); var X0 = pg(4), F = P(748, 560); put('g6x', n >= 4 ? F : off(F)); put('g6y', off(X0)); put('q6', off(Q0));
      if (n === 1) BP.forEach(function (p, i) { v.move('s6' + i, mv, v.drop(p, 200 + i * 260, 620, 120)); });
      if (n === 3 && mv) { var a = L(3, '@rewriter', 200); v.move('q6', true, [[0, off(Q0)], [a, off(Q0)], [a + 100, Q0, v.IO], [a + 700, { x: 486, y: 130, z: 90, s: .9 }, v.IN], [a + 1050, { x: 486, y: 206, z: -30, s: .7 }], [a + 1100, { x: 486, y: 206, z: -30, s: .7, o: 0 }]]); t.up(mv, 's60', BP[0], a + 950); }
      if (n === 4) { [0, 1, 2, 3].forEach(function (i) { v.move('g6' + i, mv, v.drop(pg(i), 200 + i * 130, 480, 80)); }); t.up(mv, 's61', BP[1], L(4, '@filter')); if (mv) { var b = L(4, '@takes', 100), way = v.fall(X0, F, b, 900); way = [[0, Object.assign({}, X0, { s: .001 })], [700, Object.assign({}, X0, { s: .001 })], [760, X0]].concat(way.slice(1).map(function (q) { return [Math.max(q[0], 800), q[1], q[2]]; })); v.move('g6y', true, way); v.tint('g6y', 'g6x', way, Math.max(b, 900), 300); v.move('g6x', true, way); } }
      if (n === 5) { t.up(mv, 's62', BP[2], L(5, '@search')); [0, 1, 2, 3].forEach(function (i) { v.move('h6' + i, mv, v.drop(ch(i), L(5, '@brings') + i * 200, 560, 100)); }); }
      if (n === 6) [0, 1, 2, 3].forEach(function (i) { t.up(mv, 'h6' + i, ch(i), L(6, '@pieces') + i * 110, 40); });
    }; });
    return { s: s, dy: 2, go: go };
  };

  // step 7: the two gates
  S[7] = function () {
    var s = '', h = '', Y = 262, g1 = P(392, Y), so = P(590, Y), g2 = P(1000, Y), ch = function (i) { return P(178, 196 + i * 44); }, K0 = P(178, 262, { z: 60 }), KF = P(392, 422);
    [0, 1, 2, 3].forEach(function (i) { h += v.solid('c7' + i, 'Chunk ' + (i + 1), 150, 36, i ? 'sky' : 'blue', { d: 36, fs: 21, r: 10 }); });
    h += v.solid('a7', 'Gate 1', 128, 150, 'mint', { d: 80, fs: 26, r: 22 }) + v.solid('b7', 'Sorter', 126, 84, 'sky', { d: 66, fs: 24, r: 18 }) + v.solid('e7', 'Gate 2', 128, 150, 'mint', { d: 80, fs: 26, r: 22 }) + v.card('k7', 'Who won the World Cup?', { kind: 'hot', fs: 22, h: 54, r: 16, pad: 18 });
    s += v.scene(h, { on: 0 }, 'c7', CAM) + w.net(792, 256, .84, 'n7', { on: 4, now: ['4@model'], wait: 0 }, 'Model');
    s += w.ar('M268,262 H306', [320, 262], { on: 1, wait: '@near'.replace('near', 'chunks') }) + w.ar('M466,262 H506', [520, 262], { on: 3, wait: '@yes' }) + w.ar('M664,262 H694', [708, 262], { on: 4, wait: '@model' }) + w.ar('M878,262 H916', [930, 262], { on: 4, wait: '@answer' }) + w.ar('M1074,262 H1102', [1116, 262], { on: 5, wait: '@checks' }, GREEN) + part(label(1150, 212, 'Answer'), { on: 5, wait: '@checks' }) + w.ok(1148, 262, { on: 5, wait: '@checks' });
    s += part(label(392, 134, 'Same meaning?'), { on: 1, now: ['1@meaning'], wait: '@meaning' }) + part(label(392, 492, 'I do not know'), { on: 2, now: ['2@know'], wait: '@says' }) + part(label(590, 180, 'Can stay off'), { on: 3, now: ['3@sorter'], wait: '@sorter' }) + part(label(792, 134, 'Names its chunks'), { on: 4, now: ['4@names'], wait: '@names' }) + part(label(1000, 134, 'Real names?'), { on: 5, now: ['5@names'], wait: '@names' });
    s += w.term(96, 522, 1088, 112, 'rag/log.jsonl', { on: 6, wait: '@writes' }) + w.cmd(108, 596, 1064, '{"question": "and on weekends?", "cited": ["cutoff-times.md#1", ...], "note": "ok", ...}', { on: 6, now: ['6@line'], wait: '@line' });
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) {
      [0, 1, 2, 3].forEach(function (i) { put('c7' + i, ch(i)); }); put('a7', n >= 1 ? g1 : off(g1)); put('b7', n >= 3 ? so : off(so)); put('e7', n >= 5 ? g2 : off(g2)); put('k7', n >= 2 ? KF : off(KF));
      if (n === 1) v.move('a7', mv, v.drop(g1, L(1, '@gate', 200), 700, 130));
      if (n === 2 && mv) { var a = L(2, '@not'.replace('not', 'bot'), -500); v.move('k7', true, [[0, off(K0)], [Math.max(100, a), off(K0)], [Math.max(200, a + 100), K0, v.IO], [a + 750, P(330, 258, { z: 90 }), v.IN], [a + 900, P(306, 264, { z: 90 }), v.IO], [a + 1500, KF]]); t.up(mv, 'a7', g1, a + 700, 50); }
      if (n === 3) v.move('b7', mv, v.drop(so, L(3, '@sorter'), 640, 120));
      if (n === 4) k.pulse('n7', mv, [L(4, '@writes')]);
      if (n === 5) v.move('e7', mv, v.drop(g2, L(5, '@second'), 700, 130));
    }; });
    return { s: s, dy: 2, go: go };
  };

  // step 8: three lists and the two numbers
  S[8] = function () {
    var s = '', h = '', X = [186, 402, 618], at = [0, 1, 9], Q = ['Question 1', 'Question 2', 'Question 3'], pl = function (d, i) { return P(X[d], 236 + i * 66); }, RX = 780, RW = 404, i;
    [0, 1, 2].forEach(function (d) { for (i = 0; i < 4; i++) h += v.solid('r8' + d + i, i === at[d] ? 'Right text' : 'Other text', 176, 50, i === at[d] ? 'blue' : 'white', { d: 44, fs: 22, r: 13 }); });
    s += v.scene(h, { on: 0 }, 'c8', CAM) + u.duo(780, 130, 404, 'Points for a search', 'Where is the right text?', { on: 1, off: 3, now: ['1@points', '1@look'], wait: 200 }, '#8DA3C4') + X.map(function (x, d) { return part(text(x, 170, Q[d], { a: 'middle', s: B.s }), KP({ on: 1, wait: 300 + d * 260 })) + part(label(x, 504, ['Place 1', 'Place 2', 'Not in the list'][d]), { on: 2, now: [], wait: ['@first', '@second', '@third'][d] }); }).join('');
    s += X.map(function (x, d) { return part(text(x, 562, ['1 point', 'half a point', '0 points'][d], { a: 'middle', s: B.s + (d === 2 ? ';fill:#8E4636' : ';fill:#4C7A57') }), KP({ on: 5, wait: ['@one', '@half', '@half+500'][d] })); }).join('');
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="124" width="' + (RW + 12) + '" height="172" rx="18"/><rect class="sheet" x="' + RX + '" y="130" width="' + RW + '" height="160" rx="16"/>' + text(RX + 26, 172, '1. Hit rate at 4', B) + text(RX + 26, 208, 'Right text in the first four?', { c: 'k' }), KP({ on: 3, now: ['3@hit'], wait: '@hit' })) + part(text(RX + 26, 262, '2 of 3 = 0.67', { s: 'font-size:34px;font-weight:700' }), KP({ on: 4, wait: '@two' }));
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="324" width="' + (RW + 12) + '" height="208" rx="18"/><rect class="sheet" x="' + RX + '" y="330" width="' + RW + '" height="196" rx="16"/>' + text(RX + 26, 372, '2. Mean reciprocal rank', B) + text(RX + 26, 408, 'In which place?', { c: 'k' }), KP({ on: 5, now: ['5@place'], wait: '@looks' })) + part(text(RX + 26, 452, '(1 + 0.5 + 0) / 3'), KP({ on: 6, wait: '@average' })) + part(text(RX + 26, 502, '= 0.5', { s: 'font-size:34px;font-weight:700' }), KP({ on: 6, now: ['6@half'], wait: '@half' })) + w.note(RX + RW, 566, 'Example with three questions', { on: 1, wait: '@three' }, 'end');
    var go = {}; [0, 1, 2, 3, 4, 5, 6].forEach(function (n) { go[n] = function (mv) { [0, 1, 2].forEach(function (d) { for (var i = 0; i < 4; i++) { put('r8' + d + i, n >= 1 ? pl(d, i) : off(pl(d, i))); if (n === 1) v.move('r8' + d + i, mv, v.drop(pl(d, i), L(1, '@list', -900) + d * 260 + (3 - i) * 110, 500, 100)); } if (n === 2 && at[d] < 4) t.up(mv, 'r8' + d + at[d], pl(d, at[d]), L(2, d ? '@second' : '@first'), 90); }); }; });
    return { s: s, dy: 4, go: go };
  };
})();

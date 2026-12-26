/* Steps 1 to 8: the issue, the search by words, the supermarket (steps 3 and 4 only), the embedding, the map, the score */
(function () {
  var k = KIT, S = k.S, t = k.t4, w = k.work, C = k.tokd, KP = t.KP, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = 'font-weight:650';

  // step 2: the issue, the search with zero results, and the page that nobody finds
  S[2] = function () {
    var s = '', X = 366, W = 412, R = 806, V = 378, tx = function (y, q, st) { return text(152, y, q, { s: 'font-size:22.5px;' + (st || '') }); };
    // the help page of the opening: the title Help, the search field with the typed words, the line 0 results, and an empty list
    s += w.phone(85, 106, 250, { on: 0, now: ['1@app', '3@zero'] }, { name: 'Card app', input: 0 }) + part(text(112, 240, 'Help', { s: 'font-size:26px;font-weight:700' }) + '<rect x="110" y="258" width="200" height="76" rx="15" fill="#fff" stroke="#2E5FB4" stroke-width="1.8"/><circle cx="131" cy="281" r="7" fill="none" stroke="#2E5FB4" stroke-width="2.3"/><path d="m136.500 286.500 5.500 5.500" stroke="#2E5FB4" stroke-width="2.5" stroke-linecap="round"/>', KP({ on: 0 }));
    s += part(tx(289, 'Search', 'fill:#52627F'), KP({ on: 0, off: '3@types' })) + part(tx(289, 'my card got', 'font-weight:600') + tx(317, 'rejected', 'font-weight:600'), KP({ on: 3, wait: '@types' }));
    s += part(text(112, 380, '0 results', { c: 'badt', s: 'font-size:27px;font-weight:700' }) + [398, 450, 502].map(function (y) { return '<rect x="110" y="' + y + '" width="200" height="42" rx="10" fill="#F3F6FB" stroke="#B4C2DA" stroke-width="1.8" stroke-dasharray="8 7"/>'; }).join(''), KP({ on: 3, wait: '@zero' }));
    s += w.issue(X, 106, W, 278, 'Help finds nothing', 118, { on: 2, now: ['2@issue'], wait: '@issue' }, { repo: 'card-app / help', by: 'this morning' }) + w.comment(X + 16, 240, W - 32, 'customer', [['A shop refused my card.'], ['I typed: my card got rejected']], { on: 2, wait: '@customer' });
    s += w.who('Emma', R + V / 2, 330, 2.1, { on: 0, now: ['1@emma', '3@emma'] });
    s += w.paper(R, 424, V, 158, 'Help page', NAVY, { on: 4, now: ['4@help'], wait: '@page' }) + w.row(R, 520, V, 'Payment declined', '', { on: 4, now: ['4@payment'], wait: '@payment' }) + w.txt(R + 24, 560, 'A store refuses your payment', { on: 4, wait: '@payment+400' });
    s += w.tag('Why not this page?', X + W / 2, 470, { on: 5, now: ['5@why'], wait: '@why' }) + w.ar('M' + (X + W / 2 + 130) + ',470 C' + (R - 60) + ',470 ' + (R - 60) + ',500 ' + (R - 24) + ',500', [R - 12, 500], { on: 5, wait: '@page' }, NAVY);
    return { s: s, dy: 4 };
  };

  // step 3: the query, then word against word
  S[3] = function () {
    var s = '', E = ['card', 'rejected', 'shop'], D = ['payment', 'declined', 'store'], X = 96, W = 1088, XD = 744, w2 = 440, y = function (i) { return 404 + i * 54; }, ln = function (i, h, o) { return w.src(X + 12, 188 + i * 38, W - 24, i + 1, h, o); };
    s += w.ide(X, 110, W, 182, 'search.sql', { on: 0, now: ['1@code'] }) + ln(0, C.k('SELECT') + ' title ' + C.k('FROM') + ' help_pages', { on: 0, now: ['2@asks'] }) + ln(1, C.k('WHERE') + ' ' + C.f('to_tsvector') + '(title || ' + C.s("' '") + ' || body)', { on: 0, now: ['2@all'] }) + ln(2, '   @@ ' + C.f('plainto_tsquery') + '(%(question)s)', { on: 0, now: ['2@all'] });
    s += w.paper(X, 312, w2, 246, 'The words of the customer', '#8E9F66', { on: 3, wait: 0 }) + w.paper(XD, 312, w2, 246, 'The words of the page', NAVY, { on: 4, wait: 0 });
    s += E.map(function (q, i) { return part(label(0, y(i), q, null, { left: X + 26 }), { on: 3, now: ['3@' + q].concat(i === 1 ? ['5@rejected'] : []), wait: '@' + q }); }).join('') + D.map(function (q, i) { return part(label(0, y(i), q, null, { left: XD + 26 }), { on: 4, now: ['4@' + q].concat(i === 1 ? ['5@declined'] : []), wait: '@' + q }); }).join('');
    s += part('<path d="M' + (X + w2 + 6) + ',' + y(1) + ' H' + (XD - 6) + '" stroke="' + GREEN + '" stroke-width="2.2" fill="none"/>', { on: 5, cls: 'draw keep', wait: '@same' }) + part(label(640, y(1), 'Same meaning'), { on: 5, now: ['5@same'], wait: '@same' }) + part(label(632, y(2), 'Other letters'), { on: 5, now: ['5@letters'], wait: '@letters' });
    s += w.tag('A list of words is never complete', 316, 610, { on: 6, now: ['6@list'], wait: '@list' }) + w.tag('Better: compare the meaning', 964, 610, { on: 7, now: ['7@meaning'], wait: '@compares' });
    return { s: s, dy: 4 };
  };

  // step 4: the clerk
  S[4] = function () {
    var s = '', X = t.X, W = t.W, ph = { phone: 1 }, a = t.at(-20, -44), b = t.at(48, 26), c = t.at(26, -30), d = t.at(82, 34), w6 = L(6, '@walks', 0);
    s += t.room({ on: 0 }) + t.shade('u', { on: 6, now: ['6@shelf', '7@stands'], wait: '@shelf' });
    s += t.emma(-20, -44, { on: 2, off: 5, now: ['2@emma', '3@types'], wait: 0 }, ph) + t.emma(-20, -44, { on: 5, off: 6, now: ['5@asks'], wait: 0 }) + t.name('Emma', -20, -44, 150, { on: 2, off: 6, now: ['2@emma', '3@types', '5@asks'], wait: 0 });
    s += t.clerk(26, -30, { on: 0, off: 6, now: ['1@clerk', '5@clerk'] }, { flip: 1 }) + t.name('Clerk', 26, -30, 400, { on: 0, off: 6, now: ['1@clerk', '5@clerk'] });
    s += t.clerk(26, -30, { on: 6, wait: 0 }, { pose: 'hold' }, 'cl3') + t.emma(-20, -44, { on: 6, wait: 0 }, {}, 'em3');
    s += part(label(0, 626, 'Emma', null, { left: 150 }), { on: 6, now: [], wait: 0 }) + part(label(0, 626, 'Clerk', null, { left: 400 }), { on: 6, now: ['6@clerk'], wait: 0 });
    s += part(label(0, 230, 'I want to bake a cake', null, { left: X }), { on: 2, off: 3, now: ['2@bake'], wait: '@bake' }) + part(label(0, 290, 'I do not know the name', null, { left: X }), { on: 2, off: 3, now: ['2@name'], wait: '@not' });
    var PXH = X + (W - 252) / 2, on3 = function (o) { return Object.assign({ on: 3, off: '6@shelf' }, o); }, pt = function (y, q, st) { return text(PXH + 36, y, q, { s: 'font-size:21px;' + (st || '') }); };
    s += w.phone(PXH, 106, 252, on3({ now: ['3@app'], wait: 0 }), { h: 376, name: 'Supermarket', input: 0 }) + part('<rect class="hl" x="' + (PXH + 15) + '" y="207" width="222" height="80" rx="22"/><rect x="' + (PXH + 20) + '" y="212" width="212" height="70" rx="17" fill="#fff" stroke="#CFD9EA" stroke-width="1.5"/>' + pt(240, 'powder that makes', 'font-weight:600') + pt(267, 'a cake rise', 'font-weight:600'), KP(on3({ now: ['3@powder'], wait: '@powder' })));
    s += part(text(PXH + 126, 350, '0 results', { a: 'middle', s: 'font-size:30px;font-weight:700' }) + text(PXH + 126, 386, 'No product found', { a: 'middle', c: 'badt' }), KP(on3({ on: 4, wait: '@nothing' })));
    s += part(label(0, 516, 'The clerk knows the use', null, { left: X }), { on: 6, now: ['6@understands'], wait: '@understands' });
    s += t.front({ on: 6, wait: '@shelf+500' }) + ['sugar', 'salt', 'cocoa'].map(function (g, i) { return t.good(i, 1, g, { on: 6, wait: '@shelf+500' }); }).join('') + ['flour', 'yeast', 'powder'].map(function (g, i) { return t.good(i, 2, g, { on: 6, now: g === 'powder' ? ['7@baking'] : ['7@' + g], wait: '@shelf+500' }); }).join('');
    return { s: s, go: { 6: function (mv) { k.fly('em3', mv, [[0, [0, 0], 1], [w6, [0, 0], 1, 'cubic-bezier(.4,0,.3,1)'], [w6 + 1500, [b[0] - a[0], b[1] - a[1]], 1]]); k.fly('cl3', mv, [[0, [0, 0], 1], [w6 - 200, [0, 0], 1, 'cubic-bezier(.4,0,.3,1)'], [w6 + 1200, [d[0] - c[0], d[1] - c[1]], 1]]); }, 7: function () { k.fly('em3', false, [[0, [b[0] - a[0], b[1] - a[1]], 1]]); k.fly('cl3', false, [[0, [d[0] - c[0], d[1] - c[1]], 1]]); } } };
  };

  // step 5: the place of a product
  S[5] = function () {
    var s = '', X = t.X, W = t.W, bx = function (i, a, b, w) { return part(label(X + 79 + i * 158, 508, a + ' ' + b), { on: 5, now: ['5@' + w], wait: '@' + w }); };
    s += t.room({ on: 0 }) + t.shade('u', { on: 0, now: ['2@place', '3@baking', '5@aisle'] }) + t.shade('v', { on: 0, now: ['4@soap', '4@another'] });
    s += t.clerk(26, -30, { on: 0, now: ['1@clerk', '6@clerk'] }, { flip: 1 }) + t.name('Clerk', 26, -30, 400, { on: 0, now: ['1@clerk', '6@clerk'] });
    s += t.front({ on: 0 }) + ['sugar', 'salt', 'cocoa'].map(function (g, i) { return t.good(i, 1, g, { on: 0 }); }).join('') + ['flour', 'yeast', 'powder'].map(function (g, i) { return t.good(i, 2, g, { on: 0, now: g === 'powder' ? ['3@powder', '5@powder'] : ['3@' + g] }); }).join('');
    s += part(label(0, 508, 'Use: baking', null, { left: X }), { on: 2, off: 5, now: ['2@use', '3@for'], wait: '@use' }) + part(label(0, 508, 'Use: washing', null, { left: X + 200 }), { on: 4, off: 5, now: ['4@use'], wait: '@another' }) + part(label(0, 168, 'Soap: aisle 7', [164, 306], { left: 96, from: [124, 188] }), { on: 4, off: 5, now: ['4@soap'], wait: '@soap' });
    s += bx(0, 'Aisle', 4, 'aisle') + bx(1, 'Shelf', 2, 'shelf') + bx(2, 'Meter', 3, 'meter');
    s += part(label(X + 68, 572, 'The use') + arrow('M' + (X + 134) + ',572 H' + (X + 186), [X + 198, 572], NAVY) + label(0, 572, 'the place', null, { left: X + 208 }), { on: 6, now: ['6@use'], cls: 'draw', wait: '@use' });
    return { s: s };
  };

  // step 6: a page goes into the model on the laptop, and numbers come out
  S[6] = function () {
    var s = '', i, d = '', LX = 452, LW = 404;
    s += w.paper(96, 130, 296, 200, 'Help page', NAVY, { on: 0 }) + w.row(96, 226, 296, 'Payment declined', '', { on: 0, now: ['1@text', '4@text'] }) + w.txt(120, 270, 'A store refuses', { on: 0 }) + w.txt(120, 302, 'your payment', { on: 0 });
    s += t.nums(956, 126, 228, ['0.047', '0.083', '−0.126', '... and more'], { on: 1, now: ['1@list', '4@numbers'], wait: '@list' }) + w.tag('Embedding', 1070, 314, { on: 2, now: ['2@embedding'], wait: '@embedding' });
    s += w.laptop(LX, 112, LW, { on: 3, now: ['5@laptop'], wait: '@program' }) + t.model(LX + LW / 2, 188, .72, 'm5', { on: 3, now: ['3@embedding', '4@reads'], wait: '@program' });
    s += w.ar('M402,230 H424', [436, 230], { on: 3, now: ['4@reads'], wait: '@embedding' }) + w.ar('M872,230 H932', [944, 230], { on: 3, now: ['4@gives'], wait: '@embedding+500' }, GREEN);
    s += part(k.icon('ollama', LX + 76, 326) + text(LX + 102, 334, 'nomic-embed-text', B), KP({ on: 5, wait: '@model' }));
    s += part('<path class="rule" d="M96,404 H1184"/>', KP({ on: 6, wait: 0 })) + w.txt(96, 450, 'A shelf: 3 numbers', { on: 6, wait: 0 }) + ['Aisle 4', 'Shelf 2', 'Meter 3'].map(function (q, j) { return part(label(0, 442, q, null, { left: 400 + j * 136 }), { on: 6, now: ['6@three'], wait: '@three' }); }).join('');
    for (i = 0; i < 136; i++) d += 'M' + (100 + i * 8) + ',' + (544 - 8 - (i * 37 % 19)) + ' V' + (544 + 8 + (i * 53 % 17)) + ' ';
    s += w.txt(96, 502, 'This model: 768 numbers', { on: 6, wait: '@model' }) + part('<path d="' + d + '" stroke="#8DA3C4" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 6, wait: '@seven' }));
    s += w.tag('The text is like the product', 340, 614, { on: 7, now: ['7@product'], wait: '@text' }) + w.tag('The model is like the clerk', 900, 614, { on: 7, now: ['7@clerk'], wait: '@model' });
    return { s: s, go: { 4: function (mv) { if (mv) k.pulse('m5', mv, [L(4, '@reads', 0)]); } } };
  };

  // the left side of steps 6 and 7: model, numbers, map
  // step 7: the pages
  S[7] = function () {
    var s = '', w1 = L(1, '@gives', 0), w4 = L(4, '@page', 200), P6 = t.PAGES;
    s += part(k.paper(96, 112, 390, 330, 'Help pages', NAVY), { on: 0, cls: 'keep' }) + P6.map(function (p, i) { var y = 200 + i * 40; return part('<rect class="hl" x="108" y="' + (y - 19) + '" width="366" height="38" rx="6"/>' + text(124, y + 8.2, p[0]), { on: 0, now: i ? [] : [], cls: 'keep' }) + part('<rect x="108" y="' + (y - 19) + '" width="366" height="38" rx="6" fill="#6B87B5" fill-opacity=".18"/><path d="M108,' + (y - 19) + ' v38" stroke="' + NAVY + '" stroke-width="4"/>', { on: 1, off: 2, cls: 'keep plain', wait: w1 + i * 300 }); }).join('');
    s += part(arrow('M170,452 V484', [170, 496], NAVY, { a: 90 }), { on: 1, cls: 'draw keep', wait: '@embedding' }) + t.model(170, 546, .5, 'm6', { on: 1, now: ['1@model', '2@model'], wait: '@embedding' }, 0) + part(text(96, 612, 'Embedding model'), { on: 1, cls: 'keep', wait: '@embedding' });
    s += part(arrow('M228,546 H262', [274, 546], GREEN), { on: 2, cls: 'draw keep', wait: '@back' }) + part('<rect class="hl" x="279" y="513" width="206" height="66" rx="10"/><rect x="284" y="518" width="196" height="56" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + text(382, 554.4, '0.047, 0.083 ...', { a: 'middle' }), { on: 2, now: ['2@list', '3@saves'], cls: 'keep', wait: '@list' });
    s += part(text(330, 612, 'Saved'), { on: 3, cls: 'keep', wait: '@saves' }) + part(k.tick(414, 604), { on: 3, cls: 'keep', wait: '@time' });
    s += part(text(560, 630, 'This flat map shows only a part of the numbers'), { on: 6, cls: 'keep', wait: '@flat' });
    // the map is a plate in space, and each page is a block on it. For the word "flat" the plate shows how thin it is
    var v = k.studio, d = k.d3, M = d.map('m7', 0); s += v.scene(M.html, { on: 4, wait: 0 }, 'm7s', d.CAM);
    var pulse = { 1: function () { k.pulse('m6', true, [L(1, '@embedding', 200)]); }, 2: function () { k.pulse('m6', true, [L(2, '@model', 0)]); } };
    return { s: s, go: d.go(6, function (n) { M.rest({ pages: n >= 4, hi: n === 5 ? [4, 5] : [] }); }, {
      1: pulse[1], 2: pulse[2],
      4: function () { v.move('m7', true, [[0, Object.assign({}, M.P, { ry: -46, z: -200 }), v.OUT], [1100, M.P]]); P6.forEach(function (g, i) { var a = Math.max(500, w4) + i * 240; M.drop('m7c' + i, M.at(i), a); M.show('m7n' + i, a + 380); }); },
      5: function () { [[5, '@bill'], [4, '@statement']].forEach(function (q) { var a = L(5, q[1], 0); M.hop('m7c' + q[0], M.at(q[0]), a); M.show('m7n' + q[0] + 'h', a); }); },
      6: function () { var a = L(6, '@flat', 300); v.move('m7', true, [[0, M.P], [a, M.P, v.IO], [a + 1000, M.F], [a + 1900, M.F, v.IO], [a + 2900, M.P]]); }
    }) };
  };

  // step 8: the question on the same map
  S[8] = function () {
    var s = '', w4 = L(4, '@looks', 0), R = [['Payment declined', '0.65', 6, '@zero', 0], ['Order a new card', '0.60', 7, '@zero', 1], ['Reset your password', '0.45', 7, '@four', 2]];
    s += part(k.paper(96, 112, 390, 148, 'The question', '#8E9F66'), { on: 1, cls: 'keep', wait: 0 }) + part('<rect class="hl" x="108" y="184" width="366" height="68" rx="8"/>' + text(122, 211, 'my card got rejected') + text(122, 241, 'in a shop'), { on: 1, now: ['1@words', '2@question'], cls: 'keep', wait: 0 });
    s += part(arrow('M170,264 V288', [170, 300], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@reads' }) + t.model(170, 348, .5, 'm7n', { on: 2, now: ['2@model'], wait: 0 }, 0) + part(text(96, 414, 'The same model'), { on: 2, cls: 'keep', wait: '@model' });
    s += part(arrow('M228,348 H262', [274, 348], GREEN), { on: 2, cls: 'draw keep', wait: '@back' }) + part('<rect class="hl" x="279" y="315" width="206" height="66" rx="10"/><rect x="284" y="320" width="196" height="56" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + text(382, 356.4, '−0.010, 0.023 ...', { a: 'middle' }), { on: 2, now: ['2@numbers'], cls: 'keep', wait: '@numbers' });
    s += part('<path class="rule" d="M96,438 H486"/>' + text(96, 474, 'Score', B) + t.small(486, 474, '3 of the 6 pages', 'end'), { on: 6, cls: 'keep', wait: '@score' }) + R.map(function (r, i) { var y = 512 + i * 44; return part(k.hi(96, y, 390) + text(112, y + 8.2, r[0]) + text(470, y + 8.2, r[1], { a: 'end', s: 'font-weight:650' }), { on: r[2], now: i ? [r[2] + r[3]] : ['6@zero', '8@first'], cls: 'keep', wait: r[3] }); }).join('');
    // the question comes down on the same plate, looks at each page, and the nearest one turns to mint
    var v = k.studio, d = k.d3, M = d.map('m8', 1); s += v.scene(M.html, { on: 0 }, 'm8s', d.CAM);
    return { s: s, go: d.go(8, function (n) { M.rest({ pages: 1, q: n >= 3, lines: n === 4, best: n >= 5, hi: n === 5 || n === 8 ? [0] : n === 7 ? [1, 2] : [] }); }, {
      2: function () { k.pulse('m7n', true, [L(2, '@model', 0)]); },
      3: function () { var a = L(3, '@place', 300); M.drop('m8cq', M.q, a, 320); M.show('m8nq', a + 400); },
      4: function () { for (var i = 0; i < 6; i++) M.show('m8l' + i, w4 + i * 200); M.hop('m8cq', M.q, w4 - 200); },
      5: function () { var a = L(5, '@payment', 200), A = M.at(0), Z = Object.assign({}, A, { z: 28 }); for (var i = 0; i < 6; i++) M.hide('m8l' + i, 0); M.show('m8lx', 200); M.show('m8n0h', a); v.move('m8c0', true, [[0, A], [a, A, v.IN], [a + 260, Object.assign({}, A, { z: 90 })], [a + 261, Object.assign({}, A, { z: 90, s: .001 })]]); v.move('m8cx', true, [[0, Object.assign({}, Z, { z: 90, o: 0 })], [a + 259, Object.assign({}, Z, { z: 90, o: 0 })], [a + 260, Object.assign({}, Z, { z: 90 }), v.OUT], [a + 620, Z]]); },
      7: function () { [[1, '@card'], [2, '@passwords']].forEach(function (q) { var a = L(7, q[1], 0); M.hop('m8c' + q[0], M.at(q[0]), a); M.show('m8n' + q[0] + 'h', a); }); },
      8: function () { var a = L(8, '@right', 0); M.hop('m8cx', Object.assign(M.at(0), { z: 28 }), a); M.show('m8n0h', a); }
    }) };
  };

  // step 9: two arrows and their angle. One unit is 104 px
  S[9] = function () {
    var s = '', ox = 640, oy = 556, u = 104, P = function (a, b) { return [ox + a * u, oy - b * u]; }, a = P(1, 2), b = P(3, 4), i, g = '', A1 = Math.atan2(2, 1), A2 = Math.atan2(4, 3), r = 150, arc = function (an) { return [ox + r * Math.cos(an), oy - r * Math.sin(an)]; }, c1 = arc(A1), c2 = arc(A2);
    var ray = function (e, c, id) { var an = Math.atan2(e[1] - oy, e[0] - ox) * 180 / Math.PI, l = Math.hypot(e[0] - ox, e[1] - oy), f = (l - 12) / l; return arrow('M' + ox + ',' + oy + ' L' + (ox + (e[0] - ox) * f) + ',' + (oy + (e[1] - oy) * f), e, c, { a: an, w: 3.4 }); };
    for (i = 1; i < 5; i++) g += text(ox + i * u, oy + 32, i, { a: 'middle', c: 'k' }) + text(ox - 22, oy - i * u + 8, i, { a: 'middle', c: 'k' });
    s += part(k.paper(96, 112, 390, 150, 'Score', NAVY), { on: 0, off: 2, cls: 'keep' }) + part(k.hi(108, 212, 366) + text(124, 220.2, 'Payment declined') + text(456, 220.2, '0.65', { a: 'end', s: bold }), { on: 0, off: 2, now: ['1@score'], cls: 'keep' }) + part(label(0, 320, 'How?', null, { left: 96 }), { on: 1, off: 2, now: ['1@how'], wait: '@how' });
    s += part('<rect class="sheet" x="560" y="112" width="634" height="500" rx="12"/><path d="M' + ox + ',' + (oy + 8) + ' V130 M' + (ox - 8) + ',' + oy + ' H1170" stroke="#8793AC" stroke-width="1.8" fill="none"/>' + g + text(ox - 22, oy + 32, '0', { a: 'middle', c: 'k' }), { on: 2, cls: 'keep', wait: 0 });
    s += part(text(96, 146, 'First text') + '<rect class="hl" x="286" y="118" width="150" height="42" rx="8"/><rect x="290" y="121" width="142" height="36" rx="7" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + text(361, 147.4, '1, 2', { a: 'middle' }), { on: 3, now: ['3@first'], cls: 'keep', wait: '@first' }) + part(text(96, 202, 'Second text') + '<rect class="hl" x="286" y="174" width="150" height="42" rx="8"/><rect x="290" y="177" width="142" height="36" rx="7" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + text(361, 203.4, '3, 4', { a: 'middle' }), { on: 3, now: ['3@second'], cls: 'keep', wait: '@second' });
    s += part('<circle cx="' + a[0] + '" cy="' + a[1] + '" r="7" fill="#8DA3C4"/>' + text(a[0] - 16, a[1] - 14, 'First', { a: 'end' }), { on: 3, cls: 'keep', wait: '@one' }) + part('<circle cx="' + b[0] + '" cy="' + b[1] + '" r="7" fill="#8DA3C4"/>' + text(b[0] + 18, b[1] + 8, 'Second'), { on: 3, cls: 'keep', wait: '@three' });
    s += part(ray(b, '#5E9698'), { on: 4, cls: 'draw keep', wait: L(4, '@each', 500) }) + part(ray(a, NAVY), { on: 4, cls: 'draw keep', wait: '@arrow' });
    s += part('<path d="M' + c1[0] + ',' + c1[1] + ' A' + r + ',' + r + ' 0 0 1 ' + c2[0] + ',' + c2[1] + '" fill="none" stroke="' + BAD + '" stroke-width="3.2"/>', { on: 5, cls: 'keep', wait: '@angle' }) + part(label(0, 470, 'Small angle', [c2[0] + 3, c2[1] + 6], { left: 840, from: [840, 470] }), { on: 5, now: ['5@angle', '6@angle'], wait: '@angle' });
    s += part(label(0, 292, 'Angle', null, { left: 96 }) + arrow('M200,292 H236', [248, 292], NAVY) + label(0, 292, 'Cosine', null, { left: 256 }) + arrow('M372,292 H408', [420, 292], NAVY) + label(0, 292, 'Score', null, { left: 428 }), { on: 6, now: ['6@cosine'], cls: 'draw', wait: '@cosine' });
    s += part('<rect x="112" y="396" width="400" height="8" rx="4" fill="#D6DEEC"/><path d="M112,388 v24 M512,388 v24" stroke="#8793AC" stroke-width="2"/>' + text(112, 372, '0', { a: 'middle' }) + text(512, 372, '1', { a: 'middle' }), { on: 7, cls: 'keep', wait: 0 }) + part(text(490, 446, 'Same direction', { a: 'end' }), { on: 7, cls: 'keep', wait: '@same' });
    s += part('<path d="M504,486 V420" stroke="' + NAVY + '" stroke-width="2.4"/><path d="M504,406 l-6.5,15 h13 Z" fill="' + NAVY + '"/>' + label(0, 506, 'Score 0.98', null, { right: 536 }), { on: 7, now: ['7@zero'], wait: '@zero' });
    s += part(label(0, 584, 'Same formula for 768 numbers', null, { left: 96 }), { on: 8, now: ['8@formula'], wait: '@formula' });
    return { s: s };
  };
})();

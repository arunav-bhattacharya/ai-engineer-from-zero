/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.ra, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, IO = 'ease-in-out', small = k.small;

  // step 1: thirty days or sixty
  S[1] = function () {
    var C = k.chatPlace({ name: 'Jack', app: 'Help bot', w: 400, h: 440, ny: 470 }), X = 742, s = '', T = ['New prompt', 'Larger model', 'Other search'], g = [['6@prompt', '@prompt'], ['6@model', '@model'], ['6@search', '@search']];
    s += C.who({ on: 1, now: ['1@jack', '2@he'], wait: '@jack' }) + C.win({ on: 2, wait: '@bot' });
    s += C.q(170, ['How far ahead can I', 'schedule a payment, and', 'what is the most I can', 'pay at once?'], { on: 2, now: [], wait: '@how' });
    s += C.a(324, ['You can pay up to $10,000', 'per payment and schedule', 'up to 30 days ahead.'], { on: 3, now: ['3@says'], wait: '@says' });
    s += part(k.paper(X, 106, 420, 230, 'The help page', '#5E9698'), KP({ on: 4, wait: 0 })) + part(k.hi(X + 14, 208, 392) + text(X + 30, 216, 'Up to $10,000') + '<g transform="translate(' + (X + 370) + ' 208)">' + k.tick(0, 0) + '</g>', KP({ on: 4, now: ['4@right'], wait: '@right' }));
    s += part(k.hi(X + 14, 266, 392, 1) + text(X + 30, 274, 'Up to 60 days ahead') + k.xmark(X + 370, 266), KP({ on: 4, now: ['4@sixty'], wait: '@sixty' })) + t.bad(X, 370, 'The bot said 30 days', { on: 4, wait: '@days' });
    s += part(text(X, 450, 'What do you repair?', B), KP({ on: 5, wait: '@repair' })) + part(label(0, 500, T[0] + '?', null, { left: X }), { on: 6, now: [g[0][0]], wait: g[0][1] }) + part(label(0, 500, T[1] + '?', null, { left: X + 190 }), { on: 6, now: [g[1][0]], wait: g[1][1] }) + part(label(0, 556, T[2] + '?', null, { left: X }), { on: 6, now: [g[2][0]], wait: g[2][1] });
    return { s: s, dy: 6 };
  };

  // step 2: two halves
  S[2] = function () {
    var s = '', Y = 356, i, pg = [[560, 320], [614, 320], [560, 392], [614, 392]];
    s += part(k.win(268, 200, 690, 310, 'The bot', 'chat'), KP({ on: 1, wait: 0 })) + part('<ellipse class="halo" cx="368" cy="' + Y + '" rx="66" ry="58"/>' + t.lens(362, Y - 6, 1.25) + label(368, 456, 'Search'), { on: 1, now: ['2@search', '4@search'], wait: '@halves' });
    s += k.brain(838, Y, .92, 'n2', { on: 1, now: ['3@model', '4@model'], wait: L(1, '@halves') + 350 });
    s += part([0, 1, 2].map(function (i) { return k.page(140 + i * 13, Y - 14 + i * 9, 1.5); }).join('') + label(158, 456, 'Help pages'), { on: 2, now: ['2@help'], wait: '@help' }) + part(arrow('M212,' + Y + ' H288', [300, Y], NAVY), KP({ on: 2, cls: 'draw keep', wait: '@picks' }));
    for (i = 0; i < 4; i++) s += part(k.page(pg[i][0], pg[i][1], 1.1, '#8DA3C4'), KP({ on: 2, wait: L(2, '@four') + i * 170 }));
    s += part(arrow('M438,' + Y + ' H508', [520, Y], NAVY), KP({ on: 2, cls: 'draw keep', wait: '@four' })) + part(label(588, 456, 'Four texts'), { on: 2, now: ['2@texts', '3@texts'], wait: '@texts' });
    s += part(arrow('M654,' + Y + ' H738', [750, Y], NAVY), KP({ on: 3, cls: 'draw keep', wait: '@reads' })) + part(arrow('M926,' + Y + ' H1014', [1026, Y], GREEN), KP({ on: 3, cls: 'draw keep', wait: '@writes' })) + part(t.hl(1030, Y - 70, 154, 140) + '<rect class="sheet" x="1036" y="' + (Y - 64) + '" width="142" height="128" rx="12"/><path d="M1058,' + (Y - 32) + ' h98 M1058,' + (Y - 8) + ' h98 M1058,' + (Y + 16) + ' h60" stroke="#C3CAD8" stroke-width="6" stroke-linecap="round"/>' + label(1107, 456, 'Answer'), { on: 3, now: ['3@answer', '5@answer'], wait: '@answer' });
    s += part('<g transform="translate(424 306)">' + k.cross(0, 0) + '</g>' + text(368, 556, 'It misses a text', { a: 'middle', s: t.badf }), KP({ on: 4, wait: '@misses' })) + part('<g transform="translate(906 306)">' + k.cross(0, 0) + '</g>' + text(838, 556, 'It uses a text badly', { a: 'middle', s: t.badf }), KP({ on: 4, wait: '@uses' }));
    s += part(text(96, 146, 'One total score', B), KP({ on: 5, wait: '@only' })) + t.bad(282, 138, 'Something is wrong', { on: 5, wait: '@something' });
    s += part(label(0, 138, 'But where?', null, { left: 574 }), { on: 6, now: ['6@where'], wait: '@where' }) + t.ring(284, 262, 168, 234, { on: 6, now: ['6@where'], wait: 0 }) + t.ring(748, 262, 180, 234, { on: 6, now: ['6@where'], wait: 0 });
    return { s: s, go: { 3: function (mv) { k.pulse('n2', mv, [L(3, '@reads', 0)]); } } };
  };

  // the hut of the meadow gets a halo and its name
  function store(o) { var a = t.at(t.HUT[0], t.HUT[1]); return part(label(0, 124, 'Store room', [a[0] - 34, a[1] - 90], { left: 90 }), o); }
  function name(u, v, x, y, n, o) { var a = t.at(u, v); return part(label(x, y, n, [a[0], a[1] + 6]), o); }
  var J = [-96, -74], PK = [-62, -6], BD = [160, -36];

  // step 3: the tent falls down
  S[3] = function () {
    var s = '', b0 = t.at(-26, -44), b1 = t.at(108, -84), X = 800, card = function (y, no, a, o) { return part(t.hl(X - 6, y - 6, 332, 80) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="320" height="68" rx="10"/><circle cx="' + (X + 38) + '" cy="' + (y + 34) + '" r="16" fill="#EDF1F8"/>' + text(X + 38, y + 42, no, { a: 'middle', s: 'font-weight:650' }) + text(X + 72, y + 42, a), KP(o)); };
    s += t.meadow({ on: 1, wait: 0 }) + store({ on: 2, now: ['2@store'], wait: '@store' });
    s += t.tent('up', { on: 3, off: '4@badly', now: ['3@tent'], wait: '@builds' }) + t.tent('lean', { on: 4, off: '4@falls', now: ['4@badly'], wait: L(4, '@badly') + 100 }) + t.tent('down', { on: 4, now: ['4@falls'], wait: L(4, '@falls') + 100 });
    s += t.on('Figure', PK[0], PK[1], { on: 2, now: ['2@person'], wait: '@person' }, t.PACK) + t.on('Figure', J[0], J[1], { on: 1, off: '5@jack', now: ['1@jack'], wait: '@jack' }, k.CAST.Jack) + name(J[0], J[1], 178, 560, 'Jack', { on: 1, now: ['1@jack', '5@jack', '6@he'], wait: '@jack' });
    s += t.on('Figure', J[0], J[1], { on: 5, now: ['5@jack', '6@he'], wait: L(5, '@jack') + 100 }, Object.assign({}, k.CAST.Jack, { pose: 'hold', thing: t.BOOK }));
    s += '<g id="bag3">' + part(k.halo(b0[0], b0[1], 52, 24) + k.draw('CampBag', b0[0], b0[1], t.M.f), { on: 2, now: ['2@bag', '6@bag'], wait: '@bag', cls: 'keep' }) + '</g>';
    s += t.on('Figure', BD[0], BD[1], { on: 3, now: ['3@another', '5@builder'], wait: '@another' }, Object.assign({ flip: 1 }, t.BUILD)) + name(BD[0], BD[1], 650, 610, 'The builder', { on: 3, now: ['3@another', '5@builder'], wait: '@another' });
    s += card(130, 1, 'Pack the bag', { on: 2, now: ['2@packs', '6@bag'], wait: '@packs' }) + part(arrow('M960,208 V234', [960, 246], NAVY, { a: 90 }), KP({ on: 3, cls: 'draw keep', wait: '@gets' })) + card(258, 2, 'Build the tent', { on: 3, now: ['3@builds', '5@builder'], wait: '@builds' }) + part(arrow('M960,336 V362', [960, 374], BAD, { a: 90 }), KP({ on: 4, cls: 'draw keep', wait: '@minutes' })) + part('<rect class="bad" x="' + X + '" y="386" width="320" height="68" rx="10"/>' + text(X + 72, 428, 'The tent falls down', { s: t.badf }) + k.xmark(X + 38, 420), KP({ on: 4, wait: '@falls' }));
    s += part(label(0, 516, 'A better builder?', null, { left: X }), { on: 5, now: ['5@better'], wait: '@show' }) + part(label(0, 572, 'First: look into the bag', null, { left: X }), { on: 6, now: ['6@looks'], wait: '@looks' });
    var d = [b1[0] - b0[0], b1[1] - b0[1]], end = function () { k.fly('bag3', false, [[0, d, 1]]); };
    return { s: s, go: { 0: function () { k.fly('bag3', false, [[0, [0, 0], 1]]); }, 1: function () { k.fly('bag3', false, [[0, [0, 0], 1]]); }, 2: function () { k.fly('bag3', false, [[0, [0, 0], 1]]); }, 3: function (mv) { var a = L(3, '@gets'); k.fly('bag3', mv, [[0, [0, 0], 1], [a, [0, 0], 1, IO], [a + 1100, d, 1]]); }, 4: end, 5: end, 6: end } };
  };

  // the four parts, large, with their names
  var PARTS = [['CampPoles', 'Poles', .92, 4], ['CampCloth', 'Cloth', 1.15, 8], ['CampPegs', 'Pegs', 1.25, 2], ['CampRopes', 'Ropes', 1.1, 6]];

  // step 4: the bag and the list
  S[4] = function () {
    var s = '', X = 780, y = function (i) { return 214 + i * 72; }, w4 = ['@poles', '@cloth', '@pegs', '@ropes'], G = [[-8, -84], [54, -84], [100, -88], [136, -86]], st = t.at(-112, 44);
    s += t.meadow({ on: 1, wait: 0 }) + part(k.halo(st[0], st[1], 100, 56) + k.draw('CampHut', st[0], st[1], t.M.f), KP({ on: 6, now: ['6@store'], wait: 0 })) + t.tent('down', { on: 1, now: [], wait: 0 }) + store({ on: 6, now: ['6@store'], wait: '@store' });
    s += t.on('Figure', J[0], J[1], { on: 1, now: ['1@jack', '3@jack'], wait: '@jack' }, Object.assign({}, k.CAST.Jack, { pose: 'carry', slip: 1 })) + name(J[0], J[1], 178, 560, 'Jack', { on: 1, now: ['1@jack', '3@jack'], wait: '@jack' });
    s += part(k.paper(X, 110, 400, 400, 'Parts list: large tent', '#8E9F66'), KP({ on: 1, wait: '@list' }));
    PARTS.forEach(function (p, i) { s += part(k.hi(X + 14, y(i), 372, i === 3 ? 0 : 0) + k.draw(p[0], X + 84, y(i) + p[3], p[2]) + text(X + 160, y(i) + 8, p[1]), KP({ on: 2, now: ['2' + w4[i]], wait: w4[i] })); });
    s += t.on('CampBag', G[0][0], G[0][1], { on: 3, now: ['3@bag'], wait: '@bag' }, { open: 1 }, [52, 24]) + name(G[0][0], G[0][1], 372, 610, 'The bag', { on: 3, now: ['3@bag'], wait: '@bag' });
    [0, 1, 2].forEach(function (i) { s += t.on(PARTS[i][0], G[i + 1][0], G[i + 1][1], { on: 4, now: ['4' + w4[i]], wait: w4[i] }, {}, [40, 18]) + part(k.tick(X + 350, y(i)), KP({ on: 4, wait: w4[i] })); });
    s += part('<rect x="' + (X + 14) + '" y="' + (y(3) - 32) + '" width="372" height="64" rx="8" fill="none" stroke="' + BAD + '" stroke-width="2.2"/>' + k.xmark(X + 350, y(3)), KP({ on: 4, wait: '@ropes' })) + t.on('Figure', BD[0], BD[1], { on: 1, now: ['5@builder', '6@builder'], wait: 0 }, Object.assign({ flip: 1 }, t.BUILD));
    s += part(label(0, 560, 'The first tent of the builder', null, { left: X }), { on: 5, now: ['5@first'], wait: '@first' }) + part(text(X, 624, 'More practice') + k.xmark(X + 176, 616), KP({ on: 6, wait: '@practice' })) + t.good(X + 208, 616, 'Repair the bag', { on: 6, wait: '@repair' });
    return { s: s };
  };

  // step 5: the same two jobs
  S[5] = function () {
    var s = '', X = [176, 394, 612, 830, 1066], Y = 290, Z = 440, A = function (i, y, o) { return part(arrow('M' + (X[i] + (i === 0 ? 84 : 60)) + ',' + y + ' H' + (X[i + 1] - (i === 3 ? 126 : 72)), [X[i + 1] - (i === 3 ? 114 : 60), y], '#8DA3C4'), KP(Object.assign({ cls: 'draw keep' }, o))); }, up = function (i, d, o, h) { return part(k.halo(X[i], Y, h || 40, 18) + d, o); }, lab = function (i, y, n, o) { return part(label(X[i], y, n), o); };
    s += up(1, k.draw('Figure', X[1], Y, 1.5, t.PACK), { on: 1, now: ['1@two', '2@person'], wait: 0 }) + lab(1, 336, 'The packer', { on: 1, now: ['1@two', '2@person'], wait: 0 }) + up(3, k.draw('Figure', X[3], Y, 1.5, Object.assign({}, t.BUILD)), { on: 1, now: ['1@two', '4@builder'], wait: 0 }) + lab(3, 336, 'The builder', { on: 1, now: ['1@two', '4@builder'], wait: 0 });
    s += up(0, k.draw('CampHut', X[0], Y - 28, 1.02), { on: 2, now: ['2@store'], wait: '@store' }, 90) + lab(0, 336, 'Store room', { on: 2, now: ['2@store'], wait: '@store' }) + A(0, 262, { on: 2, wait: '@search' });
    s += part([0, 1, 2].map(function (i) { return k.page(X[0] - 13 + i * 13, Z - 9 + i * 9, 1.35); }).join('') + label(X[0], 528, 'Help pages'), { on: 2, now: ['2@help'], wait: '@help' }) + part('<ellipse class="halo" cx="' + X[1] + '" cy="' + Z + '" rx="60" ry="50"/>' + t.lens(X[1] - 5, Z - 6, 1.1) + label(X[1], 528, 'Search'), { on: 2, now: ['2@search'], wait: '@search' }) + A(0, Z, { on: 2, wait: '@search' });
    s += up(2, k.draw('CampBag', X[2], Y - 22, 1.5), { on: 3, now: ['3@bag'], wait: '@bag' }, 66) + lab(2, 336, 'The bag', { on: 3, now: ['3@bag'], wait: '@bag' }) + A(1, 262, { on: 3, wait: '@bag' }) + A(1, Z, { on: 3, wait: '@prompt' });
    s += part('<rect class="sheet" x="' + (X[2] - 56) + '" y="' + (Z - 52) + '" width="112" height="104" rx="10"/>', KP({ on: 3, wait: '@prompt' })) + lab(2, 528, 'The prompt', { on: 3, now: ['3@prompt'], wait: '@prompt' }) + [0, 1, 2, 3].map(function (i) { return part(k.page(X[2] - 24 + (i % 2) * 48, Z - 24 + (i > 1 ? 48 : 0), .76, '#8DA3C4'), KP({ on: 3, wait: L(3, '@four') + i * 130 })); }).join('');
    s += k.brain(X[3], Z, .66, 'n5', { on: 4, now: ['4@model'], wait: '@model' }, 0) + lab(3, 528, 'The model', { on: 4, now: ['4@model'], wait: '@model' }) + A(2, 262, { on: 4, wait: '@builder' }) + A(2, Z, { on: 4, wait: '@model' });
    s += up(4, k.draw('CampTent', X[4], Y - 38, .9, { ropes: 1 }), { on: 4, now: ['4@tent'], wait: '@tent' }, 112) + lab(4, 336, 'The tent', { on: 4, now: ['4@tent'], wait: '@tent' }) + part('<rect class="sheet" x="' + (X[4] - 62) + '" y="' + (Z - 46) + '" width="124" height="92" rx="12"/><path d="M' + (X[4] - 42) + ',' + (Z - 20) + ' h84 M' + (X[4] - 42) + ',' + Z + ' h84 M' + (X[4] - 42) + ',' + (Z + 20) + ' h50" stroke="#C3CAD8" stroke-width="6" stroke-linecap="round"/>', KP({ on: 4, wait: '@answer' })) + lab(4, 528, 'The answer', { on: 4, now: ['4@answer'], wait: '@answer' }) + A(3, 262, { on: 4, wait: '@tent' }) + A(3, Z, { on: 4, wait: '@answer' });
    s += part(k.slip(120, 606, 1.2, '#8E9F66') + label(0, 606, 'The parts list', null, { left: 152 }), { on: 5, now: ['5@list'], wait: '@parts' }) + part(text(346, 616, '=', { s: 'font-size:30px;font-weight:650' }), KP({ on: 6, wait: '@writes' })) + part(label(0, 606, 'The right texts of a question', null, { left: 384 }), { on: 6, now: ['6@texts'], wait: '@writes' }) + part(text(760, 614, 'You write it yourself', B), KP({ on: 5, wait: '@write' }));
    return { s: s, dy: 0 };
  };

  // step 6: two scores for the bag. The two frames lie over each other: needed, and in the bag
  S[6] = function () {
    var s = '', X = function (i) { return 432 + i * 138; }, Y = 268, O = [['CampRopes', 'Ropes', 1.7], ['CampPoles', 'Poles', 1.3], ['CampCloth', 'Cloth', 1.7], ['CampPegs', 'Pegs', 1.9], ['CampBall', 'Football', 1.9], ['CampRadio', 'Radio', 1.35]], it = function (i, o) { return part(k.halo(X(i), Y, 60, 26) + k.draw(O[i][0], X(i), Y + (i === 4 ? 16 : i === 5 ? 14 : 0), O[i][2]), o) + part(text(X(i), 338, O[i][1], { a: 'middle' }), KP(Object.assign({}, o, { now: [] }))); };
    s += part(k.halo(200, 300, 104, 50) + k.draw('CampBag', 200, 290, 2.5, { open: 1 }) + label(200, 388, 'The bag'), { on: 1, now: ['1@bag'], wait: 0 });
    s += part('<rect x="' + (X(0) - 66) + '" y="172" width="' + (3 * 138 + 132) + '" height="190" rx="16" fill="#F2F5EC" stroke="#8E9F66" stroke-width="2"/>' + label(0, 134, 'The tent needs 4', null, { left: X(0) - 66 }), { on: 2, now: ['2@needs'], cls: 'keep', wait: '@needs' });
    s += part('<rect x="' + (X(1) - 70) + '" y="186" width="' + (4 * 138 + 134) + '" height="200" rx="16" fill="#A394B8" fill-opacity=".10" stroke="#84749B" stroke-width="2"/>', KP({ on: 2, wait: '@bag' })) + part(label(0, 424, 'In the bag', null, { right: X(5) + 64 }), { on: 2, now: ['2@bag'], wait: '@bag' });
    s += it(1, KP({ on: 2, now: [], wait: '@three' })) + it(2, KP({ on: 2, now: [], wait: L(2, '@three') + 200 })) + it(3, KP({ on: 2, now: [], wait: L(2, '@three') + 400 })) + it(0, KP({ on: 2, now: [], wait: '@four' })) + part(k.cross(X(0) + 44, 206), KP({ on: 2, wait: '@bag' }));
    s += t.score(96, 500, 'Recall', 3, 4, { on: 3, wait: '@recall' }, ['3@recall']) + part(text(500, 508, '3 of 4', B), KP({ on: 3, wait: '@recall' })) + part(text(610, 508, 'How much of what you need is there'), KP({ on: 3, wait: '@much' }));
    s += it(4, { on: 4, now: ['4@football', '6@extra'], wait: '@football' }) + it(5, { on: 4, now: ['4@radio', '6@extra'], wait: '@radio' });
    s += t.score(96, 566, 'Precision', 3, 5, { on: 5, wait: '@precision' }, ['5@precision']) + part(text(500, 574, '3 of 5', B), KP({ on: 5, wait: '@three' })) + part(text(610, 574, 'How much of the bag is useful'), KP({ on: 5, wait: '@useful' }));
    s += part(label(0, 134, 'They take room', null, { right: X(5) + 64 }), { on: 6, now: ['6@room'], wait: '@room' }) + part(small(96, 626, 'Example numbers'), KP({ on: 3, wait: '@recall' }));
    return { s: s, dy: 4 };
  };

  // step 7: the question of Jack in numbers
  S[7] = function () {
    var s = '', X = 480, y = function (i) { return 206 + i * 56; };
    s += part(k.paper(96, 110, 330, 184, 'The question needs', '#8E9F66'), KP({ on: 1, wait: 0 })) + part(t.row(118, 206, 286, '', 'Limits'), KP({ on: 2, now: ['2@limits'], wait: '@limits' })) + part(t.row(118, 260, 286, '', 'Scheduling ahead'), KP({ on: 2, now: ['2@future'], wait: '@future' }));
    s += part(k.paper(X, 110, 380, 296, 'The search brought', '#8DA3C4'), KP({ on: 3, wait: '@search' })) + t.TEXTS.map(function (n, i) { return part(t.row(X + 22, y(i), 336, i + 1, n), KP({ on: 3, wait: L(3, '@four') + i * 150 })); }).join('');
    s += part(t.mark(X + 22, y(0), 336, 'ok'), KP({ on: 3, wait: '@only' })) + part(t.mark(118, 206, 286, 'ok'), KP({ on: 3, wait: '@only' }));
    s += part(text(916, 146, 'Recall', B), KP({ on: 4, wait: '@recall' })) + k.cells(934, 188, 2, 2, function (i) { return i ? 'bad' : 'ok'; }, { on: 4, wait: '@one', step: 200 }, 40, 48) + part(label(0, 188, '1 of 2', null, { left: 1100 }), { on: 4, now: ['4@recall'], wait: '@one' });
    s += part(text(916, 272, 'Precision', B), KP({ on: 4, wait: '@precision' })) + k.cells(934, 314, 4, 4, function (i) { return i ? 'bad' : 'ok'; }, { on: 4, wait: '@precision', step: 160 }, 34, 41) + part(label(0, 314, '1 of 4', null, { left: 1100 }), { on: 4, now: ['4@precision'], wait: '@precision' });
    s += part('<rect x="96" y="336" width="330" height="140" rx="10" fill="#FBF3F0" stroke="' + BAD + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(122, 378, 'Scheduling ahead', B) + text(122, 412, 'up to 60 days ahead') + text(122, 452, 'Not in the list', { s: t.badf }), KP({ on: 5, wait: '@sixty' })) + part(t.mark(118, 260, 286, 'bad'), KP({ on: 5, wait: '@there' })) + part(label(0, 450, 'The model never saw it', null, { left: X }), { on: 5, now: ['5@never'], wait: '@model' });
    s += part(k.dev('chat', 152, 566, .9) + k.xmark(206, 600) + text(228, 574, 'No chat model'), KP({ on: 6, wait: '@chat' })) + part('<g transform="translate(494 566)"><rect x="-46" y="-34" width="92" height="68" rx="9" fill="#fff" stroke="#AEB8CB" stroke-width="1.4"/><path d="M-12,-14 L-28,0 L-12,14 M12,-14 L28,0 L12,14 M5,-18 L-5,18" fill="none" stroke="#3F6E70" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>' + label(0, 566, 'Code compares the names', null, { left: 566 }), { on: 6, now: ['6@code'], wait: '@code' });
    return { s: s };
  };
})();

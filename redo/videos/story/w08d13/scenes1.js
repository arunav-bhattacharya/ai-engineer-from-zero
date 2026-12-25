/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.b13, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, A = t.A, at = t.at, KP = t.KP, RED = t.RED, X = 700, W = 480;
  var FORM = [['Pay to', 'Metro Water'], ['Bill', 'BILL-1002'], ['From account', 'checking'], ['Amount in cents', '41.75'], ['Pay date', '2027-01-03'], ['Memo', 'Water bill payment for January'], ['Approved by', '(empty)']];

  // step 1: the bill app of Sam and the first draft
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Sam', app: 'Bill app', x: 236, y: 112, w: 372, h: 470, nx: 146, ny: 460 }), y = function (i) { return 232 + i * 46; };
    s += C.who({ on: 1, now: ['1@sam'] }) + C.win({ on: 1, wait: '@app' }) + C.q(178, ['Please pay my water', 'bill from my bank', 'account.'], { on: 1, wait: '@please' });
    s += part(label(424, 400, 'Model', null, { icon: 'model' }), { on: 2, now: ['2@model', '3@model'], wait: '@model' }) + part(arrow('M500,400 H640', [652, 400], NAVY), { on: 3, cls: 'draw keep', wait: '@first' });
    s += t.paper(660, 130, 520, 408, 'Payment request', '#8793AC', { on: 2, now: ['2@payment'], wait: '@payment' });
    FORM.forEach(function (f, i) { var bad = i > 1; s += part((bad ? '<rect class="hl" x="672" y="' + (y(i) - 30) + '" width="496" height="42" rx="8"/>' : '') + text(686, y(i), f[0]) + text(1130, y(i), f[1], { a: 'end', s: t.bold }), KP({ on: 3, now: bad ? ['4@five'] : [], wait: L(3, '@draft', 0) + i * 160 })) + (bad ? part(k.cross(1152, y(i) - 8), KP({ on: 4, wait: L(4, '@five', 250) + (i - 2) * 140 })) : ''); });
    s += part(label(0, 586, 'Not ready for the bank', null, { right: 1180 }), { on: 5, now: ['5@cannot'], wait: '@cannot' });
    return { s: s };
  };

  // step 2: the loop with one line of feedback; a draft goes around
  S[2] = function () {
    var s = '', MX = 250, CX = 1010, Y = 270, doc = '<rect x="-26" y="-34" width="52" height="68" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.8"/><path d="M-15,-18 h30 M-15,-6 h30 M-15,6 h22 M-15,18 h26" stroke="#A7B0C2" stroke-width="2.6" stroke-linecap="round"/>';
    s += t.model(MX, Y, 1, 'm2', { on: 0, now: ['3@model'] }) + part('<rect class="hl" x="894" y="194" width="252" height="152" rx="14"/><rect class="sheet" x="900" y="200" width="240" height="140" rx="10"/>' + k.icon('code', 940, 240, 1.4) + text(976, 248, 'Check', B) + text(924, 302, 'reads the draft'), KP({ on: 1, now: ['1@check', '3@check'], wait: '@check' }));
    s += part(arrow('M356,270 H880', [892, 270], NAVY), { on: 1, cls: 'draw keep', wait: '@reads' }) + '<g id="doc2" opacity="0">' + doc + '</g>' + part(label(624, 214, 'Draft'), { on: 1, wait: '@draft' });
    s += part(label(0, 392, 'Finds the faults', null, { right: 1076 }), { on: 1, now: ['1@faults'], wait: '@finds' });
    s += part(arrow('M1100,346 V500 H250 V418', [250, 406], RED, { a: -90 }), { on: 2, cls: 'draw keep', wait: '@tells' }) + part(k.msg(486, 476, ['It is wrong, fix it.'], { fill: '#F6E9E4' }).s, KP({ on: 2, wait: '@it' })) + part(label(0, 570, 'Only one line', null, { left: 540 }), { on: 2, now: ['2@one'], wait: '@one' });
    s += part(label(0, 150, 'Repair loop: each turn costs time and money', null, { left: 96 }), { on: 4, now: ['4@repair', '4@costs'], wait: '@repair' });
    s += part(label(0, 626, 'Progress?', null, { left: 420 }), { on: 5, now: ['5@progress'], wait: '@progress' }) + part(label(0, 626, 'Stuck?', null, { left: 740 }), { on: 5, now: ['5@stuck'], wait: '@stuck' });
    return { s: s, go: { 1: function (mv) { var a = L(1, '@draft', 300); k.fly('doc2', mv, [[0, [400, Y], 0], [a, [400, Y], 1], [a + 1500, [820, Y], 1, 'ease-in-out']]); }, 2: function (mv) { k.fly('doc2', mv, [[0, [820, Y], 1], [500, [820, Y], 0]]); }, 3: function (mv) { var a = L(3, '@new', 200); k.fly('doc2', mv, [[0, [400, Y], 0], [a, [400, Y], 1], [a + 1500, [820, Y], 1, 'ease-in-out']]); }, 4: function (mv) { k.fly('doc2', mv, [[0, [820, Y], 1], [600, [820, Y], 1], [900, [400, Y], 0], [1300, [400, Y], 1], [2800, [820, Y], 1, 'ease-in-out']]); }, 5: function (mv) { k.fly('doc2', mv, [[0, [820, Y], 1]]); } } };
  };

  var faults = function (n) { n = n || {}; return t.fp('spot', 'wet', { on: 0, now: n.spot }) + t.fp('door', 'open', { on: 0, now: n.door }) + t.fp('tile', '', { on: 0 }) + t.fp('socket', '', { on: 0 }); };
  var P = { spot: [-134, -34, 46], door: [-4, 28, 40], tile: [65, 78, 52], socket: [13, 78, 36], gas: [120, 78, 24] }, pin = function (n) { return at(A, P[n][0], P[n][1], P[n][2]); };
  var ring = function (n, o, r) { var p = pin(n); return part('<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (r || 30) + '" ry="' + (r || 30) + '" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP(o)); };

  // step 3: the new flat, and the list with five lines
  S[3] = function () {
    var s = t.room({ on: 0 }), q = function (b, w) { return { on: b, wait: '@' + w, now: [b + '@' + w] }; };
    s += t.fp('spot', 'wet', { on: 3, wait: '@damp' }) + t.fp('door', 'open', { on: 3, wait: '@door' }) + t.fp('tile', '', { on: 4, wait: '@tile' }) + t.fp('socket', '', { on: 4, wait: '@socket' });
    s += t.who('Sam', 74, -48, { on: 1, now: ['1@sam', '2@he'], wait: '@sam' }) + part(label(0, 588, 'Sam', at(A, 74, -48, -4), { left: 470 }), { on: 1, now: ['1@sam'], off: 3, wait: '@sam' });
    s += t.who('Inspector', -74, -34, { on: 2, now: ['2@inspector'], wait: '@inspector' }, { flip: 1 }) + part(label(0, 588, 'Inspector', at(A, -74, -34, -4), { left: 150 }), { on: 2, now: ['2@inspector'], off: 3, wait: '@inspector' });
    s += t.list(X, 120, W, [q(3, 'door'), q(3, 'damp'), q(4, 'tile'), q(4, 'socket'), q(5, 'signature')], { on: 2, now: ['2@list'], wait: '@list' });
    s += ring('door', { on: 3, off: '3@damp', wait: '@door' }, 52) + ring('spot', { on: 3, off: '4@tile', wait: '@damp' }, 40) + ring('tile', { on: 4, off: '4@socket', wait: '@tile' }, 22) + ring('socket', { on: 4, off: '5@gas', wait: '@socket' }, 24) + ring('gas', { on: 5, off: 6, wait: '@gas' }, 32);
    s += t.counts(X, 476, W, [['5', 'First list', { on: 6, now: ['6@five'], wait: '@five' }]], { on: 6, wait: '@list' });
    return { s: s };
  };

  // step 4: one repair and one check
  S[4] = function () {
    var s = t.room({ on: 0 }) + t.fp('spot', 'wet', { on: 0 }) + t.fp('door', 'open', { on: 0, off: '1@repairs' }) + t.fp('door', 'shut', { on: 1, now: ['3@door'], wait: '@repairs' }) + t.fp('tile', '', { on: 0 }) + t.fp('socket', '', { on: 0, off: '1@repairs' });
    s += t.who('Builder', 44, -12, { on: 1, now: ['1@builder'], wait: '@builder' }, { tool: 'box', flip: 1 }) + part(label(0, 588, 'Builder', at(A, 44, -12, -4), { left: 340 }), { on: 1, now: ['1@builder'], off: '3@door', wait: '@builder' });
    s += t.who('Inspector', -40, -44, { on: 2, now: ['2@inspector'], wait: '@inspector' }) + part(label(0, 588, 'Inspector', at(A, -40, -44, -4), { left: 150 }), { on: 2, now: ['2@inspector'], off: '3@door', wait: '@inspector' });
    s += t.list(X, 120, W, [{ ok: [3, '@door'], now: ['3@door'] }, { now: ['4@three+0'] }, { now: ['4@three+100'] }, { ok: [3, '@socket'], now: ['3@socket'] }, { now: ['4@three+200'] }], { on: 0 });
    s += t.counts(X, 476, W, [['5', 'First list', { on: 0 }], ['3', 'Round 1', { on: 4, now: ['4@three'], wait: '@three' }]], { on: 0 });
    s += part(label(0, 588, 'One repair', null, { left: 130 }), { on: 5, now: ['5@repair'], wait: '@repair' }) + part(arrow('M286,588 H330', [342, 588], NAVY), { on: 5, cls: 'draw keep', wait: '@check' }) + part(label(0, 588, 'One check', null, { left: 354 }), { on: 5, now: ['5@check'], wait: '@check' }) + part(text(506, 596, '= one round', B), KP({ on: 5, wait: '@round' }));
    return { s: s };
  };

  // step 5: paint on the damp spot
  S[5] = function () {
    var s = t.room({ on: 0 }) + t.fp('spot', 'wet', { on: 0, off: '1@wall' }) + t.fp('spot', 'paint', { on: 1, now: ['2@gone'], wait: '@wall' }) + t.fp('door', 'shut', { on: 0 }) + t.fp('tile', '', { on: 0 });
    s += t.who('Builder', -84, -18, { on: 1, now: ['1@builder', '1@paints'], wait: '@builder' }, { tool: 'roller', flip: 1 }) + part(label(0, 588, 'Paint on the spot', at(A, -84, -18, -4), { left: 130 }), { on: 1, now: ['1@paints'], wait: '@paints' });
    s += t.list(X, 120, W, [{ ok: [0] }, { ok: [2, '@tick'], now: ['2@line'] }, { now: ['3@two'] }, { ok: [0] }, { now: ['3@two+100'] }], { on: 0 });
    s += t.counts(X, 476, W, [['5', 'First list', { on: 0, now: ['4@five'] }], ['3', 'Round 1', { on: 0, now: ['4@three'] }], ['2', 'Round 2', { on: 3, now: ['3@two', '4@two'], wait: '@two' }]], { on: 0 });
    s += part(label(0, 618, 'The number goes down: progress', null, { right: 1180 }), { on: 4, now: ['4@down', '4@progress'], wait: '@down' });
    return { s: s };
  };

  // step 6: the bedroom wall from the front; the spot comes back
  S[6] = function () {
    var WX = 96, WY = 128, s = '', wall = function (st, o) { return part(draw('BigWall', WX, WY, 1.2, { s: st }), KP(o)); };
    s += wall('paint', { on: 0, off: '2@back' }) + wall('back', { on: 2, off: '6@open', wait: '@back' }) + wall('open', { on: 6, wait: '@open' });
    s += part('<ellipse cx="' + (WX + 212 * 1.2) + '" cy="' + (WY + 136 * 1.2) + '" rx="88" ry="84" fill="none" stroke="' + NAVY + '" stroke-width="2.6"/>', KP({ on: 2, off: '4@inspector', wait: '@spot' }));
    s += k.solid(draw('Inspector', 560, 520, 2.5, { flip: 1 }), { on: 1, now: ['1@inspector', '4@inspector'], wait: '@inspector' }, k.halo(560, 520, 60, 26)) + k.solid(draw('Builder', 172, 526, 2.5, { tool: 'box' }), { on: 6, now: ['6@they'], wait: '@they' }, k.halo(172, 526, 60, 26));
    s += part(label(0, 588, '“Stop!”', null, { left: 512 }), { on: 4, now: ['4@stop'], wait: '@stop' }) + part(label(0, 588, 'A water pipe leaks', [WX + 212 * 1.2 + 6, WY + 136 * 1.2 + 22], { left: 220, from: [350, 568] }), { on: 6, now: ['6@pipe'], wait: '@pipe' });
    s += t.list(X, 120, W, [{ ok: [0] }, { ok: [0], back: [2, '@back'], now: ['2@spot'] }, {}, { ok: [0] }, {}], { on: 0 });
    s += t.counts(X, 476, W, [['5', 'First list', { on: 0 }], ['3', 'Round 1', { on: 0 }], ['2', 'Round 2', { on: 0, now: ['3@two'] }], ['3', 'Round 3', { on: 3, now: ['3@three'], wait: '@three' }, 'up']], { on: 0 });
    s += part(label(0, 618, 'Paint only hides it', null, { left: X }), { on: 4, now: ['4@hides'], wait: '@hides' }) + part(label(0, 618, 'Find the cause', null, { right: 1180 }), { on: 5, now: ['5@cause'], wait: '@cause' });
    return { s: s };
  };

  // step 7: the old line and the better line
  S[7] = function () {
    var s = '', wall = function (st, o) { return part(draw('BigWall', 700, 390, .78, { s: st }), KP(o)); };
    s += t.card(96, 130, 400, ['Old line', 'Damp spot: repair it'], { on: 1, now: ['1@old'], wait: '@old' }, '#8793AC');
    s += k.solid(draw('Builder', 200, 560, 2.5, { tool: 'roller' }), { on: 2, off: '5@builder', now: ['2@builder'], wait: '@builder' }, k.halo(200, 560, 60, 26)) + k.solid(draw('Builder', 200, 560, 2.5, { tool: 'box' }), { on: 5, now: ['5@builder'], wait: '@builder' }, k.halo(200, 560, 60, 26)) + part(label(0, 330, 'A guess: paint', null, { left: 290 }), { on: 2, now: ['2@guess'], wait: '@paint' });
    s += t.paper(620, 130, 560, 232, 'Better line', '#4F8587', { on: 3, now: ['3@better'], wait: '@better' });
    s += [['Room', 'Bedroom, window wall', 4, 'room'], ['Photo', 'The pipe behind the wall leaks', 4, 'photo'], ['What is right', 'A dry pipe', 4, 'right']].map(function (r, i) { var y = 232 + i * 48; return part('<rect class="hl" x="634" y="' + (y - 31) + '" width="532" height="44" rx="8"/>' + text(646, y, r[0]) + text(812, y, r[1], B), KP({ on: 4, now: ['4@' + r[3]], wait: '@' + r[3] })); }).join('');
    s += wall('open', { on: 4, off: '5@pipe', wait: '@photo' }) + wall('dry', { on: 5, off: '5@wall', wait: '@pipe' }) + wall('clean', { on: 5, wait: '@wall' });
    s += part(label(0, 420, 'Pipe first, then the wall', null, { left: 290 }), { on: 5, now: ['5@pipe'], wait: '@pipe' }) + part(label(0, 510, 'The wall stays dry', null, { left: 290 }), { on: 5, now: ['5@dry'], wait: '@stays' });
    return { s: s };
  };

  // step 8: the flat and the app, part by part
  S[8] = function () {
    var s = '', H = 78, y = function (i) { return 186 + i * H; }, LX = 96, RX = 720, w = 440;
    var pic = [draw('Builder', 0, 27, .66, {}), draw('Inspector', 0, 27, .66, {}), '<g transform="translate(6 6)">' + draw('NewFlat', 0, 0, .15) + '</g>', t.open(0, 0) + '<path d="M-7,0 h14" stroke="#8793AC" stroke-width="2.6"/>', text(0, 9, '3', { a: 'middle', s: 'font-weight:650;font-size:28px' }), '<path d="M-24,8 q8,-26 15,-7 q4,12 10,-5 q5,-12 9,2 q4,10 13,-4" fill="none" stroke="' + NAVY + '" stroke-width="2.8" stroke-linecap="round"/>'];
    var ico = [k.icon('model', 0, 0, 1.4), k.icon('code', 0, 0, 1.4), '<rect x="-17" y="-22" width="34" height="44" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.6"/><path d="M-9,-11 h18 M-9,-2 h18 M-9,7 h12" stroke="#A7B0C2" stroke-width="2.4" stroke-linecap="round"/>', k.cross(0, 0), text(0, 9, '3', { a: 'middle', s: 'font-weight:650;font-size:28px' }), k.tick(0, 0)];
    [['Builder', 'Model', 2, 'builder', 'model'], ['Inspector', 'Check in code', 2, 'inspector', 'check'], ['Flat', 'Draft of the payment request', 3, 'flat', 'draft'], ['One line on the list', 'One defect', 4, 'line', 'defect'], ['Number at the bottom', 'Count of open defects', 5, 'number', 'count'], ['Signature for the gas', 'Approval by a person', 6, 'signature', 'approval']].forEach(function (r, i) {
      var c = function (x, w, p, a, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y(i) - 38) + '" width="' + (w + 12) + '" height="76" rx="13"/><rect class="sheet" x="' + x + '" y="' + (y(i) - 32) + '" width="' + w + '" height="64" rx="10"/><g transform="translate(' + (x + 42) + ' ' + y(i) + ')">' + p + '</g>' + text(x + 88, y(i) + 8.2, a, B), KP(o)); };
      s += c(LX, w, pic[i], r[0], { on: r[2], now: [r[2] + '@' + r[3]], wait: '@' + r[3] }) + part(arrow('M' + (LX + w + 14) + ',' + y(i) + ' H' + (RX - 24), [RX - 12, y(i)], NAVY), { on: r[2], cls: 'draw keep', wait: '@' + r[4] }) + c(RX, 466, ico[i], r[1], { on: r[2], now: [r[2] + '@' + r[4]], wait: '@' + r[4] });
    });
    s += part(text(LX, 128, 'The flat', B) + text(RX, 128, 'The app', B), KP({ on: 1, wait: '@app' }));
    return { s: s };
  };
})();

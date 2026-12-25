/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.t8, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, A = t.A, Z = t.Z, at = t.at, KP = t.KP, rep = t.rep;

  // step 1: the invented amount
  S[1] = function () {
    var s = '', X = 690, C = k.chatPlace({ name: 'Alice', app: 'Bill app', x: 236, y: 112, w: 400, h: 470, nx: 146, ny: 460 });
    s += C.who({ on: 1, now: ['1@alice'] }) + C.win({ on: 1, wait: '@app' });
    s += C.q(178, ['How much is bill', 'BILL-1001, and when', 'is it due?'], { on: 2, wait: '@how' }) + C.a(318, ['Your bill for BILL-1001', 'totals $54.32 and is due', 'on the 5th of next month.'], { on: 3, now: [3], wait: '@fifty' });
    s += part(k.paper(X, 112, 490, 172, 'The real bill', GREEN), KP({ on: 4, wait: '@real' })) + part(text(X + 28, 212, 'BILL-1001, City Power') + text(X + 28, 254, '$84.20, due on December 28', B), KP({ on: 4, wait: '@eighty' }));
    s += part(text(X, 346, 'Twenty tries', B), KP({ on: 5, wait: '@same' })) + t.tries(X, 390, rep('', 20), 10, { on: 5 }, L(5, '@question', 0), 60);
    s += t.tries(X, 390, rep('x', 12), 10, { on: 6 }, L(6, '@twelve', 0), 60) + rep(0, 8).map(function (q, i) { return part(t.sq(X + (i + 2) * 49, 439, '-'), KP({ on: 6, wait: L(6, '@eight', 0) + i * 60 })); }).join('');
    s += part(label(0, 504, 'Invented: 12', null, { left: X }), { on: 6, now: ['6@invented'], wait: '@invented' }) + part(label(0, 504, 'Cannot see it: 8', null, { left: X + 210 }), { on: 6, now: ['6@cannot'], wait: '@cannot' });
    return { s: s };
  };

  // step 2: who can see the database
  S[2] = function () {
    var s = '', m = k.msg(96, 150, ['How much is bill', 'BILL-1001?'], {});
    s += t.db(810, 112, 370, { on: 1, wait: '@bill' }, ['1@bill']);
    s += t.model(516, 200, .8, 'm2', { on: 2, now: ['2@model', '3@it'], wait: '@model' }) + part(arrow('M606,200 H786', null, t.MUTE, { dash: 1 }) + k.cross(700, 200), KP({ on: 2, wait: '@never' }));
    s += part(m.s, KP({ on: 3, wait: '@words' })) + part(arrow('M' + (106 + m.w) + ',192 H424', [436, 192], NAVY), { on: 3, cls: 'draw keep', wait: '@words' });
    s += part(arrow('M516,320 V366', [516, 378], t.RED, { a: 90 }), { on: 3, cls: 'draw keep', wait: '@writes' }) + t.card(376, 390, 280, ['$54.32', 'It only looks right.'], { on: 3, now: ['3@looks'], wait: '@text' }, t.RED);
    s += t.card(810, 440, 370, ['Code of the app'], { on: 4, now: ['4@code', '5@code'], wait: '@code' }) + part(arrow('M995,430 V310', [995, 298], GREEN, { a: -90 }) + label(1090, 366, 'can read it'), { on: 4, cls: 'draw keep', wait: '@read' });
    s += part(arrow('M604,240 H720 V470 H786', [798, 470], NAVY, { dash: 1 }), { on: 5, cls: 'keep', wait: '@way' }) + part(label(720, 540, 'How can it ask?'), { on: 5, now: ['5@ask'], wait: '@ask' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m2', mv, [L(3, '@writes', 0)]); } } };
  };

  // step 3: the shop
  S[3] = function () {
    var s = '', G = { x: 392, y: 404, f: 1.6 }, X = 776, d = at(G, 78, 68, 60), se = at(G, 44, -6, 70), al = at(G, -26, -6, 80);
    s += t.shop({ on: 1, wait: 0 }, G) + t.alice(G, { on: 1, now: ['1@alice', '2@she', '5@alice'], wait: '@alice' }, 1) + t.seller(G, { on: 4, now: ['4@seller', '5@seller'], wait: 0 });
    s += part(k.msg(X, 112, ['Do you have this one', 'in size 38?'], {}).s, KP({ on: 2, wait: '@needs' }));
    s += part(label(0, 246, 'The door to the stockroom', d, { left: X, from: [X, 246] }), { on: 3, now: ['3@stockroom', '3@door'], wait: '@stockroom' });
    s += part(label(0, 606, 'The seller sees only this room', at(G, 44, -6, 24), { left: 560, from: [600, 586] }), { on: 4, now: ['4@cannot'], wait: '@cannot' });
    s += part(k.msg(X, 330, ['Yes, we have it!'], {}).s + k.cross(X + 268, 356), KP({ on: 5, wait: '@guess' })) + part(label(0, 424, 'A guess helps nobody', null, { left: X }), { on: 5, now: ['5@real'], wait: '@because' });
    return { s: s };
  };

  // step 4: the ticket
  S[4] = function () {
    var s = '', X = 690, h = at(A, 44, -6, 54), c = at(Z, -44, -20), sl = t.slip();
    s += t.shop({ on: 0 }) + t.alice(A, { on: 0, now: ['1@alice'] }, 1) + t.seller(A, { on: 0, now: ['1@seller', '5@seller'] }, { pose: 'phone' });
    s += part(k.paper(X, 150, 440, 230, 'Ticket', NAVY), KP({ on: 1, off: 4, wait: '@ticket' })) + [['Style', '207', '@style'], ['Size', '38', '@size']].map(function (r, i) { var y = 262 + i * 62; return part('<rect class="hl" x="' + (X + 16) + '" y="' + (y - 34) + '" width="408" height="50" rx="8"/>' + text(X + 32, y, r[0]) + text(X + 190, y, r[1], B), KP({ on: 2, off: 4, now: ['2' + r[2]], wait: r[2] })); }).join('');
    s += part('<rect class="hl" x="' + (X + 236) + '" y="160" width="190" height="42" rx="8"/>' + text(X + 408, 189, 'Number 14', { a: 'end', s: t.bold }), KP({ on: 3, off: 4, now: ['3@fourteen'], wait: '@number' }));
    s += t.stock({ on: 4, wait: 0 }) + t.man(Z, -44, -20, t.MATE, { on: 4, now: ['4@colleague', '5@colleague'], wait: '@colleague' }, { flip: 1, pose: 'carry' });
    s += part('<g id="sl4">' + sl + '</g>', KP({ on: 4, wait: 0 }));
    s += part(label(300, 560, 'The seller asks'), { on: 5, now: ['5@asks'], wait: '@asks' }) + part(label(920, 560, 'The colleague does the work'), { on: 5, now: ['5@work'], wait: '@does' });
    var a = [h[0] - 26, h[1] - 8], b = [c[0] - 40, c[1] - 66];
    return { s: s, go: { 4: function (mv) { var w = L(4, '@stockroom', 0); k.fly('sl4', mv, [[0, a, 1], [w, a, 1, 'ease-in-out'], [w + 1500, b, 1]]); }, 5: function () { k.fly('sl4', false, [[0, b, 1]]); } } };
  };

  // step 5: the check and the walk to the shelf
  S[5] = function () {
    var s = '', c0 = at(Z, -44, -20), c1 = at(Z, -14, 24), q = P(), se = at(A, 44, -6), al = at(A, -26, -6), F = 1.28, b0 = [c0[0] - 40, c0[1] - 66], hand = [c1[0] + 26 * F, c1[1] - 46 * F], gap = [622, 290], end = [se[0] - 20 * F, se[1] - 44 * F];
    function P() { var u = PRO.SHOES.slot; return at(Z, u[0], u[1], u[2]); }
    s += t.shop({ on: 0 }) + t.alice(A, { on: 0, off: 5, now: [] }, 1) + k.solid(draw('Figure', al[0], al[1], F, Object.assign({ pose: 'carry' }, k.CAST.Alice)) + draw('ShoeBox', al[0] + 20 * F, al[1] - 44 * F, F, { c: 2, open: 1, shoe: t.RED }), { on: 5, now: ['5@alice'], wait: '@alice' }, k.halo(al[0], al[1], 38, 18)) + t.seller(A, { on: 0, now: ['4@shop', '5@seller'] }, { pose: 'carry' });
    s += t.stock({ on: 0 }, { gone: 1 }) + part('<g id="co5"><g id="co5a">' + k.halo(0, 0, 38, 18) + draw('Figure', 0, 0, F, Object.assign({ flip: 1, pose: 'carry' }, t.MATE)) + '</g></g>', { on: 0, now: ['1@colleague'], cls: 'keep' });
    s += part('<g id="bx5">' + draw('ShoeBox', 0, 0, F, { c: 2 }) + '</g>', KP({ on: 0, off: 5 })) + part('<g id="sl5">' + t.slip() + '</g>', KP({ on: 0, now: [] }));
    s += part(k.paper(500, 454, 250, 152, 'Ticket 9', t.RED), KP({ on: 2, off: 3, wait: '@tickets' })) + part(text(522, 552, 'Style 118') + text(522, 588, 'Size', {}) + text(576, 588, '?', { s: t.bold }), KP({ on: 2, off: 3, wait: '@size' }));
    s += part(arrow('M490,540 H424', [412, 540], t.RED, { a: 180 }), { on: 2, off: 3, cls: 'draw keep', wait: '@back' }) + part(label(0, 540, 'Write the size', null, { right: 400 }), { on: 2, off: 3, now: ['2@write'], wait: '@write' });
    s += part(label(920, 560, 'Style 207, size 38: complete'), { on: 3, off: 4, now: ['3@complete'], wait: '@complete' }) + part(label(622, 512, 'Same number'), { on: 4, now: ['4@number'], wait: '@number' });
    return { s: s, go: {
      0: function () { k.fly('co5', false, [[0, c0, 1]]); k.fly('bx5', false, [[0, q, 1]]); k.fly('sl5', false, [[0, b0, 1]]); },
      1: function () { k.fly('co5', false, [[0, c0, 1]]); k.fly('bx5', false, [[0, q, 1]]); k.fly('sl5', false, [[0, b0, 1]]); },
      2: function () { k.fly('co5', false, [[0, c0, 1]]); k.fly('bx5', false, [[0, q, 1]]); k.fly('sl5', false, [[0, b0, 1]]); },
      3: function (mv) { var w = L(3, '@colleague', 0), w2 = L(3, '@box', 0), s1 = [c1[0] - 44, c1[1] - 60]; k.fly('co5', mv, [[0, c0, 1], [w, c0, 1, 'ease-in-out'], [w + 1100, c1, 1]]); k.fly('sl5', mv, [[0, b0, 1], [w, b0, 1, 'ease-in-out'], [w + 1100, s1, 1]]); k.fly('bx5', mv, [[0, q, 1], [w2 + 300, q, 1, 'ease-in-out'], [w2 + 1300, hand, 1]]); },
      4: function (mv) { var w = L(4, '@goes', 0), h4 = Math.max(w + 1500, L(4, '@number', 0) + 500), s1 = [c1[0] - 44, c1[1] - 60]; k.fly('co5', false, [[0, c1, 1]]); k.fly('bx5', mv, [[0, hand, 1], [w, hand, 1, 'ease-in-out'], [w + 1300, gap, 1, 'ease-in-out'], [h4, gap, 1, 'ease-in-out'], [h4 + 1000, end, 1]]); k.fly('sl5', mv, [[0, s1, 1], [w, s1, 1, 'ease-in-out'], [w + 1300, [gap[0], gap[1] - 48], 1, 'ease-in-out'], [h4, [gap[0], gap[1] - 48], 1, 'ease-in-out'], [h4 + 1000, [end[0] + 60, end[1] - 58], 1]]); },
      5: function () { k.fly('co5', false, [[0, c1, 1]]); k.fly('bx5', false, [[0, end, 1]]); k.fly('sl5', false, [[0, [end[0] + 60, end[1] - 58], 1]]); } } };
  };

  // step 6: the two worlds side by side
  S[6] = function () {
    var s = '', y = function (i) { return 206 + i * 88; }, XA = 96, XB = 660, R = [
      ['The seller', 'Model', 2, '@seller', '@model'], ['The colleague', 'Your code', 3, '@colleague', '@code'], ['The shelves', 'Database', 3, '@shelves', '@database'], ['The ticket', 'Tool call', 4, '@ticket', '@call'], ['The box', 'Tool result', 6, '@box', '@result']];
    var icA = [function (x, y) { return draw('Figure', x, y + 34, .86, t.SELLER); }, function (x, y) { return draw('Figure', x, y + 34, .86, t.MATE); }, function (x, y) { return [[-19, 20, 0], [19, 26, 1], [-19, 4, 2], [19, 10, 3], [0, 0, 1]].slice(0, 4).map(function (b) { return draw('ShoeBox', x + b[0], y + b[1], 1.7, { c: b[2] }); }).join(''); }, function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')">' + t.slip() + '</g>'; }, function (x, y) { return draw('ShoeBox', x, y + 14, 2, { c: 2, open: 1, shoe: t.RED }); }];
    var icB = [function (x, y) { return '<g transform="translate(' + x + ' ' + y + ') scale(.42)">' + k.net('') + '</g>'; }, function (x, y) { return '<path d="M' + (x - 12) + ',' + (y - 14) + ' l-14,14 l14,14 M' + (x + 12) + ',' + (y - 14) + ' l14,14 l-14,14 M' + (x + 5) + ',' + (y - 18) + ' l-10,36" fill="none" stroke="' + NAVY + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'; },
      function (x, y) { return '<path d="M' + (x - 24) + ',' + (y - 16) + ' v32 a24,9 0 0 0 48,0 v-32" fill="#E4EAF4" stroke="' + NAVY + '" stroke-width="2"/><path d="M' + (x - 24) + ',' + y + ' a24,9 0 0 0 48,0" fill="none" stroke="' + NAVY + '" stroke-width="2"/><ellipse cx="' + x + '" cy="' + (y - 16) + '" rx="24" ry="9" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>'; },
      function (x, y) { return '<rect x="' + (x - 25) + '" y="' + (y - 21) + '" width="50" height="42" rx="6" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(x, y + 8, '{ }', { a: 'middle', s: t.bold }); }, function (x, y) { return '<rect x="' + (x - 25) + '" y="' + (y - 21) + '" width="50" height="42" rx="6" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + k.tick(x, y); }];
    s += part(text(XA + 20, 138, 'Shoe shop', B) + text(XB + 20, 138, 'App', B) + '<path d="M96,156 H1184" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 1, wait: '@app' }));
    s += R.map(function (r, i) { var Y = y(i); return part('<rect class="hl" x="' + XA + '" y="' + (Y - 40) + '" width="380" height="80" rx="12"/>' + icA[i](XA + 60, Y) + text(XA + 130, Y + 8.2, r[0]), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })) + part(arrow('M496,' + Y + ' H616', [628, Y], NAVY), { on: r[2], cls: 'draw keep', wait: r[4] }) + part('<rect class="hl" x="' + XB + '" y="' + (Y - 40) + '" width="212" height="80" rx="12"/>' + icB[i](XB + 50, Y) + text(XB + 104, Y + 8.2, r[1], B), KP({ on: r[2], now: [r[2] + r[4]].concat(i === 3 ? ['5@call'] : []), wait: r[4] })); }).join('');
    s += t.card(892, 398, 296, ['Tool', 'a function in your code'], { on: 5, now: ['5@tool'], wait: '@tool' }) + t.card(892, 510, 296, ['Call', 'a request to run it'], { on: 5, now: ['5@request'], wait: '@call' });
    return { s: s };
  };

  // step 7: the three parts of a tool
  S[7] = function () {
    var s = '', X = 96, R = [[['Name'], ['get_bill'], 3, '@name'], [['What it does'], ['Look up one bill by its ID. ...', 'Use it when the user asks', 'about a specific bill ...'], 4, '@says'], [['Field'], ['bill_id: Bill ID, for example', 'BILL-1001'], 5, '@field']], Y = [176, 238, 362], H = [54, 116, 82], m = k.msg(96, 500, ['How much is bill BILL-1001,', 'and when is it due?'], {}), f = [806, 270];
    s += part(k.halo(f[0], f[1], 38, 18) + draw('Figure', f[0], f[1], 1.4, Object.assign({}, t.SELLER)), { on: 1, now: ['1@seller'], wait: '@seller' }) + part(k.paper(900, 112, 280, 172, 'Ticket', '#6B87B5') + text(922, 212, 'Style') + text(922, 254, 'Size') + '<path d="M1000,216 H1150 M1000,258 H1150" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 1, wait: '@ticket' }));
    s += part(k.win(X, 112, 600, 350, 'Tool', 'code'), KP({ on: 2, wait: '@tells' })) + R.map(function (r, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + Y[i] + '" width="576" height="' + H[i] + '" rx="8"/>' + text(X + 28, Y[i] + 35, r[0][0], B) + r[1].map(function (q, j) { return text(X + 208, Y[i] + 35 + j * 33, q); }).join(''), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join('');
    s += t.model(980, 440, .95, 'm7', { on: 6, now: ['6@model'], wait: '@goes' }) + part(arrow('M706,424 H862', [874, 424], NAVY), { on: 6, cls: 'draw keep', wait: '@goes' }) + part(m.s, KP({ on: 6, wait: '@question' })) + part(arrow('M' + (108 + m.w) + ',536 H800 Q850,536 872,492', [877, 482], NAVY, { a: -62 }), { on: 6, cls: 'draw keep', wait: '@question' });
    return { s: s, go: { 6: function (mv) { if (mv) k.pulse('m7', mv, [L(6, '@alice', 300)]); } } };
  };

  // step 8: the real request
  S[8] = function () {
    var s = '', X = 430, w = 750, y = function (i) { return 200 + i * 56; }, R = [['type', 'tool_use', 2, '@request'], ['name', 'get_bill', 2, '@get'], ['input', 'bill_id: BILL-1001', 2, '@id'], ['id', t.ID, 3, '@id'], ['stop_reason', 'tool_use', 4, '@reason']];
    s += t.model(214, 260, 1.1, 'm8', { on: 1, now: ['1@model', '5@model'], wait: 0 }) + part(text(150, 440, '$ ?', { s: 'font-size:30px;font-weight:650' }) + k.cross(224, 430), KP({ on: 1, wait: '@amount' }));
    s += part(arrow('M330,260 H402', [414, 260], NAVY), { on: 2, cls: 'draw keep', wait: 0 }) + part(k.win(X, 112, w, 376, 'Reply of the model', 'model'), KP({ on: 2, wait: '@writes' }));
    s += R.map(function (r, i) { var Y = y(i) + (i === 4 ? 18 : 0); return part('<rect class="hl" x="' + (X + 14) + '" y="' + (Y - 32) + '" width="' + (w - 28) + '" height="48" rx="8"/>' + text(X + 32, Y, r[0], { c: 'k' }) + text(X + 220, Y, r[1], B), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join('') + part('<path d="M' + (X + 30) + ',' + (y(3) + 28) + ' H' + (X + w - 30) + '" stroke="#D9DEE8" stroke-width="1.6"/>', KP({ on: 4, wait: '@stops' }));
    s += part('<g transform="translate(' + (X + w - 60) + ' ' + (y(3) - 8) + ')">' + t.slip() + '</g>', KP({ on: 3, wait: '@ticket' }));
    s += part(label(0, 556, 'It ran nothing', null, { left: X }), { on: 5, now: ['5@nothing'], wait: '@nothing' }) + part(label(0, 556, 'It does not know the amount', null, { left: X + 214 }), { on: 5, now: ['5@amount'], wait: '@know' });
    return { s: s, go: { 2: function (mv) { if (mv) k.pulse('m8', mv, [L(2, '@writes', 0)]); } } };
  };
})();

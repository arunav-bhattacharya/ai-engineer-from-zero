/* Steps 8 to 15: blocks that grow, token 37, the two rules compared, 65 requests, shared blocks, one box on the desk, FlashAttention, try it. */
(function () {
  var S = KIT.S, k = KIT, t = k.v1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, bold = t.bold, L = k.when, C = t.C;

  // step 8: three requests grow in one memory of twelve places
  S[8] = function () {
    var s = '', x0 = 96, g = 90, y = 236, w = 17, h = 16, n, T = L(2, '@new'), at = function (i) { return x0 + i * g; };
    [['A', 'Request A', '20 tokens', '38 tokens'], ['B', 'Request B', '10 tokens', '28 tokens'], ['C', 'Request C', '14 tokens', '32 tokens']].forEach(function (q, i) {
      var x = 85 + i * 372, m = [2100, 1100, 0][i];
      s += part('<rect class="hl" x="' + (x - 6) + '" y="102" width="364" height="64" rx="12"/><rect class="sheet" x="' + x + '" y="108" width="352" height="52" rx="9"/><rect x="' + (x + 14) + '" y="122" width="24" height="24" rx="4" fill="' + C[q[0]] + '"/>' + text(x + 52, 142, q[1], B), KP({ on: 1, now: i ? ['1@requests'] : ['1@requests', '3@request'], wait: L(1, '@three') + i * 200 }));
      s += part(text(x + 334, 142, q[2], { a: 'end' }), KP({ on: 1, off: '2@new+' + (m + 200), wait: L(1, '@three') + i * 200 })) + part(text(x + 334, 142, q[3], { a: 'end' }), KP({ on: 2, wait: T + m + 650 }));
    });
    s += t.line(96, 214, 'Memory for the KV cache: 12 places', { on: 1, wait: '@program' }, bold);
    for (n = 0; n < 12; n++) s += t.pl(at(n), y, n, w, h, { on: 1, now: { 0: ['3@zero'], 1: ['3@one'], 6: ['3@six', '2@new+2500'], 4: ['2@new+400'], 5: ['2@new+1500'] }[n] || [], wait: L(1, '@program') + n * 40 });
    var f = function (p, a, b, c, o) { s += t.fill(at(p), y, a, b, C[c], w, h, o); }, w1 = L(1, '@grow');
    f(0, 0, 16, 'A', { on: 1, wait: w1 }); f(1, 0, 4, 'A', { on: 1, wait: w1 }); f(2, 0, 10, 'B', { on: 1, wait: w1 + 200 }); f(3, 0, 14, 'C', { on: 1, wait: w1 + 400 });
    f(3, 14, 16, 'C', { on: 2, wait: T }); f(4, 0, 16, 'C', { on: 2, wait: T + 400 }); f(2, 10, 16, 'B', { on: 2, wait: T + 1000 }); f(5, 0, 12, 'B', { on: 2, wait: T + 1500 }); f(1, 4, 16, 'A', { on: 2, wait: T + 2000 }); f(6, 0, 6, 'A', { on: 2, wait: T + 2500 });
    s += t.table(85, 366, 380, 'Block table of request A', C.A, [[0, { on: 4, now: ['4@order'], wait: '@table' }], [1, { on: 4, now: ['4@order'], wait: L(4, '@table') + 150 }], [6, { on: 4, now: ['4@order'], wait: L(4, '@table') + 300 }]], { on: 4, now: ['4@table'], wait: '@table' });
    s += [[16, 540], [16, 612], [6, 684]].map(function (q, i) { return part(t.cells(q[1], 392, 0, 16, '#fff', w, h) + t.cells(q[1], 392, 0, q[0], C.A, w, h), KP({ on: 4, wait: L(4, '@reads') + i * 150 })); }).join('');
    s += part(arrow('M770,424 H848', [862, 424], NAVY), { on: 4, cls: 'draw keep', wait: '@one' }) + t.model(934, 424, .66, 'm8', { on: 4, now: ['4@model'], wait: '@model' }) + part(text(1004, 432, 'Model', B), KP({ on: 4, wait: '@model' }));
    s += part(label(0, 520, 'PagedAttention', null, { left: 540 }), { on: 5, now: ['5@pagedattention'], wait: '@name' });
    s += t.line(540, 576, 'Attention: the step that reads the keys and the values', { on: 6, now: [], wait: '@step' }) + t.line(540, 614, 'Pages: the blocks of a normal computer memory', { on: 7, now: [], wait: '@blocks' });
    return { s: s, go: { 4: function (mv) { k.pulse('m8', mv, [L(4, '@reads') + 900]); } } };
  };

  // step 9: 37 divided by 16
  S[9] = function () {
    var s = '', x0 = 96, g = 90, y = 452, w = 17, h = 16, n, at = function (i) { return x0 + i * g; }, X = 890, Y = 146, W = 66, H = 50, i;
    s += t.line(96, 434, 'Memory for the KV cache', { on: 1, wait: 0 }, bold);
    for (n = 0; n < 12; n++) s += t.pl(at(n), y, n, w, h, { on: 1, now: n === 6 ? ['5@place'] : [], wait: 0 });
    [[0, 16, 'A'], [1, 16, 'A'], [2, 16, 'B'], [3, 16, 'C'], [4, 16, 'C'], [5, 12, 'B'], [6, 6, 'A']].forEach(function (q) { s += t.fill(at(q[0]), y, 0, q[1], C[q[2]], w, h, { on: 1, wait: 0 }); });
    s += t.card(85, 108, 330, ['Token 37 of request A'], { on: 2, now: ['2@token'], wait: '@token' }, C.A);
    s += t.paper(85, 196, 330, 170, '37 ÷ 16 = 2, rest 5', NAVY, { on: 3, now: ['3@divided'], wait: '@divided' }) + t.row(85, 294, 330, 'Block', '2', { on: 4, now: ['4@block'], wait: '@block' }) + t.row(85, 340, 330, 'Slot', '5', { on: 4, now: ['4@slot'], wait: '@slot' });
    s += part(arrow('M427,286 H466', [480, 286], NAVY), { on: 5, cls: 'draw keep', wait: '@table' });
    s += t.table(492, 112, 322, 'Block table of A', C.A, [[0, { on: 5, wait: '@table' }], [1, { on: 5, wait: '@table' }], [6, { on: 5, now: ['5@block'], wait: '@table' }]], { on: 5, now: ['5@table'], wait: '@table' });
    s += part(arrow('M826,286 H864', [878, 286], NAVY), { on: 5, cls: 'draw keep', wait: '@place' });
    s += part(text(X + 2 * W, 134, 'Place 6', { a: 'middle', s: bold }) + t.cells(X, Y, 0, 16, '#fff', W, H) + t.cells(X, Y, 0, 6, C.A, W, H) + '<path d="M' + (X - 2) + ',' + (Y + 4 * H + 6) + ' L' + (at(6) - 2) + ',' + (y - 10) + ' M' + (X + 4 * W + 2) + ',' + (Y + 4 * H + 6) + ' L' + (at(6) + 70) + ',' + (y - 10) + '" fill="none" stroke="#A9B5CD" stroke-width="1.8" stroke-dasharray="6 6"/>', KP({ on: 5, wait: '@place' }));
    for (i = 0; i < 16; i++) if (i !== 5) s += part(text(X + (i % 4 + .5) * W, Y + (Math.floor(i / 4) + .5) * H + 8, String(i), { a: 'middle' }), KP({ on: 5, wait: '@place' }));
    s += part(text(X + 1.5 * W, Y + 1.5 * H + 8, '5', { a: 'middle' }), KP({ on: 5, off: '5@reads', wait: '@place' })) + part('<rect x="' + (X + W) + '" y="' + (Y + H) + '" width="' + W + '" height="' + H + '" fill="' + NAVY + '"/><text x="' + (X + 1.5 * W) + '" y="' + (Y + 1.5 * H + 8) + '" text-anchor="middle" style="fill:#fff;' + bold + '">5</text>', KP({ on: 5, wait: L(5, '@reads') + 450 }));
    s += part(label(640, 604, 'Token 37: place 6, slot 5'), { on: 5, now: ['5@reads'], wait: '@reads' });
    return { s: s };
  };

  // step 10: how much of the memory holds tokens
  S[10] = function () {
    var s = '', X = 360, W = 760, H = 46, row = function (y, name, o) { return t.line(85, y + 8, name, o, bold) + part('<rect x="' + X + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.6" stroke-dasharray="7 6"/>', KP(o)); };
    var val = function (x, y, s0, o) { return part(text(x, y + 8, s0, B), KP(o)); };
    s += t.line(85, 136, 'Three requests', { on: 1, wait: '@three' }, bold) + ['300 tokens', '1,000 tokens', '45 tokens'].map(function (q, i) { return part(label(0, 128, q, null, { left: X + [0, 184, 388][i] }), { on: 1, now: ['1@different'], wait: L(1, '@requests') + i * 250 }); }).join('');
    s += row(208, 'Reserved maximum', { on: 1, wait: '@rules' }) + t.seg(X, 208 - H / 2, W * .219, H, C.A, '', { on: 2, now: ['2@twenty'], wait: '@twenty' }) + val(X + W * .219 + 16, 208, '22%', { on: 2, wait: '@percent' });
    s += row(284, 'Blocks of 16 tokens', { on: 1, wait: L(1, '@rules') + 250 }) + t.seg(X, 284 - H / 2, W * .989, H, '#93AB90', '98.9%', { on: 3, now: ['3@ninety'], wait: '@ninety' });
    s += t.line(85, 382, 'The last blocks', { on: 4, now: [], wait: '@last' }, bold) + [12, 8, 13].map(function (n, i) { var x = X + i * 230; return part('<rect class="hl" x="' + (x - 7) + '" y="335" width="82" height="78" rx="9"/>' + t.cells(x, 342, 0, 16, '#fff', 17, 16) + t.cells(x, 342, 0, n, '#93AB90', 17, 16), KP({ on: 4, now: ['4@last'], wait: L(4, '@last') + i * 200 })) + t.line(x + 82, 382, n + ' of 16', { on: 4, wait: L(4, '@empty') + i * 150 }); }).join('');
    s += t.note(85, 450, 'Real run of our small program: 1,345 tokens in 6,144 reserved slots, or in 1,360 slots of blocks', { on: 2, wait: '@percent' });
    s += row(528, 'Other servers', { on: 5, wait: '@servers' }) + t.seg(X, 528 - H / 2, W * .204, H, RED, '', { on: 6, now: ['6@twenty'], wait: '@twenty' }) + part('<rect x="' + (X + W * .204) + '" y="' + (528 - H / 2) + '" width="' + W * .178 + '" height="' + H + '" fill="#E0B9AE"/>', KP({ on: 6, wait: '@thirty' })) + val(X + W * .382 + 16, 528, '20 to 38%', { on: 6, wait: '@percent' });
    s += t.note(85, 590, 'Measured by the team of vLLM, 2023: 20.4 to 38.2%', { on: 5, wait: '@measured' }) + t.note(X + W, 590, 'Full width: all reserved memory', { on: 2, wait: '@reserved' }, 'end');
    return { s: s };
  };

  // step 11: twelve large parts, or 65 small ones
  S[11] = function () {
    var s = '', X = 90, W = 1080, H = 62, rw = 2.684 / 32.5 * W, rs = .4928 / 32.5 * W, i, y1 = 152, y2 = 292;
    s += t.line(X, 134, 'A reserved maximum: 12 requests', { on: 1, wait: 0 }, bold) + part('<rect x="' + X + '" y="' + y1 + '" width="' + W + '" height="' + H + '" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.4"/>', KP({ on: 1, wait: 0 })) + part(text(X + W, 134, 'KV cache: 32.5 GB', { a: 'end' }), KP({ on: 1, now: [], wait: 0 }));
    for (i = 0; i < 12; i++) s += part('<rect x="' + (X + i * rw + 2) + '" y="' + (y1 + 2) + '" width="' + (rw - 4) + '" height="' + (H - 4) + '" rx="4" fill="#E6ECF6" fill-opacity=".55" stroke="#8793AC" stroke-width="1.4" stroke-dasharray="6 5"/><rect x="' + (X + i * rw + 4) + '" y="' + (y1 + 4) + '" width="' + (rw - 8) * .183 + '" height="' + (H - 8) + '" rx="2" fill="#8DA3C4"/>', KP({ on: 1, wait: 0 }));
    s += t.line(X, 274, 'Blocks: 65 requests', { on: 3, now: [], wait: '@sixty' }, bold) + part('<rect x="' + X + '" y="' + y2 + '" width="' + W + '" height="' + H + '" rx="4" fill="#fff" stroke="#8793AC" stroke-width="1.4"/>', KP({ on: 1, wait: '@blocks' })) + part(text(X + W, 274, 'One request: 94 blocks', { a: 'end' }), KP({ on: 2, wait: '@ninety' }));
    for (i = 0; i < 65; i++) {
      var o = i === 0 ? { on: 2, now: ['2@ninety'], wait: '@ninety' } : i === 12 ? { on: 3, now: ['4@leo'], wait: L(3, '@sixty') + 240 } : { on: 3, wait: L(3, '@sixty') + i * 20 }; if (i === 64) o.off = '6@pause';
      s += part('<rect class="hl" x="' + (X + i * rs - 3) + '" y="' + (y2 - 6) + '" width="' + (rs + 5) + '" height="' + (H + 12) + '" rx="4"/><rect x="' + (X + i * rs + 1) + '" y="' + (y2 + 3) + '" width="' + (rs - 2.4) + '" height="' + (H - 6) + '" rx="2" fill="' + (i === 12 ? NAVY : i % 2 ? '#8DA3C4' : '#A3B7D4') + '"/>', KP(o));
    }
    var lx = X + 12.5 * rs, px = X + 64.5 * rs;
    s += part('<rect x="' + (X + 64 * rs + 1) + '" y="' + (y2 + 3) + '" width="' + (rs - 2.4) + '" height="' + (H - 6) + '" rx="2" fill="#fff" stroke="' + RED + '" stroke-width="1.8" stroke-dasharray="4 3"/>', KP({ on: 6, wait: L(6, '@pause') + 450 }));
    s += t.leo(lx, 540, 1.5, { on: 4, now: ['4@leo'], wait: '@leo' }, { pose: 'phone' }) + part('<path d="M' + lx + ',362 V424" stroke="#A9B5CD" stroke-width="1.8"/>', KP({ on: 4, wait: '@leo' })) + part(label(lx, 586, 'Leo does not wait'), { on: 4, now: ['4@wait'], wait: '@does' });
    s += t.line(560, 452, 'The same GPU, the same model', { on: 3, now: ['3@gpu'], wait: '@same' }) + t.line(560, 496, 'Blocks do not make new memory', { on: 5, now: ['5@memory'], wait: '@blocks' }) + part(label(1014, 580, 'No free block: one must wait', [px, y2 + H + 4]), { on: 6, now: ['6@pause'], wait: '@pause' });
    return { s: s };
  };

  // step 12: one question, three answers, shared blocks
  S[12] = function () {
    var s = '', X = 560, g = 124, y = 152, w = 21, h = 18, i, at = function (n) { return X + n * g; }, chip = function (row, col, n, o) { var x = 700 + col * 124, yy = 384 + row * 74; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (yy - 29) + '" width="116" height="58" rx="10"/><rect x="' + x + '" y="' + (yy - 23) + '" width="104" height="46" rx="7" fill="' + (n < 3 && !(n === 2 && row === 2 && o.own) ? '#D3DDEC' : [C.A, C.B, C.C][row]) + '" stroke="#8793AC" stroke-width="1.2"/>' + text(x + 52, yy + 8, 'place ' + n, { a: 'middle' }), KP(o)); };
    s += part('<rect class="hl" x="92" y="120" width="156" height="142" rx="10"/>' + PRO.boxFront(170, 254, 132, 'navy'), KP({ on: 1, now: ['2@box'], wait: '@archive' })) + part(label(0, 296, 'One box: one client', null, { left: 85 }), { on: 2, now: ['2@one'], wait: '@papers' });
    s += t.line(X, 130, 'Memory for the KV cache', { on: 1, wait: '@server' }, bold);
    for (i = 0; i < 5; i++) s += t.pl(at(i), y, i, w, h, { on: 1, now: i < 3 ? ['4@blocks'] : ['5@copy'], wait: L(1, '@server') + i * 80 });
    s += t.card(85, 364, 340, ['One question', 'The same start for all'], { on: 3, now: ['3@text', '4@question'], wait: '@text' }) + [16, 16, 13].map(function (n, j) { return t.fill(at(j), y, 0, n, '#8DA3C4', w, h, { on: 3, wait: L(3, '@same') + j * 250 }); }).join('');
    for (i = 0; i < 3; i++) {
      s += part(arrow('M433,411 H470 V' + (384 + i * 74) + ' H512', [526, 384 + i * 74], NAVY), { on: 4, cls: 'draw keep', wait: L(4, '@three') + i * 200 }) + part('<rect x="540" y="' + (372 + i * 74) + '" width="24" height="24" rx="4" fill="' + [C.A, C.B, C.C][i] + '"/>' + text(576, 392 + i * 74, 'Answer ' + (i + 1), B), KP({ on: 4, wait: L(4, '@three') + i * 200 }));
      s += chip(i, 0, 0, { on: 4, now: ['4@blocks'], wait: L(4, '@use') + i * 120 }) + chip(i, 1, 1, { on: 4, now: ['4@blocks'], wait: L(4, '@use') + i * 120 }) + chip(i, 2, 2, i < 2 ? { on: 4, now: ['4@blocks'], off: '5@copy', wait: L(4, '@use') + i * 120 } : { on: 4, now: ['4@blocks'], wait: L(4, '@use') + i * 120 });
    }
    s += chip(0, 2, 3, { on: 5, now: ['5@copy'], wait: L(5, '@copy') + 450 }) + chip(1, 2, 4, { on: 5, now: ['5@copy'], wait: L(5, '@copy') + 600 });
    s += part(arrow('M' + (at(2) + 42) + ',264 V282 H' + (at(3) + 42) + ' V278', [at(3) + 42, 262], NAVY, { a: -90 }), { on: 5, cls: 'draw keep', wait: '@makes' }) + part(arrow('M' + (at(2) + 42) + ',264 V282 H' + (at(4) + 42) + ' V278', [at(4) + 42, 262], NAVY, { a: -90 }), { on: 5, cls: 'draw keep', wait: L(5, '@makes') + 300 }) + t.line(at(4) + 58, 290, 'Copy', { on: 5, wait: '@copy' });
    [3, 4].forEach(function (n, j) { s += t.fill(at(n), y, 0, 13, '#8DA3C4', w, h, { on: 5, wait: L(5, '@copy') + j * 200 }) + t.fill(at(n), y, 13, 14, [C.A, C.B][j] === C.A ? NAVY : '#5F7D5B', w, h, { on: 6, wait: '@end' }); }); s += t.fill(at(2), y, 13, 14, '#76648F', w, h, { on: 6, wait: '@end' });
    s += part(label(0, 616, '5 blocks, not 9', null, { left: 540 }), { on: 6, now: ['6@five'], wait: '@five' }) + t.note(780, 624, 'Real run of our small program', { on: 4, wait: '@program' });
    return { s: s };
  };

  // step 13: one open box on the desk, two numbers on the note
  S[13] = function () {
    var g = { x: 588, y: 446, f: 2.3 }, s = '', q = t.at(g, 2, 30), P = [[128, 470], [220, 516], [312, 562]], d = t.at(g, -10, 0, 28), G = {};
    s += t.leo(128, 316, 1.7, { on: 1, now: ['2@leo'], wait: 0 }, { pose: 'stand' }) + part(label(128, 356, 'Leo'), { on: 1, now: ['2@leo'], wait: 0 });
    s += part(k.bubble(394, 116, 'Our largest bill last year? And the total?', 184), KP({ on: 2, wait: '@largest' }));
    s += part(k.halo(q[0], q[1], 50, 22) + draw('Figure', q[0], q[1], 2.1, t.CLERK), KP({ on: 1, now: ['1@someone', '3@woman'], wait: '@someone' }));
    s += part(k.solid(draw('ArchiveDesk', g.x, g.y, g.f, {}), 1), KP({ on: 1, now: ['3@desk'], wait: '@someone' }));
    s += [[3, '@one', '3@other'], [3, '@other', '5@last'], [5, '@last', '']].map(function (r, i) { var o = { on: r[0], wait: L(r[0], r[1]) + 850 }; if (r[2]) o.off = r[2]; return part(draw('ArchiveDesk', g.x, g.y, g.f, { box: 1 }), KP(o)) + part(label(g.x - 10, 566, 'Box ' + (i + 1)), Object.assign({ now: i === 1 ? ['3@other'] : [r[0] + r[1]] }, o)); }).join('');
    s += P.map(function (p, i) { return part('<g id="cb' + i + '">' + draw('ArchiveBox', p[0], p[1], g.f, { c: 'navy' }) + '</g>', KP({ on: 1, now: ['1@papers'], wait: '@papers' })); }).join('') + part(label(196, 622, "Leo's boxes"), { on: 1, now: ['1@papers'], wait: '@papers' });
    s += t.paper(816, 170, 364, 210, 'Note', NAVY, { on: 4, now: ['4@note'], wait: '@note' }) + part('<rect class="hl" x="828" y="240" width="340" height="46" rx="8"/>' + text(842, 271, 'Largest bill so far') + text(1156, 271, '2,310', { a: 'end', s: bold }), KP({ on: 4, now: ['4@largest', '5@answer'], wait: '@largest' }));
    s += part('<rect class="hl" x="828" y="300" width="340" height="46" rx="8"/>' + text(842, 331, 'Sum so far'), KP({ on: 4, now: ['4@sum', '5@answer'], wait: '@sum' })) + part(text(1156, 331, '19,650', { a: 'end', s: bold }), KP({ on: 4, off: '5@box', wait: '@sum' })) + part(text(1156, 331, '27,480', { a: 'end', s: bold }), KP({ on: 5, wait: L(5, '@box') + 450 }));
    s += t.note(816, 412, 'Example numbers, in dollars', { on: 4, wait: '@numbers' }) + part(label(998, 470, 'Never more than one box'), { on: 5, now: ['5@never'], wait: '@never' });
    var fl = function (i, b, w) { return function (mv) { var a = L(b, w), m = [d[0] - P[i][0], d[1] - P[i][1]]; k.fly('cb' + i, mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 850, m, 1, 'cubic-bezier(.3,.7,.3,1)'], [a + 1100, m, 0]]); }; }, home = function (i) { k.fly('cb' + i, false, [[0, [0, 0], 1]]); }, away = function (i) { k.fly('cb' + i, false, [[0, [0, 0], 0]]); };
    G[1] = G[2] = function () { [0, 1, 2].forEach(home); };
    G[3] = function (mv) { var a = L(3, '@one'), b = L(3, '@other'), m = [d[0] - P[0][0], d[1] - P[0][1]]; k.fly('cb0', mv, [[0, [0, 0], 1], [a, [0, 0], 1], [a + 850, m, 1, 'cubic-bezier(.3,.7,.3,1)'], [a + 1100, m, 0], [Math.max(a + 1110, b), [0, 0], 0], [Math.max(a + 1110, b) + 400, [0, 0], 1]]); fl(1, 3, '@other')(mv); home(2); };
    G[4] = function () { home(0); away(1); home(2); };
    G[5] = function (mv) { var b = L(5, '@last'); home(0); k.fly('cb1', mv, [[0, [0, 0], 0], [b, [0, 0], 0], [b + 400, [0, 0], 1]]); fl(2, 5, '@last')(mv); };
    return { s: s, go: G };
  };

  // step 14: the small memory in the chip; the table of scores in 16 parts
  S[14] = function () {
    var s = '', X = 85, W = 420, z = 19, gx = 656, gy = 142, g = 256, i, cw = g / 16;
    s += t.card2(X, 108, W, 122, { on: 1, wait: '@memory' }) + part(text(X + 22, 144, 'Small memory in the chip', B), KP({ on: 1, now: [], wait: '@memory' })) + t.seg(X + 22, 162, 19 * z, 46, '#93AB90', 'about 19 TB/s', { on: 2, now: ['2@faster'], wait: '@faster' });
    s += t.card2(X, 256, W, 122, { on: 2, wait: '@large' }) + part(text(X + 22, 292, 'Large memory of the GPU', B), KP({ on: 2, wait: '@large' })) + t.seg(X + 22, 310, 2 * z, 46, RED, '', { on: 2, now: ['2@large'], wait: '@large' }) + t.line(X + 78, 341, 'up to 2.0 TB/s', { on: 2, wait: '@large' });
    s += t.note(X, 410, 'A100 GPU, from the FlashAttention paper', { on: 2, wait: '@faster' });
    s += t.line(gx + g / 2, 124, 'A score for each pair', { on: 3, now: [], wait: '@pair' }, bold, 'middle') + part('<rect x="' + gx + '" y="' + gy + '" width="' + g + '" height="' + g + '" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 3, wait: '@pair' }));
    for (i = 0; i < 16; i++) s += part('<rect x="' + (gx + i * cw) + '" y="' + gy + '" width="' + cw + '" height="' + g + '" fill="' + (i % 2 ? '#D3DDEC' : '#C3D0E5') + '"/>', KP({ on: 3, off: '5@flashattention', wait: L(3, '@table') + i * 40 }));
    s += t.line(gx + g / 2, 428, '1,024 × 1,024 tokens', { on: 3, wait: '@table' }, '', 'middle');
    s += part(arrow('M646,310 H534', [518, 310], RED, { a: 180 }), { on: 4, off: '5@flashattention', cls: 'draw keep', wait: '@writes' }) + part(text(582, 298, 'write', { a: 'middle' }), KP({ on: 4, off: '5@flashattention', wait: '@writes' })) + part(arrow('M518,346 H632', [646, 346], RED), { on: 4, off: '5@flashattention', cls: 'draw keep', wait: '@reads' }) + part(text(582, 376, 'read', { a: 'middle' }), KP({ on: 4, off: '5@flashattention', wait: '@reads' }));
    // one part of the table at a time
    s += part('<path d="' + Array.apply(null, Array(15)).map(function (q, j) { return 'M' + (gx + (j + 1) * cw) + ',' + gy + ' v' + g; }).join(' ') + '" stroke="#C9D3E6" stroke-width="1.2"/>', KP({ on: 5, wait: L(5, '@computes') })) + part('<g id="st14"><rect x="' + gx + '" y="' + gy + '" width="' + cw + '" height="' + g + '" fill="' + NAVY + '"/></g>', KP({ on: 5, wait: L(5, '@computes') + 300 }));
    s += part(arrow('M646,190 H534', [518, 190], GREEN, { a: 180 }), { on: 5, cls: 'draw keep', wait: '@time' }) + part(text(582, 178, 'one part', { a: 'middle' }), KP({ on: 5, wait: '@part' }));
    s += t.paper(948, 142, 236, 220, 'It keeps only', NAVY, { on: 6, now: ['6@keeps'], wait: '@keeps' }) + [['Largest score', '@largest'], ['Sum', '@sum'], ['Result', '@result']].map(function (q, j) { return t.row(948, 240 + j * 48, 236, q[0], '', { on: 6, now: ['6' + q[1]], wait: q[1] }); }).join('');
    s += t.line(X, 480, 'Scores held at one time', { on: 7, now: [], wait: '@held' }, bold) + t.line(X, 524, 'Full table', { on: 7, wait: '@held' }) + t.bar(290, 516, 640, '1,048,576', { on: 7, wait: '@held' }, RED) + t.line(X, 574, 'FlashAttention', { on: 7, wait: '@sixteen' }) + t.bar(290, 566, 40, '65,536: 16 times fewer', { on: 7, now: ['7@sixteen'], wait: '@sixteen' }, '#93AB90');
    s += t.note(X, 624, 'Real run of our small program', { on: 7, wait: '@test' }) + part(label(1070, 616, 'The same result'), { on: 7, now: ['7@same'], wait: '@same' });
    var st = function (a, b, t0, t1) { return [[0, [a * cw, 0], 1], [t0, [a * cw, 0], 1], [t1, [b * cw, 0], 1, 'steps(' + Math.max(1, b - a) + ')']]; };
    return { s: s, go: { 5: function (mv) { var a = L(5, '@computes') + 300; k.fly('st14', mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'steps(8)'], [a + 3600, [8 * cw, 0], 1]]); }, 6: function (mv) { k.fly('st14', mv, [[0, [8 * cw, 0], 1, 'steps(7)'], [L(6, '@result'), [15 * cw, 0], 1]]); if (!mv) k.fly('st14', false, [[0, [15 * cw, 0], 1]]); }, 7: function () { k.fly('st14', false, [[0, [15 * cw, 0], 1]]); } } };
  };

  // step 15: try it
  S[15] = function () {
    var s = '', T = [['Read the config file of the model', '@open'], ['Tokens of all requests at one time', '@multiply'], ['Add the model and the software', '@add'], ['Use a server with blocks: vLLM', '@use'], ['Measure a usual request', '@measure']];
    T.forEach(function (q, i) { var y = 150 + i * 92; s += part('<rect class="hl" x="85" y="' + (y - 33) + '" width="500" height="66" rx="10"/><circle cx="118" cy="' + y + '" r="17" fill="#E6ECF6"/>' + text(118, y + 8, String(i + 1), { a: 'middle', s: bold }) + text(152, y + 8, q[0]), KP({ on: i + 1, now: [(i + 1) + q[1]], wait: q[1] })); });
    s += t.code(660, 108, 520, 'config.json', [['"num_hidden_layers": 80', 1, ['1@config'], '@config'], ['"num_key_value_heads": 8', 1, ['1@config'], L(1, '@config') + 200]], { on: 1, wait: '@config' }) + t.row(660, 304, 520, 'One token', '0.33 MB', { on: 1, now: ['1@token'], wait: '@token' });
    s += t.paper(660, 330, 520, 250, 'Memory of the GPU: 80 GB', NAVY, { on: 2, wait: '@tokens' }) + t.row(660, 428, 520, 'KV cache of 65 requests', '32.0 GB', { on: 2, now: ['2@requests'], wait: '@requests' }) + t.row(660, 470, 520, 'Model', '42.5 GB', { on: 3, now: ['3@model'], wait: '@model' }) + t.row(660, 512, 520, 'Server software', '5.0 GB', { on: 3, now: ['3@software'], wait: '@software' }) + t.row(660, 556, 520, 'Sum', '79.5 GB', { on: 3, now: ['3@sum'], wait: '@sum' });
    s += part(label(920, 620, 'How long is a usual request?'), { on: 5, now: ['5@long'], wait: '@long' });
    return { s: s };
  };
})();

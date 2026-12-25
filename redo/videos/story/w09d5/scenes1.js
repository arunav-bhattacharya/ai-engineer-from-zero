/* Steps 1 to 8: the crash in the payment, the empty memory, the blanket and its ticks, the sister, the four parts, the history, the new worker. */
(function () {
  var S = KIT.S, k = KIT, t = k.r9, P = PRO, K = P.K, draw = k.draw, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, L = t.L, ln = t.ln, ROSA = k.CAST.Rosa;
  var R = t.R = { x: 372, y: 392, f: 1.34 }, seat = t.seat = at(R, 2, 8), CH = 1.62;
  // the chair with a person who knits; who: Rosa or her sister. The empty chair stands at the same place
  t.knits = function (who, o) { return k.solid(draw('KnitChair', seat[0], seat[1], CH, { who: who, tone: 'brick' }), o, k.halo(seat[0], seat[1] + 6, 60, 30)); };
  t.chair = function (o) { return part(draw('Armchair', seat[0], seat[1], CH, { empty: 1, tone: 'brick' }), KP(o)); };
  t.basket = function (o) { var p = at(R, 48, 20); return part(draw('WoolBasket', p[0], p[1], 1.5), KP(o)); };

  // step 1: the payment stops halfway
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Rosa', app: 'Bill app', x: 236, y: 118, w: 384, h: 440, nx: 146, ny: 450 }), X = 664, Z = 984;
    s += C.who({ on: 0, now: ['1@rosa', '5@rosa'] }) + C.win({ on: 0, now: [] });
    s += t.pic('FoldedBlanket', 752, 604, 2, { on: 1, now: ['1@blanket'], wait: '@needs' }, {}, 30) + part([['teal', 884], ['sand', 944], ['brick', 1004]].map(function (q) { return draw('YarnBall', q[1], 612, 1, { r: 26, c: q[0] }); }).join(''), KP({ on: 1, wait: '@wool' }));
    s += C.q(186, ['Pay my wool bill, please.'], { on: 2, wait: '@asks' });
    s += t.win(X, 118, 230, 262, 'Assistant', 'code', { on: 3, now: ['3@program', '7@runs'], wait: L(3, '@assistant') - 250 }) + t.model(X + 115, 262, .92, 'm1', { on: 3, now: ['3@model'], wait: '@model' }, 'Model') + t.ar('M626,214 H646', [658, 214], { on: 3, wait: '@assistant' });
    s += C.a(252, ['Hill Wool: $96.50', 'Pay this bill?'], { on: 4, now: ['4@ninety'], wait: '@finds' }) + C.q(350, ['Yes'], { on: 5, wait: '@yes' });
    s += t.win(Z, 118, 206, 190, 'Payments', 'serve', { on: 5, now: ['5@payment'], wait: '@program' }) + part(text(Z + 103, 228, '$96.50', { a: 'middle', s: B.s }), KP({ on: 5, off: '7@money', wait: '@payment' })) + part(text(Z + 103, 228, '$96.50 ?', { a: 'middle', s: B.s }), KP({ on: 7, wait: L(7, '@money') + 450 })) + t.ar('M902,220 H964', [976, 220], { on: 5, off: '6@stops', wait: '@starts' });
    s += part('<rect x="' + (X - 5) + '" y="113" width="240" height="272" rx="17" fill="none" stroke="' + RED + '" stroke-width="3.4"/>', KP({ on: 6, off: '7@runs', wait: '@crashes' })) + part(label(X + 115, 418, 'Crash'), { on: 6, off: '7@runs', now: ['6@crashes'], wait: '@crashes' }) + part(ln('M902,220 H918', RED, 2.6) + k.cross(939, 220) + ln('M962,220 h4 M972,220 h4', RED, 2.6), KP({ on: 6, wait: '@stops' }));
    s += part(label(X + 115, 418, 'Runs again'), { on: 7, wait: L(7, '@runs') + 450 }) + part(label(0, 352, 'Did the money go out?', null, { right: 1192 }), { on: 7, now: ['7@money'], wait: '@did' });
    return { s: s, go: { 3: function (mv) { k.pulse('m1', mv, [L(3, '@model')]); } } };
  };

  // step 2: the memory is empty, and the second start pays again
  S[2] = function () {
    var s = '', X = 85, w = 490, Y = [214, 262, 310], Z = 650, W = 540, y = [214, 260, 306, 352];
    s += t.paper(X, 118, w, 222, 'Memory of the program', '#5E9698', { on: 0, now: ['1@memory'] });
    s += [['Question', 'Pay my wool bill', '@question'], ['Bill', 'Hill Wool, $96.50', '@bill'], ['Rosa', 'Yes', '@yes']].map(function (q, i) { return t.row(X, Y[i], w, q[0], q[1], { on: 1, off: '2@empties', wait: q[2] }); }).join('');
    s += part(Y.map(function (v) { return '<rect x="' + (X + 24) + '" y="' + (v - 27) + '" width="' + (w - 48) + '" height="36" rx="7" fill="none" stroke="#B9C1D0" stroke-width="1.6" stroke-dasharray="6 6"/>'; }).join('') + text(X + w / 2, Y[1], 'Empty', { a: 'middle', c: 'k' }), KP({ on: 2, wait: L(2, '@empties') + 450 }));
    s += t.man(ROSA, 150, 614, 1.5, { on: 3, now: ['3@rosa'], wait: 0 }, { pose: 'phone' }) + part(k.bubble(318, 430, 'Pay my wool bill, please.', 200), { on: 3, now: [], wait: '@asks' });
    s += t.paper(Z, 118, W, 262, 'Second start', '#8DA3C4', { on: 3, now: ['3@program'], wait: '@program' });
    s += [['1', 'Ask the model', 3, '@each'], ['2', 'Find the bill', 3, '@again#2'], ['3', 'Ask the model', 4, '@asks'], ['4', 'Send the payment', 4, '@sends']].map(function (q, i) { return part('<rect class="hl" x="' + (Z + 12) + '" y="' + (y[i] - 31) + '" width="' + (W - 24) + '" height="43" rx="8"/>' + text(Z + 28, y[i], q[0], { c: 'k' }) + text(Z + 62, y[i], q[1]) + text(Z + W - 26, y[i], 'again', { a: 'end', c: 'k' }), KP({ on: q[2], now: i > 1 ? ['4' + q[3]] : [], wait: q[3] })); }).join('');
    s += t.paper(Z, 412, W, 168, 'Payments', RED, { on: 5, now: [], wait: '@tried' }) + t.row(Z, 510, W, 'PAY-7DFCD7', '$96.50', { on: 6, now: ['6@two'], wait: '@table' }) + t.row(Z, 556, W, 'PAY-25A431', '$96.50', { on: 6, now: ['6@two'], wait: '@two' }) + t.note(Z, 612, 'Real run on our computer, example money', { on: 5, wait: '@computer' });
    s += part(label(0, 520, 'Where did it stop?', null, { left: 262 }), { on: 7, now: ['7@place'], wait: '@find' });
    return { s: s };
  };

  // step 3: Rosa knits and ticks
  S[3] = function () {
    var s = '', X = 770, w = 410, y = [210, 256, 302, 384, 430];
    s += t.room(R, { on: 0 }) + t.basket({ on: 0 }) + t.knits(ROSA, { on: 0, now: ['1@rosa', '4@knits'] });
    s += t.card(X, 518, w, ['Order of a customer', 'One blanket, 120 rows'], { on: 2, now: ['2@ordered', '2@hundred'], wait: '@customer' }, '#8E9F66') + t.note(X, 636, 'Example blanket', { on: 2, wait: '@rows' });
    s += t.pat(X, 118, w, 348, 'Pattern', { on: 3, now: ['3@pattern'], wait: '@pattern' });
    s += [1, 2, 3].map(function (n, i) { return t.prow(X, y[i], w, n, { on: 3, wait: L(3, '@colour') + i * 180 }); }).join('') + t.dots(X + 150, 343, { on: 3, wait: L(3, '@colour') + 540 }) + t.prow(X, y[3], w, 12, { on: 3, now: ['4@row'], wait: L(3, '@colour') + 640 }) + t.prow(X, y[4], w, 13, { on: 3, now: ['6@next'], wait: L(3, '@colour') + 820 });
    s += [0, 1, 2].map(function (i) { return t.ptick(X, y[i], w, { on: 3, wait: '@row' }); }).join('') + t.ptick(X, y[3], w, { on: 4, wait: '@tick' });
    s += part(label(0, 606, 'Three weeks of work', null, { left: 100 }), { on: 5, now: ['5@three'], wait: '@three' });
    return { s: s };
  };

  // step 4: Rosa hurts her hand, her sister comes
  S[4] = function () {
    var s = '', p = at(R, 100, -58), q = at(R, -40, -46), X = 742, D = 32, i, bx = 940;
    s += t.room(R, { on: 0 }) + t.basket({ on: 0, off: '2@falls' }) + t.chair({ on: 2, wait: L(2, '@stands') + 100 }) + t.knits(ROSA, { on: 0, off: '2@stands', now: ['1@rosa'] });
    s += part(label(590, 150, 'Doorbell'), { on: 1, off: 3, now: ['1@doorbell'], wait: '@doorbell' });
    var f = [at(R, 62, 46), at(R, 78, 38), at(R, 20, -30), at(R, 100, 14)];
    s += part('<g transform="rotate(68 ' + f[1][0] + ' ' + (f[1][1] - 12) + ')">' + draw('WoolBasket', f[1][0], f[1][1], 1.5) + '</g>' + [['brick', 0], ['sand', 2], ['blue', 3]].map(function (c) { return draw('YarnBall', f[c[1]][0], f[c[1]][1], 1, { r: 9.6, c: c[0] }); }).join(''), KP({ on: 2, wait: L(2, '@falls') + 250 })) + part((function () { var g = at(R, -4, -44); return draw('FoldedBlanket', g[0], g[1], 1.05); })(), KP({ on: 2, wait: L(2, '@stands') + 300 }));
    s += t.man(ROSA, q[0], q[1], 1.42, { on: 2, now: ['2@hand', '5@rosa'], wait: '@hurts' }, { pose: 'carry', on: t.BAND, mood: 'sad' });
    s += part(text(X, 148, 'No knitting for two weeks', B), KP({ on: 3, wait: '@not' }));
    for (i = 0; i < 14; i++) s += part('<rect x="' + (X + i * D) + '" y="172" width="27" height="30" rx="5" fill="#F4E2DD" stroke="' + RED + '" stroke-width="1.4"/>', KP({ on: 3, wait: L(3, '@not') + i * 70 }));
    s += part('<rect x="' + (X + 8 * D) + '" y="172" width="27" height="30" rx="5" fill="' + NAVY + '"/>', KP({ on: 4, wait: '@wedding' })) + part(label(X + 8 * D + 13, 258, 'Wedding', [X + 8 * D + 13, 206]), { on: 4, now: ['4@wedding'], wait: '@wedding' }) + t.note(X, 238, 'Each box is one day', { on: 3, wait: '@weeks' });
    s += t.man(t.SIS, p[0], p[1], 1.42, { on: 5, now: ['5@sister', '6@sister'], wait: '@sister' }, { pose: 'walk', flip: 1 }) + part(label(p[0] + 20, 606, 'Her sister'), { on: 5, now: ['5@sister'], wait: '@sister' });
    s += part('<rect class="hl" x="' + (bx - 216) + '" y="322" width="438" height="202" rx="14"/>' + t.knit(bx, 384, 63, 4, 357, 32) + t.stripe(bx, 384, -1, 'plum', .5, 1, { w: 357, h: 32 }) + t.loops(bx, 384, 0, .5, 'blue', { w: 357 }) + t.loops(bx, 352, .5, 1, 'plum', { w: 357 }) + t.needle(bx - 200, 374, bx + 12, 370) + t.needle(bx + 206, 342, bx - 14, 338), KP({ on: 6, now: ['6@blanket'], wait: '@sees' }));
    s += part(label(bx, 586, 'Start again with row 1?'), { on: 7, now: ['7@start'], wait: '@start' });
    return { s: s };
  };

  // step 5: the sister reads the ticks and knits the half row again
  S[5] = function () {
    var s = '', X = 720, w = 460, y = [210, 256, 336, 382, 428], cx = 338, cy = 300, o = { w: 420, h: 36 }, ptr = '<path d="M0,-11 L18,0 L0,11 Z" fill="' + NAVY + '"/>';
    s += part('<rect class="hl" x="' + (cx - 220) + '" y="' + (cy - 8) + '" width="440" height="232" rx="12"/>' + t.knit(cx, cy, 63, 6, 420, 36), KP({ on: 0, now: ['7@sixty'] }));
    s += part(t.loops(cx, cy, 0, .5, 'blue', o) + t.needle(cx - 236, cy - 10, cx + 12, cy - 14), KP({ on: 0, off: '5@takes' }));
    s += part('<rect class="hl" x="' + cx + '" y="' + (cy - 66) + '" width="222" height="72" rx="9"/>' + t.stripe(cx, cy, -1, 'plum', .5, 1, o) + t.loops(cx, cy - 36, .5, 1, 'plum', o) + t.needle(cx + 240, cy - 46, cx - 14, cy - 50), KP({ on: 0, off: '5@takes', now: ['4@half', '5@half'] }));
    s += part(t.loops(cx, cy, 0, 1, 'blue', o) + t.needle(cx - 244, cy - 10, cx + 232, cy - 14), KP({ on: 5, off: '6@knits', wait: '@takes' }));
    s += part('<rect class="hl" x="' + (cx - 218) + '" y="' + (cy - 66) + '" width="436" height="72" rx="9"/>' + t.stripe(cx, cy, -1, 'plum', 0, 1, o) + t.loops(cx, cy - 36, 0, 1, 'plum', o) + t.needle(cx - 244, cy - 46, cx + 232, cy - 50), KP({ on: 6, now: ['6@full'], wait: '@knits' }));
    s += part(label(cx + 106, 170, 'Half a row', [cx + 106, 226]), { on: 4, off: '5@takes', now: ['4@half', '5@half'], wait: '@half' });
    s += t.pat(X, 118, w, 346, 'Pattern', { on: 0, now: ['1@pattern'] }) + [1, 2].map(function (n, i) { return t.prow(X, y[i], w, n, { on: 0, now: i ? [] : ['2@row'] }); }).join('') + t.dots(X + 150, 297, { on: 0 }) + [62, 63, 64].map(function (n, i) { return t.prow(X, y[i + 2], w, n, { on: 0, now: i === 1 ? ['3@row'] : i === 2 ? ['4@row', '6@tick'] : [] }); }).join('');
    s += [0, 1, 2, 3].map(function (i) { return t.ptick(X, y[i], w, { on: 0 }); }).join('') + t.ptick(X, y[4], w, { on: 6, wait: '@tick' });
    s += part('<g id="ptr5">' + ptr + '</g>', KP({ on: 2, wait: '@top' }));
    s += t.man(t.SIS, 1110, 630, 1.5, { on: 0, cls: 'keep' }, { pose: 'carry', flip: 1 }) + part(label(0, 590, 'Her sister', null, { right: 1052 }), { on: 0, now: ['1@sister'] });
    s += part(label(0, 590, 'Half a row again', null, { left: 128 }), { on: 7, now: ['7@half'], wait: '@costs' }) + part(label(0, 590, '63 rows stay', null, { left: 370 }), { on: 7, now: ['7@sixty'], wait: '@other' });
    var px = X - 30, a = [px, y[0]], b = [px, y[1]], c = [px, y[3]], d = [px, y[4]], hold = function (q) { return function () { k.fly('ptr5', false, [[0, q, 1]]); }; };
    return { s: s, go: { 0: hold(a), 2: hold(a), 3: function (mv) { var z = L(3, '@row') + 300; k.fly('ptr5', mv, [[0, a, 1], [300, b, 1], [Math.max(700, z), c, 1]]); }, 4: function (mv) { var z = L(4, '@row'); k.fly('ptr5', mv, [[0, c, 1], [z + 10, c, 1], [z + 500, d, 1]]); }, 5: hold(d), 6: hold(d), 7: hold(d) } };
  };

  // step 6: four pairs, and the server
  S[6] = function () {
    var s = '', y = [160, 278, 396, 516], X = 384, i, tk = function (x, v, n) { var q = ''; for (i = 0; i < n; i++) q += '<rect x="' + (x + i * 42) + '" y="' + (v - 16) + '" width="32" height="32" rx="6" fill="#fff" stroke="#B9A888" stroke-width="1.5"/><g transform="translate(' + (x + 16 + i * 42) + ' ' + v + ')">' + k.tick(0, 0) + '</g>'; return q; };
    s += part('<ellipse class="halo" cx="186" cy="160" rx="72" ry="56"/><rect class="sheet" x="146" y="114" width="80" height="94" rx="5" style="fill:#FFFDF5;stroke:#CDBFA6"/>' + [0, 1, 2, 3].map(function (j) { return '<rect x="156" y="' + (128 + j * 19) + '" width="22" height="11" rx="3" fill="' + t.WOOL[t.colour(j + 1)] + '"/>' + ln('M186,' + (134 + j * 19) + ' h28', '#B9A888', 2); }).join(''), KP({ on: 0, now: ['2@pattern'] }));
    s += part('<rect class="hl" x="98" y="252" width="176" height="52" rx="9"/>' + t.stripe(186, 262, 0, 'plum', 0, 1, { w: 160, h: 32 }), KP({ on: 1, now: ['3@row'], wait: '@four' })) + part('<rect class="hl" x="112" y="370" width="146" height="52" rx="9"/>' + tk(124, y[2], 3), KP({ on: 1, now: ['4@ticks'], wait: L(1, '@four') + 250 })) + t.pic('KnitChair', 186, 546, 1.24, { on: 1, now: ['5@person'], wait: L(1, '@four') + 500 }, { who: ROSA, tone: 'brick' }, 40);
    s += [['Workflow', 'Code: what comes next', 2, '@workflow'], ['Activity', 'One call: model or tool', 3, '@activity'], ['History', 'The finished steps', 4, '@history'], ['Worker', 'Program: does the steps', 5, '@worker']].map(function (q, j) { return t.ar('M290,' + y[j] + ' H352', [364, y[j]], { on: q[2], wait: L(q[2], q[3]) - 300 }) + part(label(0, y[j], q[0], null, { left: X }), { on: q[2], now: [q[2] + q[3]], wait: q[3] }) + t.txt(X + 162, y[j] + 8, q[1], { on: q[2], wait: L(q[2], q[3]) + 500 }); }).join('');
    s += t.win(904, 118, 286, 270, 'Server', 'serve', { on: 6, now: ['6@server'], wait: '@server' }) + part('<rect class="hl" x="922" y="188" width="250" height="178" rx="12"/><rect class="sheet" x="930" y="196" width="234" height="162" rx="10"/>' + text(1047, 236, 'History', { a: 'middle', s: B.s }) + tk(984, 278, 3) + tk(984, 326, 3), KP({ on: 6, now: ['6@history', '6@stays'], wait: '@history' }));
    s += part(label(1047, 432, 'Temporal'), { on: 7, now: ['7@temporal'], wait: '@temporal' }) + part(label(1047, 502, 'Durable execution'), { on: 7, now: ['7@durable'], wait: '@durable' }) + t.txt(1047, 556, 'Goes on after a crash', { on: 7, wait: '@execution' }, 'middle');
    return { s: s };
  };

  // the four lines of the history; icons at the left
  var HI = [['model', 'Reply of the model', 'Search: wool'], ['data', 'Result of the tool', 'Hill Wool, $96.50'], ['model', 'Reply of the model', 'Pay BILL-1001, $96.50'], ['chat', 'The run waits', 'Yes of Rosa']];
  // step 7: what the history keeps
  S[7] = function () {
    var s = '', X = 85, w = 640, y = [222, 296, 370, 444], T = ['@reply', '@result', '@payment', '@waits'], on = [2, 3, 4, 4], now = [['2@reply'], ['3@result'], ['4@model'], ['4@waits']];
    s += t.paper(X, 118, w, 372, 'History of one run', '#5E9698', { on: 0, now: ['1@history'] }) + t.note(X, 524, 'Real run on our computer, 4 of its 42 events', { on: 1, wait: '@main' });
    s += HI.map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y[i] - 29) + '" width="' + (w - 24) + '" height="58" rx="9"/>' + k.icon(q[0], X + 44, y[i]) + text(X + 76, y[i] + 8, q[1]) + text(X + w - 28, y[i] + 8, q[2], { a: 'end', s: B.s }), KP({ on: on[i], now: now[i], wait: T[i] })); }).join('');
    s += t.model(860, 176, .62, 'm7', { on: 1, off: 5, wait: '@run' }, 'Model') + part(k.dev('bill', 1080, 172, 1) + text(1080, 248, 'Tool', { a: 'middle', s: B.s }), KP({ on: 1, off: 5, wait: L(1, '@run') + 300 }));
    s += t.pat(790, 118, 400, 132, 'Pattern', { on: 5, now: ['5@paper'], wait: L(5, '@paper') + 200 }) + t.prow(790, 206, 400, 63, { on: 5, now: ['5@tick'], wait: L(5, '@paper') + 350 }) + t.ptick(790, 206, 400, { on: 5, wait: '@tick' });
    s += k.code(790, 296, 400, 'Saved reply', [[k.tok.s('"bill_id"') + ': ' + k.tok.s('"BILL-1001"') + ',', ['6@next']], [k.tok.s('"amount_usd"') + ': ' + k.tok.n('96.5'), ['6@next']]], { on: 6, wait: '@full' });
    s += part(label(0, 588, 'A tick: finished', null, { left: 790 }), { on: 5, now: ['5@finished'], wait: '@says' }) + part(label(0, 588, 'The result', null, { left: 1030 }), { on: 6, now: ['6@result'], wait: '@full' });
    return { s: s };
  };

  // step 8: the new worker reads from the top
  S[8] = function () {
    var s = '', X = 440, w = 390, y = [318, 364, 410, 456], nm = ['Reply of the model', 'Result of the tool', 'Reply of the model', 'Wait for the yes'], i;
    s += t.win(X, 118, w, 374, 'Temporal server', 'serve', { on: 0, now: ['2@server'] }) + part(text(X + 24, 214, 'Status') + text(X + w - 24, 214, 'Running', { a: 'end', s: B.s + ';fill:' + GREEN }) + '<path class="rule" d="M' + (X + 24) + ',238 H' + (X + w - 24) + '"/>' + text(X + 24, 278, 'History', B), KP({ on: 0 })) + nm.map(function (q, j) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y[j] - 24) + '" width="' + (w - 24) + '" height="48" rx="8"/>' + text(X + 24, y[j] + 8, q) + (j < 3 ? '<g transform="translate(' + (X + w - 40) + ' ' + y[j] + ')">' + k.tick(0, 0) + '</g>' : ''), KP({ on: 0, now: j === 3 ? ['1@waited'] : ['4@saved'] })); }).join('');
    s += t.win(85, 118, 240, 106, 'Worker', 'code', { on: 0, now: ['1@worker'] }) + part('<rect x="80" y="113" width="250" height="116" rx="17" fill="none" stroke="' + RED + '" stroke-width="3.2"/>' + text(205, 206, 'Stopped', { a: 'middle' }), KP({ on: 1, wait: '@stopped' }));
    s += t.win(85, 244, 240, 248, 'New worker', 'code', { on: 3, now: ['3@worker'], wait: '@new' }) + [0, 1, 2].map(function (j) { var a = L(4, '@finished') + j * 550; return t.ar('M432,' + y[j] + ' H345', [333, y[j]], { on: 4, wait: a }, GREEN, { a: 180 }) + t.txt(109, y[j] + 8, 'Step ' + (j + 1), { on: 4, wait: a + 400 }) + t.pick(286, y[j], { on: 4, wait: a + 500 }); }).join('');
    s += part(label(205, 536, 'Replay'), { on: 5, now: ['5@replay'], wait: '@replay' });
    s += t.model(1030, 210, 1, 'm8', { on: 0, now: ['6@model', '7@model'] }, 'Model') + part(label(1030, 366, 'Not asked again'), { on: 6, now: ['6@ask'], wait: '@not' });
    for (i = 0; i < 28; i++) s += part(k.cell(888 + (i % 14) * 22, 436 + Math.floor(i / 14) * 24, 'ok', 17), KP({ on: 6, wait: L(6, '@twenty') + i * 40 }));
    s += t.txt(877, 504, '28 of 28 tries', { on: 6, wait: '@tries' }, 'start', 1) + t.note(877, 534, 'Tests on our computer', { on: 6, wait: '@tries' });
    s += part(label(635, 536, 'The saved reply stays the same'), { on: 7, now: ['7@answer'], wait: '@another' });
    return { s: s };
  };
})();

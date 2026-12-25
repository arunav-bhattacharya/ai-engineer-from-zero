/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.v5, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, A = t.A, Z = t.Z, at = t.at;
  var say = function (g, uv, s, o, cx, y) { var p = at(g, uv[0], uv[1], 84); y = y || 128; return part(label(cx || p[0], y, s, [p[0], p[1]]), o); };
  t.say = say; t.V = [14, -10]; t.C = [22, 10];
  var tag = function (s, x, o) { return part(label(x, 568, s), o); }; t.tag = tag;

  // step 1: the payment without a reply
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Victor', app: 'Bill app', x: 236, y: 118, w: 330, h: 330, nx: 146, ny: 420 });
    s += C.who({ on: 1, now: ['1@victor'] }) + part(k.win(236, 118, 330, 252, 'Bill app', 'data'), KP({ on: 0 })) + t.row(236, 216, 330, 'Power bill', '', { on: 1, wait: '@power' }) + t.row(236, 262, 330, 'Amount', '$62.40', { on: 1, now: ['1@sixty'], wait: '@sixty' });
    s += t.note(260, 346, 'Example bill', { on: 1, wait: '@sixty' });
    s += t.bank(884, 118, 296, 252, { on: 2, now: ['2@service'], wait: '@service' }) + part(k.dev('bank', 1032, 270, 1.25), KP({ on: 2, wait: '@service' }));
    s += part(arrow('M578,214 H858', [870, 214], NAVY), { on: 2, cls: 'draw keep', wait: '@sends' }) + part(label(724, 178, 'Pay $62.40'), { on: 2, now: ['2@payment#2'], wait: '@sends' });
    s += part(arrow('M872,300 H766', null, RED, { dash: 1 }) + k.cross(748, 300), KP({ on: 3, wait: '@reply' })) + part(label(724, 346, 'No reply'), { on: 3, now: ['3@reply'], wait: '@reply' });
    s += t.card(300, 470, 330, ['Try again?', 'He can pay two times.'], { on: 4, now: ['4@tries'], wait: '@tries' }, RED) + t.card(680, 470, 380, ['Stop?', 'Perhaps the bill is not paid.'], { on: 5, now: ['5@stops'], wait: '@stops' }, RED);
    s += part(label(655, 614, 'What does the app do now?'), { on: 6, now: ['6@fails'], wait: '@right' });
    return { s: s };
  };

  // step 2: the busy line
  S[2] = function () {
    var s = '';
    s += t.home({ on: 0 }) + t.victor({ on: 0, now: ['1@victor', '4@he', '6@victor'] }) + tag('Victor', 190, { on: 1, now: ['1@victor'], wait: '@victor' });
    s += part('<rect class="sheet" x="424" y="116" width="166" height="56" rx="10"/>' + draw('PizzaPie', 464, 144, 1.8) + text(498, 152, '1 pizza'), KP({ on: 2, wait: '@pizza' }));
    s += t.shop({ on: 2, wait: '@shop' }) + t.clerk({ on: 2, now: ['3@shop', '5@shop'], wait: '@shop' }) + t.counter({ on: 2, wait: '@shop' }) + tag('Pizza shop', 1090, { on: 2, now: ['2@shop'], wait: '@shop' });
    s += t.line('busy', { on: 3, off: '5@free', wait: '@busy' }) + part(label(t.mid, 270, 'Busy'), { on: 3, now: ['3@busy'], off: '5@free', wait: '@busy' });
    s += t.card(500, 484, 270, ['Some minutes later', 'The same number'], { on: 4, off: 5, now: ['4@minutes'], wait: '@minutes' });
    s += t.line('ok', { on: 5, wait: '@free' }) + part(label(t.mid, 270, 'Free'), { on: 5, now: ['5@free'], wait: '@free' });
    s += t.list({ on: 5, wait: '@takes' }) + t.order(0, 'Victor', '1 pizza', { on: 5, now: ['5@order'], wait: '@order' }) + part(label(1090, 128, 'Time solved it'), { on: 6, now: ['6@passed'], wait: '@passed' });
    return { s: s };
  };

  // step 3: the wrong number
  S[3] = function () {
    var s = '', X = 492, w = 288, p = at(Z, 26, -14), num = function (y, a, hot, c) { var x = X + w - 26, tx = function (q, f) { return '<tspan' + (f ? ' fill="' + f + '"' : '') + '>' + q + '</tspan>'; }; return '<text x="' + x + '" y="' + y + '" text-anchor="end" style="' + t.bold + '">555 01' + tx(hot, c) + '</text>'; };
    s += t.home({ on: 0 }) + t.victor({ on: 0, now: ['2@victor', '5@he'] }) + tag('Victor', 190, { on: 0 });
    s += t.salon({ on: 1, off: '6@next', wait: 0 }) + k.solid(draw('Stylist', p[0], p[1], Z.f, { flip: 1, pose: 'phone' }), { on: 1, off: '6@next', now: ['1@salon', '3@salon'], wait: '@hair' }, k.halo(p[0], p[1], 38, 17)) + tag('Hair salon', 1090, { on: 1, off: '6@next', now: ['1@salon'], wait: '@hair' });
    s += t.line('ok', { on: 1, off: '6@next', wait: '@answers' });
    s += t.paper(X, 474, w, 164, 'The number', RED, { on: 2, wait: '@typed' }) + part(text(X + 24, 568, 'Typed') + num(568, '', '24', RED), KP({ on: 2, off: '5@correct', wait: '@typed' })) + part(text(X + 24, 568, 'Typed') + num(568, '', '42', GREEN), KP({ on: 5, wait: '@correct' }));
    s += part(text(X + 24, 614, 'Flyer') + num(614, '', '42', GREEN), KP({ on: 2, wait: '@wrong' }));
    s += part(label(t.mid, 270, 'Ten times'), { on: 3, off: 5, now: ['3@ten'], wait: '@ten' });
    s += part(label(1070, 128, 'Time does not help'), { on: 4, now: ['4@help'], off: '6@next', wait: '@time' });
    s += t.shop({ on: 6, wait: '@next' }) + t.clerk({ on: 6, now: ['6@shop'], wait: '@next' }) + t.counter({ on: 6, wait: '@next' }) + tag('Pizza shop', 1090, { on: 6, now: ['6@shop'], wait: '@pizza' }) + t.line('ok', { on: 6, wait: '@gets' });
    return { s: s };
  };

  // step 4: the table of the errors
  S[4] = function () {
    var s = '', X = 96, W = 1088, y = [264, 0, 421, 499], c = [120, 372, 806], ic = { busy: function (x, yy) { return draw('Cook', x, yy + 34, .84, Object.assign({}, t.CLERK, { flip: 1, pose: 'phone' })); }, wrong: function (x, yy) { return draw('Stylist', x, yy + 34, .84, { flip: 1, pose: 'phone' }); } };
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="444" rx="12"/><path class="rule" d="M' + X + ',168 H' + (X + W) + '"/>', KP({ on: 0 }));
    s += part(text(c[0], 149, 'On the telephone', B), KP({ on: 1, wait: '@kinds' })) + part(text(c[1], 149, 'Status', B), KP({ on: 2, wait: '@status' })) + part(text(c[2], 149, 'Who must act?', B), KP({ on: 7, wait: '@question' }));
    var row = function (i, st, say, on, w) { return part('<rect class="hl" x="' + (c[1] - 16) + '" y="' + (y[i] - 38) + '" width="400" height="76" rx="10"/>' + text(c[1], y[i] + 8, st, { s: 'font-size:30px;font-weight:650' }) + text(c[1] + 78, y[i] + 8, say), KP({ on: on, now: [on + w], wait: w })); };
    s += part('<path class="rule" d="M' + X + ',362 H' + (X + W) + '"/>', KP({ on: 0 }));
    s += part(ic.busy(150, 256) + text(196, 264, 'Busy line'), KP({ on: 1, now: [], wait: '@same' })) + part(ic.wrong(150, 446) + text(196, 454, 'Wrong'), KP({ on: 1, wait: '@errors' })) + part(text(196, 484, 'number'), KP({ on: 1, wait: '@errors' }));
    s += part(label(c[1] + 190, 264, 'three digits: what happened'), { on: 2, off: 3, now: ['2@digits'], wait: '@number' });
    s += row(0, '529', 'The server is too busy', 3, '@529');
    s += row(2, '400', 'The request is wrong', 5, '@400') + row(3, '404', 'No such model name', 5, '@404');
    s += t.card(c[2], 217, 344, ['Nobody: time helps', 'Wait, then try again'], { on: 4, now: ['4@waits'], wait: '@waits' }, GREEN) + t.card(c[2], 413, 344, ['You', 'Correct the request first'], { on: 6, now: ['6@correct'], wait: '@you' }, RED);
    s += part(label(640, 602, 'One question for each error'), { on: 7, now: ['7@who'], wait: '@each' });
    return { s: s };
  };

  // step 5: two times 429
  S[5] = function () {
    var s = '', X = [96, 664], w = 520, st = function (i, o) { return t.row(X[i], 214, w, 'Status', '429', o); };
    var head = function (i, o) { return t.paper(X[i], 112, w, 240, 'Reply of the server', i ? RED : '#6B87B5', o); };
    s += head(0, { on: 0 }) + st(0, { on: 1, now: ['1@429', '5@status'], wait: '@429' }) + t.row(X[0], 266, w, 'Error', 'too many requests', { on: 1, now: ['1@many'], wait: '@many' }) + t.row(X[0], 318, w, 'Wait', '2 seconds', { on: 2, now: ['2@seconds', '5@details'], wait: '@passes' });
    s += t.card(X[0], 392, w, ['It passes', 'The app waits and tries again'], { on: 2, now: ['2@tries'], wait: '@tries' }, GREEN);
    s += head(1, { on: 3, wait: '@claude' }) + st(1, { on: 3, now: ['3@429', '5@status'], wait: '@429' }) + t.row(X[1], 266, w, 'Error', 'too many requests', { on: 3, wait: '@429' }) + t.row(X[1], 318, w, 'Code', 'enforced_spend_limit_reached', { on: 3, now: ['3@limit', '5@details', '6@enforced'], wait: '@limit' });
    s += t.card(X[1], 392, w, ['It does not pass', 'A person must act'], { on: 4, now: ['4@person'], wait: '@help' }, RED);
    s += part(label(640, 566, 'The same status, other details'), { on: 5, now: ['5@read'], wait: '@details' });
    return { s: s };
  };

  // step 6: when to call again
  S[6] = function () {
    var s = '', X0 = 470, X1 = 1130, Y1 = 212, Y2 = 420;
    var tel = function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + (c === 'ok' ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (c === 'ok' ? GREEN : RED) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'); };
    var axis = function (y, o) { return part(arrow('M' + X0 + ',' + y + ' H' + (X1 + 28), [X1 + 40, y], '#8793AC'), Object.assign({}, o, { cls: 'draw keep' })); };
    var v = [180, 470], cl = [180, 262];
    s += part(k.halo(v[0], v[1], 40, 19) + draw('Figure', v[0], v[1], 1.3, Object.assign({ pose: 'phone' }, k.CAST.Victor)), KP({ on: 0, now: ['3@victor', '4@he'] })) + part(label(v[0], v[1] + 42, 'Victor'), { on: 0 });
    s += part(text(X0, 118, 'Time of the calls', B), KP({ on: 1, off: 6, wait: '@moment' })) + axis(Y1, { on: 1, off: 6, wait: '@moment' }) + part(tel(X0 + 20, Y1, 'x'), KP({ on: 1, off: 6, wait: '@second' })) + part(label(X0 + 330, Y1 - 44, 'When?'), { on: 1, off: 2, now: ['1@when'], wait: '@when' });
    s += part(k.halo(cl[0], cl[1], 40, 19) + draw('Cook', cl[0], cl[1], 1.3, Object.assign({ pose: 'phone' }, t.CLERK)), KP({ on: 2, now: ['2@shop'], wait: '@shop' }));
    s += part(label(0, 284, 'Call back in ten minutes', null, { left: X0 }), { on: 2, off: 6, now: ['2@call'], wait: '@call' });
    s += part('<path d="M' + (X0 + 42) + ',' + (Y1 - 26) + ' V' + (Y1 - 40) + ' H' + (X0 + 398) + ' V' + (Y1 - 26) + '" fill="none" stroke="' + NAVY + '" stroke-width="1.8"/>', KP({ on: 3, off: 6, wait: '@waits' })) + part(text(X0 + 220, Y1 - 52, '10 minutes', { a: 'middle' }), KP({ on: 3, off: 6, wait: '@ten' })) + part(tel(X0 + 420, Y1, 'ok'), KP({ on: 3, off: 6, wait: '@minutes' }));
    s += axis(Y2, { on: 4, off: 6, wait: '@sometimes' }) + part(tel(X0 + 20, Y2, 'x'), KP({ on: 4, off: 6, wait: '@busy' })) + part(label(0, Y2 + 72, 'Only the busy tone', null, { left: X0 }), { on: 4, off: 6, now: ['4@tone'], wait: '@tone' });
    [[90, '@little', 'x'], [230, '@each', 'x'], [510, '@longer', 'ok']].forEach(function (q, j) { var a = X0 + [20, 90, 230][j] + 22, b = X0 + q[0] - 22; s += part(tel(X0 + q[0], Y2, q[2]) + '<path d="M' + a + ',' + (Y2 - 26) + ' V' + (Y2 - 38) + ' H' + b + ' V' + (Y2 - 26) + '" fill="none" stroke="' + NAVY + '" stroke-width="1.8"/>', KP({ on: 5, off: 6, wait: q[1] })); });
    s += part(text(X0 + 370, Y2 - 50, 'each wait is longer', { a: 'middle' }), KP({ on: 5, off: 6, wait: '@longer' }));
    // many people: 9 houses, all calls at one moment, then spread
    s += part(text(X0, 130, 'All at the same moment', B), KP({ on: 6, wait: '@same' })) + axis(Y1 + 60, { on: 6, wait: '@same' });
    s += [0, 1, 2, 3, 4, 5].map(function (j) { return part(draw('HomeHouse', X0 + 60 + j * 112, 214, .42), KP({ on: 6, wait: L(6, '@all') + j * 90 })); }).join('');
    s += [0, 1, 2, 3, 4, 5].map(function (j) { return part(tel(X0 + 270 + j * 24, Y1 + 60, 'x'), KP({ on: 6, wait: L(6, '@moment') + j * 60 })); }).join('');
    s += part(label(0, 332, 'The line is busy again', null, { left: X0 }), { on: 6, now: ['6@busy'], wait: '@busy' });
    s += part(text(X0, 404, 'Each at a different moment', B), KP({ on: 7, wait: '@different' })) + axis(Y2 + 40, { on: 7, wait: '@different' }) + [30, 150, 245, 390, 480, 610].map(function (x, j) { return part(tel(X0 + x, Y2 + 40, 'ok'), KP({ on: 7, wait: L(7, '@different') + 200 + j * 90 })); }).join('');
    return { s: s, dy: 40 };
  };

  // step 7: the header and the random wait
  S[7] = function () {
    var s = '', X = 96, Y = 640, U = 118, x0 = Y + 24, y = [230, 320, 410], real = [1.0, .8, 1.5], max = [1, 2, 4], W = ['@one', '@two', '@four'];
    s += t.paper(X, 112, 480, 262, 'Reply of the server', '#6B87B5', { on: 0 }) + t.row(X, 214, 480, 'Status', '429', { on: 1, wait: '@server' }) + t.row(X, 268, 480, 'retry-after', '2', { on: 1, now: ['1@header', '2@retry'], wait: '@header' });
    s += t.note(X + 24, 344, 'a header: one extra line', { on: 1, wait: '@extra' });
    s += [0, 1, 2].map(function (i) { return part('<rect x="' + (X + i * 164) + '" y="418" width="152" height="50" rx="8" fill="#DCE5F4" stroke="#8DA3C4" stroke-width="1.5"/>' + text(X + i * 164 + 76, 451, '2.0 s', { a: 'middle', s: t.bold }), KP({ on: 3, wait: L(3, '@waited') + i * 260 })); }).join('') + t.note(X, 504, 'Real run: three waits, with a fake server', { on: 3, wait: '@test' });
    s += t.paper(Y, 112, 544, 358, 'Without the header', '#84749B', { on: 4, wait: '@without' });
    s += [0, 1, 2].map(function (i) { return part('<rect x="' + x0 + '" y="' + (y[i] - 12) + '" width="' + max[i] * U + '" height="36" rx="6" fill="#EEF0F4" stroke="#B9C1D0" stroke-width="1.4"/>', KP({ on: 4, wait: W[i] })) + part(text(x0, y[i] - 20, 'up to ' + max[i] + ' s'), KP({ on: 4, wait: W[i] }));  }).join('');
    s += [0, 1, 2].map(function (i) { return part('<rect x="' + x0 + '" y="' + (y[i] - 12) + '" width="' + real[i] * U + '" height="36" rx="6" fill="#8DA3C4" stroke="#5B7195" stroke-width="1.4"/>', KP({ on: 5, wait: L(5, '@random') + i * 200 })) + part(text(Y + 520, y[i] - 20, 'waited ' + real[i].toFixed(1) + ' s', { a: 'end', s: t.bold }), KP({ on: 5, wait: L(5, '@random') + i * 200 })); }).join('');
    s += t.note(Y, 504, 'Real run: the server did not answer', { on: 5, wait: '@random' });
    s += part(label(0, 572, 'Library of Claude or OpenAI', null, { left: X, icon: 'code' }), { on: 6, now: ['6@libraries'], wait: '@libraries' }) + [0, 1, 2].map(function (i) { return part(t.sq(560 + i * 52, 572, i ? 'n' : ''), KP({ on: 6, wait: i ? L(6, '@two') + i * 200 : L(6, '@already') })); }).join('') + part(text(730, 580, '1 try + 2 more'), KP({ on: 6, wait: '@two' }));
    return { s: s };
  };

  // step 8: the bucket
  S[8] = function () {
    var s = '', bx = 256, by = 330, i, j, slot = function (i) { return [bx - 70 + (i % 2) * 74 + (i === 4 ? 37 : 0), by + 62 - Math.floor(i / 2) * 52]; }, X = 520;
    s += t.card(X, 118, 470, ['429', 'Too much in one moment'], { on: 0, off: 4, now: ['1@429'] }, RED);
    s += part('<path d="M' + (bx - 112) + ',' + (by - 92) + ' L' + (bx - 92) + ',' + (by + 104) + ' q2,14 16,14 H' + (bx + 76) + ' q14,0 16,-14 L' + (bx + 112) + ',' + (by - 92) + '" fill="#EEF2F8" stroke="#6E86AB" stroke-width="2.4" stroke-linejoin="round"/><path d="M' + (bx - 118) + ',' + (by - 92) + ' H' + (bx + 118) + '" stroke="#6E86AB" stroke-width="5" stroke-linecap="round"/>', KP({ on: 0 }));
    s += [0, 1, 2, 3, 4].map(function (i) { var q = slot(i); return part('<rect x="' + q[0] + '" y="' + (q[1] - 20) + '" width="64" height="42" rx="8" fill="#fff" stroke="#B9C1D0" stroke-width="1.8" stroke-dasharray="6 5"/>', KP({ on: 2, wait: L(2, '@permits') + i * 110 })) + [[2, '4@thirty', '@permits'], [5, 99, '@thirty']].map(function (d) { return part('<rect x="' + q[0] + '" y="' + (q[1] - 20) + '" width="64" height="42" rx="8" fill="#8DA3C4" stroke="#5B7195" stroke-width="1.8"/><path d="M' + (q[0] + 16) + ',' + (q[1] + 1) + ' h32" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', KP({ on: d[0], off: d[1], wait: L(d[0], d[2]) + i * 110 })); }).join(''); }).join('');
    s += part(label(bx, 500, 'Five permits'), { on: 3, now: ['3@five'], wait: '@five' }) + part(label(bx, 556, 'One new permit each second'), { on: 3, now: ['3@one'], wait: '@one' }) + t.note(bx, 612, 'Simulation, example numbers', { on: 3, wait: '@example' }, 'middle');
    var grid = function (y, ok, on, w, dt) { return Array.from({ length: 30 }, function (_, i) { return part(t.sq(X + (i % 15) * 43, y + Math.floor(i / 15) * 43, i < ok ? 'v' : 'x', 35), KP({ on: on, wait: L(on, w) + i * dt })); }).join(''); };
    s += part(text(X, 160, '30 requests in 2 seconds', B), KP({ on: 4, wait: '@thirty' })) + grid(196, 6, 4, '@thirty', 40) + part(label(0, 296, '6 get through', null, { left: X }), { on: 4, now: ['4@six'], wait: '@six' });
    s += part(text(X, 382, '30 requests in 1 minute', B), KP({ on: 5, wait: '@thirty' })) + grid(418, 30, 5, '@thirty', 60) + part(label(0, 518, '30 get through', null, { left: X }), { on: 5, now: ['5@all'], wait: '@all' });
    s += part(label(0, 590, 'A steady speed', null, { left: X }), { on: 6, now: ['6@steady'], wait: '@steady' });
    return { s: s };
  };
})();

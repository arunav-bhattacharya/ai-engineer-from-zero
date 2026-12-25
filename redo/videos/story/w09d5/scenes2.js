/* Steps 9 to 16: the changed code, the last colour, the wait for the yes, half a payment, the key, the tries, the choice, try it. */
(function () {
  var S = KIT.S, k = KIT, t = k.r9, P = PRO, K = P.K, draw = k.draw, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, L = t.L, ln = t.ln, ROSA = k.CAST.Rosa, R = t.R;

  // step 9: a new first row, a new first step
  S[9] = function () {
    var s = '', X = 85, w = 440, y = [210, 256, 302, 348], A = 590, C = 912, W = 278, yy = [212, 258, 304];
    s += t.pat(X, 118, w, 262, 'Pattern', { on: 0, now: ['1@way'], off: '2@new' }) + [1, 2, 3, 4].map(function (n, i) { return t.prow(X, y[i], w, n, { on: 0, off: '2@new' }); }).join('') + [0, 1, 2].map(function (i) { return t.ptick(X, y[i], w, { on: 0, off: '2@new' }); }).join('');
    s += t.pat(X, 118, w, 262, 'New pattern', { on: 2, now: ['2@pattern'], wait: L(2, '@new') + 420 }) + t.prow(X, y[0], w, ['', 'olive', 'Olive'], { on: 2, now: ['2@more'], wait: L(2, '@new') + 520 }, 'New') + [1, 2, 3].map(function (n, i) { return t.prow(X, y[i + 1], w, n, { on: 2, wait: L(2, '@new') + 520 }); }).join('') + [0, 1, 2].map(function (i) { return t.ptick(X, y[i], w, { on: 2, wait: L(2, '@new') + 520 }); }).join('');
    s += part('<rect x="' + (X + w - 66) + '" y="185" width="52" height="142" rx="9" fill="none" stroke="' + RED + '" stroke-width="3"/>', KP({ on: 3, wait: '@ticks' })) + part(label(0, 420, 'Ticks at the wrong rows', null, { left: X }), { on: 3, now: ['3@wrong'], wait: '@wrong' });
    var rows = function (x, l, o) { return part(l.map(function (q, i) { return text(x + 24, yy[i] + 8, (i + 1) + '  ' + q); }).join(''), KP(o)); };
    s += t.paper(A, 118, W, 222, 'Code', '#8DA3C4', { on: 0, now: ['4@code', '1@code'] }) + t.paper(C, 118, W, 222, 'History', '#5E9698', { on: 0, now: ['5@history'] });
    s += rows(A, ['Ask the model', 'Find the bill', 'Ask the model'], { on: 0, off: '4@new' }) + rows(C, ['Ask the model', 'Find the bill', 'Ask the model'], { on: 0 });
    s += part('<rect class="hl" x="' + (A + 12) + '" y="191" width="' + (W - 24) + '" height="42" rx="8"/>', KP({ on: 4, now: ['4@first'], wait: '@first' })) + rows(A, ['List all bills', 'Ask the model', 'Find the bill'], { on: 4, wait: L(4, '@new') + 450 });
    s += part(k.cross(890, yy[0]), KP({ on: 5, wait: '@compared' })) + t.card(A, 368, 600, ['Nondeterminism error', 'The code and the history do not fit'], { on: 5, now: ['5@error'], wait: '@stopped' }, RED);
    s += t.card(A, 486, 600, ['Old code: the run continues', 'One payment of $96.50'], { on: 6, now: ['6@continued'], wait: '@old' }, GREEN) + t.note(A, 610, 'Real runs on our computer, example money', { on: 4, wait: '@mistake' });
    s += part(label(0, 500, 'Clock', null, { left: X }), { on: 7, now: ['7@clock'], wait: '@clock' }) + part(label(0, 500, 'Random numbers', null, { left: X + 112 }), { on: 7, now: ['7@random'], wait: '@random' }) + t.txt(X, 562, 'Take both from Temporal', { on: 7, wait: '@take' });
    return { s: s };
  };

  // step 10: the last colour
  S[10] = function () {
    var s = '', X = 760, w = 424, g = at(R, -22, -34), m;
    s += t.room(R, { on: 0 }) + t.basket({ on: 0 }) + t.chair({ on: 4, wait: L(4, '@puts') - 500 }) + t.knits(t.SIS, { on: 0, off: '4@puts', now: ['3@needles'] });
    s += k.solid(draw('ClothBag', g[0], g[1], 1.7, { full: 1 }), { on: 4, off: '6@opens', now: ['4@bag', '6@opens'], wait: '@bag' }, k.halo(g[0], g[1], 52, 26)) + t.knits(t.SIS, { on: 6, now: ['6@edge'], wait: '@knits' });
    s += k.solid(draw('Figure', 622, 604, 1.5, Object.assign({}, t.SIS, { pose: 'walk' })), { on: 4, off: 5, now: ['4@goes'], wait: '@goes' }, k.halo(622, 604, 44, 20)) + part(label(0, 606, 'Goes home', null, { right: 566 }), { on: 4, off: 5, now: ['4@home'], wait: '@goes' });
    s += t.win(X, 118, w, 306, 'Customer', 'chat', { on: 1, now: ['1@customer'], wait: '@customer' });
    s += part('<rect x="' + (X + w - 206) + '" y="184" width="190" height="124" rx="14" fill="#DCE5F4"/><rect x="' + (X + w - 196) + '" y="194" width="170" height="68" rx="8" fill="#F7F4EE"/>' + draw('YarnBall', X + w - 152, 256, 1, { r: 24, c: 'blue' }) + draw('YarnBall', X + w - 70, 256, 1, { r: 24, c: 'brick' }) + text(X + w - 111, 294, 'Which one?', { a: 'middle' }), KP({ on: 2, wait: '@photo' }));
    s += part(label(0, 354, 'No answer yet', null, { left: X + 20 }), { on: 3, off: '5@writes', now: ['3@answer'], wait: '@answer' }) + part(label(0, 606, 'Two days later', null, { left: 100 }), { on: 5, now: ['5@two'], wait: '@two' });
    m = k.msg(X + 20, 338, ['The blue one, please.']); s += part('<rect class="hl" x="' + (m.x - 6) + '" y="332" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP({ on: 5, now: ['5@blue'], wait: L(5, '@writes') + 450 }));
    s += part('<rect class="hl" x="' + (X + 22) + '" y="466" width="386" height="146" rx="12"/>' + [0, 1, 2].map(function (i) { return t.stripe(X + 212, 506, i, ['brick', 'plum', 'teal'][i], 0, 1, { w: 336, h: 32 }); }).join(''), KP({ on: 1, now: ['1@edge'], wait: '@edge' }));
    s += part('<rect x="' + (X + 44) + '" y="474" width="336" height="30" rx="4" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(X + 212, 497, 'Edge', { a: 'middle' }), KP({ on: 1, off: '6@knits', wait: '@edge' })) + part(t.stripe(X + 212, 506, -1, 'blue', 0, 1, { w: 336, h: 32 }), KP({ on: 6, wait: L(6, '@knits') + 450 }));
    return { s: s };
  };

  // step 11: the run waits, not the worker
  S[11] = function () {
    var s = '', X = 236, Z = 620, W = 990;
    s += t.man(ROSA, 142, 330, 1.35, { on: 0, now: ['1@rosa', '3@rosa'] }, { pose: 'phone' }) + part(label(142, 372, 'Rosa'), { on: 0, now: ['1@rosa'] });
    s += t.win(X, 118, 300, 274, 'Bill app', 'chat', { on: 0 }) + part(k.ask(X + 20, 190, 260, 'Pay $96.50?'), KP({ on: 0 })) + part( '<rect class="btn" x="' + (X + 158) + '" y="248" width="106" height="40" rx="8"/>' + text(X + 211, 276.2, 'Yes', { a: 'middle' }), KP({ on: 0, off: '4@yes' })) + part('<rect x="' + (X + 158) + '" y="248" width="106" height="40" rx="8" fill="' + NAVY + '"/>' + text(X + 211, 276.2, 'Yes', { a: 'middle', s: 'fill:#fff' }), KP({ on: 4, wait: L(4, '@yes') + 60 }));
    s += part(label(0, 346, 'Now', null, { left: X + 24 }), { on: 3, now: ['3@now'], wait: '@now' }) + part(label(0, 346, 'Evening', null, { left: X + 116 }), { on: 3, now: ['3@evening'], wait: '@evening' });
    s += t.win(Z, 118, 280, 274, 'Temporal server', 'serve', { on: 0, now: ['2@server'] }) + t.row(Z, 216, 280, 'Run', 'waits', { on: 1, off: '6@continues', now: ['1@waits'], wait: '@waits' }) + t.row(Z, 264, 280, 'Deadline', '24 hours', { on: 2, now: ['2@deadline', '7@hours'], wait: '@deadline' }) + t.row(Z, 312, 280, 'Request', '77b5...', { on: 2, now: ['4@number', '6@number'], wait: L(2, '@deadline') + 300 }) + t.row(Z, 216, 280, 'Run', 'goes on', { on: 6, now: ['6@run'], wait: L(6, '@continues') + 450 });
    s += t.win(W, 118, 200, 160, 'Worker', 'code', { on: 1, now: ['5@worker', '6@worker'], wait: 0 }) + part(text(W + 100, 226, 'Off', { a: 'middle', s: B.s }), KP({ on: 2, off: '5@worker', wait: '@worker' })) + part(text(W + 100, 226, 'Checks', { a: 'middle', s: B.s }), KP({ on: 5, off: '6@worker', wait: L(5, '@worker') + 450 })) + part(text(W + 100, 226, 'Pays', { a: 'middle', s: B.s + ';fill:' + GREEN }), KP({ on: 6, wait: L(6, '@worker') + 450 })) + t.ar('M908,226 H970', [982, 226], { on: 6, wait: '@continues' });
    s += t.ar('M544,268 H600', [612, 268], { on: 4, wait: '@goes' });
    s += t.card(X, 432, 340, ['Yes, with an old number'], { on: 5, now: ['5@old'], wait: '@old' }, RED) + t.ar('M584,462 H644', [656, 462], { on: 5, wait: L(5, '@number') + 200 }, RED) + t.card(664, 432, 526, ['Refused, not in the history'], { on: 5, now: ['5@history'], wait: L(5, '@number') + 500 }, RED);
    s += t.card(X, 510, 340, ['Yes, with number 77b5...'], { on: 6, now: ['6@right'], wait: '@right' }, GREEN) + t.ar('M584,540 H644', [656, 540], { on: 6, wait: '@continues' }, GREEN) + t.card(664, 510, 526, ['Approved, the payment runs'], { on: 6, now: ['6@pays'], wait: '@pays' }, GREEN);
    s += t.note(X, 610, 'Real answers from our computer', { on: 5, wait: '@history' }) + part(label(0, 606, 'No answer: no payment', null, { left: 664 }), { on: 7, now: ['7@no'], wait: '@no' });
    return { s: s };
  };

  // step 12: half a payment
  S[12] = function () {
    var s = '', cx = 280, cy = 262, o = { w: 336, h: 32 }, X = 580, W = 610, y = 184;
    s += part(t.knit(cx, cy, 63, 4, 336, 32) + t.loops(cx, cy, 0, .5, 'blue', o) + t.needle(cx - 190, cy - 10, cx + 12, cy - 14), KP({ on: 0 })) + part('<rect class="hl" x="' + (cx - 4) + '" y="' + (cy - 64) + '" width="184" height="70" rx="9"/>' + t.stripe(cx, cy, -1, 'plum', .5, 1, o) + t.loops(cx, cy - 32, .5, 1, 'plum', o) + t.needle(cx + 196, cy - 42, cx - 14, cy - 46), KP({ on: 0, off: '2@take', now: ['2@half'] })) + part(t.loops(cx, cy, .5, 1, 'blue', o) + t.needle(cx + 196, cy - 10, cx - 14, cy - 14), KP({ on: 2, wait: L(2, '@take') + 450 }));
    s += part(label(0, 138, 'Half a row', null, { left: 112 }), { on: 1, now: ['1@row', '2@half'], wait: '@row' }) + t.txt(112, 442, 'Taken out: nothing is left', { on: 2, wait: '@out' });
    s += part(label(0, 138, 'Half a payment', null, { left: X }), { on: 1, now: ['1@payment'], wait: '@payment' });
    s += t.card(X, y, 214, ['Money goes out'], { on: 3, now: ['3@money'], wait: '@money' }) + part(ln('M' + (X + 222) + ',' + (y + 30) + ' H' + (X + 262), RED, 2.6) + k.cross(X + 286, y + 30) + text(X + 286, y + 78, 'Crash', { a: 'middle', s: B.s }), KP({ on: 3, wait: L(3, '@out') + 300 })) + part(ln('M' + (X + 310) + ',' + (y + 30) + ' h10 m8,0 h10 m8,0 h8', '#B9C1D0', 2.4) + '<rect x="' + (X + 372) + '" y="' + y + '" width="238" height="60" rx="10" fill="none" stroke="#8793AC" stroke-width="1.8" stroke-dasharray="7 6"/>' + text(X + 491, y + 38, 'Result not saved', { a: 'middle' }), KP({ on: 3, wait: '@history' }));
    s += t.paper(X, 296, W, 186, 'History on the server', '#5E9698', { on: 4, now: ['4@server'], wait: '@server' }) + t.row(X, 398, W, 'Find the bill', 'finished', { on: 4, now: ['6@finished'], wait: L(4, '@server') + 300 }) + t.row(X, 448, W, 'Pay $96.50', 'open', { on: 4, now: ['4@open', '6@open'], wait: '@open' });
    s += part(label(0, 526, 'The payment runs again', null, { left: X }), { on: 5, now: ['5@again'], wait: '@gives' }) + t.txt(X + 310, 534, 'after 30 seconds in our test', { on: 5, wait: '@again' });
    s += part(label(0, 596, 'Finished steps: safe', null, { left: X }), { on: 6, now: ['6@finished'], wait: '@finished' }) + part(label(0, 596, 'Open step: not safe', null, { left: X + 270 }), { on: 6, now: ['6@open'], wait: '@open' });
    s += t.pic('KnitChair', 226, 604, 1.7, { on: 0, cls: 'keep' }, { who: t.SIS, tone: 'brick' }, 0);
    return { s: s };
  };

  // step 13: one key for one payment
  S[13] = function () {
    var s = '', F = [['User', 'u-100', 85, 122, '@user'], ['Bill', 'BILL-1001', 223, 162, '@bill'], ['Amount', '$96.50', 401, 130, '@amount'], ['Day', 'due date', 547, 142, '@day']], X = 800;
    s += t.paper(X, 118, 390, 136, 'Key', '#A394B8', { on: 0, now: ['1@key', '3@key'] }) + part('<text class="mono" x="' + (X + 26) + '" y="222">c40588b7ae95...</text>', KP({ on: 2, wait: L(2, '@day') + 500 }));
    s += t.card(85, 132, 604, ['Open step: pay $96.50', 'Is it safe to run it again?'], { on: 0, off: '2@our', now: ['1@open'] }, RED);
    s += F.map(function (q) { return t.card(q[2], 132, q[3], [q[0], q[1]], { on: 2, now: ['2' + q[4]], wait: Math.max(L(2, q[4]), L(2, '@our') + 450) }, '#A394B8'); }).join('') + t.ar('M704,180 H778', [790, 180], { on: 2, wait: L(2, '@day') + 300 });
    [['Without a key', 304, 5, RED], ['With the key', 460, 6, GREEN]].forEach(function (q, i) {
      var y = q[1], a = q[2];
      s += part('<rect class="sheet" x="85" y="' + y + '" width="1105" height="132" rx="12"/>' + text(109, y + 74, q[0], B), KP({ on: 4, wait: L(4, '@tested') + i * 200 }));
      s += t.card(280, y + 36, 206, ['Worker 1 pays'], { on: 4, now: [], wait: '@worker' }) + part(ln('M492,' + (y + 66) + ' h20', RED, 2.6) + k.cross(531, y + 66) + ln('M550,' + (y + 66) + ' h8 m7,0 h8 m7,0 h8', '#B9C1D0', 2.4), KP({ on: 4, wait: '@crashed' }));
      s += t.card(600, y + 36, 292, [i ? 'Worker 2 finds the first' : 'Worker 2 pays again'], { on: a, now: [i ? '6@found' : '5@second'], wait: i ? '@found' : '@paid' }, q[3]) + t.ar('M900,' + (y + 66) + ' H962', [974, y + 66], { on: a, wait: i ? '@sent' : '@second' }) + part(text(996, y + 74, i ? '1 payment' : '2 payments', { s: B.s + ';fill:' + (i ? '#456F50' : '#8E4636') }), KP({ on: a, wait: i ? '@result' : '@time' }));
    });
    s += t.note(85, 626, 'Real runs on our computer, example money', { on: 4, wait: '@tested' }) + part(label(0, 622, 'Two runs, one payment', null, { right: 1190 }), { on: 7, now: ['7@one'], wait: '@money' });
    return { s: s };
  };

  // step 14: seven tries on one line of time; 90 seconds are 960 units
  S[14] = function () {
    var s = '', X = 150, z = 10.6, y = 330, T = [0, 2, 6, 14, 30, 60, 90], gap = [['2', 1], ['4', 2], ['8', 3], ['16', 4], ['30 seconds', 5], ['30 seconds', 6]], W = ['@two', '@four', '@eight', '@sixteen', '@thirty'];
    s += t.win(85, 118, 270, 110, 'Worker', 'code', { on: 0, now: ['1@worker'] }) + t.txt(220, 208, 'Works', { on: 1, wait: '@fine' }, 'middle') + t.win(470, 118, 300, 110, 'Model server', 'serve', { on: 0, now: ['1@model', '4@server'] }) + part(text(620, 208, 'Down', { a: 'middle', s: 'font-weight:650;fill:#8E4636' }), KP({ on: 1, off: '4@back', wait: '@down' })) + part(text(620, 208, 'Works again', { a: 'middle', s: 'font-weight:650;fill:#456F50' }), KP({ on: 4, wait: L(4, '@back') + 450 }));
    s += t.card(830, 118, 360, ['Temporal', 'Tries the step again'], { on: 2, now: ['2@again'], wait: '@temporal' });
    s += t.ar('M364,174 H450', [462, 174], { on: 1, wait: '@but' });
    s += part(ln('M' + X + ',' + y + ' H' + (X + 90 * z), '#8793AC', 2.2) + t.small(X, y + 94, 'Seconds'), KP({ on: 2, wait: '@fails' }));
    s += T.map(function (v, i) { var ok = i === 6, x = X + v * z; return part('<circle cx="' + x + '" cy="' + y + '" r="' + (i < 2 ? 9.5 : 13) + '" fill="' + (ok ? '#E6EFE6' : '#F4E2DD') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="2.6"/>', KP(ok ? { on: 4, wait: '@same' } : i === 0 ? { on: 2, wait: '@fails' } : { on: 3, wait: W[i - 1] })); }).join('');
    s += gap.map(function (g, i) { var a = X + T[i] * z, b = X + T[i + 1] * z, m = (a + b) / 2; return i === 0 ? '' : part('<path d="M' + (a + 3) + ',' + (y + 22) + ' v8 H' + (b - 3) + ' v-8" fill="none" stroke="#8793AC" stroke-width="1.6"/>' + text(m, y + 58, g[0], { a: 'middle', s: B.s }), KP(i === 5 ? { on: 4, wait: '@came' } : { on: 3, wait: W[i] })); }).join('') + part(text(X + z, y - 24, '2', { a: 'middle', s: B.s }), KP({ on: 3, wait: '@two' }));
    s += part(label(X + 90 * z, y - 50, 'Continues'), { on: 4, now: ['4@continued'], wait: '@continued' }) + t.note(1190, y + 94, 'Real run on our computer', { on: 3, wait: '@waits' }, 'end');
    s += t.card(85, 462, 480, ['Wrong request (404)', 'Stops at once, no new try'], { on: 5, now: ['5@wrong', '5@stops'], wait: '@wrong' }, RED);
    s += t.card(620, 462, 570, ['One layer tries again: Temporal', 'Library of the model: retries off'], { on: 6, now: ['6@switch'], wait: '@switch' }, GREEN) + t.txt(642, 606, 'Two layers with 3 tries each: 3 x 3 = 9 calls', { on: 7, wait: '@two' });
    return { s: s };
  };

  // step 15: what each job needs
  S[15] = function () {
    var s = '', X = 85, w = 1105, xs = [560, 780, 1040], y = [222, 288, 354], hd = ['Start again', 'Key', 'Saved history'];
    s += part('<rect class="sheet" x="' + X + '" y="118" width="' + w + '" height="284" rx="12"/>' + text(X + 26, 158, 'Your agent', B) + hd.map(function (h, i) { return text(xs[i], 158, h, { a: 'middle', s: B.s }); }).join('') + '<path class="rule" d="M' + X + ',182 H' + (X + w) + '"/>', KP({ on: 0 }));
    s += [['It only reads', 2, '@short', '@reads', [[0, '@start']]], ['It pays or writes', 3, '@pays', '@pays', [[1, '@key']]], ['It waits for a person', 4, '@waits', '@waits', [[1, '@needs'], [2, '@history']]]].map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y[i] - 28) + '" width="' + (w - 24) + '" height="56" rx="9"/>' + text(X + 26, y[i] + 8, q[0]), KP({ on: 1, now: [q[1] + q[3]], wait: L(1, '@each') + i * 250 })) + q[4].map(function (g) { return t.pick(xs[g[0]], y[i], { on: q[1], wait: g[1] }); }).join(''); }).join('');
    s += t.card(X, 442, 330, ['Temporal', 'Saves each result'], { on: 5, now: ['5@temporal'], wait: '@temporal' }) + t.card(X + 370, 442, 330, ['LangGraph', 'Saves the state'], { on: 5, now: ['5@langgraph'], wait: '@langgraph' });
    s += part(label(0, 584, 'After a crash, both run the open step again', null, { left: X }), { on: 6, now: ['6@open'], wait: '@each' }) + t.card(X + 740, 442, 365, ['Your part', 'Make the open step', 'safe to repeat'], { on: 7, now: ['7@safe'], wait: '@make' }, GREEN);
    return { s: s };
  };

  // step 16: try it
  S[16] = function () {
    var s = '', X = 85, w = 600, R1 = [['1', 'Write a list of the steps', 1, '@list'], ['2', 'Save each result outside', 2, '@save'], ['3', 'Stop the program, start it again', 3, '@stop'], ['4', 'Count model calls and payments', 4, '@count']];
    s += t.paper(X, 118, w, 330, 'Try it with your agent', '#5E9698', { on: 0 }) + R1.map(function (q, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (204 + i * 58) + '" width="' + (w - 24) + '" height="48" rx="8"/>' + text(X + 28, 236 + i * 58, q[0], { c: 'k' }) + text(X + 66, 236 + i * 58, q[1]), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += part(label(0, 506, 'Finished steps: one time', null, { left: X }), { on: 4, now: ['4@finished'], wait: '@finished' }) + part(label(0, 580, 'A crash repeats only the open step', null, { left: X }), { on: 6, now: ['6@crash'], wait: '@crash' });
    s += t.man(ROSA, 836, 420, 2.5, { on: 0, cls: 'keep' }, { pose: 'carry', mood: 'happy' }) + t.man(t.SIS, 1090, 420, 2.5, { on: 0, cls: 'keep' }, { pose: 'carry', flip: 1, mood: 'happy' }) + part(label(836, 470, 'Rosa'), { on: 0 }) + part(label(1090, 470, 'Her sister'), { on: 0 });
    s += t.pic('FoldedBlanket', 963, 600, 2.3, { on: 5, now: ['5@blanket'], wait: '@blanket' }, {}, 30);
    return { s: s };
  };
})();

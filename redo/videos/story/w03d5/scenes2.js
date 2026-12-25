/* Steps 9 to 17 */
(function () {
  var k = KIT, S = k.S, t = k.v5, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, A = t.A, Z = t.Z, at = t.at, tag = t.tag;
  // a pizza on the counter; i: its place
  var pie = function (i, o) { var p = at(Z, 30 - 4 + i * 28, -26, 35); return part(draw('PizzaPie', p[0], p[1], Z.f * 1.05), KP(o)); };
  var top = function (s, cx, o) { return part(label(cx, 122, s), o); }, topL = function (s, x, o) { return part(label(0, 122, s, null, { left: x }), o); };
  var gap = function (s, o) { return part(label(t.mid, 270, s), o); };
  var places = function (vn, cn) { return t.home({ on: 0 }) + t.shop({ on: 0 }) + t.victor({ on: 0, now: vn }) + t.clerk({ on: 0, now: cn }) + t.counter({ on: 0 }) + tag('Victor', 190, { on: 0 }) + tag('Pizza shop', 1090, { on: 0 }); };

  // step 9: the line drops after the order
  S[9] = function () {
    var s = places(['2@victor', '4@victor', '5@he'], ['2@shop', '3@shop']);
    s += t.line('ok', { on: 1, off: '3@drops', wait: '@starts' }) + gap('Order', { on: 2, off: '3@drops', now: ['2@order'], wait: '@order' });
    s += t.list({ on: 2, wait: '@writes' }) + t.order(0, '7:02 Victor', '1 pizza', { on: 2, now: ['2@writes', '4@order'], wait: '@writes' });
    s += t.line('cut', { on: 3, off: '5@calls', wait: '@drops' }) + gap('No reply', { on: 3, off: '5@calls', now: ['3@yes'], wait: '@before' });
    s += top('Did they write it?', 300, { on: 4, off: '5@orders', now: ['4@know'], wait: '@victor' });
    s += t.line('ok', { on: 5, wait: '@calls' }) + gap('Order', { on: 5, now: ['5@pizza'], wait: '@orders' }) + t.order(1, '7:04 Victor', '1 pizza', { on: 5, now: ['5@pizza', '6@list'], wait: '@pizza' });
    s += pie(0, { on: 6, wait: '@two#2' }) + pie(1, { on: 6, wait: L(6, '@two', 0) + 900 }) + top('Two pizzas', 1090, { on: 6, now: ['6@pizzas'], wait: '@pizzas' });
    return { s: s };
  };

  // step 10: his name
  S[10] = function () {
    var s = places(['1@victor', '2@he', '6@victor'], ['3@shop', '5@shop']);
    s += t.line('cut', { on: 0, off: '2@calls' }) + t.list({ on: 0, now: [] }) + t.order(0, '7:02 Victor', '1 pizza', { on: 0, now: ['3@name', '4@order'] });
    s += t.line('ok', { on: 2, wait: '@calls' }) + topL('I ordered a minute ago', 96, { on: 2, now: ['2@ordered'], wait: '@ordered' }) + topL('My name is Victor', 388, { on: 2, now: ['2@name'], wait: '@name' });
    s += top('No second order', 1080, { on: 4, off: '6@exactly', now: ['4@nobody'], wait: '@nobody' });
    s += part(label(0, 622, 'Not on the list? Write it now', null, { right: 1190 }), { on: 5, now: ['5@writes'], wait: '@not' });
    s += pie(.4, { on: 6, wait: '@exactly' }) + top('Exactly one pizza', 1080, { on: 6, now: ['6@exactly'], wait: '@exactly' });
    return { s: s };
  };

  // step 11: the number of the payment
  S[11] = function () {
    var s = '', XA = 96, XS = 824, W = 360, KEY = 'BILL-2040:day-28', c = 640;
    s += part(k.win(XA, 112, W, 330, 'Bill app', 'data'), KP({ on: 0 })) + t.row(XA, 212, W, 'Power bill', '$62.40', { on: 0, now: ['1@payment'] }) + t.bank(XS, 112, W, 330, { on: 1, wait: '@app' }) + part(label(c, 270, 'Did the money move?'), { on: 1, off: 2, now: ['1@money'], wait: '@money' });
    s += t.row(XA, 266, W, KEY, '', { on: 2, now: ['2@bill', '4@number', '6@number'], wait: '@number' }) + t.note(XA + 24, 306, 'the number: the bill and the day', { on: 2, wait: '@bill' });
    s += part(text(c, 146, 'Try 1, with the number', { a: 'middle' }), KP({ on: 3, wait: 0 })) + part(arrow('M468,166 H798', [810, 166], NAVY), { on: 3, cls: 'draw keep', wait: 0 });
    s += t.row(XS, 212, W, 'Moved', '$62.40', { on: 3, now: ['3@moves'], wait: '@moves' }) + t.row(XS, 266, W, KEY, '', { on: 3, now: ['3@number', '5@finds'], wait: '@saves' }) + t.row(XS, 320, W, 'Result', 'paid', { on: 3, now: ['3@result', '5@result'], wait: '@result' });
    s += part(arrow('M812,214 H666', null, RED, { dash: 1 }) + k.cross(648, 214), KP({ on: 4, wait: '@lost' })) + part(text(c - 24, 222, 'Lost', { a: 'end' }), KP({ on: 4, wait: '@lost' }));
    s += part(text(c, 292, 'Try 2, the same number', { a: 'middle' }), KP({ on: 4, wait: '@again' })) + part(arrow('M468,312 H798', [810, 312], NAVY), { on: 4, cls: 'draw keep', wait: '@again' });
    s += t.row(XS, 388, W, 'Second time', '$0', { on: 5, now: ['5@money'], wait: '@moves' }) + part(arrow('M812,378 H480', [468, 378], GREEN, { a: 180 }), { on: 5, cls: 'draw keep', wait: '@sends' }) + part(text(c, 408, 'The saved result', { a: 'middle' }), KP({ on: 5, wait: '@saved' })) + t.row(XA, 388, W, 'Paid', 'one time', { on: 5, now: ['5@result'], wait: '@result' });
    s += part(label(0, 502, 'Idempotency key', null, { left: XA }), { on: 6, now: ['6@idempotency'], wait: '@idempotency' }) + part(text(344, 510, 'the number that stays the same in each try'), KP({ on: 6, wait: '@key' }));
    s += part(label(0, 562, 'Idempotent', null, { left: XA }), { on: 7, now: ['7@idempotent'], wait: 0 }) + part(text(344, 570, 'two times has the same effect as one time'), KP({ on: 7, wait: '@two' }));
    return { s: s };
  };

  // step 12: three ways, from the real run
  S[12] = function () {
    var s = '', X = 96, W = 1088, c = [120, 392, 640, 888], y = [212, 296, 380], R = [['No key', 'none', 'none', 2, 2, '@without'], ['A new key each time', '2890cf29 …', 'b49e2ce4 …', 2, 3, '@new'], ['The same key', 'BILL-2040:day-28', 'BILL-2040:day-28', 1, 4, '@same']];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="312" rx="12"/><path class="rule" d="M' + X + ',166 H' + (X + W) + '"/>', KP({ on: 0 })) + part(['Way to try again', 'Try 1: reply too late', 'Try 2', 'Payments'].map(function (q, i) { return text(c[i], 147, q, B); }).join(''), KP({ on: 1, wait: 0 }));
    s += R.map(function (r, i) { var on = r[4], pay = ['', '']; return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y[i] - 36) + '" width="' + (W - 24) + '" height="72" rx="10"/>' + text(c[0], y[i] + 8, r[0]) + text(c[1], y[i] + 8, r[1]) + text(c[2], y[i] + 8, r[2]), KP({ on: on, now: [on + r[5]], wait: r[5] })) + Array.from({ length: r[3] }, function (_, j) { var x = c[3] + j * 128; return part('<rect x="' + x + '" y="' + (y[i] - 21) + '" width="116" height="42" rx="8" fill="' + (r[3] === 1 ? '#EAF1E8' : j ? '#F6E9E4' : '#fff') + '" stroke="' + (r[3] === 1 ? GREEN : j ? RED : '#8DA3C4') + '" stroke-width="1.8"/>' + text(x + 58, y[i] + 8.2, '$62.40', { a: 'middle', s: t.bold }), KP({ on: on, wait: L(on, i === 1 ? '@payments' : '@payment') + j * 250 })); }).join(''); }).join('');
    s += part(k.dev('bill', 200, 296, 1.1) + arrow('M276,280 H508', [520, 280], NAVY) + k.dev('bank', 600, 296, 1.1), KP({ on: 1, off: 2, wait: '@service' })) + part(arrow('M526,316 H408', null, RED, { dash: 1 }) + k.cross(392, 316), KP({ on: 1, off: 2, wait: '@late' })) + part(label(0, 296, 'The reply comes too late', null, { left: 700 }), { on: 1, off: 2, now: ['1@late'], wait: '@late' });
    s += t.note(X, 456, 'Real run on our computer, with an example bill', { on: 1, wait: '@built' });
    s += part(k.halo(150, 590, 36, 16) + draw('Cook', 150, 590, 1.05, Object.assign({}, t.CLERK, { pose: 'phone' })), KP({ on: 5, now: ['5@person'], wait: '@person' })) + t.card(206, 502, 380, ['The shop can guess', 'Two calls, one order'], { on: 5, now: ['5@guess'], wait: '@guess' });
    s += part(k.dev('bank', 712, 549, .95), KP({ on: 6, wait: '@server' })) + t.card(790, 502, 394, ['A server does not guess', 'One key, made one time'], { on: 6, now: ['6@key'], wait: '@guess' });
    return { s: s };
  };

  // step 13: the model call and the payment
  S[13] = function () {
    var s = '', X = 316, ans = function (y, a, l, o) { return t.card(X, y, 470, [a].concat(l), o); };
    s += k.brain(186, 236, 1, 'm13', { on: 0, now: ['1@model'] }) + ans(112, 'Answer 1', ['I was incorrectly billed twice for my', 'November credit card payment.'], { on: 1, wait: '@writes' });
    s += ans(258, 'Answer 2', ['My November card bill was incorrectly', 'charged twice, causing a billing error.'], { on: 2, now: ['3@words'], wait: '@repeat' }) + part(label(186, 398, 'Only tokens'), { on: 2, now: ['2@money'], wait: '@money' }) + t.note(X, 412, 'Real answers of a small model to one note', { on: 3, wait: '@second' });
    s += part(label(0, 132, 'Save this one', null, { left: 806 }), { on: 3, off: 4, now: ['3@save'], wait: '@save' });
    s += t.bank(850, 112, 334, 272, { on: 4, now: ['4@payment'], wait: '@payment' }) + part(k.dev('bank', 1017, 234, 1.1), KP({ on: 4, wait: '@payment' })) + part(label(1017, 330, 'Side effect: money moves'), { on: 4, now: ['4@side'], wait: '@side' });
    s += t.card(316, 500, 300, ['Step 1', 'Model call'], { on: 5, now: ['5@model', '6@model'], wait: '@model' }) + t.card(760, 500, 330, ['Step 2', 'Payment, with a key'], { on: 5, now: ['5@payment'], wait: '@payment' }, RED) + part(arrow('M630,547 H734', [746, 547], NAVY), { on: 5, cls: 'draw keep', wait: '@next' });
    s += part(arrow('M306,574 H266 Q250,574 250,558 V536 Q250,520 266,520 H292', [304, 520], NAVY), { on: 6, cls: 'draw keep', wait: '@second' }) + part(text(238, 554, 'try again', { a: 'end' }), KP({ on: 6, wait: '@try' }));
    return { s: s, go: { 1: function (mv) { if (mv) k.pulse('m13', mv, [L(1, '@writes')]); }, 2: function (mv) { if (mv) k.pulse('m13', mv, [L(2, '@repeat')]); } } };
  };

  // step 14: two people call again
  S[14] = function () {
    var s = '', V = [4, -34], F = [44, 16];
    s += t.home({ on: 0 }) + t.shop({ on: 0 }) + t.man(A, F[0], F[1], t.FRIEND, { on: 2, off: '3@phone', now: ['2@friend'], wait: '@friend' }, { flip: 1 }) + t.man(A, F[0], F[1], t.FRIEND, { on: 3, now: ['3@both', '5@friend'], wait: '@phone' }, { pose: 'phone' }) + t.victor({ on: 0, now: ['3@both', '4@victor'] }, {}, V) + t.clerk({ on: 0, now: ['4@shop', '5@shop'] }) + t.counter({ on: 0 });
    s += tag('Victor', 190, { on: 0 }) + tag('Pizza shop', 1090, { on: 0 }) + part(label(0, 622, 'Friend', null, { left: 144 }), { on: 2, now: ['2@friend'], wait: '@friend' });
    s += part(label(t.mid, 122, 'Who tries again?'), { on: 1, off: 4, now: ['1@who'], wait: '@who' });
    s += t.line('ok', { on: 2, off: '2@drops', wait: '@eats' }) + t.line('cut', { on: 2, off: '4@gives', wait: '@drops' }) + t.list({ on: 2, wait: '@order' }) + t.order(0, 'Victor', '1 pizza', { on: 2, now: ['4@order'], wait: '@order' });
    s += t.line('ok', { on: 4, wait: '@gives' }, 306) + topL('My name is Victor', 96, { on: 4, now: ['4@name'], wait: '@name' });
    s += t.line('ok', { on: 5, wait: '@gives' }, 344) + topL('Other name', 336, { on: 5, now: ['5@name'], wait: '@name' }) + t.order(1, 'Other name', '1 pizza', { on: 5, now: ['5@second'], wait: '@second' });
    s += pie(0, { on: 6, wait: '@two' }) + pie(1, { on: 6, wait: L(6, '@two') + 300 }) + top('Two pizzas', 1090, { on: 6, now: ['6@pizzas'], wait: '@pizzas' });
    return { s: s };
  };

  // step 15: three layers
  S[15] = function () {
    var s = '', X = 700, y0 = 176, Z3 = 42, g = 48, FR = [[176, 288, 340, 96, 'Library', '#DCE5F4', '#6B87B5'], [136, 206, 420, 200, 'Your own loop', '#E9EEE4', '#748D72'], [96, 124, 500, 304, 'Workflow engine', '#EEE8F2', '#84749B']];
    var fr = function (i, o, now) { var f = FR[i]; return part('<rect class="hl" x="' + (f[0] - 6) + '" y="' + (f[1] - 6) + '" width="' + (f[2] + 12) + '" height="' + (f[3] + 12) + '" rx="18"/><rect x="' + f[0] + '" y="' + f[1] + '" width="' + f[2] + '" height="' + f[3] + '" rx="14" fill="' + f[5] + '" stroke="' + f[6] + '" stroke-width="1.8"/>' + text(f[0] + 22, f[1] + (i ? 48 : 56), f[4], B), KP(Object.assign({}, o, { now: now }))); };
    var tr = function (i, q, o) { var f = FR[i]; return part(text(f[0] + f[2] - 22, f[1] + (i ? 48 : 56), q, { a: 'end' }), KP(o)); };
    s += fr(2, { on: 0 }, ['4@workflow']) + fr(1, { on: 0 }, ['3@loop']) + fr(0, { on: 0 }, ['2@library', '6@library', '7@layer']);
    s += tr(0, '3 tries', { on: 2, wait: '@three' }) + tr(1, '3 tries', { on: 3, off: '7@off', wait: '@three' }) + tr(2, '3 tries', { on: 4, off: '7@off', wait: '@three' }) + tr(1, 'off', { on: 7, wait: '@off' }) + tr(2, 'off', { on: 7, wait: '@off' });
    var sq = function (b, r, on, w) { return [0, 1, 2].map(function (j) { return part(t.sq(X + b * 168 + j * g, y0 + r * g, 'x'), KP({ on: on, wait: w + j * 90 })); }).join(''); };
    s += part(text(X, 134, 'Requests to the server', B), KP({ on: 2, wait: '@request' })) + sq(0, 0, 2, L(2, '@three')) + sq(0, 1, 3, L(3, '@three')) + sq(0, 2, 3, L(3, '@three') + 300) + [1, 2].map(function (b) { return [0, 1, 2].map(function (r) { return sq(b, r, 4, L(4, '@three') + (b - 1) * 900 + r * 250); }).join(''); }).join('');
    s += [['3', 2, '@three', 3], ['9', 3, '@nine', 4], ['27', 4, '@twenty', 99]].map(function (q) { return part(text(X, 356, q[0], { s: 'font-size:46px;font-weight:650' }), KP({ on: q[1], off: q[3], wait: q[2] })); }).join('');
    s += part(text(X + 74, 350, 'requests for one question'), KP({ on: 5, wait: '@question' })) + t.note(X, 398, 'Real run: 11.7 seconds, a busy fake server', { on: 5, wait: '@counted' });
    s += part(text(X, 474, 'Only the library', B), KP({ on: 6, wait: '@only' })) + [0, 1, 2].map(function (j) { return part(t.sq(X + j * g, 518, 'x'), KP({ on: 6, wait: L(6, '@three') + j * 120 })); }).join('') + part(label(0, 518, '3 requests', null, { left: X + 170 }), { on: 6, now: ['6@three'], wait: '@three' });
    s += part(label(346, 490, 'One layer tries again'), { on: 7, now: ['7@one'], wait: '@one' });
    return { s: s };
  };

  // step 16: the limit
  S[16] = function () {
    var s = '', X = 96, W = 1088, c = [120, 500, 780], y = [212, 282, 352, 422], R = [['Busy for a short time', ['x', 'x', 'v'], 'The reply', 3, '@busy', '@reply', GREEN], ['Busy for a long time', ['x', 'x', 'x', 'x'], 'Ask a second model', 4, '@busy', '@second', NAVY], ['No valid access', ['x'], 'Stop', 5, '@valid', '@stopped', RED], ['Spend limit', ['x'], 'Stop, tell a person', 5, '@spend', '@stopped', RED]];
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="354" rx="12"/><path class="rule" d="M' + X + ',166 H' + (X + W) + '"/>', KP({ on: 0 })) + part(text(c[0], 147, 'Error', B), KP({ on: 1, wait: 0 })) + part(text(c[1], 147, 'At most 4 tries', B), KP({ on: 2, now: [], wait: '@limit' })) + part(text(c[2], 147, 'Then', B), KP({ on: 3, wait: 0 }));
    s += [0, 1, 2, 3].map(function (j) { return part('<rect x="' + (c[1] + j * 50) + '" y="' + (y[0] - 21) + '" width="42" height="42" rx="7" fill="none" stroke="' + NAVY + '" stroke-width="1.8" stroke-dasharray="6 5"/>', KP({ on: 2, off: 3, wait: L(2, '@four') + j * 100 })); }).join('');
    s += R.map(function (r, i) { return part('<rect class="hl" x="' + (X + 12) + '" y="' + (y[i] - 33) + '" width="' + (W - 24) + '" height="66" rx="10"/>' + text(c[0], y[i] + 8, r[0]), KP({ on: r[3], now: [r[3] + r[4]], wait: r[4] })) + r[1].map(function (q, j) { return part(t.sq(c[1] + j * 50, y[i], q), KP({ on: r[3], wait: L(r[3], r[4]) + 300 + j * 260 })); }).join('') + part(text(c[2], y[i] + 8, r[2], { s: 'font-weight:650;fill:' + (r[6] === RED ? '#8E4636' : r[6]) }), KP({ on: r[3], wait: r[5] })); }).join('');
    s += part([0, 1, 2, 3, 4, 5, 6, 7].map(function (j) { return t.sq(120 + j * 50, 212, 'x'); }).join('') + text(532, 220, 'and again?'), KP({ on: 1, off: 2, wait: '@pass' }));
    s += t.note(X, 498, 'Real run with a fake server. Each square is one request.', { on: 3, wait: '@server' });
    s += part(text(X, 572, 'No second model?', B), KP({ on: 6, wait: '@no' })) + part(k.msg(330, 538, ['The assistant is not available. Try again later.'], {}).s, KP({ on: 6, wait: '@show' }));
    return { s: s };
  };

  // step 17: what to do
  S[17] = function () {
    var s = '', X = 96, W = 620, R = [['Who must act?', '', 1, '@ask'], ['Time', 'wait, one layer, a limit', 2, '@time'], ['A wrong request', 'correct it', 3, '@wrong'], ['A spend limit', 'tell a person', 3, '@spend'], ['A payment', 'the same key in each try', 4, '@payment']], C = [1090, 356];
    s += t.paper(X, 112, W, 330, 'A call fails', NAVY, { on: 0 }) + R.map(function (r, i) { return t.row(X, 212 + i * 50, W, r[0], r[1], { on: r[2], now: [r[2] + r[3]], wait: r[3] }); }).join('');
    s += part(k.win(764, 112, 250, 250, 'Bill app', 'data'), KP({ on: 1, wait: '@fails' })) + t.row(764, 212, 250, 'Power bill', '', { on: 1, wait: '@fails' }) + t.row(764, 262, 250, 'Payment', '?', { on: 1, off: '5@pays', wait: '@fails' }) + part(k.halo(C[0], C[1], 40, 19) + draw('Figure', C[0], C[1], 1.3, Object.assign({ pose: 'phone', flip: 1 }, k.CAST.Victor)) + label(C[0], C[1] + 44, 'Victor'), { on: 1, now: ['5@victor'], wait: '@fails' });
    s += t.row(764, 262, 250, 'Payment', '$62.40', { on: 5, now: ['5@one'], wait: '@pays' }) + part('<circle cx="889" cy="318" r="19" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="2"/>' + k.tick(889, 318), KP({ on: 5, wait: '@one' }));
    s += t.paper(X, 478, W, 146, 'Your own code', '#8793AC', { on: 6, wait: '@code' }) + part('<rect class="hl" x="' + (X + 12) + '" y="556" width="' + (W - 24) + '" height="48" rx="8"/>' + k.mono(X + 26, 588, k.tok.k('except') + ' Exception:'), { on: 6, cls: 'code', now: ['6@except'], wait: '@except' }) + part(label(0, 580, 'Sort the errors here', null, { left: 764 }), { on: 6, now: ['6@sort'], wait: '@sort' });
    return { s: s };
  };
})();

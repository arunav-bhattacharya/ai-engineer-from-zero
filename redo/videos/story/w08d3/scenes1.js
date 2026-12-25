/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.l3, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, A = t.A, at = t.at, KP = t.KP, LILAC = '#A394B8';

  // step 1: the wrong amount
  S[1] = function () {
    var s = '', X = 690, C = k.chatPlace({ name: 'Max', app: 'Bill app', x: 236, y: 112, w: 420, h: 470, nx: 146, ny: 460 });
    s += C.who({ on: 1, now: ['1@max'] }) + C.win({ on: 1, wait: '@app' });
    s += C.q(178, ['Did both payments go', 'through? How much is', 'still due?'], { on: 2, wait: '@did' }) + C.a(318, ['PAY-0043 failed.', 'Amount due: $500.00'], { on: 3, now: [3], wait: '@says' });
    s += part(k.paper(X, 112, 490, 130, 'Bill BILL-1002', GREEN) + text(X + 28, 214, 'Amount due') + text(X + 462, 214, '$41.75', { a: 'end', s: t.bold }), KP({ on: 4, now: ['4@real', '5@bill'], wait: '@real' }));
    s += part(text(X, 312, 'What the app looked up', B), KP({ on: 5, wait: '@looked' })) + ['PAY-0042: went through', 'PAY-0043: failed'].map(function (r, i) { return t.msg(X, 334 + i * 64, 490, r, NAVY, { on: 5, now: ['5@payments'], wait: L(5, '@looked', 0) + i * 400 }) + part(k.tick(X + 456, 359 + i * 64), KP({ on: 5, wait: L(5, '@payments', 0) + i * 200 })); }).join('');
    s += t.msg(X, 462, 490, 'BILL-1002: not read', t.RED, { on: 5, now: ['5@not'], wait: '@did' }) + part(k.cross(X + 456, 487), KP({ on: 5, wait: '@not' }));
    return { s: s };
  };

  // step 2: a path with a fork
  S[2] = function () {
    var s = '', Y = 330;
    s += t.card(96, Y - 60, 300, ['First', 'Look up both payments'], { on: 2, now: ['2@first', '5@result'], wait: '@first' });
    s += part(arrow('M404,' + (Y - 24) + ' H470 V200 H560', [572, 200], GREEN), { on: 3, cls: 'draw keep', wait: '@both' }) + part(label(0, 126, 'Both went through', null, { left: 440 }), { on: 3, now: ['3@went'], wait: '@both' }) + t.card(584, 166, 220, ['Answer'], { on: 3, now: ['3@answer'], wait: '@answer' }, GREEN);
    s += part(arrow('M404,' + (Y + 12) + ' H470 V440 H560', [572, 440], t.RED), { on: 4, cls: 'draw keep', wait: '@one' }) + part(label(0, 484, 'One failed', null, { left: 400 }), { on: 4, now: ['4@failed'], wait: '@failed' }) + t.card(584, 393, 260, ['Next', 'Read the bill'], { on: 4, now: ['4@read'], wait: '@must' }, t.RED) + part(arrow('M852,440 H924', [936, 440], NAVY), { on: 4, cls: 'draw keep', wait: L(4, '@bill', 400) }) + t.card(948, 410, 220, ['Answer'], { on: 4, wait: L(4, '@bill', 400) }, GREEN);
    s += part(label(714, 540, 'Which bill? The first result says it'), { on: 5, now: ['5@which'], wait: '@which' }) + part(label(0, 602, 'One step or two? Nobody knows before the start', null, { left: 96 }), { on: 6, now: ['6@nobody'], wait: '@nobody' });
    return { s: s };
  };

  // step 3: the workshop
  S[3] = function () {
    var s = '', G = { x: 420, y: 446, f: 1.58 }, X = 800, c = at(G, t.CAR[0] + 25, t.CAR[1] - 15, -4);
    s += t.room({ on: 1, wait: 0 }, G) + t.car({ on: 2, now: ['2@car', '2@noise'], wait: '@his' }, G) + t.mech({ on: 3, now: ['3@mechanic', '4@test'], wait: '@mechanic' }, G) + t.desk({ on: 5, now: ['5@somebody'], wait: '@somebody' }, G) + t.max({ on: 1, now: ['1@max'], wait: '@max' }, G);
    s += part(label(0, 174, 'A noise. What is the cause?', null, { left: X }), { on: 2, now: ['2@noise', '2@cause'], wait: '@noise' });
    s += part([10, 18, 26].map(function (q) { return '<path d="M' + (c[0] - q * .5) + ',' + (c[1] + q * .9) + ' a' + q + ',' + q + ' 0 0 0 ' + q * 1.4 + ',' + -q * .1 + '" fill="none" stroke="' + t.RED + '" stroke-width="2.6" stroke-linecap="round"/>'; }).join(''), KP({ on: 2, now: ['2@noise'], wait: '@noise' }));
    s += part(text(X, 258, 'Tests for today', B) + '<path d="M' + X + ',276 H1184" stroke="#C3CAD8" stroke-width="1.6"/>', KP({ on: 3, now: ['3@tests'], wait: '@list' })) + [0, 1, 2].map(function (i) { return part(text(X, 318 + i * 44, ['1', '2', '3'][i] + '.') + '<path d="M' + (X + 32) + ',' + (312 + i * 44) + ' h180" stroke="#B9C5DA" stroke-width="2" stroke-dasharray="8 7"/>', KP({ on: 3, off: i ? undefined : '4@first', wait: L(3, '@tests', 0) + i * 160 })); }).join('');
    s += part(text(X, 318, '1. First test', B), KP({ on: 4, now: ['4@first'], wait: '@first' })) + part(arrow('M' + (X + 176) + ',310 H' + (X + 276) + ' V356 H' + (X + 236), [X + 224, 356], GREEN, { a: 180 }) + label(0, 456, 'Its result shows test 2', null, { left: X }), { on: 4, cls: 'draw keep', now: ['4@shows'], wait: '@result' });
    s += part(label(0, 528, 'Who stops the work in time?', null, { left: X }), { on: 5, now: ['5@stop'], wait: '@stop' }) + part(label(0, 582, 'Who checks the price?', null, { left: X }), { on: 5, now: ['5@check'], wait: '@check' });
    return { s: s };
  };

  // the shop of the steps 4 to 6 at the left, the job card at the right
  var X = 700, W = 480, Y = 112, R = function (i) { return Y + 122 + i * 48; };

  // step 4: the desk writes the card
  S[4] = function () {
    var s = '', m = at(A, t.MP[0], t.MP[1], 46), d = at(A, t.DP[0] - 14, t.DP[1], 44);
    s += t.room({ on: 0 }) + t.car({ on: 0 }) + t.mech({ on: 0, now: ['4@mechanic', '5@mechanic'] }) + t.desk({ on: 0, now: ['1@desk', '2@desk', '5@desk'] }) + t.max({ on: 0, now: ['3@max'] });
    s += t.job(X, Y, W, 300, { on: 2, now: ['2@card'], wait: '@writes' }) + t.line(X, R(0), W, 'Noise in the car', { on: 2, now: ['2@noise'], wait: '@noise' }, 1) + t.line(X, R(1), W, 'Limit: 2 hours', { on: 3, now: ['3@limit'], wait: '@limit' }, 1);
    s += part(t.clock(X + 60, 516, 52, 0, 2) + label(0, 516, 'Max agreed to 2 hours', null, { left: X + 134 }), KP({ on: 3, now: ['3@agreed'], wait: '@two' }));
    s += part('<g id="jc4"><rect x="-13" y="-17" width="26" height="34" rx="3" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/><rect x="-13" y="-17" width="26" height="7" fill="' + NAVY + '"/><path d="M-7,-3 h14 M-7,4 h10" stroke="#8793AC" stroke-width="2"/></g>', KP({ on: 4, wait: 0 }));
    s += part(label(250, 614, 'Mechanic: picks the tests'), { on: 5, now: ['5@picks'], wait: '@picks' }) + part(label(0, 614, 'Desk: owns the job', null, { left: 440 }), { on: 5, now: ['5@owns'], wait: '@owns' });
    var a = [d[0], d[1] - 10], b = [m[0] - 26, m[1] - 4];
    return { s: s, go: { 4: function (mv) { var w = L(4, '@goes', 0); k.fly('jc4', mv, [[0, a, 1], [w, a, 1, 'ease-in-out'], [w + 1300, b, 1]]); }, 5: function () { k.fly('jc4', false, [[0, b, 1]]); } } };
  };

  // step 5: two tests
  S[5] = function () {
    var s = '', p = at(A, t.CAR[0], t.CAR[1]), out = at(A, t.CAR[0] - 66, t.CAR[1]), ty = at(A, -40, -16), F = 1.3;
    s += t.room({ on: 0 }) + t.car({ on: 0, now: ['1@drive'], off: '4@front' }, A, {}, 'car5') + t.car({ on: 4, now: ['5@pads'], wait: '@front' }, A, { wheel: 0 }) + part(draw('Tyre', ty[0], ty[1], F), KP({ on: 4, wait: '@wheel' }));
    s += t.mech({ on: 0, off: '1@short', now: ['1@mechanic'] }, A, { pose: 'hold' }) + t.mech({ on: 2, now: ['4@mechanic'], wait: 0 }, A, { pose: 'hold' }) + t.desk({ on: 0, now: ['3@desk'] });
    s += t.job(X, Y, W, 300, { on: 0, now: ['1@card', '4@card'] }) + t.line(X, R(0), W, 'Noise in the car', { on: 0 }, 1) + t.line(X, R(1), W, 'Limit: 2 hours', { on: 0 }, 1) + t.line(X, R(2), W, 'Drive: noise with the brakes', { on: 2, now: ['2@noise'], wait: '@card' }) + t.line(X, R(3), W, 'Front wheel: brake pads are thin', { on: 5, now: ['5@cause'], wait: '@thin' });
    s += part(t.clock(X + 60, 516, 52, 0, 2), KP({ on: 0, off: '3@twenty' })) + part(t.clock(X + 60, 516, 52, 1 / 3, 2) + label(0, 516, '20 minutes', null, { left: X + 130 }), KP({ on: 3, now: ['3@minutes'], wait: '@twenty' }));
    s += part(draw('BrakePad', 1080, 500, 1, {}) + text(1080, 540, 'New pad', { a: 'middle' }) + draw('BrakePad', 1080, 584, 1, { thin: 1 }) + text(1080, 622, 'Pad of Max', { a: 'middle', s: t.bold }), KP({ on: 5, wait: '@pads' }));
    s += part(label(232, 600, 'Test 1: a short drive'), { on: 1, off: 4, now: ['1@test'], wait: '@test' }) + part(label(232, 600, 'Test 2: the front wheel'), { on: 4, now: ['4@test'], wait: '@test' });
    return { s: s, go: { 0: function () { k.fly('car5', false, [[0, p, 1]]); }, 1: function (mv) { var w = L(1, '@short', 0); k.fly('car5', mv, [[0, p, 1], [w, p, 1, 'ease-in'], [w + 1100, out, 0]]); }, 2: function (mv) { k.fly('car5', mv, [[0, out, 0, 'ease-out'], [1000, p, 1]]); }, 3: function () { k.fly('car5', false, [[0, p, 1]]); }, 4: function () { k.fly('car5', false, [[0, p, 1]]); } } };
  };

  // step 6: the price
  S[6] = function () {
    var s = '', ty = at(A, -40, -16), m = at(A, t.MP[0], t.MP[1], 80), q = [1090, 600];
    s += t.room({ on: 0 }) + t.car({ on: 0 }, A, { wheel: 0 }) + part(draw('Tyre', ty[0], ty[1], 1.3), KP({ on: 0 })) + t.mech({ on: 0, now: ['2@mechanic'] }) + t.desk({ on: 0, off: 5, now: ['3@desk'] }) + t.desk({ on: 5, now: ['5@desk'], wait: 0 }, A, { who: Object.assign({ pose: 'phone' }, t.DESK) });
    s += part(draw('BrakePad', X + 60, 176, 1.1, {}) + text(X + 138, 172, 'New brake pads: how much?', B), KP({ on: 1, now: ['1@much'], wait: '@new' }));
    s += t.card(X, 214, W, ['The mechanic, from memory', 'About $150'], { on: 2, now: ['2@memory'], wait: '@about' }, t.RED) + part(k.cross(X + W - 34, 284), KP({ on: 3, wait: '@not' }));
    s += t.card(X, 338, W, ['The price list', 'Brake pads: $180'], { on: 3, now: ['3@list', '4@list'], wait: '@list' }, GREEN) + part(k.tick(X + W - 34, 408), KP({ on: 4, wait: '@eighty' }));
    s += k.solid(draw('Figure', q[0], q[1], 1.3, Object.assign({ pose: 'phone', flip: 1 }, k.CAST.Max)), { on: 5, now: ['5@max'], wait: '@call' }, k.halo(q[0], q[1], 38, 18)) + part(k.msg(X + 60, 500, ['The new brake pads', 'cost $180.'], {}).s, KP({ on: 5, now: ['5@price'], wait: '@max' }));
    return { s: s };
  };

  // step 7: each part of the workshop has its part in the app
  S[7] = function () {
    var s = '', y = function (i) { return 158 + i * 80; }, f = .78, sheet = '<rect x="-20" y="-26" width="40" height="52" rx="4" fill="#fff" stroke="#46536E" stroke-width="1.8"/>', ln = function (n) { for (var i = 0, a = ''; i < n; i++) a += '<path d="M-12,' + (-8 + i * 9) + ' h' + (i % 2 ? 16 : 24) + '" stroke="#8793AC" stroke-width="2.2" stroke-linecap="round"/>'; return a; };
    var I = [draw('Figure', 0, 32, f, t.MECH), draw('Figure', 0, 32, f, t.DESK), sheet + '<rect x="-20" y="-26" width="40" height="10" rx="3" fill="' + NAVY + '"/>' + ln(3), draw('Tyre', 0, 8, 1.3), t.clock(0, 0, 28, 0, 2), sheet + ln(2) + text(0, 24, '$', { a: 'middle', s: 'font-size:22px;font-weight:650' })];
    var M = ['Mechanic', 'Service desk', 'Job card', 'Tests', 'Two hours', 'Price list'], N = ['Model', 'Your code', 'List of messages', 'Tools', 'Limits of the run', 'Check of the answer'], H = ['picks the next step', 'owns the job', '', '', '', ''];
    var ON = [[2, '@mechanic', '@model'], [3, '@desk', '@code'], [4, '@card', '@list'], [4, '@tests', '@tools'], [5, '@two', '@limits'], [6, '@price', '@check']], J = [k.net('n7').replace(/^/, '<g transform="scale(.36)">') + '</g>', k.icon('code', 0, 0, 1.5), sheet + ln(4), k.icon('serve', 0, 0, 1.5), '<rect x="-26" y="-18" width="52" height="36" rx="7" fill="#fff" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(0, 8.4, 'max', { a: 'middle', s: 'font-size:20px' }), sheet + k.tick(0, 0)];
    s += part(text(236, 120, 'Workshop', B), KP({ on: 1, wait: '@same' })) + part(text(716, 120, 'App', B), KP({ on: 1, wait: '@app' }));
    s += M.map(function (n, i) { var o = ON[i], b = o[0], Yi = y(i) + 14; return part('<g transform="translate(180 ' + Yi + ')">' + I[i] + '</g><rect class="hl" x="224" y="' + (Yi - 26) + '" width="190" height="52" rx="8"/>' + text(236, Yi + 8.4, n), KP({ on: b, now: [b + o[1]], wait: o[1] })) + part(arrow('M440,' + Yi + ' H576', [588, Yi], NAVY), { on: b, cls: 'draw keep', wait: L(b, o[2], 450) }) + part('<g transform="translate(652 ' + Yi + ')">' + J[i] + '</g><rect class="hl" x="704" y="' + (Yi - 26) + '" width="' + (H[i] ? 480 : 270) + '" height="52" rx="8"/>' + text(716, Yi + 8.4, n && N[i], B) + (H[i] ? text(960, Yi + 8.4, H[i]) : ''), KP({ on: b, now: [b + o[2]], wait: o[2] })); }).join('');
    return { s: s };
  };

  // step 8: the loop
  S[8] = function () {
    var s = '', m = [886, 236];
    s += part(k.win(96, 112, 560, 460, 'Your code', 'code'), KP({ on: 1, now: [], wait: '@code' }));
    s += part('<rect class="hl" x="118" y="180" width="292" height="172" rx="12"/>' + k.paper(126, 188, 276, 156, 'List of messages', LILAC), KP({ on: 2, now: ['2@list', '4@list'], wait: '@list' })) + part('<rect x="148" y="274" width="200" height="10" rx="5" fill="#C9D1DF"/>', KP({ on: 2, wait: '@messages' })) + part('<rect x="148" y="296" width="160" height="10" rx="5" fill="#8DA3C4"/><rect x="148" y="318" width="180" height="10" rx="5" fill="#93AB90"/>', KP({ on: 4, wait: '@list' }));
    s += part(arrow('M414,236 H778', [790, 236], NAVY) + label(0, 236, 'calls', null, { left: 494 }), { on: 2, cls: 'draw keep', now: ['4@calls'], wait: '@calls' }) + t.model(m[0], m[1], .92, 'm8', { on: 2, now: ['2@model', '3@model', '4@model', '5@model'], wait: '@model' });
    s += part(arrow('M886,366 V476 H640', [628, 476], NAVY, { a: 180 }) + label(886, 420, 'asks for a tool'), { on: 3, cls: 'draw keep', now: ['3@asks'], wait: '@asks' }) + t.card(400, 446, 216, ['Run the tool'], { on: 3, now: ['3@runs'], wait: '@runs' });
    s += part(arrow('M392,476 H264 V368', [264, 356], GREEN, { a: -90 }) + label(264, 430, 'result'), { on: 4, cls: 'draw keep', now: ['4@result'], wait: '@result' });
    s += part(arrow('M984,236 H1040', [1052, 236], GREEN), { on: 5, cls: 'draw keep', wait: '@writes' }) + t.card(1064, 206, 122, ['Answer'], { on: 5, now: ['5@answer'], wait: '@answer' }, GREEN) + part(label(0, 316, 'The loop ends', null, { right: 1186 }), { on: 5, now: ['5@ends'], wait: '@ends' });
    s += part(label(0, 610, 'Agent: a model that uses tools in a loop', null, { left: 420 }), { on: 6, now: ['6@agent'], wait: '@agent' });
    return { s: s, go: { 3: function (mv) { if (mv) k.pulse('m8', mv, [L(3, '@asks', 0)]); }, 5: function (mv) { if (mv) k.pulse('m8', mv, [L(5, '@writes', 0)]); } } };
  };
})();

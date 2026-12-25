/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.l4, part = k.part, label = k.label, arrow = k.arrow, text = k.text, draw = k.draw, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, B = t.B, W = t.W, G = t.S, WL = t.WL, SR = t.SR, at = t.at, KP = t.KP, MAX = k.CAST.Max;

  // step 1: one late fee
  S[1] = function () {
    var s = '', X = 690, C = k.chatPlace({ name: 'Max', app: 'Bill app', x: 236, y: 112, w: 420, h: 470, nx: 146, ny: 460 });
    s += C.who({ on: 1, now: ['1@max'] }) + C.win({ on: 1, wait: '@app' });
    s += part(k.paper(X, 112, 494, 152, 'Bill of this month', GREEN) + text(X + 28, 204, 'Paid') + text(X + 466, 204, 'one day late', { a: 'end', s: t.bold }), KP({ on: 1, now: ['1@bill'], wait: '@month' }));
    s += part('<rect class="hl" x="' + (X + 14) + '" y="218" width="466" height="38" rx="7"/>' + text(X + 28, 245, 'Late fee') + text(X + 466, 245, 'added', { a: 'end', s: t.bold }), KP({ on: 2, now: ['2@fee'], wait: '@late' }));
    s += C.q(178, ['I paid one day late on', 'ACC-1001. Can you', 'remove the late fee?'], { on: 3, now: [3], wait: '@can' });
    s += t.card(X, 292, 494, ['Rule of the company', 'It removes one late fee in 12 months.'], { on: 4, now: ['4@rule'], wait: '@rule' });
    s += t.model(800, 474, .74, 'm1', { on: 5, now: ['5@model', '6@model'], wait: '@model' }) + part(arrow('M664,474 H706', [718, 474], NAVY), { on: 5, cls: 'draw keep', wait: '@reads' });
    s += t.card(1000, 444, 184, ['Code'], { on: 6, now: ['6@code'], wait: '@code' }) + part(label(1000, 618, 'Who decides about the fee?'), { on: 6, now: ['6@decides'], wait: '@decides' });
    return { s: s, go: { 5: function (mv) { if (mv) k.pulse('m1', mv, [L(5, '@reads', 0)]); } } };
  };

  // step 2: the garage with its two places
  S[2] = function () {
    var s = '', c = at(WL, 30, 12, 20), w = at(SR, t.CAR[0] + 24, t.CAR[1] - 15, 6);
    s += t.washL({ on: 1, wait: 0 }, ['1@wash', '2@car']) + part(label(WL.x, 530, 'Car wash'), { on: 1, now: ['1@wash'], wait: '@wash' });
    s += t.shop(SR, { on: 1, wait: '@garage' }) + t.car(SR, t.CAR[0], t.CAR[1], { on: 1, wait: '@garage' }, { c: 'blue' }) + t.mech(SR, { on: 3, now: ['3@mechanic'], wait: '@mechanic' }) + t.desk(SR, { on: 1, wait: '@garage' }) + part(label(SR.x, 530, 'Workshop'), { on: 1, now: ['1@workshop'], wait: '@workshop' });
    s += part(label(WL.x, 582, 'The same steps for each car'), { on: 2, now: ['2@same'], wait: '@same' }) + part(label(SR.x, 582, 'Looks for the cause'), { on: 3, now: ['3@cause'], wait: '@looks' });
    s += part(label(0, 128, 'Dirt', c, { left: 420, from: [452, 148] }), { on: 4, now: ['4@dirt'], wait: '@dirt' }) + part(label(0, 128, 'A noise', w, { left: 700, from: [736, 148] }), { on: 4, now: ['4@noise'], wait: '@noise' }) + t.noise(SR, { on: 4, wait: '@noise' });
    s += part(label(640, 634, 'Who picks the next step?'), { on: 5, now: ['5@who'], wait: '@who' });
    return { s: s, dy: -10 };
  };

  // the entrance of the wash: all steps that show it use the same picture
  function entrance(o) { return t.wash(W, { on: o.on || 0 }) + t.arches(W, 0, { on: o.on || 0 }); }

  // step 3: at the entrance
  S[3] = function () {
    var s = '', X = 740, w = 444, h = at(W, t.HOSTP[0], t.HOSTP[1]), d = at(W, t.SIDE[0] - 40, t.SIDE[1] - 12), y = function (i) { return 214 + i * 56; };
    s += entrance({}) + t.car(W, t.CARU, t.CARV, { on: 0, now: ['1@car'] }, { dirt: 1, halo: 1 }) + t.arches(W, 1, { on: 0 }) + t.gate(W, 0, { on: 0, off: '5@opens' }) + t.gate(W, 1, { on: 5, now: ['5@opens'], wait: '@opens' });
    s += t.reader(W, '', { on: 0, now: ['3@reader', '5@reader'], off: '5@zero' }) + t.reader(W, 'yes', { on: 5, now: ['5@zero'], wait: '@zero' });
    s += t.man(W, t.HOSTP, t.HOST, { on: 1, now: ['1@attendant'], wait: '@attendant' }) + t.man(W, t.MAXP, MAX, { on: 0, off: '3@holds', now: ['1@max'] }, { flip: 1 }) + t.man(W, t.MAXP, MAX, { on: 3, now: ['3@member'], wait: '@holds' }, { pose: 'carry' });
    s += t.car(W, t.SIDE[0], t.SIDE[1], { on: 2, off: 3, now: ['2@box'], wait: '@car' }, { c: 'sage', box: 1, halo: 1 }) + t.obj('Bucket', W, t.BK[0], t.BK[1], { on: 2, off: 3, wait: '@worker' }) + t.man(W, t.WP, t.WASHER, { on: 2, off: 3, now: ['2@worker'], wait: '@worker' }, { flip: 1, pose: 'carry' });
    s += t.tag('Attendant', [h[0], h[1] + 10], 96, { on: 1, now: ['1@asks'], wait: '@asks' }) + t.tag('Side lane: by hand', d, 486, { on: 2, off: 3, now: ['2@side'], wait: '@side' });
    s += part(k.paper(X, 130, w, 206, 'What do you need?', t.HOST.top), KP({ on: 1, off: 3, wait: '@needs' })) + [['Box on the roof', 'side lane', 2, '@box'], ['Normal wash', 'belt', 2, '@hand']].map(function (r, i) { return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y(i) + 6) + '" width="' + (w - 28) + '" height="46" rx="8"/>' + text(X + 30, y(i) + 37, r[0]) + text(X + w - 30, y(i) + 37, r[1], { a: 'end', s: t.bold }), KP({ on: 2, off: 3, now: i ? [] : ['2@box'], wait: r[3] })); }).join('');
    s += part(k.paper(X, 130, w, 262, 'Member card of Max', NAVY), KP({ on: 3, now: ['3@card'], wait: '@member' }));
    s += [['Birthday', 'this month', 4, '@birthday'], ['Free washes', '1', 4, '@free'], ['Used this month', '0', 5, '@zero']].map(function (r, i) { return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y(i) + 10) + '" width="' + (w - 28) + '" height="46" rx="8"/>' + text(X + 30, y(i) + 41, r[0]) + text(X + w - 30, y(i) + 41, r[1], { a: 'end', s: t.bold }), KP({ on: r[2], now: [r[2] + r[3]], wait: r[3] })); }).join('');
    s += part(label(X + w / 2, 446, 'The bar opens'), { on: 5, now: ['5@opens'], wait: '@opens' });
    return { s: s };
  };

  // step 4: the belt
  S[4] = function () {
    var s = '', X = 740, w = 444, V = t.CARV, y = function (i) { return 214 + i * 52; }, ON = { soap: '@soap', brush: '@brushes', water: '@water', air: '@air' }, p = function (u) { return at(W, u, V); };
    s += entrance({}) + t.car(W, 0, 0, { on: 0, now: ['1@car'] }, { halo: 1 }, 'c4') + t.car(W, 0, 0, { on: 0, off: 3 }, { only: 1, dirt: 1 }, 'd4') + t.KIND.map(function (n) { return t.arch(W, n, 1, { on: 0, now: ['2' + ON[n]] }); }).join('') + t.gate(W, 1, { on: 0 }) + t.reader(W, 'yes', { on: 0 });
    s += t.tag('Belt', at(W, 33, 14), 430, { on: 1, now: ['1@belt'], wait: '@belt' });
    s += part(k.paper(X, 126, w, 300, 'The order', NAVY), KP({ on: 1, now: ['3@order'], wait: '@four' })) + [['1', 'Soap', '@soap'], ['2', 'Brushes', '@brushes'], ['3', 'Water', '@water'], ['4', 'Warm air', '@warm']].map(function (r, i) { return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y(i) + 4) + '" width="' + (w - 28) + '" height="44" rx="8"/>' + text(X + 34, y(i) + 34, r[0], B) + text(X + 74, y(i) + 34, r[1]), KP({ on: 2, now: ['2' + r[2]], wait: r[2] })); }).join('');
    s += part(label(0, 470, 'Fixed before the first car', null, { left: X }), { on: 3, now: ['3@fixed'], wait: '@fixed' }) + part(label(0, 524, 'No station asks', null, { left: X }), { on: 4, now: ['4@station'], wait: '@station' }) + part(label(0, 578, 'Dirt: the same problem each time', null, { left: X }), { on: 5, now: ['5@dirt'], wait: '@dirt' });
    var end = function () { k.fly('c4', false, [[0, p(124), 1]]); };
    return { s: s, go: { 0: function () { ['c4', 'd4'].forEach(function (i) { k.fly(i, false, [[0, p(t.CARU), 1]]); }); },
      1: function (mv) { var a = L(1, '@pulls', 0); ['c4', 'd4'].forEach(function (i) { k.fly(i, mv, [[0, p(t.CARU), 1], [a, p(t.CARU), 1, 'ease-in-out'], [a + 1500, p(-72), 1]]); }); },
      2: function (mv) { var T = [['@soap', -28], ['@brushes', 12], ['@water', 54], ['@air', 94]].map(function (q) { return [L(2, q[0], 0) + 150, q[1]]; }), end = T[3][0] + 1300, K = function (O) { return [[0, p(-72), 1]].concat(T.map(function (q, i) { return [q[0], p(q[1]), O[i], 'linear']; }), [[end, p(124), O[3], 'ease-out']]); }; k.fly('c4', mv, K([1, 1, 1, 1])); k.fly('d4', mv, K([.9, .5, 0, 0])); }, 3: end, 4: end, 5: end } };
  };

  // step 5: the workshop
  S[5] = function () {
    var s = '', X = 716, w = 278, y = function (i) { return 116 + i * 88; }, p = at(G, t.CAR[0], t.CAR[1]), out = at(G, t.CAR[0] - 66, t.CAR[1]), ty = at(G, -74, -20), dn = function (i, o) { return part(arrow('M' + (X + 60) + ',' + (y(i) + 54) + ' V' + (y(i + 1) - 14), [X + 60, y(i + 1) - 3], NAVY, { a: 90 }), Object.assign({ cls: 'draw keep' }, o)); };
    s += t.shop(G, { on: 0 }) + t.car(G, 0, 0, { on: 0, off: '4@front', now: ['1@car', '3@drive'] }, { halo: 1 }, 'c5') + t.car(G, t.CAR[0], t.CAR[1], { on: 4, wait: '@front' }, { wheel: 0 }) + part(draw('Tyre', ty[0], ty[1], G.f), KP({ on: 4, wait: '@wheel' })) + t.noise(G, { on: 1, off: 3, wait: '@noise' });
    s += t.mech(G, { on: 0, now: ['3@mechanic', '4@mechanic', '5@mechanic'] }) + t.desk(G, { on: 0 }) + t.man(G, t.CP, MAX, { on: 1, now: ['1@max'], wait: '@max' });
    s += t.msg(X, y(0), w, 'A noise in the car', t.RED, { on: 1, now: ['1@noise', '2@noise'], wait: '@noise' }) + part(label(0, y(0) + 25, 'Many causes', null, { right: 1186 }), { on: 2, now: ['2@causes'], wait: '@many' });
    s += dn(0, { on: 3, wait: '@starts' }) + t.msg(X, y(1), w, 'Test 1: short drive', NAVY, { on: 3, now: ['3@drive'], wait: '@short' }) + dn(1, { on: 3, wait: '@drive' }) + t.msg(X, y(2), w, 'Only with the brakes', GREEN, { on: 3, now: ['3@brakes'], wait: '@only' });
    s += dn(2, { on: 4, wait: '@next' }) + t.msg(X, y(3), w, 'Test 2: front wheel', NAVY, { on: 4, now: ['4@wheel'], wait: '@test' }) + dn(3, { on: 4, wait: '@finds' }) + t.msg(X, y(4), w, 'A thin brake pad', GREEN, { on: 4, now: ['4@pad'], wait: '@thin' });
    s += part(arrow('M' + (X + w + 8) + ',' + (y(2) + 25) + ' H1100 V' + (y(3) - 14), [1100, y(3) - 3], '#8793AC', { a: 90, dash: 1 }), { on: 5, cls: 'keep', wait: '@another' }) + part(label(0, y(3) + 25, 'Another test', null, { right: 1186 }), { on: 5, now: ['5@path'], wait: '@another' });
    return { s: s, go: { 0: function () { k.fly('c5', false, [[0, p, 1]]); }, 1: function () { k.fly('c5', false, [[0, p, 1]]); }, 3: function (mv) { var a = L(3, '@short', 0); k.fly('c5', mv, [[0, p, 1], [a, p, 1, 'ease-in'], [a + 800, out, 0], [a + 1300, out, 0, 'ease-out'], [a + 2100, p, 1]]); }, 4: function () { k.fly('c5', false, [[0, p, 1]]); } } };
  };

  // step 6: the two names
  S[6] = function () {
    var s = '', Y = [528, 580, 634];
    s += t.washL({ on: 1, wait: 0 }, ['2@wash']) + t.shop(SR, { on: 1, wait: 0 }) + t.car(SR, t.CAR[0], t.CAR[1], { on: 1, wait: 0 }, {}) + t.mech(SR, { on: 1, now: ['3@helper'], wait: 0 }) + t.desk(SR, { on: 1, wait: 0 });
    s += part(label(WL.x, Y[0], 'Workflow: the path is ready'), { on: 2, now: ['2@workflow', '2@path'], wait: '@workflow' }) + part(label(SR.x, Y[0], 'Agent: a helper decides'), { on: 3, now: ['3@agent', '3@decides'], wait: '@agent' });
    s += part(label(WL.x, Y[1], 'Next step: your code', null, { icon: 'code' }), { on: 4, now: ['4@code'], wait: '@code' }) + part(label(SR.x, Y[1], 'Next step: the model', null, { icon: 'model' }), { on: 5, now: ['5@model'], wait: '@model' });
    s += part(label(640, Y[2], 'The same parts, another owner'), { on: 6, now: ['6@owner'], wait: '@parts' });
    return { s: s, dy: -10 };
  };

  // step 7: the five steps
  S[7] = function () {
    var s = '', w = 188, x = function (i) { return 96 + i * 225; }, y = 260, H = 128, R = [['1. Label', 'waiver'], ['2. Check', 'a waiver? Yes'], ['3. Find', 'ACC-1001'], ['4. Rule', '0 waivers', 'approved'], ['5. Reply', 'approved']], O = [[2, '@label', ['2@label']], [4, '@code', ['4@code']], [5, '@finds', ['5@finds']], [5, '@counts', ['5@counts', '6@decides']], [7, '@writes', ['7@writes']]];
    s += t.msg(96, 112, 700, 'I paid one day late … Can you remove the late fee?', t.LILAC, { on: 1, now: ['1@message'], wait: '@message' }) + part(arrow('M190,170 V188', [190, 200], NAVY, { a: 90 }), { on: 2, cls: 'draw keep', wait: '@first' });
    s += R.map(function (r, i) { return part('<rect x="' + x(i) + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10" fill="none" stroke="#A9B5CD" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(x(i) + w / 2, y + H / 2 + 8, i + 1, { a: 'middle', c: 'k' }), KP({ on: 1, off: O[i][0] + O[i][1], wait: L(1, '@workflow', 0) + i * 160 })); }).join('');
    s += R.map(function (r, i) { var o = O[i], a = i ? part(arrow('M' + (x(i) - 33) + ',' + (y + H / 2) + ' h19', [x(i) - 4, y + H / 2], NAVY), { on: o[0], cls: 'draw keep', wait: o[1] }) : ''; return a + t.card(x(i), y, w, r.slice(0, i === 3 ? 2 : 3), { on: o[0], now: o[2], wait: o[1] }, i === 0 || i === 4 ? NAVY : '#5E9698', H) + (i === 3 ? part(text(x(i) + 22, y + 106, 'approved', B), KP({ on: 6, wait: '@approved' })) : ''); }).join('');
    s += part(k.icon('model', x(0) + 18, 228) + text(x(0) + 44, 236, 'Model', B), KP({ on: 2, wait: '@model' })) + part(k.icon('model', x(4) + 18, 228) + text(x(4) + 44, 236, 'Model', B), KP({ on: 7, wait: '@model' })) + part(k.icon('code', x(1) + 18, 228) + text(x(1) + 44, 236, 'Your code', B) + '<path d="M' + (x(1) + 166) + ',228 H' + (x(3) + w) + '" stroke="#5E9698" stroke-width="2.4" stroke-linecap="round"/>', KP({ on: 4, wait: '@code' }));
    s += part(label(0, 446, 'Waiver: a fee that is removed', null, { left: 96 }), { on: 3, off: 4, now: ['3@waiver'], wait: '@waiver' });
    s += part(arrow('M415,' + (y + H + 8) + ' V452', [415, 464], t.RED, { a: 90 }), { on: 4, cls: 'draw keep', wait: '@all' }) + part(k.halo(415, 566, 40, 18) + draw('Figure', 415, 566, 1.05, t.WASHER) + label(415, 604, 'All others: to a person'), KP({ on: 4, now: ['4@person'], wait: '@other' }));
    s += part(arrow('M' + (x(4) + 94) + ',' + (y + H + 8) + ' V440', [x(4) + 94, 452], GREEN, { a: 90 }), { on: 7, cls: 'draw keep', wait: '@reply' }) + t.card(744, 466, 440, ['Hello Max, your request to remove', 'the late fee for account ACC-1001', 'has been approved.'], { on: 7, now: ['7@reply', '7@decision'], wait: '@reply' }, GREEN, 0, 1) + part(k.note(1184, 624, 'Real reply of a small model', 'end'), KP({ on: 7, wait: '@reply' }));
    return { s: s };
  };
})();

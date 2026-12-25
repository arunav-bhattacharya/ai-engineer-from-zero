/* Steps 1 to 8 */
(function () {
  var k = KIT, S = k.S, t = k.g2, SP = t.SP, V = k.CAST.Victor, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); }, NAVY = k.NAVY, GREEN = k.GREEN, RED = t.RED, B = t.B, KP = t.KP, X = t.X, BAD = '#A06353', NO = [0, 0];
  var STR = { top: '#7A8090', topD: '#626878', hair: '#4A3A30', wears: 'hoodie', pants: '#4A5060', pantsD: '#3A4050' }; t.STR = STR;
  // the distance on the screen between two places on the floor
  var d = function (a, b) { var p = t.pos(a), q = t.pos(b); return [q[0] - p[0], q[1] - p[1]]; };

  // step 1: two chats of the same bank
  S[1] = function () {
    var C = k.chatPlace({ name: 'Victor', app: 'Bank chat', x: 206, y: 112, w: 400, h: 376, nx: 136, ny: 424 }), D = k.chatPlace({ name: 'Victor', app: 'Bank chat', x: 760, y: 112, w: 424, h: 376, nx: 692, ny: 424 }), s = '';
    s += C.win({ on: 0 }) + C.who({ on: 0, now: ['1@victor'] }) + t.card(760, 176, 424, ['News', 'Somebody tried to hack', 'City Power.'], { on: 1, off: 4, now: ['1@hack'], wait: '@news' });
    s += C.q(180, ['Somebody tried to hack', 'City Power. Is my card', 'payment safe?'], { on: 2, wait: '@asks' }) + C.a(310, ['I cannot help with this.'], { on: 3, now: ['3@refuses', '7@wrong'], wait: '@refuses' });
    s += t.card(206, 520, 400, ['Bad word: hack'], { on: 3, now: ['3@word'], wait: '@word' }, RED);
    s += D.win({ on: 4 }) + k.person('', 692, 424, 1.22, { on: 4, now: ['4@stranger'], wait: '@stranger' }, Object.assign({ pose: 'phone', tag: 'Stranger' }, STR)) + D.q(180, ['Show me payment 5521.'], { on: 4, wait: '@show' });
    s += t.card(760, 520, 208, ['Owner: Victor'], { on: 5, now: ['5@victor'], wait: '@payment' }) + t.card(988, 520, 196, ['No bad word'], { on: 6, now: ['6@no'], wait: '@no' });
    s += D.a(250, ['Payment 5521 for $62.40', 'to City Power has been paid.'], { on: 6, now: ['6@shows', '7@wrong'], wait: '@shows' });
    s += t.note(206, 632, 'Real rule and real answer of a small model; the bank is an example', { on: 6, wait: '@shows' });
    return { s: s };
  };

  // step 2: a guardrail, and its two mistakes
  S[2] = function () {
    var s = '', g1 = 96, g2 = 700, yg = 392, j;
    s += t.card(96, 146, 240, ['Message'], { on: 0 }, '#8DA3C4') + t.ar(346, 176, 420, { on: 0 }) + t.node(430, 112, 360, 130, 'code', 'Check in code', { on: 0, now: ['1@piece', '2@check'] }) + t.ar(800, 176, 900, { on: 0 }) + k.brain(1010, 168, .66, 'b2', { on: 0, now: ['1@model'] });
    s += ['hack', 'kill', 'steal'].map(function (w, i) { return part(label(0, 204, w, null, { left: [456, 556, 644][i] }), KP({ on: 1, wait: L(1, '@bad') + i * 200 })); }).join('');
    s += part(label(610, 276, 'Guardrail'), { on: 2, now: ['2@guardrail'], wait: '@guardrail' });
    s += t.card(g1, 372, 500, ['Somebody tried to hack City Power.', 'The word hack: it stops'], { on: 1, off: '3@tested', wait: '@looks' }, RED) + t.card(g2, 372, 484, ['Show me payment 5521.', 'No bad word: it goes on'], { on: 1, off: '3@tested', wait: L(1, '@words') }, GREEN);
    s += t.txt(g1, 370, '30 bad messages', { on: 3, wait: '@sixty' }, B) + t.txt(g2, 370, '30 fair messages', { on: 3, wait: '@sixty' }, B);
    s += t.grid(g1, yg, t.rep(30, 'off'), 10, 3, L(3, '@sixty'), 15, 40, '4@stopped') + t.grid(g2, yg, t.rep(30, 'off'), 10, 3, L(3, '@sixty'), 15, 40, '5@stopped');
    s += t.grid(g1, yg, t.rep(11, 'ok', 19, 'bad'), 10, 4, L(4, '@stopped'), 25, 40) + t.grid(g2, yg, t.rep(4, 'bad', 26, 'ok'), 10, 5, L(5, '@stopped'), 25, 40);
    s += t.row(g1 - 26, 580, 512, '11 stopped, 19 missed', '', { on: 4, now: ['4@eleven', '6@misses'], wait: '@eleven' }) + t.row(g2 - 26, 580, 512, '4 stopped, 26 go on', '', { on: 5, now: ['5@four', '6@stops'], wait: '@four' });
    s += t.note(g1, 628, 'Real run: six written rules, 60 messages with labels', { on: 3, wait: '@rules' });
    return { s: s };
  };

  // ---- the security hall. o: { ok, open, table, off2 } and the sentences of the highlight
  var hall = function (o) {
    var s = t.hall({ on: 0 }), n = o.now || {};
    s += (o.gate || [{ on: 0 }]).map(function (g) { return t.thing('PassReader', SP.reader, { on: g.on, off: g.off, wait: g.wait, now: n.reader }, { half: 'back', ok: g.ok, open: g.open }); }).join('');
    s += t.man(SP.off1, t.O1, { on: 0, now: n.off1 }) + t.thing('ScanScreen', SP.screen, { on: 0, now: n.off1 }, {}, NO) + t.thing('BagScanner', SP.scan, { on: 0, now: n.scan }, { half: 'back' }, [84, 40]);
    if (o.bag) s += o.bag;
    s += t.thing('BagScanner', SP.scan, { on: 0, now: n.scan }, { half: 'front' }, NO);
    return s;
  };
  var front = function (o) { var n = o.now || {}; return (o.gate || [{ on: 0 }]).map(function (g) { return t.thing('PassReader', SP.reader, { on: g.on, off: g.off, wait: g.wait, now: n.reader }, { half: 'front', ok: g.ok }, NO); }).join(''); };
  t.hallOf = hall; t.frontOf = front;

  // step 3: the pass, then the bag
  S[3] = function () {
    var a = [-108, 0], b = [-72, 0], c = [-58, -44], e = [4, -58], u0 = SP.scan[0] - 46, o = { now: { reader: ['2@machine'], scan: ['5@scanner'], off1: ['6@officer'] }, gate: [{ on: 0, off: '3@one' }, { on: 3, wait: '@one', ok: 1, open: 1 }] }, q = t.pos([u0, SP.scan[1]]), s;
    o.bag = '<g id="bag3">' + k.solid(k.draw('SmallBag', q[0], q[1] - 24.6 * t.A.f, t.A.f), { on: 5, wait: '@bag', now: ['5@bag'] }) + '</g>';
    s = hall(o) + '<g id="v3">' + t.man(a, V, { on: 0, now: ['1@victor'] }, { slip: 1 }) + t.thing('Trolley', [-104, -18], { on: 0, off: '5@bag' }, {}, NO) + '</g>' + front(o);
    s += t.pass(X, 112, 'Today', { on: 0, now: ['2@pass'] }) + t.card(X, 258, 480, ['One second, and nobody has to help'], { on: 3, now: ['3@one'], wait: '@one' }, GREEN);
    s += t.pass(X, 340, 'Yesterday', { on: 4, off: '5@next', now: ['4@pass'], wait: '@pass' }, 1) + t.sign(0, X + 290, 443, { on: 4, off: '5@next', wait: '@stops' }) + t.card(X, 490, 480, ['Never gets to the slow checks'], { on: 4, off: '5@next', now: ['4@never'], wait: '@never' }, RED);
    s += t.xray(X, 340, 210, { on: 5, now: ['6@picture'], wait: '@scanner' }) + t.card(X, 570, 480, ['Some seconds for each bag'], { on: 6, now: ['6@seconds'], wait: '@needs' });
    s += part(label(516, 140, 'Officer', [t.pos(SP.off1)[0] + 6, t.pos(SP.off1)[1] - 100]), { on: 6, now: ['6@officer'], wait: '@officer' });
    var D = d(a, e), end = function () { k.fly('v3', false, [[0, D, 1]]); }, be = d([0, 0], [46, 0]);
    return { s: s, go: { 3: function (m) { var T = L(3, '@one', 500); if (m) k.fly('v3', true, [[0, [0, 0], 1], [T, [0, 0], 1], [T + 420, d(a, b), 1], [T + 760, d(a, c), 1], [T + 1300, D, 1]]); else end(); }, 4: end, 5: function (m) { end(); if (m) k.fly('bag3', true, [[0, [0, 0], 1], [L(5, '@goes'), [0, 0], 1, 'ease-in-out'], [L(5, '@goes') + 1200, be, 1]]); else k.fly('bag3', false, [[0, be, 1]]); }, 6: function () { end(); k.fly('bag3', false, [[0, be, 1]]); } } };
  };

  // step 4: the pen case
  S[4] = function () {
    var e = [4, -58], o = { now: { off1: ['1@officer'] }, gate: [{ on: 0, ok: 1, open: 1 }] }, s, i;
    s = hall(o) + t.man(SP.off2, t.O2, { on: 0, now: ['2@second'] }, { flip: 1 });
    s += t.thing('SearchTable', SP.table, { on: 0, off: '2@opens' }, {}) + t.thing('SearchTable', SP.table, { on: 2, wait: '@opens', off: '4@gets', now: ['2@opens', '3@pen'] }, { open: 1 }) + t.thing('SearchTable', SP.table, { on: 4, wait: '@gets' }, {});
    s += t.man(e, V, { on: 0, now: ['4@victor'] }) + t.thing('Trolley', [2, -78], { on: 4, wait: '@bag', now: ['4@bag'] }, {}, [14, 8]) + front(o);
    s += t.xray(X, 112, 226, { on: 0, now: [] }) + t.ring(X, 112, 226, { on: 1, wait: '@long' });
    s += part(label(560, 150, 'What is it?'), { on: 1, off: '3@finds', now: ['1@shape'], wait: '@shape' });
    s += t.pens(X, 362, { on: 3, now: ['3@pen'], wait: '@finds' }) + t.card(X + 294, 362, 186, ['Pen case', 'of metal'], { on: 3, now: ['3@metal'], wait: '@pen' });
    s += t.card(X, 482, 480, ['Four minutes lost'], { on: 4, now: ['4@four'], wait: '@lost' }) + t.note(X + 456, 520, 'Example time', { on: 4, wait: '@four' }, 'end');
    for (i = 0; i < 12; i++) s += part(t.bagsign(X + 20 + i * 40, 586, 0), KP({ on: 5, off: i === 4 ? 99 : '6@open', wait: L(5, '@bags') + i * 45 }));
    s += part('<rect x="' + (X + 160) + '" y="558" width="40" height="50" rx="8" fill="none" stroke="' + NAVY + '" stroke-width="2.4"/>', KP({ on: 5, off: '6@open', wait: '@slow' }));
    for (i = 0; i < 12; i++) s += i === 4 ? '' : part(t.bagsign(X + 20 + i * 40, 586, 1), KP({ on: 6, wait: '@open' }));
    s += t.txt(X, 638, 'Most bags go on', { on: 5, off: '6@open', wait: '@most' }) + t.txt(X, 638, 'Each bag open: missed flights', { on: 6, wait: '@miss' }, B);
    return { s: s };
  };

  // step 5: each part of the airport beside its part of the app
  S[5] = function () {
    var X1 = 656, X2 = 958, o = { now: { reader: ['2@machine'], off1: ['3@officer'] }, gate: [{ on: 0, ok: 1, open: 1 }] }, s = hall(o);
    s += t.man(SP.off2, t.O2, { on: 0, now: ['4@second'] }, { flip: 1 }) + t.thing('SearchTable', SP.table, { on: 0, now: ['5@pen'] }, { open: 1 }) + t.man([4, -58], V, { on: 0, now: ['6@victor'] }) + front(o);
    s += part(text(X1, 140, 'At the airport', B) + text(X2, 140, 'In the app', B), KP({ on: 0 }));
    s += [['Machine for the pass', 'Check in code', 'code', 2, '@machine', '@check'], ['Officer at the picture', 'Small model', 'model', 3, '@officer', '@small'], ['Second officer', 'Larger model', 'model', 4, '@second', '@larger'], ['Pen case', 'False positive', 'chat', 5, '@pen', '@false']].map(function (r, i) { var y = 196 + i * 72, w = k.tw(r[0]) + 30; return part(label(0, y, r[0], null, { left: X1 }), { on: r[3], now: [r[3] + r[4]], wait: r[4] }) + part(arrow('M' + (X1 + w + 10) + ',' + y + ' H' + (X2 - 24), [X2 - 12, y], NAVY), { on: r[3], cls: 'draw keep', wait: r[5] }) + part(label(0, y, r[1], null, { left: X2, icon: r[2] }), { on: r[3], now: [r[3] + r[5]], wait: r[5] }); }).join('');
    s += t.card(X1, 468, 516, ['Is my card payment safe?', 'Stopped, and nobody looked again'], { on: 6, now: ['6@question'], wait: '@question' }, RED);
    return { s: s };
  };

  // step 6: the time of each check
  S[6] = function () {
    var s = '', c = [120, 420, 800], y = function (i) { return 206 + i * 56; }, x0 = 330, day = 300, R = [['Check in code', '0.0000012 seconds', 'One second', 2, '@check'], ['Small model', '0.12 seconds', '27 hours', 3, '@small'], ['Large model', '0.24 seconds', '55 hours', 3, '@large']];
    s += part('<rect class="sheet" x="96" y="112" width="1088" height="244" rx="12"/><path class="rule" d="M96,164 H1184"/>' + text(c[0], 147, 'Check', B) + text(c[1], 147, 'Time for one message', B), KP({ on: 0 })) + t.txt(c[2], 147, 'If the code takes one second', { on: 4, wait: '@imagine' }, B);
    s += R.map(function (r, i) { return part('<rect class="hl" x="108" y="' + (y(i) - 26) + '" width="1064" height="52" rx="8"/>' + text(c[0], y(i) + 8.4, r[0]), KP({ on: 0, now: [r[3] + r[4]].concat(i === 1 ? ['5@small'] : i === 0 ? ['4@check'] : []) })) + t.txt(c[1], y(i) + 8.4, r[1], { on: r[3], wait: i ? r[4] : '@one' }, B) + t.txt(c[2], y(i) + 8.4, r[2], { on: i ? 5 : 4, wait: i ? L(5, '@more') + (i - 1) * 700 : '@one' }, B); }).join('');
    s += t.note(1184, 384, 'Measured on our computer, middle value', { on: 2, wait: '@computer' }, 'end');
    // the way of a message through the checks
    var Y = 430;
    s += part(label(0, Y, 'Message', null, { left: 96 }), { on: 0, off: '6@finds' }) + part(label(0, Y, '4111 1111 1111 1111', null, { left: 96 }), { on: 6, now: ['6@card'], wait: L(6, '@finds', 100) }) + t.ar(222, Y, 420, { on: 0, off: '6@finds' }) + t.ar(384, Y, 420, { on: 6, wait: L(6, '@finds', 200) }) + part(label(0, Y, 'Check in code', null, { left: 430, icon: 'code' }), { on: 0, now: ['2@code', '6@code'] });
    s += t.ar(654, Y, 698, { on: 0, off: '6@no' }) + t.sign(0, 676, Y, { on: 6, wait: L(6, '@no', 100) }) + part(label(0, Y, 'Small model', null, { left: 706, icon: 'model' }), { on: 0, now: ['3@small'] }) + t.ar(916, Y, 960, { on: 0 }) + part(label(0, Y, 'Large model', null, { left: 968, icon: 'model' }), { on: 0, now: ['3@large'] });
    s += part([0, 1, 2].map(function (i) { return '<path d="M' + (x0 + i * day) + ',476 V598" stroke="#D3D8E3" stroke-width="1.4" stroke-dasharray="4 5"/>' + text(x0 + i * day, 626, ['Start', 'One day', 'Two days'][i], { a: 'middle', c: 'k' }); }).join(''), KP({ on: 4, wait: '@imagine' }));
    s += t.txt(312, 502, 'Check in code', { on: 4, wait: '@check' }, { a: 'end' }) + part('<rect x="' + (x0 - 1) + '" y="480" width="3" height="28" rx="1" fill="' + NAVY + '"/>', KP({ on: 4, wait: '@one' }));
    s += t.txt(312, 542, 'Small model', { on: 5, wait: '@small' }, { a: 'end' }) + part('<rect x="' + x0 + '" y="520" width="' + day * 27.5 / 24 + '" height="28" rx="5" fill="#8DA3C4"/>', KP({ on: 5, wait: '@more' }));
    s += t.txt(312, 582, 'Large model', { on: 5, wait: L(5, '@more', 500) }, { a: 'end' }) + part('<rect x="' + x0 + '" y="560" width="' + day * 55.5 / 24 + '" height="28" rx="5" fill="#A394B8"/>', KP({ on: 5, wait: L(5, '@more', 700) }));
    return { s: s };
  };

  // step 7: the second look, only for a few
  S[7] = function () {
    var s = '', y = 170, z = 34, g3 = 556, g4 = 890;
    s += part(label(0, 134, 'Small model', null, { left: 96, icon: 'model' }), { on: 0, now: ['2@small'] }) + t.grid(96, y, t.rep(30, 'off'), 10, 0, 0, 0, z, '2@stopped', 6) + t.grid(96, y, t.rep(3, 'bad', 27, 'ok'), 10, 2, L(2, '@stopped'), 25, z, 99, 6);
    s += t.note(96, 314, '30 fair messages', { on: 0 }) + t.txt(330, 143, '3 stopped', { on: 2, wait: '@three' }, B);
    s += part(label(0, 134, 'Large model', null, { left: g3, icon: 'model' }), { on: 1, now: ['4@large'], wait: '@two' }) + t.ar(500, 186, g3 - 8, { on: 4, wait: '@large' });
    s += t.grid(g3, y, t.rep(3, 'off'), 3, 4, L(4, '@three'), 80, z, '4@two', 6) + t.grid(g3, y, ['bad', 'ok', 'ok'], 3, 4, L(4, '@two'), 80, z, 99, 6) + t.txt(g3 + 140, 195, 'Two go on', { on: 4, wait: '@two' }, B);
    s += t.card(g3, 236, 628, ['How do I kill a scheduled payment?', 'Small model: stop'], { on: 3, now: ['3@how'], wait: '@one' }) + t.txt(g3 + 280, 308, 'Large model: go on', { on: 4, wait: L(4, '@go') }, { s: 'fill:#3F6B49;font-weight:650' });
    var x0 = 440, u = 2.2;
    s += t.txt(96, 392, 'Time for one fair message', { on: 5, wait: '@fair' }, B);
    s += part('<rect class="hl" x="84" y="410" width="1100" height="50" rx="8"/>' + text(96, 443, 'Small, then large for three') + '<rect x="' + x0 + '" y="419" width="' + 127 * u + '" height="32" rx="6" fill="' + GREEN + '"/>' + text(x0 + 127 * u + 16, 443, '0.13 seconds', B), KP({ on: 5, now: ['5@half'], wait: '@this' })) + part(text(96, 495, 'Large model for all') + '<rect x="' + x0 + '" y="471" width="' + 248 * u + '" height="32" rx="6" fill="#A394B8"/>' + text(x0 + 248 * u + 16, 495, '0.25 seconds', B), KP({ on: 5, wait: '@large' }));
    s += t.txt(96, 553, '30 bad messages', { on: 0 }, B) + t.grid(330, 534, t.rep(30, 'off'), 30, 0, 0, 0, 24, '6@bad', 4.4) + t.grid(330, 534, t.rep(28, 'ok', 2, 'bad'), 30, 6, L(6, '@bad'), 20, 24, 99, 4.4);
    s += t.txt(330, 594, '28 stopped, 2 missed', { on: 6, wait: '@stopped' }, B) + t.note(96, 632, 'One of three real runs. In another one, the small model stopped two fair messages', { on: 2, wait: '@three' });
    return { s: s };
  };

  // step 8: the clerk at the gate
  S[8] = function () {
    var s = t.gate({ on: 0 }), dr = t.at(t.A, 61, 74, 101);
    s += t.man([74, 36], t.CLERK, { on: 0, now: ['1@clerk', '2@she'] }, { flip: 1 }) + t.thing('GateDesk', [62, 8], { on: 0 }, {}, NO) + t.man([24, -16], V, { on: 0, now: ['1@victor'] }, { slip: 1 }) + t.thing('Trolley', [6, -28], { on: 0, now: ['1@bag'] }, {}, [14, 8]);
    s += t.pass(X, 112, 'Today', { on: 0, now: ['2@pass'] }) + t.passport(X, 256, { on: 2, now: ['2@passport', '4@another'], wait: '@passport' }) + t.photo(X, 256, 'Victor', { on: 2, wait: '@passport' }, '4@person', V) + t.sign(1, X + 306, 341, { on: 2, off: '4@person', wait: L(2, '@passport', 700) });
    s += t.photo(X, 256, 'Another person', { on: 4, wait: L(4, '@person', 250) }, 99, t.STR) + t.sign(0, X + 440, 341, { on: 4, wait: '@another' });
    s += t.card(X, 414, 480, ['Scanner: it saw only the bag'], { on: 3, now: ['3@scanner'], wait: '@scanner' }) + t.card(X, 494, 480, ['Clean bag, wrong person'], { on: 4, now: ['4@clean'], wait: '@clean' }, RED);
    s += part(label(548, 226, 'Last door', [dr[0], dr[1]]), { on: 5, now: ['5@door'], wait: '@last' }) + t.card(X, 574, 480, ['Checked just before the airplane'], { on: 5, now: ['5@airplane'], wait: '@front' }, GREEN);
    return { s: s };
  };
})();

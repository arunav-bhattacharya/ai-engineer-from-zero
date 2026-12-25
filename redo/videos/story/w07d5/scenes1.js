/* Steps 1 to 7 */
(function () {
  var k = KIT, S = k.S, t = k.so, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, KP = k.keep, small = k.small, C = k.CAST;
  var draw = function (o) { return Object.assign({ cls: 'draw keep' }, o); };
  var sheet = function (x, y, w, h) { return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; };

  // step 1: one invented sentence
  S[1] = function () {
    var s = '', X = 290, W = 420, i, j, a = ['The late fee is $30,', 'and it doubles', 'after 60 days.'], RX = 762;
    s += k.person('Peter', 164, 440, 1.3, { on: 1, now: ['1@peter', '2@he', '6@peter'], wait: 0 }, { pose: 'phone' });
    s += part(k.win(X, 108, W, 440, 'Bill app: help bot') + k.input(X + 16, 486, W - 32), KP({ on: 1, wait: '@app' })) + part(label(0, 133, 'Test', null, { right: X + W - 12 }), { on: 2, now: ['2@test'], wait: '@test' });
    s += part(k.msg(0, 180, 'How much is the late fee?', { right: X + W - 14 }).s, KP({ on: 3, wait: 0 }));
    var m = k.msg(X + 14, 256, a); s += part(t.hl(X + 6, 248, m.w + 16, m.h + 16) + m.s, KP({ on: 3, now: ['3@says'], wait: '@says' }));
    s += part('<path d="M' + (X + 32) + ',324 H' + (X + 32 + k.tw(a[1])) + ' M' + (X + 32) + ',354 H' + (X + 32 + k.tw(a[2])) + '" stroke="' + BAD + '" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 5, wait: '@second' })) + part(t.red(0, 0, 'Invented').replace(/^/, '<g transform="translate(' + (X + 336) + ' 330)">') + '</g>', KP({ on: 5, wait: '@invented' }));
    s += part(small(X + 16, 580, 'A test answer, not a reply to a customer'), KP({ on: 3, wait: '@test' }));
    s += part(k.paper(RX, 108, 420, 126, 'Help page', '#93AB90') + t.hl(RX + 14, 178, 392, 42, 6) + text(RX + 26, 207, 'The late fee is $30.'), KP({ on: 4, now: ['4@thirty'], wait: '@help' }));
    s += part(sheet(RX, 258, 420, 66) + k.icon('code', RX + 40, 291) + text(RX + 70, 299, 'Is $30 in the answer?'), KP({ on: 5, wait: '@code' })) + part(k.tick(RX + 386, 291), KP({ on: 5, wait: '@right' }));
    for (j = 0; j < 4; j++) for (i = 0; i < 7; i++) { var x = RX + i * 61, y = 352 + j * 48; s += part('<rect x="' + x + '" y="' + y + '" width="52" height="38" rx="10" fill="#F0EDE6" stroke="#D8D2C7" stroke-width="1.2"/><path d="M' + (x + 10) + ',' + (y + 14) + ' h32 M' + (x + 10) + ',' + (y + 24) + ' h' + (12 + (i * 7 + j * 5) % 18) + '" stroke="#A9A296" stroke-width="3.4" stroke-linecap="round"/>', KP({ on: 6, wait: L(6, '@thousands') + (j * 7 + i) * 45 })); }
    s += part(label(RX + 210, 580, 'Who can read them all?'), { on: 7, now: ['7@read'], wait: '@read' });
    return { s: s };
  };

  // step 2: the judge
  S[2] = function () {
    var s = '', X = 84, W = 340, JX = 650, JY = 372, box = function (y, h, n, l, c) { return sheet(X, y, W, h) + '<rect x="' + X + '" y="' + (y + 12) + '" width="5" height="' + (h - 24) + '" rx="2.5" fill="' + c + '"/>' + t.hl(X + 8, y + 6, W - 16, h - 12, 8) + small(X + 24, y + 32, n) + l.map(function (q, i) { return text(X + 24, y + 64 + i * 30, q); }).join(''); };
    s += k.brain(JX, JY, .86, 'n2', { on: 1, now: ['1@model'], wait: 0 }, 0) + part(label(JX, 470, 'Second model'), { on: 1, off: '5@judge', now: ['1@model'], wait: 0 }) + part(label(JX, 470, 'LLM judge'), { on: 5, now: ['5@judge', '7@judge'], wait: '@judge' });
    s += part(box(220, 84, 'Question', ['How much is the late fee?'], '#8DA3C4'), KP({ on: 2, now: ['2@question'], wait: '@question' })) + part(box(318, 116, 'Answer', ['The late fee is $30, and it', 'doubles after 60 days.'], '#A06353'), KP({ on: 2, now: ['2@answer', '6@answer'], wait: '@answer' })) + part(box(448, 84, 'Help text', ['The late fee is $30.'], '#93AB90'), KP({ on: 2, now: ['2@help'], wait: '@help' }));
    s += part(arrow('M432,' + JY + ' H540', [552, JY], NAVY), draw({ on: 2, wait: '@help' }));
    s += part(sheet(JX - 170, 108, 340, 126) + '<path d="M' + (JX - 170) + ',118 a10,10 0 0 1 10,-10 h320 a10,10 0 0 1 10,10 Z" fill="' + NAVY + '"/>' + text(JX - 144, 145, 'The rule', B), KP({ on: 2, wait: '@rule' })) + part(t.hl(JX - 158, 156, 316, 68, 8) + text(JX - 144, 182, 'Each fact in the answer') + text(JX - 144, 212, 'must be in the help text.'), KP({ on: 3, now: ['3@each'], wait: '@each' })) + part(arrow('M' + JX + ',240 V282', [JX, 294], NAVY, { a: 90 }), draw({ on: 2, wait: '@rule' }));
    s += part(arrow('M750,' + JY + ' H838', [850, JY], GREEN), draw({ on: 4, wait: '@says' })) + part(k.paper(862, 270, 324, 206, 'The verdict', '#8793AC') + text(888, 366, 'Pass or fail', { c: 'k' }), KP({ on: 4, off: '6@failed', wait: '@pass' })) + part(text(888, 410, 'The reason', { c: 'k' }) + '<path d="M888,436 h240" stroke="#D3D8E3" stroke-width="4" stroke-linecap="round"/>', KP({ on: 4, off: '6@failed', wait: '@reason' }));
    s += part(k.paper(862, 270, 324, 206, 'The verdict', BAD) + t.red(924, 366, 'Fail'), KP({ on: 6, wait: '@failed' })) + part(t.hl(876, 394, 296, 74, 8) + text(888, 422, 'It names the part') + text(888, 454, '“doubles after 60 days”'), KP({ on: 6, now: ['6@named'], wait: '@named' }));
    s += part('<circle cx="' + (JX + 74) + '" cy="306" r="22" fill="#fff" stroke="' + BAD + '" stroke-width="2.4"/><text x="' + (JX + 74) + '" y="316" text-anchor="middle" style="font-size:30px;font-weight:700;fill:#8E4636">?</text>', KP({ on: 7, wait: '@mistakes' })) + part(label(JX, 570, 'Who checks the judge?'), { on: 7, now: ['7@who'], wait: '@who' });
    return { s: s, go: { 5: function (mv) { k.pulse('n2', mv, [L(5, '@model', 0)]); }, 2: function (mv) { k.pulse('n2', mv, [L(2, '@rule', 0) + 500]); } } };
  };

  // step 3: a new helper
  S[3] = function () {
    var s = '', i, cx = 1010, cy = 330, ord = [0, 1, 4, 2, 5, 3, 6, 7], cr = function (i) { var q = PRO.crateSpot(i); return [cx + q[0], cy + q[1]]; }, m = t.at(-60, -46), j = t.at(26, -46), P1 = '<rect x="0" y="0" width="0" height="0"/>';
    s += t.barn({ room: { on: 1, wait: 0 }, peter: { on: 1, now: ['1@peter', '4@peter', '6@peter'], wait: 0 }, table: { on: 2, wait: '@apples' }, helper: { on: 4, now: ['4@helper', '5@she', '6@she'], wait: '@helper' }, market: { on: 5, now: ['5@market'], wait: '@market' }, juice: { on: 5, now: ['5@juice'], wait: '@juice' } }, 12);
    s += t.helperName({ on: 4, now: ['4@helper', '5@she', '6@she'], wait: '@helper' }) + part(label(m[0] - 40, 520, 'Market', [m[0], m[1] + 14]), { on: 5, now: ['5@market'], wait: '@market' }) + part(label(j[0] - 14, 520, 'Juice', [j[0], j[1] + 14]), { on: 5, now: ['5@juice'], wait: '@juice' });
    s += t.near({ on: 2, wait: '@look' }) + part(k.halo(676, 372, 84, 34) + k.draw('AppleNear', 676, 372, 1, { r: 62 }), { on: 2, now: ['2@every'], wait: '@look' }) + part(k.draw('AppleNear', 676, 372, 1, { r: 62, k: 'soft', bare: 1 }), KP({ on: 3, wait: '@soft' })) + part(label(676, 430, 'Soft spot'), { on: 3, now: ['3@soft'], wait: '@soft' });
    s += part(k.draw('CrateNear', cx, cy, 1, {}), KP({ on: 3, wait: '@spoils' }));
    ord.forEach(function (i, n) { var q = cr(i); s += part(k.draw('AppleNear', q[0], q[1], 1, { r: 25, k: i === 5 ? 'soft' : 'good' }), KP({ on: 3, wait: '@spoils' })) + (i === 5 ? '' : part(k.draw('AppleNear', q[0], q[1], 1, { r: 25, k: 'soft', bare: 1 }), KP({ on: 3, wait: L(3, '@spoils') + 500 + n * 90 }))); });
    s += part(arrow('M766,340 H828', [840, 340], BAD), draw({ on: 3, wait: '@spoils' })) + part(label(1034, 490, 'The full crate is lost'), { on: 3, now: ['3@crate'], wait: '@crate' });
    s += part(label(865, 566, 'Does she see the same faults?'), { on: 6, now: ['6@same'], wait: '@same' });
    return { s: s };
  };

  // step 4: twelve apples with a number
  S[4] = function () {
    var s = '', NX = 1074;
    s += t.barn({ peter: { on: 1, now: ['1@they', '2@peter', '3@he', '4@he', '6@two'], wait: 0 }, helper: { on: 1, now: ['1@they', '4@her', '5@she', '6@two'], wait: 0 }, table: { on: 1 }, market: { on: 1, wait: 0 }, juice: { on: 1, wait: 0 } }, 0) + t.helperName({ on: 1, now: ['1@they', '4@her', '5@she', '6@two'], wait: 0 });
    s += part(label(150, 520, 'A test'), { on: 1, now: ['1@test', '4@test'], wait: '@test' });
    s += t.near({ on: 2, wait: 0 }) + t.crates({ on: 2, wait: 0 });
    t.order.forEach(function (i) { var q = t.row(i); s += part('<g id="s4a' + i + '">' + t.apple(i, q[0], q[1]) + '</g>', KP({ on: 2, wait: L(2, '@twelve') + i * 70 })) + part('<g id="s4n' + i + '">' + t.tag(i, q[0], q[1]) + '</g>', KP({ on: 3, wait: L(3, '@number') + i * 70 })); });
    s += part(label(NX, 150, '6 good'), { on: 2, off: '3@writes', now: ['2@good'], wait: '@good' }) + part(label(NX, 204, '6 with a fault'), { on: 2, off: '3@writes', now: ['2@fault'], wait: '@fault' });
    s += part(k.halo(NX, 158, 84, 40) + k.draw('CheckBook', NX, 164, 1.8), { on: 3, off: '6@notebook', now: ['3@notebook', '4@notebook'], wait: '@answers' }) + part(label(NX, 230, 'His answers'), { on: 3, off: '4@show', now: ['3@notebook'], wait: '@answers' }) + part(label(NX, 230, 'Hidden from her'), { on: 4, off: '6@notebook', now: ['4@notebook'], wait: '@show' });
    s += t.book({ on: 6, now: ['6@notebook'], wait: '@notebook' }) + part(k.tick(706, 534) + text(730, 542, 'good') + k.xmark(860, 534) + text(884, 542, 'with a fault'), KP({ on: 6, wait: '@notebook' }));
    var to = function (i) { var a = t.row(i), b = t.spot(i); return [b[0] - a[0], b[1] - a[1]]; }, all = function (f) { t.A.forEach(function (_, i) { ['s4a', 's4n'].forEach(function (n) { f(n + i, i); }); }); };
    return { s: s, go: { 0: function () { all(function (id) { k.fly(id, false, [[0, [0, 0], 1]]); }); }, 5: function (mv) { var w = Math.max(700, L(5, '@sorts')); all(function (id, i) { var d = to(i), a = w + i * 150; k.fly(id, mv, [[0, [0, 0], 1], [a, [0, 0], 1, 'ease-in-out'], [a + 350, [d[0] * .5, Math.min(d[1] * .5, 20) - 24], 1, 'ease-in-out'], [a + 700, d, 1]]); }); }, 6: function () { all(function (id, i) { k.fly(id, false, [[0, to(i), 1]]); }); } } };
  };

  // step 5: two kinds of mistake
  S[5] = function () {
    var s = '', M = t.M[0], J = t.J[0], bad = [1, 3, 8, 9, 11];
    s += t.barn({ peter: { on: 1, now: ['4@peter', '5@peter', '6@he'], wait: 0 }, helper: { on: 1, now: ['1@she'], wait: 0 }, table: { on: 1 }, market: { on: 1, wait: 0 }, juice: { on: 1, wait: 0 } }, 0, [4, 8]) + t.helperName({ on: 1, now: ['1@she'], wait: 0 });
    s += t.near({ on: 1, wait: 0 }) + t.crates({ on: 1, wait: 0 }) + t.sorted({ on: 1, wait: 0 }) + t.book({ on: 1, wait: 0 });
    s += part(bad.map(function (i) { return t.ring(i, NAVY); }).join(''), KP({ on: 1, off: 2, wait: '@five' })) + part(label(J, 573, 'Faults found: 5 of 6'), { on: 1, now: ['1@six', '5@apart'], wait: '@five' });
    s += part(t.ring(6, BAD), KP({ on: 2, wait: '@one' })) + part(t.red(M, 516, 'Spoils the others'), KP({ on: 2, wait: '@soft' }));
    s += part(t.SMALL.map(function (i) { return t.ring(i, NAVY); }).join(''), KP({ on: 3, wait: '@three' })) + part(label(J, 516, '3 good apples'), { on: 3, off: '4@money', now: ['3@good'], wait: '@three' }) + part(label(J, 516, 'Good, but less money'), { on: 4, now: ['4@money'], wait: '@money' });
    s += part(label(M, 573, 'Good passed: 3 of 6'), { on: 5, now: ['5@apart'], wait: '@counts' });
    s += part(label(0, 582, '8 of 12 right', null, { left: 96 }), { on: 6, now: ['6@eight'], wait: '@eight' }) + part(text(282, 590, 'What to do better?', { c: 'k' }), KP({ on: 6, wait: '@nobody' }));
    return { s: s };
  };

  // step 6: the reason
  S[6] = function () {
    var s = '', a = t.spot(4), b = t.spot(4, 'M', 2), rest = t.sorted({ on: 1, wait: 0 }, [4]);
    s += t.barn({ peter: { on: 1, now: ['2@peter', '4@peter', '5@he', '6@he'], wait: 0 }, helper: { on: 1, now: ['1@she', '2@she'], wait: 0 }, table: { on: 1 }, market: { on: 1, wait: 0 }, juice: { on: 1, wait: 0 } }, 0, [4, 8]) + part(k.bubble(300, 186, 'They are too small', 326), { on: 2, off: 5, now: ['2@small'], wait: '@says' });
    s += t.near({ on: 1, wait: 0 }) + t.crates({ on: 1, wait: 0 }) + rest + part(t.ring(6, BAD), KP({ on: 1, wait: 0 }));
    s += part(k.draw('AppleNear', 616, 214, 1, { r: 40 }), KP({ on: 1, wait: 0 })) + part(arrow('M668,158 C684,136 724,136 742,152', [750, 162], NAVY, { a: 52 }), draw({ on: 1, wait: '@turns' })) + part(k.draw('AppleNear', 800, 214, 1, { r: 40, k: 'soft' }), KP({ on: 1, wait: '@turns' })) + part(label(0, 176, 'The spot was below', null, { left: 868 }), { on: 1, off: 2, now: ['1@below'], wait: '@below' });
    s += part(t.SMALL.filter(function (i) { return i !== 4; }).map(function (i) { return t.ring(i, NAVY); }).join(''), KP({ on: 2, off: 6, wait: '@three' })) + part(t.ring(4, NAVY), KP({ on: 2, off: '6@shows', wait: '@three' })) + part(label(t.J[0], 526, '3 good apples'), { on: 2, off: 6, now: ['2@good'], wait: '@three' });
    s += part(label(0, 150, 'Not the size', null, { left: 868 }), { on: 3, off: '5@writes', now: ['3@size'], wait: '@size' }) + part(label(0, 204, 'A soft spot or a hole', null, { left: 868 }), { on: 3, off: '5@writes', now: ['3@soft'], wait: '@soft' });
    s += part(label(0, 520, 'He never said it', null, { left: 84 }), { on: 4, now: ['4@never'], wait: '@never' });
    s += part(k.paper(868, 122, 304, 116, 'The rule', NAVY) + t.hl(880, 188, 280, 42, 6) + text(894, 217, 'No soft spot, no hole'), KP({ on: 5, now: ['5@rule'], wait: '@writes' }));
    s += part('<g id="s6a">' + t.apple(4, a[0], a[1]) + t.tag(4, a[0], a[1]) + '<circle id="s6r" cx="' + a[0] + '" cy="' + (a[1] - 16) + '" r="25" fill="none" stroke="' + GREEN + '" stroke-width="3.4" opacity="0"/></g>', KP({ on: 1, wait: 0 })) + part(label(t.M[0], 526, 'Small, but good'), { on: 6, now: ['6@example'], wait: '@small' });
    var d = [b[0] - a[0], b[1] - a[1]];
    return { s: s, go: { 0: function () { k.fly('s6a', false, [[0, [0, 0], 1]]); k.el('s6r').setAttribute('opacity', 0); }, 6: function (mv) { var w = Math.max(300, L(6, '@small')); k.el('s6r').setAttribute('opacity', 1); k.fly('s6a', mv, [[0, [0, 0], 1], [w, [0, 0], 1, 'ease-in-out'], [w + 450, [d[0] / 2, -90], 1, 'ease-in-out'], [w + 900, d, 1]]); } } };
  };

  // step 7: farm and judge, line by line
  S[7] = function () {
    var s = '', y = function (i) { return 190 + i * 94; }, X = 96, X2 = 610, row = function (i, on, w, now, pic, a, icon, b) { var yy = y(i); return part(sheet(X, yy - 40, 420, 80) + t.hl(X + 5, yy - 35, 410, 70, 8) + pic + text(X + 120, yy + 8, a), KP({ on: on, wait: w[0], now: now })) + part(arrow('M526,' + yy + ' H588', [600, yy], NAVY), draw({ on: on, wait: w[1] })) + part(sheet(X2, yy - 40, 570, 80) + t.hl(X2 + 5, yy - 35, 560, 70, 8) + icon + text(X2 + 104, yy + 8, b), KP({ on: on, wait: w[1], now: now })); }, I = X2 + 52;
    s += part(text(X, 128, 'On the farm', B), KP({ on: 1, wait: 0 })) + part(text(X2, 128, 'In your software', B), KP({ on: 1, wait: '@judge' })) + [0, 1, 2, 3, 4].map(function (i) { return part('<rect x="' + X + '" y="' + (y(i) - 40) + '" width="420" height="80" rx="12" fill="#F2F1EC"/>', KP({ on: 1, wait: i * 90 })) + part('<rect x="' + X2 + '" y="' + (y(i) - 40) + '" width="570" height="80" rx="12" fill="#F2F1EC"/>', KP({ on: 1, wait: L(1, '@judge') + i * 90 })); }).join('');
    s += row(0, 2, ['@apples', '@answers'], ['2@apples'], [0, 1, 2].map(function (i) { return k.draw('AppleNear', X + 32 + i * 28, y(0) + 14, 1, { r: 14, k: ['good', 'soft', 'good'][i] }); }).join(''), 'The apples', '<rect x="' + (I - 32) + '" y="' + (y(0) - 20) + '" width="64" height="40" rx="11" fill="#F0EDE6" stroke="#CFC8BC" stroke-width="1.4"/><path d="M' + (I - 20) + ',' + (y(0) - 5) + ' h40 M' + (I - 20) + ',' + (y(0) + 7) + ' h26" stroke="#A9A296" stroke-width="3.6" stroke-linecap="round"/>', 'The answers of your bot');
    s += row(1, 2, ['@helper', '@judge'], ['2@helper'], '<clipPath id="c7h"><rect x="' + (X + 10) + '" y="' + (y(1) - 36) + '" width="100" height="72" rx="8"/></clipPath><g clip-path="url(#c7h)">' + k.draw('Figure', X + 60, y(1) + 64, 1.16, t.HELPER) + '</g>', 'The new helper', '<g transform="translate(' + I + ' ' + y(1) + ') scale(.42)">' + k.net('') + '</g>', 'The judge');
    s += row(2, 3, ['@card', '@prompt'], ['3@card'], '<rect x="' + (X + 26) + '" y="' + (y(2) - 25) + '" width="70" height="50" rx="5" fill="#fff" stroke="#8793AC" stroke-width="1.4"/><path d="M' + (X + 26) + ',' + (y(2) - 15) + ' v-5 a5,5 0 0 1 5,-5 h60 a5,5 0 0 1 5,5 v5 Z" fill="' + NAVY + '"/><path d="M' + (X + 38) + ',' + y(2) + ' h46 M' + (X + 38) + ',' + (y(2) + 12) + ' h30" stroke="#A7B0C2" stroke-width="3.4" stroke-linecap="round"/>', 'The card with the rule', k.icon('code', I, y(2), 1.5), 'The prompt of the judge');
    s += row(3, 4, ['@notebook', '@answers'], ['4@notebook'], k.draw('CheckBook', X + 62, y(3) + 8, 1.15), 'The notebook of Peter', k.cell(I - 18, y(3), 'ok', 30) + k.cell(I + 18, y(3), 'bad', 30), 'Your own grades');
    s += part(label(0, y(3), 'One grade = a label', null, { right: X2 + 556 }), { on: 5, now: ['5@label'], wait: '@grade' });
    s += row(4, 6, ['@reason', '@critique'], ['6@reason'], '<path d="M' + (X + 32) + ',' + (y(4) - 24) + ' h58 a9,9 0 0 1 9,9 v18 a9,9 0 0 1 -9,9 h-32 l-9,13 l-7,-13 h-10 a9,9 0 0 1 -9,-9 v-18 a9,9 0 0 1 9,-9 Z" fill="#fff" stroke="#8793AC" stroke-width="1.4"/><path d="M' + (X + 38) + ',' + (y(4) - 12) + ' h46 M' + (X + 38) + ',' + y(4) + ' h28" stroke="#A7B0C2" stroke-width="3.4" stroke-linecap="round"/>', 'Her reason', k.page(I, y(4), 1), 'The critique: it says why');
    return { s: s };
  };
})();

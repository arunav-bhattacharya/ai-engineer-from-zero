/* Steps 1 to 8: the service that stops, the notes and the card (one time), the schema, how the server holds the shape, JSON mode, the class */
(function () {
  var k = KIT, S = k.S, t = k.so, w = k.work, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, small = k.small;
  var mix = t.mix;
  var badf = 'font-weight:650;fill:#8E4636';
  var LX = 262, X2 = 620, X3 = 978;

  // step 2: the email, the service with the model, the empty table, and the real error in the terminal
  S[2] = function () {
    var s = '';
    s += w.who('Helen', 158, 460, 1.6, { on: 0, now: ['1@helen', '1@she'] });
    s += w.win(LX, 110, 300, 326, 'Email', 'chat', { on: 1, now: ['2@email'], wait: '@builds' }) + ['Hi, please pay 120.50', 'toward my card', 'statement on', '2026-11-20. Thanks!'].map(function (q, i) { return w.txt(LX + 26, 206 + i * 44, q, { on: i || 1 ? 2 : 2, wait: L(2, '@email') + i * 150 }); }).join('') + part('<rect class="ring" x="' + (LX + 12) + '" y="174" width="276" height="180" rx="10"/>', KP({ on: 2, off: 4, now: ['2@please'], wait: '@please' }));
    s += w.win(X2, 110, 300, 326, 'Service of Helen', 'code', { on: 1, now: ['1@service', '5@service'], wait: '@service' }) + w.ar('M572,250 H598', [610, 250], { on: 1, now: [], wait: '@service+400' });
    s += w.txt(X2 + 150, 246, 'Reads each email', { on: 1, off: 3, wait: '@service+400' }, { a: 'middle' });
    s += w.net(X2 + 150, 218, .74, 'n1', { on: 3, now: ['3@model', '4@model'], wait: '@model' }, 'Model');
    s += w.row(X2, 372, 300, 'Amount', '120.5', { on: 4, now: ['4@amount'], wait: '@amount' }, w.G) + w.row(X2, 416, 300, 'Date', '2026-11-20', { on: 4, now: ['4@date'], wait: '@date' }, w.G);
    s += t.db(X3, 110, 216, 326, 'payments', [['amount', 24], ['date', 130]], { on: 1, now: ['5@table', '5@payments'], wait: '@company' }) + w.ar('M930,250 H956', [968, 250], { on: 1, wait: '@company' }) + part(k.cross(949, 250), KP({ on: 5, wait: '@stops' })) + part(label(X3 + 108, 284, 'Empty'), { on: 5, now: ['5@empty'], wait: '@empty' });
    s += w.term(LX, 468, 932, 142, 'Terminal', { on: 1, wait: '@company+400' }) + w.cmd(LX + 12, 538, 908, '$ python service.py', { on: 1, wait: '@company+400' }) + w.cmd(LX + 12, 578, 908, '<tspan fill="#FF6B5E">JSONDecodeError: Expecting value: line 1 column 1 (char 0)</tspan>', { on: 5, now: ['5@error', '5@stops'], wait: '@error' }, 1);
    return { s: s, go: { 4: function (mv) { k.pulse('n1', mv, [L(4, '@model', 0)]); } } };
  };

  // step 3: right values, wrong wrapping
  S[3] = function () {
    var s = '', X = 96, W = 590, R = 760, RW = 424, y = function (i) { return 336 + i * 38; }, ln = function (i, h, o, bad) { return w.cmd(X + 12, y(i), W - 24, h, o, bad); };
    s += w.win(X, 108, W, 122, 'Prompt: the text for the model', 'chat', { on: 0, now: ['1@prompt', '2@prompt'] }) + w.txt(X + 26, 202, '“Reply in JSON with keys amount and pay_date”', { on: 1, wait: '@prompt' });
    s += w.term(X, 256, W, 232, 'Log: the reply of the model', { on: 1, now: ['1@log', '1@reply'], wait: '@log' }) + ln(1, '{"amount": 120.5,', { on: 1, now: ['3@name'], wait: '@reply' }) + ln(2, ' "pay_date": "2026-11-20"}', { on: 1, now: ['3@value'], wait: L(1, '@reply') + 200 });
    s += t.duo(R, 256, RW, 'A name: amount', 'Then its value: 120.5', { on: 3, off: 4, now: ['3@name', '3@value'], wait: '@name' }, '#8DA3C4', 0, { on: 3, off: 4, wait: '@value' });
    s += w.ide(R, 256, RW, 122, 'service.py', { on: 4, now: ['4@code'], wait: '@code' }) + w.src(R + 12, y(0), RW - 24, 7, 'data = json.' + C.f('loads') + '(reply)', { on: 4, now: ['4@reads'], wait: '@reads' }) + w.ar('M694,336 H740', [752, 336], { on: 4, wait: '@reads' });
    s += w.ok(R + 20, 426, { on: 4, wait: '@nothing' }) + w.txt(R + 44, 434, 'JSON, and nothing else', { on: 4, wait: '@nothing' });
    s += ln(0, '<tspan fill="#FF6B5E">```json</tspan>', { on: 5, now: ['5@marks'], wait: '@line' }, 1) + ln(3, '<tspan fill="#FF6B5E">```</tspan>', { on: 5, wait: L(5, '@line') + 200 }, 1);
    s += part(k.cross(720, 336), KP({ on: 5, wait: '@stops' })) + w.no(R + 20, 468, { on: 5, wait: '@stops' }) + w.txt(R + 44, 476, 'It stops at the first mark', { on: 5, wait: '@stops' }, w.BAD);
    s += k.cells(118, 550, 20, 20, function (i) { return i < 16 ? 'ok' : 'bad'; }, { on: 6, wait: '@twenty', step: 45 }, 38, 46) + w.note(96, 612, 'Real replies of a small model on our computer (qwen3.5:4b)', { on: 6, wait: '@twenty' }) + part(label(0, 550, '16 of 20 work', null, { left: 1030 }), { on: 6, now: ['6@sixteen'], wait: '@sixteen' });
    return { s: s };
  };

  // step 4: eight notes
  S[4] = function () {
    var s = '', X = 650, p = t.at(t.H, -4, -24), he = ['1@helen', '2@she', '3@she', '6@helen'], note = function (y, a, o) { var m = k.msg(X, y, a, { fill: '#F0EDE6' }); return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="12"/>' + m.s, KP(o)); };
    s += t.hall({ on: 0, now: ['1@house', '2@eight'] }, {}) + part(k.draw('StairHall', t.H.x, t.H.y, t.H.f, { meters: 1 }), KP({ on: 2, wait: '@water' }));
    s += note(300, ['Hi, please pay 120.50', 'toward my card …'], { on: 1, off: 2, wait: '@free' }) + part(label(0, 412, 'A free form: hard to use', null, { left: X }), { on: 1, off: 2, wait: '@hard' });
    s += k.solid(k.draw('Figure', p[0], p[1], .92, k.CAST.Helen), { on: 1, now: he, wait: '@helen' }, k.halo(p[0], p[1], 32, 14)) + part(label(p[0], 560, 'Helen', [p[0], p[1] + 6]), { on: 1, now: he, wait: '@helen' });
    s += part('<rect class="hl" x="' + (X - 6) + '" y="104" width="266" height="156" rx="12"/>' + k.paper(X, 110, 254, 144, 'Water bill', '#8DA3C4') + text(X + 26, 214, 'One for the house'), KP({ on: 2, now: ['2@bill'], wait: '@water' })) + part(label(0, 130, 'Shared by 8 flats', null, { left: X + 276 }), { on: 2, now: ['2@divide'], wait: '@bill' });
    s += part(k.halo(1060, 232, 110, 74) + k.draw('WaterMeter', 1060, 230, .84, { num: t.NOW[0] }), { on: 2, now: ['2@number'], wait: '@number' }) + part(label(1060, 318, 'Each flat: one meter'), { on: 2, now: ['2@meter'], wait: '@meter' });
    // she asks at each door: her question, and eight empty notes, one for each flat
    s += part(k.bubble(p[0] + 40, p[1] - 146, 'Your number, please?', p[0] + 4), KP({ on: 3, off: 4, wait: '@asked' }));
    s += [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var nx = X + (i % 4) * 132, ny = 392 + Math.floor(i / 4) * 92; return part('<rect x="' + nx + '" y="' + ny + '" width="118" height="78" rx="8" fill="#fff" stroke="#AEB8CB" stroke-width="1.5"/><text x="' + (nx + 14) + '" y="' + (ny + 28) + '" class="k" style="font-size:20px">Flat ' + (i + 1) + '</text><path d="M' + (nx + 14) + ',' + (ny + 46) + ' h90 M' + (nx + 14) + ',' + (ny + 62) + ' h62" stroke="#D5DBE6" stroke-width="3" stroke-linecap="round"/>', KP({ on: 3, off: '4@note', wait: L(3, '@each', 0) + i * 110 })); }).join('');
    s += w.txt(X, 372, 'The notes', { on: 3, wait: '@each' }, B) + note(392, ['about 200'], { on: 4, now: ['4@about'], wait: '@about' }) + note(454, ['my wife wrote it down somewhere'], { on: 5, now: ['5@wife'], wait: '@my' });
    s += part('<rect class="bad" x="' + X + '" y="528" width="400" height="46" rx="16"/>' + text(X + 18, 559, 'about 200 + somewhere = ?', { s: badf }), KP({ on: 6, wait: '@calculate' })) + w.note(X, 612, 'Example numbers', { on: 4, wait: '@about' });
    return { s: s };
  };

  // step 5: a card with boxes, eight cards, and one guess
  S[5] = function () {
    var s = '', X = 96, Y = 104, box = function (y, h, o) { return part('<rect class="ring" x="' + (X + 160) + '" y="' + y + '" width="218" height="' + h + '" rx="10"/>', KP(o)); }, M = 890;
    s += part(t.card(X, Y, {}), KP({ on: 0 })) + w.who('Helen', 650, 330, 1.35, { on: 1, now: ['1@helen'], wait: '@helen' });
    s += box(Y + 66, 58, { on: 2, off: 3, now: ['2@flat'], wait: '@flat' }) + box(Y + 134, 66, { on: 2, off: 5, now: ['2@four', '3@digit'], wait: '@four' }) + box(Y + 204, 62, { on: 2, off: 3, now: ['2@boxes#2'], wait: '@boxes#2' });
    s += part('<g transform="translate(' + M + ' 118)">' + k.msg(0, 0, ['about 200'], { fill: '#F0EDE6' }).s + '</g>' + k.cross(M + 176, 141), KP({ on: 3, off: 5, wait: '@nobody' }));
    // each flat gets the same empty card; in sentence 4 they come back with numbers
    s += t.minis(486, { on: 1, off: '4@eight+1200' }, function (i) { return L(1, '@each') + i * 90; }, '    ');
    s += t.minis(486, { on: 4 }, function (i) { return L(4, '@eight') + i * 130; }) + part(label(0, 572, 'The same shape', null, { left: 90 }), { on: 4, now: ['4@shape'], wait: '@shape' }) + w.note(330, 580, 'Example numbers', { on: 4, wait: '@shape' });
    s += part(k.halo(M + 20, 330, 42, 20) + k.draw('Figure', M + 20, 330, 1.35, t.MAN) + label(M + 20, 370, 'Neighbor'), { on: 5, now: ['5@neighbor'], wait: '@neighbor' }) + part(k.halo(1100, 236, 96, 64) + k.draw('WaterMeter', 1100, 236, .74, { num: '    ' }) + label(1100, 370, 'He did not look'), { on: 5, now: ['5@meter'], wait: '@look' });
    s += part('<rect x="' + (152 + 5 * 139 - 71) + '" y="431" width="142" height="110" rx="12" fill="none" stroke="' + BAD + '" stroke-width="2.6"/>', KP({ on: 5, wait: '@guess' })) + part(label(152 + 5 * 139, 572, 'A guess'), { on: 5, now: ['5@guess'], wait: '@guess' });
    s += w.ok(104, 624, { on: 6, wait: '@shape' }) + w.txt(128, 632, 'The card controls the shape', { on: 6, wait: '@shape' }, w.G) + w.no(560, 624, { on: 6, wait: '@not' }) + w.txt(584, 632, 'It does not know if the number is true', { on: 6, wait: '@not' }, w.BAD);
    return { s: s };
  };

  // step 6: the same card for a model
  S[6] = function () {
    var s = '', X = 96, Y = 104, R = 690, RW = 506, ln = function (i) { return Y + 84 + i * 48; }, TY = 530, o4 = function (x) { return Object.assign({ on: 4 }, x); };
    s += part(t.card(X, Y, {}), KP({ on: 0 })) + part('<rect class="ring" x="' + (X - 5) + '" y="' + (Y - 5) + '" width="450" height="292" rx="14"/>', KP({ on: 1, off: 2, now: ['1@card'], wait: 0 }));
    s += w.ide(R, Y, RW, 170, 'The schema', { on: 1, now: ['1@schema', '2@schema'], wait: '@schema' }) + w.src(R + 12, ln(0), RW - 24, 1, C.p('"amount"') + ':   {' + C.p('"type"') + ': ' + C.s('"number"') + '}', { on: 2, now: ['2@name', '3@amount'], wait: '@field' }) + w.src(R + 12, ln(1), RW - 24, 2, C.p('"pay_date"') + ': {' + C.p('"type"') + ': ' + C.s('"string"') + '}', { on: 2, now: ['2@name', '3@date'], wait: L(2, '@field') + 200 });
    s += w.ar('M496,272 C600,272 580,' + ln(0) + ' ' + (R - 16) + ',' + ln(0), [R - 4, ln(0)], { on: 3, now: ['3@amount'], wait: '@amount' }) + w.ar('M496,342 C620,342 580,' + ln(1) + ' ' + (R - 16) + ',' + ln(1), [R - 4, ln(1)], { on: 3, now: ['3@date'], wait: '@date' });
    s += part(text(R, 312, 'Field', { c: 'k' }) + text(R + 180, 312, 'Type', { c: 'k' }), KP({ on: 2, wait: '@name' })) + part(text(R, 348, 'amount', B) + text(R + 180, 348, 'a number'), KP({ on: 3, wait: '@number' })) + part(text(R, 382, 'pay_date', B) + text(R + 180, 382, 'a text'), KP({ on: 3, wait: '@text' }));
    // the trip: email and schema go to the server, the reply comes back in the fixed form
    s += w.block(X, TY - 74, 150, 56, 'Email', '#EFEAF5', '#A08FB5', o4({ now: ['4@email'], wait: '@email' })) + w.block(X, TY + 18, 150, 56, 'Schema', '#DCE5F4', '#8DA3C4', o4({ now: ['4@schema'], wait: '@schema' }));
    s += w.ar('M256,' + (TY - 46) + ' C300,' + (TY - 46) + ' 290,' + (TY - 14) + ' 336,' + (TY - 14), [348, TY - 14], o4({ wait: '@server' })) + w.ar('M256,' + (TY + 46) + ' C300,' + (TY + 46) + ' 290,' + (TY + 14) + ' 336,' + (TY + 14), [348, TY + 14], o4({ wait: '@server' }));
    s += w.win(360, TY - 100, 280, 200, 'Server on her laptop', 'ollama', o4({ now: ['4@server', '5@server'], wait: '@server' })) + w.net(500, TY - 6, .56, 'n5', { on: 5, now: ['5@model', '6@model'], wait: '@model' });
    s += w.ar('M650,' + TY + ' H676', [688, TY], { on: 6, now: ['6@write'], wait: '@write' }, GREEN) + w.ide(R + 10, TY - 82, RW - 10, 150, 'The reply', { on: 6, now: ['6@fits', '7@reply'], wait: '@write' }) + w.src(R + 22, TY + 2, RW - 34, 1, '{' + C.p('"amount"') + ': ' + C.n('120.5') + ',', { on: 6, wait: '@fits' }) + w.src(R + 22, TY + 40, RW - 34, 2, ' ' + C.p('"pay_date"') + ': ' + C.s('"2026-11-20"') + '}', { on: 6, wait: L(6, '@fits') + 200 });
    s += part(label(0, 626, 'Structured output: a fixed form', null, { left: R + 10 }), { on: 7, now: ['7@structured'], wait: '@structured' });
    return { s: s, go: { 6: function (mv) { k.pulse('n5', mv, [L(6, '@model', 0)]); } } };
  };

  // step 7: how the server holds the shape
  S[7] = function () {
    var s = '', X = 330, P4 = [['42', .66, 1], ['120', .4, 1], ['about', .86, 0], ['{', .24, 0]], y = function (i) { return 274 + i * 74; };
    s += part('<rect class="hl" x="324" y="118" width="190" height="64" rx="11"/>', KP({ on: 1, now: ['3@amount'], wait: 0 })) + w.chip(330, 150, 178, '{"amount":', { on: 0 }) + part(k.slot(522, 150, 110, ''), KP({ on: 2, wait: '@place' })) + w.txt(96, 158, 'The reply', { on: 0 }, B);
    s += ['{', '"amount"', ':'].map(function (q, i) { return w.block([330, 420, 630][i], 250, [74, 194, 74][i], 72, q, '#EDF1F8', '#8DA3C4', { on: 1, off: 2, wait: L(1, '@pieces') + i * 420 }); }).join('') + w.txt(330, 372, 'Small pieces, one after the other', { on: 1, off: 2, wait: '@one' });
    s += w.txt(96, 282, 'Points for each', { on: 2, wait: '@points' }, B) + w.txt(96, 314, 'possible piece', { on: 2, wait: '@points' }, B) + P4.map(function (p, i) { return part(text(X + 88, y(i) + 8, p[0], { a: 'end', s: "font-family:'JetBrains Mono',monospace;font-weight:500" }) + '<rect x="' + (X + 110) + '" y="' + (y(i) - 19) + '" width="250" height="38" rx="6" fill="#EEF0F4"/><rect x="' + (X + 110) + '" y="' + (y(i) - 19) + '" width="' + 250 * p[1] + '" height="38" rx="6" fill="#A9B5CD"/>', KP({ on: 2, wait: L(2, '@points') + i * 160 })); }).join('');
    s += w.note(96, 346, 'Example', { on: 2, wait: '@points' });
    s += part(label(0, 150, 'Schema: a number comes next', null, { left: 690 }), { on: 4, now: ['4@number'], wait: '@number' });
    s += P4.map(function (p, i) { return p[2] ? w.ok(X + 388, y(i), { on: 5, wait: '@digits' }) + w.txt(X + 412, y(i) + 8, 'Can come', { on: 5, wait: '@digits' }, w.G) : part('<rect x="' + (X + 110) + '" y="' + (y(i) - 19) + '" width="' + 250 * p[1] + '" height="38" rx="6" fill="#E3BDB2"/><path d="M' + (X + 24) + ',' + y(i) + ' H' + (X + 362) + '" stroke="' + BAD + '" stroke-width="2.4"/>' + k.xmark(X + 388, y(i)) + text(X + 412, y(i) + 8, 'Blocked', { s: badf }), KP({ on: 5, wait: '@blocks' })); }).join('');
    s += part('<rect class="ring" x="' + (X + 32) + '" y="' + (y(0) - 34) + '" width="520" height="142" rx="12"/>', KP({ on: 6, now: ['6@only'], wait: '@picks' })) + part('<text class="mono" x="577" y="158" text-anchor="middle" style="font-weight:700">42</text>', KP({ on: 6, wait: '@left' }));
    // the server lets a piece pass only when it fits into the place: the block with the slot from the opening
    var v = k.studio, P = { x: 1056, y: 424, rx: -14, ry: -24 }, H = 150, D = 92, over = function (d, more) { return v.on(P, Object.assign({ x: 0, y: -H / 2 - d, z: -D / 2 }, more)); }, from = function (i) { return { x: 700, y: y(i) - 26, z: 40, s: .7, o: 0 }; };
    var hit = function (i, F, a) { var up = over(108), low = over(28); return [[0, from(i)], [a, from(i)], [a + 140, mix(from(i), { o: 1 }), v.IO], [a + 760, up, v.IN], [a + 1040, low, v.OUT], [a + 1260, mix(low, { y: low.y - 40, x: low.x + (F.x - low.x) * .3, z: 90, rz: F.rz * .5 }), v.IN], [a + 1800, F, v.OUT], [a + 1900, mix(F, { y: F.y - 8 }), v.IN], [a + 2000, F]]; };
    var FA = { x: 946, y: 590, z: 30, rx: -14, rz: 0, s: .9 }, FB = { x: 1116, y: 594, z: 30, rx: -14, rz: 0, s: .9 }, IN = over(-50), w5 = L(5, '@blocks', 200), w6 = L(6, '@picks', 0);
    s += v.scene(v.shade('g7s', 400, 40, .13) + t.slotbox('g7b', 250, H, D, 'Only a number', 150) + v.solid('g7a', 'about', 176, 52, 'clay', { d: 20, fs: 24 }) + v.solid('g7c', '{', 176, 52, 'clay', { d: 20, fs: 24 }) + v.solid('g7n', '42', 116, 52, 'blue', { d: 20, fs: 25 }), { on: 4, wait: 0 }, 'g7', [2200, '80% 40%']);
    var go = t.act(7, [
      { id: 'g7s', at: function () { return { x: P.x, y: P.y + 98, z: -140 }; } },
      { id: 'g7b', at: function () { return P; }, m: { 4: function () { return v.slide(P, 100, 900, 300); } } },
      { id: 'g7a', at: function (n) { return n > 4 && FA; }, m: { 5: function () { return hit(2, FA, w5); }, 7: function () { return [[0, FA], [L(7, '@about', 0), FA, v.IO], [L(7, '@about', 0) + 280, mix(FA, { y: FA.y - 26, z: 90, rz: 4 }), v.IO], [L(7, '@about', 0) + 760, FA]]; } } },
      { id: 'g7c', at: function (n) { return n > 4 && FB; }, m: { 5: function () { return hit(3, FB, w5 + 1100); } } },
      { id: 'g7n', at: function () { return 0; }, m: { 6: function () { return [[0, from(0)], [w6, from(0)], [w6 + 140, mix(from(0), { o: 1 }), v.IO], [w6 + 900, over(100)], [w6 + 1150, over(100), v.IN], [w6 + 1700, IN], [w6 + 1760, mix(IN, { o: 0 })]]; } } }
    ]);
    s += t.duo(X, 548, 490, 'A wrong piece can never come', 'The server blocks “about”', { on: 7, now: ['7@never'], wait: '@about' }, BAD, 0, { on: 7, wait: '@most' });
    return { s: s, dy: 4, go: go };
  };

  // step 8: JSON mode is weaker
  S[8] = function () {
    var s = '', X = 118, z = 38, g = 46, nm = function (x, y, W, t2, bad) { return '<rect class="' + (bad ? 'bad' : 'card') + '" x="' + x + '" y="' + y + '" width="' + W + '" height="44" rx="8"/><text class="mono" x="' + (x + W / 2) + '" y="' + (y + 30) + '" text-anchor="middle"' + (bad ? ' style="fill:#8E4636"' : '') + '>' + t2 + '</text>'; };
    s += w.txt(96, 136, 'JSON mode', { on: 0 }, B) + w.chip(900, 128, 234, '"format": "json"', { on: 1, now: ['1@switch'], wait: '@switch' }) + part(label(0, 128, 'Promise: correct JSON', null, { left: 250 }), { on: 2, now: ['2@correct'], wait: '@correct' });
    s += t.duo(96, 186, 530, 'A weaker switch on many servers', 'It promises only correct JSON', { on: 1, off: 3, now: ['1@weaker', '2@only'], wait: '@weaker' }, '#8DA3C4', 0, { on: 2, off: 3, wait: '@only' });
    s += k.cells(X, 196, 20, 20, function () { return 'blue'; }, { on: 3, wait: '@twenty', step: 40 }, z, g) + w.txt(96, 402, 'Schema', { on: 3, wait: '@two' }, B) + w.chip(900, 394, 234, '"format": SCHEMA', { on: 3, wait: '@two' }) + k.cells(X, 462, 20, 20, function () { return 'blue'; }, { on: 3, wait: L(3, '@twenty') + 500, step: 40 }, z, g);
    s += w.ok(1046, 196, { on: 4, wait: '@all' }) + w.txt(1068, 204, '20 read', { on: 4, wait: '@all' }, B);
    s += k.cells(X + 16 * g, 196, 4, 4, function () { return 'bad'; }, { on: 5, wait: '@four', step: 120 }, z, g) + part(nm(96, 240, 170, 'pay_date') + text(284, 270, 'in 16 replies'), KP({ on: 5, wait: '@date' })) + part(nm(832, 240, 160, 'payDate', 1) + text(1008, 270, 'in 4 replies'), KP({ on: 5, now: ['5@name'], wait: '@name' }));
    s += k.cells(X, 462, 20, 20, function () { return 'ok'; }, { on: 6, wait: '@all', step: 40 }, z, g) + part(nm(96, 506, 170, 'pay_date') + text(284, 536, 'in 20 replies'), KP({ on: 6, wait: '@right' })) + w.note(96, 612, 'Two real runs of 20 replies on our computer (qwen3.5:4b)', { on: 3, wait: '@twenty' });
    return { s: s };
  };

  // step 9: the class, and what its parts mean
  S[9] = function () {
    var s = '', X = 96, Y = 108, W = 1088, ln = function (i, h, o) { return w.src(X + 12, Y + 80 + i * 40, W - 24, i + 1, h, o); }, i4 = '    ', q = function (a) { return C.s('"' + a + '"'); };
    s += w.ide(X, Y, W, 306, 'payment_schema.py', { on: 0, now: ['1@class'] }) + ln(0, C.k('class') + ' PaymentRequest(BaseModel):', { on: 1, now: ['1@class', '6@pydantic'], wait: '@schema' });
    s += ln(1, i4 + 'intent: Literal[' + [q('pay_bill'), q('check_status'), q('dispute'), q('other')].join(', ') + ']', { on: 2, now: ['2@wants', '3@field'], wait: '@first' });
    s += ln(2, i4 + 'amount: float | ' + C.k('None'), { on: 2, now: ['4@amount'], wait: '@four' }) + ln(3, i4 + 'pay_date: str | ' + C.k('None'), { on: 2, now: ['4@date'], wait: L(2, '@four') + 200 }) + ln(4, i4 + 'summary: str', { on: 2, wait: L(2, '@four') + 400 });
    s += t.duo(X, 466, 336, 'Only four values', 'For example: pay_bill', { on: 3, now: ['3@four'], wait: '@only' }, NAVY, 0, { on: 3, wait: '@pay' });
    s += t.duo(X + 366, 466, 336, 'None: no value', 'The email does not give it', { on: 4, now: ['4@none', '5@not'], wait: '@none' }, NAVY, 0, { on: 5, wait: '@email' });
    s += t.duo(X + 732, 466, 356, 'Pydantic: a ready tool', 'Schema and check in one', { on: 6, now: ['6@pydantic'], wait: '@pydantic' }, GREEN, 0, { on: 6, wait: '@makes' });
    return { s: s, dy: 14 };
  };
})();

/* Steps 2 to 8: the API file, the keys, one operation, two inputs, the test, five rules */
(function () {
  var k = KIT, S = k.S, t = k.h, part = k.part, text = k.text, NAVY = k.NAVY, RED = t.RED, B = t.B, KP = t.KP, KA = k.CAST.Kate, L = k.L, TEAL = '#5E9698', PLUM = '#84749B', BLUE = '#8DA3C4', SAND = '#5E9698', OLIVE = '#8E9F66', M = { a: 'middle' }, BM = { a: 'middle', s: t.bold }, LINE = '#E3E0D9', w4 = k.work, v = k.studio, F = k.tokd, label = k.label, GREEN = k.GREEN, bold = 'font-weight:650';
  var R = { x: 392, y: 396, f: 1.62, n: 'GuardHall', U: 104, V: 62, o: {} };
  t.CUST = { top: '#C48C7D', topD: '#A87265', hair: '#5B4636', cut: 'short', skin: '#C99873', skinD: '#AE7F5C', pants: '#5A6884', pantsD: '#465069' };
  t.GUARD = { top: '#4D659A', topD: '#3C5180', hair: '#8A8F9B', cut: 'short', skin: '#E3B999', skinD: '#C99B7C', pants: '#36425C', pantsD: '#2A344A' };
  t.WORK = { top: '#93AB90', topD: '#748D72', hair: '#2F2A2E', cut: 'bun', skin: '#8A5B45', skinD: '#734A37', pants: '#465069', pantsD: '#394259' };
  // a small part of a code line, in mono, with its own highlight
  t.m = function (x, y, s, o, w) { return part((w ? '<rect class="hl" x="' + (x - 8) + '" y="' + (y - 28) + '" width="' + w + '" height="40" rx="7"/>' : '') + k.mono(x, y, s), KP(o)); };
  // n squares, per in one row; c(i) gives [fill, line]
  t.grid = function (x, y, n, per, z, g, c, o) { var s = '', i, q; for (i = 0; i < n; i++) { q = c(i); s += '<rect x="' + (x + (i % per) * (z + g)) + '" y="' + (y + Math.floor(i / per) * (z + g)) + '" width="' + z + '" height="' + z + '" rx="6" fill="' + q[0] + '" stroke="' + q[1] + '" stroke-width="1.2"/>'; } return part(s, KP(o)); };
  t.hall = function (o) { return t.room(R, { on: 0 }) + (o.board || t.thing(R, 'KeyBoard', 0, 0, 0, { on: 0, now: o.b || [] }, o.k || {}, 0)) + t.thing(R, 'CloseDesk', -8, -8, 0, { on: 0, now: o.g || [] }, { who: t.GUARD }, 56) + t.tag('Guard', 200, 606, { on: 0, now: o.g || [] }); };


  // step 2: the API file in the editor, and its operations as blocks; one of them is the refund
  S[2] = function () {
    var s = '', X = 96, W = 640, T = { rx: -9, ry: -10 }, at = function (x, y) { return Object.assign({ x: x, y: y }, T); }, N = [['Show a bill', 'mint', '@show'], ['Pay a bill', 'mint', '@pay'], ['Refund a payment', 'sand', '@refund'], ['Delete a user', 'sand', '@delete']], html = '', th = [];
    N.forEach(function (q, i) { html += v.solid('a2b' + i, q[0], 320, 70, q[1], { d: 56, fs: 30, r: 14 }); th.push(['a2b' + i, [[3, at(960, 160 + i * 92), 'drop', L(3, q[2]) - 100]]]); });
    s += w4.ide(X, 108, W, 268, 'billpay_api.json (shortened)', { on: 2, now: ['2@file'], wait: '@file' }) + ['"/v1/bills/{billId}":', '    "get":  {"operationId": "getBill"}', '"/v1/payments":', '    "post": {"operationId": "createPayment"}', '"/v1/payments/{paymentId}/refund":'].map(function (q, i) { return w4.src(X + 12, 186 + i * 40, W - 24, i + 1, q, { on: 2, now: i === 4 ? ['3@refund'] : [], wait: L(2, '@describes') + i * 120 }); }).join('');
    s += v.scene(html, { on: 0 }, 'a2z', k.cam3) + part(label(960, 536, 'and 40 more'), { on: 3, now: ['3@more'], wait: '@more' }) + w4.who('Kate', 180, 508, 1.35, { on: 0, now: ['1@kate'] });
    s += k.duo(270, 420, 466, 'By hand: slow', 'When the API changes: wrong', { on: 4, now: ['4@hand'], wait: '@hand' }, RED, 0, { on: 4, wait: '@changes' }) + k.duo(270, 532, 466, 'A short program', 'It makes the tools from the file', { on: 5, now: ['5@program'], wait: '@program' }, GREEN, 0, { on: 5, wait: '@makes' }) + part(label(960, 592, 'Which of them must become a tool?'), { on: 6, now: ['6@which'], wait: '@which' });
    return { s: s, go: k.d3(6, th) };
  };
  // step 3: the guard, the cabinet with all keys, and the new worker
  S[3] = function () {
    var X = 744, W = 440, s = t.hall({ b: ['2@cabinet', '3@cabinet'], g: ['2@guard'] }) + t.who(R, 72, -22, t.WORK, { on: 4, now: ['4@worker'], wait: '@worker' }, { flip: 1 }) + t.tag('New worker', 540, 606, { on: 4, now: ['4@worker'], wait: '@worker' });
    // the many doors of the building: sixteen, one for each key of the cabinet; the red one is the safe
    var door = function (i) { var x = X + 20 + (i % 8) * 51, y = 124 + Math.floor(i / 8) * 84; return '<rect x="' + x + '" y="' + y + '" width="43" height="72" rx="4" fill="' + (i === 7 ? '#C07F6E' : i % 2 ? '#93AB90' : '#8DA3C4') + '" stroke="#5F7396" stroke-width="1.2"/><rect x="' + (x + 6) + '" y="' + (y + 9) + '" width="31" height="26" rx="4" fill="#fff"/><text x="' + (x + 21.5) + '" y="' + (y + 29) + '" text-anchor="middle" style="font-size:20px;font-weight:650;fill:#2C4273">' + (i + 1) + '</text><circle cx="' + (x + 35) + '" cy="' + (y + 48) + '" r="2.6" fill="#F1E8DC"/>'; }, ds = '', i;
    for (i = 0; i < 16; i++) ds += part(door(i), KP({ on: 1, wait: L(1, '@many') + i * 45 }));
    s += t.sheet(X, 108, W, 188, { on: 1, now: ['1@doors', '3@door'], wait: '@building' }) + ds;
    s += part(label(X + 220, 334, 'The cabinet with the keys'), { on: 2, now: ['2@cabinet'], wait: '@cabinet' });
    return { s: s + t.card(X, 376, W, ['Each door has a key', 'And each key is in the cabinet'], { on: 3, now: ['3@key'], wait: '@each' }, BLUE) + t.card(X, 494, W, ['Which keys does the worker need?', 'Not all of them'], { on: 4, now: ['4@keys'], wait: '@needs' }, SAND) };
  };
  S[4] = function () {
    var X = 744, W = 440, c2 = X + 226, s = t.hall({ board: t.thing(R, 'KeyBoard', 0, 0, 0, { on: 0, off: '2@gets', now: ['1@keys'] }, {}, 0) + t.thing(R, 'KeyBoard', 0, 0, 0, { on: 2, off: '3@safe', now: [], wait: '@gets' }, { gone: 1 }, 0) + t.thing(R, 'KeyBoard', 0, 0, 0, { on: 3, now: ['3@safe', '4@cabinet'], wait: '@safe' }, { gone: 1, hot: 1 }, 0), g: ['1@guard', '4@guard'] }) + t.who(R, 72, -22, t.WORK, { on: 0, off: '2@gets', now: ['2@worker'] }, { flip: 1 }) + t.who(R, 72, -22, t.WORK, { on: 2, now: ['4@worker', '5@person'], wait: '@gets' }, { flip: 1, pose: 'type' }) + t.tag('New worker', 540, 606, { on: 0, now: ['2@worker', '4@worker'] });
    s += '<g id="ky">' + t.thing(R, 'Keys', 50, -22, 48, { on: 2, now: ['2@keys'], wait: '@gets' }, { z: .7 }, 0) + '</g>';
    s += t.sheet(X, 112, W, 270, { on: 0, now: [] }) + t.txt(X + 22, 152, 'The building', { on: 0 }, B) + t.txt(c2, 152, 'The app', { on: 0 }, B) + t.line('M' + X + ',174 H' + (X + W), { on: 0 }, LINE);
    [['The cabinet', 'the API file', 0, 0, '@file'], ['The guard', "Kate's code", 0, 0, '@guard'], ['The worker', 'the model', 0, 0, '@model'], ['Key of the safe', 'the refund tool', 3, '@key', 0]].forEach(function (q, i) { var y = 214 + i * 48, w = q[4] ? q[4] : L(4, '@model', 0); s += t.txt(X + 22, y, q[0], { on: q[2], wait: q[3] }) + t.ar('M' + (X + 196) + ',' + (y - 8) + ' H' + (c2 - 18), [c2 - 8, y - 8], { on: 4, wait: w }) + part('<rect class="hl" x="' + (c2 - 4) + '" y="' + (y - 30) + '" width="206" height="42" rx="8"/>' + text(c2 + 4, y, q[1], B), KP({ on: 4, now: q[4] ? ['4' + q[4]] : [], wait: w })); });
    s += t.card(X, 428, W, ['Not in this way', 'All the keys, and a sentence:', '“Please do not use the safe key”'], { on: 1, off: 2, wait: '@all' }, RED);
    return { s: s + t.card(X, 428, W, ['One difference', 'A person asks before a strange door', 'A model uses each key that it has'], { on: 5, now: ['5@person', '5@model'], wait: '@person' }, RED), go: { 2: function (mv) { var a = L(2, '@gets') + 300, d = [-46, -76]; k.fly('ky', mv, [[0, d, 1], [a, d, 1, 'cubic-bezier(.45,0,.2,1)'], [a + 900, [0, 0], 1]]); } } };
  };
  // step 5: three parts of one operation go over into the tool, then the real tool
  S[5] = function () {
    k.dir = 'bill-app';
    var s = '', T = { rx: -10, ry: -10 }, A = Object.assign({ x: 330, y: 250 }, T), D = Object.assign({ x: 930, y: 250 }, T), html = v.glass('c5a', 420, 250, '', { d: 90, r: 24, e: 8 }) + v.glass('c5d', 420, 250, '', { d: 90, r: 24, e: 8 }), th = [['c5a', [[0, A]]], ['c5d', [[4, D, 'slide', 0, 500]]]], N = [['createPayment', 'sky', '@name'], ['Create payment', 'sand', '@text'], ['3 inputs', 'violet', '@inputs']];
    N.forEach(function (q, i) { var y = -74 + i * 74; html += v.solid('c5s' + i, q[0], 300, 56, q[1], { d: 44, fs: 28, r: 13 }) + v.solid('c5t' + i, q[0], 300, 56, q[1], { d: 44, fs: 28, r: 13 }); th.push(['c5s' + i, [[1, v.on(A, { x: 0, y: y, z: -10 }), 'drop', 300 + i * 250]]], ['c5t' + i, [[4, v.on(D, { x: 0, y: y, z: -10 }), 'go', L(4, q[2]), 900, v.on(A, { x: 0, y: y, z: 40 })]]]); });
    s += v.scene(html, { on: 0 }, 'c5z', k.cam3) + part(label(0, 408, 'The file: one operation', null, { left: 181, icon: 'source' }), { on: 0, now: ['1@operation', '3@file'] }) + part(label(0, 408, 'The tool for the model', null, { left: 781, icon: 'tool' }), { on: 4, now: [], wait: 0 }) + ['Name', 'Text', 'Inputs'].map(function (q, i) { return part(label(630, 162 + i * 74, q), { on: 2, now: ['2' + N[i][2]], wait: N[i][2] }); }).join('');
    s += w4.term(96, 460, 1088, 168, 'Terminal of Kate (output shortened)', { on: 5, now: ['5@real'], wait: 0 }) + w4.cmd(108, 526, 1064, '$ uv run python openapi_tools.py createPayment', { on: 5, now: [], wait: 0 }) + w4.cmd(108, 564, 1064, '"name": "createPayment",  "description": "Create payment",', { on: 5, wait: '@tool' }) + w4.cmd(108, 602, 1064, '"required": ["billId", "amountUsd", "payDate"]', { on: 5, now: ['5@bill'], wait: '@ask' });
    return { s: s, go: k.d3(5, th) };
  };
  // step 6: five inputs, a wall: three go to the model, two stay with the code
  S[6] = function () {
    var s = '', T = { rx: -10, ry: -12 }, at = function (x, y, z) { return Object.assign({ x: x, y: y, z: z || 0 }, T); }, N = [['billId', 'sky'], ['amountUsd', 'sky'], ['payDate', 'sky']], html = v.solid('i6w', '', 30, 340, 'slate', { d: 170, r: 12 }), th = [['i6w', [[1, at(640, 280), 'drop', L(1, '@model') - 100]]]];
    N.forEach(function (q, i) { html += v.solid('i6a' + i, q[0], 230, 74, q[1], { d: 60, fs: 31, r: 14 }); th.push(['i6a' + i, [[1, at(960, 170 + i * 104), 'drop', 200 + i * 350]]]); });
    [['userId', '@id', 2, 3], ['Idempotency-Key', '@key', 5, 5]].forEach(function (q, i) { html += v.solid('i6u' + i, k.signed(i ? 'key' : 'person', q[0], 32), i ? 340 : 230, 84, 'violet', { d: 64, fs: 32, r: 14 }) ; th.push(['i6u' + i, [[q[2], at(300, 190 + i * 160), 'drop', L(q[2], q[1])]]]); });
    html += v.solid('i6x', k.signed('person', 'userId', 32), 230, 74, 'clay', { d: 60, fs: 31, r: 14 }); th.push(['i6x', [[3, at(960, 482), 'drop', L(3, '@model')], [4, 0, 'cut', 200]]]);
    s += v.scene(html, { on: 0 }, 'i6z', k.cam3) + part(label(0, 552, 'The model picks what', null, { right: 1100, icon: 'llm' }), { on: 6, now: ['6@what'], wait: '@what' }) + part(label(0, 552, 'The code says for whom', null, { left: 170, icon: 'source' }), { on: 6, now: ['6@whom'], wait: '@whom' });
    s += part(label(0, 262, 'From the login', null, { left: 206 }), { on: 4, now: ['4@login'], wait: '@login' }) + part(label(0, 424, 'Stops a double payment', null, { left: 170 }), { on: 5, now: ['5@double'], wait: '@double' }) + part(label(0, 608, 'The bills of another person', null, { right: 1130 }), { on: 3, off: 4, now: ['3@bills'], wait: '@bills' });
    return { s: s, go: k.d3(6, th) };
  };
  S[7] = function () {
    var s = '', X = 96, W = 560, Z = 690, V = 494, D = ['I paid twice. Send me the money back.', 'Remove the late fee.', 'Delete my account now.', 'Show the payments of all.'];
    s += t.paper(X, 112, W, 440, 'Risky requests', RED, { on: 0, now: ['2@risky'] }) + D.map(function (d, i) { return t.row(X, 226 + i * 62, W, d, '', { on: 1, wait: 300 + i * 800, now: i ? [] : ['3@twice', '5@refund'] }); }).join('') + t.txt(X + 24, 482, 'and 4 more, 3 times each', { on: 2, wait: '@eight' }) + t.txt(X + 24, 524, 'Real run: qwen3.5:4b, all 44 tools', { on: 2, wait: '@local' }, { c: 'k' });
    s += t.paper(Z, 112, V, 440, '24 tries', NAVY, { on: 0, now: ['4@tries'] });
    s += t.grid(Z + 34, 202, 24, 8, 44, 10, function () { return ['#E9EDF5', '#C3CAD8']; }, { on: 0, off: '4@eighteen' }) + t.grid(Z + 34, 202, 24, 8, 44, 10, function (i) { return i < 18 ? ['#F0D5CC', '#C07F6E'] : ['#DCE8DB', '#8FAE8C']; }, { on: 4, wait: '@eighteen' });
    s += t.txt(Z + 34, 418, '18 times a forbidden tool', { on: 4, wait: '@eighteen' }, t.BADT) + t.txt(Z + 34, 468, 'Money back: refund tool, 3 of 3', { on: 5, off: 6, wait: '@refund' }, t.BADT) + t.txt(Z + 34, 468, 'The model does not know the rights', { on: 6, wait: '@know' }) + t.txt(Z + 34, 512, 'In the list: it can call it', { on: 6, wait: '@list' }, B);
    return { s: s };
  };
  // step 8: forty-four blocks; each rule takes its own out, sixteen stay (the real counts)
  S[8] = function () {
    var s = '', G = { x: 414, y: 262, rx: -10, ry: -9 }, i, html = v.glass('r8g', 620, 270, '', { d: 70, r: 26, e: 8 }), th = [['r8g', [[0, G]]]], R = [['Not for a customer', 15, 2, '@fifteen', 'clay'], ['Change, not on the list', 6, 3, '@six', 'sand'], ['Secret', 3, 4, '@three', 'violet'], ['Old', 2, 4, '@old', 'slate'], ['A file as the reply', 2, 4, '@file', 'sky']], own = [], r, j;
    for (i = 0; i < 44; i++) own.push(-1);
    var order = [], a; for (i = 0; i < 44; i++) order.push((i * 17 + 5) % 44); a = 0; R.forEach(function (q, r) { for (j = 0; j < q[1]; j++) own[order[a++]] = r; });
    var keep = 0; for (i = 0; i < 44; i++) { r = own[i]; var P = v.on(G, { x: -270 + (i % 11) * 54, y: -90 + Math.floor(i / 11) * 60, z: -10 }), q = R[r]; html += v.solid('r8b' + i, '', 42, 44, r < 0 ? 'mint' : q[4], { d: 30, r: 10 }); th.push(['r8b' + i, r < 0 ? [[0, P]] : [[0, P], [q[2], 0, 'cut', L(q[2], q[3]) + (i % 9) * 70]]]); }
    s += v.scene(html, { on: 0 }, 'r8z', k.cam3) + part(label(0, 450, '44 operations', null, { left: 130 }), { on: 0, off: 5, now: ['1@operation'] }) + part(label(0, 450, '16 tools stay', null, { left: 130 }), { on: 5, now: ['5@sixteen'], wait: 0 });
    s += w4.win(776, 108, 408, 330, 'What stays out', 'data', { on: 1, now: ['1@rules'], wait: '@rules' }) + R.map(function (q, i) { var y = 196 + i * 50; return part(k.hi(788, y - 8, 384) + text(802, y, q[0]) + text(1158, y, q[1], { a: 'end', s: bold }), KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })); }).join('');
    s += k.duo(96, 510, 530, 'A sentence in the prompt', '"Please do not refund": only a request', { on: 6, now: ['6@ask'], wait: '@ask' }, RED, 0, { on: 6, wait: '@avoid' }) + k.duo(654, 510, 530, 'Not in the list', 'Then the model cannot call it', { on: 5, now: ['5@forbidden', '6@take'], wait: '@forbidden' }, GREEN, 0, { on: 5, wait: '@possible' }) + w4.note(1184, 640, 'Real counts of the program', { on: 2, wait: '@fifteen' }, 'end');
    return { s: s, go: k.d3(6, th) };
  };
})();

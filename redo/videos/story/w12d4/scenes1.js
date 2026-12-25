/* Steps 1 to 9: the fee, the search, the two gates, the two designs, the second gate, the cloakroom. */
(function () {
  var k = KIT, S = k.S, z = k.z, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = z.B, KP = z.KP, L = z.L, RED = z.RED, OK = z.OK, NO = z.NO, draw = k.draw, BLUE = '#8DA3C4', TEAL = '#5E9698', VIO = '#84749B', X = 96, W = 1088;
  var gate = z.gate = function (x, y, w, h, title, sub, o) { return z.gh(x, y, w, h, o) + part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/><path d="M' + (x + w / 2 - 34) + ',' + (y + 20) + ' v42 M' + (x + w / 2 + 34) + ',' + (y + 20) + ' v42" stroke="' + NAVY + '" stroke-width="5" stroke-linecap="round"/><path d="M' + (x + w / 2 - 28) + ',' + (y + 33) + ' h56 M' + (x + w / 2 - 28) + ',' + (y + 49) + ' h56" stroke="#8DA3C4" stroke-width="4"/>' + text(x + w / 2, y + 98, title, { a: 'middle', s: B.s }) + (sub ? text(x + w / 2, y + 130, sub, { a: 'middle' }) : ''), KP(o)); };

  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Zoe', app: 'Helper', x: 236, y: 112, w: 420, h: 480, nx: 148, ny: 450 }), Z = 700, V = 484;
    s += C.who({ on: 0, now: ['1@zoe'] }) + C.win({ on: 0, now: ['1@helper'] }) + C.q(196, ['How much is the late fee?'], { on: 0, now: ['2@customer', '2@fee'] }) + C.a(272, ['The late fee is $30.'], { on: 2, now: ['2@thirty', '3@answer'], wait: '@says' });
    s += z.sheet(Z, 112, V, 220, { on: 0, now: ['3@model'] }) + z.txt(Z + 26, 158, 'Where does the fee come from?', { on: 0 }, B) + part(k.page(Z + 62, 220, .9), KP({ on: 0, now: [] })) + z.txt(Z + 110, 228, 'From a page?', { on: 3, wait: '@sounds' }) + z.net(Z + 62, 290, .34, 'n1', { on: 0 }, 0) + z.txt(Z + 110, 298, 'Invented by the model?', { on: 3, now: ['3@invent'], wait: '@model' }, { s: NO });
    s += z.tile(Z, 366, V, 104, 'chat', 'The words of the helper', ['count as the words of the company'], { on: 4, now: ['4@helper', '4@company'], wait: '@words' }) + z.tile(Z, 504, V, 104, 'serve', 'An airline', ['had to honor a wrong refund rule'], { on: 5, now: ['5@airline', '5@refund'], wait: '@airline' });
    return { s: s };
  };

  S[2] = function () {
    var s = '', w = 526, Z = 658;
    s += z.sheet(X, 112, w, 390, { on: 0, now: ['1@know', '1@answer'] }) + z.msg(X + 40, 150, ['The late fee is $30.'], { on: 0 }) + z.ar('M' + (X + 160) + ',206 V262', [X + 160, 274], { on: 1, wait: '@comes' }, NAVY, { a: 90 }) + part(k.page(X + 160, 352, 2.4), KP({ on: 0, now: ['1@page'] })) + z.txt(X + 250, 340, ['Does a real page', 'say this?'], { on: 1, wait: '@real' }, B) + z.txt(X + 250, 188, '', { on: 0 });
    s += z.sheet(Z, 112, w, 390, { on: 0, now: ['2@helper', '2@answer'] }) + z.msg(Z + 40, 150, ['Can I pay with Bitcoin?'], { on: 0 }, { fill: '#DCE5F4' }) + z.ar('M' + (Z + 160) + ',206 V262', [Z + 160, 274], { on: 2, wait: '@page' }, NAVY, { a: 90 }) + part('<rect x="' + (Z + 112) + '" y="288" width="96" height="130" rx="9" fill="#fff" stroke="' + RED + '" stroke-width="2.4" stroke-dasharray="9 8"/>' + text(Z + 160, 362, '?', { a: 'middle', s: B.s }), KP({ on: 0, now: ['2@page'] })) + z.txt(Z + 250, 340, ['No page has', 'the answer'], { on: 2, wait: '@page' }, B);
    s += z.ltag('Where is it from?', X, 566, { on: 1, now: ['1@comes'], wait: '@comes' }) + z.ltag('What must the helper do?', Z, 566, { on: 2, now: ['2@do'], wait: '@must' });
    return { s: s };
  };

  S[3] = function () {
    var s = '', w = 300, D = [['late-fees.md', 1], ['autopay.md', 1], ['staff-fee-waivers.md', 0]];
    s += z.win(X, 112, w, 390, 'Pages', 'data', { on: 0, now: ['1@pages'] }) + D.map(function (q, i) { var y = 180 + i * 104; return part('<rect class="hl" x="' + (X + 14) + '" y="' + (y - 6) + '" width="' + (w - 28) + '" height="92" rx="12"/><rect x="' + (X + 20) + '" y="' + y + '" width="' + (w - 40) + '" height="80" rx="9" fill="#fff" stroke="#AEB8CB" stroke-width="1.4"/>' + k.small(X + 34, y + 28, q[0]), KP({ on: 0, now: i === 2 ? ['4@pages'] : ['2@pages'] })) + z.note(X + 34, y + 62, q[1] ? 'a page for customers' : 'a page for the staff', { on: 0, off: '2@pieces' }) + [0, 1, 2].map(function (j) { return part('<rect x="' + (X + 34 + j * 80) + '" y="' + (y + 42) + '" width="68" height="26" rx="6" fill="' + (q[1] ? '#DCE5F4' : '#F1F3F7') + '" stroke="' + (q[1] ? BLUE : '#C3CAD8') + '" stroke-width="1.4"/>', KP({ on: 2, wait: L(2, '@pieces') + (i * 3 + j) * 70 })); }).join('') + (q[1] ? '' : z.badge(X + w - 34, y + 20, 0, { on: 4, wait: '@only' })); }).join('');
    s += z.ltag('A chunk with its id', X, 566, { on: 2, now: ['2@chunk', '3@id'], wait: '@chunk' });
    s += z.ar('M408,307 H452', [464, 307], { on: 5, wait: '@finds' }) + z.paper(476, 112, 330, 390, 'Found for this question', NAVY, { on: 0, now: ['5@finds', '5@chunks'] }) + ['[late-fees.md#1]', '[late-fees.md#0]', '[autopay.md#2]', '[late-fees.md#2]'].map(function (t, i) { return part(k.hi(488, 226 + i * 66, 306) + k.mono(504, 234 + i * 66, t), { cls: 'code', on: i ? 5 : 3, wait: i ? L(5, '@finds') + i * 160 : L(3, '@name'), now: i ? [] : ['3@name', '6@id'] }); }).join('');
    s += z.ar('M818,307 H862', [874, 307], { on: 5, wait: '@reads' }) + z.win(886, 112, 298, 390, 'The model', 'model', { on: 0, now: ['5@model', '6@model'] }) + z.net(1035, 260, .85, 'n3', { on: 0 }, 0) + z.txt(910, 390, 'The late fee is $30.', { on: 6, wait: '@sentence' }) + part(k.hi(900, 428, 270) + k.mono(910, 436, '[late-fees.md#1]'), { cls: 'code', on: 6, now: ['6@id'], wait: '@id' });
    s += z.ltag('Each sentence ends with an id', 700, 566, { on: 6, now: ['6@end'], wait: '@end' });
    return { s: s };
  };

  // the path with its two gates. t: the time of each part
  z.path = function (Y, t) {
    var h = 152, w = [140, 186, 190, 186, 166], x = [], i, s = '', c = X, ar = function (j) { return z.ar('M' + (x[j] + w[j] + 7) + ',' + (Y + 76) + ' H' + (x[j + 1] - 19), [x[j + 1] - 7, Y + 76], { on: 0 }); };
    for (i = 0; i < 5; i++) { x.push(c); c += w[i] + 55; }
    z.path.x = x; z.path.w = w;
    s += z.tile(x[0], Y, w[0], h, '', 'Question', ['late fee?'], t.q) + ar(0) + gate(x[1], Y, w[1], h, 'Gate 1', 'close enough?', t.g1) + ar(1);
    return s + z.tile(x[2], Y, w[2], h, 'model', 'The model', ['names its', 'chunk'], t.m) + ar(2) + gate(x[3], Y, w[3], h, 'Gate 2', 'chunk found?', t.g2) + ar(3) + z.tile(x[4], Y, w[4], h, 'chat', 'Answer', ['with its', 'chunk'], t.a);
  };

  S[4] = function () {
    var s = z.path(124, { q: { on: 0 }, g1: { on: 0, now: ['1@checks', '2@gate'] }, m: { on: 0, now: ['2@model', '4@model'] }, g2: { on: 0, now: ['1@checks', '4@gate'] }, a: { on: 0 } }), a = z.path.x[1] + 93, b = z.path.x[3] + 93;
    s += z.ar('M' + a + ',286 V352', [a, 364], { on: 3, wait: '@refuses' }, RED, { a: 90 }) + z.paper(X, 376, 526, 122, 'No chunk is close enough', RED, { on: 0, now: ['3@refuses', '3@call'] }) + z.txt(X + 24, 474, 'Refuse, with no model call', { on: 3, wait: '@refuses' }, { s: NO });
    s += z.ar('M' + b + ',286 V352', [b, 364], { on: 5, wait: '@refuses' }, RED, { a: 90 }) + z.paper(658, 376, 526, 122, 'No chunk, or a wrong one', RED, { on: 0, now: ['5@answer', '5@refuses'] }) + z.txt(682, 474, 'Refuse', { on: 5, wait: '@refuses' }, { s: NO });
    s += z.ltag('Name the chunk, or refuse', X, 574, { on: 6, now: [6], wait: '@name' });
    return { s: s };
  };

  S[5] = function () {
    var s = '', w = 526, Z = 658;
    s += z.win(X, 112, w, 250, 'Feature 1: quotes', 'chat', { on: 0, now: ['2@feature'] }) + z.txt(X + 26, 216, 'The late fee is $30.', { on: 2, wait: '@claim' }) + z.ar('M' + (X + 280) + ',208 H' + (X + 340), [X + 352, 208], { on: 2, wait: '@ties' }) + part(k.page(X + 430, 240, 2.6), KP({ on: 0, now: ['2@page'] })) + z.txt(X + 26, 316, 'a claim with its quote', { on: 2, wait: '@quote' }, B);
    s += z.code(Z, 112, w, 'Feature 2: a fixed JSON shape', [['{', 3, [], '@forces'], ['  "answer": ' + k.tok.s('"The fee is $30."') + ',', 3, [], L(3, '@forces') + 200], ['  "sources": [' + k.tok.s('"late-fees.md#1"') + ']', 3, [], L(3, '@forces') + 400], ['}', 3, [], L(3, '@forces') + 600]], { on: 0, now: ['1@shape', '3@shape'] }, 43);
    s += z.sheet(X, 408, W, 200, { on: 0, now: ['5@both'] }) + z.txt(X + 26, 456, 'One request to Claude', { on: 0 }, B) + z.chain(X + 26, 536, [['Quotes', { on: 4, now: ['5@both'], wait: '@pause' }], ['Fixed shape', { on: 4, now: ['5@both'], wait: '@guess' }], ['What happens?', { on: 5, now: ['5@happens'], wait: '@what' }]]);
    return { s: s };
  };

  S[6] = function () {
    var s = '', c1 = X + 26, c2 = X + 330, c3 = X + 700;
    s += z.sheet(X, 112, W, 92, { on: 0, now: ['1@error'] }) + z.txt(X + 26, 166, 'Quotes and a fixed shape in one request', { on: 0 }) + z.txt(X + 700, 166, 'Error 400', { on: 1, wait: '@error' }, { s: NO }) + z.badge(X + W - 40, 158, 0, { on: 1, wait: '@error' });
    s += z.sheet(X, 238, W, 300, { on: 0, now: ['2@designs'] }) + part('<path class="rule" d="M' + X + ',302 H' + (X + W) + '"/>', KP({ on: 0 })) + part('<rect class="hl" x="' + (c2 - 20) + '" y="246" width="336" height="284" rx="10"/>' + text(c2, 280, 'Design 1', B), KP({ on: 0, now: ['3@first'] })) + part('<rect class="hl" x="' + (c3 - 20) + '" y="246" width="392" height="284" rx="10"/>' + text(c3, 280, 'Design 2', B), KP({ on: 4, wait: '@second', now: ['4@second', '6@second'] }));
    s += [['Who names the source', 'Claude', '@claude', 'the model writes ids', '@ids'], ['Who checks it', 'Claude', '@citations', 'her own code', '@code']].map(function (q, i) { var y = 352 + i * 62; return z.txt(c1, y, q[0], { on: 0 }) + z.txt(c2, y, q[1], { on: 3, wait: q[2] }) + z.txt(c3, y, q[3], { on: 4, wait: q[4] }); }).join('') + z.txt(c1, 476, 'Runs on', { on: 0 }) + z.txt(c2, 476, 'Claude only', { on: 3, wait: '@only' }) + z.txt(c3, 476, 'her Mac too, a test is free', { on: 5, wait: '@local' }, { s: OK });
    s += z.ltag('Zoe takes design 2', X, 592, { on: 6, now: ['6@takes'], wait: '@takes' }) + z.ltag('She writes down why', X + 320, 592, { on: 6, now: ['6@reason'], wait: '@writes' }) + z.badge(c3 + 330, 272, 1, { on: 6, wait: '@design' });
    return { s: s };
  };

  S[7] = function () {
    var s = '', Z = 560, V = 624;
    s += z.win(X, 112, 420, 220, 'The answer', 'chat', { on: 0, now: ['1@answer'] }) + z.txt(X + 26, 218, 'The late fee is $30.', { on: 0 }) + part(k.hi(X + 14, 266, 392) + k.mono(X + 26, 274, '[late-fees.md#1]'), { cls: 'code', on: 0, now: ['1@names', '3@name'] });
    s += z.net(X + 90, 440, .85, 'n7', { on: 0, now: ['1@model'] }, 0) + z.txt(X + 190, 432, ['A model can also', 'invent a name'], { on: 1, wait: '@invent' }, { s: NO });
    s += [['1', 'Does it name a chunk at all?', '3@first', '@first', 'A simple pattern can check it', 4, '@pattern', '4@pattern'], ['2', 'Did the search find this chunk?', '5@second', '@second', 'Only her own code can check it', 6, '@knows', '6@code']].map(function (q, i) { var y = 112 + i * 256, b = i ? 5 : 3; return z.sheet(Z, y, V, 226, { on: b, now: [q[2], q[7]] }) + part('<circle cx="' + (Z + 52) + '" cy="' + (y + 60) + '" r="26" fill="#DCE5F4" stroke="' + BLUE + '" stroke-width="1.8"/>' + text(Z + 52, y + 68, q[0], { a: 'middle', s: B.s }), KP({ on: b })) + z.txt(Z + 98, y + 68, q[1], { on: b, wait: q[3] }, B) + z.ltag(q[4], Z + 98, y + 150, { on: q[5], now: [q[7]], wait: q[6] }); }).join('');
    s += z.ltag('Gate 2: two questions', X, 560, { on: 2, now: ['2@gate'], wait: '@gate' });
    return { s: s };
  };

  // the cloakroom. a ticket from the front
  var R = { x: 350, y: 396, f: 1.42 }, H = 33 * R.f;
  z.ticket = function (x, y, num, sub, o, bad) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="224" height="104" rx="15"/><path d="M' + (x + 10) + ',' + y + ' h190 a10,10 0 0 1 10,10 v22 a13,13 0 0 0 0,26 v22 a10,10 0 0 1 -10,10 h-190 a10,10 0 0 1 -10,-10 v-22 a13,13 0 0 0 0,-26 v-22 a10,10 0 0 1 10,-10 Z" fill="' + (bad ? '#F6E9E4' : '#EAF1E8') + '" stroke="' + (bad ? RED : GREEN) + '" stroke-width="1.8"/><text x="' + (x + 105) + '" y="' + (y + 44) + '" text-anchor="middle" style="font-size:32px;font-weight:650;fill:#1F2A44">' + num + '</text>' + text(x + 105, y + 74, sub, { a: 'middle' }), KP(o)); };
  var place = function (gone, now) {
    var c = z.at(R, 14, -8), q = z.at(R, 22, -8), d = z.at(R, 10, 18), a = gone ? { on: 0, now: now } : { on: 0, now: now };
    return { a: a, c: c, d: d, back: part(k.under(R.x, R.y, 104, 66, R.f) + draw('CloakRoom', R.x, R.y, R.f, gone ? { gone: 3 } : {}), KP({ on: 0, now: [] })),
      clerk: part(k.halo(d[0], d[1], 44, 22) + draw('Crew', d[0], d[1], R.f, { job: 'fit' }), { on: 0, now: now }), desk: part(k.halo(c[0], c[1], 74, 38) + draw('ShopCounter', c[0], c[1], R.f), KP({ on: 0 })) + part(draw('GuestList', q[0], q[1] - H, R.f), KP({ on: 0 })) };
  };

  S[8] = function () {
    var p = place(1, ['1@cloakroom', '3@clerk']), g = z.at(R, 76, -12), t = z.at(R, -6, -8), Z = 720, V = 464, s = p.back;
    s += part(draw('CloakRoom', R.x, R.y, R.f), KP({ on: 2, off: '4@gets', wait: L(2, '@clerk') + 300 })) + p.clerk + p.desk + z.person('Zoe', g[0], g[1], R.f, { on: 0, now: ['2@zoe', '4@zoe'] }, { flip: 1 }, 0) + z.tag('Zoe', g[0], g[1] + 36, { on: 0, now: ['2@zoe'] });
    s += part(draw('CoatFold', t[0], t[1] - H, R.f * 1.2), KP({ on: 0, off: '2@clerk' })) + part(draw('CoatFold', t[0], t[1] - H, R.f * 1.2), KP({ on: 4, wait: L(4, '@gets') + 300 }));
    s += z.gh(Z, 116, 210, 90, { on: 2 }) + z.ticket(Z, 116, '27', 'ticket of Zoe', { on: 2, now: ['2@ticket', '3@number'], wait: '@ticket' }) + z.ltag('A number', Z + 250, 161, { on: 2, now: ['2@number'], wait: '@number' });
    s += z.paper(Z, 246, V, 270, 'The list of the evening', NAVY, { on: 0, now: ['3@list', '4@list'] }) + [25, 26, 27, 28].map(function (n, i) { return z.row(Z, 340 + i * 46, V, 'Ticket ' + n, 'coat ' + (i + 1), { on: 0, now: i === 2 ? ['4@number'] : [] }); }).join('') + z.badge(Z + V / 2 + 20, 424, 1, { on: 4, wait: '@list' });
    s += z.ltag('In the list: the coat comes back', Z, 574, { on: 4, now: ['4@gets'], wait: '@gets' }) + z.tag('The cloakroom of a theatre', 330, 612, { on: 0, now: ['1@theatre'] });
    return { s: s };
  };

  S[9] = function () {
    var p = place(0, ['3@clerk']), g = z.at(R, 76, -12), Z = 700, s = p.back + p.clerk + p.desk, f = [['Guest', { top: '#7C93A3', topD: '#637987', hair: '#8C9099' }, 1, 2], ['Guest', { top: '#A8604F', topD: '#8E4F41', hair: '#2F2624', beard: 1 }, 2, 4], ['Guest', { top: '#4C5B7A', topD: '#3B4863', hair: '#C2A27E', beard: 1 }, 4, 99]];
    s += f.map(function (q, i) { var o = { on: i ? q[2] : 0, now: [q[2] + '@guest'] }; if (i < 2) o.off = i ? '4@third' : '2@another'; if (i) o.wait = L(q[2], i > 1 ? '@third' : '@another') + 400; return part(k.halo(g[0], g[1], 44, 21) + draw('Figure', g[0], g[1], R.f, Object.assign({ flip: 1 }, q[1])), o); }).join('') + z.tag('Guest', g[0], g[1] + 36, { on: 0, now: ['1@guest'] });
    s += [['none', 'no ticket', '@ticket', 1, '1@ticket', 'No ticket at all', 1, '@coat'], ['31', 'on paper', '@number', 2, '2@paper', 'Not in the list', 3, '@says'], ['84', 'last week', '@ticket', 4, '4@week', 'Not in the list of today', 5, '@answer']].map(function (q, i) { var y = 112 + i * 160; return z.sheet(Z, y, 484, 132, { on: q[3], now: [q[4]], wait: q[2] }) + z.ticket(Z + 20, y + 21, q[0], q[1], { on: q[3], now: [], wait: q[2] }, 1) + z.txt(Z + 250, y + 58, i < 2 ? q[5] : 'Not in the list', { on: q[6], wait: q[7] }, B) + z.txt(Z + 250, y + 100, 'no coat', { on: q[6], wait: L(q[6], q[7]) + 200 }, { s: NO }) + z.badge(Z + 446, y + 92, 0, { on: q[6], wait: L(q[6], q[7]) + 200 }); }).join('');
    s += z.tag('Only the list of this evening counts', 340, 612, { on: 5, now: ['5@list'], wait: '@list' });
    return { s: s };
  };
})();

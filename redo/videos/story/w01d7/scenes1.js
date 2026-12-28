/* Steps 1 to 8: the four messages, the bare call, the van and the guard, the four parts, the bill, the wait */
(function () {
  var k = KIT, S = k.S, w = k.work, u = k.dv, KP = w.KP, part = k.part, label = k.label, text = k.text, draw = k.draw, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, C = k.tokd, RED = w.RED, G = w.G, BADT = w.BAD, at = w.at;
  var L = function (b, x, d) { return k.when(b, x, 0) + (d || 0); };
  var bar = function (x, y, W, h, c, s, o, f) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (W + 10) + '" height="' + (h + 10) + '" rx="10"/><rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + h + '" rx="7" fill="' + c + '" stroke="#8793AC" stroke-width="1"/>' + (s ? text(x + W / 2, y + h / 2 + 8, s, Object.assign({ a: 'middle' }, f)) : ''), KP(o)); };
  var INS = '#C3D3EE', PAGE = '#CBE5E1', QU = '#9DB3DC', ANS = '#C9DDCB', TIME = '#E6CFC7';

  // step 2: Max, his bot on a phone, the chat of the team
  S[2] = function () {
    var s = '', X = 560, W = 624;
    s += w.phone(88, 106, 238, { on: 0, now: ['1@bot'] }, { name: 'PayRiver' }) + w.chat(88, 106, 238, [{ me: 1, t: 'When is my payment late?', o: { on: 0 } }, { t: 'After six in the evening.', o: { on: 1, wait: '@company' } }]);
    s += w.who('Max', 452, 460, 2, { on: 0, now: ['1@max'] });
    s += w.win(X, 106, W, 478, 'Team chat', 'chat', { on: 2, now: ['2@four'], wait: '@four' }) + part(text(X + W - 24, 136, '4 new', { a: 'end', s: 'font-weight:650;fill:#2F6FE0' }), KP({ on: 2, wait: '@four+200' }));
    [['Finance', 'Why is the bill for the model so high?', 3], ['A customer', 'The bot is slow.', 4], ['Support', 'One answer was wrong. Why?', 5], ['Security', 'A help page gives orders to the bot.', 6]].forEach(function (r, i) {
      s += u.duo(X + 20, 164 + i * 103, W - 40, r[0], r[1], { on: r[2], now: [r[2]], wait: 0 }, '#4680DB', 0, { on: r[2], wait: 250 });
    });
    s += part(label(X + W / 2, 622, 'The model is good. What is missing around it?'), { on: 7, now: ['7@missing'], wait: 0 });
    return { s: s, dy: 4 };
  };

  // step 3: one bare call
  S[3] = function () {
    var s = '', X = 96, W = 580, RX = 716, RW = 468;
    s += w.ide(X, 112, W, 236, 'bot.py', { on: 0, now: ['1@code'] });
    s += w.src(X + 12, 192, W - 24, 1, C.k('def') + ' ' + C.f('answer') + '(question):', { on: 0 }) + w.src(X + 12, 234, W - 24, 2, '    reply = ' + C.f('ask_model') + '(question)', { on: 0, now: ['2@sends'] }) + w.src(X + 12, 276, W - 24, 3, '    ' + C.f('show') + '(reply.text)', { on: 0, now: ['2@shows'] });
    s += part(k.halo(170, 560, 46, 22) + draw('Figure', 170, 560, 1.5, Object.assign({}, k.CAST.Max)), KP({ on: 0, now: ['1@max'] })) + w.card(276, 430, 400, ['One question in a demo', 'This code is enough'], { on: 3, now: ['3@enough'], wait: 0 }, GREEN) + w.card(276, 536, 400, ['Real customers', 'Four things are missing'], { on: 4, now: ['4@but'], wait: 0 }, RED);
    [['Cost', 'Nobody counts it', 4, '@cost'], ['Wait', 'Nobody measures it', 4, '@wait'], ['Record of each step', 'Nobody saves it', 5, '@record'], ['Checks', 'None before, none after', 6, '@nothing']].forEach(function (r, i) {
      var y = 112 + i * 132, o = { on: r[2], now: [r[2] + r[3]], wait: r[3] };
      s += u.duo(RX, y, RW, r[0], r[1], o, '#C07F6E', 0, o) + w.no(RX + RW - 34, y + 34, o);
    });
    return { s: s, dy: 6 };
  };

  // the yard: the floor centre g, the van on the road, the gate at its right end
  var g = { x: 400, y: 330, f: 1.62 }, pt = function (a, b, z) { return at(g, a, b, z); };
  var thing = function (name, a, b, o, f, r) { var p = pt(a, b); return part((r ? k.halo(p[0], p[1], r[0], r[1]) : '') + draw(name, p[0], p[1], g.f, f || {}), KP(o)); };
  var DR = { who: 'work', nr: 2, hat: 'cap' }, GU = { who: 'work', nr: 4, hat: 'cap', top: '#5E7F78', topD: '#4B6962', pose: 'stand', flip: 1 };
  var yard = function () { return part(k.under(g.x, g.y, 118, 70, g.f) + draw('VanYard', g.x, g.y, g.f, {}), KP({ on: 0 })); };

  // step 4: what the company watches
  S[4] = function () {
    var s = yard(), X = 760, W = 424;
    s += thing('ParcelBox', -96, 38, { on: 0 }) + thing('ParcelBox', -66, 44, { on: 0 });
    s += '<g id="van4">' + thing('PostVan', -14, -18, { on: 0, now: ['2@van', '4@fuel'] }, {}, [70, 34]) + '</g>' + thing('WashGate', 78, -52, { on: 0, now: ['7@gate'] });
    s += thing('Courier', 6, 44, { on: 2, now: ['2@driver', '6@driver'], wait: 0 }, Object.assign({}, DR, { pose: 'stand' }), [30, 14]) + thing('Courier', 104, 44, { on: 7, now: ['7@guard'], wait: '@guard' }, GU, [30, 14]);
    s += part(label(0, 168, 'Driver', null, { left: 520 }), { on: 2, now: ['2@driver'], wait: 0 }) + part(label(0, 606, 'Guard', pt(104, 44, -4), { left: 420 }), { on: 7, now: ['7@guard'], wait: '@guard' }) + part(label(0, 132, 'A small delivery company', null, { left: 96 }), { on: 0, now: ['1@company'] });
    // the trip book: in the hand of the driver, and its page with one line for each stop. Then the guard checks a parcel
    var bk = pt(6, 44, 24); s += part('<g transform="translate(' + (bk[0] + 17) + ' ' + bk[1] + ')"><rect x="-10" y="-13" width="20" height="27" rx="2.4" fill="#3B5B8C" stroke="#22344F" stroke-width="1.4"/><path d="M-5,-6 H5 M-5,-1 H5" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>', KP({ on: 6, wait: '@driver' }));
    s += part('<rect class="sheet" x="320" y="500" width="372" height="146" rx="10"/><path d="M340,542 h332" stroke="#C9D3E6" stroke-width="1.6"/>' + text(342, 531, "Trip book", B), KP({ on: 6, off: 7, wait: '@writes' }));
    [['8:10', 'Mill Street'], ['8:35', 'Lake Road'], ['9:05', 'Park Avenue']].forEach(function (r, i) { s += part(text(342, 574 + i * 29, r[0], { c: 'k' }) + text(420, 574 + i * 29, r[1]), KP({ on: 6, off: 7, wait: L(6, '@writes', 350) + i * 420 })); });
    s += thing('ParcelBox', 84, 30, { on: 7, now: ['7@parcel'], wait: '@guard' }) + (function (p) { return w.ok(p[0] + 34, p[1] + 14, { on: 7, wait: L(7, '@parcel', 500) }); })(pt(84, 30, 0));
    s += w.who('cu19', 180, 556, 1.35, { on: 3, now: ['3@owner', '4@owner', '5@owner'], wait: '@owner' }, 0, 'Owner');
    s += w.txt(X, 134, 'What the company watches', { on: 0, now: [] }, B);
    [['Fuel', 'Each trip costs money', 4, '@fuel', '@costs'], ['Time of the trip', 'A customer waits', 5, '@time', '@waits'], ['Trip book', 'One line for each stop', 6, '@writes', '@book'], ['Gate', 'Each parcel gets a check', 7, '@gate', '@checks']].forEach(function (r, i) {
      s += u.duo(X, 162 + i * 118, W, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', 0, { on: r[2], wait: r[4] });
    });
    var a4 = pt(-14, -18), b4 = pt(-56, -18), d4 = [b4[0] - a4[0], b4[1] - a4[1]], back = function () { k.fly('van4', false, [[0, d4, 1]]); }, here = function () { k.fly('van4', false, [[0, [0, 0], 1]]); };
    return { s: s, go: { 0: back, 1: back, 2: function (mv) { var a = L(2, '@van'); k.fly('van4', mv, [[0, d4, 1], [a, d4, 1, 'ease-in-out'], [a + 1200, [0, 0], 1]]); }, 3: here, 4: here, 5: here, 6: here, 7: here } };
  };

  // step 5: the false note and the list. The stranger puts the note on the parcel and goes
  var NOTE = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-19,0 L3,-11 L19,-3 L-3,8 Z" fill="#fff" stroke="#A0503F" stroke-width="1.6" stroke-linejoin="round"/><path d="M-10,0 L4,-7 M-4,3 L10,-4" stroke="#C07F6E" stroke-width="2" stroke-linecap="round"/></g>'; };
  S[5] = function () {
    var s = yard(), X = 760, W = 424, q = pt(26, 34, 15), h = pt(52, 52, 46), d = [h[0] - 12 - q[0], h[1] - q[1]], home = function () { k.fly('note5', false, [[0, [0, 0], 1]]); };
    s += thing('PostVan', -52, -18, { on: 0 }, {}, [70, 34]) + thing('WashGate', 78, -52, { on: 0, now: ['4@stays'] });
    s += thing('Courier', 18, 42, { on: 0, now: ['2@driver'] }, DR, [30, 14]) + thing('ParcelBox', 26, 34, { on: 0, now: ['1@parcel', '4@parcel'] }) + thing('Courier', 104, 44, { on: 0, now: ['3@guard'] }, GU, [30, 14]);
    s += thing('Figure', 52, 52, { on: 1, off: 2, now: ['1@stranger'], wait: '@stranger' }, { who: 'cu21', nr: 4, flip: 1 }, [30, 14]) + part(label(0, 164, 'A stranger', null, { left: 594 }), { on: 1, off: 2, now: ['1@stranger'], wait: '@stranger' }) + '<g id="note5">' + part(NOTE(q[0], q[1]), KP({ on: 1, now: [], wait: '@puts' })) + '</g>';
    s += part(label(496, 132, 'Driver'), { on: 0, now: ['2@driver'] }) + part(label(0, 606, 'Guard', pt(104, 44, -4), { left: 420 }), { on: 0, now: ['3@guard'] });
    s += u.duo(X, 118, W, 'Note on the parcel', '“Take this to 9 Dark Lane”', { on: 1, now: ['1@note'], wait: '@note' }, '#C07F6E', { c: 'badt' }, { on: 1, wait: '@take' });
    s += part(label(0, 132, 'The driver believes the note', null, { left: 96 }), { on: 2, now: ['2@believes'], wait: '@believes' });
    s += w.paper(X, 250, W, 236, 'List of the guard', NAVY, { on: 0, now: ['3@list'] }) + ['12 Mill Street', '4 Lake Road', '31 Park Avenue'].map(function (a, i) { return w.row(X, 342 + i * 50, W, a, '', { on: 0, now: [], wait: 0 }) + w.ok(X + W - 40, 334 + i * 50, { on: 3, wait: L(3, '@right') + i * 160 }); }).join('');
    s += u.duo(X, 516, W, '9 Dark Lane', 'Not on the list: it stays', { on: 3, now: ['3@new', 4], wait: '@new' }, '#C07F6E', { c: 'badt' }, { on: 3, wait: '@not' });
    return { s: s, go: { 0: home, 1: function (mv) { var a = L(1, '@puts', 200); k.fly('note5', mv, [[0, d, 1], [a, d, 1, 'ease-in-out'], [a + 800, [0, 0], 1]]); }, 2: home, 3: home, 4: home } };
  };

  // step 6: the four parts around the model
  // 3D diagrams: the bot of the opening and solid blocks. up: a block comes nearer for a moment when the voice says its word
  var v3 = k.low, GONE = { x: 640, y: 300, o: 0 }, CAM = [2600, '40% 30%'];
  var put = function (id, P) { v3.move(id, false, [[0, P]]); }, up = function (mv, id, P, a) { v3.move(id, mv, [[0, P], [a, P, v3.IO], [a + 320, Object.assign({}, P, { y: P.y - 7, z: (P.z || 0) + 60 }), v3.IO], [a + 900, P]]); };

  // the sign for the wait: a clock, only in this film (steps 6, 13 and 14); the shared set has none
  k.known.add('wait', 'Wait', '#C06A3C', '<g fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle r="6.6"/><path d="M0 -3.700 V0 L2.600 1.600"/></g>');
  S[6] = function () {
    var s = '', LX = 96, RX = 784, W = 400, Y = [112, 300], tag = function (x, y, t, o) { return w.note(x, y, t, o); };
    var R6 = [[LX, Y[0], 'Cost of each call', 'In the yard: the fuel', 2, '@cost', '#BBA7DB', 'Cost', 'violet', 556, 150], [RX, Y[0], 'Wait of the customer', 'In the yard: the time', 3, '@wait', '#8FAFE3', 'Wait', 'sky', 710, 150], [LX, Y[1], 'Trace', 'In the yard: the trip book', 4, '@trace', '#CDB88E', 'Trace', 'sand', 556, 366], [RX, Y[1], 'Check in your code', 'In the yard: the guard', 5, '@check', '#87BFA2', 'Check', 'mint', 710, 366]];
    R6.forEach(function (r) { s += u.duo(r[0], r[1], W, r[2], r[3], { on: r[4], now: [r[4] + r[5]], wait: r[5] }, r[6], { c: 'k' }, { on: r[4], wait: r[5] }); });
    s += v3.scene(v3.shade('b6s', 300, 40, .14) + k.bot1('b6') + R6.map(function (r, i) { return v3.solid('b6' + i, k.signed(['cost', 'wait', 'trace', 'guardrail'][i], r[7], 22), 116, 58, r[8], { d: 44, fs: 24, r: 16 }); }).join(''), { on: 0 }, 'b6c', CAM) + part(label(642, 440, 'Model, in the bot', null, { icon: 'llm' }), { on: 0, now: ['1@model'] });
    s += part(k.halo(170, 604, 40, 19) + draw('Figure', 170, 604, 1.3, Object.assign({}, k.CAST.Max)), KP({ on: 1, now: ['6@max'], wait: 200 }));
    [['The bill', '1'], ['The wait', '2'], ['Wrong answer', '3'], ['Hidden order', '4']].forEach(function (r, i) { var x = 262 + i * 234, o = { on: 6, now: ['6@four'], wait: L(6, '@answers') + i * 220 }; s += part('<rect class="hl" x="' + (x - 5) + '" y="527" width="230" height="74" rx="12"/><rect class="sheet" x="' + x + '" y="532" width="220" height="64" rx="10"/><circle cx="' + (x + 32) + '" cy="564" r="15" fill="' + NAVY + '"/><text x="' + (x + 32) + '" y="571.4" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + r[1] + '</text>' + text(x + 58, 572, r[0], B), KP(o)); });
    s += w.txt(262, 506, 'The four messages', { on: 6, wait: '@max' }, { c: 'k' });
    var BP = { x: 642, y: 250, ry: -20, rx: 2, s: .64 }, at = function (i) { return { x: R6[i][9], y: R6[i][10], z: 30, rx: -10, ry: -12 }; };
    var rest = function (n) { put('b6', BP); put('b6s', { x: 646, y: 404, z: -120 }); R6.forEach(function (r, i) { put('b6' + i, n >= r[4] ? at(i) : Object.assign({}, at(i), { o: 0 })); }); }, go = { 0: function () { rest(0); }, 1: function (mv) { rest(1); up(mv, 'b6', BP, L(1, '@model')); }, 6: function () { rest(6); } };
    R6.forEach(function (r, i) { go[r[4]] = function (mv) { rest(r[4]); v3.move('b6' + i, mv, v3.slide(at(i), L(r[4], r[5]), 640, i % 2 ? 30 : -30)); }; });
    return { s: s, dy: 14, go: go };
  };

  // step 7: what one call costs
  S[7] = function () {
    var s = '', X = 96, W = 360, RX = 664, RW = 520, V = [RX + 26, RX + 176, RX + 350, RX + 494];
    // the call is a glass box: the question is in it, the pages and the instructions drop in. The answer comes out of the bot
    var GP = { x: 268, y: 296, rx: -10, ry: -15 }, B7 = [['i', 'Instructions', 76, -88, 'violet', 4, '@instructions', 'prompt'], ['p', 'Help pages', 94, 1, 'sand', 3, '@searches', 'document'], ['q', 'Question', 68, 86, 'sky', 1, '', 'question']], in7 = function (b) { return v3.on(GP, { x: 0, y: b[3], z: -18 }); }, BP = { x: 536, y: 268, ry: -20, rx: -14, s: .38 }, AN = { x: 196, y: 536, rx: -10, ry: -8 };
    s += w.txt(X, 134, 'One call of the bot', { on: 0 }, B) + v3.scene(v3.glass('g7', 312, 282, '', { d: 80, r: 26, e: 8 }) + B7.map(function (b) { return v3.solid('g7' + b[0], k.signed(b[7], b[1], 28), 274, b[2], b[4], { d: 48, fs: 24, r: 14 }); }).join('') + k.bot1('b7') + v3.solid('g7a', k.signed('answer', 'Answer', 28), 196, 54, 'mint', { d: 40, fs: 24, r: 14 }), { on: 0 }, 'g7c', CAM);
    s += w.ar('M452,276 H464', [476, 276], { on: 4, wait: '@sends' }) + part(label(550, 344, 'Model', null, { icon: 'llm' }), { on: 0, now: ['2@model'] }) + w.txt(X, 482, 'The prompt: 2,000 tokens', { on: 5, now: [], wait: '@prompt' }, B) + w.txt(X + 216, 543, '300 tokens', { on: 7, wait: '@three' }, B) + w.ar('M560,372 C560,450 545,535 474,535', [460, 535], { on: 7, wait: '@answer' }, NAVY, { a: 180 });
    s += part('<rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="272" rx="12"/>' + text(V[0], 152, 'The price of one call', B) + '<path d="M' + RX + ',172 H' + (RX + RW) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 5, wait: 0 }));
    // before the prices: what a token is
    s += w.txt(RX, 180, 'Tokens: small pieces of text', { on: 2, off: 5, wait: '@tokens' }, B) + [['When', 88], ['is', 48], ['my', 60], ['pay', 66], ['ment', 82], ['late', 72], ['?', 40]].map(function (q, i, a) { var x = RX + a.slice(0, i).reduce(function (m, z) { return m + z[1] + 10; }, 0); return part('<rect x="' + x + '" y="204" width="' + q[1] + '" height="48" rx="11" fill="#DCE8FC" stroke="#8FAFE3" stroke-width="1.6"/>' + text(x + q[1] / 2, 236, q[0], { a: 'middle' }), KP({ on: 2, off: 5, wait: L(2, '@tokens') + 300 + i * 160 })); }).join('');
    s += part(text(V[1], 208, 'Tokens', { c: 'k' }) + text(V[2] - 16, 208, 'A million', { c: 'k', a: 'middle' }) + text(V[3], 208, 'Cost', { c: 'k', a: 'end' }), KP({ on: 5, now: [], wait: 200 }));
    [['Prompt', '2,000', '$2', '$0.004', 5, '@two', 6, '@two', '@four'], ['Answer', '300', '$10', '$0.003', 7, '@three', 7, '@cost', '@three#2']].forEach(function (r, i) { var y = 254 + i * 50; s += w.txt(V[0], y, r[0], { on: r[4], wait: r[5] }) + w.txt(V[1], y, r[1], { on: r[4], wait: r[5] }, B) + part(text(V[2] - 16, y, r[2], { a: 'middle' }), KP({ on: r[6], wait: r[7] })) + part('<rect class="hl" x="' + (V[3] - 92) + '" y="' + (y - 28) + '" width="104" height="40" rx="8"/>' + text(V[3], y, r[3], { a: 'end', s: w.bold }), KP({ on: r[6], now: [r[6] + r[8]], wait: r[8] })); });
    s += u.rule(RX + 24, 326, RW - 48, { on: 8, wait: 0 }) + w.txt(V[0], 364, 'One call', { on: 8, wait: 0 }, B) + part('<rect class="hl" x="' + (V[3] - 92) + '" y="336" width="104" height="40" rx="8"/>' + text(V[3], 364, '$0.007', { a: 'end', s: w.bold }), KP({ on: 8, now: ['8@cent'], wait: '@one' }));
    s += part('<rect class="hl" x="' + (RX - 6) + '" y="418" width="' + (RW + 12) + '" height="168" rx="15"/><rect class="sheet" x="' + RX + '" y="424" width="' + RW + '" height="156" rx="12"/><path d="M' + RX + ',436 v132" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>' + text(RX + 26, 468, '100,000 calls each day') + '<text x="' + (RX + 26) + '" y="540" style="font-size:52px;font-weight:700;fill:#8E4636">$700 a day</text>', KP({ on: 9, now: ['9@seven'], wait: '@one' }));
    s += w.note(RX + RW, 620, 'List prices of one model, October 2026', { on: 6, wait: '@two' }, 'end');
    var rest = function (n) { put('g7', GP); put('b7', BP); B7.forEach(function (b) { put('g7' + b[0], n >= b[5] ? in7(b) : Object.assign({}, in7(b), { o: 0 })); }); put('g7a', n >= 7 ? AN : Object.assign({}, AN, { o: 0 })); }, go = {};
    for (var n = 0; n < 10; n++) (function (n) { go[n] = function (mv) { rest(n); if (!n) put('g7', Object.assign({}, GP, { ry: -34, z: -120 }));
      if (n === 1) v3.move('g7', mv, [[0, Object.assign({}, GP, { ry: -34, z: -120 }), v3.OUT], [1300, GP]]), v3.move('g7q', mv, v3.drop(in7(B7[2]), 700));
      if (n === 3) v3.move('g7p', mv, v3.drop(in7(B7[1]), L(3, '@searches')));
      if (n === 4) v3.move('g7i', mv, v3.drop(in7(B7[0]), L(4, '@instructions'))), up(mv, 'b7', BP, L(4, '@sends'));
      if (n === 5) v3.glow('g7r', mv, L(5, '@prompt'), 1500);
      if (n === 7) { var a = L(7, '@answer'); v3.move('g7a', mv, [[0, { x: 562, y: 300, z: -80, s: .4, o: 0 }], [a, { x: 562, y: 300, z: -80, s: .4, o: 0 }], [a + 120, { x: 562, y: 330, z: -20, s: .45 }, v3.IO], [a + 900, AN]]); }
    }; })(n);
    return { s: s, dy: 6, go: go };
  };

  // step 8: a shorter answer, and the same start
  S[8] = function () {
    var s = '', X = 96, W = 470, RX = 606, RW = 578, F = 300 / 700, base = 520;
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="506" rx="12"/>' + text(X + 26, 152, '1. A shorter answer', B) + '<path d="M' + X + ',172 H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/><path d="M' + (X + 40) + ',' + (base + 1) + ' H' + (X + W - 40) + '" stroke="#8793AC" stroke-width="1.6"/>', KP({ on: 0 }));
    // two towers of blocks: half of the second answer goes away. Then the time moves from the front of the text to its end
    var PH = 400 * F, AH = 300 * F, T8 = [['a1', 'Prompt', PH, base - PH / 2, 'sky', 234], ['a2', 'Answer', AH, base - PH - AH / 2 - 2, 'mint', 234], ['b1', 'Prompt', PH, base - PH / 2, 'sky', 428], ['b2', 'Answer', AH / 2 - 1, base - PH - AH / 4 - 2, 'mint', 428], ['b3', '', AH / 2 - 1, base - PH - AH * .75 - 2, 'mint', 428]], tp = function (b) { return { x: b[5], y: b[3], rx: -5, ry: -16 }; };
    s += v3.scene(T8.map(function (b) { return v3.solid('t8' + b[0], b[1], 122, b[2] - 3, b[4], { d: 48, fs: 24, r: 14 }); }).join(''), { on: 0 }, 't8c', CAM) + part(text(X + 138, 203, '$700', { a: 'middle', s: w.bold }), KP({ on: 0 })) + part(text(X + 332, base - PH - AH / 2 - 34, '$550', { a: 'middle', s: w.bold }), KP({ on: 2, wait: '@five' })) + part(text(X + 138, base + 40, '300 tokens', { a: 'middle', c: 'k' }), KP({ on: 0 })) + part(text(X + 332, base + 40, '150 tokens', { a: 'middle', c: 'k' }), KP({ on: 1, wait: '@half' })) + part(text(X + W / 2, base + 80, 'Answer token: 5 times the price', { a: 'middle' }), KP({ on: 3, wait: '@five' }));
    s += part('<rect class="sheet" x="' + RX + '" y="112" width="' + RW + '" height="506" rx="12"/>' + text(RX + 26, 152, '2. The order of the text', B) + '<path d="M' + RX + ',172 H' + (RX + RW) + '" stroke="#C9D3E6" stroke-width="2"/>', KP({ on: 4, now: [], wait: 0 }));
    var RB = [['c', '9:41', 240, 5, '@starts', 1], ['d', '9:42', 298, 5, '@each', 1], ['e', '9:41', 418, 6, '@moves', 0], ['f', '9:42', 476, 6, '@now', 0]], sp = function (r, j, first) { var x0 = RX + 104, wd = [78, 188, 156][j], x = first ? [0, 82, 275][j] : [353, 0, 195][j]; return { x: x0 + x + wd / 2, y: r[2] + 25, rx: -10, ry: -4 }; };
    s += v3.scene(RB.map(function (r) { return v3.solid('s8' + r[0] + 0, r[1], 74, 44, r[5] ? 'clay' : 'white', { d: 26, fs: 24, r: 11 }) + v3.solid('s8' + r[0] + 1, k.signed('prompt', 'Instructions', 22), 186, 44, 'violet', { d: 26, fs: 24, r: 11 }) + v3.solid('s8' + r[0] + 2, k.signed('question', 'Question', 22), 154, 44, 'sky', { d: 26, fs: 24, r: 11 }); }).join(''), { on: 4 }, 's8c', CAM);
    s += w.txt(RX + 26, 220, 'Before: the time is first', { on: 4, wait: '@order' }, { c: 'k' }) + w.txt(RX + 26, 272, 'Call 1', { on: 5, wait: 0 }) + w.txt(RX + 26, 330, 'Call 2', { on: 5, wait: '@each' }) + w.no(RX + RW - 24, 295, { on: 5, wait: '@new' });
    s += w.txt(RX + 26, 398, 'After: the time is last', { on: 6, wait: 0 }, { c: 'k' }) + w.txt(RX + 26, 450, 'Call 1', { on: 6, wait: '@moves' }) + w.txt(RX + 26, 508, 'Call 2', { on: 6, wait: '@now' }) + w.ok(RX + RW - 24, 473, { on: 6, wait: '@same' });
    s += part('<rect x="' + (RX + 99) + '" y="412" width="200" height="118" rx="10" fill="none" stroke="#5C8A67" stroke-width="2.4"/>', KP({ on: 7, wait: '@same' })) + w.txt(RX + 104, 566, 'Read before: a lower price', { on: 7, wait: '@charges' }, G) + w.txt(RX + 104, 600, 'Prompt caching', { on: 8, wait: '@prompt' }, B);
    var rest = function (n) { T8.forEach(function (b, i) { put('t8' + b[0], i < 2 || n >= 1 && i < 4 ? tp(b) : Object.assign({}, tp(b), { o: 0 })); }); RB.forEach(function (r) { [0, 1, 2].forEach(function (j) { put('s8' + r[0] + j, n >= r[3] ? sp(r, j, r[5]) : Object.assign({}, sp(r, j, r[5]), { o: 0 })); }); }); }, go = {};
    var hop = function (P, Q, a, h) { return [[0, Object.assign({}, P, { o: 0 })], [Math.max(1, a - 500), Object.assign({}, P, { o: 0 })], [a - 200, P], [a, P, v3.IO], [a + 450, { x: (P.x + Q.x) / 2, y: P.y - (h || 0), z: h ? 110 : 0, rx: P.rx, ry: P.ry }, v3.IO], [a + 900, Q]]; };
    for (var n = 0; n < 9; n++) (function (n) { go[n] = function (mv) { rest(n);
      if (n === 1) { var a = L(1, '@half'); v3.move('t8b1', mv, v3.slide(tp(T8[2]), 100, 600, 160)); v3.move('t8b2', mv, v3.slide(tp(T8[3]), 260, 600, 160)); var b = tp(T8[4]), o = Object.assign({}, b, { x: b.x + 160, z: 90, o: 0 }); if (mv) v3.move('t8b3', true, [[0, o], [260, o, v3.OUT], [860, b], [Math.max(900, a), b, v3.IO], [Math.max(900, a) + 700, Object.assign({}, b, { y: b.y - 60, z: 120, o: 0 })]]); }
      if (n === 3) up(mv, 't8a2', tp(T8[1]), L(3, '@answer')), up(mv, 't8b2', tp(T8[3]), L(3, '@answer', 120));
      if (n === 5) RB.slice(0, 2).forEach(function (r) { [0, 1, 2].forEach(function (j) { v3.move('s8' + r[0] + j, mv, v3.slide(sp(r, j, 1), L(5, r[4], j * 110), 560, 140)); }); });
      if (n === 6) RB.slice(2).forEach(function (r) { [0, 1, 2].forEach(function (j) { v3.move('s8' + r[0] + j, mv, hop(sp(r, j, 1), sp(r, j, 0), Math.max(620, L(6, r[4])), j ? 0 : 46)); }); });
      if (n === 7) ['e', 'f'].forEach(function (q, i) { up(mv, 's8' + q + 1, sp(RB[2 + i], 1, 0), L(7, '@same', i * 160)); });
    }; })(n);
    return { s: s, dy: 4, go: go };
  };

  // step 9: the two parts of the wait
  S[9] = function () {
    var s = '', X = 96, X0 = 300, Z = 122, W = 1088, row = function (y, name, n, on, wn, wd, tag, tw) { return w.txt(X + 26, y + 32, name, { on: on, wait: wn }, B) + bar(X0, y, .5 * Z, 48, '#E6CFC7', '', { on: on === 5 ? 3 : on, now: on === 5 ? ['3@prompt'] : [], wait: on === 5 ? '@reads' : wn }) + bar(X0 + .5 * Z + 3, y, n * Z - 3, 48, ANS, tag, { on: on === 5 ? 4 : on, now: [on === 5 ? '4@writes' : '6@half', on + tw], wait: on === 5 ? '@writes' : wd }); };
    s += part('<rect class="sheet" x="' + X + '" y="112" width="' + W + '" height="282" rx="12"/>' + text(X + 26, 152, 'One call: where does the time go?', B) + '<path d="M' + X + ',172 H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (X0 + i * Z) + ',192 V342" stroke="#E3E7EF" stroke-width="1.6"/>' + text(X0 + i * Z, 374, i ? i + ' s' : '0', { a: 'middle', c: 'k' }); }).join(''), KP({ on: 2, now: ['2@measures'], wait: 0 })) + u.duo(X, 132, 526, 'A customer writes', '“The bot is slow.”', { on: 1, off: 2, now: ['1@slow'], wait: 200 }, '#8FAFE3');
    s += row(206, '300 tokens', 6, 5, 0, 0, '50 tokens each second', '@six') + row(276, '150 tokens', 3, 6, 0, '@three', 'Half the time', '@three');
    s += part(text(X + W - 26, 152, 'Red: the model reads. Green: it writes.', { a: 'end', c: 'k' }), KP({ on: 3, wait: '@reads' }));
    s += w.win(X, 424, 526, 192, 'All at once', 'chat', { on: 3, now: ['3@screen'], wait: 0 }) + w.txt(X + 26, 518, 'The screen stays empty', { on: 3, wait: '@empty' }, { c: 'k' }) + w.txt(X + 26, 558, 'until the last token.', { on: 3, wait: '@empty' }, { c: 'k' });
    s += w.win(658, 424, 526, 192, 'Streaming', 'chat', { on: 7, now: ['7@show', '8@streaming'], wait: 0 }) + ['The', 'late', 'fee', 'is', 'thirty', 'dollars …'].map(function (q, i) { var xs = [684, 733, 786, 830, 858, 930]; return w.txt(xs[i], 518, q, { on: 7, wait: L(7, '@word') + i * 330 }); }).join('') + w.txt(684, 580, 'Same end, but words from the start', { on: 8, wait: '@reads' }, G);
    s += w.note(X + W, 640, 'Example times', { on: 3, wait: '@half' }, 'end');
    return { s: s, dy: 0 };
  };
})();

/* Steps 2 to 8: the tools, the cheque, what each part means, the request, the wrong amount, three checks, the yes */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.a1, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };

  function track(id, B, y, H, W0, wd) { // solid blocks on one line. B: [name, colour, beat, word]
    var n = B.length, st = 1088 / n, xs = function (i) { return 96 + st * i + st / 2; }, q = function (i) { return { x: xs(i), y: y, z: 0, rx: -14, ry: -4 }; };
    return { xs: xs, q: q, s: v.scene(v.shade(id + 'g', 1100, 60, .1) + B.map(function (b, i) { return v.solid(id + 'b' + i, b[0], W0, H, b[1], { d: 62, fs: 29, r: 18 }); }).join(''), { on: 0 }, id, [2600, '50% 25%']) + B.slice(1).map(function (b, i) { return w.ar('M' + (xs(i) + W0 / 2 + 14) + ',' + (y + 2) + ' H' + (xs(i + 1) - W0 / 2 - 24), [xs(i + 1) - W0 / 2 - 10, y + 2], { on: b[2], wait: b[3] }); }).join(''),
      go: [{ id: id + 'g', at: function () { return { x: 640, y: y + H / 2 + 30, z: -220 }; } }].concat(B.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 120); }; return { id: id + 'b' + i, at: function (nn) { return nn >= b[2] && q(i); }, m: m }; })) };
  }
  // step 2: three tools
  S[2] = function () {
    var s = '', X = 262, xs = function (i) { return X + 150 + i * 311; }, T = [['Find bills', 'sky', 3, '@finds'], ['Status', 'sky', 3, '@status'], ['Money', 'clay', 5, '@money']], q = function (i) { return { x: xs(i), y: 226, z: 0, rx: -14, ry: -4 }; };
    s += w.who('Zoe', 158, 440, 1.6, { on: 0, now: ['1@zoe', '2@she'] }) + w.txt(X, 130, 'Tools: small functions', { on: 2, now: ['2@tools'], wait: '@tools' }, B) + w.txt(X + 922, 130, 'The model calls them', { on: 2, wait: '@call' }, { a: 'end', c: 'k' });
    s += v.scene(v.shade('g2g', 920, 60, .1) + T.map(function (b, i) { return v.solid('g2b' + i, b[0], 230, 116, b[1], { d: 66, fs: 32, r: 20 }); }).join(''), { on: 0 }, 'g2', [2600, '60% 30%']);
    s += [['It only reads', 'The bills', 3, '@finds', '@bills'], ['It only reads', 'One payment', 3, '@reads', '@payment'], ['It changes something', 'Expensive if wrong', 5, '@next', '@expensive']].map(function (r, i) { return t.duo(X + i * 311, 334, 300, r[0], r[1], { on: r[2], now: [r[2] + r[3]].concat(i < 2 ? ['4@read'] : []), wait: r[3] }, i > 1 ? BAD : EDGE, 0, { on: r[2], wait: r[4] }); }).join('');
    s += t.duo(X, 440, 611, 'A wrong call changes nothing', 'So the model can use them freely', { on: 4, now: ['4@wrong'], wait: '@wrong' }, GREEN, 0, { on: 4, wait: '@nothing' }) + t.duo(X, 546, 922, 'Who does which part of a payment?', 'The model, the customer, or your code', { on: 6, now: ['6@who'], wait: '@who' }, NAVY, 0, { on: 6, wait: '@part' });
    return { s: s, go: t.act(6, [{ id: 'g2g', at: function () { return { x: 722, y: 318, z: -200 }; } }].concat(T.map(function (b, i) { var m = {}; m[b[2]] = function () { return v.drop(q(i), L(b[2], b[3], 0), 640, 130); }; return { id: 'g2b' + i, at: function (n) { return n >= b[2] && q(i); }, m: m }; }))) };
  };

  // step 3: the cheque, one time
  S[3] = function () {
    var X = 700, s = f.office(372, 380, 1.2, { zoe: ['1@zoe', '3@zoe'], help: ['2@assistant'], cheque: { on: 0 } });
    s += part(label(166, 590, 'Zoe'), { on: 0, now: ['1@zoe', '3@zoe'] }) + part(label(592, 590, 'Assistant'), { on: 0, now: ['2@assistant'] });
    s += f.cheque(X, 112, { num: { on: 0, now: ['4@number', '5@number'] }, name: { on: 2, now: ['2@name'], wait: '@name' }, amount: { on: 2, now: ['2@amount'], wait: '@amount' }, date: { on: 2, now: ['2@date'], wait: '@date' }, sign: { on: 3, wait: '@sign' } }, ['1@cheque', '5@cheque']);
    s += part(k.paper(X, 372, 470, 222, 'The bank', NAVY), KP({ on: 4, now: ['4@bank'], wait: 0 })) + part(k.draw('BankHouse', X + 84, 516, .8), KP({ on: 4, wait: 0 })) + w.txt(X + 178, 470, 'Its book: No. 1042, paid', { on: 4, now: ['4@writes'], wait: '@writes' }) + w.txt(X + 178, 520, 'No. 1042 again?', { on: 5, now: ['5@same'], wait: '@same' }, B) + w.txt(X + 178, 556, 'It does not pay again', { on: 5, now: ['5@not'], wait: '@not' }, w.G);
    return { s: s };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'With the cheque', B) + text(C2, Y + 36, 'In your app', B), KP({ on: 0 }));
    [['The assistant', 'The model', 'It fills in a request', 1, '@assistant', '@model', '@fills'], ['The signature', 'The yes of the customer', 'The model cannot give it', 2, '@signature', '@yes', '@cannot'], ['The bank', 'Your code', 'It checks, and it moves the money', 3, '@bank', '@code', '@checks'], ['The number', 'A key', 'The same key is the same payment', 4, '@number', '@key', '@same']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="390" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 42) + '" width="520" height="84" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 27, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: the request as a box of glass with three values
  S[5] = function () {
    var s = '', X = 96, W = 1088, P = { x: 790, y: 206, rx: -14, ry: -5 }, TW = 640, BL = [['BILL-1001', '@bill'], ['$235.07', '@amount'], ['The date', '@date']], pos = BL.map(function (b, i) { return v.on(P, { x: -204 + i * 204, y: 0, z: -16 }); }), M = { x: 250, y: 206, rx: -14, ry: -5 };
    s += v.scene(v.shade('g5g', 1060, 60, .1) + v.solid('g5m', 'Model', 210, 122, t.ICE, { d: 74, fs: 33, r: 22 }) + v.glass('g5w', TW, 124, '', { d: 74, r: 24, e: 7 }) + BL.map(function (b, i) { return v.solid('g5b' + i, b[0], 188, 88, 'sky', { d: 44, fs: 27, r: 14 }); }).join(''), { on: 0 }, 'g5', [2600, '50% 25%']) + w.ar('M372,210 H438', [452, 210], { on: 3, wait: '@fills' });
    s += w.term(X, 306, W, 184, 'billpay_request_payment', { on: 2, now: [], wait: '@name' }) + [['request_id:  PRQ-83D6816D', 4, '@stores', ['4@stores']], ['status:      AWAITING_APPROVAL', 4, '@pending', ['4@pending']], ['Pay $235.07 to City Power on 2027-01-08 from the card ending 4242', 5, '@line', ['5@line', '5@much']]].map(function (q, i) { return w.cmd(X + 12, 382 + i * 42, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += t.duo(X, 512, 530, 'It only asks', 'No money moves', { on: 2, now: ['2@asks', '4@no'], wait: '@asks' }, NAVY, 0, { on: 4, wait: '@no' }) + t.duo(X + 558, 512, 530, 'The model forgets the call?', 'Nothing is paid', { on: 6, now: ['6@forgets'], wait: '@forgets' }, GREEN, 0, { on: 6, wait: '@paid' }) + w.note(X, 636, 'Real output: helper/tools.py, some fields left out', { on: 4, wait: '@stores' });
    return { s: s, dy: -6, go: t.act(6, [{ id: 'g5g', at: function () { return { x: 640, y: 292, z: -200 }; } }, { id: 'g5m', at: function () { return M; }, m: { 3: function () { return hop(M, L(3, '@model', 0)); } } }, { id: 'g5w', at: function (n) { return n > 1 && P; }, m: { 2: function () { return v.drop(P, L(2, '@tool', 0), 640, 130); } } }].concat(BL.map(function (b, i) { return { id: 'g5b' + i, at: function (n) { return n > 2 && pos[i]; }, m: { 3: function () { return v.slide(pos[i], L(3, b[1], 0), 700, -240); } } }; }))) };
  };

  // step 6: a gate of glass that only knows the type
  S[6] = function () {
    var s = '', X = 96, W = 1088, G = { x: 640, y: 206, z: 0, rx: -14, ry: -12 }, a0 = { x: 250, y: 226, z: 30, rx: -14, ry: -5 }, a1 = { x: 1010, y: 226, z: 30, rx: -14, ry: -5 }, FL = { x: 640, y: 300, z: 0, rx: -14, ry: -5 };
    s += v.scene(v.shade('g6s', 1100, 70, .1) + v.solid('g6f', '', 1100, 18, 'slate', { d: 120, r: 9 }) + v.solid('g6a', '$12,500', 230, 104, 'sand', { d: 66, fs: 34, r: 19 }) + v.solid('g6w', 'A<br>number?', 168, 172, t.ICE, { d: 38, fs: 31, r: 20 }) + v.solid('g6y', 'A<br>number?', 168, 172, 'mint', { d: 38, fs: 31, r: 20 }), { on: 0 }, 'g6', [2600, '50% 30%']);
    s += t.duo(X, 356, 530, 'The model wants to pay $12,500', 'But the bill is $235.07', { on: 1, now: ['1@wrong', '2@bill'], wait: '@wrong' }, BAD, 0, { on: 2, wait: '@bill' }) + t.duo(X + 558, 356, 530, 'Schema', 'A list of the values and their types', { on: 3, now: ['3@schema'], wait: '@schema' }, EDGE, 0, { on: 3, wait: '@list' });
    s += t.duo(X, 462, 530, 'amount_usd: number', '12500 is a number, so it passes', { on: 4, now: ['4@says'], wait: '@says' }, NAVY, 0, { on: 4, wait: '@passes' }) + t.duo(X + 558, 462, 530, 'The schema does not know the bill', 'So it cannot know the limit', { on: 5, now: ['5@know'], wait: '@know' }, BAD, 0, { on: 5, wait: '@limit' });
    s += t.duo(X, 562, W, 'Where do you put the limit?', 'Make a guess', { on: 6, now: ['6@where'], wait: '@where' }, NAVY, 0, { on: 6, wait: '@guess' });
    return { s: s, dy: -14, go: t.act(6, [{ id: 'g6s', at: function () { return { x: 640, y: 330, z: -240 }; } }, { id: 'g6f', at: function () { return FL; } }, { id: 'g6w', at: function (n) { return n > 2 && n < 4 && G; }, m: { 3: function () { return v.drop(G, L(3, '@schema', 0), 640, 150); }, 4: function () { return t.goes(G, L(4, '@this', 0)); } } }, { id: 'g6y', at: function (n) { return n > 3 && G; }, m: { 4: function () { var a = L(4, '@this', 0); return t.comes(G, a, [[a + 260, mix(G, { y: 194, z: 24 }), v.IO], [a + 640, G]]); } } }, { id: 'g6a', at: function (n) { return n > 0 && (n > 3 ? a1 : a0); }, m: { 1: function () { return v.drop(a0, L(1, '@amount', 0), 640, 150); }, 4: function () { var a = L(4, '@passes', -300); return [[0, a0], [a, a0, v.IO], [a + 1300, a1]]; } } }]) };
  };

  // step 7: three solid gates in the code
  S[7] = function () {
    var s = '', X = 96, W = 1088, gx = [400, 690, 980], GT = [['Owner', 2, '@check'], ['Date', 3, '@check'], ['Amount', 4, '@check']], g0 = function (i) { return { x: gx[i], y: 206, z: 0, rx: -14, ry: -10 }; }, FL = { x: 640, y: 300, z: 0, rx: -14, ry: -5 }, R = [176, 545, 835, 844].map(function (x) { return { x: x, y: 240, z: 60, rx: -14, ry: -5 }; });
    s += v.scene(v.shade('g7s', 1100, 70, .1) + v.solid('g7f', '', 1120, 18, 'slate', { d: 130, r: 9 }) + GT.map(function (b, i) { return v.solid('g7g' + i, b[0], 130, 170, 'blue', { d: 40, fs: 30, r: 18 }) + v.solid('g7x' + i, b[0], 130, 170, i < 2 ? 'mint' : 'clay', { d: 40, fs: 30, r: 18 }); }).join('') + v.solid('g7r', '$12,500', 124, 74, 'sand', { d: 54, fs: 26, r: 14 }), { on: 0 }, 'g7', [2600, '50% 30%']);
    s += [['The bill of this customer?', 'And still open?', 2, '@belong', '@open', GREEN], ['Today to 60 days ahead?', 'A real date', 3, '@today', '@sixty', GREEN], ['Not more than $235.07?', 'The open part of the bill', 4, '@more', '@part', BAD]].map(function (q, i) { return t.duo(X + i * 369, 356, 350, q[0], q[1], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[5], 0, { on: q[2], wait: q[4] }); }).join('');
    s += w.term(X, 468, W, 142, 'propose() in payments.py', { on: 5, now: [], wait: 0 }) + w.cmd(X + 12, 544, W - 24, 'Error: amount_usd must be from 1.00 to 235.07 for this bill', { on: 5, now: ['5@stops', '6@names'], wait: '@stops' }, 1) + w.cmd(X + 12, 586, W - 24, '($0.00 of $235.07 is already requested or paid).', { on: 5, now: ['6@possible'], wait: '@stored' });
    return { s: s, dy: -6, go: t.act(6, [{ id: 'g7s', at: function () { return { x: 640, y: 330, z: -240 }; } }, { id: 'g7f', at: function () { return FL; } }].concat(GT.map(function (b, i) { // each gate changes its colour: mint for a pass, clay for the stop
      var q = g0(i), N = i < 2 ? b[1] : 5, wd = ['@open', '@sixty', '@stops'][i], m = { 1: function () { return v.drop(q, L(1, '@code', 0) + i * 220, 640, 140); } }; m[N] = function () { return t.goes(q, L(N, wd, 0)); };
      return { id: 'g7g' + i, at: function (n) { return n > 0 && n < N && q; }, m: m };
    })).concat(GT.map(function (b, i) {
      var q = g0(i), N = i < 2 ? b[1] : 5, wd = ['@open', '@sixty', '@stops'][i], m = {}; m[N] = function () { var a = L(N, wd, 0); return t.comes(q, a, [[a + 260, mix(q, { y: 194, z: 24 }), v.IO], [a + 640, q]]); };
      return { id: 'g7x' + i, at: function (n) { return n >= N && q; }, m: m };
    })).concat([{ id: 'g7r', at: function (n) { return n > 0 && R[n < 2 ? 0 : n < 3 ? 1 : n < 4 ? 2 : 3]; }, m: { 1: function () { return v.drop(R[0], 300, 640, 140); }, 2: function () { var a = L(2, '@open', 800); return [[0, R[0]], [a, R[0], v.IO], [a + 800, R[1]]]; }, 3: function () { var a = L(3, '@sixty', 800); return [[0, R[1]], [a, R[1], v.IO], [a + 800, R[2]]]; }, 5: function () { var a = L(5, '@amount', 0), q = mix(R[3], { x: 856 }); return [[0, R[2]], [a, R[2], v.IO], [a + 300, q, v.IO], [a + 700, R[3]]]; } } }])) };
  };

  // step 8: the request waits; three tries to pay without a yes
  S[8] = function () {
    var s = '', X = 96, W = 1088, P = { x: 640, y: 196, rx: -14, ry: -5 }, a = v.on(P, { x: -206, y: 0, z: -16 }), b = v.on(P, { x: 0, y: 0, z: -16 }), c = v.on(P, { x: 206, y: 0, z: -16 });
    s += w.txt(X, 206, 'The request', { on: 0, now: ['1@request'] }, B) + v.scene(v.shade('g8g', 700, 60, .1) + v.glass('g8w', 650, 122, '', { d: 74, r: 24, e: 7 }) + v.solid('g8a', '$235.07', 190, 86, 'sky', { d: 44, fs: 28, r: 14 }) + v.solid('g8b', 'The date', 190, 86, 'sky', { d: 44, fs: 28, r: 14 }) + v.solid('g8c', 'A yes?', 190, 86, 'sand', { d: 44, fs: 28, r: 14 }), { on: 0 }, 'g8', [2600, '50% 25%']) + part(label(0, 206, 'Waits', null, { right: 1184 }), { on: 1, now: ['1@waits'], wait: '@waits' });
    s += t.duo(X, 292, 350, 'The app asks', 'The model is not here', { on: 2, now: ['2@asks'], wait: '@asks' }, NAVY, 0, { on: 2, wait: '@model' }) + t.duo(X + 369, 292, 350, 'One yes, one request', 'This amount, this date', { on: 4, now: ['4@one'], wait: '@one' }, EDGE, 0, { on: 4, wait: '@amount' }) + t.duo(X + 738, 292, 350, '15 minutes', 'Silence is never a yes', { on: 5, now: ['5@fifteen'], wait: '@fifteen' }, BAD, 0, { on: 5, wait: '@silence' });
    s += w.term(X, 408, W, 194, 'Three tries to pay without a yes', { on: 3, now: [], wait: 0 }) + [['another user    refused: only the account holder can approve this payment', 3, '@another', ['3@error'], 1], ['15 minutes      EXPIRED', 5, '@expires', ['5@expires'], 0], ['pay anyway      refused: request PRQ-1767C493 is not approved', 6, '@refuses', ['6@refuses'], 1]].map(function (q, i) { return w.cmd(X + 12, 484 + i * 44, W - 24, nb(q[0]), { on: q[1], now: q[3], wait: q[2] }, q[4]); }).join('') + w.note(X, 634, 'Real results: w12/approval_rules.py, first words shorter', { on: 3, wait: '@another' });
    return { s: s, dy: -4, go: t.act(6, [{ id: 'g8g', at: function () { return { x: 640, y: 282, z: -200 }; } }, { id: 'g8w', at: function () { return P; } }, { id: 'g8a', at: function () { return a; }, m: { 4: function () { return hop(a, L(4, '@amount', 0), 12); } } }, { id: 'g8b', at: function () { return b; }, m: { 4: function () { return hop(b, L(4, '@date', 0), 12); } } }, { id: 'g8c', at: function () { return c; }, m: { 1: function () { return hop(c, L(1, '@yes', 0), 12); }, 5: function () { return hop(c, L(5, '@silence', 0), 12); } } }]) };
  };
})();

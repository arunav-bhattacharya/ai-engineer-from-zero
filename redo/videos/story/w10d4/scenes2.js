/* Steps 10 to 17: two copies together, too much black, the Luhn check and its limits, the cut in the trace, the vault, what others keep, what to do. */
(function () {
  var S = KIT.S, k = KIT, t = k.f10, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, at = t.at, CARD = t.CARD, MASK = t.MASK;
  var BAD = { s: 'fill:#8E4636' }, FLAT = { x: 345, y: 350, f: 1.24 };

  // step 10: two pages, two systems, and the full number
  S[10] = function () {
    var s = '', N = '4012888888881881', gx = 292, st = 56, W = 276, x = [200, 500, 800], y0 = 420, acc = function (i, a, b, o) { return t.txt(x[i] + 26, 216, 'Account', o, { c: 'k' }) + t.txt(x[i] + 26, 252, a, o) + (b || ''); };
    s += t.man(t.CARL, 128, 268, 1.7, { on: 0, now: ['2@carl', '3@he'] }, { pose: 'carry' }) + t.txt(128, 312, 'Carl', { on: 0 }, { a: 'middle' });
    s += t.paper(x[0], 118, W, 164, 'First page', t.TEAL, { on: 2, now: ['2@page'], wait: '@page' }) + acc(0, t.NUM.Carl, t.ink(x[0] + 20, 229, k.tw('3047 1822') + 8, 31, { on: 2, wait: '@covers' }), { on: 2, wait: '@page' });
    s += t.paper(x[1], 118, W, 164, 'Second page', t.TEAL, { on: 3, now: ['3@page'], wait: '@second' }) + acc(1, t.NUM.Carl, t.ink(x[1] + 32 + k.tw('3047 1822 '), 229, k.tw('6095') + 8, 31, { on: 3, wait: '@covers' }), { on: 3, wait: '@second' });
    s += t.man(t.LORD, 1140, 268, 1.7, { on: 2, now: ['2@landlord', '4@landlord'], wait: '@landlord' }, { pose: 'stand', flip: 1 }) + t.txt(1134, 312, 'Landlord', { on: 2, wait: '@landlord' }, { a: 'middle' });
    s += t.paper(x[2], 118, W, 164, 'Together', RED, { on: 4, now: ['4@together'], wait: '@together' }) + acc(2, t.NUM.Carl, '', { on: 4, wait: '@read' });
    s += part('<path d="M85,346 H1184" stroke="#D5D9E2" stroke-width="1.6"/>', KP({ on: 0 })) + t.txt(85, 384, 'Two systems, one card number', { on: 0 }, B);
    s += t.txt(85, y0 + 14, 'System one', { on: 0 }) + t.grid(gx, y0 + 6, st, function () { return ['', 'gone']; }, { on: 0 }) + t.grid(gx, y0 + 66, st, function () { return ['', 'gone']; }, { on: 0 }) + t.grid(gx, y0 + 6, st, function (i) { return i < 8 || i > 11 ? [N[i], 'blue'] : 0; }, { on: 5, wait: '@first' }, 40);
    s += t.txt(85, y0 + 74, 'System two', { on: 0 }) + t.grid(gx, y0 + 66, st, function (i) { return i < 6 || i > 7 && i < 12 ? [N[i], 'blue'] : 0; }, { on: 6, wait: '@first' }, 40);
    s += t.txt(85, y0 + 134, 'Together', { on: 7, wait: '@together' }, B) + t.grid(gx, y0 + 126, st, function (i) { return [N[i], 'bad']; }, { on: 7, wait: '@together' }, 40);
    s += t.lab(85, 612, 'Use one form in all places', { on: 8, now: ['8@one'], wait: '@one' }) + part(text(1184, 618, 'Public test number, invented account number', { a: 'end', c: 'k', s: 'font-size:20px' }), KP({ on: 0 }));
    return { s: s };
  };

  // step 11: Carl covers too much, and a simple rule does the same
  S[11] = function () {
    var s = '', X = 85, W = 350, C = { x: 684, w: 500 };
    s += t.stm(X, 118, W, 'Carl', { on: 0, now: ['2@page'] });
    s += t.ink(X + W - 100, 239, 80, 31, { on: 2, wait: '@covers' }) + t.pen(X, 118, W, 'Carl', { on: 2, wait: L(2, '@covers') + 300 }, 1);
    s += t.man(t.CARL, 520, 340, 1.8, { on: 0, now: ['2@carl'] }, { pose: 'stand', flip: 1 }) + t.txt(520, 384, 'Carl', { on: 0 }, { a: 'middle' });
    s += t.man(t.LORD, 230, 570, 1.8, { on: 3, now: ['3@landlord'], wait: '@landlord' }, { pose: 'carry' }) + t.txt(230, 612, 'Landlord', { on: 3, wait: '@landlord' }, { a: 'middle' }) + part(k.bubble(300, 372, 'Where is the income?', 236), KP({ on: 3, wait: '@cannot' }));
    s += part('<path d="M618,118 V612" stroke="#D5D9E2" stroke-width="1.6"/>', KP({ on: 0 })) + part(k.win(C.x, 118, C.w, 200, 'Support chat'), KP({ on: 0 })) + t.msg(C, 196, ['Order 1234-5678-9012-3456', 'is late.'], 1, { on: 5, now: ['5@order'], wait: '@asks' });
    s += part(k.win(C.x, 350, C.w, 170, 'Screen of the worker', 'serve'), KP({ on: 0, now: [] })) + t.msg(C, 422, ['Order [NUMBER]', 'is late.'], 1, { on: 6, now: ['6@hides'], wait: '@hides' });
    s += t.lab(C.x, 562, 'Which order?', { on: 6, now: ['6@find'], wait: '@cannot' }) + t.note(C.x, 612, 'Real run: a rule that hides each long number', { on: 6, wait: '@hides' });
    return { s: s };
  };

  // step 12: the Luhn check on two numbers
  S[12] = function () {
    var s = '', gx = 262, st = 52, A = '4111111111111111', O = '1234567890123456', dbl = function (d) { var v = d * 2; return v > 9 ? v - 9 : v; }, y = [158, 222, 436, 500];
    var line = function (N, o) { return function (i) { return i % 2 ? [N[i], ''] : [String(dbl(+N[i])), 'blue']; }; };
    s += t.txt(85, y[0] + 8, 'Card of Zoe', { on: 0 }, B) + t.grid(gx, y[0], st, function (i) { return [A[i]]; }, { on: 0 });
    s += part('<rect x="' + (gx + 15 * st - 6) + '" y="' + (y[0] - 27) + '" width="' + (st) + '" height="54" rx="10" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 1, wait: '@last' }));
    s += t.lab(85, 298, 'Luhn check', { on: 2, now: ['2@luhn'], wait: '@luhn' });
    s += t.txt(85, y[1] + 8, 'Every 2nd x 2', { on: 3, wait: '@double' }) + t.grid(gx + 0, y[1], st, line(A), { on: 3, wait: '@double' }, -70);
    s += t.card(gx, 274, 360, ['More than nine', '7 x 2 = 14,  14 - 9 = 5'], { on: 4, now: ['4@nine'], wait: '@more' }, t.BLUE);
    s += t.big(1184, y[1] + 12, '30', { on: 5, wait: '@thirty' }, 'end') + t.txt(1184, y[0] + 8, 'Sum', { on: 4, wait: '@add' }, { a: 'end', c: 'k' });
    s += t.lab(660, 318, 'Passes: the code hides it', { on: 6, now: ['6@passes'], wait: '@passes' });
    s += part('<path d="M85,390 H1184" stroke="#D5D9E2" stroke-width="1.6"/>', KP({ on: 0 })) + t.txt(85, y[2] + 8, 'Order', { on: 0 }, B) + t.grid(gx, y[2], st, function (i) { return [O[i]]; }, { on: 0 });
    s += t.txt(85, y[3] + 8, 'Every 2nd x 2', { on: 7, wait: '@order' }) + t.grid(gx, y[3], st, line(O), { on: 7, wait: '@order' }, -30) + t.big(1184, y[3] + 12, '64', { on: 7, wait: '@sixty' }, 'end');
    s += t.lab(gx, 572, 'Does not pass: the number stays', { on: 7, now: ['7@change'], wait: '@code' });
    return { s: s };
  };

  // step 13: what passes by chance, and what the code misses
  S[13] = function () {
    var s = '', X = 85, Y = 566, V = 618;
    s += t.txt(X, 144, 'Random numbers', { on: 0 }, B) + k.cells(X + 20, 192, 10, 10, function () { return 'off'; }, { on: 0, off: '1@one', wait: 0, step: 0 }, 38, 45) + k.cells(X + 20, 192, 10, 10, function (i) { return i === 6 ? 'blue' : 'off'; }, { on: 1, wait: '@one', step: 0 }, 38, 45);
    s += t.big(X, 270, '10,056 of 100,000', { on: 1, wait: '@one' }) + t.txt(X, 306, 'pass the check', { on: 1, wait: '@passed' }, { c: 'k' });
    s += t.card(X, 340, 442, ['Order numbers that the code hides', 'before: all,  now: about 1 in 10'], { on: 2, now: ['2@fewer'], wait: '@order' }) + t.card(X, 460, 442, ['A number that passes', 'is not always a real card'], { on: 3, now: ['3@passes'], wait: '@passes' }, RED);
    s += t.paper(Y, 118, V, 384, 'After the mask', t.PLUM, { on: 0, now: ['4@misses'] });
    [[CARD, MASK, 1, 0, 0], ['4111.1111.1111.1111', 'no change', 0, 5, '@dots'], ['four one one one, one ...', 'no change', 0, 5, '@words'], ['Zoe, 12 Mill Lane', 'no change', 0, 6, '@names']].forEach(function (q, i) {
      var y = 220 + i * 74, o = { on: q[3], wait: q[4] };
      s += t.txt(Y + 26, y, q[0], o) + t.txt(Y + 312, y, q[1], o, q[2] ? {} : BAD) + t.badge(Y + V - 36, y - 8, q[2], o, 34);
    });
    s += t.lab(Y, 556, 'Count what your mask misses', { on: 7, now: ['7@count'], wait: '@test' }) + t.note(X, 612, 'Real runs: pii.py', { on: 0 });
    return { s: s };
  };

  // step 14: the cut in the trace
  S[14] = function () {
    var s = '', X = 85, W = 1099, m = 13.8, x0 = X + 26, cutx = x0 + 45 * m + 6, Y = [350, 480];
    s += t.paper(X, 118, W, 166, 'Long message', t.BLUE, { on: 0, now: ['3@message'] }) + part(k.mono(x0, 216, '... Please help me: my card '), KP({ on: 0 }));
    s += part('<rect x="' + (x0 + 28 * m - 5) + '" y="190" width="' + (19 * m + 10) + '" height="38" rx="6" fill="#F4E2DD"/>' + k.mono(x0 + 28 * m, 216, CARD), KP({ on: 0 })) + part(k.mono(x0 + 48 * m, 216, 'was charged twice. Why?'), KP({ on: 0 }));
    s += part('<path d="M' + cutx + ',176 V262" stroke="#A06353" stroke-width="3" stroke-dasharray="7 5"/>', KP({ on: 2, wait: '@three' })) + part(text(cutx - 14, 262, 'The trace keeps 300 characters', { a: 'end', c: 'k' }), KP({ on: 2, wait: '@three' }));
    [['Cut, then mask', '... help me: my card ', '4111 1111 1111 11', 0, 4, '@after', 5, '@fourteen', '14 digits stay'], ['Mask, then cut', '... help me: my card ', '[CARD ending 1111', 1, 6, '@first', 6, '@last', 'last 4 digits']].forEach(function (q, i) {
      var y = Y[i], o = { on: q[4], wait: q[5] }, w = { on: q[6], wait: i ? '@only' : '@card' };
      s += part(t.hl(X, y - 34, W, 104) + '<rect class="sheet" x="' + X + '" y="' + (y - 34) + '" width="' + W + '" height="104" rx="10"/><path d="M' + X + ',' + (y - 24) + ' v84" stroke="' + (i ? GREEN : RED) + '" stroke-width="5" stroke-linecap="round"/>' + text(x0, y + 4, (i + 1) + '. ' + q[0], B), KP({ on: 0, now: [q[4] + q[5]] }));
      s += part(k.mono(x0, y + 44, q[1]), KP(o)) + part('<rect x="' + (x0 + 21 * m - 5) + '" y="' + (y + 18) + '" width="' + (17 * m + 10) + '" height="38" rx="6" fill="' + (i ? '#E6EFE6' : '#F4E2DD') + '"/>' + k.mono(x0 + 21 * m, y + 44, q[2]), KP(o));
      s += part(text(X + W - 76, y + 44, q[8], { a: 'end' }), KP({ on: q[6], wait: q[7] })) + t.badge(X + W - 40, y + 36, q[3], { on: q[6], wait: q[7] }, 34);
    });
    s += t.note(X, 612, 'Real run: tracer.py and pii.py', { on: 0 });
    return { s: s };
  };

  // step 15: the vault, the token and the tool
  S[15] = function () {
    var s = '', G = { x: 330, y: 392, f: 1.5 }, X = 660, V = 524, p = at(G, -40, -8), d = at(G, 34, 40);
    s += t.room('ZoeRoom', { on: 0 }, G) + t.thing('LockDrawers', d, 1.6, { on: 0, now: ['4@drawer', '5@key'] }) + t.zoe(p[0], p[1], 1.65, { on: 0, now: ['4@zoe'] }, { pose: 'stand' });
    s += t.lab(110, 604, 'Original in a locked drawer', { on: 4, now: ['4@original'], wait: '@original' });
    s += t.paper(X, 118, V, 158, 'Vault', t.TEAL, { on: 0, now: ['2@vault'] }) + t.txt(X + 26, 216, CARD, { on: 0 }) + t.txt(X + 26, 252, 'k7Q2-91xd', { on: 3, wait: '@code' }, { c: 'k' });
    s += part('<g transform="translate(' + (X + V - 60) + ' 226)"><path d="M-13,-6 v-12 a13,13 0 0 1 26,0 v12" fill="none" stroke="#8793AC" stroke-width="5"/><rect x="-21" y="-8" width="42" height="34" rx="6" fill="#2C4273"/><circle cy="6" r="4.4" fill="#fff"/><path d="M0,8 v8" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g>', KP({ on: 2, wait: '@lock' }));
    s += t.card(X, 370, 210, ['App', 'k7Q2-91xd'], { on: 3, now: ['3@app'], wait: '@app' }) + t.lab(X, 506, 'Token', { on: 3, now: ['3@token'], wait: '@token' });
    s += t.ar('M' + (X + 115) + ',284 V346', [X + 115, 360], { on: 3, wait: '@gets' }, 90);
    s += t.card(X + 232, 370, 292, ['Agent with a tool', 'detokenize'], { on: 6, now: ['6@tool'], wait: '@agents' }, RED) + t.ar('M' + (X + 350) + ',362 V300', [X + 350, 286], { on: 6, wait: '@changes' }, -90, '#A06353') + t.ar('M' + (X + 440) + ',284 V346', [X + 440, 360], { on: 6, wait: '@number' }, 90, '#A06353');
    s += t.card(X + 232, 494, 292, ['Reads card data', CARD], { on: 7, now: ['7@read'], wait: '@read' }, RED) + t.note(X, 618, 'Example token', { on: 3, wait: '@token' });
    return { s: s };
  };

  // step 16: the landlord, the provider, the local model, the law
  S[16] = function () {
    var s = '', G = FLAT, X = 740, V = 444, z = at(G, 28, -30), l = at(G, 84, 8);
    s += t.room('NewFlat', { on: 0 }, G) + t.zoe(z[0], z[1], 1.4, { on: 0, now: ['1@zoe'] }, { pose: 'carry' }) + t.man(t.LORD, l[0], l[1], 1.4, { on: 0, now: ['1@landlord'] }, { pose: 'stand', flip: 1 });
    s += t.lab(110, 604, 'How long do you keep my copy?', { on: 1, now: ['1@keeps'], wait: '@long' });
    s += t.card(X, 118, V, ['Provider of the model', 'How long do you keep a chat?'], { on: 2, now: ['2@provider'], wait: '@provider' }) + t.card(X, 236, V, ['Claude: chats marked by a check', 'up to 2 years'], { on: 3, now: ['3@years'], wait: '@claude' }, t.PLUM);
    s += t.card(X, 354, V, ['Chat with a card number', 'only the local model gets it'], { on: 4, now: ['4@local', '5@computer'], wait: '@chat' }, GREEN);
    s += t.card(X, 472, V, ['EU law, Article 50', 'You are chatting with an AI assistant.'], { on: 6, now: ['6@chatbot'], wait: '@law' }) + t.note(X, 610, 'Sources: Claude docs, EU AI Act', { on: 3, wait: '@claude' });
    return { s: s };
  };

  // step 17: what to do, and the flat
  S[17] = function () {
    var s = '', G = { x: 880, y: 338, f: 1.1 }, X = 85, W = 440, a = at(G, 6, -34), b = at(G, 40, -26), q = at(G, -52, -36);
    [['Send a test card number', '@send'], ['Search logs, traces, test data', '@search'], ['Send an order number', '@send'], ['Delete the old logs', '@delete']].forEach(function (c, i) { var y = 118 + i * 82; s += part(t.hl(X, y, W, 62) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="' + W + '" height="62" rx="10"/><circle cx="' + (X + 36) + '" cy="' + (y + 31) + '" r="18" fill="' + NAVY + '"/>' + text(X + 36, y + 39.4, String(i + 1), { a: 'middle', s: 'fill:#fff;font-weight:650' }) + text(X + 70, y + 39.4, c[0]), KP({ on: i ? i + 1 : 0, now: [(i + 1) + c[1]], wait: c[1] })); });
    s += t.room('NewFlat', { on: 0 }, G) + t.thing('ParcelBox', q, 1.2, { on: 5, now: [], wait: '@yes' }) + t.zoe(a[0], a[1], 1.25, { on: 5, now: ['5@zoe'], wait: '@zoe' }, { mood: 'happy' }) + t.man(t.CARL, b[0], b[1], 1.25, { on: 5, now: ['5@carl'], wait: '@carl' }, { mood: 'happy', flip: 1 });
    s += t.pages(X + 6, 466, 4, 108, 'black', { on: 6, now: ['6@copy'], wait: '@four' });
    s += part(label(640, 608, 'Hide the number before the first copy, because each later copy keeps it'), { on: 7, now: ['7@hide'], wait: '@hide' });
    return { s: s };
  };
})();

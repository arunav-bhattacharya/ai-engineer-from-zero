/* Steps 2 to 7, 10, 11 and 13: the invented amount, the shoe shop (one time), the tool and its description, the request, the checks, the result, and the run in the terminal. */
(function () {
  var k = KIT, S = k.S, t = k.g, KP = t.KP, B = t.B, part = k.part, draw = k.draw, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, C = k.tokd, when = k.when;
  var msg = function (x, y, L, o, f) { return part(k.msg(x, y, L, f).s, KP(o)); };

  // step 2
  S[2] = function () {
    var s = '', X = 96, IX = 366, IW = 470, w = k.work;
    s += w.phone(X, 106, 238, { on: 0, now: ['1@app'] }, { name: 'Bill app' }) + w.chat(X, 106, 238, [{ me: 1, t: ['How much is', 'BILL-1001, and', 'when is it due?'], o: { on: 1, wait: '@app' } }, { t: ['$54.32, due', 'on the 5th'], o: { on: 1, now: ['3@amount'], wait: '@shows' } }]);
    s += t.who('Alice', 1010, 306, 1.75, { on: 0, now: ['1@alice', '4@alice'] });
    s += w.issue(IX, 106, IW, 266, 'Wrong amount in the chat', 61, { on: 2, now: ['2@issue'], wait: 0 }, { repo: 'bill-app / chat', by: 'this morning' }) + w.comment(IX + 16, 236, IW - 32, 'support', [['The chat', '$54.32, on the 5th', { on: 3, now: ['3@amount'], wait: '@asked' }, '#8E4636'], ['The bill', '$84.20, on Dec 28', { on: 3, now: ['3@false'], wait: '@amount' }, '#4C7A57']], { on: 2, wait: '@github' });
    s += t.win(IX, 396, 818, 214, 'The same question, 20 times', 'qwen', { on: 4, now: ['4@model', '4@twenty'], wait: 0 });
    // sentence 4: what Alice tells the model, and what she asks. Both go when the twenty answers come
    s += t.txt(IX + 24, 492, 'Instruction', { on: 4, off: 5, wait: '@tells' }, B) + t.txt(IX + 176, 492, '“Answer in one short sentence.”', { on: 4, off: 5, now: ['4@sentence'], wait: '@answer' }) + t.txt(IX + 24, 541, 'Question', { on: 4, off: 5, wait: '@asks' }, B) + t.txt(IX + 176, 541, '“How much is BILL-1001, and when is it due?”', { on: 4, off: 5, wait: '@question' });
    s += t.runs(IX + 24, 484, 'xxxxxxxxxxxooooooooo', 10, { x: [5, '@eleven'], o: [5, '@nine'] });
    s += t.txt(IX + 540, 492, '11 invent an amount', { on: 5, now: [], wait: '@invents' }, t.BAD) + t.txt(IX + 540, 541, '9 name no amount', { on: 5, wait: '@nine' }, B) + t.note(IX + 24, 592, 'Instruction: “Answer in one short sentence.” Real runs of qwen3.5:4b on our computer', { on: 5, wait: 0 });
    return { s: s, dy: 4 };
  };

  // step 3: the wall between the model and the database, and the code that stands at both sides
  S[3] = function () {
    // the counter of the opening: the model above, the database below, and between them your code. A tool is the way through it
    var s = '', L = when, W = 660, P = { x: 990, y: 344, rx: 3, ry: -27 }, v = k.studio, on = function (x, y, z, m) { return Object.assign(v.on(P, { x: x, y: y, z: z }), m); };
    var d = k.d3({ id: 'k3', g: 0, P: P, W: 380, H: 470, pre: v.shade('k3f', 470, 60, .14), cam: [1700, '50% 42%'], items: [
      { k: 'slab', t: '', w: 380, h: 470, c: k.PALE, f: { d: 100, r: 38 }, x: 0, y: 0, z: 0, path: [[0]] },
      { k: 'mod', t: k.signed('llm', 'The model', 28), sub: 'Knows only the words', w: 316, h: 120, c: 'violet', f: { d: 20, r: 22 }, x: 0, y: -148, z: 24, path: [[0]] },
      { k: 'code', t: k.signed('source', 'Your code', 28), w: 400, h: 64, c: 'blue', f: { d: 40, r: 20, fs: 25 }, x: 0, y: -14, z: 44, path: [[0], [3, 'hop', L(3, '@code', 200)], [4, 'hop', L(4, '@code', 200)]] },
      { k: 'data', t: '', w: 316, h: 160, c: 'slate', f: { d: 14, r: 22 }, x: 0, y: 128, z: 16, path: [[0]] },
      { k: 'bill', t: 'Bill: $84.20', sub: 'In the database', w: 250, h: 92, c: 'mint', f: { d: 24, r: 18 }, x: 0, y: 134, z: 46, path: [[0], [1, 'go', L(1, '@bill', 100), 380, on(0, 92, 46)], [2, 'go', 60, 420, on(0, 134, 46)], [3, 'go', L(3, '@read', 100), 600, on(0, 134, 92)]] },
      { k: 'tool', t: k.signed('tool', 'Tool', 28), w: 118, h: 80, c: 'sky', f: { d: 30, r: 18, fs: 25 }, x: 138, y: -14, z: 82, path: [[5, 'drop', L(5, '@tool', 100), 760]] }],
      more: [0, 1, 2, 3, 4, 5].reduce(function (r, n) { r[n] = function () { v.move('k3f', false, [[0, { x: P.x + 16, y: 636, z: -200 }]]); }; return r; }, {}) });
    s += d.s;
    s += t.duo(96, 108, W, 'The bill is in the database', 'The model never saw this database', { on: 1, now: ['1@bill', '1@never'], wait: 0 }, '#7FA487', 0, { on: 1, wait: '@never' }) + t.duo(96, 226, W, 'The model gets only words', 'So it writes a guess: $54.32', { on: 2, now: ['2@words', '2@text'], wait: 0 }, '#C07F6E', t.BAD, { on: 2, wait: '@looks' });
    s += t.duo(96, 344, W, 'Your code can read the database', 'So the model must ask your code', { on: 3, now: ['3@read', '4@ask'], wait: 0 }, NAVY, 0, { on: 4, wait: '@way' }) + t.duo(96, 462, W, 'Tool', 'A function in your code that the model can ask for', { on: 5, now: ['5@tool'], wait: '@tool' }, '#8DA3C4', 0, { on: 5, wait: '@function' });
    return { s: s, go: d.go };
  };

  // step 4: the only step with the shoe shop
  S[4] = function () {
    var s = '', A = t.A, Z = t.Z, F = 1.28, c0 = t.at(Z, -44, -20), c1 = t.at(Z, -14, 24), se = t.at(A, 44, -6), al = t.at(A, -26, -6), slot = PRO.SHOES.slot, q = t.at(Z, slot[0], slot[1], slot[2]), hand = [c1[0] + 26 * F, c1[1] - 46 * F], b0 = [c0[0] - 40, c0[1] - 66], b1 = [c1[0] - 44, c1[1] - 60], sell = [se[0] - 20 * F, se[1] - 34 * F], end = [al[0] + 17 * F, al[1] - 34 * F], h = [se[0] + 40, se[1] - 60], top = [630, 210];
    s += part(draw('ShoeShop', A.x, A.y, F), KP({ on: 0 })) + t.man(A, -26, -6, k.CAST.Alice, { on: 1, now: ['1@alice', '2@she', '7@alice'], wait: 0 }) + t.man(A, 44, -6, t.SELLER, { on: 3, now: ['3@seller', '4@seller'], wait: 0 }, { flip: 1 });
    s += part(label(316, 556, 'Shop floor'), { on: 1, now: ['1@shop'], wait: '@shop' }) + part(label(944, 556, 'Stockroom'), { on: 2, now: ['2@stockroom'], wait: '@stockroom' });
    s += part(k.bubble(al[0] - 20, 116, 'Size 38, please', al[0] - 6), KP({ on: 2, wait: '@size' }));
    s += part(draw('ShoeStock', Z.x, Z.y, F, { gone: 1 }), KP({ on: 2, now: ['3@shelves'], wait: '@stockroom' })) + part('<g id="bx3">' + draw('ShoeBox', 0, 0, F, { c: 2 }) + '</g>', KP({ on: 2, wait: '@stockroom' })) + part('<g id="co3">' + k.halo(0, 0, 38, 18) + draw('Figure', 0, 0, F, Object.assign({ flip: 1, pose: 'carry' }, t.MATE)) + '</g>', { on: 6, now: ['6@colleague'], cls: 'keep', wait: 0 });
    s += part(label(al[0], al[1] + 28, 'Alice'), { on: 1, wait: '@alice' }) + part(label(se[0], se[1] + 32, 'Seller'), { on: 3, now: ['3@seller'], wait: '@seller' }) + part(label(c1[0], c1[1] + 32, 'Colleague'), { on: 7, wait: 0 });
    s += part(k.cross(630, 470), KP({ on: 3, off: 4, wait: '@cannot' })) + t.mid(630, 516, 'Cannot see it', { on: 3, off: 4, wait: '@see' });
    s += part('<g id="sl3">' + t.slip(t.txt(0, 19, '14', { on: 5, now: [], wait: '@fourteen' }, { a: 'middle', s: t.bold })) + '</g>', KP({ on: 4, wait: '@ticket' }));
    s += part('<rect class="hl" x="462" y="578" width="336" height="64" rx="13"/><rect class="sheet" x="468" y="584" width="324" height="52" rx="10"/>', KP({ on: 4, now: ['4@ticket'], wait: '@ticket' })) + t.txt(490, 618, 'Style 207, size 38', { on: 4, wait: '@style' }) + t.txt(772, 618, '14', { on: 5, now: [], wait: '@fourteen' }, { a: 'end', s: t.bold });
    s += part(label(630, 210 - 60, 'Number 14'), { on: 5, off: 6, now: ['5@number'], wait: '@number' }) + part(label(630, 500, 'Box and number'), { on: 7, now: ['7@number'], wait: '@box' });
    var st = function (co, bx, sl) { return function () { k.fly('co3', false, [[0, co, 1]]); k.morph('bx3', false, [[0, bx, 1, 1]]); k.fly('sl3', false, [[0, sl, 1]]); }; }, E = 'ease-in-out';
    return { s: s, dy: 8, go: { 0: st(c0, q, h), 1: st(c0, q, h), 2: st(c0, q, h), 3: st(c0, q, h), 4: st(c0, q, h),
      5: function (mv) { st(c0, q, h)(); var a = when(5, '@number'); k.fly('sl3', mv, [[0, h, 1, E], [a, h, 1, E], [a + 900, top, 1]]); },
      6: function (mv) { var a = when(6, '@stockroom'), b = Math.max(a + 1400, when(6, '@takes')); k.fly('sl3', mv, [[0, top, 1], [a, top, 1, E], [a + 1100, b0, 1, E], [b, b0, 1, E], [b + 900, b1, 1]]); k.fly('co3', mv, [[0, c0, 1], [b, c0, 1, E], [b + 900, c1, 1]]); k.morph('bx3', mv, [[0, q, 1, 1], [b + 700, q, 1, 1, E], [b + 1600, hand, 2, 1]]); },
      // the box and the ticket come back to the seller, and then the seller gives the box to Alice
      7: function (mv) { var a = when(7, '@comes'), b = Math.max(a + 1500, when(7, '@alice')); k.fly('co3', false, [[0, c1, 1]]); k.morph('bx3', mv, [[0, hand, 2, 1], [a, hand, 2, 1, E], [a + 1300, sell, 2, 1, E], [b, sell, 2, 1, E], [b + 800, end, 2, 1]]); k.fly('sl3', mv, [[0, b1, 1], [a, b1, 1, E], [a + 1300, h, 1]]); } } };
  };

  // step 5: each part of the shop gets its place in the app
  S[5] = function () {
    var X = 96, C = [X + 110, X + 420, X + 720], H = 88, Y = 112, HD = 58, r = function (pic, a, b, c, n, wa, wb, wc) { return [function (y) { return part(pic(y) + text(C[0], y + 8, a), KP({ on: 1, wait: 0 })); }, [b, { on: n, now: [n + wb], wait: wb }, B], [c, { on: n, wait: wc }]]; };
    var man = function (name) { return function (y) { return k.ink.portrait(X + 56, y + 30.7, .714, name, 1, {}); }; };      // the same two people as in the shop of step 4 (cv.py people)
    var s = t.grid(X, Y, 1088, HD, H, C, [['In the shop', { on: 1, wait: 0 }], ['In the app', { on: 1, wait: '@app' }], ['Its job', { on: 1, wait: '@part' }]], [
      r(man('Daniel'), 'The seller', 'The model', 'Talks to the customer', 2, '@seller', '@model', '@talks'),
      r(function (y) { return '<g transform="translate(' + (X + 56) + ' ' + y + ')">' + t.slip() + '</g>'; }, 'The ticket', 'The tool call', 'Asks for one tool', 3, '@ticket', '@call', '@asks'),
      r(man('Nina'), 'The colleague', 'Your code', 'Checks and does the work', 4, '@colleague', '@code', '@code+400'),
      r(function (y) { return draw('ShoeStock', X + 56, y + 4, .2); }, 'The shelves', 'The database', 'Holds the bills', 4, '@shelves', '@database', '@database+400'),
      r(function (y) { return draw('ShoeBox', X + 56, y + 14, 1.15, { c: 2 }); }, 'The box', 'The tool result', 'Facts for the model', 5, '@box', '@result', '@facts')]);
    s += part('<rect x="' + (C[1] - 22) + '" y="' + (Y - 6) + '" width="280" height="' + (HD + 5 * H + 16) + '" rx="14" fill="none" stroke="' + NAVY + '" stroke-width="3"/>', KP({ on: 6, wait: '@only' }));
    return { s: s, dy: 4 };
  };

  // step 6: the function stays in the app, the description goes to the model
  S[6] = function () {
    var s = '', X = 96, W = 640, RX = 812, RW = 372, y = function (i) { return 186 + i * 38; };
    s += t.ide(X, 108, W, 264, 'bills.py', { on: 0, now: ['1@code', '3@code'] });
    [[C.k('def') + ' ' + C.f('get_bill') + '(bill_id):', 1, '@function'], ['    bill = BILLS.get(bill_id)', 2, '@takes'], ['    ' + C.k('if') + ' bill ' + C.k('is') + ' ' + C.k('None') + ':', 2, '@takes+200'], ['        ' + C.k('return') + ' ' + C.s('"No such bill"'), 2, '@takes+400'], ['    ' + C.k('return') + ' json.dumps(bill)', 2, '@returns']].forEach(function (l, i) { s += t.src(X + 12, y(i), W - 24, i + 1, l[0], { on: l[1], now: i ? i === 1 ? ['2@bill'] : i === 4 ? ['2@returns'] : [] : ['1@function'], wait: l[2] }); });
    s += t.who('Alice', 176, 560, 1.4, { on: 1, now: ['1@alice', '3@alice'], wait: 0 });
    s += t.win(300, 396, 436, 214, 'Database', 'database', { on: 2, now: ['2@database'], wait: '@database' }) + t.row(300, 492, 436, 'BILL-1001', '$84.20', { on: 2, wait: '@database' }) + t.row(300, 548, 436, 'BILL-1002', '$41.75', { on: 2, wait: '@database+200' });
    s += t.paper(RX, 108, RW, 316, 'Description', NAVY, { on: 3, now: ['3@description', '7@description'], wait: '@description' });
    [['1. Name', 'get_bill', 4, '@name', '@get'], ['2. What it does', 'Look up one bill by its ID', 5, '@second', '@does'], ['3. Input', 'bill_id: a text', 6, '@third', '@id']].forEach(function (r, i) { var yy = 206 + i * 78; s += part('<rect class="hl" x="' + (RX + 14) + '" y="' + (yy - 28) + '" width="' + (RW - 28) + '" height="72" rx="8"/>' + text(RX + 28, yy, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(RX + 28, yy + 32, r[1], { on: r[2], wait: r[4] }); });
    s += k.llm(998, 524, .62, 'm5', { on: 3, now: ['3@model', '7@model'], wait: '@model' }, 'Model') + t.ar('M998,434 V454', [998, 466], { on: 7, now: ['7@sends'], wait: '@sends' }, NAVY, { a: 90 });
    s += t.mid(998, 454, 'It cannot see the code', { on: 3, off: 5, wait: '@never' });
    s += t.ltag('Question', 808, 524, { on: 7, now: ['7@question'], wait: '@question' });
    return { s: s, dy: 6 };
  };

  // step 7: the real output of the model
  S[7] = function () {
    var s = '', X = 660, W = 524, y = function (i) { return 188 + i * 40; };
    s += t.duo(96, 130, 330, 'Question', 'How much is BILL-1001?', { on: 0, now: ['1@question'] }) + t.duo(96, 268, 330, 'Description', 'The tool get_bill', { on: 1, now: ['1@description'], wait: '@description' });
    s += k.llm(530, 250, .85, 'm6', { on: 1, now: ['1@model', '2@model'], wait: '@model' }, 'Model') + t.ar('M436,177 C456,177 444,222 456,226', [466, 230], { on: 1, wait: '@gets' }, NAVY, { a: 20 }) + t.ar('M436,315 C456,315 444,276 456,272', [466, 268], { on: 1, wait: '@description' }, NAVY, { a: -20 });
    s += t.term(X, 108, W, 280, 'The reply of the model', { on: 2, now: ['2@write'], wait: '@write' });
    [['{"type": "tool_use",', 3, '@request', ['3@request']], [' "id": "call_qb2er1k0",', 4, '@number', ['4@number']], [' "name": "get_bill",', 3, '@get', ['3@get']], [' "input": {"bill_id": "BILL-1001"}}', 3, '@id', ['3@id']], ['stop_reason: tool_use', 5, '@says', ['5@tool']]].forEach(function (l, i) { s += t.cmd(X + 12, y(i), W - 24, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += t.duo(96, 446, 344, 'No amount', 'It does not write $54.32', { on: 2, now: ['2@amount'], wait: '@amount' }, '#7FA487') + t.duo(468, 446, 344, 'It asks for a tool', 'get_bill for BILL-1001', { on: 3, now: ['3@get'], wait: '@request' }) + t.duo(840, 446, 344, 'It waits', 'It ran nothing', { on: 5, now: ['5@waits', '6@nothing'], wait: '@waits' }, '#C07F6E', 0, { on: 6, wait: '@ran' });
    s += t.note(1184, 416, 'Real reply of qwen3.5:4b', { on: 3, wait: '@request' }, 'end') + t.mid(640, 604, 'It still does not know the amount.', { on: 6, wait: '@still' }, B);
    return { s: s, dy: 8 };
  };

  // step 10: three checks, and only then the database
  S[10] = function () {
    // three gates on a track: the request waits at each bar, the bar goes up at "yes", and behind the last gate the database gives the bill
    var s = '', v = k.studio, T = { rx: -15, z: 0 }, GX = [372, 620, 868], GY = 214, at = function (x, y, m) { return Object.assign({ x: x, y: y }, T, m); }, L = when, H = { x: 0, y: 0 };
    var stop = function (i) { return at(GX[i] - 124, GY + 14); }, items = [{ k: 'track', t: '', w: 1088, h: 22, c: k.PALE, f: { d: 96, r: 10 }, at: at(640, GY + 76, { z: 34 }), path: [[0]] }];
    items.push({ k: 'db', t: k.signed('database', 'Database', 28), sub: 'All bills', w: 190, h: 124, c: 'slate', f: { d: 64, r: 18 }, at: at(1088, GY + 2), path: [[0]] });
    items.push({ k: 'req', t: 'get_bill', sub: 'BILL-1001', w: 116, h: 92, c: 'sky', f: { d: 48, r: 14, fs: 22 }, at: at(158, GY + 14), path: [[0], [1, 'go', L(1, '@gets', 0), 700, stop(0)], [2, 'go', L(2, '@list', -580), 600, stop(1)], [3, 'go', L(3, '@correctly', -420), 800, stop(2)], [6, 'go', L(6, '@yes', -420), 900, at(1084, GY + 16, { z: -72, s: .001 })]] });
    GX.forEach(function (x, i) { var n = [2, 3, 6][i], b = [L(2, '@list', -340), L(3, '@correctly', 0), L(6, '@yes', 0)][i]; [-1, 1].forEach(function (q, j) { items.push({ k: 'p' + i + j, t: '', w: 17, h: 150, c: k.PALE, f: { d: 44, r: 8 }, at: at(x + q * 52, GY - 8, { z: 50 }), path: [[0]] }); });
      items.push({ k: 'top' + i, t: i + 1, w: 134, h: 38, c: 'white', f: { d: 48, r: 14 }, at: at(x, GY - 94, { z: 52 }), path: [[0]] }); items.push({ k: 'bar' + i, t: '', w: 88, h: 16, c: 'blue', f: { d: 14, r: 8 }, at: at(x, GY + 10, { z: 56 }), path: [[0], [n, 'go', b, i ? 460 : 360, at(x, GY - 58, { z: 56, s: .92 })]] }); });
    items.push({ k: 'bill', t: '$84.20', sub: 'Dec 28, 2026', w: 190, h: 88, c: 'mint', f: { d: 40, r: 16 }, at: at(1088, GY + 156, { z: 50 }), dx: -1, path: [[7, 'drop', L(7, '@eighty', 100), 760]], up: 30 });
    var d = k.d3({ id: 'k8', g: 0, items: items, cam: [2600, '50% 24%'] }); s += d.s;
    [['In the list?', 'Yes: get_bill', 2, '@is', L(2, '@list', 0)], ['Input correct?', 'Yes: a bill_id', 3, '@is', L(3, '@correctly', 0)], ['This customer?', 'Yes: customer 7', 4, '@is', 0]].forEach(function (r, i) { s += t.duo(GX[i] - 119, 322, 238, r[0], r[1], { on: r[2], now: [r[2]], wait: r[3] }, '#8DA3C4', t.G, { on: i === 2 ? 6 : r[2], wait: i === 2 ? '@yes' : r[4] }); });
    s += t.txt(GX[2] - 95, 395, 'Or another one?', { on: 4, off: '6@yes', now: [], wait: '@another' }, t.GREY);
    s += t.duo(GX[2] - 119, 436, 238, 'Login', 'Customer 7', { on: 5, now: ['5@login', '5@customer'], wait: '@customer' }, '#7FA487', {}, { on: 5, wait: '@customer' }) + t.ar('M' + GX[2] + ',434 V430', [GX[2], 420], { on: 5, now: ['5@login'], wait: '@login' }, GREEN, { a: -90 });
    s += t.duo(96, 436, 640, 'The third question', 'The customer comes from the login, not the model', { on: 5, now: [], wait: 0 }, NAVY, 0, { on: 5, wait: '@never' });
    s += t.ide(96, 542, 1088, 100, 'app.py', { on: 4, now: [], wait: '@person' }) + t.src(108, 610, 1064, 0, C.k('if') + ' OWNER[bill_id] != customer: ' + C.k('return') + ' ' + C.s('"ERROR: this customer has no such bill"'), { on: 4, now: ['5@customer'], wait: '@person+300' });
    return { s: s, dy: 2, go: d.go };
  };

  // step 11: the list of messages at the left; at the right the two times that the model works
  S[11] = function () {
    var s = '', X = 96, W = 560, RX = 760, RW = 424, Y = [178, 288, 398, 508], M = [['Question', 'How much is BILL-1001?', 0, 0], ['Request', 'get_bill for BILL-1001', 0, 0], ['Result', '$84.20, due Dec 28, 2026', 1, '@row'], ['Answer', 'BILL-1001 is $84.20', 4, '@writes']];
    // the conversation is a box of glass that fills: each new message is one more block, and all of them go to the model
    var L = when, CO = ['violet', 'sky', 'mint', 'white'], d = k.d3({ id: 'k9', P: { x: X + W / 2, y: 362, rx: -7, ry: 13 }, W: W - 16, H: 498, g: { d: 96 }, cam: [2400, '44% 40%'], title: 'One conversation',
      items: M.map(function (m, i) { return { k: 'm' + i, t: m[0] + (i === 1 || i === 2 ? ' …1k0' : ''), sub: m[1], w: W - 78, h: 86, c: CO[i], f: { d: 56, r: 16 }, x: 0, y: -150 + i * 101, z: -14, dx: i === 3 ? 260 : -260, path: i < 2 ? [[0]] : i === 2 ? [[1, 'slide', L(1, '@row', 200), 800]] : [[4, 'slide', L(4, '@writes', 0), 800]] }; }),
      more: { 1: function (mv) { if (mv) v.glow('k9Gr', true, L(1, '@same', 0), 1500); }, 3: function (mv) { if (mv) v.glow('k9Gr', true, L(3, '@all', 0), 1800); } } }), v = k.studio;
    s += d.s;
    var ca = function (y, a, b, c, o, o2, o3) { return part('<rect class="hl" x="' + (RX - 6) + '" y="' + (y - 6) + '" width="' + (RW + 12) + '" height="196" rx="14"/><rect class="sheet" x="' + RX + '" y="' + y + '" width="' + RW + '" height="184" rx="12"/>' + text(RX + 24, y + 40, a, B), KP(o)) + t.txt(RX + 24, y + 92, b, o2) + t.txt(RX + 24, y + 140, c[0], o3) + part(text(RX + 24 + k.tw(c[0] + ' ') + 6, y + 140, c[1], B), KP(o3)); };
    s += ca(150, 'The model, first time', 'Gets: question, description', ['Writes the request:', 'tool use'], { on: 0, now: ['2@model'] }, { on: 0 }, { on: 0 }) + ca(420, 'The model, second time', 'Gets: all of it, and the result', ['Writes the answer:', 'end turn'], { on: 3, now: ['4@model'], wait: 0 }, { on: 3, now: [], wait: '@all' }, { on: 5, now: [], wait: '@end' });
    s += t.ar('M' + (RX - 14) + ',242 C716,242 712,328 680,328', [668, 328], { on: 0 }, NAVY, { a: 180 }) + t.ar('M664,440 C704,440 700,484 736,484', [748, 484], { on: 3, now: ['3@sends'], wait: '@sends' }, GREEN) + t.ar('M' + (RX - 14) + ',556 H680', [668, 556], { on: 4, now: ['4@writes'], wait: '@writes' }, NAVY, { a: 180 });
    s += part(label(972, 378, 'It keeps nothing'), { on: 2, off: 6, now: ['2@nothing'], wait: '@nothing' }) + part(label(972, 378, 'Your code works here'), { on: 6, now: ['6@code'], wait: '@code' });
    return { s: s, dy: 2, go: d.go };
  };

  // step 13: the real run, twenty runs, and the pull request
  S[13] = function () {
    k.dir = 'bill-app';
    var L8 = when(8, '@closes', 0) - 450, s = '', X = 96, W = 744, y = function (i) { return 184 + i * 36; };
    s += t.term(X, 108, W, 286, 'Terminal', { on: 0, now: ['1@terminal'] }) + t.typ('ty13', X + 12, y(0), W - 24, '$ uv run python tool_claude.py', { on: 0, now: ['1@program'] }, when(1, '@starts', 0), 46);
    [['stop_reason: tool_use', 2, '@tool', ['2@tool']], ["  block: tool_use {'bill_id': 'BILL-1001'}", 2, '@request', ['2@request']], ['stop_reason: end_turn', 3, '@end', ['3@end']], ['answer: Bill BILL-1001 is for $84.20', 3, '@answer', ['3@amount']], ['        and is due on December 28, 2026.', 3, '@answer', ['3@date']]].forEach(function (l, i) { s += t.cmd(X + 12, y(i + 1), W - 24, l[0], { on: l[1], now: l[3], wait: l[2] }); });
    s += t.who('Alice', 1030, 326, 1.5, { on: 1, now: ['1@alice', '4@she'], wait: 0 });
    s += t.win(X, 412, 536, 206, 'The same question, 20 times', 'qwen', { on: 4, now: ['4@twenty'], wait: '@asks' }) + t.runs(X + 24, 492, 'vvvvvvvvvvvvvvvvvvv-', 10, { v: [5, '@nineteen'], '-': [6, '@one'] }) + t.note(X + 24, 600, '19 right, 1 gives no answer, 0 invented', { on: 6, wait: '@answer' });
s += k.work.pr(664, 412, 520, 206, 'A tool for bills', 62, { on: 7, now: ['7@pull'], wait: '@pull' }) + t.txt(720, 504, 'Three checks in the code', { on: 7, wait: '@change' }) + t.ok(700, 496, { on: 8, wait: '@checks' }) + k.work.approved(688, 540, 'A teammate approved it', { on: 8, wait: '@yes' }) + t.txt(720, 590, 'Closes issue 61', { on: 8, wait: '@closes' }, t.G) + t.ok(700, 582, { on: 8, wait: '@closes' }) + part('<rect x="1052" y="421" width="122" height="34" rx="17" fill="#8250DF"/>' + k.real.pull(1072, 438, '#fff') + '<text x="1087" y="445" style="font-size:20px;fill:#fff;font-weight:600">Merged</text>', KP({ on: 8, now: [], wait: L8 }));
    return k.typed({ s: s, dy: 6 }, 8);
  };
})();

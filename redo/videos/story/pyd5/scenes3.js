/* Steps 11 and 13 to 17: the longest wait, calculated; one after the other and together on one time line; async, await and gather; the two traps.
   In all time lines: call 1 is teal, call 2 is ochre, call 3 is violet. The grey lane is the one thread */
(function () {
  var k = KIT, S = k.S, t = k.so, v = k.studio, w = k.work, n = k.nums, N = n.C, part = k.part, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, bold = 'font-weight:650';
  var EDGE = '#8DA3C4', CC = [N.teal, N.ochre, N.violet], RED = function (s) { return '<tspan fill="#FFA39A">' + s + '</tspan>'; }, on = function (a, b, c, d) { var o = { on: a, now: c || [], wait: b === undefined ? 0 : b }; if (d) o.off = d; return o; };
  // a bar that grows from left to right while the time goes: from `at` ms, for `ms`
  var Q = [];
  function grow(id, x, y, W, H, c, o, at, ms) { Q.push({ id: id, on: o.on, at: at, ms: ms, W: W }); return part('<clipPath id="' + id + 'c"><rect class="own" id="' + id + '" x="' + x + '" y="' + (y - H / 2 - 4) + '" width="' + W + '" height="' + (H + 8) + '"/></clipPath><g clip-path="url(#' + id + 'c)"><rect x="' + (x + 1) + '" y="' + (y - H / 2) + '" width="' + (W - 2) + '" height="' + H + '" rx="8" fill="' + c + '"/></g>', KP(Object.assign({}, o, { now: [], wait: Math.max(0, at - 60) }))); }
  function grown(d, beats) { var G = Q, go = d.go || {}, i; Q = []; for (i = 0; i <= beats; i++) (function (b, old) { go[b] = function (mv) { if (old) old(mv); G.forEach(function (g) { if (!mv || b !== g.on) k.fly(g.id, false, [[0, [0, 0], 1]]); else k.fly(g.id, mv, [[0, [-g.W, 0], 1], [g.at, [-g.W, 0], 1, 'linear'], [g.at + g.ms, [0, 0], 1]]); }); }; })(i, go[i]); d.go = go; return d; }
  var ask = function (x, y, W, H, o) { return part('<rect class="own" x="' + x + '" y="' + (y - H / 2) + '" width="' + W + '" height="' + H + '" rx="9" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x + W / 2, y + 8.2, '?', { a: 'middle', s: bold }), KP(o)); };
  // a time line: a card with lanes. X0: the place of second 0, U: one second, R: the middle of each lane
  function lanes(y, H, X0, U, max, o) { var s = '<rect class="sheet" x="96" y="' + y + '" width="1088" height="' + H + '" rx="12"/>', i; for (i = 0; i <= max; i++) s += '<path d="M' + (X0 + i * U) + ',' + (y + 48) + ' V' + (y + H - 14) + '" stroke="#D5DDEA" stroke-width="2"/>' + text(X0 + i * U, y + 34, i, { a: 'middle', s: bold }); return part(s + text(120, y + 34, 'Second', B), KP(o)); }
  var lane = function (y, name, o, c) { return part('<rect class="hl" x="108" y="' + (y - 23) + '" width="176" height="46" rx="8"/>' + (c ? '<rect x="120" y="' + (y - 9) + '" width="18" height="18" rx="5" fill="' + c + '"/>' : '') + text(c ? 150 : 120, y + 8.2, name, { s: c ? '' : bold }), KP(o)); };
  var held = function (x, y, W, s, o, c) { return part('<rect class="hl" x="' + (x - 4) + '" y="' + (y - 24) + '" width="' + (W + 8) + '" height="48" rx="11"/><rect x="' + (x + 1) + '" y="' + (y - 19) + '" width="' + (W - 2) + '" height="38" rx="8" fill="' + (c || '#DDE3EC') + '"/>' + (s ? text(x + W / 2, y + 8.2, s, { a: 'middle' }) : ''), KP(o)); };

  // step 11: the longest wait. 72.5 units are one second. Tries are blue, waits are grey
  S[11] = function () {
    var s = '', X = 96, U = 72.5, y = 172, H = 60, TR = [0, 3, 7, 13], WT = [[2, 1, '@one'], [5, 2, '@two'], [9, 4, '@four']], x = function (a) { return X + a * U; };
    s += TR.map(function (a, i) { return part(text(x(a + 1), 130, 'Try ' + (i + 1), { a: 'middle', s: bold }), KP(on(0))) + ask(x(a) + 2, y, 2 * U - 4, H, { on: 0, off: '4@two' }) + part('<rect class="hl" x="' + (x(a) - 3) + '" y="' + (y - H / 2 - 5) + '" width="' + (2 * U + 6) + '" height="' + (H + 10) + '" rx="13"/><rect x="' + (x(a) + 2) + '" y="' + (y - H / 2) + '" width="' + (2 * U - 4) + '" height="' + H + '" rx="10" fill="' + N.blue + '"/>' + text(x(a + 1), y + 8.2, '2 s', { a: 'middle', s: bold + ';fill:#fff' }), KP(on(4, L(4, '@two', 0) + i * 130, ['4@two', '5@eight']))); }).join('');
    s += WT.map(function (q, i) { var m = x(q[0] + q[1] / 2); return part(text(m, 130, 'Wait', { a: 'middle' }), KP(on(0, 0, ['1@waits', '3@three']))) + ask(x(q[0]) + 2, y, q[1] * U - 4, H, { on: 0, off: '2' + q[2] }) + part('<rect class="hl" x="' + (x(q[0]) - 3) + '" y="' + (y - H / 2 - 5) + '" width="' + (q[1] * U + 6) + '" height="' + (H + 10) + '" rx="13"/><rect x="' + (x(q[0]) + 2) + '" y="' + (y - H / 2) + '" width="' + (q[1] * U - 4) + '" height="' + H + '" rx="10" fill="' + N.grey + '"/>' + text(m, y + 8.2, q[1] + ' s', { a: 'middle', s: bold + ';fill:#fff' }), KP(on(2, q[2], ['2' + q[2], '3@three', '5@seven']))); }).join('');
    s += part('<path d="M' + X + ',214 v14 H' + x(15) + ' v-14" stroke="#B4533B" stroke-width="3" fill="none" stroke-linejoin="round"/><rect x="560" y="214" width="160" height="30" fill="#fff"/>' + text(640, 237, '15 seconds', { a: 'middle', s: w.BAD.s }), KP(on(5, '@fifteen')));
    // the three sums
    var Y = [306, 376, 446], nm = ['All waits', 'All tries', 'Together'];
    s += nm.map(function (q, i) { return part(text(X, Y[i] + 8.2, q, B), KP(on(1, i ? '@longest' : '@waits', [['3@three'], ['4@four'], ['5@worst']][i]))) + ask(526, Y[i], 74, 44, { on: 1, wait: i ? '@longest' : '@waits', off: ['3@seven', '4@eight', '5@fifteen'][i] }) + part(text(618, Y[i] + 8.2, 'seconds'), KP(on(1, i ? '@longest' : '@waits'))); }).join('');
    s += n.eq(226, Y[0], [{ v: 1, c: N.grey, w: 54, o: on(3, '@one', ['3@one']) }, '+', { v: 2, c: N.grey, w: 54, o: on(3, '@two', ['3@two']) }, '+', { v: 4, c: N.grey, w: 54, o: on(3, '@four', ['3@four']) }]) + n.eq(526, Y[0], [{ v: 7, big: 1, w: 74, o: on(3, '@seven', ['3@seven', '5@seven']) }]);
    s += n.eq(226, Y[1], [{ v: 4, c: N.navy, w: 54, o: on(4, '@four', ['4@four']) }, '×', { v: 2, c: N.blue, w: 54, o: on(4, '@two#2', ['4@two#2']) }]) + n.eq(526, Y[1], [{ v: 8, big: 1, w: 74, o: on(4, '@eight', ['4@eight', '5@eight']) }]);
    s += n.eq(226, Y[2], [{ v: 7, w: 54, o: on(5, '@seven', ['5@seven']) }, '+', { v: 8, w: 54, o: on(5, '@eight', ['5@eight']) }]) + n.eq(526, Y[2], [{ v: 15, big: 1, w: 74, o: on(5, '@fifteen', ['5@fifteen']) }]);
    s += Y.map(function (q, i) { return part(text(505, q + 9, '=', { a: 'middle', s: bold + ';font-size:26px;fill:#4A5876' }), KP(on(1, i ? '@longest' : '@waits'))); }).join('');
    // what we know of the loop
    s += w.paper(748, 262, 436, 256, 'What we know', NAVY, on(1, '@longest')) + [['Tries', '4', 1, '@longest', ['3@four', '4@four']], ['The first wait', '1 second', 2, '@one', ['2@first']], ['Each next wait', 'Double', 1, '@longest', ['2@next']], ['The limit of a try', '2 seconds', 1, '@longest', ['4@each']]].map(function (q, i) { var y = 356 + i * 46; return w.row(748, y, 436, q[0], i === 1 ? '' : q[1], on(1, '@longest', q[4])) + (i === 1 ? part(text(1160, y, q[1], { a: 'end', s: bold }), KP(on(2, '@one'))) : ''); }).join('');
    s += w.ltag('Too long for a customer?', X, 562, on(6, '@long', ['6@long'])) + w.ltag('Fewer tries', 430, 562, on(6, '@fewer', ['6@fewer'])) + w.ltag('Shorter waits', 640, 562, on(6, '@shorter', ['6@shorter'])) + w.ltag('The code of Victor: first wait 0.2 s', 96, 618, on(7, '@code', ['7@first']));
    return { s: s };
  };

  // step 13: one after the other
  var X0 = 330, U = 262, SY = 262, SH = 290, RY = [336, 392, 448, 504];
  S[13] = function () {
    k.dir = 'support'; var s = '', sec = [['@goes', '@comes', 4], ['@goes', '@comes', 5], ['@third', '@comes', 6]];
    s += w.term(96, 100, 560, 146, 'Terminal', on(1)) + w.typ('ty13', 108, 166, 536, '$ uv run python async_demo.py', on(1), 80, 46) + w.cmd(108, 206, 536, 'one by one: 3.2 s', on(1, '@more', ['1@more']));
    s += k.duoI('cpu', 680, 126, 504, 'The computer', 'Almost no work, it only waits', on(2, '@computer', ['2@nothing']), 0, on(2, '@nothing'));
    s += lanes(SY, SH, X0, U, 3, on(1, '@three')) + lane(RY[0], 'The thread', on(1, '@three', ['2@waits'])) + [0, 1, 2].map(function (i) { return lane(RY[i + 1], 'Call ' + (i + 1), on(1, L(1, '@three', 0) + 150 + i * 200, [['4@first'], ['5@second'], ['6@third']][i]), CC[i]); }).join('');
    sec.forEach(function (q, i) {
      var a = L(q[2], q[0], 0), e = L(q[2], q[1], 0) + 260, x = X0 + i * U;
      s += held(x, RY[0], U, 'Waits', on(q[2], a + 200)) + grow('g13' + i, x, RY[i + 1], U, 38, CC[i], on(q[2]), a, e - a) + w.ok(x + U - 22, RY[i + 1], on(q[2], e)) + part(text(x + U / 2, RY[i + 1] + 8.2, 'Call ' + (i + 1), { a: 'middle', s: bold + ';fill:#fff' }), KP(on(q[2], (a + e) / 2)));
    });
    s += part(text(96, 605, 'The times add up', B), KP(on(6, '@so'))) + n.eq(330, 597, [{ v: 1, c: CC[0], w: 62, o: on(6, '@so') }, '+', { v: 1, c: CC[1], w: 62, o: on(6, L(6, '@so', 0) + 160) }, '+', { v: 1, c: CC[2], w: 62, o: on(6, L(6, '@so', 0) + 320) }, '=', { v: '3 seconds', big: 1, w: 160, o: on(6, '@add', ['6@add']) }]) + part(k.small(1184, 605, 'Example: one second for each call', 'end'), KP(on(3, '@one')));
    return k.typed(grown({ s: s }, 6), 6);
  };

  // step 14: all three together, and then ten
  S[14] = function () {
    k.dir = 'support'; var s = '', D = 28, a4 = L(4, '@works', 0), e4 = L(4, '@near', 0), i;
    s += w.term(96, 100, 560, 146, 'Terminal', on(0)) + w.cmd(108, 162, 536, '$ uv run python async_demo.py', on(0)) + w.cmd(108, 194, 536, 'one by one: 3.2 s', on(0, 0, ['5@same'])) + w.cmd(108, 226, 536, 'gather: 1.0 s, results [1.0, 1.0, 1.0]', on(5, '@one', ['5@one']));
    s += k.duoI('cpu', 680, 126, 504, 'One thread', 'It starts all three, then it waits', on(1, '@one', ['1@one']), 0, on(1, '@starts'));
    s += lanes(SY, SH, X0, U, 3, on(0)) + lane(RY[0], 'The thread', on(0, 0, ['1@thread', '2@thread']));
    var F = '6@ten';
    s += [0, 1, 2].map(function (i) { return lane(RY[i + 1], 'Call ' + (i + 1), Object.assign(on(0, 0, [['2@first'], ['3@second'], ['3@third']][i]), { off: F }), CC[i]); }).join('');
    // the thread sends: three short moments, then it is free to wait for all
    [['@sends', 2], ['@second', 3], ['@third', 3]].forEach(function (q, i) {
      var x = X0 + i * D; s += part('<rect class="hl" x="' + (x - 4) + '" y="' + (RY[0] - 24) + '" width="' + (D + 6) + '" height="48" rx="9"/><rect x="' + (x + 1) + '" y="' + (RY[0] - 19) + '" width="' + (D - 2) + '" height="38" rx="6" fill="' + CC[i] + '"/>' + text(x + D / 2, RY[0] + 8.2, i + 1, { a: 'middle', s: bold + ';fill:#fff' }), KP(on(q[1], q[0], [q[1] + q[0]], '6@ten')));
      s += part('<path d="M' + (x + D) + ',' + (RY[i + 1] - 19) + ' v38" stroke="' + CC[i] + '" stroke-width="5" stroke-linecap="round"/>', KP(on(q[1], L(q[1], q[0], 0) + 260, [], F)));
      s += grow('g14' + i, x + D, RY[i + 1], U, 38, CC[i], Object.assign(on(4), { off: F }), a4 + i * 60, e4 - a4 + 200) + part(text(x + D + U / 2, RY[i + 1] + 8.2, 'Call ' + (i + 1), { a: 'middle', s: bold + ';fill:#fff' }), KP(on(4, (a4 + e4) / 2 + i * 60, [], F))) + w.ok(x + D + U - 22, RY[i + 1], on(4, e4 + 260 + i * 60, [], F));
    });
    s += w.txt(X0 + D + 18, RY[0] + 8.2, 'Does not wait', on(2, '@not', ['2@not'], 3), B) + held(X0 + 3 * D, RY[0], U, 'Waits for all', on(3, '@all', ['3@all'], '6@ten')) + held(X0 + 82, RY[0], U, 'Waits for all', on(6, L(6, '@ten', 0) + 900));
    // ten calls
    for (i = 0; i < 10; i++) { var y = 379 + i * 16.2, x = X0 + i * 8 - D + 8; s += part('<rect x="' + (X0 + i * 8 + 1) + '" y="' + (RY[0] - 19) + '" width="6.4" height="38" rx="2" fill="' + (CC[i] || N.blue) + '"/><rect x="' + (x + D) + '" y="' + (y - 6) + '" width="7" height="12" rx="2" fill="' + (CC[i] || N.blue) + '"/>', KP(on(6, L(6, '@ten', 0) + 200 + i * 60))) + grow('g14t' + i, x + D, y, U, 12, CC[i] || N.blue, on(7), L(7, '@about', 0), 640); }
    s += part(text(120, 440, 'Ten calls', B), KP(on(6, '@ten', ['6@ten']))) + ask(884, 452, 74, 44, on(6, '@long', [], '7@about')) + part(text(884, 460, 'About one second', B), KP(on(7, '@about', ['7@one'])));
    s += w.ltag('Before: 3 seconds', 96, 598, on(5, '@same', [])) + w.ltag('Together: 1 second', 330, 598, on(5, '@one', ['5@one'])) + w.ltag('They wait at the same time', 610, 598, on(7, '@all', ['7@same']));
    return grown({ s: s }, 7);
  };

  // step 15: the three words
  S[15] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 176 + i * 38; }, call = 'client.' + C.f('get') + '(URL, params={' + C.s('"seconds"') + ': seconds})', def = C.k('def') + ' ' + C.f('fetch') + '(client: httpx.AsyncClient, seconds: ' + C.n('float') + ') -> ' + C.n('float') + ':', BY = 566, bx = [330, 560, 790];
    s += w.ide(X, 100, W, 270, 'async_demo.py', on(0));
    s += w.src(X + 12, y(0), W - 24, 10, '      ' + def, { on: 0, now: ['1@function'], off: '2@async' }) + part('<rect class="own" x="154" y="' + (y(0) - 15) + '" width="66" height="30" rx="7" fill="#233558" stroke="#7FA6EE" stroke-width="2" stroke-dasharray="6 5"/><text class="mono" x="187" y="' + (y(0) + 7) + '" text-anchor="middle" fill="#fff" style="fill:#fff">?</text>', KP(on(1, '@special', [], '2@async'))) + w.src(X + 12, y(0), W - 24, 10, C.k('async') + ' ' + def, on(2, L(2, '@async', 0) + 170, ['2@async']));
    s += w.src(X + 12, y(1), W - 24, 11, '    resp = ' + call, { on: 0, now: ['3@slow'], off: '3@await' }) + w.src(X + 12, y(1), W - 24, 11, '    resp = ' + C.k('await') + ' ' + call, on(3, L(3, '@await', 0) + 170, ['3@await', '4@means'])) + w.src(X + 12, y(2), W - 24, 12, '    ' + C.k('return') + ' resp.json()[' + C.s('"slept"') + ']', on(0));
    s += w.src(X + 12, y(3) + 12, W - 24, 23, 'results = ' + C.k('await') + ' asyncio.' + C.f('gather') + '(', on(0, 0, ['5@gather'])) + w.src(X + 12, y(4) + 12, W - 24, '', '    ' + C.f('fetch') + '(client, ' + C.n('1') + '), ' + C.f('fetch') + '(client, ' + C.n('1') + '), ' + C.f('fetch') + '(client, ' + C.n('1') + '))', on(0, 0, ['5@starts']));
    [['async def', 'Kotlin: suspend fun', 2, '@python', '@kotlin', EDGE], ['await', 'Before each slow call', 3, '@await', '@await', NAVY], ['gather', 'All calls start together', 5, '@gather', '@starts', GREEN]].forEach(function (q, i) { s += t.duo(X + i * 369, 386, 350, q[0], q[1], on(q[2], q[3], [q[2] + q[3]]), q[5], 0, on(q[2], i ? q[4] : L(2, '@python', 0) + 300)); });
    // the thread goes from call to call
    s += part('<rect class="sheet" x="96" y="496" width="1088" height="148" rx="12"/>' + text(120, 540, 'The thread', B) + text(120, BY + 40, 'The calls', B), KP(on(1))) + [0, 1, 2].map(function (i) { return part('<rect class="hl" x="' + (bx[i] - 90) + '" y="' + (BY + 3) + '" width="180" height="56" rx="13"/><rect x="' + (bx[i] - 85) + '" y="' + (BY + 8) + '" width="170" height="46" rx="10" fill="' + CC[i] + '"/>' + text(bx[i] - 8, BY + 39.2, 'Call ' + (i + 1), { a: 'middle', s: bold + ';fill:#fff' }), KP(on(1, 0, [['4@here'], [], []][i]))); }).join('');
    s += part('<g id="th15">' + k.known('cpu', bx[0], 532, 44) + '</g>', KP(on(1))) + part(text(930, 540, 'Waits for answer 1', B), KP(on(4, '@wait', [], '4@give'))) + part(text(930, 540, 'Free for other work', B), KP(on(4, '@other', ['4@other'], '5@answers')));
    s += [0, 1, 2].map(function (i) { return w.ok(bx[i] + 62, BY + 31, on(5, L(5, '@answers', 0) + i * 200)); }).join('') + part(text(930, 540, 'Answers: 1, 2, 3', B), KP(on(5, L(5, '@answers', 0) + 200))) + part(text(930, 605, 'The same order', B), KP(on(5, '@same', ['5@order'])));
    return { s: s, go: { 4: function (mv) { var a = L(4, '@give', 0), b = L(4, '@other', 0); k.fly('th15', mv, [[0, [0, 0], 1], [a, [0, 0], 1, v.IO], [a + 420, [230, 0], 1], [Math.max(b, a + 500), [230, 0], 1, v.IO], [Math.max(b, a + 500) + 420, [460, 0], 1]]); }, 5: function () { k.fly('th15', false, [[0, [460, 0], 1]]); } } };
  };

  // step 16: the forgotten word
  S[16] = function () {
    k.dir = 'support'; var s = '', X = 96, W = 1088, q = function (x) { return { x: x, y: 178, z: 0, rx: -14, ry: 0 }; }, A = q(236), M = q(640), P = q(1044);
    s += v.scene(v.shade('g16g', 1080, 60, .1) + v.solid('g16h', 'Trap 1', 230, 100, 'clay', { d: 60, fs: 33, r: 18 }) + v.solid('g16i', 'Trap 2', 230, 100, 'clay', { d: 60, fs: 33, r: 18 }) + v.solid('g16a', 'fetch(...)', 240, 100, 'sky', { d: 60, fs: 31, r: 18 }) + v.solid('g16b', 'Not sent', 230, 100, 'clay', { d: 60, fs: 33, r: 18 }) + v.solid('g16p', 'Partner', 240, 100, 'slate', { d: 60, fs: 33, r: 18 }), { on: 0 }, 'g16', [2600, '50% 28%']);
    s += ask(560, 178, 160, 92, on(2, '@await', [], '3@never')) + w.txt(236, 276, 'Without await', on(2, '@forgets', ['2@await']), { a: 'middle', s: bold }) + w.txt(1044, 276, 'No call arrives', on(3, '@out', ['3@out']), { a: 'middle', s: bold });
    s += w.ide(X, 300, W, 142, 'async_demo.py', on(2)) + w.src(X + 12, 376, W - 24, 18, C.k('for') + ' s ' + C.k('in') + ' (' + C.n('1') + ', ' + C.n('1') + ', ' + C.n('1') + '):', on(2)) + w.src(X + 12, 414, W - 24, 19, '    ' + C.k('await') + ' ' + C.f('fetch') + '(client, s)', { on: 2, now: ['2@calls'], off: '2@forgets' }) + w.src(X + 12, 414, W - 24, 19, '    ' + C.f('fetch') + '(client, s)', on(2, L(2, '@forgets', 0) + 170, ['2@await']), 'bad');
    s += w.term(X, 458, W, 184, 'Terminal, the script with one word less', on(2, '@make')) + w.cmd(X + 12, 523, W - 24, '$ uv run python async_demo.py', on(2, '@make')) + w.cmd(X + 12, 565, W - 24, RED(".../async_demo.py:19: RuntimeWarning: coroutine 'fetch' was never awaited"), on(3, '@prints', ['3@warning', '4@warnings']), 1) + w.cmd(X + 12, 607, W - 24, RED('one by one: 0.0 s'), on(4, '@goes', ['4@goes']), 1);
    return { s: s, go: t.act(4, [{ id: 'g16g', at: function () { return { x: 640, y: 262, z: -220 }; } }].concat([['h', 460, 0], ['i', 820, 260]].map(function (b) { var p = q(b[1]); return { id: 'g16' + b[0], at: function (m) { return m === 1 && p; }, m: { 1: function () { return v.drop(p, L(1, '@two', 0) + b[2], 620, 120); }, 2: function () { return t.goes(p, 0); } } }; })).concat([{ id: 'g16a', at: function (m) { return m > 1 && A; }, m: { 2: function () { return v.drop(A, 300, 640, 130); } } }, { id: 'g16p', at: function (m) { return m > 1 && P; }, m: { 2: function () { return v.drop(P, 480, 640, 130); } } }, { id: 'g16b', at: function (m) { return m > 2 && M; }, m: { 3: function () { return v.drop(M, L(3, '@never', 0) + 260, 640, 130); } } }])) };
  };

  // step 17: two kinds of sleep on the same time line
  S[17] = function () {
    var s = '', x0 = 352, u = 212, RX = 1010, T1 = 100, T2 = 330, H = 222, R = function (T, i) { return T + 78 + i * 46; }, a3 = L(3, '@each', 0), code = function (T, c, o) { return part(text(120, T + 34, c, { f: 1, s: bold }), KP(o)); };
    [[T1, 'asyncio.sleep(1)', 2, '@take'], [T2, 'time.sleep(1)', 1, '@normal']].forEach(function (q, j) {
      var g = '<rect class="sheet" x="96" y="' + q[0] + '" width="1088" height="' + H + '" rx="12"/>', i; for (i = 0; i <= 3; i++) g += '<path d="M' + (x0 + i * u) + ',' + (q[0] + 46) + ' V' + (q[0] + H - 12) + '" stroke="#D5DDEA" stroke-width="2"/>' + text(x0 + i * u, q[0] + 34, i, { a: 'middle', s: bold });
      s += part(g, KP(on(q[2], q[3]))) + code(q[0], q[1], on(q[2], q[3], [])) + [0, 1, 2].map(function (i) { return lane(R(q[0], i), 'Function ' + (i + 1), on(2, L(2, '@three', 0) + i * 160, []), CC[i]); }).join('');
    });
    s += part(text(1164, T2 + 34, 'Trap 2', { a: 'end', s: w.BAD.s }), KP(on(1, '@trap')));
    // the example of the task: one second
    s += part('<path d="M' + x0 + ',' + (T1 + H - 16) + ' h' + u + '" stroke="#4680DB" stroke-width="4"/>' + text(x0 + u + 16, T1 + H - 14, 'One second each', B), KP(on(2, '@one', ['2@one'], '3@each')));
    [0, 1, 2].forEach(function (i) { s += grow('w17a' + i, x0, R(T1, i), u, 34, CC[i], on(3), a3 + i * 90, L(3, '@back', 0) - a3) + w.ok(x0 + u - 20, R(T1, i), on(3, L(3, '@three', 0) + i * 120)); });
    s += w.txt(x0 + u + 24, R(T1, 0) + 8.2, 'Thread is free', on(3, '@gives', ['3@gives']), B) + w.txt(RX, R(T1, 1) + 8.2, '1 second', on(3, '@one#2', ['3@one#2']), w.G);
    var K = [[4, '@keeps', '@one'], [5, '@keeps', '@two'], [6, 0, '@three']];
    K.forEach(function (q, i) { var a = q[1] ? L(q[0], q[1], 0) : 60, e = L(q[0], q[2], 0) + 240; s += grow('w17b' + i, x0 + i * u, R(T2, i), u, 34, CC[i], on(q[0]), a, e - a) + w.ok(x0 + i * u + u - 20, R(T2, i), on(q[0], e)); if (i < 2) s += part(text(x0 + i * u + 76, R(T2, i) + 8.2, 'Keeps it', { a: 'middle', s: bold + ';fill:#fff' }), KP(on(q[0], (a + e) / 2))); });
    [1, 2].forEach(function (i) { s += part('<rect x="' + (x0 + 2) + '" y="' + (R(T2, i) - 17) + '" width="' + (i * u - 4) + '" height="34" rx="8" fill="#F6DDD4"/>' + text(x0 + i * u / 2, R(T2, i) + 8.2, 'Stands still', { a: 'middle', s: w.BAD.s }), KP(on(7, L(7, '@other', 0) + (i - 1) * 160))); });
    s += ask(RX, R(T2, 2), 74, 40, on(5, '@when', [], '6@three')) + w.txt(RX, R(T2, 2) + 8.2, '3 seconds', on(6, '@three', ['6@three']), w.BAD);
    s += w.ltag('As slow as one after the other', 96, 598, on(6, '@slow', ['6@slow'])) + w.ltag('One thread stops: all calls stop', 496, 598, on(7, '@thread', ['7@thread']));
    return grown({ s: s }, 7);
  };
})();

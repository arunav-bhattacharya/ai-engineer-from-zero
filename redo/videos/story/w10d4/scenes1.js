/* Steps 2 to 8: where the copies come from, the copy shop, what each part means, the mask at the entry, the code, the count, card or order */
(function () {
  var k = KIT, S = k.S, t = k.so, f = k.f10, v = k.studio, w = k.work, part = k.part, label = k.label, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = w.B, KP = w.KP, C = k.tokd, mix = t.mix, nb = function (s) { return s.replace(/ /g, '\u00a0'); };
  var EDGE = '#8DA3C4', hop = function (q, a, h) { return [[0, q], [a, q, v.IO], [a + 260, mix(q, { y: q.y - (h || 18), z: (q.z || 0) + 36 }), v.IO], [a + 640, q]]; }, mid = { a: 'middle', s: w.bold };
  var CARD = '4111 1111 1111 1111', SH = '•••• 1111', DARK = ['#6B7893', '#46536E', '#36425C', '#232C42', '#FFFFFF'];

  // step 2: one message, eight copies
  S[2] = function () {
    var s = '', X = 262, at = function (x, y) { return { x: x, y: y, z: 0, rx: -13, ry: -5 }; }, PL = [['Prompt', 1, 2, '@prompt', '@one'], ['Log', 2, 3, '@log', '@two'], ['Trace', 4, 4, '@trace', '@four'], ['Answer', 1, 5, '@answer', '@number']], html = '', list = [];
    s += w.who('Victor', 158, 440, 1.6, { on: 0, now: ['1@victor'] }) + part('<rect class="hl" x="' + (X - 6) + '" y="98" width="934" height="72" rx="13"/><rect class="sheet" x="' + X + '" y="104" width="922" height="60" rx="12"/>' + k.known('message', X + 40, 134, 32) + text(X + 66, 143, 'The message', B), KP({ on: 0, now: ['1@message'] })) + w.txt(X + 238, 143, 'My card ' + CARD + ' was charged twice.', { on: 1, wait: '@message' });
    PL.forEach(function (p, j) {
      var y = 236 + j * 92; s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (y - 40) + '" width="934" height="84" rx="13"/><rect class="sheet" x="' + X + '" y="' + (y - 34) + '" width="922" height="72" rx="12"/>' + k.known(p[0].toLowerCase(), X + 40, y, 32) + text(X + 66, y + 9, p[0], B), KP({ on: p[2], now: [p[2] + p[3]], wait: p[3] })) + w.txt(X + 896, y + 9, p[1] === 1 ? '1 copy' : p[1] + ' copies', { on: p[2], now: [p[2] + p[4]], wait: p[4] }, { a: 'end', s: w.bold });
      for (var i = 0; i < p[1]; i++) (function (i) { var id = 'g2' + j + i, q = at(500 + i * 144, y + 2); html += v.solid(id, '4111…1111', 134, 42, 'clay', { d: 26, fs: 22, r: 11 }); var m = {}; m[p[2]] = function () { return v.slide(q, L(p[2], p[4], 0) + i * 190, 560, 180); }; list.push({ id: id, at: function (n) { return n >= p[2] && q; }, m: m }); })(i);
    });
    s += v.scene(html, { on: 0 }, 'g2', [2600, '50% 50%']) + part(label(0, 596, '8 full copies of one number', null, { left: X }), { on: 5, now: ['5@eight'], wait: '@eight' }) + w.txt(X + 922, 604, 'The screen: only here it is hidden', { on: 6, now: ['6@screen'], wait: '@screen' }, { a: 'end' }) + w.note(X, 646, 'Real run: qwen3.5:4b, a public test number, shortened in the blocks', { on: 2, wait: '@prompt' });
    return { s: s, dy: -6, go: t.act(6, list) };
  };

  // step 3: the copy shop, one time
  S[3] = function () {
    var s = '', R = { x: 330, y: 396, f: 1.5 }, c = f.at(R, -32, 20), z = f.at(R, -30, -42), q = f.at(R, 40, 22), X = 690, HX = X + 20;
    s += f.room('CopyShop', { on: 0 }, R) + f.thing('CopierPages', q, 1.5, { on: 0, off: '6@five', now: [] }, { pages: 'full' }) + f.thing('CopierPages', q, 1.5, { on: 6, now: ['6@safe'], wait: '@five' }, { pages: 'black' });
    s += f.man(f.CARL, c[0], c[1], 1.66, { on: 0, now: ['1@carl', '2@he', '3@he'] }, { pose: 'carry' }) + part(label(c[0], c[1] + 36, 'Carl'), { on: 0, now: ['1@carl'] }) + f.zoe(z[0], z[1], 1.66, { on: 5, now: ['5@zoe', '6@she'], wait: '@friend' }, { pose: 'stand' }) + part(label(z[0] - 6, z[1] - 196, 'Zoe'), { on: 5, now: ['5@zoe'], wait: '@friend' });
    // his own page stays with him; the five copies come out of the machine and go to the landlords; then the pen covers the number on his own page only
    var Z = .82, PY = 219, OY = 312, i, EZ = 'cubic-bezier(.4,0,.2,1)', from = function (i) { return [556 + i * 14 - HX - i * 82, 508 - PY]; }, own = function (b, o) { return part(f.hl(HX, OY, 72 * Z, 92 * Z) + f.page(HX, OY, b, Z), KP(o)); }, P0 = [HX + 38, OY + 56], P1 = [X + 416, OY + 70], pen = function (x, y) { return [x - P1[0], y - P1[1]]; };
    s += part(k.paper(X, 104, 494, 300, 'Carl: copies first', BAD), KP({ on: 0, now: [] }));
    s += own('full', { on: 1, now: ['1@statement'], wait: '@bank' }) + own('black', { on: 3, now: ['3@account', '4@page'], wait: '@covers+300' }) + w.txt(HX + 78, OY + 34, 'His own page', { on: 1, wait: '@bank' }) + w.txt(HX + 78, OY + 66, 'Safe, but too late', { on: 4, wait: '@but' }, { c: 'k' });
    for (i = 0; i < 5; i++) s += part('<g id="cp' + i + '">' + f.hl(HX + i * 82, PY, 72 * Z, 92 * Z, 1) + f.page(HX + i * 82, PY, 'full', Z) + '</g>', KP({ on: 2, now: ['4@number'], wait: L(2, '@five', 0) + i * 110 }));
    s += w.txt(HX, 196, '5 landlords want to see it', { on: 1, off: '2@away', wait: '@landlords' });
    s += w.txt(HX, 196, 'With 5 landlords', { on: 2, off: '4@landlords', wait: '@away' }) + w.txt(HX, 196, '5 landlords can read it', { on: 4, now: ['4@read'], wait: '@landlords' }, w.BAD);
    s += part('<g id="pn">' + k.draw('InkPen', P1[0], P1[1], 1.1, {}) + '</g>', KP({ on: 3, off: '5@pen', wait: '@takes' }));
    s += part(k.paper(X, 418, 494, 214, 'Zoe: the pen first', GREEN), KP({ on: 5, now: [], wait: '@zoe' })) + part(f.hl(HX + 410, 490, 72 * Z, 92 * Z) + f.page(HX + 410, 490, 'black', Z), KP({ on: 5, now: ['5@first', '6@one'], wait: '@first' })) + w.txt(X + 480, 604, 'Her page', { on: 5, wait: '@first' }, { a: 'end' }) + part(k.draw('InkPen', X + 414, 566, 1.2, {}), KP({ on: 5, wait: '@pen' })) + f.pages(HX, 490, 5, 82, 'black', { on: 5, now: ['5@copies'], wait: '@five' }, Z) + w.txt(HX, 604, 'One line, five safe copies', { on: 6, now: ['6@one', '6@safe'], wait: '@one' }, w.G);
    return { s: s, go: {
      2: function (mv) { for (var i = 0; i < 5; i++) { var a = L(2, '@sends', 0) + i * 70; k.fly('cp' + i, mv, [[0, from(i), 1], [a, from(i), 1, EZ], [a + 750, [0, 0], 1]]); } },
      3: function (mv) { var h = pen(c[0] + 26, c[1] - 84), n = pen(P0[0] - 30, P0[1]), m = pen(P0[0], P0[1]), a = L(3, '@pen', 0), b = L(3, '@covers', 0); k.fly('pn', mv, [[0, h, 1], [a + 300, h, 1, EZ], [b - 50, n, 1], [b + 150, n, 1, EZ], [b + 750, m, 1], [b + 1100, m, 1, EZ], [b + 1700, [0, 0], 1]]); }
    } };
  };

  // step 4: a table that fills row by row
  S[4] = function () {
    var s = '', X = 96, W = 1088, Y = 104, HD = 54, H = 112, C1 = 130, C2 = 640, y = function (i) { return Y + HD + 3 + i * H + H / 2; };
    s += part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + X + ',' + (Y + HD) + ' H' + (X + W) + '" stroke="#C9D3E6" stroke-width="2"/>' + text(C1, Y + 36, 'In the copy shop', B) + text(C2, Y + 36, 'In your app', B), KP({ on: 0 }));
    [['The account number', 'The card number', 'It comes with the message', 1, '@account', '@card', '@message'], ['The five copies', 'Prompt, log and trace', 'And each other place that saves text', 2, '@copies', '@prompt', '@place'], ['The page of Carl', 'The clean screen', 'It changes nothing for the copies', 3, '@page', '@screen', '@nothing'], ['The pen of Zoe', 'The mask at the entry', 'In the first code that gets the message', 4, '@pen', '@mask', '@code']].forEach(function (r, i) {
      var py = y(i); if (i) s += part('<path d="M' + (X + 24) + ',' + (py - H / 2) + ' H' + (X + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: 0 }));
      s += part('<rect class="hl" x="' + (C1 - 14) + '" y="' + (py - 30) + '" width="390" height="60" rx="8"/>' + text(C1, py + 8, r[0]), KP({ on: 0, now: [r[3] + r[4]] })) + w.ar('M540,' + py + ' H604', [616, py], { on: r[3], wait: r[5] });
      s += part('<rect class="hl" x="' + (C2 - 14) + '" y="' + (py - 42) + '" width="520" height="84" rx="8"/>' + text(C2, py - 6, r[1], B), KP({ on: r[3], now: [r[3] + r[5]], wait: r[5] })) + w.txt(C2, py + 27, r[2], { on: r[3], wait: L(r[3], r[6]) + 500 }, { c: 'k' });
    });
    return { s: s };
  };

  // step 5: the mask stands before the app, and each copy is short
  S[5] = function () {
    var s = '', X = 96, at = function (x, y, z) { return { x: x, y: y, z: z || 0, rx: -13, ry: -5 }; }, N0 = at(250, 262), M = at(560, 262), CP = [0, 1, 2].map(function (i) { return at(1010, 172 + i * 90); }), html;
    html = v.shade('g5g', 1080, 70, .1) + v.solid('g5n', CARD, 300, 74, 'sky', { d: 44, fs: 27, r: 16 }) + v.solid('g5t', SH, 180, 60, DARK, { d: 34, fs: 28, r: 14 }) + ['Prompt', 'Log', 'Trace'].map(function (q, i) { return v.solid('g5c' + i, k.signed(q.toLowerCase(), q + '&nbsp;&nbsp;' + SH, 30), 300, 66, DARK, { d: 40, fs: 27, r: 15 }); }).join('') + v.solid('g5m', k.signed('guardrail', 'Mask', 36), 170, 190, 'violet', { d: 110, fs: 36, r: 24 });
    s += v.scene(html, { on: 0 }, 'g5', [2600, '50% 35%']) + w.ar('M416,262 H444', [458, 262], { on: 1, wait: '@puts' }) + [0, 1, 2].map(function (i) { return w.ar('M664,262 C740,262 760,' + (172 + i * 90) + ' 826,' + (172 + i * 90), [840, 172 + i * 90], { on: 3, wait: L(3, '@copies') + i * 200 }); }).join('');
    s += part(label(560, 128, 'The entry of the app'), { on: 1, now: ['1@entry'], wait: '@entry' }) + part(label(250, 340, 'The full number stops here'), { on: 2, now: ['2@full'], wait: '@full' });
    s += w.ide(X, 420, 530, 122, 'after the mask', { on: 2, now: [], wait: 0 }) + w.src(X + 12, 502, 506, 1, 'My card [CARD ending 1111] …', { on: 2, now: ['2@text', '2@digits', '3@text'], wait: '@text' });
    s += t.duo(X + 558, 420, 530, 'The support worker knows the card', 'By the last four digits', { on: 4, now: ['4@worker'], wait: '@worker' }, GREEN, 0, { on: 4, wait: '@digits' }) + t.duo(X + 558, 530, 530, 'The model can still help', 'It does not need the full number', { on: 5, now: ['5@model'], wait: '@model' }, GREEN, 0, { on: 5, wait: '@need' });
    return { s: s, go: t.act(5, [{ id: 'g5g', at: function () { return { x: 640, y: 392, z: -240 }; } }, { id: 'g5n', at: function () { return N0; }, m: { 2: function () { return hop(N0, L(2, '@full', 0), 14); } } }, { id: 'g5m', at: function (n) { return n > 0 && M; }, m: { 1: function () { return v.drop(M, L(1, '@mask', 0), 720, 200); }, 2: function () { return hop(M, L(2, '@replaces', 0), 14); } } }, { id: 'g5t', at: function () { return null; } }].concat(CP.map(function (q, i) { return { id: 'g5c' + i, at: function (n) { return n > 2 && q; }, m: { 3: function () { var a = L(3, '@copies', 0) + i * 200 + 200, P = mix(M, { z: -80, s: .001 }); return [[0, P], [a, P], [a + 40, mix(P, { s: .4 }), v.OUT], [a + 800, q]]; } } }; }))) };
  };

  // step 6: the function
  S[6] = function () {
    var s = '', X = 96, W = 1088, LN = [[C.k('def') + ' ' + C.f('safe_chat') + '(user_text):', 0, 0, ['1@function']], ['    masked, cards = ' + C.f('mask_pii') + '(user_text)', 2, '@masks', ['2@masks', '2@message']], ['    reply = ' + C.f('chat') + '([{' + C.s('"role"') + ': ' + C.s('"user"') + ', ' + C.s('"content"') + ': masked}])', 3, '@sends', ['3@masked', '3@model']], ['    reply, _ = ' + C.f('mask_pii') + '(reply)', 4, '@masks', ['4@answer', '4@model']], ['    log.' + C.f('write') + '({' + C.s('"user"') + ': masked, ' + C.s('"reply"') + ': reply, ' + C.s('"cards_masked"') + ': cards})', 5, '@writes', ['5@log', '5@number', '6@line']]];
    s += w.ide(X, 104, W, 300, 'safe_chat.py, shortened', { on: 0, now: [] }) + LN.map(function (q, i) { return w.src(X + 12, 188 + i * 44, W - 24, i + 1, q[0].replace(/^    /, nb('    ')), { on: q[1], now: q[3], wait: q[2] }); }).join('');
    s += [['1', 'Mask the text', 2, '@masks'], ['2', 'Call the model', 3, '@model'], ['3', 'Mask the answer', 4, '@answer'], ['4', 'Write the log', 5, '@log']].map(function (q, i) { var x = X + i * 279; return part('<rect class="hl" x="' + (x - 6) + '" y="424" width="263" height="70" rx="13"/><rect class="sheet" x="' + x + '" y="430" width="251" height="58" rx="12"/>', KP({ on: q[2], now: [q[2] + q[3]], wait: q[3] })) + t.num(x + 30, 459, q[0], { on: q[2], wait: q[3] }) + w.txt(x + 56, 467, q[1], { on: q[2], wait: q[3] }, B); }).join('');
    s += t.duo(X, 514, W, 'The log line at the top?', 'Then the full number is in the file again', { on: 6, now: ['6@top', '6@full'], wait: '@somebody' }, BAD, 0, { on: 6, wait: '@full' });
    return { s: s };
  };

  // step 7: eight trays with ten tiles each. Clay: the full number is there
  S[7] = function () {
    var s = '', CX = [370, 598, 826, 1054], RY = [218, 420], TW = 206, html = '', list = [], CNT = [[10, 10, 10, 2], [0, 0, 0, 0]], WD = ['@prompts', '@logs', '@traces'];
    s += ['Prompt', 'Log', 'Trace', 'Answer'].map(function (q, i) { var W = k.tw2(q, 24, 650) + 40; return part(k.known(q.toLowerCase(), CX[i] - W / 2 + 15, 120, 30) + text(CX[i] - W / 2 + 40, 128, q, B), KP({ on: 1, wait: '@ten' })); }).join('');
    s += [['Mask only on', 'the screen', 2, '@old'], ['Mask at', 'the entry', 4, '@new']].map(function (q, j) { return part('<rect class="hl" x="88" y="' + (RY[j] - 42) + '" width="166" height="84" rx="10"/>' + text(98, RY[j] - 6, q[0], B) + text(98, RY[j] + 26, q[1], B), KP({ on: 0, now: [q[2] + q[3]] })); }).join('');
    RY.forEach(function (ry, j) { CX.forEach(function (cx, i) {
      var P = { x: cx, y: ry, rx: -14, ry: -4 }, id = 'g7' + j + i, n0 = j ? 4 : i === 3 ? 3 : 2, a0 = function () { return j ? L(4, '@none', 0) + i * 260 : i === 3 ? L(3, '@two', 0) : L(2, WD[i], 0); };
      html += v.glass(id + 'w', TW, 96, '', { d: 60, r: 20, e: 6 }); list.push({ id: id + 'w', at: function () { return P; } });
      for (var n = 0; n < 10; n++) (function (n) { var q = v.on(P, { x: -TW / 2 + 35 + (n % 5) * 34, y: n < 5 ? -20 : 20, z: -14 }), bad = n < CNT[j][i], m = {}; html += v.solid(id + n, '', 28, 33, bad ? 'clay' : 'mint', { d: 26, r: 8 }); m[n0] = function () { return v.drop(q, a0() + n * 45, 420, 80); }; list.push({ id: id + n, at: function (b) { return b >= n0 && q; }, m: m }); })(n);
      s += w.txt(cx, ry + 84, CNT[j][i] + ' of 10', { on: n0, now: [], wait: j ? L(4, '@none') + i * 260 + 400 : i === 3 ? '@two' : WD[i] }, { a: 'middle', s: CNT[j][i] ? w.BAD.s : w.G.s });
    }); });
    s += v.scene(html, { on: 0 }, 'g7', [2600, '50% 45%']) + t.duo(96, 536, 760, 'The answers still help', 'The question is about a payment', { on: 5, now: ['5@useful'], wait: '@useful' }, GREEN, 0, { on: 5, wait: '@payment' }) + w.note(886, 590, 'Runs with the full number', { on: 2, wait: '@old' });
    return { s: s, go: t.act(5, list) };
  };

  // step 8: a card and an order, both with sixteen digits
  S[8] = function () {
    var s = '', X = 96, W = 530, X2 = X + 558;
    s += [['A card', CARD, 1, '@numbers', '@hide'], ['An order', '1234 5678 9012 3456', 3, '@order', '@sixteen']].map(function (q, i) { var x = i ? X2 : X; return part(k.paper(x, 104, W, 150, q[0], i ? NAVY : BAD), KP({ on: i ? 3 : 0, now: i ? ['3@order'] : ['1@numbers'], wait: i ? '@customer' : 0 })) + part('<text x="' + (x + 28) + '" y="214" style="font-size:34px;font-weight:650">' + q[1] + '</text>', KP({ on: q[2], now: [q[2] + q[4]], wait: q[3] })); }).join('');
    s += w.ide(X, 276, 1088, 118, 'The simple rule', { on: 2, now: ['2@rule'], wait: 0 }) + w.src(X + 12, 362, 1064, 1, 're.' + C.f('sub') + '(' + C.s('r"\\d{4} \\d{4} \\d{4} \\d{4}"') + ', ' + C.s('"[HIDDEN]"') + ', text)', { on: 2, now: ['2@sixteen', '4@rule'], wait: '@hide' });
    s += w.ide(X, 416, W, 122, 'the card', { on: 2, now: [], wait: '@digits' }) + w.src(X + 12, 498, W - 24, 1, 'My card [HIDDEN] …', { on: 2, wait: L(2, '@digits') + 300 }) + w.ide(X2, 416, W, 122, 'the order', { on: 4, now: [], wait: 0 }) + w.src(X2 + 12, 498, W - 24, 1, 'Where is my order <tspan fill="#FFA39A">[HIDDEN]</tspan>?', { on: 4, now: ['4@hides', '4@find'], wait: '@hides' });
    s += w.txt(X2, 584, 'Nobody can find this order', { on: 4, wait: '@cannot' }, w.BAD) + w.txt(X2, 628, 'A false alarm: it hides too much', { on: 5, now: ['5@alarm'], wait: '@mistake' }, w.BAD);
    return { s: s };
  };
})();

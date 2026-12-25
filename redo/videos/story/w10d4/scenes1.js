/* Steps 1 to 9: the chat with the number, the copies in the app, the copy shop, the mask at the entry, the code, the count, masking and truncation. */
(function () {
  var S = KIT.S, k = KIT, t = k.f10, part = k.part, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, RED = t.RED, L = t.L, at = t.at, G = t.R, CARD = t.CARD, MASK = t.MASK;
  var RUN = 'Real run: qwen3.5:4b, public test number';
  var red = function (x, y, w, h, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="none" stroke="' + RED + '" stroke-width="2.6"/>', KP(o)); };

  // step 1: the chat, and the screen of the support worker
  S[1] = function () {
    var s = '', A = { x: 212, w: 404 }, C = { x: 644, w: 414 }, H = 420, m;
    s += part(k.halo(136, 440, 40, 19) + k.draw('Figure', 136, 440, 1.22, Object.assign({ pose: 'phone' }, k.CAST.Zoe)) + label(136, 482, 'Zoe'), { on: 0, now: ['1@zoe'] });
    s += part(k.win(A.x, 118, A.w, H, 'Support chat') + k.input(A.x + 16, 118 + H - 62, A.w - 32), KP({ on: 0 }));
    s += t.msg(A, 186, ['My card ' + CARD, 'was charged twice this', 'month. Why?'], 1, { on: 2, now: ['2@card'], wait: '@asks' });
    s += t.msg(A, 316, ['Double charge on', CARD + '? That', 'looks suspicious. Please', 'contact your bank ...'], 0, { on: 3, now: ['3@answer'], wait: '@writes' }) + t.note(A.x, 570, RUN, { on: 3, wait: '@writes' });
    s += part(k.win(C.x, 118, C.w, H, 'Screen of the worker', 'serve'), KP({ on: 3, wait: '@support' })) + t.man(t.HELP, 1130, 440, 1.22, { on: 3, now: ['3@support'], wait: '@support' }, { pose: 'type' }) + t.txt(1130, 482, ['Support', 'worker'], { on: 3, wait: '@support' }, { a: 'middle' });
    s += t.msg(C, 186, ['My card ' + MASK, 'was charged twice this', 'month. Why?'], 1, { on: 4, now: ['4@last'], wait: '@shows' });
    s += t.msg(C, 316, ['Double charge on', MASK + '? That', 'looks suspicious. Please', 'contact your bank ...'], 0, { on: 4, wait: L(4, '@shows') + 250 });
    s += t.lab(C.x + 14, 500, 'The number is hidden', { on: 5, now: ['5@hidden'], wait: '@hidden' });
    s += t.lab(C.x, 592, 'Where is the full number now?', { on: 6, now: ['6@number'], wait: '@where' });
    return { s: s };
  };

  // step 2: the places of the number in the app
  var P2 = [[466, 118], [838, 118], [466, 368], [838, 368]], W2 = 346, H2 = 216;
  S[2] = function () {
    var s = '', X = 85, W = 300;
    s += t.card(X, 118, W, ['Message of Zoe', 'My card', CARD, 'was charged twice ...'], { on: 0, now: ['1@message'] });
    s += t.ar('M' + (X + W + 8) + ',198 H440', [456, 198], { on: 2, wait: '@puts' });
    [['Prompt', t.BLUE, ['user:', 'My card', CARD], [2], 2, '@prompt', '1', '@one'], ['Log', t.TEAL, ['user:', CARD, 'reply:', CARD], [1, 3], 3, '@log', '2', '@two'], ['Trace', t.PLUM, ['agent, in and out:', '2 x ' + CARD, 'model, in and out:', '2 x ' + CARD], [1, 3], 4, '@trace', '4', '@four'], ['Answer', t.OLIVE, ['Double charge on', CARD + '?', 'That looks suspicious.'], [1], 5, '@answer', '1', '@one#2']].forEach(function (q, i) {
      var g = P2[i], o = { on: q[4], wait: q[5] };
      s += t.paper(g[0], g[1], W2, H2, q[0], q[1], Object.assign({ now: [q[4] + q[5]] }, o));
      q[3].forEach(function (j) { s += part('<rect x="' + (g[0] + 14) + '" y="' + (g[1] + 72 + j * 32) + '" width="' + (W2 - 28) + '" height="31" rx="6" fill="#F4E2DD"/>', KP(o)); });
      s += part(q[2].map(function (z, j) { return text(g[0] + 26, g[1] + 96 + j * 32, z, q[3].indexOf(j) < 0 ? { c: 'k' } : {}); }).join(''), KP(o));
      s += part('<circle cx="' + (g[0] + W2 - 34) + '" cy="' + (g[1] + 32) + '" r="19" fill="#A06353"/>' + text(g[0] + W2 - 34, g[1] + 40.4, q[6], { a: 'middle', s: 'fill:#fff;font-weight:650' }), KP({ on: 6, wait: q[7] }));
    });
    s += t.big(X, 344, '8 full copies', { on: 6, wait: '@answer' }) + t.txt(X, 378, 'of one number', { on: 6, wait: '@answer' }, { c: 'k' });
    s += t.card(X, 424, W, ['Screen of the worker', 'My card', MASK], { on: 7, now: ['7@screen'], wait: L(7, '@app') }, GREEN) + t.note(X, 612, 'Real run: qwen3.5:4b, tracer.py', { on: 1, wait: '@computer' });
    return { s: s };
  };

  // the five landlords as five houses with a page for each
  var HX = 664, HS = 108;
  var houses = function (y, o) { var s = '', i, w = k.when(o.on, o.wait); for (i = 0; i < 5; i++) s += part(k.halo(HX + 40 + i * HS, y, 44, 20) + k.draw('HomeHouse', HX + 40 + i * HS, y, .5, {}), KP(Object.assign({}, o, { wait: w + i * 150 }))); return s; };
  // step 3: Carl copies first
  S[3] = function () {
    var s = '', X = 660, W = 362, z = at(G, -30, -42), c = at(G, -32, 20), q = at(G, 40, 22);
    s += t.room('CopyShop', { on: 0 }) + t.zoe(z[0], z[1], 1.8, { on: 0, now: ['1@zoe'] }, { pose: 'stand' });
    s += t.man(t.CARL, c[0], c[1], 1.8, { on: 0, now: ['1@carl', '3@carl', '6@carl'] }, { pose: 'carry' }) + t.thing('CopierPages', q, 1.62, { on: 0, off: 3, now: [] }) + t.thing('CopierPages', q, 1.62, { on: 3, now: ['3@makes'], wait: 0 }, { pages: 'full' });
    s += part(label(c[0], c[1] + 36, 'Carl'), KP({ on: 0 }));
    s += houses(410, { on: 2, now: ['2@landlord', '4@landlords'], wait: '@five' }) ;
    s += t.stm(X, 118, W, 'Carl', { on: 3, now: ['3@bank'], wait: '@prints' }) + t.note(X + W + 16, 142, 'Example', { on: 3, wait: '@prints' });
    s += t.pages(HX + 4, 446, 5, HS, 'full', { on: 4, now: ['4@sends', '7@number'], wait: '@sends' });
    s += part(k.bubble(z[0] + 22, z[1] - 246, 'Did you cover your number?', z[0]), KP({ on: 5, off: 6, wait: '@did' }));
    s += t.pen(X, 118, W, 'Carl', { on: 6, wait: '@covers' }, 1) + part(k.draw('InkPen', X + W + 24, 304, 1, {}), KP({ on: 6, wait: '@takes' }));
    s += t.lab(HX, 584, 'Five full numbers at five landlords', { on: 7, now: ['7@number'], wait: '@already' });
    return { s: s };
  };

  // step 4: three pairs
  S[4] = function () {
    var s = '', X = 85, W = 440, R = 640, Y = [118, 270, 422], z = 1.22, a = function (i, o) { return t.ar('M' + (X + W + 14) + ',' + (Y[i] + 58) + ' H' + (R - 34), [R - 22, Y[i] + 58], o); };
    s += t.card(X, Y[0] + 5, W, ['Message of Zoe', 'My card ' + CARD], { on: 0, now: ['2@message'] }, RED);
    s += t.card(X, Y[1] + 5, W, ['Prompt, log, trace', 'My card ' + CARD], { on: 0, now: ['3@prompt'] }, RED) + t.card(X, Y[2] + 5, W, ['Screen of the worker', 'My card ' + MASK], { on: 0, now: ['4@screen'] }, GREEN);
    s += a(0, { on: 2, wait: '@like' }) + a(1, { on: 3, wait: '@like' }) + a(2, { on: 4, wait: '@like' });
    s += t.pages(R, Y[0], 1, 0, 'full', { on: 2, now: ['2@statement'], wait: '@statement' }, z) + t.txt(R + 108, Y[0] + 66, 'Bank statement of Carl', { on: 2, wait: '@statement' });
    s += t.pages(R, Y[1], 5, 106, 'full', { on: 3, now: ['3@copies', '5@copies'], wait: '@five' }, z);
    s += t.pages(R, Y[2], 1, 0, 'all', { on: 4, now: ['4@page', '5@page'], wait: '@own' }, z) + t.txt(R + 108, Y[2] + 52, ['His own page:', 'clean, but too late'], { on: 4, wait: '@black' });
    s += t.man(t.CARL, 1110, 540, 1.7, { on: 0, now: ['1@carl'] }, { pose: 'stand', flip: 1 });
    s += t.lab(X, 594, 'Hide the number before the first copy', { on: 6, now: ['6@hide'], wait: '@hide' });
    return { s: s };
  };

  // step 5: Zoe covers the number, and then she copies
  S[5] = function () {
    var s = '', X = 660, W = 362, z = at(G, -44, 10), q = at(G, 40, 22), Y = X + W + 24;
    s += t.room('CopyShop', { on: 0 }) + t.zoe(z[0], z[1], 1.8, { on: 0, now: ['1@zoe'] }, { pose: 'carry' }) + part(label(z[0], z[1] + 36, 'Zoe'), KP({ on: 0 }));
    s += t.thing('CopierPages', q, 1.62, { on: 0, off: 5, now: [] }) + t.thing('CopierPages', q, 1.62, { on: 5, now: ['5@makes'], wait: 0 }, { pages: 'black' });
    s += t.stm(X, 118, W, 'Zoe', { on: 0, now: ['1@statement'] }) + part(k.draw('InkPen', X + 190, 452, 1, {}), KP({ on: 1, off: 4, wait: '@pen' }));
    s += t.txt(Y, 216, 'needed', { on: 2, wait: '@name' }, { s: 'fill:' + GREEN }) + t.txt(Y, 262, 'needed', { on: 2, wait: '@income' }, { s: 'fill:' + GREEN }) + t.txt(Y, 308, 'not needed', { on: 2, wait: '@not' }, { s: 'fill:#8E4636' });
    s += t.pen(X, 118, W, 'Zoe', { on: 3, wait: '@covers' });
    s += t.card(X, 372, 290, ['Two accounts of Zoe', '... 2831  and  ... 9047'], { on: 4, off: 5, now: ['4@digits'], wait: '@two' });
    s += t.pages(HX + 4, 392, 5, HS, 'black', { on: 5, now: ['5@copy', '6@copies'], wait: '@five' }, 1, 220) + t.lab(HX, 540, 'One black line, five safe copies', { on: 6, now: ['6@five'], wait: '@one' });
    s += t.note(HX, 612, 'Example numbers', { on: 0 });
    return { s: s };
  };

  // step 6: the entry of the app, and below it the copy shop
  S[6] = function () {
    var s = '', X = 85, M = 446, R = 802, V = 384;
    s += t.txt(X, 134, 'In the app', { on: 0 }, B) + t.card(X, 158, 286, ['My card', CARD, 'was charged ...'], { on: 0, now: ['1@message'] }, RED);
    s += t.ar('M' + (X + 296) + ',222 H' + (M - 20), [M - 8, 222], { on: 1, wait: '@entry' }) + t.card(M, 158, 300, ['Entry', 'My card', MASK], { on: 1, now: ['1@entry', '3@mask'], wait: '@entry' }).replace('>My card<', '><').replace('>' + MASK + '<', '><');
    s += t.txt(M + 22, 230, ['My card', CARD], { on: 1, off: '2@replaces', wait: '@entry' }) + t.txt(M + 22, 230, ['My card', MASK], { on: 2, wait: L(2, '@replaces') + 450 });
    s += part('<rect x="' + (M + 176) + '" y="172" width="104" height="36" rx="18" fill="' + GREEN + '"/>' + text(M + 228, 198.4, 'Mask', { a: 'middle', s: 'fill:#fff;font-weight:650' }), KP({ on: 3, wait: '@mask' }));
    ['Prompt', 'Log', 'Trace'].forEach(function (q, i) { var y = 118 + i * 72, w = ['@prompt', '@log', '@trace'][i]; s += part(t.hl(R, y, V, 58) + '<rect class="sheet" x="' + R + '" y="' + y + '" width="' + V + '" height="58" rx="10"/><path d="M' + R + ',' + (y + 10) + ' v38" stroke="' + [t.BLUE, t.TEAL, t.PLUM][i] + '" stroke-width="4" stroke-linecap="round"/>' + text(R + 22, y + 37, q, B), KP({ on: 4, now: ['5' + w].concat(i ? [] : ['6@model']), wait: L(4, '@copies') + i * 150 })) + t.txt(R + 120, y + 37, MASK, { on: 5, wait: w }); });
    s += t.ar('M' + (M + 308) + ',222 H' + (R - 22), [R - 10, 222], { on: 4, wait: '@makes' });
    s += part('<path d="M85,356 H1184" stroke="#D5D9E2" stroke-width="1.6"/>', KP({ on: 0 })) + t.txt(X, 398, 'In the copy shop', { on: 0 }, B);
    s += t.pages(X + 86, 432, 1, 0, 'full', { on: 0, now: [] }, 1.3) + t.ar('M' + (X + 288) + ',492 H' + (M - 20), [M - 8, 492], { on: 3, wait: '@work' });
    s += t.pages(M + 84, 432, 1, 0, 'black', { on: 3, now: ['3@pen'], wait: '@work' }, 1.3, 0) + part(k.draw('InkPen', M + 186, 516, .95, {}), KP({ on: 3, wait: '@black' }));
    s += t.ar('M' + (M + 308) + ',492 H' + (R - 22), [R - 10, 492], { on: 4, wait: '@copy' }) + t.thing('CopierPages', [R + 62, 552], 1.35, { on: 4, now: ['4@machine'], wait: '@copy' }, { pages: 'black' });
    s += t.pages(R + 160, 446, 3, 38, 'black', { on: 4, now: [], wait: '@machine' }, 1).replace(/class="sheet"/g, 'class="sheet pile"');
    s += t.lab(R, 614, 'The model does not need it', { on: 6, now: ['6@without'], wait: '@model' });
    return { s: s };
  };

  // step 7: the function safe_chat
  S[7] = function () {
    var s = '', T = k.tok, X = 85, W = 690, Y = 830, V = 354, H = 104, yl;
    s += t.paper(X, 118, W, 412, 'safe_chat.py, shortened', '#8793AC', { on: 0 });
    [[T.k('def') + ' safe_chat(user_text):', ['1@function']], ['  masked, cards = mask_pii(user_text)', ['2@masks']], ['  reply = chat([{..., ' + T.s('"content"') + ': masked}])', ['3@masked']], ['  reply, _ = mask_pii(reply)', ['4@answer']], ['  log.write({' + T.s('"user"') + ': masked, ' + T.s('"reply"') + ': reply})', ['5@writes', '6@log']], ['  ' + T.k('return') + ' reply', []]].forEach(function (q, i) { var y = 214 + i * 52; s += part(k.hi(X + 12, y, W - 24) + k.mono(X + 24, y + 8, q[0]), { cls: 'code', on: 0, now: q[1] }); });
    [['Message', MASK, 2, '@message', t.BLUE], ['Prompt', MASK, 3, '@model', t.BLUE], ['Answer', 'mask again', 4, '@mask', t.OLIVE], ['Log', 'masked texts only', 5, '@log', t.TEAL]].forEach(function (q, i) {
      var y = 118 + i * 106;
      s += part(t.hl(Y, y, V, H - 10) + '<rect class="sheet" x="' + Y + '" y="' + y + '" width="' + V + '" height="' + (H - 10) + '" rx="10"/><path d="M' + Y + ',' + (y + 10) + ' v' + (H - 30) + '" stroke="' + q[4] + '" stroke-width="5" stroke-linecap="round"/>' + text(Y + 24, y + 38, (i + 1) + '. ' + q[0], B), KP({ on: 0, now: [q[2] + q[3]] }));
      var f = i === 3 ? '6@full' : 99; s += t.txt(Y + 24, y + 72, q[1], { on: q[2], off: f, wait: q[3] }) + t.badge(Y + V - 36, y + 47, 1, { on: q[2], off: f, wait: L(q[2], q[3]) + 300 });
    });
    s += t.txt(Y + 24, 508, 'the full number', { on: 6, wait: L(6, '@full') + 350 }) + t.badge(Y + V - 36, 483, 0, { on: 6, wait: L(6, '@full') + 350 });
    yl = 214 + 4 * 52; s += t.ar('M' + (X + W + 6) + ',' + yl + ' H796 V214 H' + (X + W + 14), [X + W + 4, 214], { on: 6, wait: '@moves' }, 180, '#A06353');
    s += t.lab(X, 586, 'Log at the top: the full number is in the file', { on: 6, now: ['6@full'], wait: '@full' });
    return { s: s };
  };

  // step 8: ten runs in each version
  S[8] = function () {
    var s = '', X = 85, C = 214, Y = 780, V = 404, C2 = { x: Y, w: V };
    [['Mask only on the screen', 128, 2, '@screen'], ['Mask at the entry', 372, 4, '@entry']].forEach(function (g, a) {
      s += t.txt(X, g[1] + 10, g[0], { on: 0 }, B);
      ['Prompt', 'Log', 'Trace', 'Answer'].forEach(function (q, i) {
        var y = g[1] + 50 + i * 42, bad = a ? 0 : i < 3 ? 10 : 2, on = a ? 4 : i < 3 ? 2 : 3, w = a ? '@none' : i < 3 ? ['@prompts', '@logs', '@traces'][i] : '@two';
        s += part('<rect class="hl" x="' + (X - 10) + '" y="' + (y - 21) + '" width="680" height="42" rx="8"/>' + text(X, y + 8, q), KP({ on: 0, now: [on + w] }));
        s += k.cells(C, y, 10, 10, function () { return 'off'; }, { on: 0, off: on + w, wait: 0, step: 0 }, 32, 38) + k.cells(C, y, 10, 10, function (j) { return a || (i === 3 && j !== 1 && j !== 7) ? 'ok' : 'bad'; }, { on: on, wait: a ? L(4, w) + i * 120 : w, step: 20 }, 32, 38);
        s += part(text(598, y + 8, bad + ' of 10'), KP({ on: on, wait: a ? L(4, w) + i * 120 : w }));
      });
    });
    s += t.note(X, 612, 'Cross: the full number is there. Real runs of qwen3.5:4b', { on: 0 });
    s += part(k.win(Y, 118, V, 340, 'Support chat'), KP({ on: 0 })) + t.msg(C2, 184, ['My card ' + CARD, 'was charged twice ...'], 1, { on: 0, now: ['1@question'] });
    s += t.msg(C2, 282, ['... Check your transaction', 'history on our app for', 'details ...'], 0, { on: 5, now: ['5@answer'], wait: '@answer' });
    s += t.card(Y, 494, V, ['Screen of the worker', 'My card ' + MASK], { on: 0, now: ['6@worker'] }, GREEN);
    return { s: s };
  };

  // step 9: masking, truncation, and the digits that can stay
  S[9] = function () {
    var s = '', X = 85, W = 520, R = 664, N = '4111111111111111', gx = 292, st = 56, y0 = 398, name = function (y, a, o) { return t.txt(X, y + 8, a, o); };
    s += t.paper(X, 118, W, 200, 'Masking', t.BLUE, { on: 2, now: ['3@masking'], wait: L(2, '@hide') }).replace('>Masking<', '><') + t.txt(X + 26, 161, 'Masking', { on: 3, wait: '@masking' }, B) + t.txt(X + 26, 161, 'Hidden on the screen', { on: 2, off: '3@masking', wait: '@hide' }, { c: 'k' });
    s += t.txt(X + 26, 222, 'Screen', { on: 2, wait: '@screen' }, { c: 'k' }) + t.txt(X + 180, 222, '**** **** **** 1111', { on: 2, wait: '@screen' }) + t.txt(X + 26, 276, 'Database', { on: 2, wait: '@database' }, { c: 'k' }) + t.txt(X + 180, 276, CARD, { on: 2, wait: '@full' });
    s += t.paper(R, 118, W, 200, 'Truncation', t.PLUM, { on: 4, now: ['5@truncation'], wait: '@remove' }).replace('>Truncation<', '><') + t.txt(R + 26, 161, 'Truncation', { on: 5, wait: '@truncation' }, B) + t.txt(R + 26, 161, 'Removed from the copy', { on: 4, off: '5@truncation', wait: '@remove' }, { c: 'k' });
    s += t.txt(R + 26, 222, 'Database', { on: 4, wait: '@stored' }, { c: 'k' }) + t.txt(R + 180, 222, '4111 11** **** 1111', { on: 4, wait: '@stored' }) + t.txt(R + 26, 276, 'The six digits are gone', { on: 4, wait: '@nobody' });
    s += name(y0, 'Card number', { on: 0 }) + t.grid(gx, y0, st, function (i) { return [N[i]]; }, { on: 0 });
    s += name(y0 + 72, 'Stored copy', { on: 6, wait: '@stored' }) + t.grid(gx, y0 + 72, st, function (i) { return i < 8 || i > 11 ? [N[i], 'blue'] : ['', 'gone']; }, { on: 6, wait: '@stored' }, 40);
    s += name(y0 + 144, 'Model', { on: 7, wait: '@model' }) + t.grid(gx, y0 + 144, st, function (i) { return i > 11 ? [N[i], 'ok'] : ['', 'gone']; }, { on: 7, wait: '@last' }, 30);
    s += t.note(X, 612, 'Rule: PCI Security Standards Council, FAQ 1091. The digits that stay: the first eight and four others', { on: 6, wait: '@rule' });
    return { s: s };
  };
})();

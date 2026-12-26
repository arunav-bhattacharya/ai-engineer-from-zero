/* Steps 1 to 8: the issue, the rule that does not help, the kitchen (steps 3 to 6, one time), the text in the prompt, the two pages */
(function () {
  var k = KIT, S = k.S, t = k.h6, w = k.work, C = k.tokd, part = k.part, label = k.label, arrow = k.arrow, text = k.text, L = k.when, NAVY = k.NAVY, GREEN = k.GREEN, BAD = k.BAD, B = t.B, bold = t.bold, KP = t.KP, IO = 'ease-in-out';

  // step 2: the issue, the chat of the customer, the new page
  S[2] = function () {
    var s = '', C = 366, CW = 412, X = 802, XW = 382, TX = 400, x = function (h) { return TX + 40 + (h - 5) * 170; }, Y = 494;
    s += w.phone(96, 110, 246, { on: 0, now: ['1@bot'] }) + w.chat(96, 110, 246, [{ me: 1, t: ['What is the cutoff', 'time today?'], o: { on: 0, now: [] } }, { t: ['Payments made', 'before 8 pm', 'Eastern post', 'the same day …'], o: { on: 4, now: ['4@eight'], wait: '@answer' } }]) + part(t.small(96, 640, 'Real answer of a small model'), KP({ on: 4, wait: '@answer' }));
    s += w.who('Leo', X + XW / 2, 330, 1.9, { on: 0, off: '5@company', now: [1, '4@leo'] });
    s += w.issue(C, 110, CW, 236, 'Wrong cutoff time', 88, { on: 2, now: ['2@issue'], wait: '@new' }, { repo: 'bill-app / support', by: 'today' }) + w.comment(C + 14, 242, CW - 28, 'support', [['The bot gives an old time', '', { on: 2, now: ['2@wrong'], wait: '@wrong' }]], { on: 2, now: [], wait: '@bot' });
    s += part('<path d="M' + TX + ',' + Y + ' H1160" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>' + [5, 6, 7, 8, 9].map(function (h) { return '<path d="M' + x(h) + ',' + (Y - 7) + ' v14" stroke="#8793AC" stroke-width="2.4" stroke-linecap="round"/>' + text(x(h), Y + 38, h + ' pm', { a: 'middle' }); }).join(''), KP({ on: 3, wait: '@payment' })) + part(label(0, Y + 98, 'Before the cutoff: counts today', null, { left: TX }), { on: 3, now: ['3@today'], wait: '@today' }) + part(label(0, Y + 98, 'After it: counts tomorrow', null, { left: TX + 400 }), { on: 3, now: ['3@tomorrow'], wait: '@later' });
    s += part(label(x(8), Y - 62, 'Bot: 8 pm', [x(8), Y - 4], { from: [x(8), Y - 42] }), { on: 4, now: ['4@eight'], wait: '@eight' });
    s += part(k.paper(X, 110, XW, 200, 'New help page', '#5C8A67') + text(X + 26, 206, 'Pay before 6 pm Eastern', B) + text(X + 26, 240, 'on a business day, and your') + text(X + 26, 272, 'payment posts the same day.'), KP({ on: 5, wait: '@company+350' })) + part(label(x(6), Y - 62, 'New limit: 6 pm', [x(6), Y - 4], { from: [x(6), Y - 42] }), { on: 5, now: ['5@six'], wait: '@six' });
    return { s: s };
  };

  // step 3: one more line in the instructions
  S[3] = function () {
    var s = '', X = 96, W = 700, V = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function () { return ['8 pm', 0]; }), y = function (i) { return 184 + i * 40; };
    s += w.ide(X, 106, W, 310, 'bot.py', { on: 0, now: ['1@code'] }, 'code of the bot');
    s += w.src(X + 12, y(0), W - 24, 1, 'INSTRUCTIONS = (', { on: 1, now: [], wait: '@code' }) + w.src(X + 12, y(1), W - 24, 2, '  ' + C.s('"You are the support bot of a bill app. "'), { on: 2, now: ['2@instructions'], wait: '@instructions' }) + w.src(X + 12, y(2), W - 24, 3, '  ' + C.s('"Answer in one or two short sentences. "'), { on: 2, now: ['2@instructions'], wait: '@instructions+200' }) + w.src(X + 12, y(3), W - 24, 4, '  ' + C.s('"Use only the help texts."'), { on: 2, now: ['2@instructions'], wait: '@instructions+400' });
    s += w.src(X + 12, y(4), W - 24, 5, '  ' + C.s('" Be careful: always give the correct"'), { on: 3, now: ['3@always'], wait: '@adds' }, 'add') + w.src(X + 12, y(5), W - 24, 6, '  ' + C.s('" and current time."'), { on: 3, now: ['3@always'], wait: '@adds+300' }, 'add');
    s += part(arrow('M812,250 H884', [896, 250], NAVY), KP({ on: 2, cls: 'draw', wait: '@tell' })) + t.model(1030, 226, 1.1, 'm2', { on: 2, now: ['2@model', '6@model'], wait: '@model' }, 'Model: writes the answer');
    s += part(text(X, 474, '10 tries with the new line', B), KP({ on: 4, wait: '@tried' })) + t.ten(X, 518, 110, V, 5, function (i) { return L(5, '@ten', 0) + i * 110; }) + part(t.small(1184, 474, 'Real run of a small model on our computer', 'end'), KP({ on: 4, wait: '@small' }));
    s += t.lab(X, 592, 'The model does not know that 8 pm is wrong', { on: 6, now: ['6@wrong'], wait: '@know' });
    return { s: s, go: { 5: function (mv) { k.pulse('m2', mv, [300, 1500]); } } };
  };

  // step 4: the soup
  S[4] = function () {
    var s = '', X = 690, R = [['Vegetables', '2 kg'], ['Cream', '1 liter'], ['Salt', '2 spoons']], y = function (i) { return 196 + i * 42; }, w0 = t.at(66, -52), LU = -38, LV = -10, l0 = t.at(-66, -14), l1 = t.at(LU, LV), d = [l1[0] - l0[0], l1[1] - l0[1]], b1 = t.at(-6, -12, 30), b0 = [w0[0] - 24 * t.F, w0[1] - 50 * t.F], w2 = L(2, '@sour', 0), w3 = L(3, '@tastes', 0);
    s += t.kitchen({ on: 0 }) + t.board({ on: 4, now: ['4@recipe'], wait: '@recipe' }) + t.cook({ on: 1, now: [], wait: 0 }) + t.counter({ on: 1, wait: 0 }, {});
    // the waiter puts the bowl on the counter, Leo comes, and he tastes with a spoon; then he goes back to the recipe
    s += t.walker('l4', 'Figure', -66, -14, Object.assign({}, k.CAST.Leo, { pose: 'stand' }), { on: 1, off: '3@tastes', now: ['1@leo'], wait: 0 }) + t.walker('l4b', 'Figure', -66, -14, Object.assign({}, k.CAST.Leo, { pose: 'stand' }), { on: 4, now: ['4@he'], wait: 0 }) + part(k.halo(w0[0], w0[1], 34, 17) + k.draw('Cook', w0[0], w0[1], t.F, Object.assign({ pose: 'carry', flip: 1 }, t.WAIT)) , { on: 2, off: 4, now: ['2@guest'], wait: '@guest' }) + part('<g id="b4">' + k.draw('CreamSoup', b1[0], b1[1], t.F) + '</g>', KP({ on: 2, wait: '@guest' }));
    s += t.walker('l4t', 'Figure', LU, LV, Object.assign({}, k.CAST.Leo, { pose: 'type' }), { on: 3, off: 4, now: ['3@tastes'], wait: '@tastes' }, t.spoon(b1[0] - 1, b1[1] - 7, 1.42));
    s += t.tag('Leo', -66, -14, 116, { on: 1, off: '2@sour', now: ['1@leo'], wait: '@leo' }) + t.tag('Leo', LU, LV, 116, { on: 2, off: 4, now: ['3@leo'], wait: '@sour+700' }) + t.tag('Leo', -66, -14, 116, { on: 4, now: ['4@he'], wait: 500 }) + t.tag('Cream soup, sent back', 66, -52, 350, { on: 2, off: 3, now: ['2@soup'], wait: '@sends' }, 0, 80);
    s += part('<ellipse class="halo" cx="926" cy="232" rx="150" ry="70"/>' + k.draw('CreamSoup', 926, 240, 7.5) + '<g id="sp4">' + t.spoon(916, 212, 5) + '</g>', { on: 2, off: 4, now: ['2@soup', '3@tastes'], wait: '@soup' }) + t.lab(X, 352, 'Tastes sour', { on: 2, off: 4, now: ['2@sour'], wait: '@sour' }) + t.lab(X + 190, 352, 'The guest is right', { on: 3, off: 4, now: ['3@right'], wait: '@right' });
    s += part(k.paper(X, 106, 500, 290, 'Recipe: cream soup', '#5B7195') + R.map(function (r, i) { return text(X + 28, y(i) + 8, r[0]) + text(X + 472, y(i) + 8, r[1], { a: 'end' }); }).join(''), KP({ on: 4, wait: '@recipe' }));
    s += part('<rect x="' + (X + 16) + '" y="' + (y(3) + 4) + '" width="468" height="46" rx="8" fill="#F6F8FC" stroke="' + NAVY + '" stroke-width="1.6" stroke-dasharray="7 6"/>' + text(X + 28, y(3) + 35, '+ a new line?', B), KP({ on: 5, wait: '@line' }));
    s += t.lab(X, 452, 'First idea: change the recipe', { on: 4, now: ['4@change'], wait: '@change' }) + part(k.tick(X + 12, 520) + text(X + 40, 528.2, '1 year: good soup with this recipe'), KP({ on: 6, wait: '@good' }));
    return { s: s, go: {
      1: function () { k.fly('l4', false, [[0, [0, 0], 1]]); },
      2: function (mv) { k.fly('sp4', false, [[0, [-14, -26], 0]]); k.fly('b4', mv, [[0, [b0[0] - b1[0], b0[1] - b1[1]], 1], [w2 - 300, [b0[0] - b1[0], b0[1] - b1[1]], 1, IO], [w2 + 300, [0, 0], 1]]); k.fly('l4', mv, [[0, [0, 0], 1], [w2, [0, 0], 1, IO], [w2 + 900, d, 1]]); },
      3: function (mv) { k.fly('b4', false, [[0, [0, 0], 1]]); k.fly('l4', false, [[0, d, 1]]); k.fly('sp4', mv, [[0, [-14, -26], 0], [Math.max(0, w3 - 250), [-14, -26], 0, IO], [w3 + 450, [0, 0], 1]]); },
      4: function (mv) { k.fly('l4b', mv, [[0, d, 1, IO], [800, [0, 0], 1]]); k.fly('b4', false, [[0, [0, 0], 1]]); }
    } };
  };

  // step 5: the counter
  S[5] = function () {
    var s = '', X = 690, cx = 980, cy = 446, z = 2.6, p = function (u, v, h) { var q = PRO.Q(0, 0, u, v, h); return [cx + z * q[0], cy + z * q[1]]; }, v = p(-24, 2, 30), sa = p(0, 4, 30), c = p(23, 2, 30), M = 'none';
    s += t.kitchen({ on: 0 }) + t.pots({ on: 4, wait: '@ten' }) + t.cook({ on: 1, now: ['4@cook', '5@work'], wait: 0 }) + t.counter({ on: 1, now: ['1@counter'], wait: 0 }, { items: 1, cream: t.OLDC }) + t.leo(-46, -30, {}, { on: 1, now: ['1@leo', '3@he'], wait: 0 });
    s += t.tag('Leo', -46, -30, 116, { on: 1, now: ['1@leo'], wait: 0 }) + t.tag('Counter of the cook', 34, -28, 206, { on: 1, now: ['1@counter'], wait: '@counter' }, 14, 150);
    s += part('<ellipse class="halo" cx="' + cx + '" cy="' + (cy + 8) + '" rx="180" ry="92"/>' + k.draw('CookCounter', cx, cy, z, {}), { on: 1, cls: 'keep', now: ['1@counter'], wait: '@counter' }) + part(k.draw('Veg', v[0], v[1], z), KP({ on: 2, wait: '@vegetables' })) + part(k.draw('Salt', sa[0], sa[1], z), KP({ on: 2, wait: '@salt' })) + part('<ellipse class="halo" cx="' + c[0] + '" cy="' + (c[1] - 30) + '" rx="60" ry="60"/>' + k.draw('CreamBox', c[0], c[1], z, { c: t.OLDC }), { on: 2, cls: 'keep', now: ['3@cream', '5@old', '6@cream'], wait: '@cream' });
    s += part(k.paper(X, 106, 262, 132, 'Cream', t.OLDC) + text(X + 26, 204, 'Last day') + text(X + 236, 204, '3 May', { a: 'end', s: bold + ';fill:' + BAD }), KP({ on: 3, wait: '@label' })) + part('<path class="lead" d="M956,206 L' + (c[0] - 4) + ',' + (c[1] - 58) + '"/><circle class="dot" cx="' + (c[0] - 4) + '" cy="' + (c[1] - 58) + '" r="3.4"/>', { on: 3, now: ['3@label'], wait: '@label' }) + part(label(0, 272, 'Today: 10 May', null, { left: X }), { on: 3, now: ['3@week'], wait: '@week' });
    s += t.lab(X, 572, 'Good work, old cream', { on: 5, now: ['5@old'], wait: '@old' }) + part(k.cross(X + 14, 624) + text(X + 40, 632.2, 'A new recipe does not help', B), KP({ on: 6, wait: '@recipe' })) + t.tag('10 pots', 14, 57, 480, { on: 4, now: ['4@pots'], wait: '@pots' }, 40, 60);
    return { s: s };
  };

  // step 6: the cold store
  S[6] = function () {
    var s = '', X = 690, y = 330, z = 5, x1 = 800, x2 = 1040, a = L(7, '@throws', 0), cb = t.at(45, -12, 30), h1 = t.at(-42, -16), h0 = t.at(-84, -16), hb = L(2, '@helper', 0);
    s += t.kitchen({ on: 0, off: 3 }) + t.cook({ on: 1, off: 3, now: ['2@cook'], wait: 0 }) + t.counter({ on: 1, off: 3, now: ['1@counter'], wait: 0 }, { items: 1 }) + part(k.draw('CreamBox', cb[0], cb[1], t.F, { c: t.OLDC }), KP({ on: 1, off: '2@helper', wait: 0 })) + t.walker('h6', 'Cook', -42, -16, Object.assign({ pose: 'carry' }, t.HELP), { on: 2, off: 3, now: ['2@helper'], wait: '@helper' }, k.draw('CreamBox', h1[0] + 20 * t.F, h1[1] - 46 * t.F, t.F * .8, { c: t.OLDC }));
    s += t.tag('Cook', 26, 26, 440, { on: 2, off: 3, now: ['2@cook'], wait: '@cook' }, 20) + t.tag('Helper: brings the food', -42, -16, 116, { on: 2, off: 3, now: ['2@helper'], wait: '@helper+800' });
    s += t.store({ on: 3, wait: 0 }) + t.cream(1, t.NEWC, { on: 4, wait: '@two' }) + t.cream(0, t.OLDC, { on: 4, off: '7@throws', wait: '@two' }) + t.who('Cook', 6, -4, Object.assign({}, t.HELP), { on: 3, now: ['3@helper', '6@helper'], wait: 0 }) + t.leo(-46, -22, {}, { on: 3, now: ['3@leo', '7@leo'], wait: 0 });
    s += t.tag('Leo', -46, -22, 116, { on: 3, now: ['3@leo'], wait: '@leo' }) + t.tag('Helper', 6, -4, 230, { on: 3, now: ['3@helper'], wait: '@helper' }) + t.tag('Cold store', 60, -50, 400, { on: 3, now: ['3@cold', '7@cold'], wait: '@cold' });
    s += part('<ellipse class="halo" cx="926" cy="300" rx="120" ry="80"/>' + k.draw('CreamBox', 926, 340, 5.4, { c: t.OLDC }), { on: 1, off: '4@two', now: ['1@cream'], wait: '@cream' }) + part(label(926, 420, 'From where?'), { on: 1, off: 3, now: ['1@come'], wait: '@come' });
    // the waste bin: the old cream falls behind its front
    var bz = 4.4, by = 600, bt = by - 32 * bz, bf = 'M' + (x1 - 17 * bz) + ',' + bt + ' A' + 17 * bz + ',' + 8 * bz + ' 0 0 0 ' + (x1 + 17 * bz) + ',' + bt + ' L' + (x1 + 13 * bz) + ',' + by + ' A' + 13 * bz + ',' + 6.5 * bz + ' 0 0 1 ' + (x1 - 13 * bz) + ',' + by + ' Z';
    s += part(k.draw('PaperBin', x1, by, bz, {}), KP({ on: 7, wait: '@leo' }));
    s += part('<ellipse class="halo" cx="' + x2 + '" cy="' + (y - 40) + '" rx="110" ry="80"/>' + k.draw('CreamBox', x2, y, z, { c: t.NEWC }), { on: 4, cls: 'keep', now: ['5@new'], wait: '@two' }) + part('<g id="o5"><ellipse class="halo" cx="' + x1 + '" cy="' + (y - 40) + '" rx="110" ry="80"/>' + k.draw('CreamBox', x1, y, z, { c: t.OLDC }) + '</g>', { on: 4, cls: 'keep', now: ['5@old', '6@box'], wait: '@two' });
    s += part('<path d="' + bf + '" fill="#8792A8" stroke="#3A4766" stroke-opacity=".55" stroke-width="1.6"/>', KP({ on: 7, wait: '@leo' }));
    s += part(label(x2, y + 82, 'New: this morning'), { on: 5, now: ['5@new'], wait: '@new' }) + part(label(x1, y + 82, 'Old: still here'), { on: 5, off: '7@leo', now: ['5@old'], wait: '@old' }) + t.lab(X, 484, 'The helper took the box in front', { on: 6, off: 7, now: ['6@front'], wait: '@took' }) + t.lab(900, 548, 'Fault: in the cold store', { on: 7, now: ['7@fault'], wait: '@fault' });
    return { s: s, go: { 2: function (mv) { k.fly('h6', mv, [[0, [h0[0] - h1[0], h0[1] - h1[1]], 1], [hb, [h0[0] - h1[0], h0[1] - h1[1]], 1, IO], [hb + 1000, [0, 0], 1]]); }, 7: function (mv) { k.fly('o5', mv, [[0, [0, 0], 1], [a, [0, 0], 1, IO], [a + 850, [0, 245], 1, IO], [a + 1150, [0, 250], 0]]); } } };
  };

  // step 7: the same places
  S[7] = function () {
    var s = '', X = [180, 400, 640, 872, 1092], N = ['Cold store', 'Helper', 'Counter', 'Cook', 'Recipe'], M = ['Index', 'Search', 'Prompt', 'Model', 'Instructions'], Y = 262, yb = 508, on = [3, 4, 5, 6, 7], w = ['3@index', '4@search', '5@prompt', '6@model', '7@instructions'], W0 = ['@cold', '@helper', '@counter', '@cook', '@recipe'];
    var shelf = k.draw('CreamBox', 150, Y - 6, 2.1, { c: '#8E9F66' }) + k.draw('CreamBox', 210, Y - 6, 2.1, { c: t.NEWC }) + k.draw('CreamBox', 180, Y + 8, 2.1, { c: t.OLDC }), g = 0;
    var O = [shelf, k.draw('Cook', X[1], Y + 8, 1.75, Object.assign({ pose: 'carry' }, t.HELP)) + k.draw('CreamBox', X[1] + 35, Y - 74, 1.2, { c: t.OLDC }), k.draw('CookCounter', X[2], Y - 14, 1.55, { items: 1, cream: t.OLDC }), k.draw('Cook', X[3], Y + 8, 1.75, t.COOK), '<rect x="' + (X[4] - 60) + '" y="' + (Y - 126) + '" width="120" height="126" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + t.lines(X[4] - 44, Y - 108, 88, 5, 21, '#A7B0C2')];
    var pg = function (x, y, c, h) { return '<rect x="' + x + '" y="' + y + '" width="38" height="' + (h || 46) + '" rx="4" fill="#fff" stroke="' + (c || '#8793AC') + '" stroke-width="1.6"/>' + [0, 1, 2].map(function (i) { return '<rect x="' + (x + 7) + '" y="' + (y + 10 + i * 10) + '" width="' + (24 - i * 5) + '" height="4" rx="2" fill="' + (c || '#A7B0C2') + '"/>'; }).join(''); };
    var F = [[0, 1, 2, 3, 4, 5].map(function (i) { return pg(X[0] - 65 + (i % 3) * 46, yb - 52 + Math.floor(i / 3) * 54, i === 1 ? t.OLDC : i === 2 ? t.NEWC : 0); }).join(''), '<circle cx="' + (X[1] - 6) + '" cy="' + (yb - 10) + '" r="34" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/><path d="M' + (X[1] + 19) + ',' + (yb + 15) + ' l24,24" stroke="' + NAVY + '" stroke-width="7" stroke-linecap="round"/>' + pg(X[1] - 25, yb - 33, t.OLDC), '<rect x="' + (X[2] - 76) + '" y="' + (yb - 56) + '" width="152" height="112" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + pg(X[2] - 62, yb - 42, t.OLDC) + pg(X[2] - 18, yb - 42) + pg(X[2] + 26, yb - 42) + '<rect x="' + (X[2] - 62) + '" y="' + (yb + 20) + '" width="124" height="20" rx="5" fill="#DCE5F4"/>', '<g transform="translate(' + X[3] + ' ' + yb + ') scale(.86)">' + k.net('n6') + '</g>', '<rect x="' + (X[4] - 60) + '" y="' + (yb - 52) + '" width="120" height="104" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.6"/>' + t.lines(X[4] - 44, yb - 34, 88, 4, 22, '#8DA3C4')];
    X.forEach(function (x, i) {
      s += part('<ellipse class="halo" cx="' + x + '" cy="' + (Y - 4) + '" rx="84" ry="40"/>' + O[i], { on: i ? 1 : 0, now: [on[i] + W0[i], '8@places'], wait: i ? 100 + i * 200 : 0 }) + part(label(x, 330, N[i]), { on: 1, now: [on[i] + W0[i], '8@places'], wait: 200 + i * 260 });
      s += part('<path d="M' + x + ',356 V384" stroke="#8793AC" stroke-width="2.4" stroke-dasharray="3 6" stroke-linecap="round"/>', KP({ on: on[i], wait: w[i].slice(1) })) + part(label(x, 412, M[i]), { on: on[i], now: [w[i], '8@places'], wait: w[i].slice(1) }) + part(F[i], KP({ on: on[i], wait: L(on[i], w[i].slice(1), 0) + 200 }));
    });
    s += [[272, 338], [478, 540], [748, 806]].map(function (q, i) { return part(arrow('M' + q[0] + ',190 H' + (q[1] - 12), [q[1], 190], NAVY), KP({ on: 1, cls: 'draw', wait: 1300 + i * 200 })); }).join('');
    s += t.lab(96, 612, 'RAG', { on: 1, now: ['1@rag'], wait: '@rag' }) + part(text(196, 620.2, 'First search for the right text, then let a model write the answer'), KP({ on: 2, wait: '@search' }));
    return { s: s };
  };

  // step 8: the search in the terminal. Real output (facts/lab3), only the last five lines of it
  S[8] = function () {
    var s = '', X = 96, W = 1088, y = function (i) { return 176 + i * 36; }, R = [['0.0325', '0.78', 'cutoff-times.md#1'], ['0.0320', '0.73', 'cutoff-times.md#2'], ['0.0313', '0.77', 'cutoff-times.md#0'], ['0.0305', '0.66', 'cutoff-times.md#3'], ['0.0304', '0.57', 'scheduled-payments.md#0']];
    s += w.term(X, 106, W, 274, 'Terminal of Leo', { on: 0, now: [1, '2@terminal'] }) + w.cmd(X + 12, y(0), W - 24, '$ uv run python -m rag.hybrid "What is the cutoff time today?"', { on: 1, now: ['2@search'], wait: '@starts' }) + w.card(X, 410, 700, ['First: the text in the prompt', 'This is all that the model reads'], { on: 1, off: 5, now: ['1@text', '1@prompt'], wait: '@text' });
    s += R.map(function (r, i) { return w.cmd(X + 12, y(i + 1), 620, '  rrf ' + r[0] + '  cos ' + r[1] + '  ' + r[2], { on: 3, now: i < 4 ? ['4@four'] : [], wait: L(3, '@prints', 0) + i * 220 }); }).join('');
    s += part('<path d="M746,' + (y(1) - 14) + ' h14 V' + (y(4) + 14) + ' h-14" fill="none" stroke="#28FE14" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>', KP({ on: 3, wait: '@takes' })) + part(label(0, y(2) + 18, 'Four go into the prompt', null, { left: 780 }), { on: 3, now: ['3@first'], wait: '@takes' });
    s += w.ide(X, 400, 700, 166, 'cutoff-times.md', { on: 5, now: [], wait: '@opens' }, 'old page') + w.src(X + 12, 474, 676, 2, C.k('## Same-day posting'), { on: 5, now: [], wait: '@opens' }) + w.src(X + 12, 508, 676, 3, 'Payments made before 8 pm Eastern on a business day', { on: 5, now: ['5@line', '5@eight'], wait: '@opens+200' }, 'bad') + w.src(X + 12, 542, 676, '', '     post the same day.', { on: 5, now: [], wait: '@opens+200' });
    s += w.card(826, 400, 358, ['payment-cutoffs.md', 'Pay before 6 pm Eastern'], { on: 6, now: ['6@new'], wait: '@new' }, t.NEWC) + w.no(840, 530, { on: 6, wait: '@not' }) + w.txt(864, 538, 'Not among the four', { on: 6, wait: '@not' }, w.BAD);
    s += t.lab(X, 610, 'The model: good work, old text', { on: 7, now: ['7@old'], wait: '@model' }) + part(t.small(1184, 618, 'Real output of the course search, shortened', 'end'), KP({ on: 3, wait: '@prints' }));
    return { s: s };
  };

})();

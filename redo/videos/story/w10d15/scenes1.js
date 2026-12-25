/* Steps 1 to 7: the question, the two printers, six cards, the sum, the map, thirty real tries. */
(function () {
  var S = KIT.S, k = KIT, t = k.q1, draw = k.draw, part = k.part, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, KP = t.KP, B = t.B, at = t.at, RED = t.RED, BLUE = t.BLUE, bold = t.bold, L = k.when;
  var printer = function (g, o, f) { var q = at(g, 20, 39, 29.5); return part(draw('OldPrinter', q[0], q[1], g.f, f || {}), KP(o)); };
  k.q1.printer = printer;

  // step 1: the question of Alice, a wrong answer, two models
  S[1] = function () {
    var s = '', C = k.chatPlace({ name: 'Alice', app: 'Bill app', x: 226, y: 112, w: 456, h: 486, nx: 146, ny: 470 });
    s += C.who({ on: 1, now: ['1@alice'] }) + C.win({ on: 1, wait: '@app' }) + C.q(176, t.MESSY, { on: 1, wait: '@did' });
    s += C.a(308, ['Yes, your payment went through', 'but it was unsuccessful due to a', 'returned payment fee of $25.', 'Your remaining balance is $84.20.'], { on: 2, now: ['2@yes'], wait: '@yes' }, '#F3DFD8');
    s += t.paper(740, 112, 440, 166, 'In the records', '#8793AC', { on: 3, now: ['3@payment'], wait: '@payment' }) + t.row(740, 208, 440, 'Payment', 'failed', { on: 3, now: ['3@failed'], wait: '@failed' }) + t.row(740, 254, 440, 'Still to pay', '$41.75', { on: 3, now: ['3@still'], wait: '@forty' });
    s += t.model(800, 366, .52, '', { on: 2, now: ['2@small', '4@small'], wait: '@small' }) + t.line(868, 358, 'Small model, low price', { on: 2, now: [], wait: '@cheap' }, bold) + t.line(868, 392, 'wrong in most tries', { on: 4, now: ['4@wrong'], wait: '@wrong' });
    s += t.model(800, 484, .74, '', { on: 5, now: ['5@large'], wait: '@large' }) + t.line(868, 476, 'Large model, higher price', { on: 5, wait: '@price' }, bold) + t.line(868, 510, 'right more often', { on: 5, wait: '@more' });
    s += part(label(960, 580, 'Which costs less for one right answer?'), { on: 6, now: ['6@costs'], wait: '@costs' }) + t.note(236, 630, 'Real answer of a small model on our computer', { on: 2, wait: '@through' });
    return { s: s };
  };

  // step 2: the printer at home and the copy shop
  S[2] = function () {
    var H = { x: 296, y: 334, f: 1.3 }, G = { x: 946, y: 346, f: 1.24 }, s = '', q;
    s += part(draw('HomeDesk', H.x, H.y, H.f, {}), KP({ on: 0 })) + printer(H, { on: 0, now: ['3@old'] }, {}) + t.alice(H, -34, -8, { on: 0, now: ['1@alice'] }, { pose: 'stand' });
    s += part(label(296, 500, 'Old printer at home'), { on: 3, now: ['3@old'], wait: '@old' }) + part(label(296, 556, 'One card: 30 cents'), { on: 3, now: ['3@thirty'], wait: '@thirty' });
    s += t.inv(620, 220, 136, 'clean', { on: 2, now: ['2@invitations'], wait: '@invitations' }) + part(label(620, 312, '20 cards'), { on: 2, now: ['2@twenty'], wait: '@invitations' });
    s += part(draw('CopyShop', G.x, G.y, G.f, {}), KP({ on: 4, wait: 0 })); q = at(G, 40, 24); s += part(draw('ShopCopier', q[0], q[1], G.f, { sheet: 1 }), KP({ on: 4, now: ['4@copy'], wait: 0 }));
    s += t.fig(G, -44, 26, { on: 4, wait: 0 }, Object.assign({}, t.WORKER)); q = at(G, -44, 4); s += part(draw('ShopCounter', q[0], q[1], G.f, {}), KP({ on: 4, wait: 0 }));
    s += part(label(946, 500, 'Copy shop'), { on: 4, now: ['4@shop'], wait: '@shop' }) + part(label(946, 556, 'One card: 60 cents'), { on: 4, now: ['4@sixty'], wait: '@sixty' });
    s += part(arrow('M786,556 H446', [430, 556], GREEN, { a: 180 }), { on: 5, cls: 'draw keep', wait: '@half' }) + part(label(616, 600, 'Half the price?'), { on: 5, now: ['5@half'], wait: '@half' });
    return { s: s };
  };

  // step 3: a test sheet and six cards
  var COL = [700, 880, 1060], ST = ['stripe', 'skew', 'clean'];
  S[3] = function () {
    var g = t.HOME, s = part(draw('HomeDesk', g.x, g.y, g.f, {}), KP({ on: 0 }));
    s += printer(g, { on: 0, off: '1@test' }, {}) + printer(g, { on: 1, now: ['1@test'], off: 2, wait: '@test' }, { sheet: 'test' }) + printer(g, { on: 2, now: ['2@prints'], wait: '@prints' }, { sheet: 'stripe' });
    s += t.alice(g, -34, -10, { on: 0, now: ['1@she', '2@she'] }, { pose: 'stand' });
    s += t.inv(700, 540, 116, 'test', { on: 1, now: ['1@ink'], wait: '@test+500' }) + part(label(0, 540, 'Test sheet', null, { left: 780 }), { on: 1, now: ['1@test'], wait: '@test+500' });
    COL.forEach(function (x, i) { [180, 310].forEach(function (y, j) { s += t.inv(x, y, 144, ST[i], { on: 2, now: [[3, 4, 5][i] + '@two'], wait: L(2, '@six') + (j * 3 + i) * 260 }); }); });
    s += part(label(700, 408, 'A stripe'), { on: 3, now: ['3@stripe'], wait: '@stripe' }) + part(label(880, 408, 'Crooked'), { on: 4, now: ['4@crooked'], wait: '@crooked' }) + part(label(1060, 408, 'Clean'), { on: 5, now: ['5@clean'], wait: '@clean' });
    s += t.note(880, 456, 'too thick for this printer', { on: 4, wait: '@thick' }, 'middle');
    return { s: s };
  };

  // step 4: the four spoiled cards go into the bin, the sum of the two places
  S[4] = function () {
    var X = [160, 300, 460], s = '', go = {}, b = [300, 560], F = [], fly;
    s += part(k.halo(b[0], b[1], 74, 32) + draw('PaperBin', b[0], b[1], 2.9, {}), KP({ on: 0, now: ['1@bin'] }));
    X.forEach(function (x, i) { [160, 268].forEach(function (y, j) { var id = 'cd' + i + j; s += t.inv(x, y, 122, ST[i], { on: 0, now: i === 2 ? ['3@two'] : [] }, i < 2 ? id : ''); if (i < 2) F.push([id, x, y]); }); });
    s += part(label(300, 612, '4 cards: also paid'), { on: 1, now: ['1@paid'], wait: '@paid' }) + part(label(460, 344, '2 clean cards'), { on: 3, now: ['3@two'], wait: '@two' });
    s += t.paper(630, 112, 550, 262, 'Old printer at home', '#74977A', { on: 2, now: ['2@six'], wait: '@six' }) + t.row(630, 208, 550, '6 cards for 30 cents each', '$1.80', { on: 2, now: ['2@eighty'], wait: '@thirty' }) + t.row(630, 254, 550, 'Clean cards', '2', { on: 3, now: ['3@two'], wait: '@two' }) + t.row(630, 300, 550, 'One clean card: $1.80 ÷ 2', '90 cents', { on: 3, now: ['3@ninety'], wait: '@ninety' }) + t.row(630, 346, 550, 'Test sheet', 'comes on top', { on: 4, now: ['4@test'], wait: '@test' });
    s += t.paper(630, 408, 550, 120, 'Copy shop', NAVY, { on: 5, now: ['5@copy'], wait: '@copy' }) + t.row(630, 504, 550, 'One clean card', '60 cents', { on: 5, now: ['5@sixty'], wait: '@sixty' });
    s += t.pic('CardPile', 690, 606, 1.5, { on: 6, now: ['6@party'], wait: '@takes' }, { n: 8 }) + part(label(0, 600, 'Party cards from the copy shop', null, { left: 750 }), { on: 6, now: ['6@shop'], wait: '@shop' });
    fly = function (f, i) { return function (mv) { var w = L(1, '@spoiled') + i * 320, dx = b[0] - f[1], dy = b[1] - 120 - f[2]; k.fly(f[0], mv, [[0, [0, 0], 1], [w, [0, 0], 1, 'cubic-bezier(.4,.1,.4,1)'], [w + 760, [dx, dy], 1, 'ease-in'], [w + 1080, [dx, dy + 60], 0]]); }; };
    go[1] = function (mv) { F.forEach(function (f, i) { fly(f, i)(mv); }); };
    [2, 3, 4, 5, 6].forEach(function (n) { go[n] = function () { F.forEach(function (f) { k.fly(f[0], false, [[0, [b[0] - f[1], b[1] - 60 - f[2]], 0]]); }); }; });
    return { s: s, go: go };
  };

  // step 5: each part has its place
  S[5] = function () {
    var X = 85, W = 430, X2 = 660, W2 = 520, y0 = 200, g = 82, s = t.card2(X, 112, W, 460, { on: 1, wait: 300 }) + t.card2(X2, 112, W2, 460, { on: 1, wait: '@app' }) + t.line(X + 124, 150, 'Printing', { on: 1, wait: 300 }, bold) + t.line(X2 + 96, 150, 'An app with a model', { on: 1, wait: '@app' }, bold);
    var net = function (x, y, z) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + k.net('') + '</g>'; };
    var ic = [draw('OldPrinter', X + 62, y0 + 14, .82, {}), draw('ShopCopier', X + 58, y0 + g + 22, .74, {}), P0(X + 62, y0 + 2 * g), '<text x="' + (X + 62) + '" y="' + (y0 + 3 * g + 9) + '" text-anchor="middle" style="' + bold + '">30 ¢</text>', PRO.invite(X + 62, y0 + 4 * g, 66, 'clean')];
    var i2 = [net(X2 + 50, y0, .34), net(X2 + 50, y0 + g, .5), '<rect x="' + (X2 + 22) + '" y="' + (y0 + 2 * g - 16) + '" width="56" height="32" rx="7" fill="#E6ECF6"/>' + text(X2 + 50, y0 + 2 * g + 8, 'pay', { a: 'middle' }), '<text x="' + (X2 + 50) + '" y="' + (y0 + 3 * g + 9) + '" text-anchor="middle" style="' + bold + '">$</text>', t.sq(X2 + 50, y0 + 4 * g, 'v')];
    [['Old printer', 'Small model', '', 2, '@printer', '@small'], ['Copy shop', 'Large model', '', 2, '@copy', '@large'], ['Sheet of paper', 'Token', 'a small piece of text', 3, '@sheet', '@token'], ['Price of a sheet', 'Price of a token', '', 4, '@price', '@token'], ['Clean card', 'Right answer', '', 5, '@clean', '@right']].forEach(function (q, i) {
      var y = y0 + i * g, n = q[3];
      s += part('<rect class="hl" x="' + (X + 112) + '" y="' + (y - 24) + '" width="' + (W - 126) + '" height="48" rx="8"/>' + ic[i] + text(X + 124, y + 8, q[0]), KP({ on: n, now: [n + q[4]], wait: q[4] }));
      s += part('<rect class="hl" x="' + (X2 + 84) + '" y="' + (y - 24) + '" width="' + (W2 - 98) + '" height="48" rx="8"/>' + i2[i] + text(X2 + 96, y + 8, q[1], B) + (q[2] ? text(X2 + 200, y + 8, q[2]) : ''), KP({ on: n, now: [n + q[5]], wait: q[5] }));
      s += part(arrow('M' + (X + W + 12) + ',' + y + ' H' + (X2 - 28), [X2 - 14, y], NAVY), { on: n, cls: 'draw keep', wait: q[5] });
    });
    s += part(label(632, 612, 'The cost per successful task'), { on: 6, now: ['6@cost'], wait: '@cost' });
    return { s: s };
  };
  function P0(x, y) { return '<rect x="' + (x - 17) + '" y="' + (y - 23) + '" width="34" height="46" rx="2.5" fill="#fff" stroke="#B4BFD0" stroke-width="1.4"/><path d="M' + (x - 10) + ',' + (y - 11) + ' h20 m-20,9 h20 m-20,9 h13" stroke="#A9B5CD" stroke-width="2.6" stroke-linecap="round"/>'; }

  // step 6: three questions, ten times each, and the check in code
  S[6] = function () {
    var s = t.model(166, 316, .76, '', { on: 1, now: ['1@small'], wait: '@small' }) + part(label(166, 404, 'Small model'), { on: 1, now: ['1@small'], wait: '@small' });
    var Y = [112, 252, 442], H = [116, 166, 116], T = [['Simple', ['How much is due on bill', 'BILL-1001?'], 3, '@simple', ['amounts(a) == {84.2}'], '$84.20'], ['Messy', t.MESSY, 4, '@messy', ['amounts(a) == {41.75}', 'and "fail" in a.lower()'], ''], ['No answer', ['How much is due on my gas bill?'], 5, '@gas', ['not amounts(a)'], '']];
    T.forEach(function (q, i) {
      var y = Y[i], h = H[i];
      s += part('<rect class="hl" x="268" y="' + (y - 6) + '" width="428" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="274" y="' + y + '" width="416" height="' + h + '" rx="10"/><path d="M274,' + (y + 10) + ' v' + (h - 20) + '" stroke="' + BLUE + '" stroke-width="4" stroke-linecap="round"/>', KP({ on: 2, now: [q[2] + q[3]], wait: L(2, '@three') + i * 260 })) + part(text(668, y + 34, '10 times', { a: 'end' }), KP({ on: 2, now: [], wait: L(2, '@ten') + i * 200 }));
      s += part(text(296, y + 34, q[0], B), KP({ on: q[2], wait: q[3] })) + part(q[1].map(function (l, j) { return text(296, y + 68 + j * 32, l); }).join(''), KP({ on: q[2], wait: q[3] + (i === 2 ? '' : '+400') }));
      s += part('<rect class="hl" x="744" y="' + (y + h / 2 - 20 * q[4].length - 14) + '" width="436" height="' + (40 * q[4].length + 28) + '" rx="10"/>' + q[4].map(function (l, j) { return k.mono(760, y + h / 2 + 8 + (j - (q[4].length - 1) / 2) * 38, l); }).join(''), KP({ on: 6, now: ['6@code'], wait: L(6, '@code') + i * 260 })) + part(arrow('M698,' + (y + h / 2) + ' H726', [738, y + h / 2], NAVY), { on: 6, cls: 'draw keep', wait: L(6, '@code') + i * 260 });
    });
    s += t.note(296, 596, 'Real test on our computer (qwen3.5:4b)', { on: 1, wait: '@real' }) + part(label(0, 596, 'The check: code', null, { left: 760 }), { on: 6, now: ['6@check'], wait: '@check' });
    return { s: s };
  };

  // step 7: thirty tries, the division, a bar for each question
  S[7] = function () {
    var s = '', N = [10, 4, 8], R = ['Simple', 'Messy', 'No answer'], x0 = 250, y0 = 138, z = 640 / 8651;
    R.forEach(function (r, i) {
      var y = y0 + i * 52, j; s += t.line(85, y + 8, r, { on: 0 }, bold);
      for (j = 0; j < 10; j++) s += part(t.sq(x0 + j * 43, y, '', 36), KP({ on: 0, off: j < N[i] ? '2@answers' : '2@eight' })) + part(t.sq(x0 + j * 43, y, j < N[i] ? 'v' : 'x', 36), KP({ on: 2, wait: j < N[i] ? L(2, '@answers') + (i * 10 + j) * 22 : L(2, '@eight') + j * 40 }));
    });
    s += t.paper(740, 106, 440, 246, 'The small model, all help pages', '#8793AC', { on: 1, wait: '@tokens' }) + t.row(740, 202, 440, 'All tokens', '74,868', { on: 1, now: ['1@tokens', '3@tokens'], wait: '@tokens' }) + t.row(740, 248, 440, 'Right answers', '22 of 30', { on: 2, now: ['2@answers', '3@right'], wait: '@answers' }) + t.row(740, 294, 440, 'One right answer', '3,403', { on: 4, now: ['4@one'], wait: '@three' });
    s += part('<path d="M764,264 H1156" stroke="#2C4273" stroke-width="2"/>', KP({ on: 3, wait: '@divide' })) + t.note(1156, 332, '74,868 ÷ 22', { on: 4, wait: '@three' }, 'end');
    s += t.line(85, 398, 'Tokens for one right answer', { on: 4, wait: '@one' }, bold);
    [['All three', 3403, 4, '@three', NAVY, '3,403'], ['Simple', 2523, 5, '@two', BLUE, '2,523'], ['Messy', 8651, 6, '@eight', RED, '8,651']].forEach(function (q, i) { var y = 442 + i * 56; s += t.line(85, y + 8, q[0], { on: q[2], wait: q[3] }) + t.bar(x0 - 18, y, q[1] * z, q[5], { on: q[2], now: [q[2] + q[3]], wait: q[3] }, q[4]); });
    s += part(label(0, 612, '6 of 10 tries failed', null, { left: 232 }), { on: 6, now: ['6@failed'], wait: '@six' }) + t.note(1180, 612, 'One real test, 30 tries', { on: 1, wait: '@tokens' }, 'end');
    return { s: s };
  };
})();

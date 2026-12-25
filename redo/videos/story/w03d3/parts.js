/* The helpers of this video: the supermarket, the kitchen at home, the phone line between them, the chat window with the ten steps, flat cards.
   New objects: ShopGood, ShopCart, Cot, FridgeList. The look of Daniel (new in the cast) and of his wife stand here. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, HL = P.HL, lw = P.lw, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  k.CAST.Daniel = k.CAST.Daniel || { top: '#4F8088', topD: '#3E676E', hair: '#3B2A20', cut: 'curly', wears: 'shirt', pants: '#5A5346', pantsD: '#484237' };
  var WIFE = { top: '#C9A3A0', topD: '#AE8582', hair: '#7A4330', cut: 'pony', wears: 'cardigan', pants: '#4B5A70', pantsD: '#3C495C' };
  var STEEL = { t: '#E6EAF1', l: '#C9D1DF', r: '#A9B2C4' }, sh = function (c, f) { return '#' + [1, 3, 5].map(function (i) { return ('0' + Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16)).slice(-2); }).join(''); };
  var ln = function (x, y, a, b, c, w) { var p = Q(x, y, a[0], a[1], a[2]), q = Q(x, y, b[0], b[1], b[2]); return '<path d="M' + n(p[0]) + ',' + n(p[1]) + ' L' + n(q[0]) + ',' + n(q[1]) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"/>'; };

  // one pack from the shelves of the supermarket, the same look as on the shelf. o.g: flour, sugar, salt, soap ... (PRO.GOODS)
  K.ShopGood = function (x, y, o) { var g = P.GOODS[o.g], w = g[0], d = g[1], h = g[2]; return box(x, y, -w / 2, w / 2, -d / 2, d / 2, 0, h, { t: g[3], l: sh(g[3], .95), r: sh(g[3], .84) }) + '<g transform="' + P.onU(x, y, -d / 2, h) + '">' + P.r(-w / 2, h * .34, w, h * .3, g[4], {}) + '</g>'; };
  // a shopping cart, open at the top. o.p: 'back' (what stands behind the goods), 'front' (the two sides before the goods), nothing: all
  K.ShopCart = function (x, y, o) {
    var p = o && o.p, s = '', u0 = -21, u1 = 21, v = 13, a = 19, b = 35, i;
    if (p !== 'front') {
      s = P.shadow(x, y, u0, u1, -v, v) + [[-16, 10], [16, 10], [-16, -10], [16, -10]].map(function (q) { var c = Q(x, y, q[0], q[1], 3); return '<circle cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" r="3.4" fill="#3A4866" stroke="#232D42" stroke-width=".8"/><circle cx="' + n(c[0]) + '" cy="' + n(c[1]) + '" r="1.2" fill="#C9D1DF"/>'; }).join('');
      s += box(x, y, u0 + 3, u1 - 3, -v + 2, v - 2, 6, 8.4, STEEL) + [[-15, 8], [15, 8], [-15, -8], [15, -8]].map(function (q) { return ln(x, y, [q[0], q[1], 8], [q[0], q[1], a], '#8792A8', 2); }).join('');
      s += box(x, y, u0, u1, -v, v, a, a + 2, STEEL) + box(x, y, u0, u1, v - 1.6, v, a + 2, b, STEEL) + box(x, y, u0, u0 + 1.6, -v, v, a + 2, b, STEEL);
      s += ln(x, y, [u0, v - 2, b], [u0 - 7, v - 2, b + 8], '#8792A8', 2.2) + ln(x, y, [u0, -v + 2, b], [u0 - 7, -v + 2, b + 8], '#8792A8', 2.2) + ln(x, y, [u0 - 7, v, b + 8], [u0 - 7, -v, b + 8], '#5E7EA8', 3.6);
    }
    if (p !== 'back') {
      s += box(x, y, u0, u1, -v, -v + 1.6, a + 2, b, STEEL) + box(x, y, u1 - 1.6, u1, -v, v, a + 2, b, STEEL);
      for (i = -15; i <= 15; i += 6) s += ln(x, y, [i, -v, a + 4], [i, -v, b - 3], '#8792A8', .9);
      for (i = -8; i <= 8; i += 5.3) s += ln(x, y, [u1, i, a + 4], [u1, i, b - 3], '#7C88A0', .9);
      s += ln(x, y, [u0 + 3, -v, 27], [u1 - 3, -v, 27], '#8792A8', .9) + ln(x, y, [u1, -v + 3, 27], [u1, v - 3, 27], '#7C88A0', .9);
    }
    return s;
  };
  // the place of good i in the cart, on the grid of the cart
  var SPOT = [[-12, 5], [1, 5], [13, 5], [-7, -5], [6, -5], [15, -5]];
  // a cot for a baby, with bars on each side
  K.Cot = function (x, y) {
    var O = P.OAK, s = P.shadow(x, y, -23, 23, -13, 13), i, bar = function (u, v) { return box(x, y, u - .8, u + .8, v - .8, v + .8, 12, 32, O, { f: 0 }); }, post = function (u, v) { return box(x, y, u - 1.6, u + 1.6, v - 1.6, v + 1.6, 0, 36, O); };
    s += post(-21, 11) + box(x, y, -21, 21, 10, 12, 32, 34.4, O); for (i = -16; i <= 16; i += 5.4) s += bar(i, 11);
    s += post(21, 11); for (i = 6; i >= -6; i -= 4) s += bar(-21, i); s += box(x, y, -22, -20, -11, 11, 32, 34.4, O);
    s += box(x, y, -20, 20, -10, 10, 9, 13, O) + box(x, y, -19, 19, -9, 9, 13, 17, P.W) + box(x, y, -4, 19, -9.4, 9.4, 15, 19, { t: '#CCE0E0', l: '#A9CBC9', r: '#8DB4B4' });
    s += post(-21, -11); for (i = 6; i >= -6; i -= 4) s += bar(21, i); s += box(x, y, 20, 22, -11, 11, 32, 34.4, O); for (i = -16; i <= 16; i += 5.4) s += bar(i, -11);
    return s + box(x, y, -21, 21, -12, -10, 32, 34.4, O) + post(21, -11);
  };
  // the shopping list on the front of the fridge of HomeKitchen (the same origin as the kitchen)
  K.FridgeList = function (x, y) { return '<g transform="' + P.onU(x, y, 38, 76) + '">' + P.r(74.5, 4, 17, 20, '#FFFFFF', { s: 1, rx: 1 }) + '<path d="M77.5,9.5 h10 M77.5,13 h8 M77.5,16.5 h11 M77.5,20 h7" stroke="#2C4273" stroke-width="1.3" stroke-linecap="round"/><circle cx="83" cy="5" r="1.7" fill="#A06353"/></g>'; };

  var M = { x: 330, y: 392, f: 1.16 }, H = { x: 960, y: 392, f: 1.24 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; }, CART = [22, -36];
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, M: M, H: H, WIFE: WIFE, CART: CART,
    TEN: ['Clear the space', 'Protect the floor', 'Mask trim and outlets', 'Repair imperfections', 'Wash and prime', 'Paint the first coat', 'Let it dry completely', 'Apply the second coat', 'Final cleanup', 'Ventilate and settle'],
    thing: function (name, g, u, v, o, f, id) { var q = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + draw(name, q[0], q[1], g.f, f || {}) + (id ? '</g>' : ''), KP(o)); },
    man: function (g, u, v, c, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, c, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    daniel: function (o, f) { return t.man(M, -34, -36, k.CAST.Daniel, o, Object.assign({ pose: 'phone' }, f)); },
    wife: function (o, f) { return t.man(H, 52, -4, WIFE, o, Object.assign({ pose: 'phone' }, f)); },
    // the goods in the cart: list of [name, options, id]
    cart: function (o, goods) { var c = at(M, CART[0], CART[1]), s = part(halo(c[0], c[1], 48, 24) + draw('ShopCart', c[0], c[1], M.f, { p: 'back' }), KP(o)); goods.forEach(function (g, i) { var q = at(M, CART[0] + SPOT[i][0], CART[1] + SPOT[i][1], 21); s += part((g[2] ? '<g id="' + g[2] + '">' : '') + draw('ShopGood', q[0], q[1], M.f, { g: g[0] }) + (g[2] ? '</g>' : ''), KP(Object.assign({ cls: 'keep plain' }, g[1]))); }); return s + part(draw('ShopCart', c[0], c[1], M.f, { p: 'front' }), KP(o)); },
    // from a shelf (u, v, z on the floor of the shop) into spot i of the cart: the first key of a fly
    from: function (i, u, v, z) { var a = at(M, u, v, z), b = at(M, CART[0] + SPOT[i][0], CART[1] + SPOT[i][1], 21); return [a[0] - b[0], a[1] - b[1]]; },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    model: function (x, y, z, id, o, nm) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>', KP(o)) + (nm ? part(text(x, y + 74 * z + 24, nm, { a: 'middle', s: bold }), KP({ on: o.on, off: o.off, wait: o.wait })) : ''); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    // a box with an icon and a name
    node: function (x, y, w, ic, name, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 41) + '" width="' + (w + 12) + '" height="82" rx="14"/><rect class="sheet" x="' + x + '" y="' + (y - 35) + '" width="' + w + '" height="70" rx="12"/>' + k.icon(ic, x + 32, y, 1.2) + text(x + 60, y + 8, name, B), KP(o)); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? '<path d="M' + (x - 6) + ',' + y + ' l4.4,5 l8,-9.6" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'); },
    mark: function (x, y, c, o) { return part(t.badge(x, y, c), KP(o)); },
    dash: function (x, y, w, h, s, o, c) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="#fff" stroke="' + (c || '#B9C1D0') + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', c: 'k' }) : ''), KP(o)); },
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    // the chat window with the question and the titles of the ten steps. row(i): the options of step i + 1, or 0 for no row
    chat: function (x, y, w, o, q, row) {
      var s = part(k.win(x, y, w, 508, 'Chat app'), KP(o)) + part(k.msg(0, y + 62, ['How do I paint a wall?'], { right: x + w - 14 }).s, KP(q));
      return s + t.TEN.map(function (r, i) { var z = row(i), yy = y + 146 + i * 36; return z ? part('<rect class="hl" x="' + (x + 14) + '" y="' + (yy - 26) + '" width="' + (w - 28) + '" height="36" rx="7"/>' + text(x + 54, yy, (i + 1) + '.', { a: 'end', c: 'k' }) + text(x + 66, yy, r), KP(z)) : ''; }).join('');
    }
  };
  k.s3 = t;
})();

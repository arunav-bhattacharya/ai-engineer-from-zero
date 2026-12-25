/* The helpers of this video: flat sheets, cards, rows, the café. No new object: Cafe, Waiter, Dish, Seated and CafeTable are of the engine. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: '#C07F6E', TEAL: '#5E9698', PLUM: '#84749B', OLIVE: '#8E9F66', GREY: '#8793AC',
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    sheet: function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="15"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    // a row with a highlight: a at the left, b at the right (or at column f.m)
    row: function (x, y, w, a, b, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a, f.a) + (b ? f.m ? text(x + f.m, y, b, f.b) : text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f.b)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a sheet with code lines: [html, on, now, wait]
    code: function (x, y, w, title, lines, o, f) { f = f || {}; var H = f.rows || 38, a = t.paper(x, y, w, 80 + lines.length * H, title, f.c || '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code keep', on: l[1] === undefined ? o.on : l[1], now: l[2] || [], wait: l[3] || (l[1] === undefined || l[1] === o.on ? o.wait : 0) }); }).join(''); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    down: function (x, y0, y1, o, c) { return t.ar('M' + x + ',' + y0 + ' V' + (y1 - 12), [x, y1], o, c, { a: 90 }); },
    right: function (x0, x1, y, o, c) { return t.ar('M' + x0 + ',' + y + ' H' + (x1 - 12), [x1, y], o, c); },
    left: function (x0, x1, y, o, c) { return t.ar('M' + x0 + ',' + y + ' H' + (x1 + 12), [x1, y], o, c || GREEN, { a: 180 }); },
    rect: function (x, y, w, h, fill, o, st) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(8, w / 3, h / 3) + '" fill="' + fill + '"' + (st ? ' stroke="' + st + '" stroke-width="1.6"' : '') + '/>', KP(o)); },
    // n small squares: tokens
    dots: function (x, y, n, cols, z, fill, o, step) { var s = '', i, w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0; for (i = 0; i < n; i++) s += t.rect(x + (i % cols) * (z + 6), y + Math.floor(i / cols) * (z + 6), z, z, fill, Object.assign({}, o, { wait: w + i * (step || 50) })); return s; },
    // the office: a room with a desk; the person stands at the right of the desk
    office: function (g, o) { var d = at(g, 14, 22); return part(k.under(g.x, g.y, 92, 60, g.f) + draw('Study', g.x, g.y, g.f, { tone: 'navy' }) + draw('Desk', d[0], d[1], g.f), KP(o)); },
    man: function (g, u, v, name, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, k.CAST[name], f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); }
  };
  k.w3 = t;
})();
// ---- more flat helpers, and the restaurant
(function () {
  var k = KIT, t = k.w3, part = k.part, text = k.text, KP = t.KP;
  t.pers = function (name, x, y, z, o, f) { return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, k.CAST[name] || name, f)), KP(o)); };
  t.dash = function (x, y, w, h, s, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="none" stroke="' + t.RED + '" stroke-width="1.8" stroke-dasharray="7 6"/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: 'font-weight:650;fill:#8E4636' }) : ''), KP(o)); };
  // a box with an icon and one line; y is its middle
  t.box = function (x, y, w, ic, a, o, f) { f = f || {}; var h = f.h || 64; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="12"/>' + (ic ? k.icon(ic, x + 32, y, 1.1) + text(x + 60, y + 8, a, t.B) : text(x + w / 2, y + 8, a, { a: 'middle', s: t.bold })), KP(o)); };
  t.N = { x: 336, y: 402, f: 1.14 };
  t.MIA = KIT.CAST.Mia = { top: '#6F87B0', topD: '#58709A', hair: '#5A3A28', cut: 'bob', wears: 'hoodie', skin: '#E2BFA4', skinD: '#C79E82', pants: '#465069', pantsD: '#394259' };
  t.GUEST = { top: '#8E9F66', topD: '#72824E', hair: '#241D1B', cut: 'short', wears: 'shirt', skin: '#8A5F47', skinD: '#744D38' };
  t.COOK = { top: '#8792A8', topD: '#6E7B94', hair: '#3A2F2B', cut: 'short', cap: 1 };
  t.room = function (name, o) { var N = t.N; return part(k.under(N.x, N.y, 116, 76, N.f) + k.draw(name, N.x, N.y, N.f), KP(o)); };
  // thumb up or down, (x, y) its middle, 24 wide at z = 1
  t.thumb = function (x, y, up, z, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + (up ? '' : ' ' + -(z || 1)) + ') translate(-12 -11)"><path d="M1.5,21 h3.6 V9.4 h-3.6 Z M22.4,10 c0,-1.1 -.9,-2 -2,-2 h-6.3 l.95,-4.57 c.1,-.6 0,-1 -.4,-1.4 L13.6,1 L7,7.6 c-.4,.36 -.6,.86 -.6,1.4 v10 c0,1.1 .9,2 2,2 h9 c.83,0 1.54,-.5 1.84,-1.22 l3,-7.05 c.1,-.23 .16,-.47 .16,-.73 Z" fill="' + (c || '#fff') + '" stroke="' + k.NAVY + '" stroke-width="1.5" stroke-linejoin="round"/></g>'; };
  t.thing = function (name, u, v, z, o, f, hx, hy) { var p = t.at(t.N, u, v, z), F = t.N.f; return k.solid(k.draw(name, p[0], p[1], F, f || {}), o, k.halo(p[0], p[1] + 2, (hx || 26) * F, (hy || 13) * F)); };
})();
// ---- a plate that comes back to the kitchen; left: 0 empty, .5 half full, 1 full
(function () {
  var K = PRO.K, n = 0;
  K.PlateBack = function (x, y, o) {
    var l = o && o.left !== undefined ? o.left : 0, id = 'pb' + (n++), at = '<g transform="translate(' + x + ' ' + y + ')">', s = K.Dish(0, 0, {}), crumbs = '<circle cx="-3" cy="-.6" r="1" fill="#C9A67C"/><circle cx="3.4" cy="1" r=".8" fill="#C9A67C"/><circle cx="4.6" cy="-1.6" r=".7" fill="#BE6F5B"/>';
    if (l > 0 && l < 1) s += crumbs + '<clipPath id="' + id + '"><path d="M-9,-9 H' + (-9 + 18 * l) + ' q-2.4,4 .4,8 l-1,7 H-9 Z"/></clipPath><g clip-path="url(#' + id + ')">' + K.Dish(0, 0, { dish: 'pasta' }).replace(/<ellipse[^>]*>/g, '') + '</g>';
    else if (l) s += K.Dish(0, 0, { dish: 'pasta' }); else s += crumbs;
    return at + s + '</g>';
  };
})();
// ---- t.track: the empty track of a bar chart that has its label; t.mid moves the drawing of a step down (or up)
(function () {
  var k = KIT, t = k.w3;
  t.track = function (x, y, w, h) { return k.part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#F1F3F8" stroke="#DDE2EC" stroke-width="1.3"/>', t.KP({ on: 0 })); };
  t.mid = function (m) { Object.keys(m).forEach(function (n) { var f = k.S[n]; if (f) k.S[n] = function () { var r = f.apply(this, arguments); r.s = '<g transform="translate(0 ' + m[n] + ')">' + r.s + '</g>'; return r; }; }); };
})();
// ---- the people of this story, a photo of a dish, a small page
(function () {
  var k = KIT, t = k.w3, part = k.part, KP = t.KP, NAVY = k.NAVY;
  t.BOSS = { top: '#3F6B7A', topD: '#315562', hair: '#8C9099', cut: 'short', glasses: 1, wears: 'cardigan', skin: '#E2BFA4', skinD: '#C79E82', pants: '#465069', pantsD: '#394259' };
  t.CAST = function (i) { return [t.GUEST, { top: '#B4705A', topD: '#965944', hair: '#6E6A6B', cut: 'bun' }, { top: '#5E9698', topD: '#4A7B7D', hair: '#C2A27E', cut: 'long' }, { top: '#84749B', topD: '#6B5C81', hair: '#3A2F2B', cut: 'curly', skin: '#7A5240', skinD: '#664333' }, { top: '#6E86AB', topD: '#5A6F93', hair: '#8C9099', cut: 'short' }][i % 5]; };
  t.photo = function (x, y, w, h, dish, z, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#EDF1F8" stroke="#8793AC" stroke-width="1.6"/>' + k.draw('Dish', x + w / 2, y + h / 2 + 6 * z / 3, z, { dish: dish }), KP(o)); };
  // a small page, 40 x 50: c its colour when it is marked
  t.doc = function (x, y, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="40" height="50" rx="5" fill="' + (c || '#fff') + '" stroke="' + (c ? NAVY : '#8793AC') + '" stroke-width="1.5"/><path d="M' + (x + 9) + ',' + (y + 14) + ' h22 M' + (x + 9) + ',' + (y + 25) + ' h22 M' + (x + 9) + ',' + (y + 36) + ' h13" stroke="' + (c ? '#fff' : '#8793AC') + '" stroke-width="2.4" stroke-linecap="round"/>', KP(o)); };
  // a guest on a chair at a table of the café
  t.seat = function (who, now) { return t.thing('Seated', 16, -36, 0, { on: 0, now: now }, { who: who }, 24, 12) + t.thing('CafeTable', 46, -34, 0, { on: 0 }, {}, 26, 14); };
})();

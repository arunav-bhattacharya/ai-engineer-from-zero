/* The helpers of this video: flat sheets, cards, code, notes, the kitchen at home. New object: FoodTruck (a food truck with an open window, a stove and a recipe; closed: 1 the window is shut; cook: 0 nobody inside). */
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
})();
// ---- the food truck: the body and the cab of the mail truck of the engine, with a window at its side in place of the parcel
(function () {
  var P = PRO, K = P.K, Q = P.Q, T = P.T, box = P.box, face = P.face, onU = P.onU, k = KIT, t = k.w3, N = 0;
  K.FoodTruck = function (x, y, o) {
    o = o || {}; var V = 19, id = 'ft' + (N++), s = K.PostVan(x, y, { tone: o.tone || 'brick' }), i = s.indexOf('<rect x="-30" y="9"'), a = s.lastIndexOf('<g ', i), b = s.indexOf('</g>', i) + 4, u0 = -42, u1 = 10, z0 = 28, z1 = 53, w = '', c, j;
    var q = function (u, v, z) { return Q(x, y, u, v, z).map(P.n).join(','); }, hole = 'M' + q(u0, -V, z0) + ' L' + q(u1, -V, z0) + ' L' + q(u1, -V, z1) + ' L' + q(u0, -V, z1) + ' Z';
    if (o.closed) w = '<g transform="' + onU(x, y, -V, 60) + '"><rect x="-42" y="7" width="52" height="25" rx="2" fill="#D5DBE6" stroke="#8792A8" stroke-width="1"/><path d="M-42,13 h52 M-42,19 h52 M-42,25 h52" stroke="#A9B2C4" stroke-width="1"/></g>';
    else {
      w = '<clipPath id="' + id + '"><path d="' + hole + '"/></clipPath><path d="' + hole + '" fill="#EFE5D6"/><g clip-path="url(#' + id + ')">';
      // inside: the back wall with the recipe and a shelf, the stove with a pot, the cook
      w += '<g transform="' + onU(x, y, -V, 60) + '"><rect x="-42" y="7" width="52" height="4" fill="#D9C9B2"/>' + (o.recipe === 0 ? '' : '<rect x="-38" y="12" width="9" height="11" rx="1" fill="#fff" stroke="#8792A8" stroke-width=".7"/><path d="M-36,15.4 h5 M-36,17.8 h5 M-36,20.2 h3" stroke="#8792A8" stroke-width=".8" stroke-linecap="round"/>') + '</g>';
      if (o.cook !== 0) { c = Q(x, y, -17, -V + 3, -3); w += '<g transform="translate(' + P.n(c[0]) + ' ' + P.n(c[1]) + ') scale(.6)">' + K.Cook(0, 0, { who: 'work', nr: 1, cap: 1, top: '#8792A8', topD: '#6E7B94' }) + '</g>'; }
      w += '</g>' + '<path d="' + hole + '" fill="none" stroke="#6E7B94" stroke-width="1.2" stroke-linejoin="round"/>';
      // the counter with a pot on it, and the roof over the window
      w += box(x, y, u0 - 2, u1 + 2, -V - 9, -V, 25.4, 28, P.OAK);
      c = Q(x, y, 1, -V - 4, 28); w += '<path d="M' + P.n(c[0] - 5.4) + ',' + P.n(c[1] - 7) + ' v6 q5.4,3.6 10.8,0 v-6 Z" fill="#8DA3C4" stroke="#46536E" stroke-width=".8"/><ellipse cx="' + P.n(c[0]) + '" cy="' + P.n(c[1] - 7) + '" rx="5.4" ry="2.3" fill="#D99F62" stroke="#46536E" stroke-width=".8"/>';
      for (j = 0; j < 8; j++) { var ua = u0 - 3 + j * 7.25, ub = ua + 7.25; w += '<path d="M' + q(ua, -V, 57) + ' L' + q(ub, -V, 57) + ' L' + q(ub, -V - 12, 61) + ' L' + q(ua, -V - 12, 61) + ' Z" fill="' + (j % 2 ? '#F7F5F1' : '#C07F6E') + '" stroke="#8E5A4C" stroke-width=".5" stroke-linejoin="round"/>'; }
    }
    return s.slice(0, a) + w + s.slice(b);
  };
  t.REV = { top: '#4C5B7A', topD: '#3B4863', hair: '#C2A27E', cut: 'long', glasses: 1, skin: '#E2BFA4', skinD: '#C79E82', pants: '#465069', pantsD: '#394259' };
  t.GUY = { top: '#8E9F66', topD: '#72824E', hair: '#241D1B', cut: 'short', wears: 'shirt', skin: '#8A5F47', skinD: '#744D38' };
  // a scene thing on the page: (x, y) its foot, f its size
  t.obj = function (name, x, y, f, o, g, hx, hy) { return k.part(k.halo(x, y, (hx || 60) * f, (hy || 28) * f) + k.draw(name, x, y, f, g || {}), t.KP(o)); };
  // a key: (x, y) its middle, 46 wide at z = 1
  t.key = function (x, y, z, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')" fill="none" stroke="' + (c || '#A8792F') + '" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="-14" cy="0" r="8.4"/><path d="M-5.4,0 H22 M13,0 v7.4 M21,0 v7.4"/></g>'; };
  // the kitchen of the cook at home
  t.home = function (x, y, f, o) { return k.part(k.under(x, y, 116, 76, f) + k.draw('Kitchen', x, y, f), t.KP(o)); };
})();
// ---- t.track: the empty track of a bar chart that has its label; t.mid moves the drawing of a step down (or up)
(function () {
  var k = KIT, t = k.w3;
  t.track = function (x, y, w, h) { return k.part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#F1F3F8" stroke="#DDE2EC" stroke-width="1.3"/>', t.KP({ on: 0 })); };
  t.mid = function (m) { Object.keys(m).forEach(function (n) { var f = k.S[n]; if (f) k.S[n] = function () { var r = f.apply(this, arguments); r.s = '<g transform="translate(0 ' + m[n] + ')">' + r.s + '</g>'; return r; }; }); };
})();

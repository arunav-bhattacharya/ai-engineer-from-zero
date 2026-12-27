/* The helpers of this video: cards, rows, arrows, a person, the model, a room. KIT.h */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, label = k.label, text = k.text, draw = k.draw, halo = k.halo, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, T = function (o) { return { on: o.on, off: o.off, wait: o.wait, cls: 'keep' }; };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var h = {
    RED: RED, B: B, KP: KP, hl: hl, bold: bold,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // a point (u, v, z) of the room g = { x, y, f }
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    // a name card: its middle, or its left edge
    tag: function (s, x, y, o, to) { return part(label(x, y, s, to), o); },
    ltag: function (s, x, y, o, to, f) { return part(label(0, y, s, to, Object.assign({ left: x }, f)), o); },
    itag: function (ic, s, x, y, o, to) { return part(label(0, y, s, to, { left: x, icon: ic }), o); },
    txt: function (x, y, s, o, a) { return part(text(x, y, s, a), KP(o)); },
    btxt: function (x, y, s, o, a) { return part(text(x, y, s, { s: bold, a: a }), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(k.arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    // a person in a room, solid, so that nothing shows through
    who: function (g, u, v, who, o, f) { var p = h.at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 28 * g.f, 13 * g.f)); },
    thing: function (name, g, u, v, z, o, f, s) { var p = h.at(g, u, v, z); return part(draw(name, p[0], p[1], g.f * (s || 1), f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, rx) { return part(halo(x, y, (rx || 26) * z, (rx || 26) * z * .46) + draw(name, x, y, z, f || {}), KP(o)); },
    net: function (x, y, z, id, o, tag) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (tag === 0 ? '' : label(x, y + 92 * z + 16, tag || 'Model')), o); },
    paper: function (x, y, w, H, title, c, o) { return part(hl(x, y, w, H) + k.paper(x, y, w, H, title, c || '#8793AC'), KP(o)); },
    // one row on a sheet: a name, and a value at the right edge
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    // a card with a coloured edge and some lines; the first line is bold
    card: function (x, y, w, rows, o, c, plain) { var H = 26 + rows.length * 34; return part(hl(x, y, w, H, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (H - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i || plain ? {} : B); }).join(''), KP(o)); },
    // a box with a sign and a name
    box: function (ic, s, x, y, w, o, H) { H = H || 60; return part(hl(x, y, w, H, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10"/>' + (ic ? k.icon(ic, x + 32, y + H / 2, 1.1) + text(x + 60, y + H / 2 + 8, s, B) : text(x + w / 2, y + H / 2 + 8, s, { a: 'middle', s: bold })), KP(o)); },
    win: function (x, y, w, H, title, ic, o, fill) { return part(hl(x, y, w, H, 18) + k.win(x, y, w, H, title, ic, fill), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(hl(m.x, y, m.w, m.h, 18) + m.s, KP(o)); },
    ok: function (x, y, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + k.tick(x, y), KP(o)); },
    no: function (x, y, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/><path d="M' + (x - 5.5) + ',' + (y - 5.5) + ' l11,11 m0,-11 l-11,11" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>', KP(o)); },
    dash: function (x, y, w, H, o, s) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 7"/>' + (s ? text(x + w / 2, y + H / 2 + 8, s, { a: 'middle', c: 'k' }) : ''), KP(o)); },
    line: function (d, o, c) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#B9C1D0') + '" stroke-width="2.2" stroke-linecap="round"/>', KP(o)); },
    bar: function (x, y, w, H, o, c) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="6" fill="' + (c || NAVY) + '"/>', KP(o)); },
    page: function (x, y, z, o, c) { return part(hl(x - 20 * z, y - 27 * z, 40 * z, 54 * z, 8) + k.page(x, y, z, c), KP(o)); },
    mono: function (x, y, s, o, w) { return part((w ? k.hi(x - 14, y - 8, w) : '') + k.mono(x, y, s), Object.assign({ cls: 'code' }, o)); },
    // code: lines of [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return h.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { return h.mono(x + 24, y + 94 + i * H, l[0], { on: l[1], now: l[2] || [], wait: l[3] || 0 }, w - 20); }).join(''); }
  };
  k.h = h;
})();
// no empty places: each object comes in at its word. Only a large sheet or window with its title is there from the start and fills up (o.late: 1 = not)
(function () {
  var h = KIT.h; h.slot = function () { return ''; };
})();
/* pyd2: a shelf with books, a list with its index numbers */
(function () {
  var k = KIT, h = k.h, part = k.part, text = k.text, P = PRO, K = P.K, KP = h.KP;
  var OAK = { t: '#E3D2B8', l: '#CDB592', r: '#BC9F78' }, C = { b: { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' }, s: { t: '#B4C7B0', l: '#93AB90', r: '#748D72' }, r: { t: '#D9A598', l: '#C07F6E', r: '#A06353' }, t: { t: '#8DBDBD', l: '#6FA3A4', r: '#558788' }, v: { t: '#B3A6C6', l: '#978AAE', r: '#7B6E93' }, o: { t: '#E6D3B4', l: '#D2BA94', r: '#BDA27A' } };
  // a low shelf along u with books; o.order: [[height, colour], ...]
  K.BookRow = function (x, y, o) {
    var s = P.shadow(x, y, -104, 104, -20, 20), i;
    s += P.box(x, y, -104, 104, -20, 20, 0, 5, OAK) + P.box(x, y, -104, -98, -20, 20, 5, 34, OAK) + P.box(x, y, 98, 104, -20, 20, 5, 34, OAK) + P.box(x, y, -104, 104, -20, 20, 34, 40, OAK);
    (o && o.order || []).forEach(function (q, i) {
      var u = -88 + i * 22, c = C[q[1]], z = 40 + q[0], pt = function (a, b, d) { var e = P.Q(x, y, a, b, d); return e[0].toFixed(1) + ',' + e[1].toFixed(1); }, U = u + 17;
      s += P.box(x, y, u, U, -14, 14, 40, z, c);
      s += '<path d="M' + pt(u + 3, -12, z) + ' L' + pt(U - 3, -12, z) + ' L' + pt(U - 3, 14, z) + ' L' + pt(u + 3, 14, z) + ' Z" fill="#FAF6EC"/>';   // the pages, seen from above
      s += '<path d="M' + pt(u + 2, -14, z - 7) + ' L' + pt(U - 2, -14, z - 7) + ' M' + pt(u + 2, -14, z - 10) + ' L' + pt(U - 2, -14, z - 10) + '" stroke="#FAF6EC" stroke-width="1.1" stroke-opacity=".8"/>';   // two lines on the spine
    });
    return s;
  };
  // the same books, one flat on the other, the largest at the bottom; o.order: [[height, colour], ...]
  K.BookStack = function (x, y, o) {
    var s = P.shadow(x, y, -16, 16, -10, 10), H = 4.4;
    (o && o.order || []).forEach(function (q, i) { var a = q[0] * .27, z = i * H, c = C[q[1]], b = 8 + q[0] * .03; s += P.box(x, y, -a, a, -b, b, z, z + H - .3, { t: c.t, l: c.l, r: '#F4EEE1' }, { R: 1 }); });
    return s;
  };
  // a row of items with their index above: items [[text, on, wait, now, fill]]
  h.items = function (x, y, w, H, items, idx, o) { return items.map(function (t, i) { var X = x + i * (w + 14); return (idx ? h.txt(X + w / 2, y - 16, String(idx[i]), { on: o.ion || 0, wait: o.iw || 0 }, { a: 'middle', c: 'k' }) : '') + part(h.hl(X, y, w, H, 12) + '<rect class="sheet" x="' + X + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="9"/>' + text(X + w / 2, y + H / 2 + 8, t, { a: 'middle', s: h.bold }), KP({ on: o.on || 0, wait: o.wait ? h.L(o.on || 0, o.wait, i * (o.dt || 90)) : 0, now: o.now ? o.now(i) : [] })); }).join(''); };
  // a coloured band under or behind a piece of code
  h.band = function (x, y, w, H, c, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (H + 10) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="9" fill="' + c + '"/>', KP(o)); };
})();

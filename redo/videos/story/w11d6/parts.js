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
/* w11d6: the photo of the bill, the sound wave, the rows of digits */
(function () {
  var k = KIT, h = k.h, part = k.part, text = k.text, NAVY = k.NAVY, KP = h.KP;
  // a photo of the bill on a desk, w x H; with text only when it is wide enough. n: [columns, rows] of the grid; gap: the grid shows as paper sheets
  h.photoS = function (x, y, w, H, f) {
    f = f || {}; var m = Math.min(w, H) * .09, X = x + m, Y = y + m, W = w - 2 * m, HH = H - 2 * m, s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="' + Math.min(8, w * .06) + '" fill="#D8C9B4" stroke="#B9A88F" stroke-width="1.4"/><rect x="' + X + '" y="' + Y + '" width="' + W + '" height="' + HH + '" rx="' + Math.min(4, w * .03) + '" fill="#fff" stroke="#C9CDD6" stroke-width="1"/>', i;
    var bar = function (a, b, c, d, col) { return '<rect x="' + (X + W * a) + '" y="' + (Y + HH * b) + '" width="' + W * c + '" height="' + HH * d + '" rx="2" fill="' + col + '"/>'; };
    if (w >= 300 && !f.plain) { s += bar(.07, .09, .5, .09, '#5B7195') + bar(.07, .3, .62, .045, '#C6CEDC') + bar(.07, .42, .5, .045, '#C6CEDC') + text(X + W * .07, Y + HH * .72, 'Amount due') + text(X + W * .93, Y + HH * .72, '$84.20', { a: 'end', s: 'font-weight:700' }) + bar(.07, .84, .4, .045, '#C6CEDC'); }
    else if (f.gap) s += bar(.08, .1, .55, .07, '#5B7195') + bar(.08, .34, .7, .06, '#C6CEDC') + bar(.08, .56, .3, .06, '#C6CEDC') + bar(.52, .66, .4, .08, NAVY);
    else s += bar(.08, .1, .55, .12, '#5B7195') + bar(.08, .34, .7, .07, '#C6CEDC') + bar(.08, .5, .55, .07, '#C6CEDC') + bar(.52, .7, .4, .13, NAVY);
    if (f.n) { var c = f.gap ? '#FBFAF7' : '#6E86AB', q = f.gap ? 7 : 1.6; for (i = 1; i < f.n[0]; i++) s += '<path d="M' + (x + w * i / f.n[0]) + ',' + y + ' v' + H + '" stroke="' + c + '" stroke-width="' + q + '"/>'; for (i = 1; i < f.n[1]; i++) s += '<path d="M' + x + ',' + (y + H * i / f.n[1]) + ' h' + w + '" stroke="' + c + '" stroke-width="' + q + '"/>'; }
    return s;
  };
  h.photo = function (x, y, w, H, o, f) { return part(h.hl(x, y, w, H, 12) + h.photoS(x, y, w, H, f), KP(o)); };
  // only the lines of the grid
  h.grid = function (x, y, w, H, c, r, o) { var d = '', i; for (i = 0; i <= c; i++) d += 'M' + (x + w * i / c) + ',' + y + ' v' + H + ' '; for (i = 0; i <= r; i++) d += 'M' + x + ',' + (y + H * i / r) + ' h' + w + ' '; return part('<path d="' + d + '" fill="none" stroke="#3A4F7E" stroke-width="1.6"/>', KP(o)); };
  // a sound wave: bars around the line y
  h.wave = function (x, y, n, o, c, z) { var s = '', i, H; z = z || 1; for (i = 0; i < n; i++) { H = (10 + 34 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .53 + .4))) * z; s += '<rect x="' + (x + i * 11 * z) + '" y="' + (y - H / 2) + '" width="' + 5.5 * z + '" height="' + H + '" rx="' + 2.6 * z + '" fill="' + (c || '#6E86AB') + '"/>'; } return part('<rect class="hl" x="' + (x - 12) + '" y="' + (y - 34 * z) + '" width="' + (n * 11 * z + 18) + '" height="' + 68 * z + '" rx="12"/>' + s, KP(o)); };
  // one digit in a box
  h.digit = function (x, y, t, o, w, c) { w = w || 46; return part(h.hl(x, y, w, 56, 10) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="56" rx="8" fill="' + (c || '#fff') + '" stroke="#B9C1D0" stroke-width="1.6"/>' + text(x + w / 2, y + 36, t, { a: 'middle', s: h.bold }), KP(o)); };
  h.cells = function (x, y, cols, n, kind, o, z, dt) { var s = '', i; z = z || 40; for (i = 0; i < n; i++) s += part(k.cell(x + z / 2 + (i % cols) * (z + 8), y + z / 2 + Math.floor(i / cols) * (z + 8), 'off', z), KP({ on: 0 })) + part(k.cell(x + z / 2 + (i % cols) * (z + 8), y + z / 2 + Math.floor(i / cols) * (z + 8), kind(i), z), KP(Object.assign({}, o, { wait: h.L(o.on, o.wait, i * (dt || 90)) }))); return s; };
})();

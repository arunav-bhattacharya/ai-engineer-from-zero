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
/* w10d14: the customer, the person at the door, a large visitor book with numbered pages */
(function () {
  var k = KIT, h = k.h, part = k.part, text = k.text, P = PRO, K = P.K, KP = h.KP;
  h.CUST = { top: '#A9744F', topD: '#8C5D3D', hair: '#D0B17A', cut: 'crop', wears: 'shirt', pose: 'phone' };
  // an open book that lies on a table; o.l, o.r: the page numbers; o.gone: the torn edge of a page in the middle
  K.VisitorBook = function (x, y, o) {
    o = o || {}; var W = { t: '#E3D2B8', l: '#CDB592', r: '#BC9F78' }, s = P.shadow(x, y + 10, -92, 92, -62, 62) + P.box(x, y, -92, 92, -62, 62, -10, 0, W) + P.box(x, y, -70, 70, -46, 46, 0, 3, { t: '#5B7195', l: '#465A7C', r: '#3A4B69' }) + P.box(x, y, -66, -1, -42, 42, 3, 9, { t: '#FFFFFF', l: '#E6E1D6', r: '#D8D1C3' }) + P.box(x, y, 1, 66, -42, 42, 3, 9, { t: '#FCFAF5', l: '#E6E1D6', r: '#D8D1C3' });
    var c = P.Q(x, y, 0, 0, 9), M = '<g transform="matrix(1 .5 -1 .5 ' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + ')">', i, l = '', w = '';
    for (i = 0; i < 6; i++) { l += 'M-60,' + (-26 + i * 9.4) + ' H-7 M7,' + (-26 + i * 9.4) + ' H60 '; w += 'M-58,' + (-28.6 + i * 9.4) + ' h' + (14 + (i * 7) % 11) + ' M-34,' + (-28.6 + i * 9.4) + ' h' + (18 - (i * 5) % 9) + ' M9,' + (-28.6 + i * 9.4) + ' h' + (12 + (i * 5) % 12) + ' M33,' + (-28.6 + i * 9.4) + ' h' + (20 - (i * 7) % 10) + ' '; }
    s += M + '<path d="' + l + '" stroke="#C9D3E6" stroke-width=".8"/><path d="' + w + '" stroke="#6E86AB" stroke-width="2" stroke-linecap="round"/>' + '<text x="-34" y="39" text-anchor="middle" style="font:700 14px Nunito,sans-serif;fill:#22345C">' + (o.l || 42) + '</text><text x="34" y="39" text-anchor="middle" style="font:700 14px Nunito,sans-serif;fill:#22345C">' + (o.r || 43) + '</text>' + (o.gone ? '<path d="M-1,-42 L4,-38 L1.5,-31 L6,-25 L2,-18 L5.5,-10 L1.5,-3 L6,5 L2.5,12 L5.5,20 L2,27 L5,35 L1,42 L-1,42 Z" fill="#F4E2DD" stroke="#C07F6E" stroke-width="1.2"/>' : '<path d="M0,-42 V42" stroke="#C9C0B0" stroke-width="1"/>') + '</g>';
    return s;
  };
  // the hall of an office with the person at the door and a visitor
  h.hall = function (g, oG, oV) {
    var a = h.at(g, 14, 40), b = h.at(g, -30, -30), VIS = k.solid(k.draw('Figure', b[0], b[1], g.f * 1.05, Object.assign({}, k.CAST.Tom, { pose: 'carry' })), oV, k.halo(b[0], b[1], 32 * g.f, 15 * g.f));
    // the visitor (id vis) walks to the green door behind the person, and it is open then: oV.open = the time of the open door
    return part(P.draw('FlatHall', g.x, g.y, g.f, {}), KP({ on: 0 })) + part('<g transform="translate(' + g.x + ' ' + g.y + ') scale(' + g.f + ')"><g transform="' + P.onU(0, 0, 66, 100) + '">' + P.r(-46, 28, 36, 72, '#3F6266', { s: 1, w: .8 }) + P.r(-46, 28, 7, 72, '#74A8AA', { s: 1, w: .8 }) + '</g></g>', KP(oV.open)) + '<g id="vis">' + VIS + '</g>' + k.solid(k.draw('Inspector', a[0], a[1], g.f * 1.05, { flip: 1 }), oG, k.halo(a[0], a[1], 32 * g.f, 15 * g.f));
  };
})();

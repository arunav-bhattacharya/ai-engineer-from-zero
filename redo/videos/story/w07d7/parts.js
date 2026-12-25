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
/* New objects (PRO.K): ChargerPlug (a charger with two flat pins and its cable), TravelPlug {c} (a travel plug: slots in front, round pins behind), PlugWall {kind} (a piece of a wall with a socket; kind: 'round' or 'slant') */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, box = P.box, onU = P.onU, r = P.r, shadow = P.shadow, part = k.part, draw = k.draw, KP = h.KP;
  var W = { t: '#FFFFFF', l: '#EDF0F5', r: '#D3DAE6' }, ST = { t: '#D5DAE4', l: '#A9B2C4', r: '#8792A8' };
  K.ChargerPlug = function (x, y) {
    return shadow(x, y, -13, 13, -16, 12) + box(x, y, -7, -4, 10, 21, 9, 16, ST, { w: .6 }) + '<path d="M' + (x - 13) + ',' + (y - 1) + ' c-14,8 -22,10 -30,4 c-7,-6 -16,-2 -24,4" fill="none" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' + box(x, y, -12, 12, -13, 11, 1, 24, W) + box(x, y, 4, 7, 11, 21, 9, 16, ST, { w: .6 });
  };
  K.TravelPlug = function (x, y, o) {
    var c = P.T[(o || {}).c || 'teal'], C = { t: c.t, l: c.m, r: c.d };
    return shadow(x, y, -12, 12, -12, 10) + box(x, y, -6, -3, 8, 17, 11, 14, ST, { w: .6 }) + box(x, y, -11, 11, -10, 9, 1, 23, C) + '<g transform="' + onU(x, y, -10, 23) + '">' + r(-7, 7, 3, 8, '#2B3650', { rx: .6 }) + r(4, 7, 3, 8, '#2B3650', { rx: .6 }) + '</g>' + box(x, y, 3, 6, 9, 17, 11, 14, ST, { w: .6 });
  };
  K.PlugWall = function (x, y, o) {
    var slant = (o || {}).kind === 'slant', c = slant ? P.T.plum : P.T.olive, g = r(-15, 17, 30, 30, '#fff', { s: 1, rx: 3 });
    g += slant ? '<path d="M-7,27 l4,9 M7,27 l-4,9" stroke="#2B3650" stroke-width="2.8" stroke-linecap="round"/>' : '<circle cx="0" cy="32" r="10.6" fill="#EDF0F5" stroke="#C3CAD8" stroke-width="1"/><circle cx="-4.6" cy="32" r="2.2" fill="#2B3650"/><circle cx="4.6" cy="32" r="2.2" fill="#2B3650"/>';
    return shadow(x, y, -34, 34, 0, 8) + box(x, y, -32, 32, 0, 6, 0, 62, { t: c.t, l: '#F1F2EC', r: c.d }) + '<g transform="' + onU(x, y, 0, 62) + '">' + r(-32, 56, 64, 6, '#fff', { s: 1 }) + g + '</g>';
  };
  h.obj = function (name, x, y, z, o, f, rx) { return part(k.halo(x, y + 4 * z, (rx || 30) * z, (rx || 30) * z * .5) + draw(name, x, y, z, f || {}), KP(o)); };
})();
// no empty places: each object comes in at its word. Only a large sheet or window with its title is there from the start and fills up (o.late: 1 = not)
(function () {
  var h = KIT.h; h.slot = function () { return ''; };
})();

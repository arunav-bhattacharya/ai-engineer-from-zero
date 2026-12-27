/* The helpers of this video: flat cards, windows, tables, code, arrows, and people and places in 3D. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var t = {
    B: B, KP: KP, RED: RED, at: at, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // times. O: from sentence b at word w, no highlight. N: the same with the highlight at that word. more: other highlights, off: the end
    O: function (b, w, off) { return { on: b, wait: w || 0, off: off }; },
    N: function (b, w, more, off) { return { on: b, wait: w || 0, off: off, now: [typeof w === 'string' ? b + w.replace(/[+-]\d+$/, '') : b].concat(more || []) }; },
    // from the start of the step, with highlights
    A: function (now, off) { return { on: 0, now: now || [], off: off }; },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    b: function (x, y, s, o, a) { return part(text(x, y, s, { s: bold, a: a }), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); }, ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // a straight arrow from (x1, y) to the tip x2, or from (x, y1) down or up to y2
    h: function (x1, x2, y, o, c, f) { var r = x2 > x1; return t.ar('M' + x1 + ',' + y + ' H' + (x2 + (r ? -12 : 12)), [x2, y], o, c, Object.assign({ a: r ? 0 : 180 }, f)); },
    v: function (x, y1, y2, o, c, f) { var r = y2 > y1; return t.ar('M' + x + ',' + y1 + ' V' + (y2 + (r ? -12 : 12)), [x, y2], o, c, Object.assign({ a: r ? 90 : -90 }, f)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(hl(m.x, y, m.w, m.h, 18) + m.s, KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(hl(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(hl(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    row: function (x, y, w, a, b, o, f, tall) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 9 - (tall || 44) / 2) + '" width="' + (w - 24) + '" height="' + (tall || 44) + '" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a card with a coloured left edge; the first row is bold
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a small box with a sign: code, data, chat, serve, model
    box: function (x, y, w, s, icon, o) { return part(hl(x, y, w, 60) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="60" rx="12"/>' + k.icon(icon, x + 32, y + 30, 1.1) + text(x + 60, y + 38, s, B), KP(o)); },
    // code: lines [html, on, wait, now]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return t.paper(x, y, w, 78 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] === undefined ? o.on : l[1], wait: l[2] || (l[1] === undefined ? o.wait : 0), now: l[3] || [], off: o.off }); }).join(''); },
    net: function (x, y, z, id, o, tag) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (tag ? label(x, y + 72 * z + 30, tag) : ''), o); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    badge: function (x, y, ok, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="1.8"/>' + (ok ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'), KP(o)); },
    bar: function (x, y, w, h, c, o, s, f) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(7, w / 2) + '" fill="' + (c || '#8DA3C4') + '"/>' + (s ? text(x + 16, y + h / 2 + 8, s, { s: bold + ';fill:' + (f || '#fff') }) : ''), KP(o)); },
    line: function (d, o, c, dash, w) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#C3CAD8') + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>', KP(o)); },
    // a phone from the front
    phone: function (x, y, w, h, o) { return part(hl(x, y, w, h, 26) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" style="stroke:#3A4F7E;stroke-width:2.4"/><path d="M' + (x + w / 2 - 26) + ',' + (y + 15) + ' h52" stroke="#B9C1D0" stroke-width="5" stroke-linecap="round"/>', KP(o)); },
    // 3D: g = { x, y, f }, the place of a room; u right and down, v right and up, z up
    room: function (name, g, U, V, o, f) { return part(k.under(g.x, g.y, U, V, g.f) + draw(name, g.x, g.y, g.f, f || {}), KP(o)); },
    thing: function (name, g, u, v, o, f, rx, z) { var p = at(g, u, v, z); return k.solid(draw(name, p[0], p[1], g.f, f || {}), o, rx ? halo(p[0], p[1], rx * g.f, rx * .45 * g.f) : ''); },
    who: function (who, g, u, v, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); }
  };
  // ---- a glass of water and a box of pills in the style of pro.js
  P.K.WaterGlass = function (x, y) {
    return P.shadow(x, y, -9, 9, -9, 9) + '<g transform="translate(' + x + ' ' + y + ')"><path d="M-11,-34 L-8.4,-1 a8.4,4.2 0 0 0 16.8,0 L11,-34 Z" fill="#F4F8FC" stroke="#8793AC" stroke-width=".8"/><path d="M-10.3,-25 L-8,-1.4 a8,3.8 0 0 0 16,0 L10.3,-25 Z" fill="#A9C6DE"/><path d="M3,-20.5 L2.6,2.3 a8,3.8 0 0 0 5.4,-3.7 L10.3,-25 Z" fill="#8DB1CF"/><ellipse cx="0" cy="-25" rx="10.3" ry="4.6" fill="#C9DDEC"/><ellipse cx="0" cy="-34" rx="11" ry="5" fill="#fff" fill-opacity=".45" stroke="#8793AC" stroke-width=".9"/><path d="M-7.6,-28 L-6,-6" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/></g>';
  };
  P.K.PillBox = function (x, y) {
    var s = P.shadow(x, y, -20, 20, -9, 9) + P.box(x, y, -20, 20, -9, 9, 0, 21, { t: '#fff', l: '#F1E4DF', r: '#DDBFB4' }, { R: 2 });
    return s + '<g transform="' + P.onU(x, y, 9, 21) + '"></g><g transform="' + P.onU(x, y, -9, 21) + '"><rect x="-20" y="2.4" width="40" height="4.4" fill="#C07F6E"/><path d="M-13,10.4 v6.4 M-16.2,13.6 h6.4" stroke="#C07F6E" stroke-width="2.4" stroke-linecap="round"/><path d="M-4,11.6 h18 M-4,15.6 h12" stroke="#C9A79C" stroke-width="1.7" stroke-linecap="round"/></g>';
  };
  // a small table for the pill box, 28 high
  P.K.PillTable = function (x, y) { var a = 24, b = 14, s = P.shadow(x, y, -a, a, -b, b), L = { t: '#fff', l: '#E3E8EF', r: '#C6CEDB' }; [[-a + 2, b - 4], [a - 4.6, b - 4], [-a + 2, -b + 1.6], [a - 4.6, -b + 1.6]].forEach(function (q) { s += P.box(x, y, q[0], q[0] + 2.6, q[1], q[1] + 2.6, 0, 25, L); }); return s + P.box(x, y, -a, a, -b, b, 25, 28, { t: '#F4F7FB', l: '#D5DDE8', r: '#B7C2D2' }, { R: 2 }); };
  k.z = t;
})();

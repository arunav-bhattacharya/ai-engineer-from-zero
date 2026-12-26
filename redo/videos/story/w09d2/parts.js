/* The helpers of this video: flat cards, sheets, code lines, arrows and the town hall.
   New object (PRO.K): TownHall, a room with a board of services (o.rows), a door to the offices and a window. The counter and its clerk stand in it (CityCounter, Figure) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };

  // ---- the hall of a town hall: a board with the services at the back wall, a door to the offices, a window
  P.K.TownHall = function (x, y, o) {
    o = o || {}; var r = P.r, n = P.n, U = 124, V = 72, H = 106, rows = o.rows || ['Passport', 'Address', 'Permit'], fs = o.fs || 15.5, b, w = P.door ? P.door(-34, 30, 62, H, '#F6F1E8', { k: 2.4 }) + P.door(-31, 33, 28, H, '#7C93B4', { k: 1.8 }) + P.door(-3, 33, 28, H, '#7C93B4', { k: 1.8 }) + r(-27, 40, 20, 40, '#D3E2F2', { rx: 1 }) + r(1, 40, 20, 40, '#D3E2F2', { rx: 1 }) + '<text x="-3" y="24" text-anchor="middle" class="sign" style="font-size:14px;font-weight:700;fill:#2C4273">Entrance</text>' : '';
    b = r(-112, 10, 104, 78, '#46536E', { rx: 3 }) + r(-109, 13, 98, 72, '#fff', { rx: 2 });
    rows.forEach(function (s, i) { var Y = 13 + i * 24; b += (i ? '<path d="M-109,' + Y + ' h98" stroke="#DDE2EB" stroke-width="1"/>' : '') + '<text x="-103" y="' + n(Y + 13.6) + '" class="sign" style="font-size:' + fs + 'px;font-weight:700;fill:#2C4273">' + s + '</text>' + (fs > 17 ? '' : r(-103, Y + 18.6, 62 + (i % 2) * 14, 2.2, '#B9C6DC', { rx: 1.1 })); });
    if (P.door) b += P.door(74, 30, 36, H, '#F6F1E8', { k: 2.4 }) + P.door(77, 33, 30, H, '#8A6A4F', { k: 1.8 }) + r(82, 40, 20, 22, '#BFD0E4', { rx: 1 }) + '<circle cx="101.6" cy="76" r="1.7" fill="#E3C88F"/>';
    return P.room(x, y, U, V, H, P.T[o.tone || 'blue'], b, w, [-96, 40, -50, 0]);
  };
  var tok = function (l) { return l.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/("[^"]*")/g, '<tspan fill="#067D17">$1</tspan>'); };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, tok: tok,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    ROOM: { x: 372, y: 396, f: 1.5 },
    DOC1: { coat: 1, steth: 1, hair: '#6B4A35', skin: '#E2B08C', skinD: '#C9966F', pants: '#46536E', pantsD: '#36425C' }, DOC2: { coat: 1, steth: 1, long: 1, hair: '#2F2624', pants: '#46536E', pantsD: '#36425C' },
    // a person or a thing on the floor of the room g
    fig: function (g, u, v, o, f, id) { var q = at(g, u, v); return (f && f.back ? part : k.solid)((id ? '<g id="' + id + '">' : '') + (f && f.back ? halo(q[0], q[1], 30 * g.f, 14 * g.f) : '') + draw('Figure', q[0], q[1], g.f, f) + (id ? '</g>' : ''), KP(o), halo(q[0], q[1], 30 * g.f, 14 * g.f)); },
    thing: function (name, g, u, v, o, f, z) { var q = at(g, u, v, z); return part(draw(name, q[0], q[1], g.f * ((f && f.k) || 1), f || {}), KP(o)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    say: function (x, y, s, o, a) { return part(text(x, y, s, { a: a, s: bold }), KP(o)); },
    plain: function (x, y, s, o, a) { return part(text(x, y, s, { a: a }), KP(o)); },
    tag: function (cx, cy, s, o, l) { return part(label(cx, cy, s, (l || {}).to, l), o); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    // an empty place for a thing that comes later
    ghost: function () { return ''; },
    // a coloured block with a text; c: [fill, line]
    block: function (x, y, w, h, s, c, o, dash) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>' + (s ? text(x + w / 2, y + h / 2 + 8, s, { a: 'middle' }) : ''), KP(o)); },
    USER: ['#DCE5F4', '#8DA3C4'], BOT: ['#E6EFE6', '#7FA287'], RULE: ['#E9E1EF', '#84749B'], DATA: ['#F6E9E4', '#C07F6E'], EMPTY: ['#FBFAF7', '#B9C1D0'],
    // code: lines of [text, on, wait, now]
    code: function (x, y, w, title, lines, o, H) { H = H || 42; return t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, tok(l[0])), { cls: 'code', on: l[1], wait: l[2] || 0, now: l[3] || [] }); }).join(''); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'); },
    mark: function (x, y, c, o) { return part(t.badge(x, y, c), KP(o)); },
    // an arrow that draws itself. a: the angle of the head
    go: function (d, tip, o, c, a, dash) { return part(arrow(d, tip, c || NAVY, { a: a || 0, dash: dash }), Object.assign({}, o, { cls: dash ? 'keep' : 'draw keep' })); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>', KP(o)) + (n ? part(label(x, y + 74 * z + 26, n), { on: o.on, off: o.off, wait: o.wait, now: o.now }) : ''); },
    HALL: { x: 384, y: 408, f: 1.42 },
    CLERK: { top: '#84749B', topD: '#6C5E82', hair: '#2F2624', cut: 'bob', glasses: 1, flip: 1, pose: 'type' }, GUARD: { top: '#46536E', topD: '#36425C', pants: '#36425C', pantsD: '#2B3650', hair: '#8C9099', wears: 'shirt' },
    // the hall with the clerk behind the counter
    hall: function (g, o, no) { no = no || {}; return part(k.under(g.x, g.y, 124, 72, g.f) + draw('TownHall', g.x, g.y, g.f, no.f || {}), KP(o)) + t.fig(g, 44, 30, { on: o.on, wait: o.wait, now: no.clerk || [] }, t.CLERK) + k.solid(draw('CityCounter', at(g, 44, 4)[0], at(g, 44, 4)[1], g.f, { stamp: 0 }), KP({ on: o.on, wait: o.wait, now: no.counter || [] })); },
    // a badge with a name, large, beside the hall: the photo is a head with hair
    pass: function (x, y, w, name, sub, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="104" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="92" rx="10"/><rect x="' + (x + 14) + '" y="' + (y + 14) + '" width="54" height="64" rx="6" fill="#DCE5F4"/><circle cx="' + (x + 41) + '" cy="' + (y + 38) + '" r="11" fill="' + (c || '#8DA3C4') + '"/><path d="M' + (x + 21) + ',' + (y + 78) + ' q0,-22 20,-22 q20,0 20,22 Z" fill="' + (c || '#8DA3C4') + '"/>' + text(x + 86, y + 41, name, B) + text(x + 86, y + 73, sub), KP(o)); },
    ring: function (g, u0, u1, z0, z1, v, o) { var p = [[u0, z0], [u1, z0], [u1, z1], [u0, z1]].map(function (q) { return at(g, q[0], v, q[1]).map(Math.round).join(','); }); return part('<path d="M' + p.join(' L') + ' Z" fill="none" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/>', KP(o)); }
  };
  k.w6 = t;
})();

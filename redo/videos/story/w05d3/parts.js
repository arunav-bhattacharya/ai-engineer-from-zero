/* The helpers of this video: flat cards, sheets, code lines, arrows on a circle, and the library.
   New object (PRO.K): BookRoom, a room of a library with three high shelves and a number on each. o.no: the numbers, o.top: the topics (pipe, cook, garden), o.tone, o.fs: the size of the numbers */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };

  // ---- a room of a library: three shelves against the back wall, a number on each one, a window
  P.K.BookRoom = function (x, y, o) {
    o = o || {}; var U = 104, V = 66, H = 98, box = P.box, r = P.r, onU = P.onU, n = P.n, C = { pipe: ['#8DA3C4', '#6E86AB', '#B4C3DB', '#5E7698'], cook: ['#C07F6E', '#D9A598', '#A06353', '#E3C9C0'], garden: ['#93AB90', '#748D72', '#B9CBB3', '#8E9F66'] }, no = o.no || ['10', '20', '40'], top = o.top || ['garden', 'pipe', 'cook'], WOOD = { t: '#E9DDCD', l: '#DCCBB5', r: '#BDA88C' }, s, w, i, j, b, g, c, h, bw;
    w = P.view ? P.view(-40, 16, 74, 44, 3) : '';
    s = P.room(x, y, U, V, H, P.T[o.tone || 'olive'], '', w, [-70, 60, -44, 14]);
    for (i = 0; i < 3; i++) {
      var u0 = -90 + i * 60, u1 = u0 + 56; c = C[top[i]];
      s += box(x, y, u0, u1, 48, 63, 0, 80, WOOD, { R: 2, f: .8 }); g = r(u0 + 3, 19, 50, 57, '#8A745A', { rx: 1 });
      for (j = 0; j < 3; j++) { var yb = 37 + j * 19.4, X = u0 + 4.4; b = 0; while (X < u1 - 8) { h = 12.6 + ((b * 7 + j * 5 + i * 3) % 4); bw = 4 + ((b * 5 + j) % 3) * .9; g += r(X, yb - h, bw, h, c[(b * 3 + j + i) % 4], { rx: .7 }) + r(X + bw * .28, yb - h + 3, bw * .44, 1.4, '#fff', { rx: .4 }); X += bw + .5; b++; } g += r(u0 + 3, yb, 50, 1.8, '#E9DDCD'); }
      g += r(u0 + 14, 2.4, 28, 14.4, '#fff', { rx: 2.4 }) + '<text x="' + n(u0 + 28) + '" y="' + n(9.8 + (o.fs || 13) * .34) + '" text-anchor="middle" class="sign" style="font-size:' + (o.fs || 13) + 'px;font-weight:700;fill:#2C4273">' + no[i] + '</text>';
      s += '<g transform="' + onU(x, y, 48, 80) + '">' + g + '</g>';
    }
    return s;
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
    // a person at a desk
    person: function (x, y, f, who, o) { var a = at({ x: x, y: y, f: f }, 6, 21); return part(draw('Figure', a[0], a[1] + 9 * f, f, Object.assign({ sit: 1, pose: 'type', flip: 1 }, who)), KP(o)) + k.solid(draw('Desk', x, y, f), KP({ on: o.on, off: o.off, wait: o.wait })); },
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
    // a plain circle for arrows, and one arrow in it. deg: 0 = right, 90 = up; len: 1 = on the circle
    plot: function (cx, cy, R, o) { return part('<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#F6F8FC" stroke="#B9C1D0" stroke-width="1.6"/><path d="M' + (cx - R) + ',' + cy + ' H' + (cx + R) + ' M' + cx + ',' + (cy - R) + ' V' + (cy + R) + '" stroke="#DDE2EB" stroke-width="1.4"/><circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#8793AC"/>', KP(o)); },
    tip: function (cx, cy, R, deg, len) { var a = deg * Math.PI / 180, l = len || 1; return [cx + R * l * Math.cos(a), cy - R * l * Math.sin(a)]; },
    vec: function (cx, cy, R, deg, len, c, o) { var e = t.tip(cx, cy, R, deg, len), b = t.tip(cx, cy, R, deg, (len || 1) - 12 / R); return part(arrow('M' + cx + ',' + cy + ' L' + b[0].toFixed(1) + ',' + b[1].toFixed(1), e, c, { a: -deg, w: 3.4, k: 1.15 }), Object.assign({}, o, { cls: 'draw keep' })); },
    TOWN: { no: ['10', '20', '40'], top: ['garden', 'pipe', 'cook'] }, CITY: { no: ['10', '20', '40'], top: ['cook', 'garden', 'pipe'], tone: 'blue' },
    room: function (g, o, f, now) { return part(k.under(g.x, g.y, 104, 66, g.f) + draw('BookRoom', g.x, g.y, g.f, f), KP(Object.assign({}, o, { now: now || [] }))); },
    // a navy frame around the shelf i of a room
    ring: function (g, i, o) { var u0 = -90 + i * 60, u1 = u0 + 56, v = 48, p = [[u0, 0], [u1, 0], [u1, 80], [u0, 80]].map(function (q) { return at(g, q[0], v, q[1]).map(Math.round).join(','); }); return part('<path d="M' + p.join(' L') + ' Z" fill="none" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/>', KP(o)); },
    shelf: function (g, i, z) { return at(g, -62 + i * 60, 48, z || 0); }
  };
  k.w6 = t;
})();

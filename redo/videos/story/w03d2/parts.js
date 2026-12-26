/* The helpers of this video: flat cards, sheets, code lines, squares, and the clinic with the desk of the doctor on duty. Objects: objects-clinic.js, objects-law.js, objects-school.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var tok = function (l) { return l.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/("[^"]*")/g, '<tspan fill="#067D17">$1</tspan>'); };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, tok: tok,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    ROOM: { x: 394, y: 400, f: 1.62 },
    DOC1: { who: 'work', nr: 3, coat: 1, steth: 1, hair: '#6B4A35', skin: '#E2B08C', skinD: '#C9966F', pants: '#46536E', pantsD: '#36425C' }, DOC2: { who: 'cu13', coat: 1, steth: 1, long: 1, hair: '#2F2624', pants: '#46536E', pantsD: '#36425C' },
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
    // the clinic with its desk; who sits behind it: DOC1, DOC2 or nobody
    desk: function (g, who, o) { var a = at(g, -30, 21), d = at(g, -36, 4); return who ? part(halo(a[0], a[1] - 14, 34 * g.f, 30 * g.f) + draw('Figure', a[0], a[1] + 16 * g.f, g.f, Object.assign({ sit: 1, pose: 'type', flip: 1 }, who)), KP(o)) : k.solid(draw('LawyerDesk', d[0], d[1], g.f), KP(o)); },
    // the second doctor sits: the back of a chair, and the person lower behind the desk
    sits: function (g, who, o) { var a = at(g, -30, 21), f = g.f, w = 14 * f, y = a[1] - 4 * f; return part(halo(a[0], a[1] - 22 * f, 25 * f, 26 * f) + '<path d="M' + (a[0] - w) + ',' + y + ' v' + -26 * f + ' q0,' + -11 * f + ' ' + 11 * f + ',' + -11 * f + ' h' + 6 * f + ' q' + 11 * f + ',0 ' + 11 * f + ',' + 11 * f + ' v' + 26 * f + ' Z" fill="#5A6884" stroke="#36425C" stroke-width="1.4" stroke-linejoin="round"/>' + draw('Figure', a[0], a[1] + 27 * f, f, Object.assign({ sit: 1, pose: 'type', flip: 1 }, who)), KP(o)); },
    // one sheet with a few lines on the desk: the note of the first doctor
    sheet: function (g, id, o) { var q = function (u, v) { return at(g, u - 14, v + 3, 28).map(function (n) { return n.toFixed(1); }).join(','); }, l = function (u, a, b) { return 'M' + q(u, a) + ' L' + q(u, b) + ' '; }; return part('<g id="' + id + '"><path d="M' + q(-9, -7) + ' L' + q(9, -7) + ' L' + q(9, 7) + ' L' + q(-9, 7) + ' Z" fill="#fff" stroke="#46536E" stroke-width="1.4" stroke-linejoin="round"/><path d="' + l(-5, -4.5, 4.5) + l(-1, -4.5, 4.5) + l(3, -4.5, 1) + '" stroke="#5E86B0" stroke-width="2" stroke-linecap="round" fill="none"/></g>', KP(o)); },
    file: function (g, o) { var d = at(g, -46, 2, 29); return k.solid(draw('SchoolFolder', d[0], d[1], g.f * .42), KP(o), '<ellipse class="halo" cx="' + d[0] + '" cy="' + d[1] + '" rx="58" ry="34"/>'); }
  };
  k.w6 = t;
})();

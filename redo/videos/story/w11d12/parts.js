/* The helpers of this video: flat cards, sheets, code lines, arrows, speech bubbles, the sound of a voice as bars, and the kitchen of a restaurant (objects-kitchen.js, objects-cook.js). No new object. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };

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
    NORA: { top: '#6484B4', topD: '#4D6A96', hair: '#6E4A35', long: 1 }, KIT: { x: 392, y: 398, f: 1.36 },
    // a person who stands, large, with a glow. x, y: the feet
    who: function (x, y, f, look, o) { return part('<ellipse class="halo" cx="' + x + '" cy="' + (y - 40 * f) + '" rx="' + 34 * f + '" ry="' + 44 * f + '"/>' + draw('Figure', x, y, f, look), KP(o)); },
    // the kitchen: the cook at the stove, Rosa with a phone behind the table. m: { cook, rosa, note, room } = when they glow; soup: { on, wait }; note: the words on the paper
    kitchen: function (g, o, m, soup) {
      var a = at(g, 20, 30), b = at(g, -64, 12), c = at(g, -26, -30), d = at(g, -40, -28, 30), s = part(k.under(g.x, g.y, 118, 76, g.f) + draw('Kitchen', g.x, g.y, g.f), KP(Object.assign({}, o, { now: m.room || [] })));
      s += part('<ellipse class="halo" cx="' + a[0] + '" cy="' + (a[1] - 40 * g.f) + '" rx="' + 32 * g.f + '" ry="' + 44 * g.f + '"/>' + draw('Cook', a[0], a[1], g.f, { cap: 1, hair: '#2B2523', skin: '#A97C5F', skinD: '#946A50', wears: 'shirt', top: '#8793AC', topD: '#6F7C97' }), KP(Object.assign({}, o, { now: m.cook || [] })));
      s += part('<ellipse class="halo" cx="' + b[0] + '" cy="' + (b[1] - 40 * g.f) + '" rx="' + 32 * g.f + '" ry="' + 44 * g.f + '"/>' + draw('Cook', b[0], b[1], g.f, Object.assign({ pose: 'phone' }, k.CAST.Rosa)), KP(Object.assign({}, o, { now: m.rosa || [] })));
      s += k.solid(draw('KitchenTable', c[0], c[1], g.f), KP(o));
      s += part('<path d="M' + (d[0] - 17) + ',' + d[1] + ' l17,-9 l17,9 l-17,9 Z" fill="#fff" stroke="#46536E" stroke-width="1.6" stroke-linejoin="round"/><path d="M' + (d[0] - 7) + ',' + d[1] + ' l10,-5 M' + (d[0] - 1) + ',' + (d[1] + 3) + ' l10,-5" stroke="#8793AC" stroke-width="2"/>', KP(m.noteOn || o));
      if (soup) s += [[-14, -24], [-2, -36]].map(function (p, i) { var q = at(g, p[0], p[1], 30); return part('<g>' + draw('CreamSoup', q[0], q[1] - 3, g.f * 1.05) + '</g>', KP(soup)); }).join('');
      return s;
    },
    // a speech bubble. side: 'l' or 'r', the side of the small tail
    bub: function (x, y, w, rows, side, c, o) { var h = 26 + rows.length * 32, tx = side === 'l' ? x : x + w, d = side === 'l' ? -1 : 1; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="18"/><path d="M' + (tx - d * 4) + ',' + (y + h / 2 - 10) + ' l' + d * 18 + ',10 l' + -d * 18 + ',10 Z" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5" stroke-linejoin="round"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="13" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/><path d="M' + (tx - d * 1) + ',' + (y + h / 2 - 8) + ' v16" stroke="' + c[0] + '" stroke-width="3"/>' + rows.map(function (r, i) { return text(x + 20, y + 37 + i * 32, r); }).join(''), KP(o)); },
    // the sound of a voice: bars around the line y. n bars, step 9; amp(i) = half of the height
    wave: function (x, y, n, amp, c, o) { var d = '', i; for (i = 0; i < n; i++) { var a = Math.max(1.5, amp(i)); d += 'M' + (x + i * 9) + ',' + (y - a).toFixed(1) + ' V' + (y + a).toFixed(1) + ' '; } return part('<path d="' + d + '" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>', KP(o)); },
    voice: function (m, z) { return function (i) { return m * (.35 + .65 * Math.abs(Math.sin(i * 1.7 + (z || 0)) * Math.cos(i * .53 + (z || 0)))); }; },
    desk: function (x, y, f, who, o) { var g = { x: x, y: y, f: f }, a = at(g, 6, 21); return part('<ellipse class="halo" cx="' + a[0] + '" cy="' + (a[1] - 50 * f) + '" rx="' + 32 * f + '" ry="' + 36 * f + '"/>' + draw('Figure', a[0], a[1] + 9 * f, f, Object.assign({ sit: 1, pose: 'type', flip: 1 }, who)), KP(o)) + k.solid(draw('Desk', x, y, f), KP({ on: o.on, off: o.off, wait: o.wait })); },
    app: function (x, y, w, h, title, icon, o, extra) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon, '#EDF1F8') + (extra || ''), KP(o)); },
    // a badge with a name, large, beside the hall: the photo is a head with hair
    pass: function (x, y, w, name, sub, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="104" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="92" rx="10"/><rect x="' + (x + 14) + '" y="' + (y + 14) + '" width="54" height="64" rx="6" fill="#DCE5F4"/><circle cx="' + (x + 41) + '" cy="' + (y + 38) + '" r="11" fill="' + (c || '#8DA3C4') + '"/><path d="M' + (x + 21) + ',' + (y + 78) + ' q0,-22 20,-22 q20,0 20,22 Z" fill="' + (c || '#8DA3C4') + '"/>' + text(x + 86, y + 41, name, B) + text(x + 86, y + 73, sub), KP(o)); },
    ring: function (g, u0, u1, z0, z1, v, o) { var p = [[u0, z0], [u1, z0], [u1, z1], [u0, z1]].map(function (q) { return at(g, q[0], v, q[1]).map(Math.round).join(','); }); return part('<path d="M' + p.join(' L') + ' Z" fill="none" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/>', KP(o)); }
  };
  k.w6 = t;
})();

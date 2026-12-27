/* The helpers of this video: flat cards, sheets, code lines, arrows, a frame of a film and the cinema.
   New objects (PRO.K): Cinema, a room with a large screen at the left wall (o.dark: the screen is off); CineSeat, one seat without its back, and CineBack, the back of the seat (draw a sitting Figure between them) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };

  // ---- a small cinema: the screen is at the left wall, a door at the back wall
  P.K.Cinema = function (x, y, o) {
    o = o || {}; var r = P.r, U = 104, V = 92, H = 112, b = '', w, i;
    w = r(-80, 12, 160, 80, '#46536E', { rx: 3 });
    if (o.dark) w += r(-76, 16, 152, 72, '#5B6780', { rx: 2 });
    else {
      w += r(-76, 16, 152, 72, '#DCE8F2', { rx: 2 }) + '<circle cx="34" cy="38" r="9" fill="#F4E4DA"/><path d="M-76,66 L-44,40 L-22,58 L8,34 L46,62 L60,54 L76,66 V88 H-76 Z" fill="#9FB6CF"/><path d="M-76,74 Q-40,60 0,72 T76,68 V86 q0,2 -2,2 H-74 q-2,0 -2,-2 Z" fill="#93AB90"/>';
      w += '<path d="M-34,78 h30 l-5,7 h-20 Z" fill="#A8604F"/><path d="M-20,76 V52 l16,20 Z" fill="#fff"/><path d="M-22,76 V56 l-10,16 Z" fill="#E9DDCD"/>';
    }
    if (P.door) b = P.door(58, 34, 34, H, '#F6F1E8', { k: 2.4 }) + P.door(61, 37, 28, H, '#6C5E82', { k: 1.8 }) + '<circle cx="84" cy="80" r="1.7" fill="#E9DDCD"/>';
    for (i = 0; i < 3; i++) b += r(-92 + i * 46, 26, 30, 42, '#fff', { s: 1, rx: 2 }) + r(-88 + i * 46, 30, 22, 26, ['#B4C3DB', '#D9A598', '#B9CBB3'][i], { rx: 1 }) + r(-88 + i * 46, 60, 16, 2.6, '#B9C6DC', { rx: 1 });
    return P.room(x, y, U, V, H, P.T[o.tone || 'plum'], b, w, [-60, 96, -84, 84]);
  };
  // another picture on the screen of the Cinema, in the same frame. o.i: 1 the city at night, 2 the boat in a storm, 3 the end: the name of the film
  P.K.CinePic = function (x, y, o) {
    var r = P.r, s = r(-76, 16, 152, 72, ['', '#2F3F66', '#5C6C86', '#1B2438'][o.i], { rx: 2 }), i, H = [30, 44, 24, 52, 36, 48, 28, 40];
    if (o.i === 1) { s += '<circle cx="46" cy="31" r="8" fill="#F6EBC8"/>'; for (i = 0; i < 8; i++) s += r(-74 + i * 19, 84 - H[i], 16, H[i], i % 2 ? '#1D2A4A' : '#223257') + r(-70 + i * 19, 90 - H[i], 3, 4, '#F3D58C') + r(-64 + i * 19, 98 - H[i], 3, 4, '#F3D58C'); s += r(-76, 80, 152, 8, '#141C33') + '<path d="M-22,82 q1,-7 8,-7 l4,-5 h14 l6,5 q8,0 8,7 Z" fill="#C9604A"/><circle cx="-12" cy="82" r="3.4" fill="#0E1424"/><circle cx="9" cy="82" r="3.4" fill="#0E1424"/><path d="M18,78 L46,74 V84 Z" fill="#F6EBC8" fill-opacity=".6"/>'; }
    if (o.i === 2) s += '<path d="M-76,16 H76 V34 q-14,10 -28,2 q-14,10 -30,1 q-16,11 -32,1 q-16,9 -30,0 q-18,8 -32,-2 Z" fill="#36435C"/><path d="M34,34 l-12,17 h8 l-9,17 l21,-22 h-9 l9,-12 Z" fill="#F7E08A"/><path d="M-76,70 q14,-14 28,-2 q16,-16 34,0 q18,-14 34,0 q18,-14 34,-1 q12,-8 22,0 V86 q0,2 -2,2 H-74 q-2,0 -2,-2 Z" fill="#2C4A6E"/><g transform="translate(-24 66) rotate(-16)"><path d="M-16,0 h32 l-6,8 h-20 Z" fill="#C9604A"/><path d="M-1,-2 V-26 l16,22 Z" fill="#fff"/></g>';
    if (o.i === 3) s += '<text x="0" y="61" text-anchor="middle" style="font-size:27px;font-weight:700;fill:#fff">The storm</text>';
    return '<g transform="' + P.onV(x, y, -104, 112) + '">' + s + '</g>';
  };
  // a person in a seat, from the back (the seats look at the screen): the shoulders and the hair, above the back of the seat. o.hair, o.top, o.cut: curls | long | short
  P.K.CineHead = function (x, y, o) {
    var e = ' stroke="#2A2F3D" stroke-opacity=".55" stroke-width=".8" stroke-linejoin="round"', s = '<path d="M-14,10 C-14,-3 -9,-6 -3,-8 H3 C9,-6 14,-3 14,10 Z" fill="' + o.top + '"' + e + '/><path d="M-3.4,-14 h6.8 v8 q-3.400,2.500 -6.8,0 Z" fill="' + o.skin + '"/>';
    if (o.cut === 'curls') s += '<path d="M-9,-14 q-4,-3 -1.500,-7 q-1.500,-5 3,-7 q3,-5 7.500,-3 q5,-2 7.500,3 q4.500,2 3,7 q2.500,4 -1.500,7 q-3,4.500 -8,3.500 q-7,1.500 -10,-3.5 Z" fill="' + o.hair + '"' + e + '/>';
    else if (o.cut === 'long') s += '<path d="M-7.500,2 C-9.500,-8 -9,-28 0,-28 C9,-28 9.500,-8 7.500,2 Q0,5 -7.500,2 Z" fill="' + o.hair + '"' + e + '/>';
    else s += '<path d="M-7.600,-17 h-1.400 q-1.200,3 1,5 Z M7.600,-17 h1.400 q1.200,3 -1,5 Z" fill="' + o.skin + '"/><path d="M-7.600,-14 C-9,-22 -6,-28 0,-28 C6,-28 9,-22 7.600,-14 Q5,-9.500 0,-9.500 Q-5,-9.500 -7.600,-14 Z" fill="' + o.hair + '"' + e + '/>';
    return '<g transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  };
  P.K.CineSeat = function (x, y) { var c = { t: '#C07F6E', l: '#A8604F', r: '#8E4F41' }; return P.box(x, y, -13, 15, -14, 14, 0, 17, c, { R: 3, f: .8 }); };
  P.K.CineBack = function (x, y) { var c = { t: '#C98E7E', l: '#B06C5B', r: '#97574A' }; return P.box(x, y, 13, 20, -15, 15, 4, 46, c, { R: 3, f: .8 }) + P.box(x, y, -13, 13, -17, -14, 17, 25, { t: '#E9DDCD', l: '#8E4F41', r: '#7C4438' }, { R: 1.2, f: .5 }); };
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
    CINE: { x: 392, y: 404, f: 1.36 },
    // the cinema with six seats: two rows. o: when it is there; f: { dark }; z: when Zoe glows
    // The people sit and look at the screen, so the viewer sees them from the back; pics: other pictures on the screen, one after the other: [[number, times]]
    cine: function (g, o, f, z, pics) {
      var WHO = { '0,56': { top: '#7C93A3', hair: '#6B4A35', skin: '#E2B08C', cut: 'short' }, '0,6': { top: '#8E9F66', hair: '#A8794F', skin: '#EBC3A4', cut: 'short' }, '0,-44': { top: '#B0757C', hair: '#3A2A22', skin: '#C9966F', cut: 'long' }, '62,6': { top: '#7F7A4B', hair: '#2A2220', skin: '#8A583C', cut: 'curls', me: 1 }, '62,56': { top: '#5B7195', hair: '#8C9099', skin: '#E2B08C', cut: 'short' } };
      var row = function (u, vs) { return vs.map(function (v) { var q = at(g, u, v), a = at(g, u + 6, v, 47), p = WHO[u + ',' + v]; return part(draw('CineSeat', q[0], q[1], g.f), KP(o)) + (p ? part((p.me ? '<ellipse class="halo" cx="' + a[0] + '" cy="' + (a[1] - 16) + '" rx="42" ry="44"/>' : '') + draw('CineHead', a[0], a[1], g.f * 1.16, p), KP(Object.assign({}, o, { now: p.me ? z || [] : [] }))) : '') + k.solid(draw('CineBack', q[0], q[1], g.f), KP(o)); }).join(''); };
      return part(k.under(g.x, g.y, 104, 92, g.f) + draw('Cinema', g.x, g.y, g.f, f), KP(Object.assign({}, o, { now: (f || {}).now || [] }))) + (pics || []).map(function (q) { return part(draw('CinePic', g.x, g.y, g.f, { i: q[0] }), KP(q[1])); }).join('') + row(0, [56, 6, -44]) + row(62, [56, 6, -44]);
    },
    // one frame of a film: a dark strip with holes, the picture in the middle
    frame: function (x, y, w, h, o, inner) { var s = '', i, n = Math.floor((w - 16) / 26); for (i = 0; i < n; i++) s += '<rect x="' + (x + 14 + i * 26) + '" y="' + (y + 7) + '" width="13" height="9" rx="2" fill="#FBFAF7"/><rect x="' + (x + 14 + i * 26) + '" y="' + (y + h - 16) + '" width="13" height="9" rx="2" fill="#FBFAF7"/>'; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#46536E"/>' + s + '<rect x="' + (x + 8) + '" y="' + (y + 24) + '" width="' + (w - 16) + '" height="' + (h - 48) + '" rx="5" fill="#fff"/>' + (inner || ''), KP(o)); },
    desk: function (x, y, f, who, o) { var g = { x: x, y: y, f: f }, a = at(g, 6, 21); return part('<ellipse class="halo" cx="' + a[0] + '" cy="' + (a[1] - 50 * f) + '" rx="' + 32 * f + '" ry="' + 36 * f + '"/>' + draw('Figure', a[0], a[1] + 9 * f, f, Object.assign({ sit: 1, pose: 'type', flip: 1 }, who)), KP(o)) + k.solid(draw('Desk', x, y, f), KP({ on: o.on, off: o.off, wait: o.wait })); },
    app: function (x, y, w, h, title, icon, o, extra) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon, '#EDF1F8') + (extra || ''), KP(o)); },
    // a badge with a name, large, beside the hall: the photo is a head with hair
    pass: function (x, y, w, name, sub, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="104" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="92" rx="10"/><rect x="' + (x + 14) + '" y="' + (y + 14) + '" width="54" height="64" rx="6" fill="#DCE5F4"/><circle cx="' + (x + 41) + '" cy="' + (y + 38) + '" r="11" fill="' + (c || '#8DA3C4') + '"/><path d="M' + (x + 21) + ',' + (y + 78) + ' q0,-22 20,-22 q20,0 20,22 Z" fill="' + (c || '#8DA3C4') + '"/>' + text(x + 86, y + 41, name, B) + text(x + 86, y + 73, sub), KP(o)); },
    ring: function (g, u0, u1, z0, z1, v, o) { var p = [[u0, z0], [u1, z0], [u1, z1], [u0, z1]].map(function (q) { return at(g, q[0], v, q[1]).map(Math.round).join(','); }); return part('<path d="M' + p.join(' L') + ' Z" fill="none" stroke="' + NAVY + '" stroke-width="4" stroke-linejoin="round"/>', KP(o)); }
  };
  k.w6 = t;
})();

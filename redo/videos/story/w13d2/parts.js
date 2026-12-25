/* The parts of the pictures of this video. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, onU = P.onU, ln = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({}, o, { cls: 'keep ' + ((o && o.cls) || '') }); };
  var ring = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var h = {
    B: B, KP: KP, RED: '#C07F6E', TEAL: '#5E9698', OLIVE: '#8E9F66', PLUM: '#84749B', GREY: '#8793AC', ring: ring,
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    raw: function (s, o) { return part(s, KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    // a sheet with a title; the lines of its text come with it
    paper: function (x, y, w, hh, title, c, o, lines) { return part(ring(x, y, w, hh) + k.paper(x, y, w, hh, title, c) + (lines || []).map(function (t, i) { return text(x + 26, y + 96 + i * 34, t); }).join(''), KP(o)); },
    win: function (x, y, w, hh, title, icon, o, fill) { return part(ring(x, y, w, hh, 18) + k.win(x, y, w, hh, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var hh = 26 + rows.length * 34; return part(ring(x, y, w, hh, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (hh - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    // an arrow through its points; the last point is the tip
    ar: function (p, o, c, f) { var a = p[p.length - 2], z = p[p.length - 1], dx = z[0] - a[0], dy = z[1] - a[1], l = Math.hypot(dx, dy), q = p.slice(0, -1).concat([[z[0] - dx / l * 12, z[1] - dy / l * 12]]); return part(k.arrow('M' + q.map(function (e) { return n(e[0]) + ',' + n(e[1]); }).join(' L'), z, c || NAVY, Object.assign({ a: Math.atan2(dy, dx) * 57.2958 }, f)), KP(Object.assign({ cls: 'draw' }, o))); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    // a code panel; lines: [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H, c) { H = H || 40; return h.paper(x, y, w, 76 + lines.length * H, title, c || '#8793AC', o) + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] || o.on, now: l[2] || [], wait: l[3] || 0, off: o.off }); }).join(''); },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    inr: function (who, g, u, v, o, f) { var p = h.at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    put: function (name, g, u, v, z, o, f, r) { var p = h.at(g, u, v, z), e = g.f * ((f && f.k) || 1); return part((r ? halo(p[0], p[1], r * e, r * .5 * e) : '') + draw(name, p[0], p[1], e, f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, r) { return part(halo(x, y, (r || 22) * z, (r || 22) * .5 * z) + draw(name, x, y, z, f || {}), KP(o)); },
    net: function (x, y, z, id, o, t) { return k.brain(x, y, z, id, o, t); },
    bar: function (x, y, w, c) { return '<rect x="' + x + '" y="' + (y - 5) + '" width="' + w + '" height="10" rx="5" fill="' + (c || '#D3D8E3') + '"/>'; }
  };
  // runs as squares; four lines; a leading line to a thing
  h.lead = function (s, x, y, to, o) { return part(label(x, y, s, to), o); };
  // a sheet of a sitting place: a full rectangle with a highlight
  h.box = function (x, y, w, hh, o, fill, st) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>', KP(o)); };
  // text in a box, centred: a cell
  h.cell = function (x, y, w, hh, s, o, fill, st, f) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>' + [].concat(s).map(function (t, i, l) { return text(x + w / 2, y + hh / 2 + 8 + (i - (l.length - 1) / 2) * 32, t, Object.assign({ a: 'middle' }, i ? {} : f || {})); }).join(''), KP(o)); };
  h.GOOD = { s: 'font-weight:650;fill:#4C7A57' }; h.BAD = { s: 'font-weight:650;fill:#8E4636' }; h.END = { a: 'end', s: bold }; h.MID = { a: 'middle' };
  h.L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  k.h = h;
})();
/* New objects (PRO.K): SmallHall (a small concert hall: the entrance side, with a front door), StageGate (the door to the stage; open), HallStage (the low wall and the stage), Drums (a drum kit), GuitarStand (a guitar on a stand), TicketDesk (a small desk with tickets) */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, n = P.n, r = P.r, box = P.box, onV = P.onV, ln = P.stroke, OAK = P.OAK, WALL = { t: '#E4DCCF', l: '#CFC4B2', r: '#B8AC99' }, U = 110, V = 54, H = 88;
  K.SmallHall = function (x, y) {
    var w = r(-40, 22, 38, H - 22, '#8DA3C4', { s: 1 }) + r(-37, 25, 32, H - 25, '#A9BBD6') + r(-30, 31, 18, 20, '#E7EEF7', { rx: 1 }) + '<circle cx="-10" cy="58" r="1.8" fill="#46536E"/>';
    return P.room(x, y, U, V, H, P.T.plum || P.T.sage, '', w, 0, { ground: 'tile' }) + box(x, y, 28, 32, 13, V, 0, 24, WALL, { R: 1 });
  };
  K.StageGate = function (x, y, o) { o = o || {}; var s = box(x, y, 28, 32, 10, 13, 0, 44, { t: '#7E8BA6', l: '#6B7894', r: '#55617B' }, { w: .8 }); if (!o.open) s += box(x, y, 29, 31, -10, 10, 1, 34, { t: '#C98F80', l: '#C48C7D', r: '#B27766' }, { R: .8 }); return s + box(x, y, 28, 32, -13, -10, 0, 44, { t: '#7E8BA6', l: '#6B7894', r: '#55617B' }, { w: .8 }); };
  K.Drums = function (x, y) {
    var c = { t: '#F6F3EE', l: '#A9707A', r: '#7E4C57' }, g = { t: '#E3C98F', l: '#D3B777', r: '#B99C5C' }, s = P.shadow(x, y, -14, 14, -12, 12), a = Q(x, y, -8, 12, 0), b = Q(x, y, -8, 12, 34);
    s += ln('M' + n(a[0]) + ',' + n(a[1]) + ' L' + n(b[0]) + ',' + n(b[1]), '#7E8BA6', 1.6) + '<ellipse cx="' + n(b[0]) + '" cy="' + n(b[1]) + '" rx="11" ry="4.4" fill="#D8C08C" stroke="#A98F58" stroke-width=".8"/>';
    return s + P.cyl(x, y, -4, 2, 9, 0, 17, c) + P.cyl(x, y, -12, -8, 6, 6, 15, c) + P.cyl(x, y, 9, 8, 6, 7, 16, c) + P.cyl(x, y, 9, -9, 6.4, 0, 12, c);
  };
  K.GuitarStand = function (x, y) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><ellipse cx="0" cy="0" rx="11" ry="3.6" fill="#17233F" fill-opacity=".14"/>' + ln('M-8,0 L0,-12 L8,0', '#6B7890', 1.8) + '<g transform="rotate(8 0 -16)"><rect x="-1.7" y="-48" width="3.4" height="30" rx="1" fill="#8D6A4C"/><rect x="-3" y="-54" width="6" height="8" rx="1.6" fill="#6E513A"/><path d="M0,-24 C6,-24 7.4,-20 5.8,-16.6 C10,-14 10.4,-3 0,-3 C-10.4,-3 -10,-14 -5.8,-16.6 C-7.4,-20 -6,-24 0,-24 Z" fill="#C98F5E" stroke="#8D6A4C" stroke-width="1"/><circle cx="0" cy="-14.6" r="3" fill="#6E513A"/>' + ln('M0,-46 V-7', '#EFE6D6', .8) + '</g></g>'; };
  K.HallStage = function (x, y) { return box(x, y, 28, 32, -V, -13, 0, 24, WALL, { R: 1 }) + box(x, y, 40, 104, -48, 48, 0, 7, OAK, { R: 3 }) + K.GuitarStand(Q(x, y, 58, 26, 7)[0], Q(x, y, 58, 26, 7)[1]) + K.Drums(Q(x, y, 76, -6, 7)[0], Q(x, y, 76, -6, 7)[1]); };
  K.TicketDesk = function (x, y) { return P.shadow(x, y, -13, 13, -7, 7) + box(x, y, -13, 13, -7, 7, 0, 21, OAK, { R: 1.6 }) + box(x, y, -6, 2, -4, 2, 21, 22.6, { t: '#F6F3EE', l: '#E3DED3', r: '#CFC8BA' }, { w: .6 }) + box(x, y, 5, 10, -3, 2, 21, 25, { t: '#C48C7D', l: '#B87D6D', r: '#9E6758' }, { w: .6 }); };
  h.R = { x: 392, y: 402, f: 1.6 };
  h.ANA = { top: '#C9A27E', topD: '#AD8661', hair: '#2E2A2A', cut: 'long', wears: 'dress', pants: '#6B7890', pantsD: '#55617B' };
  h.STR = { top: '#6B7890', topD: '#55617B', hair: '#3B3532', cut: 'short', wears: 'hoodie', pants: '#3F4759', pantsD: '#30384A' };
  h.GUARD = { top: '#33405E', topD: '#26314B', hair: '#5A4638', cut: 'buzz', wears: 'blazer', pants: '#33405E', pantsD: '#26314B' };
  // the hall: pp = people on the entrance side, drawn from the back to the front
  h.hall = function (pp, open, late) { return h.put('SmallHall', h.R, 0, 0, 0, { on: 0 }) + pp + h.put('StageGate', h.R, 0, 0, 0, open || { on: 0 }) + h.put('HallStage', h.R, 0, 0, 0, { on: 0 }) + (late || ''); };
  h.frames = function () { return ''; };
  h.mini = function (x, y, s, o) { return h.raw('<g transform="translate(' + x + ' ' + y + ')"><g transform="scale(' + s + ')">' + k.net('') + '</g></g>', o); };
  // a small message bubble of the script
  h.bub = function (x, y, c) { return '<rect x="' + x + '" y="' + y + '" width="46" height="24" rx="7" fill="' + (c || '#EFE1DC') + '" stroke="#C48C7D" stroke-width="1.3"/><path d="M' + (x + 10) + ',' + (y + 12) + ' h26" stroke="#A06353" stroke-width="2.4" stroke-linecap="round"/>'; };
  h.sq = function (x, y, c, s) { return '<rect x="' + x + '" y="' + y + '" width="' + (s || 40) + '" height="' + (s || 40) + '" rx="7" fill="' + c + '"/>'; };
})();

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
/* New objects (PRO.K): ClimbHall (a climbing hall: a wall with holds, a rope, a mat, a board for a poster), KnotPoster (a poster with a knot; old), TalkRoom (an office for an interview, as in the lesson with Victor) */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, n = P.n, r = P.r, box = P.box, onU = P.onU, onV = P.onV, ln = P.stroke, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY;
  // the knots, flat: new = a figure of eight, old = a simple loop
  h.knot = function (cx, cy, s, old, c) {
    var a = old ? ['M-46,34 C-10,30 34,18 30,-12 C26,-40 -26,-40 -30,-12 C-33,14 10,30 46,34'] : ['M-50,40 C-20,38 26,30 26,8 C26,-12 -24,-6 -24,-28 C-24,-52 24,-52 24,-28 C24,-6 -26,-12 -26,8 C-26,30 20,38 50,40'], q = c || '#C48C7D';
    return '<g transform="translate(' + cx + ' ' + cy + ') scale(' + s + ')">' + a.map(function (d) { return ln(d, '#8E4636', 15) + ln(d, q, 11.5) + '<path d="' + d + '" fill="none" stroke="#F1DAD2" stroke-width="2.2" stroke-dasharray="5 9" stroke-linecap="round"/>'; }).join('') + (old ? '<path d="M-10,31 L10,24" stroke="#8E4636" stroke-width="15"/><path d="M-13,32 L13,23" stroke="' + q + '" stroke-width="11.5" stroke-linecap="butt"/>' : '<path d="M-12,-15 L12,-5" stroke="#8E4636" stroke-width="15"/><path d="M-15,-16 L15,-4" stroke="' + q + '" stroke-width="11.5"/><path d="M-12,30 L10,24" stroke="#8E4636" stroke-width="15"/><path d="M-15,31 L13,23" stroke="' + q + '" stroke-width="11.5"/>') + '</g>';
  };
  K.ClimbHall = function (x, y) {
    var U = 104, V = 60, H = 104, C = ['#C48C7D', '#7FB3AC', '#A9B27E', '#8DA3C4', '#A595BE'], w = r(-42, 26, 34, 48, '#8A6F55', { rx: 1.6 }) + r(-39.4, 28.6, 28.8, 42.8, '#F6F3EE', { rx: 1 }) + ln('M-31,60 q12,-2 8,-10 q-6,-8 4,-9 q9,1 3,9 q-6,8 6,10', '#B4705F', 2.4), s, i, a, b;
    s = P.room(x, y, U, V, H, P.T.sage, '', w, 0, { ground: 'tile' });
    s += box(x, y, -20, 92, 50, 58, 0, 98, { t: '#EFE7DA', l: '#E4D8C6', r: '#C9BBA5' }, { R: 2 }) + '<g transform="' + onU(x, y, 50, 98) + '">';
    for (i = 0; i < 30; i++) { a = -13 + (i % 6) * 19.6 + (Math.floor(i / 6) % 2) * 7; b = 12 + Math.floor(i / 6) * 17.6 + (i * 7 % 5); if (a < 88) s += '<ellipse cx="' + n(a) + '" cy="' + n(b) + '" rx="' + n(3.4 + i % 3) + '" ry="' + n(2.8 + i % 2) + '" fill="' + C[i * 3 % 5] + '" stroke="#17233F" stroke-opacity=".25" stroke-width=".7"/>'; }
    s += '</g>' + box(x, y, -20, 92, 16, 48, 0, 5, { t: '#A9BBD6', l: '#8DA3C4', r: '#7088AE' }, { R: 2 });
    a = Q(x, y, 40, 49, 98); b = Q(x, y, 40, 40, 6); return s + ln('M' + n(a[0]) + ',' + n(a[1]) + ' C' + n(a[0] - 4) + ',' + n(a[1] + 40) + ' ' + n(b[0] + 3) + ',' + n(b[1] - 40) + ' ' + n(b[0]) + ',' + n(b[1]), '#8E4636', 2.6) + ln('M' + n(a[0]) + ',' + n(a[1]) + ' C' + n(a[0] - 4) + ',' + n(a[1] + 40) + ' ' + n(b[0] + 3) + ',' + n(b[1] - 40) + ' ' + n(b[0]) + ',' + n(b[1]), '#C48C7D', 1.5);
  };
  K.RopeHand = function (x, y, o) {  return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(.34)">' + h.knot(0, 0, 1, o && o.old) + '</g>'; };
  K.TalkRoom = function (x, y) {
    var u = 92, v = 62, H = 96, g = P.view(-6, 12, 66, 40, 2), w = r(-44, 22, 36, H - 22, '#C9B08F', { s: 1 }) + r(-41, 25, 30, H - 25, '#D9C3A6') + '<circle cx="-15" cy="58" r="1.8" fill="#6B7690"/>', p = Q(x, y, -70, 44);
    return P.room(x, y, u, v, H, P.T.blue, g, w, [-60, 62, -44, 34]) + P.plant(p[0], p[1]);
  };

  h.R = { x: 392, y: 408, f: 1.56 };
  h.FRIEND = { top: '#A9707A', topD: '#8B5862', hair: '#C08A4E', cut: 'long', wears: 'jumper', pants: '#4A5265', pantsD: '#3B4254' };
  h.TRAIN = { top: '#8DA3C4', topD: '#7088AE', hair: '#6B6F78', cut: 'short', wears: 'shirt', pants: '#3F4759', pantsD: '#30384A' };
  h.ASK = { top: '#93806E', topD: '#776654', hair: '#3E3029', cut: 'short', wears: 'blazer', pants: '#4A5265', pantsD: '#3B4254' };
  h.G = { x: 384, y: 396, f: 1.68 };
  h.talk = function (g, a, b, x) {
    var p = h.at(g, -24, -6), q = h.at(g, 26, -10), t = h.at(g, 2, -10), z = g.f;
    return h.put('TalkRoom', g, 0, 0, 0, { on: 0 }) + k.solid(draw('Seated', p[0], p[1], z, { who: h.ASK }), a, k.halo(p[0], p[1] + 10 * z, 27 * z, 13 * z)) + k.solid(draw('Seated', q[0], q[1], z, { who: k.CAST.Zoe, flip: 1 }), b, k.halo(q[0], q[1] + 10 * z, 27 * z, 13 * z)) + h.raw(draw('CafeTable', t[0], t[1] + 8 * z, z, { r: 15 }), { on: 0 }) + (x || '');
  };
  h.poster = function (x, y, w, H, t, o, old, yo, yr) { return h.paper(x, y, w, H, t, old ? h.OLIVE : h.TEAL, o) + h.raw(h.knot(x + w / 2, y + H / 2 + (yr ? 14 : 36), H / 190, old), o) + h.txt(x + w / 2, y + H - 18, yr, yo, { a: 'middle' }); };
  h.frames = function () { return ''; };
  h.num = function (x, y, t, o, c) { return h.raw('<circle cx="' + x + '" cy="' + y + '" r="21" fill="#fff" stroke="' + (c || NAVY) + '" stroke-width="2"/>' + text(x, y + 8, String(t), { a: 'middle', s: h.B.s }), o || { on: 0 }); };
  // a clock of one minute; m = the part that is used (0 to 1)
  h.clock = function (cx, cy, R, m, o) { var a = m * 2 * Math.PI - Math.PI / 2, x = cx + (R - 9) * Math.cos(a), y = cy + (R - 9) * Math.sin(a); return h.raw('<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" stroke="#8793AC" stroke-width="3"/>' + (m > 0 && m < 1 ? '<path d="M' + cx + ',' + cy + ' V' + (cy - R + 9) + ' A' + (R - 9) + ',' + (R - 9) + ' 0 ' + (m > .5 ? 1 : 0) + ' 1 ' + n(x) + ',' + n(y) + ' Z" fill="#A9BBD6"/>' : m >= 1 ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 9) + '" fill="#C48C7D"/>' : '') + '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="' + NAVY + '"/>', o); };
})();

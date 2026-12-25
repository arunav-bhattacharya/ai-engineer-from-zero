/* The helpers of this video and the concert hall that the choir of Olivia rents.
   New objects (PRO.K): WallBit (a piece of a wall with a sign or a fire door), ConcertHall (a hall with a stage, a main door and a side door), HallCorridor (the other side of the side door), ChairPile (chairs on top of each other). ChoirPiano is a copy from w06d4 */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, onU = P.onU, onV = P.onV, shadow = P.shadow, ln = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', WOOD = { t: '#B98A6A', l: '#A5785A', r: '#855C44' }, LEAF = { f: '#7E9FA6', d: '#567880', g: '#93B1B7' };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };

  // ---- an upright piano; its keys look at us. (x, y): the middle of its floor
  K.ChoirPiano = K.ChoirPiano || function (x, y) {
    var s = shadow(x, y, -32, 32, -20, 9), i, w = '';
    s += box(x, y, -30, 30, -8, 8, 0, 46, WOOD, { R: 2.4 }) + g(onU(x, y, -8, 46), r(-25, 6, 50, 12, '#C49A7C', { s: 1, w: .6, rx: 1.4 }) + r(-25, 31, 50, 10, '#B0805F', { s: 1, w: .6, rx: 1.4 }) + r(-9, 5, 18, 12, '#fff', { s: 1, w: .6, rx: .8 }) + ln('M0,5.4 V16.6 M-6.6,9 h4.4 M-6.6,12 h4.4 M2.4,9 h4.4 M2.4,12 h4.4', '#9FB0CC', .8));
    [-26, 26].forEach(function (u) { s += box(x, y, u - 2, u + 2, -19, -15, 0, 20, WOOD, { R: 1 }); });
    s += box(x, y, -30, 30, -20, -8, 20, 25, WOOD, { R: 1.6 });
    for (i = 0; i < 14; i++) w += face([Q(x, y, -26 + i * 3.72, -18.6, 25.3), Q(x, y, -22.6 + i * 3.72, -18.6, 25.3), Q(x, y, -22.6 + i * 3.72, -10, 25.3), Q(x, y, -26 + i * 3.72, -10, 25.3)], '#fff', { R: .3 });
    for (i = 0; i < 13; i++) if (i % 7 !== 2 && i % 7 !== 6) w += face([Q(x, y, -23.4 + i * 3.72, -15, 25.7), Q(x, y, -21.4 + i * 3.72, -15, 25.7), Q(x, y, -21.4 + i * 3.72, -10, 25.7), Q(x, y, -23.4 + i * 3.72, -10, 25.7)], '#2B3750', { R: .2 });
    return s + w;
  };

  // ---- a door on a wall, drawn in the plane of the wall. X: its left edge, H: the height of the wall, w and h: the size of the opening
  //      st: 'shut' | 'open' | 'stuck' (a small gap, and chairs in the gap); two: a door with two leaves; bar: a bar to push
  function door(X, H, w, h, st, o) {
    o = o || {}; var y = H - h, s = r(X - 4, y - 4, w + 8, h + 4, '#8FA6AC', { s: 1, rx: 1.4 }) + r(X, y, w, h, '#41505F'), leaf = function (a, b, far) {
      var d = far ? 5 : 0, m = (a + b) / 2;
      return '<path d="M' + a + ',' + y + ' L' + b + ',' + n(y + d) + ' V' + n(H - d * .4) + ' L' + a + ',' + H + ' Z" fill="' + (far ? LEAF.g : LEAF.f) + '" stroke="' + LEAF.d + '" stroke-width=".9" stroke-linejoin="round"/>' + (Math.abs(b - a) > 12 ? '<rect x="' + n(Math.min(a, b) + 5) + '" y="' + (y + 8) + '" width="' + n(Math.abs(b - a) - 10) + '" height="17" rx="1.4" fill="#D6E2F0" stroke="' + LEAF.d + '" stroke-width=".7"/>' + ln('M' + n(Math.min(a, b) + 4) + ',' + n(y + h * .56) + ' H' + n(Math.max(a, b) - 4), '#F4F6FA', 3.4) + ln('M' + n(Math.min(a, b) + 4) + ',' + n(y + h * .56) + ' H' + n(Math.max(a, b) - 4), LEAF.d, .6) : '');
    };
    if (st === 'open') { s += r(X + 1, y + 1, w - 2, h - 1, '#E9F0E4') + '<path d="M' + (X + 1) + ',' + H + ' L' + (X + 8) + ',' + (H - 9) + ' H' + (X + w - 1) + ' V' + H + ' Z" fill="#CFC9BC"/>' + leaf(X + w, X + w - 11, 1); if (o.two) s += leaf(X, X + 11, 1); }
    else if (st === 'stuck') { s += r(X + 1, y + 1, w - 2, h - 1, '#5B6878') + [0, 1, 2, 3, 4].map(function (i) { var b = H - 14 - i * 7; return ln('M' + (X + 1.6) + ',' + b + ' h10', '#D9B98F', 3) + ln('M' + (X + 2.6) + ',' + b + ' v-9', '#B98F64', 1.6); }).join('') + ln('M' + (X + 3.6) + ',' + (H - 13) + ' V' + (H - 2) + ' M' + (X + 9.6) + ',' + (H - 13) + ' V' + (H - 2), '#8A6A48', 1.8) + leaf(X + w, X + 11, 0); }
    else s += o.two ? leaf(X, X + w / 2, 0) + leaf(X + w / 2, X + w, 0) : leaf(X, X + w, 0);
    return s;
  }
  // the green sign over a way out
  function exit(cx, y) { return r(cx - 13, y, 26, 11, '#5C8A67', { s: 1, rx: 1.6 }) + ln('M' + (cx - 7) + ',' + (y + 5.5) + ' h12 m-4,-3 l4,3 l-4,3', '#fff', 1.7); }
  // the bell of the alarm on a wall; ring: with waves
  function bell(cx, cy, ring) { return (ring ? ln('M' + (cx - 13) + ',' + (cy - 8) + ' q-5,8 0,16 M' + (cx + 13) + ',' + (cy - 8) + ' q5,8 0,16 M' + (cx - 19) + ',' + (cy - 11) + ' q-7,11 0,22 M' + (cx + 19) + ',' + (cy - 11) + ' q7,11 0,22', '#A06353', 1.8) : '') + '<circle cx="' + cx + '" cy="' + cy + '" r="8.6" fill="#C07F6E" stroke="#8E4F41" stroke-width=".9"/><circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#F4E2DD" stroke="#8E4F41" stroke-width=".7"/>'; }

  // ---- the concert hall: a stage with a piano at the left, the main door in the left wall, the side door in the back wall
  //      o.main, o.side: 'shut' | 'open' | 'stuck'; o.ring: the alarm rings
  K.ConcertHall = function (x, y, o) {
    o = o || {}; var U = 124, V = 82, H = 104, b, w, p = Q(x, y, -58, 56, 9), i;
    // the back wall: a curtain behind the stage, the bell, the side door
    b = ''; for (i = 0; i < 9; i++) b += '<path d="M' + (-112 + i * 12) + ',10 h12 V94 q-6,4 -12,0 Z" fill="' + (i % 2 ? '#A394B8' : '#8E7FA6') + '"/>';
    b = '<g>' + b + '</g>' + r(-115, 6, 114, 6, '#6F6187', { s: 1, rx: 1.4 }) + bell(27, 30, o.ring) + door(50, H, 40, 66, o.side || 'shut') + exit(70, 18);
    w = door(-62, H, 46, 66, o.main || 'shut', { two: 1 }) + exit(-39, 18) + P.view(22, 20, 44, 34, 2, {});
    var s = P.room(x, y, U, V, H, T.blue, b, w, 0) + box(x, y, -118, -8, 22, 78, 0, 9, { t: '#DDC4A2', l: '#C6A880', r: '#A98A63' }) + K.ChoirPiano(p[0], p[1]);
    return s;
  };
  // ---- chairs on top of each other. o.n: how many
  K.ChairPile = function (x, y, o) {
    var m = (o || {}).n || 5, C = { t: '#E4C9A3', l: '#CFAE84', r: '#B28E64' }, L = { t: '#A98A63', l: '#8F7250', r: '#775D40' }, s = shadow(x, y, -11, 11, -11, 11), i;
    [[-8, 8], [8, 8], [-8, -8], [8, -8]].forEach(function (q) { s += box(x, y, q[0] - 1.3, q[0] + 1.3, q[1] - 1.3, q[1] + 1.3, 0, 15, L, { R: .6 }); });
    for (i = 0; i < m; i++) { var z = 14 + i * 7; s += box(x, y, -9.6, 9.6, 7, 9.6, z + 1, z + 24, C, { R: 1 }) + box(x, y, -10, 10, -10, 9, z, z + 3.2, C, { R: 1.6 }); }
    return s;
  };
  // ---- the corridor on the other side of the side door. o.pile: chairs stand in front of the door, o.side: the door
  K.HallCorridor = function (x, y, o) {
    o = o || {}; var U = 74, V = 46, H = 92, a = Q(x, y, -26, 26), b = Q(x, y, -2, 24), c = Q(x, y, 24, 22), s;
    s = P.room(x, y, U, V, H, T.blue, door(-26, H, 40, 66, o.side || 'shut') + exit(-6, 8), r(-30, 24, 40, 28, '#fff', { s: 1, rx: 1.4 }) + ln('M-24,32 h28 M-24,38 h22 M-24,44 h26', '#B9C3D4', 1.6), 0);
    if (o.pile) s += K.ChairPile(a[0], a[1], { n: 5 }) + K.ChairPile(b[0], b[1], { n: 6 }) + K.ChairPile(c[0], c[1], { n: 4 });
    return s;
  };

  // ---- a short piece of a wall. o.kind: 'sign' (a sheet that says no smoking) or 'door' (a closed fire door)
  K.WallBit = function (x, y, o) {
    var H = 96, W = { t: '#F7F9FC', l: '#E6ECF5', r: '#B9C6DB' }, d = (o || {}).kind === 'door' ? door(-21, H, 42, 70, (o || {}).st || 'shut') + exit(0, 10) : r(-21, 20, 42, 42, '#fff', { s: 1, rx: 1.8 }) + '<circle cx="0" cy="41" r="14.4" fill="#fff" stroke="#A06353" stroke-width="3.4"/>' + r(-9.4, 38.8, 15, 4.4, '#fff', { s: 1, w: .8 }) + r(5, 38.8, 4.6, 4.4, '#C07F6E') + ln('M-9.8,31.2 L9.8,50.8', '#A06353', 3.2);
    return shadow(x, y, -38, 38, -6, 6) + box(x, y, -38, 38, -4, 4, 0, H, W, { R: 1.6 }) + g(onU(x, y, -4, H), d);
  };

  var A = { x: 334, y: 392, f: 1.24 }, C = { x: 900, y: 402, f: 1.3 }, at = function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; };
  // the caretaker of the hall: a worker without a name
  var CARE = { top: '#7B8671', topD: '#626C59', hair: '#9A9DA3', cut: 'crop', beard: 1, skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#53606F', pantsD: '#434E5B' };
  var ONE = { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'short', skin: '#A97C5F', skinD: '#946A50', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' };
  var TWO = { top: '#C48C7D', topD: '#A06F60', hair: '#C2A27E', cut: 'pony', wears: 'tee', pants: '#4A5568', pantsD: '#3A4456' };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, A: A, C: C, CARE: CARE, ONE: ONE, TWO: TWO, ln: ln,
    hall: function (o, f) { return part(draw('ConcertHall', A.x, A.y, A.f, f), KP(o)); },
    corr: function (o, f, now) { return part(k.under(C.x, C.y, 74, 46, C.f) + draw('HallCorridor', C.x, C.y, C.f, f), KP(o)); },
    man: function (u, v, who, o, f, id) { var p = at(A, u, v); return (id ? '<g id="' + id + '">' : '') + k.solid(draw('Figure', p[0], p[1], A.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 30 * A.f, 14 * A.f)) + (id ? '</g>' : ''); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c) + (title ? '' : '<path class="rule" d="M' + (x + 26) + ',' + (y + 61) + ' H' + (x + w - 26) + '"/>'), KP(o)); },
    // the title of a sheet that has no title of its own: so the title can change and the sheet stays
    title: function (x, y, s, o) { return part(text(x + 26, y + 43, s, B), KP(o)); },
    sheet: function (x, y, w, h, o) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a row of the plan: the danger at the left, what stops it from column m
    prow: function (x, y, w, m, a, b, o, o2) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a), KP(o)) + part(text(x + m, y, b, B), KP(o2 || o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 40, tag) : ''), o); }
  };
  k.q13 = t;
})();

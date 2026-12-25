/* The helpers of this video: flat cards and people, and a fair.
   New objects (PRO.K): SwingRide (a chain ride with seats), HeightBar (a post with a bar: only a child who is taller than the bar goes in; h: its height), FairYard (a piece of grass with a path and a fence) */
(function () {
  var k = KIT, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, cyl = P.cyl, ln = P.stroke, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };
  // ---- a chain ride: a round floor, a pole, a round roof and seats on chains. 118 units high
  K.SwingRide = function (x, y, o) {
    var s = P.shadow(x, y, -34, 34, -34, 34), i, a, r, c, seat = function (i) { var a = i / 8 * 6.2832 + .3, p = Q(x, y, Math.cos(a) * 26, Math.sin(a) * 26, 96), q = Q(x, y, Math.cos(a) * 42, Math.sin(a) * 42, 44); return ln('M' + pt(p) + ' L' + n(q[0] - 3) + ',' + n(q[1]) + ' M' + pt(p) + ' L' + n(q[0] + 3) + ',' + n(q[1]), '#9AA5BA', .9) + '<path d="M' + n(q[0] - 5.4) + ',' + n(q[1] - 7) + ' h10.8 q1.4,0 1.4,1.6 v9 q0,3 -3,3 h-7.6 q-3,0 -3,-3 v-9 q0,-1.6 1.4,-1.6 Z" fill="' + ['#C48C7D', '#8DA3C4', '#93AB90', '#A394B8'][i % 4] + '" stroke="#5B6478" stroke-opacity=".5" stroke-width=".8"/>'; };
    s += cyl(x, y, 0, 0, 34, 0, 5, { t: '#EFE9DE', l: '#D8CDBB', r: '#BFB29C' });
    var far = [], near = []; for (i = 0; i < 8; i++) { a = i / 8 * 6.2832 + .3; (Math.sin(a) - Math.cos(a) > 0 ? far : near).push(i); }
    s += far.map(seat).join('') + cyl(x, y, 0, 0, 5, 5, 104, { t: '#F4F1EA', l: '#E3DACB', r: '#C9BDA9' }) + cyl(x, y, 0, 0, 10, 5, 14, { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' });
    s += near.map(seat).join('');
    var R = 34 * 1.414, A = Q(x, y, 0, 0, 100), T = Q(x, y, 0, 0, 130); s += '<path d="M' + n(A[0] - R) + ',' + n(A[1]) + ' v5 A' + n(R) + ',' + n(R / 2) + ' 0 0 0 ' + n(A[0] + R) + ',' + n(A[1] + 5) + ' v-5 Z" fill="#6E86AB" stroke="#4F668C" stroke-width=".9"/>';
    for (i = 0; i < 12; i++) { var b0 = i / 12 * 6.2832, b1 = (i + 1) / 12 * 6.2832; s += '<path d="M' + pt(T) + ' L' + n(A[0] + Math.cos(b0) * R) + ',' + n(A[1] + Math.sin(b0) * R / 2) + ' A' + n(R) + ',' + n(R / 2) + ' 0 0 1 ' + n(A[0] + Math.cos(b1) * R) + ',' + n(A[1] + Math.sin(b1) * R / 2) + ' Z" fill="' + (i % 2 ? '#8DA3C4' : '#EEF1F6') + '"' + (Math.sin((b0 + b1) / 2) < -.2 ? ' opacity="0"' : '') + '/>'; }
    s += '<path d="M' + pt(T) + ' L' + n(A[0] - R) + ',' + n(A[1]) + ' A' + n(R) + ',' + n(R / 2) + ' 0 0 0 ' + n(A[0] + R) + ',' + n(A[1]) + ' Z" fill="none" stroke="#4F668C" stroke-width=".9" stroke-linejoin="round"/><circle cx="' + n(T[0]) + '" cy="' + n(T[1] - 2) + '" r="3.4" fill="#C48C7D" stroke="#A06353" stroke-width=".7"/>';
    return s;
  };
  // ---- a post with a bar over the way in. o.h: the height of the bar
  K.HeightBar = function (x, y, o) {
    var h = (o || {}).h || 56, s = P.shadow(x, y, -4, 4, -4, 4), a = Q(x, y, 0, 2, h), b = Q(x, y, 0, 34, h), i, m = function (f) { return n(a[0] + (b[0] - a[0]) * f) + ',' + n(a[1] + (b[1] - a[1]) * f); };
    s += box(x, y, -4, 4, -4, 4, 0, 4, { t: '#8792A8', l: '#7683A0', r: '#5A6884' }) + box(x, y, -2.4, 2.4, -2.4, 2.4, 4, 72, { t: '#FFFFFF', l: '#EEF1F6', r: '#CDD5E2' });
    for (i = 0; i < 6; i++) { var q = Q(x, y, -1, -2.4, 14 + i * 9), w = Q(x, y, i % 2 ? .6 : 1.8, -2.4, 14 + i * 9); s += ln('M' + pt(q) + ' L' + pt(w), '#5B7195', 1.1); }
    s += ln('M' + m(0) + ' L' + m(1), '#A06353', 6.4) + ln('M' + m(0) + ' L' + m(1), '#fff', 4.8); for (i = 0; i < 4; i++) s += '<path d="M' + m(.06 + i * .25) + ' L' + m(.18 + i * .25) + '" stroke="#C07F6E" stroke-width="4.8"/>';
    return s;
  };
  // ---- a piece of grass with a path and a fence that has one way in
  K.FairYard = function (x, y) {
    var U = 104, V = 62, s = P.shadow(x, y, -U, U, -V, V) + box(x, y, -U, U, -V, V, -15, 0, { t: '#D5E0CF', l: '#C9BDA9', r: '#AFA28C' }, { R: 14 }), i, fence = function (v0, v1) { var g = '', v; for (v = v1; v >= v0; v -= 9) { var a = Q(x, y, -14, v, 0), b = Q(x, y, -14, v, 26); g += ln('M' + pt(a) + ' L' + pt(b), '#A98F6C', 2.6); } [10, 21].forEach(function (z) { g += ln('M' + pt(Q(x, y, -14, v0, z)) + ' L' + pt(Q(x, y, -14, v1, z)), '#C9AE8A', 2.4); }); return g; };
    s += P.plate(x, y, -U + 3, 20, -14, 16, .2, '#EFE7D8', { R: 5 });
    return s + fence(20, 56) + fence(-56, -20);
  };
  var t = {
    B: B, bold: bold, KP: KP, RED: '#C07F6E', hl: hl, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); }, ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); }, txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); }, bt: function (x, y, s, o, a) { return part(text(x, y, s, { a: a, s: bold }), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(hl(x, y, w, h) + k.paper(x, y, w, h, title, c), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part(hl(x, y, w, h, 18) + k.win(x, y, w, h, title, icon), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // one box with an icon and a name
    box: function (x, y, w, h, icon, s, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>' + (icon ? k.icon(icon, x + 32, y + h / 2, 1.1) + text(x + 58, y + h / 2 + 8, s, B) : text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: bold })), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    net: function (x, y, z, id, o, s) { return k.brain(x, y, z, id, o, s); },
    person: function (who, x, y, z, o, f, s) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (s ? label(x, y + 40, s) : ''), o); },
    obj: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * z * .48) + draw(name, x, y, z, f || {}), o); },
    // a table of numbers as squares: col(row, column) gives the colour
    gr: function (x, y, rows, cols, z, col, o, g) { var s = hl(x, y, cols * z + (g || 0), rows * z, 10), r, c; for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) s += '<rect x="' + (x + c * z + (g && c >= cols / 2 ? g : 0) + 1) + '" y="' + (y + r * z + 1) + '" width="' + (z - 2) + '" height="' + (z - 2) + '" rx="4" fill="' + col(r, c) + '"/>'; return part(s, KP(o)); },
    shape: function (cx, cy, s, o) { var w = s.length * 13.8 + 26; return part('<rect class="card" x="' + (cx - w / 2) + '" y="' + (cy - 20) + '" width="' + w + '" height="40" rx="8"/><text class="mono" text-anchor="middle" x="' + cx + '" y="' + (cy + 8) + '">' + s + '</text>', o); },
    // a dial: a hand at an angle (radians from the right side, against the clock)
    dial: function (x, y, r, a, c, o, id) { return part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="' + (r + 12) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="#AEB8CB" stroke-width="1.8"/>' + [0, 1, 2, 3].map(function (i) { var q = i * Math.PI / 2; return '<path d="M' + (x + Math.cos(q) * (r - 8)) + ',' + (y + Math.sin(q) * (r - 8)) + ' L' + (x + Math.cos(q) * (r - 2)) + ',' + (y + Math.sin(q) * (r - 2)) + '" stroke="#C3CAD8" stroke-width="2"/>'; }).join('') + '<g' + (id ? ' id="' + id + '" style="transform-origin:' + x + 'px ' + y + 'px"' : '') + '><path d="M' + x + ',' + y + ' L' + (x + Math.cos(a) * (r - 14)) + ',' + (y - Math.sin(a) * (r - 14)) + '" stroke="' + c + '" stroke-width="4" stroke-linecap="round"/></g><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + c + '"/>', KP(o)); }
  };
  // an arrow to the right, to the left or down
  t.h = function (a, b, y, o, c) { return a < b ? t.ar('M' + a + ',' + y + ' H' + (b - 12), [b, y], o, c) : t.ar('M' + a + ',' + y + ' H' + (b + 12), [b, y], o, c, { a: 180 }); };
  t.v = function (x, a, b, o, c) { return t.ar('M' + x + ',' + a + ' V' + (b - 12), [x, b], o, c, { a: 90 }); };
  // a person at a desk with a laptop
  t.desk = function (who, x, y, z, o, s) { var p = PRO.Q(0, 0, 4, 22); return part(halo(x, y, 52 * z, 25 * z) + draw('Figure', x + p[0] * z, y + p[1] * z, z, Object.assign({}, who, { flip: 1 })) + draw('Desk', x, y, z, {}) + (s ? label(x, y + 34 * z + 22, s) : ''), o); };
  // ---- the fair of this video
  t.GIRL = { child: 1, hair: '#2B2523', cut: 'pony', skin: '#B98A68', skinD: '#A07253', top: '#A394B8', topD: '#84749B', wears: 'dress' };
  t.BOY = { child: 1, hair: '#7A4A2C', cut: 'short', top: '#7FA3A0', topD: '#5E8683', wears: 'tee', pants: '#5B6478', pantsD: '#4A5265' };
  t.SMALL = { child: 1, hair: '#C2A27E', cut: 'crop', top: '#C48C7D', topD: '#A9705F', wears: 'jumper', pants: '#5B6478', pantsD: '#4A5265' };
  t.MAN = { top: '#8A93A8', topD: '#6F788D', hair: '#7E7A78', cut: 'crop', beard: 1, wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  t.Y = { x: 440, y: 420, f: 1.9 }; t.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [t.Y.x + t.Y.f * q[0], t.Y.y + t.Y.f * q[1]]; };
  t.yard = function (o) { return part(draw('FairYard', t.Y.x, t.Y.y, t.Y.f, {}), KP(o)); };
  t.ride = function (o) { var p = t.at(46, 6); return part(halo(p[0], p[1], 84, 42) + draw('SwingRide', p[0], p[1], t.Y.f, {}), o); };
  t.bar = function (o, h) { var p = t.at(-14, -16); return part(halo(p[0] + 16, p[1] - 8, 56, 28) + draw('HeightBar', p[0], p[1], t.Y.f, { h: h }), o); };
  // a person on the yard; id: for a walk
  t.fig = function (who, u, v, z, o, f, id) { var p = t.at(u, v), m = t.Y.f * z; return part((id ? '<g id="' + id + '">' : '') + halo(p[0], p[1], 28 * m, 13 * m) + draw('Figure', p[0], p[1], m, Object.assign({}, who, f)) + (id ? '</g>' : ''), KP(o)); };
  // the fair in steps 5, 6 and 11: who stands where
  t.answer = function (x, y, s, o, fill) { var m = k.msg(x, y, s, { fill: fill || '#F0EDE6' }); return part(hl(m.x, m.y || y, m.w, m.h, 18) + m.s, KP(o)); };
  k.w = t;
})();

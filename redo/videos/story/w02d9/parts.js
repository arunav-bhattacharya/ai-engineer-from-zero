/* The helpers of this video: flat cards, shapes and tables of numbers, dials, people. No new 3D object. */
(function () {
  var k = KIT, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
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
  // this video: one colour for each token (and each colleague), pale for the second half
  t.C = ['#8FA9DE', '#8CC4BD', '#B8A9DF']; t.P = ['#CBD8F2', '#CBE5E1', '#E2DAF4'];
  t.tok = function (r, c) { return c < 4 ? t.C[r] : t.P[r]; };
  // one half of a token: four squares and its name
  t.half = function (x, y, n, b, o, id) { return part((id ? '<g id="' + id + '">' : '') + hl(x, y, 96, 42, 10) + '<rect x="' + x + '" y="' + y + '" width="96" height="42" rx="7" fill="' + (b ? t.P : t.C)[n] + '"/><path d="M' + (x + 24) + ',' + (y + 34) + ' v8 M' + (x + 48) + ',' + (y + 34) + ' v8 M' + (x + 72) + ',' + (y + 34) + ' v8" stroke="#fff" stroke-width="1.6"/>' + text(x + 48, y + 29, (n + 1) + (b ? 'b' : 'a'), { a: 'middle', s: bold }) + (id ? '</g>' : ''), KP(o)); };
  // one sheet of a colleague: 0 food, 1 room
  t.sh = function (x, y, n, b, o, id) { return part((id ? '<g id="' + id + '">' : '') + hl(x, y, 114, 44, 10) + '<rect class="sheet pile" x="' + x + '" y="' + y + '" width="114" height="44" rx="6"/><path d="M' + (x + 7) + ',' + (y + 7) + ' v30" stroke="' + t.C[n] + '" stroke-width="8" stroke-linecap="round"/>' + text(x + 20, y + 30, (n + 1) + ' ' + (b ? 'Room' : 'Food')) + (id ? '</g>' : ''), KP(o)); };
  t.kitchen = function (x, y, z, o) { return part(halo(x, y, 60 * z, 28 * z) + draw('Cook', x + 14 * z, y - 14 * z, z, { who: 'work', nr: 1, cap: 1, flip: 1, top: '#8A93A8', topD: '#6F788D' }) + draw('CookCounter', x, y, z, { items: 1 }), o); };
  t.front = function (x, y, z, o) { return part(halo(x, y, 60 * z, 28 * z) + draw('HotelCounter', x, y, z, { who: { top: '#6E86AB', topD: '#5B7195', hair: '#5B4032', cut: 'bun', wears: 'blazer' } }), o); };
  t.TEAM = [{ top: '#6484B4', topD: '#4D6C9A', hair: '#2B2523', cut: 'short', wears: 'shirt', skin: '#B98A68', skinD: '#A07253' }, { top: '#5FA39C', topD: '#4C8780', hair: '#7C3F2A', cut: 'long', wears: 'jumper' }, { top: '#A99AD6', topD: '#8D7DBD', hair: '#7E7A78', cut: 'crop', wears: 'shirt' }];
  t.team = function (i, o) { return t.person(t.TEAM[i], 134, 236 + i * 165, 1.35, o, i === 1 ? {} : {}); };
  // pale places that cards fill later
  t.holes = function (l) { return l.map(function (q) { return part('<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="12" fill="#F3F5FA" stroke="#D5DBE7" stroke-width="1.4"/>', { on: 0, cls: 'keep' }); }).join(''); };
  k.w = t;
})();

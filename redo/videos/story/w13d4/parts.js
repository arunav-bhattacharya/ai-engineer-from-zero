/* The helpers of this video: flat cards, sheets, windows, code, rooms with people. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var C = { blue: '#8DA3C4', plum: '#84749B', olive: '#8E9F66', teal: '#5E9698', red: RED, navy: NAVY, grey: '#8793AC', green: GREEN };
  // a sheet or a window with one of these titles stands there from the start of its step, and then it fills
  var FIRST = [], first = function (t, o) { return FIRST.indexOf(t) < 0 ? o : Object.assign({}, o, { on: 0, wait: 0 }); };
  k.h = {
    B: B, KP: KP, at: at, RED: RED, C: C, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // a room of the store: R = { n: name, x, y, f: scale, U, V: half floor, o: options }
    room: function (R, o) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(R.n, R.x, R.y, R.f, R.o || {}), KP(o)); },
    // a thing on the floor of a room, solid
    put: function (R, name, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 30) * R.f, (hw || 30) * R.f * .5)); },
    who: function (R, u, v, who, o, f, id) { var p = at(R, u, v), s = k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 30 * R.f, 14 * R.f)); return id ? '<g id="' + id + '">' + s + '</g>' : s; },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 40, tag) : ''), o); },
    obj: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * z * .5) + draw(name, x, y, z, f || {}), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    tag: function (s, x, y, o, to) { return part(label(x, y, s, to), o); },
    ltag: function (s, x, y, o, to) { return part(label(0, y, s, to, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { o = first(title, o); return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a row with a sign at its left: c = 'ok' | 'bad' | a colour
    srow: function (x, y, w, c, a, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + (c === 'ok' ? k.tick(x + 38, y - 8) : c === 'bad' ? k.xmark(x + 38, y - 8) : '<rect x="' + (x + 28) + '" y="' + (y - 18) + '" width="20" height="20" rx="5" fill="' + c + '"/>') + text(x + 62, y, a), KP(o)); },
    card: function (x, y, w, rows, o, c) { rows = [].concat(rows); w = Math.max(w, Math.max.apply(null, rows.map(function (q) { return k.tw(q); })) + 48); var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { o = first(title, o); return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    // a coloured block with a text in it (a part of a prompt, a share)
    block: function (x, y, w, h, s, c, o, f) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="' + c + '"/>' + (s ? text(x + 18, y + h / 2 + 8, s, Object.assign({ s: 'font-weight:650;fill:#fff' }, f)) : ''), KP(o)); },
    // code: lines [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return k.h.paper(x, y, w, 80 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] === undefined ? o.on : l[1], off: o.off, now: l[2] || [], wait: l[3] === undefined ? (typeof o.wait === 'string' ? k.when(o.on || 1, o.wait) : o.wait || 0) + (o.on ? 120 * (i + 1) : 0) : l[3] }); }).join(''); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // the bar with a coloured part, to scale
    bar: function (x, y, w, h, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(6, w / 2) + '" fill="' + c + '"/>', KP(o)); }
  };
})();
/* The street with two restaurants and a board at the door, and the two kitchens. New: EatHouse, DoorBoard. */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, T = P.T, C = h.C, box = P.box, onU = P.onU, onV = P.onV, r = P.r, n = P.n, part = k.part, text = k.text, draw = k.draw, shadow = P.shadow;
  var line = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }, g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; };
  h.nd = function (x, y, s, o, c, w) { w = w || 170; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="76" rx="16"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="11" fill="' + (c || C.blue) + '"/>' + text(x + w / 2, y + 40, s, { a: 'middle', s: 'font-weight:650;fill:#fff' }), h.KP(o)); };
  h.cells = function (x, y, n, a, c, o, d, z) { z = z || 32; return part(Array.from({ length: n }, function (_, i) { return '<rect x="' + (x + i * (z + (d || 6))) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="6" fill="' + (i < a ? c : '#E4E8EF') + '"/>'; }).join(''), h.KP(o)); };
  // a clock of one minute: a = the part of the minute that is gone
  h.clock = function (x, y, R, a, o) { var t = a * 2 * Math.PI, X = x + R * Math.sin(t), Y = y - R * Math.cos(t); return part('<circle class="hl" cx="' + x + '" cy="' + y + '" r="' + (R + 12) + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (R + 5) + '" fill="#fff" stroke="#8793AC" stroke-width="3"/>' + (a > .99 ? '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="#C9D5E8"/>' : '<path d="M' + x + ',' + y + ' V' + (y - R) + ' A' + R + ',' + R + ' 0 ' + (a > .5 ? 1 : 0) + ' 1 ' + X + ',' + Y + ' Z" fill="#C9D5E8"/>') + '<path d="M' + x + ',' + y + ' L' + (x + (R - 8) * Math.sin(t)) + ',' + (y - (R - 8) * Math.cos(t)) + '" stroke="' + k.NAVY + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="' + k.NAVY + '"/>', h.KP(o)); };
  // a restaurant from the street: a wide window with a table, a door, a sign with a fork and a knife
  K.EatHouse = function (x, y, o) {
    o = o || {}; var c = T[o.tone || 'brick'], U = 42, V = 26, H = 48, s = shadow(x, y, -U - 3, U + 3, -V - 3, V + 3), a, b, i;
    s += box(x, y, -U - 3, U + 3, -V - 3, V + 3, 0, 2.5, { t: '#EFECE6', l: '#DAD6CE', r: '#C9C4BB' }) + box(x, y, -U, U, -V, V, 2.5, H, P.W);
    a = P.glass(-U + 5, 12, 46, 22, c.g) + r(-U + 12, 27, 32, 2, '#8A6F55', { s: 1 }); for (i = 0; i < 3; i++) a += '<path d="M' + (-U + 16 + i * 11) + ',26.6 q3,-5 6,0 Z" fill="#fff" stroke="#8792A8" stroke-width=".7"/>';
    a += r(U - 25, 11, 18, 34.5, '#8A5F4E', { s: 1 }) + P.glass(U - 22.5, 14, 13, 17, c.g);
    b = P.glass(-V + 7, 12, 15, 18, c.g) + P.glass(6, 12, 15, 18, c.g);
    s += g(onU(x, y, -V, H), a) + g(onV(x, y, U, H), b) + box(x, y, -U - 2, U + 2, -V - 2, V + 2, H, H + 5, { t: c.t, l: c.m, r: c.d });
    return s + box(x, y, -22, 22, -V + 2, -V + 5, H + 5, H + 28, { t: '#C9D3E6', l: '#2C4273', r: '#22345C' }) + g(onU(x, y, -V + 2, H + 28), line('M-6,5 v5 q0,3 3,3 q3,0 3,-3 v-5 M-3,5 v14', '#fff', 1.6) + line('M6,19 V5 q4,1.4 4,7.6 h-4', '#fff', 1.6));
  };
  // a board on two legs with the lines of a menu
  K.DoorBoard = function (x, y) {
    return shadow(x, y, -13, 13, -5, 5) + box(x, y, -12, -10, -3, 3, 0, 8, P.OAK) + box(x, y, 10, 12, -3, 3, 0, 8, P.OAK) + box(x, y, -14, 14, -1.8, 1.8, 6, 44, { t: '#C9AE8E', l: '#B99A78', r: '#A08463' }) + g(onU(x, y, -1.8, 44), r(-11.5, 3, 23, 32, '#33415F', { rx: 1.4 }) + line('M-6,8.4 H6', '#fff', 2) + line('M-8,15 H2 M-8,20.4 H4 M-8,25.8 H0 M-8,31 H3', '#D6DEEC', 1.5) + line('M6,15 H8 M6,20.4 H8 M6,25.8 H8 M6,31 H8', '#E3C6BD', 1.5));
  };
  var R = h.R = { x: 382, y: 366, f: 1.5, U: 128, V: 72 };
  h.street = function (o) {
    var s = shadow(R.x / R.f, R.y / R.f + 12, -R.U, R.U, -R.V, R.V), x = 0, y = 0;
    s = shadow(x, y + P.base(R.U, R.V), -R.U, R.U, -R.V, R.V) + box(x, y, -R.U, R.U, -R.V, R.V, -P.base(R.U, R.V), 0, { t: '#F0ECE5', l: '#D8D2C7', r: '#C6BFB2' }) + box(x, y, -R.U, R.U, -R.V, -R.V + 22, 0, .6, { t: '#DDE1E9', l: '#B9C1D0', r: '#A9B2C4' });
    return part(g('translate(' + R.x + ' ' + R.y + ') scale(' + R.f + ')', s), h.KP(Object.assign({}, o, { now: [] }))) + h.put(R, 'EatHouse', -66, 38, Object.assign({}, o, { now: [] }), { tone: 'teal' });
  };
  h.eat = function (o) { return h.put(R, 'EatHouse', 60, 38, o, { tone: 'brick' }, 0, 60); };
  // a kitchen from near: a floor, a cook, a counter. e = with salt
  h.cook = function (x, y, who, salt, o, now) {
    var f = 1.86, U = 66, V = 46, q = function (u, v, z) { var p = Q(0, 0, u, v, z || 0); return [x + f * p[0], y + f * p[1]]; }, a = q(4, 24), c = q(0, -6), v = q(-20, -4, 30), sl = q(14, -4, 30);
    return part(g('translate(' + x + ' ' + y + ') scale(' + f + ')', shadow(0, 8, -U, U, -V, V) + box(0, 0, -U, U, -V, V, -8, 0, { t: '#EFECE6', l: '#D3CCBF', r: '#BDB4A4' })), h.KP(Object.assign({}, o, { now: [] }))) + k.solid(draw(who.cap ? 'Cook' : 'Cook', a[0], a[1], f, Object.assign({ pose: 'type' }, who)), Object.assign({}, o, { now: now || [] }), k.halo(a[0], a[1], 60, 30)) + k.solid(draw('CookCounter', c[0], c[1], f) + draw('Veg', v[0], v[1], f), Object.assign({}, o, { now: [] }), '') + (salt ? part(k.halo(sl[0], sl[1] - 14, 34, 30) + draw('Salt', sl[0], sl[1], f * 1.35), h.KP(salt)) : '');
  };
  h.sl = function (x, y) { var p = Q(0, 0, 14, -4, 30); return [x + 1.86 * p[0], y + 1.86 * p[1]]; };
})();

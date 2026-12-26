/* The helpers of this video: flat cards, sheets, windows, code, rooms with people, the nodes of a graph. */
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

/* The city office with three desks and a copier, and the nodes of the graph. */
(function () {
  var k = KIT, h = k.h, P = PRO, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, C = h.C;
  h.CL1 = { top: '#8DA3C4', topD: '#6E86AB', hair: '#5B4032', cut: 'bob', wears: 'blouse', pants: '#4F5668', pantsD: '#3E4556' };
  h.CL2 = { top: '#8E9F66', topD: '#74854F', hair: '#2F2A2B', cut: 'short', wears: 'shirt', skin: '#8F6248', skinD: '#7A523C', pants: '#4F5668', pantsD: '#3E4556' };
  h.BOSS = { top: '#46536E', topD: '#36425C', hair: '#8B8787', cut: 'short', wears: 'shirt', tie: 1, pants: '#3F4B66', pantsD: '#323D56' };
  var R = h.R = { n: 'CityOffice', x: 440, y: 408, f: 1.42, U: 134, V: 78, o: {} }, DU = h.DU = [-88, 2, 92];
  h.office = function () { return h.room(R, { on: 0, now: [] }); };
  h.desk = function (i, o, f) { var p = h.at(R, DU[i], -4); return part(k.halo(p[0], p[1] - 22, 66, 62) + draw('TrayDesk', p[0], p[1], R.f * 1.12, Object.assign({ who: [h.CL1, h.CL2, h.BOSS][i] }, f)), h.KP(o)); };
  h.copier = function (o, f) { var p = h.at(R, -32, -56); return part(k.halo(p[0], p[1] - 26, 56, 58) + draw('ShopCopier', p[0], p[1], R.f * .86, f || {}), h.KP(o)); };
  // the copy of the file: it lies on the file of desk 2 (0, 0), and h.TOP is the way from there to the top of the copier
  h.copy = function (o) { var p = h.at(R, DU[1] + 14, -6, 34), c = h.at(R, -32, -56, 52); h.TOP = [c[0] - p[0], c[1] - p[1]]; return part('<g id="cp3">' + draw('Sheet', p[0], p[1], R.f * .62, {}) + '</g>', h.KP(o)); };
  // the file on desk i
  h.file = function (i, o) { var p = h.at(R, DU[i] + 14, -6, 31); return part(k.halo(p[0], p[1], 34, 20) + draw('SchoolFolder', p[0], p[1], R.f * .62, {}), h.KP(o)); };
  h.rosa = function (o, f) { return h.who(R, -92, -58, k.CAST.Rosa, o, f); };
  // a node of the graph, 170 wide, 62 high
  h.nd = function (x, y, s, o, c, w) { w = w || 170; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="76" rx="16"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="11" fill="' + (c || C.blue) + '"/>' + text(x + w / 2, y + 40, s, { a: 'middle', s: 'font-weight:650;fill:#fff' }), h.KP(o)); };
  // n small squares, the first a of them in the colour c
  h.cells = function (x, y, n, a, c, o, d, z) { z = z || 32; return part(Array.from({ length: n }, function (_, i) { return '<rect x="' + (x + i * (z + (d || 6))) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="6" fill="' + (i < a ? c : '#E4E8EF') + '"/>'; }).join(''), h.KP(o)); };
})();

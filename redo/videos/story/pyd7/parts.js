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
/* The desk of the treasurer with two trays, the letters, the main office. All objects are from the store. */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, C = h.C, box = P.box, part = k.part, text = k.text, draw = k.draw, shadow = P.shadow;
  h.nd = function (x, y, s, o, c, w) { w = w || 170; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="76" rx="16"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="11" fill="' + (c || C.blue) + '"/>' + text(x + w / 2, y + 40, s, { a: 'middle', s: 'font-weight:650;fill:#fff' }), h.KP(o)); };
  h.cells = function (x, y, n, a, c, o, d, z) { z = z || 32; return part(Array.from({ length: n }, function (_, i) { return '<rect x="' + (x + i * (z + (d || 6))) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="6" fill="' + (i < a ? c : '#E4E8EF') + '"/>'; }).join(''), h.KP(o)); };
  h.TRE = { top: '#5E8F8A', topD: '#4A7672', hair: '#A9A39B', cut: 'short', glasses: 1, wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' };
  // the desk from near. D = { x, y, f }; o: the person and the desk; h.on(D, u, v, z) = a place on the desk
  h.on = function (D, u, v, z) { var p = Q(0, 0, u, v, 28.2 + (z || 0)); return [D.x + D.f * p[0], D.y + D.f * p[1]]; };
  h.desk = function (D, o, now, f) {
    var U = 56, V = 40, t = h.on(D, 24, 0);
    return part('<g transform="translate(' + D.x + ' ' + D.y + ') scale(' + D.f + ')">' + shadow(0, 7, -U, U, -V, V) + box(0, 0, -U, U, -V, V, -7, 0, { t: '#EFECE6', l: '#D3CCBF', r: '#BDB4A4' }) + '</g>', h.KP(Object.assign({}, o, { now: [] }))) + k.solid(draw('TrayDesk', D.x, D.y, D.f, Object.assign({ who: h.TRE }, f)) + draw('InTray', t[0], t[1], D.f), Object.assign({}, o, { now: now || [] }), k.halo(D.x, D.y - 40 * D.f, 40 * D.f, 34 * D.f));
  };
  // a slip in a tray: i = its height in the pile
  h.slip = function (D, u, i, c, o) { var p = h.on(D, u, 0); return part(draw('TraySheet', p[0], p[1], D.f, { i: i, c: c }), h.KP(o)); };
  // a letter, flat, with a number
  h.env = function (x, y, no, o, c) { return part('<rect class="hl" x="' + (x - 52) + '" y="' + (y - 36) + '" width="104" height="72" rx="13"/><rect x="' + (x - 46) + '" y="' + (y - 30) + '" width="92" height="60" rx="6" fill="#fff" stroke="#8793AC" stroke-width="2.4"/><path d="M' + (x - 44) + ',' + (y - 28) + ' L' + x + ',' + (y + 2) + ' L' + (x + 44) + ',' + (y - 28) + '" fill="none" stroke="#8793AC" stroke-width="2.4" stroke-linejoin="round"/>' + (no ? '<rect x="' + (x - 26) + '" y="' + (y + 12) + '" width="52" height="30" rx="7" fill="' + (c || k.NAVY) + '"/>' + text(x, y + 35, no, { a: 'middle', s: 'font-weight:650;fill:#fff' }) : ''), h.KP(o)); };
  h.mono = function (x, y, s, o, f) { return part(k.mono(x, y, s, f), h.KP(o)); };
  h.line = function (x1, y, x2, o, c) { return part('<path d="M' + x1 + ',' + y + ' H' + x2 + '" stroke="' + (c || '#C07F6E') + '" stroke-width="3" stroke-dasharray="8 7"/>', h.KP(o)); };
})();

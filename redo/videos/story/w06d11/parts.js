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
/* The mail room: a front desk, a rail with tickets, a table for the clerk, a shelf for the manager. New: MailRoom. The desk, the table and the parcels are from the store. */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, T = P.T, C = h.C, box = P.box, onU = P.onU, r = P.r, n = P.n, part = k.part, text = k.text, draw = k.draw;
  h.nd = function (x, y, s, o, c, w) { w = w || 170; return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="76" rx="16"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="62" rx="11" fill="' + (c || C.blue) + '"/>' + text(x + w / 2, y + 40, s, { a: 'middle', s: 'font-weight:650;fill:#fff' }), h.KP(o)); };
  h.cells = function (x, y, n, a, c, o, d, z) { z = z || 32; return part(Array.from({ length: n }, function (_, i) { return '<rect x="' + (x + i * (z + (d || 6))) + '" y="' + y + '" width="' + z + '" height="' + z + '" rx="6" fill="' + (i < a ? c : '#E4E8EF') + '"/>'; }).join(''), h.KP(o)); };
  h.mono = function (x, y, s, o, f) { return part(k.mono(x, y, s, f), h.KP(o)); };
  var U = 118, V = 76, H = 98, STEEL = { t: '#C9D1DF', l: '#A9B2C4', r: '#8792A8' };
  // the room: a rail with five hooks on the back wall, a shelf with a sign at the right, a window in the left wall
  K.MailRoom = function (x, y) {
    var g = r(-74, 25, 92, 5, '#B08C66', { s: 1, rx: 2 }), w, s, i;
    for (i = 0; i < 5; i++) g += '<path d="M' + (-66 + i * 19) + ',30 v3 q0,3 3,3" fill="none" stroke="#6B7690" stroke-width="1.6" stroke-linecap="round"/>';
    w = r(-34, 24, 60, 38, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M-4,24 V62" stroke="#F7F5F1" stroke-width="2"/>' + r(-37, 62, 66, 2.4, '#fff', { s: 1 });
    s = P.room(x, y, U, V, H, T.blue, g, w, null);
    [36, 62].forEach(function (z) { s += box(x, y, 50, 112, V - 20, V, z - 2.5, z, STEEL); });
    return s;
  };
  // a ticket on hook i of the rail
  h.tick = function (R, i, c, o) { var p = Q(0, 0, 0, V, H); return part('<g transform="translate(' + R.x + ' ' + R.y + ') scale(' + R.f + ')"><g transform="' + onU(0, 0, V, H) + '">' + r(-71 + i * 19, 34, 13, 19, '#fff', { s: 1, rx: 1.4 }) + r(-71 + i * 19, 34, 13, 5, c) + '<path d="M' + (-68.5 + i * 19) + ',44 h8 M' + (-68.5 + i * 19) + ',48.500 h5" stroke="#8793AC" stroke-width="1.3" stroke-linecap="round"/></g></g>', h.KP(o)); };
  // the staff
  h.DESK = { top: '#5E8F8A', topD: '#4A7672', hair: '#5A4336', cut: 'bun', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' };
  h.CL1 = { top: '#6F86B0', topD: '#5A7099', hair: '#3A3230', cut: 'short', wears: 'shirt', pants: '#4B5670', pantsD: '#3E485F' };
  h.CL2 = { top: '#84749B', topD: '#6E5F85', hair: '#8A5F4E', cut: 'short', wears: 'shirt', pants: '#4B5670', pantsD: '#3E485F' };
  // a row of jobs, the first one at the right. bad: the place of a broken one
  h.jobs = function (x, y, n0, o, hot, bad) { return Array.from({ length: n0 }, function (_, i) { var X = x + i * 92; return part('<rect class="hl" x="' + (X - 5) + '" y="' + (y - 5) + '" width="90" height="66" rx="12"/><rect x="' + X + '" y="' + y + '" width="80" height="56" rx="8" fill="' + (i === bad ? '#C07F6E' : '#8DA3C4') + '"/>' + text(X + 40, y + 37, 'job ' + (n0 - i), { a: 'middle', s: 'font-weight:650;fill:#fff' }), h.KP(Object.assign({}, o, { now: i === n0 - 1 ? hot || [] : [] }))); }).join(''); };
})();

// version 3: the flat parts of the engine (k.work) with the parts of this video: a sheet with two lines, a number, a list of rules
(function () {
  var k = KIT, part = k.part, text = k.text, NAVY = k.NAVY, KP = k.work.KP, B = k.work.B, t = k.z = Object.assign({}, k.work), h = { hl: function (x, y, w, H, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="' + (r || 12) + '"/>'; } };
  t.duo = function (x, y, w, a, b, o, c, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part(h.hl(x, y, w, 94, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  t.rules = function (Y, H, dos, donts) {
    var s = '', W = 532, X = [96, 652], HD = 56;
    [['Do', '#E3EFE3', dos], ['Do not', '#F6E9E3', donts]].forEach(function (c, j) {
      var x = X[j], o = { on: j ? 5 : 0, wait: 0 };
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP(o));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return s;
  };
})();


/* The object of this video: four pieces of a page on a track, and the search as a glass box at its end. Also a job, and helpers for rows of blocks */
(function () {
  var k = KIT, v = k.studio, GONE = { x: 0, y: 0, o: 0, s: .001 }, P = { rx: -11, ry: -8 };
  k.GONE = GONE; k.flatAt = function (x, y) { return Object.assign({ x: x, y: y, z: 0 }, P); };
  k.stepsOf = function (n, f) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (m) { f(i, m); }; })(i); return go; };
  // blocks in a flat 3D scene: [id, text, color, x, y, w, h, first beat, word, last beat, sub, delay]
  k.blocks = function (id, N, where, extra) {
    var L = function (b, q) { return k.when(b, q, 0); }, at = k.flatAt;
    return { s: v.scene((extra || '') + N.map(function (q) { return v.solid(q[0], q[1], q[5], q[6], q[2], { d: 54, fs: q[12] || 28, r: 16, sub: q[10] || '' }); }).join(''), { on: 0 }, id, [2600, where]), go: function (b, m) { N.forEach(function (q) { var here = b >= q[7] && !(q[9] && b >= q[9]); v.move(q[0], false, [[0, here ? at(q[3], q[4]) : GONE]]); if (b === q[7] && b) v.move(q[0], m, v.drop(at(q[3], q[4]), (q[8] ? L(b, q[8]) : 150) + (q[11] || 0), 560, 100)); }); } };
  };
  // a block moves from one place to another place at `ms`
  k.slide = function (id, a, b, ms, dur) { var h = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 46, z: Math.max(a.z || 0, b.z || 0) + 30, rx: a.rx, ry: a.ry }; v.move(id, true, [[0, a], [Math.max(ms, 10), a, v.IO], [Math.max(ms, 10) + (dur || 700) * .5, h, v.IO], [Math.max(ms, 10) + (dur || 700), b]]); };
  var g = k.pg = {
    left: function (i) { return { x: -290 + i * 74, y: 0, z: 42 }; }, slot: function (i) { return { x: 102 + i * 62, y: 2, z: 38 }; }, gl: { x: 195, y: -4, z: 48 }, job: { x: -200, y: 0, z: 42 },
    html: function (id) { var A = [0, 1, 2, 3], b = function (p, c, i, s) { return v.solid(id + p + i, s || String(i + 1), 54, 76, c, { d: 58, fs: 32, r: 11 }); }; return '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + v.solid(id + 'track', '', 700, 190, 'slate', { d: 22, r: 30 }) + A.map(function (i) { return b('a', 'sky', i) + b('m', 'mint', i) + b('x', 'clay', i, String(i % 2 + 1)); }).join('') + [2, 3].map(function (i) { return b('f', 'clay', i); }).join('') + v.solid(id + 'job', 'Job', 190, 84, 'sand', { d: 66, fs: 38, r: 16 }) + v.glass(id + 'gl', 286, 146, '', { d: 118, r: 24, e: 7 }) + '</div>'; },
    // st: {a0: pose, ...}; what is not in st is not there
    set: function (id, st) { v.move(id + 'track', false, [[0, { x: 0, y: 0, z: -30 }]]); v.move(id + 'gl', false, [[0, g.gl]]); ['a0', 'a1', 'a2', 'a3', 'm0', 'm1', 'm2', 'm3', 'x0', 'x1', 'x2', 'x3', 'f2', 'f3', 'job'].forEach(function (c) { v.move(id + c, false, [[0, st[c] || GONE]]); }); }
  };
})();

/* The helpers of this video: flat windows, sheets, code and output lines, provider cards, and places with a person at a desk. Objects: objects-school.js, objects-hardware.js.
   New object (PRO.K): WorkDesk (a person behind a desk; kind 'laptop' or 'exam') */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  // ---- a person who sits behind a desk. o.who: the look; o.kind: 'laptop' (a desk with a laptop) or 'exam' (two sheets of paper; o.full: the left one has notes; o.one: only the left one)
  K.WorkDesk = function (x, y, o) {
    o = o || {}; var p = Q(x, y, -4, 15), s = o.who ? '<g transform="translate(' + n(p[0]) + ' ' + n(p[1] + 11) + ')">' + K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, o.who, { flip: 1 })) + '</g>' : '';
    if (o.kind !== 'exam') return s + K.Desk(x, y, {});
    s += K.TeacherDesk(x, y, {});
    return s + (o.one ? [[-17, 0]] : [[-17, 0], [10, 1]]).map(function (c, i) {
      var f = function (u, v) { var q = Q(x, y, c[0] + u, c[1] + v, 28.4); return n(q[0]) + ',' + n(q[1]); }, l = '', j;
      if (i || o.full) for (j = 0; j < (i ? 1 : 5); j++) l += P.stroke('M' + f(-7, 6 - j * 3) + ' L' + f(i ? 1 : [7, 5, 8, 4, 6][j], 6 - j * 3), i ? '#2C4273' : '#9AA8C0', 1);
      return '<path d="M' + f(-10, -9) + ' L' + f(10, -9) + ' L' + f(10, 9) + ' L' + f(-10, 9) + ' Z" fill="' + (i ? '#fff' : '#F6EFD9') + '" stroke="#8793AC" stroke-width=".8" stroke-linejoin="round"/>' + l;
    }).join('');
  };
  // the answer sheet of the desk at (x, y) as an own part, so that somebody can take it
  k.answer = function (x, y, f, id) { var g = { x: x, y: y, f: f }, q = function (u, v) { return at(g, 10 + u, 1 + v, 28.4).map(n).join(','); }; return '<g id="' + id + '"><path d="M' + q(-10, -9) + ' L' + q(10, -9) + ' L' + q(10, 9) + ' L' + q(-10, 9) + ' Z" fill="#fff" stroke="#8793AC" stroke-width="1.2" stroke-linejoin="round"/><path d="M' + q(-7, 6) + ' L' + q(1, 6) + '" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/></g>'; };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    pic: function (name, x, y, z, o, f, r) { r = r || [24, 11]; return part(halo(x, y, r[0] * z, r[1] * z) + draw(name, x, y, z, f || {}), KP(o)); },
    who: function (name, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, k.CAST[name] || name, f)) + (tag === 0 ? '' : label(x, y + 40, tag || name)), o); },
    net: function (x, y, z, id, o, tag) { return k.llm(x, y, z, id, o, tag || 0); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a line of code or output with its own highlight. w: the width of the bar; bad: a red bar
    line: function (x, y, w, s, o, bad) { return part(k.hi(x, y, w, bad) + k.mono(x + 12, y + 8, s), Object.assign({ cls: 'code' }, o)); },
    // a sheet with lines of code: lines = [[html, options of the line]]; o: options of the sheet; c: its colour; H: the height of a line
    code: function (x, y, w, title, lines, o, c, H) { H = H || 42; var w4 = k.work; return w4.ide(x, y, w, 80 + lines.length * H, title, o) + lines.map(function (l, i) { return w4.src(x + 12, y + 90 + i * H, w - 24, 0, l[0], l[1] || { on: o.on, wait: o.wait, off: o.off }); }).join(''); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a coloured block with a name in it: one block of a reply
    block: function (x, y, w, h, s, fill, stroke, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>' + text(x + w / 2, y + h / 2 + 8.2, s, { a: 'middle', s: bold }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // n squares in one row, z wide; they come fast, one after the other
    cells: function (x, y, m, kind, o, z, g, cols) { z = z || 16; g = g || 18; cols = cols || m; o = Object.assign({ step: 16 }, o); var s = '', i, w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0, c = { ok: ['#CFE0CF', GREEN], think: ['#D3C8E0', '#84749B'], bad: ['#F4E2DD', RED], off: ['#F1F3F7', '#C3CAD8'], blue: ['#C9D6EC', '#8DA3C4'] }[kind]; for (i = 0; i < m; i++) s += part('<rect x="' + (x + (i % cols) * g - z / 2) + '" y="' + (y + Math.floor(i / cols) * g - z / 2) + '" width="' + z + '" height="' + z + '" rx="' + z * .2 + '" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"/>', KP(Object.assign({}, o, { now: [], wait: w + i * o.step }))); return s; }
  };
  k.h7 = t;
  // a sheet with a name and one line under it, and a number in a circle
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, { s: 'font-weight:650' }), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // 3D diagrams. things = [[id, [stage, ...]], ...], a stage = [sentence, pose, way, at ms, length ms, from]. A pose of 0: not there. Ways: drop, slide, fall, go, hop, cut (gone at once), in (there at once)
  k.d3 = function (beats, things, more) {
    var v = k.studio, go = {}, NO = { x: 0, y: 0, o: 0 }, n, copy = function (p, m) { return Object.assign({}, p, m); };
    var pose = function (st, n, same) { var p = 0; st.forEach(function (q, i) { if (q[0] < n || q[0] === n && (same === undefined || i < same)) p = q[1]; }); return p; };
    var way = function (q, p) {
      var P = q[1], at = Math.max(0, q[3] || 0), ms = q[4] || 640, a = q[5] || p || P, hid = copy(a, { s: .001 }), up;   // a thing comes by size: opacity makes it flat
      if (q[2] === 'drop') { up = copy(P, { y: P.y - (q[6] || 90) * .35, z: (P.z || 0) + 150 }); return [[0, copy(up, { s: .001 })], [at, copy(up, { s: .001 }), v.OUT], [at + 140, up, v.IN], [at + ms, P]]; }
      if (q[2] === 'slide') return [[0, copy(P, { s: .001 })], [at, copy(P, { s: .001 }), v.OUT], [at + ms, P]];
      if (q[2] === 'hop') return [[0, P], [at, P, v.IO], [at + 260, copy(P, { y: P.y - 12, z: (P.z || 0) + 46 }), v.IO], [at + 800, P]];
      if (q[2] === 'in') return [[0, hid], [at, hid], [at + 60, P]];
      var w = q[2] === 'fall' ? v.fall(a, P, at, ms) : [[0, a], [at, a, v.IO], [at + ms, P]];
      return p ? w : [[0, hid], [Math.max(1, at - 200), hid], [Math.max(2, at - 20), a]].concat(w.slice(1));
    };
    for (n = 0; n <= beats; n++) go[n] = (function (n) { return function (mv) {
      things.forEach(function (q) {
        v.move(q[0], false, [[0, pose(q[1], n) || NO]]);
        if (mv) q[1].forEach(function (z, i) { if (z[0] !== n || !z[2]) return; var p = pose(q[1], n, i);
          if (z[2] === 'cut') { if (!q[1].some(function (y, j) { return j < i && y[0] === n; })) v.move(q[0], false, [[0, p]]); k.el(q[0]).animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: 1, delay: z[3] * k.RATE, fill: 'forwards' }); }
          else v.move(q[0], true, way(z, p)); });
      });
      if (more && more[n]) more[n](mv);
    }; })(n);
    return go;
  };
  k.cam3 = [2600, '40% 30%'];
})();

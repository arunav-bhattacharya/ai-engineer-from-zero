/* The helpers of this video: cards, rows, arrows, a person, the model, a room. KIT.h */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, label = k.label, text = k.text, draw = k.draw, halo = k.halo, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, T = function (o) { return { on: o.on, off: o.off, wait: o.wait, cls: 'keep' }; };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var h = {
    RED: RED, B: B, KP: KP, hl: hl, bold: bold,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // a point (u, v, z) of the room g = { x, y, f }
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    // a name card: its middle, or its left edge
    tag: function (s, x, y, o, to) { return part(label(x, y, s, to), o); },
    ltag: function (s, x, y, o, to, f) { return part(label(0, y, s, to, Object.assign({ left: x }, f)), o); },
    itag: function (ic, s, x, y, o, to) { return part(label(0, y, s, to, { left: x, icon: ic }), o); },
    txt: function (x, y, s, o, a) { return part(text(x, y, s, a), KP(o)); },
    btxt: function (x, y, s, o, a) { return part(text(x, y, s, { s: bold, a: a }), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(k.arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    // a person in a room, solid, so that nothing shows through
    who: function (g, u, v, who, o, f) { var p = h.at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 28 * g.f, 13 * g.f)); },
    thing: function (name, g, u, v, z, o, f, s) { var p = h.at(g, u, v, z); return part(draw(name, p[0], p[1], g.f * (s || 1), f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, rx) { return part(halo(x, y, (rx || 26) * z, (rx || 26) * z * .46) + draw(name, x, y, z, f || {}), KP(o)); },
    net: function (x, y, z, id, o, tag) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (tag === 0 ? '' : label(x, y + 92 * z + 16, tag || 'Model')), o); },
    paper: function (x, y, w, H, title, c, o) { return part(hl(x, y, w, H) + k.paper(x, y, w, H, title, c || '#8793AC'), KP(o)); },
    // one row on a sheet: a name, and a value at the right edge
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    // a card with a coloured edge and some lines; the first line is bold
    card: function (x, y, w, rows, o, c, plain) { var H = 26 + rows.length * 34; return part(hl(x, y, w, H, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (H - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i || plain ? {} : B); }).join(''), KP(o)); },
    // a box with a sign and a name
    box: function (ic, s, x, y, w, o, H) { H = H || 60; return part(hl(x, y, w, H, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10"/>' + (ic ? k.icon(ic, x + 32, y + H / 2, 1.1) + text(x + 60, y + H / 2 + 8, s, B) : text(x + w / 2, y + H / 2 + 8, s, { a: 'middle', s: bold })), KP(o)); },
    win: function (x, y, w, H, title, ic, o, fill) { return part(hl(x, y, w, H, 18) + k.win(x, y, w, H, title, ic, fill), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(hl(m.x, y, m.w, m.h, 18) + m.s, KP(o)); },
    ok: function (x, y, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + k.tick(x, y), KP(o)); },
    no: function (x, y, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/><path d="M' + (x - 5.5) + ',' + (y - 5.5) + ' l11,11 m0,-11 l-11,11" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>', KP(o)); },
    dash: function (x, y, w, H, o, s) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 7"/>' + (s ? text(x + w / 2, y + H / 2 + 8, s, { a: 'middle', c: 'k' }) : ''), KP(o)); },
    line: function (d, o, c) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#B9C1D0') + '" stroke-width="2.2" stroke-linecap="round"/>', KP(o)); },
    bar: function (x, y, w, H, o, c) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="6" fill="' + (c || NAVY) + '"/>', KP(o)); },
    page: function (x, y, z, o, c) { return part(hl(x - 20 * z, y - 27 * z, 40 * z, 54 * z, 8) + k.page(x, y, z, c), KP(o)); },
    mono: function (x, y, s, o, w) { return part((w ? k.hi(x - 14, y - 8, w) : '') + k.mono(x, y, s), Object.assign({ cls: 'code' }, o)); },
    // code: lines of [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return h.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { return h.mono(x + 24, y + 94 + i * H, l[0], { on: l[1], now: l[2] || [], wait: l[3] || 0 }, w - 20); }).join(''); }
  };
  (function () { var part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, KP = h.KP, bold = 'font-weight:650', B = { s: bold };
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
  // the belt with gates of the opening, as a drawing for steps 5 and 17. n: the id; G: its place; o: which blocks
  k.belt = function (n, G) {
    var v = k.studio, c = function (x, y, z, m) { return Object.assign(v.on(G, { x: x, y: y, z: z || 0 }), m); }, BY = 60, TOP = BY - 11, GX = [-250, -20, 210];
    return { GX: GX, TOP: TOP, c: c, gate: function (i) { return c(GX[i], TOP - 66, 0); }, phone: function (i) { return c([366, 424, 482][i], TOP - 40, 0); }, box: function (x, m) { return c(x, TOP - 28, 0, m); },
      html: function (names) { return v.solid(n + 'b', '', 1040, 22, 'slate', { d: 130, r: 10 }) + names.map(function (q, i) { return v.solid(n + 'g' + i, q, 104, 132, 'violet', { d: 136, r: 14, fs: 26 }); }).join('') + [0, 1, 2].map(function (i) { return v.solid(n + 'h' + i, '', 46, 80, 'slate', { d: 20, r: 10 }) + v.solid(n + 's' + i, 'New', 46, 80, 'mint', { d: 20, r: 10, fs: 20 }); }).join(''); },
      base: function (th, at) { th.push([n + 'b', [[0, c(0, BY, 0)]]]); [0, 1, 2].forEach(function (i) { th.push([n + 'g' + i, at ? [[at[i][0], this.gate(i), 'drop', at[i][1], 700]] : [[0, this.gate(i)]]]); }, this); return th; } };
  };
  })();
  k.h = h;
})();
// no empty places: each object comes in at its word. Only a large sheet or window with its title is there from the start and fills up (o.late: 1 = not)
(function () {
  var h = KIT.h; h.slot = function () { return ''; };
})();

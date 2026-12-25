/* The helpers of this video: flat cards, windows, tables, code, arrows, and people and places in 3D. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var t = {
    B: B, KP: KP, RED: RED, at: at, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // times. O: from sentence b at word w, no highlight. N: the same with the highlight at that word. more: other highlights, off: the end
    O: function (b, w, off) { return { on: b, wait: w || 0, off: off }; },
    N: function (b, w, more, off) { return { on: b, wait: w || 0, off: off, now: [typeof w === 'string' ? b + w.replace(/[+-]\d+$/, '') : b].concat(more || []) }; },
    // from the start of the step, with highlights
    A: function (now, off) { return { on: 0, now: now || [], off: off }; },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    b: function (x, y, s, o, a) { return part(text(x, y, s, { s: bold, a: a }), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); }, ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // a straight arrow from (x1, y) to the tip x2, or from (x, y1) down or up to y2
    h: function (x1, x2, y, o, c, f) { var r = x2 > x1; return t.ar('M' + x1 + ',' + y + ' H' + (x2 + (r ? -12 : 12)), [x2, y], o, c, Object.assign({ a: r ? 0 : 180 }, f)); },
    v: function (x, y1, y2, o, c, f) { var r = y2 > y1; return t.ar('M' + x + ',' + y1 + ' V' + (y2 + (r ? -12 : 12)), [x, y2], o, c, Object.assign({ a: r ? 90 : -90 }, f)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(hl(m.x, y, m.w, m.h, 18) + m.s, KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(hl(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(hl(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a card with a coloured left edge; the first row is bold
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a small box with a sign: code, data, chat, serve, model
    box: function (x, y, w, s, icon, o) { return part(hl(x, y, w, 60) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="60" rx="12"/>' + k.icon(icon, x + 32, y + 30, 1.1) + text(x + 60, y + 38, s, B), KP(o)); },
    // code: lines [html, on, wait, now]
    code: function (x, y, w, title, lines, o, H) { H = H || 42; var w4 = k.work; return w4.ide(x, y, w, 76 + lines.length * H, title, { on: o.on, wait: o.wait, off: o.off, now: o.now }) + lines.map(function (l, i) { return w4.src(x + 12, y + 86 + i * H, w - 24, 0, l[0], { on: l[1] === undefined ? o.on : l[1], wait: l[2] || (l[1] === undefined ? o.wait : 0), now: l[3] || [], off: o.off }); }).join(''); },
    net: function (x, y, z, id, o, tag) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (tag ? label(x, y + 72 * z + 30, tag) : ''), o); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    badge: function (x, y, ok, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="1.8"/>' + (ok ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'), KP(o)); },
    bar: function (x, y, w, h, c, o, s, f) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(7, w / 2) + '" fill="' + (c || '#8DA3C4') + '"/>' + (s ? text(x + 16, y + h / 2 + 8, s, { s: bold + ';fill:' + (f || '#fff') }) : ''), KP(o)); },
    line: function (d, o, c, dash, w) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#C3CAD8') + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>', KP(o)); },
    // a phone from the front
    phone: function (x, y, w, h, o) { return part(hl(x, y, w, h, 26) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" style="stroke:#3A4F7E;stroke-width:2.4"/><path d="M' + (x + w / 2 - 26) + ',' + (y + 15) + ' h52" stroke="#B9C1D0" stroke-width="5" stroke-linecap="round"/>', KP(o)); },
    // 3D: g = { x, y, f }, the place of a room; u right and down, v right and up, z up
    room: function (name, g, U, V, o, f) { return part(k.under(g.x, g.y, U, V, g.f) + draw(name, g.x, g.y, g.f, f || {}), KP(o)); },
    thing: function (name, g, u, v, o, f, rx, z) { var p = at(g, u, v, z); return k.solid(draw(name, p[0], p[1], g.f, f || {}), o, rx ? halo(p[0], p[1], rx * g.f, rx * .45 * g.f) : ''); },
    who: function (who, g, u, v, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); }
  };
  k.z = t;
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

/* The helpers of this video: flat cards and people, and a bank.
   New objects (PRO.K): BankHall (the hall of a bank with a window and a board with rules), Safe, GlassWall (a low wall of glass), BankDesk (a desk with a coloured band; c), GreetStand (a high stand), Form (a flat payment form; sign: with a signature) */
(function () {
  var k = KIT, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, cyl = P.cyl, ln = P.stroke, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, r = P.r;
  var OAK = { t: '#EADCC8', l: '#D9C6AC', r: '#C3AD90' }, WHITE = { t: '#FFFFFF', l: '#E6EBF3', r: '#CBD5E4' }, STEEL = { t: '#A9B6CA', l: '#8493AE', r: '#6C7C99' };
  // ---- the hall of a bank: a window and a board with the printed rules on the back wall, a clock, and a wall with a door opening before the back office at the right
  K.BankHall = function (x, y, o) {
    var s = r(-112, 20, 58, 44, '#D6E2F0', { s: 1, rx: 1 }) + '<path d="M-83,20 V64" stroke="#F7F5F1" stroke-width="2"/>' + r(-114, 64, 62, 2.4, '#fff', { s: 1 });
    s += r(-36, 16, 46, 38, '#FFFFFF', { s: 1, w: .8, rx: 2 }) + r(-36, 16, 46, 6, '#5E9698', { rx: 1.6 }) + ln('M-30,29 H4 M-30,35 H-2 M-30,41 H4 M-30,47 H-8', '#5B7195', 1.6);
    var w = '', p = Q(x, y, -118, 56), q = Q(x, y, 118, 58);
    return P.room(x, y, 134, 76, 98, P.T.blue || P.T.sage, s, w, [-96, 40, -58, 0]) + P.plant(p[0], p[1]);
  };
  // ---- a safe with a round handle on its left side. o.open: the door stands open
  K.Safe = function (x, y, o) {
    var h = 44, f = r(-15, 5, 30, 33, '#93A2BC', { s: 1, w: .8, rx: 2 }) + '<circle cx="0" cy="21" r="8" fill="#F4F6FA" stroke="#4A5A7A" stroke-width="1.2"/><path d="M0,14.5 V27.5 M-6.5,21 H6.5" stroke="#4A5A7A" stroke-width="1.6" stroke-linecap="round"/><circle cx="0" cy="21" r="2.4" fill="#4A5A7A"/>' + r(-13.4, 9, 2.6, 7, '#4A5A7A', { rx: 1 }) + r(-13.4, 27, 2.6, 7, '#4A5A7A', { rx: 1 });
    return P.shadow(x, y, -20, 20, -16, 16) + box(x, y, -19, 19, -15, 15, 0, h, STEEL) + g(P.onU(x, y, -15, h), f);
  };
  // ---- a desk of the bank: a white front with a coloured band, an oak top. o.c: the colour of the band
  K.BankDesk = function (x, y, o) {
    o = o || {}; var c = o.c || '#8DA3C4', w = o.w || 30;
    return P.shadow(x, y, -w - 3, w + 3, -12, 12) + box(x, y, -w, w, -9, 9, 0, 27, WHITE) + g(P.onU(x, y, -9, 27), r(-w + 3, 5, w * 2 - 6, 5, c, { rx: 1.2 })) + box(x, y, -w - 3, w + 3, -12, 12, 27, 30, OAK);
  };
  // ---- the high stand of the greeter
  K.GreetStand = function (x, y) { return P.shadow(x, y, -10, 10, -8, 8) + box(x, y, -7, 7, -5, 5, 0, 30, WHITE) + box(x, y, -10, 10, -8, 8, 30, 33, OAK); };
  // ---- a low wall of glass in front of the back office. It lies along v
  K.GlassWall = function (x, y) { return box(x, y, -1.6, 1.6, -36, 36, 0, 12, WHITE) + '<g opacity=".55">' + box(x, y, -1, 1, -36, 36, 12, 52, { t: '#DDE8F4', l: '#C9D8EA', r: '#D6E3F1' }) + '</g>' + box(x, y, -1.6, 1.6, -36, 36, 52, 54.5, STEEL); };
  // ---- a payment form that lies flat. o.sign: with a signature; o.bad: with a red mark
  K.Form = function (x, y, o) {
    o = o || {}; var q = function (u, v, z) { return Q(x, y, u, v, z); }, l = function (a, v, b, c, w) { return ln('M' + pt(q(a, v, .4)) + ' L' + pt(q(b, v, .4)), c || '#8A9BB8', w || 1.1); };
    return P.face([q(-10, -7, 0), q(10, -7, 0), q(10, 7, 0), q(-10, 7, 0)], '#FFFFFF', { w: .9 }) + P.face([q(-10, 4.6, .2), q(10, 4.6, .2), q(10, 7, .2), q(-10, 7, .2)], '#5E9698', { w: .4 }) + l(-7, 1.8, 6) + l(-7, -.8, 2) + (o.sign ? l(-1, -4.2, 7, '#2C4273', 2) : l(-1, -4.2, 7, '#C3CAD8', 1));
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
  // ---- the people and the bank of this video
  t.ZOE = k.CAST.Zoe;
  t.GR = { top: '#5E7A6B', topD: '#4A6256', hair: '#6E4A33', cut: 'bob', pants: '#4A5265', pantsD: '#3B4254' };
  t.IN = { top: '#8C6E94', topD: '#705876', hair: '#C9A36B', cut: 'crop', pants: '#4A5265', pantsD: '#3B4254' };
  t.CL = { top: '#A9744F', topD: '#8C5D3D', hair: '#2F2624', cut: 'bun', skin: '#A97C5F', skinD: '#946A50', pants: '#4A5265', pantsD: '#3B4254' };
  t.BO = { top: '#46597F', topD: '#384868', hair: '#8D8A88', cut: 'crop', glasses: 1, pants: '#3F4759', pantsD: '#333A49' };
  t.Y = { x: 440, y: 426, f: 1.5 }; t.at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [t.Y.x + t.Y.f * q[0], t.Y.y + t.Y.f * q[1]]; };
  t.room = function (o) { return part(draw('BankHall', t.Y.x, t.Y.y, t.Y.f, {}), KP(o)); };
  t.put = function (name, u, v, z, m, o, f, id, hw) { var p = t.at(u, v, z), M = t.Y.f * m; return part((id ? '<g id="' + id + '">' : '') + halo(p[0], p[1], (hw || 28) * M, (hw || 28) * M * .48) + draw(name, p[0], p[1], M, f || {}) + (id ? '</g>' : ''), KP(o)); };
  // the bank of steps 4, 5 and 11: o has the options of each part
  t.place = function (o) {
    var z = { on: 0 };
    return t.room(z) + t.put('Figure', -62, 60, 0, .86, o.info || z, t.IN) + t.put('BankDesk', -62, 38, 0, .95, o.info || z, { c: '#A394B8' }, 0, 34) + t.put('Figure', 12, 60, 0, .86, o.clerk || z, t.CL) + t.put('BankDesk', 12, 38, 0, .95, o.clerk || z, { c: '#5E9698' }, 0, 34)
      + t.put('GlassWall', 56, 38, 0, 1, z, {}, 0, 6) + t.put('Safe', 108, 52, 0, 1, o.safe || z, {}, 0, 26) + t.put('Figure', 86, 22, 0, .86, o.back || z, t.BO) + t.put('Figure', -110, -6, 0, .86, o.greet || z, t.GR) + t.put('GreetStand', -92, -22, 0, .95, o.greet || z, {}, 0, 14);
  };
  t.pin = function (x, y, s, at, o) { return part(k.label(x, y, s, at, {}), o); };
  t.answer = function (x, y, s, o, fill) { var m = k.msg(x, y, s, { fill: fill || '#F0EDE6' }); return part(hl(m.x, m.y || y, m.w, m.h, 18) + m.s, KP(o)); };
  t.BADT = 'font-weight:650;fill:#8E4636'; t.OKT = 'font-weight:650;fill:#4C7A57';
  t.ask = function (right, y, s, o) { return part(k.msg(0, y, s, { right: right }).s, KP(o)); };
  // a result: green or red
  t.res = function (x, y, s, ok, o) { var w = k.tw(s) + 40; return part(hl(x, y, w, 46, 12) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" rx="10" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? k.GREEN : t.RED) + '" stroke-width="1.8"/>' + text(x + w / 2, y + 31, s, { a: 'middle', s: ok ? t.OKT : t.BADT }), KP(o)); };
  // the chip of a source below an answer
  t.src = function (x, y, s, o) { var w = k.tw(s) + 58; return part(hl(x, y, w, 44, 10) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="9" fill="#F3EFF7" stroke="#A394B8" stroke-width="1.6"/>' + k.page(x + 24, y + 22, .6) + text(x + 44, y + 30, s), KP(o)); };
  // an empty place with a broken line
  t.dash = function (x, y, w, h, s, o, c) { return part(hl(x, y, w, h, 12) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="none" stroke="' + (c || t.RED) + '" stroke-width="2.2" stroke-dasharray="8 7"/>' + text(x + w / 2, y + h / 2 + 8, s, { a: 'middle', s: bold }), KP(o)); };
  // a thumb: down or up
  t.thumb = function (x, y, up, o, c) { return part('<circle class="halo" cx="' + x + '" cy="' + y + '" r="30"/><circle cx="' + x + '" cy="' + y + '" r="21" fill="#fff" stroke="' + (c || '#AEB8CB') + '" stroke-width="2"/><path transform="translate(' + x + ' ' + y + ') scale(' + (up ? 1 : -1) + ')" d="M-9,-1 h4 v9 h-4 Z M-4,7.6 V-1.4 L0,-9.6 q3.4,.4 2.6,4 L2,-2.6 h5.4 q2,.4 1.6,2.4 l-1.6,6 q-.6,1.8 -2.4,1.8 Z" fill="' + (c || '#5B7195') + '"/>', KP(o)); };
  (function () { var part = k.part, text = k.text, label = k.label, arrow = k.arrow, NAVY = k.NAVY, GREEN = k.GREEN, KP = k.work.KP, bold = 'font-weight:650', B = { s: bold };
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
  // the plan of the opening, for step 17: three boxes, a gate of code and Pay
  // the sign above its word, for a narrow block
  k.known3 = function (name, t, z) { return '<svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="display:block;margin:0 auto 8px;overflow:visible">' + k.known(name, 0, 0, 24) + '</svg>' + t; };
  k.plan = function (n, G) {
    var v = k.studio, c = function (x, y, z, m) { return Object.assign(v.on(G, { x: x, y: y, z: z || 0 }), m); }, BX = [-300, -110, 80];
    return { c: c, BX: BX, top: -49 - 27, html: v.solid(n + 'f', '', 1000, 20, 'slate', { d: 190, r: 14 }) + ['Router', 'Agent', 'Request'].map(function (q, i) { return v.solid(n + 'b' + i, i < 2 ? k.signed(['router', 'agent'][i], q, 23) : q, 170, 98, ['sky', 'violet', 'slate'][i], { d: 120, r: 16, fs: 28 }); }).join('') + v.solid(n + 'g', k.known3('source', 'Executor', 40), 150, 170, 'mint', { d: 140, r: 14, fs: 28 }) + v.solid(n + 'y', 'Pay', 150, 60, 'slate', { d: 110, r: 14, fs: 28 }),
      base: function () { return [[n + 'f', [[0, c(0, 60, 0)]]], [n + 'g', [[0, c(262, -36, 0)]]], [n + 'y', [[0, c(428, 19, 0)]]]].concat(BX.map(function (x, i) { return [n + 'b' + i, [[0, c(x, 0, 0)]]]; })); } };
  };
  })();
  k.w = t;
})();

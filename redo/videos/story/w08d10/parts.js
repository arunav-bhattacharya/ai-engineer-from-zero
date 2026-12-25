/* The world of Zoe at home: the entrance of the house and the kitchen of the flat; close-ups of the four places of a name; flat cards for the four places of a fact in the app.
   New objects (PRO.K): HouseEntry {} (the front door, a bell panel, six letter boxes), FlatKitchen {} (Kitchen with a list and a plan on its board).
   Flat close-ups (KIT.f8): bell, post, list, plan: {name: 'on' | 'off'} for the row of Isabel. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, ln = P.stroke, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  // ---- the entrance of a house: the front door, a panel with three bells, six letter boxes, a house number and a notice at the left
  K.HouseEntry = function (x, y) {
    var g, w, i, j;
    g = r(-59, 16, 52, 78, '#C9B08F', { s: 1 }) + r(-55, 20, 44, 74, '#A06353', { s: 1, w: .8 }) + r(-49, 26, 32, 30, '#E4ECF6', { s: 1, rx: 1 }) + ln('M-33,26 V56', '#C9B08F', 1.6) + r(-49, 62, 32, 26, '#B4796A', { rx: 1 }) + '<circle cx="-15.4" cy="60" r="2" fill="#F1E8DC"/>';
    g += P.hang(2, 38, 16, 30, 1.4) + r(2, 38, 16, 30, '#D5DAE4', { s: 1, rx: 1.2 }); for (i = 0; i < 3; i++) g += r(4, 41 + i * 8.6, 8, 5.4, '#fff', { s: 1 }) + '<circle cx="15" cy="' + n(43.7 + i * 8.6) + '" r="1.5" fill="#2C4273"/>';
    g += P.hang(30, 32, 56, 38, 1.6) + r(30, 32, 56, 38, '#7F92AF', { s: 1, rx: 1.4 }); for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) g += r(32.4 + i * 17.8, 34.4 + j * 17.2, 16, 15.4, '#C9D3E6', { s: 1 }) + r(34.6 + i * 17.8, 36.6 + j * 17.2, 11.6, 2, '#46536E') + r(36 + i * 17.8, 42.4 + j * 17.2, 9, 4, '#fff');
    w = r(-34, 22, 24, 20, '#2C4273', { s: 1, rx: 2 }) + '<text x="-22" y="37" text-anchor="middle" style="font-size:14px;font-weight:700;fill:#fff">14</text>' + P.hang(8, 22, 34, 44, 2) + r(8, 22, 34, 44, '#F6F8FB', { s: 1, rx: 1.4 }) + r(12, 27, 26, 14, '#C9D3E6', { s: 1 }) + ln('M12,47 h26 M12,52 h26 M12,57 h16', '#A9B5CD', 1.8);
    return P.room(x, y, 98, 62, 96, T.blue, g, w, null, { ground: 'tile' }) + P.face([Q(x, y, -58, 40, .4), Q(x, y, -10, 40, .4), Q(x, y, -10, 58, .4), Q(x, y, -58, 58, .4)], '#B3BBCB', { w: .9 });
  };
  // ---- the kitchen of the flat: the board has a list and a plan
  K.FlatKitchen = function (x, y) {
    var s = '', i; s += r(-44, 24, 32, 38, '#FDFBF5', { s: 1 }) + ln('M-39,30 h16', '#5E9698', 2.4) + r(-4, 24, 32, 38, '#FDFBF5', { s: 1 }) + ln('M1,30 h18', '#A394B8', 2.4);
    for (i = 0; i < 3; i++) s += ln('M-39,' + (38 + i * 7) + ' h9 m4,0 h10', '#8793AC', 1.5); for (i = 0; i < 4; i++) s += ln('M1,' + (37 + i * 6) + ' h6 m4,0 h12', '#8793AC', 1.5);
    s += '<circle cx="-28" cy="25" r="1.7" fill="#C07F6E"/><circle cx="12" cy="25" r="1.7" fill="#C07F6E"/>';
    return K.Kitchen(x, y) + '<g transform="' + P.onV(x, y, -118, 100) + '">' + s + '</g>';
  };
  var t = {
    B: B, bold: bold, KP: KP, at: at, R: { x: 345, y: 392, f: 1.62 }, TEAL: '#5E9698', PLUM: '#A394B8', OLIVE: '#8E9F66', BLUE: '#8DA3C4', RED: '#C07F6E',
    CARL: { top: '#7088A8', topD: '#58708F', hair: '#B5834F', cut: 'short', wears: 'tee', pants: '#5A5046', pantsD: '#483F38' },
    LORD: { top: '#7A6A58', topD: '#625444', hair: '#A9A6A2', cut: 'short', wears: 'jumper', pants: '#454C5E', pantsD: '#383E4E' },
    HELP: { top: '#5E9698', topD: '#47787B', hair: '#5B3A2A', cut: 'pony', wears: 'shirt', pants: '#3F4B66', pantsD: '#323D56' },
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    man: function (o2, x, y, z, o, f, name) { return k.solid(draw(name || 'Figure', x, y, z, Object.assign({}, o2, f)), o, halo(x, y, 30 * z, 14 * z)); },
    zoe: function (x, y, z, o, f) { return t.man(k.CAST.Zoe, x, y, z, o, f); },
    room: function (name, o, g) { g = g || t.R; return part(draw(name, g.x, g.y, g.f, {}), KP(o)); },
    thing: function (name, p, z, o, f) { return k.solid(draw(name, p[0], p[1], z, f || {}), o, halo(p[0], p[1], 26 * z, 12 * z)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    hl: function (x, y, w, h, bad) { return '<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>'; },
    paper: function (x, y, w, h, title, c, o) { return part(t.hl(x, y, w, h) + k.paper(x, y, w, h, title, c), KP(o)); },
    txt: function (x, y, s, o, q) { return part([].concat(s).map(function (l, i) { return text(x, y + i * 33, l, q || {}); }).join(''), KP(o)); },
    lit: function (x, y, w, h, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>', KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(t.hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    ar: function (d, tip, o, a, c) { return part(arrow(d, tip, c || NAVY, { a: a || 0 }), Object.assign({}, o, { cls: 'draw keep' })); },
    lab: function (x, y, s, o, right) { return part(label(0, y, s, null, right ? { right: x } : { left: x }), o); },
    big: function (x, y, s, o, a) { return part('<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:36px;font-weight:650">' + s + '</text>', KP(o)); },
    badge: function (x, y, ok, o, z) { return part(k.cell(x, y, ok ? 'ok' : 'bad', z || 38), KP(o)); },
    model: function (x, y, z, id, o, name) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (name ? text(x, y + 74 * z + 26, name, { a: 'middle', s: bold }) : ''), KP(o)); },
    // ---- close-ups of the four places in the flat. Each one: the frame (o) and one part for each name; iz = the options of the row of Isabel (0: she is not on it)
    bell: function (x, y, names, o, iz, w) { w = w || 236; var h = 74 + names.length * 48; return part(t.hl(x, y, w, h) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#D5DAE4" stroke="#8792A8" stroke-width="1.4"/>' + text(x + 20, y + 36, 'Bell', B), KP(o)) + names.map(function (q, i) { var Y = y + 54 + i * 48, z = q === 'Isabel' && iz; return part('<rect x="' + (x + 16) + '" y="' + Y + '" width="' + (w - 74) + '" height="38" rx="6" fill="#fff" stroke="#A9B2C4" stroke-width="1.2"/><circle cx="' + (x + w - 32) + '" cy="' + (Y + 19) + '" r="13" fill="#F3F6FA" stroke="#8792A8" stroke-width="1.6"/><circle cx="' + (x + w - 32) + '" cy="' + (Y + 19) + '" r="6" fill="#2C4273"/>', KP(o)) + t.txt(x + 30, Y + 27, q, z ? Object.assign({}, o, iz) : o); }).join(''); },
    post: function (x, y, names, o, iz, w) { w = w || 236; var h = 86 + names.length * 34; return part(t.hl(x, y, w, h) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#C9D3E6" stroke="#7F92AF" stroke-width="1.4"/>' + text(x + 20, y + 33, 'Letter box', B) + '<rect x="' + (x + 18) + '" y="' + (y + 46) + '" width="' + (w - 36) + '" height="10" rx="4" fill="#46536E"/><rect x="' + (x + 18) + '" y="' + (y + 68) + '" width="' + (w - 36) + '" height="' + (names.length * 34 + 6) + '" rx="6" fill="#fff" stroke="#A9B2C4" stroke-width="1.2"/>', KP(o)) + names.map(function (q, i) { return t.txt(x + 32, y + 95 + i * 34, q, q === 'Isabel' && iz ? Object.assign({}, o, iz) : o); }).join(''); },
    list: function (x, y, names, o, iz, w, title) { w = w || 236; var h = 80 + names.length * 42, no = { Zoe: '... 214', Carl: '... 507', Isabel: '... 388' }; return t.paper(x, y, w, h, title || 'Flatmates', t.TEAL, o) + names.map(function (q, i) { return part(text(x + 26, y + 98 + i * 42, q) + (title ? '' : text(x + w - 24, y + 98 + i * 42, no[q], { a: 'end', c: 'k' })), KP(q === 'Isabel' && iz ? Object.assign({}, o, iz) : o)); }).join(''); },
    plan: function (x, y, rows, o, w, title, step) { w = w || 236; var h = 80 + rows.length * 38; return t.paper(x, y, w, h, title || 'Cleaning plan', t.PLUM, o) + rows.map(function (q, i) { return part(text(x + 26, y + 96 + i * 38, q[0], { c: 'k' }) + text(x + w - 26, y + 96 + i * 38, q[1], { a: 'end', s: q[1] === 'Bella' ? bold : '' }), KP(step ? Object.assign({}, o, { wait: (typeof o.wait === 'string' ? k.when(o.on, o.wait, 0) : o.wait || 0) + 300 + i * step }) : o)); }).join(''); },
    OLD: [['3 March', 'Bella'], ['10 March', 'Carl'], ['17 March', 'Zoe'], ['24 March', 'Bella'], ['31 March', 'Carl']], NEW: [['10 March', 'Carl'], ['17 March', 'Zoe'], ['24 March', 'Carl'], ['31 March', 'Zoe']],
    // ---- the four places in the app: 0 note, 1 old chat, 2 saved answer, 3 summary; the same colours and the same order in each step
    APP: [['Note', '#8DA3C4'], ['Old chat', '#5E9698'], ['Saved answer', '#8E9F66'], ['Summary', '#A394B8']],
    SAYS: [['address:', '12 Mill Lane, above', 'the old bakery'], ['My address is', '12 Mill Lane, above', 'the old bakery.'], ['From your notes:', 'address: 12 Mill Lane,', 'above the old bakery.'], ['They provided their', 'address at', '12 Mill Lane ...']],
    G: [[480, 118], [864, 118], [480, 366], [864, 366]], GW: 320, GH: 184,
    place: function (i, o, says) { var g = t.G[i], z = t.APP[i]; return part(t.hl(g[0], g[1], t.GW, t.GH) + k.paper(g[0], g[1], t.GW, t.GH, z[0], z[1]) + (says || t.SAYS[i]).map(function (q, j) { return text(g[0] + 26, g[1] + 95 + j * 33, q); }).join(''), KP(o)); }
  };
  k.f8 = t;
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
  // the four places of a fact as boxes of glass. at: where the centre of each box stands. t = the camera angle of all boxes
  k.four = { T: { rx: -8, ry: -10 }, AT: { chat: [232, 372], note: [640, 238], sum: [640, 488], ans: [1050, 238] }, NAME: { chat: 'Old chat', note: 'Notes', sum: 'Summary', ans: 'Saved answers' },
    P: function (q) { return Object.assign({ x: q[0], y: q[1] }, k.four.T); }, IN: function (q, m) { return k.studio.on(k.four.P(q), Object.assign({ x: 0, y: 0, z: -14 }, m)); } };
})();

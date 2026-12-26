/* The places and the small parts of this video: Emma's café with a guest at his table, the dishes, the menu boards, the slider, token rows.
   PRO.K: Cafe, CafeTable, CafeChair, Seated, Waiter, Dish (soup | pasta | salad | pie), Board. Other videos of Emma can use them. */
(function () {
  'use strict';
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, W = P.W, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL;
  var draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = { s: 'font-weight:650' };
  var line = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var edge = function (w) { return ' stroke="' + HL + '" stroke-opacity=".55" stroke-width="' + P.lw(w || 1) + '" stroke-linejoin="round"'; };
  // a flat disc on a floor or a table, radius a in floor units
  function disc(x, y, a, f, w) { return '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(a * 1.414) + '" ry="' + n(a * .707) + '" fill="' + f + '"' + (w === 0 ? '' : edge(w)) + '/>'; }

  // ---- a menu board on two legs, seen from the front: flat, with lines of text on it
  function board(x, y, w, h, title, lines, o) { return '<path d="M' + (x + 26) + ',' + (y + h - 6) + ' l-9,30 M' + (x + w - 26) + ',' + (y + h - 6) + ' l9,30" stroke="#A9937A" stroke-width="7" stroke-linecap="round"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + OAK.l + '" stroke="#A9937A" stroke-width="1.4" filter="url(#lift)"/><rect class="hlb" x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" rx="5" fill="#46536E"/>' + (title ? '<text x="' + (x + w / 2) + '" y="' + (y + 42) + '" text-anchor="middle" style="fill:#C9D3E6;font-size:21px">' + title + '</text>' : ''); }
  function chalk(x, y, lines) { return lines.map(function (t, i) { return '<text x="' + x + '" y="' + (y + i * 31) + '" text-anchor="middle" style="fill:#fff;font-weight:600">' + t + '</text>'; }).join(''); }

  // ---- the place of the café steps
  var F = 1.44, CX = 396, CY = 398, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var GUEST = { top: '#6E86AB', topD: '#5A7196', hair: '#5B5F6B', pants: '#4A4F5E', pantsD: '#3B404E' }, OTHER = { top: '#A394B8', topD: '#84749B', hair: '#6B4A35', long: 1 };
  var g0 = at(6, -42), t0 = [g0[0] + 33 * F, g0[1] + 1.5 * F], e0 = at(-66, -2), t2 = at(86, 14), g2 = [t2[0] + 33 * F, t2[1] + 1.5 * F], WAY = [at(-6, 30), [t0[0] + 26, t0[1] - 34], [t2[0] - 38, t2[1] - 12]];
  var seat = function (x, y, s, who) { return draw('Chair', x + 10 * s, y - 8 * s, s) + draw('Figure', x + 10 * s, y + 6.8 * s, s, Object.assign({ sit: 1, pose: 'type' }, who)) + draw('Desk', x, y, s); };
  var DN = { soup: 'Soup', pasta: 'Pasta', salad: 'Salad', pie: 'Pie' };
  var C2 = k.c2 = {
    F: F, at: at, g0: g0, t0: t0, e0: e0, GUEST: GUEST, OTHER: OTHER, B: B, board: board, chalk: chalk, WAY: WAY, DN: DN, LIST: ['soup', 'pasta', 'salad', 'pie'],
    room: function (o) { return part(draw('Cafe', CX, CY, F), Object.assign({ cls: 'keep' }, o)); },
    guest: function (o, pose) { return part(halo(g0[0] + 16 * F, g0[1] + 2, 64, 29) + draw('Figure', g0[0] + 4, g0[1] - 2, F, Object.assign(pose ? { pose: pose } : {}, GUEST)) + draw('CafeTable', t0[0], t0[1], F), o); },
    dish: function (name, o, id) { return part((id ? '<g id="' + id + '">' : '') + draw('Dish', t0[0] - 1, t0[1] - 28 * F, F, { dish: name, steam: name === 'soup' || name === 'pie' }) + (id ? '</g>' : ''), Object.assign({ cls: 'keep plain' }, o)); },
    cGuest: function (o, t) { return part(label(0, 606, t || 'Guest', [g0[0] + 12, g0[1] + 4], { left: 270, from: [300, 586] }), o); },
    emma: function (o, pose, dish) { return part(halo(e0[0], e0[1], 40, 19) + draw('Figure', e0[0], e0[1], F, Object.assign({ pose: pose || 'stand' }, k.CAST.Emma)) + (dish ? draw('Dish', e0[0] + 23 * F, e0[1] - 51 * F, F * .9, { dish: dish, steam: 1 }) : ''), o); },
    cEmma: function (o) { return part(label(0, 606, 'Emma', [e0[0], e0[1] + 2], { left: 130, from: [170, 586] }), o); },
    table2: function (o) { return part(halo(t2[0] + 24, t2[1] + 2, 70, 30) + draw('CafeTable', t2[0], t2[1], F) + draw('Seated', g2[0], g2[1], F, { flip: 1, who: OTHER }), Object.assign({ cls: 'keep' }, o)); },
    cTable2: function (o) { return part(label(0, 606, 'Another table', [t2[0], t2[1] + 4], { left: 392, from: [500, 586] }), o); },
    waiter: function (id, o) { return part('<g id="' + id + '">' + halo(0, 0, 36, 17) + draw('Waiter', 0, 0, F, { dish: 'pie' }) + '</g>', Object.assign({ cls: 'plain' }, o)); },
    // the guest alone, without the room, for a place next to the software
    solo: function (x, y, z, o, dish) { return part(halo(x + 16 * z, y + 2, 46 * z, 20 * z) + draw('Seated', x, y, z, { who: GUEST }) + draw('CafeTable', x + 33 * z, y + 1.5 * z, z) + (dish ? draw('Dish', x + 33 * z, y - 26.5 * z, z, { dish: dish, steam: 1 }) : ''), o); },
    laptop: function (x, y, z, o) { return part(halo(x + 2, y + 4, 58 * z, 29 * z) + seat(x, y, z, k.CAST.Emma), o); },
    // the menu with his last ten visits, as it stands at the end of step 2 (steps 2 and 6)
    visits: [5, 2, 2, 1],
    sign: function (x, y, d, z) { return draw('Dish', x, y, z || 1.5, { dish: d }); },
    // a board with a ring that lights up. L: the lines, id of the time in o2
    menu: function (x, y, w, h, title, o) { return part(board(x, y, w, h, title) + '<rect class="ring" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="12"/>', Object.assign({ cls: 'keep' }, o)); },
    write: function (cx, y, L, o) { return part(chalk(cx, y, L), Object.assign({ cls: 'keep' }, o)); },
    // a clock that shows how much time he has: f = the part of the hour
    clock: function (x, y, R, f) { var a = f * 6.2832 - 1.5708, e = [x + R * .78 * Math.cos(a), y + R * .78 * Math.sin(a)], s = R * .78; return '<circle cx="' + x + '" cy="' + y + '" r="' + R + '" fill="#fff" stroke="#8793AC" stroke-width="1.8"/>' + (f >= 1 ? '<circle cx="' + x + '" cy="' + y + '" r="' + s + '" fill="#A9B5CD"/>' : '<path d="M' + x + ',' + y + ' V' + n(y - s) + ' A' + n(s) + ',' + n(s) + ' 0 ' + (f > .5 ? 1 : 0) + ' 1 ' + n(e[0]) + ',' + n(e[1]) + ' Z" fill="#A9B5CD"/>') + '<path d="M' + x + ',' + n(y - R + 4) + ' V' + y + '" stroke="#2C4273" stroke-width="2" stroke-linecap="round"/>'; },
    // tokens as cards
    toks: function (x, y, L, g) { return k.words(x, y, L, { gap: g === undefined ? 7 : g, pad: 22 }); },
    // the temperature as a slider from x to x + w: ticks [[value, share of the way]]; the knob is a part of its own (id)
    rail: function (x, y, w, T, o) { return part('<path d="M' + x + ',' + y + ' H' + (x + w) + '" stroke="#C3CAD8" stroke-width="6" stroke-linecap="round"/>' + T.map(function (q) { return '<circle cx="' + (x + w * q[1]) + '" cy="' + y + '" r="5" fill="#8793AC"/>'; }).join(''), Object.assign({ cls: 'keep' }, o)); },
    knob: function (x, y, t) { return '<circle cx="' + x + '" cy="' + y + '" r="12" fill="' + NAVY + '" stroke="#fff" stroke-width="3"/>' + (t ? text(x, y - 22, t, { a: 'middle', s: 'font-weight:650' }) : ''); },
    // one row of a bar chart in a sheet: name, share of 100, the text at its end; the pale track is 100
    share: function (x, y, nx, tw, name, v, t, o, lo) { return part(text(x, y + 8.2, name) + '<rect x="' + (x + nx) + '" y="' + (y - 14) + '" width="' + tw + '" height="28" rx="5" fill="#EEF0F4"/>' + (v ? '<rect class="bar" x="' + (x + nx) + '" y="' + (y - 14) + '" width="' + Math.max(3, tw * v / 100) + '" height="28" rx="5"/>' : '') + text(x + nx + tw + 12, y + 8.2, t), o); }
  };
})();

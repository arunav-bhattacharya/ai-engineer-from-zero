/* The helpers of this video: the rehearsal room of the choir with the table of Olivia, a list of costs, receipts, an envelope, ids, flat cards.
   New objects: ChoirRoom, ChoirPiano (the shape of Piano of the store), MoneyTable. Also used: Figure */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, onU = P.onU, shadow = P.shadow, line = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', WOOD = { t: '#B98A6A', l: '#A5785A', r: '#855C44' };
  var g = function (m, s) { return '<g transform="' + m + '">' + s + '</g>'; }, pt = function (q) { return n(q[0]) + ',' + n(q[1]); };

  // ---- an upright piano against the back wall; its keys look at us. (x, y): the middle of its floor
  K.ChoirPiano = function (x, y) {
    var s = shadow(x, y, -32, 32, -20, 9), i, w = '', q = Q(x, y, 0, -14, 25.4), R = Q(q[0], q[1], 1, 0, 0);
    s += box(x, y, -30, 30, -8, 8, 0, 46, WOOD, { R: 2.4 }) + g(onU(x, y, -8, 46), r(-25, 6, 50, 12, '#C49A7C', { s: 1, w: .6, rx: 1.4 }) + r(-25, 31, 50, 10, '#B0805F', { s: 1, w: .6, rx: 1.4 }) + r(-9, 5, 18, 12, '#fff', { s: 1, w: .6, rx: .8 }) + line('M0,5.4 V16.6 M-6.6,9 h4.4 M-6.6,12 h4.4 M2.4,9 h4.4 M2.4,12 h4.4', '#9FB0CC', .8));
    [-26, 26].forEach(function (u) { s += box(x, y, u - 2, u + 2, -19, -15, 0, 20, WOOD, { R: 1 }); });
    s += box(x, y, -30, 30, -20, -8, 20, 25, WOOD, { R: 1.6 });
    for (i = 0; i < 14; i++) w += face([Q(x, y, -26 + i * 3.72, -18.6, 25.3), Q(x, y, -22.6 + i * 3.72, -18.6, 25.3), Q(x, y, -22.6 + i * 3.72, -10, 25.3), Q(x, y, -26 + i * 3.72, -10, 25.3)], '#fff', { R: .3 });
    for (i = 0; i < 13; i++) if (i % 7 !== 2 && i % 7 !== 6) w += face([Q(x, y, -23.4 + i * 3.72, -15, 25.7), Q(x, y, -21.4 + i * 3.72, -15, 25.7), Q(x, y, -21.4 + i * 3.72, -10, 25.7), Q(x, y, -23.4 + i * 3.72, -10, 25.7)], '#2B3750', { R: .2 });
    return s + w;
  };
  // ---- the room where the choir sings: a piano, a window, a poster of the concert, a plant
  K.ChoirRoom = function (x, y) {
    var U = 112, V = 72, H = 98, b, w, p = Q(x, y, -46, 58), q = Q(x, y, 96, 56);
    b = r(4, 18, 34, 42, '#fff', { s: 1, w: .8, rx: 1.4 }) + r(7, 21, 28, 36, '#CFD3E8', { rx: 1 }) + line('M17,46 V30 l10,-3 V43', '#2C4273', 1.8) + '<ellipse cx="14.6" cy="46.4" rx="2.9" ry="2.2" fill="#2C4273"/><ellipse cx="24.6" cy="43.4" rx="2.9" ry="2.2" fill="#2C4273"/>' + r(54, 26, 40, 30, '#D9C3A2', { s: 1, w: .8, rx: 1.6 }) + [[58, 30, '#fff'], [73, 30, '#E3C9C0'], [58, 43, '#C6DAD8'], [73, 43, '#fff']].map(function (a) { return r(a[0], a[1], 12, 9.6, a[2], { s: 1, w: .5, rx: .8 }); }).join('');
    w = P.view(-44, 20, 64, 40, 2, { green: 1 });
    return P.room(x, y, U, V, H, T.plum, b, w, [-36, 74, -50, 20]) + K.ChoirPiano(p[0], p[1]) + P.plant(q[0], q[1]);
  };
  // ---- the table of Olivia: she sits behind it and looks to the left. o.env: the envelope lies on it, o.list: the list lies on it
  K.MoneyTable = function (x, y, o) {
    o = o || {}; var p = Q(x, y, 4, 16), s = shadow(x, y, -36, 36, -15, 15), W = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' }, z = 28.3, sh = function (u0, u1, v0, v1, f, h) { return face([Q(x, y, u0, v0, h || z), Q(x, y, u1, v0, h || z), Q(x, y, u1, v1, h || z), Q(x, y, u0, v1, h || z)], f, { R: 1 }); };
    if (o.who) s += g('translate(' + n(p[0]) + ' ' + n(p[1] + 11) + ')', K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type', flip: 1 }, o.who)));
    s += box(x, y, -33, -28, -11, 11, 0, 25, W) + box(x, y, 28, 33, -11, 11, 0, 25, W) + box(x, y, -36, 36, -14, 14, 25, 28, OAK);
    if (o.env) s += sh(12, 30, -8, 7, '#EAD3AE') + line('M' + pt(Q(x, y, 12.6, 6.6, z)) + ' L' + pt(Q(x, y, 21, -1.6, z)) + ' L' + pt(Q(x, y, 29.4, 6.6, z)), '#B08F5E', 1);
    if (o.list) { s += sh(-22, -6, -9, 9, '#fff'); [5, 1.6, -1.8, -5.2].forEach(function (v) { s += line('M' + pt(Q(x, y, -19.6, v, z)) + ' L' + pt(Q(x, y, -8.6, v, z)), '#A7B0C2', 1); }); }
    return s;
  };

  var A = { x: 330, y: 404, f: 1.22 }, at = function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; };
  var SINGER = { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'short', skin: '#A97C5F', skinD: '#946A50', wears: 'shirt', pants: '#5B6478', pantsD: '#4A5265' };
  var OTHER = { top: '#C48C7D', topD: '#A06F60', hair: '#C2A27E', cut: 'pony', wears: 'tee', pants: '#4A5568', pantsD: '#3A4456' };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, A: A, SINGER: SINGER, OTHER: OTHER,
    room: function (o) { return part(draw('ChoirRoom', A.x, A.y, A.f), KP(o)); },
    // Olivia behind her table. f: env, list
    olivia: function (o, f) { var p = at(A, 48, 2); return k.solid(draw('MoneyTable', p[0], p[1], A.f, Object.assign({ who: k.CAST.Olivia, env: 1, list: 1 }, f)), o, halo(p[0], p[1] + 6, 54 * A.f, 27 * A.f)); },
    singer: function (o, f, who) { var p = at(A, -22, -26); return k.solid(draw('Figure', p[0], p[1], A.f, Object.assign({ pose: 'stand' }, who || SINGER, f)), o, halo(p[0], p[1], 30 * A.f, 14 * A.f)); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    small: function (x, y, s, a) { return k.note(x, y, s, a); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // an id in the letters of code; (x, y): its left edge and its middle. The width is t.iw(id)
    iw: function (id) { return id.length * 13.8 + 22; },
    id: function (x, y, id, o, bad) { return part('<rect class="card" x="' + x + '" y="' + (y - 19) + '" width="' + t.iw(id) + '" height="38" rx="8"' + (bad ? ' style="fill:#F4E2DD;stroke:' + RED + '"' : '') + '/><text class="mono" x="' + (x + 11) + '" y="' + (y + 8) + '"' + (bad ? ' style="fill:#8E4636"' : '') + '>' + id + '</text>', KP(o)); },
    // the list of costs: columns cost, amount, number of the receipt
    LX: 650, LW: 530,
    list: function (y, h, o, x, w) { return t.paper(x || t.LX, y, w || t.LW, h, 'Travel costs', '#84749B', o); },
    cost: function (y, a, b, o, x, w) { x = x || t.LX; w = w || t.LW; return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 29) + '" width="' + (w - 24) + '" height="42" rx="8"/>' + text(x + 26, y, a) + text(x + 212, y, b, { a: 'end' }), KP(o)); },
    // the number of a receipt in a circle
    num: function (x, y, s, o, c) { return part('<circle class="card" cx="' + x + '" cy="' + y + '" r="17"' + (c ? ' style="stroke:' + c + ';stroke-width:2.2"' : '') + '/>' + text(x, y + 8.2, s, { a: 'middle', s: bold }), KP(o)); },
    // a receipt from near: a till slip with a number. (x, y): its left upper corner, 146 wide, 128 high
    slip: function (x, y, no, a, b, o, z) {
      var d = 'M0,6 a6,6 0 0 1 6,-6 H140 a6,6 0 0 1 6,6 V122', i; for (i = 0; i < 12; i++) d += ' l-6.08,' + (i % 2 ? -7 : 7) + ' l-6.08,' + (i % 2 ? 7 : -7);
      return part('<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><path class="pick" d="' + d + ' Z" fill="#fff" stroke="#AEB8CB" stroke-width="1.5" stroke-linejoin="round" filter="url(#lift)"/>' + text(16, 36, a) + text(130, 74, b, { a: 'end', s: bold }) + '<path d="M16,92 H98 M16,104 H74" stroke="#D3D8E3" stroke-width="4" stroke-linecap="round"/>' + (no ? '<circle cx="122" cy="28" r="15" fill="#E3EAF6" stroke="' + NAVY + '" stroke-width="1.8"/>' + text(122, 36.2, no, { a: 'middle', s: bold }) : '') + '</g>', KP(o));
    },
    // a large envelope: its back first, then the slips, then t.envF in front. w wide, h high
    envB: function (x, y, w, h, o) { return part('<path d="M' + x + ',' + (y + 12) + ' L' + (x + w / 2) + ',' + (y - 40) + ' L' + (x + w) + ',' + (y + 12) + ' Z" fill="#E2C89E" stroke="#B08F5E" stroke-width="1.5" stroke-linejoin="round"/>', KP(o)); },
    envF: function (x, y, w, h, o, s) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" style="fill:#EFDCBB;stroke:#B08F5E;stroke-width:1.5"/><path d="M' + (x + 5) + ',' + (y + 4) + ' L' + (x + w / 2) + ',' + (y + h * .56) + ' L' + (x + w - 5) + ',' + (y + 4) + '" fill="none" stroke="#CDB183" stroke-width="1.4" stroke-linecap="round"/>' + (s ? text(x + w / 2, y + h - 18, s, { a: 'middle' }) : ''), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    // small squares, cols in a row: bad(i) marks one
    grid: function (x, y, m, cols, bad, o, z, from) { var s = '', i; z = z || 26; for (i = 0; i < m; i++) s += part('<rect x="' + (x + (i % cols) * (z + 5)) + '" y="' + (y + Math.floor(i / cols) * (z + 5)) + '" width="' + z + '" height="' + z + '" rx="5" fill="' + (bad(i) ? '#EBC9BF' : '#E3EBE2') + '" stroke="' + (bad(i) ? '#A06353' : '#93AB90') + '" stroke-width="' + (bad(i) ? 2 : 1.2) + '"/>', KP(Object.assign({}, o, { wait: from + i * 12 }))); return s; },
    person: function (x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, k.CAST.Olivia, f)) + (tag === 0 ? '' : label(x, y + 40, tag || 'Olivia')), o); },
    man: function (x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, SINGER, f)) + (tag ? label(x, y + 40, tag) : ''), o); }
  };
  k.o4 = t;
})();

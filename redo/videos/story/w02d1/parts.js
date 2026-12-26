/* The places and the small parts of this video: Alice at home, the banner of flags, the warehouse, letter cards that join. Objects: objects-shop.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, B = { s: 'font-weight:650' };
  var place = function (cx, cy, f) { var a = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [cx + f * q[0], cy + f * q[1]]; }; a.f = f; a.x = cx; a.y = cy; return a; };
  var esc = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
  // Alice at her desk at home
  var A = place(330, 392, 1.42), al = A(-4, 0);
  function seat(x, y, s, who) { return draw('Chair', x + 10 * s, y - 8 * s, s) + draw('Figure', x + 10 * s, y + 6.8 * s, s, Object.assign({ sit: 1, pose: 'type' }, who)) + draw('Desk', x, y, s); }
  // the warehouse
  var H = place(420, 404, 1.52), pk = H(-26, -8), tb = H(34, -26), top = H(34, -26, 28), hand = [pk[0] + 13 * 1.52, pk[1] - 46 * 1.52], shelf = [H(-30, 48, 56), H(12, 48, 33), H(-58, 48, 33)];
  var PACKER = { top: '#6E7F9E', topD: '#5A6A88', hair: '#4A3325', pants: '#3F4B66', pantsD: '#323D56' };
  k.t1 = {
    esc: esc, al: al, H: H, pk: pk, tb: tb, hand: hand, shelf: shelf, B: B,
    home: function (o) { return part(draw('Study', A.x, A.y, A.f), Object.assign({ cls: 'keep' }, o)); },
    alice: function (o) { return part(halo(al[0] + 4, al[1] + 4, 92, 46) + seat(al[0], al[1], A.f, k.CAST.Alice), o); },
    cAlice: function (o) { return part(label(0, 612, 'Alice', [al[0] - 6, al[1] + 26], { right: 250, from: [230, 592] }), o); },
    room: function (o) { return part(draw('Warehouse', H.x, H.y, H.f), Object.assign({ cls: 'keep' }, o)); },
    packer: function (o) { return part(halo(pk[0], pk[1] + 1, 44, 21) + draw('Figure', pk[0], pk[1], H.f, Object.assign({ pose: 'carry' }, PACKER)), o); },
    cPacker: function (o, t) { return part(label(0, 612, t || 'Packer', [pk[0], pk[1] + 4], { left: 250, from: [300, 592] }), o); },
    table: function (o) { return part(halo(tb[0], tb[1] + 2, 88, 44) + draw('PackTable', tb[0], tb[1], H.f) + draw('Parcel', top[0], top[1], H.f), o); },
    // the same parcel with n bags in it
    filled: function (n, o) { return part(draw('Parcel', top[0], top[1], H.f, { full: n }), Object.assign({ cls: 'plain keep' }, o)); },
    cParcel: function (o) { return part(label(0, 612, 'Parcel', [top[0] + 6, top[1] + 8], { left: 516, from: [540, 592] }), o); },
    bag: function (id, o) { return part('<g id="' + id + '">' + draw('Bag', 0, 0, H.f) + '</g>', Object.assign({ cls: 'plain keep' }, o)); },
    // one bag: from the shelf to the hand, then into the parcel. t: the start of each bag
    pack: function (id, mv, ts) {
      var K = []; ts.forEach(function (t, i) { var a = shelf[i % 3], b = [hand[0] + 6, hand[1] + 8], c = [top[0] - 2, top[1] - 40], d = [top[0] - 2, top[1] - 8]; K.push([t, a, 0], [t + 60, a, 1, 'cubic-bezier(.4,0,.2,1)'], [t + 420, b, 1], [t + 560, b, 1, 'cubic-bezier(.4,0,.2,1)'], [t + 820, c, 1, 'cubic-bezier(.5,0,1,1)'], [t + 1000, d, 1], [t + 1010, d, 0]); });
      if (K[0][0] > 0) K.unshift([0, K[0][1], 0]); k.fly(id, mv, K);
    },
    // one flag of the banner that hangs on the string at y; its colour is the colour of its word
    flag: function (x, y, w, t, c, h) { h = h || 92; return '<path class="hl" d="M' + (x - 6) + ',' + (y - 6) + ' h' + (w + 12) + ' v' + (h + 2) + ' l' + (-(w / 2 + 6)) + ',16 l' + (-(w / 2 + 6)) + ',-16 Z"/><path d="M' + x + ',' + y + ' h' + w + ' v' + (h - 12) + ' l' + (-w / 2) + ',12 l' + (-w / 2) + ',-12 Z" fill="' + c + '" stroke="#8793AC" stroke-width="1.4" stroke-linejoin="round" filter="url(#lift)"/><path d="M' + x + ',' + (y + 7) + ' h' + w + '" stroke="#fff" stroke-width="2.4"/>' + text(x + w / 2, y + 53, t, { a: 'middle', s: 'font-size:30px;font-weight:650' }); },
    string: function (x0, x1, y) { return '<path d="M' + x0 + ',' + (y - 10) + ' Q' + (x0 + 20) + ',' + (y + 2) + ' ' + (x0 + 40) + ',' + (y + 3) + ' H' + (x1 - 40) + ' Q' + (x1 - 20) + ',' + (y + 2) + ' ' + x1 + ',' + (y - 10) + '" fill="none" stroke="#8793AC" stroke-width="2.2" stroke-linecap="round"/><circle cx="' + x0 + '" cy="' + (y - 10) + '" r="4" fill="#8793AC"/><circle cx="' + x1 + '" cy="' + (y - 10) + '" r="4" fill="#8793AC"/>'; },
    // the banner in small, two rows, for a place next to the software
    mini: function (x, y, z, o1, o2) { var f = k.t1.flag, C = k.t1.C, g = '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">'; return part(g + k.t1.string(0, 694, 10) + f(46, 14, 230, 'HAPPY', C.HAPPY, 80) + f(300, 14, 340, 'BIRTHDAY', C.BIRTHDAY, 80) + '</g>', o1) + part(g + k.t1.string(0, 694, 126) + 'APARAJITA'.split('').map(function (q, i) { return f(46 + i * 67, 130, 58, q, C.APARAJITA, 80); }).join('') + '</g>', o2); },
    C: { HAPPY: '#DCE5F4', BIRTHDAY: '#E6DEEE', APARAJITA: '#F1DFD9' },
    // letter cards: tiles(x, y, ['HA','P','P','Y']): a joined card is as wide as its letters and their gaps, so nothing jumps
    tiles: function (x, y, L, o) { o = o || {}; var W = o.w || 44, G = o.g === undefined ? 6 : o.g; return L.map(function (t) { var n = o.n ? 1 : t.length, w = n * W + (n - 1) * G, s = '<rect class="card" x="' + x + '" y="' + (y - 22) + '" width="' + w + '" height="44" rx="7"/>' + text(x + w / 2, y + 8.4, t, { a: 'middle' }), r = { x: x, w: w, cx: x + w / 2, s: s }; x += w + G; return r; }); },
    one: function (x, y, L, o) { return k.t1.tiles(x, y, L, o).map(function (t) { return t.s; }).join(''); },
    // a token as a card with its real text: <|im_start|> and so on
    tok: function (x, y, L, g) { return L.map(function (t) { var w = k.tw(t) + 24, r = { x: x, w: w, cx: x + w / 2, s: '<rect class="card" x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/>' + text(x + w / 2, y + 8.2, esc(t), { a: 'middle' }) }; x += w + (g === undefined ? 8 : g); return r; }); },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 16, t || 'Model')), o); },
    small: function (x, y, t, a, c) { return '<text x="' + x + '" y="' + y + '" class="' + (c || 'k') + '" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; }
  };
})();

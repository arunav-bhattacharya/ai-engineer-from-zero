/* The parts of this video: the supermarket (steps 4 and 5) with the front of one shelf, the map of the texts, and the helpers of the flat steps. Objects: objects-market.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, arrow = k.arrow, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  var F = 1.42, CX = 372, CY = 424, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var CLERK = { who: 'Daniel', top: '#6E7F9E', topD: '#5A6A88', hair: '#2F2624', skin: '#A97C5F', skinD: '#946A50', pants: '#4A5672', pantsD: '#3A4560', apron: '#CFC4DC' };
  var X = 716, Y = 112, W = 474, R1 = 264, R2 = 412; // the front of the shelf: its two boards
  var PACK = { flour: ['#EFE6D6', ['Flour']], yeast: ['#E3D3C0', ['Yeast']], powder: ['#EBD3CB', ['Baking', 'powder']], sugar: ['#E1E8F4', ['Sugar']], salt: ['#F1EFEA', ['Salt']], cocoa: ['#DCCBB8', ['Cocoa']], dog: ['#E8D6BC', ['Dog', 'food']], cat: ['#D9E2D3', ['Cat', 'food']] };
  // one pack with its name: (cx, bottom)
  function pack(cx, y, g, w, h) { w = w || 118; h = h || 92; var p = PACK[g], n = p[1].length; return '<rect class="hl" x="' + (cx - w / 2 - 8) + '" y="' + (y - h - 8) + '" width="' + (w + 16) + '" height="' + (h + 8) + '" rx="10"/><path d="M' + (cx - w / 2) + ',' + y + ' V' + (y - h + 8) + ' q0,-8 8,-8 H' + (cx + w / 2 - 8) + ' q8,0 8,8 V' + y + ' Z" fill="' + p[0] + '" stroke="#8793AC" stroke-width="1.3"/><path d="M' + (cx - w / 2) + ',' + (y - h + 15) + ' H' + (cx + w / 2) + '" stroke="#8793AC" stroke-width="1"/>' + p[1].map(function (t, i) { return text(cx, y - h / 2 + 15 + (i - (n - 1) / 2) * 27, t, { a: 'middle' }); }).join(''); }
  // the map: real places (facts/map.py), 380 px for 1.0
  var MX = 812, MY = 350, Z = 380, dot = function (p) { return [MX + p[0] * Z, MY - p[1] * Z]; };
  var PAGES = [['Payment declined', [-.217, .176], 1], ['Order a new card', [-.063, -.158], 3], ['Reset your password', [.286, -.184], 1], ['Change your address', [.296, -.381], 0], ['Read your statement', [.118, .388], 1], ['Pay your bill', [.229, .286], 1]], QP = [-.65, -.127];
  // a sheet with two lines: a name and what it means. c: the colour of its edge; f: the look of the second line; o2: its options
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  function duo(x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  }
  function num(x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); }
  k.t4 = {
    KP: KP, duo: duo, num: num,
    B: B, at: at, F: F, X: X, Y: Y, W: W, R1: R1, R2: R2, CLERK: CLERK, pack: pack, PAGES: PAGES, QP: QP, dot: dot,
    room: function (o, f) { return part(draw('Market', CX, CY, F, f), Object.assign({ cls: 'keep' }, o)); },
    shade: function (side, o) { return part('<g class="halo" style="--h:1">' + draw('ShelfShade', CX, CY, F, { side: side }) + '</g>', o); },
    // Emma: f.phone = she types on her phone; else with a basket. id: for k.fly
    emma: function (u, v, o, f, id) { f = f || {}; var p = at(u, v), g = Object.assign({}, k.CAST.Emma, f); if (id) return part('<g id="' + id + '">' + draw('Buyer', p[0], p[1], F, g) + '</g>', Object.assign({ cls: 'keep' }, o)); return k.solid(f.phone ? draw('Figure', p[0], p[1], F, Object.assign({ pose: 'phone' }, g)) : draw('Buyer', p[0], p[1], F, g), o, halo(p[0], p[1], 38, 19)); },
    clerk: function (u, v, o, f, id) { var p = at(u, v), s = draw('Cook', p[0], p[1], F, Object.assign({}, CLERK, f)); return id ? part('<g id="' + id + '">' + s + '</g>', Object.assign({ cls: 'keep' }, o)) : k.solid(s, o, halo(p[0], p[1], 38, 19)); },
    name: function (t, u, v, left, o, ic) { var p = at(u, v); return part(label(0, 626, t, [p[0], p[1] + 3], { left: left, from: [left + 34, 606], icon: ic }), o); },
    // the front of the shelf, large and flat: the frame, two boards, a scale in meters
    front: function (o, t, m) { return part('<rect class="sheet" x="' + X + '" y="' + Y + '" width="' + W + '" height="' + (m === 0 ? 318 : 354) + '" rx="10"/><g fill="#C3CBD9" stroke="#8792A8" stroke-width="1.1"><rect x="' + (X + 10) + '" y="' + R1 + '" width="' + (W - 20) + '" height="9" rx="2"/><rect x="' + (X + 10) + '" y="' + R2 + '" width="' + (W - 20) + '" height="9" rx="2"/></g>' + text(X + 24, Y + 32, t || 'Aisle 4', B) + (m === 0 ? '' : [1, 2, 3].map(function (i) { return text(X + 79 + (i - 1) * 158, R2 + 38, i + ' m', { a: 'middle', c: 'k' }); }).join('')), Object.assign({ cls: 'keep' }, o)); },
    col: function (i) { return X + 79 + i * 158; },
    good: function (i, row, g, o) { return part(pack(k.t4.col(i), row === 1 ? R1 : R2, g), Object.assign({ cls: 'keep' }, o)); },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.known('llm', 0, 0, 104) + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 16, t || 'Embedding model')), o); },
    map: function (o) { var s = '', i; for (i = 1; i < 9; i++) s += 'M' + (516 + i * 75.3) + ',112 V600 '; for (i = 1; i < 6; i++) s += 'M516,' + (112 + i * 81.3) + ' H1194 '; return part('<rect class="sheet" x="516" y="112" width="678" height="488" rx="12"/><path d="' + s + '" stroke="#EFECE6" stroke-width="1.4"/>', Object.assign({ cls: 'keep' }, o)); },
    // a page on the map: a dot and its title at the right (1), below (0) or at the left (2)
    page: function (i, o, extra) { var p = PAGES[i], d = dot(p[1]), w = k.tw(p[0]), x = p[2] === 1 ? d[0] + 18 : p[2] === 2 ? d[0] - 18 - w : d[0] - w / 2, y = d[1] + (p[2] === 0 ? 38 : p[2] === 3 ? -18 : 8.2); return part('<rect class="hl" x="' + (x - 10) + '" y="' + (y - 28) + '" width="' + (w + 20) + '" height="40" rx="7"/><circle cx="' + d[0] + '" cy="' + d[1] + '" r="8.5" fill="#8DA3C4" stroke="#fff" stroke-width="2"/>' + text(x, y, p[0], { s: 'paint-order:stroke;stroke:#fff;stroke-width:7px;stroke-linejoin:round' }) + (extra || ''), Object.assign({ cls: 'keep' }, o)); },
    small: function (x, y, t, a, c) { return '<text x="' + x + '" y="' + y + '" class="' + (c || 'k') + '" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; },
    // a list of numbers as one card
    nums: function (x, y, w, L, o) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (L.length * 32 + 26) + '" rx="12"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (L.length * 32 + 16) + '" rx="8" fill="#fff" stroke="#8793AC" stroke-width="1.3"/>' + L.map(function (t, i) { return text(x + w / 2, y + 34 + i * 32, t, { a: 'middle' }); }).join(''), Object.assign({ cls: 'keep' }, o)); }
  };
})();

/* The places of this video: the barn with the sorting table, the view from near with twelve apples and two crates. Objects: objects-farm.js, objects-sort.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, text = k.text, label = k.label, KP = k.keep, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  // the twelve apples: [kind, size, crate of the helper, place in the crate]. Good: 1 3 5 6 8 11. She misses the spot below 7, and she puts the small good ones 3, 5 and 8 into the juice crate
  var A = [['good', 25, 'M', 0], ['soft', 25, 'J', 0], ['good', 19, 'J', 5], ['hole', 25, 'J', 1], ['good', 19, 'J', 7], ['good', 25, 'M', 1], ['under', 25, 'M', 5], ['good', 19, 'J', 2], ['soft', 25, 'J', 4], ['hole', 25, 'J', 3], ['good', 25, 'M', 4], ['soft', 25, 'J', 6]];
  var t = {
    B: B, badf: 'font-weight:650;fill:#8E4636', A: A, SMALL: [2, 4, 7],
    HELPER: { who: 'work2', nr: 1, top: '#8DA3C4', topD: '#6E86AB', hair: '#3A2A24', cut: 'bun', skin: '#C08A64', skinD: '#A3714E', wears: 'tee', apron: '#B0675B', pants: '#5A5048', pantsD: '#483F38' },
    GUEST: { top: '#6C7F8F', topD: '#556776', hair: '#231F20', cut: 'curly', skin: '#7E5238', skinD: '#68422C', wears: 'hoodie', pants: '#8A7A66', pantsD: '#6F6252' },
    hl: function (x, y, w, h, r) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 14) + '"/>'; },
    red: function (cx, y, s) { var w = k.tw(s) + 40; return '<rect class="bad" x="' + (cx - w / 2) + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8"/>' + text(cx, y + 8.2, s, { a: 'middle', s: t.badf }); },
    // ---- the barn, at the same place in steps 3 to 6
    R: { x: 300, y: 352, f: 1.08 }, at: function (u, v) { var q = Q(0, 0, u, v, 0); return [t.R.x + t.R.f * q[0], t.R.y + t.R.f * q[1]]; },
    // o: options for each thing: room, table, helper, peter, market, juice; n: apples on the table; cr: apples in the crates
    barn: function (o, n, cr) {
      var f = t.R.f, h = t.at(-14, 36), tb = t.at(-16, 8), p = t.at(92, -12), m = t.at(-60, -46), j = t.at(26, -46), s = part(k.under(t.R.x, t.R.y, 112, 72, f) + k.draw('BarnRoom', t.R.x, t.R.y, f, { bare: 1 }), KP(o.room || { on: 1, wait: 0 }));
      if (o.helper) s += k.solid(k.draw('Figure', h[0], h[1], f, Object.assign({ pose: 'stand' }, t.HELPER)), o.helper, k.halo(h[0], h[1], 36, 16));
      if (o.table) s += part(k.draw('SortTable', tb[0], tb[1], f, { n: n === undefined ? 10 : n }), KP(o.table));
      if (o.market) s += part(k.halo(m[0], m[1], 56, 28) + k.draw('FarmCrate', m[0], m[1], .86, { n: cr ? cr[0] : 0 }), o.market);
      if (o.juice) s += part(k.halo(j[0], j[1], 56, 28) + k.draw('FarmCrate', j[0], j[1], .86, { n: cr ? cr[1] : 0 }), o.juice);
      return s + k.solid(k.draw('Figure', p[0], p[1], f, Object.assign({ flip: 1 }, k.CAST.Peter)), o.peter, k.halo(p[0], p[1], 34, 15)) + part(label(p[0] + 14, 520, 'Peter', [p[0], p[1] + 6]), o.peter);
    },
    helperName: function (o) { return part(label(0, 205, 'New helper', null, { left: 234 }), o); },
    // ---- the view from near: a sheet with the two crates
    near: function (o) { return part('<rect class="sheet" x="540" y="108" width="650" height="506" rx="16" style="fill:#FEFEFD"/>', KP(o)); },
    M: [704, 372], J: [1026, 372],
    crates: function (o) { return part(k.draw('CrateNear', t.M[0], t.M[1], 1, { sign: 'Market' }) + k.draw('CrateNear', t.J[0], t.J[1], 1, { sign: 'Juice', c: 'dark' }), KP(o)); },
    // the foot of apple i in its crate, or on place p of crate c
    spot: function (i, c, p) { var q = P.crateSpot(p === undefined ? A[i][3] : p), b = t[c || A[i][2]]; return [b[0] + q[0], b[1] + q[1]]; },
    row: function (i) { return [592 + (i % 6) * 66, i < 6 ? 188 : 262]; },
    apple: function (i, x, y, kind) { return k.draw('AppleNear', x, y, 1, { k: kind || A[i][0], r: A[i][1] }); },
    tag: function (i, x, y) { var R = A[i][1], w = i > 8 ? 28 : 18, cx = x - R * .3, cy = y - R * 1.2; return '<rect x="' + (cx - w / 2) + '" y="' + (cy - 11) + '" width="' + w + '" height="22" rx="6" fill="#fff" stroke="#8793AC" stroke-width="1"/><text x="' + cx + '" y="' + (cy + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:700">' + (i + 1) + '</text>'; },
    ring: function (i, c, kind) { var q = t.spot(i, kind), R = A[i][1] + (i === 6 ? 3 : 0); return ['#fff', c].map(function (l, j) { return '<circle cx="' + q[0] + '" cy="' + (q[1] - A[i][1] * .84) + '" r="' + (R + 5) + '" fill="none" stroke="' + l + '" stroke-width="' + (j ? 3.6 : 8) + '"/>'; }).join(''); },
    // the apples in the order from back to front
    order: A.map(function (_, i) { return i; }).sort(function (a, b) { return P.crateSpot(A[a][3])[1] - P.crateSpot(A[b][3])[1]; }),
    // all apples in their crates, with their numbers; skip: the numbers that are drawn on their own
    sorted: function (o, skip) { return t.order.filter(function (i) { return (skip || []).indexOf(i) < 0; }).map(function (i) { var q = t.spot(i); return part(t.apple(i, q[0], q[1]) + t.tag(i, q[0], q[1]), KP(o)); }).join(''); },
    good: function (i) { return A[i][0] === 'good'; },
    // the open notebook of Peter: twelve numbers with a tick or a cross
    book: function (o) { return part('<rect x="556" y="122" width="618" height="96" rx="10" fill="#62805F"/><rect x="562" y="118" width="606" height="94" rx="8" fill="#fff" stroke="#AEB8CB" stroke-width="1.2"/>' + t.hl(566, 122, 598, 86, 6) + '<path d="M865,120 V210" stroke="#D5DBE6" stroke-width="2"/>' + A.map(function (a, i) { var x = 588 + i * 49 + (i > 5 ? 12 : -1); return text(x, 154, i + 1, { a: 'middle' }) + (t.good(i) ? k.tick(x, 184) : k.xmark(x, 184)); }).join(''), KP(o)); }
  };
  k.so = t;
})();

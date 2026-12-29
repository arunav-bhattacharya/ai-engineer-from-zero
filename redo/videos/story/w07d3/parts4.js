/* The scale from 50 % to 100 % of steps 16 and 18: one card for one number of cases, always with the same places, so that 20 cases and 80 cases can stand one above the other.
   r = k.rg4: r.C (the colours of the two versions), r.px(p), r.card(y, title, o), r.name(y, j, count, o), r.dot(y, j, p, o), r.bar(y, j, lo, hi, side, o), r.end(y, p, right, o), r.over(y, lo, hi, o) */
(function () {
  var k = KIT, n = k.nums, part = k.part, text = k.text, KP = k.work.KP, bold = 'font-weight:650', X0 = 330, U = 13.4, px = function (p) { return X0 + (p - 50) * U; }, C = [n.C.ochre, n.C.blue], NM = ['Special lines', 'Clear rule'], Y = function (y, j) { return y + 74 + j * 54; };
  k.rg4 = {
    C: C, px: px, Y: Y,
    card: function (y, title, o) { var g = '', p; for (p = 50; p <= 100; p += 10) g += '<path d="M' + px(p) + ',' + (y + 40) + ' V' + (y + 154) + '" stroke="#E1E6EF" stroke-width="1.5"/>' + text(px(p), y + 183, p + '%', { a: 'middle', c: 'k' }); return part('<rect class="sheet" x="85" y="' + y + '" width="1099" height="196" rx="12"/>' + text(109, y + 32, title, { s: bold }) + g, KP(o)); },
    name: function (y, j, count, o, o2) { return part('<rect class="hl" x="97" y="' + (Y(y, j) - 24) + '" width="200" height="48" rx="8"/><rect class="own" x="109" y="' + (Y(y, j) - 9) + '" width="18" height="18" rx="5" fill="' + C[j] + '"/>' + text(138, Y(y, j) + 8.2, NM[j], { s: bold }), KP(o)) + part('<rect class="hl" x="1056" y="' + (Y(y, j) - 24) + '" width="116" height="48" rx="8"/>' + text(1160, Y(y, j) + 8.2, count, { a: 'end', s: bold }), KP(o2 || o)); },
    dot: function (y, j, p, o) { return part('<circle class="halo" cx="' + px(p) + '" cy="' + Y(y, j) + '" r="22"/><circle class="own" cx="' + px(p) + '" cy="' + Y(y, j) + '" r="10" fill="' + C[j] + '" stroke="#fff" stroke-width="3"/>', KP(o)); },
    // side: -1 only the part below the score, 1 only the part above it, 0 the full bar. p = the score
    bar: function (y, j, lo, hi, o) { return part('<rect class="hl" x="' + (px(lo) - 6) + '" y="' + (Y(y, j) - 22) + '" width="' + ((hi - lo) * U + 12) + '" height="44" rx="11"/><rect class="own" x="' + px(lo) + '" y="' + (Y(y, j) - 15) + '" width="' + (hi - lo) * U + '" height="30" rx="6" fill="' + C[j] + '" fill-opacity=".42"/>', KP(o)); },
    end: function (y, j, p, right, t, o) { return part(text(px(p) + (right ? 10 : -10), Y(y, j) + 8.2, t || p, { a: right ? 'start' : 'end', s: bold }), KP(o)); },
    over: function (y, lo, hi, o, c) { return part('<rect class="own" x="' + px(lo) + '" y="' + (y + 40) + '" width="' + (hi - lo) * U + '" height="112" rx="6" fill="' + (c || n.C.clay) + '" fill-opacity=".2" stroke="' + (c || n.C.clay) + '" stroke-width="2.4"/>', KP(o)); }
  };
  k.eqn = function (x, y, name, items, o, base) { return part(text(x, y + 8.2, name), KP(o)) + n.eq(x + (o.w || 220), y, items, base); };
})();

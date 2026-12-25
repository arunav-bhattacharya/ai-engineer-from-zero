/* The places of this video: the old house, the new flat, the boxes, the chunk cards and the lists of numbers. Objects: objects-move.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, text = k.text, label = k.label, KP = k.keep, NAVY = k.NAVY;
  var ONE = '#A9BDDA', TWO = '#9CC6C2';                 // the two topics of the dispute page, the same colours in each step
  var t = {
    B: { s: 'font-weight:650' }, ONE: ONE, TWO: TWO, badf: 'font-weight:650;fill:#8E4636',
    NEPHEW: { top: '#84749B', topD: '#6A5C80', hair: '#5A3B28', cut: 'curly', wears: 'tee', pants: '#4C5B7A', pantsD: '#3B4863' },
    // the two places. at(place, u, v, z): a point of it on the screen
    H: { x: 366, y: 384, f: 1.3 }, F: { x: 378, y: 374, f: 1.24 },
    at: function (h, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [h.x + h.f * q[0], h.y + h.f * q[1]]; },
    house: function (o, h) { h = h || t.H; return part(k.under(h.x, h.y, 150, 48, h.f) + k.draw('OldHouse', h.x, h.y, h.f), o); },
    flat: function (o, h) { h = h || t.F; return part(k.under(h.x, h.y, 134, 78, h.f) + k.draw('NewFlat', h.x, h.y, h.f), o); },
    // a thing that stands in a place: z = its size there
    put: function (h, name, u, v, o, z, f, w) { var a = t.at(h, u, v, w || 0), s = h.f * (z || 1); return k.solid(k.draw(name, a[0], a[1], s, f), o, k.halo(a[0], a[1], 38 * s, 20 * s)); },
    who: function (h, name, u, v, o, f) { var a = t.at(h, u, v); return k.solid(k.draw('Figure', a[0], a[1], h.f, Object.assign({}, name === 'Helen' ? k.CAST.Helen : t.NEPHEW, f)), o, k.halo(a[0], a[1], 34, 15)); },
    small: function (h, name, o, id) { var p = P.OLDHOUSE[name], a = t.at(h, p[0], p[1], p[2]); return part('<g id="' + (id || '') + '">' + k.draw(name, a[0], a[1], h.f * .66) + '</g>', KP(o)); },
    hl: function (x, y, w, h) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; },
    ring: function (x, y, w, h, o) { return part('<rect class="ring" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/>', KP(o)); },
    // a list of numbers with n places, the same length for each text. blur: 1 = a little of everything
    V: ['0.82', '−0.61', '0.07', '0.74', '−0.12', '0.55'], P: ['0.08', '−0.05', '0.06', '0.09', '−0.07', '0.04'],
    vec: function (x, y, blur, m) {
      m = m || 6; var i, s = t.hl(x - 8, y - 27, m * 72 + 42, 54), pale = ['#DCE5F4', '#E2DAEA', '#DCE6DA', '#EBD3CB', '#CCE0E0', '#DDE4CB'], deep = ['#8DA3C4', '#A9BDDA', '#E3EAF6', '#8DA3C4', '#DCE5F4', '#A9BDDA'];
      for (i = 0; i < m; i++) s += '<rect x="' + (x + i * 72) + '" y="' + (y - 19) + '" width="68" height="38" rx="6" fill="' + (blur ? pale : deep)[i] + '"' + (blur ? ' fill-opacity=".62"' : '') + ' stroke="#C3CAD8" stroke-width="1"/><text x="' + (x + 34 + i * 72) + '" y="' + (y + 7) + '" text-anchor="middle" style="font-size:20px;font-weight:600">' + (blur ? t.P : t.V)[i] + '</text>';
      return s + text(x + m * 72 + 4, y + 7, '…', { c: 'k' });
    },
    // a chunk: a card with a coloured edge at its left. lines: text; h: its height
    chunk: function (x, y, w, lines, c, o) { o = o || {}; var h = o.h || lines.length * 32 + 24; return t.hl(x - 7, y - 7, w + 14, h + 14) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/><path d="M' + (x + 8) + ',' + y + ' h-2 a6,6 0 0 0 -6,6 V' + (y + h - 6) + ' a6,6 0 0 0 6,6 h2 Z" fill="' + c + '"/>' + lines.map(function (q, i) { return text(x + 26, y + 36 + i * 32, q, i || !o.head ? {} : t.B); }).join(''); },
    // grey lines that stand for text
    bars: function (x, y, ws, c, g) { return '<path d="' + ws.map(function (w, i) { return 'M' + x + ',' + (y + i * (g || 20)) + ' h' + w; }).join(' ') + '" stroke="' + (c || '#C9D1DF') + '" stroke-width="7" stroke-linecap="round"/>'; },
    cut: function (x, y, w) { return '<path d="M' + x + ',' + y + ' h' + w + '" stroke="' + k.BAD + '" stroke-width="2.4" stroke-dasharray="9 7" stroke-linecap="round"/>' + '<g transform="translate(' + (x - 4) + ' ' + y + ')" fill="none" stroke="#5A6884" stroke-width="2.4" stroke-linecap="round"><circle cx="-16" cy="-7" r="5"/><circle cx="-16" cy="7" r="5"/><path d="M-11.6,-4.4 L4,5 M-11.6,4.4 L4,-5"/></g>'; },
    num: function (x, y, i) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="#EDF1F8"/>' + text(x, y + 8, i, { a: 'middle', s: 'font-weight:650' }); },
    lens: function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="' + NAVY + '" stroke-linecap="round"><circle r="13" fill="#DCE5F4" stroke-width="3"/><path d="M9.6,9.6 L20,20" stroke-width="5"/></g>'; }
  };
  k.so = t;
})();

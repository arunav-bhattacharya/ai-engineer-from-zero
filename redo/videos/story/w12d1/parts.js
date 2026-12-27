/* The helpers of this video: flat cards, people, and the kitchen of Zoe (k.a1.cook). Objects: objects-kitchen.js (Kitchen, KitchenTable), objects-cafe.js (Dish) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, cyl = P.cyl, onU = P.onU, onV = P.onV, ln = P.stroke, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', g2 = function (x, y, z, s) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + z + ')">' + s + '</g>'; };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, ln: ln,
    // people of the car story: they have no name
    MAKER: { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' },
    TRIPS: { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' },
    BUILD: { top: '#8E9F66', topD: '#72824E', hair: '#3A2C26', cut: 'crop', skin: '#A97C5F', skinD: '#946A50', wears: 'tee', pants: '#5B6478', pantsD: '#4A5265' },
    BOSS: { top: '#84749B', topD: '#6B5C82', hair: '#8C7A6B', cut: 'bob', wears: 'blazer', pants: '#465069', pantsD: '#394259' },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, h) { return part((h ? halo(x, y, h[0], h[1]) : '') + draw(name, x, y, z, f || {}), o); },
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part('<rect class="hl" x="' + (m.x - 6) + '" y="' + (y - 6) + '" width="' + (m.w + 12) + '" height="' + (m.h + 12) + '" rx="16"/>' + m.s, KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    sheet: function (x, y, w, h, o, c) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="14"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"' + (c ? ' style="fill:' + c + '"' : '') + '/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    win: function (x, y, w, h, title, icon, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="18"/>' + k.win(x, y, w, h, title, icon), KP(o)); },
    bar: function (x, y, w, h, c, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(6, w / 2) + '" fill="' + c + '"/>', KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  // the manager and the two friends have no name
  t.HOST = { top: '#8C7A5E', topD: '#71624A', hair: '#5A4A42', cut: 'short', beard: 1, skin: '#D2A384', skinD: '#B98A6C', wears: 'shirt', pants: '#4E5A52', pantsD: '#3F4942' };
  t.F1 = { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'jumper', pants: '#4A5265', pantsD: '#3B4254' };
  t.F2 = { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' };
  // the kitchen of Zoe: the room, the table, Zoe. f: { zoe: times, table: times }. t.at(u, v, h) is a place in the room
  t.cook = function (x, y, z, f) {
    t.at = function (u, v, h) { var q = Q(0, 0, u, v, h || 0); return [x + z * q[0], y + z * q[1]]; };
    var m = t.at(45, -40), p = t.at(-26, -40);
    return part(k.under(x, y, 110, 70, z) + draw('Kitchen', x, y, z), KP({ on: 0 })) + t.fig(k.CAST.Zoe, p[0], p[1], z * 1.05, { on: 0, now: f.zoe || [] }, {}) + part(draw('KitchenTable', m[0], m[1], z * .95), { on: 0, now: f.table || [] });
  };
  // all the pans: on the stove and on the worktop, each with steam. [u, v, colour, side of the handle]
  t.pans = function (z, o, only) {      // only: the numbers of the pans, for a small dinner
    return part([[25, 69, '#8DA3C4'], [9, 69, '#93AB90'], [-14, 63, '#C9A67C'], [-36, 63, '#8DA3C4'], [-54, 63, '#C48C7D'], [32, 60, 0], [11, 57, '#A394B8']].filter(function (p, i) { return !only || only.indexOf(i) >= 0; }).map(function (p) {
      var q = t.at(p[0], p[1], 33.6), e = ' stroke="#24304A" stroke-opacity=".55" stroke-width=".9" stroke-linejoin="round"';
      return g2(q[0], q[1], z * 1.12, (p[2] ? '<path d="M8,-7 h8" stroke="#5A6884" stroke-width="2.4" stroke-linecap="round"/><path d="M-9,-11 v9 q9,6 18,0 v-9 Z" fill="' + p[2] + '"' + e + '/><ellipse cx="0" cy="-11" rx="9" ry="3.6" fill="#F1ECE3"' + e + '/>' : '') + '<path d="M-3.4,-16 q-2.4,-3.6 0,-6.800 q2.400,-3.200 0,-6.600 M3.4,-16 q-2.400,-3.600 0,-6.800 q2.400,-3.200 0,-6.600" fill="none" stroke="#8C9AB5" stroke-width="1.6" stroke-linecap="round"/>');
    }).join(''), KP(o));
  };
  // a dish on the table, i = 0, 1, 2
  t.plate = function (i, z, o) { var q = t.at(45 + (i - 1) * 21, -40, 28.5); return part(draw('Dish', q[0], q[1], z * .82, { dish: ['soup', 'salad', 'pasta'][i], steam: 1 }), KP(o)); };
  // a server box with its name; a small rounded word
  t.srv = function (x, y, name, o) { return part('<rect class="hl" x="' + (x - 88) + '" y="' + (y - 58) + '" width="176" height="116" rx="14"/><rect class="sheet" x="' + (x - 82) + '" y="' + (y - 52) + '" width="164" height="104" rx="10"/>' + k.icon('serve', x, y - 16, 1.3) + text(x, y + 34, name, { a: 'middle', s: bold }), KP(o)); };
  t.pill = function (x, y, s, c, o) { var w = k.tw(s) + 26; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 24) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + x + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="9" fill="' + c + '"/>' + text(x + w / 2, y + 7, s, { a: 'middle' }), KP(o)); };
  k.a1 = t;
})();

/* The helpers of this video: the family tree of Daniel (3D people and places on a large sheet), flat cards of names, notes and links.
   New objects: Village (a small village on a green slab: houses, a church, trees), CityBlock (a part of a city on a stone slab: blocks of flats, a high building). */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, box = P.box, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', BLUE = '#8DA3C4', DARK = '#8E4636';
  var put = function (s, x, y, z) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + z + ')">' + s + '</g>'; };
  function tree(x, y) { return '<ellipse cx="' + n(x + 3) + '" cy="' + n(y + 1) + '" rx="12" ry="5" fill="#17233F" fill-opacity=".14" filter="url(#soft2)"/><path d="M' + n(x) + ',' + n(y) + ' v-16" stroke="#8A6F55" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="' + n(x) + '" cy="' + n(y - 28) + '" rx="12" ry="16" fill="#93AB90" stroke="#55714F" stroke-opacity=".5" stroke-width=".9"/><path d="M' + n(x - 6) + ',' + n(y - 34) + ' q3,-7 9,-7" fill="none" stroke="#C9D8C5" stroke-width="2.2" stroke-linecap="round"/>'; }
  // ---- a small village: a green slab with a church and three houses
  K.Village = function (x, y) {
    var U = 78, V = 56, a = function (u, v) { return Q(x, y, u, v, 0); }, p, s = P.shadow(x, y + 7, -U, U, -V, V) + box(x, y, -U, U, -V, V, -9, 0, { t: '#DCE6DA', l: '#B9C9B4', r: '#93AB90' });
    p = a(-60, 34); s += tree(p[0], p[1]); p = a(-34, 32); s += put(K.Tower(0, 0), p[0], p[1], .62); p = a(26, 32); s += put(K.HomeHouse(0, 0, { tone: 'brick' }), p[0], p[1], .66);
    p = a(-44, -22); s += put(K.HomeHouse(0, 0, { tone: 'olive' }), p[0], p[1], .66); p = a(66, 34); s += tree(p[0], p[1]); p = a(24, -24); s += put(K.HomeHouse(0, 0, { tone: 'brick' }), p[0], p[1], .66);
    p = a(66, -32); return s + tree(p[0], p[1]);
  };
  // ---- a part of a city: a stone slab with blocks of flats and a high building
  K.CityBlock = function (x, y) {
    var U = 78, V = 56, a = function (u, v) { return Q(x, y, u, v, 0); }, p, s = P.shadow(x, y + 7, -U, U, -V, V) + box(x, y, -U, U, -V, V, -9, 0, { t: '#EFECE6', l: '#D3CDC2', r: '#B9B1A4' });
    p = a(-42, 26); s += put(K.HomeHouse(0, 0, { tone: 'blue', flats: 1 }), p[0], p[1], .74); p = a(34, 26); s += put(K.HomeHouse(0, 0, { tone: 'plum', flats: 1 }), p[0], p[1], .74);
    p = a(-48, -30); s += tree(p[0], p[1]); p = a(4, -26); s += put(K.HomeHouse(0, 0, { tone: 'teal', flats: 1 }), p[0], p[1], .6); p = a(64, -26); return s + tree(p[0], p[1]);
  };
  var FAM = {
    karl: { top: '#7D8A6A', topD: '#667355', hair: '#B9BBC0', cut: 'crop', wears: 'cardigan', pants: '#5B5346', pantsD: '#484237', hat: 'none' },
    anna: { top: '#8C6B7E', topD: '#735567', hair: '#6B4F3C', cut: 'bun', bun: 1, wears: 'dress', pants: '#8C6B7E', pantsD: '#735567' }
  };
  var H0 = { x: 318, y: 392, f: 1.42 }, C = [400, 690, 1010];
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, BLUE: BLUE, DARK: DARK, FAM: FAM, H: H0, C: C, put: put,
    keep: function (s, o) { return part(s, KP(o)); },
    lab: function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); },
    mid: function (x, y, s, o) { return part(label(x, y, s), o); },
    small: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    // a person of the family or Daniel; (x, y): the feet
    man: function (x, y, z, c, o, f) { return k.solid(draw('Figure', x, y, z, Object.assign({}, c, f)), o, halo(x, y, 32 * z, 15 * z)); },
    place: function (name, x, y, z, o) { return k.solid(draw(name, x, y, z), o, '<ellipse class="halo" cx="' + x + '" cy="' + (y + 6 * z) + '" rx="' + 138 * z + '" ry="' + 76 * z + '"/>'); },
    // the large sheet on which Daniel draws the tree
    sheet: function (x, y, w, h, o, name) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="#D8CFC0" stroke-width="1.6"/>' + (name ? text(x + 24, y + 36, name, B) : ''), KP(o)); },
    // a card of the family box: rows [[name, value, part options of its highlight]]
    card: function (x, y, w, name, rows, o, nows) { return part(k.paper(x, y, w, 76 + rows.length * 42, name, '#A06353'), KP(o)) + rows.map(function (r, i) { return part(k.hi(x + 12, y + 88 + i * 42, w - 24) + text(x + 26, y + 96.2 + i * 42, r[0], { c: 'k' }) + text(x + 160, y + 96.2 + i * 42, r[1]), KP(Object.assign({}, o, { now: (nows || [])[i] || [] }))); }).join(''); },
    // a white card with a coloured edge at the left; f.b: bold, f.h: only its first line bold
    block: function (x, y, w, h, s, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/><rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + [].concat(s).map(function (q, i, a) { return text(x + 26, y + h / 2 + 8.2 + (i - (a.length - 1) / 2) * 31, q, { s: f.b || (f.h && !i) ? bold : '' }); }).join(''), KP(o)); },
    // an entity: a name in a round card, its middle at (x, y)
    ew: function (s) { return k.tw(s) + 48; },
    ent: function (x, y, s, o, c) { var w = t.ew(s); return part('<rect class="hl" x="' + (x - w / 2 - 7) + '" y="' + (y - 34) + '" width="' + (w + 14) + '" height="68" rx="34"/><rect x="' + (x - w / 2) + '" y="' + (y - 27) + '" width="' + w + '" height="54" rx="27" fill="' + (c === RED ? '#F9EFEC' : '#EDF1F8') + '" stroke="' + (c || NAVY) + '" stroke-width="1.8"/>' + text(x, y + 8.2, s, { a: 'middle', s: bold }), KP(o)); },
    // a link from x0 to x1 (the edges of the two cards) with its type above it
    slot: function (x, y, w, h, off) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="none" stroke="#C3CAD8" stroke-width="1.5" stroke-dasharray="7 7"/>', KP({ on: 0, off: off })); },
    link: function (x0, x1, y, s, o, c, up) { return part(arrow('M' + (x0 + 8) + ',' + y + ' H' + (x1 - 20), [x1 - 8, y], c || NAVY), { on: o.on, off: o.off, cls: 'draw keep', wait: o.wait }) + (s ? t.mid((x0 + x1) / 2, y - (up || 38), s, o) : ''); },
    line: function (x, y, w, a, b, o, c) { return part(k.hi(x + 10, y, w - 20) + text(x + 24, y + 8.2, a) + (b ? text(x + w - 24, y + 8.2, b, { a: 'end', s: bold + (c ? ';fill:' + c : '') }) : ''), KP(o)); },
    room: function (o, f) { var p = t.at(H0, 30, 36, 30), q = f || {}; return part(k.under(H0.x, H0.y, 96, 58, H0.f) + draw('HomeDesk', H0.x, H0.y, H0.f), KP(o)) + part(halo(p[0], p[1], 52, 26) + draw('CardBox', p[0], p[1], 1.75, { n: 6, up: q.up }), KP(Object.assign({}, o, { now: q.now || [] }))); }
  };
  k.q12 = t;
})();

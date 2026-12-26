/* The places of this video: a cake shop with its kitchen, four work tables, the people of the shop, cakes, photos of cakes, and flat cards.
   PRO.K: CakeShop (oven, timer, shelf, closed box, photo wall, door), ShopTable, TierCake {tiers, nuts, tilt, c, f, words}, CakeBox {open}, CakeOven, NutChest, KitchenTimer {a}.
   Words on a cake: {words: [line, line], fs}, only for a large cake (scale 1, base 2 * rx wide). */
(function () {
  'use strict';
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, onU = P.onU, onV = P.onV, r = P.r, n = P.n, HL = P.HL, shadow = P.shadow;
  var draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E';
  var line = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var edge = function (w) { return ' stroke="' + HL + '" stroke-opacity=".5" stroke-width="' + P.lw(w || .9) + '" stroke-linejoin="round"'; };
  var STEEL = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' }, CUP = { t: '#EDE6DA', l: '#F4F1EB', r: '#DDD5C8' }, WHITE = { t: '#FFFFFF', l: '#F7F4EE', r: '#E3DDD2' };
  T.rose = { t: '#EAD8D6', m: '#B98F8C', d: '#9A716F', g: '#E3C9C0' };
  var U = 150, V = 72, H = 100;


  // ---- this video: the shop at the left, four work places in one row, and flat cards
  var A = { x: 348, y: 420, f: 1.17 }, at = function (u, v, z, g) { g = g || A; var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var ST = { baker: -114, deco: -50, helper: 14, packer: 78 }, TV = -14, PV = 13;
  var WHO = {
    baker: { who: 'work', nr: 1, cap: 1, pose: 'type', top: '#8DA3C4', topD: '#6E86AB', skin: '#A97C5F', skinD: '#946A50', hair: '#2B2523' },
    helper: { who: 'work2', nr: 1, pose: 'carry', slip: 1, paper: '#2C4273', top: '#93AB90', topD: '#748D72', hair: '#A8663C', apron: '#F4EFE6' },
    deco: { pose: 'type', top: '#A394B8', topD: '#84749B', hair: '#2F2624', long: 1 },
    packer: { pose: 'type', top: '#5E9698', topD: '#47787B', skin: '#8A5F47', skinD: '#744D38', hair: '#241D1B' }
  }, OWNER = { top: '#A06353', topD: '#865041', hair: '#E4E0D8', beard: 1, pants: '#4A4F5E', pantsD: '#3A3F4D' };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, A: A, at: at, ST: ST, WHO: WHO, OWNER: OWNER,
    room: function (o) { return part(draw('CakeShop', A.x, A.y, A.f), KP(o)); },
    person: function (w, o, f, v) { var q = at(ST[w], v === undefined ? PV : v); return k.solid(draw('Cook', q[0], q[1], A.f, Object.assign({}, WHO[w], f)), o, halo(q[0], q[1] - 40, 34, 56)); },
    table: function (w, o) { var q = at(ST[w], TV); return k.solid(draw('ShopTable', q[0], q[1], A.f), o, halo(q[0], q[1] + 4, 46, 23)); },
    onTable: function (w) { return at(ST[w], TV, 28); },
    cake: function (w, c, o) { var q = t.onTable(w); return k.solid(draw('TierCake', q[0], q[1], A.f * .92, c), o, halo(q[0], q[1] - 12, 36, 30)); },
    owner: function (u, v, o, f) { var q = at(u, v); return k.solid(draw('Figure', q[0], q[1], A.f, Object.assign({}, OWNER, f)), o, halo(q[0], q[1], 36, 17)); },
    emma: function (u, v, o, f) { var q = at(u, v); return k.solid(draw('Figure', q[0], q[1], A.f, Object.assign({}, k.CAST.Emma, f)), o, halo(q[0], q[1], 36, 17)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    model: function (x, y, z, id, o, m) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (m === 0 ? '' : label(x, y + 92 * z + 18, m || 'Model')), o); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    line: function (x, y, w, s, o, b) { return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y - 32) + '" width="' + (w - 28) + '" height="46" rx="8"/>' + text(x + 26, y, s, b ? B : {}), KP(o)); },
    code: function (x, y, w, title, lines, o, H) { H = H || 40; var a = t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    cell: function (x, y, w, s, o, c, b) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 28) + '" width="' + (w + 10) + '" height="56" rx="11"/><rect x="' + x + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="8" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8', b: '#E6ECF6' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN, b: '#8DA3C4' }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + text(x + w / 2, y + 8.4, s, { a: 'middle', s: b ? bold : '' }), KP(o)); },
    // the order form of the shop; o.t: a list with one options object for each tick
    form: function (x, y, w, o) { var R = o.rows || ['3 layers', 'Names: Lucy and Paul', 'No nuts'], s = t.paper(x, y, w, 76 + R.length * 46, o.title || 'Order form: a wedding cake', '#B98F8C', o.sheet); R.forEach(function (q, i) { s += t.line(x, y + 100 + i * 46, w, q, (o.lines || [])[i] || o.sheet); if (o.ticks && o.ticks[i]) s += part(o.ticks[i].x ? k.xmark(x + w - 44, y + 92 + i * 46) : k.tick(x + w - 44, y + 92 + i * 46), KP(o.ticks[i])); }); return s; },
    // a photo of a cake, 104 wide and 96 high
    photo: function (x, y, c, bg) { return '<rect class="sheet" x="' + x + '" y="' + y + '" width="104" height="96" rx="5"/><rect x="' + (x + 7) + '" y="' + (y + 7) + '" width="90" height="82" rx="2" fill="' + (bg || '#EAF0F3') + '"/>' + draw('TierCake', x + 52, y + 76, 1.5, c); },
    badge: function (x, y, ok) { return '<circle cx="' + x + '" cy="' + y + '" r="16" fill="#fff" stroke="' + (ok ? k.GREEN : k.BAD) + '" stroke-width="2"/>' + (ok ? k.tick(x, y) : k.xmark(x, y)); },
    lock: function (x, y) { return '<path d="M' + (x - 7) + ',' + (y - 3) + ' v-6 a7,7 0 0 1 14,0 v6" fill="none" stroke="#46536E" stroke-width="2.6"/><rect x="' + (x - 11) + '" y="' + (y - 3) + '" width="22" height="17" rx="3" fill="#5A6884"/><circle cx="' + x + '" cy="' + (y + 5) + '" r="2.4" fill="#fff"/>'; }
  };
  k.o14 = t;
})();

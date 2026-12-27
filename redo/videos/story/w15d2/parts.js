/* The helpers of this video: flat cards, Mia, and the kitchen of the restaurant (k.a1.kit). Objects: objects-kitchen.js (Kitchen, Cook), objects-cook.js (CookCounter, Salt, CreamSoup), objects-cake.js (KitchenTimer) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, box = P.box, cyl = P.cyl, onU = P.onU, onV = P.onV, ln = P.stroke, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E';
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
  // the assistant (F2), the clerk of the bank (F1) and the other user (HOST) have no name
  t.HOST = { top: '#8C7A5E', topD: '#71624A', hair: '#5A4A42', cut: 'short', beard: 1, skin: '#D2A384', skinD: '#B98A6C', wears: 'shirt', pants: '#4E5A52', pantsD: '#3F4942' };
  t.F1 = { top: '#7D8BA6', topD: '#647390', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', wears: 'jumper', pants: '#4A5265', pantsD: '#3B4254' };
  t.F2 = { top: '#B98D5E', topD: '#9A7248', hair: '#5B4032', cut: 'pony', wears: 'cardigan', pants: '#4A5568', pantsD: '#3A4456' };
  t.MIA = { top: '#6F87B0', topD: '#57709A', hair: '#5A3A28', cut: 'bob', wears: 'jumper', pants: '#46506A', pantsD: '#384158' };
  t.COOK = { who: 'work', nr: 1, top: '#8C7A5E', topD: '#71624A', hair: '#2F2624', cut: 'short', skin: '#C99B7C', skinD: '#B08566', pants: '#4A5265', pantsD: '#3B4254', cap: 1 };
  // order slips on the white board of K.Kitchen (the board is at 52 to 8 left of the middle, 20 to 66 under the top of the wall)
  K.OrderSlips = function (x, y) { return '<g transform="' + onV(x, y, -118, 100) + '">' + [0, 1, 2, 3].map(function (i) { var a = -46 + i * 20; return '<rect x="' + a + '" y="27" width="15" height="' + [30, 24, 32, 26][i] + '" rx="1.4" fill="' + ['#F3E2D8', '#DCE5F4', '#E4EDDF', '#F1EADB'][i] + '" stroke="#6C7896" stroke-width=".8"/><circle cx="' + (a + 7.5) + '" cy="28.6" r="1.8" fill="#C07F6E"/><path d="M' + (a + 3) + ',36 h9 M' + (a + 3) + ',41 h7 M' + (a + 3) + ',46 h8" stroke="#6C7896" stroke-width="1.4"/>'; }).join('') + '</g>'; };
  // three boxes of the store on a small shelf
  K.StoreBoxes = function (x, y) { var s = box(x, y, -9, 9, -20, 20, 0, 34, { t: '#DCE2EC', l: '#C9D3E6', r: '#A9BAD4' }); return s + [[13, '#8E9F66'], [0, '#C07F6E'], [-13, '#5E9698']].map(function (b) { return box(x, y, -6, 6, b[0] - 5, b[0] + 5, 34, 43, { t: P.mix(b[1], '#FFFFFF', .45), l: b[1], r: P.mix(b[1], '#2B3A5C', .25) }); }).join(''); };
  // the kitchen of the restaurant: f = { cook, timer, slips, store, soup: times, dishes: options of the plates, salt: options }
  t.kit = function (x, y, z, f) {
    t.at = function (u, v, h) { var q = Q(0, 0, u, v, h || 0); return [x + z * q[0], y + z * q[1]]; };
    var c = t.at(-6, 24), d = t.at(-2, -14), m = t.at(-24, -8, 35), b = t.at(84, 0), o = { cls: 'keep' };
    // the ring of the timer; f.dark: the light is out, only the orders stay bright, and the cook (f.id) goes to them, t.toBoard
    var ring = function () { return [0, 1].map(function (i) { var r = (17 + i * 7) * z; return [-1, 1].map(function (e) { return '<path d="M' + (m[0] + e * r * .82) + ',' + (m[1] - 18 * z - r * .57) + ' A' + r + ',' + r + ' 0 0 ' + (e > 0 ? 1 : 0) + ' ' + (m[0] + e * r * .82) + ',' + (m[1] - 18 * z + r * .57) + '" fill="none" stroke="#C9604A" stroke-width="3.4" stroke-linecap="round"/>'; }).join(''); }).join(''); };
    var dim = '<g style="filter:brightness(.42) saturate(.7)">', night = f.ring ? part(ring(), KP(f.ring)) + part(dim + draw('Kitchen', x, y, z) + draw('StoreBoxes', b[0], b[1], z) + '</g>', KP(f.dark)) + part(draw('OrderSlips', x, y, z), KP(f.dark)) + part('<g id="' + f.id + '"><g style="filter:brightness(.62) saturate(.8)"><g transform="translate(' + 2 * c[0] + ' 0) scale(-1 1)">' + draw('Cook', c[0], c[1], z * 1.05, t.COOK) + '</g></g></g>', KP(f.dark)) + part(dim + draw('CookCounter', d[0], d[1], z) + draw('KitchenTimer', m[0], m[1] - 8 * z, z * .95) + '</g>', KP(f.dark)) : '';
    t.toBoard = (function (q) { return [q[0] - c[0], q[1] - c[1]]; })(t.at(-84, 12));
    return part(k.under(x, y, 112, 76, z) + draw('Kitchen', x, y, z), KP({ on: 0 })) + part(draw('OrderSlips', x, y, z), Object.assign({ on: 0, now: f.slips || [] }, o)) + t.pic('StoreBoxes', b[0], b[1], z, { on: 0, now: f.store || [] }, {}, [34 * z, 20 * z]) + part(k.halo(c[0], c[1], 31 * z, 15 * z) + draw('Cook', c[0], c[1], z * 1.05, t.COOK), { on: 0, now: f.cook || [] }) + part(draw('CookCounter', d[0], d[1], z), KP({ on: 0 })) + part(draw('KitchenTimer', m[0], m[1] - 8 * z, z * .95), { on: 0, now: f.timer || [], cls: 'keep' }) + night;
  };
  // a state on a coloured field: PENDING, EXPIRED
  t.state = function (x, y, s, c, o) { var w = k.tw(s) + 34; return part('<rect class="hl" x="' + (x - w / 2 - 5) + '" y="' + (y - 27) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="38" rx="8" fill="#fff" stroke="' + c + '" stroke-width="2.4"/>' + text(x, y + 4, s, { a: 'middle', s: bold }), KP(o)); };
  // a server box with its name; a small rounded word
  t.srv = function (x, y, name, o) { return part('<rect class="hl" x="' + (x - 88) + '" y="' + (y - 58) + '" width="176" height="116" rx="14"/><rect class="sheet" x="' + (x - 82) + '" y="' + (y - 52) + '" width="164" height="104" rx="10"/>' + k.icon('serve', x, y - 16, 1.3) + text(x, y + 34, name, { a: 'middle', s: bold }), KP(o)); };
  t.pill = function (x, y, s, c, o) { var w = k.tw(s) + 26; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 24) + '" width="' + (w + 10) + '" height="48" rx="12"/><rect x="' + x + '" y="' + (y - 19) + '" width="' + w + '" height="38" rx="9" fill="' + c + '"/>' + text(x + w / 2, y + 7, s, { a: 'middle' }), KP(o)); };
  k.a1 = t;
})();

/* The places of this video: a shoe shop at the left and its stockroom at the right, flat cards elsewhere. Objects: objects-shoes.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var A = { x: 316, y: 356, f: 1.28 }, Z = { x: 944, y: 356, f: 1.28 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var SELLER = { top: '#5E9698', topD: '#47787B', hair: '#2F2A2A', beard: 1 }, MATE = { top: '#5A6884', topD: '#46536E', hair: '#4A3428', long: 1, skin: '#A97C5F', skinD: '#946A50' }, RED = '#C07F6E';
  // real ids and texts of the runs of qwen3.5:4b (facts/trip.txt, two.txt)
  var t = {
    B: B, bold: bold, KP: KP, at: at, A: A, Z: Z, RED: RED, MUTE: '#8793AC', ID: 'call_qb2er1k0', ID1: 'call_u2qtca2p', ID2: 'call_9vmsvsej', SELLER: SELLER, MATE: MATE,
    shop: function (o, g, f) { g = g || A; return part(draw('ShoeShop', g.x, g.y, g.f, f), KP(o)); },
    stock: function (o, f) { return part(draw('ShoeStock', Z.x, Z.y, Z.f, f), KP(o)); },
    // a person of the shop floor at (u, v); c: the look, f: more options for the figure
    man: function (g, u, v, c, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, c, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    // Alice with one shoe from the wall in her hand
    alice: function (g, o, shoe) { var p = at(g, -26, -6), f = g.f; return k.solid(draw('Figure', p[0], p[1], f, Object.assign({ pose: shoe ? 'carry' : 'stand' }, k.CAST.Alice)) + (shoe ? draw('Shoe', p[0] + 18 * f, p[1] - 49 * f, f * 1.05, { c: RED }) : ''), o, halo(p[0], p[1], 30 * f, 14 * f)); },
    seller: function (g, o, f) { return t.man(g, 44, -6, SELLER, o, Object.assign({ flip: 1 }, f)); },
    // a small ticket with its number
    slip: function (n) { return '<rect x="-25" y="-21" width="50" height="42" rx="6" fill="#fff" stroke="' + k.NAVY + '" stroke-width="1.8"/><path d="M-25,-15 a6,6 0 0 1 6,-6 H19 a6,6 0 0 1 6,6 v1 H-25 Z" fill="' + k.NAVY + '"/>' + text(0, 12, n || '14', { a: 'middle', s: bold }); },
    tag: function (s, p, x, o, y) { return part(label(0, y || 606, s, p, { left: x, from: [x + 30, (y || 606) - 20] }), o); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 18, n || 'Model')), o); },
    // one card with a highlight behind it; rows: lines of text, the first one bold
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    // one try as a square: x (invented or wrong), v (right), - (no answer), ? (asks), '' (empty)
    sq: function (x, y, c) { var m = [x + 21, y]; return '<rect x="' + x + '" y="' + (y - 21) + '" width="42" height="42" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m[0] - 8) + ',' + (y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m[0], y) : c === '-' ? '<path d="M' + (m[0] - 8) + ',' + y + ' h16" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : c === '?' ? text(m[0], y + 8.4, '?', { a: 'middle', s: bold }) : ''); },
    // a row of squares; per: how many in one line; from, step: the times
    tries: function (x, y, L, per, o, from, step) { return L.map(function (c, i) { return part(t.sq(x + (i % per) * 49, y + Math.floor(i / per) * 49, c), KP(Object.assign({}, o, { wait: from + i * (step || 70) }))); }).join(''); },
    rep: function (c, n) { for (var a = []; n--;) a.push(c); return a; },
    // the table with the two bills of the lesson; hot: the row that lights up
    db: function (x, y, w, o, now) { return part(k.win(x, y, w, 176, 'Database', 'data'), KP(o)) + [['BILL-1001', '$84.20'], ['BILL-1002', '$41.75']].map(function (r, i) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y + 62 + i * 52) + '" width="' + (w - 24) + '" height="46" rx="8"/>' + text(x + 26, y + 93 + i * 52, r[0]) + text(x + w - 26, y + 93 + i * 52, r[1], { a: 'end' }), KP(Object.assign({}, o, { now: i ? [] : now || [] }))); }).join(''); }
  };
  k.t8 = t;
})();

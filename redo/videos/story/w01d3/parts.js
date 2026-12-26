/* The parts of this film: the office of the letter (steps 2 and 3), pages in a row, and the flat parts for the work of Jack: a sheet with two lines, a number, one page.
   New objects (PRO.K): OfficeRoom (a calm office: a shelf with binders, a window, a clock; tone), PaperStack (n sheets that lie on each other) */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, r = P.r, part = k.part, text = k.text, label = k.label, B = { s: 'font-weight:650' }, NAVY = k.NAVY, w = k.work, K2 = w.KP;
  K.PaperStack = function (x, y, o) { var i, s = P.shadow(x, y, -9, 9, -7, 7), m = (o && o.n) || 6; for (i = 0; i < m; i++) s += P.box(x + (i % 2), y, -9, 9, -7, 7, i * 1.5, i * 1.5 + 1.3, { t: '#fff', l: '#DDE3EC', r: '#B4BFD0' }); return s; };
  K.OfficeRoom = function (x, y, o) {
    o = o || {}; var U = o.U || 92, V = o.V || 60, H = 88, b = '', i, j, F = ['#8DA3C4', '#93AB90', '#C9B08F', '#A394B8', '#7E93B8', '#C07F6E'];
    for (j = 0; j < 2; j++) { b += r(-54, 32 + j * 22, 66, 2.6, '#C0AD95', { s: 1 }); for (i = 0; i < 9; i++) b += r(-52 + i * 7, 14 + j * 22 + (i * 5 + j) % 3, 6, 18 - (i * 5 + j) % 3, F[(i * 5 + j * 2) % 6], { s: 1, w: .5 }) + r(-50.8 + i * 7, 20 + j * 22, 3.4, 5, '#fff'); }
    b += '<circle cx="42" cy="26" r="11" fill="#fff" stroke="#8793AC" stroke-width="2"/><path d="M42,26 V19 M42,26 L47,29" stroke="#46536E" stroke-width="1.6" stroke-linecap="round" fill="none"/>';
    return P.room(x, y, U, V, H, P.T[o.tone || 'blue'], b, P.view(-34, 16, 58, 36, 2), 0, { ground: 'tile' });
  };
  var t = {
    B: B,
    MAN: { top: '#8A93A8', topD: '#6F788D', hair: '#A9865C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' },
    WOM: { who: 'Nina', top: '#7FAFA6', topD: '#64938A', hair: '#2F2624', cut: 'pony', skin: '#C99B7C', skinD: '#B08566', wears: 'blazer', pants: '#5E7F86', pantsD: '#4B696F' },
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    room: function (g, o, f) { return part(k.under(g.x, g.y, (f && f.U || 92), (f && f.V || 60), g.f) + k.draw('OfficeRoom', g.x, g.y, g.f, f || {}), K2(o)); },
    who: function (g, u, v, who, o, f) { var p = t.at(g, u, v); return k.solid(k.draw('Figure', p[0], p[1], g.f, Object.assign({}, k.CAST[who] || who, f)), o, k.halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    // one small page, w wide. st: 'hot' (page one), 'gone' (cut), '' (normal)
    pg: function (x, y, w, st, o) { var h = w * 1.35, d = st === 'gone'; return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (d ? '#F6E9E3' : st === 'hot' ? '#DCE5F4' : '#fff') + '" stroke="' + (d ? '#C79C8C' : st === 'hot' ? NAVY : '#8793AC') + '" stroke-width="' + (st === 'hot' ? 2.2 : 1.4) + '"' + (d ? ' stroke-dasharray="4 4"' : '') + '/><path d="M' + (x + w * .2) + ',' + (y + h * .3) + ' h' + w * .6 + ' M' + (x + w * .2) + ',' + (y + h * .5) + ' h' + w * .6 + ' M' + (x + w * .2) + ',' + (y + h * .7) + ' h' + w * .35 + '" stroke="' + (d ? '#DDBFB4' : '#C3CAD8') + '" stroke-width="2" fill="none"/>', K2(o)); }
  };
  k.so = t;
  // a sheet with two lines: a name and what it means. c: the colour of its edge; f: the look of the second line
  t.duo = function (x, y, W, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 40 > W) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), K2(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), K2(o2 || Object.assign({}, o, { now: [] })));
  };
  // a number in a navy dot
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', K2(o)); };
  // 3D diagrams: list = [{ id, at: function (n) { the pose when sentence n has ended, or 0 = not there }, m: { n: function () { the way in sentence n } } }]
  t.act = function (N, list, more) {
    var v = k.studio, go = {}; more = more || {};
    var one = function (n) { go[n] = function (mv) { list.forEach(function (b) { v.move(b.id, false, [[0, b.at(n) || { x: 0, y: 0, o: 0 }]]); if (mv && b.m && b.m[n]) v.move(b.id, true, b.m[n]()); }); if (more[n]) more[n](mv); }; };
    for (var n = 0; n <= N; n++) one(n); return go;
  };
  var mix = t.mix = function (p, q) { return Object.assign({}, p, q); };
  // one block becomes another one at `a` ms: the first goes, the second comes at the same place and then takes its way (keys)
  t.goes = function (P, a) { return [[0, P], [a + 90, P], [a + 220, mix(P, { o: 0 })]]; };
  t.comes = function (P, a, keys) { return [[0, mix(P, { o: 0 })], [a, mix(P, { o: 0 })], [a + 120, P]].concat(keys || []); };
})();

/* The places of this video: the pool of the swim club and the table of Grace at the left, flat pages and the store at the right. Objects: objects-club.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold };
  var F = 1.24, CX = 352, CY = 330, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var LIVE = '#8DA3C4', DEAD = '#D3A093', rank = function (i) { return i * 37 % 100; };
  // the member book: 100 lines, 30 members leave (rank 0 to 29), 10 get a new number (rank 30 to 39)
  var M = [['Anna Berg', '555-0101'], ['Ben Cole', '555-0124'], ['Carla Diaz', '555-0139'], ['David Ek', '555-0102'], ['Ella Fox', '555-0118'], ['Felix Gray', '555-0143'], ['Hana Ito', '555-0126'], ['Ivan Jones', '555-0155'], ['Lucy King', '555-0111'], ['Omar Lund', '555-0137']];
  // the store: real counts of labs/w05/segment_sim.py for each segment, in tens of rows: deleted, changed
  var DEL = [29, 30, 30, 29, 28, 31, 30, 32, 30, 31], CHG = [9, 10, 10, 11, 10, 9, 11, 10, 9, 11];
  var t = {
    B: B, bold: bold, at: at, F: F, LIVE: LIVE, DEAD: DEAD, M: M, DEL: DEL, CHG: CHG, IN: '#8DA3C4', AC: '#93AB90', SYS: '#B9B1A3',
    room: function (o) { return part(draw('EveningRoom', CX, CY, F, {}), Object.assign({ cls: 'keep' }, o)); },
    table: function (o, f) { var p = at(0, -2); return k.solid(draw('ClubTable', p[0], p[1], F, Object.assign({ who: k.CAST.Grace }, f)), o, halo(p[0], p[1] + 4, 82, 40)); },
    tag: function (s, u, v, z, x, o) { return part(label(0, 520, s, at(u, v, z), { left: x, from: [x + 26, 500] }), o); },
    fig: function (x, y, s, f, name, o) { return part(halo(x, y, 30 * s, 15 * s) + draw('Figure', x, y, s, Object.assign({}, f)) + (name ? label(x, y + 46, name) : ''), o); },
    // one page of the book that you can read
    y: function (Y, i) { return Y + 92 + i * 32; },
    sheet: function (X, Y, h, no) { return k.paper(X, Y, 530, h, 'Page ' + no, '#5B7195'); },
    row: function (X, Y, i, m) { return text(X + 26, t.y(Y, i), m[0]) + text(X + 504, t.y(Y, i), m[1], { a: 'end' }); },
    strike: function (X, Y, i) { return '<path d="M' + (X + 18) + ',' + (t.y(Y, i) - 8) + ' H' + (X + 512) + '" stroke="#A8503F" stroke-width="2.4" stroke-linecap="round" fill="none"/>'; },
    // a small page: ten marks, one for each line. f(j) gives the colour, or 0 for no mark
    mini: function (x, y, w, h, f, c) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + (c === 0 ? 'none' : '#fff') + '" stroke="' + (c === 0 ? 'none' : '#8793AC') + '" stroke-width="1.4"/>', g = (h - 12) / 10, j, q; for (j = 0; j < 10; j++) if ((q = f(j))) s += '<rect x="' + (x + 6) + '" y="' + (y + 7 + j * g).toFixed(1) + '" width="' + (w - 12) + '" height="' + (g * .62).toFixed(1) + '" rx="1.4" fill="' + q + '"/>'; return s; },
    left: function (i) { return rank(i) < 30; }, moved: function (i) { return rank(i) >= 30 && rank(i) < 40; },
    // a segment: 100 marks, one for ten rows. f(m) gives the colour, or 0
    seg: function (x, y, f, c) { var s = '<rect x="' + x + '" y="' + y + '" width="88" height="88" rx="7" fill="' + (c === 0 ? 'none' : '#fff') + '" stroke="' + (c === 0 ? 'none' : '#8793AC') + '" stroke-width="1.5"/>', m, q; for (m = 0; m < 100; m++) if ((q = f(m))) s += '<rect x="' + (x + 5.4 + m % 10 * 7.8).toFixed(1) + '" y="' + (y + 5.4 + Math.floor(m / 10) * 7.8).toFixed(1) + '" width="6.4" height="6.4" rx="1.4" fill="' + q + '"/>'; return s; },
    rk: function (i, m) { return (m * 37 + i * 13) % 100; },
    all: function () { return LIVE; },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 16, n || 'Model')), o); },
    block: function (x, y, w, h, q, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/><rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + (Array.isArray(q) ? q : [q]).map(function (d, i, a) { return text(x + 26, y + h / 2 + 8.2 + (i - (a.length - 1) / 2) * 31, d, { s: f.b || (f.h && !i) ? bold : '' }); }).join('') + (f.in || ''), Object.assign({ cls: 'code' }, o)); },
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="9" rx="4.5" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    bar: function (x, y, w, c, h) { h = h || 30; return '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + Math.max(3, w) + '" height="' + h + '" rx="' + Math.min(5, w / 2) + '" fill="' + c + '"/>'; },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    vec: function (x, y, v, c) { return v.map(function (q, i) { return '<rect x="' + (x + i * 86) + '" y="' + (y - 17) + '" width="82" height="34" rx="5" fill="' + (c || '#EEF2F9') + '"/>' + text(x + i * 86 + 41, y + 7.4, q, { a: 'middle' }); }).join('') + text(x + v.length * 86 + 6, y + 7.4, '…'); }
  };
  k.d9 = t;
})();

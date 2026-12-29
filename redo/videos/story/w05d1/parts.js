/* The places of this video: the lobby of the hotel at the left, and flat pages at the right. Objects: objects-hotel.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, bold = 'font-weight:650', B = { s: bold };
  var F = 1.45, CX = 340, CY = 402, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var REC = { top: '#8E5B6B', topD: '#744857', hair: '#4A3428', long: 1 }, OLD = { top: '#5E9698', topD: '#47787B', hair: '#C2A27E', beard: 1 }, GUEST = { top: '#B98A5E', topD: '#9C7148', hair: '#3A2E28' }, MAN = { top: '#7C89A3', topD: '#66728C', hair: '#C2A27E' };
  var o5 = {
    B: B, bold: bold, at: at, F: F, REC: REC, OLD: OLD, GUEST: GUEST, MAN: MAN, IN: '#8DA3C4', AC: '#93AB90', SYS: '#B9B1A3',
    lobby: function (o, f) { return part(draw('HotelLobby', CX, CY, F, f), Object.assign({ cls: 'keep' }, o)); },
    counter: function (o, f) { var p = at(-8, 10); return k.solid(draw('HotelCounter', p[0], p[1], F, f), o, halo(p[0], p[1] + 4, 84, 42)); },
    guest: function (o, f) { var p = at(10, -34), q = at(34, -42); return k.solid(draw('Trolley', q[0], q[1], F) + draw('Figure', p[0], p[1], F, Object.assign({}, f || GUEST)), o, halo(p[0], p[1], 40, 20)); },
    tag: function (t, u, v, x, o, z) { var p = at(u, v, z); return part(label(0, 612, t, p, { left: x, from: [x + 26, 592] }), o); },
    fig: function (x, y, s, f, name, o) { return part(halo(x, y, 30 * s, 15 * s) + draw('Figure', x, y, s, Object.assign({}, f)) + (name ? label(x, y + 46, name) : ''), o); },
    say: function (x, y, l, f, o) { return part(k.msg(x, y, l, f).s, Object.assign({ cls: 'keep' }, o)); },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 16, t || 'Model')), o); },
    block: function (x, y, w, h, t, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/><rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + (Array.isArray(t) ? t : [t]).map(function (q, i, a) { return text(x + 26, y + h / 2 + 8.2 + (i - (a.length - 1) / 2) * 31, q, { s: f.b || (f.h && !i) ? bold : '' }); }).join('') + (f.in || ''), Object.assign({ cls: 'keep' }, o)); },
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="9" rx="4.5" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    bar: function (x, y, w, c, h) { h = h || 30; return '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + Math.max(3, w) + '" height="' + h + '" rx="' + Math.min(5, w / 2) + '" fill="' + c + '"/>'; },
    res: function (x, y, w, t, c) { return '<rect x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8" fill="#fff" stroke="' + (c || '#8793AC') + '" stroke-width="1.6"/>' + (t === 1 ? k.tick(x + w / 2, y) : t === 0 ? k.xmark(x + w / 2, y) : text(x + w / 2, y + 8.2, t, { a: 'middle', s: bold + ';fill:' + (c || k.INK) })); },
    small: function (x, y, t, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; },
    // a short row of numbers, as cells
    vec: function (x, y, v, c) { return v.map(function (q, i) { return '<rect x="' + (x + i * 66) + '" y="' + (y - 17) + '" width="62" height="34" rx="5" fill="' + (c || '#EEF2F9') + '"/>' + text(x + i * 66 + 31, y + 7.4, q, { a: 'middle' }); }).join(''); }
  };
  // the embedding model: a tile of its own, so that nobody takes it for the model that writes
  o5.emb = function (x, y, z, o, tag) { var s = 104 * z, r = s / 2 + 8; return part('<rect class="hl" x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" rx="' + r * .44 + '"/>' + k.known('embedding', x, y, s) + (tag === 0 ? '' : label(x, y + s / 2 + 34, tag || 'Embedding model')), k.work.KP(o)); };
  k.h5 = o5;
})();

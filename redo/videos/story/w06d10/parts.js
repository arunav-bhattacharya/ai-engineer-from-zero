/* The places of this video: the lobby of the hotel at the left (as in w05d1), and pages (blue edge) and notes (green edge) at the right.
   New objects: NoteBox (an open box of notes on the counter), Note (one note that lies flat). */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, face = P.face, r = P.r, n = P.n, lw = P.lw, HL = P.HL, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold };
  var F = 1.45, CX = 340, CY = 402, PAGE = '#5B7195', NOTE = '#6F9A6B', at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var t = {
    B: B, bold: bold, at: at, F: F, PAGE: PAGE, NOTE: NOTE,
    REC: { top: '#8E5B6B', topD: '#744857', hair: '#4A3428', long: 1 }, NEW: { top: '#7F8F5E', topD: '#677843', hair: '#3A2E28' },
    G1: { top: '#B98A5E', topD: '#9C7148', hair: '#3A2E28' }, G2: { top: '#7C89A3', topD: '#66728C', hair: '#C2A27E' }, G3: { top: '#A07F9A', topD: '#84667F', hair: '#6B4A35', long: 1 },
    lobby: function (o, f) { return part(draw('HotelLobby', CX, CY, F, f || { hour: 300, min: 0 }), Object.assign({ cls: 'keep' }, o)); },
    // the counter. f: options of HotelCounter; f.box: the box of notes stands on it (its options)
    desk: function (o, f) { var p = at(-8, 10), b = t.boxAt; return k.solid(draw('HotelCounter', p[0], p[1], F, Object.assign({ who: t.REC, book: 'binder', h: 14, bell: 0 }, f)) + (f && f.box ? draw('NoteBox', b[0], b[1], F, f.box) : ''), o, halo(p[0], p[1] + 4, 84, 42)); },
    boxAt: at(20, 9, 37),
    box: function (o, f) { var b = t.boxAt; return k.solid(draw('NoteBox', b[0], b[1], F, f), o, halo(b[0], b[1], 34, 18)); },
    guest: function (o, f, bag) { var p = at(10, -34), q = at(34, -42); return k.solid((bag === 0 ? '' : draw('Trolley', q[0], q[1], F)) + draw('Figure', p[0], p[1], F, Object.assign({}, f || t.G1)), o, halo(p[0], p[1], 40, 20)); },
    man: function (u, v, f, o) { var p = at(u, v); return k.solid(draw('Figure', p[0], p[1], F, Object.assign({}, f)), o, halo(p[0], p[1], 34, 17)); },
    tag: function (s, u, v, x, o, z) { var p = at(u, v, z); return part(label(0, 612, s, p, { left: x, from: [x + 26, 592] }), o); },
    lab: function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); },
    keep: function (s, o) { return part(s, Object.assign({ cls: 'keep' }, o)); },
    // one line of a card: name at the left, value at the right; c: colour of the value
    ln: function (x, y, w, a, b, c) { return (a ? text(x + 24, y + 8.2, a) : '') + (b ? text(x + w - 24, y + 8.2, b, { a: 'end', s: bold + (c ? ';fill:' + c : '') }) : ''); },
    hl: function (x, y, w, a, b, o, c) { return part(k.hi(x + 10, y, w - 20) + t.ln(x, y, w, a, b, c), Object.assign({ cls: 'keep' }, o)); },
    small: function (x, y, s, o, a) { return part(k.note(x, y, s, a), Object.assign({ cls: 'keep' }, o)); },
    model: function (x, y, z, id, o, s) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (s === 0 ? '' : label(x, y + 92 * z + 16, s || 'Model')), o); },
    // a white card with a coloured edge at the left; f.b: bold
    block: function (x, y, w, h, s, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/><rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + [].concat(s).map(function (q, i, a) { return text(x + 26, y + h / 2 + 8.2 + (i - (a.length - 1) / 2) * 31, q, { s: f.b || (f.h && !i) ? bold : '' }); }).join(''), Object.assign({ cls: 'keep' }, o)); },
    fly3: function (id, name, s, o) { return part('<g id="' + id + '">' + draw(name, 0, 0, s) + '</g>', Object.assign({ cls: 'keep' }, o)); }
  };
  k.h10 = t;
})();

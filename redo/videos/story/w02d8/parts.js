/* The places of this video: the old town at the left, the reading room, the exam hall, and the flat things of a model at the right. Objects: objects-town.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  var F = 1.3, CX = 374, CY = 414, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var R = 1.5, RX = 326, RY = 408, inR = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [RX + R * q[0], RY + R * q[1]]; };
  var GUIDE = { top: '#7E9A7A', topD: '#66805F', hair: '#7A4A33', long: 1, shade: 'teal' }, OLD = { top: '#7C6A8E', topD: '#655574', hair: '#A9ABB2', beard: 1, skin: '#D3AB8F', skinD: '#BC937A', shade: 'brick' };
  var GUEST = { a: { top: '#C39A6B', topD: '#A8825A', hair: '#2F2624', long: 1, skin: '#A97C5F', skinD: '#946A50' }, b: { top: '#8792A8', topD: '#6E7A92', hair: '#5A4030' }, c: { top: '#B98F7E', topD: '#A07564', hair: '#3A2F2B' } };
  k.t8 = {
    B: B, at: at, inR: inR, F: F, R: R, GUIDE: GUIDE, OLD: OLD, GUEST: GUEST,
    town: function (o, f) { return part(draw('Town', CX, CY, F, f), Object.assign({ cls: 'keep' }, o)); },
    // a person on the square: name = guide | old | max | a | b | c. id: for k.fly
    who: function (name, u, v, o, f, id) { var p = at(u, v), g = name === 'guide' ? GUIDE : name === 'old' ? OLD : name === 'max' ? k.CAST.Max : GUEST[name], s = draw((name === 'guide' || name === 'old') && !(f && f.plain) ? 'Guide' : 'Figure', p[0], p[1], F, Object.assign({}, g, f)); return id ? part('<g id="' + id + '">' + s + '</g>', Object.assign({ cls: 'keep' }, o)) : k.solid(s, o, halo(p[0], p[1], 34, 17)); },
    tag: function (t, u, v, left, o) { var p = at(u, v); return part(label(0, 612, t, [p[0], p[1] + 3], { left: left, from: [left + 34, 592] }), o); },
    hat: function (u, v, n, o) { var p = at(u, v); return part(draw('Hat', p[0], p[1], F * 1.5, { coins: n }), Object.assign({ cls: 'keep' }, o)); },
    // the reading room with the guide at the desk; f.exam = the hall of the exam
    room: function (o, f, now) { f = f || {}; var p = inR(6, -14); return part(draw('ReadingRoom', RX, RY, R, { exam: f.exam }), Object.assign({ cls: 'keep' }, o)) + k.solid(draw('StudyDesk', p[0], p[1], R, { kind: f.exam ? 'exam' : 'read', who: GUIDE }), Object.assign({ now: now || [] }, o), halo(p[0], p[1] + 6, 76, 36)); },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 16, t || 'Model')), o); },
    tile: function (cx, cy, t, o) { o = o || {}; var w = o.w || k.tw(t) + 30, c = o.c || '#8793AC'; return '<rect class="hl" x="' + (cx - w / 2 - 5) + '" y="' + (cy - 27) + '" width="' + (w + 10) + '" height="54" rx="12"/><rect x="' + (cx - w / 2) + '" y="' + (cy - 22) + '" width="' + w + '" height="44" rx="8" fill="' + (o.f || '#fff') + '" stroke="' + c + '" stroke-width="' + (o.c ? 2 : 1.3) + '"' + (o.dash ? ' stroke-dasharray="6 5"' : '') + '/>' + (t ? text(cx, cy + 8.2, t, { a: 'middle', s: o.b ? 'font-weight:650' : '' }) : ''); },
    bar: function (x, y, w, v, c, h) { h = h || 24; return '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="#EEF0F4"/><rect x="' + x + '" y="' + (y - h / 2) + '" width="' + Math.max(3, w * v) + '" height="' + h + '" rx="' + Math.min(5, w * v / 2) + '" fill="' + c + '"/>'; },
    // grey lines of a text that nobody must read
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="9" rx="4.5" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    coins: function (x, y, m) { for (var i = 0, s = ''; i < m; i++) s += '<circle cx="' + (x + i * 24) + '" cy="' + y + '" r="10.5" fill="#EFDDBB" stroke="#A08A6A" stroke-width="1.5"/><circle cx="' + (x + i * 24) + '" cy="' + y + '" r="6" fill="none" stroke="#C4AC85" stroke-width="1.3"/>'; return s; },
    out: function (x, y, w, L, o) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (L.length * 32 + 32) + '" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (L.length * 32 + 20) + '" rx="10" fill="#F6F4EF" stroke="#C9C4B8" stroke-width="1.2"/>' + L.map(function (q, i) { return text(x + 18, y + 36 + i * 32, q); }).join(''), Object.assign({ cls: 'keep' }, o)); },
    small: function (x, y, t, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; }
  };
})();

/* The places of this video: the classroom at the left, the large folder, and the flat text of one call. Objects: objects-school.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, bold = 'font-weight:650', B = { s: bold };
  var F = 1.4, CX = 336, CY = 392, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var SUB = { hair: '#9C5B3A', beard: 1, top: '#8C93A6', topD: '#737A8E' }, KID = [{ hair: '#3A2E28', top: '#C07F6E', topD: '#A06353' }, { hair: '#C2A27E', long: 1, top: '#5E9698', topD: '#47787B' }];
  var C = { ins: '#A394B8', pages: '#BDB19C', sum: '#93AB90', chat: '#8DA3C4', q: NAVY };
  k.c4 = {
    B: B, bold: bold, at: at, F: F, SUB: SUB, C: C,
    room: function (o, f) { var s = draw('Classroom', CX, CY, F, f), p; [[62, -36], [18, -36], [-26, -36]].reverse().forEach(function (q) { p = at(q[0], q[1]); s += draw('PupilDesk', p[0], p[1], F); }); return part(s, Object.assign({ cls: 'keep' }, o)); },
    // the desk under the blackboard. f: {who, h}
    desk: function (o, f) { var p = at(-12, 26); return k.solid(draw('TeacherDesk', p[0], p[1], F, f), o, halo(p[0], p[1] + 4, 78, 40)); },
    // the teacher of the class (steps 4 and 5): she puts the folder on the desk (id: for k.fly)
    TEA: { who: 'Rosa', nr: 4, hair: '#6E6A6B', bun: 1, top: '#5E9698', topD: '#47787B' },
    putFolder: function (id, o) { var a = at(-11, 25, 28); return part('<g id="' + id + '">' + draw('SchoolFolder', a[0], a[1], F, { h: 4, s: .62 }) + '</g>', Object.assign({ cls: 'keep' }, o)); },
    // a person as one piece that can walk (id: for k.fly)
    walker: function (id, u, v, f, o) { var p = at(u, v); return part('<g id="' + id + '">' + halo(p[0], p[1], 30, 15) + draw('Figure', p[0], p[1], F, f) + '</g>', Object.assign({ cls: 'keep' }, o)); },
    grace: function (o) { var p = at(52, 24); return k.solid(draw('Figure', p[0], p[1], F, Object.assign({}, k.CAST.Grace)), o, halo(p[0], p[1], 34, 17)); },
    kids: function (o) { return part([[-92, -14], [-88, -46]].map(function (q, i) { var p = at(q[0], q[1]); return halo(p[0], p[1], 26, 13) + draw('Figure', p[0], p[1], F * .74, KID[i]); }).join(''), o); },
    tag: function (t, u, v, x, o, z) { var p = at(u, v, z); return part(label(0, 602, t, p, { left: x, from: [x + 26, 582] }), o); },
    // the large folder. h: height of the pile
    folder: function (x, y, z, h, o) { return part('<ellipse class="halo" cx="' + x + '" cy="' + (y + 4) + '" rx="' + 50 * z + '" ry="' + 25 * z + '"/>' + draw('SchoolFolder', x, y, z, { h: h }), Object.assign({ cls: 'keep' }, o)); },
    sheet: function (x, y, z, f) { return draw('Sheet', x, y, z, f); },
    model: function (x, y, z, id, o, t) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (t === 0 ? '' : label(x, y + 92 * z + 16, t || 'Model')), o); },
    // one block of the text of a call
    block: function (x, y, w, h, t, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/><rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + (f.k ? k.known(f.k, x + 40, y + (f.top ? 26 : h / 2), 30) : '') + text(x + (f.k ? 66 : 26), y + (f.top ? 34 : h / 2 + 8.2), t, { s: f.b ? bold : '' }) + (f.n ? text(x + w - 18, y + h / 2 + 8.2, f.n, { a: 'end', s: bold }) : '') + (f.in || ''), Object.assign({ cls: 'keep' }, o)); },
    lines: function (x, y, w, m, st, c) { for (var i = 0, s = ''; i < m; i++) s += '<rect x="' + x + '" y="' + (y + i * (st || 22)) + '" width="' + (w - (i * 47 + 13) % Math.round(w * .3)) + '" height="9" rx="4.5" fill="' + (c || '#DDE2EB') + '"/>'; return s; },
    bar: function (x, y, w, c, h) { h = h || 26; return '<rect x="' + x + '" y="' + (y - h / 2) + '" width="' + Math.max(3, w) + '" height="' + h + '" rx="' + Math.min(5, w / 2) + '" fill="' + c + '"/>'; },
    // a small box with one result. c: colour of the text and the line
    res: function (x, y, w, t, c) { return '<rect x="' + x + '" y="' + (y - 21) + '" width="' + w + '" height="42" rx="8" fill="#fff" stroke="' + (c || '#8793AC') + '" stroke-width="1.6"/>' + (t === 1 ? k.tick(x + w / 2, y) : t === 0 ? k.xmark(x + w / 2, y) : text(x + w / 2, y + 8.2, t, { a: 'middle', s: bold + ';fill:' + (c || k.INK) })); },
    small: function (x, y, t, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + t + '</text>'; },
    BEFORE: [35, 25, 25, 35, 35, 35, 25, 35, 25, 35]
  };
})();

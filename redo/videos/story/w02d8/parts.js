/* The parts that several steps share: the old town with the guide (steps 3 and 4), the model, numbers, cards with two lines, the dos and don'ts, the bars of chances. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, t = k.work, part = k.part, draw = k.draw, halo = k.halo, label = k.label, text = k.text, KP = t.KP, B = t.B, NAVY = k.NAVY;
  var F = 1.3, CX = 374, CY = 414, at = function (u, v, z) { var q = Q(0, 0, u, v, z || 0); return [CX + F * q[0], CY + F * q[1]]; };
  var GUIDE = { top: '#7E9A7A', topD: '#66805F', hair: '#7A4A33', long: 1, shade: 'teal' };
  k.COL = { BLUE: ['#DCE5F4', '#8DA3C4'], OK: ['#E3EFE3', '#7FA487'], RED: ['#F6E9E3', '#C79C8C'] };
  k.town = {
    at: at,
    place: function (o) { return part(draw('Town', CX, CY, F, {}), Object.assign({ cls: 'keep' }, o)); },
    guide: function (o) { var p = at(-46, -24); return k.solid(draw('Guide', p[0], p[1], F * 1.12, GUIDE), o, halo(p[0], p[1], 34, 17)); },
    // the guide with her hands forward: she takes the map
    takes: function (o) { var p = at(-46, -24); return k.solid(draw('Figure', p[0], p[1], F * 1.12, Object.assign({}, GUIDE, { pose: 'type' })), o, halo(p[0], p[1], 34, 17)); },
    // the small folded map, its middle in (x, y)
    map: function (x, y) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-20,-11 L-7,-15 L7,-11 L20,-15 V11 L7,15 L-7,11 L-20,15 Z" fill="#E8F0E7" stroke="#46536E" stroke-width="1.5" stroke-linejoin="round"/><path d="M-7,-15 V11 M7,-11 V15" stroke="#8FAE8B" stroke-width="1.2"/><path d="M-17,5 L-7,0 L7,4 L17,-6" fill="none" stroke="#4A74B8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>'; },
    victor: function (o, f) { var p = at(34, -48); return k.solid(draw('Figure', p[0], p[1], F * 1.12, Object.assign({ flip: 1 }, k.CAST.Victor, f)), o, halo(p[0], p[1], 34, 17)); },
    tag: function (s, u, v, left, o) { var p = at(u, v); return part(label(0, 612, s, [p[0], p[1] + 3], { left: left, from: [left + 34, 592] }), o); }
  };
  // a street sign: a blue plate with a white edge
  k.plate = function (x, y, w, s, o, c) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="78" rx="14"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="64" rx="9" fill="' + (c || '#3E5F92') + '"/><rect x="' + (x + 5) + '" y="' + (y + 5) + '" width="' + (w - 10) + '" height="54" rx="6" fill="none" stroke="#fff" stroke-width="2"/><text x="' + (x + w / 2) + '" y="' + (y + 41) + '" text-anchor="middle" style="font-size:26px;font-weight:650;fill:#fff">' + s + '</text>', KP(o)); };
  // the model: its known sign, with its name
  k.model = function (x, y, z, id, o, s) { var w = 150 * z, r = w / 2 + 8; return part('<rect class="hl" x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" rx="' + r * .44 + '"/>' + k.known('llm', x, y, w) + (s === 0 ? '' : label(x, y + 92 * z + 14, s || 'Model')), KP(o)); };
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // a sheet with a name and one line under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 42 > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  // one bar of a chance: its name in the code font, a track of w units for 100 percent
  k.odd = function (x, y, w, name, pct, val, o, c) { return part('<rect class="hl" x="' + (x - 8) + '" y="' + (y - 24) + '" width="' + (w + 268) + '" height="48" rx="8"/>' + k.mono(x, y + 8, name) + '<rect x="' + (x + 150) + '" y="' + (y - 15) + '" width="' + w + '" height="30" rx="6" fill="#EEF0F4"/><rect x="' + (x + 150) + '" y="' + (y - 15) + '" width="' + Math.max(5, w * pct / 100) + '" height="30" rx="6" fill="' + (c || '#8DA3C4') + '"/>' + text(x + 162 + w, y + 8, val), KP(o)); };
})();

/* The places of this video: a new flat with an inspector and a builder, and flat cards. Objects: objects-build.js */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var A = { x: 366, y: 392, f: 1.32 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var RED = '#C07F6E', ROWS = ['Door does not close', 'Damp spot, bedroom wall', 'Broken tile', 'Loose socket', 'No signature for the gas'];
  var t = {
    B: B, bold: bold, KP: KP, at: at, A: A, RED: RED, ROWS: ROWS,
    room: function (o, g) { g = g || A; return part(draw('NewFlat', g.x, g.y, g.f), KP(o)); },
    fp: function (p, s, o, g) { g = g || A; return part(draw('FlatPart', g.x, g.y, g.f, { p: p, s: s }), KP(o)); },
    who: function (name, u, v, o, f, g) { g = g || A; var q = at(g, u, v), fig = name === 'Sam' ? draw('Figure', q[0], q[1], g.f, Object.assign({}, k.CAST.Sam, f)) : draw(name, q[0], q[1], g.f, f || {}); return k.solid(fig, o, halo(q[0], q[1], 24 * g.f, 11 * g.f)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    line: function (x, y, w, s, o, b) { return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y - 31) + '" width="' + (w - 28) + '" height="44" rx="8"/>' + text(x + 26, y, s, b ? B : {}), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 18, n || 'Model')), o); },
    // an open box, and the tick that comes into it
    open: function (x, y) { return '<rect x="' + (x - 15) + '" y="' + (y - 15) + '" width="30" height="30" rx="6" fill="#fff" stroke="#B9C1D0" stroke-width="1.6"/>'; },
    bad: function (x, y) { return '<rect x="' + (x - 15) + '" y="' + (y - 15) + '" width="30" height="30" rx="6" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.6"/><path d="M' + (x - 6) + ',' + (y - 6) + ' l12,12 m0,-12 l-12,12" stroke="' + RED + '" stroke-width="2.8" stroke-linecap="round"/>'; },
    good: function (x, y) { return '<rect x="' + (x - 15) + '" y="' + (y - 15) + '" width="30" height="30" rx="6" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.6"/>' + k.tick(x, y); },
    // the list of the inspector: rows[i] = { on, wait, now, ok: [on, wait] , back: [on, wait] }
    list: function (x, y, w, rows, o) {
      var H = 47, s = t.paper(x, y, w, 82 + 5 * H, 'List of the inspector', '#4F8587', o);
      return s + ROWS.map(function (r, i) {
        var q = rows[i] || {}, ly = y + 96 + i * H, bx = x + w - 40, a = '', on = q.on || 0;
        a += t.line(x, ly, w, r, { on: on, wait: q.wait || 0, now: q.now });
        if (q.ok) { a += part(t.open(bx, ly - 8), KP({ on: on, wait: q.wait || 0, off: q.ok[0] ? q.ok[0] + q.ok[1] : undefined })).replace(/data-off="undefined"/, 'data-off="99"') + part(t.good(bx, ly - 8), KP({ on: q.ok[0], wait: q.ok[1] || 0, off: q.back ? q.back[0] + q.back[1] : undefined })); if (q.back) a += part(t.bad(bx, ly - 8), KP({ on: q.back[0], wait: q.back[1] })); }
        else a += part(t.open(bx, ly - 8), KP({ on: on, wait: q.wait || 0 }));
        return a;
      }).join('');
    },
    // the count after each round: c = [[number, caption, o, tone], ...]
    counts: function (x, y, w, c, o) {
      var W = 92, G = (w - 4 * W) / 3;
      return part(t.small(x, y, 'Open lines after each check'), KP(o || {})) + c.map(function (q, i) {
        var X = x + i * (W + G), tone = { up: ['#F6E9E4', RED], down: ['#E6ECF6', '#8DA3C4'] }[q[3] || 'down'];
        return part('<rect class="hl" x="' + (X - 6) + '" y="' + (y + 10) + '" width="' + (W + 12) + '" height="70" rx="12"/><rect x="' + X + '" y="' + (y + 16) + '" width="' + W + '" height="58" rx="10" fill="' + tone[0] + '" stroke="' + tone[1] + '" stroke-width="1.6"/><text x="' + (X + W / 2) + '" y="' + (y + 56) + '" class="k" text-anchor="middle" style="font-size:32px;font-weight:650">' + q[0] + '</text>' + t.small(X + W / 2, y + 100, q[1], 'middle'), KP(q[2]));
      }).join('');
    },
    // a panel with code or output; each line is [text, on, now, wait]
    code: function (x, y, w, title, lines, o) { var H = 40, a = t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    // one small square of the table of defects: x open, v gone, b back
    sq: function (x, y, c, z) { z = z || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')">' + (c === 'v' ? t.good(0, 0) : t.bad(0, 0)) + (c === 'b' ? '<rect x="-21" y="-21" width="42" height="42" rx="9" fill="none" stroke="' + RED + '" stroke-width="2.6"/>' : '') + '</g>'; },
    num: function (x, y, v, c) { return '<rect x="' + (x - 21) + '" y="' + (y - 21) + '" width="42" height="42" rx="8" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + text(x, y + 8.4, v, { a: 'middle', s: bold }); }
  };
  k.b13 = t;
})();

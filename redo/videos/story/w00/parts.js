/* The helpers of this video: cards, rows, arrows, a person, the model, a room. KIT.h */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, label = k.label, text = k.text, draw = k.draw, halo = k.halo, NAVY = k.NAVY, GREEN = k.GREEN, RED = '#C07F6E', bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, T = function (o) { return { on: o.on, off: o.off, wait: o.wait, cls: 'keep' }; };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var h = {
    RED: RED, B: B, KP: KP, hl: hl, bold: bold,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // a point (u, v, z) of the room g = { x, y, f }
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    // a name card: its middle, or its left edge
    tag: function (s, x, y, o, to) { return part(label(x, y, s, to), o); },
    ltag: function (s, x, y, o, to, f) { return part(label(0, y, s, to, Object.assign({ left: x }, f)), o); },
    itag: function (ic, s, x, y, o, to) { return part(label(0, y, s, to, { left: x, icon: ic }), o); },
    txt: function (x, y, s, o, a) { return part(text(x, y, s, a), KP(o)); },
    btxt: function (x, y, s, o, a) { return part(text(x, y, s, { s: bold, a: a }), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(k.arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    // a person in a room, solid, so that nothing shows through
    who: function (g, u, v, who, o, f) { var p = h.at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 28 * g.f, 13 * g.f)); },
    thing: function (name, g, u, v, z, o, f, s) { var p = h.at(g, u, v, z); return part(draw(name, p[0], p[1], g.f * (s || 1), f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, rx) { return part(halo(x, y, (rx || 26) * z, (rx || 26) * z * .46) + draw(name, x, y, z, f || {}), KP(o)); },
    net: function (x, y, z, id, o, tag) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (tag === 0 ? '' : label(x, y + 92 * z + 16, tag || 'Model')), o); },
    paper: function (x, y, w, H, title, c, o) { return part(hl(x, y, w, H) + k.paper(x, y, w, H, title, c || '#8793AC'), KP(o)); },
    // one row on a sheet: a name, and a value at the right edge
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    // a card with a coloured edge and some lines; the first line is bold
    card: function (x, y, w, rows, o, c, plain) { var H = 26 + rows.length * 34; return part(hl(x, y, w, H, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (H - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i || plain ? {} : B); }).join(''), KP(o)); },
    // a box with a sign and a name
    box: function (ic, s, x, y, w, o, H) { H = H || 60; return part(hl(x, y, w, H, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10"/>' + (ic ? k.icon(ic, x + 32, y + H / 2, 1.1) + text(x + 60, y + H / 2 + 8, s, B) : text(x + w / 2, y + H / 2 + 8, s, { a: 'middle', s: bold })), KP(o)); },
    win: function (x, y, w, H, title, ic, o, fill) { return part(hl(x, y, w, H, 18) + k.win(x, y, w, H, title, ic, fill), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(hl(m.x, y, m.w, m.h, 18) + m.s, KP(o)); },
    ok: function (x, y, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="#EAF1E8" stroke="' + GREEN + '" stroke-width="1.8"/>' + k.tick(x, y), KP(o)); },
    no: function (x, y, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/><path d="M' + (x - 5.5) + ',' + (y - 5.5) + ' l11,11 m0,-11 l-11,11" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>', KP(o)); },
    dash: function (x, y, w, H, o, s) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="7 7"/>' + (s ? text(x + w / 2, y + H / 2 + 8, s, { a: 'middle', c: 'k' }) : ''), KP(o)); },
    line: function (d, o, c) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#B9C1D0') + '" stroke-width="2.2" stroke-linecap="round"/>', KP(o)); },
    bar: function (x, y, w, H, o, c) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="6" fill="' + (c || NAVY) + '"/>', KP(o)); },
    page: function (x, y, z, o, c) { return part(hl(x - 20 * z, y - 27 * z, 40 * z, 54 * z, 8) + k.page(x, y, z, c), KP(o)); },
    mono: function (x, y, s, o, w) { return part((w ? k.hi(x - 14, y - 8, w) : '') + k.mono(x, y, s), Object.assign({ cls: 'code' }, o)); },
    // code: lines of [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return h.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { return h.mono(x + 24, y + 94 + i * H, l[0], { on: l[1], now: l[2] || [], wait: l[3] || 0 }, w - 20); }).join(''); }
  };
  k.h = h;
})();
/* The office of this video, its worker and the map */
(function () {
  var k = KIT, h = k.h, part = k.part, text = k.text, draw = k.draw, KP = h.KP;
  h.R = { x: 346, y: 404, f: 1.42 };
  h.W1 = { top: '#B08A6A', topD: '#94714F', hair: '#8C4F32', cut: 'pony', wears: 'shirt', pants: '#4E5A72', pantsD: '#3E485D' };
  h.W2 = { top: '#7F93B2', topD: '#667A99', hair: '#33302F', cut: 'crop', wears: 'jumper', skin: '#B98A68', skinD: '#A07253' };
  h.CU = { top: '#A7685C', topD: '#8E5549', hair: '#3A2E2A', cut: 'bob', wears: 'coat', pants: '#3F4A5E', pantsD: '#333D4F' };
  h.office = function (g, o) { return part(k.under(g.x, g.y, 108, 66, g.f) + draw('LawOffice', g.x, g.y, g.f), KP(o)); };
  h.desk = function (g, who, o) { var p = h.at(g, 26, 4); return k.solid(draw('TrayDesk', p[0], p[1], g.f * 1.12, { who: who }), o, k.halo(p[0], p[1] + 6, 62 * g.f, 30 * g.f)); };
  // a paper on the desk; (u, v) from the middle of the desk
  h.onDesk = function (name, g, u, v, o, f, s) { var p = h.at(g, 26 + u, 4 + v, 32); return part(draw(name, p[0], p[1], g.f * (s || .62), f || {}), KP(o)); };
  // the map: one call in the middle, six areas around it. t[i]: the options of an area; empty: dashed places
  h.AREAS = [['Prompt', -1, -1], ['RAG', -1, 0], ['Evals', -1, 1], ['Tools', 1, -1], ['Production', 1, 0], ['Fine-tuning', 1, 1]];
  h.map = function (cx, cy, mid, t, dx, dy) {
    dx = dx || 158; dy = dy || 118; var s = '';
    h.AREAS.forEach(function (a, i) { var x = cx + a[1] * dx, y = cy + a[2] * dy, o = t(i, a[0]); s += h.line('M' + (cx + a[1] * (a[2] ? 60 : 78)) + ',' + (cy + a[2] * 37) + ' L' + (x - a[1] * 58) + ',' + (y - a[2] * 22), { on: o.on, wait: o.wait }); });
    s += mid;
    h.AREAS.forEach(function (a, i) { var x = cx + a[1] * dx, y = cy + a[2] * dy, o = t(i, a[0]); s += o.empty ? h.dash(x - 58, y - 22, 116, 44, o, '?') : h.tag(a[0], x, y, o); });
    return s;
  };
})();
// no empty places: each object comes in at its word. Only a large sheet or window with its title is there from the start and fills up (o.late: 1 = not)
(function () {
  var h = KIT.h; h.slot = function () { return ''; };
})();
// version 3: the flat parts of the engine (k.work) with the parts of this video: a sheet with two lines, a number, a list of rules
(function () {
  var k = KIT, h = k.h, part = k.part, text = k.text, NAVY = k.NAVY, KP = h.KP, B = h.B, t = k.z = Object.assign({}, k.work, { hl: h.hl, dash: h.dash, path: h.line, bar: h.bar, page: h.page, msg: h.msg });
  t.duo = function (x, y, w, a, b, o, c, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part(h.hl(x, y, w, 94, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  t.rules = function (Y, H, dos, donts) {
    var s = '', W = 532, X = [96, 652], HD = 56;
    [['Do', '#E3EFE3', dos], ['Do not', '#F6E9E3', donts]].forEach(function (c, j) {
      var x = X[j], o = { on: j ? 5 : 0, wait: 0 };
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + 4 * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP(o));
      c[2].forEach(function (r, i) {
        var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP(o));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + t.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' });
      });
    });
    return s;
  };
})();

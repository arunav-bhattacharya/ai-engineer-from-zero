/* The helpers of this video: flat cards, windows, tables, code, arrows, and people and places in 3D. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var t = {
    B: B, KP: KP, RED: RED, at: at, L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // times. O: from sentence b at word w, no highlight. N: the same with the highlight at that word. more: other highlights, off: the end
    O: function (b, w, off) { return { on: b, wait: w || 0, off: off }; },
    N: function (b, w, more, off) { return { on: b, wait: w || 0, off: off, now: [typeof w === 'string' ? b + w.replace(/[+-]\d+$/, '') : b].concat(more || []) }; },
    // from the start of the step, with highlights
    A: function (now, off) { return { on: 0, now: now || [], off: off }; },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    b: function (x, y, s, o, a) { return part(text(x, y, s, { s: bold, a: a }), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); }, ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); },
    // a straight arrow from (x1, y) to the tip x2, or from (x, y1) down or up to y2
    h: function (x1, x2, y, o, c, f) { var r = x2 > x1; return t.ar('M' + x1 + ',' + y + ' H' + (x2 + (r ? -12 : 12)), [x2, y], o, c, Object.assign({ a: r ? 0 : 180 }, f)); },
    v: function (x, y1, y2, o, c, f) { var r = y2 > y1; return t.ar('M' + x + ',' + y1 + ' V' + (y2 + (r ? -12 : 12)), [x, y2], o, c, Object.assign({ a: r ? 90 : -90 }, f)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(hl(m.x, y, m.w, m.h, 18) + m.s, KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(hl(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(hl(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    // a card with a coloured left edge; the first row is bold
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a small box with a sign: code, data, chat, serve, model
    box: function (x, y, w, s, icon, o) { return part(hl(x, y, w, 60) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="60" rx="12"/>' + k.icon(icon, x + 32, y + 30, 1.1) + text(x + 60, y + 38, s, B), KP(o)); },
    // code: lines [html, on, wait, now]
    code: function (x, y, w, title, lines, o, H) { H = H || 40; return t.paper(x, y, w, 78 + lines.length * H, title, '#8793AC', o) + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] === undefined ? o.on : l[1], wait: l[2] || (l[1] === undefined ? o.wait : 0), now: l[3] || [], off: o.off }); }).join(''); },
    net: function (x, y, z, id, o, tag) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (tag ? label(x, y + 72 * z + 30, tag) : ''), o); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    badge: function (x, y, ok, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + (ok ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="1.8"/>' + (ok ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'), KP(o)); },
    bar: function (x, y, w, h, c, o, s, f) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(7, w / 2) + '" fill="' + (c || '#8DA3C4') + '"/>' + (s ? text(x + 16, y + h / 2 + 8, s, { s: bold + ';fill:' + (f || '#fff') }) : ''), KP(o)); },
    line: function (d, o, c, dash, w) { return part('<path d="' + d + '" fill="none" stroke="' + (c || '#C3CAD8') + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="7 6"' : '') + '/>', KP(o)); },
    // a phone from the front
    phone: function (x, y, w, h, o) { return part(hl(x, y, w, h, 26) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" style="stroke:#3A4F7E;stroke-width:2.4"/><path d="M' + (x + w / 2 - 26) + ',' + (y + 15) + ' h52" stroke="#B9C1D0" stroke-width="5" stroke-linecap="round"/>', KP(o)); },
    // 3D: g = { x, y, f }, the place of a room; u right and down, v right and up, z up
    room: function (name, g, U, V, o, f) { return part(k.under(g.x, g.y, U, V, g.f) + draw(name, g.x, g.y, g.f, f || {}), KP(o)); },
    thing: function (name, g, u, v, o, f, rx, z) { var p = at(g, u, v, z); return k.solid(draw(name, p[0], p[1], g.f, f || {}), o, rx ? halo(p[0], p[1], rx * g.f, rx * .45 * g.f) : ''); },
    who: function (who, g, u, v, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); }
  };
  // ---- a cash till with a money drawer in the style of pro.js. o.open: the drawer is open; o.key: a key is in the lock; o.text: a short text on its display
  P.K.CashTill = function (x, y, o) {
    o = o || {}; var B = { t: '#C9D1DF', l: '#8DA3C4', r: '#6E86AB' }, DK = { t: '#5A6884', l: '#46536E', r: '#36425C' }, s = P.shadow(x, y, -20, 20, -14, 14) + P.box(x, y, -20, 20, -13, 13, 0, 13, B, { R: 3 }), i;
    s += P.box(x, y, -13, 13, 2, 8, 13, 31, DK, { R: 2 }) + '<g transform="' + P.onU(x, y, 2, 31) + '"><rect x="-11" y="2.4" width="22" height="12.6" rx="1.4" fill="#EDF1F8"/>' + (o.text ? '<text x="0" y="11.6" text-anchor="middle" style="font-size:8px;font-weight:700;fill:' + (o.tone || '#2C4273') + '">' + o.text + '</text>' : '<path d="M-8,6 h12 M-8,10 h8" stroke="#8DA3C4" stroke-width="1.6" stroke-linecap="round"/>') + '</g>';
    for (i = 0; i < 6; i++) s += P.box(x, y, -11 + (i % 3) * 8, -6 + (i % 3) * 8, -10 + Math.floor(i / 3) * 5, -6.6 + Math.floor(i / 3) * 5, 13, 14.2, { t: '#fff', l: '#DDE3EC', r: '#C3CBD9' }, { R: 1 });
    if (o.open) { s += P.box(x, y, -17, 17, -29, -13, 2, 9, { t: '#E6EAF1', l: '#A9B9D2', r: '#8DA3C4' }, { R: 2 }); for (i = 0; i < 4; i++) s += P.box(x, y, -14.6 + i * 7.6, -8.6 + i * 7.6, -27, -15.4, 8.6, 9.8, { t: ['#A9C4A6', '#93AB90', '#C6DAD8', '#A9C4A6'][i], l: '#748D72', r: '#5F7A5C' }, { R: 1 }); }
    s += '<g transform="' + P.onU(x, y, o.open ? -29 : -13, o.open ? 9 : 11) + '">' + (o.open ? '' : '<rect x="-17" y="0" width="34" height="8" rx="1.6" fill="#A9B9D2" stroke="#46536E" stroke-width=".7"/>') + '<circle cx="0" cy="' + (o.open ? 3.4 : 4) + '" r="1.9" fill="#36425C"/>' + (o.key ? '<path d="M0,4 v7" stroke="#C9A25E" stroke-width="1.8" stroke-linecap="round"/><circle cx="0" cy="14" r="3" fill="none" stroke="#C9A25E" stroke-width="1.8"/>' : '') + '</g>';
    return s;
  };
  k.z = t;
})();
/* The helpers of this video: parts of a place, flat cards, a terminal, message chips. No new object. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({ cls: 'keep' }, o); }, RED = '#C07F6E', FILL = { q: ['#DCE5F4', '#8DA3C4'], a: ['#E1ECE2', '#8FB296'], bad: ['#F4E2DD', RED], off: ['#F3F2EE', '#C3CAD8'], sum: ['#E2DAEA', '#84749B'], w: ['#fff', '#C3CAD8'] };
  var glow = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 14) + '"/>'; };
  var at = function (R, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [R.x + R.f * q[0], R.y + R.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, RED: RED, NAVY: NAVY, GREEN: GREEN, at: at, FILL: FILL,
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    // options in a short form: sentence, word, the sentences of the highlight, the end
    o: function (on, wait, now, off) { return { on: on, wait: wait || 0, now: now || [], off: off }; },
    // ---- places. R: { x, y, f, U, V }
    room: function (name, R, o, f) { return part(k.under(R.x, R.y, R.U, R.V, R.f) + draw(name, R.x, R.y, R.f, f), KP(o)); },
    thing: function (name, R, u, v, o, f, z, hw) { var p = at(R, u, v, z); return k.solid(draw(name, p[0], p[1], R.f, f || {}), o, halo(p[0], p[1], (hw || 40) * R.f, (hw || 40) * .46 * R.f)); },
    who: function (R, u, v, who, o, f) { var p = at(R, u, v); return k.solid(draw('Figure', p[0], p[1], R.f, Object.assign({}, who, f)), o, halo(p[0], p[1], 28 * R.f, 13 * R.f)); },
    person: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, who, f)) + (tag ? label(x, y + 38, tag) : ''), o); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, (hw || 30) * z, (hw || 30) * .46 * z) + draw(name, x, y, z, f || {}), o); },
    // ---- flat
    net: function (x, y, z, id, o, tag) { return k.brain(x, y, z, id, o, tag); },
    tag: function (s, x, y, o) { return part(label(x, y, s), o); },
    ltag: function (s, x, y, o) { return part(label(0, y, s, null, { left: x }), o); },
    note: function (x, y, s, o, a) { return part(k.small(x, y, s, a), KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    msg: function (x, y, lines, o, f) { var m = k.msg(x, y, lines, f); return part(glow(m.x, y, m.w, m.h, 16) + m.s, KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part(glow(x, y, w, h) + k.paper(x, y, w, h, title, c || NAVY), KP(o)); },
    win: function (x, y, w, h, title, icon, o, fill) { return part(glow(x, y, w, h, 18) + k.win(x, y, w, h, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    sheet: function (x, y, w, h, o) { return part(glow(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // a message chip: kind q, a, bad, off, sum, w; dash: it is gone
    chip: function (x, y, w, s, kind, o, f) { f = f || {}; var c = FILL[kind], h = f.h || 42; return part(glow(x, y, w, h, 13) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + (f.dash ? 'none' : c[0]) + '" stroke="' + c[1] + '" stroke-width="1.5"' + (f.dash ? ' stroke-dasharray="6 6"' : '') + '/>' + text(f.mid ? x + w / 2 : x + 16, y + h / 2 + 8.2, s, f.mid ? { a: 'middle', s: f.s } : { s: f.s }), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); }, cut: function (x, y, o) { return part(k.cross(x, y), KP(o)); },
    ar: function (d, tip, o, c, f) { return part(arrow(d, tip, c || NAVY, f), Object.assign({ cls: 'draw keep' }, o)); }
  };
  // a number in a circle, a sheet with two lines, the dos and don'ts, a row of small squares: one square is one request
  k.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', k.work.KP(o)); };
  // a sheet with a name and one line under it
  k.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 42 > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), k.work.KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), k.work.KP(o2 || Object.assign({}, o, { now: [] })));
  };
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', k.work.KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), k.work.KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
  k.squares = function (x, y, n, col, z, c, o, dt, w0) { var s = '', i; for (i = 0; i < n; i++) s += part('<rect x="' + (x + i % col * (z + 6)) + '" y="' + (y + Math.floor(i / col) * (z + 6)) + '" width="' + z + '" height="' + z + '" rx="' + z / 4 + '" fill="' + c + '"/>', k.work.KP(Object.assign({}, o, { wait: (w0 || 0) + i * (dt || 40) }))); return s; };
  k.w = t;
})();

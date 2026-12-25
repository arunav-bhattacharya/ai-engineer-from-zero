/* The helpers of this video (k.h): short names for parts, cards, tables, bars and people. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, RED = '#C07F6E';
  var KP = function (o) { return Object.assign({}, o, { cls: 'keep' + (o && o.cls ? ' ' + o.cls : '') }); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 13) + '"/>'; };
  var h = {
    B: B, bold: bold, KP: KP, hl: hl, RED: RED, C: { teal: '#5E9698', olive: '#8E9F66', brick: RED, navy: NAVY, plum: '#84749B', sand: '#C9B08F', grey: '#8793AC' },
    // the time of a part: o('2@word', '1@a 3@b', off). A start of 0 is there from the beginning; '.' = highlight at its own start
    o: function (st, now, off) { var m = String(st).split('@'), n = now ? now.split(' ').map(function (q) { return q === '.' ? String(st).replace(/[+-]\d+$/, '') : q; }) : [], r = { on: +m[0], now: n }; if (m[1]) r.wait = '@' + m[1]; if (off) r.off = off; return r; },
    tag: function (s, x, y, p, f) { return part(label(x, y, s, null, f), p); },
    ltag: function (s, x, y, p, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), p); },
    txt: function (x, y, s, p, f) { return part(text(x, y, s, f), KP(p)); },
    b: function (x, y, s, p, a) { return part(text(x, y, s, { s: bold, a: a }), KP(p)); },
    note: function (x, y, s, p, a) { return part(k.small(x, y, s, a), KP(p)); },
    paper: function (x, y, w, H, title, c, p) { return part(hl(x, y, w, H) + k.paper(x, y, w, H, title, c || h.C.grey), KP(p)); },
    row: function (x, y, w, a, b, p, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(p)); },
    card: function (x, y, w, rows, p, c) { var H = 26 + rows.length * 34; return part(hl(x, y, w, H) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (H - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(p)); },
    win: function (x, y, w, H, title, icon, p) { return part(hl(x, y, w, H, 18) + k.win(x, y, w, H, title, icon), KP(p)); },
    msg: function (x, y, lines, p, f) { var m = k.msg(x, y, lines, f); return part(hl(m.x, y, m.w, m.h, 16) + m.s, KP(p)); },
    ar: function (d, tip, p, f) { f = f || {}; return part(k.arrow(d, tip, f.c || NAVY, f), Object.assign({}, p, { cls: 'draw keep' })); },
    net: function (x, y, z, id, p, t) { return k.brain(x, y, z, id, p, t === undefined ? 0 : t); },
    mono: function (x, y, s, p) { return part(k.mono(x, y, s), KP(p)); },
    // a code panel: lines = [[html, start, now]]
    code: function (x, y, w, title, lines, p, H, c) { H = H || 40; return h.paper(x, y, w, 78 + lines.length * H, title, c || h.C.grey, p) + lines.map(function (l, i) { var ly = y + 88 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), Object.assign({}, h.o(l[1] === undefined ? p.on : l[1], l[2]), { cls: 'code' })); }).join(''); },
    // a bar with a name above it and its value behind it
    bar: function (x, y, w, H, c, t, p) { return part(hl(x, y, Math.max(w, 6), H, 9) + '<rect x="' + x + '" y="' + y + '" width="' + Math.max(w, 6) + '" height="' + H + '" rx="' + Math.min(6, Math.max(w, 6) / 2) + '" fill="' + c + '"/>' + (t ? text(x + Math.max(w, 6) + 14, y + H / 2 + 8.2, t, B) : ''), KP(p)); },
    sheet: function (x, y, w, H, p, f) { return part(hl(x, y, w, H) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="12"' + (f ? ' style="fill:' + f + '"' : '') + '/>', KP(p)); },
    badge: function (x, y, c, p) { return part('<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + (c ? '#EAF1E8' : '#F6E9E4') + '" stroke="' + (c ? GREEN : RED) + '" stroke-width="1.8"/>' + (c ? k.tick(x, y) : k.xmark(x, y)), KP(p)); },
    pic: function (s, p) { return part(s, KP(p)); },
    person: function (who, x, y, z, p, f, t) { return part(k.halo(x, y, 31 * z, 15 * z) + k.draw('Figure', x, y, z, Object.assign({}, k.CAST[who] || who, f)) + (t === 0 ? '' : label(x, y + 40, t || who)), p); },
    fig: function (who, x, y, z, p, f) { return k.solid(k.draw('Figure', x, y, z, Object.assign({}, k.CAST[who] || who, f)), p, k.halo(x, y, 30 * z, 14 * z)); },
    obj: function (n, x, y, z, p, f, hx, hy) { return k.solid(k.draw(n, x, y, z, f || {}), p, k.halo(x, y, hx || 40 * z, hy || 20 * z)); },
    place: function (n, x, y, z, p, f) { return part(k.draw(n, x, y, z, f || {}), KP(p)); },
    at: function (X, Y, z) { return function (u, v, w) { var q = Q(0, 0, u, v, w || 0); return [X + z * q[0], Y + z * q[1]]; }; }
  };
  k.h = h;
  h.sq = function (x, y, s, ok, p) { return part(k.cell(x, y, ok ? 'ok' : 'bad', s), KP(p)); };
  // the finance office: a shelf with binders on the back wall, a window at the left
  var r = P.r;
  P.K.FinanceOffice = function (x, y, o) {
    var H = 104, b = r(-96, 16, 104, 66, '#C9A67C', { s: 1, rx: 1.6 }) + r(-92, 20, 96, 27, '#EFE4D3') + r(-92, 51, 96, 27, '#EFE4D3'), i, c = ['#5E9698', '#8DA3C4', '#C48C7D', '#8E9F66', '#84749B', '#C9B08F'];
    for (i = 0; i < 18; i++) { var X = -89 + (i % 9) * 10.2, Y = i < 9 ? 24 : 55; if (i === 6 || i === 13) continue; b += r(X, Y, 8.6, 23, c[(i * 5 + 1) % 6], { s: 1, rx: .8 }) + r(X + 2, Y + 5, 4.6, 6, '#fff'); }
    b += '<circle cx="46" cy="34" r="12" fill="#fff" stroke="#6E86AB" stroke-width="1.4"/>' + P.stroke('M46,34 V26 M46,34 h6', '#2C4273', 1.7) + r(74, 24, 34, 40, '#fff', { s: 1, rx: 1.4 }) + P.stroke('M80,34 h22 M80,42 h18 M80,50 h22', '#B9C3D4', 1.7);
    return P.room(x, y, 122, 70, H, P.T.blue, b, P.view(-20, 22, 50, 36, 2, {}), 0);
  };
  var X = 372, Y = 400, F = 1.32, A = h.A = h.at(X, Y, F); h.F = F;
  h.CLERK = { top: '#8D8A6B', topD: '#737054', hair: '#3B2E28', cut: 'short', wears: 'shirt', glasses: 1 };
  h.office = function (he, cl) {
    var d = A(18, 10), q = A(18, -44), s = h.place('FinanceOffice', X, Y, F, h.o(0));
    return s + h.obj('TeacherDesk', d[0], d[1], F * 1.12, h.o(0, cl), { who: h.CLERK, h: 6 }, 70, 34) + h.fig('Helen', q[0] - 26, q[1] - 6, F, h.o(0, he), {}) + h.tag('Helen', 236, 604, h.o(0, he)) + h.tag('Clerk', 350, 604, h.o(0, cl));
  };
  // a receipt with a zigzag edge: title and rows [text, amount]
  h.rec = function (x, y, w, H, title, rows, p) {
    var d = 'M' + x + ',' + y + ' H' + (x + w) + ' V' + (y + H), i, m = Math.round(w / 16), u = w / m; for (i = 1; i <= m; i++) d += ' L' + (x + w - (i - .5) * u) + ',' + (y + H + 8) + ' L' + (x + w - i * u) + ',' + (y + H);
    return part(h.hl(x, y, w, H + 6, 8) + '<path class="sheet" d="' + d + ' Z"/>' + text(x + w / 2, y + 36, title, { a: 'middle', s: h.bold }) + rows.map(function (q, i) { return text(x + 18, y + 76 + i * 34, q[0]) + (q[1] ? text(x + w - 18, y + 76 + i * 34, q[1], { a: 'end', s: h.bold }) : ''); }).join(''), KP(p));
  };
  h.quote = function (x, y, w, lines, p, c) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (lines.length * 32 + 28) + '" rx="11"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + (lines.length * 32 + 18) + '" rx="8" fill="' + (c || '#EDF1F8') + '"/>' + lines.map(function (t, i) { return text(x + 16, y + 33 + i * 32, t); }).join(''), KP(p)); };
})();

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
  // plain lines of text on a sheet: ws = their lengths
  h.skel = function (x, y, ws, p, c, g) { return part('<path d="' + ws.map(function (w, i) { return 'M' + x + ',' + (y + i * (g || 24)) + ' h' + w; }).join(' ') + '" stroke="' + (c || '#D3D8E3') + '" stroke-width="8" stroke-linecap="round"/>', KP(p)); };
  // a table with a thick open book, and a person who reads it. o.who: the options of Figure
  P.K.HealthBook = function (x, y, o) {
    var n = P.n, box = P.box, OAK = P.OAK, p = Q(x, y, -4, 15), a = Q(x, y, -2, -1, 37), s = P.shadow(x, y, -36, 36, -16, 16), L = { t: OAK.t, l: '#E4D9CA', r: '#CDBFAC' };
    s += '<g transform="translate(' + n(p[0]) + ' ' + n(p[1] + 11) + ')">' + P.K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type' }, o.who, { flip: 1 })) + '</g>';
    s += box(x, y, -33, 33, -12, 12, 0, 25, L) + box(x, y, -36, 36, -15, 15, 25, 28, OAK) + box(x, y, -22, 18, -11.5, 10, 28, 36, { t: '#fff', l: '#E3E8F1', r: '#C9D1DF' });
    return s + P.K.CashBook(a[0], a[1]);
  };
  var X = 352, Y = 398, F = 1.45; h.A = h.at(X, Y, F);
  h.home = function (now) { var q = h.A(14, -4); return h.place('LivingRoom', X, Y, F, h.o(0)) + h.obj('HealthBook', q[0], q[1], F * 1.12, h.o(0, now), { who: k.CAST.Nina }, 96, 46); };
})();

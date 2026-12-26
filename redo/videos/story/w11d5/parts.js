/* The parts of the pictures of this video. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, n = P.n, onU = P.onU, ln = P.stroke, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold };
  var KP = function (o) { return Object.assign({}, o, { cls: 'keep ' + ((o && o.cls) || '') }); };
  var ring = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="' + (r || 14) + '"/>'; };
  var h = {
    B: B, KP: KP, RED: '#C07F6E', TEAL: '#5E9698', OLIVE: '#8E9F66', PLUM: '#84749B', GREY: '#8793AC', ring: ring,
    at: function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    raw: function (s, o) { return part(s, KP(o)); },
    txt: function (x, y, s, o, f) { return part(text(x, y, s, f), KP(o)); },
    note: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    tag: function (s, x, y, o, f) { return part(label(x, y, s, null, f), o); },
    ltag: function (s, x, y, o, f) { return part(label(0, y, s, null, Object.assign({ left: x }, f)), o); },
    // a sheet with a title; the lines of its text come with it
    paper: function (x, y, w, hh, title, c, o, lines) { return part(ring(x, y, w, hh) + k.paper(x, y, w, hh, title, c) + (lines || []).map(function (t, i) { return text(x + 26, y + 96 + i * 34, t); }).join(''), KP(o)); },
    win: function (x, y, w, hh, title, icon, o, fill) { return part(ring(x, y, w, hh, 18) + k.win(x, y, w, hh, title, icon, fill), KP(o)); },
    row: function (x, y, w, a, b, o, f) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, Object.assign({ a: 'end', s: bold }, f)) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var hh = 26 + rows.length * 34; return part(ring(x, y, w, hh, 13) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (hh - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    ok: function (x, y, o) { return part(k.tick(x, y), KP(o)); }, no: function (x, y, o) { return part(k.xmark(x, y), KP(o)); },
    // an arrow through its points; the last point is the tip
    ar: function (p, o, c, f) { var a = p[p.length - 2], z = p[p.length - 1], dx = z[0] - a[0], dy = z[1] - a[1], l = Math.hypot(dx, dy), q = p.slice(0, -1).concat([[z[0] - dx / l * 12, z[1] - dy / l * 12]]); return part(k.arrow('M' + q.map(function (e) { return n(e[0]) + ',' + n(e[1]); }).join(' L'), z, c || NAVY, Object.assign({ a: Math.atan2(dy, dx) * 57.2958 }, f)), KP(Object.assign({ cls: 'draw' }, o))); },
    mono: function (x, y, s, o) { return part(k.mono(x, y, s), KP(o)); },
    // a code panel; lines: [html, on, now, wait]
    code: function (x, y, w, title, lines, o, H, c) { H = H || 40; return h.paper(x, y, w, 76 + lines.length * H, title, c || '#8793AC', o) + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1] || o.on, now: l[2] || [], wait: l[3] || 0, off: o.off }); }).join(''); },
    fig: function (who, x, y, z, o, f, tag) { return part(halo(x, y, 31 * z, 15 * z) + draw('Figure', x, y, z, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)) + (tag === 0 ? '' : label(x, y + 40, tag || who)), o); },
    inr: function (who, g, u, v, o, f) { var p = h.at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, typeof who === 'string' ? k.CAST[who] : who, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    put: function (name, g, u, v, z, o, f, r) { var p = h.at(g, u, v, z), e = g.f * ((f && f.k) || 1); return part((r ? halo(p[0], p[1], r * e, r * .5 * e) : '') + draw(name, p[0], p[1], e, f || {}), KP(o)); },
    pic: function (name, x, y, z, o, f, r) { return part(halo(x, y, (r || 22) * z, (r || 22) * .5 * z) + draw(name, x, y, z, f || {}), KP(o)); },
    net: function (x, y, z, id, o, t) { return k.brain(x, y, z, id, o, t); },
    bar: function (x, y, w, c) { return '<rect x="' + x + '" y="' + (y - 5) + '" width="' + w + '" height="10" rx="5" fill="' + (c || '#D3D8E3') + '"/>'; }
  };
  // runs as squares; four lines; a leading line to a thing
  h.lead = function (s, x, y, to, o) { return part(label(x, y, s, to), o); };
  // a sheet of a sitting place: a full rectangle with a highlight
  h.box = function (x, y, w, hh, o, fill, st) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>', KP(o)); };
  // text in a box, centred: a cell
  h.cell = function (x, y, w, hh, s, o, fill, st, f) { return part(ring(x, y, w, hh, 14) + '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + (st || '#C3CAD8') + '" stroke-width="1.6"/>' + [].concat(s).map(function (t, i, l) { return text(x + w / 2, y + hh / 2 + 8 + (i - (l.length - 1) / 2) * 32, t, Object.assign({ a: 'middle' }, i ? {} : f || {})); }).join(''), KP(o)); };
  h.GOOD = { s: 'font-weight:650;fill:#4C7A57' }; h.BAD = { s: 'font-weight:650;fill:#8E4636' }; h.END = { a: 'end', s: bold }; h.MID = { a: 'middle' };
  h.L = function (b, w, d) { return k.when(b, w, 0) + (d || 0); };
  k.h = h;
})();
/* New objects (PRO.K): MailRoom (a mail room with a rack of six trays; hot: the number of one tray), MailTable (a work table), Mail (one letter; side: front or back; stamp: its colour), MailPile (a pile of letters; n), BigMac (a laptop from the front, open for a picture) */
(function () {
  var k = KIT, h = k.h, P = PRO, K = P.K, Q = P.Q, n = P.n, r = P.r, box = P.box, onU = P.onU, onV = P.onV, ln = P.stroke, part = k.part, draw = k.draw, text = k.text, NAVY = k.NAVY, OAK = P.OAK;
  var U = 98, V = 60, H = 94, TC = ['#C48C7D', '#7FB3AC', '#A9B27E', '#8DA3C4', '#A595BE', '#C9A27E'];
  h.TC = TC;
  K.MailRoom = function (x, y, o) {
    o = o || {}; var g = '', i, c, q, w = r(-44, 22, 36, H - 22, '#C9B08F', { s: 1 }) + r(-41, 25, 30, H - 25, '#D9C3A6') + '<circle cx="-15" cy="58" r="1.8" fill="#6B7690"/>', s, p;
    g = P.view(-84, 14, 40, 30, 2); s = P.room(x, y, U, V, H, P.T.sage, g, w, 0, { ground: 'tile' });
    s += box(x, y, -24, 78, 44, 58, 0, 70, OAK, { R: 2 }) + '<g transform="' + onU(x, y, 44, 70) + '">';
    for (i = 0; i < 6; i++) { c = i % 3; q = i < 3 ? 0 : 1; s += r(-19 + c * 33, 6 + q * 32, 28, 24, '#8D7455', { rx: 1.6 }) + r(-17 + c * 33, 20 + q * 32, 24, 8, '#F4F1EB', { rx: .8 }) + r(-17 + c * 33, 23 + q * 32, 24, 1, '#C9C0B2') + r(-13 + c * 33, 1.6 + q * 32, 16, 3.4, TC[i], { rx: 1 }); }
    s += '</g>'; p = Q(x, y, -84, -42); return s + (P.plant ? P.plant(p[0], p[1]) : '');
  };
  K.MailTable = function (x, y) { var s = P.shadow(x, y, -32, 32, -13, 13), L = { t: OAK.t, l: OAK.l, r: OAK.r }; [[-29, 9], [26, 9], [-29, -12], [26, -12]].forEach(function (p) { s += box(x, y, p[0], p[0] + 3, p[1], p[1] + 3, 0, 26, L, { w: .7 }); }); return s + box(x, y, -32, 32, -14, 14, 26, 29.4, OAK, { R: 2 }); };
  K.Mail = function (x, y, o) {
    o = o || {}; var s = '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><ellipse cx="0" cy="1" rx="20" ry="3.4" fill="#17233F" fill-opacity=".12"/><rect x="-18" y="-25" width="36" height="25" rx="1.8" fill="#FBF8F2" stroke="#8792A8" stroke-width=".9"/>';
    if (o.side === 'back') s += ln('M-17.4,-24 L0,-10 L17.4,-24', '#B9C1D0', 1.1) + (o.lines ? ln('M-7,-6.4 h14 M-7,-3 h9', '#5F7396', 1.5) : '');
    else s += (o.blank ? '' : ln('M-6,-11.4 h15 M-6,-7.6 h15 M-6,-3.8 h9', '#5F7396', 1.5)) + (o.stamp ? '<rect x="8.6" y="-22.6" width="7" height="8" rx=".8" fill="' + o.stamp + '" stroke="#fff" stroke-width=".8"/>' : '');
    return s + '</g>';
  };
  K.MailPile = function (x, y, o) { o = o || {}; var s = P.shadow(x, y, -12, 12, -8, 8), i, m = o.n || 5; for (i = 0; i < m; i++) s += box(x + (i % 3 - 1) * 1.1, y, -12, 12, -8, 8, i * 2, i * 2 + 1.6, { t: '#FBF8F2', l: '#EDE7DB', r: '#D6CFC1' }, { w: .6 }); var p = Q(x, y, 0, 0, m * 2); return s + (o.c ? '<path d="M' + n(p[0] + 6) + ',' + n(p[1] - 2) + ' l4,-2 l4,2 l-4,2 Z" fill="' + o.c + '"/>' : ''); };
  K.BigMac = function (x, y) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><ellipse cx="0" cy="4" rx="112" ry="7" fill="#17233F" fill-opacity=".12"/><rect x="-88" y="-122" width="176" height="114" rx="7" fill="#46536E"/><rect x="-82" y="-116" width="164" height="102" rx="3" fill="#F8F9FC"/><path d="M-108,-8 H108 L100,2 q-1,2 -5,2 H-95 q-4,0 -5,-2 Z" fill="#C9D0DE" stroke="#8792A8" stroke-width="1"/><path d="M-16,-8 h32 q-1,4 -5,4 h-22 q-4,0 -5,-4 Z" fill="#A9B2C4"/></g>'; };
  h.R = { x: 392, y: 400, f: 1.62 };
  h.CLERK = { top: '#8DA3C4', topD: '#7088AE', hair: '#7A4A2C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  h.LAB = ['late_fee', 'autopay', 'refund'];
  h.room = function (oliv, clerk, cf) { return h.put('MailRoom', h.R, 0, 0, 0, { on: 0 }) + (oliv ? h.inr('Olivia', h.R, 62, -4, oliv, { flip: 1 }) : '') + h.inr(h.CLERK, h.R, -10, 4, clerk, Object.assign({ pose: 'type' }, cf)) + h.put('MailTable', h.R, 0, -30, 0, { on: 0 }); };
  h.desk = function (name, u, o, f, r) { return h.put(name, h.R, u, -30, 29.6, o, f, r || 16); };
  h.frames = function () { return ''; };
})();

(function () {
  var k = KIT, t = {}, part = k.part, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, RED = k.work.RED, KP = k.work.KP, bold = k.work.bold, B = k.work.B;
  // two columns: a part of the comparison, and the real part. R: [left, right, a small line, sentence, word left, word right, colour]
  t.pairs = function (R, h1, h2) {
    var w = k.work, s = '', X = 96, X2 = 560, H = Math.min(100, 500 / R.length), y = function (i) { return 200 + i * H; };
    s += w.txt(X + 20, 140, h1, { on: 0 }, w.B) + w.txt(X2 + 24, 140, h2, { on: 0 }, w.B);
    R.forEach(function (q, i) { var Y = y(i);
      s += part('<rect class="hl" x="' + (X - 6) + '" y="' + (Y - 40) + '" width="332" height="80" rx="16"/><rect class="sheet" x="' + X + '" y="' + (Y - 34) + '" width="320" height="68" rx="12"/>' + text(X + 24, Y + 8, q[0]), w.KP({ on: i ? q[3] : 0, now: [q[3] + q[4]], wait: i ? q[4] : 0 }));
      s += w.ar('M430,' + Y + ' H532', [544, Y], { on: q[3], wait: q[5] }) + part('<rect class="hl" x="' + (X2 - 6) + '" y="' + (Y - 40) + '" width="636" height="80" rx="16"/><rect x="' + X2 + '" y="' + (Y - 34) + '" width="624" height="68" rx="12" fill="' + q[6] + '"/>' + text(X2 + 24, Y + 8, q[1], w.B) + text(X2 + 240, Y + 8, q[2]), w.KP({ on: q[3], now: [q[3] + q[5]], wait: q[5] })); });
    return s;
  };
  k.f5 = t;
  // two columns of rules: [head line, reason, beat, word of the head, word of the reason]
  k.dos = function (yes, no) {
    var s = '', W = 532, X = [96, 652], Y = 110, HD = 56, H = 112;
    [['Do', '#E3EFE3', yes], ['Do not', '#F6E9E3', no]].forEach(function (c, j) { var x = X[j], n = c[2].length;
      s += part('<rect class="sheet" x="' + x + '" y="' + Y + '" width="' + W + '" height="' + (HD + n * H + 6) + '" rx="12"/><path d="M' + x + ',' + (Y + HD) + ' V' + (Y + 12) + ' a12,12 0 0 1 12,-12 H' + (x + W - 12) + ' a12,12 0 0 1 12,12 V' + (Y + HD) + ' Z" fill="' + c[1] + '"/>' + text(x + 28, Y + 37, c[0], B), KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
      c[2].forEach(function (r, i) { var y = Y + HD + 4 + i * H; if (k.tw2(r[0], 24, 650) + 76 > W || k.tw(r[1]) + 76 > W) throw new Error('card too narrow: ' + r[0] + ' / ' + r[1]);
        if (i) s += part('<path d="M' + (x + 24) + ',' + y + ' H' + (x + W - 24) + '" stroke="#E3E7EF" stroke-width="1.6"/>', KP({ on: j ? Math.min.apply(null, c[2].map(function (r) { return parseInt(r[2], 10); })) : 0, wait: 0 }));
        s += part('<rect class="hl' + (j ? ' hbad' : '') + '" x="' + (x + 10) + '" y="' + (y + 8) + '" width="' + (W - 20) + '" height="' + (H - 16) + '" rx="9"/>' + (j ? k.xmark(x + 36, y + 40) : k.tick(x + 35, y + 40)) + text(x + 62, y + 48, r[0], B), KP({ on: r[2], now: [r[2]], wait: r[3] })) + k.work.txt(x + 62, y + 82, r[1], { on: r[2], wait: r[4] }, { c: 'k' }); }); });
    return s;
  };
})();

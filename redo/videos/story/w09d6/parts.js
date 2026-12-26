/* The helpers of this video (k.h): short names for parts, cards, tables, bars and people. */
(function () {
  var k = KIT, P = PRO, Q = P.Q, part = k.part, text = k.text, label = k.label, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, RED = '#C07F6E';
  var KP = function (o) { return Object.assign({}, o, { cls: 'keep' + (o && o.cls ? ' ' + o.cls : '') }); };
  var hl = function (x, y, w, h, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="' + (r || 13) + '"/>'; };
  var h = {
    B: B, bold: bold, KP: KP, hl: hl, RED: RED, C: { teal: '#5E9698', olive: '#8E9F66', brick: RED, navy: NAVY, plum: '#84749B', sand: '#5E9698', grey: '#8793AC' },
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
  h.skel = function (x, y, ws, p, c, g) { return part('<path d="' + ws.map(function (w, i) { return 'M' + x + ',' + (y + i * (g || 24)) + ' h' + w; }).join(' ') + '" stroke="' + (c || '#D3D8E3') + '" stroke-width="8" stroke-linecap="round"/>', KP(p)); };
  // the furnished flat of Max: a living room with a floor lamp, an armchair and a side table
  var X = 390, Y = 426, F = h.F = 1.62, A = h.A = h.at(X, Y, F);
  // the bed: a frame of wood, a white mattress, a pillow and a blanket
  h.bed = function () { var b = PRO.box, q = { w: .8 }; return '<g transform="translate(' + X + ' ' + Y + ') scale(' + F + ')">' + PRO.shadow(0, 0, 46, 100, -58, -22) + b(0, 0, 44, 100, -58, -22, 0, 8, PRO.OAK, q) + b(0, 0, 46, 98, -56, -24, 8, 15, { t: '#FFFFFF', l: '#EEF1F6', r: '#DDE3EC' }, q) + b(0, 0, 44, 84, -57, -23, 15, 17, { t: '#A9BDDA', l: '#8DA3C4', r: '#6E86AB' }, q) + b(0, 0, 87, 96, -52, -28, 15, 19, { t: '#FFFFFF', l: '#EEF1F6', r: '#DDE3EC' }, q) + '</g>'; };
  h.flat = function (n) { var l = A(3, 46), c = A(-22, -22), t = A(20, -44); n = n || {};
    return h.place('LivingRoom', X, Y, F, h.o(0)) + h.obj('FloorLamp', l[0], l[1], F, h.o(0, n.lamp), {}, 34, 17) + h.obj('Armchair', c[0], c[1], F, h.o(0, n.chair), { empty: 1, tone: 'teal' }, 44, 22) + h.obj('SideTable', t[0], t[1], F, h.o(0, n.table), {}, 36, 18) + part(h.bed(), KP(h.o(0))); };
  h.wires = function (p) { return part('<path d="M' + A(3, 66, 6).join() + ' L' + A(3, 66, 81).join() + ' L' + A(-92, 66, 81).join() + '" fill="none" stroke="#E8795F" stroke-width="3.6" stroke-dasharray="7 6"/>', KP(p)); };
  // the same flat in the evening: darker, a night window, and the light of the lamp (id lampL), which goes on and off
  h.evening = function (who, p, lit) {
    var l = A(3, 46), c = A(-22, -22), t = A(20, -44), m = A(-44, 28), D = k.draw, pt = function (u, y) { return A(u, 66, 92 - y).map(function (e) { return e.toFixed(1); }).join(); }, moon = A(66, 66, 70), y = l[1] - 74 * F;
    var room = '<g style="filter:brightness(.68) saturate(.8)">' + D('LivingRoom', X, Y, F, {}) + '<path d="M' + pt(39, 14) + ' L' + pt(77, 14) + ' L' + pt(79, 53) + ' L' + pt(37, 53) + ' Z" fill="#26365C"/><circle cx="' + moon[0] + '" cy="' + moon[1] + '" r="8" fill="#FFF6DC"/>' + D('FloorLamp', l[0], l[1], F, {}) + D('Figure', m[0], m[1], F, who) + D('Armchair', c[0], c[1], F, { empty: 1, tone: 'teal' }) + D('SideTable', t[0], t[1], F, {}) + h.bed() + '</g>';
    var light = '<defs><radialGradient id="lampG"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".95"/><stop offset=".35" stop-color="#FFDF8E" stop-opacity=".5"/><stop offset="1" stop-color="#FFD873" stop-opacity="0"/></radialGradient></defs><circle cx="' + l[0] + '" cy="' + y + '" r="' + 62 * F + '" fill="url(#lampG)"/><ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="' + 40 * F + '" ry="' + 19 * F + '" fill="#FFE29A" fill-opacity=".45"/><g transform="translate(' + l[0] + ' ' + l[1] + ') scale(' + F + ')"><path d="M-7,-82 h14 q3.2,0 4.2,3 l5.4,15.4 q.8,2.6 -1.8,3.4 q-14.8,4.6 -29.6,0 q-2.6,-.8 -1.8,-3.4 l5.4,-15.4 q1,-3 4.2,-3 Z" fill="#FFF0BE" stroke="#E0A93A" stroke-width="1"/></g>';
    return part(room, KP(p)) + part('<g id="lampL">' + light + '</g>', KP(lit));
  };
  // the times of the light: on, off, on, off, on
  h.flicker = function (mv, a) { var K = [[0, [0, 0], 1]], i; for (i = 0; i < 2; i++) K.push([a + 420 + i * 760, [0, 0], 1], [a + 480 + i * 760, [0, 0], 0], [a + 740 + i * 760, [0, 0], 0], [a + 800 + i * 760, [0, 0], 1]); k.fly('lampL', mv, K); };
})();

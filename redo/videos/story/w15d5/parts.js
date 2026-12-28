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
  h.sq = function (x, y, s, ok, p) { return part(ok === null ? '<rect x="' + (x - s / 2) + '" y="' + (y - s / 2) + '" width="' + s + '" height="' + s + '" rx="6" fill="#F1F3F7" stroke="#C3CAD8" stroke-width="1.2"/>' : k.cell(x, y, ok ? 'ok' : 'bad', s), KP(p)); };
  // small signs for the services: a table of the bank, a page of rules
  h.db = function (x, y, z, p) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><path d="M-8,-6 V6.5 a8,3 0 0 0 16,0 V-6" fill="#DCE5F4" stroke="#6E86AB" stroke-width=".5"/><ellipse cx="0" cy="-6" rx="8" ry="3" fill="#fff" stroke="#6E86AB" stroke-width=".5"/></g>', KP(p)); };
  // the hall of the school: two doors in the back wall with a sign over each, a plan of the ways out between them, a bell on the left wall
  //   o.a, o.b: 'shut' | 'open' | 'tape' (blocked for the drill) | 'wood' (closed with boards); o.date: the plan has a date
  var n = P.n, r = P.r, ln = P.stroke;
  function door(X, H, st) {
    var w = 42, t = 68, y = H - t, s = r(X - 4, y - 4, w + 8, t + 4, '#8FA6AC', { s: 1, rx: 1.4 });
    if (st === 'open') s += r(X, y, w, t, '#EAF1E4') + '<path d="M' + (X + w) + ',' + y + ' l-11,5 v' + (t - 7) + ' l11,2 Z" fill="#93B1B7" stroke="#567880" stroke-width=".9"/>';
    else s += r(X, y, w, t, '#7E9FA6', { s: 1 }) + r(X + 7, y + 8, w - 14, 18, '#D6E2F0', { s: 1, rx: 1.4 }) + ln('M' + (X + 5) + ',' + (y + 39) + ' h' + (w - 10), '#E4EAF0', 2.6);
    if (st === 'tape') s += ln('M' + (X - 3) + ',' + (y + 12) + ' L' + (X + w + 3) + ',' + (H - 12) + ' M' + (X + w + 3) + ',' + (y + 12) + ' L' + (X - 3) + ',' + (H - 12), '#C07F6E', 5) + ln('M' + (X - 3) + ',' + (y + 12) + ' L' + (X + w + 3) + ',' + (H - 12) + ' M' + (X + w + 3) + ',' + (y + 12) + ' L' + (X - 3) + ',' + (H - 12), '#fff', 1.4);
    if (st === 'wood') s += [16, 34, 52].map(function (d) { return r(X - 6, y + d - 4, w + 12, 8, '#C9A67C', { s: 1, rx: 1.2 }); }).join('');
    return s + r(X + 8, 14, 26, 11, '#5C8A67', { s: 1, rx: 1.6 }) + ln('M' + (X + 14) + ',19.5 h13 m-4,-3 l4,3 l-4,3', '#fff', 1.7);
  }
  P.K.SchoolHall = function (x, y, o) {
    var H = 104, b, w; o = o || {};
    b = door(-104, H, o.a || 'shut') + door(60, H, o.b || 'shut') + r(-34, 26, 66, 44, '#fff', { s: 1, rx: 1.6 }) + r(-26, 37, 50, 26, '#EDF1F8', { s: 1 }) + ln('M-9,37 v10 M8,37 v10 M-26,51 h50', '#9FB0CC', 1.1) + ln('M-1,57 h-17 v-14 m-3,4 l3,-4 l3,4 M-1,57 h17 v-14 m-3,4 l3,-4 l3,4', '#5C8A67', 1.8) + (o.date ? r(8, 28.4, 20, 6, '#2C4273', { rx: 1 }) : '');
    w = '<circle cx="4" cy="30" r="9" fill="#C07F6E" stroke="#8E4F41" stroke-width=".9"/><circle cx="4" cy="30" r="3.4" fill="#F4E2DD" stroke="#8E4F41" stroke-width=".7"/>' + P.view(-46, 22, 34, 34, 2, {});
    return P.room(x, y, 126, 66, H, P.T.blue, b, w, 0);
  };
  var X = 372, Y = 408, F = 1.3, A = h.A = h.at(X, Y, F); h.F = F;
  h.TEACH = { top: '#84749B', topD: '#6B5D82', hair: '#A9A39C', cut: 'short', wears: 'shirt', pants: '#4A5265', pantsD: '#3B4254' };
  k.CAST.Mia = { top: '#6F87B0', topD: '#58709A', hair: '#5A3A28', cut: 'bob', wears: 'hoodie', skin: '#E2BFA4', skinD: '#C79E82', pants: '#465069', pantsD: '#394259' };
  h.KIDS = [{ top: '#5E9698', topD: '#47787B', hair: '#6B4A35' }, { top: '#C48C7D', topD: '#A06F60', hair: '#241D1B', skin: '#8A5F47', skinD: '#744D38', long: 1 }, { top: '#8E9F66', topD: '#72824E', hair: '#C2A27E' }, { top: '#8DA3C4', topD: '#6E86AB', hair: '#3A2C26', skin: '#A97C5F', skinD: '#946A50' }];
  h.hall = function (p, f) { return h.place('SchoolHall', X, Y, F, p, f); };
  h.man = function (who, u, v, p, f) { var q = A(u, v); return h.fig(who, q[0], q[1], F, p, f); };
  h.kids = function (L, p, f) { return k.solid(L.map(function (q, i) { var m = A(q[0], q[1]); return k.draw('Pupil', m[0], m[1], F, Object.assign({}, h.KIDS[i], f)); }).join(''), p, ''); };
  // the app of Mia with its three services at the right. f.st: [bill, policy, model] each [start, now]; f.bad: index with a red wrapper
  h.serv = function (i, p, f) {
    var y = 112 + i * 158, x = 800, W = 384; f = f || {};
    return h.sheet(x, y, W, 130, p) + (i === 2 ? h.net(x + 66, y + 65, .46, '', p) : i === 1 ? h.pic(k.page(x + 66, y + 65, 1.35), p) : h.db(x + 66, y + 66, 3.4, p)) + h.b(x + 128, y + 58, ['Bill service', 'Policy service', 'Chat model'][i], p) + h.txt(x + 128, y + 94, ['the bill', 'the rules', 'the words'][i], p);
  };
  h.wrap = function (i, p) { var y = 112 + i * 158; return part('<rect x="790" y="' + (y - 10) + '" width="404" height="150" rx="16" fill="none" stroke="' + RED + '" stroke-width="3.4" stroke-dasharray="9 7"/>', KP(p)); };
})();

// version 3: the flat parts of the engine (k.work) with the parts of this video: a sheet with two lines, a number, a list of rules
(function () {
  var k = KIT, part = k.part, text = k.text, NAVY = k.NAVY, KP = k.work.KP, B = k.work.B, t = k.z = Object.assign({}, k.work), h = { hl: function (x, y, w, H, r) { return '<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (H + 12) + '" rx="' + (r || 12) + '"/>'; } };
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


/* k.sig: the known sign of a service and its name, for a solid block (the bank has none: no known sign says “bank”). The same service has the same sign in all steps; on a red block the tile is red too. */
(function () { var k = KIT, N = { Policy: 'document', 'Policy service': 'document', Model: 'llm', 'Right text': 'document', 'Old text': 'document' }; k.sig = function (t, z, bad) { return N[t] ? '<span style="vertical-align:top;display:inline-flex;align-items:center;gap:9px"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.known(N[t], 0, 0, 24, bad ? { state: 'dead' } : {}) + '</svg>' + t + '</span>' : t; }; })();

/* The object of this video: the app and its three services on one board, and a glass cover for one of them: the fault. */
(function () {
  var k = KIT, v = k.studio, GONE = { x: 0, y: 0, o: 0, s: .001 }, N = ['bank', 'rules', 'model'], T = { bank: 'Bank', rules: 'Policy', model: 'Model' }, Y = { bank: -104, rules: 0, model: 104 }, C = { base: 'sky', bad: 'clay', ok: 'mint', off: 'slate' }, CS = ['base', 'bad', 'ok', 'off'];
  if (!k.CAST.Mia) k.CAST.Mia = { top: '#6F87B0', topD: '#586F97', hair: '#5A3A28', cut: 'bob' };
  var R = N.map(function (n, i) { var dx = 300, dy = Y[n]; return { w: Math.round(Math.hypot(dx, dy)), p: { x: -20, y: dy / 2, z: 6, rz: Math.atan2(dy, dx) * 180 / Math.PI } }; });
  var g = k.sv = {
    N: N, GONE: GONE, Y: Y,
    at: function (n) { return { x: 150, y: Y[n], z: 40 }; }, gl: function (n) { return { x: 150, y: Y[n], z: 52 }; }, app: { x: -190, y: 0, z: 52 },
    html: function (id) { return '<div class="a d3" id="' + id + 'g" style="left:0;top:0;width:0;height:0">' + v.solid(id + 'board', '', 640, 350, 'slate', { d: 22, r: 34 }) + R.map(function (r, i) { return v.solid(id + 'r' + i, '', r.w, 12, 'slate', { d: 10, r: 5 }); }).join('') + v.solid(id + 'app', 'App', 170, 150, 'blue', { d: 84, fs: 34, r: 22 }) + N.map(function (n) { return CS.map(function (c) { return v.solid(id + n + c, k.sig(T[n], 30, c === 'bad'), 176, 70, C[c], { d: 62, fs: 30, r: 15 }); }).join(''); }).join('') + v.glass(id + 'gl', 216, 98, '', { d: 96, r: 22, e: 7 }) + '</div>'; },
    // st: {bank: 'base', rules: .., model: ..}; cover: the service under the glass
    set: function (id, st, cover) { v.move(id + 'board', false, [[0, { x: 0, y: 0, z: -26 }]]); R.forEach(function (r, i) { v.move(id + 'r' + i, false, [[0, r.p]]); }); v.move(id + 'app', false, [[0, g.app]]); N.forEach(function (n) { CS.forEach(function (c) { v.move(id + n + c, false, [[0, st[n] === c ? g.at(n) : GONE]]); }); }); v.move(id + 'gl', false, [[0, cover ? g.gl(cover) : GONE]]); },
    turn: function (id, n, from, to, a) { var p = g.at(n), way = [[0, p], [a, p, v.OUT], [a + 240, Object.assign({}, p, { z: p.z + 44 }), v.IO], [a + 660, p]]; v.move(id + n + from, true, way); v.tint(id + n + from, id + n + to, way, a + 100, 240); },
    cover: function (id, n, a) { var p = g.gl(n); v.move(id + 'gl', true, [[0, GONE], [Math.max(a, 10), Object.assign({}, p, { y: p.y - 150, z: 150, o: 0 }), v.OUT], [Math.max(a, 10) + 160, Object.assign({}, p, { y: p.y - 130, z: 140 }), v.IN], [Math.max(a, 10) + 700, p]]); },
    all: function (c) { return { bank: c, rules: c, model: c }; }
  };
})();

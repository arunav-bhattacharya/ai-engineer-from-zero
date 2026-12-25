/* Zoe and Carl look for a flat: the copy shop, a bank statement with a number that a pen covers, the drawer with the original; and flat cards for the support app.
   New objects (PRO.K): CopierPages {pages: 'full' | 'black'} (ShopCopier with bank pages in its tray), LockDrawers {open} (a low cabinet, its top drawer has a lock and a key), InkPen (a black marker).
   ZoeRoom is a copy from w07d3. Flat (KIT.f10): stm = a bank statement from near, pg = a small page, grid = the digits of a number in squares. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, r = P.r, n = P.n, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, ln = P.stroke, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; }, INK = '#2B2F3A';
  // three road signs, about 20 wide, around 0,0
  var SIGN = [
    '<path d="M0,-10 L10.5,8 H-10.5 Z" fill="#fff" stroke="#B4604F" stroke-width="2.6" stroke-linejoin="round"/><path d="M-3.6,3.6 L3.6,-1.4 M-3.6,-1.4 L3.6,3.6" stroke="#36425C" stroke-width="1.6" stroke-linecap="round"/>',
    '<circle r="10" fill="#fff" stroke="#B4604F" stroke-width="2.8"/><path d="M-5,0 H5" stroke="#36425C" stroke-width="2.4" stroke-linecap="round"/>',
    '<circle r="10.4" fill="#4D659A"/><path d="M0,6 V-5 M-4,-1.4 L0,-5.6 L4,-1.4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'];
  var board = function (x, y, w, h, list, z) { return P.hang(x, y, w, h, 2) + r(x, y, w, h, '#F6F8FB', { s: 1, rx: 1.6 }) + list.map(function (i, j) { return '<g transform="translate(' + n(x + w * (j + .5) / list.length) + ' ' + n(y + h / 2) + ') scale(' + z + ')">' + SIGN[i] + '</g>'; }).join(''); };
  // ---- the room of Zoe: a shelf with books, a board with road signs, a window, a rug
  K.ZoeRoom = function (x, y) {
    var g = board(-76, 14, 60, 30, [0, 1, 2], .68), w, i, H = [13, 11, 14, 10, 12, 13], C = ['#8DA3C4', '#C07F6E', '#93AB90', '#D9C3A6', '#A394B8', '#5E9698'], p = Q(x, y, 82, 44);
    for (i = 0; i < 6; i++) g += r(8 + i * 6.4, 38 - H[i], 5.4, H[i], C[i], { s: 1 });
    g += r(2, 38, 74, 3, '#C0AD95', { s: 1 }) + r(54, 26, 14, 12, '#fff', { s: 1 }) + ln('M57,35 l3.4,-5 l3,3.6 l2,-1.8', '#93AB90', 1.3);
    w = P.view(-36, 14, 62, 40, 2);
    return P.room(x, y, 98, 62, 94, T.sage, g, w, [-62, 62, -46, 30], { ground: 'wood' }) + P.plant(p[0], p[1]);
  };
  // ---- the copier of the copy shop with a pile of bank pages in its tray
  K.CopierPages = function (x, y, o) {
    o = o || {}; var s = K.ShopCopier(x, y, {}), W = { t: '#FFFFFF', l: '#EEF1F6', r: '#C9D1DF' }, m = function (u, v0, v1, c, w) { var p = Q(x, y, u, v0, 32.4), q = Q(x, y, u, v1, 32.4); return ln('M' + n(p[0]) + ',' + n(p[1]) + ' L' + n(q[0]) + ',' + n(q[1]), c, w); };
    if (o.pages) s += box(x, y, 24.6, 37.4, -9, 9, 28, 32, W, { w: .7 }) + m(27.4, -6, 2, '#5E9698', 1.8) + m(30, -6, 6, '#A9B5CD', 1.1) + m(32.4, -6, 6, o.pages === 'black' ? INK : '#C07F6E', 2) + m(35, -6, 3, '#A9B5CD', 1.1);
    return s;
  };
  // ---- a low cabinet with three drawers; the top one has a lock with a key
  K.LockDrawers = function (x, y) {
    var s = P.shadow(x, y, -22, 22, -13, 13) + box(x, y, -21, 21, -12, 12, 0, 41, { t: '#F3F6FA', l: '#DDE4EE', r: '#A9B9D3' }) + box(x, y, -23, 23, -14, 14, 41, 44.5, OAK), g = '', i;
    for (i = 0; i < 3; i++) g += r(-18.5, 3 + i * 12.6, 37, 11, i ? '#F3F6FA' : '#C9D3E6', { s: 1, rx: 1.4 }) + r(-5, 7.4 + i * 12.6, 10, 2.2, '#5A6884', { rx: 1 });
    g += '<circle cx="12.6" cy="8.6" r="2.7" fill="#fff" stroke="#46536E" stroke-width="1"/>' + ln('M12.6,8.6 v6.4', '#8A6D3F', 1.7) + '<circle cx="12.6" cy="16.6" r="2" fill="none" stroke="#8A6D3F" stroke-width="1.4"/>';
    return s + '<g transform="' + P.onU(x, y, -12, 41) + '">' + g + '</g>';
  };
  // ---- a black marker, flat, its point at (x, y)
  K.InkPen = function (x, y) { return '<g transform="translate(' + x + ' ' + y + ') rotate(38)"><path d="M-3,-10 L0,0 L3,-10 Z" fill="' + INK + '"/><rect x="-6" y="-26" width="12" height="17" rx="3" fill="#8793AC" stroke="#46536E" stroke-width="1.2"/><rect x="-7.5" y="-88" width="15" height="64" rx="4" fill="#3B4560" stroke="#28314A" stroke-width="1.2"/><rect x="-7.5" y="-72" width="15" height="9" fill="#DCE5F4"/><path d="M-3.6,-58 V-32" stroke="#6C7896" stroke-width="2" stroke-linecap="round"/></g>'; };
  var NUM = { Carl: '3047 1822 6095', Zoe: '5120 7746 2831' }, INC = { Carl: '2,150', Zoe: '2,480' };
  var t = {
    B: B, bold: bold, KP: KP, at: at, INK: INK, R: { x: 345, y: 392, f: 1.62 }, TEAL: '#5E9698', PLUM: '#A394B8', OLIVE: '#8E9F66', BLUE: '#8DA3C4', RED: '#C07F6E', CARD: '4111 1111 1111 1111', MASK: '[CARD ending 1111]', NUM: NUM, INC: INC,
    CARL: { top: '#7088A8', topD: '#58708F', hair: '#B5834F', cut: 'short', wears: 'tee', pants: '#5A5046', pantsD: '#483F38' },
    LORD: { top: '#7A6A58', topD: '#625444', hair: '#A9A6A2', cut: 'short', wears: 'jumper', pants: '#454C5E', pantsD: '#383E4E' },
    HELP: { top: '#5E9698', topD: '#47787B', hair: '#5B3A2A', cut: 'pony', wears: 'shirt', pants: '#3F4B66', pantsD: '#323D56' },
    L: function (b, w, d) { return k.when(b, w, 0) + (d || 0); },
    man: function (o2, x, y, z, o, f, name) { return k.solid(draw(name || 'Figure', x, y, z, Object.assign({}, o2, f)), o, halo(x, y, 30 * z, 14 * z)); },
    zoe: function (x, y, z, o, f) { return t.man(k.CAST.Zoe, x, y, z, o, f); },
    room: function (name, o, g) { g = g || t.R; return part(draw(name, g.x, g.y, g.f, {}), KP(o)); },
    thing: function (name, p, z, o, f) { return k.solid(draw(name, p[0], p[1], z, f || {}), o, halo(p[0], p[1], 26 * z, 12 * z)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    hl: function (x, y, w, h, bad) { return '<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>'; },
    paper: function (x, y, w, h, title, c, o) { return part(t.hl(x, y, w, h) + k.paper(x, y, w, h, title, c), KP(o)); },
    txt: function (x, y, s, o, q) { return part([].concat(s).map(function (l, i) { return text(x, y + i * 33, l, q || {}); }).join(''), KP(o)); },
    lit: function (x, y, w, h, o, bad) { return part('<rect class="hl' + (bad ? ' hbad' : '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>', KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part(t.hl(x, y, w, h) + '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    ar: function (d, tip, o, a, c) { return part(arrow(d, tip, c || NAVY, { a: a || 0 }), Object.assign({}, o, { cls: 'draw keep' })); },
    lab: function (x, y, s, o, right) { return part(label(0, y, s, null, right ? { right: x } : { left: x }), o); },
    big: function (x, y, s, o, a) { return part('<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + ' style="font-size:36px;font-weight:650">' + s + '</text>', KP(o)); },
    badge: function (x, y, ok, o, z) { return part(k.cell(x, y, ok ? 'ok' : 'bad', z || 38), KP(o)); },
    model: function (x, y, z, id, o, name) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (name ? text(x, y + 74 * z + 26, name, { a: 'middle', s: bold }) : ''), KP(o)); },
    msg: function (C, y, lines, right, o) { var m = k.msg(C.x + 14, y, lines, right ? { right: C.x + C.w - 14 } : {}); return part(t.hl(m.x + 2, y + 2, m.w - 4, m.h - 4) + m.s, KP(o)); },
    ink: function (x, y, w, h, o) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + INK + '"/>', KP(o)); },
    // a bank statement from near, h = 222. who: Carl | Zoe
    stm: function (x, y, w, who, o, title) { return t.paper(x, y, w, 222, title || 'Bank statement', t.TEAL, o) + part([['Name', who], ['Income', INC[who]], ['Account', NUM[who]]].map(function (q, i) { return text(x + 26, y + 98 + i * 46, q[0], { c: 'k' }) + text(x + w - 26, y + 98 + i * 46, q[1], { a: 'end' }); }).join(''), KP(Object.assign({}, o, { now: [] }))); },
    // the pen on the account number: the start of it, or all of it (all = 1)
    pen: function (x, y, w, who, o, all) { var f = k.tw(NUM[who]), l = k.tw(' ' + NUM[who].slice(-4)); return t.ink(x + w - 26 - f - 5, y + 98 + 92 - 23, f - (all ? -10 : l), 31, o); },
    // a small page, 72 x 92; b: 'full' (the number is red), 'black', 'end' (the number is black, its end stays)
    page: function (x, y, b, z) { z = z || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect class="sheet" x="0" y="0" width="72" height="92" rx="6"/><path d="M0,8 a8,8 0 0 1 8,-8 H64 a8,8 0 0 1 8,8 Z" fill="' + t.TEAL + '"/><path d="M12,24 H42 M12,38 H58 M12,50 H52" stroke="#B9C1D0" stroke-width="4" stroke-linecap="round"/><rect x="10" y="62" width="' + (b === 'full' || b === 'all' ? 52 : 38) + '" height="12" rx="3" fill="' + (b === 'full' ? '#D79A8B' : INK) + '"/>' + (b === 'full' || b === 'all' ? '' : '<path d="M53,68 H61" stroke="#8793AC" stroke-width="4" stroke-linecap="round"/>') + '</g>'; },
    pages: function (x, y, m, step, b, o, z, ms) { var s = '', i, w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0; for (i = 0; i < m; i++) s += part(t.hl(x + i * step, y, 72 * (z || 1), 92 * (z || 1), b === 'full') + t.page(x + i * step, y, b, z), KP(Object.assign({}, o, { wait: w + i * (ms === undefined ? 180 : ms) }))); return s; },
    // sixteen squares, one digit in each; f(i, digit) gives [text, kind]: '' normal, 'gone' dashed, 'nv' navy, 'ok' green
    grid: function (x, y, st, f, o, ms) { var s = '', i, q, c, w = typeof o.wait === 'string' ? k.when(o.on, o.wait) : o.wait || 0; for (i = 0; i < 16; i++) { q = f(i); if (!q) continue; c = { '': ['#fff', '#A9B5CD', k.INK], nv: [NAVY, NAVY, '#fff'], ok: ['#E6EFE6', GREEN, k.INK], blue: ['#DCE5F4', '#8DA3C4', k.INK], gone: ['none', '#C3CAD8', k.INK], bad: ['#F4E2DD', k.BAD, k.INK] }[q[1] || '']; s += part('<rect x="' + (x + i * st) + '" y="' + (y - 21) + '" width="' + (st - 12) + '" height="42" rx="7" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.5"' + (q[1] === 'gone' ? ' stroke-dasharray="5 5"' : '') + '/>' + (q[0] === '' ? '' : text(x + i * st + (st - 12) / 2, y + 8.4, q[0], { a: 'middle', s: 'fill:' + c[2] })), KP(Object.assign({}, o, { now: [], wait: w + (ms ? (ms > 0 ? i : 15 - i) * Math.abs(ms) : 0) }))); } return s; }
  };
  k.f10 = t;
})();

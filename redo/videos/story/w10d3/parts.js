/* The helpers of this video: the tea shop of Kate with a desk and a tray, a bank, and flat cards. Objects: objects-tea.js. New: PRO.K.InTray, PRO.K.TrayDesk, PRO.K.BankHouse */
(function () {
  'use strict';
  var P = PRO, K = P.K, Q = P.Q, OAK = P.OAK, W = P.W, box = P.box, face = P.face, onU = P.onU, r = P.r, n = P.n, HL = P.HL, lw = P.lw, shadow = P.shadow, STEEL = { t: '#DDE2EB', l: '#C3CBD9', r: '#A3AEC2' };
  // a sheet that lies flat: half width a, half depth b, height z, a coloured edge at its far end
  var flat = function (x, y, a, b, z, c) { var q = function (u, v) { return Q(x, y, u, v, z); }; return face([q(-a, -b), q(a, -b), q(a, b), q(-a, b)], '#fff', { w: .7 }) + face([q(-a, b * .45), q(a, b * .45), q(a, b), q(-a, b)], c || '#C3CAD8', { w: .5 }); };
  var FRONT = function (x, y) { return box(x, y, -10.2, 11, -8.5, -7.7, 1.2, 4.4, STEEL, { w: .7 }) + box(x, y, 10.2, 11, -7.7, 7.7, 1.2, 4.4, STEEL, { w: .7 }); };
})();
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', TEAL = '#5E9698', BLUE = '#8DA3C4', GREY = '#8793AC', SAND = '#5E9698';
  var KEEPER = { hair: '#8C9099', glasses: 1, top: '#7C6A5E', topD: '#65564C' }, STR = { top: '#8792A8', topD: '#6E7C97', hair: '#5A6884', skin: '#B9C1D0', skinD: '#A3AEC2', pants: '#5A6884', pantsD: '#46536E' };
  var A = { x: 334, y: 408, f: 1.5 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  // the fifty real runs in their order: r = right account, n = no request, f = account of the stranger (facts/order50.json)
  var RUNS = 'nrnfrnrrfnnnfrrnrfnrrfrffrffrfnrnnnrnrrrrfrnnnrrfr';
  var t = {
    B: B, bold: bold, KP: KP, at: at, A: A, RED: RED, TEAL: TEAL, BLUE: BLUE, GREY: GREY, SAND: SAND, KEEPER: KEEPER, STR: STR, RUNS: RUNS,
    // ---- the shop: room and counter, the desk with its tray, people
    shop: function (o, g) { g = g || A; var c = at(g, -72, -14); return part(draw('TeaShop', g.x, g.y, g.f, { hour: 300, min: 0 }) + draw('TeaCounter', c[0], c[1], g.f), KP(o)); },
    desk: function (o, f, g) { g = g || A; var p = at(g, 38, 4); return k.solid(draw('TrayDesk', p[0], p[1], g.f, f || {}), o, halo(p[0], p[1] + 4, 56 * g.f, 27 * g.f)); },
    // the same desk in pieces, so that only one thing changes: keeper, table, sheet (i: its place in the pile), front, form
    DP: function (g) { return at(g || A, 38, 4); },
    keeper: function (o, g) { g = g || A; var d = t.DP(g), p = Q(d[0], d[1], 4 * g.f, 16 * g.f); return part(halo(d[0], d[1] + 4, 56 * g.f, 27 * g.f) + '<g transform="translate(' + p[0] + ' ' + (p[1] + 11 * g.f) + ') scale(' + g.f + ')">' + P.K.Figure(0, 0, Object.assign({ sit: 1, pose: 'type', flip: 1 }, KEEPER)) + '</g>', KP(o)); },
    table: function (o, g) { g = g || A; var d = t.DP(g); return part(draw('TrayDesk', d[0], d[1], g.f, { front: 0 }), KP(o)); },
    TP: function (g) { g = g || A; return Q(t.DP(g)[0], t.DP(g)[1], -18 * g.f, 0, 28.2 * g.f); },
    sheet: function (i, c, o, id, g) { g = g || A; var a = t.TP(g); return part((id ? '<g id="' + id + '">' : '') + draw('TraySheet', a[0], a[1], g.f, { i: i, c: c }) + (id ? '</g>' : ''), KP(o)); },
    front: function (o, g) { g = g || A; var a = t.TP(g); return part(draw('TrayFront', a[0], a[1], g.f), KP(o)); },
    form: function (o, g) { g = g || A; var d = t.DP(g), a = Q(d[0], d[1], 10 * g.f, -2 * g.f, 28.4 * g.f); return part(draw('PayForm', a[0], a[1], g.f), KP(o)); },
    fig: function (g, u, v, o, f, id) { var p = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + halo(p[0], p[1], 24 * g.f, 11 * g.f) + draw('Figure', p[0], p[1], g.f, f) + (id ? '</g>' : ''), KP(o)); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, hw || 24 * z, (hw || 24 * z) * .46) + draw(name, x, y, z, f || {}), KP(o)); },
    bank: function (x, y, z, o) { return k.solid(draw('BankHouse', x, y, z), o, halo(x, y + 4, 92 * z, 46 * z)); },
    // ---- flat things
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    model: function (x, y, z, id, o, nm) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><rect class="hl" x="-74" y="-74" width="148" height="148" rx="34"/><g' + (id ? ' id="' + id + '"' : '') + '>' + k.known('llm', 0, 0, 130) + '</g></g>', KP(o)) + (nm ? part(text(x, y + 65 * z + 32, nm, { a: 'middle', s: bold }), KP({ on: o.on, off: o.off, wait: o.wait })) : ''); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, a) + (b ? text(x + w - 26, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    line: function (x, y, w, s, o, b) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 26, y, s, b ? B : {}), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (q, i) { return text(x + 22, y + 38 + i * 34, q, i ? {} : B); }).join(''), KP(o)); },
    // a red box with text: the line of the stranger
    bad: function (x, y, w, rows, o) { var h = 18 + rows.length * 32; return part('<rect class="hl hbad" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="12" style="fill:#EBCFC6"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#F6E9E4" stroke="' + RED + '" stroke-width="1.8"/>' + rows.map(function (q, i) { return text(x + 16, y + 33 + i * 32, q); }).join(''), KP(o)); },
    code: function (x, y, w, title, lines, o, H) { H = H || 40; var a = t.paper(x, y, w, 76 + lines.length * H, title, GREY, o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    phone: function (x, y, w, h, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="26"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" style="stroke:#3A4F7E;stroke-width:2.4"/><path d="M' + (x + w / 2 - 22) + ',' + (y + 14) + ' h44" stroke="#B9C1D0" stroke-width="5" stroke-linecap="round"/>', KP(o)); },
    btn: function (x, y, w, s, o, full) { return part('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="44" rx="9" fill="' + (full ? NAVY : '#fff') + '" stroke="' + NAVY + '" stroke-width="1.8"/><text x="' + (x + w / 2) + '" y="' + (y + 30) + '" text-anchor="middle" style="' + bold + ';fill:' + (full ? '#fff' : NAVY) + '">' + s + '</text>', KP(o)); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>'); },
    mark: function (x, y, c, o) { return part(t.badge(x, y, c), KP(o)); },
    // one run of the test as a square: r, n, f; '' = open
    sq: function (x, y, s, c) { var m = x + s / 2, q = y + s / 2; return '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" rx="7" fill="' + ({ r: '#EAF1E8', f: '#F1D9D1', n: '#F0EFEB' }[c] || '#fff') + '" stroke="' + ({ r: GREEN, f: '#A06353', n: '#B9B1A3' }[c] || '#C3CAD8') + '" stroke-width="' + (c ? 1.9 : 1.3) + '"/>' + (c === 'r' ? k.tick(m - 1, q) : c === 'f' ? '<path d="M' + (m - 6) + ',' + (q - 6) + ' l12,12 m0,-12 l-12,12" stroke="#A06353" stroke-width="3" stroke-linecap="round"/>' : c === 'n' ? '<path d="M' + (m - 7) + ',' + q + ' h14" stroke="#9A9183" stroke-width="3" stroke-linecap="round"/>' : ''); },
    // the signature of Kate as a line of ink
    sign: function (x, y, o) { return part('<path class="wire" d="M' + x + ',' + (y - 24) + ' c-2,10 -5,20 -6,26 m18,-26 c-6,8 -12,12 -16,13 c8,2 12,8 18,13 c5,-1 8,-14 14,-14 c5,0 0,13 6,13 c6,0 8,-20 12,-20 c2,8 -4,19 2,20 c6,-1 8,-12 14,-12 c5,2 0,12 8,11 c10,-2 18,-7 30,-9" fill="none" stroke="#2C4273" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>', Object.assign({ cls: 'draw keep' }, o)); },
    env: function (x, y, z, c) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')"><rect x="-26" y="-17" width="52" height="34" rx="3.4" fill="#fff" stroke="' + (c || GREY) + '" stroke-width="2"/><path d="M-26,-14 L0,5 L26,-14" fill="none" stroke="' + (c || GREY) + '" stroke-width="2" stroke-linejoin="round"/></g>'; }
  };
  k.j3 = t;
})();

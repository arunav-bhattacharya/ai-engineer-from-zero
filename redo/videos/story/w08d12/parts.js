/* The places of this video: the office of a lawyer with a secretary, and flat cards. Objects: objects-law.js, objects-cafe.js (a person on a chair) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, text = k.text, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var A = { x: 350, y: 424, f: 1.3 }, at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var LAW = { top: '#36425C', topD: '#2A3550', hair: '#8C9099', skin: '#A97C5F', skinD: '#946A50' }, SEC = { top: '#9A8468', topD: '#7F6C54', hair: '#5B3A2E', long: 1 }, COL = { top: '#8794B2', topD: '#6E7C9C', hair: '#2F2A2A' };
  var RED = '#C07F6E', LP = [-44, 26], KP2 = [-100, 2], SP = [78, -26];
  var t = {
    B: B, bold: bold, KP: KP, at: at, A: A, RED: RED, LAW: LAW, SEC: SEC, COL: COL, LP: LP, SP: SP, KP2: KP2, LILAC: '#A394B8',
    room: function (o, g) { g = g || A; return part(draw('LawFirm', g.x, g.y, g.f), KP(o)); },
    lawyer: function (o, g, f) { g = g || A; var q = at(g, LP[0], LP[1]); return k.solid(draw('LawyerDesk', q[0], q[1], g.f, Object.assign({ who: LAW, pages: 1 }, f)), o, halo(q[0], q[1] + 6, 56 * g.f, 27 * g.f)); },
    kate: function (o, g) { g = g || A; var q = at(g, KP2[0], KP2[1]); return k.solid(draw('Figure', q[0], q[1], g.f, k.CAST.Kate), o, halo(q[0] + 4, q[1], 30 * g.f, 14 * g.f)); },
    sec: function (o, g, f) { g = g || A; var q = at(g, SP[0], SP[1]); return k.solid(draw('PhoneDesk', q[0], q[1], g.f, Object.assign({ who: SEC }, f)), o, halo(q[0], q[1] + 6, 60 * g.f, 29 * g.f)); },
    // all people of the office at rest; o: what is highlighted when
    office: function (n) { n = n || {}; return t.room({ on: 0 }) + t.kate({ on: 0, now: n.k }) + t.lawyer({ on: 0, now: n.l }) + (n.s === 0 ? '' : t.sec({ on: 0, now: n.s }, A, n.f)); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>' + (n === 0 ? '' : label(x, y + 92 * z + 18, n || 'Model')), o); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    line: function (x, y, w, s, o, b) { return part('<rect class="hl" x="' + (x + 14) + '" y="' + (y - 32) + '" width="' + (w - 28) + '" height="46" rx="8"/>' + text(x + 26, y, s, b ? B : {}), KP(o)); },
    sq: function (x, y, c) { var m = [x + 19, y]; return '<rect x="' + x + '" y="' + (y - 19) + '" width="38" height="38" rx="7" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + (c === 'x' ? '<path d="M' + (m[0] - 7) + ',' + (y - 7) + ' l14,14 m0,-14 l-14,14" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>' : c === 'v' ? k.tick(m[0], y) : c === '-' ? '<path d="M' + (m[0] - 7) + ',' + y + ' h14" stroke="#8793AC" stroke-width="3" stroke-linecap="round"/>' : ''); },
    // a small clock face; h: hours of the pale part, for the picture only
    clock: function (x, y, r) { var s = ''; for (var i = 0; i < 12; i++) s += '<path d="M0,' + -r * .92 + ' V' + -r * .78 + '" stroke="#8793AC" stroke-width="' + (i % 3 ? 1.2 : 2.2) + '" transform="rotate(' + i * 30 + ')"/>'; return '<g transform="translate(' + x + ' ' + y + ')"><circle r="' + r + '" fill="#fff" stroke="#46536E" stroke-width="2.4"/>' + s + '<path d="M0,0 V' + -r * .62 + ' M0,0 L' + r * .42 + ',' + r * .24 + '" stroke="' + k.NAVY + '" stroke-width="3" stroke-linecap="round"/></g>'; },
    red: function (z) { return '<g transform="scale(' + (z || 1) + ')"><rect x="-13" y="-15" width="26" height="30" rx="2.4" fill="#C07F6E" stroke="#A06353" stroke-width="1.4"/><path d="M-7.6,-6 h15 M-7.6,1 h11" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>'; },
    // a panel with code or output; each line is [text, on, now, wait]
    code: function (x, y, w, title, lines, o) { var H = 40, a = t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    cell: function (x, y, w, s, o, c) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 28) + '" width="' + (w + 10) + '" height="56" rx="11"/><rect x="' + x + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="8" fill="' + ({ x: '#F6E9E4', v: '#EAF1E8', b: '#E6ECF6' }[c] || '#fff') + '" stroke="' + ({ x: RED, v: k.GREEN, b: '#8DA3C4' }[c] || '#B9C1D0') + '" stroke-width="1.6"/>' + text(x + w / 2, y + 8.4, s, { a: 'middle' }), KP(o)); },
    save: function (x, y, o) { return part('<rect class="hl" x="' + (x - 25) + '" y="' + (y - 28) + '" width="50" height="56" rx="11"/>' + k.icon('data', x, y, 1.5).replace(/fill="url\([^"]*\)"/, 'fill="' + k.grad('#4F9A6B') + '"'), KP(o)); },
    notes: function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="' + (c || '#6E86AB') + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M0,0 V-22 L16,-26 V-4"/><ellipse cx="-4" cy="1" rx="4.4" ry="3.4" fill="' + (c || '#6E86AB') + '"/><ellipse cx="12" cy="-3" rx="4.4" ry="3.4" fill="' + (c || '#6E86AB') + '"/></g>'; }
  };
  // a sheet with two lines: a name and what it means
  t.duo = function (x, y, w, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if (k.tw(q) + (i ? 42 : 48) > w) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || k.NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), KP(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), KP(o2 || Object.assign({}, o, { now: [] })));
  };
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + k.NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', KP(o)); };
  // an editor window with its lines: [html, options, kind, number]
  t.file = function (x, y, w, name, lines, o, note) { var W = k.work; return W.ide(x, y, w, 74 + lines.length * 38, name, o, note) + lines.map(function (l, i) { return W.src(x + 12, y + 78 + i * 38, w - 24, l[3] === undefined ? i + 1 : l[3], l[0], Object.assign({ on: o.on, off: o.off, wait: o.wait }, l[1]), l[2]); }).join(''); };
  // a terminal with its lines: [text, options, bad]
  t.shell = function (x, y, w, n, title, lines, o) { var W = k.work; return W.term(x, y, w, 60 + n * 38, title, o) + lines.map(function (l, i) { return W.cmd(x + 12, y + 70 + i * 38, w - 24, l[0], l[1], l[2]); }).join(''); };
  // a round-cornered bar of a time line
  t.bar = function (x0, x1, y, fill, stroke, dash) { return '<rect x="' + x0 + '" y="' + (y - 21) + '" width="' + (x1 - x0) + '" height="42" rx="7" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"' + (dash ? ' stroke-dasharray="8 6"' : '') + '/>'; };
  k.o12 = t;
})();

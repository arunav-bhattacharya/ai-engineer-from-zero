/* The helpers of this video: the home of Daniel at the left, the city archive at the right, the old street with its houses, flat cards.
   New objects: CityArchive (a public room of an archive with old books on shelves), ArchiveCounter, StreetHouse, OldBook. */
(function () {
  var k = KIT, P = PRO, K = P.K, Q = P.Q, T = P.T, OAK = P.OAK, box = P.box, face = P.face, r = P.r, n = P.n, onU = P.onU, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var ln = function (d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
  var pts = function (x, y, L) { return 'M' + L.map(function (q) { var a = Q(x, y, q[0], q[1], q[2]); return n(a[0]) + ',' + n(a[1]); }).join(' L'); };
  // a sheet that lies flat, a wide (u) and b deep (v), z high. c: the colour of its top line
  function sheet(x, y, a, b, z, c, m) {
    var s = face([Q(x, y, -a, -b, z), Q(x, y, a, -b, z), Q(x, y, a, b, z), Q(x, y, -a, b, z)], '#fff', { w: .7 }), i;
    s += ln(pts(x, y, [[-a + 2, b - 2.4, z], [a - 2, b - 2.4, z]]), c || '#8DA3C4', 1.7);
    for (i = 0; i < (m || 3); i++) s += ln(pts(x, y, [[-a + 2.4, b - 5.6 - i * 3.4, z], [a - (i % 2 ? 5 : 2.4), b - 5.6 - i * 3.4, z]]), '#A9B5CD', .8);
    return s;
  }
  // ---- a public room of a city archive: old books on long shelves at the back wall, a door at the left. book: 1 = one navy book stands out
  K.CityArchive = function (x, y, o) {
    o = o || {}; var U = 104, V = 66, H = 104, g = '', w, C = ['#C0A98A', '#A08A6A', '#D9C3A6', '#8A6F55', '#B98F7E', '#C9B08F'], i, j, h, q = -84;
    for (j = 0; j < 3; j++) { g += r(-88, 34 + j * 24, 172, 2.8, '#C0AD95', { s: 1 }); for (i = 0; i < 25; i++) { h = 15 + (i * 5 + j * 3) % 4; var one = o.book && j === 1 && i === 15; g += r(-86 + i * 6.7, 34 + j * 24 - h, 6, h, one ? NAVY : C[(i * 5 + j * 2) % 6], { s: 1, w: .6 }) + r(-84.8 + i * 6.7, 34 + j * 24 - h + 4, 3.6, 3, '#F7F1E6'); } }
    w = r(-32, 34, 32, H - 34, '#8D9AB5', { s: 1 }) + r(-29.5, 36.5, 27, H - 36.5, '#C9D3E6', { s: 1, w: .8 }) + '<circle cx="-6.6" cy="74" r="1.8" fill="#46536E"/>' + r(14, 32, 34, 24, NAVY, { s: 1, rx: 1.5 }) + ln('M20,40 H42 M20,47 H35', '#C9D3E6', 2);
    return P.room(x, y, U, V, H, T.blue, g, w, null);
  };
  // ---- its counter; the archivist stands behind it. slip: 1 a request slip lies on it, copies: 1 a pile of copies, box: a closed box with a red band
  K.ArchiveCounter = function (x, y, o) {
    o = o || {}; var s = P.shadow(x, y, -48, 48, -14, 14), a;
    s += box(x, y, -45, 45, -11, 11, 0, 33, { t: OAK.t, l: '#CBD6E8', r: '#A3B3CD' }) + '<g transform="' + onU(x, y, -11, 33) + '">' + ln('M-15,5 V30 M15,5 V30', '#8DA3C4', 1) + '</g>' + box(x, y, -48, 48, -14, 14, 33, 36.4, OAK);
    if (o.slip) { a = Q(x, y, -26, -2, 36.8); s += sheet(a[0], a[1], 7, 7, 0, NAVY, 2); }
    if (o.copies) { a = Q(x, y, 14, 0, 36.6); s += box(a[0], a[1], -12, 12, -9, 9, 0, 3, { t: '#fff', l: '#E9EDF3', r: '#C7D0DE' }) + sheet(a[0], a[1], 12, 9, 3.2, '#A06353', 3); }
    return s;
  };
  // ---- one old house of the street; (x, y): the middle of its floor. c: a tone of P.T
  K.StreetHouse = function (x, y, o) { return K.HomeHouse(x, y, { tone: (o && o.c) || 'brick' }); };
  // ---- a large old book that lies flat. c: its cover
  K.OldBook = function (x, y, o) { var c = (o && o.c) || '#8A6F55'; return P.shadow(x, y, -17, 17, -13, 13) + box(x, y, -16, 16, -12, 12, 0, 7, { t: c, l: '#F4EDE0', r: '#DCD0BB' }) + face([Q(x, y, -8, -5, 7.2), Q(x, y, 8, -5, 7.2), Q(x, y, 8, 5, 7.2), Q(x, y, -8, 5, 7.2)], '#F7F1E6', { w: .6 }) + ln(pts(x, y, [[-5, 1.6, 7.4], [5, 1.6, 7.4]]) + ' ' + pts(x, y, [[-5, -1.6, 7.4], [2, -1.6, 7.4]]), '#8A6F55', 1); };

  var H0 = { x: 318, y: 392, f: 1.42 }, A = { x: 916, y: 396, f: 1.42 };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, H: H0, A: A, ln: ln,
    CLERK: { top: '#6E7F63', topD: '#58674F', hair: '#8C8F96', cut: 'bun', glasses: 1, wears: 'blazer', skin: '#D2A98C', skinD: '#B98F73', pants: '#46536E', pantsD: '#36425C' },
    keep: function (s, o) { return part(s, KP(o)); },
    lab: function (x, y, s, o) { return part(label(0, y, s, null, { left: x }), o); },
    small: function (x, y, s, o, a) { return part(k.note(x, y, s, a), KP(o)); },
    home: function (o, letters) { var s = draw('HomeDesk', H0.x, H0.y, H0.f), i, p; if (letters) for (i = 0; i < 4; i++) { p = at(H0, -10 + i * 20, 37 + (i % 2 ? 4 : -4), 30); s += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + H0.f + ')">' + sheet(0, 0, 7.5, 8, 0, '#A06353', 3) + '</g>'; } return part(s, KP(o)); },
    letters: function (o) { return [0, 1, 2, 3].map(function (i) { var p = at(H0, -10 + i * 20, 37 + (i % 2 ? 4 : -4), 30); return part('<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + H0.f + ')">' + sheet(0, 0, 7.5, 8, 0, '#A06353', 3) + '</g>', KP(Object.assign({}, o, { wait: k.when(o.on, o.wait) + i * 160 }))); }).join(''); },
    man: function (g, u, v, c, o, f) { var p = at(g, u, v); return k.solid(draw('Figure', p[0], p[1], g.f, Object.assign({}, c, f)), o, halo(p[0], p[1], 30 * g.f, 14 * g.f)); },
    room: function (o, f) { return part(k.under(A.x, A.y, 104, 66, A.f) + draw('CityArchive', A.x, A.y, A.f, f), o); },
    clerk: function (o, f) { return t.man(A, 22, 20, t.CLERK, o, Object.assign({ flip: 1, pose: 'type' }, f)); },
    desk: function (o, f) { var p = at(A, 24, -4); return k.solid(draw('ArchiveCounter', p[0], p[1], A.f, f), KP(o)); },
    // things that move in the archive: the archivist, the slip and the copy. Each stands where it ends, KIT.fly brings it there
    clerkGo: function (id, o) { var p = at(A, 22, 20); return part('<g id="' + id + '">' + halo(p[0], p[1], 30 * A.f, 14 * A.f) + draw('Figure', p[0], p[1], A.f, Object.assign({}, t.CLERK, { flip: 1, pose: 'type' })) + '</g>', KP(o)); },
    slipGo: function (id, o) { var p = at(A, -2, -6, 36.8); return part('<g id="' + id + '"><g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + A.f + ')">' + sheet(0, 0, 8, 8, 0, NAVY, 2) + '</g></g>', KP(o)); },
    copyGo: function (id, o) { var p = at(A, 26, -6, 36.6); return part('<g id="' + id + '"><g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + A.f + ')">' + box(0, 0, -12, 12, -9, 9, 0, 3, { t: '#fff', l: '#E9EDF3', r: '#C7D0DE' }) + sheet(0, 0, 12, 9, 3.2, '#A06353', 3) + '</g></g>', KP(o)); },
    daniel: function (o, f, uv) { uv = uv || [-22, -40]; return t.man(A, uv[0], uv[1], k.CAST.Daniel, o, f); },
    tag: function (g, s, u, v, x, o, z) { var p = at(g, u, v, z); return part(label(0, 616, s, p, { left: x, from: [x + 26, 596] }), o); },
    // the old street from (x, y) down to the right: seven houses behind the road, seven in front of it
    FOUR: [2, 5, 8, 11],
    spot: function (x, y, i) { var q = Math.floor(i / 2), d = i % 2 ? -50 : 40; return [x + 80 + q * 61 + d, y + 40 + q * 30.5 - d / 2]; },
    road: function (x, y, o) { var a = function (q, d) { return k.P.n(x + 80 + q * 61 + d) + ',' + k.P.n(y + 40 + q * 30.5 - d / 2); }; return part('<path d="M' + a(-.7, -13) + ' L' + a(6.7, -13) + ' L' + a(6.7, 13) + ' L' + a(-.7, 13) + ' Z" fill="#E4E0D8" stroke="#C9C4BB" stroke-width="1.2" stroke-linejoin="round"/><path d="M' + a(-.6, 0) + ' L' + a(6.6, 0) + '" stroke="#fff" stroke-width="2" stroke-dasharray="10 9"/>', KP(o)); },
    house: function (x, y, i, c, o) { var p = t.spot(x, y, i); return k.solid(draw('StreetHouse', p[0], p[1], .68, { c: c }), o); },
    // a white card with a coloured edge at the left; f.b: bold, f.h: only its first line bold
    block: function (x, y, w, h, s, c, o, f) { f = f || {}; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fff" stroke="' + c + '" stroke-width="1.6"/><rect x="' + x + '" y="' + y + '" width="9" height="' + h + '" rx="4" fill="' + c + '"/>' + [].concat(s).map(function (q, i, a) { return text(x + 26, y + h / 2 + 8.2 + (i - (a.length - 1) / 2) * 31, q, { s: f.b || (f.h && !i) ? bold : '' }); }).join(''), KP(o)); },
    // one line of a sheet: name at the left, value at the right, with the highlight bar
    line: function (x, y, w, a, b, o, c) { return part(k.hi(x + 10, y, w - 20) + text(x + 24, y + 8.2, a) + (b ? text(x + w - 24, y + 8.2, b, { a: 'end', s: bold + (c ? ';fill:' + c : '') }) : ''), KP(o)); },
    // words of code on a white card
    chip: function (x, y, s, o, c) { var w = s.length * 13.8 + 30; return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 28) + '" width="' + (w + 10) + '" height="56" rx="12"/><rect x="' + x + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="8" fill="#fff" stroke="' + (c || '#C3CAD8') + '" stroke-width="1.6"/>' + '<text class="mono" xml:space="preserve" x="' + (x + 15) + '" y="' + (y + 8) + '"' + (c === RED ? ' style="fill:#8E4636"' : '') + '>' + s + '</text>', KP(o)); },
    // a request slip from the front. num: the number of the book, st: '' | 'bad' | 'ok'
    slip: function (x, y, num, name, o, st) { var w = 330, c = st === 'bad' ? RED : NAVY; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="158" rx="14"/>' + k.paper(x, y, w, 146, 'Request slip', c) + text(x + 26, y + 94, 'Book', { c: 'k' }) + text(x + 116, y + 94, num, { s: bold + (st === 'bad' ? ';fill:#8E4636' : '') }) + text(x + 26, y + 126, 'Name', { c: 'k' }) + text(x + 116, y + 126, name), KP(o)); },
    // a database, large: (x, y) its middle, 120 wide and 130 high
    db: function (x, y, o, name) { return part('<ellipse class="halo" cx="' + x + '" cy="' + y + '" rx="86" ry="86"/><path d="M' + (x - 54) + ',' + (y - 44) + ' V' + (y + 44) + ' a54,17 0 0 0 108,0 V' + (y - 44) + '" fill="#EBD3CB" stroke="#A06353" stroke-width="1.6"/><path d="M' + (x - 54) + ',' + (y - 14) + ' a54,17 0 0 0 108,0 M' + (x - 54) + ',' + (y + 15) + ' a54,17 0 0 0 108,0" fill="none" stroke="#A06353" stroke-width="1.4"/><ellipse cx="' + x + '" cy="' + (y - 44) + '" rx="54" ry="17" fill="#fff" stroke="#A06353" stroke-width="1.6"/>' + (name === 0 ? '' : label(x, y + 92, name || 'Database')), o); }
  };
  k.q9 = t;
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

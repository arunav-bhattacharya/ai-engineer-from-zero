/* The helpers of this video: the memory of the GPU as a bar in scale, the two racks of the archive from the front, blocks and block tables.
   Objects: objects-archive.js (HotelOffice, ArchiveRoom, ArchiveRack, ArchiveDesk, ArchiveBox, PRO.boxFront) */
(function () {
  var k = KIT, P = PRO, Q = P.Q, draw = k.draw, part = k.part, halo = k.halo, label = k.label, arrow = k.arrow, text = k.text, NAVY = k.NAVY, GREEN = k.GREEN, bold = 'font-weight:650', B = { s: bold }, KP = function (o) { return Object.assign({ cls: 'keep' }, o); };
  var RED = '#C07F6E', BLUE = '#8DA3C4', at = function (g, u, v, z) { var q = Q(0, 0, u, v, z || 0); return [g.x + g.f * q[0], g.y + g.f * q[1]]; };
  var t = {
    B: B, bold: bold, KP: KP, at: at, RED: RED, BLUE: BLUE,
    HOME: { x: 322, y: 396, f: 1.5 }, HOME2: { x: 316, y: 330, f: 1.3 }, SHOP: { x: 930, y: 330, f: 1.3 },
    WORKER: { top: '#5E9698', topD: '#4A7D80', hair: '#33302F', pants: '#3F4B66', pantsD: '#323D56', badge: 1 },
    MESSY: ['hi so i paid the water thing??', 'PAY-0043 i think. did it go', 'thru, and whats left to pay'],
    alice: function (g, u, v, o, f, id) { var q = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + halo(q[0], q[1], 24 * g.f, 11 * g.f) + draw('Figure', q[0], q[1], g.f, Object.assign({}, k.CAST.Alice, f)) + (id ? '</g>' : ''), KP(o)); },
    fig: function (g, u, v, o, f) { var q = at(g, u, v); return part(halo(q[0], q[1], 24 * g.f, 11 * g.f) + draw('Figure', q[0], q[1], g.f, f), KP(o)); },
    pic: function (name, x, y, z, o, f, hw) { return part(halo(x, y, hw || 24 * z, (hw || 24 * z) * .46) + draw(name, x, y, z, f || {}), KP(o)); },
    line: function (x, y, s, o, st, a) { return part(text(x, y, s, { s: st || '', a: a || '' }), KP(o)); },
    // an empty white card
    card2: function (x, y, w, h, o) { return part('<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // one invitation from the front, with a light band behind it when it is the subject
    inv: function (x, y, w, st, o, id) { return part((id ? '<g id="' + id + '">' : '') + '<rect class="hl" x="' + (x - w / 2 - 7) + '" y="' + (y - w * .35 - 7) + '" width="' + (w + 14) + '" height="' + (w * .7 + 14) + '" rx="8"/>' + PRO.invite(x, y, w, st) + (id ? '</g>' : ''), KP(o)); },
    // one try: a small box with a tick or a cross, s units wide
    sq: function (x, y, c, s) { s = s || 36; var ok = c === 'v'; return '<rect x="' + (x - s / 2) + '" y="' + (y - s / 2) + '" width="' + s + '" height="' + s + '" rx="7" fill="' + (ok ? '#EAF1E8' : c === 'x' ? '#F6E9E4' : '#fff') + '" stroke="' + (ok ? GREEN : c === 'x' ? RED : '#B4BFD0') + '" stroke-width="1.6"/>' + (ok ? k.tick(x, y) : c === 'x' ? '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>' : ''); },
    // a bar of w units with its value at the right; the light band goes behind the full row
    bar: function (x, y, w, v, o, c, h) { h = h || 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - h / 2 - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="8"/><rect x="' + x + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || BLUE) + '"/>' + (v ? text(x + w + 14, y + 8, v, B) : ''), KP(o)); },
    thing: function (name, g, u, v, o, f, id) { var q = at(g, u, v); return part((id ? '<g id="' + id + '">' : '') + draw(name, q[0], q[1], g.f, f || {}) + (id ? '</g>' : ''), KP(o)); },
    model: function (x, y, z, id, o, n) { return part('<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><ellipse class="halo" cx="0" cy="0" rx="92" ry="78"/>' + k.net(id || '') + '</g>', KP(o)) + (n ? part(text(x, y + 74 * z + 24, n, { a: 'middle', s: bold }), KP({ on: o.on, off: o.off, wait: o.wait })) : ''); },
    small: function (x, y, s, a) { return '<text x="' + x + '" y="' + y + '" class="k" style="font-size:20px"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + s + '</text>'; },
    note: function (x, y, s, o, a) { return part(t.small(x, y, s, a), KP(o)); },
    paper: function (x, y, w, h, title, c, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (w + 14) + '" height="' + (h + 14) + '" rx="14"/>' + k.paper(x, y, w, h, title, c), KP(o)); },
    row: function (x, y, w, a, b, o) { return part('<rect class="hl" x="' + (x + 12) + '" y="' + (y - 31) + '" width="' + (w - 24) + '" height="44" rx="8"/>' + text(x + 24, y, a) + (b ? text(x + w - 24, y, b, { a: 'end', s: bold }) : ''), KP(o)); },
    card: function (x, y, w, rows, o, c) { var h = 26 + rows.length * 34; return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v' + (h - 20) + '" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + rows.map(function (r, i) { return text(x + 22, y + 38 + i * 34, r, i ? {} : B); }).join(''), KP(o)); },
    code: function (x, y, w, title, lines, o) { var H = 40, a = t.paper(x, y, w, 76 + lines.length * H, title, '#8793AC', o); return a + lines.map(function (l, i) { var ly = y + 86 + i * H; return part(k.hi(x + 12, ly, w - 24) + k.mono(x + 24, ly + 8, l[0]), { cls: 'code', on: l[1], now: l[2] || [], wait: l[3] || 0 }); }).join(''); },
    badge: function (x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="' + ({ bad: '#F6E9E4', ok: '#EAF1E8', run: '#E6ECF6' }[c]) + '" stroke="' + ({ bad: RED, ok: GREEN, run: NAVY }[c]) + '" stroke-width="1.8"/>' + (c === 'ok' ? k.tick(x, y) : c === 'bad' ? '<path d="M' + (x - 5) + ',' + (y - 5) + ' l10,10 m0,-10 l-10,10" stroke="' + RED + '" stroke-width="2.6" stroke-linecap="round"/>' : '<path d="M' + (x + 5.4) + ',' + (y - 3.4) + ' a6.4,6.4 0 1 0 1,4.6 M' + (x + 6.4) + ',' + (y - 8) + ' v5.4 h-5.4" fill="none" stroke="' + NAVY + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'); }
  };
  
  // --- the memory of the GPU: 80 GB in scale, z units for one GB
  var CB = '#8DA3C4', PALE = '#E6ECF6';
  t.CLERK = { top: '#7F8A5E', topD: '#6A744D', hair: '#3B3230', long: 1, pants: '#3F4B66', pantsD: '#323D56', badge: 1 };
  t.C = { A: '#8DA3C4', B: '#93AB90', C: '#A394B8' };
  t.seg = function (x, y, w, h, c, n, o, dark, dash) { return part('<rect class="hl" x="' + (x - 5) + '" y="' + (y - 5) + '" width="' + (w + 10) + '" height="' + (h + 10) + '" rx="8"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + c + '"' + (dash ? ' stroke="#8793AC" stroke-width="1.8" stroke-dasharray="7 6"' : '') + '/>' + (n ? '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 8) + '" text-anchor="middle" style="fill:' + (dark ? '#fff' : NAVY) + ';' + bold + '">' + n + '</text>' : ''), KP(o)); };
  // --- the two racks from the front. place 1 to 24, shelf 0 to 5; the first rack has the shelves 0 to 2
  t.R = { x: [92, 457], w: 338, y: 112, h: 156, p: 80 };
  t.place = function (n) { var i = n - 1, j = Math.floor(i / 12), r = Math.floor((i % 12) / 4), c = i % 4; return { x: t.R.x[j] + 50 + c * t.R.p, y: t.R.y + 104 + r * t.R.h, shelf: j * 3 + r }; };
  t.racks = function () { var s = ''; t.R.x.forEach(function (x) { var y0 = t.R.y, H = 3 * t.R.h; s += '<rect x="' + x + '" y="' + y0 + '" width="' + t.R.w + '" height="' + (H - 14) + '" fill="#F3F5F9"/>'; for (var r = 0; r < 3; r++) s += '<rect x="' + x + '" y="' + (y0 + 104 + r * t.R.h) + '" width="' + t.R.w + '" height="38" fill="#DCE2EC" stroke="#8D9AB5" stroke-width="1.4"/>'; s += '<rect x="' + (x - 7) + '" y="' + (y0 - 8) + '" width="9" height="' + (H + 6) + '" fill="#A9B5CD" stroke="#7F8CA6" stroke-width="1.2"/><rect x="' + (x + t.R.w - 2) + '" y="' + (y0 - 8) + '" width="9" height="' + (H + 6) + '" fill="#A9B5CD" stroke="#7F8CA6" stroke-width="1.2"/>'; }); return s; };
  t.boxAt = function (n, c, o, id) { var p = t.place(n); return part((id ? '<g id="' + id + '">' : '') + '<rect class="hl" x="' + (p.x - 38) + '" y="' + (p.y - 64) + '" width="76" height="64" rx="8"/>' + PRO.boxFront(p.x, p.y, 62, c) + (id ? '</g>' : ''), KP(o)); };
  // a name or a number on the edge of a shelf
  t.edge = function (shelf, s, o) { var j = Math.floor(shelf / 3), r = shelf % 3; return part('<rect class="hl" x="' + (t.R.x[j] + 3) + '" y="' + (t.R.y + 106 + r * t.R.h) + '" width="' + (t.R.w - 6) + '" height="34" rx="4"/>' + text(t.R.x[j] + t.R.w / 2, t.R.y + 131 + r * t.R.h, s, { a: 'middle', s: bold }), KP(o)); };
  t.OLD = [[1, 'brick'], [5, 'sage'], [6, 'sage'], [9, 'plum'], [13, 'teal'], [17, 'sand'], [21, 'grey']];
  t.LEO = [10, 16, 22];
  // --- one block of memory: a number, a colour, a letter
  t.block = function (x, y, w, h, n, c, o, l) { return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (w + 12) + '" height="' + (h + 12) + '" rx="9"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="' + (c || '#fff') + '" stroke="#8793AC" stroke-width="1.4"/>' + (n === '' ? '' : text(x + w / 2, y + h / 2 + 8, String(n), { a: 'middle', s: c ? bold : '' })), KP(o)); };
  t.free = function (x, y, w, h, n) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#fff" stroke="#A9B5CD" stroke-width="1.4"/>' + text(x + w / 2, y + h / 2 + 8, String(n), { a: 'middle' }); };
  // a block table: rows of "block 0 -> place"
  t.table = function (x, y, w, title, c, rows, o) { return t.paper(x, y, w, 74 + rows.length * 46, title, c, o) + rows.map(function (q, i) { var yy = y + 90 + i * 46; return part('<rect class="hl" x="' + (x + 12) + '" y="' + (yy - 29) + '" width="' + (w - 24) + '" height="40" rx="8"/>' + text(x + 24, yy, 'Block ' + i) + '<path d="M' + (x + 122) + ',' + (yy - 8) + ' h34" stroke="#8793AC" stroke-width="2"/><path d="M' + (x + 164) + ',' + (yy - 8) + ' l-10,-5 v10 z" fill="#8793AC"/>' + text(x + w - 24, yy, 'place ' + q[0], { a: 'end', s: bold }), KP(q[1])); }).join(''); };
  // a block of 16 slots, 4 x 4; the slots a to b are full. pl: the place with its number below
  t.cells = function (x, y, a, b, c, w, h) { var r = '', i; for (i = a; i < b; i++) r += '<rect x="' + (x + (i % 4) * w) + '" y="' + (y + Math.floor(i / 4) * h) + '" width="' + w + '" height="' + h + '" fill="' + c + '" stroke="#8793AC" stroke-width="1"/>'; return r; };
  t.pl = function (x, y, n, w, h, o) { return part('<rect class="hl" x="' + (x - 7) + '" y="' + (y - 7) + '" width="' + (4 * w + 14) + '" height="' + (4 * h + 44) + '" rx="9"/>' + t.cells(x, y, 0, 16, '#fff', w, h) + (n === '' ? '' : text(x + 2 * w, y + 4 * h + 28, String(n), { a: 'middle' })), KP(o)); };
  t.fill = function (x, y, a, b, c, w, h, o) { return part(t.cells(x, y, a, b, c, w, h), KP(o)); };
  k.v1 = t;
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


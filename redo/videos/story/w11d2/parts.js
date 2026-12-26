/* The places of this video: the laptop with the list, the shirt shop with its chart, lines of numbers with marks. Objects: objects-shirts.js */
(function () {
  var k = KIT, P = PRO, part = k.part, text = k.text, label = k.label, KP = k.keep, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  var t = {
    B: B, badf: 'font-weight:650;fill:#8E4636', M: 'font-family:\'JetBrains Mono\',monospace;font-weight:500;font-size:23px',
    // the children: exact measures around the chest and the size of the chart. All these numbers are examples
    CM: ['67.4', '71.8', '63.1'], SIZE: [3, 4, 2], CHART: [59, 64, 69, 74, 79],
    KIDS: [{ top: '#5E9698', hair: '#33302F', cut: 'curly', skin: '#A97C5F', skinD: '#946A50' }, { top: '#C07F6E', hair: '#8A4B2E', cut: 'pony', skin: '#D9AE8E', skinD: '#C29473', pants: '#4A5568', pantsD: '#3A4456' }, { top: '#8E9F66', hair: '#241D1B', cut: 'short', skin: '#8A5F47', skinD: '#744D38' }, { top: '#A394B8', hair: '#6B4A35', cut: 'bob', pants: '#4A5568', pantsD: '#3A4456' }, { top: '#8DA3C4', hair: '#B08A5A', cut: 'crop', skin: '#D9AE8E', skinD: '#C29473' }],
    kid: function (i, x, y, z, o, f) { return part(k.halo(x, y, 24 * z, 11 * z) + k.draw('ShirtChild', x, y, z, Object.assign({}, t.KIDS[i], f)), o); },
    // the shop keeps its place in all steps
    H: { x: 1008, y: 304, f: 1.15 }, shop: function (o, n) { var h = t.H; return part(k.under(h.x, h.y, 92, 52, h.f) + k.draw('ShirtShop', h.x, h.y, h.f, { charts: n }), o); },
    wall: function (a, b, w, h) { var q = t.H; return '<path class="ring" d="' + P.poly([[a, 100 - b], [a + w, 100 - b], [a + w, 100 - b - h], [a, 100 - b - h]].map(function (p) { var z = P.Q(0, 0, p[0], 52, p[1]); return [q.x + q.f * z[0], q.y + q.f * z[1]]; }), 3) + '"/>'; },
    hl: function (x, y, w, h) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>'; },
    ring: function (x, y, w, h, o) { return part('<rect class="ring" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12"/>', KP(o)); },
    // a flat laptop: the screen from (x, y), w wide and h high
    laptop: function (x, y, w, h) { return '<g filter="url(#lift)"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#46536E"/><rect x="' + (x + 11) + '" y="' + (y + 11) + '" width="' + (w - 22) + '" height="' + (h - 22) + '" rx="6" fill="#fff"/><path d="M' + (x - 34) + ',' + (y + h) + ' H' + (x + w + 34) + ' V' + (y + h + 5) + ' q0,11 -12,11 H' + (x - 22) + ' q-12,0 -12,-11 Z" fill="#BAC5D6" stroke="#8F9CB4" stroke-width="1.2"/><path d="M' + (x + w / 2 - 34) + ',' + (y + h) + ' h68 q0,6 -7,6 h-54 q-7,0 -7,-6 Z" fill="#8F9CB4"/></g>'; },
    // the list of Jack: names and phone numbers are grey lines, only the allergy is a word
    kids: function (x, y, w) { var c = [x, x + w * .36, x + w * .72], s = text(c[0], y, 'Name', B) + text(c[1], y, 'Phone', B) + text(c[2], y, 'Allergy', B) + '<path class="rule" d="M' + x + ',' + (y + 14) + ' H' + (x + w) + '"/>', i, g = function (a, b, z) { return '<rect x="' + a + '" y="' + (b - 13) + '" width="' + z + '" height="14" rx="7" fill="#D3D8E3"/>'; }; for (i = 0; i < 4; i++) { var Y = y + 46 + i * 34; s += g(c[0], Y, [84, 66, 92, 74][i]) + g(c[1], Y, 104) + (i % 2 ? text(c[2], Y + 2, 'nuts') : g(c[2], Y, 18)); } return s; },
    // a card with a number in it, (x, y) its middle
    num: function (x, y, w, s, c) { return '<rect class="card" x="' + (x - w / 2) + '" y="' + (y - 23) + '" width="' + w + '" height="46" rx="8"' + (c ? ' style="stroke:' + c + '"' : '') + '/><text x="' + x + '" y="' + (y + 8.4) + '" text-anchor="middle" class="mono">' + s + '</text>'; },
    // a line with marks: list of [x, text below]
    line: function (x0, x1, y, list, c) { return '<path d="M' + x0 + ',' + y + ' H' + x1 + '" stroke="#9AA5BA" stroke-width="2" stroke-linecap="round"/>' + list.map(function (m) { return '<path d="M' + m[0] + ',' + (y - 10) + ' v20" stroke="' + (c || NAVY) + '" stroke-width="3" stroke-linecap="round"/>' + (m[1] === undefined ? '' : text(m[0], y + 36, m[1], { a: 'middle' })); }).join(''); },
    dot: function (x, y, c, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 8) + '" fill="' + c + '" stroke="#fff" stroke-width="1.6"/>'; },
    // the size chart as a sheet, 580 x 172
    chart: function (x, y, o, now) { var s = part(t.hl(x - 6, y - 6, 592, 184) + k.paper(x, y, 580, 172, 'The size chart', NAVY) + text(x + 26, y + 104, 'Size', { c: 'k' }) + text(x + 26, y + 148, 'cm', { c: 'k' }), KP(Object.assign({ now: now }, o))); return s; },
    chartRow: function (x, y, r, o) { return t.CHART.map(function (v, i) { return part(text(x + 140 + i * 95, y + (r ? 148 : 104), r ? v : i + 1, { a: 'middle', s: r ? '' : 'font-weight:650' }), KP(Object.assign({}, o, { wait: k.when(o.on, o.wait) + i * 130 }))); }).join(''); },
    // a file on the disk
    file: function (x, y, w, name, size) { return '<rect class="sheet" x="' + x + '" y="' + y + '" width="' + w + '" height="96" rx="10"/><path d="M' + (x + 22) + ',' + (y + 26) + ' h20 l10,10 v34 h-30 Z" fill="#DCE5F4" stroke="' + NAVY + '" stroke-width="1.6" stroke-linejoin="round"/>' + text(x + 70, y + 41, name, B) + text(x + 70, y + 73, size, { c: 'k' }); }
  };
  k.qz = t;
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


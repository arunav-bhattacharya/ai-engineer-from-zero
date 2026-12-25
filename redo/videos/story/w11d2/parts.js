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

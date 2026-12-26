/* The places of this video: the farm of Peter, the chain of people, the dots of an index and its layers. Objects: objects-farm.js */
(function () {
  var k = KIT, part = k.part, text = k.text, label = k.label, KP = k.keep, NAVY = k.NAVY, B = { s: 'font-weight:650' };
  // the dots of the index: links to the two nearest ones. The walk of a real search with one candidate: 11, 1, 3, 13. It misses dot 2, and five candidates find it
  var N = [[352, 39], [149, 286], [380, 246], [233, 228], [347, 331], [72, 171], [471, 52], [56, 74], [486, 314], [464, 162], [232, 31], [46, 314], [198, 124], [292, 179], [295, 274], [64, 379], [111, 115], [228, 371], [417, 101], [49, 242]];
  var E = [[0, 18], [0, 6], [1, 3], [1, 11], [2, 14], [2, 4], [3, 13], [3, 14], [4, 14], [5, 16], [5, 19], [6, 18], [6, 9], [7, 16], [5, 7], [2, 8], [4, 8], [9, 18], [10, 12], [0, 10], [11, 15], [11, 19], [12, 16], [13, 14], [1, 15], [1, 17], [14, 17]];
  // three layers: 4, 9 and 20 dots, each one with its own links; the walk: 3, 1, 2 | 2, 5 | 5, 9, 14
  var LN = [[136, 201], [241, 85], [363, 93], [95, 143], [126, 35], [446, 116], [169, 145], [241, 178], [24, 191], [379, 171], [72, 81], [188, 53], [425, 30], [326, 174], [433, 202], [285, 45], [497, 34], [274, 224], [34, 27], [497, 211]];
  var LE = [[[0, 3], [0, 1], [1, 2], [0, 2], [1, 3]], [[0, 6], [0, 3], [1, 7], [1, 6], [2, 5], [1, 2], [3, 6], [3, 4], [4, 6], [1, 5], [6, 7], [3, 8], [0, 8]], [[0, 6], [0, 3], [1, 15], [1, 11], [2, 9], [2, 5], [3, 10], [4, 11], [4, 10], [5, 9], [3, 6], [7, 17], [6, 7], [3, 8], [0, 8], [9, 13], [9, 14], [10, 18], [12, 16], [2, 12], [13, 17], [14, 19], [2, 15], [5, 16], [4, 18], [5, 19]]];
  var t = {
    B: B, badf: 'font-weight:650;fill:#8E4636',
    // the workers of the story; none of them looks like a person of the cast
    DEALER: { who: 'Tom', top: '#8A6A52', topD: '#6F533F', hair: '#A39B90', cut: 'short', wears: 'blazer', pants: '#4A4F5C', pantsD: '#3A3F4B', hat: 'cap', hatC: '#5A6884' },
    WOMAN: { top: '#B9796A', topD: '#9A6053', hair: '#241D1B', cut: 'pony', skin: '#7A4F36', skinD: '#653F2A', wears: 'tee', pants: '#4D6C9A', pantsD: '#3D5780' },
    WINE: { who: 'Victor', top: '#84749B', topD: '#6B5C82', hair: '#2B2E3B', cut: 'curly', skin: '#B9835B', skinD: '#9D6C47', wears: 'jumper', pants: '#3F4B66', pantsD: '#323D56' },
    APPLE: { top: '#D8CDBB', topD: '#BDB09A', hair: '#8A5F3F', cut: 'crop', wears: 'shirt', apron: '#4F7F7A', pants: '#5A5048', pantsD: '#483F38' },
    OLD: { who: 'Leo', top: '#8B5E66', topD: '#714A52', hair: '#E3E1DC', cut: 'short', beard: 1, glasses: 1, wears: 'cardigan', pants: '#6A6358', pantsD: '#565046' },
    hl: function (x, y, w, h, r) { return '<rect class="hl" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 14) + '"/>'; },
    N: N, E: E,
    // a point of the field f = { x, y, z }
    at: function (f, i) { var p = typeof i === 'number' ? N[i] : i; return [f.x + p[0] * f.z, f.y + p[1] * f.z]; },
    q: [380, 190],
    links: function (f) { return '<path d="' + E.map(function (e) { var a = t.at(f, e[0]), b = t.at(f, e[1]); return 'M' + a + ' L' + b; }).join(' ') + '" fill="none" stroke="#B9C5DA" stroke-width="1.8"/>'; },
    dots: function (f) { return N.map(function (p, i) { var a = t.at(f, i); return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="9" fill="#8DA3C4" stroke="#fff" stroke-width="2"/>'; }).join(''); },
    // the question: a mark with four points
    star: function (x, y, z) { z = z || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + z + ')"><circle class="halo" r="30"/><rect x="-14" y="-14" width="28" height="28" rx="6" transform="rotate(45)" fill="#A06353" stroke="#fff" stroke-width="2"/><text x="0" y="8" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:24px">?</text></g>'; },
    // the dot number i as a stop of the walk, with its number
    stop: function (f, i, no, c) { var a = t.at(f, i); return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="15" fill="' + (c || NAVY) + '" stroke="#fff" stroke-width="2"/>' + (no ? '<text x="' + a[0] + '" y="' + (a[1] + 7) + '" text-anchor="middle" style="fill:#fff;font-size:20px;font-weight:700">' + no + '</text>' : ''); },
    hop: function (f, i, j) { var a = t.at(f, i), b = t.at(f, j), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], e = [b[0] - u[0] * 17, b[1] - u[1] * 17]; return k.arrow('M' + (a[0] + u[0] * 15) + ',' + (a[1] + u[1] * 15) + ' L' + (e[0] - u[0] * 9) + ',' + (e[1] - u[1] * 9), e, NAVY, { a: Math.atan2(u[1], u[0]) * 180 / Math.PI, w: 3.4 }); },
    // rings round the neighbours of a dot
    near: function (f, i, c) { return E.filter(function (e) { return e.indexOf(i) >= 0; }).map(function (e) { var a = t.at(f, e[0] === i ? e[1] : e[0]); return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="14" fill="none" stroke="' + (c || NAVY) + '" stroke-width="2.4"/>'; }).join(''); },
    // ---- the layers: a plane that lies; l = 0 is the top one
    LY: [106, 278, 450], LX: 330, LH: 106,
    lp: function (l, i) { var p = LN[i]; return [t.LX + p[0] + (260 - p[1]) * .5, t.LY[l] + p[1] * .41]; },
    plane: function (l) { var y = t.LY[l], x = t.LX, h = t.LH; return '<path d="' + PRO.poly([[x + 130, y], [x + 660, y], [x + 530, y + h], [x, y + h]], 12) + '" transform="translate(0 6)" fill="#C9D3E6"/><path d="' + PRO.poly([[x + 130, y], [x + 660, y], [x + 530, y + h], [x, y + h]], 12) + '" fill="#F3F6FB" stroke="#AEB8CB" stroke-width="1.4"/>'; },
    llinks: function (l) { return '<path d="' + LE[l].map(function (e) { return 'M' + t.lp(l, e[0]) + ' L' + t.lp(l, e[1]); }).join(' ') + '" fill="none" stroke="' + (l ? '#B0BDD4' : '#8DA3C4') + '" stroke-width="' + (l ? 1.6 : 2) + '"/>'; },
    ldots: function (l) { var s = '', i; for (i = 0; i < [4, 9, 20][l]; i++) { var a = t.lp(l, i); s += '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="9" ry="6.6" fill="#8DA3C4" stroke="#fff" stroke-width="1.6"/>'; } return s; },
    lgo: function (l, i, j) { var a = t.lp(l, i), b = t.lp(l, j), d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], e = [b[0] - u[0] * 13, b[1] - u[1] * 10]; return '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="11" ry="8" fill="' + NAVY + '" stroke="#fff" stroke-width="1.6"/><ellipse cx="' + b[0] + '" cy="' + b[1] + '" rx="11" ry="8" fill="' + NAVY + '" stroke="#fff" stroke-width="1.6"/>' + k.arrow('M' + (a[0] + u[0] * 11) + ',' + (a[1] + u[1] * 8) + ' L' + (e[0] - u[0] * 10) + ',' + (e[1] - u[1] * 10), e, NAVY, { a: Math.atan2(u[1], u[0]) * 180 / Math.PI, w: 3.2 }); },
    ldown: function (l, i) { var a = t.lp(l, i), b = t.lp(l + 1, i); return k.arrow('M' + a[0] + ',' + (a[1] + 10) + ' V' + (b[1] - 24), [b[0], b[1] - 11], NAVY, { a: 90, dash: 1 }); },
    // ---- the chain of people: the feet at y = 450; each one stands nearer to the press
    X: { peter: 128, dealer: 372, woman: 604, wine: 806, apple: 976, press: 1118 }, Y: 446,
    who: function (name, look, o, f) { var x = t.X[name]; return k.solid(k.draw('Figure', x, t.Y, 1.06, Object.assign({}, look, f)), o, k.halo(x, t.Y, 34, 15)); },
    // on(i): options of part i: yard, tractor, wine press, press
    yard: function (o) { return part(k.draw('DealerYard', 366, 394, .86), KP(o)); },
    tractor: function (o) { return part(k.draw('FarmTractor', 694, 424, .92, { c: 'brick' }), KP(o)); },
    winep: function (o) { return part(k.draw('ApplePress', 884, 432, .84, { kind: 'wine' }), KP(o)); },
    press: function (o) { return part(k.halo(t.X.press + 4, 434, 66, 32) + k.draw('ApplePress', t.X.press, 432, .98), o); },
    // the barn of his family from inside: the large press, and Peter beside it. b.press: the options of the press; b.pose: Peter
    BARN: { x: 822, y: 428, f: 1.5 },
    bat: function (u, v, z) { var q = PRO.Q(0, 0, u, v, z || 0), g = t.BARN; return [g.x + g.f * q[0], g.y + g.f * q[1]]; },
    barn: function (o) { var g = t.BARN; return part(k.draw('BarnRoom', g.x, g.y, g.f), KP(o)); },
    bpress: function (o, f) { var p = t.bat(26, 8); return part(k.halo(p[0] + 4, p[1] + 2, 104, 50) + k.draw('ApplePress', p[0], p[1], 1.6, f || {}), o); },
    bpeter: function (look, o, pose) { var p = t.bat(-26, -44); return k.solid(k.draw('Figure', p[0], p[1], 1.6, Object.assign({}, look, { pose: pose || 'stand' })), o, k.halo(p[0], p[1], 48, 22)); },
    names: { peter: 'Peter', dealer: 'Dealer', woman: 'Old tractors', wine: 'Wine presses', apple: 'Apple presses' }, lx: { peter: 128, dealer: 372, woman: 622, wine: 812, apple: 1012 },
    name: function (n, o) { return part(label(t.lx[n], 540, t.names[n]), o); },
    // a call: a curve below the names from one person to the next one, with its number
    call: function (a, b, no, o) { var x0 = t.lx[a] + 14, x1 = t.lx[b] - 14, m = (x0 + x1) / 2; return part(k.arrow('M' + x0 + ',568 C' + (x0 + 14) + ',596 ' + (x1 - 22) + ',602 ' + (x1 - 4) + ',578', [x1, 566], NAVY, { a: -66, w: 2.6 }), Object.assign({ cls: 'draw keep' }, o)) + part('<circle cx="' + m + '" cy="592" r="14" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' + text(m, 599.5, no, { a: 'middle', s: 'font-size:21px;font-weight:700' }), KP(o)); },
    ladder: function (x, y, z, c) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + (z || 1) + ')" d="M-9,16 L-5,-16 M9,16 L5,-16 M-7.6,9 H7.6 M-6.8,2 H6.8 M-6,-5 H6 M-5.4,-11 H5.4" fill="none" stroke="' + (c || '#A37E5E') + '" stroke-width="2.6" stroke-linecap="round"/>'; },
    // ten places in one row; st(i): the text or '' ; c: the colour of a cell
    ten: function (x, y, w, i, txt, st) { var c = { ok: ['#E6EFE6', k.GREEN], bad: ['#F4E2DD', k.BAD], off: ['#F1F3F7', '#C3CAD8'], blue: ['#DCE5F4', '#8DA3C4'], gap: ['none', '#A9B5CD'] }[st]; return '<rect x="' + (x + i * (w + 8)) + '" y="' + y + '" width="' + w + '" height="40" rx="8" fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="1.6"' + (st === 'gap' ? ' stroke-dasharray="6 5"' : '') + '/>' + (txt ? text(x + i * (w + 8) + w / 2, y + 28.4, txt, { a: 'middle' }) : ''); }
  };
  k.so = t;
})();

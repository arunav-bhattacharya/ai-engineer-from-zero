/* The parts of this film: the five stops of the path as one strip, a sheet with two lines, a number in a dot. */
(function () {
  var k = KIT, part = k.part, text = k.text, B = { s: 'font-weight:650' }, NAVY = k.NAVY, w = k.work, K2 = w.KP, t = { B: B };
  k.so = t;
  t.STOPS = ['Tokens', 'Window', 'Attention', 'Scores', 'One pick'];
  // the strip: five stops from x = 96 to 1184. o(i): the options of stop i; h: its height
  t.sx = function (i) { return 96 + i * 224; };
  t.strip = function (y, h, o, oa) {
    return t.STOPS.map(function (n, i) { var x = t.sx(i); return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="204" height="' + (h + 12) + '" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="192" height="' + h + '" rx="11"/><circle cx="' + (x + 28) + '" cy="' + (y + h / 2) + '" r="14" fill="' + NAVY + '"/><text x="' + (x + 28) + '" y="' + (y + h / 2 + 7.2) + '" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#fff">' + (i + 1) + '</text>' + text(x + 54, y + h / 2 + 8, n, B), K2(o(i))) + (i ? w.ar('M' + (x - 28) + ',' + (y + h / 2) + ' H' + (x - 16), [x - 7, y + h / 2], oa ? oa(i) : Object.assign({}, o(i), { now: [] })) : ''); }).join('');
  };
  // a sheet with two lines: a name and what it means. c: the colour of its edge; f: the look of the second line
  t.duo = function (x, y, W, a, b, o, c, f, o2) {
    [a, b].forEach(function (q, i) { if ((i ? k.tw(q) : k.tw2(q, 24, 650)) + 40 > W) throw new Error('card too narrow: ' + q); });
    return part('<rect class="hl" x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (W + 12) + '" height="106" rx="13"/><rect class="sheet" x="' + x + '" y="' + y + '" width="' + W + '" height="94" rx="10"/><path d="M' + x + ',' + (y + 10) + ' v74" stroke="' + (c || NAVY) + '" stroke-width="4" stroke-linecap="round"/>' + text(x + 24, y + 39, a, B), K2(o)) + part(text(x + 24, y + 73, b, f || { c: 'k' }), K2(o2 || Object.assign({}, o, { now: [] })));
  };
  // a number in a navy dot
  t.num = function (x, y, n, o) { return part('<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + NAVY + '"/><text x="' + x + '" y="' + (y + 7.4) + '" text-anchor="middle" style="font-size:21px;font-weight:700;fill:#fff">' + n + '</text>', K2(o)); };
  // 3D diagrams: list = [{ id, at: function (n) { the pose when sentence n has ended, or 0 = not there }, m: { n: function () { the way in sentence n } } }]
  t.act = function (N, list, more) {
    var v = k.studio, go = {}; more = more || {};
    var one = function (n) { go[n] = function (mv) { list.forEach(function (b) { v.move(b.id, false, [[0, b.at(n) || { x: 0, y: 0, o: 0 }]]); if (mv && b.m && b.m[n]) v.move(b.id, true, b.m[n]()); }); if (more[n]) more[n](mv); }; };
    for (var n = 0; n <= N; n++) one(n); return go;
  };
  var mix = t.mix = function (p, q) { return Object.assign({}, p, q); };
  // one block becomes another one at `a` ms: the first goes, the second comes at the same place and then takes its way (keys)
  t.goes = function (P, a) { return [[0, P], [a + 90, P], [a + 220, mix(P, { o: 0 })]]; };
  t.comes = function (P, a, keys) { return [[0, mix(P, { o: 0 })], [a, mix(P, { o: 0 })], [a + 120, P]].concat(keys || []); };
  // the five stops as solid blocks: html(p) with the ids p0 to p4, pose(i, y)
  t.stops3 = function (p) { return t.STOPS.map(function (n, i) { return k.studio.solid(p + i, '<span style="display:inline-block;width:30px;height:30px;line-height:30px;border-radius:50%;text-align:center;font-size:20px;font-weight:700;color:#fff;background:linear-gradient(180deg,#76A7F0,#4680DB);margin-right:10px">' + (i + 1) + '</span>' + n, 192, 88, 'sky', { d: 52, fs: 23, r: 16 }); }).join(''); };
  t.stopAt = function (i, y, more) { return Object.assign({ x: t.sx(i) + 96, y: y, z: 0, rx: -16, ry: -3 }, more); };
  // a block goes up a little at a word, and comes back
  t.hop = function (P, a) { return [[0, P], [a, P, 'cubic-bezier(.45,0,.2,1)'], [a + 260, mix(P, { y: P.y - 18, z: (P.z || 0) + 36 }), 'cubic-bezier(.45,0,.2,1)'], [a + 640, P]]; };
})();

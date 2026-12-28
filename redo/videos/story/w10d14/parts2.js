/* The flat cards of this film, and the helpers for its 3D blocks */
(function () {
  var k = KIT, part = k.part, text = k.text, B = { s: 'font-weight:650' }, NAVY = k.NAVY, K2 = k.work.KP, t = k.so = Object.assign(k.so || {}, { B: B });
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
  t.ICE = ['#FFFFFF', '#F3F7FE', '#E3ECFA', '#A9BBDA', '#1B2438'];      // a white block that stands clear of the white page
})();
// a known sign above the word of a solid block, for a block that is too narrow for sign and word side by side
KIT.over = function (name, text, z) { z = z || 34; return '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:7px"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + KIT.known(name, 0, 0, 24) + '</svg>' + text + '</span>'; };

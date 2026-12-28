/* The helpers for the blocks of this video in 3D */
(function () {
  var k = KIT, v = k.studio, t = k.b7 = {}, INK = '#1B2C52';
  t.PALE = ['#F4F8FE', '#E4EDFA', '#D3E1F5', '#A5BADD', '#1B2C52'];      // a light block that does not melt into the page
  t.CAM = [2600, '50% 36%'];
  t.put = function (id, P) { v.move(id, false, [[0, P]]); }; t.off = function (P, q) { return Object.assign({}, P, q, { o: 0 }); };
  // a way for v.tint that starts or ends hidden: by size, because v.tint takes the fade of the first block away
  t.hid = function (way) { var out = []; way.forEach(function (q, i) { var h = q[1].o === 0, p = Object.assign({}, q[1], { o: undefined }), n = way[i + 1]; out.push([q[0], h ? Object.assign({}, p, { s: .001 }) : p, h ? 'linear' : q[2]]); if (h && n && n[1].o !== 0 && n[0] - q[0] > 160) out.push([q[0] + 20, p, q[2]]); }); return out; };
  t.up = function (mv, id, P, a, z) { v.move(id, mv, [[0, P], [a, P, v.IO], [a + 320, Object.assign({}, P, { y: P.y - 6, z: (P.z || 0) + (z || 60) }), v.IO], [a + 900, P]]); };
  // a slab. gone: 1 = a grey one with a line through its words
  t.slab = function (id, s, w, h, c, o) { o = o || {}; return v.solid(id, o.gone ? '<span style="text-decoration:line-through;text-decoration-thickness:2px;opacity:.72">' + s + '</span>' : s, w, h, o.gone ? 'slate' : c, { d: o.d || 60, fs: o.fs || 21, r: o.r || 9 }); };
})();
// a known sign above the word of a solid block, for a block that is too narrow for sign and word side by side
KIT.over = function (name, text, z) { z = z || 34; return '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:7px"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + KIT.known(name, 0, 0, 24) + '</svg>' + text + '</span>'; };

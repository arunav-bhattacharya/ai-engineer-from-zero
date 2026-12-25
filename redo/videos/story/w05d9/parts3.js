/* The tower of this video: a solid slab for each segment, on a scale that shows the size of the store. It stands in the opening and comes back in the steps 6, 7, 10 and 16 */
(function () {
  var k = KIT, v = k.studio, t = k.d9, INK = '#1B2C52';
  t.CAM = [2600, '50% 36%'];
  t.put = function (id, P) { v.move(id, false, [[0, P]]); }; t.off = function (P, q) { return Object.assign({}, P, q, { o: 0 }); };
  t.up = function (mv, id, P, a, z) { v.move(id, mv, [[0, P], [a, P, v.IO], [a + 320, Object.assign({}, P, { y: P.y - 6, z: (P.z || 0) + (z || 60) }), v.IO], [a + 900, P]]); };
  // a slab. gone: 1 = a grey one with a line through its words
  t.slab = function (id, s, w, h, c, o) { o = o || {}; return v.solid(id, o.gone ? '<span style="text-decoration:line-through;text-decoration-thickness:2px;opacity:.72">' + s + '</span>' : s, w, h, o.gone ? 'slate' : c, { d: o.d || 60, fs: o.fs || 21, r: o.r || 9 }); };
  // the scale below the tower, with its number: ids = [id of a part, text, kind] and only one of them shows at a time
  t.scale = function (id, w, nums) { return v.solid(id, '', w, 78, ['#FFFFFF', '#F4F7FC', '#E6EDF8', '#B4C3DD', INK], { d: 120, r: 20 }) + nums.map(function (n) { return v.card(n[0], n[1], { kind: n[2], fs: 36, h: 56, w: 190, r: 16, d: 6, pad: 20 }); }).join(''); };
})();

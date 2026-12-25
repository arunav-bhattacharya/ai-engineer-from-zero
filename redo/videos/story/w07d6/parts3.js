/* The two halves of the bot and the texts of this video in 3D */
(function () {
  var k = KIT, v = k.studio, t = k.b7 = {}, INK = '#1B2C52';
  t.CAM = [2600, '50% 36%'];
  t.put = function (id, P) { v.move(id, false, [[0, P]]); }; t.off = function (P, q) { return Object.assign({}, P, q, { o: 0 }); };
  t.up = function (mv, id, P, a, z) { v.move(id, mv, [[0, P], [a, P, v.IO], [a + 320, Object.assign({}, P, { y: P.y - 6, z: (P.z || 0) + (z || 60) }), v.IO], [a + 900, P]]); };
  // a slab. gone: 1 = a grey one with a line through its words
  t.slab = function (id, s, w, h, c, o) { o = o || {}; return v.solid(id, o.gone ? '<span style="text-decoration:line-through;text-decoration-thickness:2px;opacity:.72">' + s + '</span>' : s, w, h, o.gone ? 'slate' : c, { d: o.d || 60, fs: o.fs || 21, r: o.r || 9 }); };
  // the five texts of the story: [name, 1 = the question needs it]
  t.TX = [['Planning', 1], ['AutoPay', 0], ['AutoPay off', 0], ['On time', 0], ['Limits', 1]];
})();

/* The bot, the list and the blocks of this video in 3D */
(function () {
  var k = KIT, v = k.studio, t = k.b6 = {}, INK = '#1B2C52';
  t.CAM = [2600, '50% 36%'];
  t.put = function (id, P) { v.move(id, false, [[0, P]]); }; t.off = function (P, q) { return Object.assign({}, P, q, { o: 0 }); };
  t.up = function (mv, id, P, a, z) { v.move(id, mv, [[0, P], [a, P, v.IO], [a + 320, Object.assign({}, P, { y: P.y - 6, z: (P.z || 0) + (z || 60) }), v.IO], [a + 900, P]]); };
  // a slab. gone: 1 = a grey one with a line through its words
  t.slab = function (id, s, w, h, c, o) { o = o || {}; return v.solid(id, o.gone ? '<span style="text-decoration:line-through;text-decoration-thickness:2px;opacity:.72">' + s + '</span>' : s, w, h, o.gone ? 'slate' : c, { d: o.d || 60, fs: o.fs || 21, r: o.r || 9 }); };
  // the bot: a solid head with a face. c: a colour of BLOCK. mood: 1 = sad
  t.bot = function (id, w, h, c, mood) { var f = '<div class="a" style="left:' + w * .1 + 'px;top:' + h * .14 + 'px;width:' + w * .8 + 'px;height:' + h * .66 + 'px;border-radius:' + h * .18 + 'px;background:linear-gradient(165deg,#2B4A8E,#1B2F62)"></div><svg class="a" style="left:0;top:0" width="' + w + '" height="' + h + '" viewBox="0 0 200 130" preserveAspectRatio="none"><rect x="66" y="38" width="15" height="28" rx="7.500" fill="#CFE0FB"/><rect x="119" y="38" width="15" height="28" rx="7.500" fill="#CFE0FB"/><path d="' + (mood ? 'M84 86q16 -11 32 0' : 'M84 80q16 11 32 0') + '" fill="none" stroke="#CFE0FB" stroke-width="5" stroke-linecap="round"/></svg>';
    var s = v.solid(id, '', w, h, c, { d: 76, r: Math.round(h * .24) }); return s.slice(0, -6) + f + '</div>'; };
  // the six pieces: name and colour, the same in the whole film
  t.PC = [['Rewriter', 'violet'], ['Filter', 'sand'], ['New search', 'blue'], ['Gate 1', 'mint'], ['Sorter', 'sky'], ['Gate 2', 'mint']];
})();

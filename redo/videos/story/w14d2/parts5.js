/* k.over: a tile with its word under it, for a solid block */
(function () {
  var k = KIT;
  k.over = function (name, s, z, st) { return '<span style="display:inline-flex;flex-direction:column;align-items:center;gap:5px;line-height:1.15"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.known(name, 0, 0, 24, { state: st }) + '</svg>' + s + '</span>'; };
})();

/* A block of the diagrams with the sign of its thing: a product logo (github, git, temporal) or a tile of the set (webhook, llm, worker, source, message). One thing, one sign, in all steps. */
(function () {
  var k = KIT, LOGO = { github: 1, git: 1, temporal: 1 };
  k.sg = function (name, text, z) { z = z || 27; return LOGO[name] ? '<span style="vertical-align:top;display:inline-flex;align-items:center;gap:8px"><svg width="' + z + '" height="' + z + '" viewBox="-12 -12 24 24" style="overflow:visible;flex:none">' + k.logo(name, 0, 0, 24) + '</svg>' + text + '</span>' : k.signed(name, text, z); };
  // the same sign in a flat drawing
  k.sgn = function (name, x, y, z) { return LOGO[name] ? k.logo(name, x, y, z) : k.known(name, x, y, z); };
})();

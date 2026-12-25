/* The yard of a small delivery company: a floor with a road, the van, the driver, the guard, the gate, parcels. PRO.K.VanYard {} is new; the other things are in the store. */
(function () {
  var P = PRO, K = P.K, Q = P.Q, n = P.n;
  K.VanYard = function (x, y) {
    var U = 118, V = 70, line = function (u, v, a) { return '<path d="M' + Q(x, y, u, v, .5).map(n) + ' L' + Q(x, y, u + a, v, .5).map(n) + '" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>'; };
    var s = P.box(x, y, -U, U, -V, V, -9, 0, { t: '#E9E6DF', l: '#D3CEC4', r: '#BDB7AB' }, { R: 12 }) + P.face([Q(x, y, -U + 1, -44, .3), Q(x, y, U - 1, -44, .3), Q(x, y, U - 1, 8, .3), Q(x, y, -U + 1, 8, .3)], '#C4CAD6', { s: 0 });
    [-104, -62, -20, 22, 64].forEach(function (u) { s += line(u, -18, 22); });
    return s;
  };
})();

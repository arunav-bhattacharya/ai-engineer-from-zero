/* The track of the opening as a diagram: k.trk.html(id) draws the track, the robot and its shade; the other functions give the poses. Used by scenes3.js. */
(function () {
  var k = KIT, v = k.studio, SZ = 480, RAD = 204, D = 40, rad = Math.PI / 180;
  function disc(z) { return '<div class="a" style="inset:0;border-radius:50%;border:74px solid ' + (z < -36 ? '#9DB2D4' : '#B7C8E4') + ';transform:translateZ(' + z + 'px)"></div>'; }
  var x = k.trk = {
    GONE: { x: 0, y: 0, o: 0 },
    html: function (id, look) {
      var i, m = SZ / 2, r = m - 74, s = '<div class="a d3" id="' + id + 'w" style="left:' + -m + 'px;top:' + -m + 'px;width:' + SZ + 'px;height:' + SZ + 'px">';
      for (i = D; i > 0; i -= 4) s += disc(-i);
      s += '<svg class="a" style="left:0;top:0" width="' + SZ + '" height="' + SZ + '"><defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#F8FAFE"/><stop offset="1" stop-color="#E3EBF8"/></linearGradient></defs><path d="M' + m + ',0 a' + m + ',' + m + ' 0 1 1 -.01,0 Z M' + m + ',74 a' + r + ',' + r + ' 0 1 0 .01,0 Z" fill="url(#' + id + 'g)" fill-rule="evenodd" stroke="#A9BDDC" stroke-width="1.5"/><circle cx="' + m + '" cy="' + m + '" r="' + RAD + '" fill="none" stroke="#A9C2EC" stroke-width="5" stroke-dasharray="16 15" stroke-linecap="round"/></svg></div>';
      return s + v.shade(id + 's', 92, 34, .34) + '<div class="a" id="' + id + 'b" style="left:-60px;top:-110px;width:120px;height:200px"><svg class="a" style="left:0;top:0" width="120" height="200">' + k.draw('Robot', 56, 186, 2.1, { top: '#6C9CEB' }) + '</svg></div>';
    },
    pt: function (P, a, up) { var q = v.on(P, { x: Math.cos(a * rad) * RAD, y: Math.sin(a * rad) * RAD, z: 0 }); return { x: q.x, y: q.y - (up || 0) * P.s, z: q.z, s: P.s }; },
    bot: function (P, a) { return x.pt(P, a, 72); },
    foot: function (P, a) { var q = x.pt(P, a, 1); q.rx = P.rx; q.z += 2; return q; },
    // the robot stands at the angle a, or goes along the list [[ms, angle, easing], ...], one pose for each 9 degrees
    stand: function (id, P, a) { v.move(id + 'w', false, [[0, P]]); v.move(id + 'b', false, [[0, x.bot(P, a)]]); v.move(id + 's', false, [[0, x.foot(P, a)]]); },
    go: function (id, P, list) {
      [['b', x.bot], ['s', x.foot]].forEach(function (f) { var K = [], i, j, n, A, B, q; for (i = 0; i < list.length - 1; i++) { A = list[i]; B = list[i + 1]; n = Math.max(1, Math.round(Math.abs(B[1] - A[1]) / 9)); for (j = 0; j < n; j++) { q = j / n; K.push([A[0] + (B[0] - A[0]) * q, f[1](P, A[1] + (B[1] - A[1]) * q)]); } } B = list[list.length - 1]; K.push([B[0], f[1](P, B[1])]); v.move(id + f[0], true, K); });
    }
  };
})();

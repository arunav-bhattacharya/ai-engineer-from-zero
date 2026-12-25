/* Step 1, the opening: a small robot, the agent, runs around a thick white track, from the code to a change to the test, without end. The test turns to clay, the counter of the turns runs, and a bill comes. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, D = 40, SZ = 480, RAD = 204;
  // where the track lies: turned to the floor, at the right
  var A0 = { x: 940, y: 370, z: -260, rx: 78, s: .9 }, A = { x: 906, y: 350, rx: 58, s: .98 };
  var MAX = Object.assign({}, k.CAST.Max, { pose: 'type' }), HERE = { x: 178, y: 1000, z: 9.4 };
  var ST = [{ id: 'c1r', a: 150, dx: -268, dy: 114, t: 'Read' }, { id: 'c1e', a: 30, dx: 158, dy: 114, t: 'Change' }, { id: 'c1t', a: 90, q: 1.5, t: 'Test' }], N = ['1', '2', '3', '4', '9', '27', '64', '118', '212'], NH = 76;
  function disc(z, w, c, more) { return '<div class="a" style="inset:0;border-radius:50%;border:' + w + 'px solid ' + c + ';transform:translateZ(' + z + 'px);' + (more || '') + '"></div>'; }
  function track(id) {
    var i, s = '<div class="a d3" id="' + id + '" style="left:' + -SZ / 2 + 'px;top:' + -SZ / 2 + 'px;width:' + SZ + 'px;height:' + SZ + 'px">';
    for (i = D; i > 0; i -= 4) s += disc(-i, 74, i > D - 4 ? '#9DB2D4' : '#B7C8E4');
    var m = SZ / 2, r = m - 74, ring = 'M' + m + ',0 a' + m + ',' + m + ' 0 1 1 -.01,0 Z M' + m + ',74 a' + r + ',' + r + ' 0 1 0 .01,0 Z';      // the upper side, one picture
    return s + '<svg class="a" style="left:0;top:0" width="' + SZ + '" height="' + SZ + '"><defs><linearGradient id="trk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="#F8FAFE"/><stop offset="1" stop-color="#E3EBF8"/></linearGradient></defs><path d="' + ring + '" fill="url(#trk)" fill-rule="evenodd" stroke="#A9BDDC" stroke-width="1.5"/><circle cx="' + m + '" cy="' + m + '" r="' + RAD + '" fill="none" stroke="#A9C2EC" stroke-width="5" stroke-dasharray="16 15" stroke-linecap="round"/></svg></div>';
  }
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', MAX, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, MAX, { mood: 'sad' }), { on: 4, off: 6, wait: '@bill' }, HERE);
    s += t.tag(84, 604, 'Max', 'developer', { on: 1, off: 6, wait: '@max' });
    s += t.scene('<div class="a" id="c1z"></div>' + t.shade('c1f', 760, 210, .15) + track('c1w') + ST.map(function (q) { return t.card(q.id, q.t, { kind: 'you', fs: 29, h: 66 }); }).join('') + t.card('c1u', 'Test', { kind: 'me', fs: 29, h: 66, w: 176 }) + t.card('c1v', 'Test: red', { kind: 'hot', fs: 29, h: 66, w: 176 })
      + t.shade('c1g', 92, 34, .34) + '<div class="a" id="c1b" style="left:-60px;top:-110px;width:120px;height:200px"><svg class="a" style="left:0;top:0" width="120" height="200">' + k.draw('Robot', 56, 186, 2.1, { top: '#6C9CEB' }) + '</svg></div>' + t.card('c1h', 'Repair the red test', { kind: 'me', fs: 27, h: 66 }), { on: 0 }, 'c1c');
    s += t.says(326, 44, ['Please repair', 'the red test'], { on: 1, off: 4, wait: '@job' }, { size: 30, tail: 34 });
    // the counter in the middle of the track
    s += t.part('<div class="a t" style="left:' + (A.x - 110) + 'px;top:' + (A.y - 46) + 'px;width:220px;text-align:center;font-size:25px;font-weight:600;color:#66728C">Turn</div><div class="a" style="left:' + (A.x - 110) + 'px;top:' + (A.y - 18) + 'px;width:220px;height:' + NH + 'px;overflow:hidden"><div class="a" id="c1n" style="left:0;top:0;width:220px;text-align:center;font-weight:750;font-size:66px;letter-spacing:-.03em;line-height:' + NH + 'px;color:#111A2E">' + N.map(function (q) { return '<div style="height:' + NH + 'px">' + q + '</div>'; }).join('') + '</div></div>', { on: 2, off: 6, wait: '@reads' }, { from: 'translateY(12px)' });
    s += t.sheet(326, 56, 244, 182, 'Bill of the night', { on: 4, off: 6, wait: '@test' });
    s += t.words(358, 122, 62, ['$186'], { on: 4, off: 6, wait: '@bill' });
    s += t.part('<div class="a t" style="left:360px;top:192px;font-size:21px;font-weight:500;color:#66728C">Example</div>', { on: 4, off: 6, wait: '@bill' });
    s += t.log(330, 262, 'agent.log: 0 errors', { on: 5, off: 6, wait: '@error' });
    s += t.name(84, 96, ['The agent', 'loop'], ['A model picks a step,', 'your code does it, and again'], { on: 6, wait: '@agent' }, '@picks', 96);
    s += t.promise(92, 462, [['Write the loop', '@write'], ['Stop it in time', '@stop'], ['Check its work', '@check']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], rad = Math.PI / 180;
    var pt = function (P, a, r, up) { var q = t.on(P, { x: Math.cos(a * rad) * r, y: Math.sin(a * rad) * r, z: 0 }); return { x: q.x, y: q.y - (up || 0), z: q.z, s: P.s }; };
    var bot = function (P, a) { return pt(P, a, RAD, 72); }, spot = function (P, a) { var q = pt(P, a, RAD, 0); q.rx = P.rx; q.z += 2; q.y -= 1; return q; };
    var card = function (P, q) { return q.dx ? { x: P.x + q.dx * P.s, y: P.y + q.dy * P.s, z: (P.z || 0) + 190, s: P.s * .87 } : pt(P, q.a, SZ / 2 * q.q * .92, -10); }, foot = function (P) { return { x: P.x, y: P.y + 44, z: (P.z || 0) - 40, rx: P.rx, s: P.s }; };
    // the way of the robot: list = [[ms, degrees], ...], one pose for each 9 degrees
    function way(P, list, f) { var K = [], i, j, n; for (i = 0; i < list.length - 1; i++) { n = Math.max(1, Math.round((list[i + 1][1] - list[i][1]) / 9)); for (j = 0; j < n; j++) K.push([list[i][0] + (list[i + 1][0] - list[i][0]) * j / n, f(P, list[i][1] + (list[i + 1][1] - list[i][1]) * j / n)]); } n = list[list.length - 1]; K.push([n[0], f(P, n[1])]); return K; }
    function rest(P, a, n, hot) { t.move('c1w', false, [[0, P]]); t.move('c1f', false, [[0, foot(P)]]); ST.forEach(function (q, i) { t.move(q.id, false, [i === 2 ? hide : [0, card(P, q)]]); }); t.move('c1u', false, [hot ? hide : [0, card(P, ST[2])]]); t.move('c1v', false, [hot ? [0, card(P, ST[2])] : hide]); t.move('c1h', false, [hide]); t.move('c1n', false, [[0, { y: -n * NH }]]); if (a !== null) stand(P, a); }
    function stand(P, a) { t.move('c1b', false, [[0, bot(P, a)]]); t.move('c1g', false, [[0, spot(P, a)]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 150, 0); },
      1: function (mv) {
        rest(A, 150, 0); var e = [[0, A0, t.OUT], [1500, A]];
        t.move('c1w', mv, e); t.move('c1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); ST.forEach(function (q, i) { t.move(i === 2 ? 'c1u' : q.id, mv, [[0, Object.assign(card(A0, q), { o: 0 }), t.OUT], [500 + i * 160, Object.assign(card(A, q), { y: card(A, q).y - 60, o: 0 }), t.OUT], [1100 + i * 160, card(A, q)]]); });
        t.move('c1b', mv, [[0, bot(A0, 150), t.OUT], [1500, bot(A, 150)]]); t.move('c1g', mv, [[0, spot(A0, 150), t.OUT], [1500, spot(A, 150)]]);
        // the job flies from the words of Max to the agent
        var a = L(1, '@repair', 100), f = { x: 440, y: 112, z: 60, s: .9 }, g = bot(A, 150); t.move('c1h', mv, [[0, Object.assign({ o: 0 }, f)], [a, Object.assign({ o: 0 }, f)], [a + 160, f, t.IO], [a + 1000, { x: g.x, y: g.y - 20, z: g.z + 90, s: .5 }, t.IN], [a + 1200, { x: g.x, y: g.y, z: g.z + 40, s: .15, o: 0 }]]);
        if (mv) { t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {
        rest(A, null, 0); var r = L(2, '@reads', 0), c = L(2, '@changes', 0), u = L(2, '@runs', 0), z = L(2, '@again', 250), T = [[0, 150], [r + 450, 156], [c + 250, 385], [u + 350, 450], [z + 200, 510], [z + 900, 540]];
        if (mv) { t.move('c1b', true, way(A, T, bot)); t.move('c1g', true, way(A, T, spot)); } else stand(A, 25);
        [['c1r', 0, r], ['c1e', 1, c], ['c1u', 2, u]].forEach(function (q) { var p = card(A, ST[q[1]]), up = Object.assign({}, p, { y: p.y - 14, z: p.z + 40 }); t.move(q[0], mv, [[0, p], [q[2], p, t.OUT], [q[2] + 260, up, t.IO], [q[2] + 800, p]]); });
        t.move('c1n', mv, [[0, { y: 0 }], [z, { y: 0 }, t.IO], [z + 500, { y: -NH }]]);
      },
      3: function (mv) {
        rest(A, null, 6, 1); var p = card(A, ST[2]), a = L(3, '@red', 0), up = Object.assign({}, p, { y: p.y - 18, z: p.z + 60 });
        if (mv) {
          t.move('c1u', true, [[0, p], [a + 400, p], [a + 401, { x: -3000, y: 0 }]]); t.tint('c1z', 'c1v', [[0, p], [a - 60, p, t.OUT], [a + 260, up, t.IO], [a + 900, p]], a, 300);
          var T = [[0, 540]], i, m = 0, v = 3000; for (i = 1; i <= 16; i++) { m += v; T.push([m / k.RATE, 540 + i * 360]); v = Math.max(2300, v - 180); }      // it runs on during all the next sentences
          [['c1b', bot], ['c1g', spot]].forEach(function (q) { var K = way(A, T, q[1]), M = K[K.length - 1][0]; t.sway(q[0], m, K.map(function (z) { return [z[0] / M, z[1]]; })); });
        } else stand(A, 60);
        var g = L(3, '@goes', 0), h = [[0, { y: -NH }]], step = [0, 500, 1000, 1700, 2500]; step.forEach(function (d, j) { h.push([g + d, { y: -(j + 1) * NH }, t.IO], [g + d + 360, { y: -(j + 2) * NH }]); }); t.move('c1n', mv, h);
      },
      4: function (mv) { rest(A, mv ? null : 20, 8, 1); t.move('c1n', mv, [[0, { y: -6 * NH }, t.IO], [420, { y: -7 * NH }], [900, { y: -7 * NH }, t.IO], [1320, { y: -8 * NH }]]); hop(mv, L(4, '@red', -100), A); },
      5: function (mv) { rest(A, mv ? null : 130, 8, 1); },
      6: function (mv) { rest(A, mv ? null : 300, 8, 1); },
      7: function (mv) { rest(A, mv ? null : 30, 8, 1); hop(mv, L(7, '@check', 0), A); }
    } };
    function hop(mv, a, P) { var p = card(P, ST[2]), up = Object.assign({}, p, { y: p.y - 20, z: p.z + 60 }); t.move('c1v', mv, [[0, p], [a, p, t.OUT], [a + 280, up, t.IO], [a + 820, p]]); }
  };
})();

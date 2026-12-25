/* Step 1, the opening, in the studio look: the first program is a small car on a bridge with missing pieces. It falls through the first gap. Each repair lets the next car drive only to the next gap, and the evening goes by. Then the bridge is complete, and the car gets across. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, P = 150, NAMES = ['Tools', 'Code', 'Model', 'Database'], GAPS = [1, 3, 4], BAD = 0;
  var MID = function (i) { return (i - 2.5) * P; }, FLOOR = 226;
  // the turn of the bridge is the same in all sentences: far at the left, near at the right
  var A0 = { x: 850, y: 330, z: -260, ry: -52, rx: -15, s: .78 }, A = { x: 782, y: 338, ry: -30, rx: -15, s: .78 }, C = { x: 868, y: 330, ry: -30, rx: -15, s: .63 };
  var WHITE = ['#FFFFFF', '#F4F7FD', '#B9C9E4', '#DFE8F7', '#1B2438'], PALE = ['#E6EEFA', '#D5E1F4', '#AEC1E0', '#EFF4FC', '#1B2438'], BLUE = ['#76A7F0', '#4680DB', '#3767B8', '#9CC0F6', '#fff'], CLAY = ['#DB836D', '#C15E4A', '#A14B3A', '#EBA593', '#fff'], DARK = ['#46557A', '#2A3550', '#1D2539', '#5A6A92', '#fff'];
  // one solid block with round corners: slices from the back to the front, a light top, a front. c = [front, front low, side, top, ink]; p = its middle
  var solid = function (w, h, d, r, c, p, inner, step) {
    var s = '<div class="a d3" style="left:0;top:0;width:0;height:0;transform:translate3d(' + p[0] + 'px,' + p[1] + 'px,' + p[2] + 'px)">', b = 'left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;', z;
    for (z = -d / 2; z < d / 2 - 1; z += step || 4) s += '<div class="a" style="' + b + 'background:' + c[2] + ';transform:translateZ(' + z + 'px)"></div>';
    s += '<div class="a" style="left:' + (r * .75 - w / 2) + 'px;top:' + -d / 2 + 'px;width:' + (w - 1.5 * r) + 'px;height:' + d + 'px;background:' + c[3] + ';transform:translateY(' + (-h / 2 - .7) + 'px) rotateX(90deg)"></div>';
    return s + '<div class="a" style="' + b + 'background:linear-gradient(172deg,' + c[0] + ',' + c[1] + ');transform:translateZ(' + d / 2 + 'px);box-shadow:inset 0 1.4px 0 rgba(255,255,255,.5)">' + (inner || '') + '</div></div>';
  };
  var thing = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  // the car: its wheels stand on y = 0, its front looks to the right
  var car = function (id, c) {
    var wheel = function (x) { return solid(32, 32, 12, 16, DARK, [x, -16, 38], '<div class="a" style="left:10px;top:10px;width:12px;height:12px;border-radius:50%;background:#C9D6EC"></div>', 3); };
    return thing(id, solid(118, 36, 74, 13, c, [0, -31, 0]) + solid(72, 34, 64, 13, c, [-12, -62, 0], '<div class="a" style="left:10px;top:8px;width:24px;height:19px;border-radius:6px;background:#EAF2FE"></div><div class="a" style="left:39px;top:8px;width:24px;height:19px;border-radius:6px;background:#EAF2FE"></div>') + wheel(-34) + wheel(34));
  };
  var word = function (q, z) { return '<div class="a row t" style="inset:0;justify-content:center;font-size:' + z + 'px;font-weight:700;color:#1B2438">' + q + '</div>'; };
  var HERE = { x: 178, y: 1000, z: 9.4 };
  S[1] = function () {
    var ZOE = Object.assign({}, k.CAST.Zoe, { pose: 'type' }), s = t.light(), b = '', i;
    s += t.person('c1p', ZOE, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, ZOE, { mood: 'sad' }), { on: 2, off: 6, wait: '@missing' }, HERE);
    s += t.tag(96, 604, 'Zoe', 'developer', { on: 1, off: 6, wait: '@first' });
    b += solid(180, FLOOR, 190, 20, PALE, [-2 * P - 92, FLOOR / 2, 0], '', 5) + solid(180, FLOOR, 190, 20, PALE, [2 * P + 92, FLOOR / 2, 0], '', 5);
    for (i = 1; i < 4; i++) b += solid(16, FLOOR - 46, 104, 6, PALE, [MID(i) + P / 2, 46 + (FLOOR - 46) / 2, 0], '', 5);
    b += [1, 2, 3, 4].map(function (i) { return thing('p1' + i, solid(P - 5, 46, 150, 11, WHITE, [0, 23, 0], word(NAMES[i - 1], i === 4 ? 27 : 30), 3)); }).join('');
    // the goal on the other side
    b += solid(10, 130, 10, 4, PALE, [2 * P + 100, -65, -60], '', 3) + thing('g1', solid(150, 58, 16, 18, WHITE, [0, 0, 0], word('It runs', 31))) + thing('g2', solid(150, 58, 16, 18, BLUE, [0, 0, 0], word('It runs', 31).replace('#1B2438', '#fff')));
    b += [1, 2, 3].map(function (j) { return car('c1' + j, BLUE) + car('h1' + j, CLAY); }).join('') + car('c14', BLUE);
    s += t.scene(t.caustic('c1f', 900, 130) + thing('b1', b), { on: 0 }, 'c1c');
    // the evening goes by
    [['6:00 PM', 1, 2, '@run'], ['7:10 PM', 2, 3, '@stops'], ['8:40 PM', 3, 4, '@start'], ['10:15 PM', 4, 5, '@repair'], ['11:55 PM', 5, 6, '@evening']].forEach(function (q) { s += t.words(458, 58, 56, [q[0]], { on: q[1], off: q[2] === 6 ? 6 : q[2] + ['', '', '@stops', '@start', '@repair', '@evening'][q[2]], wait: q[1] === 1 || q[1] === 5 ? q[3] : q[3] + '+220' }); });
    s += t.log(738, 66, 'lines of code: 0', { on: 5, off: 6, wait: '@line' });
    s += t.stamp(536, 172, 'Error 1', { on: 2, off: 6, wait: '@missing' }, -5) + t.stamp(718, 172, 'Error 2', { on: 3, off: 6, wait: '@next' }, 4) + t.stamp(898, 166, 'Error 3', { on: 4, off: 6, wait: '@and' }, -4);
    s += t.name(84, 86, ['Set up', 'your Mac'], ['Four parts that your', 'programs need'], { on: 6, wait: '@set' }, '@tools', 112);
    s += t.promise(92, 484, [['Set up all four', '@set'], ['Check with one command', '@check'], ['Find each fault fast', '@find']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], START = { x: -2 * P - 104, y: 0, z: 16 }, PRE = Object.assign({}, START, { s: .001 }), UP = function (i) { return { x: MID(i), y: -190, z: 70, rx: 10, s: .001 }; }, foot = function (Q) { return { x: Q.x, y: Q.y + 258 * Q.s, z: -300, s: Q.s * 1.45 }; };
    var down = function (g) { return { x: MID(g) + 2, y: FLOOR - 3, z: 22, rz: g === 3 ? -7 : 9 }; };
    // the car drives to the gap g, tips over its edge, falls and lands on the floor. a = the moment when it is at the edge
    function falls(j, mv, from, a, first) {
      a = Math.max(a, from + (first ? 320 : 900 + 350 * (j - 1))); var g = GAPS[j - 1], e = MID(g) - P / 2, d = down(g), way = [[0, first || PRE], [Math.max(from - 260, 1), first || PRE], [from, first || START, t.IO], [a, { x: e - 26, y: 0, z: 16 }, t.IN], [a + 330, { x: e + 34, y: 26, z: 18, rz: 33 }, t.IN], [a + 690, { x: d.x, y: FLOOR - 14, z: 22, rz: 26 }, t.OUT], [a + 850, { x: d.x, y: FLOOR - 26, z: 22, rz: d.rz - 6 }, t.IN], [a + 1000, d]];
      if (first) way.splice(1, 2, [Math.max(from, 1), first, t.IO]);
      lies(j); if (!mv) return;
      // the blue car goes away and the clay car takes its place in the moment when it tips over. The size does it, not the opacity: with an opacity the car is flat
      var i = way.findIndex(function (q) { return q[0] === a + 330; }), q = way[i], none = Object.assign({}, q[1], { s: .001 });
      t.move('c1' + j, true, way.slice(0, i).concat([[q[0], q[1]], [q[0] + 1, none]])); t.move('h1' + j, true, [[0, none], [q[0] - 1, none]].concat(way.slice(i)));
    }
    function lies(j) { t.move('c1' + j, false, [hide]); t.move('h1' + j, false, [[0, down(GAPS[j - 1])]]); }
    function plank(i, mv, a) { t.move('p1' + i, mv, [[0, UP(i)], [a, UP(i), t.OUT], [a + 240, { x: MID(i), y: -170, z: 60, rx: 9 }, t.IO], [a + 680, { x: MID(i), y: -8, z: 0 }, t.IN], [a + 800, { x: MID(i), y: 0 }]]); }
    // n repairs are done, m cars lie on the floor
    function rest(Q, n, m) {
      t.move('b1', false, [[0, Q]]); t.move('c1f', false, [[0, foot(Q)]]);
      [1, 2, 3, 4].forEach(function (i) { t.move('p1' + i, false, [[0, i === 2 || GAPS.indexOf(i) >= 0 && GAPS.indexOf(i) < n ? { x: MID(i), y: 0 } : { x: MID(i), y: -190, o: 0 }]]); });
      [1, 2, 3].forEach(function (j) { if (j <= m) lies(j); else { t.move('c1' + j, false, [hide]); t.move('h1' + j, false, [hide]); } });
      t.move('c14', false, [hide]); t.move('g1', false, [[0, { x: 2 * P + 100, y: -148, z: -50 }]]); t.move('g2', false, [hide]);
    }
    var GOAL = { x: 2 * P + 58, y: 0, z: 30 }, ON = { x: START.x + 44, y: 0, z: 16 };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0, 0); },
      1: function (mv) {
        rest(A, 0, 0); t.move('b1', mv, [[0, A0, t.OUT], [1700, A]]); t.move('c1f', mv, [[0, foot(A0), t.OUT], [1700, foot(A)]]);
        var a = L(1, '@first', 0); t.move('c11', mv, [[0, Object.assign({}, PRE, { y: -120 })], [a, Object.assign({}, PRE, { y: -120 }), t.OUT], [a + 200, Object.assign({}, START, { y: -110 }), t.IN], [a + 560, START], [a + 900, START, t.IO], [a + 1900, ON]]);
        if (mv) { t.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 3, x: -4 }, 'ease-in-out'], [1, { ry: -1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, 0, 0); falls(1, mv, 60, L(2, '@once', 0), ON); },
      3: function (mv) { rest(A, 1, 1); plank(1, mv, Math.max(L(3, '@install', 0), 60)); falls(2, mv, L(3, '@start', 0), L(3, '@next', 500)); },
      4: function (mv) { rest(A, 2, 2); plank(3, mv, Math.max(L(4, '@repair', 200), 60)); falls(3, mv, L(4, '@repair', -500), L(4, '@next', -300)); },
      5: function () { rest(A, 2, 3); },
      6: function (mv) {
        rest(C, 3, 3); [['b1', A, C], ['c1f', foot(A), foot(C)]].forEach(function (q) { t.move(q[0], mv, [[0, q[1]], [300, q[1], t.IO], [1350, q[2]]]); });
        plank(4, mv, L(6, '@database', 300)); var a = L(6, '@database', -500);
        t.move('c14', mv, [[0, PRE], [a - 260, PRE], [a, START, t.IO], [a + 1900, GOAL]]); lit(mv, a + 1700);
      },
      7: function () { rest(C, 3, 3); t.move('c14', false, [[0, GOAL]]); lit(false, 0); }
    } };
    function lit(mv, a) { var q = { x: 2 * P + 100, y: -148, z: -47 }, h = Object.assign({}, q, { s: .001 }); t.move('g2', mv, mv ? [[0, h], [a, h], [a + 260, q]] : [[0, q]]); var w = { x: q.x, y: q.y, z: -50 }, v = Object.assign({}, w, { s: .001 }); t.move('g1', mv, mv ? [[0, w], [a + 100, w], [a + 101, v]] : [[0, Object.assign({ o: 0 }, w)]]); }
  };
})();

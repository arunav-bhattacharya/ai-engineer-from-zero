/* Step 1, the opening, in the studio look: a ball must go from the question to the answer. With no steps it falls into the gap, again and again. Then the steps rise, and the ball goes over them to the right amount.
   The counts are the runs of the lesson (qwen3.5:4b): 1 of 100 direct answers, 16 of 20 with steps. 975 is one of the direct answers. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.gap;
  var CUSTOMER = { pose: 'phone', top: '#7C8F63', topD: '#66784F', hair: '#A9562F', cut: 'bob', skin: '#F0CDB2', skinD: '#DDB396', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var P0 = { x: 960, y: 336, z: -260, ry: -52, rx: 5 }, P1 = { x: 948, y: 336, z: -60, ry: -21, rx: 5, s: .96 }, P2 = { x: 940, y: 336, z: -60, ry: -21, rx: 5, s: 1.02 };
  var LOST = [[-92, 226], [-14, 230], [62, 226], [-54, 184], [26, 186]];      // where the lost balls lie in the gap
  var dots = function (n, cols, good, z) { var s = ''; for (var i = 0; i < n; i++) s += '<circle cx="' + (i % cols * z + z / 2) + '" cy="' + (Math.floor(i / cols) * z + z / 2) + '" r="' + z * .36 + '" fill="' + (good(i) ? '#4F9E73' : '#D9846F') + '"/>'; return '<svg class="a" style="left:0;top:0" width="' + cols * z + '" height="' + Math.ceil(n / cols) * z + '">' + s + '</svg>'; };
  S[1] = function () {
    var s = t.light();
    s += t.person('j1p', CUSTOMER, { on: 0, off: 7 }, HERE) + t.person('j1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 6, wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 7, wait: '@customer' });
    s += t.scene(G.html('j1', [['b', 0], ['r0', 1], ['r1', 1], ['r2', 1], ['r3', 1], ['r4', 1]]), { on: 0 }, 'j1m');
    s += t.says(300, 40, ['How much do', 'I still owe?'], { on: 1, off: 7, wait: '@how' }, { size: 30, tail: 34 });
    s += t.sheet(372, 188, 270, 132, 'Bill app', { on: 2, off: 6, wait: '@answers' }) + t.typing('j1d', 404, 266, { on: 2, off: '2@nine', wait: '@answers+200' }) + t.words(403, 248, 46, ['$975'], { on: 2, off: 6, wait: '@nine' });
    s += t.stamp(506, 164, 'Wrong', { on: 3, off: 6, wait: '@wrong' }) + t.tag(372, 338, 'Right amount', '$790', { on: 3, off: 6, wait: '@right' });
    s += t.part('<div class="a" style="left:384px;top:412px">' + dots(100, 20, function (i) { return i === 57; }, 12.4) + '</div>', { on: 4, off: 6, wait: '@hundred' }) + t.note(508, 492, '1 of 100 right', { on: 4, off: 6, wait: '@one#2' });
    s += t.sheet(372, 188, 270, 132, 'Bill app', { on: 6, off: 7, wait: '@steps' }) + t.words(403, 248, 46, ['$790'], { on: 6, off: 7, wait: '@right' }) + t.sure(560, 246, { on: 6, off: 7, wait: '@right' });
    s += t.part('<div class="a" style="left:384px;top:356px">' + dots(20, 10, function (i) { return [3, 8, 12, 17].indexOf(i) < 0; }, 24.8) + '</div>', { on: 6, off: 7, wait: '@most' }) + t.note(508, 430, '16 of 20 right', { on: 6, off: 7, wait: '@most' });
    s += t.name(84, 86, ['Chain of', 'thought'], ['Steps that a model writes', 'before its answer'], { on: 7, wait: '@chain' }, '@steps', 112);
    s += t.promise(92, 468, [['Why steps help', '@help'], ['What they cost', '@cost'], ['When not to trust them', '@trust']], 8);
    [['j1n', '$790', '#2F62BC', { on: 3, wait: '@right' }], ['j1m2', '?', '#8297BD', { on: 0, off: '3@right' }]].forEach(function (q) { s += t.part('<div class="a t" id="' + q[0] + '" style="left:-80px;top:-22px;width:160px;text-align:center;font-size:40px;font-weight:750;letter-spacing:-.03em;color:' + q[2] + '">' + q[1] + '</div>', q[3]); });
    var gone = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: P.x, y: P.y + 262, z: P.z - 120 }; };
    var amount = function (P) { return t.on(P, { x: 206, y: -84, z: 3 }); };
    function base(P) { t.move('j1g', false, [[0, P]]); t.move('j1f', false, [[0, foot(P)]]); t.move('j1tq', false, [[0, G.mid(0)]]); t.move('j1ta', false, [[0, G.mid(4)]]); ['j1n', 'j1m2'].forEach(function (id) { t.move(id, false, [[0, amount(P)]]); }); }
    function steps(up) { [1, 2, 3].forEach(function (i) { t.move('j1s' + i, false, [[0, up ? G.mid(i) : G.down(i)]]); }); }
    function lost(n) { LOST.forEach(function (q, i) { t.move('j1r' + i, false, [[0, i < n ? { x: q[0], y: q[1], z: -30 - i * 8 } : gone]]); }); }
    function ball(i) { t.move('j1b', false, [[0, i < 0 ? gone : G.top(i)]]); }
    // one try with no steps: the ball jumps, it does not reach the other side, and it turns to clay on its way down
    function miss(n, a) { var q = LOST[n], S0 = G.top(0), way = [[0, S0], [a, S0, 'cubic-bezier(.2,.6,.5,1)'], [a + 420, { x: q[0] - 6, y: -130, z: -50 }, 'cubic-bezier(.5,0,.9,.6)'], [a + 900, { x: q[0], y: q[1], z: -30 - n * 8 }, t.OUT], [a + 1000, { x: q[0], y: q[1] - 16, z: -30 - n * 8 }, t.IN], [a + 1100, { x: q[0], y: q[1], z: -30 - n * 8 }]]; return way; }
    return { s: s, bare: 1, go: {
      0: function () { base(P0); steps(0); lost(0); ball(0); },
      1: function (mv) { base(P1); steps(0); lost(0); ball(0); ['j1g', 'j1f', 'j1n', 'j1m2'].forEach(function (id, i) { var f = [function (P) { return P; }, foot, amount, amount][i]; t.move(id, mv, [[0, f(P0), t.OUT], [1600, f(P1)]]); });
        if (mv) ['j1p', 'j1q'].forEach(function (id) { if (id === 'j1p') t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { base(P1); steps(0); lost(1); ball(-1); if (!mv) return; var a = L(2, '@once', 100), w = miss(0, a); t.move('j1b', true, w); t.tint('j1b', 'j1r0', w, a + 520, 240); t.dots('j1d', true, L(2, '@answers', -200) * k.RATE, 2000); },
      3: function () { base(P1); steps(0); lost(1); ball(-1); },
      4: function (mv) { base(P1); steps(0); lost(5); ball(-1); if (!mv) return; var a = L(4, '@question', 0); [1, 2, 3, 4].forEach(function (n) { var w = miss(n, a + (n - 1) * 560); w[0][1] = Object.assign({}, w[0][1], { o: 0 }); w[1][1] = Object.assign({}, w[1][1], { o: 0 }); w.splice(2, 0, [w[1][0] + 1, G.top(0), 'cubic-bezier(.2,.6,.5,1)']); t.move('j1r' + n, true, w); }); },
      5: function () { base(P1); steps(0); lost(5); ball(-1); },
      6: function (mv) { base(P1); steps(1); lost(0); ball(4); if (!mv) return; var a = L(6, '@wrote', 200), b = a + 1500, w = [[0, Object.assign({}, G.top(0, 90), { o: 0 })], [a, Object.assign({}, G.top(0, 90), { o: 0 }), t.IN], [a + 420, G.top(0)], [b - 1, G.top(0)]];
        [1, 2, 3].forEach(function (i) { t.move('j1s' + i, true, [[0, G.down(i)], [a + (i - 1) * 260, G.down(i), t.OUT], [a + (i - 1) * 260 + 760, G.mid(i)]]); });
        LOST.forEach(function (q, i) { var p = { x: q[0], y: q[1], z: -30 - i * 8 }; t.move('j1r' + i, true, [[0, p], [a, p, t.IN], [a + 320, Object.assign({}, p, { y: q[1] + 60, o: 0 })]]); });
        [0, 1, 2, 3].forEach(function (i) { w = w.concat(G.hop(G.top(i), G.top(i + 1), b + i * 470, 400, 46)); }); t.move('j1b', true, w); },
      7: function (mv) { base(P2); steps(1); lost(0); ball(4); if (mv) ['j1g', 'j1f', 'j1n', 'j1m2'].forEach(function (id, i) { var f = [function (P) { return P; }, foot, amount, amount][i]; t.move(id, true, [[0, f(P1)], [300, f(P1), t.IO], [1300, f(P2)]]); }); },
      8: function () { base(P2); steps(1); lost(0); ball(4); }
    } };
  };
})();

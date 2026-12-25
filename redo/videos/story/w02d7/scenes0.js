/* Step 1, the opening, in the studio look: questions run through a long white machine with five closed doors, and three wrong results come out and fall on the floor. Then the doors swing open: the five stops. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 660, H = 276, D = 150, DW = 112, DH = 176, GAP = 11;
  // a solid block of a white material: its front, its thickness in pale blue. inside: HTML on the front
  var solid = function (id, w, h, d, r, inside) { var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i, q; for (i = d; i > 0; i -= 3) { q = i / d; s += '<div class="a" style="inset:0;border-radius:' + r + 'px;background:rgb(' + Math.round(196 + 14 * (1 - q)) + ',' + Math.round(212 + 11 * (1 - q)) + ',' + Math.round(238 + 5 * (1 - q)) + ');transform:translateZ(' + -i + 'px)"></div>'; } return s + '<div class="a" style="inset:0;border-radius:' + r + 'px;background:linear-gradient(160deg,#FFFFFF 0%,#FBFCFF 55%,#EFF4FC 100%);box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.6),inset 0 2px 0 #fff"></div>' + inside + '</div>'; };
  var P0 = { x: 910, y: 262, z: -160, ry: -48, rx: -4 }, P = { x: 888, y: 262, ry: -24, rx: -6, s: .98 };
  var HELEN = { pose: 'stand', top: '#7C93A3', topD: '#637987', hair: '#C3C6CB', cut: 'bob', glasses: 1, wears: 'cardigan' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var NAMES = ['Tokens', 'Window', 'Attention', 'Scores', 'One pick'], BAD = [['4 times the cost', '@four'], ['“You get a refund”', '@promise'], ['“Yes.” “No.”', '@two']];
  S[1] = function () {
    var X = function (i) { return -W / 2 + 28 + i * (DW + GAP); }, s = t.light(), i, inside = '', doors = '';
    NAMES.forEach(function (n, i) {
      var x = 28 + i * (DW + GAP), y = 74, box = 'left:' + x + 'px;top:' + y + 'px;width:' + DW + 'px;height:' + DH + 'px;border-radius:18px;';
      inside += '<div class="a" style="' + box + 'background:linear-gradient(168deg,#76A7F0,#5B91E6 52%,#4680DB);transform:translateZ(1px);color:#fff;text-align:center"><div style="margin-top:28px;font-size:58px;font-weight:750;line-height:1">' + (i + 1) + '</div><div class="t" style="margin-top:20px;font-size:' + (n.length > 8 ? 22 : 24) + 'px;font-weight:700;letter-spacing:-.02em;white-space:nowrap">' + n + '</div></div>';
      // a door hangs on its lower edge
      doors += '<div class="a d3" id="c1d' + i + '" style="left:' + (x + DW / 2) + 'px;top:' + (y + DH) + 'px;width:0;height:0">' + [6, 4, 2].map(function (z) { return '<div class="a" style="left:' + -DW / 2 + 'px;top:' + -DH + 'px;width:' + DW + 'px;height:' + DH + 'px;border-radius:18px;background:#C3D2EC;transform:translateZ(' + (8 - z) + 'px)"></div>'; }).join('') + '<div class="a" style="left:' + -DW / 2 + 'px;top:' + -DH + 'px;width:' + DW + 'px;height:' + DH + 'px;border-radius:18px;background:linear-gradient(160deg,#F3F7FE,#DCE7F8);box-shadow:inset 0 0 0 1.500px rgba(140,164,208,.6);transform:translateZ(8px)"><div class="a" style="right:13px;top:' + (DH / 2 - 15) + 'px;width:8px;height:30px;border-radius:4px;background:#8DA3C9"></div></div><div class="a t" id="c1u' + i + '" style="left:' + (-DW / 2) + 'px;top:' + (-DH / 2 - 42) + 'px;width:' + (DW - 14) + 'px;text-align:center;font-size:64px;font-weight:750;color:#4680DB">?</div></div>';
    });
    s += t.person('c1j', HELEN, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, HELEN, { mood: 'sad' }), { on: 3, off: 6, wait: '@promise' }, HERE);
    s += t.tag(92, 604, 'Helen', 'developer', { on: 1, off: 6, wait: '@your' });
    s += t.scene(t.shade('c1g', 860, 100, .12) + solid('c1w', W, H, D, 38, '<div class="a t" style="left:32px;top:20px;font-size:30px;font-weight:700;letter-spacing:-.02em;color:#16203A;transform:translateZ(1px)">Your support bot</div>' + inside + doors)
      + t.card('c1i', 'Question', { kind: 'me', fs: 26, h: 66, d: 14 }) + t.card('c1o', 'Answer', { kind: 'you', fs: 26, h: 66, d: 14 }) + BAD.map(function (q, i) { return t.card('c1b' + i, q[0], { kind: 'hot', fs: 26, h: 70, r: 25, d: 14, pad: 24 }); }).join(''), { on: 0 }, 'c1c');
    s += t.log(438, 66, 'bot.log: 0 errors', { on: 5, off: 6, wait: '@no' });
    s += t.name(84, 86, ['The five', 'stops'], ['The path of a request,', 'from question to answer'], { on: 6, wait: '@five' }, '@question', 106);
    s += t.promise(92, 484, [['Name the stop', '@name'], ['Measure it', '@measure'], ['Repair it', '@repair']], 7);
    var hide = [[0, { x: 0, y: 0, o: 0 }]], Y = 34, on = function (x, more, y) { return Object.assign(t.on(P, { x: x, y: y === undefined ? Y : y, z: -D / 2 }), more); };
    var I0 = on(-W / 2 - 230, { o: 0 }), I1 = on(-W / 2 - 110), I2 = on(-W / 2 + 120), I3 = on(-W / 2 + 120, { o: 0 }), OX = [-160, 40, 190], O0 = function (n) { return on(OX[n], { o: 0 }, 60); }, O1 = function (n) { return on(OX[n], {}, 60); }, O2 = function (n) { return on(OX[n], {}, H / 2 + 62); };      // a result comes out at the bottom of the machine
    var FL = [{ x: 512, y: 604, z: 30, rx: 40, rz: -6 }, { x: 800, y: 614, z: 30, rx: 40, rz: 3 }, { x: 1072, y: 600, z: 30, rx: 40, rz: -6 }], FC = [{ x: 590, y: 612, z: 30, rx: 40, rz: -6, s: .92 }, { x: 850, y: 616, z: 30, rx: 40, rz: 3, s: .92 }, { x: 1092, y: 606, z: 30, rx: 40, rz: -6, s: .92 }];
    function rest(n, F) { t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, { x: P.x, y: 566, z: -300 }]]); t.move('c1i', false, hide); t.move('c1o', false, hide); BAD.forEach(function (q, i) { t.move('c1b' + i, false, i < n ? [[0, (F || FL)[i]]] : hide); }); }
    // m: 0 closed, 1 with a question mark, 2 open
    function doorsAt(m) { NAMES.forEach(function (n, i) { t.move('c1d' + i, false, [[0, { rx: m === 2 ? -171 : 0 }]]); t.move('c1u' + i, false, [[0, { z: 10, o: m === 1 ? 1 : 0 }]]); }); }
    function goIn(a) { t.move('c1i', true, [[0, I0], [a, I0, t.OUT], [a + 420, I1, t.IO], [a + 1050, I2], [a + 1060, I3]]); NAMES.forEach(function (n, i) { var b = a + 850 + i * 170; t.move('c1d' + i, true, [[0, {}], [b, {}, t.OUT], [b + 130, { rx: -8 }, t.IO], [b + 380, {}]]); }); }
    // the machine works for a moment, then a result comes out, falls and lands
    function bad(n) { return function (mv) { rest(n + 1); doorsAt(0); if (!mv) return; goIn(50); var a = 1700, F = FL[n], M = O2(n); t.move('c1b' + n, true, [[0, O0(n)], [a, O0(n)], [a + 10, O1(n), t.OUT], [a + 600, M], [a + 760, M, t.IN], [a + 1320, F, t.OUT], [a + 1480, Object.assign({}, F, { y: F.y - 18, rx: 32 }), t.IN], [a + 1640, F]]); }; }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); doorsAt(0); t.move('c1w', false, [[0, P0]]); },
      1: function (mv) {
        rest(0); doorsAt(0); t.move('c1w', mv, [[0, P0, t.OUT], [1500, P]]);
        if (mv) { goIn(900); t.move('c1o', true, [[0, O0(2)], [2500, O0(2)], [2510, O1(2), t.OUT], [3100, O2(2)], [3700, O2(2), t.IO], [4300, Object.assign({}, O2(2), { y: O2(2).y + 50, z: 160, o: 0 })]]); t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1j', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: bad(0), 3: bad(1), 4: bad(2),
      5: function (mv) { rest(3); doorsAt(1); if (mv) NAMES.forEach(function (n, i) { var a = L(5, '@which', -200) + i * 170; t.move('c1u' + i, true, [[0, { z: 10, s: .4, o: 0 }], [a, { z: 10, s: .4, o: 0 }, t.OUT], [a + 380, { z: 10 }]]); }); },
      6: function (mv) { rest(3, FC); doorsAt(2); if (!mv) return; BAD.forEach(function (q, i) { t.move('c1b' + i, true, [[0, FL[i]], [300, FL[i], t.IO], [1300, FC[i]]]); }); NAMES.forEach(function (n, i) { var a = L(6, '@opens', 0) + i * 230; t.move('c1d' + i, true, [[0, {}], [a, {}, t.IO], [a + 800, { rx: -171 }]]); t.move('c1u' + i, true, [[0, { z: 10 }], [a, { z: 10 }], [a + 200, { z: 10, o: 0 }]]); }); },
      7: function () { rest(3, FC); doorsAt(2); }
    } };
  };
})();

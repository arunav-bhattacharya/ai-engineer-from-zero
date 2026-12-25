/* Step 1, the opening, in the studio look: twenty right answers build a wall in front of the study bot. The next day a wrong answer comes from behind it, turns to clay over its upper edge and lands at the student. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, U = 82, D = 34;
  var N = { x: 962, y: 408, ry: -34, rx: 3 }, A0 = { x: 1010, y: 408, z: -160, ry: -58, rx: 3 }, C = { x: 942, y: 392, ry: -36, rx: 3, s: 1.04 };
  var FA = { x: 604, y: 602, z: 40, rx: 40, rz: -8, s: .96 }, FC = { x: 716, y: 614, z: 40, rx: 40, rz: -8 };
  var STUDENT = { pose: 'phone', top: '#6E8FB8', topD: '#587699', hair: '#5A3B26', cut: 'bun', skin: '#E3B796', skinD: '#CD9C7A', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 }, HOT = { fs: 32, h: 78, w: 214, r: 27, d: 14, pad: 26 };
  // a solid piece: its side is made of layers, its front has a light on the upper edge
  function block(id, w, h, d, r, c, inner) { var i, s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">'; for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + t.face(c) + ';box-shadow:inset 0 1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1.2px rgba(150,170,205,.35)"></div>' + (inner || '') + '</div>'; }
  var PALE = ['#E9F1FD', '#D8E6FB', '#C5D8F6', '#9DB6DE', '#1B2438'], TICK = '<svg class="a" style="left:15px;top:15px" width="46" height="46" viewBox="0 0 30 30"><path d="M7 16l5.400 5.400L23.500 9.500" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var FACE = '<div class="a" style="left:22px;top:24px;width:166px;height:104px;border-radius:30px;background:linear-gradient(168deg,#22345F,#152244)"></div><svg class="a" style="left:22px;top:24px" width="166" height="104"><circle cx="54" cy="43" r="11" fill="#fff"/><circle cx="112" cy="43" r="11" fill="#fff"/><path d="M62 70q21 15 42 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>';
  var ALL = []; for (var q = 0; q < 20; q++) ALL.push(q);
  S[1] = function () {
    // the place of a block in the wall: from the floor up
    var at = function (i, m) { return Object.assign({ x: (i % 5 - 2) * U, y: (1.5 - Math.floor(i / 5)) * U, z: 0 }, m); }, s = t.light();
    s += t.person('c1p', STUDENT, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, STUDENT, { mood: 'sad' }), { on: 4, off: 6, wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Student', '', { on: 2, off: 6, wait: '@students' });
    s += t.scene(t.caustic('c1f', 640, 100) + '<div class="a d3" id="c1b">' + block('c1bb', 210, 172, 90, 46, PALE, FACE) + '</div><div class="a d3" id="c1w">' + ALL.map(function (i) { return block('c1t' + i, 76, 76, D, 20, i % 3 === 1 ? ['#8DB8F4', '#719FEA', '#5C8EE1', '#4672BE'] : t.KIND.me, TICK); }).join('') + '</div>' + t.shade('c1g', 270, 46, .18) + t.card('c1h', '45 points', Object.assign({ kind: 'me' }, HOT)) + t.card('c1k', '45 points', Object.assign({ kind: 'hot' }, HOT)), { on: 0 }, 'c1c');
    s += t.typing('c1d', 560, 330, { on: 1, off: 2, wait: '@model' });
    s += t.note(962, 612, 'Study bot', { on: 1, off: 2, wait: '@bot' }) + t.note(972, 612, '20 of 20 right', { on: 2, off: 6, wait: '@all' });
    s += t.says(306, 44, ['My report is late.', 'How many points?'], { on: 3, off: 6, wait: '@asks' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 318, 176, 'Study bot', { on: 4, off: 6, wait: '@bot' }, 1) + t.words(426, 268, 46, ['45 points'], { on: 4, off: 6, wait: '@forty' });
    s += t.stamp(584, 178, 'Wrong', { on: 4, off: 6, wait: '@wrong' }) + t.words(426, 326, 26, ['Right: 65 points'], { on: 4, off: 6, wait: '@sixty' }, '#66728C');
    s += t.name(84, 86, ['Test', 'set'], ['The questions, with right answers,', 'that you check your bot with'], { on: 6, wait: '@test' }, '@questions');
    s += t.promise(92, 494, [['Build one', '@build'], ['Keep some questions secret', '@secret'], ['See when a score is luck', '@luck']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: 640 + (P.x + 14 - 640) * 1.2, y: 302 + (P.y + 176 - 302) * 1.2, z: -300, s: 1.2 }; }, under = function (F) { return { x: F.x + 4, y: F.y + 36 }; };
    var bot = function (P) { return t.on(P, { x: 46, y: -232, z: -150 }); }, FRONT = { x: 962, y: 330, z: 40, ry: -30, rx: 3, s: 1.35 };
    function wall(P, n) { t.move('c1w', false, [[0, P]]); t.move('c1f', false, [[0, foot(P)]]); t.move('c1b', false, [[0, bot(P)]]); ALL.forEach(function (i) { t.move('c1t' + i, false, [[0, at(i, n ? {} : { o: 0 })]]); }); }
    function lies(F) { t.move('c1h', false, [hide]); t.move('c1k', false, [[0, F]]); t.move('c1g', false, [[0, under(F)]]); }
    function calm() { t.move('c1h', false, [hide]); t.move('c1k', false, [hide]); t.move('c1g', false, [hide]); }
    function lift(mv, F, a) { t.move('c1k', mv, [[0, F], [a, F, t.IO], [a + 320, Object.assign({}, F, { y: F.y - 28, z: 110, rx: 23, rz: F.rz + 3 }), t.IO], [a + 900, F]]); }
    return { s: s, bare: 1, go: {
      0: function () { wall(N, 0); calm(); t.move('c1b', false, [[0, Object.assign({}, FRONT, { ry: -62, z: -160 })]]); },
      1: function (mv) {
        wall(N, 0); calm(); t.move('c1b', mv, [[0, Object.assign({}, FRONT, { ry: -62, z: -160 }), t.OUT], [1700, FRONT]]);
        t.dots('c1d', mv, L(1, '@model', 0) * k.RATE, 1900);
        if (mv) { t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // the bot goes behind, and each right answer is one block of the wall in front of it
        wall(N, 20); calm(); t.move('c1b', mv, [[0, FRONT, t.IO], [1000, bot(N)]]);
        ALL.forEach(function (i) { var a = 700 + i * 125; t.move('c1t' + i, mv, [[0, at(i, { o: 0 })], [a, at(i, { y: at(i).y - 150, z: 210, rx: -16, o: 0 }), t.IN], [a + 330, at(i, { z: 6 }), t.OUT], [a + 400, at(i, { z: -5 }), t.IO], [a + 520, at(i)]]); });
      },
      3: function (mv) { wall(N, 20); calm(); hop(mv, L(3, '@new', 0)); },
      4: function (mv) {
        wall(N, 20); lies(FA); hop(mv, Math.max(0, L(4, '@says', -300)));
        var a = Math.max(300, L(4, '@says', 0)), B = bot(N), top = t.on(N, { x: -30, y: -232, z: 60 }), low = Object.assign({}, FA, { y: FA.y - 22, rx: 30, rz: -11 });
        var way = [[0, Object.assign({}, B, { s: .5 })], [a, Object.assign({}, B, { s: .5 }), t.OUT], [a + 480, Object.assign({}, B, { y: B.y - 84, z: B.z + 40, s: .9 }), 'ease-in-out'], [a + 1080, Object.assign({}, top, { rz: -4 }), t.IN], [a + 1420, { x: 770, y: 250, z: 210, rx: -14, ry: 12, rz: -17 }, 'cubic-bezier(.4,.2,.8,.7)'], [a + 1880, FA, t.OUT], [a + 2020, low, t.IN], [a + 2160, FA]];
        if (mv) { t.move('c1h', true, way); t.tint('c1h', 'c1k', way, a + 820, 420); }
        t.move('c1g', mv, [[0, Object.assign({ o: 0 }, under(FA), { s: .6 })], [a + 1420, Object.assign({ o: 0 }, under(FA), { s: .6 }), t.IN], [a + 1880, under(FA)], [a + 2160, under(FA)]]);
      },
      5: function (mv) {      // the same twenty, again and again: a wave goes through the wall, two times
        wall(N, 20); lies(FA); var a = L(5, '@these', 0);
        ALL.forEach(function (i) { var b = a + (i % 5) * 90 + Math.floor(i / 5) * 70, up = at(i, { z: 46 }); t.move('c1t' + i, mv, [[0, at(i)], [b, at(i), t.IO], [b + 300, up, t.IO], [b + 640, at(i)], [b + 1100, at(i), t.IO], [b + 1400, up, t.IO], [b + 1740, at(i)]]); });
      },
      6: function (mv) { wall(C, 20); lies(FC); var g = function (id, P, Q) { t.move(id, mv, [[0, P], [330, P, t.IO], [1380, Q]]); }; g('c1w', N, C); g('c1f', foot(N), foot(C)); g('c1b', bot(N), bot(C)); g('c1k', FA, FC); g('c1g', under(FA), under(FC)); },
      7: function (mv) {      // some questions stay secret: the last column goes apart from the others
        wall(C, 20); lies(FC); var a = L(7, '@keep', 0); [4, 9, 14, 19].forEach(function (i, j) { t.move('c1t' + i, mv, [[0, at(i)], [a + j * 70, at(i), t.IO], [a + 700 + j * 70, at(i, { x: at(i).x + 34, z: 60 })]]); });
      }
    } };
    function hop(mv, a) { t.move('c1b', mv, [[0, bot(N)], [a, bot(N), t.IO], [a + 260, Object.assign({}, bot(N), { y: bot(N).y - 18 }), t.IO], [a + 620, bot(N)]]); }
  };
})();

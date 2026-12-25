/* Step 1, the opening, in the studio look: a bot answers questions, and a paper bill comes out of it. Then the questions rush in, the paper runs down and folds into a pile, and the price tag turns to clay: 700 dollars a day. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, KIND = t.KIND;
  var BOT0 = { x: 820, y: 190, z: -140, ry: -58, rx: 2 }, BOT = { x: 820, y: 186, ry: -30, rx: 3 }, STRIP = { x: 820, y: 440, z: -50, ry: -30, rx: 0 }, TAG = { x: 1060, y: 352, z: 70, ry: -14, rx: 3, rz: 4 }, HERE = { x: 190, y: 1000, z: 9.4 };
  var FLOOR = 604, PW = 176, RH = 46, ROWS = 56, PH = ROWS * RH, OUTH = 330, NP = 26, NQ = 20;
  var slab = function (id, w, h, d, r, kind, inside, st) { var c = KIND[kind], s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">'; for (var i = d; i > 0; i -= (st || 2)) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + t.face(kind) + ';box-shadow:inset 0 0 0 1.3px rgba(150,170,205,.5)"></div><div class="a" style="inset:0">' + inside + '</div></div>'; };
  var FACE = '<div class="a" style="left:26px;top:24px;right:26px;bottom:44px;border-radius:30px;background:linear-gradient(165deg,#2B4A8E,#1B2F62)"></div><svg class="a" style="left:0;top:0" width="300" height="190" viewBox="0 0 300 190"><rect x="98" y="56" width="22" height="42" rx="11" fill="#CFE0FB"/><rect x="180" y="56" width="22" height="42" rx="11" fill="#CFE0FB"/><path d="M128 116q22 14 44 0" fill="none" stroke="#CFE0FB" stroke-width="7" stroke-linecap="round"/><rect x="54" y="162" width="192" height="12" rx="6" fill="#8FA6CD"/></svg>';
  // the bot comes back in the steps 6 and 7
  k.bot1 = function (id) { return slab(id, 300, 190, 112, 44, 'you', FACE, 4); };
  // a fold of the paper that lies on the pile, and sheets that slid down next to it
  var fold = function (id) { return slab(id, 208, 128, 5, 8, 'you', '<svg class="a" style="left:0;top:0" width="208" height="128"><path d="M24 34h86M24 64h70M24 94h92M146 34h38M146 64h38M146 94h38" stroke="#B9C8E2" stroke-width="8" stroke-linecap="round"/></svg>', 2.5); };
  var J = [0, 5, -4, 3, -6, 2, 6, -3], pile = function (i) { return { x: 820 + J[i % 8] * 1.6, y: FLOOR - 8 - i * 7.2, z: 10, rx: 72, rz: J[(i + 3) % 8] * .9 }; };
  var LOOSE = [{ x: 700, y: 612, z: 60, rx: 70, rz: -24 }, { x: 968, y: 608, z: 40, rx: 70, rz: 21 }, { x: 1092, y: 616, z: 20, rx: 72, rz: -12 }, { x: 926, y: 622, z: 110, rx: 70, rz: 6 }];
  var PRICES = ['$0.007', '$7', '$70', '$700 a day'];
  S[1] = function () {
    var MAX = Object.assign({}, k.CAST.Max), s = t.light(), i, rows = '', inner = '';
    for (i = 0; i < ROWS; i++) rows += '<div class="a" style="left:18px;top:' + (i * RH + 18) + 'px;width:44px;height:9px;border-radius:5px;background:#C3D0E6"></div><div class="a" style="white-space:nowrap;right:16px;top:' + (i * RH + 7) + 'px;font-size:23px;font-weight:650;color:#33405E">$0.007</div>';
    s += t.person('c1p', MAX, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, MAX, { mood: 'sad' }), { on: 4, off: 6, wait: '@seven' }, HERE) + t.tag(130, 604, 'Max', '', { on: 1, off: 6, wait: 0 });
    for (i = 0; i < NQ; i++) inner += t.card('c1b' + i, '?', { kind: i % 3 ? 'me' : 'you', fs: 32, h: 58, w: 58, pad: 18, d: 10 });
    inner += t.shade('c1s', 460, 70, .15) + slab('c1h', 300, 190, 112, 44, 'you', FACE);
    inner += '<div class="a" id="c1t" style="left:' + -PW / 2 + 'px;top:' + -OUTH / 2 + 'px;width:' + PW + 'px;height:' + OUTH + 'px;overflow:hidden"><div class="a" id="c1u" style="left:0;top:0;width:' + PW + 'px;height:' + PH + 'px;background:linear-gradient(90deg,#F4F7FC,#FFFFFF 30%,#FFFFFF 70%,#EDF2FA);box-shadow:inset 0 0 0 1.4px #C9D5E9">' + rows + '</div></div>';
    for (i = 0; i < NP; i++) inner += fold('c1f' + i);
    for (i = 0; i < 4; i++) inner += fold('c1l' + i);
    PRICES.forEach(function (p, j) { inner += t.card('c1c' + j, p, { kind: j === 3 ? 'hot' : 'me', fs: j === 3 ? 40 : 38, h: 92, r: 28, d: 16, pad: 26 }); });
    s += t.scene(inner, { on: 0 }, 'c1cam');
    s += t.note(820, 24, 'Question bot', { on: 1, off: 6, wait: '@bot' });
    s += t.note(1070, 418, 'One answer', { on: 2, off: 3, wait: '@one' }) + t.note(1070, 418, 'Today', { on: 3, off: 4, wait: '@customers+700' }) + t.note(1078, 420, 'For the model', { on: 4, off: 6, wait: '@day' });
    s += t.sheet(394, 176, 262, 170, 'One answer', { on: 5, off: 6, wait: 0 }, 1) + t.typing('c1d', 428, 278, { on: 5, off: '5@wrong', wait: 0 }) + t.words(426, 244, 38, ['The late fee', 'is $25'], { on: 5, off: 6, wait: '@wrong' }) + t.stamp(520, 366, 'Wrong', { on: 5, off: 6, wait: '@wrong+350' }, -4) + t.log(412, 448, 'record: none', { on: 5, off: 6, wait: '@no' });
    s += t.name(84, 118, ['Production'], ['Real customers use the app, and no', 'developer looks at each answer'], { on: 6, wait: '@production' }, '@real', 104);
    s += t.promise(92, 446, [['Count the cost', '@count'], ['Measure the wait', '@measure'], ['Check questions and answers', '@check']], 7);
    var set = function (id, p) { t.move(id, false, [[0, p]]); }, OFF = { x: 820, y: 190, z: -55, o: 0 }, len = function (n) { return { x: 0, y: -PH + n }; };
    var N = [30, 124, 1500, 2500];      // how much paper is out after a sentence
    function base(out, folds, loose, price) {
      set('c1h', BOT); set('c1t', STRIP); set('c1u', len(out)); set('c1s', { x: 824, y: 616, z: -120 });
      for (var i = 0; i < NQ; i++) set('c1b' + i, OFF);
      for (i = 0; i < NP; i++) set('c1f' + i, i < folds ? pile(i) : Object.assign({}, pile(i), { o: 0 }));
      for (i = 0; i < 4; i++) set('c1l' + i, i < loose ? LOOSE[i] : Object.assign({}, LOOSE[i], { o: 0 }));
      PRICES.forEach(function (p, j) { set('c1c' + j, j === price ? TAG : Object.assign({}, TAG, { o: 0 })); });
    }
    // questions fly into the bot from both sides
    function rush(mv, from, to, a, gap) { for (var i = from; i < to; i++) { var l = i % 2, u = { x: l ? 560 - (i % 3) * 46 : 1130 + (i % 3) * 40, y: 40 + (i * 53) % 130, z: 150, rz: l ? -8 : 8 }, b = a + (i - from) * gap; t.move('c1b' + i, mv, [[0, Object.assign({}, u, { o: 0 })], [b, Object.assign({}, u, { o: 0, s: .5 }), t.OUT], [b + 260, u, t.IO], [b + 800, { x: 820 + (l ? -30 : 30), y: 62, z: -54, s: .8 }, t.IN], [b + 1040, { x: 820, y: 150, z: -54, s: .7 }], [b + 1080, OFF]]); } }
    function drop(mv, id, P, a) { t.move(id, mv, [[0, Object.assign({}, P, { y: P.y - 60, o: 0 })], [a, Object.assign({}, P, { y: P.y - 60, o: 0 }), t.IN], [a + 240, P]]); }
    function swap(mv, j, a) { var no = Object.assign({}, TAG, { s: .8, o: 0 }); if (j) t.move('c1c' + (j - 1), mv, [[0, TAG], [a, TAG], [a + 120, Object.assign({}, TAG, { o: 0 })]]); t.move('c1c' + j, mv, [[0, no], [a, no, t.OUT], [a + 220, Object.assign({}, TAG, { s: 1.05, z: 100 }), t.IO], [a + 520, TAG]]); }
    return { s: s, bare: 1, go: {
      0: function () { base(N[0], 0, 0, -1); set('c1h', BOT0); set('c1t', Object.assign({}, STRIP, { o: 0 })); },
      1: function (mv) {
        base(N[0], 0, 0, -1); t.move('c1h', mv, [[0, BOT0, t.OUT], [1500, BOT]]); t.move('c1t', mv, [[0, Object.assign({}, STRIP, { o: 0 })], [1400, Object.assign({}, STRIP, { o: 0 })], [1700, STRIP]]);
        rush(mv, 0, 5, L(1, '@questions', 0), 1000);
        if (mv) { t.sway('c1cam', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { base(N[1], 0, 0, 0); rush(mv, 5, 7, 100, 900); var a = L(2, '@one', -200); t.move('c1u', mv, [[0, len(N[0])], [a, len(N[0]), t.IO], [a + 900, len(N[1])]]); swap(mv, 0, L(2, '@less', 0)); },
      3: function (mv) {      // the rush: the paper runs to the floor and folds into a pile
        base(N[2], 15, 0, 2); var a = L(3, '@customers', 0), e = L(3, '@day', 500), i; rush(mv, 0, NQ, Math.max(0, a - 500), 190);
        t.move('c1u', mv, [[0, len(N[1])], [a, len(N[1]), 'ease-in'], [a + 700, len(OUTH)], [e, len(N[2])]]);
        for (i = 0; i < 15; i++) drop(mv, 'c1f' + i, pile(i), a + 760 + i * (e - a - 900) / 15);
        swap(mv, 1, a + 700); set('c1c1', Object.assign({}, TAG, { o: 0 }));
        var b = L(3, '@hundred', 200), no = Object.assign({}, TAG, { s: .8, o: 0 });
        if (mv) { t.move('c1c1', true, [[0, no], [a + 700, no, t.OUT], [a + 920, Object.assign({}, TAG, { s: 1.08 }), t.IO], [b, TAG], [b + 120, Object.assign({}, TAG, { o: 0 })]]); t.move('c1c2', true, [[0, no], [b, no, t.OUT], [b + 220, Object.assign({}, TAG, { s: 1.1, z: 120 }), t.IO], [b + 520, TAG]]); }
      },
      4: function (mv) {
        base(N[3], NP, 4, 3); var a = L(4, '@seven', -100), i; rush(mv, 0, 12, 0, 260); t.move('c1u', mv, [[0, len(N[2])], [3600, len(N[3])]]);
        for (i = 15; i < NP; i++) drop(mv, 'c1f' + i, pile(i), 100 + (i - 15) * 220); for (i = 0; i < 4; i++) drop(mv, 'c1l' + i, LOOSE[i], 500 + i * 560); swap(mv, 3, a); set('c1c0', Object.assign({}, TAG, { o: 0 })); set('c1c1', Object.assign({}, TAG, { o: 0 }));
      },
      5: function (mv) { base(N[3], NP, 4, 3); t.dots('c1d', mv, 100, 2100); },
      6: function (mv) { base(N[3], NP, 4, 3); lift(mv, L(6, '@production', 200)); },
      7: function (mv) { base(N[3], NP, 4, 3); lift(mv, L(7, '@cost', -300)); }
    } };
    function lift(mv, a) { t.move('c1c3', mv, [[0, TAG], [a, TAG, t.IO], [a + 320, Object.assign({}, TAG, { y: TAG.y - 20, z: 140 }), t.IO], [a + 900, TAG]]); }
  };
})();

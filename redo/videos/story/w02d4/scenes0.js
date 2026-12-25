/* Step 1, the opening, in the studio look: a card machine refuses a card. Then a large lens looks for the word "rejected" on six help pages and goes past the right one, "Payment declined". The app has no result. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, PW = 138, PH = 170, UX = 150, UY = 184;
  var N = { x: 962, y: 312, ry: -30, rx: 3 }, A0 = { x: 1010, y: 312, z: -160, ry: -56, rx: 3 }, C = { x: 974, y: 306, ry: -32, rx: 3, s: 1.03 }, M = { x: 952, y: 322, ry: -34, rx: 3 };
  var CUSTOMER = { pose: 'phone', top: '#5B8F8C', topD: '#497673', hair: '#2F2624', long: 1, skin: '#B98463', skinD: '#A17153', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var P = [['Change', 'your PIN'], ['Travel', 'abroad'], ['Freeze', 'the card'], ['Raise', 'the limit'], ['Payment', 'declined'], ['Order', 'a card']], ORD = [0, 1, 2, 5, 4, 3], KEY = 4, WHITE = t.KIND.you, PALE = ['#E9F1FD', '#D8E6FB', '#C5D8F6', '#9DB6DE', '#1B2438'];
  // a solid piece: its side is made of layers, its front has a light on the upper edge
  function block(id, w, h, d, r, c, inner) { var i, s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">'; for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + t.face(c) + ';box-shadow:inset 0 1.5px 0 rgba(255,255,255,.5),inset 0 0 0 1.2px rgba(150,170,205,.45)"></div>' + (inner || '') + '</div>'; }
  function sheet(i, hot) { return '<div class="a" style="left:17px;top:16px;font-size:23px;line-height:1.2;font-weight:700;white-space:nowrap;color:' + (hot ? '#fff' : '#1B2438') + '"><span class="t">' + P[i].join('<br>') + '</span></div>' + [102, 88, 62].map(function (w, j) { return '<div class="a" style="left:17px;top:' + (90 + j * 21) + 'px;width:' + w + 'px;height:7px;border-radius:4px;background:' + (hot ? 'rgba(255,255,255,.5)' : '#D5E0F1') + '"></div>'; }).join(''); }
  S[1] = function () {
    var at = function (i, m) { return Object.assign({ x: (i % 3 - 1) * UX, y: (i < 3 ? -.5 : .5) * UY, z: 0 }, m); }, s = t.light(), i;
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@no' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    // the card machine
    var keys = ''; for (i = 0; i < 9; i++) keys += '<div class="a" style="left:' + (34 + i % 3 * 63) + 'px;top:' + (196 + Math.floor(i / 3) * 54) + 'px;width:50px;height:40px;border-radius:14px;background:linear-gradient(168deg,#fff,#F0F5FD);box-shadow:inset 0 0 0 1.2px rgba(150,170,205,.5)"></div>';
    var no = '<div class="a" id="c1n" style="left:62px;top:22px"><svg width="98" height="98" viewBox="0 0 98 98"><circle cx="49" cy="49" r="46" fill="#CF6D57"/><path d="M33 33l32 32M65 33l-32 32" stroke="#fff" stroke-width="10" stroke-linecap="round"/></svg></div>';
    s += t.scene(t.caustic('c1a', 560, 96) + block('c1m', 252, 386, 84, 46, PALE, '<div class="a" style="left:26px;top:28px;width:200px;height:142px;border-radius:28px;background:linear-gradient(168deg,#22345F,#152244)">' + no.replace('left:62px', 'left:51px') + '</div>' + keys) + block('c1v', 190, 120, 10, 18, t.KIND.me, '<div class="a" style="left:0;top:24px;width:190px;height:24px;background:#22345F"></div><div class="a" style="left:20px;top:78px;width:74px;height:9px;border-radius:5px;background:rgba(255,255,255,.75)"></div>'), { on: 0, off: 2 }, 'c1e');
    // the help pages and the lens
    var lens = '<div class="a d3" id="c1l">'; for (i = 14; i >= 0; i -= 2) lens += '<div class="a" style="left:-84px;top:-84px;width:168px;height:168px;box-sizing:border-box;border-radius:50%;border:15px solid ' + (i ? '#3767B8' : '#4F89E0') + ';transform:translateZ(' + -i + 'px)"></div><div class="a" style="left:46px;top:46px;width:112px;height:26px;border-radius:13px;background:' + (i ? '#22345F' : 'linear-gradient(180deg,#3A5388,#22345F)') + ';transform-origin:13px 13px;transform:translateZ(' + -i + 'px) rotate(45deg)"></div>';
    lens += '<div class="a" style="left:-70px;top:-70px;width:140px;height:140px;border-radius:50%;background:radial-gradient(120% 120% at 30% 20%,rgba(255,255,255,.98),rgba(236,243,253,.93))"></div><div class="a" style="left:-100px;top:-19px;width:200px;text-align:center;font-size:27px;font-weight:700;color:#2F6FE0"><span class="t">rejected</span></div></div>';
    s += t.scene(t.caustic('c1f', 660, 100) + '<div class="a d3" id="c1w">' + P.map(function (p, j) { return block('c1p' + j, PW, PH, 16, 20, WHITE, sheet(j)) + (j === KEY ? block('c1k', PW, PH, 16, 20, t.KIND.hot, sheet(j, 1)) : ''); }).join('') + P.map(function (p, j) { return '<div class="a" id="c1x' + j + '" style="left:-17px;top:-17px"><svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16" fill="#8597B8"/><path d="M11.500 11.500l11 11M22.500 11.500l-11 11" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/></svg></div>'; }).join('') + '</div>' + t.shade('c1g', 240, 46, .16) + lens, { on: 2 }, 'c1c');
    s += t.note(962, 612, 'Your help pages', { on: 2, off: 6, wait: '@help' });
    s += t.says(306, 44, ['My card got', 'rejected'], { on: 2, off: 6, wait: '@my' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 300, 168, 'Card app', { on: 5, off: 6, wait: '@app' }, 1) + t.words(426, 270, 46, ['0 results'], { on: 5, off: 6, wait: '@shows' });
    s += t.stamp(560, 178, 'No help', { on: 5, off: 6, wait: '@without' });
    s += t.name(84, 104, ['Embeddings'], ['A list of numbers that stands', 'for the meaning of a text'], { on: 6, wait: '@embedding' }, '@list', 104);
    s += t.promise(92, 370, [['Text becomes numbers', '@becomes'], ['A search uses them', '@search'], ['See when it is wrong', '@wrong']], 7);
    var foot = function (Q) { return { x: 640 + (Q.x + 14 - 640) * 1.2, y: 302 + (Q.y + 236 - 302) * 1.2, z: -300, s: 1.2 }; }, IN = { x: 0, y: 0, o: 0 }, HOT = at(KEY, { x: 6, z: 26 });
    var LIE = { x: 560, y: 560, z: 30, rx: 48, rz: -20, s: .84 }, LIC = { x: 640, y: 560, z: 30, rx: 48, rz: -20, s: .84 }, OUT = { x: 700, y: 60, z: 260, o: 0, rz: -8 }, over = function (P0, i, m) { return t.on(P0, Object.assign(at(i), { z: 74 }, m)); }, under = function (F) { return { x: F.x + 16, y: F.y + 34 }; };
    // state: n = the pages are there, x = the marks are there, h = the right page is clay
    function board(Q, n, x, h) { t.move('c1w', false, [[0, Q]]); t.move('c1f', false, [[0, n ? foot(Q) : Object.assign(foot(Q), { o: 0 })]]); P.forEach(function (p, i) { t.move('c1p' + i, false, [[0, at(i, n && !(h && i === KEY) ? {} : { o: 0 })]]); t.move('c1x' + i, false, [[0, at(i, Object.assign({ x: at(i).x + 48, y: at(i).y + 62, z: 6 }, x && !(h && i === KEY) ? {} : { o: 0 }))]]); }); t.move('c1k', false, [[0, h ? HOT : at(KEY, { o: 0 })]]); }
    function lens0(F) { t.move('c1l', false, [[0, F]]); t.move('c1g', false, [[0, F.o === 0 ? IN : under(F)]]); }
    var CARD = { x: M.x, y: 104, z: 30, ry: -34, rx: 3 }, AWAY = { x: 640, y: 560, z: 60, rx: 44, rz: -14 };
    function machine() { t.move('c1m', false, [[0, M]]); t.move('c1a', false, [[0, { x: 640 + (M.x + 14 - 640) * 1.2, y: 640, z: -300, s: 1.1 }]]); t.move('c1v', false, [[0, AWAY]]); t.move('c1n', false, [[0, {}]]); }
    return { s: s, bare: 1, go: {
      0: function () { machine(); t.move('c1n', false, [[0, { o: 0 }]]); t.move('c1v', false, [[0, { x: 640, y: 300, z: 160, ry: -8, o: 0 }]]); board(N, 0); lens0(OUT); },
      1: function (mv) {
        machine(); board(N, 0); lens0(OUT); t.move('c1m', mv, [[0, Object.assign({}, M, { ry: -62, x: 1000, z: -160 }), t.OUT], [1500, M]]);
        // the card goes to the machine, the machine refuses it, and the card falls
        var a = L(1, '@pays', 0), b = Math.max(a + 1300, L(1, '@says', 0)), up = Object.assign({}, CARD, { y: 74 });
        t.move('c1v', mv, [[0, { x: 520, y: 330, z: 160, ry: -8, o: 0 }], [a, { x: 520, y: 330, z: 160, ry: -8, o: 0 }, t.OUT], [a + 200, { x: 540, y: 310, z: 160, ry: -10 }, t.IO], [a + 760, up, t.IO], [a + 1100, CARD], [b, CARD, t.OUT], [b + 260, Object.assign({}, up, { y: 52, z: 90, rz: -8 }), t.IN], [b + 860, AWAY, t.OUT], [b + 990, Object.assign({}, AWAY, { y: AWAY.y - 20, rx: 34 }), t.IN], [b + 1110, AWAY]]);
        t.move('c1n', mv, [[0, { s: .3, o: 0 }], [b, { s: .3, o: 0 }, t.OUT], [b + 260, { s: 1.08 }, t.IO], [b + 420, {}]]);
        if (mv) { t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { machine(); board(N, 1); lens0(OUT); t.move('c1w', mv, [[0, A0, t.OUT], [1500, N]]); P.forEach(function (p, i) { var a = 300 + i * 150; t.move('c1p' + i, mv, [[0, at(i, { o: 0 })], [a, at(i, { y: at(i).y + 60, z: 220, o: 0 }), t.OUT], [a + 520, at(i)]]); }); },
      3: function (mv) {
        machine(); board(N, 1, 1); lens0(LIE); var K = [[0, OUT, t.IO]], T0 = 700, D = 640;
        ORD.forEach(function (i, j) { var a = T0 + j * D, X = at(i, { x: at(i).x + 48, y: at(i).y + 62, z: 6 }); K.push([a, over(N, i)], [a + 250, over(N, i, { z: 66 }), t.IO]); t.move('c1x' + i, mv, [[0, Object.assign({}, X, { o: 0 })], [a + 330, Object.assign({}, X, { s: .4, o: 0 }), t.OUT], [a + 560, X]]); });
        var e = T0 + 5 * D + 250; K.push([e + 460, { x: 700, y: 440, z: 170, rz: -10 }, t.IN], [e + 860, LIE, t.OUT], [e + 980, Object.assign({}, LIE, { y: LIE.y - 14, rx: 40 }), t.IN], [e + 1100, LIE]); t.move('c1l', mv, K);
        t.move('c1g', mv, [[0, Object.assign({ o: 0 }, under(LIE))], [e + 500, Object.assign({ o: 0 }, under(LIE)), t.IN], [e + 860, under(LIE)]]);
      },
      4: function (mv) { machine(); board(N, 1, 1, 1); lens0(LIE); var a = L(4, '@page', 0), way = [[0, at(KEY)], [a, at(KEY), t.IO], [a + 700, at(KEY, { z: 96 }), t.IO], [a + 1300, HOT]]; if (mv) { t.move('c1p' + KEY, true, way); t.tint('c1p' + KEY, 'c1k', way, a + 200, 420); t.move('c1x' + KEY, true, [[0, at(KEY, { x: at(KEY).x + 48, y: at(KEY).y + 62, z: 6 })], [a, at(KEY, { x: at(KEY).x + 48, y: at(KEY).y + 62, z: 6 })], [a + 200, at(KEY, { x: at(KEY).x + 48, y: at(KEY).y + 62, z: 6, o: 0 })]]); } },
      5: function (mv) { machine(); board(N, 1, 1, 1); lens0(LIE); var a = L(5, '@no', 0); t.move('c1k', mv, [[0, HOT], [a, HOT, t.IO], [a + 350, at(KEY, { z: 110 }), t.IO], [a + 900, HOT]]); },
      6: function (mv) { machine(); board(C, 1, 1, 1); lens0(LIC); var g = function (id, a, b) { t.move(id, mv, [[0, a], [330, a, t.IO], [1380, b]]); }; g('c1w', N, C); g('c1f', foot(N), foot(C)); g('c1l', LIE, LIC); g('c1g', under(LIE), under(LIC)); },
      7: function (mv) { machine(); board(C, 1, 1, 1); lens0(LIC); var a = L(7, '@wrong', -200); t.move('c1k', mv, [[0, HOT], [a, HOT, t.IO], [a + 350, at(KEY, { z: 110 }), t.IO], [a + 900, HOT]]); }
    } };
  };
})();

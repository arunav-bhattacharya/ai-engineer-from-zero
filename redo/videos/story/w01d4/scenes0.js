/* Step 1, the opening, in the studio look: a support bot stands on a cabinet with the documents of the company. It blows up its answer like a balloon, the balloon bursts, and nothing was in it. The real rule lies in the drawer below the bot. Then a page goes from the drawer to the bot: the name RAG and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, CW = 300, CH = 330, HW = 214, HH = 146;
  // a solid block: a front with its own content and a thick body in one colour
  var block = function (id, w, h, d, r, kind, inner, z) {
    var c = t.KIND[kind], s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">', i;
    for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + (kind === 'you' ? (i > d - 6 ? '#B9C6DC' : z || '#CBD6E8') : c[3]) + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay row" style="background:' + t.face(c) + ';justify-content:center;font-size:27px;font-weight:700;letter-spacing:-.01em;color:' + c[4] + ';box-shadow:' + (kind === 'you' ? 'inset 0 0 0 1.4px rgba(150,170,205,.6)' : 'inset 0 1.5px 0 rgba(255,255,255,.4)') + '">' + (inner || '') + '</div></div>';
  };
  var CY = 95, DY = function (i) { return CY - 106 + i * 106; }, HY = CY - CH / 2 - HH / 2 - 12, NAMES = ['Refund rules', 'Fees', 'Statements'];
  var A0 = { x: 1040, y: 318, z: -260, ry: -62, rx: 3 }, A = { x: 1030, y: 316, ry: -34, rx: 3, s: .96 }, N = { x: 880, y: 316, ry: -32, rx: 3, s: 1 }, C = { x: 985, y: 316, ry: -34, rx: 3, s: 1 };
  var HERE = { x: 186, y: 1000, z: 9.4 }, CUSTOMER = { pose: 'phone', top: '#7E93B8', topD: '#677CA1', skin: '#C98F6B', skinD: '#B27A58', hair: '#5A2F22', cut: 'long', long: 1, pants: '#2A3350', pantsD: '#212940' };
  var BX = 590, BY = 352, R = 158;
  S[1] = function () {
    var ball = function (id, hot) { return '<div class="a" id="' + id + '" style="left:' + -R + 'px;top:' + -R + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px"><svg style="position:absolute;right:25px;top:21px" width="40" height="40"><path d="M6 26 L34 8 L32 34 Z" fill="' + (hot ? '#C15E4A' : '#8FB3EC') + '" stroke="' + (hot ? '#C15E4A' : '#8FB3EC') + '" stroke-width="5" stroke-linejoin="round"/></svg><div class="a" style="inset:0;border-radius:50%;background:' + (hot ? 'radial-gradient(circle at 34% 27%,#F6CDBF 0%,#E39A86 24%,#CF6D57 66%,#B9543F 100%)' : 'radial-gradient(circle at 34% 27%,#FFFFFF 0%,#E6EFFD 22%,#BBD2F6 62%,#93B6EE 100%)') + '"></div><div class="a" style="left:52px;top:44px;width:74px;height:38px;border-radius:50%;transform:rotate(-34deg);background:rgba(255,255,255,.75);filter:blur(5px)"></div><div class="a row" style="inset:0;justify-content:center;text-align:center;font-size:35px;line-height:1.16;font-weight:700;letter-spacing:-.02em;color:' + (hot ? '#fff' : '#152A55') + '"><span class="t">Our team<br>works on it</span></div></div>'; };
    var face = '<div class="a" style="inset:17px 18px 19px;border-radius:30px;background:linear-gradient(165deg,#24365F,#16244A)"></div><div class="a" style="left:58px;top:46px;width:20px;height:28px;border-radius:10px;background:#9CC2FF"></div><div class="a" style="right:58px;top:46px;width:20px;height:28px;border-radius:10px;background:#9CC2FF"></div><div class="a" style="left:' + (HW / 2 - 12) + 'px;top:88px;width:24px;height:22px;border-radius:12px;border:5px solid #9CC2FF" id="a1m"></div><svg class="a" id="a1n" style="left:' + (HW / 2 - 24) + 'px;top:86px;opacity:0" width="48" height="24"><path d="M5 5 Q24 24 43 5" fill="none" stroke="#9CC2FF" stroke-width="5.5" stroke-linecap="round"/></svg>';
    var s = t.light(), SH = [[-150, 20, 62, 40, 24], [-86, -96, 54, 46, -30], [-20, 120, 70, 38, 12], [34, -128, 48, 44, 40], [92, 70, 58, 36, -18], [140, -40, 44, 40, 30], [-40, 10, 40, 34, -8], [70, 0, 50, 40, 55]];
    s += t.person('a1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('a1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 6, wait: '@no' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 0, off: 6 });
    s += t.scene(t.shade('a1f', 620, 90, .15) + '<div class="a d3" id="a1w" style="left:0;top:0">' + block('a1c', CW, CH, 180, 26, 'you')
      + NAMES.map(function (q, i) { return block('a1d' + i, CW - 28, 96, 120, 18, 'you', '<span class="t" style="transform:translateY(-8px)">' + q + '</span><div class="a" style="left:' + (CW / 2 - 14 - 26) + 'px;bottom:14px;width:52px;height:7px;border-radius:4px;background:#B4C3DC"></div>', '#D8E1EF'); }).join('')
      + t.card('a1g', 'Refund: 5 days', { kind: 'me', icon: 'doc', fs: 26, h: 78, w: 252, r: 18, d: 10, pad: 20 })
      + block('a1a', 10, 30, 10, 5, 'you') + block('a1o', 24, 24, 6, 12, 'me') + block('a1h', HW, HH, 130, 42, 'you', face) + '</div>'
      + ball('a1b', 0) + ball('a1k', 1) + SH.map(function (q, i) { return '<div class="a" id="a1s' + i + '" style="left:' + -q[2] / 2 + 'px;top:' + -q[3] / 2 + 'px;width:' + q[2] + 'px;height:' + q[3] + 'px;border-radius:' + ['60% 20% 55% 25%', '20% 60% 30% 55%', '55% 30% 20% 60%'][i % 3] + ';background:linear-gradient(150deg,#DF8F7A,#C15E4A)"></div>'; }).join(''), { on: 0 }, 'a1z');
    s += t.says(326, 40, ['I was charged twice. When', 'do I get my money back?'], { on: 1, off: 6, wait: '@charged' }, { size: 30, tail: 40 });
    s += t.typing('a1t', 356, 74, { on: 1, off: '1@charged', wait: 700 });
    s += t.words(440, 262, 45, ['No team'], { on: 3, off: 5, wait: '@no' }) + t.words(440, 322, 45, ['No support tab'], { on: 3, off: 5, wait: '@tab-300' }) + t.stamp(600, 402, 'Made up', { on: 4, off: 5, wait: '@made' }, -5);
    s += t.name(84, 104, ['RAG'], ['Code finds the right page,', 'and the model reads it first'], { on: 6, wait: 700 }, '@code', 150);
    s += t.promise(92, 424, [['How code finds a page', '@finds'], ['How the model uses it', '@uses'], ['Why a search fails', '@fails']], 7);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.12 + 10, y: P.y + 272 * (P.s || 1), z: -200, s: P.s || 1 }; }, none = [0, { x: BX, y: BY, o: 0 }];
    // the page: in the drawer, above the drawer, at the bot
    var IN = { x: 0, y: DY(0), z: -60 }, OUTP = { x: -40, y: DY(0) - 90, z: 150 }, UP = { x: -345, y: 20, z: 90, s: 1.28 }, AT = { x: -212, y: HY + 62, z: 74, s: 1.02 }, OPEN = { x: 0, y: DY(0), z: 116 }, SHUT = { x: 0, y: DY(0), z: 9 };
    var lie = SH.map(function (q, i) { return { x: BX + q[0] * 1.35 - 6, y: 572 + (i * 5 % 8) * 7, z: 0, rx: 58, rz: q[4] * 2, s: .92 }; });
    // n = 0: closed; 1: the drawer is open and the page is above it; 2: the page is at the bot
    function rest(P, n, shards) {
      t.move('a1w', false, [[0, P]]); t.move('a1f', false, [[0, foot(P)]]); t.move('a1c', false, [[0, { x: 0, y: CY }]]); t.move('a1h', false, [[0, { x: 0, y: HY, z: -16 }]]); t.move('a1a', false, [[0, { x: 0, y: HY - HH / 2 - 14, z: -70 }]]); t.move('a1o', false, [[0, { x: 0, y: HY - HH / 2 - 36, z: -63 }]]);
      [1, 2].forEach(function (i) { t.move('a1d' + i, false, [[0, { x: 0, y: DY(i), z: 9 }]]); }); t.move('a1d0', false, [[0, n ? OPEN : SHUT]]); t.move('a1g', false, [[0, n ? n > 1 ? AT : UP : Object.assign({ o: 0 }, IN)]]);
      t.move('a1b', false, [none]); t.move('a1k', false, [none]); SH.forEach(function (q, i) { t.move('a1s' + i, false, [[0, shards ? lie[i] : { x: BX, y: BY, o: 0 }]]); });
    }
    var smile = function (mv, at) { [['a1m', 1, 0], ['a1n', 0, 1]].forEach(function (q) { k.el(q[0]).animate([{ opacity: q[1] }, { opacity: q[2] }], { duration: mv ? 200 : 1, delay: mv ? at * k.RATE : 0, fill: 'both' }); }); };
    var walk = function (mv, P, Q, d, ms) { t.move('a1w', mv, [[0, P], [d, P, t.IO], [d + ms, Q]]); t.move('a1f', mv, [[0, foot(P)], [d, foot(P), t.IO], [d + ms, foot(Q)]]); };
    var nod = function (mv, a) { var h = { x: 0, y: HY, z: -16 }; t.move('a1h', mv, [[0, h], [a, h, t.IO], [a + 260, Object.assign({}, h, { rx: 7, z: -4 }), t.IO], [a + 700, h]]); };
    var FULL = { x: BX, y: BY, s: 1 };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0, 0); },
      1: function (mv) {
        rest(A, 0, 0); t.move('a1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('a1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); t.dots('a1t', mv, 700 * k.RATE, 2600);
        if (mv) { t.sway('a1z', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['a1p', 'a1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // the bot blows, one breath after the other, and the answer grows
        rest(A, 0, 0); var a = L(2, '@writes', -200), b = L(2, '@team', 200), e = Math.max(b + 700, L(2, '@tab', 0)), M = { x: 915, y: 178 }, p = function (q, s) { return { x: M.x + (BX - M.x) * q, y: M.y + (BY - M.y) * q, s: s }; };
        t.move('a1b', mv, [[0, Object.assign({ o: 0 }, p(0, .04))], [a, Object.assign({ o: 0 }, p(0, .04))], [a + 120, p(.03, .1), t.OUT], [a + 800, p(.4, .42), t.IO], [a + 1000, p(.42, .4), t.OUT], [Math.max(a + 1700, b), p(.78, .74), t.IO], [Math.max(a + 1900, b + 200), p(.8, .72), t.OUT], [Math.max(a + 2600, e), FULL]]); nod(mv, a - 100);
      },
      3: function (mv) {      // too full: clay, and it bursts
        rest(A, 0, 1); var a = Math.max(420, L(3, '@no', 60)), big = { x: BX, y: BY, s: 1.12 };
        if (mv) {
          t.move('a1b', true, [[0, FULL], [a - 340, FULL, t.IO], [a, big], [a + 20, Object.assign({}, big, { o: 0 })], [a + 40, Object.assign({}, big, { o: 0 })]]); t.move('a1k', true, [[0, Object.assign({}, FULL, { o: 0 })], [a - 340, Object.assign({}, FULL, { o: 0 }), t.IO], [a, big], [a + 50, { x: BX, y: BY, s: 1.22, o: 0 }]]);
          SH.forEach(function (q, i) { var o = { x: BX + q[0] * .8, y: BY + q[1] * .8, rz: q[4], s: 1 }, f = { x: BX + q[0] * 1.45, y: BY + q[1] * 1.45 - 34, rz: q[4] * 1.6, z: 60 }, z = a + 760 + i * 45; t.move('a1s' + i, true, [[0, Object.assign({}, o, { o: 0 })], [a - 10, Object.assign({}, o, { o: 0 })], [a + 20, o, t.OUT], [a + 320, f, t.IN], [z, lie[i], t.OUT], [z + 90, Object.assign({}, lie[i], { y: lie[i].y - 10 }), t.IN], [z + 180, lie[i]]]); });
        }
      },
      4: function () { rest(A, 0, 1); },
      5: function (mv) {      // the drawer below the bot opens, and the rule was there
        rest(N, 1, 1); walk(mv, A, N, 250, 1000); var a = Math.max(1300, L(5, '@documents', -300)); t.move('a1d0', mv, [[0, SHUT], [a, SHUT, t.IO], [a + 700, OPEN]]);
        var z = Object.assign({}, IN, { z: 56 }); t.move('a1g', mv, [[0, IN], [a, IN, t.IO], [a + 600, z, t.IN], [a + 950, OUTP, t.OUT], [a + 1700, UP]]);
      },
      6: function (mv) { rest(C, 2, 0); walk(mv, N, C, 330, 1000); SH.forEach(function (q, i) { t.move('a1s' + i, mv, [[0, lie[i]], [300, Object.assign({}, lie[i], { o: 0 })]]); }); var a = L(6, '@gives', -100); t.move('a1g', mv, [[0, UP], [a, UP, t.IO], [a + 900, AT]]); t.move('a1d0', mv, [[0, OPEN], [a + 500, OPEN, t.IO], [a + 1200, SHUT]]); nod(mv, a + 900); smile(mv, a + 1000); if (!mv) t.move('a1d0', false, [[0, SHUT]]); },
      7: function (mv) { rest(C, 2, 0); t.move('a1d0', false, [[0, SHUT]]); smile(false, 0); nod(mv, L(7, '@uses', 0)); }
    } };
  };
})();

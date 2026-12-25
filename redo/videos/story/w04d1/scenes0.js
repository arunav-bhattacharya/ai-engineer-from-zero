/* Step 1, the opening, in the studio look: the app is a tower of solid blocks. The arm of the AI assistant pulls out the wrong block, the tower drops, and the block "Payments" breaks in two and turns to clay. The block with the wrong date stays. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 350, H = 84, G = 89, D = 110;
  // a solid block: a front with a text, a thick body in one colour. r = its corners, al = where the text stands
  var block = function (id, w, txt, kind, o) {
    o = o || {}; var c = t.KIND[kind], h = o.h || H, d = o.d || D, r = o.r || '20px', s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + '">', i;
    for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + (kind === 'you' ? (i > d - 6 ? '#B9C6DC' : '#CBD6E8') : c[3]) + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay row" style="background:' + t.face(c) + ';justify-content:' + (o.al || 'center') + ';padding:0 ' + (o.pad === undefined ? 24 : o.pad) + 'px;font-size:' + (o.fs || 29) + 'px;font-weight:700;letter-spacing:-.01em;color:' + c[4] + ';box-shadow:' + (kind === 'you' ? 'inset 0 0 0 1.4px rgba(150,170,205,.6)' : 'inset 0 1.5px 0 rgba(255,255,255,.4)') + '"><span class="t">' + txt + '</span></div></div>';
  };
  var Y = function (slot) { return (slot - 2) * G; }, FLOOR = Y(4) + H / 2;      // slot 0 = the top, 4 = the bottom
  var A0 = { x: 930, y: 330, z: -260, ry: -64, rx: 4 }, A = { x: 890, y: 318, ry: -34, rx: 4, s: .96 }, N = { x: 806, y: 318, ry: -34, rx: 4, s: .96 }, B = { x: 988, y: 318, ry: -34, rx: 4, s: .94 }, C = { x: 960, y: 322, ry: -34, rx: 4, s: 1 };
  var HERE = { x: 186, y: 1000, z: 9.4 }, HW = W / 2;
  S[1] = function () {
    var LK = '20px 5px 5px 20px', RK = '5px 20px 20px 5px', s = t.light();
    s += t.person('o1p', Object.assign({}, k.CAST.Helen, { pose: 'stand' }), { on: 0, off: 6 }, HERE) + t.person('o1q', Object.assign({}, k.CAST.Helen, { pose: 'stand', mood: 'sad' }), { on: 4, off: 6, wait: '@still' }, HERE);
    s += t.tag(100, 604, 'Helen', 'developer', { on: 0, off: 6 });
    s += t.scene(t.shade('o1f', 640, 90, .15) + '<div class="a d3" id="o1w" style="left:0;top:0">'
      + block('o1b5', W, '', 'you') + block('o1b4', W, 'Bills', 'you') + block('o1b3', W, 'Bank days', 'you')
      + block('o1hl', HW, 'Pay', 'hot', { r: LK, al: 'flex-end', pad: 1 }) + block('o1hr', HW, 'ments', 'hot', { r: RK, al: 'flex-start', pad: 1 })
      + block('o1pw', W, 'Payments', 'you')
      + block('o1b1', W, 'Pay by March 18', 'me') + block('o1b0', W, 'Reminders', 'you')
      + '<div class="a d3" id="o1a" style="left:0;top:0">' + block('o1a1', 26, '', 'me', { h: 96, d: 122, r: '10px' }) + block('o1a2', 300, 'AI assistant', 'me', { h: 54, d: 54, r: '16px', fs: 26 }) + '</div></div>', { on: 0 }, 'o1c');
    s += t.from(420, 96, 'Customer', ['The right day', 'is March 17'], { on: 1, off: 2, wait: '@customer' });
    s += t.says(326, 62, ['Fix the date bug.'], { on: 2, off: 6, wait: '@fix' }, { size: 34, tail: 40 });
    s += t.typing('o1d', 356, 96, { on: 2, off: '2@fix', wait: '@ask' });
    s += t.sheet(400, 190, 344, 176, 'AI assistant', { on: 4, off: 6, wait: 350 }) + t.words(432, 254, 46, ['Done'], { on: 4, off: '5@wrong', wait: 400 }) + t.sure(560, 254, { on: 4, off: '5@wrong', wait: 500 }) + t.stamp(616, 166, 'Wrong', { on: 4, off: '5@wrong', wait: '@still+350' });
    s += t.words(432, 256, 34, ['Which date', 'is wrong?'], { on: 5, off: 6, wait: '@wrong+250' }) + t.stamp(566, 164, 'Never asked', { on: 5, off: 6, wait: '@ask' }, 5);
    s += t.name(84, 104, ['Prompt'], ['The text that tells', 'an AI model what to do'], { on: 6, wait: '@prompt' }, '@text');
    s += t.promise(92, 406, [['Which gaps it leaves', '@gaps'], ['Four parts that close them', '@four'], ['How to test it', '@test']], 7);
    var off = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: 640 + (P.x - 640) * 1.12, y: P.y + 252 * (P.s || 1), z: -180, s: (P.s || 1) }; };
    // the rest of each stage: 0 = whole, 1 = the block is out and all blocks above dropped one place, 2 = "Payments" lies in two pieces
    var FAR = 1050, OUT = { x: FAR - HW - 3, y: Y(3) }, GONE = { x: 0, y: Y(4), o: 0 }, PL = [0, { x: -HW / 2, y: Y(3) }, { x: -214, y: FLOOR - 46, z: 128, rz: -17, ry: 8 }], PR = [0, { x: HW / 2, y: Y(3) }, { x: 92, y: FLOOR - 30, z: 190, rz: 13, ry: -6 }];
    var TOP = [{ x: 0, y: Y(0) }, { x: 0, y: Y(1) }, { x: 16, y: Y(2) + 3, rz: 4.5, ry: 5 }], DATE = [{ x: 0, y: Y(1) }, { x: 0, y: Y(2) }, { x: -6, y: Y(3) - 2, rz: -1.4, ry: -4 }], ARM = { x: FAR, y: Y(3) };
    // a thing goes away at once at `at` ms. Its own animation starts only then, so the thing keeps its depth until that moment
    function hide(id, mv, at) { k.el(id).animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: 1, delay: mv ? at * k.RATE : 0, fill: 'forwards' }); }
    function rest(P, n) {
      t.move('o1w', false, [[0, P]]); t.move('o1f', false, [[0, foot(P)]]); t.move('o1b4', false, [[0, n < 2 ? { x: 0, y: Y(4) } : GONE]]); t.move('o1b5', false, [[0, { x: 0, y: Y(4), z: n < 2 ? -1 : 0 }]]); t.move('o1a1', false, [[0, { x: 13, y: 0, z: 6 }]]); t.move('o1a2', false, [[0, { x: 176, y: 0, z: -28 }]]);
      t.move('o1a', false, [[0, GONE]]); t.move('o1b3', false, [[0, n ? GONE : { x: 0, y: Y(3) }]]); t.move('o1b0', false, [[0, TOP[n]]]); t.move('o1b1', false, [[0, DATE[n]]]);
      t.move('o1pw', false, [[0, n < 2 ? { x: 0, y: Y(2 + n) } : GONE]]); t.move('o1hl', false, [n < 2 ? off : [0, PL[2]]]); t.move('o1hr', false, [n < 2 ? off : [0, PR[2]]]);
    }
    var walk = function (mv, P, Q, d, ms) { t.move('o1w', mv, [[0, P], [d, P, t.IO], [d + ms, Q]]); t.move('o1f', mv, [[0, foot(P)], [d, foot(P), t.IO], [d + ms, foot(Q)]]); };
    // a fall with weight: down, a small hop, and still
    var fall = function (p, q, a) { return [[0, p], [a, p, t.IN], [a + 330, q, t.OUT], [a + 420, Object.assign({}, q, { y: q.y - 7, rz: (q.rz || 0) + .8 }), t.IN], [a + 520, q]]; };
    var hop = function (id, mv, q, a, z) { t.move(id, mv, [[0, q], [a, q, t.IO], [a + 300, Object.assign({}, q, { z: (q.z || 0) + (z || 60) }), t.IO], [a + 1000, q]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) {
        rest(A, 0); t.move('o1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('o1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); hop('o1b1', mv, DATE[0], L(1, '@last', 0), 90);
        if (mv) { t.sway('o1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['o1p', 'o1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, 0); t.dots('o1d', mv, L(2, '@ask', 0) * k.RATE, 3600); hop('o1b1', mv, DATE[0], L(2, '@date', 0), 60); },
      3: function (mv) {
        rest(N, 1); walk(mv, A, N, 0, 800); var g = L(3, '@code', -100), p = Math.max(g + 700, L(3, '@takes', 0)), hold = { x: HW + 3, y: Y(3) }, d = p + 520;
        t.move('o1a', mv, [[0, ARM], [g, ARM, t.OUT], [g + 700, hold], [p, hold, t.IN], [p + 1000, ARM], [p + 1010, ARM], [p + 1011, { x: -176, y: Y(-1) }]]); hide('o1a', mv, p + 1000); hide('o1b3', mv, p + 1000);      // hidden, and then back on the page, because the check wants no text outside
        t.move('o1b3', mv, [[0, { x: 0, y: Y(3) }], [p, { x: 0, y: Y(3) }, t.IN], [p + 1000, OUT], [p + 1010, OUT], [p + 1011, { x: 0, y: Y(0) }]]);
        t.move('o1pw', mv, fall({ x: 0, y: Y(2) }, { x: 0, y: Y(3) }, d)); t.move('o1b1', mv, fall(DATE[0], DATE[1], d + 40)); t.move('o1b0', mv, fall(TOP[0], TOP[1], d + 80));
      },
      4: function (mv) {
        rest(B, 2); walk(mv, N, B, 0, 800); var a = L(4, '@payments', 0), way = function (p, q, up) { return [[0, p], [a, p, t.IO], [a + 260, Object.assign({}, p, { x: p.x + (q.x - p.x) * .3, z: up, rz: q.rz * .4 }), t.IN], [a + 700, q, t.OUT], [a + 800, Object.assign({}, q, { y: q.y - 9 }), t.IN], [a + 900, q]]; };
        if (mv) { hop('o1b1', mv, DATE[1], L(4, '@date', 0), 60); var q0 = { x: 0, y: Y(3) }, b4 = { x: 0, y: Y(4) }; t.move('o1b4', false, [[0, b4]]); t.move('o1b5', false, [[0, b4]]); hide('o1b4', true, a + 560); t.move('o1pw', false, [[0, q0]]); hide('o1pw', true, a - 30);
          // the two pieces lie over the whole block, turn to clay, and break apart
          [['o1hl', PL, 80], ['o1hr', PR, 120]].forEach(function (q) { var w = way(q[1][1], q[1][2], q[2]), u = Object.assign({}, w[0][1], { z: 1 }); w[0] = [0, Object.assign({ o: 0 }, u)]; w.splice(1, 1, [a - 300, Object.assign({ o: 0 }, u)], [a - 50, u], [a, u, t.IO]); t.move(q[0], true, w); }); t.move('o1b1', true, [[0, DATE[1]], [L(4, '@date', 0), DATE[1], t.IO], [L(4, '@date', 0) + 300, Object.assign({}, DATE[1], { z: 60 }), t.IO], [a - 200, DATE[1]]].concat(fall(DATE[1], DATE[2], a + 330).slice(1))); t.move('o1b0', true, fall(TOP[1], TOP[2], a + 390)); }
      },
      5: function (mv) { rest(B, 2); hop('o1b1', mv, DATE[2], L(5, '@date', 0), 80); },
      6: function (mv) { rest(C, 2); walk(mv, B, C, 330, 1000); },
      7: function (mv) { rest(C, 2); hop('o1b1', mv, DATE[2], L(7, '@gaps', 0), 60); hop('o1hr', mv, PR[2], L(7, '@test', 0), 50); }
    } };
  };
})();

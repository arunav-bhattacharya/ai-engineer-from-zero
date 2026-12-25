/* Step 1, the opening, in the studio look: each click drops one more piece on the tower of costs. The pieces are blue up to the line of the plan, and turn to clay over it. The bill lands on the top. Then one word breaks into two pieces, the topic gets its name, and the promise comes. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, N = 24, PLAN = 5, H = 18.6, RX = 122, RY = 27, CX = 962, B = 612;
  // the true scale: 24 pieces for 479 dollars, so 20 dollars for one piece
  var Y = function (usd) { return B - usd / 20 * H; }, at = function (i) { return { x: CX, y: B - (i + 1) * H, z: i * .4 }; };
  var DEV = { pose: 'phone', top: '#5E8F88', topD: '#4B7670', hair: '#1F1A19', cut: 'short', skin: '#C99873', skinD: '#B5835F', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var T0 = { x: 560, y: 322, ry: 40, rx: 3, z: -120 }, TK = { x: 560, y: 322, ry: 30, rx: 3 }, BT = t.on(TK, { x: 0, y: 92, z: 14 }), W0 = { x: 560, y: 262, ry: 26, rx: 3 };
  // one token: a round solid piece. Also for the other steps: k.tok3(id, 'blue' | 'clay' | 'mint', RX, RY, height)
  var TC = { clay: ['#E39A86', '#CF6D57', '#A14B3A', '#EDB3A3'], blue: ['#8DB6F4', '#5B91E6', '#3767B8', '#B4CFF8'], mint: ['#A9DEC3', '#7CC29A', '#4F9E73', '#CDEBDB'] };
  k.tok3 = function (id, kind, RX, RY, H) {
    var c = TC[kind], g = id + 'g', e = H - 1.5;
    return '<div class="a" id="' + id + '" style="left:0;top:0"><svg class="a" style="left:' + (-RX - 4) + 'px;top:' + (-RY - 4) + 'px;overflow:visible" width="' + (2 * RX + 8) + '" height="' + (2 * RY + H + 12) + '"><defs><linearGradient id="' + g + '"><stop offset="0" stop-color="' + c[1] + '"/><stop offset=".28" stop-color="' + c[0] + '"/><stop offset=".7" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient><linearGradient id="' + g + 't" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[3] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><g transform="translate(' + (RX + 4) + ' ' + (RY + 4) + ')"><path d="M' + -RX + ',0 V' + e + ' A' + RX + ',' + RY + ' 0 0 0 ' + RX + ',' + e + ' V0 Z" fill="url(#' + g + ')"/><ellipse rx="' + RX + '" ry="' + RY + '" fill="url(#' + g + 't)" stroke="rgba(255,255,255,.62)" stroke-width="1.6"/><ellipse rx="' + RX * .72 + '" ry="' + RY * .68 + '" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="2"/></g></svg></div>';
  };
  var disc = function (id, hot) { return k.tok3(id, hot ? 'clay' : 'blue', RX, RY, H); };
  var arc = function (front) { var r = RX + 26, q = RY + 7; return '<div class="a" style="left:0;top:0;transform:translateZ(' + (front ? 11 : -4) + 'px)"><svg class="a" style="left:0;top:0;overflow:visible" width="1280" height="720"><path d="M' + (CX - r) + ',' + Y(100) + ' A' + r + ',' + q + ' 0 0 ' + (front ? 0 : 1) + ' ' + (CX + r) + ',' + Y(100) + '" fill="none" stroke="' + (front ? '#1F3F7A' : '#A9BCDD') + '" stroke-width="4.5" stroke-linecap="round"/></svg></div>'; };
  var word = function (id, x, y, s, z, c, o) { o = o || {}; return '<div class="a" id="' + id + '" style="left:0;top:0;width:0;height:0"><span class="a t" style="' + (o.a === 'end' ? 'right:0' : 'left:0') + ';top:' + -z * .62 + 'px;font-size:' + z + 'px;font-weight:700;letter-spacing:-.01em;color:' + c + ';white-space:nowrap">' + s + '</span></div>'; };
  S[1] = function () {
    var i, s = t.light(), P = [[200, '@two'], [300, '@three'], [400, '@four']];
    s += t.person('a1p', DEV, { on: 0, off: 7 }, HERE) + t.person('a1q', Object.assign({}, DEV, { mood: 'sad' }), { on: 4, off: 7, wait: '@bill' }, HERE);
    s += t.tag(96, 604, 'Developer', '', { on: 1, off: 7, wait: '@app' });
    // the ticket: a white block with a blue button on it
    var tk = t.card('a1t', '', { kind: 'you', w: 268, h: 312, r: 40, d: 26 }).replace(/<\/div>$/, '<div class="a d3" style="inset:0;transform:translateZ(1px)"><div class="a t" style="left:32px;top:28px;font-size:27px;font-weight:700;color:#1B2438">Ticket</div>' + [196, 160, 184].map(function (w, j) { return '<div class="a" style="left:32px;top:' + (84 + j * 30) + 'px;width:' + w + 'px;height:12px;border-radius:6px;background:#D9E3F3"></div>'; }).join('') + '</div></div>');
    s += t.scene(tk + t.card('a1b', 'Summarize', { kind: 'me', fs: 29, h: 70, w: 208, r: 26, d: 14, pad: 24 }), { on: 0, off: 5 }, 'a1s');
    // the tower
    var tower = t.shade('a1g', 420, 76, .2) + arc(0); for (i = 0; i < N; i++) tower += disc('a1d' + i, 0) + (i >= PLAN ? disc('a1h' + i, 1) : ''); tower += arc(1);
    tower += word('a1l0', 0, 0, 'Plan $100', 29, '#1F3F7A', { a: 'end' }) + P.map(function (q, j) { return word('a1l' + (j + 1), 0, 0, '$' + q[0], 27, '#66728C'); }).join('');
    tower += t.shade('a1u', 200, 34, .22) + t.card('a1k', '$479', { kind: 'hot', icon: 'money', fs: 40, h: 82, w: 214, r: 30, d: 16, pad: 28 });
    s += t.scene(tower, { on: 0 }, 'a1c');
    // one word, two pieces
    s += t.scene(t.card('a1x', 'charge', { kind: 'me', fs: 42, h: 104, w: 206, r: 34, d: 24 }) + t.card('a1y', 'back', { kind: 'me', fs: 42, h: 104, w: 166, r: 34, d: 24 }), { on: 5, off: 7, wait: 0 }, 'a1v');
    s += t.note(560, 372, 'One word, two pieces', { on: 5, off: 7, wait: '@pieces' });
    s += t.words(446, 432, 36, ['You pay for both'], { on: 6, off: 7, wait: '@pay' });
    s += t.name(84, 118, ['Tokens'], ['The units in which a model', 'reads, writes and bills text'], { on: 7, wait: '@tokens' }, '@units');
    s += t.promise(92, 452, [['How text becomes tokens', '@becomes'], ['How to count them', '@count'], ['The cost before the bill', '@cost']], 8);
    var hide = [0, { x: 0, y: 0, o: 0 }], BL = { x: CX, y: Y(479) - 60, z: 60, ry: -14, rx: 4 };
    // n pieces are on the tower, m prices stand next to it
    function tw(n, m, plan) {
      for (var i = 0; i < N; i++) { t.move('a1d' + i, false, [[0, Object.assign(at(i), { o: i < n && i < PLAN ? 1 : 0 })]]); if (i >= PLAN) t.move('a1h' + i, false, [[0, Object.assign(at(i), { o: i < n ? 1 : 0 })]]); }
      P.forEach(function (q, j) { t.move('a1l' + (j + 1), false, [[0, { x: CX + RX + 24, y: Y(q[0]), z: 1, o: j < m ? 1 : 0 }]]); });
      t.move('a1l0', false, [[0, { x: CX - RX - 38, y: Y(100), z: 1, o: plan ? 1 : 0 }]]); t.move('a1g', false, [[0, { x: CX, y: B + 22, z: -10 }]]);
    }
    function bill(on) { t.move('a1k', false, [on ? [0, BL] : hide]); t.move('a1u', false, [on ? [0, { x: CX, y: Y(479) + 2, z: 12 }] : hide]); }
    function tick() { t.move('a1t', false, [[0, TK]]); t.move('a1b', false, [[0, BT]]); }
    function halves(a) { var p = W0; t.move('a1x', false, [[0, t.on(p, { x: -83 - a, y: 0 })]]); t.move('a1y', false, [[0, t.on(p, { x: 103 + a, y: 0 })]]); }
    // one click: a piece leaves the button and lands on the tower; over the plan it turns to clay on its way down
    function fly(i, a) {
      var e = at(i), s0 = { x: BT.x + 122, y: BT.y - 14, z: 60, s: .2, o: 0 }, way = [[0, s0], [a, s0], [a + 90, { x: BT.x + 134, y: BT.y - 56, z: 90, s: .3 }, t.OUT], [a + 400, { x: CX - 110, y: Math.min(e.y - 90, 330), z: 60, s: .82, rz: -12 }, t.IN], [a + 660, e]];
      t.move('a1d' + i, true, way); if (i >= PLAN) t.tint('a1d' + i, 'a1h' + i, way.map(function (q) { var p = Object.assign({}, q[1]); delete p.o; return [q[0], p, q[2]]; }), a + 420, 200);
    }
    function clicks(mv, a, b, gap) { var q = [[0, BT]], p = t.on(TK, { x: 0, y: 92, z: 3 }), x; for (x = a; x < b; x += gap) q.push([x, BT, t.IO], [x + 130, p, t.IO], [x + 300, BT]); t.move('a1b', mv, q); }
    return { s: s, bare: 1, go: {
      0: function () { tw(0, 0, 0); bill(0); halves(0); t.move('a1t', false, [[0, T0]]); t.move('a1b', false, [[0, t.on(T0, { x: 0, y: 92, z: 14 })]]); },
      1: function (mv) {
        tw(1, 0, 0); bill(0); halves(0); var a = L(1, '@click', 0), c = t.on(T0, { x: 0, y: 92, z: 14 }), p = t.on(TK, { x: 0, y: 92, z: 3 });
        t.move('a1t', mv, [[0, T0, t.OUT], [1500, TK]]); t.move('a1b', mv, [[0, c, t.OUT], [1500, BT], [a, BT, t.IO], [a + 150, p, t.IO], [a + 340, BT]]); if (mv) fly(0, a + 200);
        if (mv) { [['a1c', 1], ['a1s', 1], ['a1v', 1]].forEach(function (q) { t.sway(q[0], 40000, [[0, {}, 'ease-in-out'], [.5, { ry: -2.4, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); }); ['a1p', 'a1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { tw(3, 0, 1); bill(0); halves(0); tick(); var a = L(2, '@costs', 0), c = L(2, '@words', 0), b = L(2, '@plan', 0), p = { x: CX - RX - 38, y: Y(100), z: 1 }; if (mv) { fly(1, a); fly(2, c); clicks(mv, Math.max(0, a - 160), c + 200, c - a); t.move('a1l0', mv, [[0, Object.assign({}, p, { x: p.x - 40, o: 0 })], [b, Object.assign({}, p, { x: p.x - 40, o: 0 }), t.OUT], [b + 500, p]]); } },
      3: function (mv) {
        tw(20, 3, 1); bill(0); halves(0); tick(); if (!mv) return;
        // the tower reaches 200, 300 and 400 dollars when the voice says these numbers
        var K = [[2, 0], [10, L(3, '@two', 100)], [15, L(3, '@three', 100)], [20, L(3, '@four', 100)]], j, q, r;
        for (var i = 3; i < 20; i++) { for (j = 1; j < 3 && i + 1 > K[j][0]; j++); q = K[j - 1]; r = K[j]; fly(i, Math.max(0, q[1] + (r[1] - q[1]) * (i + 1 - q[0]) / (r[0] - q[0]) - 660)); }
        clicks(mv, 60, K[3][1] - 500, 420);
        P.forEach(function (p, j) { var w = K[j + 1][1], e = { x: CX + RX + 24, y: Y(p[0]), z: 1 }; t.move('a1l' + (j + 1), mv, [[0, Object.assign({}, e, { x: e.x + 24, o: 0 })], [w, Object.assign({}, e, { x: e.x + 24, o: 0 }), t.OUT], [w + 400, e]]); });
      },
      4: function (mv) {
        tw(N, 3, 1); bill(1); halves(0); tick(); if (!mv) return;
        for (var i = 20; i < N; i++) fly(i, 60 + (i - 20) * 200); clicks(mv, 40, 700, 340);
        var a = L(4, '@bill', 350), u = Object.assign({}, BL, { y: BL.y - 150, z: 260, rz: -8, o: 0 });
        t.move('a1k', mv, [[0, u], [a, u, t.IN], [a + 130, Object.assign({}, BL, { y: BL.y - 110, z: 200, rz: -6 }), t.IN], [a + 520, BL, t.OUT], [a + 640, Object.assign({}, BL, { y: BL.y - 12 }), t.IN], [a + 760, BL]]);
        t.move('a1u', mv, [[0, { x: CX, y: Y(479) + 2, z: 12, o: 0 }], [a + 300, { x: CX, y: Y(479) + 2, z: 12, o: 0 }], [a + 520, { x: CX, y: Y(479) + 2, z: 12 }]]);
      },
      5: function (mv) {
        tw(N, 3, 1); bill(1); tick(); halves(26); if (!mv) return; var a = L(5, '@cuts', 0), c = { x: W0.x, y: W0.y + 40, z: -200 };
        [['a1x', -83, -1], ['a1y', 103, 1]].forEach(function (q) { var p = t.on(W0, { x: q[1], y: 0 }), z = t.on(Object.assign({}, W0, { z: -260 }), { x: q[1], y: 0 }), e = t.on(W0, { x: q[1] + q[2] * 26, y: 0 }); t.move(q[0], mv, [[0, Object.assign({ o: 0 }, z)], [250, Object.assign({ o: 0 }, z), t.OUT], [900, p], [Math.max(a, 1000), p, t.OUT], [Math.max(a, 1000) + 260, Object.assign({}, e, { rz: q[2] * 7, y: e.y - 16 }), t.IO], [Math.max(a, 1000) + 620, e]]); });
      },
      6: function () { tw(N, 3, 1); bill(1); tick(); halves(26); }, 7: function () { tw(N, 3, 1); bill(1); tick(); halves(26); },
      8: function (mv) { tw(N, 3, 1); bill(1); tick(); halves(26); var a = L(8, '@bill', -200); t.move('a1k', mv, [[0, BL], [a, BL, t.IO], [a + 300, Object.assign({}, BL, { y: BL.y - 26, z: 110, rz: -4 }), t.IO], [a + 800, BL]]); }
    } };
  };
})();

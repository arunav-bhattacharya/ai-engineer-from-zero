/* Step 1, the opening, in the studio look: good answers come out of a white block, the AI model. Then a real question gets a wrong answer: the card turns to clay and falls. Three blue parts lock around the block, and the right answer comes out. Then the name of the job and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, NAVY = '#1F3F7A';
  var A0 = { x: 1010, y: 318, z: -170, ry: -60, rx: 3 }, A = { x: 962, y: 318, ry: -34, rx: 3 }, SEAT = { x: 560, y: 296, z: 20, ry: 10, rx: 2 }, FLOOR = { x: 584, y: 596, z: 60, rx: 42, rz: -8, s: .94 };
  var CUSTOMER = { pose: 'phone', top: '#7C6BA8', topD: '#67588F', hair: '#8C6A45', cut: 'short', skin: '#EBC3A2', skinD: '#D9A985', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // the three parts: a slab over the block and two slabs below it. y: the place on the block, from: where the slab comes from
  var PARTS = [['Your rules', '@rules', -178, [1190, 40, 420, 10]], ['Tests', '@tests', 152, [1230, 420, 420, -10]], ['Cost limit', '@cost', 226, [760, 690, 420, 8]]];
  // a small net on the front of the block
  var net = function () { var C = [[40, [60, 100]], [104, [36, 80, 124]], [168, [60, 100]]], s = '', i; for (i = 0; i < 2; i++) C[i][1].forEach(function (a) { C[i + 1][1].forEach(function (b) { s += '<path d="M' + C[i][0] + ' ' + a + 'L' + C[i + 1][0] + ' ' + b + '" stroke="#A9C3EE" stroke-width="3"/>'; }); }); C.forEach(function (c) { c[1].forEach(function (y) { s += '<circle cx="' + c[0] + '" cy="' + y + '" r="12" fill="#5B91E6"/>'; }); }); return '<svg class="a" style="left:56px;top:62px" width="208" height="160" viewBox="0 0 208 160" fill="none">' + s + '</svg>'; };
  var OKAY = '<circle cx="12" cy="12" r="11" fill="#4680DB" stroke="none"/><path d="M7.200 12.400l3.400 3.400L17 9" stroke="#fff" stroke-width="2.600"/>';
  // the same block for the other steps. k.prod3(id, w, h): the block "AI model"; k.slab3(id, name, w): one part of the product; k.lock3(v, id, P, y, at, side): the way of a part to its place on the block
  k.prod3 = function (id, w, h) { var z = Math.min((h - 44) / 160, (w - 40) / 208); return t.solid(id, '', w, h, 'white', { d: 48, r: 22 }).replace(/<\/div>$/, '<div class="a" style="inset:0;border-radius:22px;box-shadow:inset 0 0 0 1.4px rgba(120,146,192,.55)"></div><div class="a t" style="left:0;width:100%;text-align:center;top:9px;font-size:22px;font-weight:700;color:#1B2438">AI model</div><div class="a" style="left:' + (w / 2 - 104 * z) + 'px;top:' + (38 - 14 * z) + 'px;transform:scale(' + z.toFixed(3) + ');transform-origin:0 0">' + net().replace('left:56px;top:62px', 'left:0;top:0') + '</div></div>'); };
  k.slab3 = function (id, name, w) { return t.solid(id, name, w, 34, 'blue', { d: 48, fs: 21, r: 12 }); };
  k.lock3 = function (P, y, a) { var e = t.on(P, { x: 0, y: y }), up = y < 0 ? -1 : 1, f = Object.assign({}, e, { x: e.x + 90, y: e.y + up * 90, z: 200, rz: 8 * up, o: 0 }), n = t.on(P, { x: 0, y: y + up * 16, z: 30 }); return [[0, f], [a, f, t.OUT], [a + 480, n, t.IO], [a + 760, e]]; };
  S[1] = function () {
    var s = t.light(), card = { fs: 28, h: 74, r: 27, d: 14, pad: 26 };
    s += t.person('b1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('b1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: '5@rules', wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 2, off: 6, wait: '@customer' });
    var core = t.card('b1m', '', { kind: 'you', w: 320, h: 246, r: 44, d: 116 }).replace(/<\/div>$/, '<div class="a d3" style="inset:0;transform:translateZ(1px)"><div class="a t" style="left:0;width:100%;text-align:center;top:26px;font-size:31px;font-weight:700;color:#1B2438">AI model</div>' + net() + '<div class="a" id="b1r" style="inset:-3px;border-radius:47px;border:5px solid #4680DB;opacity:0"></div></div></div>');
    s += t.scene(t.caustic('b1f', 560, 92) + core + PARTS.map(function (q, i) { return t.card('b1s' + i, q[0], { kind: 'me', fs: 29, w: 344, h: 66, r: 24, d: 116 }).replace('class="a row" style="inset:0;padding:0 28px', 'class="a row" style="inset:0;justify-content:center;padding:0'); }).join('')
      + t.shade('b1g', 420, 54, .18) + t.card('b1d0', 'Due on March 5', Object.assign({ kind: 'you', w: 300 }, card)) + t.card('b1d1', 'Autopay is on', Object.assign({ kind: 'you', w: 300 }, card))
      + t.card('b1h', 'We try again in 3 days', Object.assign({ kind: 'me' }, card)) + t.card('b1k', 'We try again in 3 days', Object.assign({ kind: 'hot' }, card)) + t.shade('b1j', 400, 50, .16) + t.card('b1o', 'Up to 5 business days', Object.assign({}, card, { kind: 'you', icon: OKAY })), { on: 0 }, 'b1c');
    s += t.sure(716, 146, { on: 1, off: 2, wait: '@looks' }) + t.sure(716, 248, { on: 1, off: 2, wait: '@great' });
    s += t.says(326, 58, ['I paid two times. When do', 'I get my money back?'], { on: 2, off: 5, wait: '@writes' }, { size: 30, tail: 40 });
    s += t.stamp(610, 322, 'Wrong', { on: 3, off: 5, wait: '@wrong' });
    s += t.note(958, 592, 'It does not know your rules', { on: 4, off: 5, wait: '@know' });
    s += t.name(84, 86, ['The AI', 'engineer'], ['Builds a product on a model', 'that someone else trained'], { on: 6, wait: '@ai' }, '@build');
    s += t.promise(92, 494, [['This job and two others', '@compare', 7], ['One week of the work', '@follow', 7]], 7) + t.promise(92, 588, [['What you know already', '@how']], 8);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 - 10, y: 302 + 312 * 1.2, z: -300, s: 1.2 }; }, lock = function (i) { return t.on(A, { x: 0, y: PARTS[i][2], z: 0 }); }, far = function (i) { var q = PARTS[i][3]; return { x: q[0], y: q[1], z: q[2], ry: -10, rz: q[3], o: 0 }; };
    var IN = t.on(A, { x: 0, y: 40, z: -60 }), OUT = t.on(A, { x: 0, y: 40, z: 150 }), D = [{ x: 540, y: 172, z: 20, ry: 10, rx: 2 }, { x: 540, y: 274, z: 20, ry: 10, rx: 2 }], GOOD = { x: 690, y: 570, z: 60, ry: 12, rx: 4, s: .94 };
    function base(P, n) { t.move('b1m', false, [[0, P]]); t.move('b1f', false, [[0, foot(P)]]); PARTS.forEach(function (q, i) { t.move('b1s' + i, false, [[0, i < n ? lock(i) : far(i)]]); }); }
    function cards(o) { [['b1d0', D[0], o.demo], ['b1d1', D[1], o.demo], ['b1h', SEAT, o.blue], ['b1k', o.floor ? FLOOR : SEAT, o.clay], ['b1g', { x: FLOOR.x + 4, y: FLOOR.y + 34 }, o.floor], ['b1o', GOOD, o.good], ['b1j', { x: GOOD.x, y: GOOD.y + 58 }, o.good]].forEach(function (q) { t.move(q[0], false, [q[2] ? [0, q[1]] : hide]); }); }
    // a card comes out of the front of the block and flies to its place
    function come(P, a, ms) { var o0 = Object.assign({}, IN, { s: .5, o: 0 }); return [[0, o0], [a, o0], [a + 120, Object.assign({}, OUT, { s: .7 }), t.OUT], [a + (ms || 900), P]]; }
    return { s: s, bare: 1, go: {
      0: function () { base(A0, 0); cards({}); },
      1: function (mv) {
        base(A, 0); cards({ demo: 1 }); t.move('b1m', mv, [[0, A0, t.OUT], [1600, A]]); t.move('b1f', mv, [[0, Object.assign(foot(A0), { s: .8 }), t.OUT], [1600, foot(A)]]);
        if (!mv) return; t.move('b1d0', true, come(D[0], L(1, '@payment', 0))); t.move('b1d1', true, come(D[1], L(1, '@demo', 0)));
        t.sway('b1c', 38000, [[0, {}, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['b1p', 'b1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) { base(A, 0); cards({}); if (mv) D.forEach(function (P, i) { t.move('b1d' + i, true, [[0, P, t.IN], [420, Object.assign({}, P, { x: P.x + 30, y: P.y - 60, z: -120, o: 0 })]]); }); },
      3: function (mv) {
        base(A, 0); cards({ clay: 1 }); if (!mv) return; var way = come(SEAT, L(3, '@tries', -200), 1100), w = L(3, '@wrong', -120); way.push([w, SEAT, t.IO], [w + 260, Object.assign({}, SEAT, { z: 110, s: 1.04 }), t.IO], [w + 620, SEAT]);
        t.move('b1h', true, way); t.tint('b1h', 'b1k', way.map(function (q) { var p = Object.assign({}, q[1]); delete p.o; return [q[0], p, q[2]]; }), w, 380); t.glow('b1r', mv, L(3, '@app', 0), 1300);
      },
      4: function (mv) { base(A, 0); cards({ clay: 1 }); t.glow('b1r', mv, L(4, '@writes', -200), 1500); },
      5: function (mv) {
        base(A, 3); cards({ clay: 1, floor: 1 }); if (!mv) return; var low = Object.assign({}, FLOOR, { y: FLOOR.y - 20, rx: 32, rz: -11 });
        t.move('b1k', true, [[0, SEAT], [200, SEAT, t.IN], [520, { x: 566, y: 420, z: 120, rx: -12, rz: -15 }, t.IN], [880, FLOOR, t.OUT], [1020, low, t.IN], [1160, FLOOR]]);
        t.move('b1g', true, [[0, { x: FLOOR.x + 4, y: FLOOR.y + 34, s: .6, o: 0 }], [520, { x: FLOOR.x + 4, y: FLOOR.y + 34, s: .6, o: 0 }], [880, { x: FLOOR.x + 4, y: FLOOR.y + 34 }]]);
        PARTS.forEach(function (q, i) { var a = L(5, q[1], -420), f = far(i), e = lock(i), n = t.on(A, { x: 0, y: q[2] + (i ? 34 : -34), z: 60 }); t.move('b1s' + i, true, [[0, f], [a, f, t.OUT], [a + 560, n, t.IO], [a + 860, e]]); });
      },
      6: function (mv) { base(A, 3); cards({}); if (mv) { t.move('b1k', true, [[0, FLOOR, t.IN], [360, Object.assign({}, FLOOR, { y: FLOOR.y + 70, o: 0 })]]); t.move('b1g', true, [[0, { x: FLOOR.x + 4, y: FLOOR.y + 34 }], [240, { x: FLOOR.x + 4, y: FLOOR.y + 34, o: 0 }]]); } t.glow('b1r', mv, L(6, '@product', 0), 1500); },
      7: function (mv) { base(A, 3); cards({ good: 1 }); if (mv) { var a = L(7, '@job', 0), o0 = Object.assign({}, IN, { s: .5, o: 0 }); t.move('b1o', true, [[0, o0], [a, o0], [a + 140, Object.assign({}, OUT, { s: .7 }), t.OUT], [a + 1000, GOOD]]); var g = { x: GOOD.x, y: GOOD.y + 58 }, h0 = Object.assign({ o: 0 }, g); t.move('b1j', true, [[0, h0], [a + 500, h0], [a + 1000, g]]); } },
      8: function () { base(A, 3); cards({ good: 1 }); }
    } };
  };
})();

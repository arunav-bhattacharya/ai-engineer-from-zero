/* Step 1, the opening, in the studio look: three bills stand in one tray, "Total". Two of them are paid, and the first one falls out of the tray and turns to clay.
   Then the dark plate with the one changed line stands there, and an event from GitHub flies in and starts the review agent. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 430, H = 360, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 300, z: -160, ry: -60, rx: 4 }, A = { x: 970, y: 292, ry: -26, rx: 4, s: .95 }, C = { x: 930, y: 300, z: -40, ry: -20, rx: 4 };
  var CUSTOMER = { pose: 'phone', top: '#A2637A', topD: '#844F63', hair: '#2B2322', cut: 'curly', skin: '#A9714E', skinD: '#8E5C3D', pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  // a thick board. kind: tray (white, a title) or code (dark, three lines with the changed one lit)
  function board(kind) {
    var s = '', i, dark = kind === 'code', h = dark ? 250 : H, c = dark ? ['#0B0F18', '#273043'] : ['#8FA9D2', '#BFD0EC'];
    for (i = -40; i <= 0; i += 2) s += a(-W / 2, -h / 2, W, h, 'border-radius:28px;background:' + (i < -37 ? c[0] : c[1]) + ';transform:translateZ(' + i + 'px)');
    s += a(-W / 2, -h / 2, W, h, 'border-radius:28px;transform:translateZ(.6px);background:' + (dark ? 'linear-gradient(160deg,#1B2333,#111723)' : 'linear-gradient(160deg,#FFFFFF,#EAF1FC)') + ';box-shadow:inset 0 0 0 1.8px ' + (dark ? '#3A465E' : '#B9C9E3'));
    if (!dark) return s + a(-W / 2 + 32, -h / 2 + 22, 336, 40, 'font-size:27px;font-weight:700;white-space:nowrap;color:#22304F;transform:translateZ(1px)', '<span class="dg">Total</span>');
    s += a(-W / 2 + 8, -26, W - 16, 48, 'border-radius:10px;transform:translateZ(1px);background:rgba(217,112,90,.42)');
    ['total(bills):', 'for i in range(1, …):', '  s += bills[i].cents'].forEach(function (q, j) { s += a(-W / 2 + 28, -76 + j * 58, 350, 40, 'font:600 25px/1.3 JetBrains Mono,Menlo,monospace;white-space:pre;color:' + (j === 1 ? '#FFFFFF' : '#A9B7D0') + ';transform:translateZ(2px)', '<span class="dg">' + q + '</span>'); });
    return s;
  }
  var B3 = [['City Power', '$84.20'], ['Water', '$38.00'], ['Phone', '$24.40']], row = function (q) { return q[0] + '\u00a0\u00a0' + q[1]; };
  S[1] = function () {
    var s = t.light(), F = { fs: 26, h: 62, w: 366, r: 18, d: 16, pad: 14 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 5, wait: '@late' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 520, 84, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + board('tray') + '</div><div class="a d3" id="c1d" style="left:0;top:0">' + board('code') + '</div>' + B3.map(function (q, i) { return t.card('c1b' + i, row(q), F); }).join('') + t.card('c1x', row(B3[0]), Object.assign({}, F, { kind: 'hot' })) + t.card('c1e', 'New change on GitHub', Object.assign({}, F, { kind: 'me', w: 340 })) + t.card('c1r', 'Review: line 3', Object.assign({}, F, { w: 300 })), { on: 0 }, 'c1c');
    s += t.sheet(394, 60, 290, 130, 'Your app', { on: 1, off: 5, wait: '@app' }, 0) + t.words(425, 122, 34, ['To pay: $62.40'], { on: 1, off: 5, wait: '@total' });
    s += t.note(540, 236, 'Paid', { on: 2, off: 3, wait: '@pays' }) + t.stamp(560, 214, 'Late', { on: 3, off: 5, wait: 0 });
    s += t.sheet(394, 330, 290, 124, 'Two people read it', { on: 3, off: 5, wait: '@two' }, 0) + t.words(425, 388, 30, ['No fault seen'], { on: 3, off: 5, wait: '@nobody' });
    s += t.sheet(410, 478, 290, 124, 'One more reader', { on: 4, off: 5, wait: '@reader' }, 0) + t.words(441, 536, 30, ['Starts by itself'], { on: 4, off: 5, wait: '@itself' });
    s += t.name(84, 96, ['Code review', 'agent'], ['An event starts it,', 'and it reads each change'], { on: 5, wait: '@review' }, '@event', 98);
    s += t.promise(92, 482, [['Its front door', '@door'], ['Safe in a crash', '@safe'], ['How good it is', '@measure']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 640, z: -300 }; }, tiny = function (p) { return Object.assign({}, p, { s: .001 }); };
    var IN = function (i) { return t.on(A, { x: 0, y: -62 + i * 84, z: 20 }); }, FLOOR = { x: 900, y: 556, z: 70, rx: 46, rz: -8, s: .94 }, GO = function (i) { return Object.assign(t.on(A, { x: 420, y: -120 + i * 60, z: 200 }), { s: .001 }); };
    var EV = t.on(C, { x: -10, y: -178, z: 60 }), RV = t.on(C, { x: 30, y: 186, z: 70 });
    // m: 0 = the tray with three bills, 1 = one bill on the floor, 2 = the code plate, 3 = with the event and the review
    function rest(P, m) { t.move('c1w', false, [[0, m < 2 ? P : NO]]); t.move('c1d', false, [[0, m > 1 ? P : NO]]); t.move('c1g', false, [[0, foot(P)]]); B3.forEach(function (q, i) { t.move('c1b' + i, false, [[0, m === 0 ? IN(i) : NO]]); }); t.move('c1x', false, [[0, m === 1 || m === 2 ? FLOOR : NO]]); t.move('c1e', false, [[0, m > 2 ? EV : NO]]); t.move('c1r', false, [[0, m > 3 ? RV : NO]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 9); t.move('c1d', false, [[0, NO]]); t.move('c1e', false, [[0, NO]]); t.move('c1r', false, [[0, NO]]); t.move('c1w', false, [[0, A0]]); },
      1: function (mv) { rest(A, 0); t.move('c1w', mv, [[0, A0, t.OUT], [1300, A]]); if (!mv) return;
        B3.forEach(function (q, i) { var b = L(1, '@three', 0) + i * 260 + 300, U = t.on(A, { x: 0, y: -330, z: 60 }), P = IN(i); t.move('c1b' + i, true, [[0, tiny(U)], [b, tiny(U)], [b + 60, U, t.IN], [b + 560, P, t.OUT], [b + 660, Object.assign({}, P, { y: P.y - 9 }), t.IN], [b + 760, P]]); });
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) {      // two bills are paid and go. The first one falls out of the tray
        rest(A, 1); if (!mv) return; [1, 2].forEach(function (i) { var b = L(2, '@pays', 0) + i * 160; t.move('c1b' + i, true, [[0, IN(i)], [b, IN(i), t.IN], [b + 640, GO(i)]]); });
        var b = L(2, '@first', 100), P = IN(0), way = [[0, P], [b, P, t.OUT], [b + 300, t.on(A, { x: -70, y: -70, z: 150 }), t.IN], [b + 800, FLOOR, t.OUT], [b + 910, Object.assign({}, FLOOR, { y: FLOOR.y - 13 }), t.IN], [b + 1020, FLOOR]];
        t.move('c1b0', true, way); t.tint('c1b0', 'c1x', way, b + 200, 260); },
      3: function (mv) { rest(A, 2); if (!mv) return; var b = L(3, '@change', -200), U = Object.assign({}, A, { y: A.y - 40, ry: -100, s: .001 }); t.move('c1w', true, [[0, A], [b, A, t.IN], [b + 380, tiny(Object.assign({}, A, { ry: 60 }))]]); t.move('c1d', true, [[0, U], [b + 340, U, t.OUT], [b + 1200, A]]); },
      4: function () { rest(A, 2); },
      5: function (mv) { rest(C, 3); if (!mv) return; t.move('c1x', true, [[0, FLOOR, t.IN], [420, tiny(FLOOR)]]); t.move('c1d', true, [[0, A, t.IO], [1000, C]]); var b = L(5, '@event', 0), U = t.on(C, { x: 460, y: -300, z: 120 }); t.move('c1e', true, [[0, tiny(U)], [b, tiny(U)], [b + 80, U, t.OUT], [b + 800, EV]]); },
      6: function (mv) { rest(C, 4); if (!mv) return; var b = L(6, '@door', 0), U = tiny(t.on(C, { x: 30, y: 60, z: 30 })); t.move('c1r', true, [[0, U], [b, U, t.OUT], [b + 800, RV]]); }
    } };
  };
})();

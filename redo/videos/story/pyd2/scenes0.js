/* Step 1, the opening, in the studio look: five bills stand in a tray, "bills". A line of Python comes, the bills change their places, and then all of them slide out of the tray and turn small.
   In the tray stands one word: None. At the end, the tray gets a class with fields. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 420, H = 430, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 320, z: -160, ry: -60, rx: 4 }, A = { x: 966, y: 312, ry: -28, rx: 4, s: .9 }, C = { x: 940, y: 312, z: -20, ry: -22, rx: 4, s: .92 };
  var CUSTOMER = { pose: 'phone', top: '#6C7FA8', topD: '#55658A', hair: '#8C9099', cut: 'short', skin: '#E8BD9B', skinD: '#CF9F7C', glasses: 1, pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  function tray(none) {
    var s = '', i, c = none ? ['#A24B37', '#E0A898'] : ['#8FA9D2', '#BFD0EC'];
    for (i = -44; i <= 0; i += 2) s += a(-W / 2, -H / 2, W, H, 'border-radius:30px;background:' + (i < -41 ? c[0] : c[1]) + ';transform:translateZ(' + i + 'px)');
    s += a(-W / 2, -H / 2, W, H, 'border-radius:30px;transform:translateZ(.6px);background:' + (none ? 'linear-gradient(160deg,#FFFFFF,#FBEFEB)' : 'linear-gradient(160deg,#FFFFFF,#EAF1FC)') + ';box-shadow:inset 0 0 0 1.8px ' + (none ? '#E3B3A5' : '#B9C9E3'));
    s += a(-W / 2 + 32, -H / 2 + 20, 340, 40, 'font-size:27px;font-weight:700;white-space:nowrap;color:#22304F;transform:translateZ(1px)', '<span class="dg">bills</span>');
    return none ? s + a(-W / 2, -44, W, 90, 'text-align:center;white-space:nowrap;font-size:66px;font-weight:750;letter-spacing:-.03em;color:#A24B37;transform:translateZ(2px)', '<span class="dg">None</span>') : s;
  }
  var B5 = [['Power Co', '$84.20', 2], ['Power Co', '$91.10', 1], ['Net Co', '$59.99', 3], ['Card Co', '$1,250.00', 0], ['Net Co', '$59.99', 4]];
  S[1] = function () {
    var s = t.light(), F = { fs: 25, h: 54, w: 350, r: 16, d: 14, pad: 14 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 2 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 5 }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 520, 84, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + tray(0) + '</div><div class="a d3" id="c1n" style="left:0;top:0">' + tray(1) + '</div>' + B5.map(function (q, i) { return t.card('c1b' + i, q[0] + '\u00a0\u00a0' + q[1], Object.assign({}, F, i === 3 ? { kind: 'me' } : {})); }).join('') + ['list', 'dict', 'class Bill'].map(function (q, i) { return t.card('c1t' + i, q, Object.assign({}, F, { h: 74, fs: 30, w: 330 }, i === 2 ? { kind: 'me' } : {})); }).join(''), { on: 0 }, 'c1c');
    s += t.sheet(394, 70, 300, 172, 'Your app', { on: 1, off: 5, wait: '@app' }, 0) + t.words(425, 134, 34, ['You have no', 'open bills.'], { on: 1, off: 5, wait: '@no' });
    s += t.stamp(520, 238, '5 are open', { on: 2, off: 5, wait: '@five' }) + t.log(372, 344, 'bills = bills.sort(…)', { on: 3, off: 5, wait: '@line' }) + t.log(372, 408, 'app.log: 0 errors', { on: 4, off: 5, wait: '@error' });
    s += t.name(84, 96, ['Data in', 'Python'], ['Lists, dicts, and', 'your own classes'], { on: 5, wait: '@data' }, '@lists', 104);
    s += t.promise(92, 482, [['Find the lost list', '@lost'], ['The tools of each day', '@tools'], ['When a class is better', '@class']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 650, z: -300 }; }, tiny = function (p) { return Object.assign({}, p, { s: .001 }); };
    var IN = function (P, i) { return Object.assign(t.on(P, { x: 0, y: -112 + i * 64, z: 18 }), { s: P.s }); }, T3 = function (i) { return Object.assign(t.on(C, { x: 0, y: -80 + i * 98, z: 22 }), { s: C.s }); };
    function rest(P, m) { t.move('c1w', false, [[0, m === 0 || m === 2 ? P : NO]]); t.move('c1n', false, [[0, m === 1 ? P : NO]]); t.move('c1g', false, [[0, foot(P)]]); B5.forEach(function (q, i) { t.move('c1b' + i, false, [[0, m === 0 ? IN(P, i) : NO]]); }); [0, 1, 2].forEach(function (i) { t.move('c1t' + i, false, [[0, m === 2 && P.t ? T3(i) : NO]]); }); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 2); },
      1: function (mv) { rest(A, 2); t.move('c1w', mv, [[0, A0, t.OUT], [1500, A]]); if (!mv) return;
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 0); if (!mv) return; B5.forEach(function (q, i) { var b = L(2, '@five', 0) + i * 170, P = IN(A, i), U = Object.assign({}, P, { y: P.y - 150, z: P.z + 120, s: .001 }); t.move('c1b' + i, true, [[0, U], [b, U, t.IN], [b + 460, P, t.OUT], [b + 550, Object.assign({}, P, { y: P.y - 8 }), t.IN], [b + 640, P]]); }); },
      3: function (mv) {      // the bills change their places, then they slide down and out, and the tray says None
        rest(A, 1); if (!mv) return; var o = L(3, '@order', -200), g = L(3, '@gone', -500);
        B5.forEach(function (q, i) { var P = IN(A, i), Q = IN(A, q[2]), OUT = Object.assign({}, IN(A, 4), { y: 700, z: 160, rx: 50, s: .001 }), up = Object.assign({}, Q, { z: Q.z + 50 + 14 * i, y: (P.y + Q.y) / 2 }), b = g + (4 - q[2]) * 70; t.move('c1b' + i, true, [[0, P], [o, P, t.IO], [o + 420, up, t.IO], [o + 900, Q], [b, Q, t.IN], [b + 620, OUT]]); });
        t.move('c1w', true, [[0, A], [g + 700, A], [g + 712, tiny(A)]]); t.move('c1n', true, [[0, tiny(A)], [g + 700, tiny(A)], [g + 712, A], [g + 860, Object.assign({}, A, { y: A.y + 8 })], [g + 1040, A]]); },
      4: function () { rest(A, 1); },
      5: function (mv) { rest(Object.assign({}, C, { t: 1 }), 2); if (!mv) return; t.move('c1n', true, [[0, A, t.IN], [360, tiny(Object.assign({}, A, { ry: 60 }))]]); t.move('c1w', true, [[0, tiny(Object.assign({}, C, { ry: -100 }))], [340, tiny(Object.assign({}, C, { ry: -100 })), t.OUT], [1200, C]]);
        ['@lists', '@dicts', '@classes'].forEach(function (w, i) { var b = L(5, w, 100), Q = T3(i), U = Object.assign({}, Q, { x: Q.x + 380, z: 160, s: .001 }); t.move('c1t' + i, true, [[0, U], [b, U, t.OUT], [b + 700, Q]]); }); },
      6: function () { rest(Object.assign({}, C, { t: 1 }), 2); }
    } };
  };
})();

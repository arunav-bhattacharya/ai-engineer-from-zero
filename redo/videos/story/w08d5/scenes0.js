/* Step 1, the opening, in the studio look: one small question goes into the AI model, and helper after helper comes out of it, until fifty blocks fill the floor. The number turns to clay when it costs money. Then all helpers but one go away: one call was enough. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, N = 50, NONE = { x: 0, y: 0, o: 0 };
  var CUS = { pose: 'phone', top: '#7C6FA8', topD: '#64588C', hair: '#6B4A32', cut: 'bob', skin: '#E3B794', skinD: '#CF9F7B', pants: '#39405A', pantsD: '#2C3247' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var M = { x: 866, y: 176, ry: -26, rx: -6 }, M0 = { x: 866, y: 196, z: -160, ry: -58, rx: -6 }, CNT = [1, 2, 3, 10, 20, 30, 40, 50];
  // ten blocks in a row, five rows, the first row stands in front. The first helper is in the middle of the front row, the others come around it
  var ORDER = [], at = function (i) { var q = ORDER[i]; return { x: 604 + q[0] * 62 + q[1] * 5, y: 580 - q[1] * 45, z: -q[1] * 40, rx: -20, ry: -12 }; }, i;
  for (i = 0; i < N; i++) ORDER.push([i % 10, Math.floor(i / 10)]); ORDER.sort(function (a, b) { var f = function (q) { return Math.abs(q[0] - 4.2) + q[1] * 1.9; }; return f(a) - f(b); });
  // one helper = one call to a model. Also for step 12
  k.help3 = function (id, kind) { return t.solid(id, '', 46, 38, kind || 'sky', { d: 30, r: 10 }); };
  var num = function (id, n, c) { return '<div class="a" id="' + id + '" style="left:0;top:0;width:0;height:0"><span class="a t" style="right:0;top:-58px;font-size:104px;font-weight:800;letter-spacing:-.05em;color:' + c + ';white-space:nowrap">' + n + '</span></div>'; };
  S[1] = function () {
    var s = t.light();
    s += t.person('o1p', CUS, { on: 0, off: 6 }, HERE) + t.person('o1q', Object.assign({}, CUS, { mood: 'sad' }), { on: 3, off: 5, wait: '@waits' }, HERE) + t.tag(96, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.says(332, 96, ['When is my water', 'bill due?'], { on: 1, off: 6, wait: '@when' }) + t.sheet(332, 252, 232, 106, 'Your app', { on: 5, off: 6, wait: '@enough' }) + t.words(364, 306, 32, ['On May 15.'], { on: 5, off: 6, wait: '@enough' });
    var b = t.shade('o1g', 720, 210, .13) + ORDER.map(function (q, i) { return i; }).sort(function (a, b) { return ORDER[b][1] - ORDER[a][1]; }).map(function (i) { return k.help3('o1h' + i); }).join('') + t.shade('o1u', 300, 40, .12) + t.solid('o1m', 'AI model', 250, 118, 'blue', { d: 92, r: 26, fs: 34 });
    CNT.forEach(function (n, j) { b += num('o1n' + j, n, '#1F3F7A'); }); b += num('o1x', 50, '#C15E4A');
    s += t.scene(b, { on: 0 }, 'o1c');
    s += t.words(1108, 232, 27, ['helper'], { on: 2, off: '2@more', wait: '@helper' }, '#4A5876') + t.words(1096, 232, 27, ['helpers'], { on: 2, off: '5@one', wait: '@more' }, '#4A5876') + t.words(1108, 232, 27, ['helper'], { on: 5, wait: L(5, '@one', 0) + 1100 }, '#4A5876');
    s += t.name(84, 92, ['Agent', 'patterns'], ['The way you connect', 'calls to a model'], { on: 6, wait: 0 }, '@five', 112) + t.promise(92, 470, [['Five patterns', '@five'], ['What each one costs', '@price'], ['The smallest that works', '@smallest']], 6);
    var NP = { x: 1196, y: 176, z: 0 };
    // n helpers stand on the floor; j: the number that shows, -1 = none, 'x' = 50 in clay
    function rest(n, j) {
      for (var i = 0; i < N; i++) t.move('o1h' + i, false, [[0, i < n ? at(i) : NONE]]); t.move('o1m', false, [[0, M]]); t.move('o1g', false, [[0, n > 3 ? { x: 890, y: 540, z: -260 } : NONE]]); t.move('o1u', false, [[0, { x: 876, y: 290, z: -90 }]]);
      CNT.forEach(function (q, m) { t.move('o1n' + m, false, [[0, m === j ? NP : NONE]]); }); t.move('o1x', false, [[0, j === 'x' ? NP : NONE]]);
    }
    // a helper comes out of the model and lands on the floor
    function out(i, a) { var e = at(i), f = { x: M.x, y: M.y + 40, z: -30, s: .3, rx: -20, ry: -12, o: 0 }; t.move('o1h' + i, true, [[0, f], [a, f, t.OUT], [a + 260, { x: M.x + (e.x - M.x) * .4, y: M.y + 96, z: 90, s: .9, rx: -20, ry: -12 }, t.IN], [a + 620, e]]); }
    function show(j, a, b) { var h = Object.assign({}, NP, { o: 0 }), q = [[0, h], [a, h, 'linear'], [a + 1, NP, 'linear']]; if (b) q.push([b, NP, 'linear'], [b + 1, h], [b + 2, h]); else q.push([a + 2, NP]); t.move('o1n' + j, true, q); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0, -1); t.move('o1m', false, [[0, M0]]); },
      1: function (mv) {
        rest(0, -1); t.move('o1m', mv, [[0, M0, t.OUT], [1500, M]]); if (!mv) return;
        t.sway('o1c', 42000, [[0, {}, 'ease-in-out'], [.5, { ry: -2, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['o1p', 'o1q'].forEach(function (id) { t.sway(id, 42000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) { rest(3, 2); if (!mv) return; var a = [L(2, '@helper', 100), L(2, '@more', 100), L(2, '@more#2', 100)]; a.forEach(function (w, i) { out(i, w); show(i, w + 500, i < 2 ? a[i + 1] + 500 : 0); }); },
      3: function (mv) {
        rest(N, 'x'); if (!mv) return; var a = 60, w = Math.max(a + 2600, L(3, '@date', 0)), g = (w - a - 620) / (N - 4), n; for (n = 3; n < N; n++) out(n, a + (n - 3) * g);
        var T = [60, 0, 0, 7, 17, 27, 37, 46].map(function (m, j) { return j < 3 ? 0 : a + m * g + 560; }), p = Math.max(T[7] + 300, L(3, '@pay', 0)); show(2, 0, T[3]); for (n = 3; n < 8; n++) show(n, T[n], n < 7 ? T[n + 1] : p); t.move('o1n7', true, [[0, Object.assign({}, NP, { o: 0 })], [T[7], Object.assign({}, NP, { o: 0 }), 'linear'], [T[7] + 1, NP, 'linear'], [p, NP, 'linear'], [p + 200, Object.assign({}, NP, { o: 0 })]]);
        t.move('o1x', true, [[0, Object.assign({}, NP, { o: 0 })], [p, Object.assign({}, NP, { o: 0 }), t.OUT], [p + 220, Object.assign({}, NP, { y: NP.y - 10, s: 1.12 }), t.IO], [p + 620, NP]]); t.move('o1g', true, [[0, { x: 890, y: 540, z: -260, o: 0 }], [900, { x: 890, y: 540, z: -260 }]]);
      },
      4: function () { rest(N, 'x'); },
      // all helpers but one go back into the model
      5: function (mv) { rest(1, 0); if (!mv) return; var a = Math.max(20, L(5, '@one', 200)), n; for (n = 1; n < N; n++) { var e = at(n), d = a + (N - n) * 16; t.move('o1h' + n, true, [[0, e], [d, e, t.IN], [d + 420, { x: M.x, y: M.y + 60, z: -30, s: .001, rx: -20, ry: -12 }], [d + 430, { x: M.x, y: M.y + 60, z: -30, s: .001 }]]); } show(0, a + 1100); t.move('o1x', true, [[0, NP], [a + 900, NP, 'linear'], [a + 1080, Object.assign({}, NP, { o: 0 })]]); t.move('o1g', true, [[0, { x: 890, y: 540, z: -260 }], [a + 900, { x: 890, y: 540, z: -260, o: 0 }]]); },
      6: function () { rest(1, 0); }
    } };
  };
})();

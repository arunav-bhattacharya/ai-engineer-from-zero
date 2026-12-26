/* Step 1, the opening, in the studio look: the app goes into a clear package, and the secret key slips in too. Copies slide out, each one with the key, and the key turns to clay. A stranger takes one. At the end the package has no key, and the key stands outside. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, NONE = { x: 0, y: 0, o: 0 };
  var G0 = { x: 930, y: 336, z: -140, ry: -58, rx: 4 }, G = { x: 930, y: 336, ry: -30, rx: 4 }, HERE = { x: 186, y: 1000, z: 9.4 }, C = [{ x: 664, y: 330, z: 0, ry: -30, rx: 4, s: .67 }, { x: 878, y: 330, z: 0, ry: -30, rx: 4, s: .67 }, { x: 1092, y: 330, z: 0, ry: -30, rx: 4, s: .67 }], IN = { a: { x: 0, y: -62, z: 8 }, k: { x: 0, y: 72, z: 8 } };
  S[1] = function () {
    var s = t.light(), ZO = Object.assign({}, k.CAST.Zoe, { pose: 'phone' }), b = '', i;
    s += t.person('q1p', ZO, { on: 0, off: 5 }, HERE) + t.person('q1q', Object.assign({}, ZO, { mood: 'sad' }), { on: 4, off: 5, wait: '@stranger' }, HERE) + t.tag(96, 604, 'Zoe', 'developer', { on: 1, off: 5, wait: '@zoe' });
    s += t.from(340, 84, 'Kate', ['Can I try your app?'], { on: 1, off: 4, wait: '@can' });
    b = t.shade('q1u', 520, 80, .16); for (i = 2; i >= 0; i--) b += t.solid('q1a' + i, 'The app', 232, 104, 'blue', { d: 60, fs: 34, r: 20 }) + t.card('q1k' + i, 'Secret key', { kind: 'me', icon: 'key', fs: 30, h: 78, w: 252, r: 26, d: 16, pad: 24 }) + t.card('q1x' + i, 'Secret key', { kind: 'hot', icon: 'key', fs: 30, h: 78, w: 252, r: 26, d: 16, pad: 24 }) + t.glass('q1g' + i, 340, 330, '', { d: 136, r: 34, e: 9 });
    s += t.scene(b, { on: 0 }, 'q1c');
    s += t.note(930, 590, 'One package for a server', { on: 2, off: '3@paid', wait: '@package' }) + t.note(930, 590, 'It uses a paid AI model', { on: 3, off: 4, wait: L(3, '@paid', 0) + 260 }) + t.note(700, 600, 'Each copy has the key', { on: 4, off: 5, wait: '@copy' }) + t.stamp(350, 200, 'Zoe pays', { on: 4, off: 5, wait: '@pays' });
    s += t.name(84, 118, ['Deploy'], ['Put an app on a server', 'for other people'], { on: 5, wait: '@name' }, '@deploy', 124) + t.promise(92, 420, [['Pack an app', '@pack'], ['Keep the keys out', '@keys'], ['Test the public link', '@test']], 6);
    var app = function (P) { return t.on(P, IN.a); }, key = function (P) { return t.on(P, IN.k); }, KO = { x: 1010, y: 566, z: 120, rz: -6, s: .8 }, OUT = { x: 1036, y: 548, z: 160, rz: 8, s: .8 };
    // n: how many packages; a, ky: the app and the key are inside; hot: the key is clay
    function rest(n, a, ky, hot) {
      for (var i = 0; i < 3; i++) { var P = n === 1 ? G : C[i], on = i < n; t.move('q1g' + i, false, [[0, on ? P : NONE]]); t.move('q1a' + i, false, [[0, on && a ? app(P) : NONE]]); t.move('q1k' + i, false, [[0, on && ky && !hot ? key(P) : NONE]]); t.move('q1x' + i, false, [[0, on && ky && hot ? (i === 2 ? OUT : key(P)) : NONE]]); }
      t.move('q1u', false, [[0, { x: 900, y: 540, z: -200 }]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(1, 0, 0); t.move('q1g0', false, [[0, G0]]); },
      1: function (mv) { rest(1, 0, 0); t.move('q1g0', mv, [[0, G0, t.OUT], [1600, G]]); if (!mv) return; t.sway('q1c', 40000, [[0, {}, 'ease-in-out'], [.5, { ry: -2, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['q1p', 'q1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      // the app stands alone at the laptop of Zoe, and then it goes into the package
      2: function (mv) { rest(1, 1, 0); if (mv) { var h = Math.max(20, L(2, '@app', 0)), a = Math.max(h + 1200, L(2, '@packs', 0)), e = app(G), f = { x: 574, y: 392, z: 60, ry: -20, rx: 4 }; t.move('q1a0', true, [[0, Object.assign({}, f, { y: 260, s: .001 })], [h, Object.assign({}, f, { y: 260, s: .001 }), t.OUT], [h + 260, Object.assign({}, f, { y: 300 }), t.IN], [h + 620, f], [a, f, t.IO], [a + 700, Object.assign({}, e, { y: e.y - 240, z: 60 }), t.IN], [a + 1200, e, t.OUT], [a + 1300, Object.assign({}, e, { y: e.y - 7 }), t.IN], [a + 1420, e]]); } },
      3: function (mv) { rest(1, 1, 1); if (mv) { var a = Math.max(20, L(3, '@secret', 0)), e = key(G), f = { x: 560, y: 560, z: 180, rz: -10, s: .9 }; t.move('q1k0', true, [[0, Object.assign({}, f, { s: .001 })], [a, Object.assign({}, f, { s: .001 }), t.OUT], [a + 380, f, t.IO], [a + 1300, Object.assign({}, e, { x: e.x - 60, z: (e.z || 0) + 30 }), t.OUT], [a + 1700, e]]); } },
      4: function (mv) {
        rest(3, 1, 1, 1); if (!mv) return; var a = Math.max(20, L(4, '@copy', -300)), w = Math.max(a + 1600, L(4, '@key', 0)), z = Math.max(w + 700, L(4, '@take', 0));
        [0, 1, 2].forEach(function (i) {
          var way = function (f) { var s0 = f(G), e = f(C[i]); return i ? [[0, Object.assign({}, s0, { s: .001 })], [a + 380, Object.assign({}, f(C[0]), { s: .001 }), 'linear'], [a + 420, f(C[0]), t.IO], [a + 1300, e]] : [[0, s0], [a, s0, t.IO], [a + 420, e]]; };
          t.move('q1g' + i, true, way(function (P) { return P; })); t.move('q1a' + i, true, way(app));
          var q = way(key); q.push([w, key(C[i])]); if (i === 2) q.push([z, key(C[2]), t.OUT], [z + 300, Object.assign({}, key(C[2]), { z: 170 }), t.IO], [z + 1200, OUT]); else q.push([w + 300, key(C[i])]);
          t.move('q1k' + i, true, q.slice(0)); t.tint('q1k' + i, 'q1x' + i, q, w - 200, 260);
        });
      },
      5: function (mv) { rest(1, 1, 0); t.move('q1k0', false, [[0, KO]]); if (!mv) return; var a = 60; [0, 1, 2].forEach(function (i) { ['g', 'a'].forEach(function (q) { var f = q === 'a' ? app : function (P) { return P; }, s0 = f(C[i]); t.move('q1' + q + i, true, i ? [[0, s0], [a, s0, t.IN], [a + 420, Object.assign({}, f(C[0]), { s: .001 })], [a + 430, Object.assign({}, f(C[0]), { s: .001 })]] : [[0, s0], [a + 300, s0, t.IO], [a + 1100, f(G)]]); }); }); var e = KO; t.move('q1k0', true, [[0, Object.assign({}, key(G), { s: .001 })], [a + 1100, Object.assign({}, key(G), { s: .001 }), t.OUT], [a + 1400, key(G), t.IO], [a + 2300, e]]); },
      6: function () { rest(1, 1, 0); t.move('q1k0', false, [[0, KO]]); }
    } };
  };
})();

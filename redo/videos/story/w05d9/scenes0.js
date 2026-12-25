/* Step 1, the opening, in the studio look: a tower of ten slabs on a scale, 84 MB. Three slabs are deleted: they slide out, turn grey, and slide back in. The number stays. Then the corrections put one more slab on top, over the line of the full disk, and the number turns to clay. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, v = k.studio, t = k.d9, L = k.when;
  var X = 880, Y0 = 520, ST = 38, N = 10, DELE = [2, 5, 8], OLD = 0, HERE = { x: 190, y: 1000, z: 9.4 }, G = { rx: 3, ry: -30 };
  var at = function (i, m) { return Object.assign({ x: X, y: Y0 - i * ST, z: 0 }, G, m); }, SC = { x: X, y: 586, z: 6, rx: 3, ry: -30 }, SC0 = Object.assign({}, SC, { ry: -62, z: -120 }), NUM = v.on(SC, { x: 0, y: 0, z: 10 });
  S[1] = function () {
    var GR = Object.assign({}, k.CAST.Grace), s = v.light(), i, h = '';
    s += v.person('c1p', GR, { on: 0, off: 5 }, HERE) + v.person('c1q', Object.assign({}, GR, { mood: 'sad' }), { on: 4, off: 5, wait: '@full' }, HERE) + v.tag(122, 604, 'Grace', '', { on: 1, off: 5, wait: 0 });
    s += v.part('<div class="a" style="left:690px;top:' + 149 + 'px;width:392px;height:0;border-top:4px dashed #B9593F"></div><div class="a t" style="left:1094px;top:131px;font-size:27px;font-weight:700;color:#A14B3A">Disk full</div>', { on: 1, wait: '@full' });
    h += v.shade('c1s', 460, 60, .15) + t.scale('c1b', 350, [['c1n0', '84 MB', 'me'], ['c1n1', '92 MB', 'hot']]);
    for (i = 0; i < N; i++) { h += t.slab('c1a' + i, '1,000 texts', 290, 34, 'sky', { d: 100 }); if (i === OLD || DELE.indexOf(i) >= 0) h += t.slab('c1d' + i, '1,000 texts', 290, 34, '', { gone: 1, d: 100 }); }
    h += t.slab('c1a10', '1,000 new texts', 290, 34, 'blue', { d: 100 }) + t.slab('c1k10', '1,000 new texts', 290, 34, v.KIND.hot, { d: 100 });
    s += v.scene(h, { on: 0 }, 'c1c');
    s += v.log(396, 196, 'DELETE 3000', { on: 2, off: 5, wait: '@says' }) + v.log(396, 268, 'UPDATE 1000', { on: 3, off: 5, wait: '@corrects' }) + v.stamp(398, 348, 'Disk full', { on: 4, off: 5, wait: '@full' }, -4);
    s += v.name(84, 86, ['Vector', 'database'], ['A store that finds a text', 'by its meaning'], { on: 5, wait: '@vector' }, '@store');
    s += v.promise(92, 494, [['Why a delete frees nothing', '@why'], ['How to get the space back', '@space'], ['Which database fits', '@choose']], 7);
    var put = t.put, off = t.off;
    // gone: the deleted slabs are grey; more: the new slab lies on top (1 blue, 2 clay)
    function base(gone, more) {
      put('c1b', SC); put('c1s', { x: X, y: 632, z: -160 }); put('c1n0', more ? off(NUM) : NUM); put('c1n1', more ? NUM : off(NUM));
      for (var j = 0; j < N; j++) { var g = DELE.indexOf(j) >= 0 && gone || j === OLD && more; put('c1a' + j, g ? off(at(j)) : at(j)); if (j === OLD || DELE.indexOf(j) >= 0) put('c1d' + j, g ? at(j) : off(at(j))); }
      put('c1a10', more === 1 ? at(10) : off(at(10))); put('c1k10', more === 2 ? at(10) : off(at(10)));
    }
    return { s: s, bare: 1, go: {
      0: function () { base(0, 0); },
      1: function (mv) {
        base(0, 0); v.move('c1b', mv, [[0, SC0, v.OUT], [900, SC]]); v.move('c1n0', mv, [[0, off(NUM)], [900, off(NUM)], [1100, NUM]]);
        for (var j = 0; j < N; j++) v.move('c1a' + j, mv, v.drop(at(j), 60 + j * 95, 480, 120));
        var a = Math.max(1500, L(1, '@deletes', 0)); DELE.forEach(function (j, n) { var b = a + n * 240, out = at(j, { x: X + 190, z: 150, ry: -16 }); if (!mv) return; v.move('c1a' + j, true, [[0, at(j, { y: at(j).y - 120, o: 0 })], [60 + j * 95, at(j, { y: at(j).y - 120, o: 0 }), v.IN], [500 + j * 95, at(j)], [Math.max(b, 520 + j * 95), at(j), v.IO], [Math.max(b, 520 + j * 95) + 620, out]]); });
        if (mv) { v.sway('c1c', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { v.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // they turn grey and go back to their places: nothing got smaller
        base(1, 0); var a = L(2, '@done', -100), b = L(2, '@free', -300); DELE.forEach(function (j, n) { var out = at(j, { x: X + 190, z: 150, ry: -16 }), way = [[0, out], [a + n * 200, out, v.IO], [a + n * 200 + 900, at(j)]]; if (mv) { v.move('c1a' + j, true, way); v.tint('c1a' + j, 'c1d' + j, way, Math.max(60, a - 200), 400); } });
        t.up(mv, 'c1n0', NUM, b, 50);
      },
      3: function (mv) {      // one grey slab more, and a new one on top
        base(1, 1); var a = L(3, '@corrects', 100), b = L(3, '@more', -100), way = [[0, at(OLD)], [a + 900, at(OLD)]]; if (mv) { v.move('c1a' + OLD, true, way); v.tint('c1a' + OLD, 'c1d' + OLD, way, Math.max(60, a), 400); }
        v.move('c1a10', mv, v.drop(at(10), a + 500, 700, 130)); v.move('c1n0', mv, [[0, NUM], [b, NUM], [b + 200, off(NUM)]]); v.move('c1n1', mv, [[0, off(NUM)], [b, off(NUM, { s: .8 }), v.OUT], [b + 240, Object.assign({}, NUM, { s: 1.12, z: NUM.z + 50 }), v.IO], [b + 600, NUM]]);
      },
      4: function (mv) { base(1, 2); var a = L(4, '@full', -200), way = [[0, at(10)], [a, at(10), v.IO], [a + 260, at(10, { y: at(10).y - 12, z: 60 }), v.IO], [a + 900, at(10)]]; if (mv) { v.move('c1a10', true, way); v.tint('c1a10', 'c1k10', way, Math.max(60, a), 300); } },
      5: function () { base(1, 2); },
      6: function (mv) { base(1, 2); var a = L(6, '@mark', -100); DELE.concat([OLD]).forEach(function (j, n) { t.up(mv, 'c1d' + j, at(j), a + n * 130, 80); }); },
      7: function (mv) { base(1, 2); t.up(mv, 'c1n1', NUM, L(7, '@space'), 60); }
    } };
  };
})();

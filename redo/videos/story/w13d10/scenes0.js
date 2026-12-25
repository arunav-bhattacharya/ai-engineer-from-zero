/* Step 1, the opening, in the studio look: the new version is a machine that hangs over a glass bin and drops payments. Zoe looks for the bad line, and wrong payments (Aug 7) fall one after the other. Then the name, Rollback: a slab, the switch, closes the way, the old version takes the place of the new one. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  var A0 = { x: 940, y: 350, z: -300, ry: -44, rx: 8 }, A = { x: 962, y: 348, ry: -20, rx: 8, s: .92 }, C = { x: 960, y: 350, ry: -24, rx: 8, s: .92 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var IN = [[-86, 150], [86, 152], [-80, 92], [84, 94]], MY = -170, SL = -40;
  S[1] = function () {
    var s = t.light(), html = '', i, Z = k.CAST.Zoe;
    s += t.person('g1p', Object.assign({}, Z, { pose: 'phone' }), { on: 0, off: 3 }, HERE) + t.person('g1q', Object.assign({}, Z, { mood: 'sad', pose: 'phone' }), { on: 2, off: 6, wait: '@wrong' }, HERE) + t.tag(100, 604, 'Zoe', 'developer', { on: 0, off: 6 });
    html += t.glass('g1g', 400, 190, '', { d: 190, r: 26, e: 9 }) + t.solid('g1n', 'New version', 330, 130, 'blue', { d: 190, r: 22, fs: 42 }) + t.solid('g1o', 'Old version', 330, 130, 'mint', { d: 190, r: 22, fs: 42 }) + t.solid('g1s', 'Stop', 420, 40, 'violet', { d: 200, r: 12, fs: 30 });
    for (i = 0; i < 4; i++) html += t.solid('g1x' + i, 'Aug 7', 150, 52, 'clay', { d: 90, r: 12, fs: 31 });
    s += t.scene(t.shade('g1f', 760, 130, .14) + '<div class="a d3" id="g1w" style="left:0;top:0">' + html + '</div>', { on: 0 }, 'g1z');
    s += t.sheet(398, 56, 366, 176, 'Alert', { on: 1, off: 6, wait: '@alert' }) + t.words(428, 122, 32, ['The bill: July 8', 'The app: August 7'], { on: 1, off: 6, wait: '@alert' }) + t.words(400, 296, 36, ['Where is the bad line?'], { on: 3, off: 6, wait: '@look' });
    s += t.name(84, 72, ['Rollback'], ['The way back to the last', 'version that worked'], { on: 6, wait: '@rollback' }, '@way', 128) + t.promise(84, 392, [['Stop the harm in one second', '@stop'], ['Go back', '@back'], ['Clean up what stays behind', '@clean']], 7);
    var foot = function (P) { return { x: P.x, y: P.y + 262 * (P.s || 1), z: -240, s: P.s || 1 }; }, NO = { x: 0, y: 0, o: 0 }, P = function (x, y, z, m) { return Object.assign({ x: x, y: y, z: z || 0 }, m); }, small = function (p) { return Object.assign({}, p, { s: .001 }); }, top = P(0, MY, 0), bin = function (i) { return P(IN[i][0], IN[i][1], 10); }, shut = P(0, SL, 0);
    // n: how many wrong payments lie in the bin; old: the switch is on and the old version is back
    function rest(G, n, old) {
      t.move('g1w', false, [[0, G]]); t.move('g1f', false, [[0, foot(G)]]); t.move('g1g', false, [[0, P(0, 126, 0)]]);
      t.move('g1n', false, [[0, old ? NO : top]]); t.move('g1o', false, [[0, old ? top : NO]]); t.move('g1s', false, [[0, old ? shut : NO]]);
      for (var i = 0; i < 4; i++) t.move('g1x' + i, false, [[0, i < n ? bin(i) : NO]]);
    }
    var fall = function (i, at) { var a = P(IN[i][0] * .4, MY + 60, 0), e = bin(i); t.move('g1x' + i, true, [[0, small(a)], [at, small(a), t.OUT], [at + 160, a, t.IN], [at + 620, e, t.OUT], [at + 740, P(e.x, e.y - 12, 10), t.IN], [at + 860, e]]); t.move('g1n', true, [[0, top], [at - 160 > 0 ? at - 160 : 1, top, t.IO], [at, P(0, MY + 8, 0), t.IO], [at + 220, top]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('g1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('g1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]); if (!mv) return;
        t.sway('g1z', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.5, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['g1p', 'g1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 1); if (mv) fall(0, L(2, '@wrong', -100)); },
      3: function () { rest(A, 1); },
      4: function (mv) { rest(A, 2); if (mv) fall(1, L(4, '@next', 0)); },
      5: function (mv) { rest(A, 4); if (!mv) return; fall(2, L(5, '@one', 0)); fall(3, L(5, '@one#2', 0)); },
      6: function (mv) { rest(C, 0, 1); if (!mv) return; t.move('g1w', true, [[0, A], [330, A, t.IO], [1300, C]]); t.move('g1f', true, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); var far = P(420, SL, 0), up = P(0, MY - 170, 0), a = L(6, '@way', 0);
        for (var i = 0; i < 4; i++) t.move('g1x' + i, true, [[0, bin(i)], [1300 + i * 120, bin(i), t.IO], [1600 + i * 120, small(bin(i))]]);
        t.move('g1s', true, [[0, small(far)], [700, small(far), t.OUT], [860, far, t.IN], [1300, shut]]); t.move('g1n', true, [[0, top], [a, top, t.IO], [a + 600, P(-330, MY, -160)], [a + 800, small(P(-330, MY, -160))]]); t.move('g1o', true, [[0, small(up)], [a + 300, small(up), t.OUT], [a + 460, up, t.IN], [a + 900, top]]); },
      7: function () { rest(C, 0, 1); }
    } };
  };
})();

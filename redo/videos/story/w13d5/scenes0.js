/* Step 1, the opening, in the studio look: a thick screen on a foot. Three solid scenes wait in front of it. The ring on the screen turns and does not stop, the screen turns to clay, and the scenes never come in. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, d = k.d3;
  var N = { x: 932, y: 246, rx: -8, ry: -20, s: 1 }, A0 = { x: 980, y: 260, z: -300, rx: -8, ry: -56, s: 1 }, C = { x: 940, y: 246, rx: -8, ry: -20, s: .94 }, NT = { x: 938, y: 252, rx: -8, ry: -20, rz: 6, s: 1 };
  var BOSS = { pose: 'phone', top: '#5B6B8C', topD: '#4A5874', hair: '#8D8A86', cut: 'short', skin: '#E3BC9C', skinD: '#C99D7D', pants: '#3A3F4F', pantsD: '#2D313F' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var F = d.screen('c1s', N, '', '<div class="a" style="inset:0;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:750;color:#fff"><span class="t">No answer</span></div>'), s = t.light(), Q = ['Answer', 'Payment', 'Tests'], X = [770, 930, 1090];
    var W = function (i, m) { return Object.assign({ x: X[i], y: 548, rx: -8, ry: -20, z: 0 }, m); }, W2 = function (i) { return W(i, { x: X[i] + 8 }); };
    s += t.person('c1p', BOSS, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, BOSS, { mood: 'sad' }), { on: 3, off: 6, wait: '@two' }, HERE);
    s += t.tag(100, 604, 'Manager', '', { on: 1, off: 6, wait: '@manager' });
    s += t.says(306, 44, ['Show me', 'your app!'], { on: 1, off: 6, wait: '@wants' }, { size: 30, tail: 34 });
    s += t.sheet(372, 214, 268, 150, 'You', { on: 2, off: 6, wait: '@question' }, 1) + t.words(402, 280, 39, ['One second'], { on: 2, off: 6, wait: '@question' }) + t.stamp(352, 392, 'Two minutes', { on: 3, off: 6, wait: '@two' });
    s += t.note(930, 618, 'Three good scenes wait', { on: 2, off: 4, wait: '@answer' }) + t.note(930, 618, 'Nobody saw them', { on: 4, off: '5@good', wait: '@saw' }) + t.note(930, 618, 'Good, but not seen', { on: 5, off: 6, wait: '@good' });
    s += t.name(84, 86, ['Demo notes'], ['What you show, what you say,', 'and what you do when it breaks'], { on: 6, wait: '@demo' }, '@show', 88);
    s += t.promise(92, 460, [['Choose the scenes', '@scenes'], ['Record them with a script', '@record'], ['Prepare a second plan', '@prepare']], 7);
    s += t.scene(F.wrap() + Q.map(function (q, i) { return t.solid('c1a' + i, q, 138, 74, i === 2 ? 'violet' : i ? 'mint' : 'blue', { d: 44, fs: 26 }); }).join(''), { on: 0 }, 'c1c');
    // the ring turns to the end of sentence 2 and goes on in sentence 3 from the same angle
    var END2 = 5700, turned = function () { return Math.max(200, (END2 - L(2, '@question', 0)) * .32); };
    var set = function (n, P) { F.rest({ P: P, bad: n >= 3, ring: 0 }); Q.forEach(function (q, i) { t.move('c1a' + i, false, [[0, n >= 6 ? W2(i) : n >= 1 ? W(i) : Object.assign(W(i), { o: 0 })]]); }); };
    return { s: s, bare: 1, go: {
      0: function () { set(0, A0); },
      1: function (mv) { set(1, N); if (!mv) return; t.move('c1s', true, [[0, A0, t.OUT], [1700, N]]); Q.forEach(function (q, i) { t.move('c1a' + i, true, t.drop(W(i), Math.max(1100, L(1, '@app', 0)) + i * 260, 480, 170)); });
        t.sway('c1c', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { set(2, N); if (!mv) { t.move('c1sr', false, [[0, F.ring({ rz: turned() })]]); return; } var a = L(2, '@question', 0), A = W(0); F.turn(a, END2, turned() / 360); var h = L(2, '@laptop', 0), up = function (i) { var q = W(i), e = h + i * 200; return [[0, q], [e, q, t.IO], [e + 260, W(i, { y: 518, z: 60 }), t.IO], [e + 620, q]]; }; [1, 2].forEach(function (i) { t.move('c1a' + i, true, up(i)); }); t.move('c1a0', true, up(0).concat([[Math.max(a, h + 640), A, t.IO]]).concat([[a + 420, W(0, { x: 800, y: 470, z: 90 }), t.IO], [a + 700, W(0, { x: 806, y: 462, z: 90 }), t.IO], [a + 1500, A]])); },
      3: function (mv) { set(3, N); if (!mv) return; var b = L(3, '@two', 0); d.swap('c1ss', 'c1sx', [[0, F.pic()], [b, F.pic(), t.IO], [b + 240, F.pic({ z: 26 }), t.IO], [b + 560, F.pic()]], b + 240); t.move('c1sr', true, [[0, F.ring({ rz: turned() }), 'linear'], [b + 200, F.ring({ rz: turned() + b * .32 })], [b + 201, F.ring({ rz: turned() + b * .32, s: .001 })]]); },
      4: function (mv) { set(4, N); if (!mv) return; var a = L(4, '@saw', 0); Q.forEach(function (q, i) { var A = W(i); t.move('c1a' + i, true, [[0, A], [a + i * 160, A, t.IO], [a + i * 160 + 230, W(i, { y: 522 }), 'ease-in'], [a + i * 160 + 480, A]]); }); },
      5: function (mv) {      // the scenes are good and go up, but nobody opens the way: they come down again. Then the screen tips
        set(5, NT); if (!mv) return; var a = L(5, '@good', 0), b = Math.max(a + 1500, L(5, '@itself', -300)), c = Math.max(b + 1300, L(5, '@break', -200)); Q.forEach(function (q, i) { var A = W(i), U = W(i, { y: 514, z: 70 }), e = a + i * 130, f = b + i * 170; t.move('c1a' + i, true, [[0, A], [e, A, t.OUT], [e + 420, U], [f, U, 'ease-in'], [f + 420, A]]); });
        t.move('c1s', true, [[0, N], [c, N, t.IO], [c + 180, Object.assign({}, N, { rz: -3 }), t.IN], [c + 480, Object.assign({}, NT, { rz: 8 }), t.OUT], [c + 760, NT]]); },
      6: function (mv) { set(6, C); if (!mv) return; t.move('c1s', true, [[0, NT], [330, NT, t.IO], [1380, C]]); Q.forEach(function (q, i) { t.move('c1a' + i, true, [[0, W(i)], [330, W(i), t.IO], [1380, W2(i)]]); }); },
      7: function () { set(7, C); }
    } };
  };
})();

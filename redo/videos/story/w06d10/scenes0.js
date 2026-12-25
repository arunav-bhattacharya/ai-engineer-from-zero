/* Step 1, the opening: a glass box with stored answers stands in front of the help page. The page turns over to the new price, the question of the customer goes only to the box, and the old answer comes out. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 }, FAR = { x: -3000, y: 0 };
  var WHO = { top: '#7E6BA6', topD: '#64538A', hair: '#2E221D', cut: 'pony', wears: 'jumper', skin: '#C08A66', skinD: '#A57250', pose: 'phone' }, HERE = { x: 182, y: 1000, z: 9.4 };
  var BOX = { x: 850, y: 440, rx: -8, ry: -14 }, PAGE = { x: 1080, y: 190, z: 10, rx: -6, ry: -14 }, IN = t.on(BOX, { x: 0, y: 16, z: -46 }), Q0 = { x: 470, y: 250, z: 120, rx: -8, ry: -14, s: .8 }, Q1 = t.on(BOX, { x: -62, y: -148, z: 30 }), OUT = { x: 560, y: 520, z: 110, rx: -8, ry: -14 };
  function page(id, price, c) { return t.solid(id, 'Help page', 216, 220, c, { d: 26, fs: 24, r: 18, sub: '<span style="font-size:58px;font-weight:750;letter-spacing:-.03em;line-height:1.3">' + price + '</span>' }); }
  function ans(id, c) { return t.solid(id, '$25', 170, 92, c, { d: 24, fs: 46, r: 18 }); }
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', WHO, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 3, off: 6, wait: '@little' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 2, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1f', 620, 90, .14) + page('c1a', '$25', 'sky') + page('c1b', '$30', 'mint') + t.glass('c1g', 372, 236, '', { d: 104, r: 34, e: 11 }) + ans('c1s', 'blue') + ans('c1o', 'blue') + ans('c1x', 'clay') + [0, 1].map(function (i) { return ans('c1y' + i, 'clay'); }).join('') + t.solid('c1c', 'Late fee?', 170, 56, 'blue', { d: 20, fs: 26, r: 16 }), { on: 0 }, 'c1z');
    s += t.words(690, 594, 27, ['Stored answers'], { on: 0, off: 6 }, '#66728C');
    s += t.says(318, 52, ['What is the', 'late fee?'], { on: 2, off: 6, wait: '@asks' }, { size: 28, tail: 34 });
    s += t.stamp(1010, 316, 'Not read', { on: 4, off: 6, wait: '@look' }) + t.log(910, 588, '0 errors', { on: 5, off: 6, wait: '@no' });
    s += t.sheet(376, 292, 236, 150, 'The bill', { on: 3, off: 6, wait: '@pays' }) + t.words(408, 356, 34, ['$5 open'], { on: 3, off: 6, wait: '@open' }, '#A14B3A');
    s += t.name(84, 86, ['Fresh', 'answers'], ['A stored answer goes out', 'only if its page is the same'], { on: 6, wait: '@fresh' }, '@answers', 108) + t.promise(92, 462, [['How an answer gets old', '@how'], ['Three checks that stop it', '@three'], ['A test for your own bot', '@test']], 7);
    var Y = [{ x: 480, y: 566, z: 60, rx: -8, ry: -14, rz: -6, s: .82 }, { x: 660, y: 640, z: 60, rx: -8, ry: -14, rz: 5, s: .82 }];
    function rest(n) {
      t.move('c1f', false, [[0, { x: BOX.x + 40, y: 604, z: -160 }]]); t.move('c1g', false, [[0, BOX]]); t.move('c1a', false, [[0, n < 1 ? PAGE : GONE]]); t.move('c1b', false, [[0, n < 1 ? GONE : PAGE]]); t.move('c1s', false, [[0, IN]]);
      t.move('c1o', false, [[0, n === 2 ? OUT : GONE]]); t.move('c1x', false, [[0, n > 2 && n < 6 ? OUT : GONE]]); t.move('c1c', false, [[0, GONE]]); Y.forEach(function (p, i) { t.move('c1y' + i, false, [[0, GONE]]); });
    }
    var ask = function (a) { t.move('c1c', true, [[0, Object.assign({}, Q0, { o: 0 })], [a, Object.assign({}, Q0, { o: 0 })], [a + 160, Q0, t.IO], [a + 900, Q1, t.IN], [a + 1160, Object.assign({}, Q1, { y: Q1.y + 74, z: Q1.z - 40, s: .7, o: 0 })]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) {      // noon: the page turns over
        rest(1); if (!mv) return; var a = L(1, '@goes', 0), e = Object.assign({}, PAGE, { ry: 76, z: 40 }), f = Object.assign({}, PAGE, { ry: -104, z: 40 }); t.move('c1a', true, [[0, PAGE], [a, PAGE, t.IN], [a + 460, e], [a + 461, FAR]]); t.move('c1b', true, [[0, FAR], [a + 460, FAR], [a + 461, f, t.OUT], [a + 1100, PAGE]]);
        t.sway('c1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@asks', 0) + 300, b = Math.max(a + 1500, L(2, '@says', 0)); ask(a); t.glow('c1gr', true, a + 1000, 900); t.move('c1o', true, [[0, Object.assign({}, IN, { o: 0 })], [b, Object.assign({}, IN, { o: 0 })], [b + 120, Object.assign({}, IN, { z: 60 }), t.IO], [b + 950, OUT]]); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@little', -100); t.move('c1o', true, [[0, OUT], [a, OUT], [a + 1, FAR]]); t.move('c1x', true, [[0, FAR], [a, FAR], [a + 1, OUT, t.OUT], [a + 220, Object.assign({}, OUT, { y: OUT.y - 14, z: 150 }), t.IO], [a + 700, OUT]]); },
      4: function (mv) { rest(4); if (mv) { ask(L(4, '@took', 0) - 900); t.glow('c1gr', true, L(4, '@stored', 0), 1300); } },
      5: function (mv) { rest(5); if (mv) ask(L(5, '@customer', 0)); }, 6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();

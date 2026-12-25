/* Step 1, the opening: the bill stands as a large solid sheet. It gets smaller and smaller, until nobody can read it, and it goes into a glass box, the model. A large, sure amount comes out, and it turns to clay. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var WHO = { top: '#4F8A8B', topD: '#3F7071', hair: '#3A2A22', cut: 'crop', wears: 'jumper', skin: '#B98463', skinD: '#A06F50', pose: 'phone' }, HERE = { x: 182, y: 1000, z: 9.4 };
  var P = { x: 1010, y: 236, rx: -12, ry: -14 }, BIG = { x: 640, y: 250, z: 40, rx: -8, ry: 10 }, IN = Object.assign(t.on(P, { x: 0, y: 4, z: 0 }), { s: .17 }), OUT = { x: 950, y: 516, z: 70, rx: -10, ry: -13 };
  S[1] = function () {
    var s = t.light(), ans = function (id, c) { return t.solid(id, '$84.29', 420, 140, c, { d: 34, fs: 74, r: 24 }); };
    s += t.person('c1p', WHO, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 5, off: 6, wait: '@pays' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1f', 260, 70, .14) + t.glass('c1g', 250, 210, '', { d: 104, r: 36, e: 11 }) + t.solid('c1b', '$84.20', 330, 250, 'sand', { d: 26, fs: 66, r: 20, sub: 'Power bill' }) + t.solid('c1s', '', 330, 250, 'sand', { d: 26, fs: 66, r: 20 }) + ans('c1o', 'blue') + ans('c1x', 'clay'), { on: 0 }, 'c1z');
    s += t.says(236, 56, ['Pay this,', 'please'], { on: 1, off: 6, wait: '@app' }, { size: 28, tail: 30 });
    s += t.part('<div class="a" style="left:946px;top:84px;font-size:26px;font-weight:650;color:#5B6B8C">The model</div>', { on: 3, wait: '@model' }) + t.log(610, 580, '0 errors', { on: 5, off: 6, wait: '@error' });
    s += t.name(84, 92, ['Images', 'and audio'], ['A model that takes', 'more than text'], { on: 6, wait: '@images' }, '@audio', 78) + t.promise(92, 430, [['How it sees a photo', '@sees'], ['How it hears a call', '@hears'], ['How to check it', '@check']], 7);
    function rest(n) { t.move('c1f', false, [[0, { x: P.x, y: 372, z: -160 }]]); t.move('c1g', false, [[0, P]]); t.move('c1b', false, [[0, n === 1 || n === 2 ? BIG : GONE]]); t.move('c1s', false, [[0, n > 2 ? IN : GONE]]); t.move('c1o', false, [[0, n === 4 ? OUT : GONE]]); t.move('c1x', false, [[0, n > 4 ? OUT : GONE]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; t.move('c1b', true, t.drop(BIG, L(1, '@photo', 0), 760, 200));
        t.sway('c1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@eighty', -100), up = Object.assign({}, BIG, { z: 150, ry: 4 }); t.move('c1b', true, [[0, BIG], [a, BIG, t.OUT], [a + 420, up], [a + 2200, up, t.IO], [a + 2900, BIG]]); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@makes', 0), b = L(3, '@model', 0), m = Object.assign({}, BIG, { s: .17, x: 700 }); var way = [[0, BIG], [a, BIG, 'ease-in-out'], [Math.max(a + 1500, b - 300), m, t.IO], [Math.max(a + 2300, b + 600), IN]]; t.move('c1b', true, way); t.move('c1s', true, way); t.tint('c1b', 'c1s', way, Math.max(a + 1500, b - 300) - 250, 260); },
      4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@writes', 0), o = Object.assign({}, P, { z: 90, s: .001 }); t.move('c1o', true, [[0, o], [a, o], [a + 100, Object.assign({}, o, { s: .3 }), t.IO], [a + 900, OUT]]); },
      5: function (mv) { rest(5); if (!mv) return; var way = [[0, OUT], [4000, OUT]]; t.move('c1o', true, way); t.move('c1x', true, way); t.tint('c1o', 'c1x', way, L(5, '@wrong', 0), 300); },
      6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();

/* Step 1, the opening: the plan with the wrong day goes as a solid block through a glass gate, the checker. The gate says yes, and the block stays green. In front of the customer it turns to clay. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var WHO = { top: '#4F8A8B', topD: '#3F7071', hair: '#3A2A22', cut: 'crop', wears: 'jumper', skin: '#B98463', skinD: '#A06F50', pose: 'phone' }, HERE = { x: 182, y: 1000, z: 9.4 };
  var P = { x: 752, y: 280, rx: -10, ry: -16 }, FROM = { x: 1058, y: 270, z: 60, rx: -8, ry: -12 }, IN = t.on(P, { x: 0, y: 6, z: 30 }), END = { x: 600, y: 520, z: 110, rx: -8, ry: 6 }, YES = { x: 960, y: 500, z: 40, rx: -10, ry: -14 };
  S[1] = function () {
    var s = t.light(), plan = function (id, c) { return t.solid(id, '5 January', 250, 126, c, { d: 36, fs: 44, r: 22, sub: 'the plan' }); };
    s += t.person('c1p', WHO, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 4, off: 6, wait: '@customer' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1f', 380, 80, .14) + t.glass('c1g', 340, 280, '', { d: 120, r: 38, e: 12 }) + plan('c1o', 'mint') + plan('c1x', 'clay') + t.solid('c1y', 'Yes', 170, 80, 'mint', { d: 30, fs: 40, r: 18 }) + t.solid('c1n', 'Never tested', 300, 80, 'slate', { d: 30, fs: 36, r: 18 }), { on: 0 }, 'c1z');
    s += t.says(318, 46, ['Not before', '12 January'], { on: 1, off: 6, wait: '@not' }, { size: 28, tail: 34 }) + t.part('<div class="a" style="left:678px;top:90px;font-size:26px;font-weight:650;color:#5B6B8C">The checker</div>', { on: 3, wait: '@checker' });
    s += t.name(84, 92, ['Test the', 'checker'], ['Only then let it', 'repair the work'], { on: 6, wait: '@test' }, '@checker', 80) + t.promise(92, 430, [['Write a checker', '@write'], ['Count its mistakes', '@count'], ['Use it for repairs', '@repairs']], 7);
    function rest(n) { t.move('c1f', false, [[0, { x: P.x, y: 446, z: -160 }]]); t.move('c1g', false, [[0, P]]); t.move('c1o', false, [[0, n === 2 ? FROM : n === 3 ? IN : GONE]]); t.move('c1x', false, [[0, n > 3 ? END : GONE]]); t.move('c1y', false, [[0, n === 3 || n === 4 ? YES : GONE]]); t.move('c1n', false, [[0, n > 4 ? YES : GONE]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return;
        t.sway('c1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (mv) t.move('c1o', true, t.drop(FROM, L(2, '@plans', 0), 720, 200)); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@reads', 0), b = L(3, '@yes', 0); t.move('c1o', true, [[0, FROM], [a, FROM, t.IO], [a + 900, IN]]); t.glow('c1gr', true, a + 900, 1800); t.move('c1y', true, t.drop(YES, b, 560, 120)); },
      4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@gets', -300), way = [[0, IN], [a, IN, t.IO], [a + 1100, END], [a + 8000, END]]; t.move('c1o', true, way); t.move('c1x', true, way); t.tint('c1o', 'c1x', way, Math.max(a + 1100, L(4, '@wrong', 0)), 300); },
      5: function (mv) { rest(5); if (mv) t.move('c1n', true, t.drop(YES, L(5, '@nobody', 0), 600, 130)); }, 6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();

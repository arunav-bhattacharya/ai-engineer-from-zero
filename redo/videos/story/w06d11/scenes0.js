/* Step 1, the opening, in the studio look: an editor uploads a page. Four pieces go to the search, one by one. After two of them the connection breaks, and the second try adds the first two again. Then a job stands there, and all four pieces arrive one time */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, G = k.pg;
  var EDITOR = { pose: 'phone', top: '#7F9158', topD: '#677843', hair: '#4A3325', cut: 'bob', glasses: 1, skin: '#D9A884', skinD: '#C08F6C', pants: '#39435C', pantsD: '#2D364C' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var P0 = { x: 900, y: 420, z: -280, ry: 36, rx: -32 }, P1 = { x: 922, y: 404, z: -80, ry: -14, rx: -28, s: .88 };
  S[1] = function () {
    var s = t.light();
    s += t.person('p1p', EDITOR, { on: 0, off: 5 }, HERE) + t.person('p1q', Object.assign({}, EDITOR, { mood: 'sad' }), { on: 3, off: 5, wait: '@breaks' }, HERE) + t.tag(92, 604, 'Editor', '', { on: 1, off: 5, wait: '@editor' });
    s += t.scene(G.html('q1'), { on: 0 }, 'q1m');
    s += t.sheet(330, 60, 280, 132, 'Help site', { on: 1, off: 5, wait: '@uploads' }) + t.words(361, 146, 30, ['Uploading ...'], { on: 1, off: 3, wait: '@waits' }) + t.words(361, 146, 30, ['Upload failed'], { on: 3, off: 5, wait: '@breaks' });
    s += t.tag(720, 116, 'AI model', 'reads each piece', { on: 2, off: 3, wait: '@model' }) + t.stamp(700, 120, '2 of 4 are lost', { on: 3, off: 4, wait: '@lost' }, -4) + t.stamp(700, 120, '2 of them two times', { on: 4, off: 5, wait: '@two' }, -4) + t.note(1010, 610, 'The search', { on: 2, off: 5, wait: '@search' });
    s += t.name(84, 86, ['A queue'], ['Save a job, answer at once,', 'and do the slow part later'], { on: 5, wait: '@queue' }, '@saves', 116);
    s += t.promise(92, 478, [['Who gets a job', '@who'], ['What a crash does', '@crash'], ['Where a broken file goes', '@broken']], 6);
    var l = G.left, sl = G.slot, A = { a0: l(0), a1: l(1), a2: l(2), a3: l(3) }, HALF = { m0: sl(0), m1: sl(1) }, TWICE = { m0: sl(0), m1: sl(1), x2: sl(2), x3: sl(3) }, ALL = { job: G.job, m0: sl(0), m1: sl(1), m2: sl(2), m3: sl(3) };
    function rest(P, st) { t.move('q1g', false, [[0, P]]); G.set('q1', st); }
    var fall = function (i) { return { x: l(i).x + 30, y: 190, z: 60, rz: 24 + i * 6 }; };
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, A); },
      1: function (mv) { rest(P1, A); t.move('q1g', mv, [[0, P0, t.OUT], [1700, P1]]); if (mv) ['p1p', 'p1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(P1, { m0: sl(0), m1: sl(1), a2: l(2), a3: l(3) }); if (!mv) return; var a = L(2, '@model', 0); [0, 1].forEach(function (i) { var b = a + i * 900; t.move('q1a' + i, true, [[0, l(i)], [b, l(i), t.IO], [b + 420, { x: (l(i).x + sl(i).x) / 2, y: -70, z: 90 }, t.IO], [b + 840, sl(i)], [b + 850, k.GONE]]); t.move('q1m' + i, true, [[0, k.GONE], [b + 840, k.GONE], [b + 850, sl(i)]]); }); },
      3: function (mv) { rest(P1, Object.assign({ f2: fall(2), f3: fall(3) }, HALF)); if (!mv) return; var a = L(3, '@breaks', 0), o = Object.assign({}, k.GONE); [2, 3].forEach(function (i) { var b = a + (i - 2) * 200; t.move('q1a' + i, true, [[0, l(i)], [b, l(i)], [b + 10, o]]); t.move('q1f' + i, true, [[0, o], [b, o], [b + 10, l(i), t.IN], [b + 560, fall(i)]]); }); },
      4: function (mv) { rest(P1, TWICE); if (!mv) return; var a = L(4, '@first', 0); [2, 3].forEach(function (i) { t.move('q1x' + i, true, t.drop(sl(i), a + (i - 2) * 320, 620, 170)); }); },
      5: function (mv) { rest(P1, ALL); if (!mv) return; var a = L(5, '@saves', 0), b = Math.max(a + 900, L(5, '@worker', 0)); t.move('q1job', true, t.drop(G.job, a, 640, 160)); [0, 1, 2, 3].forEach(function (i) { t.move('q1m' + i, true, t.drop(sl(i), b + i * 420, 560, 130)); }); },
      6: function () { rest(P1, ALL); }
    } };
  };
})();

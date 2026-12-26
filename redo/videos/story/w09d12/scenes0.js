/* Step 1, the opening, in the studio look: two solid platforms with a gap. The agent works on the first one, the copy. It goes over the gap to the other files and opens the password file, which turns to clay. At the end the agent is back, and clear walls stand around the copy. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, NONE = { x: 0, y: 0, o: 0 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var PA = { x: 650, y: 470, z: 0, rx: -16, ry: -14 }, PB = { x: 1046, y: 470, z: 0, rx: -16, ry: -14 }, AG = { x: 600, y: 376, z: 40, ry: -20, rx: -3 }, PG = { x: 734, y: 390, z: 20, ry: -20, rx: -3 }, KEY = { x: 1104, y: 384, z: 20, ry: -20, rx: -3 }, AT = { x: 940, y: 372, z: 70, ry: -20, rx: -3 }, BOX = { x: 668, y: 344, z: 76, ry: -16, rx: 3 };
  k.agent3 = function (id, w, h) { return t.solid(id, 'Agent', w || 136, h || 84, 'blue', { d: 56, fs: 29, r: 20 }); };
  S[1] = function () {
    var s = t.light(), ZO = Object.assign({}, k.CAST.Zoe, { pose: 'phone' });
    s += t.person('z1p', ZO, { on: 0, off: 6 }, HERE) + t.person('z1q', Object.assign({}, ZO, { mood: 'sad' }), { on: 4, off: 6, wait: '@password' }, HERE) + t.tag(96, 604, 'Zoe', 'developer', { on: 1, off: 6, wait: '@zoe' });
    s += t.says(332, 92, ['Repair the date', 'on my web page.'], { on: 1, off: 6, wait: '@repair' }) + t.sheet(332, 246, 244, 106, 'Agent', { on: 5, off: 6, wait: '@writes' }) + t.words(364, 300, 28, ['All tests pass.'], { on: 5, off: 6, wait: '@pass' });
    s += t.scene(t.shade('z1u', 420, 90, .16) + t.shade('z1v', 420, 90, .16) + t.solid('z1a', 'The copy', 330, 56, 'slate', { d: 170, fs: 29, r: 16 }) + t.solid('z1b', 'Her other files', 330, 56, 'slate', { d: 170, fs: 29, r: 16 }) + t.solid('z1f', 'page', 104, 66, 'mint', { d: 36, fs: 27, r: 14 }) + t.solid('z1k', 'passwords', 164, 72, 'violet', { d: 44, fs: 27, r: 15 }) + t.solid('z1x', 'passwords', 164, 72, 'clay', { d: 44, fs: 27, r: 15 }) + k.agent3('z1r') + t.glass('z1g', 330, 190, '', { d: 140, r: 28, e: 9 }), { on: 0 }, 'z1c');
    s += t.note(1046, 566, 'The real page is safe', { on: 3, off: '4@leaves', wait: '@nothing' });
    s += t.note(1008, 566, 'The report is not clear here', { on: 5, off: 6, wait: '@clearly' });
    s += t.name(84, 96, ['A cage for', 'an agent'], ['Limits in the code around it,', 'and a check of its work'], { on: 6, wait: 0 }, '@cage', 92) + t.promise(92, 446, [['Five limits', '@five'], ['A check of the work', '@check'], ['A closed space', '@closed']], 6);
    function rest(n) {
      var over = n === 4 || n === 5, end = n >= 6, dx = end ? 220 : 0, m = function (P) { return Object.assign({}, P, { x: P.x + dx }); };
      t.move('z1a', false, [[0, m(PA)]]); t.move('z1u', false, [[0, { x: PA.x + dx + 6, y: 552, z: -120 }]]); t.move('z1b', false, [[0, end ? NONE : PB]]); t.move('z1v', false, [[0, end ? NONE : { x: 1052, y: 552, z: -120 }]]);
      t.move('z1r', false, [[0, over ? AT : m(AG)]]); t.move('z1f', false, [[0, m(PG)]]); t.move('z1k', false, [[0, n < 4 ? KEY : NONE]]); t.move('z1x', false, [[0, over ? KEY : NONE]]); t.move('z1g', false, [[0, end ? m(BOX) : NONE]]);
    }
    var hop = function (P, x, z) { return Object.assign({}, P, { x: P.x + x, z: P.z + z }); };
    return { s: s, bare: 1, go: {
      0: function () { rest(0); }, 1: function (mv) { rest(1); if (!mv) return; t.move('z1r', true, [[0, hop(AG, -60, 60), t.OUT], [1300, AG]]); t.sway('z1c', 42000, [[0, {}, 'ease-in-out'], [.5, { ry: -2, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['z1p', 'z1q'].forEach(function (id) { t.sway(id, 42000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      // it works on the page
      2: function (mv) { rest(2); if (mv) { var g = Math.max(20, L(2, '@agent', 0)), a = Math.max(g + 900, L(2, '@opens', 0)); t.move('z1r', true, [[0, AG], [g, AG, t.OUT], [g + 260, hop(AG, 0, 60), t.IO], [g + 800, AG], [a, AG, t.IO], [a + 500, hop(AG, 44, 30), t.IO], [a + 1000, AG, t.IO], [a + 1700, hop(AG, 44, 30), t.IO], [a + 2300, AG]]); } }, 3: function () { rest(3); },
      4: function (mv) { rest(4); if (!mv) return; var a = Math.max(20, L(4, '@leaves', 0)), b = Math.max(a + 1500, L(4, '@opens', 0)), w = [[0, KEY], [b, KEY, t.OUT], [b + 300, hop(KEY, 0, 50), t.IO], [b + 800, KEY]];
        t.move('z1r', true, [[0, AG], [a, AG, t.IO], [a + 500, { x: 780, y: 330, z: 110, ry: -20, rx: -3 }, t.IO], [a + 1300, AT]]); t.move('z1k', true, w); t.tint('z1k', 'z1x', w, b + 60, 260); },
      5: function () { rest(5); },
      6: function (mv) { rest(6); if (!mv) return; var a = 80, m = function (P) { return Object.assign({}, P, { x: P.x + 220 }); }; t.move('z1a', true, [[0, PA], [a, PA, t.IO], [a + 1000, m(PA)]]); t.move('z1f', true, [[0, PG], [a, PG, t.IO], [a + 1000, m(PG)]]); t.move('z1r', true, [[0, AT], [a, AT, t.IO], [a + 1000, m(AG)]]);
        t.move('z1b', true, [[0, PB], [a, PB, t.IN], [a + 420, Object.assign({}, PB, { s: .001 })], [a + 430, Object.assign({}, PB, { s: .001 })]]); t.move('z1x', true, [[0, KEY], [a, KEY, t.IN], [a + 420, Object.assign({}, KEY, { s: .001 })], [a + 430, Object.assign({}, KEY, { s: .001 })]]); t.move('z1v', true, [[0, { x: 1052, y: 552, z: -120 }], [a + 300, { x: 1052, y: 552, z: -120, o: 0 }]]);
        var g = m(BOX), u = Object.assign({}, g, { y: g.y - 300, s: .001 }); t.move('z1g', true, [[0, u], [a + 1100, u, t.OUT], [a + 1400, Object.assign({}, g, { y: g.y - 210 }), t.IN], [a + 2000, g, t.OUT], [a + 2120, Object.assign({}, g, { y: g.y - 7 }), t.IN], [a + 2260, g]]); }
    } };
  };
})();

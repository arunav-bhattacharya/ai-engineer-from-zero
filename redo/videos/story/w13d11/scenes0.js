/* Step 1, the opening: two glass boxes, your computer and the computer of Kate. Two solid files work in the first box. Only one of them goes to the second box, and there the program turns to clay. The other file still lies on your side. Then the name of the topic. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var WHO = { top: '#4F8A8B', topD: '#3F7071', hair: '#C9A66E', cut: 'crop', wears: 'jumper', skin: '#E3B48F', skinD: '#C99672', pose: 'phone' }, HERE = { x: 176, y: 1000, z: 9.4 };
  var P = { x: 590, y: 290, rx: -10, ry: 12 }, Q = { x: 1010, y: 290, rx: -10, ry: -12 }, A = t.on(P, { x: 0, y: -58, z: 24 }), B = t.on(P, { x: 0, y: 58, z: 24 }), C = t.on(Q, { x: 0, y: -58, z: 24 }), OK = { x: 590, y: 520, z: 50, rx: -10, ry: 10 }, BAD = { x: 1010, y: 520, z: 50, rx: -10, ry: -10 };
  S[1] = function () {
    var s = t.light(), prog = function (id, c) { return t.solid(id, 'Program', 230, 88, c, { d: 36, fs: 38, r: 20 }); };
    s += t.person('m3p', WHO, { on: 0, off: 6 }, HERE) + t.person('m3q', Object.assign({}, WHO, { mood: 'sad' }), { on: 5, off: 6, wait: '@broken' }, HERE) + t.tag(96, 604, 'You', 'want a new job', { on: 1, off: 6, wait: '@job' });
    s += t.part('<div class="a" style="left:490px;top:96px;font-size:26px;font-weight:650;color:#5B6B8C">Your computer</div>', { on: 1, off: 6, wait: '@computer' }) + t.part('<div class="a" style="left:880px;top:96px;font-size:26px;font-weight:650;color:#5B6B8C">The computer of Kate</div>', { on: 2, wait: '@kate' });
    s += t.scene(t.shade('m3f', 330, 70, .14) + t.shade('m3h', 330, 70, .14) + t.glass('m3g', 300, 290, '', { d: 110, r: 36, e: 11 }) + t.glass('m3k', 300, 290, '', { d: 110, r: 36, e: 11 }) + prog('m3a', 'sky') + t.solid('m3b', 'One file', 230, 88, 'sand', { d: 36, fs: 38, r: 20 }) + prog('m3c', 'sky') + prog('m3x', 'clay') + t.solid('m3o', 'Tests pass', 240, 74, 'mint', { d: 30, fs: 34, r: 18 }) + t.solid('m3n', 'It stops', 220, 74, 'clay', { d: 30, fs: 36, r: 18 }) + t.solid('m3w', 'Broken', 220, 74, 'slate', { d: 30, fs: 36, r: 18 }), { on: 0 }, 'm3z');
    s += t.name(84, 92, ['The clean', 'folder'], ['Only the files', 'of your project'], { on: 6, wait: '@clean' }, '@clean', 76) + t.promise(92, 430, [['Why it hides faults', '@hides'], ['One script finds them', '@script']], 7);
    function rest(n) { t.move('m3f', false, [[0, n < 6 ? { x: P.x, y: 470, z: -160 } : GONE]]); t.move('m3h', false, [[0, n > 1 ? { x: Q.x, y: 470, z: -160 } : GONE]]); t.move('m3g', false, [[0, n < 6 ? P : GONE]]); t.move('m3k', false, [[0, n > 1 ? Q : GONE]]); t.move('m3a', false, [[0, n < 6 ? A : GONE]]); t.move('m3b', false, [[0, n < 6 ? B : GONE]]); t.move('m3c', false, [[0, n === 2 ? C : GONE]]); t.move('m3x', false, [[0, n > 2 ? C : GONE]]); t.move('m3o', false, [[0, n > 0 && n < 6 ? OK : GONE]]); t.move('m3n', false, [[0, n === 3 || n === 4 ? BAD : GONE]]); t.move('m3w', false, [[0, n > 4 ? BAD : GONE]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return;
        t.sway('m3z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 4 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['m3p', 'm3q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
        t.move('m3o', true, t.drop(OK, L(1, '@tests', 0), 560, 110)); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@copies', 0); t.move('m3k', true, t.drop(Q, L(2, '@kate', 0), 620, 160)); t.move('m3c', true, [[0, Object.assign({}, A, { o: 0 })], [a, Object.assign({}, A, { o: 1, z: 90 }), t.IO], [a + 1100, C]]); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@stops', 0), way = [[0, C], [a + 6000, C]]; t.move('m3c', true, way); t.move('m3x', true, way); t.tint('m3c', 'm3x', way, a, 280); t.move('m3n', true, t.drop(BAD, a + 200, 560, 110)); },
      4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@file', 0); t.move('m3b', true, [[0, B], [a, B, t.OUT], [a + 320, Object.assign({}, B, { y: B.y - 16, z: B.z + 70 }), t.IO], [a + 1100, B]]); },
      5: function (mv) { rest(5); if (mv) t.move('m3w', true, t.drop(BAD, L(5, '@broken', 0), 560, 110)); }, 6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();

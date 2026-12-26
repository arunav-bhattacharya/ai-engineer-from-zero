/* Step 1, the opening: a question goes as a solid block into a closed box, the helper, and a bad reply comes out. The log has one line. Then the closed front goes away, and in the glass box stand three steps; one of them is clay. The name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var WHO = { top: '#4F8A8B', topD: '#3F7071', hair: '#3A2A22', cut: 'crop', wears: 'jumper', skin: '#B98463', skinD: '#A06F50', pose: 'phone' }, HERE = { x: 182, y: 1000, z: 9.4 };
  var P = { x: 890, y: 270, rx: -12, ry: -13 }, SHUT = t.on(P, { x: 0, y: 0, z: 90 }), ASK = { x: 448, y: 262, z: 60, rx: -8, ry: 8 }, AWAY = { x: 890, y: -260, z: 160, rx: -30, ry: -13 }, FROM = { x: 500, y: 262, z: 170, rx: -8, ry: 8 }, IN = t.on(P, { x: -120, y: 4, z: 20 }), OUT = { x: 940, y: 500, z: 60, rx: -10, ry: -13 }, N = [['r', 'Router', 'violet'], ['s', 'Search', 'sky'], ['a', 'Answer', 'clay']], at = function (i) { return t.on(P, { x: -176 + i * 176, y: 6, z: -20 }); };
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', WHO, { on: 0, off: '2@know' }, HERE) + t.person('c1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 2, off: 5, wait: '@know' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1f', 560, 80, .14) + t.glass('c1g', 570, 196, '', { d: 104, r: 34, e: 11 }) + N.map(function (n) { return t.solid('c1' + n[0], n[1], 160, 112, n[2], { d: 46, fs: 30, r: 16 }); }).join('') + t.solid('c1m', 'Next year?', 220, 92, 'sky', { d: 40, fs: 32, r: 16 }) + t.solid('c1k', 'The helper', 580, 206, 'slate', { d: 40, fs: 46, r: 34 }) + t.solid('c1o', 'I don’t know', 360, 100, 'mint', { d: 32, fs: 40, r: 20 }) + t.solid('c1x', 'I don’t know', 360, 100, 'clay', { d: 32, fs: 40, r: 20 }) + t.solid('c1w', 'Which step?', 250, 92, 'sand', { d: 36, fs: 34, r: 18 }), { on: 0 }, 'c1z');
    s += t.log(560, 582, 'policy, 1.0 s, refused', { on: 3, off: 5, wait: '@line' });
    s += t.name(84, 96, ['Tracing'], ['Your code writes down', 'each step, with its time'], { on: 5, wait: '@tracing' }, '@opens', 84) + t.promise(92, 400, [['Record the steps', '@record'], ['Leave the right things out', '@leave'], ['Find the one that failed', '@find']], 6);
    function rest(n) { t.move('c1f', false, [[0, { x: P.x, y: 400, z: -160 }]]); t.move('c1g', false, [[0, n > 4 ? P : GONE]]); N.forEach(function (q, i) { t.move('c1' + q[0], false, [[0, n > 4 ? at(i) : GONE]]); }); t.move('c1k', false, [[0, n < 5 ? SHUT : GONE]]); t.move('c1m', false, [[0, GONE]]); t.move('c1o', false, [[0, GONE]]); t.move('c1x', false, [[0, n > 1 ? OUT : GONE]]); t.move('c1w', false, [[0, n === 3 ? ASK : GONE]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; var a = L(1, '@can', 0), H = Object.assign({}, FROM, { s: .001 }); t.move('c1m', true, [[0, H], [a, H], [a + 80, Object.assign({}, FROM, { s: .5 }), t.IO], [a + 600, FROM], [a + 1700, FROM, t.IO], [a + 2500, IN], [a + 2700, Object.assign({}, IN, { s: .001 })]]);
        t.sway('c1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@says', 0), o = Object.assign({}, P, { z: 60, s: .001 }), way = [[0, o], [a, o], [a + 80, Object.assign({}, o, { s: .4 }), t.IO], [a + 900, OUT], [a + 6000, OUT]]; t.move('c1o', true, way); t.move('c1x', true, way); t.tint('c1o', 'c1x', way, Math.max(a + 1100, L(2, '@but', 0)), 300); },
      3: function (mv) { rest(3); if (mv) t.move('c1w', true, t.drop(ASK, L(3, '@step', 0), 620, 130)); }, 4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@goes', -300), c = L(4, '@comes', 0), H = Object.assign({}, FROM, { s: .001 }), up = Object.assign({}, OUT, { z: 130 }); t.move('c1m', true, [[0, H], [a, H], [a + 80, Object.assign({}, FROM, { s: .5 }), t.IO], [a + 500, FROM], [a + 700, FROM, t.IO], [a + 1500, IN], [a + 1700, Object.assign({}, IN, { s: .001 })]]); t.move('c1x', true, [[0, OUT], [c, OUT, t.OUT], [c + 400, up], [c + 1100, up, t.IO], [c + 1700, OUT]]); },
      5: function (mv) { rest(5); if (!mv) return; var a = L(5, '@opens', -200); t.move('c1k', true, [[0, SHUT], [a, SHUT, t.IO], [a + 1000, AWAY]]); },
      6: function () { rest(6); }
    } };
  };
})();

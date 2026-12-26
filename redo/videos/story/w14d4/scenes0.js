/* Step 1, the opening: a glass box is the one minute of an answer. Three solid blocks fall in and fill it: history, tool names, an old project. The block with the risk finds no place, falls beside the box and turns to clay. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var WHO = { top: '#A9707A', topD: '#8B5862', hair: '#4A3226', cut: 'bob', wears: 'jumper', skin: '#E3B48F', skinD: '#C99672', pose: 'stand' }, HERE = { x: 190, y: 1000, z: 9.4 };
  var P = { x: 730, y: 310, rx: -8, ry: -10 }, IN = [96, 6, -84].map(function (y) { return t.on(P, { x: 0, y: y, z: 20 }); }), TOP = { x: 1040, y: 220, z: 60, rx: -8, ry: -12 }, MID = t.on(P, { x: 0, y: 6, z: 20 }), SAID = { x: 1040, y: 270, z: 40, rx: -8, ry: -12 }, OUT = { x: 1040, y: 500, z: 60, rx: -8, ry: -12 };
  var B = [['a', 'History', 'slate', '@history'], ['b', 'Three tools', 'sand', '@tools'], ['c', 'Old project', 'violet', '@project']];
  S[1] = function () {
    var s = t.light(), risk = function (id, c) { return t.solid(id, 'The risk', 240, 100, c, { d: 34, fs: 42, r: 20 }); };
    s += t.person('m1p', WHO, { on: 0, off: 6 }, HERE) + t.person('m1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 4, off: 6, wait: '@interviewer' }, HERE) + t.tag(110, 604, 'You', 'in an interview', { on: 1, off: 6, wait: '@interview' }) + t.tag(226, 60, 'What is a semantic cache?', '', { on: 1, off: 6, wait: '@what' });
    s += t.scene(t.shade('m1f', 420, 80, .14) + t.glass('m1g', 330, 320, '', { d: 120, r: 38, e: 12 }) + B.map(function (b) { return t.solid('m1' + b[0], b[1], 256, 78, b[2], { d: 32, fs: 36, r: 18 }); }).join('') + risk('m1o', 'mint') + risk('m1x', 'clay') + t.solid('m1w', 'Never said', 250, 92, 'slate', { d: 34, fs: 38, r: 18 }), { on: 0 }, 'm1z');
    s += t.part('<div class="a" style="left:646px;top:528px;font-size:28px;font-weight:650;color:#5B6B8C">One minute</div>', { on: 2, wait: 0 }) + t.tag(840, 604, 'Knows the word,', 'not the risk', { on: 4, off: 6, wait: '@notes' });
    s += t.name(84, 92, ['Concept', 'drill'], ['One card, one minute,', 'one clear answer'], { on: 6, wait: '@concept' }, '@concept', 80) + t.promise(92, 430, [['Answer in four moves', '@four'], ['Practice it', '@practice'], ['Find old facts', '@old']], 7);
    function rest(n) { t.move('m1f', false, [[0, { x: P.x, y: 500, z: -160 }]]); t.move('m1g', false, [[0, P]]); B.forEach(function (b, i) { t.move('m1' + b[0], false, [[0, n > 1 && n < 6 ? IN[i] : GONE]]); }); t.move('m1o', false, [[0, n > 5 ? MID : GONE]]); t.move('m1x', false, [[0, n > 2 && n < 6 ? OUT : GONE]]); t.move('m1w', false, [[0, n === 5 ? SAID : GONE]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return;
        t.sway('m1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['m1p', 'm1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (mv) B.forEach(function (b, i) { t.move('m1' + b[0], true, t.drop(IN[i], L(2, b[3], 0), 720, 260)); }); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@important', 0), f = L(3, '@fit', 0), way = t.drop(TOP, a, 560, 140).concat([[Math.max(f, a + 700), TOP, t.IO], [Math.max(f, a + 700) + 800, OUT], [f + 9000, OUT]]); t.move('m1o', true, way); t.move('m1x', true, way); t.tint('m1o', 'm1x', way, Math.max(f, a + 700) + 700, 300); t.glow('m1gr', true, L(3, '@over', 0), 1600); },
      4: function () { rest(4); }, 5: function (mv) { rest(5); if (!mv) return; var a = L(5, '@know', 0), up = Object.assign({}, OUT, { z: 150 }); t.move('m1x', true, [[0, OUT], [a, OUT, t.OUT], [a + 400, up], [a + 1100, up, t.IO], [a + 1700, OUT]]); t.move('m1w', true, t.drop(SAID, L(5, '@never', 0), 600, 120)); }, 6: function (mv) { rest(6); if (!mv) return; var a = L(6, '@clear', -300), way = [[0, OUT], [a, OUT, t.IO], [a + 1100, MID], [a + 8000, MID]]; t.move('m1x', true, way); t.move('m1o', true, way); t.tint('m1x', 'm1o', way, a + 700, 300); }, 7: function () { rest(7); }
    } };
  };
})();

/* Step 1, the opening: the same message goes three times as a solid block into the helper, a glass box. Two replies come out and stay green. The third customer sends it too, and this reply shows a long number and turns to clay. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var ONE = { top: '#4F8A8B', topD: '#3F7071', hair: '#3A2A22', cut: 'crop', wears: 'jumper', skin: '#B98463', skinD: '#A06F50', pose: 'phone' }, THREE = Object.assign({}, k.CAST.Emma, { pose: 'phone' }), HERE = { x: 182, y: 1000, z: 9.4 };
  var P = { x: 900, y: 252, rx: -12, ry: -13 }, FROM = { x: 560, y: 250, z: 120, rx: -8, ry: 8 }, IN = t.on(P, { x: 0, y: 6, z: 0 }), R = [0, 1, 2].map(function (i) { return { x: 634 + i * 210, y: 506, z: 40, rx: -10, ry: -12 }; });
  S[1] = function () {
    var s = t.light(), rep = function (id, a, b, c) { return t.solid(id, a, 196, 110, c, { d: 32, fs: 28, r: 18, sub: b }); };
    s += t.person('c1p', ONE, { on: 0, off: 3 }, HERE) + t.person('c1q', THREE, { on: 3, off: '3@shows', wait: 0 }, HERE) + t.person('c1s', Object.assign({}, THREE, { mood: 'sad' }), { on: 3, off: 6, wait: '@shows' }, HERE) + t.tag(92, 604, 'Customer', '1 and 2', { on: 1, off: 3, wait: '@customers' }) + t.tag(92, 604, 'Customer', '3', { on: 3, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1f', 560, 80, .14) + t.glass('c1g', 520, 190, '', { d: 104, r: 34, e: 11 }) + t.solid('c1m', 'What do I owe?', 300, 100, 'sky', { d: 44, fs: 32, r: 18 }) + rep('c1a', '$84.20', 'Reply 1', 'mint') + rep('c1b', '$84.20', 'Reply 2', 'mint') + rep('c1c', '1234-5678…', 'Reply 3', 'mint') + rep('c1x', '1234-5678…', 'Reply 3', 'clay'), { on: 0 }, 'c1z');
    s += t.part('<div class="a" style="left:800px;top:88px;font-size:26px;font-weight:650;color:#5B6B8C">The helper</div>', { on: 1, wait: '@helper' }) + t.log(420, 580, 'git diff: 0 lines', { on: 4, off: 6, wait: '@code' }) + t.tag(760, 604, 'Same message,', 'another answer', { on: 4, off: '5@often', wait: '@always' }) + t.tag(760, 604, 'How often?', '1 of 3 was wrong', { on: 5, off: 6, wait: '@often' });
    s += t.name(84, 92, ['Evals for', 'an agent'], ['Tests of an AI system', 'that you can count'], { on: 6, wait: '@evals' }, '@tests', 78) + t.promise(92, 430, [['Where tests come from', '@tests'], ['How code grades', '@grades'], ['Which score to trust', '@score']], 7);
    function rest(n) { t.move('c1f', false, [[0, { x: P.x, y: 382, z: -160 }]]); t.move('c1g', false, [[0, P]]); t.move('c1m', false, [[0, GONE]]); t.move('c1a', false, [[0, n > 1 ? R[0] : GONE]]); t.move('c1b', false, [[0, n > 1 ? R[1] : GONE]]); t.move('c1c', false, [[0, GONE]]); t.move('c1x', false, [[0, n > 2 ? R[2] : GONE]]); }
    function ask(id, a) { return [[a, FROM], [a + 60, FROM, t.IO], [a + 760, IN], [a + 1000, IN, t.IO], [a + 1200, Object.assign({}, IN, { s: .001 })]]; }
    function out(to, a) { var o = Object.assign({}, IN, { z: 60, s: .001 }); return [[0, o], [a, o], [a + 80, Object.assign({}, o, { s: .4 }), t.IO], [a + 800, to]]; }
    var HID = Object.assign({}, FROM, { s: .001 });
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return;
        t.sway('c1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q', 'c1s'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@customers', 0), b = Math.max(a + 1500, L(2, '@right', 0) - 900); t.move('c1m', true, [[0, HID]].concat(ask('c1m', a), [[a + 1210, HID], [b - 10, HID]], ask('c1m', b))); t.move('c1a', true, out(R[0], a + 1100)); t.move('c1b', true, out(R[1], b + 1100)); },
      3: function (mv) { rest(3); if (!mv) return; var a = L(3, '@sends', 0), c = Math.max(a + 1200, L(3, '@shows', 0)), way = out(R[2], c - 200); t.move('c1m', true, [[0, HID]].concat(ask('c1m', a))); t.move('c1c', true, way); t.move('c1x', true, way); t.tint('c1c', 'c1x', way, Math.max(c + 900, L(3, '@never', 0)), 300); },
      4: function () { rest(4); }, 5: function () { rest(5); }, 6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();

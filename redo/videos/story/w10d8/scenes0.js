/* Step 1, the opening: the question about football goes as a solid block into a glass box, the bot. There a question about payments takes its place, a good help page lands next to it, and a sure answer comes out and turns to clay. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, GONE = { x: 0, y: 0, o: 0 };
  var WHO = { top: '#4F8A8B', topD: '#3F7071', hair: '#3A2A22', cut: 'crop', wears: 'jumper', skin: '#B98463', skinD: '#A06F50', pose: 'phone' }, HERE = { x: 182, y: 1000, z: 9.4 };
  var P = { x: 890, y: 306, rx: -12, ry: -13 }, Q = t.on(P, { x: -124, y: 6, z: 0 }), H = t.on(P, { x: 128, y: 6, z: 0 }), OUT = { x: 890, y: 546, z: 60, rx: -10, ry: -13 }, FALL = { x: 660, y: 830, z: 60, rx: -10, ry: -13, rz: -24 };
  S[1] = function () {
    var s = t.light(), ans = function (id, c) { return t.solid(id, 'Payments run on …', 400, 100, c, { d: 30, fs: 34, r: 20, sub: 'Source 1: help page' }); };
    s += t.person('c1p', WHO, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, WHO, { mood: 'sad' }), { on: 5, off: 6, wait: '@customer' }, HERE) + t.tag(92, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1f', 560, 80, .14) + t.glass('c1g', 560, 196, '', { d: 104, r: 34, e: 11 }) + t.solid('c1a', 'Football?', 224, 112, 'violet', { d: 50, fs: 34, r: 18 }) + t.solid('c1b', 'Payments?', 224, 112, 'sand', { d: 50, fs: 34, r: 18 }) + t.solid('c1h', 'Help page', 224, 112, 'sky', { d: 50, fs: 32, r: 18, sub: 'about payments' }) + ans('c1o', 'mint') + ans('c1x', 'clay'), { on: 0 }, 'c1z');
    s += t.says(318, 46, ['When does my', 'payment run?'], { on: 1, off: '1@football', wait: '@questions' }, { size: 27, tail: 34 }) + t.says(318, 46, ['Who won the', 'World Cup?'], { on: 1, off: 6, wait: L(1, '@football', 420) }, { size: 27, tail: 34 }) + t.part('<div class="a" style="left:646px;top:122px;font-size:24px;font-weight:650;color:#5B6B8C">The bot: the customer cannot see this</div>', { on: 2, off: 6, wait: '@bot' });
    s += t.name(84, 96, ['The chat UI'], ['The part of your bot', 'that people see'], { on: 6, wait: '@chat' }, '@only', 78) + t.promise(92, 400, [['Show the sources', '@sources'], ['Stream an answer', '@stream'], ['Find a wrong answer', '@find']], 7);
    function rest(n) {
      t.move('c1f', false, [[0, { x: P.x, y: 436, z: -160 }]]); t.move('c1g', false, [[0, P]]);
      t.move('c1a', false, [[0, n === 1 ? Q : GONE]]); t.move('c1b', false, [[0, n > 1 ? Q : GONE]]); t.move('c1h', false, [[0, n > 2 ? H : GONE]]); t.move('c1o', false, [[0, n === 4 ? OUT : GONE]]); t.move('c1x', false, [[0, n > 4 ? OUT : GONE]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(1); if (!mv) return; t.move('c1a', true, t.slide(Q, L(1, '@football', 200), 900, -420));
        t.sway('c1z', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(2); if (!mv) return; var a = L(2, '@turns', 0); t.move('c1a', true, t.fall(Q, FALL, a, 900).concat([[a + 960, Object.assign({}, FALL, { o: 0 })]])); t.move('c1b', true, t.drop(Q, a + 700, 700, 240)); },
      3: function (mv) { rest(3); if (mv) t.move('c1h', true, t.drop(H, L(3, '@finds', 0), 700, 220)); },
      4: function (mv) { rest(4); if (!mv) return; var a = L(4, '@answer', 0), o = Object.assign({}, P, { z: 90, s: .001 }); t.move('c1o', true, [[0, o], [a, o], [a + 100, Object.assign({}, o, { s: .4 }), t.IO], [a + 900, OUT]]); },
      5: function (mv) { rest(5); if (!mv) return; var way = [[0, OUT], [4000, OUT]]; t.move('c1o', true, way); t.move('c1x', true, way); t.tint('c1o', 'c1x', way, L(5, '@nothing', 0), 300); },
      6: function () { rest(6); }, 7: function () { rest(7); }
    } };
  };
})();

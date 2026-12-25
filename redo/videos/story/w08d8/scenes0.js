/* Step 1, the opening, in the studio look: one question rolls as a ball on two tracks. The upper track passes only the rule. The lower ball passes her payment, stops, turns to clay and falls off before the rule. Two half answers. */
(function () {
  var k = KIT, S = k.S, t = k.studio, z = k.o8, L = k.when, CLAY = '#C15E4A', HERE = { x: 186, y: 1000, z: 9.4 };
  var CUSTOMER = { pose: 'phone', top: '#4F9A94', topD: '#3E807B', hair: '#1F1B1A', cut: 'afro', skin: '#8A5F47', skinD: '#744D38', wears: 'cardigan', pants: '#2A3350', pantsD: '#212940' };
  var YA = 262, YB = 470, tilt = { rx: -22, ry: -7 }, P = function (x, y, q, more) { return Object.assign({ x: x, y: y, z: q || 0 }, tilt, more); };
  var TA = P(706, YA + 30, -20), TB = P(706, YB + 30, -20), ST = [P(620, YA - 48, -70), P(830, YA - 48, -70), P(620, YB - 48, -70), P(830, YB - 48, -70)];
  var ball = function (x, y, more) { return P(x, y + 4, 24, more); }, HA = [P(1092, YA - 46, 0), P(1092, YA + 20, 0)], HB = [P(1092, YB - 46, 0), P(1092, YB + 20, 0)], FELL = { x: 752, y: 612, z: 60, rx: -10, ry: -7, rz: 40 };
  S[1] = function () {
    var s = t.light(), off = { x: 0, y: 0, o: 0 }, g, o = { d: 40, r: 14, fs: 25 }, h = { d: 34, r: 14, fs: 24 };
    var B = function (id, c) { return t.solid(id, '', 46, 46, c, { d: 30, r: 23 }); };
    g = t.solid('h1ta', '', 608, 18, 'slate', { d: 84, r: 9 }) + t.solid('h1tb', '', 608, 18, 'slate', { d: 84, r: 9 }) + t.solid('h1s0', 'The rule', 172, 70, 'sky', o) + t.solid('h1s1', 'Her payment', 186, 70, 'slate', o) + t.solid('h1s2', 'Her payment', 186, 70, 'sky', o) + t.solid('h1s3', 'The rule', 172, 70, 'slate', o)
      + B('h1ba', 'blue') + B('h1bb', 'blue') + B('h1bx', 'clay') + t.solid('h1a0', 'Rule', 190, 58, 'mint', h) + t.solid('h1a1', 'Payment?', 190, 58, 'clay', h) + t.solid('h1b0', 'Rule?', 190, 58, 'clay', h) + t.solid('h1b1', 'Payment', 190, 58, 'mint', h);
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 6, wait: '@tells' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.says(330, 44, ['My payment failed.', 'Will you try it again?'], { on: 1, off: 5, wait: '@payment' }, { size: 30, tail: 34 }) + t.scene(g, { on: 0 }, 'cam1');
    s += t.words(400, YA + 62, 25, ['Your bot'], { on: 2, off: 6, wait: '@bot' }, '#66728C') + t.words(400, YB + 62, 25, ['The smarter bot'], { on: 3, off: 6, wait: '@smarter' }, '#66728C');
    s += t.stamp(820, 560, 'No such rule', { on: 4, off: 6, wait: '@tells' }, 4);
    s += t.words(620, YA + 60, 30, ['1 call'], { on: 5, off: 6, wait: '@one' }, '#2F6FE0') + t.words(620, YB + 60, 30, ['3 calls'], { on: 5, off: 6, wait: '@three' }, CLAY);
    s += t.name(84, 92, ['Agentic', 'RAG'], ['The model decides when,', 'where and how often to search'], { on: 6, wait: '@agentic' }, '@decides', 116) + t.promise(92, 480, [['How it works', '@works'], ['Where it goes wrong', '@wrong'], ['Which bot for which question', '@bot']], 7);
    var NA = [P(960, 196, 0, { s: 1.14 }), P(960, 274, 0, { s: 1.14 })], NB = [P(960, 420, 0, { s: 1.14 }), P(960, 498, 0, { s: 1.14 })], BA = ball(790, 232), BX = { x: 790, y: 462, z: 30, rx: -22, ry: -7 };
    var ALL = ['h1ta', 'h1tb', 'h1s0', 'h1s1', 'h1s2', 'h1s3', 'h1ba', 'h1bb', 'h1bx', 'h1a0', 'h1a1', 'h1b0', 'h1b1'];
    var ST1 = { h1ta: TA, h1s0: ST[0], h1s1: ST[1] }, state = [{ h1ta: TA }, { h1ta: TA, h1ba: ball(420, YA) }, Object.assign({ h1ba: ball(960, YA), h1a0: HA[0], h1a1: HA[1] }, ST1)];
    state[3] = Object.assign({ h1tb: TB, h1s2: ST[2], h1s3: ST[3], h1bb: ball(620, YB) }, state[2]); state[4] = Object.assign({}, state[3], { h1bb: 0, h1bx: FELL, h1b0: HB[0], h1b1: HB[1] }); state[5] = state[4]; state[6] = { h1a0: NA[0], h1a1: NA[1], h1b0: NB[0], h1b1: NB[1], h1ba: BA, h1bx: BX }; state[7] = state[6];
    function rest(n) { ALL.forEach(function (id) { t.move(id, false, [[0, state[n][id] || off]]); }); }
    var T = z.T, drop = function (id, p, a) { t.move(id, true, t.drop(p, a, 640, 170)); };
    var acts = {
      1: function () { var q = ball(420, YA), a = T(1, '@failed', 200); t.move('h1ta', true, t.slide(TA, 0, 700, 260)); t.move('h1ba', true, [[0, z.tiny(Object.assign({}, q, { y: q.y - 62 }))], [a, z.tiny(Object.assign({}, q, { y: q.y - 62 })), t.OUT], [a + 260, Object.assign({}, q, { y: q.y - 62 }), t.IN], [a + 600, q]]); t.sway('cam1', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.02, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { drop('h1s0', ST[0], 300); drop('h1s1', ST[1], 460); var a = T(2, '@searches', 0), b = T(2, '@never', 0); t.move('h1ba', true, [[0, ball(420, YA)], [a, ball(420, YA), t.IO], [a + 900, ball(620, YA), t.IO], [Math.max(a + 1300, b - 500), ball(620, YA), t.IO], [Math.max(a + 1300, b - 500) + 1000, ball(960, YA)]]); drop('h1a0', HA[0], T(2, '@rule', 0)); drop('h1a1', HA[1], T(2, '@payment', 0)); },
      3: function () { t.move('h1tb', true, t.slide(TB, 0, 640, 200)); drop('h1s2', ST[2], 400); drop('h1s3', ST[3], 560); var a = Math.max(1100, T(3, '@this', -300)); t.move('h1bb', true, [[0, Object.assign(ball(420, YB), { y: YB - 190, o: 0 })], [500, Object.assign(ball(420, YB), { y: YB - 190, o: 0 }), t.IN], [1000, ball(420, YB)], [a, ball(420, YB), t.IO], [a + 1000, ball(620, YB)]]); },
      4: function () { var a = T(4, '@stops', -300), p = ball(620, YB), q = ball(716, YB), K = [[0, p], [a, p, t.IO], [a + 620, q]]; t.move('h1bb', true, K.concat([[a + 621, z.tiny(q)]])); t.move('h1bx', true, [[0, z.tiny(q)], [a + 620, z.tiny(q)], [a + 621, q, t.IO], [a + 860, Object.assign({}, q, { x: 726, z: 90, rz: 14 }), t.IN], [a + 1360, FELL, t.OUT], [a + 1460, Object.assign({}, FELL, { y: FELL.y - 10 }), t.IN], [a + 1560, FELL]]); drop('h1b0', HB[0], T(4, '@rule', 0)); drop('h1b1', HB[1], a + 300); },
      5: function () { [['h1a1', HA[1]], ['h1b0', HB[0]]].forEach(function (q) { z.lift(q[0], q[1], T(5, '@half', -100)); }); },
      6: function () { var m = function (id, p, q) { t.move(id, true, [[0, p], [60, p, t.IO], [980, q]]); }; m('h1a0', HA[0], NA[0]); m('h1a1', HA[1], NA[1]); m('h1b0', HB[0], NB[0]); m('h1b1', HB[1], NB[1]); m('h1ba', ball(960, YA), BA); m('h1bx', FELL, BX); }
    };
    var go = {}; [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (n) { go[n] = function (mv) { rest(n); if (mv && acts[n]) acts[n](); }; });
    return { s: s, bare: 1, go: go };
  };
})();

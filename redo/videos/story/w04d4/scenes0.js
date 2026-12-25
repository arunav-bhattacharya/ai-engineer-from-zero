/* Step 1, the opening: the one right page stands under the answer. Page after page falls on it until the pile is high, and an old page turns to clay. The answer is wrong. Then the extra pages go away. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 392, H = 62, D = 150, N = 7;
  var PAGES = [['Late fee: $25', 'me'], ['Cards'], ['Passwords'], ['Contracts'], ['Old late fee: $35'], ['Refunds'], ['Holidays']], OLD = 4, J = [0, -9, 11, -6, 12, -10, 7], LEFT = ['Due dates', 'Instructions'];
  var CUSTOMER = { pose: 'phone', top: '#8A74A8', topD: '#75618F', hair: '#1F1A19', cut: 'short', skin: '#8A5C42', skinD: '#764C36', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var P = { x: 980, y: 0, ry: -32, rx: 4 }, y = function (i) { return 556 - i * (H + 3); }, FL = 600;
  // one thick page block with its words on the front
  function block(id, name, kind) {
    var c = t.KIND[kind || 'you'], i, s = '<div class="a d3" id="' + id + '" style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px;border-radius:17px">';
    var back = kind === 'hot' ? '#C9796A' : kind === 'me' ? '#6E9AE4' : '#DCE6F5', edge = kind ? c[3] : '#BFCEE8';
    for (i = D; i > 0; i -= 3) s += '<div class="lay" style="background:' + (i > D - 5 || i < 5 ? edge : back) + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="background:' + t.face(kind || 'you') + ';box-shadow:' + (kind ? 'inset 0 1.5px 0 rgba(255,255,255,.38)' : 'inset 0 0 0 1.3px rgba(150,170,205,.55)') + '"></div><div class="a row" style="inset:0;padding:0 26px;font-size:27px;font-weight:' + (kind ? 700 : 600) + ';color:' + c[4] + '"><span class="t">' + name + '</span>' + t.icon('doc', 29, kind ? '#fff' : '#9DB0D0') + '</div></div>';
  }

  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  S[1] = function () {
    var s = t.light(), hide = { x: 0, y: 0, o: 0 };
    s += t.person('b1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('b1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 6, wait: '@wrong' }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('b1f', 640, 100, .16) + PAGES.map(function (q, i) { return block('b1m' + i, q[0], q[1]); }).join('') + block('b1h', PAGES[OLD][0], 'hot') + LEFT.map(function (q, i) { return block('b1e' + i, q); }).join(''), { on: 0 }, 'b1s');
    s += t.says(306, 44, ['How much is', 'my late fee?'], { on: 1, off: 6, wait: '@asks' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 304, 176, 'Support app', { on: 1, off: 6, wait: '@gets' }, 1) + t.words(425, 270, 74, ['$25'], { on: 1, off: '4@thirty', wait: '@right' }) + t.sure(572, 286, { on: 1, off: '4@thirty', wait: '@answer' });
    s += t.words(425, 270, 74, ['$35'], { on: 4, off: 6, wait: '@thirty' }) + t.sure(572, 286, { on: 4, off: 6, wait: '@sure' }) + t.stamp(566, 172, 'Wrong', { on: 4, off: 6, wait: '@wrong' });
    s += t.note(500, 412, 'The same model', { on: 5, off: 6, wait: '@model' });
    s += t.note(P.x - 14, 622, 'What the model gets', { on: 2, off: 6, wait: '@sends' });
    s += t.name(84, 80, ['Context', 'engineering'], ['Choose the text that', 'the model gets'], { on: 6, wait: '@context' }, '@choose', 100);
    s += t.promise(92, 480, [['Pick the right pages', '@pick'], ['Shorten a long chat', '@shorten'], ['Find a mistake early', '@find']], 7);
    var at = function (i, slot, more) { return Object.assign({}, P, { x: P.x + J[i], y: y(slot === undefined ? i : slot) }, more); }, up = function (i) { return at(i, i, { y: y(i) - 260, z: 120, o: 0, rz: i % 2 ? 5 : -5 }); }, away = function (i) { return { x: 1500, y: y(i) - 60, z: 100, ry: -20, rz: 12, o: 0 }; };
    var LIES = { x: 632, y: 594, z: 60, ry: -14, rx: 30, rz: -6, s: .74 }, E = function (i) { return Object.assign({}, P, { x: P.x + (i ? -8 : 9), y: y(i + 1) }); }, E0 = function (i) { return Object.assign(E(i), { y: y(i + 1) - 240, z: 120, o: 0 }); };
    // n pages lie on the pile; hot: the old one is clay
    function pile(n, hot) { t.move('b1f', false, [[0, { x: P.x - 24, y: FL, z: -260 }]]); PAGES.forEach(function (q, i) { t.move('b1m' + i, false, [[0, i >= n || hot && i === OLD ? hide : at(i)]]); }); t.move('b1h', false, [[0, hot ? at(OLD) : hide]]); LEFT.forEach(function (q, i) { t.move('b1e' + i, false, [[0, hide]]); }); }
    function clean() { pile(1); t.move('b1h', false, [[0, LIES]]); LEFT.forEach(function (q, i) { t.move('b1e' + i, false, [[0, E(i)]]); }); }
    function drop(mv, i, a) { var v = at(i); t.move('b1m' + i, mv, [[0, up(i)], [a, up(i), t.IN], [a + 430, v, t.OUT], [a + 530, Object.assign({}, v, { y: v.y - 8 }), t.IN], [a + 640, v]]); }
    return { s: s, bare: 1, go: {
      0: function () { pile(1); t.move('b1m0', false, [[0, Object.assign(at(0), { ry: -58, z: -120, x: 1030 })]]); },
      1: function (mv) {
        pile(1); t.move('b1m0', mv, [[0, Object.assign(at(0), { ry: -58, z: -120, x: 1030 }), t.OUT], [1500, at(0)]]); var a = L(1, '@right', -100);
        if (mv) t.move('b1m0', true, [[0, Object.assign(at(0), { ry: -58, z: -120, x: 1030 }), t.OUT], [1500, at(0)], [a, at(0), t.IO], [a + 350, Object.assign(at(0), { z: 70, y: y(0) - 16 }), t.IO], [a + 900, at(0)]]);
        if (mv) { t.sway('b1s', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['b1p', 'b1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { pile(4); var a = L(2, '@sends', -200), b = Math.max(a + 900, L(2, '@whole', 0)); [a, (a + b) / 2, b].forEach(function (q, j) { drop(mv, j + 1, q); }); },
      3: function (mv) { pile(7); var a = L(3, '@old', -300); drop(mv, OLD, a); drop(mv, 5, Math.max(a + 900, L(3, '@fee', -500))); drop(mv, 6, Math.max(a + 1700, L(3, '@last', 0))); },
      4: function (mv) { pile(7, 1); var a = L(4, '@thirty', -200), v = at(OLD), way = [[0, v], [a, v, t.IO], [a + 380, t.on(v, { x: 0, y: 0, z: 74 }), t.IO], [a + 1000, t.on(v, { x: 0, y: 0, z: 26 })]]; t.move('b1h', false, [[0, way[3][1]]]); if (mv) { t.move('b1m' + OLD, true, way); t.tint('b1m' + OLD, 'b1h', way, a, 360); } },
      5: function (mv) { pile(7, 1); var out = t.on(at(OLD), { x: 0, y: 0, z: 26 }); t.move('b1h', false, [[0, out]]); var a = L(5, '@text', 0); PAGES.forEach(function (q, i) { if (i === OLD) return; var b = a + i * 110; t.move('b1m' + i, mv, [[0, at(i)], [b, at(i), t.IO], [b + 260, t.on(at(i), { x: 0, y: 0, z: 34 }), t.IO], [b + 620, at(i)]]); }); },
      6: function (mv) {
        clean(); var out = t.on(at(OLD), { x: 0, y: 0, z: 26 });
        [6, 5, 3, 2, 1].forEach(function (i, j) { var a = 80 + j * 190; t.move('b1m' + i, mv, [[0, at(i)], [a, at(i), t.IN], [a + 620, away(i)]]); });
        t.move('b1h', mv, [[0, out], [360, out, t.IO], [760, { x: 800, y: 260, z: 220, ry: -20, rz: -10, s: .9 }, t.IN], [1320, LIES, t.OUT], [1440, Object.assign({}, LIES, { y: LIES.y - 14, rx: 24 }), t.IN], [1560, LIES]]);
        LEFT.forEach(function (q, i) { var a = 1700 + i * 420; t.move('b1e' + i, mv, [[0, E0(i)], [a, E0(i), t.IN], [a + 430, E(i), t.OUT], [a + 530, Object.assign(E(i), { y: E(i).y - 8 }), t.IN], [a + 640, E(i)]]); });
      },
      7: clean
    } };
  };
})();

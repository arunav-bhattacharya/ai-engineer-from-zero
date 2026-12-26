/* Step 1, the opening, in the studio look: a white page like a page on GitHub stands there with one number. The minute of Kate runs down, and at zero the page falls on its back and turns to clay.
   Then a new page stands up, and four blocks slide into it. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 400, H = 400, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 320, z: -160, ry: -60, rx: 3 }, A = { x: 956, y: 320, ry: -28, rx: 3, s: .96 }, C = { x: 934, y: 316, ry: -24, rx: 3, s: 1 };
  var KATE = { pose: 'phone', top: '#4E7F86', topD: '#3E676D', hair: '#B98B4E', cut: 'bun', skin: '#EBC3A2', skinD: '#D3A683', glasses: 1, pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var bar = function (y, w, c) { return a(-W / 2 + 32, y, w, 13, 'border-radius:7px;transform:translateZ(1px);background:' + c); };
  function page(kind) {      // old: one number. hot: the same as clay. new: empty, with places for the four blocks
    var s = '', i, hot = kind === 'hot', c = hot ? ['#8E4636', '#C9705A'] : ['#9DB2D3', '#C6D5EC'];
    for (i = -34; i <= 0; i += 2) s += a(-W / 2, -H / 2, W, H, 'border-radius:26px;background:' + (i < -31 ? c[0] : c[1]) + ';transform:translateZ(' + i + 'px)');
    s += a(-W / 2, -H / 2, W, H, 'border-radius:26px;overflow:hidden;transform:translateZ(.6px);background:' + (hot ? 'linear-gradient(160deg,#D98470,#BB5F49)' : '#FFFFFF') + ';box-shadow:inset 0 0 0 1.8px ' + (hot ? '#A9523F' : '#B9C9E3'), a(0, 0, W, 58, 'background:' + (hot ? 'rgba(70,20,10,.22)' : '#EEF3FB')) + a(22, 14, 340, 34, 'font-size:24px;font-weight:650;white-space:nowrap;color:' + (hot ? '#fff' : '#22304F'), '<span class="dg">zoe / bill-helper</span>'));
    var ink = hot ? 'rgba(255,255,255,.35)' : '#DDE4F0';
    s += a(-W / 2 + 32, -H / 2 + 78, 336, 40, 'font-size:27px;font-weight:700;white-space:nowrap;transform:translateZ(1px);color:' + (hot ? '#fff' : '#22304F'), '<span class="dg">README</span>');
    if (kind === 'new') return s;
    s += a(-W / 2 + 32, -34, 336, 60, 'font-size:36px;font-weight:700;letter-spacing:-.02em;white-space:nowrap;transform:translateZ(1px);color:' + (hot ? '#fff' : '#2F6FD6'), '<span class="dg">Accuracy: 92%</span>');
    [[-64, 250], [44, 336], [70, 300], [96, 326], [122, 190], [152, 310]].forEach(function (q) { s += bar(q[0], q[1], ink); });
    return s;
  }
  var B4 = [['What it is', 'sky'], ['92%: of how many?', 'x'], ['What breaks it', 'x'], ['How to start it', 'x']];
  S[1] = function () {
    var s = t.light(), F = { fs: 26, h: 58, w: 336, r: 18, d: 14, pad: 10 };
    s += t.person('c1p', KATE, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, KATE, { mood: 'sad' }), { on: 3, off: 5, wait: '@what' }, HERE);
    s += t.tag(124, 604, 'Kate', '', { on: 1, off: 5, wait: '@kate' });
    s += t.scene(t.shade('c1g', 520, 84, .13) + t.card('c1d', 'Read on, or close?', Object.assign({}, F, { kind: 'me' })) + '<div class="a d3" id="c1w" style="left:0;top:0">' + page('old') + '</div><div class="a d3" id="c1h" style="left:0;top:0">' + page('hot') + '</div><div class="a d3" id="c1n" style="left:0;top:0">' + page('new') + '</div>' + B4.map(function (q, i) { return t.card('c1b' + i, ['What it is', 'How good, of how many', 'What breaks it', 'How to start it'][i], Object.assign({}, F, i === 1 ? { kind: 'me' } : {})); }).join(''), { on: 0 }, 'c1c');
    s += t.sheet(330, 58, 300, 176, 'The minute of Kate', { on: 2, off: 5, wait: '@one' }, 0) + t.words(361, 160, 58, ['0:60'], { on: 2, off: '2@run', wait: '@one' }) + t.words(361, 160, 58, ['0:31'], { on: 2, off: 3, wait: '@run' }) + t.words(361, 160, 58, ['0:09'], { on: 3, off: 4, wait: 0 }) + t.words(361, 160, 58, ['0:00'], { on: 4, off: 5, wait: 0 });
    s += t.says(410, 268, ['92% of what?'], { on: 3, off: 5, wait: '@what' }, { size: 30, tail: 34 }) + t.stamp(560, 420, 'Closed', { on: 4, off: 5, wait: '@closes' });
    s += t.name(84, 118, ['README'], ['The first page of each project'], { on: 5, wait: '@readme' }, '@first', 118);
    s += t.promise(92, 482, [['What you built', '@built'], ['How good it is', '@good'], ['Where it fails', '@fails']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 646, z: -300 }; }, LIE = { x: 950, y: 520, z: -10, rx: 74, ry: 0, rz: -7, s: .92 }, tiny = function (p) { return Object.assign({}, p, { s: .001 }); };
    var IN = function (i) { return t.on(C, { x: 0, y: -40 + i * 66, z: 18 }); };
    function rest(P, m) { t.move('c1w', false, [[0, m === 0 ? P : NO]]); t.move('c1h', false, [[0, m === 1 ? LIE : NO]]); t.move('c1n', false, [[0, m > 1 ? C : NO]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1d', false, [[0, m === 2 ? IN(1) : NO]]); B4.forEach(function (q, i) { t.move('c1b' + i, false, [[0, m === 3 ? IN(i) : NO]]); }); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('c1w', mv, [[0, A0, t.OUT], [1600, A]]); if (!mv) return;
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function () { rest(A, 0); },
      3: function (mv) { rest(A, 0); var b = L(3, '@ninety', 200); t.move('c1w', mv, [[0, A], [b, A, t.IO], [b + 500, Object.assign({}, A, { z: 70, ry: -20 }), t.IO], [b + 2200, Object.assign({}, A, { z: 70, ry: -20 }), t.IO], [b + 2800, A]]); },
      4: function (mv) {      // the page falls on its back, and it is clay before it lands
        rest(A, 1); if (!mv) return; var b = Math.max(L(4, '@closes', 100), 60), T1 = Object.assign({}, A, { rx: 22, y: A.y + 40, ry: -20 });
        t.move('c1w', true, [[0, A, t.IN], [b, A, t.IN], [b + 260, T1], [b + 272, tiny(T1)]]); t.move('c1h', true, [[0, tiny(T1)], [b + 260, tiny(T1)], [b + 272, T1, t.IN], [b + 640, LIE, t.OUT], [b + 760, Object.assign({}, LIE, { y: LIE.y - 12, rx: 71 }), t.IN], [b + 880, LIE]]);
      },
      5: function (mv) { rest(C, 2); if (!mv) return; var UP = Object.assign({}, C, { rx: 74, y: 520, ry: 0 }); t.move('c1h', true, [[0, LIE, t.IN], [420, tiny(LIE)]]); t.move('c1n', true, [[0, tiny(UP)], [500, tiny(UP)], [620, UP, t.OUT], [1500, Object.assign({}, C, { rx: -4 }), t.IO], [1800, C]]); var b = Math.max(L(5, '@decide', 300), 2000), G = t.on(C, { x: 460, y: 26, z: 90 }); t.move('c1d', true, [[0, tiny(G)], [b, tiny(G)], [b + 120, G, t.OUT], [b + 760, IN(1)]]); },
      6: function (mv) { rest(C, 3); if (!mv) return; t.move('c1d', true, [[0, IN(1), t.IN], [320, tiny(IN(1))]]); B4.forEach(function (q, i) { var b = L(6, ['@built', '@good', '@fails', '@fails'][i], i === 3 ? -500 : 200), G = t.on(C, { x: 460, y: -40 + i * 66, z: 90 }); t.move('c1b' + i, true, [[0, tiny(G)], [b, tiny(G)], [b + 120, G, t.OUT], [b + 760, IN(i)]]); }); }
    } };
  };
})();

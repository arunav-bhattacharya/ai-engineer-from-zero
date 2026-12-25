/* Step 1, the opening, in the studio look: a closed box is the framework. It sends one question, the yes flies in, and the same question comes out again and turns to clay.
   Then the front goes up: inside stand the lines of one step, and a marker jumps from the pause back to the first line. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 420, H = 350, D = 100, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 300, z: -160, ry: -62, rx: 3 }, A = { x: 950, y: 306, ry: -32, rx: 3, s: .94 }, C = { x: 940, y: 306, ry: -26, rx: 3, s: .98 };
  var CUSTOMER = { pose: 'phone', top: '#B07F6B', topD: '#93664F', hair: '#24201F', cut: 'bob', skin: '#D9A886', skinD: '#BF8D6B', pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var word = function (y, z, w, s, c, z3) { return a(-W / 2, y, W, 40, 'text-align:center;white-space:nowrap;font-size:' + z + 'px;font-weight:' + w + ';color:' + c + ';transform:translateZ(' + (z3 || 1) + 'px)', '<span class="dg">' + s + '</span>'); };
  // the box: a deep frame with a floor inside, and a front that can go up
  function box() {
    var s = '', i; for (i = -D; i < 0; i += 2) s += a(-W / 2, -H / 2, W, H, 'box-sizing:border-box;border-radius:42px;' + (i < -D + 4 ? 'background:#E3ECFA;' : '') + 'border:22px solid ' + (i < -D + 4 ? '#9DB6DE' : '#C3D3EC') + ';transform:translateZ(' + i + 'px)');
    s += a(-W / 2, -H / 2, W, H, 'box-sizing:border-box;border-radius:42px;border:22px solid #EDF3FC;box-shadow:inset 0 0 0 1.8px #8FA9D3,0 0 0 1.8px #8FA9D3;transform:translateZ(0)');
    [['send()', -92], ['wait()', -8], ['go on', 76]].forEach(function (l, i) { for (var z = 0; z < 18; z += 2) s += a(-86, l[1] - 32, 220, 64, 'border-radius:16px;transform:translateZ(' + (-70 + z) + 'px);background:' + (z > 15 ? 'linear-gradient(170deg,#FFFFFF,#E9F0FB)' : '#B5C7E4')); s += a(-86, l[1] - 18, 220, 40, 'text-align:center;font-size:27px;font-weight:650;color:#1F2A44;transform:translateZ(-50px)', '<span class="dg">' + (i + 1) + '. ' + l[0] + '</span>'); });
    return s;
  }
  var front = function () { var s = '', i; for (i = 0; i < 14; i += 2) s += a(-W / 2, -H / 2, W, H, 'border-radius:42px;transform:translateZ(' + (2 + i) + 'px);background:' + (i > 11 ? 'linear-gradient(150deg,#FFFFFF 0%,#F2F6FD 50%,#DDE7F7 100%);box-shadow:inset 0 0 0 1.8px #A9BDE0' : '#B5C7E4')); return s + word(-46, 34, 700, 'Framework', '#22304F', 16) + word(10, 25, 500, 'agent in one import', '#4A5670', 16); };
  S[1] = function () {
    var s = t.light(), F = { fs: 26, h: 66, r: 22, d: 14, pad: 22 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: 0 }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 540, 84, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + box() + '<div class="a d3" id="c1f" style="left:0;top:0">' + front() + '</div><div class="a d3" id="c1m" style="left:0;top:0">' + a(-26, -26, 52, 52, 'border-radius:50%;background:linear-gradient(150deg,#5B91E6,#2F5CB0);transform:translateZ(0)') + '</div></div>' + t.card('c1a', 'Pay $84.20?', Object.assign({}, F, { kind: 'me' })) + t.card('c1b', 'Pay $84.20?', Object.assign({}, F, { kind: 'me' })) + t.card('c1x', 'Pay $84.20?', Object.assign({}, F, { kind: 'hot' })) + t.card('c1y', 'Yes', F), { on: 0 }, 'c1c');
    s += t.sheet(330, 58, 330, 132, 'Your bill app', { on: 1, off: 5, wait: '@message' }, 0) + t.words(361, 122, 32, ['Pay $84.20 to City Power?'.replace(' to City Power', '')], { on: 1, off: 5, wait: '@pay' });
    s += t.says(410, 222, ['Yes'], { on: 2, off: 5, wait: '@yes' }, { size: 32, tail: 30 });
    s += t.sheet(330, 326, 330, 132, 'Your bill app', { on: 2, off: 5, wait: '@same' }, 0) + t.words(361, 390, 32, ['Pay $84.20?'], { on: 2, off: 5, wait: '@same+200' }) + t.stamp(566, 304, 'Again', { on: 2, off: 5, wait: '@again' });
    s += t.says(410, 492, ['Did it work?'], { on: 3, off: 5, wait: '@work' }, { size: 30, tail: 34 });
    s += t.sheet(700, 520, 330, 118, 'Support team', { on: 3, off: 5, wait: '@support' }, 0) + t.words(731, 584, 30, ['A call comes in'], { on: 3, off: 5, wait: '@support' });
    s += t.name(84, 96, ['Agent', 'frameworks'], ['An agent in a few lines,', 'and choices that you do not see'], { on: 5, wait: '@framework' }, '@lines', 96);
    s += t.promise(92, 482, [['What they do', '@do'], ['What they hide', '@hide'], ['When you need none', '@none']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 640, z: -300 }; }, on = function (P, x, y, z, s) { return Object.assign(t.on(P, { x: x, y: y, z: z }), { s: s === undefined ? .96 : s }); };
    var FA = on(A, -40, -96, 230, 1), FB = on(A, -30, 120, 250, 1), OPEN = { x: 0, y: -330, z: 0, s: .001 }, SHUT = { x: 0, y: 0, z: 0 }, M = function (i) { return { x: -134, y: -92 + i * 84, z: -44 }; }, HID = { x: -134, y: -92, z: -44, s: .001 };
    function rest(P, q, open, m) { t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1f', false, [[0, open ? OPEN : SHUT]]); t.move('c1m', false, [[0, m === undefined ? HID : M(m)]]); t.move('c1a', false, [[0, q > 0 && q < 3 ? FA : NO]]); t.move('c1b', false, [[0, NO]]); t.move('c1x', false, [[0, q === 2 ? FB : NO]]); t.move('c1y', false, [[0, NO]]); }
    var out = function (id, mv, b, P, to) { var IN = on(P, 0, 0, 30, .001); t.move(id, mv, [[0, IN], [b, IN, t.OUT], [b + 700, Object.assign({}, to, { s: 1.06 }), t.IO], [b + 1100, to]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 1); t.move('c1w', mv, [[0, A0, t.OUT], [1500, A]]); if (!mv) return; out('c1a', true, Math.max(1500, L(1, '@message', 200)), A, FA);
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) {      // the yes flies into the box, the box shakes, and the same question comes out again
        rest(A, 2); if (!mv) return; var b = Math.max(L(2, '@yes', 0), 0), e = L(2, '@same', 300), Y0 = on(A, -260, 60, 300, .001), Y1 = on(A, -120, 30, 220, 1), Y2 = on(A, 0, 0, 24, .3);
        t.move('c1y', true, [[0, Y0], [b, Y0, t.OUT], [b + 300, Y1, t.IN], [b + 1000, Y2], [b + 1012, Object.assign({}, Y2, { s: .001 })]]);
        t.move('c1w', true, [[0, A], [e - 380, A], [e - 280, Object.assign({}, A, { x: A.x + 8, rz: 1 })], [e - 180, Object.assign({}, A, { x: A.x - 7, rz: -.9 })], [e - 80, Object.assign({}, A, { x: A.x + 4 })], [e, A]]);
        var IN = on(A, 0, 0, 30, .001), way = [[0, IN], [e, IN, t.OUT], [e + 700, Object.assign({}, FB, { s: 1.06 }), t.IO], [e + 1100, FB]]; t.move('c1b', true, way); t.tint('c1b', 'c1x', way, e + 760, 260);
      },
      3: function () { rest(A, 2); },
      4: function (mv) {      // the front goes up, and the marker jumps from the pause to the first line
        rest(A, 2, 1, 0); if (!mv) return; var b = Math.max(L(4, '@framework', 500), 200), g = L(4, '@starts', 200);
        t.move('c1f', true, [[0, SHUT], [b, SHUT, t.IN], [b + 700, { x: 0, y: -300, z: 20, rx: 24 }], [b + 820, OPEN]]); g = Math.max(g, b + 900);
        t.move('c1m', true, [[0, HID], [b + 300, HID, t.OUT], [b + 520, M(0), t.IO], [g, M(1), t.IO], [g + 350, { x: -190, y: -50, z: 40 }, t.IO], [g + 800, M(0)]]);
      },
      5: function (mv) { rest(C, 0, 1, 0); if (!mv) return; t.move('c1w', true, [[0, A, t.IO], [1000, C]]); [['c1a', FA], ['c1x', FB]].forEach(function (q) { t.move(q[0], true, [[0, q[1], t.IN], [420, Object.assign({}, q[1], { y: q[1].y + 380, s: .001 })]]); });
        t.move('c1m', true, [[0, M(0)], [1500, M(0), t.IO], [2100, M(1)], [2700, M(1), t.IO], [3050, { x: -190, y: -50, z: 40 }, t.IO], [3500, M(0)]]); },
      6: function (mv) { rest(C, 0, 1, 0); t.move('c1m', mv, [[0, M(0)], [900, M(0), t.IO], [1500, M(1)], [2500, M(1), t.IO], [2850, { x: -190, y: -50, z: 40 }, t.IO], [3300, M(0)]]); }
    } };
  };
})();

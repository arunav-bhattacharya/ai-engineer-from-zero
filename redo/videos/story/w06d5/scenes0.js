/* Step 1, the opening: a gripper on a rail is the search. It goes past the new help page, takes the old one, which turns to clay, and lays it down for the model. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, PW = 226, PH = 290, D = 34;
  var A0 = { x: 990, y: 336, z: -180, ry: -58, rx: 3, s: .96 }, A = { x: 936, y: 330, ry: -30, rx: 3, s: .98 };
  // places on the rail: the gripper at the left end, over the new page, over the old page. HU: high, HD: at the upper edge of a page
  var XL = -250, XN = -118, XO = 158, HU = -204, HD = -140, PY = 48, F = { x: 566, y: 550, z: 40, rx: 48, rz: -6, s: .66 };
  var CUSTOMER = { pose: 'phone', top: '#5E9698', topD: '#4C7F81', hair: '#7A4B32', cut: 'bun', skin: '#E2B596', skinD: '#C99A7C', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  function solid(id, w, h, r, d, c, html, at) { var i, s = '<div class="a d3"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + ((at ? at[0] : 0) - w / 2) + 'px;top:' + ((at ? at[1] : 0) - h / 2) + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">'; for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + t.face(c) + ';box-shadow:inset 0 0 0 1.3px ' + (c[0] === '#FFFFFF' ? 'rgba(150,170,205,.55)' : 'rgba(255,255,255,.3)') + '"></div><div class="a" style="inset:0;color:' + c[4] + '">' + html + '</div></div>'; }
  var WHITE = ['#FFFFFF', '#FDFEFF', '#EEF3FB', '#B4C4DF', '#1B2438'], RAIL = ['#F4F8FE', '#DCE7F8', '#C3D4EE', '#97AED3', '#1B2438'];
  function page(id, c, name, hour, pale) { var q = '<div class="a t" style="left:26px;top:20px;font-size:31px;font-weight:600;opacity:.86">' + name + '</div><div class="a t" style="left:24px;top:66px;font-size:66px;font-weight:750;letter-spacing:-.04em;white-space:nowrap">' + hour + '</div>' + [170, 150, 164, 96].map(function (w, i) { return '<div class="a" style="left:26px;top:' + (170 + i * 25) + 'px;width:' + w + 'px;height:11px;border-radius:6px;background:' + pale + '"></div>'; }).join(''); return solid(id, PW, PH, 26, D, c, q); }
  S[1] = function () {
    var ME = t.KIND.me, s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 6, wait: '@late' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene('<div class="a" id="c1z"></div>' + t.shade('c1f', 720, 110, .15) + solid('c1r', 660, 40, 20, 40, RAIL, '') + page('c1n', ME, 'New page', '6 pm', 'rgba(255,255,255,.42)') + page('c1o', WHITE, 'Old page', '8 pm', '#D5E0F1') + t.shade('c1g', 240, 60, .16) + page('c1k', t.KIND.hot, 'Old page', '8 pm', 'rgba(255,255,255,.42)')
      + '<div class="a d3" id="c1y" style="left:0;top:0;width:0;height:0">' + solid('', 20, 330, 8, 16, RAIL, '', [0, -180]) + solid('', 22, 58, 9, 16, RAIL, '', [-52, 34]) + solid('', 22, 58, 9, 16, RAIL, '', [52, 34]) + solid('', 138, 48, 18, 26, WHITE, '<div class="a t" style="inset:0;text-align:center;line-height:46px;font-size:25px;font-weight:700">Search</div>', [0, 0]) + '</div>', { on: 0 }, 'c1c');
    s += t.says(326, 44, ['Until when', 'can I pay today?'], { on: 1, off: 6, wait: '@asks' }, { size: 30, tail: 34 });
    s += t.sheet(376, 202, 300, 186, 'Support bot', { on: 2, off: 6, wait: '@model' }, 1) + t.words(407, 268, 50, ['. . .'], { on: 2, off: 4, wait: '@writes' });
    s += t.words(407, 282, 50, ['Until 8 pm'], { on: 4, off: 6, wait: '@eight' });
    s += t.sure(604, 214, { on: 5, off: 6, wait: '@sure' });
    s += t.stamp(500, 354, 'Too late', { on: 4, off: 6, wait: '@late' }, -4);
    s += t.log(394, 418, 'bot.log: 0 errors', { on: 5, off: 6, wait: '@error' });
    s += t.name(84, 76, ['Where', 'RAG breaks'], ['A search finds the text,', 'a model writes the answer'], { on: 6, wait: '@rag' }, '@search', 100);
    s += t.says(92, 440, ['The model writes: 8 pm'], { on: 6, off: 8, wait: '@writes' }, { size: 28, kind: 'you', tail: 0 });
    s += t.promise(92, 440, [['Find the place', '@find'], ['Repair it', '@repair'], ['Test it', '@test']], 8);
    var hide = [0, { x: 0, y: 0, o: 0 }], P = function (Q, x, y, z) { return t.on(Q, { x: x, y: y, z: z || 0 }); }, foot = function (Q) { return { x: 640 + (Q.x - 640) * 1.2, y: 640, z: -300, s: 1.1 }; }, under = { x: F.x + 4, y: F.y + 40, z: 0 };
    var G = function (Q, x, y, z) { return P(Q, x, y, (z || 0) + 2); }, FX = Object.assign({}, F);
    // the rail and the pages at rest. old: 1 = the old page stands, 0 = it lies on the floor in clay
    function rest(Q, gx, old) { t.move('c1r', false, [[0, P(Q, -20, -262, -26)]]); t.move('c1n', false, [[0, P(Q, XN, PY)]]); t.move('c1f', false, [[0, foot(Q)]]); t.move('c1y', false, [[0, G(Q, gx, HU)]]); t.move('c1o', false, [old ? [0, P(Q, XO, PY)] : hide]); t.move('c1k', false, [old ? hide : [0, FX]]); t.move('c1g', false, [old ? hide : [0, under]]); }
    function lift(mv, a) { t.move('c1k', mv, [[0, FX], [a, FX, t.IO], [a + 320, Object.assign({}, FX, { y: FX.y - 26, z: 130, rx: 32, rz: FX.rz + 3 }), t.IO], [a + 900, FX]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, XL, 1); },
      1: function (mv) {
        rest(A, XL, 1); [['c1r', -20, -262, -26], ['c1n', XN, PY, 0], ['c1o', XO, PY, 0], ['c1y', XL, HU, 2]].forEach(function (q) { var K = [[0, P(A0, q[1], q[2], q[3])]]; [.2, .4, .6, .8, 1].forEach(function (f) { var e = 1 - Math.pow(1 - f, 2.4), Q = {}; ['x', 'y', 'z', 'ry', 'rx', 's'].forEach(function (c) { Q[c] = (A0[c] || 0) + ((A[c] || 0) - (A0[c] || 0)) * e; }); K.push([1700 * f, P(Q, q[1], q[2], q[3])]); }); t.move(q[0], mv, K); });
        t.move('c1f', mv, [[0, Object.assign(foot(A0), { s: .8 }), t.OUT], [1700, foot(A)]]);
        if (mv) { t.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, XL, 1); var a = L(2, '@search', -200); t.move('c1y', mv, [[0, G(A, XL, HU)], [a, G(A, XL, HU), t.IO], [a + 900, G(A, XO, HU), t.IO], [a + 1900, G(A, XL, HU)]]); },
      3: function (mv) {
        rest(A, XO, 0); var n = L(3, '@says', 0), g = L(3, '@goes', 0), b = Math.max(g + 1500, L(3, '@brings', -350)), c = b + 420, e = c + 850, Z = 120;
        // it stops over the new page, goes past it, takes the old one, and lays it down at the front
        t.move('c1y', mv, [[0, G(A, XL, HU)], [n - 300, G(A, XL, HU), t.IO], [n + 300, G(A, XN, HU)], [g - 100, G(A, XN, HU), t.IO], [g + 700, G(A, XO, HU), t.IO], [g + 1150, G(A, XO, HD), t.IO], [b - 60, G(A, XO, HD), t.IO], [c, G(A, XO, HU - 6, Z), t.IO], [e, G(A, -210, HU - 6, Z)], [e + 260, G(A, -210, HU - 6, Z), t.IO], [e + 1200, G(A, XO, HU)]]);
        var O = P(A, XO, PY), way = [[0, O], [b - 60, O, t.IO], [c, P(A, XO, PY - 70, Z), t.IO], [e, P(A, -210, PY - 70, Z), t.IN], [e + 480, { x: 640, y: 470, z: 130, rx: 24, ry: -10, rz: -10, s: .84 }, t.OUT], [e + 800, FX]];
        if (mv) { t.move('c1o', true, way.slice(0, 3).concat([[c + 1, { x: -3000, y: 0 }]])); t.tint('c1z', 'c1k', way, g + 1150, Math.max(200, c - g - 1180)); t.move('c1g', true, [[0, Object.assign({ o: 0 }, under, { s: .6 })], [e + 200, Object.assign({ o: 0 }, under, { s: .6 }), t.IN], [e + 800, under]]); }
      },
      4: function (mv) { rest(A, XO, 0); lift(mv, L(4, '@eight', -100)); },
      5: function (mv) { rest(A, XO, 0); lift(mv, L(5, '@same', 0)); },
      6: function (mv) { slide(mv); },
      7: function (mv) { rest(A, XO, 0); lay(FC); up(mv, L(7, '@wrong', -100)); },
      8: function () { rest(A, XO, 0); lay(FC); }
    } };
    function lay(Q) { t.move('c1k', false, [[0, Q]]); t.move('c1g', false, [[0, Object.assign({}, under, { x: Q.x + 4 })]]); }
    function up(mv, a) { t.move('c1k', mv, [[0, FC], [a, FC, t.IO], [a + 320, Object.assign({}, FC, { y: FC.y - 26, z: 130, rx: 32, rz: FC.rz + 3 }), t.IO], [a + 900, FC]]); }
    function slide(mv) { rest(A, XO, 0); t.move('c1k', mv, [[0, FX], [330, FX, t.IO], [1380, FC]]); t.move('c1g', mv, [[0, under], [330, under, t.IO], [1380, Object.assign({}, under, { x: FC.x + 4 })]]); }
  };
  var FC = { x: 650, y: 556, z: 40, rx: 48, rz: -6, s: .7 };
})();

/* Step 1, the opening, in the studio look: a thick white board with the name and the date of Sam. An eraser of clay wipes it clean after the first message, so the bot sees only the last question and says a wrong name.
   Then the eraser falls to the floor, and the full list of messages stands on the board. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 446, H = 470, D = 88, X0 = -W / 2, AW = W - 48, AH = 352, AT = -H / 2 + 64;      // AW, AH, AT: the place to write, its size and its upper edge
  var A0 = { x: 1010, y: 312, z: -160, ry: -62, rx: 3 }, A = { x: 976, y: 310, ry: -34, rx: 3, s: .96 }, C = { x: 976, y: 310, ry: -34, rx: 3, s: .98 };
  var SAM = { pose: 'phone', top: '#4F8F83', topD: '#3F756B', hair: '#7A4B2E', cut: 'short', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var a = function (x, y, w, h, more, s, id) { return '<div class="a"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var ink = function (id, y, s, z) { return a(0, y, AW, 64, 'text-align:center;white-space:nowrap;line-height:64px;font-size:' + z + 'px;font-weight:700;letter-spacing:-.02em;color:#22417E', '<span class="t">' + s + '</span>', id); };
  function body() {
    var s = '', i, slab = function (z, bg, more) { return a(X0, -H / 2, W, H, 'border-radius:40px;background:' + bg + ';transform:translateZ(' + z + 'px);' + (more || '')); };
    [-150, 110].forEach(function (x) { for (i = D - 14; i > 14; i -= 4) s += a(x, H / 2 - 24, 40, 62, 'border-radius:14px;background:#C3D1E9;transform:translateZ(' + -i + 'px)'); s += a(x, H / 2 - 24, 40, 62, 'border-radius:14px;background:linear-gradient(180deg,#C9D7EE,#E3EBF7);transform:translateZ(-14px)'); });
    for (i = D; i > 0; i -= 2) s += slab(-i, i > D - 5 ? '#AFC1E0' : '#D3DFF1');
    s += slab(0, 'linear-gradient(150deg,#FFFFFF 0%,#FBFCFF 48%,#E6EDF8 100%)', 'box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.72)') + a(X0, -H / 2 + 17, W, 34, 'text-align:center;font-size:25px;font-weight:650;color:#22304F;transform:translateZ(1px)', '<span class="t">What the bot can see</span>');
    // the place to write. What stands on it goes away behind the clean part that comes with the eraser
    s += a(X0 + 24, AT, AW, AH, 'border-radius:24px;overflow:hidden;transform:translateZ(2px);background:linear-gradient(180deg,#E2EAF7 0%,#F1F5FC 14%,#F6F9FE 100%)', ink('c1a', 92, 'Name: Sam', 48) + ink('c1b', 178, 'Bill: the 20th', 48) + a(0, 0, AW, AH, 'background:linear-gradient(180deg,#E2EAF7 0%,#F1F5FC 14%,#F6F9FE 100%)', '<div class="a" style="left:34px;top:112px;width:330px;height:26px;border-radius:13px;background:rgba(140,166,212,.13);transform:rotate(-3deg)"></div><div class="a" style="left:28px;top:206px;width:338px;height:26px;border-radius:13px;background:rgba(140,166,212,.13);transform:rotate(2deg)"></div>', 'c1n') + ink('c1q', 144, 'What is my name?', 42)) + a(X0 + 24, AT, AW, AH, 'border-radius:24px;box-shadow:inset 0 0 0 1.5px rgba(130,156,202,.5);transform:translateZ(3px)');
    for (i = 0; i < 30; i += 2) s += a(X0 + 18, H / 2 - 50, W - 36, 18, 'border-radius:9px;background:#B5C6E3;transform:translateZ(' + i + 'px)');
    return s + a(X0 + 18, H / 2 - 50, W - 36, 18, 'border-radius:9px;background:linear-gradient(180deg,#E3EBF7,#CBD8EE);transform:translateZ(30px)');
  }
  var eraser = function (id) { var s = '', i, b = function (z, bg) { return a(-37, -112, 74, 224, 'border-radius:22px;background:' + bg + ';transform:translateZ(' + z + 'px)'); }; for (i = 0; i < 12; i += 2) s += b(i, '#DDE6F4'); for (; i < 42; i += 2) s += b(i, '#A14B3A'); return '<div class="a d3" id="' + id + '" style="left:0;top:0">' + s + b(42, t.face('hot')) + a(-5, -60, 10, 120, 'border-radius:5px;background:rgba(255,255,255,.4);transform:translateZ(43px)') + '</div>'; };
  S[1] = function () {
    var s = t.light(), LINE = [['My name is Sam', 'me', 'Sam'], ['Thank you, Sam', 'you', 'Bot'], ['What is my name?', 'me', 'Sam']], ROW = function (i) { return { x: 34, y: AT + 66 + i * 108, z: 16 }; }, WHO = function (i) { return { x: -158, y: AT + 66 + i * 108, z: 22 }; };
    s += t.person('c1p', SAM, { on: 0, off: 6 }, HERE) + t.person('c1r', Object.assign({}, SAM, { mood: 'sad' }), { on: 4, off: 6, wait: '@alex' }, HERE);
    s += t.tag(100, 604, 'Sam', 'customer', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1g', 500, 84, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + body() + LINE.map(function (q, i) { return t.card('c1l' + i, q[0], { kind: q[1], fs: 26, h: 72, w: 300, r: 25, pad: 24 }) + t.card('c1o' + i, q[2], { kind: 'you', fs: 23, h: 46, pad: 14, d: 8 }); }).join('') + eraser('c1e') + '</div>' + t.shade('c1s', 300, 50, .18) + eraser('c1f'), { on: 0 }, 'c1c');
    s += t.says(326, 50, ['My name is Sam. My bill', 'is due on the 20th.'], { on: 1, off: 3, wait: '@name' }, { size: 29, tail: 40 }) + t.says(326, 50, ['What is my name?'], { on: 3, off: 6, wait: '@asks' }, { size: 30, tail: 40 });
    s += t.sheet(394, 196, 350, 140, 'Chat bot', { on: 2, off: '3@asks', wait: '@says' }, 1) + t.words(425, 262, 40, ['Thank you!'], { on: 2, off: '3@asks', wait: '@thank' });
    s += t.sheet(394, 158, 350, 160, 'Chat bot', { on: 3, off: 6, wait: '@what' }, 1) + t.typing('c1d', 426, 250, { on: 3, off: '4@hello', wait: '@what+150' }) + t.words(425, 232, 50, ['Hello, Alex!'], { on: 4, off: 6, wait: '@hello' });
    s += t.stamp(606, 134, 'Wrong', { on: 4, off: 6, wait: '@alex' }) + t.log(446, 340, 'app.log: 0 errors', { on: 4, off: 6, wait: '@no' });
    s += t.name(84, 86, ['Messages', 'and roles'], ['The list of all that was said,', 'and who said it'], { on: 6, wait: '@list' }, '@role', 116);
    s += t.promise(92, 480, [['Build the list', '@build'], ['Save it', '@save'], ['Rules for each answer', '@rules']], 7);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 654, z: -300 }; }, O = { x: 0, y: 0 }, NO = { x: 0, y: 0, o: 0 }, LEFT = { x: -AW - 4, y: 0 }, MY = AT + 156;
    var E0 = { x: X0 + 20, y: MY, z: 8 }, E1 = { x: -X0 - 34, y: MY, z: 8 }, ES = { x: 96, y: H / 2 - 74, z: 6, rz: 90, s: .62 }, FL = { x: 640, y: 588, z: 60, rx: 42, rz: 74, s: .72 }, UNDER = { x: 646, y: 616, z: 20 };
    // state 0: the first message stands on the board, 1: the board is clean and the eraser lies on its edge, 2: the eraser is on the floor and the list stands there
    function rest(P, st, q, who) {
      t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1a', false, [[0, st ? NO : O]]); t.move('c1b', false, [[0, st ? NO : O]]); t.move('c1n', false, [[0, st ? O : LEFT]]); t.move('c1q', false, [[0, q ? O : NO]]);
      t.move('c1e', false, [[0, st === 1 ? ES : NO]]); t.move('c1f', false, [[0, st === 2 ? FL : NO]]); t.move('c1s', false, [[0, st === 2 ? UNDER : NO]]);
      LINE.forEach(function (x, i) { t.move('c1l' + i, false, [[0, st === 2 ? ROW(i) : NO]]); t.move('c1o' + i, false, [[0, st === 2 && who ? WHO(i) : NO]]); });
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); t.move('c1a', false, [[0, NO]]); t.move('c1b', false, [[0, NO]]); },
      1: function (mv) {
        rest(A, 0); t.move('c1w', mv, [[0, A0, t.OUT], [1600, A]]);
        [['c1a', '@sam'], ['c1b', '@bill']].forEach(function (q) { var b = L(1, q[1], 0); t.move(q[0], mv, [[0, NO], [b, NO, t.OUT], [b + 400, O]]); });
        if (mv) { t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1r'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // the eraser comes from the front, goes one time over the board, and lies down on its edge
        rest(A, 1); if (!mv) return; var b = L(2, '@forgets', -550), IN = { x: X0 - 60, y: MY - 40, z: 190, rz: -12, o: 0 }, m = 1500, w = E1.x - E0.x;
        t.move('c1e', true, [[0, IN], [b - 650, IN, t.OUT], [b - 450, Object.assign({}, IN, { z: 130, o: 1 }), t.OUT], [b, E0, t.IO], [b + m, E1, t.IO], [b + m + 250, { x: E1.x - 10, y: MY + 10, z: 70, rz: 20 }, t.IO], [b + m + 900, ES]]);
        ['c1a', 'c1b'].forEach(function (id) { t.move(id, true, [[0, O], [b + m, O], [b + m + 10, NO]]); });
        t.move('c1n', true, [[0, LEFT], [b, LEFT, t.IO], [b + m, { x: LEFT.x + w + 18, y: 0 }], [b + m + 200, O]]);
      },
      3: function (mv) { rest(A, 1, 1); var b = L(3, '@what', 0); t.move('c1q', mv, [[0, NO], [b, NO, t.OUT], [b + 400, O]]); t.dots('c1d', mv, L(3, '@what', 300), 2400); },
      4: function (mv) { rest(A, 1, 1); t.dots('c1d', mv, 0, 1400); },
      5: function (mv) {      // the eraser falls from the board, and the full chat comes back
        rest(A, 2); if (!mv) return; var e = L(5, '@nothing', -200), b = L(5, '@send', -250), P = t.on(A, ES), low = Object.assign({}, FL, { y: FL.y - 16, rx: 32 });
        t.move('c1e', true, [[0, ES], [e, ES], [e + 10, Object.assign({}, ES, { o: 0 })]]);
        t.move('c1f', true, [[0, Object.assign({}, P, { rz: 90, s: P.s * .62, o: 0 })], [e, Object.assign({}, P, { rz: 90, s: P.s * .62, o: 0 })], [e + 10, Object.assign({}, P, { rz: 90, s: P.s * .62 }), t.IO], [e + 320, { x: P.x - 130, y: P.y - 40, z: 150, rz: 84, s: .68 }, t.IN], [e + 780, FL, t.OUT], [e + 890, low, t.IN], [e + 1010, FL]]);
        t.move('c1s', true, [[0, Object.assign({}, UNDER, { o: 0 })], [e + 420, Object.assign({}, UNDER, { o: 0 })], [e + 800, UNDER]]);
        t.move('c1q', true, [[0, O], [b, O], [b + 300, NO]]);
        LINE.forEach(function (q, i) { var r = ROW(i), c = b + 200 + i * 420, f = { x: r.x - 150, y: r.y + 30, z: 190, o: 0 }; t.move('c1l' + i, true, [[0, f], [c, f, t.OUT], [c + 180, { x: r.x - 90, y: r.y + 18, z: 120 }, t.OUT], [c + 600, r]]); });
      },
      6: function (mv) {
        rest(C, 2, 0, 1); if (!mv) return; t.move('c1w', true, [[0, A], [300, A, t.IO], [1200, C]]);
        [L(6, '@person', 0), L(6, '@bot', 0), L(6, '@bot', 300)].forEach(function (b, i) { var w = WHO(i), f = { x: w.x - 60, y: w.y, z: 110, o: 0 }; t.move('c1o' + i, true, [[0, f], [b, f, t.OUT], [b + 500, w]]); });
      },
      7: function (mv) { rest(C, 2, 0, 1); var b = L(7, '@save', -200); t.move('c1f', mv, [[0, FL], [b, FL, t.IO], [b + 320, Object.assign({}, FL, { y: FL.y - 26, z: 120, rx: 26 }), t.IO], [b + 900, FL]]); }
    } };
  };
})();

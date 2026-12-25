/* Step 1, the opening, in the studio look: a thick white counter with two rooms. In the upper room the wheels of digits roll and stop at an amount that nobody read, and it turns to clay.
   The real bill lies in the lower room. It jumps, but a blue floor keeps it there. Then the floor opens, a request goes down, the bill comes up, and the digits are right. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 420, H = 536, D = 116, TW = 62, TH = 96;
  var A0 = { x: 1010, y: 318, z: -160, ry: -62, rx: 3 }, A = { x: 968, y: 316, ry: -33, rx: 3, s: .96 }, C = { x: 968, y: 316, ry: -33, rx: 3, s: .98 };
  var CUSTOMER = { pose: 'phone', top: '#3E7F86', topD: '#326A70', hair: '#5A3A26', long: 1, skin: '#E0B394', skinD: '#C99776', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // the places of the amount: a dollar sign, two wheels, the point, two wheels
  var AT = [-150, -80, -12, 64, 132], WRONG = [5, 4, 3, 2], RIGHT = [8, 4, 2, 0], X0 = -W / 2, UP = -154, LOW = 140;
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var ROOM = 'background:linear-gradient(180deg,#C9D7EE 0%,#DEE8F7 24%,#EEF3FB 100%);box-shadow:inset 0 0 0 1.5px rgba(130,156,202,.5);';
  var digit = function (d) { return '<div class="t" style="height:' + TH + 'px;line-height:' + TH + 'px;text-align:center;font-size:62px;font-weight:700;letter-spacing:-.02em">' + d + '</div>'; };
  var head = function (y, s) { return a(X0, y, W, 34, 'text-align:center;font-size:25px;font-weight:650;color:#22304F;transform:translateZ(1px)', '<span class="t">' + s + '</span>'); };
  var WHITE = 'linear-gradient(180deg,#DCE5F4 0%,#FFFFFF 26%,#FFFFFF 72%,#DCE5F4 100%)', strip = '';
  for (var q = 0; q < 40; q++) strip += digit(q % 10).replace('class="t"', 'class="dg"');
  function body() {
    var s = '', i;
    for (i = D; i > 0; i -= 2) s += a(X0, -H / 2, W, H, 'border-radius:46px;background:' + (i > D - 5 ? '#AFC1E0' : '#D3DFF1') + ';transform:translateZ(' + -i + 'px)');
    s += a(X0, -H / 2, W, H, 'border-radius:46px;background:linear-gradient(150deg,#FFFFFF 0%,#FBFCFF 48%,#EAF0FA 100%);box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.72)');
    s += head(-H / 2 + 14, 'The model writes') + a(X0 + 22, UP - 66, W - 44, 132, 'border-radius:26px;transform:translateZ(1px);' + ROOM) + a(AT[0] - 26, UP - TH / 2, 52, TH, 'color:#22304F;transform:translateZ(4px)', digit('$'));
    [1, 2, 3, 4].forEach(function (i, j) { s += a(AT[i] - TW / 2, UP - TH / 2, TW, TH, 'border-radius:16px;overflow:hidden;color:#1B2438;background:' + WHITE + ';box-shadow:inset 0 0 0 1.4px rgba(130,156,202,.45);transform:translateZ(5px)', '<div id="c1r' + j + '" class="a" style="left:0;top:0;width:100%">' + strip + '</div>'); });
    s += a((AT[2] + AT[3]) / 2 - 4, UP + 24, 9, 9, 'border-radius:50%;background:#22304F;transform:translateZ(9px)');
    // the same amount in clay
    s += '<div class="a d3" id="c1x" style="left:0;top:0">' + [1, 2, 3, 4].map(function (i, j) { return a(AT[i] - TW / 2, UP - TH / 2, TW, TH, 'border-radius:16px;color:#fff;background:' + t.face('hot') + '', digit(WRONG[j])); }).join('') + '</div>';
    return s + head(LOW - 104, 'Your database') + a(X0 + 22, LOW - 62, W - 44, 166, 'border-radius:26px;transform:translateZ(1px);' + ROOM);
  }
  // the floor between the two rooms: a solid bar in front of the counter
  var bar = function () { var s = '', i, b = function (z, bg) { return a(X0 - 12, -17, W + 24, 34, 'border-radius:17px;background:' + bg + ';transform:translateZ(' + z + 'px)'); }; for (i = 2; i < 24; i += 2) s += b(i, '#3767B8'); return '<div class="a d3" id="c1b" style="left:0;top:0">' + s + b(24, t.face('me')) + '</div>'; };
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@little' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1g', 560, 90, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + body() + bar() + t.card('c1k', 'Bill: $84.20', { kind: 'me', icon: 'doc', fs: 34, h: 92, w: 316, r: 26, pad: 28, d: 14 }) + t.card('c1j', 'Bill: $84.20', { kind: 'me', icon: 'doc', fs: 34, h: 92, w: 316, r: 26, pad: 28, d: 14 }) + t.card('c1a', 'Get the bill', { kind: 'you', fs: 28, h: 68 }) + '</div>', { on: 0 }, 'c1c');
    s += t.says(326, 58, ['How much is', 'my power bill?'], { on: 1, off: 6, wait: '@how' }, { size: 30, tail: 40 });
    s += t.sheet(394, 212, 336, 176, 'Your app', { on: 1, off: 6, wait: '@bill' }, 1) + t.typing('c1d', 426, 306, { on: 1, off: '2@fifty', wait: '@bill+200' });
    s += t.words(425, 288, 62, ['$54.32'], { on: 2, off: 6, wait: '@thirty' }) + t.sure(640, 296, { on: 2, off: 6, wait: '@sure' });
    s += t.stamp(596, 188, 'Wrong', { on: 3, off: 6, wait: '@but' });
    s += t.log(448, 410, 'app.log: 0 errors', { on: 4, off: 6, wait: '@no' });
    s += t.sheet(394, 484, 336, 120, 'Next month', { on: 5, off: 6, wait: '@next' }) + t.words(425, 546, 34, ['+ a late fee'], { on: 5, off: 6, wait: '@late' });
    s += t.name(84, 86, ['Tool', 'calling'], ['The model asks for a fact,', 'and your code gets it'], { on: 6, wait: '@tool' }, '@model');
    s += t.promise(92, 494, [['How the model asks', '@asks'], ['What your code checks', '@code'], ['When no call is necessary', '@necessary']], 7);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 652, z: -300 }; }, hide = [[0, { x: 0, y: 0, o: 0 }]], O = { x: 0, y: 0 }, X = { x: 0, y: 0, z: 9 }, NONE = [0, 0, 0, 0];
    var KIN = { x: 0, y: LOW + 21, z: 18 }, IN0 = { x: 0, y: LOW + 21, z: 18, o: 0 }, REQ = { x: 0, y: UP, z: 40, s: .7, o: 0 }, Y = function (n) { return { x: 0, y: -n * TH }; };
    // the wheels stand at `d`, or roll from d0 to d with one or two full turns; the first wheel stops first
    var stand = function (d) { d.forEach(function (n, j) { t.move('c1r' + j, false, [[0, Y(n)]]); }); }, roll = function (d0, d, at, ms) { d.forEach(function (n, j) { t.move('c1r' + j, true, [[0, Y(d0[j])], [at, Y(d0[j]), 'cubic-bezier(.3,.25,.25,1)'], [at + ms + j * 260, Y(n + 20)]]); }); };
    function rest(P, d, clay, open) { t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); stand(d); t.move('c1x', false, [[0, clay ? X : { x: 0, y: 0, z: 9, o: 0 }]]); t.move('c1b', false, open ? hide : [[0, O]]); t.move('c1k', false, [[0, KIN]]); t.move('c1j', false, hide); t.move('c1a', false, hide); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, NONE, 0); },
      1: function (mv) {
        rest(A, NONE, 0); t.move('c1w', mv, [[0, A0, t.OUT], [1700, A]]); t.dots('c1d', mv, L(1, '@bill', 300), 3000);
        if (mv) { t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, WRONG, 0); if (mv) { roll(NONE, WRONG, 150, Math.max(1500, L(2, '@thirty', -500))); t.dots('c1d', mv, 0, 2600); } },
      3: function (mv) {
        rest(A, WRONG, 1); var b = L(3, '@but', 350), e = L(3, '@eighty', -100), up = { x: 0, y: KIN.y, z: 100, s: 1.05 };
        t.move('c1x', mv, [[0, { x: 0, y: 0, z: 9, o: 0 }], [b, { x: 0, y: 0, z: 9, o: 0 }], [b + 420, X]]);
        t.move('c1k', mv, [[0, KIN], [e, KIN, t.IO], [e + 520, up], [e + 1700, up, t.IO], [e + 2250, KIN]]);      // the real bill comes to the viewer for a moment
      },
      4: function (mv) {      // the bill wants to go up, hits the floor between the rooms, and falls back
        rest(A, WRONG, 1); var u = { x: 0, y: LOW - 74, z: 14, rz: -2 }, h = [[0, KIN]], b = L(4, '@look', -350);
        [b, b + 900].forEach(function (c) { h.push([c, KIN, t.OUT], [c + 330, u, t.IN], [c + 720, KIN]); }); t.move('c1k', mv, h);
      },
      5: function () { rest(A, WRONG, 1); },
      6: function (mv) {
        rest(C, RIGHT, 0, 1); if (!mv) return;
        var o = L(6, '@calling', 0), r = L(6, '@asks', -300), g = Math.max(r + 1250, L(6, '@code', -200)), low = { x: 0, y: KIN.y, z: 60 };
        t.move('c1w', true, [[0, A], [300, A, t.IO], [1300, C]]);
        t.move('c1b', true, [[0, O], [o, O, t.IO], [o + 520, { x: 60, y: 0, z: 70 }, t.IN], [o + 900, { x: 190, y: 0, z: 120, o: 0 }]]);
        t.move('c1a', true, [[0, REQ], [r, REQ, t.OUT], [r + 300, { x: 0, y: UP + 20, z: 90 }, t.IO], [r + 950, low], [r + 1050, low], [r + 1250, { x: 0, y: KIN.y, z: 30, o: 0 }]]);
        t.move('c1j', true, [[0, IN0], [g, IN0], [g + 60, KIN, t.IO], [g + 250, { x: 0, y: KIN.y - 8, z: 70 }, t.IO], [g + 1050, { x: 0, y: UP, z: 90 }, t.IO], [g + 1350, { x: 0, y: UP, z: 40, s: .9, o: 0 }]]);
        t.move('c1x', true, [[0, X], [g + 800, X], [g + 1000, { x: 0, y: 0, z: 9, o: 0 }]]);
        roll(WRONG, RIGHT, g + 1000, 900);
      },
      7: function () { rest(C, RIGHT, 0, 1); }
    } };
  };
})();

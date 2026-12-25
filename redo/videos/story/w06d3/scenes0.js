/* Step 1, the opening, in the studio look: a white board with eight help texts, and a large magnifying glass that is the search. The words "debit card" fall off the question, so the glass wanders and stops at the late fee.
   The text about debit cards turns to clay. Then the words come back, and the glass goes to the right text. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 500, H = 500, D = 92, X0 = -W / 2, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 316, z: -160, ry: -60, rx: 3 }, A = { x: 962, y: 326, ry: -30, rx: 3, s: .94 }, C = { x: 962, y: 326, ry: -30, rx: 3, s: .96 };
  var CUSTOMER = { pose: 'phone', top: '#6F86AF', topD: '#596E94', hair: '#2E2A2B', cut: 'afro', skin: '#B47D58', skinD: '#9A6846', pants: '#2A3350', pantsD: '#212940' };
  var TXT = [['AutoPay', '2 days before'], ['Late fee', '$30'], ['Returned', '$25'], ['Cutoff', '8 pm'], ['Limits', '3 a day'], ['Debit card', '$3'], ['Security', 'PIN'], ['Bank account', 'free']], P8 = function (i) { return [i % 2 ? 116 : -116, -132 + Math.floor(i / 2) * 104]; };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var two = function (i, c) { return '<div class="a" style="inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;white-space:nowrap;line-height:1.16;color:' + c + '"><span class="t" style="font-size:25px;font-weight:650">' + TXT[i][0] + '</span><span class="t" style="font-size:23px;font-weight:500;opacity:.85">' + TXT[i][1] + '</span></div>'; };
  function body() {
    var s = '', i, p;
    for (i = D; i > 0; i -= 2) s += a(X0, -H / 2, W, H, 'border-radius:44px;background:' + (i > D - 5 ? '#AFC1E0' : '#D3DFF1') + ';transform:translateZ(' + -i + 'px)');
    s += a(X0, -H / 2, W, H, 'border-radius:44px;background:linear-gradient(150deg,#FFFFFF 0%,#FBFCFF 48%,#E8EFFA 100%);box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.72)') + a(X0, -H / 2 + 20, W, 34, 'text-align:center;font-size:25px;font-weight:650;color:#22304F;transform:translateZ(1px)', '<span class="t">The help texts</span>');
    for (i = 0; i < 8; i++) { p = P8(i); s += a(p[0] - 104, p[1] - 42, 208, 84, 'border-radius:20px;transform:translateZ(3px);background:linear-gradient(170deg,#F2F6FD,#DFE8F7);box-shadow:inset 0 0 0 1.4px rgba(130,156,202,.45)', two(i, '#1B2438')); }
    return s;
  }
  // the magnifying glass: a thick blue ring, clear in the middle, and a handle. Its middle is 0, 0
  var lens = function () {
    var s = '', i, R = 118, ring = function (z, c) { return a(-R, -R, 2 * R, 2 * R, 'box-sizing:border-box;border-radius:50%;border:17px solid ' + c + ';transform:translateZ(' + z + 'px)'); };
    for (i = 0; i < 26; i += 2) s += '<div class="a" style="left:0;top:0;transform:rotateZ(-42deg) translateZ(' + i + 'px)"><div class="a" style="left:-17px;top:' + (R - 6) + 'px;width:34px;height:132px;border-radius:17px;background:' + (i > 23 ? '#4F87DE' : '#2F5CB0') + '"></div></div>';
    s += a(-R + 12, -R + 12, 2 * R - 24, 2 * R - 24, 'border-radius:50%;transform:translateZ(4px);background:linear-gradient(135deg,rgba(255,255,255,.42) 0%,rgba(170,200,248,.14) 42%,rgba(140,178,240,.2) 100%)');
    for (i = 0; i < 26; i += 2) s += ring(i, '#2F5CB0');
    return s + ring(26, '#5B91E6') + a(-R + 3, -R + 3, 2 * R - 6, 2 * R - 6, 'box-sizing:border-box;border-radius:50%;border:2px solid rgba(255,255,255,.6);transform:translateZ(27px)');
  };
  S[1] = function () {
    var s = t.light(), FIX = { fs: 27, h: 66, r: 24, d: 13, pad: 22 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: '@but' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 560, 90, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + body() + t.card('c1b', '', { kind: 'hot', h: 84, w: 208, r: 20, d: 10, pad: 0 }).replace(/<\/div>$/, '') + '<div class="a" style="inset:0;transform:translateZ(1px)">' + two(5, '#fff').replace(/class="t"/g, 'class="dg"') + '</div></div>' + t.card('c1r', '', { kind: 'me', h: 84, w: 208, r: 20, d: 10, pad: 0 }).replace(/<\/div>$/, '') + '<div class="a" style="inset:0;transform:translateZ(1px)">' + two(5, '#fff').replace(/class="t"/g, 'class="dg"') + '</div></div>' + '<div class="a d3" id="c1l" style="left:0;top:0">' + lens() + '</div></div>' + t.shade('c1s', 220, 40, .16) + t.card('c1d', 'debit card', Object.assign({ kind: 'me' }, FIX)) + t.card('c1x', 'debit card', Object.assign({ kind: 'hot' }, FIX)), { on: 0 }, 'c1c');
    s += t.says(326, 58, ['Can I pay with a', 'debit card?'], { on: 1, off: 2, wait: '@pay' }, { size: 30, tail: 40 }) + t.sheet(394, 212, 300, 124, 'Help bot', { on: 1, off: 2, wait: '@bot#2' }, 1) + t.words(425, 270, 40, ['Yes'], { on: 1, off: 2, wait: '@yes' });
    s += t.says(326, 58, ['How much is it?'], { on: 2, off: 5, wait: '@how' }, { size: 32, tail: 40 });
    s += t.sheet(394, 170, 330, 164, 'Help bot', { on: 2, off: 5, wait: '@much' }, 1) + t.typing('c1t', 426, 268, { on: 2, off: '3@late', wait: '@much+150' }) + t.words(425, 236, 40, ['The late fee', 'is $30'], { on: 3, off: 5, wait: '@late' }) + t.stamp(596, 146, 'Wrong', { on: 3, off: 5, wait: '@but' });
    s += t.note(560, 380, 'What the search gets', { on: 4, off: 5, wait: '@got' }) + t.log(434, 424, 'how much is it', { on: 4, off: 5, wait: '@four' });
    s += t.name(84, 86, ['Query', 'rewriting'], ['A model writes the full question,', 'and the search gets this one'], { on: 5, wait: '@query' }, '@full', 118);
    s += t.promise(92, 482, [['Build this step', '@build'], ['See where it fails', '@fails'], ['Learn what to measure', '@measure']], 6);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 662, z: -300 }; }, O = { x: 0, y: 0 }, NO = { x: 0, y: 0, o: 0 }, OUT = { x: -270, y: 96, z: 70 }, ON = function (i, z) { var p = P8(i); return { x: p[0], y: p[1], z: z || 58 }; }, SAY = { x: 470, y: 214, z: 40, s: .96 }, FLOOR = { x: 596, y: 566, z: 60, rx: 40, rz: -8 }, B = { x: 116, y: 76, z: 16 };
    function rest(P, lens, floor, best) { t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1l', false, [[0, lens]]); t.move('c1d', false, [[0, NO]]); t.move('c1x', false, [[0, floor ? FLOOR : NO]]); t.move('c1s', false, [[0, floor ? { x: FLOOR.x + 4, y: FLOOR.y + 32 } : NO]]); t.move('c1b', false, [[0, best === 1 ? B : NO]]); t.move('c1r', false, [[0, best === 2 ? B : NO]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, OUT); },
      1: function (mv) {
        rest(A, OUT); t.move('c1w', mv, [[0, A0, t.OUT], [1700, A]]);
        if (mv) { t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // the words "debit card" fall off the new question, and the glass starts to look around
        rest(A, ON(2), 1); if (!mv) return; var b = L(2, '@how', -100), low = Object.assign({}, FLOOR, { y: FLOOR.y - 16, rx: 30 });
        var way = [[0, SAY], [b, SAY, t.IO], [b + 340, { x: 520, y: 246, z: 130, rz: 8 }, t.IN], [b + 960, FLOOR, t.OUT], [b + 1080, low, t.IN], [b + 1200, FLOOR]]; t.move('c1d', true, way); t.tint('c1d', 'c1x', way, b + 150, 260);
        t.move('c1s', true, [[0, { x: FLOOR.x, y: FLOOR.y + 32, o: 0 }], [b + 600, { x: FLOOR.x, y: FLOOR.y + 32, o: 0 }], [b + 960, { x: FLOOR.x + 4, y: FLOOR.y + 32 }]]);
        t.move('c1l', true, [[0, OUT], [b + 300, OUT, t.IO], [b + 1100, ON(0), t.IO], [b + 1300, ON(0), t.IO], [b + 2000, ON(3), t.IO], [b + 2200, ON(3), t.IO], [b + 2900, ON(2)]]); t.dots('c1t', true, L(2, '@much', 200), 2000);
      },
      3: function (mv) { rest(A, ON(1), 1, 1); var b = L(3, '@late', -500), e = L(3, '@debit', -150); t.move('c1l', mv, [[0, ON(2)], [b, ON(2), t.IO], [b + 700, ON(1)]]); t.dots('c1t', mv, 0, 1000); t.move('c1b', mv, [[0, Object.assign({}, B, { s: .001 })], [e, Object.assign({}, B, { s: .001 }), t.OUT], [e + 240, Object.assign({}, B, { z: 90, s: 1.08 }), t.IO], [e + 760, B]]); },
      4: function (mv) { rest(A, ON(1), 1, 1); var b = L(4, '@debit', -200); t.move('c1x', mv, [[0, FLOOR], [b, FLOOR, t.IO], [b + 340, Object.assign({}, FLOOR, { y: FLOOR.y - 34, z: 140, rx: 22, rz: -4 }), t.IO], [b + 950, FLOOR]]); },
      5: function (mv) {      // the words come back, and the glass goes to the right text
        rest(C, ON(5), 0, 2); if (!mv) return; var b = L(5, '@turns', -100), g = b + 900; t.move('c1w', true, [[0, A], [300, A, t.IO], [1300, C]]);
        t.move('c1x', true, [[0, FLOOR], [b, FLOOR, t.IO], [b + 500, { x: 640, y: 440, z: 160, rx: 10 }, t.IO], [b + 1000, Object.assign(t.on(C, ON(1, 100)), { s: .7 }), t.IN], [b + 1150, Object.assign(t.on(C, ON(1, 60)), { s: .5, o: 0 })]]); t.move('c1s', true, [[0, { x: FLOOR.x + 4, y: FLOOR.y + 32 }], [b, { x: FLOOR.x + 4, y: FLOOR.y + 32 }], [b + 300, { x: FLOOR.x + 4, y: FLOOR.y + 32, o: 0 }]]);
        t.move('c1l', true, [[0, ON(1)], [g + 200, ON(1), t.IO], [g + 700, { x: 60, y: -30, z: 110 }, t.IO], [g + 1300, ON(5)]]); t.move('c1b', true, [[0, B], [g + 1200, B], [g + 1212, Object.assign({}, B, { s: .001 })]]); t.move('c1r', true, [[0, Object.assign({}, B, { s: .001 })], [g + 1200, Object.assign({}, B, { s: .001 })], [g + 1212, B]]);
      },
      6: function () { rest(C, ON(5), 0, 2); }
    } };
  };
})();

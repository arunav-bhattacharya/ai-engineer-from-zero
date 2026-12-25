/* Step 1, the opening, in the studio look: a customer asks a help bot. The answers fall out of the bot, turn to clay and pile up. A larger model lands on top of the bot, and wrong answers still fall. Then the pile sorts itself into three groups with a count.
   The cards are twelve faults of the real run (qwen3.5:4b), without the dangerous one: 5 wrong help text, 4 invented, 3 right text used badly. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 330, H = 336, D = 150;
  // the real wrong answers, short: [text, group]
  var A = [['14 days', 0], ['No gift wrap', 1], ['By Saturday', 2], ['10 to 15 days', 0], ['No discount', 1], ['Size medium', 2], ['Yes, Germany', 1], ['After 10 days', 0], ['No returns', 2], ['I cannot say', 0], ['Change it now', 1], ['Refund first', 0]];
  // where each one lies on the floor
  var PILE = [[842, 596, -4], [1040, 601, 5], [650, 601, 5], [930, 550, 6], [1116, 550, -5], [742, 549, -6], [868, 500, -5], [682, 500, 5], [1056, 498, 6], [762, 451, -6], [952, 450, 4], [1112, 443, -5]];
  var GX = [744, 930, 1116], n = [0, 0, 0], STACK = A.map(function (q) { return { x: GX[q[1]], y: 578 - 45 * n[q[1]]++, z: 0 }; });
  var P1 = { x: 960, y: 330, z: -250, ry: -34, rx: 3, s: 1.12 }, P0 = { x: 1010, y: 330, z: -420, ry: -64, rx: 3, s: 1.12 }, P2 = { x: 930, y: 322, z: -250, ry: -34, rx: 3, s: 1.12 };
  var CUSTOMER = { pose: 'phone', top: '#4C8C86', topD: '#3E7771', hair: '#6B4A33', cut: 'long', skin: '#E9BE9C', skinD: '#D6A683', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // a solid piece with round corners: front, side, its thickness goes away from the viewer
  function solid(id, w, h, d, r, front, side, inside) {
    var i, s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', a = function (z, x) { return '<div class="a" style="inset:0;border-radius:' + r + 'px;transform:translateZ(' + z + 'px);' + x + '"></div>'; };
    for (i = d; i > 0; i -= 2) s += a(-i, 'background:' + side);
    return s + a(0, 'background:' + front + ';box-shadow:inset 0 2px 0 rgba(255,255,255,.75),inset 0 0 0 1.3px rgba(150,170,205,.35)') + '<div class="a d3" style="left:' + w / 2 + 'px;top:' + h / 2 + 'px">' + inside + '</div></div>';
  }
  var word = function (s, z, c, y) { return '<div class="a t" style="left:-200px;width:400px;top:' + (y || -z * .66) + 'px;text-align:center;font-size:' + z + 'px;font-weight:700;letter-spacing:-.015em;color:' + c + ';transform:translateZ(2px)">' + s + '</div>'; };
  var div = function (x, y, w, h, r, css) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;transform:translateZ(1px);' + css + '"></div>'; };
  var EYE = 'background:linear-gradient(180deg,#EAF2FF,#A9C8FA)';
  S[1] = function () {
    var s = t.light();
    s += t.person('e1p', CUSTOMER, { on: 0, off: 7 }, HERE) + t.person('e1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 7, wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 7, wait: '@customer' });
    var bot = solid('e1b', W, H, D, 58, t.face(['#FFFFFF', '#F6F9FE', '#E6EDF9']), '#C4D2EA',
      div(-112, -124, 224, 124, 44, 'background:linear-gradient(165deg,#33487A 0%,#1C2A4E 70%);box-shadow:inset 0 2px 5px rgba(8,16,40,.5)') + div(-62, -90, 32, 46, 16, EYE) + div(30, -90, 32, 46, 16, EYE) + '<svg class="a" style="left:-24px;top:-34px;transform:translateZ(2px)" width="48" height="20"><path d="M4 3 Q24 18 44 3" fill="none" stroke="#BFD6FB" stroke-width="5" stroke-linecap="round"/></svg>'
      + word('Help bot', 29, '#1B2438', 16) + div(-108, 78, 216, 34, 17, 'background:linear-gradient(180deg,#16223F,#33487A);box-shadow:0 2px 0 rgba(255,255,255,.9)')
      + solid('e1s', 196, 66, 92, 22, t.face('me'), t.KIND.me[3], word('AI model', 27, '#fff')) + solid('e1l', 316, 118, 142, 32, t.face(['#5B86D6', '#3E6BC0', '#2C539F']), '#22427F', word('Larger model', 37, '#fff')));
    s += t.scene(t.shade('e1f', 660, 110, .17) + bot + A.map(function (q, i) { return t.card('e1w' + i, q[0], { kind: 'you', fs: 22, h: 43, w: 172, pad: 16, d: 9, r: 15 }) + t.card('e1c' + i, q[0], { kind: 'hot', fs: 22, h: 43, w: 172, pad: 16, d: 9, r: 15 }); }).join(''), { on: 0 }, 'e1m');
    s += t.says(306, 44, ['When does', 'my hat get here?'], { on: 1, off: 4, wait: '@when' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 330, 150, 'Help bot', { on: 2, off: 4, wait: '@answers' }, 1) + t.typing('e1d', 426, 290, { on: 2, off: '2@fourteen', wait: '@answers+250' });
    s += t.words(425, 270, 46, ['In 14 days'], { on: 2, off: 4, wait: '@fourteen' }) + t.stamp(590, 178, 'Wrong', { on: 3, off: 4, wait: '@wrong' }) + t.tag(388, 386, 'True answer', '7 days at most', { on: 3, off: 4, wait: '@week' });
    [['Do you gift wrap?', 96], ['Where is my parcel?', 226], ['Here by Saturday?', 356]].forEach(function (q, i) { s += t.from(408, q[1], 'Customer ' + (i + 2), [q[0]], { on: 4, off: 5, wait: L(4, '@more', 0) + 100 + i * 520 }, { size: 28 }); });
    s += t.sheet(372, 150, 356, 150, 'Your repair', { on: 5, off: 7, wait: '@pay' }) + t.words(403, 218, 46, ['Larger model'], { on: 5, off: 7, wait: '@larger' });
    s += t.stamp(500, 282, 'Still wrong', { on: 6, off: 7, wait: '@wrong' }) + t.tag(384, 386, 'Cost', 'more for each answer', { on: 6, off: 7, wait: '@costs' });
    s += t.name(84, 86, ['Error', 'analysis'], ['Read the wrong answers,', 'group them, and count'], { on: 7, wait: '@error' }, '@read');
    s += t.promise(92, 494, [['A note for each answer', '@notes'], ['Groups and a count', '@group'], ['The first repair', '@repair']], 8);
    [['Wrong text', 5], ['Invented', 4], ['Misread', 3]].forEach(function (q, i) { s += t.part('<div class="a row t" style="left:' + (GX[i] - 90) + 'px;top:607px;width:180px;justify-content:center;gap:9px;font-size:22px;font-weight:600;color:#33405E">' + q[0] + '<b style="font-size:28px;color:#1C2A4E">' + q[1] + '</b></div>', { on: 7, wait: L(7, '@count', 0) + i * 170 }, { from: 'translateY(10px)' }); });
    var HID = { x: 0, y: 0, o: 0 }, SM = { x: 0, y: -H / 2 - 33, z: -28 }, UP = { x: 200, y: -H / 2 - 300, z: 60, rz: 26, o: 0 }, LG = { x: 0, y: -H / 2 - 59, z: -4 }, SKY = { x: 0, y: -H / 2 - 420, z: -4, o: 0 };
    var foot = function (P) { return { x: P.x + 6, y: P.y + 226, z: -330, s: 1.15 }; }, lie = function (i) { var q = PILE[i]; return { x: q[0], y: q[1], z: 30 + i, rx: 12, rz: q[2] }; };
    var slot = function (P, z, more) { return Object.assign(t.on(P, { x: 0, y: 95, z: z }), more); };
    function bot1(P) { t.move('e1b', false, [[0, P]]); t.move('e1f', false, [[0, foot(P)]]); }
    function model(big) { t.move('e1s', false, [[0, big ? UP : SM]]); t.move('e1l', false, [[0, big ? LG : SKY]]); }
    function pile(m) { A.forEach(function (q, i) { t.move('e1w' + i, false, [HID].map(function (h) { return [0, h]; })); t.move('e1c' + i, false, [[0, i < m ? lie(i) : HID]]); }); }
    // one answer comes out of the bot, white and calm; on its way down it turns to clay, and it lands with weight
    function drop(i, mv, a) {
      var e = lie(i), up = Object.assign({}, e, { y: e.y - 13, rz: e.rz * .5 }), way = [[0, slot(P1, 8, { s: .72 })], [a, slot(P1, 8, { s: .72 }), t.OUT], [a + 340, slot(P1, 150, { s: 1, ry: -14 }), t.IN], [a + 820, e, t.OUT], [a + 930, up, t.IN], [a + 1040, e]];
      if (!mv) { t.move('e1w' + i, false, [[0, HID]]); t.move('e1c' + i, false, [[0, e]]); return; }
      t.move('e1w' + i, true, way); t.tint('e1w' + i, 'e1c' + i, way, a + 420, 260);
      k.el('e1w' + i).animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: Math.max(1, a * k.RATE) });
    }
    return { s: s, bare: 1, go: {
      0: function () { bot1(P0); model(0); pile(0); },
      1: function (mv) { bot1(P1); model(0); pile(0); t.move('e1b', mv, [[0, P0, t.OUT], [1600, P1]]); t.move('e1f', mv, [[0, foot(P0), t.OUT], [1600, foot(P1)]]);
        if (mv) { t.sway('e1m', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['e1p', 'e1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { bot1(P1); model(0); pile(0); drop(0, mv, L(2, '@fourteen', 100)); t.dots('e1d', mv, L(2, '@answers', 250) * k.RATE, 2000); },
      3: function () { bot1(P1); model(0); pile(1); },
      4: function (mv) { bot1(P1); model(0); pile(1); var a = L(4, '@more', 350); for (var i = 1; i < 7; i++) drop(i, mv, a + (i - 1) * 440); },
      5: function (mv) { bot1(P1); pile(7); var a = L(5, '@pay', 0), b = L(5, '@larger', 100);
        t.move('e1s', mv, [[0, SM], [a, SM, t.IO], [a + 620, UP]]); t.move('e1l', mv, [[0, SKY], [b, SKY], [b + 90, Object.assign({}, SKY, { o: 1, y: SKY.y + 20 }), t.IN], [b + 640, LG, t.OUT], [b + 760, Object.assign({}, LG, { y: LG.y - 11 }), t.IN], [b + 880, LG]]);
        t.move('e1b', mv, [[0, P1], [b + 635, P1, t.OUT], [b + 730, Object.assign({}, P1, { y: P1.y + 9 }), t.IO], [b + 1000, P1]]); },
      6: function (mv) { bot1(P1); model(1); pile(7); var a = L(6, '@wrong', -200); for (var i = 7; i < 12; i++) drop(i, mv, a + (i - 7) * 420); },
      7: function (mv) { model(1); pile(12); var a = L(7, '@group', -100); t.move('e1b', mv, [[0, P1], [330, P1, t.IO], [1380, P2]]); t.move('e1f', mv, [[0, foot(P1)], [330, foot(P1), t.IO], [1380, foot(P2)]]);
        A.forEach(function (q, i) { var e = lie(i), g = STACK[i]; t.move('e1c' + i, mv, [[0, e], [a + i * 70, e, t.IO], [a + i * 70 + 420, { x: (e.x + g.x) / 2, y: Math.min(e.y, g.y) - 60, z: 120 }, t.IO], [a + i * 70 + 860, g]]); }); },
      8: function () { bot1(P2); model(1); pile(0); A.forEach(function (q, i) { t.move('e1c' + i, false, [[0, STACK[i]]]); }); }
    } };
  };
})();

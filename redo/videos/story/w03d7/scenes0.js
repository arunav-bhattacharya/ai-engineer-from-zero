/* Step 1, the opening, in the studio look: words travel from the AI model through a tube to the reply on the screen. The tube breaks, and the words about the fee fall on the floor. The next answer is wrong. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, Y = 292, X0 = 706, X1 = 1014, XM = 860;
  var CUSTOMER = { pose: 'phone', top: '#5D8D8A', topD: '#487371', hair: '#2A211E', cut: 'short', beard: 1, skin: '#8A5F47', skinD: '#744D38', wears: 'shirt', pants: '#36405A', pantsD: '#2B3349' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var thing = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  // the AI model: a solid block with the net on its front
  var block = function () {
    var W = 176, H = 236, D = 120, i, s = '', b = 'left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px;border-radius:36px;';
    for (i = -D; i < 0; i += 3) s += '<div class="a" style="' + b + 'background:#C0CFE8;transform:translateZ(' + i + 'px)"></div>';
    return thing('c1w', s + '<div class="a" style="' + b + 'background:linear-gradient(168deg,#FFFFFF,#F4F8FE 55%,#E3EBF8);box-shadow:inset 0 0 0 1.5px rgba(150,170,205,.55)"><svg class="a" style="left:0;top:0;overflow:visible" width="176" height="236"><g transform="translate(90 98) scale(.86)">' + k.net('c1x') + '</g></svg><div class="a t" style="left:0;width:176px;top:184px;text-align:center;font-size:25px;font-weight:700;color:#1B2438">AI model</div></div>');
  };
  // one half of the tube. e: the side that breaks, 1 = right, -1 = left
  var half = function (id, e) {
    var w = XM - X0, h = 92, r = 'left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;';
    return thing(id, '<div class="a" style="' + r + 'background:linear-gradient(180deg,#C9D7EE 0%,#FFFFFF 22%,#EDF3FC 58%,#B7C8E6 100%);box-shadow:inset 0 0 0 1.4px rgba(140,164,206,.5)"></div><div class="a" style="left:' + (e * w / 2 - 13) + 'px;top:' + -h / 2 + 'px;width:26px;height:' + h + 'px;border-radius:50%;background:linear-gradient(180deg,#9FB4D8,#DCE6F6);box-shadow:inset 0 0 0 1.4px rgba(140,164,206,.7)"></div>');
  };
  var W = [['Yes,', 96], ['you can', 132], ['pay later', 150]], C = { h: 58, fs: 27, r: 18, d: 9, pad: 20 };
  S[1] = function () {
    var s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@wrong' }, HERE) + t.tag(96, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.says(296, 40, ['Can I pay my bill', 'after the due date?'], { on: 1, off: 5, wait: '@pay' }, { size: 28, tail: 34 }) + t.says(296, 40, ['So it costs', 'nothing extra?'], { on: 5, off: 6, wait: 0 }, { size: 28, tail: 34 });
    s += t.sheet(362, 190, 322, 186, 'Your app', { on: 1, off: 6, wait: '@chat' });
    s += t.scene(t.caustic('c1f', 660, 100) + half('c1l', 1) + half('c1r', -1) + block() + W.map(function (q, i) { return t.card('c1t' + i, q[0], Object.assign({ kind: 'me' }, C)); }).join('') + t.shade('c1u', 240, 42, .16) + t.shade('c1v', 150, 38, .16) + t.card('c1s', 'Can I …?', Object.assign({ kind: 'you' }, C)) + t.card('c1a', 'but it costs', Object.assign({ kind: 'me' }, C)) + t.card('c1b', '$39', Object.assign({ kind: 'me' }, C)) + t.card('c1h', 'but it costs', Object.assign({ kind: 'hot' }, C)) + t.card('c1i', '$39', Object.assign({ kind: 'hot' }, C)), { on: 0 }, 'c1c');
    s += t.typing('c1d', 396, 276, { on: 1, off: '2@yes+500', wait: '@due' });
    var word = function (x, y, q, o) { return t.part('<div class="a t" style="left:' + x + 'px;top:' + y + 'px;font-size:40px;font-weight:700;letter-spacing:-.03em;color:#111A2E;white-space:nowrap">' + q + '</div>', o, { from: 'translateX(26px)' }); }, G = { off: 5 };
    s += word(394, 250, 'Yes,', Object.assign({ on: 2, wait: L(2, '@yes') + 650 }, G)) + word(480, 250, 'you can', Object.assign({ on: 2, wait: L(2, '@yes') + 1200 }, G)) + word(394, 302, 'pay later', Object.assign({ on: 2, wait: L(2, '@yes') + 1750 }, G));
    s += t.sure(614, 206, { on: 4, off: 5, wait: '@full' }) + t.log(392, 398, 'history: saved', { on: 4, off: 6, wait: '@saves' });
    s += word(394, 250, 'No, nothing', { on: 5, off: 6, wait: '@no' }) + word(394, 302, 'extra', { on: 5, off: 6, wait: '@nothing' }) + t.stamp(556, 326, 'Wrong', { on: 5, off: 6, wait: '@extra' }, -4);
    s += t.name(84, 92, ['Build a', 'chat app'], ['It stays correct when', 'an answer breaks'], { on: 6, wait: '@build' }, '@stays', 112);
    s += t.promise(92, 484, [['Two files', '@two'], ['Only complete answers', '@complete'], ['A line for each turn', '@write']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], w2 = (XM - X0) / 2, LH = { x: X0 + w2, y: Y }, RH = { x: XM + w2, y: Y }, LB = { x: X0 + w2 - 12, y: Y + 18, rz: 13 }, RB = { x: XM + w2 + 16, y: Y + 18, rz: -13 }, M = { x: 1102, y: Y, z: 10, ry: -30, rx: -5 };
    var FA = { x: 800, y: 584, z: 70, rx: 42, rz: -8 }, FB = { x: 1010, y: 592, z: 70, rx: 42, rz: 9 }, under = function (F) { return { x: F.x + 3, y: F.y + 24, z: 30 }; };
    function rest(broken) { t.move('c1w', false, [[0, M]]); t.move('c1f', false, [[0, { x: 960, y: 446, z: -300, s: 1.2 }]]); t.move('c1l', false, [[0, broken ? LB : LH]]); t.move('c1r', false, [[0, broken ? RB : RH]]); ['c1s', 'c1t0', 'c1t1', 'c1t2', 'c1a', 'c1b'].forEach(function (id) { t.move(id, false, [hide]); }); [['c1h', 'c1u', FA], ['c1i', 'c1v', FB]].forEach(function (q) { t.move(q[0], false, [broken ? [0, q[2]] : hide]); t.move(q[1], false, [broken ? [0, under(q[2])] : hide]); }); }
    function lift(mv, a) { t.move('c1i', mv, [[0, FB], [a, FB, t.IO], [a + 320, Object.assign({}, FB, { y: FB.y - 30, z: 130, rx: 22, rz: 4 }), t.IO], [a + 900, FB]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); t.move('c1w', false, [[0, Object.assign({}, M, { ry: -58 })]]); },
      1: function (mv) {
        rest(0); t.move('c1w', mv, [[0, Object.assign({}, M, { ry: -58 }), t.OUT], [1700, M]]);
        // the question goes through the tube to the model
        if (mv) { var a = L(1, '@pay', -500), u = { x: X0 - 6, y: Y, z: 14, s: .001 }; t.move('c1s', true, [[0, u], [a, u, t.OUT], [a + 200, { x: X0 + 40, y: Y, z: 14 }, 'linear'], [a + 1150, { x: X1 - 50, y: Y, z: 14 }, t.IN], [a + 1330, { x: X1 - 10, y: Y, z: 14, s: .001 }]]); t.dots('c1d', mv, L(1, '@due', 0) * k.RATE, 3200); }
        if (mv) { t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(0); if (mv) W.forEach(function (q, i) { var a = L(2, '@yes', 250) + i * 550, u = { x: X1 - 20, y: Y, z: 14, s: .001 }; t.move('c1t' + i, true, [[0, u], [a, u, t.OUT], [a + 180, { x: X1 - 50, y: Y, z: 14 }, 'linear'], [a + 900, { x: X0 + 40, y: Y, z: 14 }, t.IN], [a + 1050, { x: X0 - 6, y: Y, z: 14, s: .001 }]]); }); },
      3: function (mv) {
        rest(1); if (!mv) return; var d = L(3, '@drops', 100), a = Math.max(d - 1050, 1), u = { x: X1 - 20, y: Y, z: 14, s: .001 }, pa = { x: 800, y: Y + 2, z: 20 }, pb = { x: 934, y: Y + 2, z: 20 };
        t.move('c1l', true, [[0, LH], [d, LH, t.OUT], [d + 130, Object.assign({}, LB, { rz: 18 }), t.IO], [d + 420, LB]]); t.move('c1r', true, [[0, RH], [d, RH, t.OUT], [d + 130, Object.assign({}, RB, { rz: -18 }), t.IO], [d + 420, RB]]);
        // the last words are in the tube when it breaks: they turn to clay, fall and land
        [['c1a', 'c1h', 'c1u', pa, FA, 0], ['c1b', 'c1i', 'c1v', pb, FB, 460]].forEach(function (q) { var b = a + q[5], f = d + 160 + q[5] / 2, w = [[0, u], [b, u, t.OUT], [b + 160, { x: X1 - 40, y: Y, z: 14 }, 'linear'], [d, q[3]], [f, q[3], t.IN], [f + 620, q[4], t.OUT], [f + 760, Object.assign({}, q[4], { y: q[4].y - 18, rx: 34 }), t.IN], [f + 900, q[4]]]; t.move(q[0], true, w); t.tint(q[0], q[1], w, d + 60, 300); var o = Object.assign({ o: 0 }, under(q[4])); t.move(q[2], true, [[0, o], [f + 300, o], [f + 640, under(q[4])]]); });
      },
      4: function () { rest(1); }, 5: function (mv) { rest(1); lift(mv, L(5, '@nothing', 100)); }, 6: function () { rest(1); }, 7: function (mv) { rest(1); lift(mv, L(7, '@complete', 0)); }
    } };
  };
})();

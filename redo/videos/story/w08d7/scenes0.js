/* Step 1, the opening, in the studio look: a safe with the money of the customer. The question comes, the door swings open by itself, and a payment flies out. It turns to clay on its way. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 336, H = 336, DW = 256, DH = 256;
  var CUSTOMER = { pose: 'phone', top: '#4F8088', topD: '#3E676E', hair: '#6B4A32', cut: 'curly', skin: '#E0B598', skinD: '#C79A7C', wears: 'hoodie', pants: '#3A4560', pantsD: '#2F3850' }, HERE = { x: 184, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 326, z: -200, ry: -56, rx: -6 }, A = { x: 976, y: 326, ry: -30, rx: -6 };
  var thing = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  var word = function (id, q, z, c, w) { return thing(id, '<div class="a t" style="left:' + -w / 2 + 'px;top:' + -z * .6 + 'px;width:' + w + 'px;text-align:center;font-size:' + z + 'px;font-weight:720;letter-spacing:-.02em;color:' + c + ';white-space:nowrap">' + q + '</div>'); };
  // the door: its hinge is at the left edge, so it turns around x = 0. A wheel stands in its middle
  var door = function () {
    var i, s = '', b = 'left:0;top:' + -DH / 2 + 'px;width:' + DW + 'px;height:' + DH + 'px;border-radius:26px;'; for (i = 26; i > 0; i -= 3) s += '<div class="a" style="' + b + 'background:#B4C3DE;transform:translateZ(' + -i + 'px)"></div>';
    s += '<div class="a" style="' + b + 'background:linear-gradient(168deg,#FFFFFF,#F1F5FC 55%,#DCE6F5);box-shadow:inset 0 0 0 1.5px rgba(150,170,205,.6)"></div>';
    s += '<svg class="a" style="left:' + (DW / 2 - 62) + 'px;top:-62px;transform:translateZ(3px);overflow:visible" width="124" height="124" viewBox="-62 -62 124 124"><circle r="52" fill="#EAF1FC" stroke="#8FAFE3" stroke-width="9"/><path d="M-52 0H52M0 -52V52" stroke="#8FAFE3" stroke-width="8" stroke-linecap="round"/><circle r="15" fill="#4680DB"/></svg>';
    return thing('c1d', s);
  };
  S[1] = function () {
    var s = t.light(), PAY = { icon: 'money', fs: 28, h: 76, w: 206, r: 24, d: 13, pad: 24 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: '@nobody' }, HERE) + t.tag(96, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.says(296, 34, ['What do I owe?', 'Please take care of it.'], { on: 1, off: 5, wait: '@owe' }, { size: 28, tail: 34 }) + t.sheet(362, 184, 330, 158, 'Assistant', { on: 2, off: 5, wait: '@assistant' }) + t.typing('c1e', 396, 274, { on: 2, off: '2@pays', wait: '@assistant' }) + t.words(394, 246, 52, ['Paid.'], { on: 2, off: 5, wait: '@pays' });
    s += t.scene(t.caustic('c1f', 560, 96) + t.solid('c1w', '', W, H, 'sky', { d: 190, r: 34 }) + t.solid('c1i', '', DW, DH, ['#33425F', '#3C4D6E', '#46587C', '#2B3853', '#fff'], { d: 2, r: 26 }) + word('c1t', 'Your money', 26, '#1B2438', 260) + door() + t.shade('c1u', 220, 42, .16) + t.card('c1a', '$84.20', Object.assign({ kind: 'me' }, PAY)) + t.card('c1h', '$84.20', Object.assign({ kind: 'hot' }, PAY)), { on: 0 }, 'c1c');
    s += t.stamp(420, 366, 'Nobody said yes', { on: 3, off: 5, wait: '@nobody' }, -3) + t.log(392, 456, 'app.log: 0 errors', { on: 4, off: 5, wait: '@stopped' });
    s += t.name(84, 84, ['A write tool'], ['A function that changes something.', 'Here, it moves money'], { on: 5, wait: 0 }, '@changes', 104);
    s += t.promise(92, 424, [['Put a stop in front of it', '@stop'], ['Let it pay only once', '@once'], ['Prove both', '@prove']], 6);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (P) { return { x: P.x, y: P.y + 214, z: -300, s: 1.2 }; }, tiny = function (P) { return Object.assign({}, P, { s: .001 }); };
    var hinge = function (P, r) { var q = t.on(P, { x: -DW / 2, y: 18, z: 16 }); return Object.assign({}, q, { ry: P.ry + r }); }, IN = t.on(A, { x: 0, y: 18, z: 8 }), F = { x: 700, y: 566, z: 90, rx: 38, rz: -8 }, UF = { x: 703, y: 594, z: 40 }, MID = { x: 760, y: 300, z: 190, ry: -8, rz: -5 };
    function safe(P, r) { t.move('c1w', false, [[0, P]]); t.move('c1i', false, [[0, t.on(P, { x: 0, y: 18, z: 3 })]]); t.move('c1t', false, [[0, t.on(P, { x: 0, y: -138, z: 4 })]]); t.move('c1d', false, [[0, hinge(P, r)]]); t.move('c1f', false, [[0, foot(P)]]); }
    // o: the door is open, f: the payment lies on the floor
    function rest(P, o, f) { safe(P, o ? -82 : 0); t.move('c1a', false, [hide]); t.move('c1h', false, [f ? [0, F] : hide]); t.move('c1u', false, [f ? [0, UF] : hide]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0, 0); },
      1: function (mv) { rest(A, 0, 0); if (!mv) return; var D = 1700, m = function (id, f) { t.move(id, true, [[0, f(A0), t.OUT], [D, f(A)]]); }; m('c1w', function (P) { return P; }); m('c1i', function (P) { return t.on(P, { x: 0, y: 18, z: 3 }); }); m('c1t', function (P) { return t.on(P, { x: 0, y: -138, z: 4 }); }); m('c1d', function (P) { return hinge(P, 0); }); m('c1f', foot);
        t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.6, x: 3 }, 'ease-in-out'], [1, { ry: 1 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.4, { s: 1.025, x: -4 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 1, 0); if (!mv) return; t.dots('c1e', mv, L(2, '@assistant', 0) * k.RATE, 3000); var a = L(2, '@else', 100); t.move('c1d', true, [[0, hinge(A, 0)], [a, hinge(A, 0), t.IO], [a + 1100, hinge(A, -82)]]); },
      3: function (mv) {
        rest(A, 1, 1); if (!mv) return; var a = 150, d = Math.max(L(3, '@leave', 0), a + 1100);
        t.move('c1a', true, [[0, tiny(IN)], [a, tiny(IN), t.OUT], [a + 260, Object.assign({}, IN, { z: IN.z + 70 }), t.IO], [d, MID], [d + 1, tiny(MID)]]);
        t.move('c1h', true, [[0, tiny(MID)], [d - 1, tiny(MID)], [d, MID, t.IN], [d + 640, F, t.OUT], [d + 780, Object.assign({}, F, { y: F.y - 18, rx: 30, rz: -11 }), t.IN], [d + 920, F]]); t.move('c1u', true, [[0, tiny(UF)], [d + 320, tiny(UF)], [d + 640, UF]]);
      },
      4: function () { rest(A, 1, 1); }, 5: function (mv) { rest(A, 1, 1); var a = L(5, '@money', 200); t.move('c1h', mv, [[0, F], [a, F, t.IO], [a + 320, Object.assign({}, F, { y: F.y - 28, z: 140, rx: 20, rz: 3 }), t.IO], [a + 900, F]]); },
      // the door closes at "stop"
      6: function (mv) { rest(A, 0, 1); if (mv) { var a = L(6, '@stop', 200); t.move('c1d', true, [[0, hinge(A, -82)], [a, hinge(A, -82), t.IO], [a + 1000, hinge(A, 0)]]); } }
    } };
  };
})();

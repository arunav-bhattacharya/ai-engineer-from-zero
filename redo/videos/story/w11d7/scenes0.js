/* Step 1, the opening, in the studio look: a block is the model of the vendor. Yesterday a voice message goes in and a text comes out. Today the lamp goes out, the block turns grey, the plug falls, and the message comes back as clay.
   Then three small screens come up in front of it, each one with one number. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 320, H = 280, D = 110, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 300, z: -160, ry: -60, rx: 4 }, A = { x: 966, y: 296, ry: -30, rx: 4 }, C = { x: 930, y: 270, z: -150, ry: -22, rx: 4 };
  var CUSTOMER = { pose: 'phone', top: '#9C8456', topD: '#7E6A43', hair: '#4A332A', cut: 'pony', skin: '#C48D66', skinD: '#A97550', pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  function block(on) {
    var s = '', i, c = on ? ['#7D9BCB', '#A9C0E6'] : ['#7C8392', '#A4AAB7'];
    for (i = -D; i <= 0; i += 3) s += a(-W / 2, -H / 2, W, H, 'border-radius:38px;background:' + (i < -D + 4 ? c[0] : c[1]) + ';transform:translateZ(' + i + 'px)');
    s += a(-W / 2, -H / 2, W, H, 'border-radius:38px;transform:translateZ(1px);background:' + (on ? 'linear-gradient(150deg,#FFFFFF,#E3ECFB)' : 'linear-gradient(150deg,#DADDE4,#B9BFCB)') + ';box-shadow:inset 0 0 0 1.8px ' + c[1]);
    for (i = 0; i < 16; i += 2) s += a(-46, -78, 92, 92, 'border-radius:50%;transform:translateZ(' + (2 + i) + 'px);background:' + (i > 13 ? (on ? 'radial-gradient(circle at 38% 32%,#A9C9FF,#3F78D4 70%)' : 'radial-gradient(circle at 38% 32%,#8A909D,#565D6B 70%)') : (on ? '#2F5CB0' : '#474D59')));
    s += a(-10, -58, 7, 30, 'left:-3.5px;border-radius:4px;transform:translateZ(18px);background:rgba(255,255,255,' + (on ? '.95' : '.5') + ')');
    return s + a(-W / 2, 40, W, 40, 'text-align:center;white-space:nowrap;font-size:28px;font-weight:700;color:' + (on ? '#1F2A44' : '#3B414D') + ';transform:translateZ(3px)', '<span class="dg">' + (on ? 'The model' : 'Switched off') + '</span>') + a(-W / 2, 78, W, 34, 'text-align:center;white-space:nowrap;font-size:23px;font-weight:500;color:' + (on ? '#4A5670' : '#4A505C') + ';transform:translateZ(3px)', '<span class="dg">of the vendor</span>');
  }
  // a screen: a thin board of glass with one number and one line. Its middle is 0, 0
  var screen = function (big, small, c) { var s = '', w = 210, h = 150, i; for (i = 0; i < 16; i += 2) s += a(-w / 2, -h / 2, w, h, 'border-radius:24px;transform:translateZ(' + i + 'px);background:' + (i > 13 ? 'linear-gradient(160deg,#FFFFFF,#EDF3FD)' : '#9DB6DE')); return s + a(-w / 2, -h / 2, w, h, 'box-sizing:border-box;border-radius:24px;border:3px solid ' + c + ';transform:translateZ(16px)') + a(-w / 2, -44, w, 50, 'text-align:center;white-space:nowrap;font-size:36px;font-weight:700;color:' + c + ';transform:translateZ(17px)', '<span class="dg">' + big + '</span>') + a(-w / 2, 14, w, 40, 'text-align:center;white-space:nowrap;font-size:25px;font-weight:600;color:#22304F;transform:translateZ(17px)', '<span class="dg">' + small + '</span>'); };
  var SC = [['40 of 48', 'How good?', '#2F6FD6'], ['0.09 s', 'How fast?', '#7A62B5'], ['January', 'How long?', '#3E8A5E']];
  S[1] = function () {
    var s = t.light(), F = { fs: 25, h: 62, r: 20, d: 13, pad: 20 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 5, wait: '@error' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 520, 84, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + block(1) + '</div><div class="a d3" id="c1h" style="left:0;top:0">' + block(0) + '</div>' + t.card('c1i', '▂▅▃▇▂▆', Object.assign({}, F, { kind: 'me' })) + t.card('c1o', '“Pay my bill”', F) + t.card('c1v', '▂▅▃▇▂▆', Object.assign({}, F, { kind: 'me' })) + t.card('c1x', '▂▅▃▇▂▆', Object.assign({}, F, { kind: 'hot' })) + SC.map(function (q, i) { return '<div class="a d3" id="c1s' + i + '" style="left:0;top:0">' + screen(q[0], q[1], q[2]) + '</div>'; }).join(''), { on: 0 }, 'c1c');
    s += t.says(326, 58, ['▂▅▃▇▂▆▃▅  0:04'], { on: 1, off: 5, wait: '@voice' }, { size: 28, tail: 40 });
    s += t.sheet(394, 176, 300, 132, 'Your app', { on: 1, off: 5, wait: '@app' }, 1) + t.words(425, 240, 32, ['“Pay my bill”'], { on: 1, off: '2@error', wait: '@text' }) + t.words(425, 240, 32, ['Error'], { on: 2, off: 5, wait: '@error' }) + t.stamp(596, 152, 'Today', { on: 2, off: 5, wait: '@error' });
    s += t.sheet(394, 366, 300, 124, 'Your manager', { on: 3, off: 5, wait: '@manager' }, 0) + t.words(425, 424, 30, ['Our own model?'], { on: 3, off: 5, wait: '@own' }) + t.note(546, 528, 'One hour', { on: 4, off: 5, wait: '@hour' });
    s += t.name(84, 96, ['Your own', 'model'], ['The review: from the choice', 'to the crash'], { on: 5, wait: '@models' }, '@choice', 104);
    s += t.promise(92, 482, [['How good it is', '@good'], ['How fast it is', '@fast'], ['How long it stays', '@long']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 640, z: -300 }; }, on = function (P, x, y, z, s) { return Object.assign(t.on(P, { x: x, y: y, z: z }), { s: s === undefined ? .96 : s }); };
    var FLOOR = { x: 900, y: 552, z: 70, rx: 44, rz: -7, s: .96 }, SP = [{ x: 726, y: 452, z: 60, ry: 16, rx: -4 }, { x: 922, y: 470, z: 80, ry: 0, rx: -4 }, { x: 1112, y: 452, z: 60, ry: -16, rx: -4 }].map(function (p) { return Object.assign(p, { s: .82 }); });
    var tiny = function (p) { return Object.assign({}, p, { s: .001 }); };
    function rest(P, off, clay, scr) { t.move('c1w', false, [[0, off ? NO : P]]); t.move('c1h', false, [[0, off ? P : NO]]); t.move('c1g', false, [[0, foot(P)]]); ['c1i', 'c1o', 'c1v'].forEach(function (id) { t.move(id, false, [[0, NO]]); }); t.move('c1x', false, [[0, clay ? FLOOR : NO]]); SP.forEach(function (p, i) { t.move('c1s' + i, false, [[0, scr ? p : NO]]); }); }
    var into = function (id, P, b, back) { var G0 = on(P, -240, 110, 330, .001), G1 = on(P, -110, 50, 230, 1), IN = on(P, 0, 10, 10, .3); return back ? [G0, G1] : t.move(id, true, [[0, G0], [b, G0, t.OUT], [b + 420, G1, t.IO], [b + 1050, IN], [b + 1062, tiny(IN)]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0); },
      1: function (mv) { rest(A); t.move('c1w', mv, [[0, A0, t.OUT], [1500, A]]); if (!mv) return; into('c1i', A, L(1, '@voice', 0)); var b = L(1, '@text', 500), IN = on(A, 0, 10, 10, .3), O1 = on(A, -110, 70, 230, 1), O2 = on(A, -330, 60, 300, .001);
        t.move('c1o', true, [[0, tiny(IN)], [b, tiny(IN), t.OUT], [b + 560, O1, t.IN], [b + 1200, O2]]);
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) {      // the lamp goes out, and the message hits the grey block and falls
        rest(A, 1, 1); if (!mv) return; var e = Math.max(L(2, '@error', 300), 900), w = into(0, A, 0, 1), HIT = on(A, 0, 10, 40, .96), g = L(2, '@switched', 0);
        t.move('c1w', true, [[0, A], [200, A], [212, tiny(A)]]); t.move('c1h', true, [[0, tiny(A)], [200, tiny(A)], [212, A], [320, Object.assign({}, A, { y: A.y + 9 })], [460, A], [g, A, t.IO], [g + 260, Object.assign({}, A, { z: 60 }), t.IO], [g + 800, A]]);
        var way = [[0, w[0]], [e - 500, w[0], t.OUT], [e - 160, w[1], t.IN], [e + 160, HIT, t.OUT], [e + 420, on(A, -40, 60, 170, .96), t.IN], [e + 900, FLOOR, t.OUT], [e + 1010, Object.assign({}, FLOOR, { y: FLOOR.y - 13 }), t.IN], [e + 1120, FLOOR]]; t.move('c1v', true, way); t.tint('c1v', 'c1x', way, e + 160, 240);
      },
      3: function () { rest(A, 1, 1); }, 4: function () { rest(A, 1, 1); },
      5: function (mv) { rest(C, 1, 0, 0); if (!mv) return; t.move('c1h', true, [[0, A, t.IO], [1000, C]]); t.move('c1x', true, [[0, FLOOR, t.IN], [420, tiny(FLOOR)]]); },
      6: function (mv) { rest(C, 1, 0, 1); if (!mv) return; SP.forEach(function (p, i) { var b = L(6, ['@good', '@fast', '@long'][i], 100), D0 = Object.assign({}, p, { y: p.y + 150, z: 200, rx: 30, s: .001 }); t.move('c1s' + i, true, [[0, D0], [b, D0, t.OUT], [b + 560, Object.assign({}, p, { y: p.y - 16, z: p.z + 50, s: .88 }), t.IO], [b + 960, p]]); }); }
    } };
  };
})();

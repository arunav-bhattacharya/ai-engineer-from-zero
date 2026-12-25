/* Step 1, the opening, in the studio look: an open gate of thick glass. The answers of the bot fly through it from the back to the front, and nobody looks. The wrong one gets to the customer and turns to clay.
   Then a pane with one rule comes down in the gate, and the next wrong answer hits it and falls. The good ones go through. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 400, H = 350, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 300, z: -160, ry: -66, rx: 3 }, A = { x: 948, y: 306, ry: -40, rx: 3, s: .96 }, C = { x: 940, y: 306, ry: -36, rx: 3 };
  var CUSTOMER = { pose: 'phone', top: '#8C7BA6', topD: '#74658D', hair: '#5A3A28', cut: 'bun', skin: '#E3B593', skinD: '#CC9A78', pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  function gate() {
    var s = '', i, ring = function (z, c) { return a(-W / 2, -H / 2, W, H, 'box-sizing:border-box;border-radius:46px;border:34px solid ' + c + ';transform:translateZ(' + z + 'px)'); };
    for (i = -44; i < 40; i += 2) s += ring(i, i < -40 ? '#8FAAD6' : '#B9CBE8');
    s += ring(40, '#EDF3FC') + a(-W / 2, -H / 2, W, H, 'box-sizing:border-box;border-radius:46px;border:1.8px solid #8FA9D3;transform:translateZ(41px)') + a(-W / 2 + 33, -H / 2 + 33, W - 66, H - 66, 'box-sizing:border-box;border-radius:14px;border:1.8px solid #8FA9D3;transform:translateZ(41px)');
    return s;
  }
  // the pane with the rule. Its middle is 0, 0
  var pane = function () { var w = W - 70, h = H - 70, s = '', i; for (i = 0; i < 12; i += 2) s += a(-w / 2, -h / 2, w, h, 'border-radius:12px;background:rgba(92,144,228,' + (i > 9 ? '.34' : '.1') + ');transform:translateZ(' + i + 'px)');
    return s + a(-w / 2, -h / 2, w, h, 'border-radius:12px;box-sizing:border-box;border:2.4px solid #4F87DE;transform:translateZ(12px)') + a(-w / 2, -h / 2 + 22, w, 80, 'text-align:center;font-size:25px;line-height:1.3;font-weight:650;color:#1E3B75;transform:translateZ(14px)', '<span class="dg">Must say:<br>next business day</span>'); };
  var OK = [['c1a', '$3 per payment'], ['c1b', '2 days before'], ['c1e', 'Up to 60 days'], ['c1f', 'Next business day']];
  S[1] = function () {
    var s = t.light(), F = { fs: 25, h: 62, r: 20, d: 14, pad: 20 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: '@but' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 520, 80, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + gate() + '<div class="a d3" id="c1v" style="left:0;top:0">' + pane() + '</div></div>' + OK.map(function (c) { return t.card(c[0], c[1], F); }).join('') + t.card('c1n', 'No, not late', Object.assign({}, F, { kind: 'me' })) + t.card('c1x', 'No, not late', Object.assign({}, F, { kind: 'hot' })) + t.card('c1y', 'No, not late', Object.assign({}, F, { kind: 'hot' })) + t.shade('c1s', 210, 34, .15), { on: 0 }, 'c1c');
    s += t.says(326, 58, ['I paid at 9 pm.', 'Is that late?'], { on: 1, off: 5, wait: '@paid' }, { size: 30, tail: 40 });
    s += t.sheet(394, 212, 300, 164, 'Help bot', { on: 2, off: 5, wait: 0 }, 1) + t.typing('c1t', 426, 310, { on: 2, off: '2@no', wait: 100 }) + t.words(425, 278, 36, ['No, your payment', 'is not late'].slice(0, 0).concat(['No, it is', 'not late']), { on: 2, off: 5, wait: '@no' }) + t.stamp(606, 188, 'Wrong', { on: 3, off: 5, wait: '@but' });
    s += t.note(560, 420, 'Late fee', { on: 3, off: 5, wait: '@fee' }) + t.log(500, 464, '$30', { on: 3, off: 5, wait: '@fee' });
    s += t.name(84, 96, ['Code', 'check'], ['A few lines of plain code', 'that test one rule'], { on: 5, wait: '@code' }, '@lines', 118);
    s += t.promise(92, 482, [['Write a check', '@write'], ['Test the check', '@test'], ['See what it cannot do', '@cannot']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 640, z: -300 }; };
    // a place on the way through the gate: z < 0 is behind it, z > 0 is in front of it
    var on = function (P, x, y, z, s) { return Object.assign(t.on(P, { x: x, y: y, z: z }), { s: s === undefined ? .96 : s }); };
    var UP = { x: 0, y: -330, z: -6, s: .001 }, TOP = { x: 0, y: -40, z: -6, s: .001 }, DOWN = { x: 0, y: 0, z: -6 }, FLOOR = { x: 1010, y: 560, z: 60, rx: 44, rz: 7, s: .94 }, CUST = on(A, 0, 150, 300, 1.02);
    function rest(P, shut, n, fell) {
      t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1v', false, [[0, shut ? DOWN : UP]]); OK.forEach(function (c) { t.move(c[0], false, [[0, NO]]); });
      t.move('c1n', false, [[0, n === 1 ? CUST : NO]]); t.move('c1x', false, [[0, n === 2 ? CUST : NO]]); t.move('c1y', false, [[0, fell ? FLOOR : NO]]); t.move('c1s', false, [[0, fell ? { x: 1012, y: 588 } : NO]]);
    }
    // one good answer flies through the gate from b on
    function fly(id, P, b, y, ms) { ms = ms || 1900; var o = [[0, on(P, 60, y, -560, .001)]]; if (b > 0) o.push([b, on(P, 60, y, -560, .001)]); t.move(id, true, o.concat([[b + 200, on(P, 40, y, -470, .7), t.IO], [b + ms, on(P, 0, y + 20, 250, 1)], [b + ms + 260, on(P, 0, y + 30, 330, .001)]])); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0); },
      1: function (mv) { rest(A); t.move('c1w', mv, [[0, A0, t.OUT], [1700, A]]); if (!mv) return; fly('c1a', A, 900, -40); fly('c1b', A, 2300, 40);
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, 0, 1); var b = L(2, '@no', 1100); b = Math.max(b, 0); t.dots('c1t', mv, 0, 1600); t.move('c1n', mv, [[0, on(A, 60, 0, -560, .001)], [b, on(A, 60, 0, -560, .001)], [b + 200, on(A, 40, 0, -470, .7), t.IO], [b + 1500, on(A, 0, 60, 180, 1), t.OUT], [b + 2000, CUST]]); },
      3: function (mv) { rest(A, 0, 2); if (!mv) return; var b = L(3, '@late', -100), way = [[0, CUST], [b, CUST, t.OUT], [b + 260, Object.assign({}, CUST, { y: CUST.y - 22, s: 1.1 }), t.IO], [b + 900, CUST]]; t.move('c1n', true, way); t.tint('c1n', 'c1x', way, b, 260); },
      4: function (mv) { rest(A, 0, 2); if (!mv) return; fly('c1e', A, 100, -70, 1500); fly('c1a', A, 800, 20, 1500); fly('c1f', A, 1500, -50, 1500); fly('c1b', A, 2200, 30, 1500); },
      5: function (mv) {      // the pane comes down, and the next wrong answer hits it and falls
        rest(C, 1, 0, 1); if (!mv) return; var g = 700, b = L(5, '@test', -900); t.move('c1w', true, [[0, A, t.IO], [900, C]]); t.move('c1x', true, [[0, CUST, t.IN], [420, Object.assign({}, CUST, { y: 700, s: .001 })]]);
        t.move('c1v', true, [[0, TOP], [g, TOP, t.OUT], [g + 40, Object.assign({}, DOWN, { y: -250, s: 1 }), t.IN], [g + 620, DOWN]]);
        t.move('c1y', true, [[0, on(C, 60, 20, -560, .001)], [b, on(C, 60, 20, -560, .001)], [b + 200, on(C, 60, 20, -470, .7), t.IN], [b + 900, on(C, 30, 30, -60, .96), t.OUT], [b + 1180, on(C, 90, 60, -190, .96), t.IN], [b + 1700, FLOOR, t.OUT], [b + 1820, Object.assign({}, FLOOR, { y: FLOOR.y - 14 }), t.IN], [b + 1940, FLOOR]]);
        t.move('c1s', true, [[0, { x: 1012, y: 588, o: 0 }], [b + 1400, { x: 1012, y: 588, o: 0 }], [b + 1700, { x: 1012, y: 588 }]]);
      },
      6: function (mv) { rest(C, 1, 0, 1); if (!mv) return; fly('c1f', C, 500, 60, 1900); fly('c1e', C, 2900, 60, 1900); }
    } };
  };
})();

/* Step 1, the opening, in the studio look: a card with the data drops into the slot of a thick white block, the payment system. The next card hangs on a friendly sentence: it hits the slot, rocks and gets stuck, and the sentence turns to clay. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 410, H = 286, D = 150;
  // a solid block of a white material: its front, its thickness in pale blue. inside: HTML on the front
  var solid = function (id, w, h, d, r, inside) { var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i, q; for (i = d; i > 0; i -= 3) { q = i / d; s += '<div class="a" style="inset:0;border-radius:' + r + 'px;background:rgb(' + Math.round(196 + 14 * (1 - q)) + ',' + Math.round(212 + 11 * (1 - q)) + ',' + Math.round(238 + 5 * (1 - q)) + ');transform:translateZ(' + -i + 'px)"></div>'; } return s + '<div class="a" style="inset:0;border-radius:' + r + 'px;background:linear-gradient(160deg,#FFFFFF 0%,#FBFCFF 55%,#EFF4FC 100%);box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.6),inset 0 2px 0 #fff"></div>' + inside + '</div>'; };
  var P0 = { x: 1010, y: 452, z: -150, ry: -62, rx: -10 }, P = { x: 986, y: 452, ry: -31, rx: -15, s: .92 }, M = { x: 986, y: 66, z: -60, ry: -31, rx: -6 };
  var CUSTOMER = { pose: 'phone', top: '#8CA6CF', topD: '#7690BC', hair: '#7A4A32', cut: 'long', skin: '#D3A688', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var row = function (id, y, a, tick) { return '<div class="a row" id="' + id + '" style="left:26px;top:' + y + 'px;width:' + (W - 52) + 'px;height:62px;border-radius:18px;box-sizing:border-box;padding:0 20px;font-size:25px;font-weight:650;color:' + (tick ? '#1B2438' : '#8E4636') + ';background:' + (tick ? '#E9F1FD' : '#FAECE7') + '"><span class="t">' + a + '</span>' + (tick ? '<svg width="34" height="34" viewBox="0 0 30 30" style="margin-left:auto"><circle cx="15" cy="15" r="15" fill="#4680DB"/><path d="M9 15.600l4.200 4.200L21.400 11" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '') + '</div>'; };
    var data = function (y) { return t.card(null, '$120, Friday', { kind: 'me', icon: 'money', fs: 27, h: 78, w: 264, r: 24, d: 14, pad: 24, at: { x: 0, y: y } }); };
    var talk = function (id, kind) { return '<div class="a d3" id="' + id + '">' + data(-73) + t.card(null, 'Sure! Here is your data:', { kind: kind, fs: 26, h: 64, r: 24, d: 16, pad: 24, w: 352, at: { x: 0, y: 0 } }) + '</div>'; };
    var s = t.light();
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@stops' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1g', 620, 90, .15) + solid('c1w', W, H, D, 34, '<div class="a" style="left:' + (W / 2 - 154) + 'px;top:-19px;width:308px;height:38px;border-radius:19px;background:linear-gradient(180deg,#24365F,#4A628F);transform:translate3d(0,-1.5px,' + -D / 2 + 'px) rotateX(90deg)"></div><div class="a t" style="left:30px;top:24px;font-size:30px;font-weight:700;letter-spacing:-.02em;color:#16203A;transform:translateZ(1px)">Payment system</div>' + row('c1r0', 84, '$120, Friday', 1) + row('c1r1', 160, 'Cannot read the data', 0)) + t.card('c1m', 'AI model', { kind: 'you', icon: '<path d="M12 3l2.200 6.300L20.500 12l-6.300 2.200L12 21l-2.200-6.800L3.500 12l6.300-2.700z"/>', fs: 27, h: 70, w: 208, d: 16 }) + t.card('c1e', 'Email', { kind: 'me', fs: 26, h: 60, d: 12 }) + '<div class="a d3" id="c1a">' + data(0) + '</div>' + talk('c1h', 'you') + talk('c1k', 'hot'), { on: 0 }, 'c1c');
    s += t.says(326, 58, ['Please pay $120', 'by Friday'], { on: 1, off: 3, wait: '@please' }, { size: 30, tail: 40 });
    s += t.says(306, 44, ['Why do I pay', 'a late fee?'], { on: 5, off: 6, wait: '@customer' }, { size: 30, tail: 34 });
    s += t.sheet(394, 202, 330, 142, 'Payment of $120', { on: 5, off: 6, wait: '@payment' }) + t.words(425, 270, 46, ['Not sent'], { on: 5, off: 6, wait: '@stops' }) + t.stamp(430, 362, 'Late fee: $25', { on: 5, off: 6, wait: '@late' });
    s += t.name(84, 86, ['Structured', 'output'], ['The model must reply', 'in one fixed form'], { on: 6, wait: 100 }, '@fixed', 116);
    s += t.promise(92, 484, [['Ask for the form', '@ask'], ['See how it is forced', '@forces'], ['Check the values', '@check']], 7);
    var hide = [[0, { x: 0, y: 0, o: 0 }]], TOP = -H / 2, OUT = t.on(P, { x: 0, y: TOP - 134, z: -D / 2 }), IN = t.on(P, { x: 0, y: TOP + 74, z: -D / 2 }), OUTB = t.on(P, { x: 0, y: TOP - 112, z: -D / 2 }), HIT = t.on(P, { x: 0, y: TOP - 35, z: -D / 2 }), STUCK = Object.assign({}, HIT, { rz: -5 });
    var pop = Object.assign({}, M, { z: -120, s: .5, o: 0 }), E0 = { x: 560, y: 120, z: 40, s: .7, o: 0 };
    // n: how far the story is. 0 nothing, 1 the first card is out, 2 it is paid, 3 the second one is stuck
    function rest(n) {
      t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, { x: P.x - 6, y: 640, z: -300 }]]); t.move('c1m', false, [[0, M]]); t.move('c1e', false, hide); t.move('c1h', false, hide);
      t.move('c1a', false, n === 1 ? [[0, OUT]] : hide); t.move('c1k', false, n === 3 ? [[0, STUCK]] : hide); t.move('c1r0', false, [[0, { z: 1, o: n > 1 ? 1 : 0 }]]); t.move('c1r1', false, [[0, { z: 1, o: n > 2 ? 1 : 0 }]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); t.move('c1w', false, [[0, P0]]); },
      1: function (mv) {
        rest(0); t.move('c1w', mv, [[0, P0, t.OUT], [1700, P]]); t.move('c1m', mv, [[0, Object.assign({}, M, { y: -60 })], [500, Object.assign({}, M, { y: -60 }), t.OUT], [1500, M]]);
        if (mv) { t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {
        rest(1); var a = L(2, '@reads', -500), b = L(2, '@gives', 0);
        t.move('c1e', mv, [[0, E0], [a, E0], [a + 160, { x: 580, y: 118, z: 60 }, t.IO], [a + 1000, { x: M.x - 60, y: M.y + 4, z: 30, ry: -20 }, t.IN], [a + 1200, Object.assign({}, M, { z: -110, s: .6, o: 0 })]]);
        t.move('c1a', mv, [[0, pop], [b, pop], [b + 60, Object.assign({}, pop, { o: 1 }), t.OUT], [b + 850, OUT]]);
      },
      3: function (mv) {
        rest(2); var r = L(3, '@read', -200), a = Math.max(r + 1000, L(3, '@drops', -250)), NEAR = t.on(P, { x: 0, y: TOP - 78, z: -D / 2 }), g = [[0, { z: 1, o: 0 }], [a + 900, { z: 1, o: 0 }], [a + 1200, { z: 1 }]];
        if (mv) { t.move('c1a', true, [[0, OUT], [r, OUT, t.IO], [r + 800, NEAR], [a, NEAR, t.IO], [a + 220, Object.assign({}, NEAR, { y: NEAR.y - 14 }), t.IN], [a + 900, IN], [a + 960, Object.assign({}, IN, { o: 0 })]]); t.move('c1r0', true, g); }
      },
      4: function (mv) {
        rest(3); if (!mv) return;
        var a = L(4, '@puts', 0), f = L(4, '@code', 0), up = function (d, r) { return Object.assign({}, HIT, { y: HIT.y - d, rz: r }); };
        var small = Object.assign({}, M, { y: M.y + 12, z: -120, s: .26 });      // it waits behind the label of the model
        var way = [[0, small], [a, small, t.OUT], [a + 850, OUTB], [f, OUTB, t.IN], [f + 380, HIT, t.OUT], [f + 560, up(26, 4), t.IN], [f + 760, up(0, 6), 'ease-in-out'], [f + 1020, up(5, -9), 'ease-in-out'], [f + 1280, up(0, -3), 'ease-in-out'], [f + 1500, STUCK]];
        t.move('c1h', true, way); t.tint('c1h', 'c1k', way, f + 380, 420);
        t.move('c1r1', true, [[0, { z: 1, o: 0 }], [f + 1100, { z: 1, o: 0 }], [f + 1400, { z: 1 }]]);
      },
      5: function (mv) { rest(3); shake(mv, L(5, '@stops', 0)); }, 6: function () { rest(3); }, 7: function (mv) { rest(3); shake(mv, L(7, '@values', -300)); }
    } };
    function shake(mv, a) { if (mv) t.move('c1k', true, [[0, STUCK], [a, STUCK, 'ease-in-out'], [a + 260, Object.assign({}, STUCK, { y: STUCK.y - 12, rz: 3 }), 'ease-in-out'], [a + 520, Object.assign({}, STUCK, { rz: -8 }), 'ease-in-out'], [a + 760, STUCK]]); }
  };
})();

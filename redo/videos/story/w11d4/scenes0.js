/* Step 1, the opening, in the studio look: a thick block is the model. The message flies in, and a long clay text falls out. For a full training the block grows, turns to clay and hits the frame of the computer.
   Then it is small again, a thin blue plate slides in front of it, and one short label comes out. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 300, H = 260, D = 120, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 306, z: -160, ry: -58, rx: 4 }, A = { x: 960, y: 306, ry: -28, rx: 4 }, C = { x: 944, y: 306, ry: -28, rx: 4 };
  var CUSTOMER = { pose: 'phone', top: '#6E86AB', topD: '#566E93', hair: '#A9ADB8', cut: 'crop', skin: '#E6BC9B', skinD: '#CE9F7D', beard: 1, pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  function block(hot) {
    var s = '', i, j, c = hot ? ['#8E4636', '#C9705A', '#D98A76', '#fff'] : ['#7D9BCB', '#A9C0E6', '#DCE7F8', '#1F2A44'];
    for (i = -D; i <= 0; i += 3) s += a(-W / 2, -H / 2, W, H, 'border-radius:34px;background:' + (i < -D + 4 ? c[0] : c[1]) + ';transform:translateZ(' + i + 'px)');
    s += a(-W / 2, -H / 2, W, H, 'border-radius:34px;transform:translateZ(1px);background:' + (hot ? 'linear-gradient(150deg,#D98470,#BB5F49)' : 'linear-gradient(150deg,#FFFFFF,#E6EEFB)') + ';box-shadow:inset 0 0 0 1.8px ' + c[1]);
    for (i = 0; i < 4; i++) for (j = 0; j < 7; j++) s += a(-126 + j * 37, -34 + i * 37, 30, 30, 'border-radius:8px;transform:translateZ(2px);background:' + (hot ? 'rgba(255,255,255,' + (.16 + ((i * 5 + j * 3) % 4) * .07) + ')' : ['#C3D5F1', '#DCE7F8', '#AFC6EA', '#CEDDF4'][(i * 5 + j * 3) % 4]));
    return s + a(-W / 2, -H / 2 + 22, W, 40, 'text-align:center;white-space:nowrap;font-size:28px;font-weight:700;color:' + c[3] + ';transform:translateZ(3px)', '<span class="dg">' + (hot ? 'Training: 32 GB' : 'The model') + '</span>');
  }
  // the frame of the computer: the block must fit into it
  var frame = function () { var s = '', w = 430, h = 366, i; for (i = -10; i <= 10; i += 2) s += a(-w / 2, -h / 2, w, h, 'box-sizing:border-box;border-radius:44px;border:9px solid ' + (i > 8 ? '#5C7FB8' : '#3F5C8F') + ';transform:translateZ(' + i + 'px)'); return s; };
  var plate = function () { var s = '', w = W + 26, h = H + 22, i; for (i = 0; i < 14; i += 2) s += a(-w / 2, -h / 2, w, h, 'border-radius:36px;transform:translateZ(' + i + 'px);background:rgba(76,132,224,' + (i > 11 ? '.3' : '.09') + ')'); return s + a(-w / 2, -h / 2, w, h, 'box-sizing:border-box;border-radius:36px;border:3px solid #3F78D4;transform:translateZ(14px)') + a(-w / 2, h / 2 - 48, w, 40, 'text-align:center;font-size:27px;font-weight:700;color:#173F86;transform:translateZ(15px)', '<span class="dg">LoRA</span>'); };
  S[1] = function () {
    var s = t.light(), F = { fs: 25, h: 62, r: 20, d: 13, pad: 20 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: 0 }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 500, 84, .13) + '<div class="a d3" id="c1f" style="left:0;top:0">' + frame() + '</div><div class="a d3" id="c1w" style="left:0;top:0">' + block(0) + '</div><div class="a d3" id="c1h" style="left:0;top:0">' + block(1) + '</div><div class="a d3" id="c1l" style="left:0;top:0">' + plate() + '</div>' + t.card('c1i', 'Why this fee?', Object.assign({}, F, { kind: 'me' })) + t.card('c1x', 'Here are a few ways to label ...', Object.assign({}, F, { kind: 'hot' })) + t.card('c1b', 'late fee', Object.assign({}, F, { kind: 'me', fs: 28 })) + t.shade('c1s', 330, 34, .15), { on: 0 }, 'c1c');
    s += t.says(326, 58, ['Why is there an extra', 'fee on my bill?'], { on: 1, off: 5, wait: '@why' }, { size: 28, tail: 40 });
    s += t.sheet(394, 212, 286, 132, 'Your app', { on: 1, off: 5, wait: '@why+1500' }, 1) + t.typing('c1t', 426, 302, { on: 1, off: '3@days', wait: '@why+1600' }) + t.words(425, 270, 32, ['No answer'], { on: 3, off: 5, wait: '@days' });
    s += t.note(556, 396, 'Label: none', { on: 3, off: 5, wait: '@no' });
    s += t.note(556, 396, 'Expected: late fee', { on: 2, off: 3, wait: '@label' });
    s += t.note(950, 566, 'Your computer has 27 GB', { on: 4, off: 5, wait: '@computer' });
    s += t.name(84, 118, ['LoRA'], ['Train a small add-on,', 'and leave the model as it is'], { on: 5, wait: '@lora' }, '@small', 150);
    s += t.promise(92, 482, [['How it works', '@works'], ['How to train it', '@train'], ['How to use it', '@use']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 640, z: -300 }; }, on = function (P, x, y, z, s) { return Object.assign(t.on(P, { x: x, y: y, z: z }), { s: s === undefined ? .96 : s }); };
    var FLOOR = { x: 880, y: 578, z: 70, rx: 46, rz: -5, s: .96 }, OUT = on(C, -60, 196, 150, 1.05), PL = function (P, z) { return t.on(P, { x: 0, y: 0, z: z }); }, BIG = function (P) { return Object.assign({}, P, { s: 1.52 }); };
    function rest(P, m) {   // m: big = the training, lora = the plate, x = the long text on the floor
      t.move('c1w', false, [[0, m.big ? NO : P]]); t.move('c1h', false, [[0, m.big ? BIG(P) : NO]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1f', false, [[0, m.frame ? PL(P, 14) : NO]]); t.move('c1l', false, [[0, m.lora ? PL(P, 34) : NO]]);
      t.move('c1i', false, [[0, NO]]); t.move('c1x', false, [[0, m.x ? FLOOR : NO]]); t.move('c1s', false, [[0, m.x ? { x: 884, y: 604 } : NO]]); t.move('c1b', false, [[0, m.b ? OUT : NO]]);
    }
    var tiny = function (p) { return Object.assign({}, p, { s: .001 }); };
    var fly = function (P, b) { var G0 = on(P, -220, 120, 330, .001), G1 = on(P, -90, 60, 230, 1), IN = on(P, 0, 10, 8, .3); t.move('c1i', true, [[0, G0], [b, G0, t.OUT], [b + 420, G1, t.IO], [b + 1100, IN], [b + 1112, tiny(IN)]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, {}); },
      1: function (mv) { rest(A, {}); t.move('c1w', mv, [[0, A0, t.OUT], [1500, A]]); if (!mv) return; fly(A, L(1, '@why', -500));
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) { rest(A, { x: 1 }); if (!mv) return; var b = L(2, '@writes', 200), IN = on(A, 0, 20, 10, .3), UP = on(A, -20, 40, 210, 1.05);
        t.move('c1x', true, [[0, tiny(IN)], [b, tiny(IN), t.OUT], [b + 600, UP, t.IN], [b + 1250, FLOOR, t.OUT], [b + 1360, Object.assign({}, FLOOR, { y: FLOOR.y - 12 }), t.IN], [b + 1470, FLOOR]]); t.move('c1s', true, [[0, { x: 884, y: 604, o: 0 }], [b + 950, { x: 884, y: 604, o: 0 }], [b + 1250, { x: 884, y: 604 }]]); },
      3: function () { rest(A, { x: 1 }); },
      4: function (mv) {      // the frame of the computer comes, and the block grows until it hits it
        rest(A, { x: 0, frame: 1, big: 1 }); if (!mv) return; var f = 200, b = L(4, '@full', 100), m = function (z) { return Object.assign({}, A, { s: z }); };
        t.move('c1x', true, [[0, FLOOR, t.IN], [320, tiny(FLOOR)]]); t.move('c1f', true, [[0, tiny(PL(A, 14))], [f, tiny(PL(A, 14)), t.OUT], [f + 600, PL(A, 14)]]); b = Math.max(b, 900);
        t.move('c1w', true, [[0, A], [b, A, t.IN], [b + 500, m(1.2)], [b + 512, tiny(A)]]); t.move('c1h', true, [[0, tiny(A)], [b + 500, tiny(A)], [b + 512, m(1.2), t.OUT], [b + 1100, m(1.56), t.IO], [b + 1300, m(1.49), t.IO], [b + 1500, m(1.52)]]);
        t.move('c1f', true, [[0, tiny(PL(A, 14))], [f, tiny(PL(A, 14)), t.OUT], [f + 600, PL(A, 14)], [b + 1000, PL(A, 14)], [b + 1100, Object.assign(PL(A, 14), { x: PL(A, 14).x + 8, rz: 1 })], [b + 1200, Object.assign(PL(A, 14), { x: PL(A, 14).x - 6, rz: -.8 })], [b + 1320, PL(A, 14)]]);
      },
      5: function (mv) {      // small again, and the thin plate slides in front of it
        rest(C, { lora: 1 }); if (!mv) return; var b = L(5, '@small', 300); t.move('c1h', true, [[0, BIG(A), t.IN], [500, Object.assign({}, A, { s: 1.02 })], [512, tiny(A)]]); t.move('c1w', true, [[0, tiny(A)], [500, tiny(A)], [512, Object.assign({}, A, { s: 1.02 }), t.IO], [1200, C]]); t.move('c1f', true, [[0, PL(A, 14), t.IN], [420, tiny(PL(A, 14))]]);
        var S0 = t.on(C, { x: 420, y: 0, z: 60 }); b = Math.max(b, 1300); t.move('c1l', true, [[0, tiny(S0)], [b, tiny(S0), t.OUT], [b + 260, S0, t.IO], [b + 1100, PL(C, 34)]]);
      },
      6: function (mv) { rest(C, { lora: 1, b: 1 }); if (!mv) return; fly(C, 500); var IN = on(C, 0, 20, 50, .3); t.move('c1b', true, [[0, tiny(IN)], [1900, tiny(IN), t.OUT], [2500, Object.assign({}, OUT, { s: 1.14 }), t.IO], [2950, OUT]]); }
    } };
  };
})();

/* Step 1, the opening, in the studio look: a thick white letter box for the model. Its window shows one short note, and its flap is shut. The name, the rules and the fee of the company
   fly to the slot, hit the flap and fall to the floor, and the fee turns to clay. Then the flap opens, and they go in, one after the other. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 380, H = 536, D = 124, X0 = -W / 2, SLOT = -196;
  var A0 = { x: 1010, y: 316, z: -160, ry: -62, rx: 3 }, A = { x: 984, y: 314, ry: -34, rx: 3, s: .96 }, C = { x: 990, y: 314, ry: -34, rx: 3, s: .98 };
  var CUSTOMER = { pose: 'phone', top: '#7B8FB5', topD: '#65789C', hair: '#2B2523', cut: 'crop', skin: '#8F5F42', skinD: '#784C33', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // the three things that the model must know: its words, its place on the floor, its row in the window
  var FACT = [['We are Pay River', { x: 484, y: 606, z: 20, rx: 42, rz: 5, s: .92 }, 'name'], ['No promise of refunds', { x: 622, y: 512, z: 0, rx: 42, rz: -4, s: .92 }, 'rules'], ['Late fee: $25', { x: 756, y: 600, z: 60, rx: 40, rz: -7, s: .96 }, 'fees']], ROW = function (i) { return { x: 0, y: -44 + i * 77, z: 16 }; };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  function body() {
    var s = '', i;
    for (i = D; i > 0; i -= 2) s += a(X0, -H / 2, W, H, 'border-radius:46px;background:' + (i > D - 5 ? '#AFC1E0' : '#D3DFF1') + ';transform:translateZ(' + -i + 'px)');
    s += a(X0, -H / 2, W, H, 'border-radius:46px;background:linear-gradient(150deg,#FFFFFF 0%,#FBFCFF 48%,#EAF0FA 100%);box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.72)');
    s += a(-146, SLOT - 17, 292, 34, 'border-radius:17px;background:linear-gradient(180deg,#26365C 0%,#46598A 100%);transform:translateZ(1px)');
    s += a(X0, -138, W, 34, 'text-align:center;font-size:25px;font-weight:650;color:#22304F;transform:translateZ(1px)', '<span class="t">What the model reads</span>');
    return s + a(X0 + 20, -92, W - 40, 334, 'border-radius:28px;transform:translateZ(1px);background:linear-gradient(180deg,#C9D7EE 0%,#DEE8F7 16%,#EEF3FB 100%);box-shadow:inset 0 0 0 1.5px rgba(130,156,202,.5)');
  }
  // the flap in front of the slot: a solid blue bar that turns up around its upper edge
  var flap = function () { var s = '', i, b = function (z, bg) { return a(-160, -29, 320, 58, 'border-radius:20px;background:' + bg + ';transform:translateZ(' + z + 'px)'); }; for (i = 4; i < 20; i += 2) s += b(i, '#3767B8'); return '<div class="a d3" id="c1v" style="left:0;top:0">' + s + b(20, t.face('me')) + a(-46, -4, 92, 8, 'border-radius:4px;background:rgba(255,255,255,.55);transform:translateZ(21px)') + '</div>'; };
  S[1] = function () {
    var s = t.light(), BIG = { fs: 28, h: 72, r: 26, d: 14 }, SMALL = { fs: 24, h: 60, w: 306, r: 22, d: 10, pad: 22 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 6, wait: '@no' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(t.shade('c1g', 500, 84, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + body() + t.card('c1n', 'Answer the customers', Object.assign({ kind: 'you' }, SMALL)) + FACT.map(function (q, i) { return t.card('c1r' + i, q[0], Object.assign({ kind: i === 2 ? 'me' : 'you' }, SMALL)); }).join('') + flap() + '</div>'
      + [0, 1, 2].map(function (i) { return t.shade('c1s' + i, 320, 44, .16); }).join('') + FACT.map(function (q, i) { return t.card('c1f' + i, q[0], Object.assign({ kind: i === 2 ? 'me' : 'you', icon: i === 2 ? 'money' : 0 }, BIG)); }).join('') + t.card('c1k', FACT[2][0], Object.assign({ kind: 'hot', icon: 'money' }, BIG)), { on: 0 }, 'c1c');
    s += t.says(326, 58, ['Why must I', 'pay a late fee?'], { on: 1, off: 6, wait: '@why' }, { size: 30, tail: 40 });
    s += t.sheet(394, 206, 356, 176, 'Support bot', { on: 1, off: 6, wait: '@pay' }, 1) + t.typing('c1d', 426, 300, { on: 1, off: '2@which', wait: '@pay+200' });
    s += t.words(425, 272, 40, ['Which company', 'do you mean?'], { on: 2, off: 6, wait: '@which' });
    s += t.stamp(612, 184, 'No help', { on: 5, off: 6, wait: '@no' });
    s += t.log(446, 402, 'app.log: 0 errors', { on: 4, off: 6, wait: '@no' });
    s += t.name(84, 78, ['Prompt and', 'context'], ['All the text that the model gets,', 'with your instructions in it'], { on: 6, wait: '@context' }, '@instructions', 112);
    s += t.promise(92, 462, [['What to write', '@write'], ['Which facts to send', '@facts'], ['How to check a reply', '@check']], 7);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 650, z: -300 }; }, gone = [[0, { x: 0, y: 0, o: 0 }]], under = function (F) { return { x: F.x + 4, y: F.y + 32, z: F.z - 30 }; };
    var SHUT = { x: 0, y: SLOT, z: 0 }, OPEN = { x: 0, y: SLOT - 40, z: 30, rx: 74 }, hot = 'c1k', IN = t.on(A, { x: 0, y: SLOT, z: 74 }), INC = t.on(C, { x: 0, y: SLOT, z: 60 });
    function rest(P, floor, inside) {
      t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1n', false, [[0, ROW(0)]]); t.move('c1v', false, [[0, inside ? OPEN : SHUT]]);
      FACT.forEach(function (q, i) { t.move('c1f' + i, false, floor && i < 2 ? [[0, q[1]]] : gone); t.move('c1s' + i, false, floor ? [[0, under(q[1])]] : gone); t.move('c1r' + i, false, inside ? [[0, ROW(i + 1)]] : gone); }); t.move(hot, false, floor ? [[0, FACT[2][1]]] : gone);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0); },
      1: function (mv) {
        rest(A); t.move('c1w', mv, [[0, A0, t.OUT], [1700, A]]); t.dots('c1d', mv, L(1, '@pay', 300), 3000);
        if (mv) { t.sway('c1c', 38000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 38000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function () { rest(A); },
      3: function (mv) {      // each fact flies to the slot, hits the flap, and falls to the floor
        rest(A, 1); if (!mv) return;
        FACT.forEach(function (q, i) {
          var F = q[1], b = Math.max(300, L(3, '@' + q[2], -500)) , from = { x: 470 + i * 40, y: 830, z: 220, s: .9 }, low = Object.assign({}, F, { y: F.y - 16, rx: F.rx - 10 });
          var way = [[0, Object.assign({ o: 0 }, from)], [b, Object.assign({ o: 0 }, from)], [b + 120, from, t.IO], [b + 720, IN, 'ease-out'], [b + 860, Object.assign({}, IN, { x: IN.x - 44, y: IN.y - 6, z: IN.z + 50, rz: -9 }), t.IN], [b + 1420, F, t.OUT], [b + 1530, low, t.IN], [b + 1650, F]];
          t.move('c1f' + i, true, way); if (i === 2) t.tint('c1f2', hot, way, b + 760, 300);
          t.move('c1s' + i, true, [[0, Object.assign({ o: 0 }, under(F), { s: .6 })], [b + 1050, Object.assign({ o: 0 }, under(F), { s: .6 }), t.IN], [b + 1420, under(F)]]);
          if (!i) t.move('c1v', true, [[0, SHUT], [b + 700, SHUT, 'ease-out'], [b + 780, { x: 0, y: SLOT, z: -5 }, 'ease-out'], [b + 940, SHUT]]);
        });
      },
      4: function (mv) { rest(A, 1); var F = FACT[2][1], b = L(4, '@model', -300); t.move(hot, mv, [[0, F], [b, F, t.IO], [b + 340, Object.assign({}, F, { y: F.y - 34, z: 130, rx: 22, rz: -4 }), t.IO], [b + 950, F]]); },
      5: function () { rest(A, 1); },
      6: function (mv) {
        rest(C, 0, 1); if (!mv) return;
        t.move('c1w', true, [[0, A], [300, A, t.IO], [1200, C]]); t.move('c1v', true, [[0, SHUT], [900, SHUT, t.IO], [1400, OPEN]]);
        FACT.forEach(function (q, i) {
          var F = q[1], b = 1250 + i * 620, id = i === 2 ? hot : 'c1f' + i, near = Object.assign({}, INC, { x: INC.x - 40, z: INC.z + 60 }), way = [[0, F], [b, F, t.IO], [b + 620, near, t.IN], [b + 860, Object.assign({}, INC, { s: .8 })], [b + 960, Object.assign({}, INC, { s: .7, o: 0 })]];
          t.move(id, true, way); t.move('c1s' + i, true, [[0, under(F)], [b, under(F)], [b + 300, Object.assign({ o: 0 }, under(F))]]);
          var top = { x: 0, y: -70 + i * 20, z: 16, o: 0 }; t.move('c1r' + i, true, [[0, top], [b + 900, top], [b + 1000, { x: 0, y: -60 + i * 20, z: 18 }, t.OUT], [b + 1500, ROW(i + 1)]]);
        });
      },
      7: function () { rest(C, 0, 1); }
    } };
  };
})();

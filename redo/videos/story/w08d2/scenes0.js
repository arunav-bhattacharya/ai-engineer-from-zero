/* Step 1, the opening, in the studio look: a thick block that is the tool. Its front says almost nothing, so a clay card with error 400 comes out. Then the block turns around: its back has one clear text, and the bill comes out. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 420, H = 350, D = 96, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 300, z: -160, ry: -64, rx: 3 }, A = { x: 950, y: 306, ry: -32, rx: 3, s: .92 }, C = { x: 936, y: 306, ry: 150, rx: 3, s: .96 }, CF = { x: 936, y: 306, ry: -30, rx: 3, s: .96 };
  var CUSTOMER = { pose: 'phone', top: '#7FA08C', topD: '#66866F', hair: '#C9A36B', cut: 'long', skin: '#EBC3A2', skinD: '#D3A683', pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var line = function (y, z, w, s, c, f) { return a(-W / 2 + 34, y, W - 68, 40, 'white-space:nowrap;font-size:' + z + 'px;font-weight:' + w + ';color:' + c + ';' + (f || ''), '<span class="dg">' + s + '</span>'); };
  var field = function (y, l, v, c) { return a(-W / 2 + 30, y, W - 60, 62, 'border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1.8px ' + c) + line(y + 14, 26, 600, l, '#22304F', 'left:' + (-W / 2 + 50) + 'px') + a(-10, y + 14, W / 2 - 40, 40, 'text-align:right;font-size:26px;font-weight:650;color:' + c, '<span class="dg">' + v + '</span>'); };
  function face(back) {
    var s = a(-W / 2, -H / 2, W, H, 'border-radius:40px;box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.7);background:' + (back ? 'linear-gradient(150deg,#FFFFFF 0%,#F2F7FF 50%,#DCE8FB 100%)' : 'linear-gradient(150deg,#FFFFFF 0%,#F6F8FC 50%,#E4EAF4 100%)'));
    s += back ? line(-H / 2 + 30, 29, 700, 'find_unpaid_bills', '#1E3B75') + line(-H / 2 + 84, 25, 500, 'Finds the unpaid bills', '#22304F') + line(-H / 2 + 118, 25, 500, 'of one company', '#22304F') + field(26, 'company', 'City Power', '#2F6FD6')
      : line(-H / 2 + 30, 29, 700, 'get_data', '#4A5670') + line(-H / 2 + 80, 25, 500, 'Gets data.', '#4A5670') + field(-26, 'id', '?', '#8E9BB4') + field(56, 'type', '?', '#8E9BB4');
    return s;
  }
  function block() { var s = '', i; for (i = -D / 2; i <= D / 2; i += 2) s += a(-W / 2, -H / 2, W, H, 'border-radius:40px;background:' + (i < -D / 2 + 4 || i > D / 2 - 4 ? '#9DB6DE' : '#C6D5EC') + ';transform:translateZ(' + i + 'px)');
    return s + '<div class="a d3" style="left:0;top:0;transform:translateZ(' + (D / 2 + 1.5) + 'px)">' + face(0) + '</div><div class="a d3" style="left:0;top:0;transform:rotateY(180deg) translateZ(' + (D / 2 + 1.5) + 'px)">' + face(1) + '</div>'; }
  S[1] = function () {
    var s = t.light(), F = { fs: 27, h: 66, r: 22, d: 14, pad: 24 };
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: '@sorry' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 540, 84, .13) + '<div class="a d3" id="c1w" style="left:0;top:0">' + block() + '</div>' + t.card('c1i', 'City Power', Object.assign({}, F, { kind: 'me' })) + t.card('c1e', 'error 400', Object.assign({}, F, { kind: 'hot' })) + t.card('c1b', 'City Power: $20.25', Object.assign({}, F, { kind: 'me' })), { on: 0 }, 'c1c');
    s += t.says(326, 58, ['How much do I owe', 'City Power?'], { on: 1, off: 5, wait: '@how' }, { size: 30, tail: 40 });
    s += t.sheet(394, 212, 310, 164, 'Assistant', { on: 2, off: 5, wait: '@calls' }, 1) + t.typing('c1t', 426, 310, { on: 2, off: '3@sorry', wait: '@calls+150' }) + t.words(425, 278, 36, ['Sorry, I can’t', 'find that'], { on: 3, off: 5, wait: '@sorry' });
    s += t.note(556, 424, 'In the database', { on: 3, off: 5, wait: '@bill' }) + t.log(416, 468, 'City Power  $20.25', { on: 3, off: 5, wait: '@bill' });
    s += t.name(84, 96, ['Good', 'tools'], ['A model understands them', 'at first sight'], { on: 5, wait: '@good' }, '@understands', 118);
    s += t.promise(92, 482, [['Repair a bad tool', '@repair'], ['Test it', '@test'], ['Learn what it sends back', '@send']], 6);
    var NO = { x: 0, y: 0, o: 0 }, foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 640, z: -300 }; }, on = function (P, x, y, z, s) { return Object.assign(t.on(P, { x: x, y: y, z: z }), { s: s === undefined ? .96 : s }); };
    var ERR = on(A, -20, 150, 250, 1), OUT = on(CF, -30, 170, 200, 1);
    function rest(P, e, b) { t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1i', false, [[0, NO]]); t.move('c1e', false, [[0, e ? ERR : NO]]); t.move('c1b', false, [[0, b ? OUT : NO]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0); },
      1: function (mv) { rest(A); t.move('c1w', mv, [[0, A0, t.OUT], [1700, A]]); if (!mv) return;
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) {      // the call goes in, the block shakes, and the error comes out
        rest(A, 1); if (!mv) return; var b = L(2, '@calls', 0), e = Math.max(L(2, '@error', 300), b + 1300), G0 = on(A, -120, 190, 330, .001), G1 = on(A, -60, 60, 250, 1), IN = on(A, 0, -10, 70, .3);
        t.move('c1i', true, [[0, G0], [b, G0, t.OUT], [b + 400, G1], [b + 600, G1, t.IN], [b + 1200, IN], [b + 1212, Object.assign({}, IN, { s: .001 })]]);
        t.move('c1w', true, [[0, A], [b + 1200, A], [b + 1300, Object.assign({}, A, { x: A.x + 9, rz: 1.2 })], [b + 1400, Object.assign({}, A, { x: A.x - 8, rz: -1 })], [b + 1500, Object.assign({}, A, { x: A.x + 5 })], [b + 1620, A]]);
        t.move('c1e', true, [[0, Object.assign({}, IN, { s: .001 })], [e, Object.assign({}, IN, { s: .001 }), t.OUT], [e + 700, on(A, -10, 60, 300, 1.08), t.IO], [e + 1300, ERR]]); t.dots('c1t', true, b + 150, 2600);
      },
      3: function (mv) { rest(A, 1); t.dots('c1t', mv, 0, 1500); },
      4: function (mv) { rest(A, 1); var b = L(4, '@tool', -100); t.move('c1w', mv, [[0, A], [b, A, t.IO], [b + 600, Object.assign({}, A, { x: A.x - 40, z: 90, ry: -22 }), t.IO], [b + 3400, Object.assign({}, A, { x: A.x - 40, z: 90, ry: -22 }), t.IO], [b + 4100, A]]); },
      5: function (mv) { rest(C); if (!mv) return; var b = L(5, '@tool', -300); t.move('c1e', true, [[0, ERR, t.IN], [420, Object.assign({}, ERR, { y: 720, s: .001 })]]); t.move('c1w', true, [[0, A], [b, A, t.IO], [b + 1700, C]]); },
      6: function (mv) { rest(C, 0, 1); var b = L(6, '@repair', -300), IN = on(CF, 0, 60, 70, .3); t.move('c1b', mv, [[0, Object.assign({}, IN, { s: .001 })], [b, Object.assign({}, IN, { s: .001 }), t.OUT], [b + 800, on(CF, -20, 80, 270, 1.08), t.IO], [b + 1400, OUT]]); }
    } };
  };
})();

/* Step 1, the opening, in the studio look: one question, three times. The AI model is a large machine with a reel, and its three sockets are empty. The reel stops at 1%, at no fee and at $17, and each one is wrong.
   Then facts, tools and tests lock into the sockets, and the reel stops at $12. The three answers are real (qwen3.5:4b), the app is an example. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 372, H = 452, D = 150, RH = 138;
  var REEL = ['?', '?', '1%', '?', '?', '?', 'No fee', '?', '?', '?', '$17', '?', '?', '?', '$12', '?'];
  var P0 = { x: 1000, y: 318, z: -430, ry: -64, rx: 3, s: 1.16 }, P1 = { x: 914, y: 318, z: -250, ry: -33, rx: 3, s: 1.16 }, P2 = { x: 966, y: 318, z: -250, ry: -33, rx: 3, s: 1.16 };
  var CUSTOMER = { pose: 'phone', top: '#8576AE', topD: '#6F6199', hair: '#2B2422', cut: 'crop', skin: '#C08C66', skinD: '#A97550', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var div = function (x, y, w, h, r, css, inside, id) { return '<div class="a"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;' + css + '">' + (inside || '') + '</div>'; };
  function solid(id, w, h, d, r, front, side, inside) {
    var i, s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', a = function (z, x) { return '<div class="a" style="inset:0;border-radius:' + r + 'px;transform:translateZ(' + z + 'px);' + x + '"></div>'; };
    for (i = d; i > 0; i -= 2) s += a(-i, 'background:' + side);
    return s + a(0, 'background:' + front + ';box-shadow:inset 0 2px 0 rgba(255,255,255,.75),inset 0 0 0 1.3px rgba(150,170,205,.35)') + '<div class="a d3" style="left:' + w / 2 + 'px;top:' + h / 2 + 'px">' + inside + '</div></div>';
  }
  var cell = function (s, c, y, z) { return '<div class="a" style="left:0;top:' + y + 'px;width:292px;height:' + RH + 'px;line-height:' + (RH - 4) + 'px;text-align:center;font-size:' + (z || 78) + 'px;font-weight:750;letter-spacing:-.03em;color:' + c + '">' + s + '</div>'; };
  var SOCK = [['Facts', -108], ['Tools', 0], ['Tests', 108]], WIN = -132;      // the middle of the reel window
  S[1] = function () {
    var s = t.light();
    s += t.person('z1p', CUSTOMER, { on: 0, off: 7 }, HERE) + t.person('z1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 5, off: 7, wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 7, wait: '@customer' });
    var reel = '<div class="a" id="z1r" style="left:0;top:0;width:292px;height:' + RH + 'px">' + REEL.map(function (q, i) { return cell(q, q === '?' ? '#B9C8E2' : '#16264D', i * RH); }).join('') + '</div>';
    var win = div(-146, WIN - RH / 2, 292, RH, 28, 'overflow:hidden;transform:translateZ(1px);background:linear-gradient(180deg,#DCE6F5 0%,#FFFFFF 26%,#FFFFFF 74%,#DCE6F5 100%)', reel
      + div(0, 0, 292, RH, 28, 'background:' + t.face('hot'), cell('$17', '#fff', 0), 'z1h') + div(0, 0, 292, RH, 28, 'background:' + t.face('me'), cell('$12', '#fff', 0), 'z1k')
      + div(0, 0, 292, RH, 28, 'background:linear-gradient(180deg,rgba(60,84,136,.30) 0%,rgba(60,84,136,0) 24%,rgba(60,84,136,0) 76%,rgba(60,84,136,.30) 100%)'));
    var body = div(-160, WIN - RH / 2 - 14, 320, RH + 28, 40, 'transform:translateZ(.5px);background:linear-gradient(165deg,#33487A 0%,#1C2A4E 70%)') + win
      + '<div class="a t" style="left:-170px;width:340px;top:-36px;text-align:center;font-size:36px;font-weight:700;letter-spacing:-.015em;color:#1B2438;transform:translateZ(2px)">AI model</div>'
      + SOCK.map(function (q) { return div(q[1] - 49, 56, 98, 122, 22, 'transform:translateZ(1px);background:linear-gradient(180deg,#C9D6EC,#E3EBF7);box-shadow:inset 0 5px 9px rgba(50,74,126,.28),inset 0 0 0 1.5px rgba(140,162,204,.55)', '<div style="line-height:118px;text-align:center;font-size:46px;font-weight:700;color:#A9BAD8">?</div>'); }).join('');
    // the arm at the side: it goes down for each question
    var arm = '<div class="a d3" id="z1a" style="left:-17px;top:-150px;width:34px;height:300px"><div class="a" style="left:11px;top:18px;width:12px;height:132px;border-radius:6px;background:linear-gradient(90deg,#9DB0D2,#DCE5F4 45%,#8EA3C9)"></div><div class="a" style="left:-6px;top:-12px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#A9CBFF 0%,#5B91E6 42%,#2F62BC 100%)"></div></div>';
    s += t.scene(t.shade('z1f', 700, 120, .17) + solid('z1b', W, H, D, 60, t.face(['#FFFFFF', '#F6F9FE', '#E6EDF9']), '#C4D2EA', body + '<div class="a d3" style="left:' + (W / 2 + 12) + 'px;top:-60px;transform:translateZ(-64px)">' + arm + '</div>') + SOCK.map(function (q, i) { return t.card('z1c' + i, q[0], { kind: 'me', fs: 25, h: 114, w: 92, pad: 15, d: 20, r: 20 }); }).join(''), { on: 0 }, 'z1m');
    s += t.says(306, 40, ['What is', 'the late fee?'], { on: 1, off: 7, wait: '@what' }, { size: 30, tail: 34 });
    [['1%', 2, '@one'], ['No fee', 3, '@no'], ['$17', 4, '@seventeen']].forEach(function (q, i) { var y = 168 + i * 94;
      s += t.part('<div class="a row" style="left:404px;top:' + y + 'px;width:262px;height:80px;border-radius:26px;background:#fff;border:1.5px solid #DCE4F2;box-sizing:border-box;padding:0 26px;box-shadow:0 6px 18px rgba(40,60,110,.05)"><span class="t" style="font-size:40px;font-weight:700;letter-spacing:-.03em;color:#111A2E">' + q[0] + '</span></div>', { on: q[1], off: 7, wait: L(q[1], q[2], 260) }, { from: 'translateX(40px)' });
      s += t.part('<svg class="a" style="left:602px;top:' + (y + 17) + 'px" width="46" height="46" viewBox="0 0 30 30"><circle cx="15" cy="15" r="15" fill="' + t.KIND.hot[2] + '"/><path d="M10 10l10 10M20 10L10 20" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>', { on: 5, off: 7, wait: L(5, '@wrong', -200) + i * 170 }, { from: 'scale(.3)', at: [625, y + 40] }); });
    s += t.tag(396, 456, 'Real fee', '12 dollars', { on: 5, off: 7, wait: '@twelve' });
    s += t.stamp(470, 532, 'Only a guess', { on: 6, off: 7, wait: '@guesses' }, -4);
    s += t.name(84, 96, ['AI', 'engineering'], ['The work around a model', 'that makes its answers right'], { on: 7, wait: '@ai' }, '@work', 98);
    s += t.promise(92, 462, [['Each part of the work', '@each'], ['What it does', '@does'], ['Which part comes first', '@which']], 8);
    var foot = function (P) { return { x: P.x + 8, y: P.y + 250, z: -330, s: 1.15 }; }, at = function (i) { return { x: 0, y: -i * RH }; };
    var sock = function (P, i, z) { return t.on(P, { x: SOCK[i][1], y: 117, z: z }); }, OFF = { x: 640, y: 900, o: 0 };
    function show(id, o) { t.move(id, false, [[0, { x: 0, y: 0, o: o }]]); }
    function rest(P, i, hot, blue, on) { t.move('z1b', false, [[0, P]]); t.move('z1f', false, [[0, foot(P)]]); t.move('z1r', false, [[0, at(i)]]); t.move('z1a', false, [[0, { x: 0, y: 0, rz: 14 }]]); show('z1h', hot ? 1 : 0); show('z1k', blue ? 1 : 0); [0, 1, 2].forEach(function (j) { t.move('z1c' + j, false, [[0, on ? sock(P, j, 24) : OFF]]); }); }
    // the arm goes down, the reel turns, and it stops so that the value is there at `stop` ms
    function pull(mv, i, j, stop) {
      if (!mv) { t.move('z1r', false, [[0, at(j)]]); return; } var a = Math.max(0, stop - 1500), U = { x: 0, y: 0, rz: 14 };
      t.move('z1a', true, [[0, U], [a, U, t.IO], [a + 330, { x: 0, y: 0, rz: 72 }, t.IO], [a + 900, U]]);
      t.move('z1r', true, [[0, at(i)], [a + 250, at(i), 'cubic-bezier(.5,0,.2,1)'], [stop - 130, { x: 0, y: at(j).y - 16 }, t.IO], [stop + 90, at(j)]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, 0); },
      1: function (mv) { rest(P1, 0); t.move('z1b', mv, [[0, P0, t.OUT], [1600, P1]]); t.move('z1f', mv, [[0, foot(P0), t.OUT], [1600, foot(P1)]]);
        if (mv) { t.sway('z1m', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['z1p', 'z1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); } },
      2: function (mv) { rest(P1, 2); pull(mv, 0, 2, L(2, '@one', 0)); },
      3: function (mv) { rest(P1, 6); pull(mv, 2, 6, L(3, '@no', 0)); },
      4: function (mv) { rest(P1, 10); pull(mv, 6, 10, Math.max(1500, L(4, '@seventeen', 0))); },
      5: function (mv) { rest(P1, 10, 1); var a = L(5, '@wrong', -200); t.move('z1h', mv, [[0, { x: 0, y: 0, o: 0 }], [a, { x: 0, y: 0, o: 0 }], [a + 380, { x: 0, y: 0, o: 1 }]]); },
      6: function () { rest(P1, 10, 1); },
      7: function (mv) {
        rest(P2, 14, 0, 1, 1); if (!mv) return;
        t.move('z1b', true, [[0, P1], [330, P1, t.IO], [1380, P2]]); t.move('z1f', true, [[0, foot(P1)], [330, foot(P1), t.IO], [1380, foot(P2)]]);
        var n = 0; ['@facts', '@tools', '@tests'].forEach(function (w, i) { var a = Math.max(1450, L(7, w, -260)), from = { x: 760 + i * 170, y: 640, z: 360, rx: -30, rz: 14 - i * 12 }, e = sock(P2, i, 24); n = a + 700; t.move('z1c' + i, true, [[0, Object.assign({}, from, { o: 0 })], [a, Object.assign({}, from, { o: 0 }), t.OUT], [a + 420, sock(P2, i, 150), t.IN], [a + 660, e]]); });
        var stop = Math.max(n + 1100, L(7, '@answer', 0)), Z = { x: 0, y: 0, o: 0 }, O = { x: 0, y: 0, o: 1 };
        t.move('z1h', true, [[0, O], [stop - 1300, O], [stop - 1100, Z]]); pull(true, 10, 14, stop); t.move('z1k', true, [[0, Z], [stop + 60, Z], [stop + 420, O]]);
      },
      8: function () { rest(P2, 14, 0, 1, 1); }
    } };
  };
})();

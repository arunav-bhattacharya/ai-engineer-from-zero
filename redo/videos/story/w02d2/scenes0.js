/* Step 1, the opening, in the studio look: a thick wheel with words. On the first day it stops at "Start", and Emma likes the line. On the next day it stops at "Fresh": another line, the piece turns to clay, and the test is red.
   Then the name of the topic, and what the temperature does to the pieces of the wheel. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, R = 226, D = 92;
  var A0 = { x: 1010, y: 306, z: -160, ry: -62, rx: 3 }, A = { x: 984, y: 306, ry: -34, rx: 3, s: .96 }, C = { x: 976, y: 306, ry: -32, rx: 3, s: 1 }, HERE = { x: 186, y: 1000, z: 9.4 };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var COL = [['#5B91E6', '#fff', 32], ['#8FB3EC', '#fff', 29], ['#CFDEF7', '#1B2438', 28], ['#FFFFFF', '#1B2438', 25], ['#E6EDF9', '#1B2438', 28]], WORD = ['Start', 'Fresh', 'Today', 'Warm', 'Others'], DAY = [37, 20, 14, 7, 22], LOW = [92, 8, 0, 0, 0], HIGH = [19, 17, 16, 15, 33];
  var pt = function (g, r) { g = (g - 90) * Math.PI / 180; return (r * Math.cos(g)).toFixed(1) + ',' + (r * Math.sin(g)).toFixed(1); };
  var pie = function (g0, g1, c) { return '<path d="M0,0 L' + pt(g0, R - 10) + ' A' + (R - 10) + ',' + (R - 10) + ' 0 ' + (g1 - g0 > 180 ? 1 : 0) + ' 1 ' + pt(g1, R - 10) + ' Z" fill="' + c + '" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>'; };
  var word = function (g, s, z, c, pct) { return '<g transform="rotate(' + g + ')"><text class="sign" text-anchor="middle" y="' + (-R + 66) + '" style="font-size:' + z + 'px;font-weight:700;fill:' + c + '">' + s + '</text>' + (pct ? '<text class="sign" text-anchor="middle" y="' + (-R + 97) + '" style="font-size:26px;font-weight:600;fill:' + c + '">' + pct + '%</text>' : '') + '</g>'; };
  var MID = []; (function () { var g = 0; DAY.forEach(function (p) { MID.push(g + p * 1.8); g += p * 3.6; }); })();
  // the words turn with the wheel, so they have the class "sign": they are a part of the picture
  // one face of the wheel: its pieces p (they make 100). off: the turn that keeps the middle of "Fresh" at its place
  var face = function (id, p, pct) { var g = 0, m = p[0] * 3.6 + p[1] * 1.8, d = MID[1] - m, s = ''; p.forEach(function (v, i) { if (!v) return; var h = g + v * 3.6; s += pie(g + d, h + d, COL[i][0]) + word((g + h) / 2 + d, WORD[i], COL[i][2], COL[i][1], pct && i < 3 ? v : 0); g = h; }); return '<div class="a" id="' + id + '" style="left:0;top:0"><svg class="a" style="left:' + -R + 'px;top:' + -R + 'px;overflow:visible" width="' + 2 * R + '" height="' + 2 * R + '" viewBox="' + [-R, -R, 2 * R, 2 * R].join(' ') + '">' + s + '</svg></div>'; };
  function body() {
    var s = '', i, disc = function (r, z, bg, more) { return a(-r, -r, 2 * r, 2 * r, 'border-radius:50%;background:' + bg + ';transform:translateZ(' + z + 'px);' + (more || '')); };
    for (i = D - 10; i > 12; i -= 4) s += a(-86, R - 46, 172, 92, 'border-radius:30px;background:' + (i > D - 16 ? '#AFC1E0' : '#D3DFF1') + ';transform:translateZ(' + -i + 'px)');
    s += a(-86, R - 46, 172, 92, 'border-radius:30px;background:linear-gradient(160deg,#FFFFFF,#E6EDF8);box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.72);transform:translateZ(-10px)');
    for (i = D; i > 0; i -= 2) s += disc(R + 8, -i, i > D - 5 ? '#AFC1E0' : '#D3DFF1');
    s += disc(R + 8, 0, 'linear-gradient(150deg,#FFFFFF 0%,#FBFCFF 48%,#E3EBF8 100%)', 'box-shadow:inset 0 0 0 1.8px rgba(130,155,202,.72)');
    s += '<div class="a" style="left:0;top:0;transform:translateZ(2px)"><div class="a" id="c1z" style="left:0;top:0">' + face('c1f', DAY, 1) + '<div class="a" id="c1y" style="left:0;top:0"><svg class="a" style="left:' + -R + 'px;top:' + -R + 'px;overflow:visible" width="' + 2 * R + '" height="' + 2 * R + '" viewBox="' + [-R, -R, 2 * R, 2 * R].join(' ') + '">' + pie(DAY[0] * 3.6, (DAY[0] + DAY[1]) * 3.6, '#CF6D57') + word(MID[1], 'Fresh', 29, '#fff', 20) + '</svg></div>' + face('c1l', LOW) + face('c1h', HIGH) + '</div></div>';
    for (i = 4; i < 22; i += 2) s += disc(30, i, '#AFC1E0'); s += disc(30, 22, 'linear-gradient(150deg,#FFFFFF,#DFE8F6)');
    // the pointer: a solid blue drop at the top
    for (i = 6; i < 26; i += 2) s += '<svg class="a" style="left:-24px;top:' + (-R - 26) + 'px;transform:translateZ(' + i + 'px)" width="48" height="64"><path d="M8 2h32q8 0 5 8L29 56q-5 9-10 0L3 10Q0 2 8 2z" fill="#22417E"/></svg>';
    return s + '<svg class="a" style="left:-24px;top:' + (-R - 26) + 'px;transform:translateZ(26px)" width="48" height="64"><path d="M8 2h32q8 0 5 8L29 56q-5 9-10 0L3 10Q0 2 8 2z" fill="#2F5CB0"/></svg>';
  }
  S[1] = function () {
    var s = t.light(), EMMA = Object.assign({ pose: 'stand' }, k.CAST.Emma);
    s += t.person('c1p', EMMA, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, EMMA, { mood: 'sad' }), { on: 3, off: 5, wait: '@red' }, HERE);
    s += t.tag(84, 604, 'Emma', 'developer', { on: 1, off: 5, wait: '@app' });
    s += t.scene(t.shade('c1g', 460, 80, .14) + '<div class="a d3" id="c1w" style="left:0;top:0">' + body() + '</div>', { on: 0 }, 'c1c');
    s += t.says(326, 50, ['One line about', 'tomato soup'], { on: 1, off: 5, wait: '@asks' }, { size: 30, tail: 40 });
    s += t.sheet(394, 196, 344, 154, 'Yesterday', { on: 1, off: 5, wait: '@line' }) + t.typing('c1d', 426, 282, { on: 1, off: '1@like', wait: '@line+200' }) + t.words(425, 264, 28, ['Start your day with our', 'fresh tomato soup.'], { on: 1, off: 5, wait: '@like' }) + t.sure(674, 204, { on: 1, off: 5, wait: '@answer' });
    s += t.sheet(394, 370, 344, 154, 'Today', { on: 2, off: 5, wait: '@asks' }) + t.typing('c1e', 426, 456, { on: 2, off: '2@different', wait: '@asks+200' }) + t.words(425, 438, 28, ['Fresh roasted', 'tomato soup ...'], { on: 2, off: 5, wait: '@different' });
    s += t.stamp(512, 352, 'Test failed', { on: 3, off: 5, wait: '@red' }) + t.log(440, 548, 'git diff: 0 lines', { on: 3, off: 5, wait: '@nothing' });
    s += t.name(84, 92, ['Next-token', 'prediction'], ['A model picks one word after the other,', 'and chance decides'], { on: 5, wait: '@next' }, '@picks', 108);
    s += t.note(C.x + 8, 604, 'Low temperature: less luck', { on: 6, off: '6@unlikely', wait: '@temperature' }) + t.note(C.x + 8, 604, 'High temperature: more luck', { on: 6, off: 7, wait: '@unlikely' });
    s += t.promise(92, 466, [['How the wheel works', '@wheel'], ['What the temperature does', '@temperature'], ['How to test such an app', '@test']], 7);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.2 + 14, y: 654, z: -300 }; }, O = { x: 0, y: 0 }, NO = { x: 0, y: 0, o: 0 }, T = function (g) { return { x: 0, y: 0, rz: g }; }, FAST = 'cubic-bezier(.2,.55,.2,1)';
    var G0 = 40, G1 = 720 - MID[0], G2 = 1440 - MID[1], G4 = G2 + 360;
    var spin = function (mv, g, h, b, ms) { t.move('c1z', mv, [[0, T(g)], [b, T(g), FAST], [b + ms, T(h)]]); }, show = function (id) { [['c1f'], ['c1l'], ['c1h']].forEach(function (q) { t.move(q[0], false, [[0, q[0] === id ? O : NO]]); }); };
    function rest(P, g, clay, f) { t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, foot(P)]]); t.move('c1z', false, [[0, T(g)]]); t.move('c1y', false, [[0, clay ? O : NO]]); show(f || 'c1f'); }
    var fade = function (mv, id, b, up) { t.move(id, mv, [[0, up ? NO : O], [b, up ? NO : O], [b + 450, up ? O : NO]]); };
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, G0); },
      1: function (mv) {
        rest(A, G1); t.move('c1w', mv, [[0, A0, t.OUT], [1500, A]]); spin(mv, G0, G1, 700, Math.max(2400, L(1, '@like', -700))); t.dots('c1d', mv, L(1, '@line', 200), 2400);
        if (mv) { t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, G2); var b = L(2, '@asks', -100); spin(mv, G1, G2, b, Math.max(2200, L(2, '@different', 0) - b)); t.dots('c1e', mv, b, 2400); },
      3: function (mv) { rest(A, G2, 1); fade(mv, 'c1y', L(3, '@red', -250), 1); },
      4: function (mv) { rest(A, G4); if (!mv) return; fade(true, 'c1y', 200, 0); spin(true, G2, G4, L(4, '@spins', -300), 2600); },
      5: function (mv) { rest(C, G4 + 360); if (!mv) return; t.move('c1w', true, [[0, A], [300, A, t.IO], [1300, C]]); spin(true, G4, G4 + 360, L(5, '@chance', -900), 2400); },
      6: function (mv) { rest(C, G4 + 360, 0, 'c1h'); if (!mv) return; var b = L(6, '@temperature', 0), c = L(6, '@unlikely', -250); t.move('c1f', true, [[0, O], [b + 450, O], [b + 460, NO]]); t.move('c1l', true, [[0, NO], [b, NO], [b + 450, O], [c + 450, O], [c + 460, NO]]); fade(true, 'c1h', c, 1); },
      7: function (mv) { rest(C, G4 + 360, 1); if (!mv) return; t.move('c1h', true, [[0, O], [200, O], [650, NO]]); fade(true, 'c1y', 900, 1); }
    } };
  };
})();

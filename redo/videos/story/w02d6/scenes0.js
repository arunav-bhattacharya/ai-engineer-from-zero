/* Step 1, the opening, in the studio look: a drum with the names of models turns and stops by luck. The small model sends a message to the wrong team, the largest one prints a long bill.
   A clay sign lands on the machine: a guess. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 372, H = 450, D = 190, N = 10, PH = 86, R = Math.round(PH / 2 / Math.tan(Math.PI / N)), DW = 292, IN = -58, CLAY = '#C15E4A';
  var A0 = { x: 1040, y: 316, z: -190, ry: -64, rx: 3 }, A = { x: 988, y: 316, z: -40, ry: -31, rx: 3 };
  var NAMES = ['Small model', 'New model', 'Fast model', 'Famous model', 'Cheap model', 'Largest model', 'Open model', 'Free model', 'Old model', 'Local model'], STEP = 360 / N, HERE = { x: 196, y: 1000, z: 9.4 };
  // `flat` lies 1.5 in front of the piece, as one plane: things in the same plane as the front flicker for single frames in the film
  function slab(id, w, h, d, r, front, side, flat, inside) { var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + '">', i; for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + side + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + front + ';box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.6)"></div>' + '<div class="a" style="inset:0;transform:translateZ(1.5px)">' + flat + '</div>' + inside + '</div>'; }
  S[1] = function () {
    var s = t.light(), g = t.caustic('f1', 640, 96), i, CY = H / 2 + 34, disc = '';
    // the drum stands half in the block: ten plates around one axis
    for (i = -1; i < 2; i += 2) disc += '<div class="a" style="left:' + -R + 'px;top:' + -R + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px;border-radius:50%;background:linear-gradient(180deg,#8FB2EC,#4680DB);transform:translateX(' + i * DW / 2 + 'px) rotateY(90deg)"></div>';
    // no class t: the text check would read the plates at the back of the drum too
    var plates = NAMES.map(function (n, j) { return '<div class="a row" style="left:' + -DW / 2 + 'px;top:' + -PH / 2 + 'px;width:' + DW + 'px;height:' + (PH + 1) + 'px;justify-content:center;font-size:31px;font-weight:700;color:#1B2438;background:' + (j % 2 ? 'linear-gradient(180deg,#E9F0FB,#DCE7F8)' : 'linear-gradient(180deg,#FFFFFF,#F6F9FE)') + ';border-top:1.5px solid #C6D4EB;backface-visibility:hidden;transform:rotateX(' + -j * STEP + 'deg) translateZ(' + R + 'px)">' + n + '</div>'; }).join('');
    var flat = '<div class="a t" style="left:0;right:0;top:26px;text-align:center;font-size:31px;font-weight:700;color:#1B2438">Which model?</div><div class="a" style="left:22px;right:22px;top:' + (CY - 132) + 'px;height:264px;border-radius:26px;background:#C3D2EA;box-shadow:inset 0 0 0 5px #DFE8F6"></div>', drum = '<div class="a d3" style="left:' + W / 2 + 'px;top:' + CY + 'px;width:0;height:0;transform:translateZ(' + IN + 'px)"><div class="a d3" id="dr" style="left:0;top:0;width:0;height:0">' + disc + plates + '</div></div><div class="a" style="left:' + (W / 2 - DW / 2 - 9) + 'px;top:' + (CY - 50) + 'px;width:' + (DW + 18) + 'px;height:100px;border-radius:22px;border:7px solid #4680DB;transform:translateZ(' + (R + IN + 5) + 'px)"></div>';
    g += slab('mc', W, H, D, '34px', 'linear-gradient(168deg,#FFFFFF 0%,#FBFCFF 55%,#EDF3FC 100%)', '#B9C9E4', flat, drum);
    g += t.card('gu', 'A guess', { kind: 'hot', fs: 36, h: 80, w: 212, r: 24, d: 14, pad: 26 });
    s += t.person('c1p', k.CAST.Leo, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, k.CAST.Leo, { mood: 'sad' }), { on: 3, off: 6, wait: '@wrong' }, HERE);
    s += t.tag(150, 604, 'Leo', '', { on: 1, off: 6, wait: '@leo' });
    s += t.scene(g, { on: 0 }, 'cam1');
    // the small model: a message goes to the wrong team
    s += t.from(446, 124, 'Customer', ['I cannot log in'], { on: 3, off: 4, wait: '@customer' });
    s += t.sheet(400, 226, 340, 160, 'Support bot', { on: 3, off: 4, wait: '@bot' }, 1) + t.words(432, 296, 38, ['To: Billing team'], { on: 3, off: 4, wait: '@sent' }) + t.stamp(606, 364, 'Wrong', { on: 3, off: 4, wait: '@wrong' });
    // the largest model: the bill comes out of a slot, longer and longer
    var lines = ''; for (i = 0; i < 9; i++) lines += '<div class="a" style="left:26px;top:' + (22 + i * 27) + 'px;width:' + (i % 3 ? 104 : 132) + 'px;height:9px;border-radius:5px;background:#D8E2F1"></div><div class="a" style="right:26px;top:' + (22 + i * 27) + 'px;width:34px;height:9px;border-radius:5px;background:#C6D4EB"></div>';
    s += t.part('<div class="a" style="left:432px;top:104px;width:270px;height:470px;overflow:hidden"><div class="a" id="bp" style="left:8px;top:0;width:254px;height:446px;background:linear-gradient(180deg,#F3F7FD,#FFFFFF 18%);border:1.5px solid #D3DEEF;border-radius:0 0 18px 18px">' + lines + '<div class="a t" style="left:26px;top:282px;font-size:25px;font-weight:600;color:#66728C">One month</div><div class="a big t" style="left:24px;top:310px;font-size:70px;line-height:1.1;color:' + CLAY + '">$140</div><div class="a t" style="left:26px;top:396px;font-size:24px;font-weight:600;color:#33405E">40 × $3.50</div></div></div><div class="a" style="left:418px;top:90px;width:298px;height:28px;border-radius:14px;background:linear-gradient(180deg,#76A7F0,#4680DB)"></div>', { on: 4, off: 5, wait: '@largest' });
    // both results
    var res = function (y, a, b, o) { return t.part('<div class="a" style="left:404px;top:' + y + 'px;width:330px;height:112px;border-radius:28px;background:#fff;border:1.5px solid #DCE4F2;box-shadow:0 6px 20px rgba(40,60,110,.06)"><div class="a t" style="left:28px;top:18px;font-size:24px;font-weight:600;color:#66728C">' + a + '</div><div class="a t" style="left:28px;top:51px;font-size:30px;font-weight:700;color:' + CLAY + '">' + b + '</div></div>', o, { from: 'translateY(20px)' }); };
    s += res(150, 'Small model', 'Wrong answers', { on: 5, off: 6, wait: '@wrong' }) + res(284, 'Largest model', '40 times the price', { on: 5, off: 6, wait: '@other' });
    s += t.name(84, 86, ['Pick a', 'model'], ['The cheapest one that does', 'your task well enough'], { on: 6, wait: 0 }, '@cheapest');
    s += t.promise(92, 494, [['Which models to remove', '@remove'], ['How to test the others', '@test'], ['What they cost', '@cost']], 7);

    var off = { x: 0, y: 0, o: 0 }, G = function (P) { return { x: P.x + 20, y: 588, z: -300 }; }, sign = Object.assign(t.on(A, { x: 44, y: 203, z: 84 }), { rz: -6 }), F = function (n) { return { x: 0, y: 0, rx: n * STEP }; };
    var UP = { x: 0, y: -462 }, DOWN = { x: 0, y: 0 };
    function rest(P, n, hot, bill) { t.move('mc', false, [[0, P]]); t.move('f1', false, [[0, G(P)]]); t.move('dr', false, [[0, F(n)]]); t.move('gu', false, [[0, hot ? sign : off]]); t.move('bp', false, [[0, bill ? DOWN : UP]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) {
        rest(A, 17); t.move('mc', mv, [[0, A0, t.OUT], [1700, A]]); t.move('f1', mv, [[0, G(A0), t.OUT], [1700, G(A)]]);
        t.move('dr', mv, [[0, F(0), 'cubic-bezier(.4,0,.75,.7)'], [1500, F(3.5), 'linear'], [Math.max(4200, L(1, '@list', 0)), F(17)]]);
        if (mv) { t.sway('cam1', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.4, x: 5 }, 'ease-in-out'], [1, { ry: 1.4 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, 20); var a = Math.max(900, L(2, '@small', 100)); t.move('dr', mv, [[0, F(17), 'cubic-bezier(.3,.3,.3,1)'], [a, F(20.22), t.IO], [a + 320, F(20)]]); },
      3: function () { rest(A, 20); },
      4: function (mv) { rest(A, 35, 0, 1); var a = Math.max(1000, L(4, '@largest', 250)), b = Math.max(a + 200, L(4, '@bill', -100)); t.move('dr', mv, [[0, F(20), 'cubic-bezier(.4,0,.2,1)'], [a, F(35.22), t.IO], [a + 320, F(35)]]); t.move('bp', mv, [[0, UP], [b, UP, 'cubic-bezier(.3,.1,.4,1)'], [b + 2100, DOWN]]); },
      5: function (mv) { rest(A, 35, 1, 1); var a = L(5, '@guess', -350); a = Math.max(a, 50); t.move('gu', mv, [[0, Object.assign({}, sign, { o: 0, z: sign.z + 300, rz: 10 })], [a, Object.assign({}, sign, { o: 0, z: sign.z + 300, rz: 10 }), t.IN], [a + 420, sign, t.OUT], [a + 560, Object.assign({}, sign, { z: sign.z + 16, rz: -3 }), t.IO], [a + 760, sign]]); },
      6: function () { rest(A, 35, 1, 1); },
      7: function (mv) { rest(A, 35, 1, 1); var a = L(7, '@remove', 0); t.move('gu', mv, [[0, sign], [a + 1, sign, t.IO], [a + 350, Object.assign({}, sign, { z: sign.z + 40, rz: -2 }), t.IO], [a + 900, sign]]); }
    } };
  };
})();

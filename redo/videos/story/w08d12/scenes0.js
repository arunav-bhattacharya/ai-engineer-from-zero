/* Step 1, the opening, in the studio look: a customer asks, and the question goes into the slot of the payment service. The shutter stays closed, the hands of the clock on its roof turn, and nothing comes back.
   Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, NAVY = '#22304F', CLAY = '#C15E4A';
  var A0 = { x: 1040, y: 396, z: -190, ry: -64, rx: 3 }, A = { x: 984, y: 392, z: -30, ry: -33, rx: 3 }, W = 344, H = 378, D = 130, R = 104;
  var CUSTOMER = { pose: 'phone', top: '#8E7CC3', topD: '#7464A8', hair: '#7A3E25', cut: 'bun', skin: '#E3B596', skinD: '#CC9A7B', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  // a solid piece: d thick
  // `flat` lies 1.5 in front of the piece, as one plane: things in the same plane as the front flicker for single frames in the film
  function slab(id, w, h, d, r, front, side, flat, inside) { var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + '">', i; for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + side + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + front + ';box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.6)"></div>' + '<div class="a" style="inset:0;transform:translateZ(1.5px)">' + flat + '</div>' + (inside || '') + '</div>'; }
  var WHITE = 'linear-gradient(168deg,#FFFFFF 0%,#FBFCFF 55%,#EDF3FC 100%)';
  S[1] = function () {
    var s = t.light(), g = '', i, q = '';
    g += t.caustic('f1', 640, 96);
    // the service: a thick block with a slot and a closed shutter
    for (i = 0; i < 7; i++) q += '<div class="a" style="left:0;right:0;top:' + i * 26 + 'px;height:24px;background:linear-gradient(180deg,#B9CAE8,#9DB3DA);border-radius:3px"></div>';
    q = '<div class="a row t" style="left:0;right:0;top:26px;justify-content:center;font-size:29px;font-weight:700;color:#1B2438">Payment service</div><div class="a" style="left:42px;right:42px;top:86px;height:40px;border-radius:20px;background:#DDE7F6;box-shadow:inset 0 0 0 1.5px #B4C5E2"></div><div class="a" style="left:58px;right:58px;top:99px;height:14px;border-radius:7px;background:#22304F"></div><div class="a" style="left:42px;right:42px;top:156px;height:196px;border-radius:16px;background:#7F98C6;box-shadow:inset 0 0 0 5px #C9D7EE;overflow:hidden;padding:0"><div class="a" style="inset:8px 10px">' + q + '</div></div>';
    g += slab('sv', W, H, D, '30px', WHITE, '#B9C9E4', q, '<div class="a" id="svr" style="inset:-4px;border-radius:34px;transform:translateZ(3px);border:5px solid #4680DB;opacity:0"></div>');
    // the clock on its roof
    q = ''; for (i = 0; i < 12; i++) q += '<div class="a" style="left:' + (R - (i % 3 ? 2 : 3)) + 'px;top:14px;width:' + (i % 3 ? 4 : 6) + 'px;height:' + (i % 3 ? 10 : 17) + 'px;border-radius:3px;background:' + (i % 3 ? '#A9BCDC' : '#5B77AB') + ';transform-origin:50% ' + (R - 14) + 'px;transform:rotate(' + i * 30 + 'deg)"></div>';
    var hand = function (id, w, len, c) { return '<div class="a" id="' + id + '" style="left:' + R + 'px;top:' + R + 'px;width:0;height:0"><div class="a" style="left:' + -w / 2 + 'px;top:' + -len + 'px;width:' + w + 'px;height:' + (len + 12) + 'px;border-radius:' + w / 2 + 'px;background:' + c + '"></div></div>'; };
    g += slab('ck', 2 * R, 2 * R, 34, '50%', 'linear-gradient(160deg,#76A7F0,#4680DB)', '#3767B8', '<div class="a" style="inset:0"><div class="a" style="inset:11px;border-radius:50%;background:' + WHITE + '"></div>' + q + hand('hh', 10, 48, NAVY) + hand('hm', 7, 70, NAVY) + hand('hs', 4, 78, CLAY) + '<div class="a" style="left:' + (R - 9) + 'px;top:' + (R - 9) + 'px;width:18px;height:18px;border-radius:50%;background:' + CLAY + '"></div></div>');
    g += t.card('q1', 'Did it go through?', { kind: 'me', fs: 25, h: 62, w: 262, r: 20, d: 12, pad: 22 }) + t.card('no', 'No answer', { kind: 'hot', fs: 32, h: 76, w: 214, r: 22, d: 14, pad: 24 });
    s += t.person('c1p', CUSTOMER, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 4, off: 6, wait: '@empty' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    s += t.scene(g, { on: 0 }, 'cam1');
    s += t.says(330, 60, ['Did my payment', 'go through?'], { on: 1, off: 6, wait: '@did' }, { size: 31, tail: 34 });
    s += t.sheet(372, 212, 330, 168, 'Your app', { on: 2, off: 6, wait: '@writes' }, 1) + t.typing('d1', 406, 302, { on: 2, off: 6, wait: '@answer' });
    s += t.words(520, 286, 42, ['1 min'], { on: 3, off: '3@ten', wait: '@one' }) + t.words(520, 286, 42, ['10 min'], { on: 3, off: '4@customer', wait: '@ten' }, CLAY) + t.words(520, 286, 42, ['1 hour'], { on: 4, off: 6, wait: '@customer+300' }, CLAY);
    s += t.log(414, 404, 'app.log: 0 errors', { on: 4, off: 5, wait: '@team' });
    // who can stop the call: not the model, but your code
    var row = function (y, name, what, bad, o) { return t.part('<div class="a row" style="left:410px;top:' + y + 'px;width:362px;height:62px;gap:13px;padding:0 20px;border-radius:21px;background:#fff;border:1.5px solid #DCE4F2;font-size:24px"><svg style="flex:none" width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="15" fill="' + (bad ? CLAY : '#4680DB') + '"/><path d="' + (bad ? 'M10 10l10 10M20 10L10 20' : 'M9 15.600l4.200 4.200L21.400 11') + '" fill="none" stroke="#fff" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="t" style="font-weight:700">' + name + '</span><span class="t" style="font-weight:500;color:#66728C">' + what + '</span></div>', o, { from: 'translateY(16px)' }); };
    s += row(404, 'AI model', 'only asks', 1, { on: 5, off: 6, wait: '@model' }) + row(480, 'Your code', 'runs the call', 0, { on: 5, off: 6, wait: '@code' });
    s += t.name(84, 104, ['Harness'], ['All the code around the model:', 'it runs the tools, and it', 'decides when to stop'], { on: 6, wait: '@code' }, '@model', 134);
    s += t.promise(92, 474, [['Set a time limit', '@limit'], ['Test it', '@test'], ['Turn silence into an answer', '@silence']], 7);

    var off = { x: 0, y: 0, o: 0 }, G = function (P) { return { x: P.x + 20, y: 598, z: -300 }; }, roof = function (P) { return t.on(P, { x: 0, y: -H / 2 - R + 12, z: -34 }); }, door = function (P) { return Object.assign(t.on(P, { x: 0, y: 66, z: 22 }), { rz: -5 }); };
    // the clock from minute a to minute b; the thin hand turns one time for each minute, or n times when much time goes by
    var turn = function (mv, a, b, ms, from, n) { from = from || 1; [['hm', 6, 0], ['hh', .5, 300], ['hs', 360, 0]].forEach(function (h) { var P = function (v) { return { x: 0, y: 0, rz: v * h[1] % (h[0] === 'hs' ? 360 : 1e6) + h[2] }; }, E = P(b); if (mv && h[0] === 'hs') E = { x: 0, y: 0, rz: (n === undefined ? b - a : n) * 360 }; t.move(h[0], mv, mv ? [[0, P(a)], [from, P(a), h[0] === 'hs' ? 'linear' : 'ease-in-out'], [from + ms, E]] : [[0, P(b)]]); }); };
    function rest(P, hot) { t.move('sv', false, [[0, P]]); t.move('ck', false, [[0, roof(P)]]); t.move('f1', false, [[0, G(P)]]); t.move('q1', false, [[0, off]]); t.move('no', false, [[0, hot ? door(P) : off]]); }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0); turn(false, 0, 0); },
      1: function (mv) {
        rest(A); turn(false, 0, 0); t.move('sv', mv, [[0, A0, t.OUT], [1700, A]]); t.move('ck', mv, [[0, roof(A0), t.OUT], [1700, roof(A)]]); t.move('f1', mv, [[0, G(A0), t.OUT], [1700, G(A)]]);
        if (mv) { t.sway('cam1', 34000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3.4, x: 5 }, 'ease-in-out'], [1, { ry: 1.4 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 34000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {
        rest(A); turn(false, 0, 0); t.dots('d1', mv, L(2, '@answer', 200) * k.RATE, 2600);
        if (!mv) return;
        // the question leaves the chat, flies to the slot, and goes in
        var a = L(2, '@must', -300), from = { x: 560, y: 128, z: 50, s: .94 }, slot = t.on(A, { x: 0, y: -84, z: 40 }), into = t.on(A, { x: 0, y: -84, z: -16 });
        t.move('q1', true, [[0, Object.assign({ o: 0 }, from)], [a, Object.assign({ o: 0 }, from)], [a + 140, from, t.IO], [a + 800, { x: 770, y: 206, z: 190, ry: -10, rz: 4 }, t.IO], [a + 1500, Object.assign({}, slot, { s: .96 }), t.IN], [a + 1900, Object.assign({}, into, { s: .8 })], [a + 1960, Object.assign({}, into, { s: .7, o: 0 })]]);
        t.glow('svr', true, a + 1500, 900);
      },
      3: function (mv) { rest(A, 1); t.dots('d1', mv, 0, 4300); turn(mv, 0, 10, 4000, 60); var P = door(A), a = L(3, '@not', -100); t.move('no', mv, [[0, Object.assign({}, P, { o: 0, z: P.z + 260 })], [a, Object.assign({}, P, { o: 0, z: P.z + 260, rz: 8 }), t.IN], [a + 420, P, t.OUT], [a + 560, Object.assign({}, P, { z: P.z + 16, rz: -3 }), t.IO], [a + 760, P]]); },
      4: function (mv) { rest(A, 1); t.dots('d1', mv, 0, 5600); turn(mv, 10, 60, 5400, 60, 12); },
      5: function (mv) { rest(A, 1); t.dots('d1', mv, 0, 4600); turn(mv, 60, 75, 4600, 1, 8); },
      6: function (mv) { rest(A, 1); turn(mv, 75, 90, 4600, 1, 7); },
      7: function (mv) { rest(A, 1); turn(mv, 90, 105, 4600, 1, 7); }
    } };
  };
})();

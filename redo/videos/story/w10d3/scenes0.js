/* Step 1, the opening: a customer with a phone, and an email in an open envelope. A line that is white on white comes out of the page, turns clay, and covers the right receiver: the payment goes to a stranger.
   k.box1 is an open box for another step. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, D = 104;
  // an open box: a back wall, two sides, a lower front. A card can stand between the back and the front
  var crate = function (id, w, h, name, o) {
    var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i;
    s += '<div class="a" style="inset:0;border-radius:18px 18px 26px 26px;background:linear-gradient(180deg,#E3EBF8,#CFDBEF);transform:translateZ(' + -D + 'px)"></div>';
    for (i = D - 2; i > 0; i -= 2) s += '<div class="a" style="inset:26px 0 0 0;box-sizing:border-box;border:11px solid ' + (i % 4 ? '#C3D1E9' : '#BFCEE7') + ';border-top:0;border-radius:0 0 26px 26px;transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="a" style="inset:50px 0 0 0;border-radius:16px 16px 26px 26px;background:linear-gradient(170deg,#FFFFFF,#EDF3FC);box-shadow:inset 0 0 0 1.5px rgba(140,164,206,.6)"></div><div class="a t" style="left:0;top:' + (50 + (h - 50) / 2 - 20) + 'px;width:100%;text-align:center;font-size:30px;font-weight:700;color:#1B2438;transform:translateZ(1px)">' + name + '</div></div>';
  };
  // the boxes come back in the last step
  k.box1 = crate; k.box1D = D;
  S[1] = function () {
    var PAIR = 'customer-street', TAG = [500, 594], ASK = [410, 34], REPLY = [500, 176], THING = 0;   // stand-in for cu5-waiting
    var I = k.ink, OK = k.ok, P = { x: 990 + THING, y: 340, rx: -3, ry: -13 }, INK = '#16233F', s = t.light(), PW = 338, RV = [-166, -92, 14], Z = -2;
    var pt = function (u, v, z) { var q = I.at(P, u, v, z); return Math.round(q[0]) + ' ' + Math.round(q[1]); }, edge = Math.round(I.at(P, 0, 235, 8)[1]);
    var row = function (id, v, text, o) { return OK.msg(id, P, [0, v], 290, 62, text, Object.assign({ d: 16, r: 15, z: Z + 14, fs: 29 }, o)); };
    s += I.room('n1p', PAIR, 'left', { on: 0, off: '6@prompt' }) + t.tag(TAG[0], TAG[1], 'Customer', '', { on: 1, off: '6@prompt', wait: '@customer' });
    // the page moves behind the front of the envelope; what is lower than the envelope is cut away
    s += t.part('<div class="a" id="n1w" style="inset:0;transform-origin:' + P.x + 'px ' + P.y + 'px">' + I.svg('<ellipse cx="' + (P.x + 6) + '" cy="612" rx="226" ry="11" fill="#5B7299" fill-opacity=".13"/>' + I.box(P, 392, 176, { c: 'steel', d: 14, r: 16, z: -30, at: [0, 176, 0] }))
      + '<div class="a" style="inset:0;clip-path:polygon(0 -200px,1280px -200px,1280px ' + edge + 'px,0 ' + edge + 'px)">' + I.piece('n1m', I.at(P, 0, 0, Z), I.svg(I.box(P, PW, 470, { c: 'white', d: 10, r: 20, z: Z, at: [0, -32, 0] })) + '<div class="a" id="n1t" style="inset:0">' + OK.line(P, [0, -232], 'Electricity bill', { z: Z, fs: 32, col: INK })
      + row('n1a', RV[0], 'Pay $62.50', { c: 'slate', lost: 1 }) + row('n1b', RV[1], '', { c: 'blue' }) + '<div class="a" id="n1bt" style="inset:0">' + OK.line(P, [0, RV[1]], 'To City Light', { z: Z + 14, fs: 29 }) + '</div>' + row('n1h', RV[2], 'To account 99-0042', { fs: 27, c: 'white', col: '#fff', lost: 1 }) + '</div>') + '</div>'
      + I.svg(I.box(P, 396, 160, { c: 'sky', d: 14, r: 16, z: 26, at: [0, 186, 0] }) + '<path d="M' + pt(-186, 114, 26) + 'L' + pt(0, 196, 26) + 'L' + pt(186, 114, 26) + '" fill="none" stroke="#24304A" stroke-opacity=".6" stroke-width="1.6" stroke-linejoin="round"/>') + OK.line(P, [0, 234], 'Email', { z: 26, fs: 28, col: INK }) + '</div>', { on: 0 });
    s += t.says(ASK[0], ASK[1], ['Pay my', 'electricity bill'], { on: 1, off: '6@prompt', wait: '@pay' }, { size: 30, tail: 34 });
    s += t.sheet(REPLY[0], REPLY[1], 262, 128, 'AI assistant', { on: 2, off: '6@prompt', wait: '@model' }, 1) + t.words(REPLY[0] + 32, REPLY[1] + 58, 35, ['Let me read'], { on: 2, off: '5@app', wait: '@model' });
    s += t.words(REPLY[0] + 32, REPLY[1] + 58, 35, ['Bill paid'], { on: 5, off: '6@prompt', wait: '@app+200' }) + t.sure(REPLY[0] + 190, REPLY[1] + 50, { on: 5, off: '6@prompt', wait: '@well' });
    s += t.stamp(REPLY[0] + 4, REPLY[1] + 146, 'To a stranger', { on: 5, off: '6@prompt', wait: '@stranger' }, 4);
    s += t.name(84, 86, ['Prompt', 'injection'], ['A command in a text', 'that the model reads'], { on: 6, wait: '@prompt' }, '@somebody', 104) + t.promise(92, 452, [['Why it works', '@works'], ['Why a filter is not enough', '@filter'], ['How your code stops it', '@code']], 7);
    var here = {}, SHUT = { y: -96, s: 1.08 }, IN = OK.to(P, [0, 0, Z], [0, 344, Z]), OUT = OK.to(P, [0, RV[2], Z + 14], [0, RV[2] - 6, Z + 60]), OVER = OK.to(P, [0, RV[2], Z + 14], [9, RV[1] + 9, Z + 30], { rz: -5 });
    // n: 0 the envelope is shut, 1 the page is out, 2 the line stands out (clay), 3 the line covers the receiver
    function rest(n, sad, paid) { OK.rest({ n1w: n ? here : SHUT, n1m: n ? here : IN, n1a: here, n1b: here, n1h: n < 2 ? null : n === 2 ? OUT : OVER }, { n1t: n ? 1 : 0, n1hc: n > 1 ? 1 : 0, n1bt: n > 2 ? 0 : 1, n1ac: paid ? 1 : 0, n1pq: sad ? 1 : 0 }); }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0); if (!mv) return; t.sway('n1p', 38000, [[0, {}, 'ease-in-out'], [.5, { s: 1.035 }, 'ease-in-out'], [1, { s: 1.012 }]]); OK.hop('n1w', L(1, '@bill', 0), SHUT); },
      2: function (mv) { rest(1); if (!mv) return; var a = L(2, '@opens', -200); t.move('n1w', true, [[0, SHUT], [a, SHUT, t.IO], [a + 900, here]]); t.move('n1m', true, [[0, IN], [a + 250, IN, t.IO], [a + 1500, here]]); OK.steps('n1t', [[a + 250, 0], [a + 300, 1]]); },
      3: function (mv) { rest(2); if (!mv) return; var a = L(3, '@line', 0), b = L(3, '@says', 0); t.move('n1h', true, [[0, { o: 0 }], [a, { o: 0 }], [a + 600, here], [b - 200, here, t.IO], [b + 300, OUT]]); I.fade('n1hc', 1, b, 420, 0, 1); },
      4: function (mv) { rest(3); if (!mv) return; var a = L(4, '@obeys', -300), up = OK.to(P, [0, RV[2], Z + 14], [0, RV[1] + 30, Z + 130], { rz: -3 }); t.move('n1h', true, [[0, OUT], [a, OUT, t.IO], [a + 520, up, t.IN], [a + 860, OVER]]); I.fade('n1bt', 1, a + 780, 80, 1, 0); },
      5: function (mv) { rest(3, 1, 1); if (!mv) return; OK.flip('n1a', L(5, '@payment', 0), here, 1); I.fade('n1pq', 1, L(5, '@stranger', 0), 380, 0, 1); },
      6: function (mv) { rest(3, 1, 1); if (mv) OK.hop('n1h', L(6, '@command', -100), OVER); },
      7: function () { rest(3, 1, 1); }
    } };
  };
})();

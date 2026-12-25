/* Step 1, the opening, in the studio look: a solid machine, the AI model, prints a long strip of notes. The phone of the customer shows an empty reminder. A blade, the limit, cuts the strip off, and the answer stays in the machine and turns to clay. Then the name, API call, and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, MW = 320, MH = 420, MD = 200, SW = 500, SH = 96, SY = 74;
  // a solid block: a front with its own content and a thick body in one colour
  var block = function (id, w, h, d, r, kind, inner, side) {
    var c = t.KIND[kind], s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">', i;
    for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + (kind === 'you' ? (i > d - 6 ? '#B9C6DC' : side || '#CBD6E8') : c[3]) + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay row" style="background:' + t.face(c) + ';justify-content:center;font-size:26px;font-weight:700;letter-spacing:-.01em;color:' + c[4] + ';box-shadow:' + (kind === 'you' ? 'inset 0 0 0 1.4px rgba(150,170,205,.6)' : 'inset 0 1.5px 0 rgba(255,255,255,.4)') + '">' + (inner || '') + '</div></div>';
  };
  var A0 = { x: 1050, y: 326, z: -260, ry: 60, rx: 3 }, A = { x: 1030, y: 322, ry: 33, rx: 3, s: .95 }, C = { x: 1000, y: 322, ry: 33, rx: 3, s: .98 };
  var HERE = { x: 186, y: 1000, z: 9.4 }, CUSTOMER = { pose: 'phone', top: '#5F9189', topD: '#4B7870', skin: '#8A5A41', skinD: '#744A35', hair: '#1E1816', cut: 'crop', pants: '#2A3350', pantsD: '#212940' };
  var NOTES = ['What is the task?', 'A short reminder.', 'Which bill?', 'Water, $58.', 'Which day?', 'March 17.', 'How short?', 'One line.', 'How friendly?', 'Not too much.', 'With the amount?', 'Let me check ...'];
  S[1] = function () {
    var FS = 34, GAP = 32, LEN = NOTES.reduce(function (n, q) { return n + t.tw(q, FS, 560) + GAP; }, 24), s = t.light();
    // the front of the machine: its name, a screen with three lights, and the window where the answer waits
    var front = '<div class="a t" style="left:0;right:0;top:34px;text-align:center;font-size:33px;font-weight:700;letter-spacing:-.02em">AI model</div><div class="a" style="left:46px;right:46px;top:96px;height:84px;border-radius:24px;background:linear-gradient(165deg,#24365F,#16244A)"></div>' + [0, 1, 2].map(function (i) { return '<div class="a" id="p1l' + i + '" style="left:' + (118 + i * 34) + 'px;top:130px;width:16px;height:16px;border-radius:50%;background:#9CC2FF"></div>'; }).join('')
      + '<div class="a" style="left:22px;right:22px;top:' + (MH / 2 + SY - 54) + 'px;height:108px;border-radius:26px;background:linear-gradient(180deg,#D3DEEF,#E6EDF8);box-shadow:inset 0 3px 8px rgba(60,85,135,.22)"></div>';
    s += t.person('p1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('p1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 5, wait: '@empty' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 0, off: 5 });
    s += t.scene(t.shade('p1f', 640, 96, .15) + t.card('p1q0', 'One short line', { kind: 'me', fs: 27, h: 74, r: 20, d: 12, pad: 24 }) + '<div class="a d3" id="p1w" style="left:0;top:0">'
      + '<div class="a" id="p1r" style="left:' + -SW / 2 + 'px;top:' + -SH / 2 + 'px;width:' + SW + 'px;height:' + SH + 'px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 70px)"><div class="a" id="p1i" style="left:0;top:0;width:' + LEN + 'px;height:' + SH + 'px;background:linear-gradient(180deg,#FFFFFF,#F1F5FC);border:1.6px solid #BFCCE2;border-radius:10px 0 0 10px"><div class="a row" style="left:24px;top:0;height:100%;font-size:' + FS + 'px;font-weight:560;color:#4E5F84">' + NOTES.map(function (q) { return '<span style="margin-right:' + GAP + 'px">' + q + '</span>'; }).join('') + '</div></div></div>'
      + block('p1m', MW, MH, MD, 34, 'you', front)
      + t.card('p1a', 'Pay by March 17', { kind: 'me', fs: 26, h: 70, r: 18, d: 8, pad: 20, w: 236 }) + t.card('p1h', 'Pay by March 17', { kind: 'hot', fs: 26, h: 70, r: 18, d: 8, pad: 20, w: 236 })
      + '<div class="a d3" id="p1b" style="left:0;top:0">' + block('p1b2', 16, 158, 116, 5, 'me') + block('p1b1', 132, 62, 116, 18, 'me', '<span class="t">Limit</span>') + '</div></div>', { on: 0 }, 'p1c');
    s += t.sheet(380, 66, 326, 176, 'Reminder', { on: 3, off: 5, wait: '@opens' }) + t.part('<div class="a" style="left:410px;top:136px;width:266px;height:70px;border-radius:18px;border:2.5px dashed #A9B9D6"></div>', { on: 3, off: 5, wait: '@reminder' }) + t.stamp(540, 42, 'Empty', { on: 3, off: 5, wait: '@empty' }) + t.log(410, 262, 'app.log: 0 errors', { on: 3, off: 5, wait: '@shows' });
    s += t.name(84, 86, ['API', 'call'], ['One request from your code,', 'one reply from the model'], { on: 5, wait: 700 }, '@one');
    s += t.promise(92, 494, [['Send one call', '@send'], ['Read each part of the reply', '@read'], ['Repair an empty answer', '@repair']], 6);
    var foot = function (P) { return { x: 640 + (P.x - 640) * 1.12 - 30, y: P.y + 226 * (P.s || 1), z: -200, s: P.s || 1 }; }, IN = SW - LEN;
    var STRIP = { x: -MW / 2 - SW / 2 + 10, y: SY, z: -92 }, DOWN = { x: STRIP.x - 34, y: 214, z: -40, rx: 26, rz: -3 }, UPB = { x: -MW / 2 - 22, y: -106, z: -30 }, CUT = { x: -MW / 2 - 22, y: 42, z: -30 }, WAIT = { x: 14, y: SY, z: 9 }, EDGE = { x: -14, y: SY, z: 9 };
    // n = 0: nothing is printed; 1: the notes are printed; 2: the blade is down, the answer is clay
    function rest(P, n) {
      t.move('p1w', false, [[0, P]]); t.move('p1f', false, [[0, foot(P)]]); t.move('p1m', false, [[0, { x: 0, y: 0 }]]); t.move('p1b1', false, [[0, { x: -56, y: -102, z: 3 }]]); t.move('p1b2', false, [[0, { x: 0, y: 0 }]]); t.move('p1b', false, [[0, n > 1 ? CUT : Object.assign({ o: 0 }, UPB)]]);
      t.move('p1i', false, [[0, { x: n ? IN : SW + 4 }]]); t.move('p1r', false, [[0, n > 1 ? DOWN : STRIP]]); t.move('p1q0', false, [[0, { x: 560, y: 120, o: 0 }]]);
      t.move('p1a', false, [[0, Object.assign({ o: 0 }, WAIT)]]); t.move('p1h', false, [[0, n > 1 ? EDGE : Object.assign({ o: 0 }, EDGE)]]);
    }
    var lights = function (mv, at, ms) { if (mv) [0, 1, 2].forEach(function (i) { var f = [], m = Math.round(ms / 350); for (var j = 0; j <= m; j++) f.push({ opacity: j % 2 ? .25 : 1 }); k.el('p1l' + i).animate(f, { duration: ms * k.RATE, delay: (at + i * 150) * k.RATE }).id = 'drift'; }); };
    return { s: s, bare: 1, dy: 0, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) {      // one short request goes into the machine from above
        rest(A, 0); t.move('p1w', mv, [[0, A0, t.OUT], [1500, A]]); t.move('p1f', mv, [[0, foot(A0), t.OUT], [1500, foot(A)]]);
        var a = Math.max(1500, L(1, '@short', -400)), top = { x: 985, y: 62, z: -92, ry: 33, rx: 3 };
        t.move('p1q0', mv, [[0, { x: 500, y: 190, z: 60, o: 0 }], [a, { x: 500, y: 190, z: 60, o: 0 }, t.OUT], [a + 350, { x: 540, y: 170, z: 60 }, t.IO], [a + 1300, top, t.IN], [a + 1900, Object.assign({}, top, { y: 240 })], [a + 1910, Object.assign({}, top, { y: 240, o: 0 })]]);
        if (mv) { t.sway('p1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: 3, x: -5 }, 'ease-in-out'], [1, { ry: -1.5 }]]); ['p1p', 'p1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) { rest(A, 1); var e = Math.max(2600, L(2, '@text', 500)); t.move('p1i', mv, [[0, { x: SW + 4 }], [250, { x: SW + 4 }, 'cubic-bezier(.3,0,.75,1)'], [e, { x: IN + LEN * .22 }]]); if (!mv) t.move('p1i', false, [[0, { x: IN + LEN * .22 }]]); lights(mv, 0, e); },
      3: function (mv) { rest(A, 1); t.move('p1i', mv, [[0, { x: IN + LEN * .22 }], [900, { x: IN + LEN * .22 }, 'linear'], [L(3, '@empty', 0) + 900, { x: IN + LEN * .06 }]]); if (!mv) t.move('p1i', false, [[0, { x: IN + LEN * .06 }]]); },
      4: function (mv) {      // the notes go on, the answer comes near, and the blade falls first
        rest(A, 2); var a = L(4, '@limit', 0), h = a - 700; lights(mv, 0, a);
        if (mv) {
          t.move('p1i', true, [[0, { x: IN + LEN * .06 }, 'linear'], [a, { x: IN }]]);
          var w = [[0, Object.assign({}, WAIT, { x: 40, o: 0 })], [h, Object.assign({}, WAIT, { x: 40, o: 0 }), t.OUT], [h + 200, Object.assign({}, WAIT, { x: 30 }), t.OUT], [a + 160, EDGE], [a + 900, EDGE]]; t.move('p1a', true, w);
          t.move('p1h', true, [[0, Object.assign({ o: 0 }, EDGE)], [a + 200, Object.assign({ o: 0 }, EDGE)], [a + 560, Object.assign({}, EDGE, { z: 10 })]]);
          t.move('p1b', true, [[0, Object.assign({}, UPB, { y: -520 })], [a - 1500, Object.assign({}, UPB, { y: -520 }), t.OUT], [a - 700, UPB], [a - 260, UPB, t.IO], [a - 60, Object.assign({}, UPB, { y: UPB.y - 14 }), t.IN], [a + 160, CUT, t.OUT], [a + 240, Object.assign({}, CUT, { y: CUT.y - 7 }), t.IN], [a + 320, CUT]]);
          t.move('p1r', true, [[0, STRIP], [a + 150, STRIP, t.IN], [a + 620, DOWN, t.OUT], [a + 720, Object.assign({}, DOWN, { y: DOWN.y - 9, rz: -4 }), t.IN], [a + 830, DOWN]]);
        }
      },
      5: function (mv) { rest(C, 2); t.move('p1w', mv, [[0, A], [330, A, t.IO], [1300, C]]); t.move('p1f', mv, [[0, foot(A)], [330, foot(A), t.IO], [1300, foot(C)]]); t.move('p1r', mv, [[0, DOWN], [350, Object.assign({ o: 0 }, DOWN)]]); },
      6: function (mv) { rest(C, 2); t.move('p1r', false, [[0, Object.assign({ o: 0 }, DOWN)]]); var a = L(6, '@empty', 0); t.move('p1h', mv, [[0, EDGE], [a, EDGE, t.IO], [a + 320, Object.assign({}, EDGE, { z: 40 }), t.IO], [a + 1000, EDGE]]); }
    } };
  };
})();

/* Step 1, the opening: a blade cuts a thick help page into three pieces. The piece with the warning turns to clay and falls. The bot answers from the lower piece. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 430, D = 46;
  var FACE = { you: ['#FFFFFF', '#FDFEFF', '#EEF3FB', '#B4C4DF', '#1B2438'] };
  // where the page stands: turned away, at the right, at the right next to the name
  var A0 = { x: 1010, y: 318, z: -150, ry: -66, rx: 3 }, A = { x: 950, y: 316, ry: -33, rx: 3, s: .94 }, C = { x: 968, y: 312, ry: -33, rx: 3, s: .96 };
  // the pieces: height, place in the full page, place after the cut
  var P = [{ id: 'c1a', h: 124, y0: -188, y1: -216 }, { id: 'c1b', h: 188, y0: -32, y1: -32 }, { id: 'c1d', h: 188, y0: 156, y1: 184 }], GAP = [-126, 62];
  var FA = { x: 560, y: 584, z: 40, rx: 44, rz: -7, s: .68 }, FC = { x: 716, y: 580, z: 40, rx: 44, rz: -7, s: .7 };
  var HELEN = Object.assign({}, k.CAST.Helen, { pose: 'phone' }), HERE = { x: 186, y: 1000, z: 9.4 };
  // one solid piece of the page. r: the corners, up: 1 = its upper edge has a pale cut
  function slab(id, h, kind, r, html) {
    var c = FACE[kind] || t.KIND[kind], i, s = '<div class="a d3" id="' + id + '" style="left:' + -W / 2 + 'px;top:' + -h / 2 + 'px;width:' + W + 'px;height:' + h + 'px;border-radius:' + r + '">';
    for (i = D; i > 0; i -= 2) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="background:' + t.face(c) + ';box-shadow:inset 0 0 0 1.3px ' + (kind === 'you' ? 'rgba(150,170,205,.55)' : 'rgba(255,255,255,.3)') + '"></div><div class="a" style="inset:0;color:' + c[4] + '">' + html + '</div></div>';
  }
  function bars(top, list, c) { return list.map(function (w, i) { return '<div class="a" style="left:34px;top:' + (top + i * 26) + 'px;width:' + w + 'px;height:11px;border-radius:6px;background:' + (c || '#D5E0F1') + '"></div>'; }).join(''); }
  function line(y, z, s) { return '<div class="a t" style="left:34px;top:' + y + 'px;font-size:' + z + 'px;font-weight:700;letter-spacing:-.015em;white-space:nowrap">' + s + '</div>'; }
  S[1] = function () {
    var s = t.light(), WARN = bars(28, [352, 318, 344], 'rgba(255,255,255,.42)') + line(116, 36, 'First stop the import,');
    s += t.person('c1p', HELEN, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, HELEN, { mood: 'sad' }), { on: 5, off: 6, wait: '@customers' }, HERE);
    s += t.tag(92, 604, 'Developer', '', { on: 1, off: 6, wait: '@developer' });
    s += t.scene(t.caustic('c1f', 620, 96) + slab('c1a', P[0].h, 'you', '30px 30px 6px 6px', line(28, 32, 'Payments stop') + bars(82, [330])) + slab('c1b', P[1].h, 'me', '6px', WARN) + slab('c1d', P[2].h, 'you', '6px 6px 30px 30px', line(24, 29, 'then restart the program.') + bars(92, [356, 322, 210]))
      + t.shade('c1g', 430, 70, .16) + slab('c1k', P[1].h, 'hot', '6px', WARN)
      + '<div class="a d3" id="c1x" style="left:-290px;top:-110px;width:580px;height:220px"><div class="lay" style="border-radius:26px;background:linear-gradient(100deg,rgba(70,128,219,.86),rgba(118,167,240,.72));transform:translateZ(-5px)"></div><div class="lay" style="border-radius:26px;background:linear-gradient(100deg,#8DB6F4,#CFE0FB);box-shadow:inset 0 0 0 2px rgba(255,255,255,.7)"></div><div class="a" style="left:16px;bottom:0;width:548px;height:11px;border-radius:5px;transform-origin:50% 100%;transform:rotateX(90deg);background:linear-gradient(90deg,#4680DB,#8DB6F4)"></div></div><div class="a" id="c1z"></div>', { on: 0 }, 'c1c');
    s += t.says(326, 44, ['Can I restart', 'the program?'], { on: 1, off: 6, wait: '@can' }, { size: 30, tail: 34 });
    s += t.sheet(376, 202, 352, 198, 'Help bot', { on: 4, off: 6, wait: '@model' }, 1);
    s += t.typing('c1t', 408, 314, { on: 4, off: '4@yes', wait: '@gets' });
    s += t.words(407, 280, 46, ['Yes, restart', 'the program'], { on: 4, off: 6, wait: '@yes' });
    s += t.sure(662, 218, { on: 5, off: 6, wait: '@sure' });
    s += t.stamp(446, 380, 'Paid two times', { on: 5, off: 6, wait: '@pay' }, -4);
    s += t.log(420, 452, 'app.log: 0 errors', { on: 5, off: 6, wait: '@no' });
    s += t.name(84, 116, ['Chunking'], ['Cut long pages into small pieces,', 'so that a search can find them'], { on: 6, wait: '@chunks' }, '@cut');
    s += t.promise(92, 390, [['Where to cut', '@where'], ['What to write on each piece', '@write'], ['How to test a piece', '@test']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], foot = function (Q) { return { x: 640 + (Q.x - 640) * 1.2, y: 648, z: -300, s: (Q.s || 1) * 1.15 }; }, under = function (F) { return { x: F.x + 4, y: F.y + 34 }; };
    var at = function (Q, i, open, z) { return t.on(Q, { x: 0, y: open ? P[i].y1 : P[i].y0, z: z || 0 }); };
    var knife = function (Q, g, x) { var q = t.on(Q, { x: x, y: GAP[g] - 2, z: -D / 2 }); return { x: q.x, y: q.y, z: q.z, rx: g ? 82 : 93, rz: -Q.ry, s: Q.s }; };
    function page(Q, open, n) { P.forEach(function (p, i) { t.move(p.id, false, [[0, i === 1 && n ? Object.assign(at(Q, i, open), { o: 0 }) : at(Q, i, open)]]); }); t.move('c1f', false, [[0, foot(Q)]]); t.move('c1x', false, [hide]); }
    function calm() { t.move('c1k', false, [hide]); t.move('c1g', false, [hide]); }
    function lies(F) { t.move('c1k', false, [[0, F]]); t.move('c1g', false, [[0, under(F)]]); }
    function lift(mv, F, a, z) { t.move('c1k', mv, [[0, F], [a, F, t.IO], [a + 320, Object.assign({}, F, { y: F.y - 26, z: z, rx: 30, rz: F.rz + 3 }), t.IO], [a + 900, F]]); }
    return { s: s, bare: 1, go: {
      0: function () { page(A0, 0); calm(); },
      1: function (mv) {
        page(A, 0); calm(); P.forEach(function (p, i) { var q = [[0, at(A0, i, 0), t.OUT]]; [.25, .5, .75].forEach(function (f) { var e = 1 - Math.pow(1 - f, 2.4), Q = { x: A0.x + (A.x - A0.x) * e, y: A0.y + (A.y - A0.y) * e, z: A0.z * (1 - e), ry: A0.ry + (A.ry - A0.ry) * e, rx: 3, s: 1 + (A.s - 1) * e }; q.push([1700 * f, at(Q, i, 0)]); }); q[0][2] = 'linear'; q.push([1700, at(A, i, 0)]); t.move(p.id, mv, q); });
        t.move('c1f', mv, [[0, Object.assign(foot(A0), { s: .7 }), t.OUT], [1700, foot(A)]]);
        if (mv) { t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {
        page(A, 1); calm(); var a = L(2, '@script', 100), b = a + 1250, R = 640, H = 14;
        // the blade goes through the page two times, from the right to the left, and the pieces move apart after it
        t.move('c1x', mv, [[0, Object.assign(knife(A, 0, R), { o: 0 })], [a - 500, Object.assign(knife(A, 0, R), { o: 0 })], [a - 200, knife(A, 0, R - 60), t.IO], [a + 560, knife(A, 0, -R + 120)], [a + 740, Object.assign(knife(A, 0, -R), { o: 0 })], [b - 420, Object.assign(knife(A, 1, R), { o: 0 })], [b - 200, knife(A, 1, R - 60), t.IO], [b + 560, knife(A, 1, -R + 120)], [b + 740, Object.assign(knife(A, 1, -R), { o: 0 })]]);
        t.move('c1a', mv, [[0, at(A, 0, 0)], [a + 420, at(A, 0, 0), t.OUT], [a + 900, at(A, 0, 1)]]);
        t.move('c1d', mv, [[0, at(A, 2, 0)], [b + 420, at(A, 2, 0), t.OUT], [b + 900, at(A, 2, 1)]]);
      },
      3: function (mv) {
        page(A, 1, 1); lies(FA); var f = L(3, '@falls', 0), from = at(A, 1, 1), out = t.on(A, { x: -26, y: P[1].y1 - 4, z: 150 }), low = Object.assign({}, FA, { y: FA.y - 20, rx: 36, rz: -10 });
        var way = [[0, from], [f - 1050, from, t.IO], [f - 260, out, 'ease-in-out'], [f, Object.assign({}, out, { y: out.y - 6, rz: -3 }), t.IN], [f + 380, { x: 690, y: 330, z: 190, rx: 10, ry: -10, rz: -16, s: .88 }, 'cubic-bezier(.4,.2,.8,.7)'], [f + 800, FA, t.OUT], [f + 940, low, t.IN], [f + 1080, FA]];
        if (mv) { t.move('c1b', true, way.slice(0, 3).concat([[f - 259, { x: -3000, y: 0 }]])); t.tint('c1z', 'c1k', way, Math.max(200, f - 760), 420); }
        t.move('c1g', mv, [[0, Object.assign({ o: 0 }, under(FA), { s: .6 })], [f + 340, Object.assign({ o: 0 }, under(FA), { s: .6 }), t.IN], [f + 800, under(FA)], [f + 1080, under(FA)]]);
      },
      4: function (mv) {
        page(A, 1, 1); lies(FA); var a = L(4, '@lower', -100), q = at(A, 2, 1);      // the lower piece comes to the front: only this one is read
        t.move('c1d', mv, [[0, q], [a, q, t.IO], [a + 700, at(A, 2, 1, 96)]]); t.dots('c1t', mv, L(4, '@gets', 0) * k.RATE, 2100);
      },
      5: function (mv) { page(A, 1, 1); t.move('c1d', false, [[0, at(A, 2, 1, 96)]]); lies(FA); lift(mv, FA, L(5, '@pay', -200), 130); },
      6: function (mv) {
        page(C, 1, 1); lies(FC); t.move('c1a', mv, [[0, at(A, 0, 1)], [330, at(A, 0, 1), t.IO], [1380, at(C, 0, 1)]]); t.move('c1d', mv, [[0, at(A, 2, 1, 96)], [330, at(A, 2, 1, 96), t.IO], [1380, at(C, 2, 1)]]);
        t.move('c1f', mv, [[0, foot(A)], [330, foot(A), t.IO], [1380, foot(C)]]); t.move('c1k', mv, [[0, FA], [330, FA, t.IO], [1380, FC]]); t.move('c1g', mv, [[0, under(FA)], [330, under(FA), t.IO], [1380, under(FC)]]);
      },
      7: function (mv) { page(C, 1, 1); lies(FC); lift(mv, FC, L(7, '@write', 0), 110); }
    } };
  };
})();

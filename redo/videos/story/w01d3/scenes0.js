/* Step 1, the opening, in the studio look: a long row of pages slides into a thick white server. A blade falls and cuts the row. Page one stays outside, turns to clay and falls over. The reply is wrong. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, W = 350, H = 400, D = 170, PW = 134, PH = 184, PITCH = 142, N = 7;
  // a solid block of a white material: its front, its thickness in pale blue. inside: HTML on the front
  var solid = function (id, w, h, d, r, inside) { var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px">', i, q; for (i = d; i > 0; i -= 3) { q = i / d; s += '<div class="a" style="inset:0;border-radius:' + r + 'px;background:rgb(' + Math.round(196 + 14 * (1 - q)) + ',' + Math.round(212 + 11 * (1 - q)) + ',' + Math.round(238 + 5 * (1 - q)) + ');transform:translateZ(' + -i + 'px)"></div>'; } return s + '<div class="a" style="inset:0;border-radius:' + r + 'px;background:linear-gradient(160deg,#FFFFFF 0%,#FBFCFF 55%,#EFF4FC 100%);box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.6),inset 0 2px 0 #fff"></div>' + inside + '</div>'; };
  var P0 = { x: 1030, y: 352, z: -150, ry: -62, rx: 2 }, P = { x: 1006, y: 352, ry: -30, rx: -4, s: .94 };
  var JACK = { pose: 'type', top: '#A9744F', topD: '#8C5D3D', hair: '#D0B17A', cut: 'crop', wears: 'hoodie', pants: '#4A5568', pantsD: '#3A4456' }, HERE = { x: 186, y: 1000, z: 9.4 };
  S[1] = function () {
    var ink = function (c, n) { var i, s = ''; for (i = 0; i < n; i++) s += '<div style="height:7px;border-radius:4px;margin-top:9px;width:' + [100, 84, 94, 62, 88][i % 5] + '%;background:' + c + '"></div>'; return s; };
    // one page: a thin card. Page one has the answer
    var page = function (id, i, kind) { var c = t.KIND[kind], j, s = '<div class="a d3" id="' + id + '" style="left:' + -PW / 2 + 'px;top:' + -PH / 2 + 'px;width:' + PW + 'px;height:' + PH + 'px">'; for (j = 10; j > 0; j -= 1) s += '<div class="a" style="inset:0;border-radius:16px;background:' + c[3] + ';transform:translateZ(' + -j + 'px)"></div>'; return s + '<div class="a" style="inset:0;border-radius:16px;box-sizing:border-box;padding:12px 13px;background:' + t.face(kind) + ';color:' + c[4] + ';box-shadow:' + (kind === 'you' ? 'inset 0 0 0 1.3px rgba(150,170,205,.55)' : 'inset 0 1.500px 0 rgba(255,255,255,.38)') + '"><div class="' + (i < 3 ? 't' : '') + '" style="font-size:' + (i ? 24 : 23) + 'px;font-weight:700">' + (i ? i + 1 : 'Page 1') + '</div>' + (i ? ink('#D5DFEF', 5) : '<div class="t" style="font-size:22px;font-weight:600;margin-top:14px;line-height:1.1">Late fee</div><div class="t" style="font-size:36px;font-weight:750;letter-spacing:-.03em;margin-top:2px">$25</div>') + '</div></div>'; };
    var s = t.light(), pages = '', i; for (i = N - 1; i >= 0; i--) pages += page('c1p' + i, i, i ? 'you' : 'me');
    s += t.person('c1j', JACK, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, JACK, { mood: 'sad' }), { on: 5, off: 6, wait: '@wrong' }, HERE);
    s += t.tag(100, 604, 'Jack', 'developer', { on: 1, off: 6, wait: '@script' });
    var num = function (id, a, c) { return '<div class="a t" id="' + id + '" style="left:32px;top:126px;font-size:62px;font-weight:750;letter-spacing:-.04em;color:' + c + '">' + a + '</div>'; };
    s += t.scene(t.shade('c1g', 620, 90, .15) + solid('c1w', W, H, D, 40, '<div class="a t" style="left:32px;top:28px;font-size:30px;font-weight:700;letter-spacing:-.02em;color:#16203A;transform:translateZ(1px)">The server</div><div class="a t" style="left:32px;top:92px;font-size:25px;font-weight:600;color:#66728C;transform:translateZ(1px)">Pages read</div>' + num('c1n0', '0 of 30', '#16203A') + num('c1n1', '7 of 30', '#C15E4A') + '<div class="a" style="left:32px;top:226px;width:' + (W - 64) + 'px;height:26px;border-radius:13px;background:#E1EAF8;overflow:hidden;transform:translateZ(1px)"><div class="a" id="c1b" style="left:0;top:0;width:' + (W - 64) + 'px;height:26px;border-radius:13px;background:linear-gradient(180deg,#76A7F0,#4680DB)"></div></div><div class="a t" id="c1f" style="left:32px;top:272px;font-size:27px;font-weight:700;color:#3767B8">Full</div>') + pages + page('c1k', 0, 'hot')
      + '<div class="a d3" id="c1x" style="left:-9px;top:' + (-H / 2 - 34) + 'px;width:18px;height:' + (H + 46) + 'px"><div class="a" style="inset:0;border-radius:6px;background:linear-gradient(180deg,#5C76A6,#3A4F7E)"></div>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (j) { return '<div class="a" style="inset:0;border-radius:6px;background:#4A628F;transform:translateZ(' + -j * 14 + 'px)"></div>'; }).join('') + '</div>', { on: 0 }, 'c1c');
    s += t.log(306, 66, 'ask("What does a late payment cost?")', { on: 1, off: 6, wait: '@asks' });
    s += t.sheet(394, 142, 330, 196, 'Reply of the model', { on: 5, off: 6, wait: '@says' }) + t.words(425, 212, 44, ['No price', 'in the text'], { on: 5, off: 6, wait: '@text' }) + t.stamp(612, 316, 'Wrong', { on: 5, off: 6, wait: '@wrong' }) + t.log(412, 372, '0 errors', { on: 5, off: 6, wait: '@no' });
    s += t.name(84, 86, ['A model', 'call'], ['The model knows only', 'what arrives in one request'], { on: 6, wait: 150 }, '@request');
    s += t.promise(92, 494, [['Make a call', '@make'], ['See what the model read', '@see'], ['Stop a silent cut', '@stop']], 7);
    // the row in the space of the server: page i stands at place j to the left of the entry
    var hide = [[0, { x: 0, y: 0, o: 0 }]], Y = 60, at = function (j, more) { return Object.assign(t.on(P, { x: -W / 2 - 86 - j * PITCH, y: Y, z: -D / 2 }), more); }, CUT = { x: -W / 2 - 11, z: -4 };
    var UP = t.on(P, { x: CUT.x, y: -H - 130, z: CUT.z }), DOWN = t.on(P, { x: CUT.x, y: -2, z: CUT.z });
    var F1 = { x: 566, y: 580, z: 60, rx: 44, rz: -9, s: 1.1 }, F2 = { x: 742, y: 590, z: 0, rx: 48, rz: 7 }, FC = { x: 640, y: 574, z: 60, rx: 40, rz: -9, s: 1.12 };
    function row(mv, a, from, to, ms) { for (var i = 0; i < N; i++) { var p = at(Math.max(-1.2, from - i)), q = at(Math.max(-1.2, to - i)); if (to - i < -1.2) q.o = 0; t.move('c1p' + i, mv, [[0, p], [a, p, t.IO], [a + ms, q]]); } }
    function rest(n) {      // 0 nothing, 1 the row stands, 2 cut, page one on the floor
      t.move('c1w', false, [[0, P]]); t.move('c1g', false, [[0, { x: P.x - 10, y: 650, z: -300 }]]); t.move('c1k', false, n === 2 ? [[0, F1]] : hide); t.move('c1x', false, [[0, n === 2 ? DOWN : Object.assign({}, UP, { o: 0 })]]);
      if (n === 0) for (var q = 0; q < N; q++) t.move('c1p' + q, false, hide); else if (n < 2) row(false, 0, 2.6, 2.6, 1); else for (var i = 0; i < N; i++) t.move('c1p' + i, false, i === 1 ? [[0, F2]] : hide);
      t.move('c1n0', false, [[0, { z: 1, o: n < 2 ? 1 : 0 }]]); t.move('c1n1', false, [[0, { z: 1, o: n < 2 ? 0 : 1 }]]); t.move('c1b', false, [[0, { x: n < 2 ? -(W - 64) : 0 }]]); t.move('c1f', false, [[0, { z: 1, o: n < 2 ? 0 : 1 }]]);
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); t.move('c1w', false, [[0, P0]]); },
      1: function (mv) {
        rest(0); t.move('c1w', mv, [[0, P0, t.OUT], [1700, P]]);
        if (mv) { t.sway('c1c', 35000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -3, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1j', 'c1q'].forEach(function (id) { t.sway(id, 35000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // the pages come out of the hand of Jack, the last one first
        rest(1); if (!mv) return; var a = L(2, '@sends', -200), h0 = { x: 400, y: 500, z: 60, s: .45, o: 0 };
        for (var i = 0; i < N; i++) { var b = a + (N - 1 - i) * 330, q = at(Math.max(-1.2, 2.6 - i)); t.move('c1p' + i, true, [[0, h0], [b, h0], [b + 120, { x: 412, y: 486, z: 70, s: .55 }, t.IO], [b + 900, q]].concat(2.6 - i < -1.2 ? [[b + 1000, Object.assign({}, q, { o: 0 })]] : [])); }
      },
      3: function (mv) {
        rest(2); if (!mv) return;
        var a = L(3, '@read', -300), c = Math.max(a + 1500, L(3, '@cuts', -150)), w = W - 64, i;
        t.move('c1k', true, [[0, at(1, { o: 0 })], [c, at(1, { o: 0 })]].map(function (q) { return q; }));
        for (i = 2; i < N; i++) { var p = at(Math.max(-1.2, 2.6 - i), 2.6 - i < -1.2 ? { o: 0 } : {}), q = at(Math.max(-1.2, 1 - i), 2.6 - i < -1.2 ? { o: 0 } : {}); t.move('c1p' + i, true, [[0, p], [a, p, t.IO], [a + 1300, q], [a + 1400, Object.assign({}, q, { o: 0 })]]); }
        t.move('c1b', true, [[0, { x: -w }], [a, { x: -w }, t.IO], [a + 1300, { x: 0 }]]); t.move('c1f', true, [[0, { z: 1, o: 0 }], [a + 1300, { z: 1, o: 0 }], [a + 1500, { z: 1 }]]);
        t.move('c1n0', true, [[0, { z: 1 }], [a + 1000, { z: 1 }], [a + 1100, { z: 1, o: 0 }]]); t.move('c1n1', true, [[0, { z: 1, o: 0 }], [a + 1100, { z: 1, o: 0 }], [a + 1250, { z: 1 }]]);
        t.move('c1x', true, [[0, Object.assign({}, UP, { o: 0 })], [a, Object.assign({}, UP, { o: 0 })], [a + 300, UP], [c, UP, t.IN], [c + 330, DOWN]]);
        // the two pages outside: a push, then they tip over and fall
        var one = [[0, at(2.6)], [a, at(2.6), t.IO], [a + 1300, at(1)], [c + 330, at(1), t.OUT], [c + 560, at(1.25, { rz: -7 }), t.IN], [c + 1150, F1, t.OUT], [c + 1290, Object.assign({}, F1, { y: F1.y - 16, rx: 36 }), t.IN], [c + 1430, F1]];
        t.move('c1p0', true, one); t.tint('c1p0', 'c1k', one, c + 340, 420);
        t.move('c1p1', true, [[0, at(1.6)], [a, at(1.6), t.IO], [a + 1300, at(0)], [c + 330, at(0), t.OUT], [c + 520, at(.12, { rz: 6 }), t.IN], [c + 1050, F2]]);
      },
      4: function (mv) { rest(2); lift(mv, F1, L(4, '@gone', -300)); }, 5: function (mv) { rest(2); lift(mv, F1, L(5, '@wrong', -350)); },
      6: function (mv) { rest(2); t.move('c1p1', mv, [[0, F2], [300, F2, t.IO], [900, Object.assign({}, F2, { x: F2.x + 60, o: 0 })]]); t.move('c1k', mv, [[0, F1], [300, F1, t.IO], [1300, FC]]); },
      7: function (mv) { rest(2); t.move('c1p1', false, hide); lift(mv, FC, L(7, '@cut', -500)); }
    } };
    function lift(mv, F, a) { t.move('c1k', mv, [[0, F], [a, F, t.IO], [a + 320, Object.assign({}, F, { y: F.y - 28, z: F.z + 50, rx: F.rx - 16, rz: F.rz + 4 }), t.IO], [a + 900, F]]); }
  };
})();

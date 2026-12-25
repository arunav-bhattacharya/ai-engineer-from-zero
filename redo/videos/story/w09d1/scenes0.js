/* Step 1, the opening, in the studio look: Nina walks between the laptop with the assistant and three windows that it cannot reach, with one card after the other in her hands. A counter goes up, and the cards turn to clay.
   Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, PL = 520, PR = 786, FOOT = 634, Z = 4.5, HAND = FOOT - 208;
  var A = { x: 262, y: 262, z: -40, ry: 27, rx: 2 }, AW = 356, AH = 330, WW = 316, WH = 136, W = function (i) { return { x: 1052, y: 128 + i * 164, z: -40, ry: -31, rx: 2 }; };
  var WIN = [['Customer message', 'You took a fee', 'chat'], ['Payment record', '2 days late', 'money'], ['Web page', 'Late fee: $25', 'web']], OPT = { fs: 25, h: 56, w: 258, r: 18, d: 10, pad: 22 };
  var SIGN = { chat: '<path d="M4 5.500h16a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-9l-4.500 3.500v-3.500H4A1.500 1.500 0 0 1 2.500 16V7A1.500 1.500 0 0 1 4 5.500z"/>', money: 'money', web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3 3.500 15 0 18c-3.500-3-3.500-15 0-18"/>' };
  // a solid white piece: w wide, h high, d thick
  // `flat` lies 1.5 in front of the piece, as one plane: things in the same plane as the front flicker for single frames in the film
  function slab(id, w, h, d, r, flat, inside) { var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">', i; for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + (i > d - 3 ? '#9FB3D4' : '#B9C9E3') + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:linear-gradient(168deg,#FFFFFF 0%,#FBFCFF 55%,#EFF4FC 100%);box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.6)"></div>' + '<div class="a" style="inset:0;transform:translateZ(1.5px)">' + flat + '</div>' + inside + '</div>'; }
  var tile = function (name, z) { return '<span class="a" style="left:20px;top:18px;width:' + z + 'px;height:' + z + 'px;border-radius:11px;background:' + t.face('me') + ';display:flex;align-items:center;justify-content:center">' + t.icon(SIGN[name] || name, z * .62).replace('margin-left:auto', '') + '</span>'; };
  var words = function (x, y, z, w, c, s) { return '<div class="a t" style="left:' + x + 'px;top:' + y + 'px;font-size:' + z + 'px;font-weight:' + w + ';color:' + c + ';white-space:nowrap;letter-spacing:-.01em">' + s + '</div>'; };
  var ring = function (id, r) { return '<div class="a" id="' + id + '" style="inset:-4px;border-radius:' + (r + 4) + 'px;transform:translateZ(3px);border:5px solid #4680DB;opacity:0"></div>'; };
  var LOOK = k.CAST.Nina, FRAMES = { R0: { pose: 'walk' }, R1: { pose: 'stand' }, L0: { pose: 'walk', arm: 'carry', hand: 'open', flip: 1 }, L1: { pose: 'stand', arm: 'carry', hand: 'open', flip: 1 }, LS: { pose: 'stand', flip: 1 }, LX: { pose: 'stand', arm: 'carry', hand: 'open', flip: 1, mood: 'sad' } };
  var PA = { x: 686, y: 258, z: -40, ry: 27, rx: 2, s: .84 }, PW = function (i) { return { x: 1082, y: 150 + i * 150, z: -40, ry: -31, rx: 2, s: .86 }; }, PN = 880;
  var slotY = function (i) { return -AH / 2 + 156 + i * 62; }, slot = function (i, P) { return t.on(P || A, { x: 0, y: slotY(i), z: 10 }); }, inW = function (i) { var P = t.on(W(i), { x: -4, y: 22, z: 16 }); P.s = .8; return P; }, hand = function (x) { return { x: x - 128, y: HAND, z: 60, ry: 6, rz: -2 }; };
  var held1 = { x: PN - 104, y: HAND + 6, z: 190, ry: 6, rz: -2, s: .84 }, hid = { x: 0, y: 0, o: 0 }, NUM = [1, 2, 3, 15, 31, 47];
  S[1] = function () {
    var s = t.light(), g = '', i;
    g += '<div class="a d3" style="inset:0">';
    g += t.caustic('fA', 560, 80) + t.caustic('fW', 460, 76) + t.shade('fN', 150, 34, .24);
    // the laptop: a screen and a base that comes to the viewer
    var keys = ''; for (i = 0; i < 4; i++) keys += '<div class="a" style="left:34px;right:34px;top:' + (20 + i * 22) + 'px;height:14px;border-radius:5px;background:repeating-linear-gradient(90deg,#fff 0 18px,transparent 18px 24px)"></div>';
    g += slab('lap', AW, AH, 14, 26, tile('<path d="M12 3v3M6.500 6h11A2.500 2.500 0 0 1 20 8.500v8a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 16.500v-8A2.500 2.500 0 0 1 6.500 6zM9 11.500v1.500M15 11.500v1.500"/>', 40) + words(74, 23, 25, 700, '#1B2438', 'AI assistant') + '<div class="a t" id="bu" style="right:22px;top:74px;padding:6px 16px 7px;border-radius:17px 17px 5px 17px;background:' + t.face('me') + ';color:#fff;font-size:23px;font-weight:650;white-space:nowrap">Why this fee?</div>'
      + [0, 1, 2].map(function (j) { return '<div class="a" id="pl' + j + '" style="inset:0"><div class="a" style="left:' + (AW / 2 - 129) + 'px;top:' + (AH / 2 + slotY(j) - 27) + 'px;width:258px;height:54px;border-radius:18px;border:2.5px dashed #A9BCDC;background:rgba(236,242,251,.7)"></div>' + words(AW / 2 - 129, AH / 2 + slotY(j) - 15, 22, 600, '#66728C', '<span style="display:block;width:258px;text-align:center">' + WIN[j][0] + '?</span>') + '</div>'; }).join(''),
      '<div class="a d3" style="left:-10px;top:100%;width:' + (AW + 20) + 'px;height:168px;transform-origin:50% 0;transform:rotateX(76deg)"><div class="lay" style="border-radius:8px 8px 30px 30px;background:#A9BBD9;transform:translateZ(-12px)"></div><div class="lay" style="border-radius:8px 8px 30px 30px;background:#B9C9E3;transform:translateZ(-6px)"></div><div class="lay" style="border-radius:8px 8px 30px 30px;background:linear-gradient(180deg,#D9E3F3,#EDF2FA)">' + keys + '<div class="a" style="left:36%;width:28%;bottom:12px;height:38px;border-radius:9px;background:#fff;opacity:.8"></div></div></div>');
    // the three windows
    WIN.forEach(function (q, j) { g += slab('win' + j, WW, WH, 16, 26, tile(q[2], 40) + words(72, 24, 24, 700, '#1B2438', q[0]) + words(24, 78, 25, 550, '#33405E', q[1]), ring('wr' + j, 26)); });
    // Nina: two pictures for each direction make her steps
    Object.keys(FRAMES).forEach(function (f) { g += '<div class="a d3" id="n' + f + '" style="left:0;top:0;width:0;height:0"><svg class="a" style="left:0;top:0;overflow:visible" width="1" height="1">' + k.draw('Figure', 0, 0, Z, Object.assign({}, LOOK, FRAMES[f])) + '</svg></div>'; });
    // the cards: three blue ones that fill the places, three clay ones that never end
    [0, 1, 2].forEach(function (j) { g += t.card('cd' + j, WIN[j][1], Object.assign({ kind: 'me' }, OPT)); });
    [0, 1, 2].forEach(function (j) { g += t.card('ch' + j, ['One more line', 'One more fee', 'One more page'][j], Object.assign({ kind: 'hot' }, OPT)); });
    // the counter
    NUM.forEach(function (v, j) { g += '<div class="a big t" id="nu' + j + '" style="left:-150px;top:-52px;width:300px;text-align:center;font-size:96px;line-height:1;color:' + (j < 3 ? '#2F6FE0' : '#C15E4A') + '">' + v + '</div>'; });
    g += '<div class="a t" id="nl0" style="left:-200px;top:-16px;width:400px;text-align:center;font-size:25px;font-weight:650;color:#33405E">copied by hand</div><div class="a t" id="nl1" style="left:-200px;top:-16px;width:400px;text-align:center;font-size:25px;font-weight:650;color:#33405E">copies a day (example)</div></div>';
    s += t.scene(g, { on: 0 }, 'camA');
    s += t.tag(PL - 44, 584, 'Nina', '', { on: 1, off: 3, wait: '@bill' });
    // the assistant cannot look there
    s += t.part('<svg class="a" style="left:0;top:0" width="1280" height="720"><path d="M470,176 C560,120 680,96 790,104" fill="none" stroke="#C15E4A" stroke-width="5" stroke-dasharray="4 15" stroke-linecap="round"/><g transform="translate(832 106)"><circle r="27" fill="#C15E4A"/><path d="M-9,-9 L9,9 M9,-9 L-9,9" stroke="#fff" stroke-width="5.500" stroke-linecap="round"/></g></svg>', { on: 2, off: 3, wait: '@cannot' });
    s += t.name(84, 92, ['MCP'], ['Model Context Protocol:', 'one common way to connect', 'an assistant to other tools'], { on: 6, wait: '@mcp+520' }, '@one', 176);
    s += t.promise(92, 474, [['How it works', '@works'], ['When to use it', '@use'], ['How to connect a tool', '@connect']], 7);

    var G = { x: 0, y: 0 }, none = { x: 0, y: 14, o: 0 }, ids = Object.keys(FRAMES), all = [0, 1, 2, 3, 4, 5], NX = 654, npos = function (o, c) { return { x: c || NX, y: 96, z: -60, o: o }; };
    var npose = function (x, up) { return { x: x, y: FOOT - (up || 0), z: 20 }; };
    // everything at rest: where Nina is and how, how many places are full, the number, the card in her hands
    function rest(x, f, full, num, held, poster) {
      t.move('bu', false, [[0, G]]); [0, 1, 2].forEach(function (j) { t.move('pl' + j, false, [[0, j < full ? hid : G]]); });
      var a = poster ? PA : A, c = poster ? PN : NX;
      t.move('lap', false, [[0, a]]); t.move('fA', false, [[0, { x: a.x + 24, y: 562, z: -260 }]]); t.move('fW', false, [[0, { x: poster ? 1080 : 1040, y: 596, z: -260 }]]); t.move('fN', false, [[0, { x: x, y: FOOT + 2, z: 0 }]]);
      [0, 1, 2].forEach(function (j) { t.move('win' + j, false, [[0, poster ? PW(j) : W(j)]]); t.move('cd' + j, false, [[0, j < full ? slot(j, a) : hid]]); t.move('ch' + j, false, [[0, j === held ? (poster ? held1 : hand(x)) : hid]]); });
      ids.forEach(function (q) { t.move('n' + q, false, [[0, Object.assign({ o: q === f ? 1 : 0 }, npose(x))]]); });
      all.forEach(function (j) { t.move('nu' + j, false, [[0, npos(j === num && !poster ? 1 : 0, c)]]); });
      t.move('nl0', false, [[0, { x: c, y: 166, z: -60, o: num >= 0 && num < 3 ? 1 : 0 }]]); t.move('nl1', false, [[0, { x: c, y: 166, z: -60, o: num > 2 && !poster ? 1 : 0 }]]);
    }
    // trips to a window and back: [start, time, card id, window, number, x at the end]
    function trips(mv, list, num0) {
      if (!mv) return;
      var T = [[0, PL, 'LS']], N = [[0, num0]], STEP = 165;
      var go = function (a, d, x0, x1, dir) { var n = Math.max(2, Math.round(d / STEP)), j; for (j = 0; j < n; j++) T.push([a + d * j / n, x0 + (x1 - x0) * j / n, dir + j % 2]); T.push([a + d, x1, dir + 1]); };
      list.forEach(function (q) {
        var a = q[0], d = q[1], x1 = q[5] === undefined ? PL : q[5], got = a + d * .43, end = a + d * .86, w = t.on(W(q[3]), { x: 0, y: 0, z: 0 });
        go(a, d * .4, PL, PR, 'R'); go(got + d * .03, d * .4, PR, x1, 'L'); if (q[5] !== undefined) T[T.length - 1][2] = 'LX';
        var P = inW(q[3]), H = hand(PR), K = [[0, Object.assign({}, P, { o: 0 })], [a + d * .2, Object.assign({}, P, { o: 0 })], [a + d * .25, P, t.IO], [a + d * .36, { x: 884, y: 404, z: 90, ry: -10, s: .92 }, t.OUT], [got, H], [got + d * .03, H], [end, hand(x1)]];
        if (q[5] === undefined) K.push([a + d, q[2][1] === 'd' ? slot(q[3]) : Object.assign(slot(q[3]), { o: 0, s: .8 })]);
        if (q[2][1] === 'd') t.move('pl' + q[3], true, [[0, G], [a + d * .9, G], [a + d, hid]]);
        t.move(q[2], true, K); t.glow('wr' + q[3], true, a + d * .12, 900); N.push([a + d * .42, q[4]]);
      });
      if (num0 === 2) { var u = N[1][0], P0 = { x: NX, y: 166, z: -60 }, P1 = Object.assign({ o: 0 }, P0); t.move('nl0', true, [[0, P0], [u, P0], [u + 1, P1]]); t.move('nl1', true, [[0, P1], [u, P1], [u + 1, P0]]); }
      else if (num0 < 0) { var u2 = N[1][0], P2 = { x: NX, y: 166, z: -60 }, P3 = Object.assign({ o: 0 }, P2); t.move('nl0', true, [[0, P3], [u2, P3], [u2 + 250, P2]]); }
      ids.forEach(function (id) { var K = [], last = null; T.forEach(function (p, j) { var on = p[2] === id ? 1 : 0, at = npose(p[1], p[2][1] === '0' ? 5 : 0); if (last !== null && last !== on && p[0] > 1) K.push([p[0] - 1, Object.assign({ o: last }, at)]); K.push([p[0], Object.assign({ o: on }, at)]); last = on; }); t.move('n' + id, true, K); });
      t.move('fN', true, T.map(function (p) { return [p[0], { x: p[1], y: FOOT + 2, z: 0 }]; }));
      all.forEach(function (j) { var K = [[0, npos(j === num0 ? 1 : 0)]]; N.slice(1).forEach(function (q) { var was = K[K.length - 1][1].o, on = j === q[1] ? 1 : 0; K.push([q[0], npos(was)], [q[0] + 1, Object.assign(npos(on), { y: on ? 78 : 96 }), t.OUT], [q[0] + 260, npos(on)]); }); t.move('nu' + j, true, K); });
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(PL, 'LS', 0, -1); t.move('bu', false, [[0, none]]); [0, 1, 2].forEach(function (j) { t.move('pl' + j, false, [[0, none]]); }); },
      1: function (mv) {
        rest(PL, 'LS', 0, -1);
        var q = L(1, '@asks', 0); t.move('bu', mv, [[0, none], [q, none, t.OUT], [q + 500, G]]); [0, 1, 2].forEach(function (j) { t.move('pl' + j, false, [[0, none]]); });
        t.move('lap', mv, [[0, Object.assign({}, A, { ry: 62, x: 210, z: -160 }), t.OUT], [1500, A]]);
        [0, 1, 2].forEach(function (j) { var P = W(j); t.move('win' + j, mv, [[0, Object.assign({}, P, { ry: -74, x: 1160, z: -200 }), t.OUT], [150 + j * 130, Object.assign({}, P, { ry: -74, x: 1160, z: -200 }), t.OUT], [1650 + j * 130, P]]); });
        if (mv) t.sway('camA', 32000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -2.4, x: 4 }, 'ease-in-out'], [1, { ry: 1 }]]);
      },
      2: function (mv) { rest(PL, 'LS', 0, -1); var q = L(2, '@needs', 0); [0, 1, 2].forEach(function (j) { t.move('pl' + j, mv, [[0, none], [q + 1 + j * 220, none, t.OUT], [q + 450 + j * 220, G]]); }); t.glow('wr0', mv, L(2, '@message', 0), 1500); },
      3: function (mv) { rest(PL, 'LS', 1, 0); trips(mv, [[60, Math.max(2500, L(3, '@pastes', 350) - 60), 'cd0', 0, 0]], -1); },
      4: function (mv) { rest(PL, 'LS', 3, 2); var d = Math.max(1900, L(4, '@after', 100) - 120); trips(mv, [[100, d, 'cd1', 1, 1], [160 + d, d, 'cd2', 2, 2]], 0); },
      5: function (mv) { rest(NX, 'LX', 3, 5, 2); var d = Math.max(1150, (L(5, '@all', 400) - 100) / 3); trips(mv, [[60, d, 'ch0', 1, 3], [90 + d, d, 'ch1', 0, 4], [120 + 2 * d, d, 'ch2', 2, 5, NX]], 2); },
      6: function (mv) {
        rest(PN, 'LX', 3, 5, 2, 1); if (!mv) return;
        // all things move together to their places in the last picture
        var d = 60, e = 950, m = function (id, P, Q) { t.move(id, true, [[0, P], [d, P, t.IO], [e, Q]]); };
        m('lap', A, PA); m('fA', { x: 286, y: 562, z: -260 }, { x: PA.x + 24, y: 562, z: -260 }); m('fW', { x: 1040, y: 596, z: -260 }, { x: 1080, y: 596, z: -260 }); m('fN', { x: NX, y: FOOT + 2 }, { x: PN, y: FOOT + 2 }); m('nLX', npose(NX), npose(PN)); m('ch2', hand(NX), held1);
        [0, 1, 2].forEach(function (j) { m('win' + j, W(j), PW(j)); m('cd' + j, slot(j), slot(j, PA)); }); ['nu5', 'nl1'].forEach(function (id) { var P = { x: NX, y: id === 'nu5' ? 96 : 166, z: -60 }; t.move(id, true, [[0, P], [260, Object.assign({ o: 0 }, P)]]); });
      },
      7: function (mv) { rest(PN, 'LX', 3, 5, 2, 1); if (mv) { var a = L(7, '@works', 0); t.move('ch2', true, [[0, held1], [a + 1, held1, t.IO], [a + 350, Object.assign({}, held1, { y: HAND - 12, z: 215 }), t.IO], [a + 900, held1]]); } }
    } };
  };
})();

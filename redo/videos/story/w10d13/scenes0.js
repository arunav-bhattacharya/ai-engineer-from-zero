/* Step 1, the opening, in the studio look: a block sorts the messages, with a green sign "20 of 20". Under it stand two trays. The message of the customer goes into the wrong one and turns to clay, and the green sign stays.
   Then three trays with messages come up, and the third one has a seal. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1000, y: 190, z: -160, ry: -56, rx: 4 }, A = { x: 956, y: 190, ry: -24, rx: 4, s: .92 }, D1 = { x: 826, y: 474, z: 40, ry: -14, rx: 6, s: .92 }, D2 = { x: 1078, y: 474, z: 0, ry: -24, rx: 6, s: .92 };
  var CUSTOMER = { pose: 'phone', top: '#B0855A', topD: '#8F6A45', hair: '#2F2624', cut: 'long', skin: '#D9A67F', skinD: '#BF8B66', pants: '#2A3350', pantsD: '#212940' };
  var a = function (x, y, w, h, more, s) { return '<div class="a" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;' + more + '">' + (s || '') + '</div>'; };
  var txt = function (w, y, fs, fw, c, s, z) { return a(-w / 2, y, w, fs * 1.4, 'text-align:center;white-space:nowrap;font-size:' + fs + 'px;font-weight:' + fw + ';color:' + c + ';transform:translateZ(' + (z || 2) + 'px)', '<span class="dg">' + s + '</span>'); };
  // a thick board. e: [edge, back], f: the front
  function board(w, h, d, e, f, line, inner) {
    var s = '', i; for (i = -d; i <= 0; i += 2) s += a(-w / 2, -h / 2, w, h, 'border-radius:28px;background:' + (i < -d + 3 ? e[1] : e[0]) + ';transform:translateZ(' + i + 'px)');
    return s + a(-w / 2, -h / 2, w, h, 'border-radius:28px;transform:translateZ(.6px);background:' + f + ';box-shadow:inset 0 0 0 1.8px ' + line) + (inner || '');
  }
  var SORT = board(440, 210, 90, ['#A9C0E6', '#7D9BCB'], 'linear-gradient(150deg,#FFFFFF,#E3ECFB)', '#A9C0E6', txt(440, -78, 30, 700, '#22304F', 'The prompt sorts') + a(-130, -14, 260, 74, 'border-radius:22px;transform:translateZ(10px);background:linear-gradient(160deg,#5FB283,#3B8A5E);box-shadow:0 8px 18px rgba(30,90,60,.22)') + txt(260, 2, 32, 700, '#fff', 'Test: 20 of 20', 12));
  var bin = function (name, sub) { return board(232, 176, 60, ['#BFD0EC', '#8FA9D2'], 'linear-gradient(160deg,#F6F9FF,#E2EBFA)', '#B9C9E3', a(-96, -26, 192, 92, 'border-radius:18px;transform:translateZ(1px);background:linear-gradient(180deg,#CBD9F0,#E9F0FC);box-shadow:inset 0 5px 12px rgba(50,80,130,.2)') + txt(232, -74, 27, 700, '#22304F', name)); };
  var lock = a(-20, -8, 40, 32, 'border-radius:9px;transform:translateZ(8px);background:#fff') + a(-13, -28, 26, 28, 'border-radius:13px 13px 0 0;border:5px solid #fff;border-bottom:0;box-sizing:border-box;transform:translateZ(8px)');
  var set = function (n, name, sub, sealed) { return board(420, 122, 46, sealed ? ['#3E68B4', '#2B4C8A'] : ['#BFD0EC', '#8FA9D2'], sealed ? 'linear-gradient(150deg,#6E9DEB,#3C71CC)' : 'linear-gradient(160deg,#FFFFFF,#E8F0FC)', sealed ? '#3E68B4' : '#B9C9E3', a(-182, -40, 270, 40, 'white-space:nowrap;font-size:29px;font-weight:700;color:' + (sealed ? '#fff' : '#22304F') + ';transform:translateZ(2px)', '<span class="dg">' + name + '</span>') + a(-182, 2, 280, 36, 'white-space:nowrap;font-size:24px;font-weight:500;color:' + (sealed ? '#E4EDFD' : '#4A5670') + ';transform:translateZ(2px)', '<span class="dg">' + sub + '</span>') + (sealed ? '<div class="a d3" style="left:140px;top:2px">' + lock + '</div>' : '')); };
  S[1] = function () {
    var s = t.light(), F = { fs: 25, h: 60, r: 18, d: 14, pad: 16 }, M = 'Overcharged for water';
    s += t.person('c1p', CUSTOMER, { on: 0, off: 5 }, HERE) + t.person('c1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 2, off: 5, wait: '@other' }, HERE);
    s += t.tag(100, 604, 'Customer', '', { on: 1, off: 5, wait: '@customer' });
    s += t.scene(t.shade('c1g', 560, 84, .12) + '<div class="a d3" id="c1w" style="left:0;top:0">' + SORT + '</div><div class="a d3" id="c1d" style="left:0;top:0">' + bin('Disputes') + '</div><div class="a d3" id="c1o" style="left:0;top:0">' + bin('Other') + '</div>' + t.card('c1m', M, Object.assign({}, F, { kind: 'me' })) + t.card('c1x', M, Object.assign({}, F, { kind: 'hot' })) + ['c1s0', 'c1s1', 'c1s2'].map(function (id, i) { return '<div class="a d3" id="' + id + '" style="left:0;top:0">' + set(i, ['To repair', 'To choose', 'Sealed'][i], ['Read each failure', 'See only a score', 'Open it one time'][i], i === 2) + '</div>'; }).join(''), { on: 0 }, 'c1c');
    s += t.says(322, 60, ['I think I was', 'overcharged for water.'], { on: 1, off: 5, wait: '@overcharged' }, { size: 28, tail: 40 });
    s += t.stamp(520, 540, 'Wrong queue', { on: 2, off: 5, wait: '@other' }) + t.sheet(394, 262, 270, 124, 'Zoe, developer', { on: 3, off: 5, wait: '@zoe' }, 0) + t.words(425, 320, 30, ['All tests pass'], { on: 3, off: 5, wait: '@passed' });
    s += t.name(84, 96, ['Prompt', 'experiments'], ['With a test that the prompt', 'never saw'], { on: 5, wait: '@need' }, '@sealed', 96);
    s += t.promise(92, 482, [['Which messages can judge', '@judge'], ['When to stop', '@stop'], ['How to go back', '@back']], 6);
    var NO = { x: 0, y: 0, o: 0 }, tiny = function (p) { return Object.assign({}, p, { s: .001 }); }, IN = Object.assign(t.on(D2, { x: 0, y: 24, z: 40 }), { s: .74 }), T3 = function (i) { return { x: 948, y: 176 + i * 158, z: 0, ry: -20, rx: 5, s: .96 }; };
    function rest(P, m) {      // m: 0 = the sorter and its trays, 1 = with the message in the wrong tray, 2 = the three sets
      t.move('c1w', false, [[0, m < 2 ? P : NO]]); t.move('c1d', false, [[0, m < 2 ? D1 : NO]]); t.move('c1o', false, [[0, m < 2 ? D2 : NO]]); t.move('c1g', false, [[0, { x: 1000, y: 672, z: -300 }]]);
      t.move('c1m', false, [[0, NO]]); t.move('c1x', false, [[0, m === 1 ? IN : NO]]); [0, 1, 2].forEach(function (i) { t.move('c1s' + i, false, [[0, m === 2 ? T3(i) : NO]]); });
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(A0, 0); },
      1: function (mv) { rest(A, 0); t.move('c1w', mv, [[0, A0, t.OUT], [1500, A]]); if (!mv) return;
        [['c1d', D1], ['c1o', D2]].forEach(function (q, i) { var U = Object.assign({}, q[1], { y: 690, s: .001 }), b = L(1, '@disputes', 200), UP = Object.assign({}, D1, { z: D1.z + 90, y: D1.y - 14 }); t.move(q[0], true, [[0, U], [250 + i * 160, U, t.OUT], [1050 + i * 160, q[1]]].concat(i ? [] : [[b, D1, t.IO], [b + 420, UP, t.IO], [b + 1100, UP, t.IO], [b + 1600, D1]])); });      // the tray where the message must go comes forward
        t.sway('c1c', 40000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 40000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); },
      2: function (mv) {      // the message goes into the block, comes out below, and falls into the wrong tray
        rest(A, 1); if (!mv) return; var b = L(2, '@sorts', -300), o = Math.max(L(2, '@puts', 0), b + 1500), G0 = t.on(A, { x: -420, y: -40, z: 220 }), G1 = t.on(A, { x: -190, y: -10, z: 160 }), G2 = Object.assign(t.on(A, { x: 0, y: 20, z: 6 }), { s: .3 });
        t.move('c1m', true, [[0, tiny(G0)], [b, tiny(G0), t.OUT], [b + 420, G1, t.IO], [b + 1050, G2], [b + 1062, tiny(G2)]]);
        var E0 = Object.assign(t.on(A, { x: 60, y: 110, z: 20 }), { s: .5 }), E1 = Object.assign({}, IN, { y: IN.y - 120, z: IN.z + 60, s: .84 }); t.move('c1x', true, [[0, tiny(E0)], [o, tiny(E0), t.OUT], [o + 420, E1, t.IN], [o + 820, IN, t.OUT], [o + 920, Object.assign({}, IN, { y: IN.y - 9 }), t.IN], [o + 1020, IN]]); },
      3: function () { rest(A, 1); }, 4: function (mv) { rest(A, 1); if (!mv) return; var b = L(4, '@why', 0); t.move('c1w', true, [[0, A], [b, A, t.IO], [b + 300, Object.assign({}, A, { z: 50 }), t.IO], [b + 900, A]]); },
      5: function (mv) { rest(A, 2); if (!mv) return; [['c1w', A], ['c1d', D1], ['c1o', D2], ['c1x', IN]].forEach(function (q, i) { t.move(q[0], true, [[0, q[1], t.IN], [440 + i * 40, tiny(Object.assign({}, q[1], { y: q[1].y + 60 }))]]); });
        var w = [L(5, '@experiment', -400), L(5, '@experiment', 0), L(5, '@sealed', 0)]; [0, 1, 2].forEach(function (i) { var P = T3(i), U = Object.assign({}, P, { x: P.x + 420, ry: -70, z: 120, s: .001 }); t.move('c1s' + i, true, [[0, U], [Math.max(w[i], 500 + i * 200), U, t.OUT], [Math.max(w[i], 500 + i * 200) + 800, P]]); }); },
      6: function () { rest(A, 2); }
    } };
  };
})();

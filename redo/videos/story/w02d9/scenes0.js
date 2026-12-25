/* Step 1, the opening, in the studio look: three rows go into a large block, each word in its own colour. The rows come out of the right size, but each one has the pieces of two words. The line of the mistakes stays flat. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, KIND = t.KIND;
  // the three words, and the pale material of the block
  KIND.dog = ['#5577BE', '#4364AC', '#365596', '#27407A', '#fff']; KIND.bites = ['#7FC0B9', '#68AEA7', '#589C95', '#417B75', '#fff']; KIND.man = ['#CFC4EC', '#BDB0E3', '#AC9DD8', '#8A7ABB', '#1B2438']; KIND.pale = ['#F6F9FE', '#E6EEFA', '#D3E0F4', '#AFC2E2', '#1B2438'];
  var W3 = ['Dog', 'bites', 'man'], KD = ['dog', 'bites', 'man'], HERE = { x: 188, y: 1000, z: 9.4 }, BLOCK0 = { x: 806, y: 318, z: -160, ry: -66, rx: 2 }, BLOCK = { x: 806, y: 318, ry: -32, rx: 3 }, Y = [186, 316, 446], TW = 104, TH = 86;
  // the pieces 1a 1b 2a 2b 3a 3b, and the place where a direct cut puts them: head 1 at the left, head 2 at the right
  var IN = function (i) { return { x: 524 + (i % 2 ? 54 : -54), y: Y[i >> 1], z: 20, ry: -14, rx: 2 }; }, OUT = function (i) { return { x: 1086 + (i > 2 ? 54 : -54), y: Y[i % 3], z: 20, ry: -14, rx: 2 }; };
  var slab = function (id, w, h, d, r, kind, inside, st) { var c = KIND[kind], s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">'; for (var i = d; i > 0; i -= (st || 2)) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:' + t.face(kind) + ';box-shadow:inset 0 0 0 1.4px rgba(255,255,255,.45)"></div><div class="a" style="inset:0">' + inside + '</div></div>'; };
  var piece = function (i) { var q = i >> 1, c = KIND[KD[q]], dots = [0, 1, 2, 3].map(function (j) { return '<div class="a" style="left:' + (15 + j * 20) + 'px;top:56px;width:14px;height:14px;border-radius:4px;background:' + (q === 2 ? 'rgba(66,50,120,.5)' : 'rgba(255,255,255,.72)') + '"></div>'; }).join(''); return slab('c1t' + i, TW, TH, 14, 20, KD[q], '<div class="a t" style="left:0;width:100%;top:14px;text-align:center;font-size:27px;font-weight:700;color:' + c[4] + '">' + W3[q] + '</div>' + dots, 1.5); };
  var MARK = '<svg class="a" style="left:0;top:0" width="230" height="450" viewBox="0 0 230 450"><path d="M88 182l-44 43 44 43M142 182l44 43-44 43M128 164l-26 122" fill="none" stroke="#4680DB" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="a" style="inset:0;border-radius:44px;box-shadow:inset 0 0 0 1.5px rgba(128,154,200,.6)"></div>';
  S[1] = function () {
    var JACK = Object.assign({}, k.CAST.Jack), s = t.light(), i;
    s += t.person('c1p', JACK, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, JACK, { mood: 'sad' }), { on: 5, off: 6, wait: '@nothing' }, HERE) + t.tag(130, 604, 'Jack', '', { on: 1, off: 6, wait: 0 });
    s += t.scene(t.shade('c1s', 380, 54, .16) + slab('c1h', 230, 450, 124, 44, 'pale', MARK) + [0, 1, 2, 3, 4, 5].map(piece).join('') + [0, 1, 2].map(function (j) { return '<div class="a" id="c1e' + j + '" style="left:-124px;top:-58px;width:248px;height:116px;box-sizing:border-box;border-radius:32px;border:6px solid #C15E4A"></div>'; }).join(''), { on: 0 }, 'c1cam');
    s += t.note(806, 572, 'His code', { on: 1, off: 6, wait: '@part' });
    s += t.note(1086, 528, '3 rows, 8 numbers', { on: 3, off: 4, wait: '@size' }) + t.log(972, 592, 'errors: 0', { on: 3, off: 6, wait: '@program' });
    s += t.stamp(950, 512, 'Mixed rows', { on: 4, off: 6, wait: '@two' }, -3);
    s += t.sheet(394, 186, 280, 226, 'Mistakes', { on: 5, off: 6, wait: 0 }) + t.part('<svg class="a" style="left:394px;top:186px" width="280" height="226"><path d="M34 70V182H250" fill="none" stroke="#C3D0E6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="a" style="left:428px;top:270px;width:216px;height:40px;overflow:hidden"><div class="a" id="c1v" style="left:0;top:0;width:216px;height:40px"><svg width="216" height="40"><path d="M4 20 l22 -5 l24 8 l26 -6 l24 7 l26 -8 l24 6 l24 -5 l30 4" fill="none" stroke="#C15E4A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>', { on: 5, off: 6, wait: 0 }) + t.stamp(398, 434, 'Learns nothing', { on: 5, off: 6, wait: '@nothing' }, -3);
    s += t.name(84, 86, ['Decoder', 'block'], ['A text goes through many', 'of them in a language model'], { on: 6, wait: '@decoder' }, '@sends');
    s += t.promise(92, 494, [['Build one', '@build'], ['Find the silent fault', '@find'], ['Write the test for it', '@test']], 7);
    var set = function (id, p) { t.move(id, false, [[0, p]]); }, mid = function (P) { return { x: 800, y: P.y, z: -62, ry: -30, s: .8 }; };
    function base(st, ring) { set('c1h', BLOCK); set('c1s', { x: 812, y: 596, z: -160 }); set('c1v', { x: 0, y: 0 }); for (var i = 0; i < 6; i++) set('c1t' + i, st === 0 ? Object.assign({}, IN(i), { o: 0 }) : st === 1 ? IN(i) : OUT(i)); for (i = 0; i < 3; i++) set('c1e' + i, Object.assign({ x: 1086, y: Y[i], z: 24, ry: -14, rx: 2 }, ring ? {} : { o: 0 })); }
    function press(mv, a) { t.move('c1h', mv, [[0, BLOCK], [a, BLOCK, t.IO], [a + 260, Object.assign({}, BLOCK, { s: 1.035 }), t.IO], [a + 560, Object.assign({}, BLOCK, { s: .985 }), t.IO], [a + 860, BLOCK]]); }
    return { s: s, bare: 1, go: {
      0: function () { base(0); set('c1h', BLOCK0); },
      1: function (mv) {
        base(1); [0, 1, 2, 3, 4, 5].forEach(function (i) { var a = 500 + (i >> 1) * 620 + (i % 2) * 90, P = IN(i), u = Object.assign({}, P, { x: P.x - 60, y: P.y + 40, z: 220, s: .001 }); t.move('c1t' + i, mv, [[0, u], [a, u, t.OUT], [a + 160, Object.assign({}, u, { x: P.x - 40, y: P.y + 26, z: 160, s: 1 }), t.OUT], [a + 660, P]]); }); var w = Math.max(1950, L(1, '@language', 0)); t.move('c1h', mv, [[0, BLOCK0, t.OUT], [1900, BLOCK], [w, BLOCK, t.IO], [w + 500, Object.assign({}, BLOCK, { ry: -24, z: 60 }), t.IO], [w + 1200, BLOCK]]);
        if (mv) { t.sway('c1cam', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 5 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); }); }
      },
      2: function (mv) {      // each word comes as one row: two pieces with four numbers each
        base(1); [0, 1, 2, 3, 4, 5].forEach(function (i) { var a = L(2, ['@dog', '@bites', '@man'][i >> 1], -80) + (i % 2) * 90, P = IN(i); t.move('c1t' + i, mv, [[0, P], [a, P, t.OUT], [a + 260, Object.assign({}, P, { y: P.y - 10, z: 96 }), t.IO], [a + 660, P]]); });
      },
      3: function (mv) {      // the rows go in, and the table comes out piece by piece
        base(2); press(mv, 1000); [0, 1, 2, 3, 4, 5].forEach(function (i) { var P = IN(i), Q = OUT(i), a = (i >> 1) * 170 + (1 - i % 2) * 90, b = 1500 + (i % 3) * 260 + (i > 2 ? 0 : 110); t.move('c1t' + i, mv, [[0, P], [a, P, t.IN], [a + 700, mid(P)], [a + 710, mid(Q)], [b, mid(Q), t.OUT], [b + 760, Q]]); });
      },
      4: function (mv) {      // each row steps forward, and a clay ring shows that two words are in it
        base(2, 1); [0, 1, 2].forEach(function (j) { var a = L(4, '@each', -100) + j * 420, R = { x: 1086, y: Y[j], z: 24, ry: -14, rx: 2 }; [j, j + 3].forEach(function (i) { var Q = OUT(i); t.move('c1t' + i, mv, [[0, Q], [a, Q, t.IO], [a + 300, Object.assign({}, Q, { z: 84 }), t.IO], [a + 760, Q]]); }); t.move('c1e' + j, mv, [[0, Object.assign({}, R, { o: 0 })], [a + 100, Object.assign({}, R, { s: 1.14, o: 0 }), t.OUT], [a + 420, R]]); });
      },
      5: function (mv) { base(2, 1); t.move('c1v', mv, [[0, { x: -216, y: 0 }], [200, { x: -216, y: 0 }, 'ease-out'], [2600, { x: 0, y: 0 }]]); press(mv, L(5, '@trains', 0)); },
      6: function (mv) { base(2, 1); press(mv, L(6, '@decoder', 0)); },
      7: function (mv) { base(2, 1); press(mv, L(7, '@build', 0)); }
    } };
  };
})();

/* Step 1, the opening: a phone counts six empty seconds and the customer goes away. The words were ready, behind a gate in the server. The gate opens and the words go one by one; then the line breaks and the last one is lost. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, PW = 272, PH = 548, SW = 262, SH = 430, WORDS = ['Clear the room', 'Cover the floor', 'Tape the edges', 'Paint the walls', 'Open a window'], N = 5;
  var CUSTOMER = { pose: 'phone', top: '#7B9466', topD: '#687F55', hair: '#7A4E2E', cut: 'pony', skin: '#E3B796', skinD: '#CFA080', pants: '#2A3350', pantsD: '#212940' }, HERE = { x: 186, y: 1000, z: 9.4 };
  var A0 = { x: 1010, y: 312, z: -160, ry: -58, rx: 3 }, A = { x: 966, y: 312, ry: -32, rx: 3, s: .96 }, R = { x: 924, y: 312, ry: -26, rx: 3, s: .94 }, PH1 = t.on(R, { x: 172, y: 0, z: 0 }), SV = t.on(R, { x: -168, y: 18, z: 0 }), Y = function (i) { return -92 + i * 58; };
  k.SIGN.browser = '<rect x="-9" y="-8" width="18" height="16" rx="3" fill="#DCE5F4" stroke="#2C4273" stroke-width="1.6"/><path d="M-9,-3 H9 M-6,-5.500 h.1 M-3,-5.500 h.1" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/>';      // the sign of a browser, for the steps 10, 11 and 18
  function slab(id, w, h, d, r, side, edge, front, inside) {
    var s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px">', i;
    for (i = d; i > 0; i -= 2) s += '<div class="lay" style="background:' + (i > d - 5 || i < 4 ? edge : side) + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="background:' + front + ';box-shadow:inset 0 0 0 1.5px rgba(150,172,212,.5)"></div><div class="a" style="inset:0;transform:translateZ(8px)">' + inside + '</div></div>';      // one flat sheet for the content: planes that lie 1 to 3 units apart lose their order in single frames
  }
  // second i + 1: its part of the ring and its number
  function second(i) {
    var r = 78, p = function (a) { return (95 + r * Math.sin(a)).toFixed(1) + ' ' + (95 - r * Math.cos(a)).toFixed(1); }, a = i * Math.PI / 3 + .05, b = (i + 1) * Math.PI / 3 - .05, c = i === 5 ? '#C15E4A' : '#4680DB';
    return '<div class="a" id="s1n' + i + '" style="left:' + (PW / 2 - 95) + 'px;top:196px;width:190px;height:190px"><svg width="190" height="190"><path d="M' + p(a) + ' A' + r + ' ' + r + ' 0 0 1 ' + p(b) + '" fill="none" stroke="' + c + '" stroke-width="17" stroke-linecap="round"/></svg></div><div class="a t" id="s1d' + i + '" style="left:' + (PW / 2 - 95) + 'px;top:244px;width:190px;text-align:center;font-size:80px;line-height:94px;font-weight:700;letter-spacing:-.03em;color:' + (i === 5 ? '#C15E4A' : '#111A2E') + '">' + (i + 1) + '</div>';
  }

  // A 3D diagram in a later step: solid blocks and glass boxes that come in at their words. items: { k, t, w, h, c, p: its place, b: the sentence, at: ms, way: 'drop' | 'side' | [x, y] = where it comes from,
  // hop: [[sentence, ms], ...], off: [sentence, ms, x, y] = where it goes }. A glass box has glass: 1. all(n, more) gives the entries of `go`
  k.blocks = function (id, items, on, cam) {
    var v = k.studio, gone = { x: 0, y: 0, o: 0 }, E = function (p, q) { return Object.assign({}, p, q); };
    items.forEach(function (i) { i.p = E({ rx: -13, ry: -8 }, i.p); });
    var s = v.scene(items.map(function (i) { return i.glass ? v.glass(id + i.k, i.w, i.h, '', { d: i.d || 66, r: 22, e: 7, step: 4 }) : v.solid(id + i.k, i.t, i.w, i.h, i.c, { fs: i.fs || 22, d: i.d || 36, r: i.r }); }).join(''), on || { on: 0 }, id + 'c', cam || [2600, '50% 40%']);
    function rest(n) { items.forEach(function (i) { v.move(id + i.k, false, [[0, n < i.b || i.off && n >= i.off[0] ? gone : i.p]]); }); }
    function play(n, mv) {
      rest(n); if (!mv) return;
      items.forEach(function (i) {
        var p = i.p, a = Math.max(0, i.at || 0), q;
        if (i.b === n && n) { q = i.way === 'drop' || !i.way ? v.drop(p, a, 620, i.up || 90) : i.way === 'side' ? v.slide(p, a, 620, i.dx || 200) : [[0, E(p, { x: i.way[0], y: i.way[1], o: 0 })], [a, E(p, { x: i.way[0], y: i.way[1], z: 40, o: 0 }), v.IO], [a + 200, E(p, { x: i.way[0] + (p.x - i.way[0]) * .25, y: i.way[1] + (p.y - i.way[1]) * .25, z: 60 }), v.IO], [a + 800, p]]; v.move(id + i.k, true, q); }
        if (i.off && i.off[0] === n) { q = E(p, { x: i.off[2], y: i.off[3], s: .0005 });  /* by its size: an opacity makes the block flat from the start */ v.move(id + i.k, true, [[0, p], [i.off[1], p, v.IO], [i.off[1] + 620, q]]); }
        (i.hop || []).forEach(function (h) { if (h[0] === n) v.move(id + i.k, true, [[0, p], [h[1], p, v.IO], [h[1] + 240, E(p, { y: p.y - 9, z: (p.z || 0) + 44 }), v.IO], [h[1] + 620, p]]); });
      });
    }
    return { s: s, all: function (n, more) { var go = {}; for (var i = 0; i <= n; i++) (function (i) { go[i] = function (mv) { play(i, mv); if (more && more[i]) more[i](mv); }; })(i); return go; } };
  };
  S[1] = function () {
    var hide = { x: 0, y: 0, o: 0 }, s = t.light(), i;
    var screen = '<div class="a" style="left:12px;top:12px;width:' + (PW - 24) + 'px;height:' + (PH - 24) + 'px;border-radius:38px;background:linear-gradient(180deg,#FFFFFF,#F1F5FC);transform:translateZ(1px)"></div><div class="a" style="left:' + (PW / 2 - 38) + 'px;top:24px;width:76px;height:22px;border-radius:12px;background:#0D121E;transform:translateZ(2px)"></div>'
      + '<div class="a t" style="left:34px;top:66px;white-space:nowrap;padding:12px 17px 14px;border-radius:22px;background:' + t.face('me') + ';color:#fff;font-size:22px;line-height:1.22;font-weight:600;transform:translateZ(2px)">How do I paint<br>the baby’s room?</div>'
      + '<div class="a" id="s1r" style="left:' + (PW / 2 - 95) + 'px;top:196px;width:190px;height:190px"><svg width="190" height="190"><circle cx="95" cy="95" r="78" fill="none" stroke="#DFE7F4" stroke-width="17"/></svg></div>' + [0, 1, 2, 3, 4, 5].map(second).join('')
      + '<div class="a" id="s1x" style="left:28px;top:' + (PH / 2 + Y(4) - 4) + 'px;width:216px;height:48px;border-radius:24px;border:3px dashed #C98577"></div>';
    var box = '<div class="a t" style="left:24px;top:20px;font-size:26px;font-weight:700;transform:translateZ(2px)">Your server</div><div class="a" style="left:14px;top:66px;width:' + (SW - 28) + 'px;height:' + (SH - 80) + 'px;border-radius:26px;background:linear-gradient(180deg,#DDE8F9,#E9F0FB);box-shadow:inset 0 3px 10px rgba(80,110,170,.13);transform:translateZ(1px)"></div>';
    s += t.person('s1p', CUSTOMER, { on: 0, off: 4 }, HERE) + t.person('s1q', Object.assign({}, CUSTOMER, { mood: 'sad' }), { on: 3, off: 4, wait: 0 }, HERE) + t.tag(100, 604, 'Customer', '', { on: 1, off: '3@goes', wait: '@customer' });
    s += t.scene(t.shade('s1f', 640, 90, .15) + slab('s1s', SW, SH, 110, 34, '#D5E1F4', '#BCCCE8', 'linear-gradient(165deg,#FFFFFF,#F3F7FD)', box) + slab('s1h', PW, PH, 26, 50, '#26304A', '#8C9AB5', '#151B2A', screen) + WORDS.map(function (q, i) { return t.card('s1w' + i, q, { kind: 'you', fs: 24, h: 48, w: 214, pad: 18, d: 9 }); }).join('') + t.card('s1l', WORDS[4], { kind: 'hot', fs: 24, h: 48, w: 214, pad: 18, d: 9 }) + slab('s1g', 26, 330, 96, 11, '#C9796A', '#A14B3A', t.face('hot'), ''), { on: 0 }, 's1c');
    s += t.says(306, 44, ['How do I paint', 'the baby’s room?'], { on: 1, off: 3, wait: '@asks' }, { size: 30, tail: 34 }) + t.says(306, 44, ['Is it', 'broken?'], { on: 3, off: '3@goes', wait: 0 }, { size: 30, tail: 34 });
    s += t.words(92, 214, 60, ['Ready at once'], { on: 4, off: 5, wait: '@first' }) + t.words(92, 292, 60, ['Kept until the end'], { on: 4, off: 5, wait: '@kept' }, '#C15E4A');
    s += t.name(84, 92, ['Streaming'], ['Each piece of the answer,', 'as soon as it is ready'], { on: 5, wait: '@streaming' }, '@shows', 106);
    s += t.promise(92, 432, [['Turn a stream on', '@turn'], ['Find what holds it back', '@find'], ['Check for the end', '@check']], 7);
    var F1 = { x: A.x - 10, y: 604, z: -240 }, F2 = { x: R.x - 20, y: 604, z: -280, s: 1.25 }, OPEN = { y: -250, z: 40, o: 0 };
    var inS = function (i, m) { return t.on(R, Object.assign({ x: -168, y: 26 + Y(i), z: 24 }, m)); }, inP = function (i, m) { return t.on(R, Object.assign({ x: 172, y: 20 + Y(i), z: 24 }, m)); }, gate = function (y, o) { return t.on(R, { x: 12, y: 18 + y, z: 40, o: o }); };
    var SOFF = Object.assign({}, SV, { x: SV.x - 180, z: -160, o: 0 });
    // n = words in the phone; -1: no server yet
    function rest(n, open, sec, lost) {
      t.move('s1h', false, [[0, n < 0 ? A : PH1]]); t.move('s1f', false, [[0, n < 0 ? F1 : F2]]); t.move('s1s', false, [[0, n < 0 ? SOFF : SV]]); t.move('s1g', false, [[0, n < 0 ? hide : open ? gate(-260, 0) : gate(0)]]);
      WORDS.forEach(function (q, i) { t.move('s1w' + i, false, [[0, n < 0 || lost && i === 4 ? hide : i < n ? inP(i) : inS(i)]]); }); t.move('s1l', false, [[0, lost ? inS(4) : hide]]); t.move('s1x', false, [[0, lost ? { x: 0, y: 0, z: 3 } : hide]]);
      for (var j = 0; j < 6; j++) { t.move('s1n' + j, false, [[0, j < sec ? { x: 0, y: 0, z: 4 } : hide]]); t.move('s1d' + j, false, [[0, j === sec - 1 ? { x: 0, y: 0, z: 5 } : hide]]); } t.move('s1r', false, [[0, sec === undefined ? hide : { x: 0, y: 0, z: 3 }]]);
      ['s1p', 's1q'].forEach(function (id) { t.move(id, false, [[0, { x: 0, y: 0 }]]); });
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(-1); t.move('s1h', false, [[0, A0]]); },
      1: function (mv) { rest(-1, 0, 0); t.move('s1h', mv, [[0, A0, t.OUT], [1600, A]]); var a = L(1, '@nothing', -200); t.move('s1r', mv, [[0, { x: 0, y: 0, z: 3, o: 0 }], [a, { x: 0, y: 0, z: 3, o: 0 }], [a + 400, { x: 0, y: 0, z: 3 }]]); },
      2: function (mv) { rest(-1, 0, 6); ['@one', '@two', '@three', '@four', '@five', '@six'].forEach(function (q, j) { var a = L(2, q, 0), z = 4, n = j < 5 ? L(2, ['@two', '@three', '@four', '@five', '@six'][j], 0) : 0, d = [[0, { x: 0, y: 0, z: 5, o: 0 }], [a, { x: 0, y: 0, z: 5, o: 0, s: .9 }, t.OUT], [a + 120, { x: 0, y: 0, z: 5 }]]; if (n) d.push([Math.max(a + 130, n - 60), { x: 0, y: 0, z: 5 }], [Math.max(a + 190, n), { x: 0, y: 0, z: 5, o: 0 }]); t.move('s1n' + j, mv, [[0, { x: 0, y: 0, z: z, o: 0 }], [a, { x: 0, y: 0, z: z, o: 0 }], [a + 160, { x: 0, y: 0, z: z }]]); if (mv || !n) t.move('s1d' + j, mv, d); }); },
      3: function (mv) { rest(-1, 0, 6); var a = L(3, '@goes', -100); ['s1p', 's1q'].forEach(function (id) { t.move(id, mv, [[0, { x: 0, y: 0 }], [a, { x: 0, y: 0 }, t.IN], [a + 900, { x: -520, y: 0 }]]); }); },
      4: function (mv) {
        rest(0); t.move('s1h', mv, [[0, A, t.IO], [1000, PH1]]); t.move('s1f', mv, [[0, F1, t.IO], [1000, F2]]); t.move('s1s', mv, [[0, SOFF], [150, SOFF, t.OUT], [1100, SV]]);
        t.move('s1g', mv, [[0, gate(-260, 0)], [700, gate(-260, 0), t.IN], [1200, gate(0), t.OUT], [1300, gate(-10), t.IN], [1400, gate(0)]]);
        var b = L(4, '@words', -500); WORDS.forEach(function (q, i) { var a = Math.max(1100, b) + i * 520, u = inS(i, { x: -300, z: 130, o: 0 }); t.move('s1w' + i, mv, [[0, u], [a, u, t.OUT], [a + 520, inS(i)]]); });
      },
      5: function (mv) {
        rest(4, 1); t.move('s1g', mv, [[0, gate(0)], [250, gate(0), t.IO], [950, gate(-260, 0)]]);
        var b = L(5, '@shows', -300); for (var i = 0; i < 4; i++) { var a = b + i * 760; t.move('s1w' + i, mv, [[0, inS(i)], [a, inS(i), t.IO], [a + 420, t.on(R, { x: 2, y: 13 + Y(i), z: 120 }), t.IO], [a + 900, inP(i)]]); }
      },
      6: function (mv) {
        rest(4, 0, undefined, 1); var a = L(6, '@break', -300), way = [[0, inS(4)], [a, inS(4), t.IO], [a + 420, inS(4, { x: -120, z: 60 }), t.IO], [a + 900, inS(4)]];
        t.move('s1g', mv, [[0, gate(-260, 0)], [a, gate(-260, 0), t.IN], [a + 420, gate(0), t.OUT], [a + 520, gate(-12), t.IN], [a + 620, gate(0)]]);
        if (mv) { t.move('s1w4', true, way); t.tint('s1w4', 's1l', way, a + 420, 320); } var h = L(6, '@half', -200); t.move('s1x', mv, [[0, { x: 0, y: 0, z: 3, o: 0 }], [h, { x: 0, y: 0, z: 3, o: 0 }], [h + 350, { x: 0, y: 0, z: 3 }]]);
      },
      7: function () { rest(4, 0, undefined, 1); }
    } };
  };
})();

/* Step 1, the opening: a customer on the street, and a staircase of six steps with a help page on each. The pages get numbers and jump into a line: the lunch page goes up to the first step, the right page goes down to the last one and turns to clay. The bot reads only the first three. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when;
  // a solid piece: its front, its thickness d, and what is on the front (around its middle). c = front light, middle, dark, side, ink
  var blk = function (id, W, H, d, c, inner, r, at) {
    var i, s = '<div class="a d3"' + (id ? ' id="' + id + '"' : '') + ' style="left:' + -W / 2 + 'px;top:' + -H / 2 + 'px;width:' + W + 'px;height:' + H + 'px;' + (at ? 'transform:' + at + ';' : '') + '">', R = 'border-radius:' + (r || 20) + 'px;';
    for (i = d; i > 0; i -= d > 40 ? 4 : 2) s += '<div class="lay" style="' + R + 'background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="' + R + 'background:' + t.face(c) + ';box-shadow:inset 0 0 0 1.5px ' + (c === PALE || c === WHITE ? 'rgba(140,164,206,.6)' : 'rgba(255,255,255,.4)') + '"></div><div class="a d3" style="left:50%;top:50%">' + (inner || '') + '</div></div>';
  };
  var txt = function (x, y, z, s, c, wt, more) { return '<div class="a" style="left:' + (x - 250) + 'px;top:' + (y - z * .62) + 'px;width:500px;text-align:center;white-space:nowrap;line-height:1.24;font-size:' + z + 'px;font-weight:' + (wt || 700) + ';color:' + (c || '#1B2438') + ';' + (more || '') + '"><span class="t">' + s + '</span></div>'; };
  var disc = function (x, y, r, bg, inner) { return '<div class="a" style="left:' + (x - r) + 'px;top:' + (y - r) + 'px;width:' + 2 * r + 'px;height:' + 2 * r + 'px;border-radius:50%;background:' + bg + '"></div>' + (inner || ''); };
  var grp = function (id, s) { return '<div class="a d3" id="' + id + '" style="left:0;top:0;width:0;height:0">' + s + '</div>'; };
  var PALE = ['#EDF3FD', '#DEE9FA', '#CBDAF2', '#A5BCE2', '#1B2438'], WHITE = ['#FFFFFF', '#FBFCFF', '#F1F5FB', '#BCCAE1', '#1B2438'], HOT = t.KIND.hot, ME = t.KIND.me, NAVY = '#1B2438', SOFT = '#66728C';
  // tracks {id: {sentence: function () { return keys; }}}: a thing with no keys in a sentence stands where it stopped before. more[b](moving) comes after them
  var play = function (T, n, more) { var go = {}; for (var b = 0; b <= n; b++) (function (b) { go[b] = function (mv) {
    Object.keys(T).forEach(function (id) { if (T[id][b]) return t.move(id, mv, T[id][b]()); for (var c = b - 1; c >= 0 && !T[id][c]; c--); var q = c >= 0 ? T[id][c]() : [[0, { o: 0 }]]; t.move(id, false, [[0, q[q.length - 1][1]]]); });
    if (more && more[b]) more[b](mv); }; })(b); return go; };
  var P = function (p, o) { return Object.assign({}, p, o || {}); };
  // a block turns to another colour at `a` ms and only then goes its way (rest: keys from a + 250 on). Both keep their solid side, also while they wait
  var swap = function (id, id2, p, a, rest) { var q = Object.assign({}, p, { s: (p.s || 1) * 1.006 }), z = Object.assign({}, q, { o: 0 }); t.move(id, true, [[0, p], [a + 270, p], [a + 271, Object.assign({}, p, { s: .001 })]]); t.move(id2, true, [[0, z], [a, z], [a + 250, q, t.IO]].concat(rest)); };
  // a help page as a solid block: its name and, as a thing of its own (id + 'n'), its number
  var page = function (id, name, num, c, o) { o = o || {}; var W = o.w || 118, H = o.h || 130, ink = c === t.KIND.hot || c === t.KIND.me ? '#fff' : NAVY; return blk(id, W, H, o.d || 44, c, txt(0, num === undefined ? 0 : -H * .22, o.fs || 27, name, ink, 650) + (num === undefined ? '' : grp(id + 'n', txt(0, H * .2, o.nz || 32, num, ink, 750))), 18); };
  // the pages of this lesson with their real distances (nomic-embed-text), as the wrong sort puts them
  var LINE = [['Lunch', '0.46'], ['Card', '0.45'], ['Bank', '0.43'], ['Late fee', '0.41'], ['Cutoff', '0.29'], ['AutoPay', '0.26']];
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, page: page, LINE: LINE, PALE: PALE, WHITE: WHITE, SKY: t.BLOCK.sky, MINT: t.BLOCK.mint };
  // ---- the opening, drawn with KIT.ink. C(i) = the middle of step i, T(i) = its upper side
  var I = k.ink, Q = { x: 894, y: 470, rx: -11, ry: -13 }, INK = '#16233F', DEEP = 112, W = 94, FOOT = 126, C = function (i) { return -240 + i * 96; }, T = function (i) { return -66 + i * 31; }, PW = 78, PH = 98, PZ = -34;
  var SET = [4, 1, 5, 3, 2, 0];      // SET[i]: the step of page i before the sort
  var step = function (i, c) { return I.box(Q, W, FOOT - T(i), { c: c, d: DEEP, r: 7, at: [C(i), (FOOT + T(i)) / 2, 0] }); };
  var top = function (i) { return I.at(Q, C(i), T(i) - PH / 2, PZ); };
  // one face of a help page, drawn on its last step: three lines of text
  var leaf = function (i, c, dark, id) {
    var y = T(i) - PH / 2, line = function (dy, w) { var a = I.at(Q, C(i) - 26, y + dy, PZ), b = I.at(Q, C(i) - 26 + w, y + dy, PZ); return '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + '" stroke="' + (dark ? '#fff' : '#8FA3C4') + '" stroke-opacity="' + (dark ? .75 : 1) + '" stroke-width="4" stroke-linecap="round"/>'; };
    return '<div class="a"' + (id ? ' id="' + id + '"' : '') + ' style="inset:0">' + I.svg(I.box(Q, PW, PH, { c: c, d: 16, r: 11, z: PZ, at: [C(i), y, 0] }) + line(-30, 52) + line(-17, 40) + line(-4, 48)) + '</div>';
  };
  S[1] = function () {
    var s = t.light(), h = '', i, no = { o: 0 }, here = {};
    s += I.room('o5p', 'customer-street', 'left', { on: 0, off: 6 }) + t.tag(436, 594, 'Customer', '', { on: 1, off: 6, wait: '@customer' });
    h += I.svg('<ellipse cx="908" cy="601" rx="300" ry="11" fill="#5B7299" fill-opacity=".12"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return step(i, 'mist'); }).join('')) + '<div class="a" id="o5k" style="inset:0">' + I.svg([0, 1, 2].map(function (i) { return step(i, 'steel'); }).join('') + step(3, 'mist') + step(4, 'mist') + step(5, 'mist')) + I.word(Q, 'The first 3', FOOT + 33, 0, 27, INK, C(1)) + '</div>';
    h += LINE.map(function (q, i) { return I.piece('o5b' + i, top(i), leaf(i, 'white') + (i === 5 ? leaf(5, 'blue', 1, 'o5u') + leaf(5, 'clay', 1, 'o5c') : '') + '<div class="a" id="o5m' + i + '" style="inset:0">' + I.word(Q, q[1], T(i) - PH / 2 + 27, PZ, 27, i === 5 ? '#fff' : INK, C(i)) + '</div>' + (i === 0 || i === 5 ? '<div class="a" id="o5n' + i + '" style="inset:0">' + I.word(Q, i ? 'AutoPay' : 'Lunch', T(i) - PH - 22, PZ, 27, INK, C(i)) + '</div>' : '')); }).join('');
    s += t.part('<div class="a" id="o5w" style="inset:0;transform-origin:894px 470px">' + h + '</div>', { on: 0 });
    s += t.says(446, 20, ['When does automatic', 'payment happen?'], { on: 1, off: 6, wait: '@when' }, { size: 29, tail: 34 }) + t.sheet(478, 140, 292, 104, 'Help bot', { on: 5, off: 6, wait: '@bot' }) + t.words(510, 192, 35, ['I do not know.'], { on: 5, off: 6, wait: '@says' });
    s += t.stamp(1070, 598, 'Last', { on: 4, off: 6, wait: '@last' }, 4);
    s += t.name(84, 86, ['Similarity', 'search'], ['It sorts texts by how close', 'their meaning is to the question'], { on: 6, wait: '@similarity' }, '@sorts', 104) + t.promise(92, 462, [['How to read the numbers', '@read'], ['How many pages to keep', '@many'], ['Which ones are too weak', '@weak']], 7);
    // the way of page i from step a, as a shift on the page
    var from = function (i, a, m) { var p = I.at(Q, C(a), T(a) - PH / 2, PZ), q = top(i); return Object.assign({ x: p[0] - q[0], y: p[1] - q[1] }, m); }, END = { y: -36 };
    // o.line: the pages stand in the wrong line; o.num: they have numbers; o.right: the right page is known (blue); o.lost: it is lost (clay)
    function rest(o) { t.move('o5w', false, [[0, o.end ? END : here]]); LINE.forEach(function (_, i) { t.move('o5b' + i, false, [[0, o.line ? here : from(i, SET[i])]]); I.fade('o5m' + i, 0, 0, 0, 0, o.num ? 1 : 0); }); I.fade('o5k', 0, 0, 0, 0, o.keep ? 1 : 0); I.fade('o5u', 0, 0, 0, 0, o.right ? 1 : 0); I.fade('o5n5', 0, 0, 0, 0, o.right ? 1 : 0); I.fade('o5n0', 0, 0, 0, 0, o.lunch ? 1 : 0); I.fade('o5c', 0, 0, 0, 0, o.lost ? 1 : 0); I.fade('o5pq', 0, 0, 0, 0, o.sad ? 1 : 0); }
    function nod(id, a, up) { a = Math.max(0, a); t.move(id, true, [[0, here], [a, here, t.IO], [a + 240, { y: -(up || 14) }, t.IO], [a + 640, here]]); }
    var A = { right: 1 }, B = { right: 1, num: 1, line: 1, keep: 1 }, D = Object.assign({ lunch: 1 }, B), E = Object.assign({ sad: 1, lost: 1 }, D);
    return { s: s, bare: 1, go: {
      0: function () { rest({}); },
      1: function (mv) { rest({}); if (!mv) return; t.sway('o5p', 42000, [[0, {}, 'ease-in-out'], [.5, { s: 1.035 }, 'ease-in-out'], [1, { s: 1.012 }]]); },
      2: function (mv) { rest(A); if (!mv) return; var a = L(2, '@searches', 0), b = L(2, '@one', 0); LINE.forEach(function (_, i) { if (i === 5) return; var p = from(i, SET[i]); t.move('o5b' + i, true, [[0, p], [a + SET[i] * 130, p, t.IO], [a + SET[i] * 130 + 200, Object.assign({}, p, { y: p.y - 12 }), t.IO], [a + SET[i] * 130 + 460, p]]); }); var z = from(5, SET[5]); t.move('o5b5', true, [[0, z], [b, z, t.IO], [b + 240, Object.assign({}, z, { y: z.y - 16 }), t.IO], [b + 640, z]]); I.fade('o5u', 1, b, 300, 0, 1); I.fade('o5n5', 1, b + 160, 300, 0, 1); },
      3: function (mv) { rest(B); if (!mv) return; var a = L(3, '@gives', 100), b = L(3, '@puts', 100); LINE.forEach(function (_, i) { I.fade('o5m' + i, 1, a + SET[i] * 50, 260, 0, 1); var p = from(i, SET[i]), g = b + [1200, 960, 720, 480, 240, 0][i], h = Math.min(p.y, 0) - 86, m = 620; t.move('o5b' + i, true, [[0, p], [g, p, 'ease-out'], [g + m * .5, { x: p.x / 2, y: h }, 'ease-in'], [g + m, here, t.OUT], [g + m + 90, { y: -5 }, t.IN], [g + m + 180, here]]); }); I.fade('o5k', 1, L(3, '@first', 0), 320, 0, 1); },
      4: function (mv) { rest(D); if (!mv) return; var a = L(4, '@lunch', 0), b = L(4, '@right', 0); nod('o5b0', a, 20); I.fade('o5n0', 1, a + 100, 280, 0, 1); nod('o5b5', b, 20); },
      5: function (mv) { rest(E); if (!mv) return; var a = L(5, '@never', 0); nod('o5b5', a, 12); I.fade('o5c', 1, a, 320, 0, 1); I.fade('o5pq', 1, L(5, '@know', 0), 380, 0, 1); },
      6: function (mv) { rest(Object.assign({ end: 1 }, E)); if (mv) t.move('o5w', true, [[0, here], [330, here, t.IO], [1300, END]]); },
      7: function () { rest(Object.assign({ end: 1 }, E)); }
    } };
  };
})();

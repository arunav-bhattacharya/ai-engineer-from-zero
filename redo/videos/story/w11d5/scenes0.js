/* Step 1, the opening in three parts: a customer on a garden bench, the phone with his message, and behind the scene the practice messages of a small model as flash cards on a ring: on each card a message and its label. The new message, a loose card, says the same in other words. It is like none of the cards, and it gets a wrong label.
   At the title the model is tested with new words. k.d3 has the solid pieces for the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;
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
  k.d3 = { swap: swap, blk: blk, txt: txt, disc: disc, grp: grp, play: play, P: P, PALE: PALE, WHITE: WHITE };
  var OLD = [['Turn off autopay', 'autopay'], ['What is this fee?', 'late fee'], ['My card is new', 'card'], ['Stop my payment', 'cancel']], STEP = 58, H = 58;
  var panel = function (B, T) {
    // cards of growing length hang on one ring, so each shows its lower strip. i = 0 is in front
    var d = T.d, x = B.x, w = B.w, y = B.y + 158, lw = 112, ey = B.y + 408, ny = B.y + 480, rx = x + w - 42, hole = function (cx, cy) { return d.disc(cx, cy, 8, '#fff', 1.4); };
    var err = function (id, a, b, col, bw) { return T.g(id, T.row(x + 4, ey, 54, a, 24, { b: 1 }) + T.svg(d.box(x + w - bw, ey + 3, bw, 48, 6, col ? d.c.green : '#fff', 1.5)) + T.row(x + w - bw, ey + 3, 48, b, 32, { w: bw, al: 'center', b: 2, c: col })); };
    var lab = function (id, c, s, col) { return T.bar(id, x + w - lw - 20, ny + 52, lw, 66, s, { fill: c, mid: 1, z: 24, b: 2, c: col, r: 6 }); };
    var card = function (i) { var v = y + i * STEP; return T.svg(d.box(x, B.y + 106, w, v + H - B.y - 106, 10, '#fff', 1.5)) + T.g('m' + i, T.svg('<path d="M' + (x + 1) + ' ' + (v + 1) + 'h' + (w - 2) + 'v' + (H - 11) + 'a9 9 0 0 1-9 9H' + (x + 10) + 'a9 9 0 0 1-9-9Z" fill="' + d.c.green + '"/>') + T.row(x + 20, v, H, OLD[i][0], 24)) + T.bar('l' + i, x + w - lw - 14, v + 8, lw, H - 16, OLD[i][1], { fill: '#C6D9F6', mid: 1, z: 22.5, b: 1, r: 6 }); };
    var loose = function (fill) { return T.svg(d.box(x, ny, w, 152, 10, fill, 1.5) + hole(rx, ny + 20)); };
    return T.top('h1', '', 'The practice messages') + T.top('h2', '', 'The same wish, new words') + T.top('h3', '', 'Learned by heart') + T.top('h4', '', 'Tested with new words', '#23614A')
      + T.svg(d.disc(rx, B.y + 100, 24, 'none', 6.4) + d.disc(rx, B.y + 100, 24, 'none', 3.6, d.c.mid)) + [3, 2, 1, 0].map(card).join('') + T.svg(hole(rx, B.y + 124) + d.line('M' + rx + ' ' + (B.y + 124) + 'a24 24 0 0 0 24-24', T.INK, 6.4) + d.line('M' + rx + ' ' + (B.y + 124) + 'a24 24 0 0 0 24-24', d.c.mid, 3.6))
      + err('e0', 'Training error', '?', 0, 72) + err('e1', 'Training error', '0', '#23614A', 72) + err('e2', 'Error with new words', 'low', '#23614A', 92)
      + T.g('ns', T.svg(T.dash(x + 1, ny + 1, w - 2, 150, 10)) + T.row(x, ny, 152, 'A new message', 23, { w: w, al: 'center', c: T.MUT }))
      + T.g('nw', loose('#DCE5F2') + T.g('nc', loose(d.c.clay)) + T.g('ng', loose(d.c.green)) + T.t(x + 22, ny + 29, 'Do not pay my<br>internet bill<br>on its own', 24.5, { b: 1, lh: 1.3 }) + lab('b1', '#B24A31', 'cancel', '#FFFFFF') + lab('b2', '#FFFFFF', 'autopay', '#23614A'), x + w / 2, ny + 76);
  };
  sc = k.scr({ id: 'o1', open: 1, pair: 'cu2-garden', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Your app', sad: [5, '@wrong'], three: [0], off: [7, '@fine'], cue: { want: ['Turn autopay off', [3, '@not']], got: ['To the payment team', [4, '@wrong']] }, panel: panel,
    chat: [{ from: 'Your app', it: ['How can I help?'], on: [1, '@customers'] }, { me: ['Do not pay my', 'internet bill', 'on its own.'], on: [3, '@not'] }, { from: 'Your app', it: ['The payment team', 'has your message.'], think: [4, '@model'], on: [4, '@wrong'] }, { bad: 'Paid again', on: [5, '@again'] }] });
  OLD.forEach(function (_, i) { sc.play('m' + i, { o: 0 }, [[2, '@messages', { o: 1 }, 380, 100 - i * 280]]); });
  sc.play('e0', {}, [[2, '@zero', { o: 0 }, 160]]); sc.play('e1', { o: 0 }, [[2, '@zero', { o: 1 }, 260, -120], [8, '@train', { o: 0 }, 160]]); sc.play('e2', { o: 0 }, [[8, '@train', { o: 1 }, 260, -160]]);
  // the new message looks for its place: it goes up to the practice messages, finds none, and comes back
  sc.play('ns', {}, [[3, '@customer', { o: 0 }, 160]]); sc.play('nw', { in: 1 }, [[3, '@customer', {}, 320, -140], [4, '@practice', { y: -92 }, 620], [4, '@words', { y: 0 }, 560]]);
  sc.play('nc', { o: 0 }, [[4, '@picks', { o: 1 }, 260], [8, '@train', { o: 0 }, 200]]); sc.play('ng', { o: 0 }, [[8, '@train', { o: 1 }, 260]]);
  sc.play('b1', { o: 0, s: .8 }, [[4, '@wrong', { o: 1, s: 1 }, 260], [6, '@heart', { s: 1.06 }, 200], [6, '@heart', { s: 1 }, 260, -300], [8, '@train', { o: 0 }, 160]]); sc.play('b2', { o: 0 }, [[8, '@train', { o: 1 }, 260, -160]]);
  sc.play('h1', {}, [[3, '@customer', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[3, '@customer', { o: 1 }, 260, -160], [6, '@learned', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@learned', { o: 1 }, 260, -160], [8, '@train', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[8, '@train', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['Fine-tuning'], ['Train a ready model again,', 'with your own examples'], { on: 7, wait: '@fine+300' }, '@train', 92) + t.promise(92, 400, [['Train on a laptop', '@train'], ['When to stop', '@when'], ['How to test it', '@how#2']], 8) };
  };
})();

/* Step 1, the opening in three parts: a customer at a bus stop, the phone with the chat, and behind the scene the source of the bot. A rope goes from it into the help pages. It comes up, and nothing is on it: the source was made up.
   With a real citation the rope goes down again, takes the real page and brings it up. */
(function () {
  var k = KIT, S = k.S, t = k.studio, sc;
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
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 124, cx = x + w / 2, rope = 'M' + cx + ' ' + (y - 140) + 'V' + (y + 372);
    return T.top('h1', '', 'The source of the bot') + T.top('h2', '', 'It leads to nothing', T.CLAY) + T.top('h3', '', 'It leads to a page')
      + T.svg(T.box(x, y + 380, w, 90, 13, '#FFFFFF', 1.3) + T.box(x, y + 392, w, 90, 13, '#FFFFFF', 1.3))
      + T.g('pg', T.bar('p0', x, y + 400, w, 96, '', { fill: '#F3F6FB' }) + T.bar('p1', x, y + 400, w, 96, '', { fill: '#CFE8DF' }) + T.t(x + 20, y + 415, 'One late fee back<br>every 12 months', 25, { b: 1, lh: 1.32 }))
      + '<div class="a" style="inset:0;clip-path:inset(' + (y + 90) + 'px 0 0 0)">' + T.g('rope', T.svg('<path d="' + rope + '" stroke="' + T.INK + '" stroke-width="8" stroke-linecap="round"/><path d="' + rope + '" stroke="#A9BFE0" stroke-width="5" stroke-linecap="round" stroke-dasharray="9 7"/><circle cx="' + cx + '" cy="' + (y + 382) + '" r="10" fill="#fff" stroke="' + T.INK + '" stroke-width="4"/>')
        + T.g('no', T.svg('<path d="M' + (x + 14) + ' ' + (y + 393) + 'h' + (w - 28) + 'a13 13 0 0 1 13 13v68a13 13 0 0 1-13 13h-' + (w - 28) + 'a13 13 0 0 1-13-13v-68a13 13 0 0 1 13-13z" fill="#FBEFEA" stroke="#B24A31" stroke-width="2.2" stroke-dasharray="8 7"/>') + T.row(x + 20, y + 393, 94, 'No page', 27, { c: T.CLAY, b: 1 }))) + '</div>'
      + T.svg(T.box(x, y + 406, w, 90, 13, '#DCE5F2', 1.4)) + T.t(x + 20, y + 435, 'Your help pages', 26, { b: 1 })
      + T.bar('s0', x, y, w, 92, '', { fill: '#C6D9F6' }) + T.bar('s1', x, y, w, 92, '', { fill: '#F6D5CB' }) + T.bar('s2', x, y, w, 92, '', { fill: '#CFE8DF' }) + T.t(x + 20, y + 12, 'Source', 21, { c: T.MUT }) + T.g('n0', T.t(x + 20, y + 42, 'Refunds and Credits', 28, { b: 1 })) + T.g('n1', T.t(x + 20, y + 42, 'Late fees', 28, { b: 1 }));
  };
  sc = k.scr({ id: 'a1', pair: 'cu4-bus', clean: 1, tag: 'Customer', app: 'Help bot', sad: [3, '@no'], three: [3, '@with'], off: [6, '@citation'], panel: panel,
    chat: [{ me: ['Can I get my', 'late fee back?'], on: [1, '@can'] }, { from: 'Help bot', it: ['No. Source:', 'Refunds and', 'Credits.'], think: [2, '@bot'], on: [2, '@names'] }, { bad: 'No such page', on: [3, '@no'] }] });
  sc.play('h1', {}, [[4, '@made', { o: 0 }, 200, -600]]); sc.play('h2', { o: 0 }, [[4, '@made', { o: 1 }, 300, -800], [6, '@citation', { o: 0 }, 200, -700]]); sc.play('h3', { o: 0 }, [[6, '@citation', { o: 1 }, 300, -900]]);
  var UP = -186, LOW = -78, PEEK = -88;
  sc.play('rope', {}, [[4, '@model', { y: UP }, 900], [6, '@pointer', { y: LOW }, 700, 200], [6, '@real', { y: UP }, 900]]); sc.play('no', { o: 0 }, [[4, '@model', { o: 1 }, 60, 60], [5, '@customer', { o: 0 }, 250, 500]]);
  sc.fade('s1', 0, [[4, '@made', 1, 320, -600], [6, '@citation', 0, 320, -700]]); sc.fade('s2', 0, [[6, '@citation', 1, 320, -700]]); sc.play('n0', {}, [[6, '@citation', { o: 0 }, 180, -600]]); sc.play('n1', { o: 0 }, [[6, '@citation', { o: 1 }, 240, -800]]);
  sc.play('pg', { o: 0 }, [[5, '@customer', { o: 1 }, 40, 200], [5, '@customer', { y: PEEK }, 700, 150], [6, '@real', { y: PEEK + UP - LOW }, 900]]); sc.fade('p1', 0, [[6, '@real', 1]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Citation'], ['A pointer from a sentence', 'to the real text behind it'], { on: 6, wait: '@citation+300' }, '@pointer', 104) + t.promise(92, 400, [['How to get citations', '@get'], ['How code checks them', '@code'], ['What they cannot prove', '@prove']], 7) };
  };
})();

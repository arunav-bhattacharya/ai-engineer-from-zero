/* Step 1, the opening in three parts: a customer on the street, the phone with the chat, and behind the scene six help pages with their numbers. The longest number comes first, so the lunch page is at the top and the right page goes to the last place.
   Only the first three go to the AI model. At the end the order turns around: the right page is first. k.d3 keeps the blocks of the steps 6 to 17. */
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
  // ---- the opening. ROWS: the pages as they lie in the store; WRONG and GOOD: their places after the sort
  var H = 61, sc, ROWS = [['AutoPay', '0.26'], ['Card', '0.45'], ['Cutoff', '0.29'], ['Late fee', '0.41'], ['Lunch', '0.46'], ['Bank', '0.43']], WRONG = [5, 1, 4, 3, 0, 2], GOOD = [0, 4, 1, 2, 5, 3];
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 128, z = y + 3 * H + 50;
    return T.top('h1', '6', 'help pages') + T.top('h2', '', 'High numbers first') + T.top('h3', '', 'Low numbers first')
      + T.g('cut', T.svg(T.box(x, y + 3 * H + 5, w, 36, 10, T.BLUE, 0)) + T.row(x + 18, y + 3 * H + 5, 36, 'Only these 3 go to the AI model', 21, { c: '#fff', b: 1 }))
      + [1, 2, 3, 4, 5, 0].map(function (i) { var q = ROWS[i], v = y + i * H + (i > 2 ? 50 : 0); return T.g('p' + i, T.bar('a' + i, x, v, w, H - 9, '', { fill: '#F3F6FB' }) + (i ? '' : T.bar('ok', x, v, w, H - 9, '', { fill: '#CFE8DF' })) + (i === 0 || i === 4 ? T.bar('no' + i, x, v, w, H - 9, '', { fill: '#F6D5CB' }) : '')
        + T.row(x + 18, v, H - 9, q[0], 23, { b: i ? 0 : 1 }) + '<div class="a" id="' + T.id('n' + i) + '" style="inset:0">' + T.svg(T.box(x + 138, v + 17, 400 * (q[1] - .02), 18, 5, '#8FB0E3', 0)) + T.row(x + w - 78, v, H - 9, q[1], 22.5, { b: 1, w: 60, al: 'right' }) + '</div>'); }).join('')
      + T.bar('qu', x, B.y + 562, w, 50, 'Question: automatic payment', { fill: '#C6D9F6', z: 22.5 }) + T.bar('an', x, B.y + 562, w, 50, 'The bot: I do not know.', { fill: '#F6D5CB', z: 22.5 }) + T.bar('go', x, B.y + 562, w, 50, 'The bot has the answer', { fill: '#CFE8DF', z: 22.5 });
  };
  sc = k.scr({ id: 'e1', pair: 'customer-street', clean: 1, big: { x: 0 }, tag: 'Customer', app: 'Help bot', sad: [5, '@know'], three: [2, '@searches'], off: [6, '@similarity'], panel: panel,
    chat: [{ me: ['When does', 'automatic', 'payment happen?'], on: [1, '@automatic'] }, { from: 'Help bot', it: ['I do not know.'], think: [1, '@happen'], on: [5, '@i'] }] });
  // the shift from the place i to the place p: below the line there are 50 units more
  var way = function (i, p) { return (p - i) * H + (p > 2 ? 50 : 0) - (i > 2 ? 50 : 0); };
  ROWS.forEach(function (q, i) {
    var gap = WRONG[i] > 2 ? 50 : 0;      // the rows stand close together until the line comes between them
    sc.play('p' + i, { y: i > 2 ? -50 : 0 }, [[3, '@puts', { y: way(i, WRONG[i]) - gap }, 760, -120 - i * 60]].concat(gap ? [[3, '@keeps', { y: way(i, WRONG[i]) }, 360, 160]] : []).concat([[6, '@close', { y: way(i, GOOD[i]) }, 900, -i * 60]]));
    sc.fade('n' + i, 0, [[3, '@gives', 1, 260, -i * 110]]);
  });
  sc.fade('ok', 0, [[2, '@answer', 1]]); sc.fade('no0', 0, [[4, '@right', 1], [6, '@close', 0, 300, -300]]); sc.fade('no4', 0, [[4, '@lunch', 1], [6, '@close', 0, 300, -300]]);
  sc.play('cut', { o: 0 }, [[3, '@keeps', { o: 1 }]]); sc.play('qu', {}, [[5, '@says', { o: 0 }, 180, 100]]); sc.play('an', { in: 1 }, [[5, '@says', {}], [6, '@close', { o: 0 }, 200]]); sc.play('go', { in: 1 }, [[6, '@meaning', {}, 320, -500]]);
  sc.play('h1', {}, [[3, '@puts', { o: 0 }, 180]]); sc.play('h2', { o: 0 }, [[3, '@puts', { o: 1 }, 260, -200], [6, '@close', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[6, '@close', { o: 1 }, 260, -200]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Similarity', 'search'], ['It sorts texts by how close', 'their meaning is to the question'], { on: 6, wait: '@similarity+650' }, '@sorts', 104) + t.promise(92, 462, [['How to read the numbers', '@read'], ['How many pages to keep', '@many'], ['Which ones are too weak', '@weak']], 7) };
  };
})();

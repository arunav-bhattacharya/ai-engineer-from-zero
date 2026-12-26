/* Step 1, the opening in three parts: Alice at the market, the phone with the promise and one week later a new chat that does not know it, and behind the scene the old chat, the memory and the new chat, one below the other. Nothing goes from the old chat to the new one.
   At the title the note goes into the memory, and from there into the new chat. The helpers of k.d3 are for the later steps. */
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
  // a message in the phone: own chat, because the old chat goes away before the new one starts. me = 1: of the person
  var bub = function (b, T, id, y, ls, me) { return '<div class="a" id="' + T.id(id) + '" style="inset:0"><div class="a" style="' + (me ? 'right:' + (1280 - b.x - b.w) : 'left:' + b.x) + 'px;top:' + y + 'px;padding:13px 17px 14px;border-radius:22px;border-bottom-' + (me ? 'right' : 'left') + '-radius:7px;background:' + (me ? T.BLUE : '#E8EDF5') + ';color:' + (me ? '#fff' : '#17233F') + ';font-size:calc(var(--hk)*22px);line-height:1.26;white-space:nowrap;font-weight:var(--h0)"><span class="t">' + ls.join('<br>') + '</span></div></div>'; };
  var dots = function (b, T, id, y) { return T.g(id, T.svg(T.box(b.x, y, 86, 50, 22, '#E8EDF5', 0) + [0, 1, 2].map(function (j) { return '<circle cx="' + (b.x + 25 + j * 18) + '" cy="' + (y + 25) + '" r="5.500" fill="#8FA3C8"/>'; }).join(''))); };
  var mark = function (b, T, id, y, s, bad) { return T.g(id, T.svg((bad ? T.cross : T.tick)(b.x + 14, y + 14, 13)) + T.row(b.x + 38, y, 28, s, 22.5, { c: bad ? T.CLAY : '#2F7D55', b: 2 })); };
  var body = function (b, T) {
    var y = b.y + 4;
    return bub(b, T, 'u1', y, ['Never take money', 'before the 1st.'], 1) + T.g('f1', T.t(b.x + 2, y + 116, 'Assistant', 19, { c: T.MUT })) + dots(b, T, 'w1', y + 144) + bub(b, T, 'r1', y + 144, ['I will remember', 'that.'])
      + T.g('nc', T.row(b.x, y - 4, 28, 'New chat', 20, { c: T.MUT, b: 1, w: b.w, al: 'center' })) + bub(b, T, 'u2', y + 38, ['Please pay my', 'electric bill.'], 1) + T.g('f2', T.t(b.x + 2, y + 154, 'Assistant', 19, { c: T.MUT })) + dots(b, T, 'w2', y + 182) + bub(b, T, 'r2', y + 182, ['Paid today.']) + mark(b, T, 'x2', y + 256, 'Payment bounced', 1) + mark(b, T, 'x3', y + 296, 'Fee: $25', 1);
  };
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, dash = function (y, c) { return T.svg(T.box(x, y, w, 54, 11, '#FFFFFF', 1.4, c || '#8FA3C8').replace('stroke-linejoin', 'stroke-dasharray="7 6" stroke-linejoin')); }, lab = function (y, s) { return T.t(x + 2, y, s, 21, { c: T.MUT }); };
    return T.top('h1', '', 'The model kept nothing') + T.top('h2', '', 'Saved, and sent again')
      + lab(162, 'Chat of last week') + dash(190) + dash(252) + T.bar('a', x, 190, w, 54, 'Not before the 1st', { fill: '#DCE7F8', z: 24 }) + T.bar('a2', x, 252, w, 54, 'I will remember that.', { fill: '#F3F6FB', z: 23 })
      + T.svg(T.box(x, 324, w, 118, 14, '#F3F6FB', 1.3)) + T.g('mb', T.svg(T.box(x, 324, w, 118, 14, T.BLUE, 1.3))) + T.g('m1', T.row(x + 18, 324, 50, 'Memory', 23, { b: 1 })) + T.g('m2', T.row(x + 18, 324, 50, 'Memory', 23, { b: 1, c: '#fff' })) + T.g('no', T.row(x + 18, 374, 54, 'No notes', 23, { c: T.CLAY, b: 1 }))
      + lab(458, 'New chat') + dash(486) + T.g('gone', dash(486, T.CLAY) + T.row(x + 18, 486, 54, 'The promise is gone', 23, { c: T.CLAY, b: 1 }))
      + T.bar('q', x, 548, w, 48, 'Please pay my electric bill.', { fill: '#F3F6FB', z: 23 }) + T.bar('bad', x, 604, w, 48, '', { fill: '#F6D5CB' }) + T.bar('good', x, 604, w, 48, '', { fill: '#CFE8DF' }) + T.g('p1', T.row(x + 18, 604, 48, 'Paid today: $25 fee', 23, { b: 1, c: T.CLAY })) + T.g('p2', T.row(x + 18, 604, 48, 'I pay it on the 1st.', 23, { b: 1 }))
      + T.bar('m', x + 10, 378, w - 20, 54, 'Not before the 1st', { fill: '#DCE7F8', z: 24 }) + T.bar('s', x, 486, w, 54, 'Not before the 1st', { fill: '#CFE8DF', z: 24 });
  };
  sc = k.scr({ id: 'm6', pair: 'alice-phone', clean: 1, big: { x: 0 }, tag: 'Alice, customer', app: 'Bill app', sad: [4, '@bounces'], three: [5, '@the'], off: [6, '@missing'], ray: [1, '@never'], body: body, panel: panel });
  var NEW = [3, '@opens', { x: -24, o: 0 }, 300], IN = function (id, a, w, more) { sc.play(id, { in: 1 }, [[a, w, {}, 300]].concat(more || [])); };
  IN('u1', 1, '@never', [NEW]); IN('f1', 2, '@assistant', [NEW]); IN('w1', 2, '@assistant', [[2, '@will', { o: 0 }, 60, 90]]); IN('r1', 2, '@will', [NEW]); IN('nc', 3, '@new'); IN('u2', 3, '@please'); IN('f2', 4, '@the'); IN('w2', 4, '@the', [[4, '@today', { o: 0 }, 60, 90]]); IN('r2', 4, '@today'); IN('x2', 4, '@bounces'); IN('x3', 4, '@fee');
  sc.play('h1', {}, [[6, '@saves', { o: 0 }, 200]]); sc.play('h2', { o: 0 }, [[6, '@saves', { o: 1 }, 300, -200]]);
  // the old chat goes away; at the title its first message comes back, a copy goes into the memory and from there into the new chat
  sc.play('a', {}, [[5, '@chat', { o: 0 }, 420], [6, '@memory', { o: 1 }, 320]]); sc.play('a2', {}, [[5, '@chat', { o: 0 }, 420, -240], [6, '@memory', { o: 1 }, 320, -160]]);
  sc.play('gone', { o: 0 }, [[5, '@promise', { o: 1 }], [6, '@sends', { o: 0 }, 200]]);
  sc.fade('mb', 0, [[6, '@memory', 1, 400]]); sc.play('m1', {}, [[6, '@memory', { o: 0 }, 160]]); sc.play('m2', { o: 0 }, [[6, '@memory', { o: 1 }, 260, -160]]); sc.play('no', {}, [[6, '@memory', { o: 0 }, 200]]);
  sc.play('m', { y: -188, o: 0 }, [[6, '@saves', { o: 1 }, 40, 350], [6, '@saves', { y: 0 }, 640, 300]]); sc.play('s', { y: -108, o: 0 }, [[6, '@sends', { o: 1 }, 40], [6, '@sends', { y: 0 }, 640, -60]]);
  sc.fade('good', 0, [[6, '@again', 1]]); sc.play('p1', {}, [[6, '@again', { o: 0 }, 160]]); sc.play('p2', { o: 0 }, [[6, '@again', { o: 1 }, 260, -160]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Memory'], ['Notes that your app saves', 'and sends to the model again'], { on: 6, wait: '@memory' }, '@notes', 104) + t.promise(92, 400, [['What to save', '@save'], ['What to keep out', '@keep'], ['How to stop a false note', '@false']], 7) };
  };
})();

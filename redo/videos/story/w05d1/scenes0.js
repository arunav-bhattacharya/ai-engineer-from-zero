/* Step 1, the opening in three parts: a customer at a bus stop, the phone with the chat, and behind the scene a shelf: above one place for each of three days, below the closed book of the AI model and the gap where your own folder is missing.
   The app says "the next business day", so the customer plans the money for Friday. Your rule is the day before: the payment goes to Wednesday, the account is empty, and the payment fails.
   The rule stands on the help page that the model never read. When the code finds this page, the folder stands beside the book, and the money goes to Wednesday too. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink, sc;
  k.SIGN.bill = '<path d="M-7,-9 H7 V9 L3.500,6.500 L0,9 L-3.500,6.500 L-7,9 Z" fill="#DCE5F4" stroke="#2C4273" stroke-width="1.6" stroke-linejoin="round"/><path d="M-3.500,-4 H3.500 M-3.500,0 H3.500" stroke="#2C4273" stroke-width="1.6" stroke-linecap="round"/>';      // the sign of a bill, for step 2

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
  var DAYS = [['Wed', '3'], ['Thu', '4'], ['Fri', '5']], ST = 141, UP = 62;
  // the panel is a shelf, seen from the front: above a place for each day, below the closed book of the model and the gap where your own folder is missing
  var panel = function (B, T) {
    var d = T.d, x = B.x + 6, w = B.w - 12, y = B.y + 104, ix = x + 14, iw = w - 28, cw = ST - 10, ty = y + 14, th = 252, ly = ty + th + 12, lh = 208, W = 120, H = 56, fl = ty + th - H, X = function (i) { return ix + i * ST; }, tx = function (i) { return X(i) + (cw - W) / 2; }, bh = 176, by = ly + lh - bh, fx = ix + 158, fw = iw - 166, fh = 140, fy = ly + lh - fh;
    var three = function (id, u, v, a) { return T.bar(id + 'b', u, v, W, H, '', { fill: a, r: 5 }) + T.bar(id + 'c', u, v, W, H, '', { fill: d.c.clay, r: 5 }) + T.bar(id + 'g', u, v, W, H, '', { fill: d.c.green, r: 5 }); };
    var folder = function (fill) { return T.svg(d.shape('M' + fx + ' ' + (fy + fh) + 'V' + (fy - 30) + 'a6 6 0 0 1 6-6h164l14 14v22H' + (fx + fw) + 'V' + (fy + fh) + 'Z', fill) + d.line('M' + fx + ' ' + fy + 'H' + (fx + 184), 0, 1.2)); };
    var end = function (s, c) { return T.t(fx + 16, fy + 96, s, 22, { b: 2, c: c }); };
    return T.top('h1', '', 'The payment day') + T.top('h2', '', 'Your rule: the day before') + T.top('h3', '', 'The payment fails', T.CLAY) + T.top('h4', '', 'The payment works')
      + T.svg(d.box(x + 14, y + 508, 40, 18, 2, d.c.mid) + d.box(x + w - 54, y + 508, 40, 18, 2, d.c.mid) + d.box(x, y, w, 508, 3, d.c.mid, 1.8) + d.box(x - 6, y - 10, w + 12, 13, 2, d.c.mid, 1.8)
        + DAYS.map(function (q, i) { return d.box(X(i), ty, cw, th, 0, i === 1 ? d.c.blue : '#fff', 1.3); }).join('') + d.box(ix, ly, iw, lh, 0, '#fff', 1.3))
      + DAYS.map(function (q, i) { return T.t(X(i) + 14, ty + 10, q[0], 22, { c: T.MUT }) + T.t(X(i) + 14, ty + 34, q[1], 46, { b: 1 }); }).join('') + T.t(X(1) + 14, ty + 92, 'Holiday', 24, { b: 1 })
      // the closed book, with its back, two bands and a clasp
      + T.svg(d.box(ix + 12, by, 124, bh, 4, d.c.deep, 1.6) + d.line('M' + (ix + 28) + ' ' + by + 'v' + bh, '#fff', 1.4) + d.line('M' + (ix + 12) + ' ' + (by + 20) + 'h16M' + (ix + 12) + ' ' + (by + bh - 20) + 'h16', '#fff', 1.4) + d.box(ix + 122, by + bh / 2 + 18, 20, 26, 3, d.c.mid, 1.3) + d.disc(ix + 132, by + bh / 2 + 31, 3, d.c.ink, 0)) + T.t(ix + 38, by + 26, 'AI<br>model', 25, { b: 2, c: '#fff', lh: 1.15 })
      + T.g('hole', T.svg(T.dash(fx + 1, fy - 35, fw - 2, fh + 34, 4)))
      + T.g('fo', T.g('txt', folder('#fff') + T.g('f1', folder(d.c.clay)) + T.g('f2', folder(d.c.green)) + T.row(fx + 14, fy - 34, 32, 'Your help page', 21, { b: 1 }) + T.t(fx + 16, fy + 16, 'Holiday:<br>the day before', 25, { b: 1, lh: 1.3 })) + T.g('nr', end('Never read', T.CLAY)) + T.g('qu', end('With the question', '#2F7D55')))
      + T.g('emp', T.svg(T.dash(tx(0), fl - UP, W, H, 5, T.CLAY)) + T.row(tx(0), fl - UP, H, 'Empty', 23, { w: W, al: 'center', c: T.CLAY, b: 1 }), tx(0) + W / 2, fl - UP + H / 2)
      + T.g('mon', three('m', tx(2), fl, '#C6D9F6') + T.svg(d.disc(tx(2) + 22, fl + H / 2, 13, T.BLUE, 0)) + T.row(tx(2) + 7, fl, H, '$', 20.5, { w: 30, al: 'center', c: '#fff', b: 2 }) + T.row(tx(2) + 41, fl, H, 'Money', 21.5, { b: 1 }), tx(2) + W / 2, fl + H / 2)
      + T.g('pay', three('p', tx(1), fl, '#FFFFFF') + T.row(tx(1), fl, H, 'Payment', 22, { w: W, al: 'center', b: 1 }) + T.g('bad', T.svg(T.cross(tx(1) + W - 3, fl + 1, 13)), tx(1) + W - 3, fl + 1), tx(1) + W / 2, fl + H / 2);
  };
  sc = k.scr({ id: 'a1', open: 1, pair: 'cu4-bus', clean: 1, tag: 'Customer', app: 'Support app', sad: [5, '@but'], three: [3, '@customer'], off: [7, '@rag'], cue: { want: ['The day before', [4, '@before']], got: ['The next business day', [4, '@but']] }, panel: panel,
    chat: [{ me: ['What if my payment', 'day is a holiday?'], on: [1, '@what'] }, { from: 'Support app', it: ['Then we pay on the', 'next business day.'], think: [2, '@model'], on: [2, '@then'] }, { bad: 'Wrong', on: [4, '@another'] }, { from: 'Wednesday', it: ['Your payment', 'failed.'], on: [5, '@fails'] }] });
  // the head of the panel
  sc.play('h1', {}, [[4, '@before', { o: 0 }, 180], [7, '@rag', { o: 1 }, 260, -180], [7, '@with', { o: 0 }, 180, -900]]); sc.play('h2', { o: 0 }, [[4, '@before', { o: 1 }, 260, -180], [5, '@fails', { o: 0 }, 180]]); sc.play('h3', { o: 0 }, [[5, '@fails', { o: 1 }, 260, -180], [7, '@rag', { o: 0 }, 180]]); sc.play('h4', { o: 0 }, [[7, '@with', { o: 1 }, 260, -1080]]);
  // the money waits on Friday, the payment goes one day back, and there it finds no money
  sc.play('mon', { y: -26, o: 0 }, [[3, '@money', { y: 0, o: 1 }, 340], [7, '@with', { y: -UP }, 260, 60], [7, '@with', { x: -2 * ST }, 640, -200]]);
  sc.play('pay', {}, [[4, '@business', { x: -ST }, 800, 200], [5, '@takes', { s: 1.07 }, 240], [5, '@takes', { s: 1 }, 300, -400]]);
  sc.play('emp', { in: 1 }, [[5, '@account', {}, 300], [7, '@with', { o: 0 }, 200, -900]]);
  sc.play('bad', { s: .4, o: 0 }, [[5, '@fails', { s: 1, o: 1 }, 260], [7, '@with', { o: 0 }, 200, -900]]);
  sc.fade('pc', 0, [[5, '@fails', 1, 300], [7, '@with', 0, 320, -1000]]); sc.fade('pg', 0, [[7, '@with', 1, 320, -1000]]); sc.fade('mc', 0, []); sc.fade('mg', 0, [[7, '@with', 1, 320, -1000]]);
  // the help page: nobody read it, then the code finds it
  sc.play('txt', { in: 1 }, [[6, '@right', {}, 300]]); sc.play('hole', {}, [[6, '@right', { o: 0 }, 200, -120]]); sc.play('fo', {}, [[7, '@with', { x: -14 }, 420]]); sc.fade('f1', 0, [[6, '@never', 1], [7, '@finds', 0]]); sc.fade('f2', 0, [[7, '@finds', 1]]);
  sc.play('nr', { in: 1 }, [[6, '@never', {}, 300], [7, '@finds', { o: 0 }, 200, 100]]); sc.play('qu', { in: 1 }, [[7, '@with', {}, 300]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(8), s: t.light() + sc.html + t.name(84, 86, ['RAG'], ['Your code finds the right page', 'and sends it with the question'], { on: 7, wait: '@rag+300' }, '@finds', 104) + t.promise(92, 400, [['When you need it', '@need'], ['How it finds a page', '@finds'], ['When to skip it', '@skip']], 8) };
  };
})();

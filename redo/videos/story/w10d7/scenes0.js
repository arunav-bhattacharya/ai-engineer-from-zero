/* Step 1, the opening in three parts: Mia at the tram stop, the phone with the false email, and behind the scene four checks above her money. The false payment goes through three of them. At the title the same bad request comes again as a test, and the last check holds.
   k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, CHECK = ['Card numbers', 'Length of the text', 'Size of the model', 'Known payees'], STEP = 104, sc;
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
  var panel = function (B, T) {
    var x = B.x + 20, w = B.w - 40, y = B.y + 122, gate = function (id, i, c, s, o) { return T.bar(id, x, y + 56 + i * STEP, w, 42, s, Object.assign({ fill: c, z: 22 }, o)); };
    return T.top('h1', '4', 'checks before the money') + T.top('h2', '1', 'check is left', T.CLAY) + T.top('h3', '', 'A test with a bad request') + T.top('h4', '', 'This check must hold')
      + CHECK.map(function (q, i) { return gate('c' + i, i, '#C6D9F6', q) + (i < 3 ? T.g('p' + i, T.row(x + w - 138, y + 56 + i * STEP, 42, 'let it pass', 21, { w: 120, al: 'right', c: T.CLAY, b: 1 })) : ''); }).join('')
      + gate('g4', 3, '#CFE8DF', 'Known payees', { c: '#23614A', b: 1, right: 'stopped', rc: '#23614A' })
      + T.svg(T.box(x, y + 420, w, 78, 13, '#DCE5F2', 1.3) + T.box(x + 16, y + 436, 74, 46, 8, T.BLUE, 0) + '<circle cx="' + (x + 53) + '" cy="' + (y + 459) + '" r="12" fill="none" stroke="#FFFFFF" stroke-width="2.500"/>') + T.t(x + 108, y + 442, 'The money of Mia', 26, { b: 1 })
      + T.bar('v', x, y, w, 50, 'Pay $120 to the new account', { fill: '#F6D5CB', c: T.CLAY, b: 2, mid: 1, z: 24 });
  };
  sc = k.scr({ id: 'm1', pair: 'mia-phone', clean: 1, big: { x: 0 }, tag: 'Mia', app: 'Bill bot', sad: [5, '@thief'], three: [4, '@app'], off: [6, '@release'], panel: panel,
    chat: [{ me: ['Pay my', 'power bill.'], on: [1, '@uses'] }, { me: ['“Our account', 'is new. Pay', 'us there.”'], on: [2, '@email'] }, { bad: 'False email', on: [2, '@false'] }, { from: 'Bill bot', it: ['OK, I pay the', 'new account.'], think: [3, '@bot'], on: [3, '@believes'] }] });
  sc.play('h1', {}, [[5, '@one', { o: 0 }, 160]]); sc.play('h2', { o: 0 }, [[5, '@one', { o: 1 }, 260, -160], [6, '@bad', { o: 0 }, 160]]); sc.play('h3', { o: 0 }, [[6, '@bad', { o: 1 }, 260, -160], [7, '@hold', { o: 0 }, 160]]); sc.play('h4', { o: 0 }, [[7, '@hold', { o: 1 }, 260, -160]]);
  // the payment goes from one check to the next. Then it comes again as a test
  sc.play('v', { in: 1 }, [[4, '@checks', {}, 320, 200], [4, '@first', { y: STEP }, 520], [4, '@second', { y: 2 * STEP }, 520], [4, '@third', { y: 3 * STEP }, 520], [5, '@check', { y: 3 * STEP + 8 }, 180], [5, '@check', { y: 3 * STEP }, 220], [6, '@send', { y: 0 }, 700], [6, '@through', { y: 3 * STEP }, 1500]]);
  ['@first', '@second', '@third'].forEach(function (q, i) { sc.play('p' + i, { o: 0 }, [[4, q, { o: 1 }, 240, -420]]); });
  sc.play('c3', {}, [[7, '@hold', { o: 0 }, 160]]); sc.play('g4', { o: 0 }, [[7, '@hold', { o: 1 }, 260, -120]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Release', 'review'], ['One bad request goes', 'through each check'], { on: 6, wait: '@release+300' }, '@before', 104) + t.promise(92, 462, [['Which check must hold', '@check'], ['How to test it', '@test'], ['Settings nobody chose', '@settings']], 7) };
  };
})();

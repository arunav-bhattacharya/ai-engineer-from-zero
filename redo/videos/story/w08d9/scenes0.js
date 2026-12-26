/* Step 1, the opening in three parts: Rosa at her garden gate, the phone with the chat, and behind the scene a mountain that stands on the server: the agent went up three steps to the paid bill. The server restarts, the steps are gone, and the agent stands at the foot again. Her yes helps nothing there.
   At the title a flag at each step saves the work, and the agent comes to the top one time. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, sc;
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
  var G = '#CFE8DF', C = '#F6D5CB', GT = '#1F5F40', CL = '#A03E28', KNOWS = [['The request', 'Pay the power bill'], ['The bill', '$84.20'], ['Waits for', 'Her yes']];
  var FOOT = [['f0', 'The server works', '#DCE5F2', '#17233F'], ['f1', 'The server restarts', C, CL], ['f3', 'The bill stays open', C, CL], ['f4', 'Saved after each step', G, GT], ['f5', 'Paid one time', G, GT]];
  // the panel is a mountain that stands on the server. The way of the agent goes up over three steps to the paid bill. P = where the agent stands: at the foot, on step 1, 2, 3, on the top
  var P = [[0, 606], [120, 504], [222, 400], [297, 302], [382, 210]], LEDGE = [[136, 44, 144, 216], [238, 44, 248, 150], [316, 38, 324, 120]];
  var panel = function (B, T) {
    var d = T.d, x = B.x, base = B.y + 562, Y = P.map(function (q) { return q[1] + B.y - 44; }), at = function (L) { return 'M' + L.map(function (q) { return (x + q[0]) + ' ' + (q[1] + B.y - 44); }).join('L'); }, hill = [[82, 606], [102, 562], [117, 548], [136, 504], [180, 504], [193, 472], [212, 456], [238, 400], [282, 400], [294, 370], [303, 354], [316, 302], [354, 302], [374, 266], [393, 250], [414, 210], [428, 210], [434, 240], [443, 282], [447, 330], [452, 606]];
    var flag = function (id, X, y, w, s, c, st, tk) { return T.g(id, T.svg(d.line('M' + X + ' ' + (y - 1) + 'v-82', st, 2.4) + d.shape('M' + X + ' ' + (y - 82) + 'h' + -w + 'l9 17l-9 17h' + w + 'z', c, 1.5, st) + (tk ? d.line('m' + (X - w / 2 - 6) + ' ' + (y - 65) + ' 6 6 11 -12', '#fff', 2.8) : '')) + (s ? T.row(X - w + 8, y - 82, 34, s, 21, { b: 1, w: w - 8, al: 'center', c: c === d.c.ok ? '#fff' : 0 }) : ''), X, y); };
    return T.top('h1', '', 'Three steps are done') + T.top('h2', '', 'The memory is empty') + T.top('h3', '', 'The work is saved')
      + T.svg(d.shape(at([[2, 606], [34, 520], [48, 500], [84, 398], [96, 380], [112, 336], [124, 354], [136, 392], [154, 420], [200, 606]]) + 'z', d.c.pale, 1.4, '#A9BCDA') + d.line(at([[96, 380], [106, 390], [114, 378], [122, 392], [136, 392]]) + at([[112, 336], [108, 366]]), '#A9BCDA', 1.3)
        + d.shape(at(hill) + 'z', d.c.blue, 0) + d.shape(at([[390, 257], [396, 250], [414, 210], [428, 210], [434, 240], [440, 268], [430, 258], [421, 272], [411, 256], [401, 266]]) + 'z', '#fff', 0) + d.line(at([[390, 257], [401, 266], [411, 256], [421, 272], [430, 258], [440, 268]]) + at([[117, 548], [134, 572], [128, 606]]) + at([[212, 456], [224, 488], [216, 508]]) + at([[303, 354], [314, 384], [307, 402]]), '#8FA8D2', 1.4) + d.line(at(hill), 0, 2)
)
      + flag('gl', x + 421, Y[4], 74, 'Paid', '#fff', T.INK) + T.deco(flag('gk', x + 421, Y[4], 74, 'Paid', d.c.ok, '#1F5B3E'))
      + KNOWS.map(function (q, i) { var e = LEDGE[i], v = Y[i + 1] + 14, X = x + e[2], w = e[3], b = function (id, c, st) { return T.g(id + i, T.svg(T.box(X, v, w, 66, 6, c, 1.4, st))); };
          return T.g('r' + i, b('ra', '#fff') + b('rc', C, CL) + b('rg', G, d.c.ok) + T.t(X + 12, v + 7, q[0], 20.5, { c: '#3D4C6B' }) + T.t(X + 12, v + 31, q[1], i ? 24 : 22.5, { b: 2 }), X + w / 2, v + 33) + flag('fl' + i, x + e[0] + e[1] - 4, Y[i + 1], 48, '', d.c.ok, '#1F5B3E', 1); }).join('')
      + T.bar('yes', x, B.y + 322, 170, 50, 'Rosa says yes', { fill: T.BLUE, c: '#fff', b: 1, mid: 1, z: 22, sw: 0 }) + T.bar('what', x, B.y + 384, 170, 50, 'Yes to what?', { fill: C, c: CL, b: 1, mid: 1, z: 22 })
      + T.g('ag', T.svg(T.box(x, base - 38, 76, 37, 8, T.BLUE, 1.5)) + T.row(x, base - 38, 37, 'Agent', 20.5, { b: 1, c: '#fff', w: 76, al: 'center' }))
      + FOOT.map(function (q) { return T.g(q[0], T.svg(T.box(x, base, B.w, 66, 6, q[2], 1.8) + [0, 1, 2].map(function (i) { return d.disc(x + 26 + i * 17, base + 33, 4.6, q[3] === CL ? d.c.red : q[3] === GT ? d.c.ok : '#fff', 1.2); }).join('') + d.many(5, function (i) { return d.line('M' + (x + B.w - 54 + i * 8) + ' ' + (base + 21) + 'v24', T.INK, 1.4); })) + T.row(x + 76, base, 66, q[1], 24, { b: 2, c: q[3], w: B.w - 152, al: 'center' })); }).join('');
  };

  sc = k.scr({ id: 'd1', open: 1, pair: 'rosa-phone', clean: 1, big: { x: 0 }, tag: 'Rosa, customer', app: 'Bill app', sad: [5, '@hello'], three: [3, 0], off: [6, 0], cue: { want: ['The bill is paid', [5, '@yes']], got: ['Only: hello', [5, '@hello']] }, panel: panel,
    chat: [{ me: ['Pay my power bill.'], on: [1, '@pay'] }, { from: 'Bill agent', it: ['City Power:', '$84.20. Pay it', 'today?'], think: [2, '@agent'], on: [2, '@finds'] }, { me: ['Yes.'], on: [5, '@yes'] }, { it: ['Hello! How', 'can I help?'], on: [5, '@hello'] }] });
  var life = function (id, a, z) { sc.play(id, { o: 0 }, (a ? [[a[0], a[1], { o: 1 }, 280, a[2] || 0]] : []).concat(z ? [[z[0], z[1], { o: 0 }, 180, z[2] || 0]] : [])); };
  sc.play('h1', {}, [[4, '@gone', { o: 0 }, 180, -350]]); life('h2', [4, '@gone', -600], [6, '@saves', 200]); life('h3', [6, '@saves', -50]);
  KNOWS.forEach(function (q, i) {
    var way = function (s) { return [[4, '@gone', { y: 60, o: 0 }, 420, 160 - (2 - i) * 130], [6, '@saves', { y: 0 }, 20, 500], [6, '@saves', { o: 1 }, 320, 60 - i * 330]]; };
    sc.play('r' + i, {}, way()); life('rc' + i, [4, '@memory', 200], [6, '@saves', 700]); life('rg' + i, [6, '@saves', 500]); sc.play('fl' + i, { o: 0, y: 14 }, [[6, '@saves', { o: 1, y: 0 }, 260, -140 - i * 330]]);
  });
  sc.play('yes', { x: 40, o: 0 }, [[5, '@yes', { x: 0, o: 1 }, 460, 100], [6, 0, { o: 0 }, 260]]); life('what', [5, '@only'], [6, 0, 0]);
  // the agent: on step 3, back at the foot after the restart, then up again from flag to flag, and to the top
  var at = function (n) { return { x: n ? P[n][0] : 0, y: P[n][1] - 606 }; };
  sc.play('ag', at(3), [[4, '@gone', at(0), 620, -120], [6, '@saves', at(1), 340, 60], [6, '@saves', at(2), 340, -330], [6, '@saves', at(3), 340, -700], [7, '@pays', at(4), 420, 100]]); life('gk', [7, '@pays', -300]);
  sc.play('f0', {}, [[3, '@restarts', { o: 0 }, 160, 60]]); life('f1', [3, '@restarts', -80], [5, '@bill', 200]); life('f3', [5, '@bill', 0], [6, '@saves', 200]); life('f4', [6, '@saves', 0], [7, '@pays', 200]); life('f5', [7, '@pays', 0]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['LangGraph'], ['It saves the work of an', 'agent after each step'], { on: 6, wait: 700 }, '@saves', 104) + t.promise(92, 400, [['Build an agent as a graph', '@build'], ['Wait for a yes', '@waits'], ['Pay one time', '@pays']], 7) };
  };
})();

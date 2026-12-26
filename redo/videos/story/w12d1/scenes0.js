/* Step 1, the opening in three parts: Zoe at night, the window with her app, and behind the scene the four parts of her big plan, one below the other. One part fails, the others wait, and the manager gets no answer.
   At the title the same four places are one page, the scope: three jobs, and one line with what the project does not do. k.blocks draws the 3D diagrams of the later steps. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, H = 112, STEP = 124, sc;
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
  var PART = [['5 AI agents', '@five'], ['Many servers', '@servers'], ['A voice', '@voice'], ['A web page', '@web']], JOB = [['Answer a question', 'from the help pages'], ['Look up a bill', 'and show the amount'], ['Prepare a payment', 'the user says yes'], ['Not in the project', 'Voice, more agents']];
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y, q = y + 112;
    return T.svg(T.dash(x, y, w, 92, 13)) + T.g('ws', T.svg(PART.map(function (_, i) { return T.dash(x, q + i * 62, w, 52, 11); }).join('')) + PART.map(function (_, i) { return T.g('wn' + i, T.row(x + 18, q + i * 62, 52, 'Week ' + (i + 1), 23, { c: T.MUT })); }).join('')) + T.g('goal', T.svg(T.box(x, y, w, 92, 13, '#E8EFFA', 1.2)) + T.t(x + 18, y + 13, 'My goal', 21, { c: T.MUT }) + T.t(x + 18, y + 42, 'A job as an AI engineer', 23, { b: 2 }))
      + PART.map(function (_, i) { return T.g('w' + i, T.svg(T.box(x, q + i * 62, w, 52, 11, '#F3F6FB', 1.2) + T.tick(x + w - 28, q + i * 62 + 26, 11)) + T.row(x + 18, q + i * 62, 52, 'Week ' + (i + 1), 23)); }).join('')
      + T.g('mg', T.t(x + 2, q, 'Manager', 21, { c: T.MUT }) + T.svg(T.box(x + 70, q + 30, w - 70, 92, 20, T.BLUE, 0)) + T.t(x + 90, q + 44, 'When is my<br>bill due?', 25, { c: '#fff', lh: 1.26 }), x + w, q + 122)
      + T.g('no', T.svg(T.cross(x + 14, q + 162, 13)) + T.row(x + 38, q + 144, 36, 'No answer', 24, { b: 2, c: T.CLAY }))
      + T.g('zero', T.svg(T.box(x, q + 206, w, 104, 13, '#F6D5CB', 1.2)) + T.t(x + 18, q + 216, '<span style="font-size:calc(var(--hk)*46px);font-weight:var(--h2);color:' + T.CLAY + '">0</span>&nbsp; answers', 24) + T.t(x + 18, q + 272, 'after weeks of work', 22, { c: T.MUT }));
  };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, card = function (id, i, c, a, b, col, sign) { var v = y + i * STEP; return T.g(id + i, T.svg(T.box(x, v, w, H, 13, c, 1.3) + (sign ? T[sign](x + w - 34, v + H / 2, 15) : '')) + T.t(x + 18, v + 21, a, 26, { b: 2, c: col }) + T.t(x + 18, v + 62, b, 22, { c: T.MUT })); };
    var line = '<path d="M' + (x + 44) + ' ' + (y + H - 4) + 'V' + (y + 3 * STEP + 4) + '" stroke="' + T.BLUE + '" stroke-width="6"/>';
    return T.top('h0', '', 'My project') + T.top('h1', '', 'A big plan') + T.top('h2', '', 'One part fails', T.CLAY) + T.top('h3', '', 'The scope: 3 jobs') + T.g('ln', T.svg(line)) + T.svg(PART.map(function (_, i) { return T.dash(x, y + i * STEP, w, H, 13); }).join(''))
      + PART.map(function (q, i) { return card('p', i, '#C6D9F6', q[0], 'Part ' + (i + 1)) + (i === 1 ? card('f', i, '#F6D5CB', q[0], 'Failed', T.CLAY, 'cross') : card('xw', i, '#F3F6FB', q[0], 'Waits')) + card('j', i, i < 3 ? '#CFE8DF' : '#DCE5F2', JOB[i][0], JOB[i][1], '', i < 3 ? 'tick' : ''); }).join('');
  };
  sc = k.scr({ id: 'h1', pair: 'zoe-night', clean: 1, title: 'My AI app', tag: 'Zoe, developer', sad: [4, '@fails'], three: [0], off: [6, '@scope'], ray: [1, '@job'], x: 500, wide: 338, panelWidth: 350, shift: { x: -88 }, big: { x: 0 }, fade: 540, end: { x: -60, y: 0, s: 1 }, body: body, panel: panel });
  sc.play('h0', {}, [[2, '@big', { o: 0 }, 180, 100]]); sc.play('goal', { in: 1 }, [[1, '@job', {}]]); sc.play('ws', {}, [[3, '@opens', { o: 0 }, 160]]);
  sc.play('h1', { o: 0 }, [[2, '@big', { o: 1 }, 260, -100], [4, '@fails', { o: 0 }, 180, 100]]); sc.play('h2', { o: 0 }, [[4, '@fails', { o: 1 }, 260, -100], [6, '@page', { o: 0 }, 180, 100]]); sc.play('h3', { o: 0 }, [[6, '@page', { o: 1 }, 260, -100]]);
  sc.play('ln', { o: 0 }, [[2, '@web', { o: 1 }, 300, -300], [6, '@page', { o: 0 }, 200]]);
  PART.forEach(function (q, i) {
    sc.play('p' + i, { in: 1 }, [[2, q[1], {}, 300, 60], i === 1 ? [4, '@fails', { o: 0 }, 160] : [4, '@waits', { o: 0 }, 160, -i * 80]]); sc.play((i === 1 ? 'f' : 'xw') + i, { o: 0 }, [i === 1 ? [4, '@fails', { o: 1 }, 260, -60] : [4, '@waits', { o: 1 }, 260, -60 - i * 80], [6, '@page', { o: 0 }, 180, -i * 60]]);
    sc.play('j' + i, { in: 1 }, [i < 3 ? [6, '@does', {}, 300, 200 - i * 260] : [6, '@not', {}, 300, -60]]);
    sc.play('wn' + i, {}, [[2, q[1], { o: 0 }, 100, -120]]); sc.play('w' + i, { in: 1 }, [[2, q[1], {}, 300, -200], [3, '@opens', { o: 0 }, 160, 100 + i * 20]]);
  });
  sc.play('mg', { s: .84, o: 0 }, [[3, '@question', { s: 1, o: 1 }, 320, 100]]); sc.play('no', { in: 1 }, [[4, '@no', {}]]); sc.play('zero', { in: 1 }, [[5, '@weeks', {}]]);
  S[1] = function () {
    return { bare: 1, go: sc.all(7), s: t.light() + sc.html + t.name(84, 86, ['Scope'], ['One page: what it does,', 'and what it does not do'], { on: 6, wait: '@scope+300' }, '@page', 124) + t.promise(92, 412, [['Cut a plan to three jobs', '@cut'], ['Write a scope', '@write'], ['Check it with a script', '@check']], 7) };
  };
})();

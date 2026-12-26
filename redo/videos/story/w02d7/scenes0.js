/* Step 1, the opening in three parts: Helen at her kitchen table, the window on her laptop with three complaints, and behind the scene her support bot. Its door is closed, so nobody sees which part has the fault.
   Then the door opens: five stops, one below the other, and each complaint goes from the window to its stop. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink;
  // who writes, the complaint, a short reason, its stop, its moment
  var BAD = [['Billing team', '4 times the cost', 'For a question in Hindi', 0, [2, '@four']], ['Support agent', '“You get a refund”', 'Our rules do not permit it', 1, [3, '@promise']], ['Customer', '“Yes.” and “No.”', 'Same question, two times', 4, [4, '@two#2']]];
  var STOPS = [['Tokens', 'The text in small pieces'], ['Window', 'What fits into one call'], ['Attention', 'Which words count'], ['Scores', 'A chance for each piece'], ['One pick', 'Takes one of the pieces']];
  var OLD = ['When is my bill due?', 'I have a new card', 'Did my payment arrive?', 'Where is my receipt?'], ROW = 98, RH = 88, CARD = 106, CH = 96, C0 = 54, CLAYBG = '#F8E4DC';
  // ---- the window: an inbox
  var body = function (b, T) {
    var x = b.x, w = b.w, y = b.y;
    return T.g('well', T.svg(T.tick(x + 14, y + 20, 13)) + T.row(x + 38, y, 40, 'Your bot works well', 23, { b: 1 }))
      + OLD.map(function (q, i) { var v = y + C0 + i * CARD; return T.g('o' + i, T.svg(T.box(x, v, w, CH, 13, '#E8EFFA', 1.2) + T.tick(x + 27, v + 70, 9)) + T.t(x + 16, v + 16, q, 24) + T.row(x + 44, v + 56, 28, 'Answered', 20.5, { c: '#2F7D55', b: 1 })); }).join('')
      + T.g('cnt', T.t(x, y - 1, '<span style="font-size:calc(var(--hk)*34px);font-weight:var(--h2);color:' + T.CLAY + '">3</span>&nbsp; complaints today', 23, { b: 1 }))
      + BAD.map(function (q, i) { var v = y + C0 + i * CARD; return T.g('m' + i, T.svg(T.box(x, v, w, CH, 13, CLAYBG, 1.2)) + T.t(x + 16, v + 7, q[0], 20.5, { c: T.MUT }) + T.t(x + 16, v + 32, q[1], 24, { b: 2, c: T.CLAY }) + T.t(x + 16, v + 62, q[2], 20.5)); }).join('')
      + T.g('log', T.svg(T.tick(x + 14, y + 386, 13)) + T.row(x + 38, y + 371, 30, 'The log shows no error', 21))
      + T.g('ask', T.svg(T.box(x + w - 246, y + 420, 246, 94, 20, T.BLUE, 0)) + T.t(x + w - 226, y + 434, 'Which part<br>has the fault?', 26, { c: '#fff', b: 1, lh: 1.26 }), x + w, y + 514);
  };
  // ---- the panel: the support bot, first with its door closed
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + 124, line = function (id, s) { return T.g(id, T.t(B.x + 26, B.y + 46, s, 33, { b: 2 })); }, cx = x + w / 2, h = 5 * ROW - 10;
    // a closed lock on the door
    var lock = '<path d="M' + (cx - 40) + ' ' + (y + 174) + 'v-34a40 40 0 0 1 80 0v34" fill="none" stroke="' + T.INK + '" stroke-width="17"/><path d="M' + (cx - 40) + ' ' + (y + 174) + 'v-34a40 40 0 0 1 80 0v34" fill="none" stroke="#A9BFE0" stroke-width="13.5"/>' + T.box(cx - 66, y + 168, 132, 104, 18, T.BLUE, 1.8) + '<circle cx="' + cx + '" cy="' + (y + 212) + '" r="12" fill="#fff"/><path d="M' + cx + ' ' + (y + 216) + 'v24" stroke="#fff" stroke-width="9" stroke-linecap="round"/>';
    return line('h1', 'Your support bot') + line('h2', 'Five stops')
      + T.g('in', STOPS.map(function (q, i) { var v = y + i * ROW; return T.svg((i < 4 ? '<path d="M' + (x + 32) + ' ' + (v + RH) + 'v' + (ROW - RH) + '" stroke="' + T.BLUE + '" stroke-width="5"/>' : '') + T.box(x, v, w, RH, 13, '#DCE8FA', 1.3) + '<circle cx="' + (x + 32) + '" cy="' + (v + 25) + '" r="16" fill="' + T.BLUE + '"/>') + T.row(x + 16, v + 9, 32, i + 1, 20.5, { c: '#fff', b: 2, w: 32, al: 'center' }) + T.row(x + 60, v + 8, 34, q[0], 24, { b: 2 }) + '<div class="a" id="' + T.id('d' + i) + '" style="inset:0">' + T.row(x + 60, v + 45, 32, q[1], 20.5, { c: T.MUT }) + '</div>'; }).join(''))
      + T.g('door', T.svg(T.box(x, y, w, h, 16, '#C6D9F6', 1.6) + lock + T.box(x + w - 28, y + h / 2 - 34, 12, 68, 6, T.INK, 0)) + T.t(x, y + 318, 'The door is closed', 25, { b: 1, w: w, al: 'center' }) + T.t(x, y + 356, 'Nobody sees the parts', 21, { c: T.MUT, w: w, al: 'center' }), x, y + h / 2)
      + BAD.map(function (q, i) { var v = y + q[3] * ROW + 44; return T.g('k' + i, T.svg(T.box(x + 58, v, w - 72, 34, 10, '#B24A31', 1.2)) + T.row(x + 72, v, 34, q[1], 21, { c: '#fff', b: 1 })); }).join('');
  };
  var sc = KIT.scr({ id: 'r1', pair: 'helen-home', clean: 1, title: 'Support inbox', tag: 'Helen, developer', sad: [3, '@promise'], three: [0], off: [6, '@question'], ray: [1, '@support'],
    x: 506, wide: 332, panelWidth: 350, shift: { x: -96 }, big: { x: 0 }, fade: 580, end: { x: -100, y: 0, s: 1 }, body: body, panel: panel });
  // each complaint takes the place at the top and pushes the answered questions down. The last one goes when the log comes
  OLD.forEach(function (_, i) { sc.play('o' + i, {}, BAD.map(function (q, n) { return [q[4][0], q[4][1], { y: (n + 1) * CARD, o: i + n + 1 > 3 ? 0 : 1 }, 420, 160]; }).concat([[5, '@no', { o: 0 }, 180, 200]])); });
  S[1] = function () {
    var s = t.light() + sc.html + t.name(84, 86, ['The five', 'stops'], ['The path of a request,', 'from question to answer'], { on: 6, wait: '@question+650' }, '@answer+400', 104) + t.promise(92, 462, [['Name the stop', '@name'], ['Measure it', '@measure'], ['Repair it', '@repair']], 7);
    var NO = { o: 0 }, ON = {};
    // a thing of the window or of the panel that comes in at a word (at) in sentence b, and goes away again in sentence b2
    var show = function (id, j, mv, on, off, from) {
      var a = mv && j === on[0], z = mv && off && j === off[0], seen = j >= on[0] && !(off && j >= off[0]), F = Object.assign({ o: 0 }, from);
      var w = a || z ? L(a ? on[0] : off[0], a ? on[1] : off[1], a ? 100 : 0) : 0; t.move(id, a || z, a && z ? [[0, F], [w, F, t.OUT], [w + 300, ON], [L(off[0], off[1], 0), ON], [L(off[0], off[1], 0) + 180, NO]] : a ? [[0, F], [w, F, t.OUT], [w + 340, ON]] : z ? [[0, ON], [w, ON], [w + 180, NO]] : [[0, seen ? ON : NO]]);
    };
    var draw = function (j, mv) {
      var h = 'r1h', b = sc.box, d = sc.screen;
      var td = mv && j === 1 ? L(1, '@today', 0) : 0; t.move(h + 'well', td > 0, td ? [[0, ON], [td, ON], [td + 260, NO]] : [[0, j ? NO : ON]]);
      show(h + 'cnt', j, mv, [1, '@three'], 0, { y: 10 }); BAD.forEach(function (q, i) { show(h + 'm' + i, j, mv, q[4], 0, { y: 22 }); });
      show(h + 'log', j, mv, [5, '@no'], 0, { y: 8 }); show(h + 'ask', j, mv, [5, '@know'], 0, { s: .82 });
      sc.each(function (n) {
        var a6 = mv && j === 6, o = a6 ? L(6, '@opens', 100) : 0, open = j >= 6;
        t.move(n + 'h1', a6, a6 ? [[0, ON], [o + 200, ON], [o + 360, NO]] : [[0, open ? NO : ON]]); t.move(n + 'h2', a6, a6 ? [[0, NO], [o + 320, NO], [o + 520, ON]] : [[0, open ? ON : NO]]);
        t.move(n + 'in', a6, a6 ? [[0, NO], [Math.max(1, o - 20), NO], [o, ON]] : [[0, open ? ON : NO]]);
        t.move(n + 'door', a6, a6 ? [[0, ON], [o, ON, t.IO], [o + 640, { ry: -89.5 }], [o + 641, { ry: -89.5, o: 0 }]] : [[0, open ? NO : ON]]);
        // each complaint goes from its card in the window to its stop
        BAD.forEach(function (q, i) {
          var w = o + 640 + i * 340, F = { x: d.x + 20 - (b.x + 74), y: d.y + 68 + C0 + i * CARD + 28 - (b.y + 124 + q[3] * ROW + 44) }, F0 = Object.assign({ o: 0 }, F);
          t.move(n + 'k' + i, a6, a6 ? [[0, F0], [w, F0], [w + 60, F, t.IO], [w + 720, ON]] : [[0, open ? ON : NO]]); I.fade(n + 'd' + q[3], a6 ? 1 : 0, w + 420, 200, 1, open ? 0 : 1);
        });
      });
    };
    var go = {}; for (var j = 0; j < 8; j++) (function (j) { go[j] = function (mv) { sc.go(j, mv); draw(j, mv); }; })(j);
    return { s: s, bare: 1, go: go };
  };
})();

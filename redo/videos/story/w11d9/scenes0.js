/* Step 1, the opening in three parts: a customer on the street, her phone zoomed out of her hand with the chat, and behind the scene the examples of the small model. The examples are 192 rows with the same few sentences.
   Equal sentences come together, and each one that is left shows its eight copies. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink;
  var RAW = ['water', 'gas', 'water', 'phone', 'gas', 'water', 'phone', 'gas'], TO = [0, 3, 1, 6, 4, 2, 7, 5], ALL = ['water', 'gas', 'phone', 'power', 'rent', 'internet'], TINT = { water: '#C6D9F6', gas: '#DCE5F2', phone: '#CFE8DF' };
  var TOP = 152, H1 = 53, H2 = 424 / 6;
  var say = function (w) { return 'Turn off autopay for ' + w; };
  var panel = function (B, T) {
    var x = B.x + 16, w = B.w - 32, y = B.y + TOP, big = function (n, c, s) { return T.t(B.x + 26, B.y + 41, '<span style="font-size:calc(var(--hk)*46px);font-weight:var(--h2);color:' + c + '">' + n + '</span>&nbsp; ' + s, 24); };
    var head = function (r) { return T.t(B.x + 26, B.y + 119, 'Message', 20.5, { c: T.MUT }) + T.t(B.x + B.w - 166, B.y + 119, r, 20.5, { c: T.MUT, w: 140, al: 'right' }); };
    return T.g('n1', big('192', '#17233F', 'examples') + head('Label') + T.t(B.x + 26, B.y + B.h - 44, 'and 184 more', 20.5, { c: T.MUT }))
      + T.g('ok', T.svg(T.tick(B.x + B.w - 142, B.y + 74, 13)) + T.row(B.x + B.w - 122, B.y + 60, 28, 'all correct', 20), B.x + B.w - 90, B.y + 74)
      + T.g('n2', big('24', T.CLAY, 'different sentences') + head('Seen') + T.t(B.x + 26, B.y + B.h - 44, 'and 18 more, 8 times each', 20.5, { c: T.MUT }))
      + RAW.map(function (q, i) { return T.g('r' + i, T.svg(T.box(x, y + i * H1, w, H1 - 8, 11, '#F3F6FB', 1.2)) + '<div class="a" id="' + T.id('c' + i) + '" style="inset:0">' + T.svg(T.box(x, y + i * H1, w, H1 - 8, 11, TINT[q], 1.2)) + '</div>' + T.row(x + 18, y + i * H1, H1 - 8, say(q), 22) + T.row(x + w - 108, y + i * H1, H1 - 8, 'autopay', 20.5, { c: T.BLUE, b: 1, w: 90, al: 'right' })); }).join('')
      + ALL.map(function (q, i) { var v = y + i * H2, b = H2 - 8, z = ''; for (var j = 0; j < 8; j++) z += '<div class="a" id="' + T.id('m' + i + j) + '" style="inset:0">' + T.svg(T.box(x + 19 + j * 33, v + b - 20, 27, 10, 3.5, T.BLUE, 0, 0, .25)) + '</div>'; return T.g('s' + i, T.svg(T.box(x, v, w, b, 11, TINT[['water', 'gas', 'phone'][i % 3]], 1.2)) + T.t(x + 18, v + 5, say(q), 22) + z + '<div class="a" id="' + T.id('e' + i) + '" style="inset:0">' + T.row(x + w - 120, v + b - 30, 28, '8 times', 21.5, { c: T.CLAY, b: 2, w: 102, al: 'right' }) + '</div>'); }).join('');
  };
  var sc = KIT.scr({ id: 'd1', pair: 'customer-street', clean: 1, big: { x: 0 }, app: 'Bill app', tag: 'Customer', sad: [2, '@wrong'], three: [3, '@model'], off: [6, '@dataset'], panel: panel,
    chat: [{ me: ['Who added', 'this fee to my', 'water bill?'], on: [1, '@who'] }, { from: 'Small AI model', it: ['This is about', 'autopay.'], think: [2, '@reads'], on: [2, '@this'] }, { bad: 'Wrong', on: [2, '@wrong'] }] });
  S[1] = function () {
    var s = t.light() + sc.html + t.name(84, 86, ['Dataset', 'engineering'], ['Good examples', 'for the training of a model'], { on: 6, wait: '@dataset' }, '@engineering', 100) + t.promise(92, 462, [['Real messages', '@messages'], ['Clean examples', '@good'], ['Measure if more help', '@measure']], 7);
    var NO = { o: 0 }, ON = {}, sum = function (j) { return j >= 5; };
    // the rows of both layers, for sentence j
    var rows = function (j, mv) {
      sc.each(function (n) {
        var a3 = mv && j === 3, a4 = mv && j === 4, a5 = mv && j === 5, h3 = a3 ? L(3, '@hundred', 200) : 0, e4 = a4 ? L(4, '@equal', 0) : 0, g4 = a4 ? L(4, '@together', 250) : 0, b5 = a5 ? L(5, '@twenty', 150) : 0, x5 = a5 ? L(5, '@eight', 100) : 0;
        t.move(n + 'n1', a5, a5 ? [[0, ON], [b5, ON], [b5 + 200, NO]] : [[0, j >= 3 && !sum(j) ? ON : NO]]); t.move(n + 'n2', a5, a5 ? [[0, NO], [b5 + 160, NO], [b5 + 420, ON]] : [[0, sum(j) ? ON : NO]]);
        var ok = a3 ? L(3, '@correct', 0) : 0; t.move(n + 'ok', a3 || a5, a3 ? [[0, { s: .6, o: 0 }], [ok, { s: .6, o: 0 }, t.OUT], [ok + 320, ON]] : a5 ? [[0, ON], [b5, ON], [b5 + 200, NO]] : [[0, j >= 3 && !sum(j) ? ON : NO]]);
        RAW.forEach(function (q, i) {
          var up = { y: (TO[i] - i) * H1 }, g = ALL.indexOf(q), fin = { y: g * H2 - i * H1, o: 0 }, w = h3 + i * 110;
          t.move(n + 'r' + i, a3 || a4 || a5, a3 ? [[0, { y: 16, o: 0 }], [w, { y: 16, o: 0 }, t.OUT], [w + 300, ON]] : a4 ? [[0, ON], [g4, ON, t.IO], [g4 + 900, up]] : a5 ? [[0, up], [b5, up, t.IO], [b5 + 620, { y: fin.y }], [b5 + 760, fin]] : [[0, j < 3 || sum(j) ? NO : j === 3 ? ON : up]]);
          I.fade(n + 'c' + i, a4 ? 1 : 0, e4 + i * 40, 320, 0, j >= 4 ? 1 : 0);
        });
        ALL.forEach(function (q, i) {
          var old = i < 3, w = b5 + (old ? 560 : 700 + i * 90); t.move(n + 's' + i, a5, a5 ? [[0, old ? NO : { y: 18, o: 0 }], [w, old ? NO : { y: 18, o: 0 }, t.OUT], [w + 280, ON]] : [[0, sum(j) ? ON : NO]]);
          for (var m = 0; m < 8; m++) I.fade(n + 'm' + i + m, a5 ? 1 : 0, x5 + m * 95 + i * 30, 160, .12, sum(j) ? 1 : .12); I.fade(n + 'e' + i, a5 ? 1 : 0, x5 + 860 + i * 30, 260, 0, sum(j) ? 1 : 0);
        });
      });
    };
    var go = {}; for (var j = 0; j < 8; j++) (function (j) { go[j] = function (mv) { sc.go(j, mv); rows(j, mv); }; })(j);
    return { s: s, bare: 1, go: go };
  };
})();

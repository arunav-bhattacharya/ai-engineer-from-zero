/* Step 1, the opening: a customer on the street with a chat below her phone, and the training examples of the small model as a high pile of 192. Then the pile shows its sentences: eight times the same one. The pile falls together to one thin layer, and the number block on it goes down from 192 to 24. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink, P = { x: 984, y: 420, rx: -12, ry: -11 }, INK = '#16233F', W = 384, H = 41, D = 132, BOT = 158;
  // Y(i) = the middle of layer i, from below. The number block stands on the layer n
  var Y = function (i) { return BOT - H / 2 - i * H; }, NH = 92, N = [0, 1, 2, 3, 4, 5, 6, 7], TY = Y(7) - H / 2 - NH / 2;
  var WORD = ['water', 'gas', 'phone', 'power', 'rent', 'internet', 'insurance', 'credit card'], REAL = ['Has the rent bill been paid?', 'Stop the gas payment please.', 'Did my payment go through?'];
  var shift = function (v, m) { var a = I.at(P, 0, v, 0), b = I.at(P, 0, 0, 0); return Object.assign({ x: a[0] - b[0], y: a[1] - b[1] }, m); };
  var slab = function (y, c) { return I.svg(I.box(P, W, H - 3, { c: c, d: D, r: 9, at: [0, y, 0] })); };
  var line = function (s, y) { return I.word(P, '<span style="white-space:nowrap">' + s + '</span>', y, 0, 24, '#fff'); };
  var lay = function (id, s) { return '<div class="a" id="' + id + '" style="inset:0">' + s + '</div>'; };
  // a question below the phone, with its tail at the upper left corner
  var ask = function (x, y, lines, o, z) { return t.part('<div class="a" style="left:' + x + 'px;top:' + y + 'px;padding:18px 26px 20px;border-radius:30px;background:' + t.face(t.KIND.me) + ';color:#fff;font-weight:650;letter-spacing:-.015em;font-size:' + z + 'px;line-height:1.24;white-space:nowrap;box-shadow:0 2px 4px rgba(28,58,120,.08),0 8px 20px rgba(28,58,120,.16)"><svg style="position:absolute;left:24px;top:-21px" width="38" height="24"><path d="M2 24 C6 12 6 6 2 0 C16 2 28 10 34 24 Z" fill="' + t.KIND.me[0] + '"/></svg><span class="t">' + lines.join('<br>') + '</span></div>', o, { from: 'scale(.6)', at: [x + 20, y - 20] }); };
  S[1] = function () {
    var s = t.light(), h = '', c = function (v) { return I.at(P, 0, v, 0); };
    s += I.room('d1p', 'customer-street', 'left', { on: 0, off: '6@dataset' }) + t.tag(436, 594, 'Customer', '', { on: 1, off: '6@dataset', wait: '@customer' });
    h += I.svg('<ellipse cx="1000" cy="583" rx="235" ry="11" fill="#5B7299" fill-opacity=".12"/>');
    h += N.map(function (i) { return I.piece('d1b' + i, c(Y(i)), slab(Y(i), i % 2 ? 'sky' : 'mist') + lay('d1u' + i, slab(Y(i), 'blue')) + lay('d1w' + i, line('Turn off autopay for ' + WORD[i], Y(i)))); }).join('');
    h += REAL.map(function (q, i) { return I.piece('d1r' + i, c(Y(i + 1)), slab(Y(i + 1), 'blue') + line(q, Y(i + 1))); }).join('');
    var num = function (c, n, w, id) { return I.svg(I.box(P, 260, NH - 4, { c: c, d: 92, r: 16, z: -20, at: [0, TY, 0] })) + '<div class="a"' + (id ? ' id="' + id + '"' : '') + ' style="inset:0">' + I.word(P, '<span style="font-size:52px;font-weight:700;letter-spacing:-.03em">' + n + '</span>&nbsp; ' + w, TY, -20, 28, '#fff') + '</div>'; };
    h += I.piece('d1n', c(TY), num('slate', '192', 'examples', 'd1k') + lay('d1c', num('clay', '24', 'sentences')));
    s += t.part('<div class="a" id="d1o" style="inset:0;transform-origin:984px 420px">' + h + '</div>', { on: 0 });
    s += ask(462, 356, ['Who added this fee', 'to my water bill?'], { on: 1, off: '6@dataset', wait: '@who' }, 28) + t.sheet(490, 466, 226, 106, 'Small AI model', { on: 2, off: '6@dataset', wait: '@model' }) + t.typing('d1d', 526, 530, { on: 2, off: '2@autopay', wait: '@reads' }) + t.words(522, 520, 38, ['Autopay'], { on: 2, off: '6@dataset', wait: '@autopay' }) + t.stamp(633, 566, 'Wrong', { on: 2, off: '6@dataset', wait: '@wrong' });
    s += t.note(1000, 604, 'Each one 8 times', { on: 5, off: 6, wait: '@eight' });
    s += t.name(84, 86, ['Dataset', 'engineering'], ['Good examples', 'for the training of a model'], { on: 6, wait: '@dataset' }, '@engineering', 100) + t.promise(92, 462, [['Real messages', '@messages'], ['Clean examples', '@good'], ['Measure if more help', '@measure']], 7);
    var no = { o: 0 }, here = {}, LOW = shift(7 * H);
    // blue: each example is correct; said: the sentences are to read; one: only one layer is left; real: three real messages lie on it
    function rest(o) {
      N.forEach(function (i) { t.move('d1b' + i, false, [[0, i && o.one ? no : here]]); I.fade('d1u' + i, 0, 0, 0, 0, o.blue ? 1 : 0); I.fade('d1w' + i, 0, 0, 0, 0, o.said ? 1 : 0); });
      REAL.forEach(function (_, i) { t.move('d1r' + i, false, [[0, o.real ? here : no]]); });
      t.move('d1n', false, [[0, o.real || !o.num ? no : o.one ? LOW : here]]); I.fade('d1c', 0, 0, 0, 0, o.one ? 1 : 0); I.fade('d1k', 0, 0, 0, 0, o.one ? 0 : 1); I.fade('d1pq', 0, 0, 0, 0, o.sad ? 1 : 0); t.move('d1o', false, [[0, o.real ? { y: -70 } : here]]);
    }
    var A = { sad: 1 }, B = { sad: 1, num: 1, blue: 1 }, C = Object.assign({ said: 1 }, B), E = Object.assign({ one: 1 }, C), F = Object.assign({ real: 1 }, E);
    return { s: s, bare: 1, go: {
      0: function () { rest({}); },
      1: function (mv) { rest({}); if (mv) t.sway('d1p', 38000, [[0, {}, 'ease-in-out'], [.5, { s: 1.035 }, 'ease-in-out'], [1, { s: 1.012 }]]); },
      2: function (mv) { rest(A); if (!mv) return; t.dots('d1d', mv, L(2, '@reads', 0), 1500); I.fade('d1pq', 1, L(2, '@wrong', 0), 380, 0, 1); },
      3: function (mv) { rest(B); if (!mv) return; t.move('d1n', true, t.drop({ x: 0, y: 0 }, L(3, '@hundred', -300), 620, 90)); N.forEach(function (i) { I.fade('d1u' + i, 1, L(3, '@each', 0) + i * 90, 260, 0, 1); }); },
      4: function (mv) { rest(C); if (mv) N.forEach(function (i) { I.fade('d1w' + i, 1, L(4, '@look', 0) + (7 - i) * 200, 260, 0, 1); }); },
      // the equal layers fall into the lowest one, the lowest first, and the number block rides down on them
      5: function (mv) { rest(E); if (!mv) return; var a = Math.max(0, L(5, '@twenty', -100)), m = 150, up = [[0, here], [a, here, 'linear']]; N.slice(1).forEach(function (i) { var q = [[0, here], [a, here, 'linear']]; for (var j = 1; j <= i; j++) q.push([a + j * m, shift(j * H), 'linear']); q.push([a + i * m + 50, Object.assign({}, shift(i * H), { o: 0 })]); t.move('d1b' + i, true, q); up.push([a + i * m, shift(i * H), i < 7 ? 'linear' : t.OUT]); }); up.push([a + 7 * m + 90, shift(7 * H - 7), t.IN], [a + 7 * m + 190, LOW]); t.move('d1n', true, up); I.fade('d1c', 1, a + 7 * m, 120, 0, 1); I.fade('d1k', 1, a + 7 * m, 100, 1, 0); },
      6: function (mv) { rest(F); if (!mv) return; t.move('d1n', true, [[0, LOW], [330, LOW, t.IO], [620, Object.assign({}, LOW, { y: LOW.y - 24, o: 0 })]]); var z = Math.max(0, L(6, '@dataset', 200)); t.move('d1o', true, [[0, here], [z, here, t.IO], [z + 900, { y: -70 }]]); REAL.forEach(function (_, i) { t.move('d1r' + i, true, t.drop({ x: 0, y: 0 }, L(6, '@repair', 0) + 400 + i * 420, 560, 110)); }); },
      7: function () { rest(F); }
    } };
  };
})();

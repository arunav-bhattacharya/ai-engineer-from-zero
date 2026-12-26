/* Step 1, the opening: six help pages stand on a table, one behind the other. In front of them stands the word of the customer: "rejected". Each page that does not have this word slips down behind the table and lies on the floor. The right page, "Payment declined", falls too.
   Then it comes back, in clay. At the end the page and the question stand together on the table, each with its list of numbers. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, I = k.ink, O = k.ok, INK = '#16233F', P = { x: 985, y: 330, rx: -4, ry: -13 };
  // the space of the table: its upper side lies at 64, the ground at 292. A page is 290 x 120, the page in front stands at V0, the next one is STEP higher
  var PW = 290, PH = 120, V0 = 4, STEP = 45, FALL = 540;
  // from the front to the back
  var PAGES = ['Change your PIN', 'Travel abroad', 'Freeze the card', 'Raise the limit', 'Order a new card', 'Payment declined'], KEY = 5;
  var on = function (n) { return O.to(P, [0, V0], [0, V0 - n * STEP]); }, TILT = [-2.5, 3, -1.5, 2.5, -3, 2], SIDE = [-6, 7, 2, -7, 6, 0];
  var low = function (i) { return O.to(P, [0, V0], [SIDE[i], 226 - i * 13], { rz: TILT[i] }); };
  S[1] = function () {
    var PAIR = 'customer-street', TAG = [508, 594], ASK = [430, 40], REPLY = [500, 158], CARD = [592, 190], THING = 0;   // stand-in for cu2-garden
    var s = t.light(), Q = { x: CARD[0], y: CARD[1], rx: 5, ry: -18 }, box = function (w, h, o) { return I.svg(I.box(P, w, h, o)); }, mid = function (u, v, z) { return I.at(P, u, v, z || 0); };
    var plate = function (c) { return I.svg(I.box(Q, 196, 124, { c: c, d: 10, r: 16 }) + I.box(Q, 196, 24, { c: 'navy', d: 1, r: 1, z: 1, at: [0, -30, 0] })); };
    var page = function (i) { var b = function (c) { return box(PW, PH, { c: c, d: 9, r: 14, at: [0, V0, 0] }); }; return I.piece('c1p' + i, mid(0, V0), b('white') + (i === KEY ? '<div class="a" id="c1b" style="inset:0;opacity:0">' + b('blue') + '</div><div class="a" id="c1c" style="inset:0;opacity:0">' + b('clay') + '</div>' : '') + '<div class="a" id="c1t' + i + '" style="inset:0">' + O.line(P, [0, V0 - 36], PAGES[i], { fs: 26, col: INK }) + '</div>' + (i === KEY ? '<div class="a" id="c1w" style="inset:0;opacity:0">' + O.line(P, [0, V0 - 36], PAGES[i], { fs: 26 }) + '</div>' : '')); };
    s += I.room('c1r', PAIR, 'left', { on: 0, off: '6@embedding' });
    s += t.part('<div class="a" style="inset:0;transform:translateX(' + THING + 'px)">' + I.svg('<ellipse cx="995" cy="632" rx="212" ry="11" fill="#5B7299" fill-opacity=".12"/>')
      + [-168, 168].map(function (u) { return box(16, 206, { c: 'white', d: 84, r: 6, z: 20, at: [u, 190, 0] }); }).join('')
      + PAGES.map(function (q, i) { return page(PAGES.length - 1 - i); }).join('')
      + box(376, 44, { c: 'steel', d: 96, r: 10, z: 52, at: [0, 86, 0] }) + O.line(P, [0, 86], 'Help pages', { z: 52, fs: 25, col: INK })
      + O.msg('c1n', P, [0, -30], 300, 58, '0.047 &nbsp; 0.083 &nbsp;…', { c: 'slate', d: 40, z: 40, fs: 26 }) + O.msg('c1q', P, [0, -30 + 0], 300, 58, 'My card got rejected', { c: 'blue', d: 40, z: 40, fs: 26 })
      + O.msg('c1m', P, [0, 33], 300, 58, '−0.010 &nbsp; 0.023 &nbsp;…', { c: 'slate', d: 40, z: 40, fs: 26 }) + O.msg('c1x', P, [0, 33], 300, 58, 'rejected', { c: 'blue', d: 40, z: 40, fs: 29 }) + '</div>', { on: 0 });
    s += t.part(I.piece('c1k', CARD, plate('blue') + '<div class="a" id="c1kc" style="inset:0;opacity:0">' + plate('clay') + '</div>' + O.line(Q, [-44, 34], 'Card', { fs: 27, z: 1 })), { on: 0, off: 2 });
    s += t.stamp(CARD[0] + 10, CARD[1] + 82, 'Refused', { on: 1, off: 2, wait: '@no' });
    s += t.tag(TAG[0], TAG[1], 'Customer', '', { on: 1, off: '6@embedding', wait: '@customer' });
    s += t.says(ASK[0], ASK[1], ['My card', 'got rejected'], { on: 2, off: '6@embedding', wait: '@my' }, { size: 30, tail: 34 });
    s += t.sheet(REPLY[0], REPLY[1] + 10, 250, 132, 'Card app', { on: 5, off: '6@embedding', wait: '@app' }, 1) + t.words(REPLY[0] + 32, REPLY[1] + 68, 44, ['0 results'], { on: 5, off: '6@embedding', wait: '@shows' });
    s += t.stamp(REPLY[0] + 96, REPLY[1] + 160, 'No help', { on: 5, off: '6@embedding', wait: '@without' });
    s += t.note(P.x + THING - 2, 196, 'The same meaning', { on: 4, off: '6@embedding', wait: '@same' });
    s += t.name(84, 104, ['Embeddings'], ['A list of numbers that stands', 'for the meaning of a text'], { on: 6, wait: '@embedding' }, '@list', 104);
    s += t.promise(92, 370, [['Text becomes numbers', '@becomes'], ['A search uses them', '@search'], ['See when it is wrong', '@wrong']], 7);
    var NO = null, X0 = {}, UP = on(0), TOP = O.to(P, [0, V0], [0, -109]), QUP = O.to(P, [0, -30], [0, -30]), Q0 = O.to(P, [0, -30], [0, 33]), ROOF = O.to(P, [0, -30], [0, -93]);
    // n: how many pages lie on the floor. key: 0 as the others, 1 back on the table in clay, 2 on top of the pile of numbers in blue. word: the word of the customer stands there. list: the numbers stand there
    function rest(n, key, word, list, sad, no) {
      var m = {}; PAGES.forEach(function (_, i) { m['c1p' + i] = i === KEY && key ? key > 1 ? TOP : UP : i < n ? low(i) : on(i - n); });
      m.c1x = word ? X0 : NO; m.c1q = list ? QUP : NO; m.c1m = list ? X0 : NO; m.c1n = list ? ROOF : NO; m.c1k = X0;
      O.rest(m, { c1rq: sad ? 1 : 0, c1c: key === 1 ? 1 : 0, c1b: key === 2 ? 1 : 0, c1w: key ? 1 : 0, c1kc: no ? 1 : 0 }); PAGES.forEach(function (_, i) { I.fade('c1t' + i, 0, 0, 0, 0, i && i < n ? 0 : 1); });   // in the pile only the page in front shows its title
    }
    return { s: s, bare: 1, go: {
      0: function () { rest(0); },
      1: function (mv) { rest(0, 0, 0, 0, 0, 1); if (!mv) return; t.sway('c1r', 38000, [[0, {}, 'ease-in-out'], [.5, { s: 1.035 }, 'ease-in-out'], [1, { s: 1.012 }]]); O.flip('c1k', L(1, '@no', -160), X0, 1); },
      2: function (mv) { rest(0, 0, 1, 0, 0, 1); if (!mv) return; var a = L(2, '@rejected', 0), f = { x: ASK[0] + 130 - mid(0, 33, 40)[0], y: ASK[1] + 76 - mid(0, 33, 40)[1], s: .8 }; t.move('c1x', true, [[0, Object.assign({ o: 0 }, f)], [a, Object.assign({ o: 0 }, f)], [a + 140, f, t.IO], [a + 950, X0]]); },
      3: function (mv) {
        rest(6, 0, 1); if (!mv) return; var a0 = L(3, '@looks', 0), a1 = L(3, '@past', -100), g = (a1 - a0) / 5, A = PAGES.map(function (_, i) { return a0 + g * i; }), W = [[0, X0]];
        PAGES.forEach(function (_, i) {
          var K = [[0, on(i)]], j, q = low(i); for (j = 0; j < i; j++) K.push([A[j] + 170, on(i - j), t.IO], [A[j] + Math.min(560, g - 60), on(i - j - 1)]);
          K.push([A[i], UP, t.IN], [A[i] + FALL, q, t.OUT], [A[i] + FALL + 80, Object.assign({}, q, { y: q.y - 8 }), t.IN], [A[i] + FALL + 160, q]); t.move('c1p' + i, true, K); if (i) I.fade('c1t' + i, 1, A[i] + 260, 240, 1, 0);
          W.push([A[i] - 170, X0, t.IO], [A[i], { y: -13 }, t.IO], [A[i] + 220, X0]);
        });
        t.move('c1x', true, W);
      },
      4: function (mv) { rest(6, 1, 1); if (!mv) return; var a = L(4, '@page', -100), p = low(KEY); t.move('c1p' + KEY, true, [[0, p], [a, p, t.IO], [a + 800, Object.assign({}, UP, { y: UP.y - 12 }), t.IO], [a + 1050, UP]]); I.fade('c1c', 1, a + 200, 400, 0, 1); I.fade('c1w', 1, a + 150, 300, 0, 1); O.nod('c1x', L(4, '@same', -100), X0); },
      5: function (mv) { rest(6, 1, 1, 0, 1); if (mv) I.fade('c1rq', 1, L(5, '@no', 0), 380, 0, 1); },
      6: function (mv) {
        rest(6, 2, 0, 1, 1); if (!mv) return; var a = L(6, '@embedding', 100), b = L(6, '@list', -100);
        // the word becomes the whole question; then both texts get up, and a list of numbers comes under each of them
        t.move('c1x', false, [[0, X0]]); O.steps('c1x', [[0, 1], [a, 1], [a + 260, 0]]); I.fade('c1b', 1, a, 400, 0, 1); O.steps('c1c', [[0, 1], [a + 400, 1], [a + 401, 0]]);
        t.move('c1q', true, [[0, Object.assign({ o: 0 }, Q0)], [a, Object.assign({ o: 0 }, Q0)], [a + 260, Q0], [b - 100, Q0, t.IO], [b + 600, QUP]]); t.move('c1p' + KEY, true, [[0, UP], [b - 100, UP, t.IO], [b + 600, TOP]]);
        [['c1n', ROOF, 0], ['c1m', X0, 220]].forEach(function (q) { O.enter(q[0], b + 420 + q[2], q[1], { dx: 110, dy: 0 }); });
      },
      7: function (mv) { rest(6, 2, 0, 1, 1); if (!mv) return; O.nod('c1q', L(7, '@search', -100), QUP, 8); }
    } };
  };
})();

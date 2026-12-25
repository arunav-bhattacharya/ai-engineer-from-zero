/* Step 1, the opening: the messages of a chat stand in a row as thick cards. A reader of glass goes along the full row, again from the first card for each new question. The first card turns to clay, the counter runs, and the invoice comes. Then the name of the topic and the promise. */
(function () {
  var k = KIT, S = k.S, t = k.studio, L = k.when, CW = 122, CH = 176, D = 16, MAXN = 10, STEP = 60;
  var P0 = { x: 960, y: 318, z: -220, ry: 66, rx: 2, s: .96 }, P = { x: 930, y: 306, ry: 36, rx: 2, s: 1 }, TURN = -17;
  var KATE = Object.assign({}, k.CAST.Kate, { pose: 'type' }), HERE = { x: 184, y: 1000, z: 9.4 }, WHITE = ['#FFFFFF', '#FDFEFF', '#EEF3FB', '#B4C4DF', '#1B2438'];
  var N = ['0', '1,300', '3,200', '5,700', '21,700', '55,200', '140,000'], NH = 62;
  function card(id, c, name, pale) { var i, s = '<div class="a d3" id="' + id + '" style="left:' + -CW / 2 + 'px;top:' + -CH / 2 + 'px;width:' + CW + 'px;height:' + CH + 'px;border-radius:20px">'; for (i = D; i > 0; i -= 2) s += '<div class="lay" style="background:' + c[3] + ';transform:translateZ(' + -i + 'px)"></div>';
    return s + '<div class="lay" style="background:' + t.face(c) + ';box-shadow:inset 0 0 0 1.3px ' + (c === WHITE ? 'rgba(150,170,205,.55)' : 'rgba(255,255,255,.3)') + '"></div><div class="a" style="inset:0;color:' + c[4] + '">' + (name ? '<div class="a t" style="left:14px;top:14px;font-size:24px;font-weight:700;white-space:nowrap;letter-spacing:-.02em">' + name + '</div>' : '') + [84, 70, 90, 52, 78].slice(name ? 1 : 0).map(function (w, i) { return '<div class="a" style="left:16px;top:' + ((name ? 60 : 30) + i * 26) + 'px;width:' + w + 'px;height:10px;border-radius:5px;background:' + pale + '"></div>'; }).join('') + '</div></div>'; }
  // the reader: an open frame of blue glass, so that you see the card in it
  function reader(id, w, h) { var i, s = '<div class="a d3" id="' + id + '" style="left:' + -w / 2 + 'px;top:' + -h / 2 + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:34px">'; for (i = 34; i > 0; i -= 2) s += '<div class="lay" style="border:11px solid ' + (i > 30 ? '#8FB1E8' : 'rgba(126,164,228,.5)') + ';transform:translateZ(' + -i + 'px)"></div>'; return s + '<div class="lay" style="background:linear-gradient(120deg,rgba(255,255,255,.30),rgba(118,167,240,.14) 45%,rgba(118,167,240,.20))"></div><div class="lay" style="border:11px solid #6E9FEA;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6)"></div><div class="lay" style="inset:2px;border:2px solid rgba(255,255,255,.65);border-radius:32px"></div></div>'; }
  S[1] = function () {
    var ME = t.KIND.me, HOT = t.KIND.hot, s = t.light(), i, C = '';
    for (i = 0; i < MAXN; i++) C += i ? card('c1m' + i, i % 2 ? ME : WHITE, '', i % 2 ? 'rgba(255,255,255,.45)' : '#D5E0F1') : card('c1m0', WHITE, 'Line 1', '#D5E0F1');
    s += t.person('c1p', KATE, { on: 0, off: 6 }, HERE) + t.person('c1q', Object.assign({}, KATE, { mood: 'sad' }), { on: 4, off: 6, wait: '@four' }, HERE) + t.tag(84, 604, 'Kate', 'developer', { on: 1, off: 6, wait: '@kate' });
    s += t.scene('<div class="a" id="c1z"></div>' + t.shade('c1f', 700, 90, .15) + C + card('c1k', HOT, 'Line 1', 'rgba(255,255,255,.45)') + reader('c1w', 158, 218), { on: 0 }, 'c1c');
    s += t.from(398, 66, 'Customer', ['Where is my tea?'], { on: 1, off: 4, wait: '@chat' }, { size: 28 });
    s += t.part('<div class="a t" style="left:' + (P.x - 200) + 'px;top:478px;width:400px;text-align:center;font-size:25px;font-weight:600;color:#66728C">Tokens that the model read</div><div class="a" style="left:' + (P.x - 200) + 'px;top:508px;width:400px;height:' + NH + 'px;overflow:hidden"><div class="a" id="c1n" style="left:0;top:0;width:400px;text-align:center;font-weight:750;font-size:54px;letter-spacing:-.03em;line-height:' + NH + 'px;color:#111A2E">' + N.map(function (q) { return '<div style="height:' + NH + 'px">' + q + '</div>'; }).join('') + '</div></div>', { on: 1, off: 6, wait: '@reads' }, { from: 'translateY(12px)' });
    s += t.sheet(344, 78, 286, 204, 'Invoice', { on: 4, off: 6, wait: '@month' }) + t.words(376, 144, 66, ['$400'], { on: 4, off: 6, wait: '@invoice' }) + t.part('<div class="a t" style="left:378px;top:222px;font-size:24px;font-weight:500;color:#66728C">Plan: $100</div>', { on: 4, off: 6, wait: '@plan' }) + t.stamp(506, 56, '4 times', { on: 4, off: 6, wait: '@four' });
    s += t.sheet(340, 314, 256, 118, 'A customer waits', { on: 5, off: 6, wait: '@customers' }) + t.typing('c1d', 374, 388, { on: 5, off: 6, wait: '@wait' });
    s += t.name(84, 44, ['Cost,', 'latency,', 'caching'], ['What you pay, how long you wait,', 'and how to keep finished work'], { on: 6, wait: '@cost' }, '@latency', 92);
    s += t.promise(92, 478, [['What you pay for', '@pay'], ['How a cache cuts the price', '@cache'], ['What breaks it', '@breaks']], 7);
    var hide = [0, { x: 0, y: 0, o: 0 }], X = function (i) { return -270 + i * STEP; };
    var at = function (Q, i, up, more) { var q = t.on(Q, { x: X(i), y: -(up || 0), z: 0 }); q.ry = TURN + (Q.ry - P.ry) * .6; return Object.assign(q, more); }, eye = function (Q, x) { var q = t.on(Q, { x: x, y: -4, z: 12 }); q.ry = TURN + (Q.ry - P.ry) * .6; return q; };
    var L0 = -372, END = function (n) { return X(n - 1) + 2; }, foot = function (Q) { return { x: Q.x + 10, y: 442, z: -120, s: Q.s }; };
    function rest(Q, n, m, hot, x) { for (var i = 0; i < MAXN; i++) t.move('c1m' + i, false, [i < n && !(hot && !i) ? [0, at(Q, i)] : hide]); t.move('c1k', false, [hot ? [0, at(Q, 0)] : hide]); t.move('c1w', false, [[0, eye(Q, x === undefined ? END(n) : x)]]); t.move('c1f', false, [[0, foot(Q)]]); t.move('c1n', false, [[0, { y: -m * NH }]]); }
    // the passes of the reader. list: [start ms, length ms, cards]; born: { card: ms }; each card moves up when the reader is over it
    function passes(list, born, from, hotAt) {
      var K = [], i, e = [[0, eye(P, from)]]; for (i = 0; i < MAXN; i++) K.push(born[i] !== undefined ? [[0, at(P, i, -60, { o: 0 })], [born[i], at(P, i, 90, { o: 0 }), t.OUT], [born[i] + 420, at(P, i)]] : [[0, at(P, i)]]);
      list.forEach(function (p) { var T = p[0], len = p[1], n = p[2], a = END(n) - L0; e.push([T - 260, e[e.length - 1][1], t.IO], [T, eye(P, L0)], [T + len, eye(P, END(n))]); for (i = 0; i < n; i++) { var h = T + len * (X(i) - L0) / a, q = K[i], z = q[q.length - 1][0], u = Math.min(150, len / n * 1.3); if (h - u > z) q.push([h - u, at(P, i), t.OUT], [h, at(P, i, 20), t.IO], [h + u, at(P, i)]); } });
      t.move('c1w', true, e); K.forEach(function (q, i) { if (q.length < 2) return; if (!i && hotAt) { var j = q.filter(function (z) { return z[0] < hotAt; }).length; t.move('c1m0', true, q.slice(0, j).concat([[hotAt + 300, at(P, 0)], [hotAt + 301, { x: -3000, y: 0 }]])); t.tint('c1z', 'c1k', q, hotAt, 280); } else t.move('c1m' + i, true, q); });
    }
    function count(mv, list) { var q = [[0, { y: -list[0][1] * NH }]]; list.slice(1).forEach(function (z) { q.push([z[0], { y: q[q.length - 1][1].y }, t.IO], [z[0] + 380, { y: -z[1] * NH }]); }); t.move('c1n', mv, q); }
    return { s: s, bare: 1, go: {
      0: function () { rest(P0, 2, 0, 0, L0); },
      1: function (mv) {
        rest(P, 2, 1); if (!mv) return; var r = Math.max(2300, L(1, '@reads', 0)), Q = function (f) { var e = 1 - Math.pow(1 - f, 2.4), q = {}; ['x', 'y', 'z', 'ry', 'rx', 's'].forEach(function (c) { q[c] = (P0[c] || 0) + ((P[c] || 0) - (P0[c] || 0)) * e; }); return q; }, turn = [0, .2, .4, .6, .8, 1];
        [0, 1].forEach(function (i) { var h = r + 700 * (X(i) - L0) / (END(2) - L0); t.move('c1m' + i, true, turn.map(function (f) { return [1600 * f, at(Q(f), i)]; }).concat([[h - 150, at(P, i), t.OUT], [h, at(P, i, 20), t.IO], [h + 170, at(P, i)]])); });
        t.move('c1w', true, turn.map(function (f) { return [1600 * f, eye(Q(f), L0)]; }).concat([[r, eye(P, L0)], [r + 700, eye(P, END(2))]])); t.move('c1f', true, [[0, foot(P0), t.OUT], [1600, foot(P)]]); count(true, [[0, 0], [r + 300, 1]]);
        t.sway('c1c', 36000, [[0, { ry: 0 }, 'ease-in-out'], [.5, { ry: -4, x: 6 }, 'ease-in-out'], [1, { ry: 1.5 }]]); ['c1p', 'c1q'].forEach(function (id) { t.sway(id, 36000, [[0, {}, 'ease-in-out'], [.3, { s: 1.025, x: -4 }, 'ease-in-out'], [.62, { x: 3 }, 'ease-in-out'], [1, {}]]); });
      },
      2: function (mv) { rest(P, 4, 2); if (!mv) return; var a = L(2, '@new', -150), r = Math.max(a + 1000, L(2, '@reads', 0)); passes([[r, 1700, 4]], { 2: a, 3: a + 260 }, END(2)); count(true, [[0, 1], [r + 1100, 2]]); },
      3: function (mv) {
        rest(P, 10, 6, 1); if (!mv) return; var h = L(3, '@first', 0);
        passes([[900, 800, 5], [2100, 800, 7], [3300, 800, 9], [4500, 850, 10]], { 4: 200, 5: 1500, 6: 1650, 7: 2700, 8: 2850, 9: 3900 }, END(4), h); count(true, [[0, 2], [1300, 3], [2500, 4], [3700, 5], [4900, 6]]);
      },
      4: function () { rest(P, 10, 6, 1); }, 5: function (mv) { rest(P, 10, 6, 1); t.dots('c1d', mv, L(5, '@wait', 0) * k.RATE, 2600); },
      6: function () { rest(P, 10, 6, 1); }, 7: function (mv) { rest(P, 10, 6, 1); var a = L(7, '@breaks', -100), q = at(P, 0); t.move('c1k', mv, [[0, q], [a, q, t.OUT], [a + 300, at(P, 0, 26), t.IO], [a + 800, q]]); }
    } };
  };
})();

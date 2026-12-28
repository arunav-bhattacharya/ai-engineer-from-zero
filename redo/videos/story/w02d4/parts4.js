/* The calculations of steps 6 to 10, 12, 15 to 20 and 22. One table with three topics stays at the same place (steps 6 to 10); its products stand below their columns, the sum at the right. All numbers: labs/w02/embedding_steps.py */
(function () {
  var k = KIT, h = k.work, KP = h.KP, n = k.nums, C = n.C, part = k.part, text = k.text, L = k.when, bold = 'font-weight:650', B = { s: bold }, SIGN = bold + ';font-size:28px;fill:#4A5876';
  var W = function (s, w, d) { return (typeof w === 'number' ? w : L(s, w, 0)) + (d || 0); };
  var e = k.e4 = {
    B: B, bold: bold, W: W,
    Q: C.blue, SHORT: C.teal, LONG: '#6B7B96', ANS: '#8FB0E8',
    TOP: [{ t: 'Payment', w: 110, c: C.teal }, { t: 'Login', w: 110, c: C.ochre }, { t: 'Food', w: 110, c: C.violet }],
    // the table: N topics, the rows; the last row is the question
    topics: function (N, rows) {
      var T = n.table({ x: 96, y: 112, w: 320 + N * 150, head: 58, rh: 66, cols: [{ t: 'Text', x: 24 }].concat(e.TOP.slice(0, N).map(function (q, i) { return Object.assign({ x: 330 + i * 150 }, q); })), rows: rows }), R = 96 + 320 + N * 150, bx = R + 104, yE = 430, yR = 504;
      T.right = R; T.bx = bx;
      T.base = function (o, hl) { return T.sheet(o) + part('<rect class="own" x="106" y="' + (T.Y(2) - 30) + '" width="' + (R - 116) + '" height="60" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2"/>', KP(o)) + T.names(o, hl); };
      T.row = function (r, v, o, z) { return v.map(function (q, i) { return T.soft(r, i + 1, q, typeof o === 'function' ? o(i) : o, z || 1); }).join(''); };
      // the two numbers that come together have a light: t = [sentence, word, end]
      T.pair = function (r, c, on, wait, off) { var o = { on: on, wait: wait, off: off }; return T.ring(r, c, o) + T.ring(2, c, o); };
      // one product below its column. a = question, b = page, we, wr = the words of the calculation and of the result
      T.prod = function (c, a, b, v, on, we, wr, off) { var x = T.mid(c); return part(text(x, yE + 9, a + ' × ' + b, { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: on, off: off, wait: we })) + h.ar('M' + x + ',' + (yE + 20) + ' V' + (yR - 36), [x, yR - 26], { on: on, off: off, wait: wr }, '#8DA3C4', { a: 90 }) + part('<rect class="hl" x="' + (x - 61) + '" y="' + (yR - 26) + '" width="122" height="52" rx="13"/>' + n.soft(x - 55, yR, 110, v, e.TOP[c - 1].c, 1), KP({ on: on, off: off, wait: wr })); };
      T.sum = function (v, on, wa, wr, off, q) { var s = ''; for (var i = 1; i < N; i++) s += part(text(T.mid(i) + 75, yR + 10, '+', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wa })); return s + part(text(R + 14, yR + 10, '=', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wr })) + (q ? e.open(bx, yR, { on: q[0], wait: q[1], off: on + wr }) : '') + e.big(bx, yR, v, { on: on, off: off, now: [on + wr], wait: wr }); };
      T.rules = function (now1, now2, w1, w2) { return h.ltag('1. Multiply', 96, yE, { on: w1 ? 1 : 0, now: now1, wait: w1 || 0 }) + h.ltag('2. Add the points', 96, yR, { on: w2 ? 1 : 0, now: now2, wait: w2 || 0 }); };
      T.pts = function (r, v, o) { return e.big(bx, T.Y(r), v, o, 1); };
      T.ptsHead = function (t, o) { return part(text(bx, 150, t, { a: 'middle', s: bold }), KP(o)); };
      T.ptsAsk = function (r, o) { return e.open(bx, T.Y(r), o, 1); };
      return T;
    },
    big: function (x, y, v, o, low) { var H = low ? 46 : 60; return part('<rect class="hl" x="' + (x - 56) + '" y="' + (y - H / 2 - 6) + '" width="112" height="' + (H + 12) + '" rx="15"/><rect class="sheet" x="' + (x - 50) + '" y="' + (y - H / 2) + '" width="100" height="' + H + '" rx="11"/>' + text(x, y + 10, v, { a: 'middle', s: bold + ';font-size:' + (low ? 26 : 30) + 'px' }), KP(o)); },
    open: function (x, y, o, low, wd) { var H = low ? 42 : 56, q = wd || 96; return part('<rect class="own" x="' + (x - q / 2) + '" y="' + (y - H / 2) + '" width="' + q + '" height="' + H + '" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x, y + 10, '?', { a: 'middle', s: bold + ';font-size:28px' }), KP(o)); },
    // one calculation in a line: the text ends at x + ew, the result stands after it. o1, o2 = the times of the two
    ex: function (x, y, s, v, c, o1, o2, ew, cw) { ew = ew || 94; cw = cw || 54; return part(text(x + ew, y + 8.4, s + ' =', { a: 'end', s: bold }), KP(o1)) + part('<rect class="hl" x="' + (x + ew + 4) + '" y="' + (y - 26) + '" width="' + (cw + 12) + '" height="52" rx="13"/>' + n.chip(x + ew + 10, y, cw, v, c), KP(Object.assign({ now: [o2.on + (typeof o2.wait === 'string' ? o2.wait : '')].filter(function (q) { return /@/.test(q); }) }, o2))); },
    dot: function (p, c, o, ring) { return part('<circle class="own" cx="' + p[0] + '" cy="' + p[1] + '" r="9.500" fill="' + (ring ? '#fff' : c) + '" stroke="' + (ring ? c : '#fff') + '" stroke-width="' + (ring ? 5 : 2.5) + '"/>', KP(o)); },
    dash: function (d, c, o) { return part('<path class="own" d="' + d + '" stroke="' + c + '" stroke-width="3" stroke-dasharray="7 7" fill="none"/>', KP(o)); },
    // the scale of the score from 0 to 1
    scale: function (x, y, w, o) { return part('<rect x="' + x + '" y="' + (y - 5) + '" width="' + w + '" height="10" rx="5" fill="#D6DEEC"/><path d="M' + x + ',' + (y - 13) + ' v26 M' + (x + w) + ',' + (y - 13) + ' v26" stroke="#8793AC" stroke-width="2.400"/>' + text(x, y + 40, '0', { a: 'middle', s: bold }) + text(x + w, y + 40, '1', { a: 'middle', s: bold }) + text(x - 26, y + 8.4, 'Score', { a: 'end', s: bold }), KP(o)); },
    mark: function (x, y, w, v, t, o) { var X = x + w * v; return part('<path d="M' + X + ',' + (y - 9) + ' l-9,-15 h18 Z" fill="' + k.NAVY + '"/>' + k.label(X, y - 47, t), o); }
  };
})();

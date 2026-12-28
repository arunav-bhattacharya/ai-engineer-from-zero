/* The calculations of steps 7 to 9 and 14 to 17. Steps 7 to 9 use one pair of cards (two pages, one question) at the same place, steps 15 to 17 one table with three numbers.
   A fee is always teal, a card ochre, the question blue. All numbers: labs/w05/two_models_steps.py */
(function () {
  var k = KIT, h = k.work, KP = h.KP, n = k.nums, C = n.C, part = k.part, text = k.text, L = k.when, bold = 'font-weight:650', B = { s: bold }, SIGN = bold + ';font-size:28px;fill:#4A5876', GREY = '#6B7B96';
  var e = k.v5 = {
    B: B, bold: bold, GREY: GREY, FEE: C.teal, CARD: C.ochre, M: { a: 'middle', s: bold },
    big: function (x, y, v, o, low) { var H = low ? 46 : 60; return part('<rect class="hl" x="' + (x - 56) + '" y="' + (y - H / 2 - 6) + '" width="112" height="' + (H + 12) + '" rx="15"/><rect class="sheet" x="' + (x - 50) + '" y="' + (y - H / 2) + '" width="100" height="' + H + '" rx="11"/>' + text(x, y + 10, v, { a: 'middle', s: bold + ';font-size:' + (low ? 26 : 30) + 'px' }), KP(o)); },
    open: function (x, y, o, low, wd) { var H = low ? 42 : 56, q = wd || 96; return part('<rect class="own" x="' + (x - q / 2) + '" y="' + (y - H / 2) + '" width="' + q + '" height="' + H + '" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x, y + 10, '?', { a: 'middle', s: bold + ';font-size:28px' }), KP(o)); },
    // one calculation in a line: the text ends at x + ew, the result stands after it. o1, o2 = the times of the two
    ex: function (x, y, s, v, c, o1, o2, ew, cw) { ew = ew || 94; cw = cw || 54; return part(text(x + ew, y + 8.4, s + ' =', { a: 'end', s: bold }), KP(o1)) + part('<rect class="hl" x="' + (x + ew + 4) + '" y="' + (y - 26) + '" width="' + (cw + 12) + '" height="52" rx="13"/>' + n.chip(x + ew + 10, y, cw, v, c), KP(Object.assign({ now: [o2.on + (typeof o2.wait === 'string' ? o2.wait : '')].filter(function (q) { return /@/.test(q); }) }, o2))); },
    dash: function (d, c, o) { return part('<path class="own" d="' + d + '" stroke="' + c + '" stroke-width="3" stroke-dasharray="7 7" fill="none"/>', KP(o)); },
    ring: function (x, y, w, H, o) { return part('<rect class="own" x="' + x + '" y="' + y + '" width="' + w + '" height="' + H + '" rx="13" fill="none" stroke="#4680DB" stroke-width="4"/>', KP(o)); },
    pt: function (s, x, y, o, f) { return part(text(x, y, s, f || B), KP(o)); },
    // the products below their columns and the sum in the score column. xs = the middle of each column, bx = the score column
    calc: function (xs, bx, yE, yR) {
      return {
        prod: function (c, a, b, v, col, on, we, wr, off) { var x = xs[c]; return part(text(x, yE + 9, a + ' × ' + b, { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: on, off: off, wait: we })) + h.ar('M' + x + ',' + (yE + 20) + ' V' + (yR - 36), [x, yR - 26], { on: on, off: off, wait: wr }, '#8DA3C4', { a: 90 }) + part('<rect class="hl" x="' + (x - 56) + '" y="' + (yR - 26) + '" width="112" height="52" rx="13"/>' + n.chip(x - 50, yR, 100, v, col), KP({ on: on, off: off, wait: wr })); },
        sum: function (v, on, wa, wr, off, N) { var s = '', i; for (i = 1; i < (N || xs.length); i++) s += part(text((xs[i - 1] + xs[i]) / 2, yR + 10, '+', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wa })); return s + part(text(bx - 76, yR + 10, '=', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wr })) + e.big(bx, yR, v, { on: on, off: off, now: [on + wr], wait: wr }); },
        rules: function (now1, now2, on, w1, w2, off) { return h.ltag('1. Multiply', 96, yE, { on: on, off: off, now: now1, wait: w1 || 0 }) + h.ltag('2. Add the points', 96, yR, { on: on, off: off, now: now2, wait: w2 || 0 }); }
      };
    },
    // the two cards of steps 7 to 9
    duo: function () {
      var col = function (t) { return [{ t: t, x: 24 }, { t: '', x: 330, w: 110 }, { t: '', x: 480, w: 110 }]; };
      var P = n.table({ x: 96, y: 112, w: 620, head: 54, rh: 58, cols: col('Pages'), rows: ['Late fee page', 'Debit card page'] }), Q = n.table({ x: 96, y: 312, w: 620, head: 50, rh: 58, cols: col('Question'), rows: ['Can I skip the late fee?'] }), bx = 820, T = { P: P, Q: Q, bx: bx };
      T.base = function (hp, hq) { return P.sheet({ on: 0 }) + Q.sheet({ on: 0 }) + part('<rect class="own" x="106" y="' + (Q.Y(0) - 27) + '" width="600" height="54" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2"/>', KP({ on: 0 })) + P.names({ on: 0 }, hp) + Q.names({ on: 0 }, [hq || []]); };
      // the title of a card: whose numbers, and the topic of each number
      T.head = function (t, name, one, two, o, o1, o2) { return t.head(0, o, name) + t.head(1, o1 || o, one) + t.head(2, o2 || o1 || o, two); };
      T.cell = function (t, r, c, v, fill, o) { return part(n.chip(t.X(c), t.Y(r), 110, v, fill), KP(o)); };
      T.pair = function (r, c, on, wait, off) { var o = { on: on, wait: wait, off: off }; return P.ring(r, c, o) + Q.ring(0, c, o); };
      T.ptsHead = function (o) { return part(text(bx, 147, 'Score', e.M), KP(o)); };
      T.pts = function (r, v, o) { return e.big(bx, P.Y(r), v, o, 1); };
      T.ask = function (r, o) { return e.open(bx, P.Y(r), o, 1); };
      T.K = e.calc([P.mid(1), P.mid(2)], bx, 476, 548);
      // what each number of a model says, at the right
      T.model = function (y, name, c, one, two, o, o1, o2, now) { return h.paper(912, y, 272, 172, name, c, Object.assign({ now: now || [] }, o)) + [[one, o1], [two, o2]].map(function (q, i) { var v = y + 92 + i * 50; return part(text(936, v + 8.2, 'Number ' + (i + 1)), KP(o)) + part('<rect class="hl" x="1062" y="' + (v - 25) + '" width="108" height="50" rx="12"/>' + n.chip(1067, v, 98, q[0], q[0] === 'Fee' ? C.teal : C.ochre), KP(q[1])); }).join(''); };
      T.modelAsk = function (y, i, o) { return e.open(1116, y + 92 + i * 50, o, 1, 98); };
      return T;
    },
    // the table of steps 15 to 17. cut: the third number is gone
    three: function () {
      var c = [250, 385, 520, 662], T = n.table({ x: 96, y: 112, w: 786, rh: 60, cols: [{ t: 'Text', x: 24 }].concat([1, 2, 3].map(function (i) { return { t: 'Number ' + i, x: c[i - 1], w: 100, c: GREY }; }), [{ t: 'Length', x: c[3], w: 100, c: C.navy }]), rows: ['Late fee page', 'Debit card page', 'The question'] }), bx = 960;
      T.bx = bx; T.base = function (o, hl, cols) { return T.sheet(o) + (cols || '') + part('<rect class="own" x="106" y="' + (T.Y(2) - 28) + '" width="766" height="56" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2"/>', KP(o)) + T.names(o, hl); };
      T.num = function (r, i, v, o) { return T.soft(r, i, v, o, 1); };
      T.pair = function (r, i, on, wait, off) { var o = { on: on, wait: wait, off: off }; return T.ring(r, i, o) + T.ring(2, i, o); };
      T.ptsHead = function (o) { return part(text(bx, 149, 'Score', e.M), KP(o)); };
      T.pts = function (r, v, o) { return e.big(bx, T.Y(r), v, o, 1) + part(n.bar(bx + 66, T.Y(r), 150, +v, r ? C.ochre : C.teal, 22), KP(Object.assign({}, o, { now: [] }))); };
      T.open = function (r, o) { return e.open(bx, T.Y(r), o, 1); };
      T.gone = function (o) { return T.head(3, o, 'Cut') + [0, 1, 2].map(function (r) { return part('<rect class="own" x="' + T.X(3) + '" y="' + (T.Y(r) - 19) + '" width="100" height="38" rx="9" fill="none" stroke="#B9C1D0" stroke-width="2" stroke-dasharray="5 6"/>', KP(o)); }).join(''); };
      T.K = e.calc([T.mid(1), T.mid(2), T.mid(3)], bx, 420, 490);
      return T;
    },
    // the two arrows of steps 16 and 17
    plane: function (o) { var P = n.plane(940, 580, 180, 1, o); return { s: P.s, late: function (a, q) { return P.arrow(a, 0, C.teal, q) + part(text(940, 636, 'Late fee page', B), KP(q)); }, card: function (q) { return P.arrow(.8, .6, C.ochre, q) + part(text(1184, 454, 'Debit card page', { a: 'end', s: bold }), KP(q)); } }; }
  };
})();

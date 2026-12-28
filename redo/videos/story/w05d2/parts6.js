/* The calculations of steps 5, 6, 11 and 16. Three topics of the runbook: check = blue, restart = teal, call = violet, as the three parts of the page in the other steps. All numbers: labs/w05/chunk_steps.py */
(function () {
  var k = KIT, h = k.work, KP = h.KP, n = k.nums, C = n.C, part = k.part, text = k.text, bold = 'font-weight:650', B = { s: bold }, SIGN = bold + ';font-size:28px;fill:#4A5876';
  var e = k.c6 = {
    B: B, bold: bold, GREY: '#6B7B96', M: { a: 'middle', s: bold }, TOP: [{ t: 'Check', c: '#5E7FB5' }, { t: 'Restart', c: C.teal }, { t: 'Call', c: C.violet }],
    big: function (x, y, v, o, low) { var H = low ? 46 : 60; return part('<rect class="hl" x="' + (x - 56) + '" y="' + (y - H / 2 - 6) + '" width="112" height="' + (H + 12) + '" rx="15"/><rect class="sheet" x="' + (x - 50) + '" y="' + (y - H / 2) + '" width="100" height="' + H + '" rx="11"/>' + text(x, y + 10, v, { a: 'middle', s: bold + ';font-size:' + (low ? 26 : 30) + 'px' }), KP(o)); },
    open: function (x, y, o, low, wd) { var H = low ? 42 : 56, q = wd || 96; return part('<rect class="own" x="' + (x - q / 2) + '" y="' + (y - H / 2) + '" width="' + q + '" height="' + H + '" rx="11" fill="#EAF1FD" stroke="#4680DB" stroke-width="2" stroke-dasharray="6 5"/>' + text(x, y + 10, '?', { a: 'middle', s: bold + ';font-size:28px' }), KP(o)); },
    // one calculation in a line: the text ends at x + ew, the result stands after it. o1, o2 = the times of the two
    ex: function (x, y, s, v, c, o1, o2, ew, cw) { ew = ew || 94; cw = cw || 54; return part(text(x + ew, y + 8.4, s + ' =', { a: 'end', s: bold }), KP(o1)) + part('<rect class="hl" x="' + (x + ew + 4) + '" y="' + (y - 26) + '" width="' + (cw + 12) + '" height="52" rx="13"/>' + n.chip(x + ew + 10, y, cw, v, c), KP(Object.assign({ now: [o2.on + (typeof o2.wait === 'string' ? o2.wait : '')].filter(function (q) { return /@/.test(q); }) }, o2))); },
    pt: function (s, x, y, o, f) { return part(text(x, y, s, f || B), KP(o)); },
    // the products below their columns and the sum in the score column
    calc: function (xs, bx, yE, yR) {
      return {
        prod: function (c, a, b, v, col, on, we, wr, off) { var x = xs[c]; return part(text(x, yE + 9, a + ' × ' + b, { a: 'middle', s: bold + ';font-size:26px' }), KP({ on: on, off: off, wait: we })) + h.ar('M' + x + ',' + (yE + 20) + ' V' + (yR - 36), [x, yR - 26], { on: on, off: off, wait: wr }, '#8DA3C4', { a: 90 }) + part('<rect class="hl" x="' + (x - 56) + '" y="' + (yR - 26) + '" width="112" height="52" rx="13"/>' + n.chip(x - 50, yR, 100, v, col), KP({ on: on, off: off, wait: wr })); },
        sum: function (v, on, wa, wr, off) { var s = '', i; for (i = 1; i < xs.length; i++) s += part(text((xs[i - 1] + xs[i]) / 2, yR + 10, '+', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wa })); return s + part(text(bx - 76, yR + 10, '=', { a: 'middle', s: SIGN }), KP({ on: on, off: off, wait: wr })) + e.big(bx, yR, v, { on: on, off: off, now: [on + wr], wait: wr }); },
        rules: function (now1, now2, on, w1, w2, off) { return h.ltag('1. Multiply', 96, yE, { on: on, off: off, now: now1, wait: w1 || 0 }) + h.ltag('2. Add the points', 96, yR, { on: on, off: off, now: now2, wait: w2 || 0 }); }
      };
    }
  };
})();

/* w11d1 · Open vs closed models: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The prices are the example prices of part 5: $1 per million input tokens, 500 tokens per message, a GPU at $1,460 a month.
   The crossing is computed: 1,460 / 0.0005 = 2,920,000 messages, "about 3 million" in the text. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* cross · chart. Claim: the API line meets the flat GPU line at about 3 million messages a month. Reason: two amounts that change with
     one quantity (question 1). The accent is the crossing. */
  function cross(phone) {
    var s = K.size(phone), BW = phone ? 250 : 440, BH = phone ? 150 : 170, x0 = s.C - BW / 2 + (phone ? 14 : 20), y0 = 30, kids = [];
    function X(m) { return x0 + m / 5 * BW; } function Y(usd) { return y0 + BH - usd / 2500 * BH; }
    kids.push(O.el('path', { d: 'M' + x0 + ' ' + y0 + 'V' + (y0 + BH) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': O.SW, fill: 'none' }));
    [0, 1, 3, 5].forEach(function (m) { kids.push(K.mid(X(m), y0 + BH + 18, m === 0 ? '0' : m + 'M')); });
    [0, 1460].forEach(function (v) { kids.push(O.note(x0 - 8, Y(v) + 4.5, '$' + v.toLocaleString('en-US'), { anchor: 'end' })); });
    kids.push(O.el('path', { d: 'M' + X(0) + ' ' + Y(0) + 'L' + X(5) + ' ' + Y(2500), stroke: 'var(--d-ink)', 'stroke-width': 2, fill: 'none' }));
    kids.push(O.el('path', { d: 'M' + X(0) + ' ' + Y(1460) + 'H' + X(5), stroke: 'var(--d-ink)', 'stroke-width': 2, 'stroke-dasharray': '6 4', fill: 'none' }));
    kids.push(O.note(X(5), Y(2500) - 8, phone ? 'API' : 'API: $500 per million', { anchor: 'end' }), O.note(X(5), Y(1460) + 18, phone ? 'GPU' : 'GPU: flat', { anchor: 'end' }));
    kids.push(O.el('circle', { cx: X(2.92), cy: Y(1460), r: 6, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }), O.note(X(2.92) - 12, Y(1460) - 12, 'about 3M', { anchor: 'end', strong: true }));
    kids.push(K.mid(x0 + BW / 2, y0 + BH + 40, 'messages a month'));
    return { svg: O.svg(s.W, y0 + BH + 52, 'Monthly cost against messages a month, from 0 to 5 million. The API line rises by $500 for each million messages. The rented GPU is flat at $1,460. The two meet at about 3 million messages, 2.92 million exactly. Below that, the API costs less.', kids), legend: null };
  }

  window.LESSON_FIGS = { cross: cross };
})();

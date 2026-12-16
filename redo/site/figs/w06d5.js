/* w06d5 · Where RAG breaks: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The rank comes from part 4: BM25 alone ranks the R01 chunk fifth for the full question, outside a top 4. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* hops · compare. Claim: the whole question misses one chunk, and each half finds its own. Reason: one question in two versions,
     whole and split (question 3). The accent is the R01 chunk at rank 5, under the cut. */
  function hops(phone) {
    return K.panels(phone, [
      { cap: 'THE WHOLE QUESTION', h: 252, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 18, 260, 32, 'peach', 'R01, and AutoPay next month?', { r: 5 }));
        for (var i = 0; i < 5; i++) {
          var y = top + 64 + i * 30 + (i === 4 ? 30 : 0);
          kids.push(O.note(cx - 110, y + 4.5, String(i + 1), { anchor: 'end' }), K.cell(cx + 10, y, 220, 24, i === 4 ? 'accent' : 'stone', i === 4 ? 'return-codes.md#1 (R01)' : 'another chunk', { r: 4, strong: i === 4 }));
        }
        kids.push(O.el('path', { d: 'M' + (cx - 120) + ' ' + (top + 64 + 3 * 30 + 23) + 'H' + (cx + 125), stroke: 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '5 4' }), O.note(cx - 120, top + 64 + 3 * 30 + 40, 'the top 4 ends here'));
      } },
      { cap: 'TWO HALVES', h: 252, draw: function (cx, top, w, kids) {
        [['What does R01 mean?', 'return-codes.md#1'], ['AutoPay after a return?', 'failed-payments.md#2']].forEach(function (h, i) {
          var y = top + 18 + i * 114;
          kids.push(K.cell(cx, y, 230, 32, 'peach', h[0], { r: 5 }), O.link([[cx, y + 21], [cx, y + 46]], 'call', false), K.cell(cx, y + 66, 230, 28, 'mint', h[1], { r: 4 }));
        });
        kids.push(O.tag(cx, top + 236, 'each half finds its own chunk', { tone: 'good' }));
      } }
    ], 'One two-hop question in two versions. Asked whole, R01 and will AutoPay run next month, BM25 alone ranks the R01 chunk fifth, under the top 4. Split in two halves, what does R01 mean finds return-codes.md#1, and what happens to AutoPay after a returned payment finds failed-payments.md#2. Each half finds its own chunk at or near the top.');
  }

  window.LESSON_FIGS = { hops: hops };
})();

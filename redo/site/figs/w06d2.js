/* w06d2 · Reranking: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The scores are the made-up example of part 2: cosine 0.80 for the R02 chunk, cross-encoder score 9.4. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* readers · compare. Claim: the bi-encoder compares two vectors, and the cross-encoder reads the pair as one input. Reason: one
     question and one chunk in two models (question 3); the difference is a path. The accent is the pair that goes in as one input. */
  function readers(phone) {
    return K.panels(phone, [
      { cap: 'BI-ENCODER', h: 220, draw: function (cx, top, w, kids) {
        var d = 74;
        [['question', -d, 'peach'], ['chunk', d, 'lilac']].forEach(function (p) {
          var x = cx + p[1];
          kids.push(K.cell(x, top + 18, 120, 30, p[2], p[0], { r: 5 }), O.link([[x, top + 36], [x, top + 58]], 'call', false), K.cell(x, top + 82, 120, 34, 'stone', 'encoder', { r: 5 }), O.link([[x, top + 102], [x, top + 124]], 'call', false), K.cell(x, top + 144, 120, 30, 'sky', 'vector', { r: 5 }));
        });
        kids.push(O.tag(cx, top + 196, 'cosine of two vectors: 0.80', { tone: 'plain' }));
      } },
      { cap: 'CROSS-ENCODER', h: 220, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 18, 268, 30, 'accent', 'question + chunk, one input', { r: 5, strong: true }), O.link([[cx, top + 36], [cx, top + 58]], 'call', false));
        kids.push(K.cell(cx, top + 82, 160, 34, 'stone', 'encoder', { r: 5 }), O.link([[cx, top + 102], [cx, top + 124]], 'call', false), K.cell(cx, top + 144, 160, 30, 'mint', 'one score', { r: 5 }));
        kids.push(O.tag(cx, top + 196, 'score of the pair: 9.4', { tone: 'plain' }));
      } }
    ], 'One question and the R02 chunk in two models. The bi-encoder encodes the question and the chunk apart, into two vectors, and compares them: a cosine of 0.80, almost a tie with the R01 chunk. The cross-encoder reads the question and the chunk together, as one input, and gives one score for the pair: 9.4.');
  }

  /* cut · compare. Claim: the cut at 4 hides the chunk at rank 6, and a pool of 20 keeps it. Reason: the same ranked list with two
     cuts (question 3). The ranks come from the story of part 1. The accent is the chunk at rank 6, in the pool. */
  function cut(phone) {
    function side(pool) {
      return function (cx, top, w, kids) {
        var cw = phone ? 220 : 230, rh = 24, g = 6, y = top + 8;
        for (var r = 1; r <= 7; r++) {
          var yy = y + (r - 1) * (rh + g) + (r > 4 && !pool ? 14 : 0), right = r === 6, out = !pool && r > 4;
          kids.push(K.cell(cx, yy + rh / 2, cw, rh, right ? (pool ? 'accent' : 'gone') : out ? 'gone' : 'stone', right ? 'rank 6: the right chunk' : 'rank ' + r, { r: 4, strong: right && pool }));
        }
        var yc = y + 4 * (rh + g) + 3;
        if (!pool) kids.push(O.el('path', { d: 'M' + (cx - cw / 2 - 6) + ' ' + yc + 'H' + (cx + cw / 2 + 6), stroke: 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '5 4.5', fill: 'none' }));
        var yt = y + 7 * (rh + g) + 14 + 18;
        kids.push(K.mid(cx, yt + 4, pool ? 'ranks 1 to 20 go to the reranker' : 'only ranks 1 to 4 reach the model'));
        kids.push(O.tag(cx, yt + 30, pool ? 'rank 6 is in the pool' : 'rank 6 is lost', { tone: pool ? 'good' : 'bad' }));
      };
    }
    return K.panels(phone, [{ cap: 'CUT AT 4', h: 300, draw: side(false) }, { cap: 'POOL OF 20', h: 300, draw: side(true) }],
      'The same ranked list twice. The chunk from failed-payments.md is at rank 6. With a cut at 4, only ranks 1 to 4 reach the model, so rank 6 is lost. With a pool of 20 for a reranker, rank 6 is in the pool, and the reranker can move it up.');
  }

  window.LESSON_FIGS = { readers: readers, cut: cut };
})();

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

  window.LESSON_FIGS = { readers: readers };
})();

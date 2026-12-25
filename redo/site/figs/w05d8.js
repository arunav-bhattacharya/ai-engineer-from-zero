/* w05d8 · Shrinking vectors: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The recalls are the output of labs/w05/shrink_index.py (20,000 synthetic vectors, recall@10, a rescore of 3 times k). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* bytes · chart. Claim: at the same 96 bytes, PQ beats binary, and a rescore lifts both. Reason: four recalls to compare (question 1).
     The rows stay in pairs, so that each rescore sits under its format. The accent is PQ with a rescore. */
  function bytes(phone) {
    return K.rows(phone, 'RECALL@10, 96 BYTES FOR EACH VECTOR', [
      ['binary', '0.422', 0.422, false, 'peach'], ['binary + rescore', '0.881', 0.881], ['PQ', '0.551', 0.551, false, 'peach'], ['PQ + rescore', '0.965', 0.965, true]
    ], 'Recall at 10 for two formats of 96 bytes for each vector. Binary alone: 0.422. Binary with a rescore: 0.881. PQ alone: 0.551. PQ with a rescore: 0.965.');
  }

  window.LESSON_FIGS = { bytes: bytes };
})();

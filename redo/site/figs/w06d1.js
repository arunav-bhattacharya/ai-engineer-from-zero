/* w06d1 · Hybrid search: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers are the formula of part 4: 1 / (60 + rank). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* fuse · chart. Claim: third place in two lists beats first place in one list. Reason: three parts and two sums on one scale. The accent is the winner. */
  function fuse(phone) {
    return K.split(phone, 'THE FUSED SCORE', [
      { t: 'first in one list', v: '0.0164', len: 63 / 122, parts: [[1, 'mint', '1/61']] },
      { t: 'third in both lists', v: '0.0317', parts: [[1, 'accent', 'list one: 1/63'], [1, 'accent', 'list two: 1/63']] }
    ], 'Two bars with the fused score of a chunk. A chunk that is first in one list gets 1/61, which is 0.0164. A chunk that is third in both lists gets 1/63 from each list. The sum is 0.0317, almost two times as much.');
  }

  /* idf · chart. Claim: a rare word weighs more than a common one. Reason: four weights to compare (question 1). The weights are the
     output of w06/idf_peek.py in part 2. The accent is r03, the rarest word. */
  function idf(phone) {
    var rws = [['r03', 3.15], ['returned', 2.30], ['autopay', 1.85], ['payment', 0.69]];
    return K.rows(phone, 'BM25 WEIGHT (IDF) OF EACH WORD', rws.map(function (r) { return [r[0], r[1].toFixed(2), r[1] / 3.15, r[0] === 'r03']; }),
      'Four bars: the BM25 weight of four words in the course docs. The rare word r03 weighs 3.15. returned weighs 2.30, autopay 1.85, and payment, a word in most chunks, only 0.69.');
  }

  window.LESSON_FIGS = { fuse: fuse, idf: idf };
})();

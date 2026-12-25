/* w05d9 · Inside a vector database: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The rows come from labs/w05/segment_sim.py with the defaults: 10,000 points, delete 30%, update 10%, then compaction. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* tombstones · chart. Claim: after the delete the store holds more rows, and only compaction removes the dead ones. Reason: three
     totals of live and dead rows to compare (question 1). The accent is the 4,000 dead rows. */
  function tombstones(phone) {
    return K.split(phone, 'ROWS STORED', [
      { t: 'after the inserts', v: '10,000 live', len: 10 / 11, parts: [[10, 'mint']] },
      { t: 'after delete, update', v: '11,000, 4,000 dead', len: 1, parts: [[7, 'mint', 'live'], [4, 'accent', 'dead']] },
      { t: 'after compaction', v: '7,000 live', len: 7 / 11, parts: [[7, 'mint']] }
    ], 'Rows stored in the toy collection. After 10,000 inserts: 10,000 live rows. After a 30% delete and a 10% update: 11,000 rows, of which 7,000 are live and 4,000 are dead. After compaction: 7,000 live rows and no dead ones.');
  }

  window.LESSON_FIGS = { tombstones: tombstones };
})();

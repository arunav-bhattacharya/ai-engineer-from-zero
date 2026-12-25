/* pyd3 · Types and validation: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The row and the three reactions come from part 3 and pya/three_records.py: an amount of "oops". */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* oops · compare. Claim: the same bad row passes two types and stops at the third. Reason: one row in three versions of a record
     (question 3), drawn as one row that goes to three types. The accent is the Pydantic model, the only one that checks. */
  function oops(phone) {
    return K.fan(phone, { t: 'one row: amount "oops"', m: 'peach' }, null, [
      { t: 'TypedDict', tag: 'accepts it', tone: 'bad' },
      { t: 'dataclass', tag: 'accepts it', tone: 'bad' },
      { t: 'BaseModel', m: 'accent', tag: 'refuses it', tone: 'good' }
    ], 'One bad row, with "oops" as the amount, goes to three ways to describe a record. A TypedDict accepts it without a word. A dataclass accepts it too. Only the Pydantic BaseModel checks the field and raises an error when the row arrives.');
  }

  window.LESSON_FIGS = { oops: oops };
})();

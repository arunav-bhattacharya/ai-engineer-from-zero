/* w06d7 · Review: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The symptoms and the fixes come from the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* where · flow (a decision). Claim: the place of the right chunk tells you what to fix. Reason: one wrong answer goes through one question to one of three fixes. The accent is the question. */
  function where(phone) {
    return K.fan(phone, { t: 'a wrong answer', m: 'peach' }, { t: 'Where is the right chunk?', m: 'accent' }, [
      { t: 'in no doc', m: 'stone', tag: phone ? 'write doc' : 'write the doc' },
      { t: 'not in top K', m: 'stone', tag: phone ? 'fix search' : 'fix the search' },
      { t: 'in the top K', m: 'stone', tag: phone ? 'fix answer' : 'fix the answer' }
    ], 'A decision. A wrong answer leads to one question: where is the right chunk? If it is in no doc, write the doc. If a doc has it, but it is not in the top K, fix the search. If it is in the top K, fix the answer step.');
  }

  window.LESSON_FIGS = { where: where };
})();

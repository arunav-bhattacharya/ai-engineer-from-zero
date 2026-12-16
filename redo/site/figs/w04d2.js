/* w04d2 · Few-shot examples: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The two shapes are those of pairs() and inline() in labs/w04/few_shot_billers.py: four examples, then the real input. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* places · compare. Claim: the same examples go in the system prompt or as past turns, and the real input is last in both. Reason: one
     request in two versions (question 3). The accent is the last user message of the pairs, the rule of this part. */
  function places(phone) {
    return K.panels(phone, [
      { cap: 'INLINE', h: 252, draw: function (cx, top, w, kids) {
        K.stack(cx, top + 6, w, [['system: rules', 34, 'sky'], ['<examples>: 4 cases', 90, 'lilac']], kids);
        K.stack(cx, top + 172, w, [['user: real input', 34, 'peach']], kids);
        kids.push(K.mid(cx, top + 159, 'system text ends'), O.tag(cx, top + 236, 'chat history stays clean', { tone: 'plain' }));
      } },
      { cap: 'MESSAGE PAIRS', h: 252, draw: function (cx, top, w, kids) {
        var y = K.stack(cx, top + 6, w, [['system: rules', 34, 'sky'], ['user: example 1', 24, 'peach'], ['assistant: answer 1', 24, 'mint'], ['3 more pairs', 24, 'stone'], ['assistant: answer 4', 24, 'mint']], kids);
        K.stack(cx, top + 172, w, [['user: real input', 34, 'accent']], kids);
        kids.push(O.tag(cx, top + 236, 'ends with the real input', { tone: 'plain' }));
      } }
    ], 'The same four examples in two places. Inline, an examples block sits at the end of the system prompt, and the real input is the only user message. As message pairs, each example is a user message and an assistant answer, and the list ends with the real user input.');
  }

  window.LESSON_FIGS = { places: places };
})();

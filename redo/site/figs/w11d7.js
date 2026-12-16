/* w11d7 · Review: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The symptoms and the levers come from the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* stages · flow. Claim: each slow stage has its own fix. Reason: one request moves through three stages, and each stage has one symptom. The accent is prefill, the stage of the example in the caption. */
  function stages(phone) {
    return K.flow(phone, [
      { t: 'queue', s: 'a long wait', m: 'stone', under: 'fix: add capacity' },
      { t: 'prefill', s: 'a slow first token', m: 'accent', under: 'fix: cut the prompt' },
      { t: 'decode', s: 'slow output tokens', m: 'stone', under: 'fix: quantize the weights' }
    ], [], 'One request goes through three stages. In the queue, the symptom is a long wait, and the fix is more capacity. In prefill, the symptom is a slow first token, and the fix is a shorter prompt. In decode, the symptom is slow output tokens, and the fix is to quantize the weights.');
  }

  window.LESSON_FIGS = { stages: stages };
})();

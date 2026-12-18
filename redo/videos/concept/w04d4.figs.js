/* The concept video of w04d4 (Context engineering): its flat figures (conceptvideo.py, panel kind figure).
   Each function gets phone (false in a video) and the state of the beat (st.beat), so the accent moves to the part
   that the voice names. Built with window.OriginKinds (redo/site/figs/kinds.js). Every number is in the lesson text. */
(function () {
  var K = window.OriginKinds;
  var at = function (st, list) { return list[Math.min(st.beat || 0, list.length - 1)]; };

  /* parts · anatomy. Claim: the prompt is only one part of the context. Reason: question 2, one request and its parts.
     The list of lesson part 1. The accent follows the voice. */
  function parts(phone, st) {
    var hot = at(st, [[0], [1, 2], [3], [4], [5]]);
    var list = [['System prompt and rules', 'the same on every call'], ['Few-shot examples', 'fixed or retrieved'], ['Tool definitions and results', 'a payment status lookup'],
      ['Retrieved documents', 'the parts that match the question'], ['Chat history', 'or a summary of older turns'], ['The current question', 'often the smallest part']];
    return K.anatomy(phone, list.map(function (p, i) { return { t: p[0], s: p[1], m: hot.indexOf(i) >= 0 ? 'accent' : 'lilac', g: i === 0 ? 'ONE CALL, FROM THE TOP' : '' }; }),
      'The parts of one context: the system prompt and rules, few-shot examples, tool definitions and results, retrieved documents, the chat history or a summary, and the current question.');
  }

  /* callsize · chart. Claim: the question is under 1 percent of the call. Reason: question 1, the token counts of five parts.
     The count of lesson part 1. The accent is the question. */
  function callsize(phone, st) {
    var q = (st.beat || 0) >= 1;
    return K.rows(phone, 'ONE CALL OF THE BILL-PAY BOT, IN TOKENS', [
      ['System rules', '600', 600 / 1500, false, 'stone'], ['Three policy sections', '1,500', 1, false, 'stone'], ['Summary of the older chat', '200', 200 / 1500, false, 'stone'],
      ['The last four turns', '400', 400 / 1500, false, 'stone'], ['The question', 'about 10', 10 / 1500, q, 'stone']
    ], 'One call of the bill-pay bot: the system rules take 600 tokens, three policy sections 1,500, a summary of the older chat 200, the last four turns 400, and the question about 10.');
  }

  window.CONCEPT_FIGS = { parts: parts, callsize: callsize };
})();

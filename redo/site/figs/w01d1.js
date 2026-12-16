/* w01d1 · What an AI engineer does: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The shares come from part 2: the AI Shipping Labs study of 889 job ads. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* skills · chart. Claim: the ads ask for RAG and prompts, and few ask for model training. Reason: six shares to compare
     (question 1). The accent is model training, the skill that the claim is about. */
  function skills(phone) {
    var rws = [['RAG', 35.9], ['prompt engineering', 29.1], ['model APIs', 25.4], ['agents', 14.4], ['fine-tuning', 8.5], ['model training', 6.4]];
    return K.rows(phone, phone ? 'SHARE OF 889 ADS' : 'SHARE OF 889 ADS THAT ASK FOR THE SKILL', rws.map(function (r) {
      return [r[0], r[1] + '%', r[1] / 40, r[0] === 'model training'];
    }), 'Six bars, sorted. Of 889 AI engineer ads, 35.9% ask for RAG, 29.1% for prompt engineering, 25.4% for model APIs and 14.4% for agents. Only 8.5% ask for fine-tuning, and 6.4% for model training.');
  }

  window.LESSON_FIGS = { skills: skills };
})();

/* w08d4 · Workflow or agent?: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The five steps are those of w08/fixed_workflow.py in part 2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* steps · flow. Claim: the model works at the two ends, and the rule sits in code between them. Reason: one email moves through five
     fixed steps (question 5). Mint is the model, sky is your code. The accent is the business rule. */
  function steps(phone) {
    return K.flow(phone, [
      { t: 'label', s: 'model', m: 'mint' }, { t: 'gate', s: 'code', m: 'sky' }, { t: 'find ID', s: 'code', m: 'sky' },
      { t: 'the rule', s: '1 a year', m: 'accent' }, { t: 'reply', s: 'model', m: 'mint' }
    ], [], 'One late-fee email through five fixed steps. The model labels it as waiver, dispute or other. A gate in code sends anything that is not a waiver to a person. Code finds the account ID. Code applies the rule: at most one waiver in 12 months. The model writes a polite reply with that decision.');
  }

  window.LESSON_FIGS = { steps: steps };
})();

/* The flat figures of the w08d4 concept video (Origin kinds, redo/site/figs/kinds.js). st.beat moves the accent to the
   thing that the voice names.
   steps · flow. Claim: one email goes through five fixed steps; the model works at the two ends, and the rule sits in
     code between them. Reason: one thing moves through stages (choose-a-figure question 5). The boxes are those of the
     lesson figure steps (redo/site/figs/w08d4.js); here the accent follows the step that the voice names.
   calls · chart. Claim: on the same eight emails, the agent makes the most model calls and costs the most. Reason:
     numbers to compare (question 1). The numbers are those of the table of w08/three_designs.py (lesson part 6).
   tau · chart. Claim: an agent that passes a task once can still fail it on another try. Reason: numbers to compare
     (question 1). tau-bench, lesson part 5: under 50% of the tasks, about 25% on all 8 tries. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  function steps(phone, st) {
    var on = st ? st.beat : 3;
    var B = [['label', 'model', 'mint'], ['gate', 'code', 'sky'], ['find ID', 'code', 'sky'], ['the rule', '1 a year', 'sky'], ['reply', 'model', 'mint']];
    return K.flow(phone, B.map(function (b, i) { return { t: b[0], s: b[1], m: i === on ? 'accent' : b[2] }; }), [],
      'One late-fee email through five fixed steps. The model labels it as waiver, dispute or other. A gate in code sends anything that is not a waiver to a person. Code finds the account ID. Code applies the rule: at most one waiver in 12 months. The model writes a polite reply with that decision.');
  }

  function calls(phone) {
    return K.rows(phone, 'model calls for the eight emails', [
      ['rules', '0 calls, $0.00 per 1,000', 0, false, 'mint'],
      ['workflow', '16 calls, $3.36 per 1,000', 16 / 24, true],
      ['agent', '24 calls, $11.25 per 1,000', 1, false, 'peach']
    ], 'Model calls for the same eight emails: rules make 0 calls and cost 0 dollars per 1,000 emails, the workflow makes 16 calls and costs 3 dollars 36, and the agent makes 24 calls and costs 11 dollars 25. The model is scripted, and the prices are examples.');
  }

  function tau(phone) {
    return K.rows(phone, null, [
      ['best GPT-4o agent: tasks passed', 'under 50%', 0.5, false, 'mint'],
      ['retail: a pass on all 8 tries', 'about 25%', 0.25, true]
    ], 'tau-bench: the best GPT-4o agent passed under 50% of the tasks. On retail tasks, a pass on all 8 tries of a task fell to about 25%.');
  }

  window.CONCEPT_FIGS = { steps: steps, calls: calls, tau: tau };
})();

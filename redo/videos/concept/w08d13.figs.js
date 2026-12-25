/* The flat figures of the w08d13 concept video (Origin kinds, redo/site/figs/kinds.js). st.beat moves the accent to the
   thing that the voice names. The lesson figures count, stuck, record, ends and modes come from redo/site/figs/w08d13.js
   ("from": "lesson" in the story file).
   swe · chart. Claim: after one failed edit, an edit fixes its problem much less often. Reason: two numbers to compare
     (choose-a-figure question 1). SWE-agent, lesson part 2: 90.5% in the end, 57.2% after one failed edit.
   feedback · chart. Claim: specific feedback scores higher than one line. Reason: numbers to compare (question 1). The
     scores of the lesson table (part 3): Self-Debugging, GPT-4, TransCoder 80.9 and 88.8; Self-Refine, Sentiment
     Reversal 31.2 and 43.2. */
(function () {
  var K = window.OriginKinds;

  function swe(phone, st) {
    var b = st ? st.beat : 3;
    return K.rows(phone, 'SWE-AGENT: AN EDIT FIXED ITS PROBLEM', [
      ['in the end', '90.5%', 0.905, b === 2, 'mint'],
      ['after one failed edit', '57.2%', 0.572, b !== 2, 'peach']
    ], 'SWE-agent: an edit fixed its problem in the end 90.5% of the time, but only 57.2% of the time after one failed edit.');
  }

  function feedback(phone, st) {
    var b = st ? st.beat : 0;
    return K.rows(phone, 'SCORE WITH EACH KIND OF FEEDBACK', [
      ['Self-Debugging: one line', '80.9', 0.809, false, 'lilac'],
      ['Self-Debugging: unit test results', '88.8', 0.888, b === 0, 'mint'],
      ['Self-Refine: generic', '31.2', 0.312, false, 'lilac'],
      ['Self-Refine: specific', '43.2', 0.432, b === 1, 'mint']
    ], 'Scores with each kind of feedback. Self-Debugging with GPT-4 on TransCoder: 80.9 with one line, 88.8 with unit test results. Self-Refine on Sentiment Reversal: 31.2 with generic feedback, 43.2 with specific feedback.');
  }

  window.CONCEPT_FIGS = { swe: swe, feedback: feedback };
})();

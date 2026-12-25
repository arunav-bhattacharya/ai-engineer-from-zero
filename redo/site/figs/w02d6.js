/* w02d6 · Picking a model: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* wait · chart. Claim: with thinking on, the small model made you wait about 30 times as long. Reason: question 1, the reader compares the wait of four runs. The wait for one answer, by model size and thinking. The accent is the longest wait: the small model with thinking on. */
  function wait(phone) {
    return K.rows(phone, 'SECONDS FOR ONE ANSWER', [
      ['Small model · thinking off', '0.9 s', 0.9 / 29], ['Larger model · thinking off', '1.7 s', 1.7 / 29],
      ['Larger model · thinking on', '14 s', 14 / 29], ['Small model · thinking on', '29 s', 1, true]
    ], 'On the test Mac, the small model answered in 0.9 seconds with thinking off and in 29 seconds with thinking on. The larger model answered in 1.7 seconds with thinking off and in 14 seconds with thinking on.');
  }

  /* gap · chart. Claim: a lead of 7 points wins 51 votes of 100. Reason: question 1, the reader compares the votes of three leads. The votes that a lead in points wins. The accent is the lead of 7 points, the gap at the top of the board. */
  function gap(phone) {
    return K.rows(phone, 'VOTES WON OF 100', [
      ['Lead of 7 points', '51', 0.51, true], ['Lead of 100 points', '64', 0.64], ['Lead of 400 points', '91', 0.91]
    ], 'A lead of 7 points wins 51 votes of 100. A lead of 100 points wins 64 votes of 100. A lead of 400 points wins 91 votes of 100.');
  }

  window.LESSON_FIGS = { wait: wait, gap: gap };
})();

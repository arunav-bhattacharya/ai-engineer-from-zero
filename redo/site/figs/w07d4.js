/* w07d4 · Code checks: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The texts and the words come from labs/evals/reference_scores.py: the reference "The late fee is $30.", the tokens() rule
   (lowercase words, "$30" as one token) and ROUGE-1 as an F1 of the shared words. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* shared · compare. Claim: the wrong answer shares more words with the reference than the right answer. Reason: the same
     reference against two answers, with the shared words marked (question 3). The accent is "$300", the one word that changed.
     ROUGE-1: right answer 1 shared of 12 and 5 words, F1 0.12; wrong answer 4 shared of 5 and 5 words, F1 0.80. */
  function shared(phone) {
    var s = K.size(phone), kids = [], y = 24, ref = ['the', 'late', 'fee', 'is', '$30'];
    var rows = [
      ['reference', [ref]],
      ['right: ROUGE-1 0.12', phone ? [['if', 'you', 'pay', 'after', 'the', 'due'], ['date', 'we', 'charge', 'you', 'thirty', 'dollars']] : [['if', 'you', 'pay', 'after', 'the', 'due', 'date', 'we', 'charge', 'you', 'thirty', 'dollars']]],
      ['wrong: ROUGE-1 0.80', [['the', 'late', 'fee', 'is', '$300']]]
    ];
    rows.forEach(function (r, i) {
      kids.push(K.mid(s.C, y, r[0], { strong: i === 2 }));
      y += 12;
      r[1].forEach(function (line) {
        var st = K.strip(s.C, y, line.map(function (w) {
          return { t: w, m: i === 0 ? 'lilac' : w === '$300' ? 'accent' : ref.indexOf(w) >= 0 ? 'mint' : 'stone' };
        }), { gap: phone ? 3 : 4, h: 28 });
        kids = kids.concat(st.kids); y += 34;
      });
      y += 26;
    });
    kids.push(K.mid(s.C, y - 8, 'green: a shared word'));
    return { svg: O.svg(s.W, y + 4, 'One reference and two answers, as the words that ROUGE-1 counts. The reference is: the late fee is $30. The right answer in new words shares only the word "the", so it scores 0.12. The wrong answer, the late fee is $300, shares four of five words and changes only the amount, so it scores 0.80.', kids), legend: null };
  }

  window.LESSON_FIGS = { shared: shared };
})();

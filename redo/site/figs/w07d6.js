/* w07d6 · Evaluating RAG: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The list is the example of part 2: the 9 pm question needs two chunks, and the top 4 hold only "On-time rule", at rank 2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* four · anatomy. Claim: one ranked list gives four different numbers. Reason: one piece of data, a top-4 list, and its parts
     (question 2). The accent is the one right chunk at rank 2, which all four numbers read. */
  function four(phone) {
    var s = K.size(phone), C = s.C, kids = [], cw = phone ? 74 : 120, g = 6, y = 46;
    var slots = [['other', 'stone'], ['On-time rule', 'accent'], ['other', 'stone'], ['other', 'stone']];
    kids.push(K.caps(C, 16, 'THE TOP 4 FOR THE 9 PM QUESTION'));
    slots.forEach(function (sl, i) {
      var x = C + (i - 1.5) * (cw + g);
      kids.push(K.cell(x, y, cw, 34, sl[1], phone && i === 1 ? 'On-time' : sl[0], { r: 5, strong: i === 1 }), K.mid(x, y + 34, 'rank ' + (i + 1)));
    });
    kids.push(K.cell(C, y + 72, phone ? 236 : 300, 28, 'gone', 'After the cutoff: not in the top 4', { r: 5 }));
    var rows = [['hit@4 = 1', 'a right chunk is in the top 4'], ['recall@4 = 0.5', '1 of the 2 needed chunks'], ['precision@4 = 0.25', '1 right chunk in 4 slots'], ['reciprocal rank = 0.5', 'the first right chunk is rank 2']];
    rows.forEach(function (r, i) {
      var yy = y + 124 + i * (phone ? 46 : 26);
      if (phone) kids.push(K.mid(C, yy, r[0], { strong: true }), K.mid(C, yy + 19, r[1]));
      else kids.push(O.note(C - 10, yy, r[0], { anchor: 'end', strong: true }), O.note(C + 10, yy, r[1]));
    });
    return { svg: O.svg(s.W, y + 124 + 3 * (phone ? 46 : 26) + (phone ? 30 : 14), 'The top 4 chunks for the 9 pm question. Only On-time rule is right, at rank 2. After the cutoff, the other needed chunk, is not in the top 4. So hit@4 is 1, recall@4 is 0.5, precision@4 is 0.25, and the reciprocal rank is 0.5.', kids), legend: null };
  }

  window.LESSON_FIGS = { four: four };
})();

/* w11d9 · Dataset engineering for fine-tuning: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The words are the example of part 5: "I want to cancel my payment", then the same text with "thanks". */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* runs · anatomy. Claim: one more word adds one run of three words, so the two texts share 4 of 5 runs. Reason: one text and its
     overlapping parts (question 2). 4 / 5 = 80%. The accent is the new run "my payment thanks". */
  function runs(phone) {
    var s = K.size(phone), kids = [], W = ['I', 'want', 'to', 'cancel', 'my', 'payment', 'thanks'], R = [0, 1, 2, 3, 4];
    if (!phone) {
      var tw = 80, g = 6, st = K.strip(s.C, 12, W.map(function (t, i) { return { t: t, w: tw, m: i === 6 ? 'peach' : 'lilac' }; }), { gap: g });
      kids = kids.concat(st.kids);
      R.forEach(function (i) {
        var y = 58 + i * 32, x1 = st.at[i] - tw / 2, x2 = st.at[i + 2] + tw / 2, on = i === 4;
        kids.push(K.cell((x1 + x2) / 2, y + 11, x2 - x1, 22, on ? 'accent' : 'mint', W.slice(i, i + 3).join(' '), { r: 4, strong: on }));
      });
      kids.push(K.mid(s.C, 58 + 5 * 32 + 16, 'green: in both texts'), K.mid(s.C, 58 + 5 * 32 + 36, '4 of 5 runs: 80%', { strong: true }));
      return { svg: O.svg(s.W, 58 + 5 * 32 + 48, aria, kids), legend: null };
    }
    kids.push(K.mid(s.C, 18, 'I want to cancel my payment thanks'));
    R.forEach(function (i) {
      var y = 34 + i * 32, on = i === 4;
      kids.push(K.cell(s.C - 40 + i * 20, y + 12, 190, 24, on ? 'accent' : 'mint', W.slice(i, i + 3).join(' '), { r: 4, strong: on }));
    });
    kids.push(K.mid(s.C, 34 + 5 * 32 + 14, 'green: in both texts'), K.mid(s.C, 34 + 5 * 32 + 34, '4 of 5 runs: 80%', { strong: true }));
    return { svg: O.svg(s.W, 34 + 5 * 32 + 46, aria, kids), legend: null };
  }
  var aria = 'The text "I want to cancel my payment thanks" cut into runs of 3 words that overlap: I want to, want to cancel, to cancel my, cancel my payment, and my payment thanks. The first four runs are also in the text without thanks. Only the last run is new. So the two texts share 4 of 5 runs, an overlap of 80%.';

  window.LESSON_FIGS = { runs: runs };
})();

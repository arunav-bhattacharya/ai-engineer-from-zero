/* w10d4 · PII and privacy: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The two formats are the example of part 2. The digits are the public test number of the lesson, 4111111111111111. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* copies · anatomy. Claim: two truncated copies together give back all 16 digits. Reason: one number and its parts. The accent is the four digits that copy 1 removed and copy 2 kept. */
  function copies(phone) {
    var s = K.size(phone), p = phone ? 19.5 : 36, w = phone ? 18 : 31, x0 = s.C - (15 * p + w) / 2, kids = [], D = '4111111111111111';
    [['copy 1: first 8, last 4', '12 digits', function (i) { return i < 8 || i > 11 ? 'lilac' : 'gone'; }],
     ['copy 2: first 6, digits 9 to 12', '10 digits', function (i) { return i < 6 ? 'peach' : i > 7 && i < 12 ? 'accent' : 'gone'; }],
     ['both copies together', '16 digits', function (i) { return i > 7 && i < 12 ? 'accent' : 'lilac'; }]].forEach(function (r, j) {
      var y = 22 + j * 72;
      kids.push(O.note(x0, y, r[0], { strong: j === 2 }), O.note(x0 + 15 * p + w, y, r[1], { anchor: 'end', strong: j === 2 }));
      for (var i = 0; i < 16; i++) { var m = r[2](i); kids.push(K.cell(x0 + i * p + w / 2, y + 26, w, phone ? 26 : 30, m, m === 'gone' ? '' : D[i], { r: 4 })); }
    });
    return { svg: O.svg(s.W, 22 + 2 * 72 + 52, 'A card number of 16 digits in three rows. Copy 1 keeps the first 8 and the last 4 digits, so digits 9 to 12 are gone. Copy 2 keeps the first 6 digits and digits 9 to 12. Both copies together hold all 16 digits.', kids), legend: null };
  }

  window.LESSON_FIGS = { copies: copies };
})();

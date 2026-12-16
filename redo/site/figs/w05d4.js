/* w05d4 · Vector databases: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from part 4 of the lesson: 40 candidates, 10% of the rows match, LIMIT 10. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* filter · flow. Claim: the filter runs after the scan, so 40 candidates become about 4 rows. Reason: one set of rows goes through stages. The accent is the short result. */
  function filter(phone) {
    var s = K.size(phone), C = s.C, kids = [], hit = { 5: 1, 18: 1, 27: 1, 36: 1 }, i;
    var at = phone ? [[C, 86], [C, 226], [C, 354]] : [[128, 86], [C, 86], [572, 86]];
    for (i = 0; i < 40; i++) kids.push(K.rect(at[0][0] - 78 + (i % 8) * 20, at[0][1] - 48 + Math.floor(i / 8) * 20, 15, 15, hit[i] ? 'mint' : 'stone', 3));
    kids.push(K.caps(at[0][0], at[0][1] - 66, 'THE INDEX SCAN'), K.mid(at[0][0], at[0][1] + 72, '40 candidates'));
    kids.push(K.cell(at[1][0], at[1][1], 150, 56, 'sky', 'WHERE filter', { s: 'AutoPay only', r: 7 }));
    kids.push(phone ? null : K.caps(at[1][0], at[1][1] - 66, 'THEN THE FILTER'), phone ? null : K.mid(at[1][0], at[1][1] + 72, 'about 10% match'));
    for (i = 0; i < 10; i++) kids.push(K.rect(at[2][0] - 68 + (i % 5) * 28, at[2][1] - 25 + Math.floor(i / 5) * 28, 22, 22, i < 4 ? 'mint' : 'gone', 4));
    kids.push(K.caps(at[2][0], at[2][1] - 66 + (phone ? 26 : 0), 'THE RESULT OF LIMIT 10'), O.tag(at[2][0], at[2][1] + (phone ? 52 : 68), 'about 4 rows', { tone: 'accent' }));
    if (phone) kids.push(O.link([[C, 166], [C, 190]], 'call', false), O.link([[C, 260], [C, 296]], 'call', false), O.note(C + 14, 282, 'about 10% match'), O.el('rect', { x: 50, y: 282, width: 2, height: 2, fill: 'none' }));
    else kids.push(O.link([[216, 86], [266, 86]], 'call', false), O.link([[434, 86], [488, 86]], 'call', false));
    return { svg: O.svg(s.W, phone ? 426 : 174, 'A filtered search in order. The index scan returns 40 candidates. Then the WHERE filter keeps only the AutoPay rows, about 10% of them. The query asks for 10 rows, and about 4 rows come back. Six places stay empty.', kids), legend: null };
  }

  window.LESSON_FIGS = { filter: filter };
})();

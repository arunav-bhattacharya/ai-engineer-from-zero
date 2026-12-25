/* w06d9 · RAG beyond text: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The loop comes from part 4 (three tries); the table row comes from w06/table_chunks.py of part 5. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* repair · flow. Claim: the error and the real columns go back to the model, and the loop stops after three tries. Reason: one query moves through stages
     and loops back (question 5). The accent is the run, where the error comes from. */
  function repair(phone) {
    var s = K.size(phone), C = s.C, kids = [], bw = phone ? 120 : 170, bh = 54, d = phone ? 86 : 130, y = 60, xa = C - d, xb = C + d;
    kids.push(K.cell(xa, y, bw, bh, 'lilac', phone ? 'model' : 'model writes SQL', { s: phone ? 'writes SQL' : 'try 1, 2 or 3', r: 7 }), K.cell(xb, y, bw, bh, 'accent', phone ? 'your code' : 'run the SQL', { s: phone ? 'runs it' : 'check, database', r: 7 }));
    kids.push(O.link([[xa + bw / 2 + 5, y - 10], [xb - bw / 2 - 8, y - 10]], 'call', false), O.link([[xb - bw / 2 - 5, y + 10], [xa + bw / 2 + 8, y + 10]], 'reply', false));
    kids.push(K.mid(C, y - 40, phone ? 'no error: the rows go on' : 'no error: the rows go on to the answer'), K.mid(C, y + 48, phone ? 'the error and the real columns go back' : 'error: it goes back, with the real column names'), O.tag(C, y + 82, 'after 3 tries, refuse', { tone: 'bad' }));
    return { svg: O.svg(s.W, y + 104, 'A repair loop. The model writes SQL, and your code runs it with a check and then the database. With no error, the rows go on to the answer. With an error, the bad SQL, the error text and the real column names go back to the model for a corrected query. After three tries, the bot refuses.', kids), legend: null };
  }

  /* table · compare. Claim: plain extraction cuts the fee off from its row, and markdown keeps the row in one piece. Reason: one table row
     in two versions (question 3). The accent is the fee that lands in another chunk. */
  function table(phone) {
    var words = ['Payment method', 'Fee', 'Posts', 'Debit card'];
    return K.panels(phone, [
      { cap: 'PLAIN TEXT, CUT IN STRIPS', h: 196, draw: function (cx, top, w, kids) {
        kids.push(O.note(cx - 130, top + 20, 'chunk 1', { caps: true }));
        var a = K.strip(cx, top + 30, words.map(function (t) { return { t: t, m: 'stone' }; }), { gap: 4 }); a.kids.forEach(function (k) { kids.push(k); });
        kids.push(O.note(cx - 130, top + 96, 'chunk 2', { caps: true }));
        var b = K.strip(cx, top + 106, [{ t: '$3', m: 'accent' }, { t: 'Same day', m: 'stone' }, { t: 'Bank', m: 'stone' }, { t: 'Free', m: 'stone' }], { gap: 4 }); b.kids.forEach(function (k) { kids.push(k); });
        kids.push(O.tag(cx, top + 172, '$3 lost its row', { tone: 'bad' }));
      } },
      { cap: 'MARKDOWN, ONE CHUNK', h: 196, draw: function (cx, top, w, kids) {
        var cols = [['Payment method', 'Debit card'], ['Fee', '$3'], ['Posts', 'Same day']], cw = [152, 46, 90], x = cx - 144;
        cols.forEach(function (c, i) {
          kids.push(K.cell(x + cw[i] / 2, top + 66, cw[i], 30, 'lilac', c[0], { r: 3, strong: true }), K.cell(x + cw[i] / 2, top + 98, cw[i], 30, 'mint', c[1], { r: 3 }));
          x += cw[i];
        });
        kids.push(O.tag(cx, top + 172, 'the header stays above the row', { tone: 'good' }));
      } }
    ], 'One row of a fee table in two versions. As plain text, the table becomes a stream of words: payment method, fee, posts, debit card at the end of chunk 1, and $3 and same day at the start of chunk 2. So $3 lost its row. As markdown in one chunk, the header row payment method, fee, posts stays above the row debit card, $3, same day.');
  }

  window.LESSON_FIGS = { repair: repair, table: table };
})();

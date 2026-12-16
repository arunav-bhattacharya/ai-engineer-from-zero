/* w12d4 · Add RAG: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The steps and the gates come from the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* gates · flow. Claim: two checks in code can stop an answer. Reason: one question moves through stages, and two of them can end in a refusal. The accent is the refusal. */
  function gates(phone) {
    var s = K.size(phone), kids = [], bx = [['search', 'finds 4 chunks', 'mint'], ['gate 1', 'close enough?', 'sky'], ['the model', 'cites chunk ids', 'mint'], ['gate 2', 'ids retrieved?', 'sky'], ['an answer', 'with its sources', 'mint']];
    var w = phone ? 180 : 116, h = 48, st = phone ? 80 : 138, yr = phone ? 428 : 152, rw = 180;
    bx.forEach(function (b, i) {
      var x = phone ? s.C : s.C + (i - 2) * st, y = phone ? 36 + i * st : 42;
      kids.push(K.cell(x, y, w, h, b[2], b[0], { s: b[1], r: 7, strong: true }));
      if (i) kids.push(phone ? O.link([[x, y - st + h / 2 + 5], [x, y - h / 2 - 8]], 'call', false) : O.link([[x - st + w / 2 + 4, y], [x - w / 2 - 6, y]], 'call', false));
      if (i === 1 || i === 3) {
        var k = i === 1 ? -1 : 1;
        if (phone) kids.push(O.link([[x + k * (w / 2 + 5), y], [x + k * 130, y], [x + k * 130, yr], [x + k * (rw / 2 + 8), yr]], 'call', false), K.mid(x + k * 146, y + 34, 'no'));
        else kids.push(O.link([[x, y + h / 2 + 5], [x, yr], [s.C + k * (rw / 2 + 8), yr]], 'call', false), O.note(x + k * 10, y + 62, 'no', { anchor: k < 0 ? 'end' : 'start' }));
      }
    });
    kids.push(K.cell(s.C, yr, rw, 44, 'accent', 'refuse', { s: '"I don\'t know ..."', r: 7, strong: true }));
    return { svg: O.svg(s.W, yr + 34, 'The path of one policy question. The search finds 4 chunks. Gate 1 checks if a chunk is close enough. The model writes an answer and cites chunk ids. Gate 2 checks if the search retrieved these ids. Then the answer goes out with its sources. If gate 1 or gate 2 says no, the helper refuses.', kids), legend: null };
  }

  window.LESSON_FIGS = { gates: gates };
})();

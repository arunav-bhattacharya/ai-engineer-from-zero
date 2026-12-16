/* w06d6 · Build: improve your bot: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The steps come from rag/ask.py and rag/grounded.py of the lesson. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* gates: one thing that moves through stages, and the stages that can send it out. boxes: [title, small text, material, exit words or null].
     Wide: left to right, the exit bar under the gates. Phone: top to bottom, the exit bar at the right. */
  function gates(phone, boxes, bar, aria) {
    var s = K.size(phone), n = boxes.length, kids = [], bh = 54, ex = [];
    boxes.forEach(function (b, i) { if (b[3]) ex.push(i); });
    var bw = phone ? 120 : n > 4 ? 88 : 130, g = phone ? 34 : n > 4 ? 28 : 40, x0 = s.C - (n * bw + (n - 1) * g) / 2 + bw / 2, y = 42;
    function px(i) { return phone ? 72 : x0 + i * (bw + g); } function py(i) { return phone ? 38 + i * (bh + g) : y; }
    boxes.forEach(function (b, i) {
      kids.push(K.cell(px(i), py(i), bw, bh, b[2], b[0], { s: b[1], r: 7 }));
      if (i) kids.push(phone ? O.link([[px(i), py(i - 1) + bh / 2 + 5], [px(i), py(i) - bh / 2 - 8]], 'call', false) : O.link([[px(i - 1) + bw / 2 + 4, y], [px(i) - bw / 2 - 7, y]], 'call', false));
      if (b[3]) kids.push(phone ? O.link([[px(i) + bw / 2 + 5, py(i)], [252, py(i)]], 'reply', true) : O.link([[px(i), y + bh / 2 + 5], [px(i), y + 92]], 'reply', true),
        phone ? K.mid(194, py(i) - 9, b[3]) : O.note(px(i) + 10, y + 60, b[3]));
    });
    var a = ex[0], z = ex[ex.length - 1];
    if (phone) kids.push(K.cell(297, (py(a) + py(z)) / 2, 74, py(z) - py(a) + bh, bar[1], bar[0], { strong: true, r: 7 }));
    else kids.push(K.cell((px(a) + px(z)) / 2, y + 118, px(z) - px(a) + bw, 36, bar[1], bar[0], { strong: true, r: 7 }));
    return { svg: O.svg(s.W, phone ? py(n - 1) + bh / 2 + 12 : y + 148, aria, kids), legend: null };
  }

  /* turn · flow. Claim: one turn passes two gates, and each gate can end it with a refusal. Reason: one question moves through stages. The accent is the refusal. */
  function turn(phone) {
    return gates(phone, [
      ['rewrite', 'full question', 'sky', null], ['search', 'filter by role', 'sky', null], ['gate 1', 'similar?', 'stone', 'too far'],
      ['model', 'cites ids', 'lilac', null], ['gate 2', 'ids checked', 'stone', 'bad ids'], ['answer', 'and sources', 'mint', null]
    ], ['refuse', 'accent'], 'One turn of the bot. The question is rewritten. A filter by role and a search find the chunks. Gate 1 asks if a chunk is similar enough. If all are too far, the bot refuses. The model writes an answer with chunk ids. Gate 2 checks the ids. With bad ids, the bot refuses. If both gates pass, the user gets the answer with its sources.');
  }

  window.LESSON_FIGS = { turn: turn };
})();

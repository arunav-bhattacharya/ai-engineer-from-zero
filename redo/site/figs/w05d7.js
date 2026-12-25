/* w05d7 · Build: first RAG bot, part 2: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The two refusals come from part 3 and rag/ask.py: MIN_SCORE in code, then the rule in the prompt. The gates helper is the one of w06d6. */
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

  /* refuse · flow. Claim: code refuses before the model call, and the model refuses after it. Reason: one question moves through stages,
     and two of them can stop it (question 5). The accent is the code gate, the cheap and certain refusal. */
  function refuse(phone) {
    return gates(phone, [
      ['search', 'top chunks', 'sky', null], ['code', 'MIN_SCORE', 'accent', 'none above'],
      ['model', 'reads chunks', 'lilac', 'not there'], ['answer', 'with sources', 'mint', null]
    ], ['refuse', 'stone'], 'One question through the bot. The search finds the top chunks. Code checks MIN_SCORE: if no chunk is above it, code refuses, and the model gets no call. Otherwise the model reads the chunks. If the answer is not there, the model refuses with the same sentence. Else the user gets the answer with its sources.');
  }

  window.LESSON_FIGS = { refuse: refuse };
})();

/* w10d11 · Research with an evidence ledger: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The four checks and their order come from check_row() in part 3. The gates helper is the one of w06d6, with wider boxes. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* gates: one thing that moves through stages, and the stages that can send it out. boxes: [title, small text, material, exit words or null].
     Wide: left to right, the exit bar under the gates. Phone: top to bottom, the exit bar at the right. */
  function gates(phone, boxes, bar, aria) {
    var s = K.size(phone), n = boxes.length, kids = [], bh = 54, ex = [];
    boxes.forEach(function (b, i) { if (b[3]) ex.push(i); });
    var bw = phone ? 120 : n > 4 ? 98 : 130, g = phone ? 34 : n > 4 ? 26 : 40, x0 = s.C - (n * bw + (n - 1) * g) / 2 + bw / 2, y = 42;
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

  /* checks · flow. Claim: a quote passes four checks in order, and each bad kind fails at its own check. Reason: one row moves through
     stages, and each can reject it (question 5). The accent is the stance check, the one that people skip. */
  function checks(phone) {
    return gates(phone, [
      ['1 page', 'exists', 'stone', 'no page'], ['2 quote', 'exact', 'stone', 'fabricated'], ['3 version', 'current', 'stone', 'stale'],
      ['4 stance', 'words', 'accent', 'empty'], ['accept', 'the row', 'mint', null]
    ], ['reject', 'peach'], 'One ledger row through the four checks of check_row(), in order. 1: the page and the version exist. 2: the quote appears word for word: a fabricated quote fails here. 3: the version is the current one: a stale quote fails here. 4: the quote contains the words that the stance needs: a real but empty quote fails here. A row that passes all four is accepted.');
  }

  window.LESSON_FIGS = { checks: checks };
})();

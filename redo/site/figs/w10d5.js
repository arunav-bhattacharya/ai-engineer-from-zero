/* w10d5 · Cost control and model routing: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The order of the decisions comes from ask() in labs/w10/router.py (part 3). The gates helper is the one of w06d6. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* gates: one thing that moves through stages, and the stages that can send it out. boxes: [title, small text, material, exit words or null].
     Wide: left to right, the exit bar under the gates. Phone: top to bottom, the exit bar at the right. */
  function gates(phone, boxes, bar, aria) {
    var s = K.size(phone), n = boxes.length, kids = [], bh = 54, ex = [];
    boxes.forEach(function (b, i) { if (b[3]) ex.push(i); });
    var bw = phone ? 120 : n > 4 ? 108 : 130, g = phone ? 34 : n > 4 ? 24 : 40, x0 = s.C - (n * bw + (n - 1) * g) / 2 + bw / 2, y = 42;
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

  /* route · flow. Claim: a rule, NOT SURE and the budget decide which model answers. Reason: one question moves through stages, and two
     of them can send it to the strong model (question 5). The accent is the NOT SURE check: an escalated question pays for both calls. */
  function route(phone) {
    var r = gates(phone, [
      ['question', 'new', 'peach', null], ['hard?', 'long, why', 'stone', 'yes'], ['cheap', 'model', 'mint', null],
      ['NOT SURE?', 'pays both', 'accent', 'yes'], ['answer', 'cheap', 'mint', null]
    ], [phone ? 'strong' : 'strong model', 'sky'], 'One question through the router of router.py. The rule sends long, multi-part or why questions to the strong model. Other questions go to the cheap model. If it replies NOT SURE, the strong model gets one try, and the question pays for both calls. When the daily budget is spent, both ways to the strong model close.');
    return r;
  }

  /* prices · chart. Claim: Opus costs 40 times more than Haiku per token, and Fable 100 times more. Reason: four prices on one
     scale (question 1). The prices are the input list prices of part 2. The accent is Haiku, the base of the comparison. */
  function prices(phone) {
    var rws = [['Haiku 5.5', 0.10, '$0.10'], ['Sonnet 5.5', 2, '$2: 20x'], ['Opus 5.5', 4, '$4: 40x'], ['Fable 5.1', 10, '$10: 100x']];
    return K.rows(phone, 'INPUT PRICE, PER MILLION TOKENS', rws.map(function (r) { return [r[0], r[2], r[1] / 10, r[0] === 'Haiku 5.5']; }),
      'Four bars on one scale: the list price of one million input tokens. Haiku 5.5 costs $0.10, a bar too thin to see. Sonnet 5.5 costs $2, 20 times Haiku. Opus 5.5 costs $4, 40 times Haiku. Fable 5.1 costs $10, 100 times Haiku.');
  }

  window.LESSON_FIGS = { route: route, prices: prices };
})();

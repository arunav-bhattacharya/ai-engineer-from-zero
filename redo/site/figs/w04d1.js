/* w04d1 · Anatomy of a good prompt: the flat figures of the lesson page (Origin diagram kit).
   One figure for each part. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one in its
   sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and right
   margins and one accent. The numbers come from the test Mac of the course (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin;
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }

  /* Rows of bars on one scale. rws: [label, value text, part of the full width (0 to 1), accent, material]. */
  function rows(phone, capText, rws, aria) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 440, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var dy = 58, y0 = capText ? 50 : 24;
    if (capText) kids.push(O.note(C, 18, capText, { anchor: 'middle', caps: true }));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, w = Math.max(4, Math.round(r[2] * BW));
      kids.push(O.note(x0, y, r[0], { strong: !!r[3] }));
      kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: !!r[3] }));
      kids.push(bar(x0, y + 8, BW, 16, 'stone'));
      kids.push(r[3] ? accentBar(x0, y + 8, w, 16) : bar(x0, y + 8, w, 16, r[4] || 'mint'));
    });
    return { svg: O.svg(W, y0 + (rws.length - 1) * dy + 38, aria, kids), legend: null };
  }

  /* gaps: the words in the reply for the one-line prompt and for the structured prompt, 10 runs each. */
  function gaps(phone) {
    return rows(phone, phone ? 'WORDS IN THE REPLY' : 'WORDS IN THE REPLY · 10 RUNS EACH', [
      ['One-line prompt · shortest reply', '50', 50 / 106], ['One-line prompt · longest reply', '106', 1, true],
      ['Structured prompt · shortest reply', '14', 14 / 106], ['Structured prompt · longest reply', '33', 33 / 106]
    ], 'One ticket, 10 runs for each prompt on the test Mac. The one-line prompt gave replies of 50 to 106 words. The structured prompt gave replies of 14 to 33 words.');
  }

  /* parts: of 10 replies, how many had exactly the four labeled lines, with one part of the prompt removed. */
  function parts(phone) {
    return rows(phone, phone ? 'REPLIES WITH THE 4 LINES, OF 10' : 'REPLIES WITH THE FOUR LABELED LINES · OF 10', [
      ['Full prompt', '9', 0.9], ['No role line', '9', 0.9], ['No example', '10', 1],
      ['No format lines', '2', 0.2, true], ['No format lines and no example', '0', 0]
    ], 'Of 10 replies on the test Mac, 9 had the four labeled lines with the full prompt, 9 with no role line, 10 with no example, 2 with no format lines, and 0 with no format lines and no example.');
  }

  /* where: of 10 replies, how many gave the amount of the ticket, by the place of the rules and the ticket. */
  function where(phone) {
    return rows(phone, phone ? 'REPLIES WITH THE AMOUNT, OF 10' : 'REPLIES WITH THE AMOUNT OF THE TICKET · OF 10', [
      ['Rules and ticket in one message', '0', 0], ['System prompt, ticket with no tags', '7', 0.7],
      ['System prompt, ticket in tags', '10', 1, true]
    ], 'A ticket that ends with an order to write a poem. Of 10 replies on the test Mac, 0 gave the amount when rules and ticket were in one message, 7 with a system prompt and no tags, and 10 with a system prompt and tags.');
  }

  /* rules: of 10 replies, how many followed a vague length rule and an exact one. */
  function rules(phone) {
    return rows(phone, phone ? 'REPLIES OF 10' : 'REPLIES THAT FOLLOWED THE RULE · OF 10', [
      ['"Keep it short" · 3 bullets', '0', 0], ['"Exactly 3 bullets" · 3 bullets', '10', 1, true],
      ['"At most 12 words" · no longer line', '7', 0.7]
    ], 'Of 10 replies on the test Mac, 0 had 3 bullets with the rule to keep it short. With the exact rule, 10 had exactly 3 bullets, and 7 had no line above 12 words.');
  }

  /* tricks: the number of different replies in 10 runs of the one-line prompt, with and without temperature 0. */
  function tricks(phone) {
    return rows(phone, phone ? 'DIFFERENT REPLIES IN 10 RUNS' : 'DIFFERENT REPLIES IN 10 RUNS OF THE ONE-LINE PROMPT', [
      ['Default temperature', '10', 1], ['Temperature 0', '1', 0.1, true]
    ], 'The one-line prompt on the local model, 10 runs each. With the default temperature, the 10 replies were all different. With temperature 0, the model gave one reply of 82 words 10 times.');
  }

  /* test: the amount line for a ticket with one payment made twice, 10 runs with the format as it is and 10 with one more word in it. */
  function test(phone) {
    return rows(phone, phone ? 'THE AMOUNT LINE IN 10 RUNS' : 'THE AMOUNT LINE FOR ONE TICKET · 10 RUNS EACH', [
      ['Format as it is · $19.99', '8', 0.8], ['Format as it is · $39.98', '2', 0.2, true],
      ['"Amount of one payment" · $19.99', '10', 1]
    ], 'A ticket with a payment of $19.99 made twice, 10 runs each on the test Mac. With the format as it is, the amount line was $19.99 in 8 runs and $39.98 in 2. With the words amount of one payment in the format, it was $19.99 in 10 runs.');
  }

  window.LESSON_FIGS = { gaps: gaps, parts: parts, where: where, rules: rules, tricks: tricks, test: test };
})();

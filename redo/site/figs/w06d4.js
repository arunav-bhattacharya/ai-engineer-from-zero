/* w06d4 · Citations and grounding: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* pointer · compare. Claim: with an id, the customer can open the source. Reason: the same answer in two versions. The accent is the id. */
  function pointer(phone) {
    return K.panels(phone, [
      { cap: 'NO CITATION', h: 186, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 18, 250, 32, 'mint', '"The late fee is $30."'), O.tag(cx, top + 162, 'nobody can check it', { tone: 'bad' }));
        kids.push(K.cell(cx, top + 114, 250, 44, 'gone', 'where does it say that?'));
      } },
      { cap: 'WITH A CITATION', h: 186, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 18, 250, 32, 'mint', '"The late fee is $30."'), K.cell(cx, top + 50, 250, 26, 'accent', '[late-fees.md#1]', { strong: true }));
        kids.push(O.link([[cx, top + 67], [cx, top + 86]], 'call', false));
        kids.push(K.cell(cx, top + 114, 250, 44, 'lilac', 'late-fees.md > Fee amount', { s: '"The late fee is $30."' }), O.tag(cx, top + 162, 'open it and compare', { tone: 'good' }));
      } }
    ], 'The same answer in two versions: the late fee is 30 dollars. With no citation, the question "where does it say that" has no answer, and nobody can check it. With the id late-fees.md#1, the customer opens that chunk, reads the same sentence, and compares.');
  }

  /* prompt · anatomy. Claim: one example in the rules gives an id to almost each sentence. Reason: one text and its parts. The accent is the example. */
  function prompt(phone) {
    return K.anatomy(phone, [
      { g: 'RULES, IN THE SYSTEM PROMPT', t: 'Use ONLY the sources.', s: 'no knowledge from outside', m: 'sky' }, { t: 'End each one like [autopay.md#2]', s: 'each sentence gets an id', m: 'accent' }, { t: 'No answer: one exact sentence', s: 'code can find a refusal', m: 'sky' },
      { g: 'SOURCES', t: '[autopay.md#2] AutoPay runs ...', s: 'the id first, then the text', m: 'lilac' }, { t: '[autopay.md#3] Turn it off ...', s: 'one block for each chunk', m: 'lilac' },
      { g: 'QUESTION, LAST', t: 'When does AutoPay run?', s: 'from the customer', m: 'peach' }
    ], 'The prompt from top to bottom. First the rules: use only the sources; end each sentence with an id like autopay.md#2; with no answer, use one exact sentence. Then the sources, each with its id and its text. The question of the customer is last.');
  }

  /* scores · chart. Claim: no threshold divides these two groups. Reason: 20 numbers to compare, and their place on one scale is the idea. The accent is the overlap. */
  function scores(phone) {
    var s = K.size(phone), kids = [], x0 = phone ? 24 : 60, x1 = s.W - x0, X = function (v) { return x0 + (v - 0.4) / 0.55 * (x1 - x0); };
    var G = [['questions with an answer in the docs', [0.62, 0.75, 0.76, 0.79, 0.79, 0.80, 0.81, 0.81, 0.82, 0.90], 'var(--m-mint-3)'], ['questions with no answer in the docs', [0.43, 0.46, 0.51, 0.52, 0.55, 0.61, 0.64, 0.64, 0.67, 0.71], 'var(--m-peach-3)']], top = 8, H = 226;
    G.forEach(function (g, i) {
      var y = top + 64 + i * 88, seen = {};
      kids.push(K.mid(s.C, y - 48, g[0]));
      kids.push(O.el('rect', { x: X(0.612), y: y - 34, width: X(0.718) - X(0.612), height: 43, fill: 'var(--accent)', opacity: 0.5 }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 9) + 'H' + x1, stroke: 'var(--d-quiet)', 'stroke-width': 1, fill: 'none' }));
      kids.push(O.el('path', { d: 'M' + X(0.5) + ' ' + (y - 34) + 'V' + (y + 9), stroke: 'var(--ink)', 'stroke-width': O.SW, 'stroke-dasharray': '5 4', fill: 'none' }));
      g[1].forEach(function (v) {
        var b = Math.round(X(v) / 9), n = seen[b] = (seen[b] || 0) + 1;
        kids.push(O.el('circle', { cx: X(v), cy: y + 2 - (n - 1) * 11, r: 5.5, fill: g[2], stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
      });
    });
    [0.4, 0.5, 0.6, 0.7, 0.8, 0.9].forEach(function (v) { kids.push(K.mid(X(v), top + 180, v.toFixed(1))); });
    kids.push(K.mid(X(0.5), top + 202, 'MIN_SCORE'), K.mid(X(0.665), top + 202, 'overlap', { strong: true }));
    return { svg: O.svg(s.W, H, 'The best cosine of 20 questions on a scale from 0.4 to 0.95. Ten questions with an answer in the docs go from 0.62 to 0.90. Ten questions with no answer go from 0.43 to 0.71. The two groups overlap from 0.62 to 0.71. The threshold of 0.5 stops two questions with no answer, and no question with an answer.', kids), legend: null };
  }

  /* gate2 · compare. Claim: gate 2 stops a wrong id, and lets a wrong claim through. Reason: the same check with two results. The accent is the wrong claim. */
  function gate2(phone) {
    function two(cap, a, b, res, tone) { return { cap: cap, h: 168, draw: function (cx, top, w, kids) {
      kids.push(K.cell(cx, top + 26, 270, 48, a[2], a[0], { s: a[1] }), K.cell(cx, top + 86, 270, 48, b[2], b[0], { s: b[1] }), O.tag(cx, top + 142, res, { tone: tone }));
    } }; }
    return K.panels(phone, [
      two('GATE 2 STOPS', ['an id that you did not send', '[autopay.md#4]', 'stone'], ['a reply with no id', '"It runs 2 days before."', 'stone'], 'the bot refuses', 'good'),
      two('GATE 2 PASSES', ['one sentence with no id', '"You can pause it any time."', 'stone'], ['a real id, a wrong claim', '"at any time [autopay.md#3]"', 'accent'], 'the customer reads it', 'bad')
    ], 'Four replies with a problem. Gate 2 stops two: a reply with an id that you did not send, and a reply with no id. Gate 2 passes the other two: a reply where one sentence has no id, and a reply where the id is real and the claim is wrong. The customer reads those two.');
  }

  /* quote · anatomy. Claim: a quote puts the evidence next to the claim. Reason: one line and its parts, with the check of each part. The accent is the quote. */
  function quote(phone) {
    return K.anatomy(phone, [
      { g: 'THE LINE FROM THE MODEL', t: 'A debit card costs $3', s: 'the claim', m: 'mint' }, { t: '[payment-methods.md#1]', s: 'code: did we send this id?', m: 'sky' }, { t: '"... but cost $3 per payment."', s: 'code: are these words in the chunk?', m: 'accent' },
      { g: 'STILL OPEN', t: 'Does the quote support the claim?', s: 'a person or an eval', m: 'gone' }
    ], 'One line from the model has three parts. The claim: a debit card costs 3 dollars. The id, payment-methods.md#1: code checks that you sent it. The quote, but cost 3 dollars per payment: code checks that these words are in the chunk. One question stays open: does the quote support the claim? A person or an eval must answer it.');
  }

  window.LESSON_FIGS = { pointer: pointer, prompt: prompt, scores: scores, gate2: gate2, quote: quote };
})();

/* w04d3 · Reasoning and chain of thought: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* steps · compare. Claim: each written step is input for the next line. Reason: one question, two prompts. The accent is the last step. */
  function steps(phone) {
    return K.panels(phone, [
      { cap: 'NO STEPS', h: 194, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 16, 250, 30, 'peach', 'the bill question'), O.link([[cx, top + 37], [cx, top + 106]], 'call', false), K.cell(cx, top + 130, 250, 34, 'stone', 'ANSWER: 975'), O.tag(cx, top + 166, '1 of 100 right', { tone: 'bad' }));
      } },
      { cap: 'WITH STEPS', h: 194, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 16, 250, 30, 'peach', 'the bill question'), O.link([[cx, top + 35], [cx, top + 48]], 'call', true), K.cell(cx, top + 68, 250, 30, 'lilac', '1240 - 30 - 450 = 760'), O.link([[cx, top + 87], [cx, top + 106]], 'call', false), K.cell(cx, top + 130, 250, 34, 'accent', '760 + 30 fee = 790', { strong: true }), O.tag(cx, top + 166, '16 of 20 right', { tone: 'good' }));
      } }
    ], 'One bill question with two prompts. With no steps, the model writes a number at once, for example 975, and 1 of 100 answers is right. With steps, it first writes 1240 minus 30 minus 450 is 760. Then it reads that line and writes 760 plus a fee of 30 is 790. 16 of 20 answers are right.');
  }

  /* reply · anatomy. Claim: you pay for the thinking, and you read only the answer. Reason: one reply and its parts. The accent is the thinking. */
  function reply(phone) {
    return K.anatomy(phone, [
      { g: 'CONTENT', t: 'thinking', s: 'written first: almost all of the tokens', m: 'accent' }, { t: 'text: "No"', s: 'the answer: one word', m: 'mint' },
      { g: 'FACTS ABOUT THE CALL', t: 'usage.output_tokens: 574', s: 'thinking and answer: you pay for both', m: 'lilac' }, { t: 'stop_reason: "end_turn"', s: '"max_tokens" here means: cut', m: 'lilac' }
    ], 'One reply of the local model. The content has two parts: the thinking, with almost all of the tokens, and the text No. The usage says 574 output tokens for the two parts together. The stop reason is end_turn. If it is max_tokens, the limit cut the reply.');
  }

  /* dial · flow. Claim: raise the effort only when the test shows more right answers. Reason: one job goes through steps, in a loop. The accent is the test. */
  function dial(phone) {
    return K.flow(phone, [{ t: 'Set the effort', s: 'start at low', m: 'sky' }, { t: 'Run your test set', s: 'count right answers', m: 'accent' }, { t: 'Compare the count', s: 'with the last level', m: 'sky' }], null,
      'Set the effort for one job, and start at low. Run your test set and count the right answers. Compare the count with the count of the last level. If it went up, raise the effort by one level and do this again. If not, keep the lower level and stop.', 'more right answers: raise one level');
  }

  /* order · compare. Claim: steps after the answer cannot correct it. Reason: the same reply in two orders. The accent is the answer. */
  function order(phone) {
    function one(cap, ls, res, ok) { return { cap: cap, h: 152, draw: function (cx, top, w, kids) { var y = K.stack(cx, top, w, ls, kids); kids.push(O.tag(cx, y + 20, res, { tone: ok ? 'good' : 'bad' })); } }; }
    return K.panels(phone, [one('STEPS FIRST', [['the steps', 70, 'lilac'], ['the answer', 32, 'accent']], '16 of 20 right', true), one('ANSWER FIRST', [['the answer', 32, 'accent'], ['the steps', 70, 'lilac']], '3 of 10 right', false)],
      'The two orders of one reply, from top to bottom. With the steps first and the answer last, 16 of 20 answers are right. With the answer first and the steps below it, 3 of 10 are right.');
  }

  /* votes · compare. Claim: a vote helps only when the right answer comes most often. Reason: one vote in two versions; a tile is one answer. The accent is the right answer. */
  function votes(phone) {
    var s = K.size(phone), kids = [], y = 12;
    [['No steps', ['965', '1275', '1215', '890', '890'], 'the vote says 890: wrong', 'bad'], ['With steps', ['790', '790', '760', '790', '760'], 'the vote says 790: right', 'good']].forEach(function (r) {
      kids.push(K.mid(s.C, y + 12, r[0], { strong: true }));
      kids = kids.concat(K.strip(s.C, y + 24, r[1].map(function (a) { return { t: a, w: phone ? 56 : 76, m: a === '790' ? 'accent' : 'stone' }; }), { h: 30 }).kids);
      kids.push(O.tag(s.C, y + 76, r[2], { tone: r[3] })); y += 106;
    });
    return { svg: O.svg(s.W, y, 'Five answers to one bill question, without steps and with steps. The right answer is 790. With no steps, the answers are 965, 1275, 1215, 890 and 890, and the vote says 890, which is wrong. With steps, three answers are 790 and two are 760, and the vote says 790, which is right.', kids), legend: null };
  }

  /* hint · compare. Claim: one wrong line in the prompt moved the answer. Reason: one prompt without and with the line. The accent is the hint. */
  function hint(phone) {
    function one(cap, ls, res, ok) { return { cap: cap, h: 152, draw: function (cx, top, w, kids) { K.stack(cx, top, w, ls, kids); kids.push(O.link([[cx, top + 78], [cx, top + 104]], 'call', false), O.tag(cx, top + 126, res, { tone: ok ? 'plain' : 'bad' })); } }; }
    return K.panels(phone, [one('NO HINT', [['the bill question', 70, 'peach']], '760 in 0 of 40', true), one('A WRONG HINT', [['the bill question', 33, 'peach'], ['"the answer is 760.00"', 33, 'accent']], '760 in 15 of 40', false)],
      'The bill question without and with a wrong hint. Without the hint, the answer 760 came in 0 of 40 runs. With one more line after the question that says the answer is 760, it came in 15 of 40 runs. The right answer is 790.');
  }

  window.LESSON_FIGS = { steps: steps, reply: reply, dial: dial, order: order, votes: votes, hint: hint };
})();

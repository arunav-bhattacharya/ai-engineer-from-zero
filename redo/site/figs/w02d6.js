/* w02d6 · Picking a model: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* wait · chart. Claim: with thinking on, the small model made you wait about 30 times as long. Reason: question 1, the reader compares the wait of four runs. The wait for one answer, by model size and thinking. The accent is the longest wait: the small model with thinking on. */
  function wait(phone) {
    return K.rows(phone, 'SECONDS FOR ONE ANSWER', [
      ['Small model · thinking off', '0.9 s', 0.9 / 29], ['Larger model · thinking off', '1.7 s', 1.7 / 29],
      ['Larger model · thinking on', '14 s', 14 / 29], ['Small model · thinking on', '29 s', 1, true]
    ], 'On the test Mac, the small model answered in 0.9 seconds with thinking off and in 29 seconds with thinking on. The larger model answered in 1.7 seconds with thinking off and in 14 seconds with thinking on.');
  }

  /* limits · flow. Claim: two hard limits leave two of four models. Reason: question 5, four candidates go forward through two gates. Four candidates go through two hard limits. A line that stops is a model that is out. The accent is the first stop. */
  function limits(phone) {
    var s = K.size(phone), step = phone ? 86 : 160, kids = [], names = phone ? ['qwen 4b', 'qwen 9b', 'nomic', 'hosted'] : ['qwen3.5:4b', 'qwen3.5:9b', 'nomic-embed-text', 'a hosted model'], stop = [3, 3, 2, 1];
    var gw = phone ? 324 : 640, g1 = 80, g2 = 168, yb = 244;
    names.forEach(function (n, i) {
      var x = s.C + (i - 1.5) * step, go = stop[i];
      kids.push(O.tag(x, 18, n));
      kids.push(O.link([[x, 34], [x, g1 - 24]], 'call', go < 3));
      if (go > 1) kids.push(O.link([[x, g1 + 22], [x, g2 - 24]], 'call', go < 3)); else kids.push(O.tag(x, g1 + 36, 'out', { tone: 'accent' }));
      if (go > 2) kids.push(O.link([[x, g2 + 22], [x, yb - 20]], 'call', false), O.tag(x, yb, 'shortlist', { tone: 'good' })); else if (go === 2) kids.push(O.tag(x, g2 + 36, 'out', { tone: 'bad' }));
    });
    kids.push(K.cell(s.C, g1, gw, 34, 'mint', '1 · The data stays on the Mac', { r: 7, strong: true }), K.cell(s.C, g2, gw, 34, 'mint', '2 · The model can call tools', { r: 7, strong: true }));
    return { svg: O.svg(s.W, yb + 20, 'Four models go through two hard limits. The hosted model stops at the first limit: the data stays on the Mac. The model nomic-embed-text stops at the second limit: it cannot call tools. The models qwen3.5:4b and qwen3.5:9b are the shortlist.', kids), legend: null };
  }

  /* same · compare. Claim: each model passed the 4 checks, so this test cannot rank them. Reason: question 3, the same checks on two models. The same four checks on two models. The accent is the result, which is the same. */
  function same(phone) {
    function one(m) {
      return { cap: m, h: 172, draw: function (cx, top, w, kids) {
        ['at most 12 words', 'all in lowercase', 'uses "due date"', 'only JSON, two keys'].forEach(function (t, i) { kids.push(K.cell(cx - 24, top + 14 + i * 33, 190, 28, 'stone', t), O.tag(cx + 102, top + 14 + i * 33, 'pass', { tone: 'good' })); });
        kids.push(O.tag(cx, top + 152, '4 of 4', { tone: 'accent' }));
      } };
    }
    return K.panels(phone, [one('SMALL MODEL · 4B'), one('LARGER MODEL · 9B')], 'Four checks on two models: at most 12 words, all in lowercase, uses the words due date, and only JSON with two keys. The small model passed 4 of 4. The larger model passed 4 of 4 too, so the test cannot rank them.');
  }

  /* gap · chart. Claim: a lead of 7 points wins 51 votes of 100. Reason: question 1, the reader compares the votes of three leads. The votes that a lead in points wins. The accent is the lead of 7 points, the gap at the top of the board. */
  function gap(phone) {
    return K.rows(phone, 'VOTES WON OF 100', [
      ['Lead of 7 points', '51', 0.51, true], ['Lead of 100 points', '64', 0.64], ['Lead of 400 points', '91', 0.91]
    ], 'A lead of 7 points wins 51 votes of 100. A lead of 100 points wins 64 votes of 100. A lead of 400 points wins 91 votes of 100.');
  }

  /* price · chart. Claim: the same job costs 40 times as much on the largest model. Reason: question 1, the reader compares the cost of one job on three models. One job on three models. The accent is the largest model. */
  function price(phone) {
    return K.rows(phone, 'COST OF 10,000 REPLIES', [
      ['Claude Haiku 5.5', '$3.50', 3.5 / 140], ['Claude Sonnet 5.5', '$70', 0.5], ['Claude Opus 5.5', '$140', 1, true]
    ], 'A job of 10,000 replies costs 3 dollars 50 on Claude Haiku 5.5, 70 dollars on Claude Sonnet 5.5 and 140 dollars on Claude Opus 5.5.');
  }

  /* runs · chart. Claim: with clear labels in the prompt, the small model passed too. Reason: question 1, the reader compares the right labels of four runs. Right labels of 8 tickets, with two prompts. The accent is the small model with the clear prompt: the pick. */
  function runs(phone) {
    return K.rows(phone, 'RIGHT LABELS OF 8', [
      ['First prompt · larger model', '7 of 8', 7 / 8], ['First prompt · small model', '6 of 8', 6 / 8],
      ['Clear labels · larger model', '8 of 8', 1], ['Clear labels · small model', '8 of 8', 1, true]
    ], 'With the first prompt, the larger model got 7 of 8 labels right, and the small model got 6 of 8. With clear labels in the prompt, each model got 8 of 8.');
  }

  window.LESSON_FIGS = { wait: wait, limits: limits, same: same, gap: gap, price: price, runs: runs };
})();

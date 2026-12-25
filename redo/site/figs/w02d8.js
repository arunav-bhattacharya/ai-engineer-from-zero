/* w02d8 · How models are trained: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from part 2: gpt-oss-120b stores 117B parameters, runs 5.1B for each token, 4 of 128 experts. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* experts · compare. Claim: a dense model runs all its parameters for each token, and MoE runs only a few experts. Reason: one token
     in two kinds of model (question 3); the difference is which part runs. The accent is the 4 experts that run. */
  function experts(phone) {
    function grid(cx, y, kids, on) {
      var n = 16, c = 14, g = 3, x0 = cx - (n * (c + g) - g) / 2;
      for (var i = 0; i < 128; i++) kids.push(K.rect(x0 + (i % n) * (c + g), y + Math.floor(i / n) * (c + g), c, c, on === true ? 'mint' : on.indexOf(i) >= 0 ? 'accent' : 'stone', 2));
    }
    function side(cap, mid, on, tag, tone) {
      return { cap: cap, h: 298, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 18, 120, 30, 'lilac', 'one token', { r: 5 }), O.link([[cx, top + 37], [cx, top + 58]], 'call', false));
        kids.push(K.cell(cx, top + 82, 200, 34, mid[1], mid[0], { r: 5 }), O.link([[cx, top + 103], [cx, top + 124]], 'call', false));
        grid(cx, top + 130, kids, on);
        kids.push(O.tag(cx, top + 284, tag, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      side('DENSE', ['feed-forward layer', 'stone'], true, 'every parameter runs', 'plain'),
      side('MIXTURE OF EXPERTS', ['router picks 4', 'sky'], [5, 38, 77, 118], '4 of 128 experts run', 'plain')
    ], 'One token in two kinds of model. In a dense model, every parameter runs for each token. In a mixture of experts, a router picks 4 of 128 experts for the token, and the rest sit idle. gpt-oss-120b stores 117 billion parameters and runs 5.1 billion for each token.');
  }

  /* signal · flow. Claim: each stage of post-training gets its signal from a different place. Reason: one model goes through stages
     (question 5). The accent is the last stage, where a checker replaces people. */
  function signal(phone) {
    return K.flow(phone, [
      { t: 'SFT', s: 'written answers', m: 'stone', under: 'people write' },
      { t: 'preference', s: 'pairs of answers', m: 'stone', under: 'people pick' },
      { t: 'RL with checks', s: 'right or wrong', m: 'accent', under: 'a checker scores' }
    ], ['', ''], 'Three stages of post-training. Supervised fine-tuning learns from answers that people write. Preference tuning learns from pairs of answers, where people pick the better one. RL with verifiable rewards learns from a checker that says right or wrong, with no person in the loop.');
  }

  /* mix · chart. Claim: half of the Llama 3 mix is general text. Reason: four shares of one whole (question 1). The shares come
     from part 1. The accent is general knowledge. */
  function mix(phone) {
    var rws = [['general knowledge', 50], ['math and reasoning', 25], ['code', 17], ['multilingual text', 8]];
    return K.rows(phone, 'THE PRE-TRAINING MIX OF LLAMA 3', rws.map(function (r) { return [r[0], 'about ' + r[1] + '%', r[1] / 100, r[1] === 50]; }),
      'Four bars on one scale from 0 to 100%: the data mix of Llama 3. About 50% is general knowledge, 25% math and reasoning, 17% code and 8% multilingual text.');
  }

  window.LESSON_FIGS = { experts: experts, signal: signal, mix: mix };
})();

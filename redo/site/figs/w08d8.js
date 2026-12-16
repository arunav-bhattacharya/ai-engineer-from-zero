/* w08d8 · Agentic RAG: the flat figures of the lesson page. One figure for each part that has a relation; the kind comes
   from the text (figs/kinds.js). The numbers come from the labs of the lesson (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* paths · compare. Claim: the pipeline runs the same four steps for each question, and the agent lets the model pick each
     next step. Reason: question 3, one bot in two versions. The accent is the step that the model picks. */
  function paths(phone) {
    function one(cap, boxes, loop) {
      return { cap: cap, h: 206, draw: function (cx, top, w, kids) {
        var bw = Math.min(w - 64, 230), ys = [];
        boxes.forEach(function (b, i) {
          var y = top + 22 + i * 56; ys.push(y);
          kids.push(K.cell(cx, y, bw, 30, b[1], b[0], { r: 6, strong: b[1] === 'accent' }));
          if (i) kids.push(O.link([[cx, y - 56 + 20], [cx, y - 23]], 'call', false));
        });
        if (loop) {
          var xr = cx + bw / 2 + 18;
          kids.push(O.link([[cx + bw / 2 + 5, ys[2]], [xr, ys[2]], [xr, ys[1]], [cx + bw / 2 + 8, ys[1]]], 'call', false));
          kids.push(O.el('rect', { x: cx - bw / 2 - 20, y: ys[1], width: 2, height: 2, fill: 'none' }));
        }
      } };
    }
    return K.panels(phone, [
      one('THE PIPELINE: A FIXED PATH', [['rewrite the question', 'stone'], ['search once', 'sky'], ['refuse if the score is low', 'stone'], ['answer and cite', 'mint']]),
      one('THE AGENT: A LOOP', [['router: pick a path', 'stone'], ['the model picks a step', 'accent'], ['run that tool', 'sky'], ['gates, then answer', 'mint']], true)
    ], 'One bot in two versions. The pipeline runs the same four steps for each question: rewrite the question, search once, refuse if the score is low, answer and cite. The agent first routes the message. Then the model picks a step, your code runs that tool, and the loop goes back to the model until it answers. Gates check the answer before it leaves.');
  }

  /* router · flow (fan). Claim: one cheap call labels the message, and each label gets only the tools that it needs. Reason:
     question 5, one message goes through the router to one of three paths. The accent is docs, the label when the router is unsure. */
  function router(phone) {
    return K.fan(phone, { t: 'a customer message', m: 'peach' }, { t: 'router: one cheap call', m: 'stone' }, [
      { t: 'direct', tag: 'no tools', m: 'sky' },
      { t: 'docs', tag: '2 search tools', m: 'accent' },
      { t: 'account', tag: 'all 5 tools', m: 'sky' }
    ], 'One customer message goes to the router, which is one cheap model call. It picks one of three labels. Direct gets no tools. Docs gets the two search tools, and it is also the label when the router is unsure. Account gets the two search tools and the three bill-pay tools.');
  }

  /* weak · chart. Claim: only the off-topic query scores under 0.5, so the WEAK note is rare. Reason: question 1, four best
     similarities on one scale. The accent is the one query under the limit. */
  function weak(phone) {
    var s = function (v) { return v / 0.8; };
    return K.rows(phone, 'BEST SIMILARITY · WEAK UNDER 0.50', [
      ['Can I pay with PayPal?', '0.71', s(0.71)],
      ['crypto wallet', '0.56', s(0.556)],
      ['weather tomorrow', '0.56', s(0.555)],
      ['who won the world cup', '0.44 · WEAK', s(0.44), true]
    ], 'Four queries and the best cosine similarity of each, on one scale. Can I pay with PayPal: 0.71. Crypto wallet: 0.56. Weather tomorrow: 0.56. Who won the world cup: 0.44, the only one under the limit of 0.50, so only that search comes back WEAK.');
  }

  /* misses · chart. Claim: most misses of the agent were refusals, not wrong facts. Reason: question 1, four counts of one run
     on one scale. The accent is the checker that said NO to good evidence, the gate of this part. */
  function misses(phone) {
    var s = function (v) { return v / 6; };
    return K.rows(phone, '12 MISSES IN ONE RUN · QWEN3.5:9B', [
      ['answered before a doc search', '5', s(5)],
      ['checker said NO to good evidence', '5', s(5), true],
      ['router picked direct', '1', s(1)],
      ['cited, but missed a fact', '1', s(1)]
    ], 'The 12 misses of the agent in one compare run with qwen3.5:9b, sorted by kind. 5 times the model answered before a doc search. 5 times the checker said NO to good evidence, and the agent refused. Once the router picked direct, so the reply had no citation. Once the reply cited the right doc but missed a fact.');
  }

  /* evals · chart. Claim: the pipeline passed more evals with about a quarter of the model calls. Reason: question 1, four
     results on one scale. The accent is the pipeline on the 9b model, the winner. */
  function evals(phone) {
    var s = function (v) { return v / 21; };
    return K.rows(phone, 'EVALS PASSED OF 21 · CALLS A QUESTION', [
      ['pipeline, 9b', '18 · 1 call', s(18), true],
      ['agent, 9b', '13 to 16 · about 4 calls', s(16)],
      ['pipeline, 4b', '16 · 1 call', s(16)],
      ['agent, 4b', '5 or 6 · 4.5 calls', s(6)]
    ], 'Evals passed of 21 and model calls a question. With qwen3.5:9b, the pipeline passed 18 in each of three runs with 1 call a question, and the agent passed 13 to 16 with 3.6 to 4.2 calls. With qwen3.5:4b, the pipeline passed 16 with 1 call, and the agent passed 5 or 6 with 4.5 calls. The agent bars show the best run.');
  }

  window.LESSON_FIGS = { paths: paths, router: router, weak: weak, misses: misses, evals: evals };
})();

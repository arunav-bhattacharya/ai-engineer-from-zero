/* The concept video of w03d6 (Cost, latency, caching): its flat figures (conceptvideo.py, panel kind figure).
   Each function gets phone (false in a video) and the state of the beat (st.beat), so the accent moves to the part
   that the voice names. Built with window.OriginKinds (redo/site/figs/kinds.js). Every number is in the lesson text. */
(function () {
  var K = window.OriginKinds;
  var at = function (st, list) { return list[Math.min(st.beat || 0, list.length - 1)]; };

  /* cachecost · chart. Claim: a cache read costs a small part of a normal send. Reason: question 1, three prices of the
     same 5,000 tokens. The example of lesson part 4, on Sonnet 5.5. The accent follows the voice. */
  function cachecost(phone, st) {
    var hot = at(st, [0, 1, 2]);
    return K.rows(phone, 'A POLICY OF 5,000 TOKENS ON SONNET 5.5', [
      ['Send it normally', '$0.01', 0.01 / 0.0125, hot === 0, 'stone'],
      ['Cache write, one time', '$0.0125', 1, hot === 1, 'stone'],
      ['Each cache read', '$0.0005', 0.0005 / 0.0125, hot === 2, 'stone']
    ], 'The same policy of 5,000 tokens on Sonnet 5.5. A normal send costs 0.01 dollars. The cache write costs 0.0125 dollars, one time. Each cache read costs 0.0005 dollars.');
  }

  /* chat20 · chart. Claim: a cache cuts a chat of 20 turns from $0.340 to $0.104. Reason: question 1, two totals. The worked
     example of the lesson and the output of w03/cost.py. The accent is the cached chat. */
  function chat20(phone, st) {
    return K.rows(phone, 'ONE CHAT OF 20 TURNS ON SONNET 5.5', [
      ['No cache', '$0.340', 1, false, 'stone'],
      ['Automatic cache', '$0.104', 0.104 / 0.34, true]
    ], 'One support chat of 20 turns on Sonnet 5.5 costs 0.340 dollars with no cache and 0.104 dollars with the automatic cache.');
  }

  /* prefix · anatomy. Claim: stable parts go first, the parts that change go last. Reason: question 2, one prompt and its
     parts, from the top. The order of lesson part 5. The accent follows the voice. */
  function prefix(phone, st) {
    var hot = at(st, [[0, 1, 2], [3, 4], [0], [0, 1, 2, 3, 4]]);
    var parts = [['Tools', 'stable: the same on each call'], ['System prompt', 'stable: no time, no request id'], ['Long documents', 'stable: the same order'],
      ['History', 'changes on each turn'], ['The new question', 'changes on each call']];
    return K.anatomy(phone, parts.map(function (p, i) {
      return { t: p[0], s: p[1], m: hot.indexOf(i) >= 0 ? 'accent' : i < 3 ? 'butter' : 'peach', g: i === 0 ? 'THE TOP OF THE PROMPT' : i === 3 ? 'THE END OF THE PROMPT' : '' };
    }), 'One prompt from the top: the tools, the system prompt and the long documents stay the same. The history and the new question change, so they go last.');
  }

  /* batch · flow. Claim: a batch runs work that can wait at half the price. Reason: question 5, one job moves through three
     stages. The three steps of lesson part 6. The accent follows the voice. */
  function batch(phone, st) {
    var hot = at(st, [0, 1, 2]);
    var boxes = [['Submit one job', 'each request: a custom_id'], ['The provider runs it', 'in 24 h or less, at 50%'], ['Get the results', 'match by custom_id']];
    return K.flow(phone, boxes.map(function (b, i) { return { t: b[0], s: b[1], m: i === hot ? 'accent' : 'stone' }; }), ['many requests', 'any order'],
      'A batch: you submit many requests as one job, each with its own custom_id. The provider runs them in 24 hours or less at 50 percent of the price. You get the results and match each one by its custom_id.');
  }

  window.CONCEPT_FIGS = { cachecost: cachecost, chat20: chat20, prefix: prefix, batch: batch };
})();

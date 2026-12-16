/* w04d4 · Context engineering: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The order of the seven parts comes from part 3 of the lesson. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* order · anatomy. Claim: with the stable parts first, the cache can read them again. Reason: one request and its seven parts. The accent is the edge of the cache. */
  function order(phone) {
    var s = K.size(phone), C = s.C, w = phone ? 300 : 340, kids = [], y = 18;
    function group(title, list, m) {
      kids.push(K.caps(C, y, title)); y += 12;
      list.forEach(function (t) { kids.push(K.cell(C, y + 15, w, 30, m, t, { r: 5 })); y += 36; });
    }
    group('THE SAME IN EACH CALL', ['system rules and format', 'tool definitions', 'fixed examples', 'reference documents'], 'mint');
    kids.push(K.cell(C, y + 18, w, 28, 'accent', 'the cache ends here', { strong: true, r: 5 })); y += 58;
    group('NEW OR CHANGED', ['summary of older turns', 'recent turns', 'the current question'], 'stone');
    return { svg: O.svg(s.W, y + 6, 'One request from the top to the bottom. First come the parts that are the same in each call: system rules and format, tool definitions, fixed examples and reference documents. The cache can read all of these again. Under that line come the parts that are new or changed: the summary of older turns, the recent turns and the current question.', kids), legend: null };
  }

  window.LESSON_FIGS = { order: order };
})();

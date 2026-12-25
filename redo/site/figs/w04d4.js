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

  /* compact · compare. Claim: 27 old turns become four lines, and the exact facts stay. Reason: one history in two versions, before and
     after compaction (question 3). The accent is the line with the reference number, a fact that must stay word for word. */
  function compact(phone) {
    return K.panels(phone, [
      { cap: '27 OLD TURNS', h: 222, draw: function (cx, top, w, kids) {
        var t = [['small talk', 'stone'], ['autopay failed on 3 Oct', 'peach'], ['small talk', 'stone'], ['a $25 late fee posted', 'peach'], ['20 more turns', 'gone'], ['waiver asked, BP-48213', 'peach'], ['small talk', 'stone']];
        t.forEach(function (r, i) { kids.push(K.cell(cx, top + 14 + i * 30, 250, 24, r[1], r[0], { r: 4 })); });
      } },
      { cap: 'FOUR LINES', h: 222, draw: function (cx, top, w, kids) {
        var t = [['Autopay failed on 3 Oct.', 'mint'], ['A $25 late fee posted.', 'mint'], ['Waiver asked, ref BP-48213.', 'accent'], ['We said billing decides.', 'mint']];
        t.forEach(function (r, i) { kids.push(K.cell(cx, top + 44 + i * 34, 250, 28, r[1], r[0], { r: 4, strong: r[1] === 'accent' })); });
        kids.push(O.tag(cx, top + 196, 'the small talk is gone', { tone: 'good' }));
      } }
    ], 'One chat history before and after compaction. Before: 27 old turns, mostly small talk, with the facts spread out: autopay failed on 3 Oct, a $25 late fee posted, and the customer asked for a waiver with reference BP-48213. After: four short lines that keep the date, the amount and the reference number exactly, and drop the small talk.');
  }

  window.LESSON_FIGS = { order: order, compact: compact };
})();

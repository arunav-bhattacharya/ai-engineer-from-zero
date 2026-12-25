/* w10d1 · Tracing: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The times are the real run of part 2 and of the lesson video, in ms: 2804 = 2258 + 25 + 521. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* spans · chart. Claim: the first model call takes most of the 2.8 seconds. Reason: four times on one time line. The accent is that call. */
  function spans(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, kids = [K.caps(s.C, 18, 'ONE TRACE, FOUR SPANS')];
    [['invoke_agent answer', '2.8 s', 0, 2804, 'lilac'], ['chat: write the question again', '2.3 s', 0, 2258, 'accent'], ['retrieval search', '0.02 s', 2258, 25, 'mint'], ['chat: write the reply', '0.5 s', 2283, 521, 'mint']].forEach(function (r, i) {
      var y = 50 + i * 54, on = r[4] === 'accent';
      kids.push(O.note(x0, y, r[0], { strong: on }), O.note(x0 + BW, y, r[1], { anchor: 'end', strong: on }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 17) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': 1 }), K.rect(x0 + r[2] / 2804 * BW, y + 8, r[3] / 2804 * BW, 18, r[4]));
    });
    return { svg: O.svg(s.W, 250, 'One trace on a time line of 2.8 seconds. The span invoke_agent answer is the parent and takes all 2.8 seconds. Inside it, the first model call takes 2.3 seconds, then the search takes 0.02 seconds, and then the second model call takes 0.5 seconds.', kids), legend: null };
  }

  window.LESSON_FIGS = { spans: spans };
})();

/* w10d1 · Tracing: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The times are the example of part 1: 2.1 s = 0.3 + 0.1 + 1.7. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* spans · chart. Claim: the chat call takes most of the 2.1 seconds. Reason: four times on one time line. The accent is the chat call. */
  function spans(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, kids = [K.caps(s.C, 18, 'ONE TRACE, FOUR SPANS')];
    [['answer (the parent)', '2.1 s', 0, 2.1, 'lilac'], ['rewrite', '0.3 s', 0, 0.3, 'mint'], ['search', '0.1 s', 0.3, 0.1, 'mint'], ['chat qwen3.5:4b', '1.7 s', 0.4, 1.7, 'accent']].forEach(function (r, i) {
      var y = 50 + i * 54, on = r[4] === 'accent';
      kids.push(O.note(x0, y, r[0], { strong: on }), O.note(x0 + BW, y, r[1], { anchor: 'end', strong: on }));
      kids.push(O.el('path', { d: 'M' + x0 + ' ' + (y + 17) + 'H' + (x0 + BW), stroke: 'var(--d-quiet)', 'stroke-width': 1 }), K.rect(x0 + r[2] / 2.1 * BW, y + 8, r[3] / 2.1 * BW, 18, r[4]));
    });
    return { svg: O.svg(s.W, 250, 'One trace on a time line of 2.1 seconds. The span answer is the parent and takes all 2.1 seconds. Inside it, rewrite takes the first 0.3 seconds, then search takes 0.1 seconds, and then the chat call takes 1.7 seconds.', kids), legend: null };
  }

  window.LESSON_FIGS = { spans: spans };
})();

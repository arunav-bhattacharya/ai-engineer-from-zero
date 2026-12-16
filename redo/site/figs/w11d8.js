/* w11d8 · Inference optimization: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The replies are the run of labs/w11/batching_sim.py: 8 slots and 40 replies of 10, 20, 40 or 300 steps (seed 7).
   A bar is [slot, first step, steps]. Static takes 8 replies and waits for the longest one. Continuous fills a free slot at once. */
(function () {
  var O = window.Origin, K = window.OriginKinds;
  var L = [40, 20, 300, 10, 10, 10, 40, 10, 20, 10, 10, 300, 300, 10, 20, 10, 300, 10, 10, 20, 10, 300, 10, 20, 10, 20, 40, 300, 20, 10, 40, 20, 10, 20, 40, 10, 10, 10, 20, 300];

  /* slots · compare. Claim: static slots wait for the longest reply, and continuous slots fill again at once. Reason: the same replies in two versions. The accent is the reply that holds the first group. */
  function slots(phone) {
    var s = K.size(phone), BW = phone ? 310 : 600, x0 = s.C - BW / 2, k = BW / 600, kids = [K.caps(s.C, 18, 'THE FIRST 600 STEPS OF 8 SLOTS')], free = [0, 0, 0, 0, 0, 0, 0, 0];
    var stat = L.slice(0, 16).map(function (n, i) { return [i % 8, i < 8 ? 0 : 300, n]; });
    var cont = L.map(function (n) { var j = free.indexOf(Math.min.apply(null, free)), t = free[j]; free[j] += n; return [j, t, n]; });
    function panel(y, t, v, list, end) {
      kids.push(O.note(x0, y, t, { strong: true }), O.note(x0 + BW, y, v, { anchor: 'end' }));
      for (var j = 0; j < 8; j++) kids.push(O.el('rect', { x: x0, y: y + 10 + j * 13, width: end * k, height: 10, fill: 'var(--d-grid)' }));
      list.forEach(function (b) { kids.push(O.el('rect', { x: x0 + b[1] * k, y: y + 10 + b[0] * 13, width: b[2] * k, height: 10, rx: 1.5, fill: t === 'static' && b[1] === 0 && b[2] === 300 ? 'var(--accent)' : O.mat('mint', 1), stroke: O.INK, 'stroke-width': 1 })); });
    }
    panel(50, 'static', '16 of 40 replies done', stat, 600);
    panel(198, 'continuous', 'all 40 done at step 490', cont, 490);
    return { svg: O.svg(s.W, 324, 'Eight slots over the first 600 steps, in two versions. With static batches, 8 replies start together. Seven short replies end, and their slots stay empty until the longest reply ends at step 300. Then the next 8 start. After 600 steps, 16 of 40 replies are done. With continuous batches, a free slot takes the next reply at once, and all 40 replies are done at step 490.', kids), legend: null };
  }

  window.LESSON_FIGS = { slots: slots };
})();

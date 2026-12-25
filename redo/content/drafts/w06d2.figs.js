/* w06d2 · Reranking: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   Draft of the new form: only the figure that no still of the lesson video shows. The places are the measured case of Emma. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* cut · compare. Claim: the cut at 4 hides the chunk at place 6, and a pool of 20 keeps it. Reason: the same ranked list with two
     cuts (question 3). The places come from the run of part 1. The accent is the chunk at place 6, in the pool. */
  function cut(phone) {
    function side(pool) {
      return function (cx, top, w, kids) {
        var cw = phone ? 220 : 230, rh = 24, g = 6, y = top + 8;
        for (var r = 1; r <= 7; r++) {
          var yy = y + (r - 1) * (rh + g) + (r > 4 && !pool ? 14 : 0), right = r === 6, out = !pool && r > 4;
          kids.push(K.cell(cx, yy + rh / 2, cw, rh, right ? (pool ? 'accent' : 'gone') : out ? 'gone' : 'stone', right ? 'place 6: R11' : 'place ' + r, { r: 4, strong: right && pool }));
        }
        var yc = y + 4 * (rh + g) + 3;
        if (!pool) kids.push(O.el('path', { d: 'M' + (cx - cw / 2 - 6) + ' ' + yc + 'H' + (cx + cw / 2 + 6), stroke: 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '5 4.5', fill: 'none' }));
        var yt = y + 7 * (rh + g) + 14 + 18;
        kids.push(K.mid(cx, yt + 4, pool ? 'places 1 to 20 go to the reranker' : 'only places 1 to 4 reach the model'));
        kids.push(O.tag(cx, yt + 30, pool ? 'place 6 is in the pool' : 'place 6 is lost', { tone: pool ? 'good' : 'bad' }));
      };
    }
    return K.panels(phone, [{ cap: 'CUT AT 4', h: 300, draw: side(false) }, { cap: 'POOL OF 20', h: 300, draw: side(true) }],
      'The same ranked list twice. The right text, R11, is at place 6. With a cut at 4, only places 1 to 4 reach the model, so place 6 is lost. With a pool of 20 for a reranker, place 6 is in the pool, and the reranker can move it up.');
  }

  window.LESSON_FIGS = { cut: cut };
})();

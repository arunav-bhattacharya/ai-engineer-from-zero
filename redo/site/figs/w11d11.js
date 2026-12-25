/* w11d11 · Long context without quadratic cost: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The masks and the counts come from labs/w11/window_attention.py: 12 tokens and a window of 4. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* masks · compare. Claim: a window cuts 78 pairs to 42, and the last token does not read the first ones. Reason: one mask in two versions. The accent is the row of the last token in the window mask. */
  function masks(phone) {
    function one(cap, win, tag) {
      return { cap: cap, h: 252, draw: function (cx, top, w, kids) {
        var p = 16, x0 = cx - 6 * p, y0 = top + 26, r, c;
        kids.push(K.mid(cx, top + 14, 'one row: one token'));
        for (r = 0; r < 12; r++) for (c = 0; c < 12; c++) {
          var on = c <= r && c > r - win;
          if (on) kids.push(O.el('rect', { x: x0 + c * p + 1.5, y: y0 + r * p + 1.5, width: p - 3, height: p - 3, rx: 2, fill: win < 12 && r === 11 ? 'var(--accent)' : O.mat('mint', 1), stroke: O.INK, 'stroke-width': 1 }));
          else if (c <= r) kids.push(O.el('circle', { cx: x0 + (c + 0.5) * p, cy: y0 + (r + 0.5) * p, r: 1.6, fill: 'var(--d-quiet)' }));
        }
        kids.push(O.tag(cx, y0 + 12 * p + 20, tag));
      } };
    }
    return K.panels(phone, [one('EACH TOKEN READS ALL', 12, '78 pairs'), one('A WINDOW OF 4', 4, '42 pairs')], 'Two masks for 12 tokens. Each row is a token, and each mark is an earlier token that it reads. In the full mask, each token reads itself and all earlier tokens: 78 pairs, a triangle. With a window of 4, each token reads only the last 4 tokens: 42 pairs, a narrow band. The last token reads tokens 8 to 11, and it does not read tokens 0 to 7.');
  }

  window.LESSON_FIGS = { masks: masks };
})();

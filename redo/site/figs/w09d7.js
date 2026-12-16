/* w09d7 · Review: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The parts and the rules come from the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: the model proposes a payment, and only your code pays. Reason: one request moves forward through four stages, inside one workflow. The accent is the gate in your code. */
  function path(phone) {
    var s = K.size(phone), kids = [], bx = [['the model', 'proposes', 'mint'], ['a person', 'says yes', 'peach'], ['your gate', 'checks the yes', 'accent'], ['the MCP tool', 'pays one time', 'mint']];
    var w = phone ? 200 : 136, h = 50, step = phone ? 82 : 163, m = phone ? 10 : 14, fh = phone ? 352 : 116;
    kids.push(O.el('rect', { x: m, y: 10, width: s.W - 2 * m, height: fh, rx: 10, fill: 'var(--sheet)' }), K.caps(s.C, 34, 'ONE TEMPORAL WORKFLOW'));
    bx.forEach(function (b, i) {
      var x = phone ? s.C : s.C + (i - 1.5) * step, y = phone ? 76 + i * step : 84;
      kids.push(K.cell(x, y, w, h, b[2], b[0], { s: b[1], r: 7, strong: true }));
      if (i) kids.push(phone ? O.link([[x, y - step + h / 2 + 5], [x, y - h / 2 - 8]], 'call', false) : O.link([[x - step + w / 2 + 5, y], [x - w / 2 - 8, y]], 'call', false));
    });
    var yl = 10 + fh + 38;
    kids.push(K.cell(s.C, yl, phone ? 300 : 625, 44, 'lilac', 'one log', { s: 'the request id links every line', r: 7, strong: true }));
    return { svg: O.svg(s.W, yl + 36, 'The path of one payment inside one Temporal workflow. The model proposes a payment. A person says yes. Your gate checks the yes. The MCP tool pays one time. Under the workflow, one log holds each step, and the request id links every line.', kids), legend: null };
  }

  window.LESSON_FIGS = { path: path };
})();

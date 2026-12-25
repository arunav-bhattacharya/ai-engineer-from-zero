/* w01d5 · Agents in one picture: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The messages come from part 1 and from labs/w01/agent_toy.py; the two designs come from part 3 and labs/w01/workflow_toy.py. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* call · sequence. Claim: the model only asks for the tool, and your code runs it. Reason: two parties talk in turns, and the order
     matters (question 4). The accent is step 3, where your code runs the function. */
  function call(phone) {
    var s = K.size(phone), C = s.C, d = phone ? 100 : 190, xs = [C - d, C + d], kids = [], y0 = 22, dy = phone ? 50 : 46, yb = y0 + 30 + 5 * dy;
    ['Your code', 'Model'].forEach(function (t, i) { kids.push(O.el('path', { d: 'M' + xs[i] + ' ' + (y0 + 12) + 'V' + yb, stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4', fill: 'none' }), O.tag(xs[i], y0, t)); });
    var msgs = [[0, 'question + tool list', 'question + tools'], [1, 'tool call: P-1003'], [-1, 'runs get_payment_status'], [0, 'result, role tool'], [1, 'answer: card expired', 'card expired']];
    msgs.forEach(function (m, i) {
      var y = y0 + 44 + i * dy, n = i + 1;
      if (m[0] < 0) { var bw = phone ? 124 : 230; kids.push(K.cell(xs[0], y, bw, 30, 'accent', phone ? 'runs the tool' : m[1], { r: 5, strong: true }), O.step(xs[0] + bw / 2 + 18, y, n, false), O.el('rect', { x: xs[1] + bw / 2 - 2, y: y, width: 2, height: 2, fill: 'none' })); return; }
      var a = xs[m[0]], b = xs[1 - m[0]], k = b > a ? 1 : -1;
      kids.push(O.link([[a + k * 5, y + 4], [b - k * 8, y + 4]], m[0] ? 'reply' : 'call', true), K.mid(C, y - 5, phone ? m[2] || m[1] : m[1]), O.step(a + k * (phone ? 16 : 22), y - 9, n, true));
    });
    return { svg: O.svg(s.W, yb + 8, 'A tool call in five steps. 1: your code sends the question and the tool list to the model. 2: the model replies with a tool call for payment P-1003. 3: your code runs get_payment_status. 4: your code sends the result back with the role tool. 5: the model answers that the card expired.', kids), legend: null };
  }

  /* who · compare. Claim: in a workflow your code fixes each step; in an agent the model picks the next step. Reason: one bot in two
     designs (question 3). The accent is the step that the agent model picks. */
  function who(phone) {
    function col(cx, top, list, kids) {
      list.forEach(function (c, i) {
        var y = top + 26 + i * 78;
        kids.push(K.cell(cx, y, 230, 44, c[0], c[1], { s: c[2], r: 7 }));
        if (i) kids.push(O.link([[cx, y - 78 + 27], [cx, y - 30]], 'call', false));
      });
    }
    return K.panels(phone, [
      { cap: 'WORKFLOW', h: 262, draw: function (cx, top, w, kids) {
        col(cx, top, [['sky', 'code finds the ID', 'a regular expression'], ['sky', 'code looks up status', 'always this tool'], ['mint', 'one model call', 'one sentence']], kids);
        kids.push(O.tag(cx, top + 236, 'the path is in your code', { tone: 'good' }));
      } },
      { cap: 'AGENT', h: 262, draw: function (cx, top, w, kids) {
        col(cx, top, [['mint', 'model reads question', 'and the tool list'], ['accent', 'model picks next step', 'one of five tools'], ['mint', 'model answers', 'when it decides']], kids);
        var y1 = top + 26 + 78, xr = cx + 115 + 28;
        kids.push(O.link([[cx + 120, y1 + 12], [xr, y1 + 12], [xr, y1 - 12], [cx + 123, y1 - 12]], 'call', false));
        kids.push(O.tag(cx, top + 236, 'the model picks the path', { tone: 'plain' }));
      } }
    ], 'One bot in two designs. In the workflow, code finds the payment ID with a regular expression, code looks up the status, and one model call writes one sentence. In the agent, the model reads the question and the tool list, picks the next step from five tools, again and again, and answers when it decides.');
  }

  window.LESSON_FIGS = { call: call, who: who };
})();

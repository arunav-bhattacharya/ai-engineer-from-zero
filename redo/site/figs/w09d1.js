/* w09d1 · What MCP is: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The four steps and the late_fee call come from part 2. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* talk · sequence. Claim: the model asks the host, and only the client talks to the server. Reason: four parties talk in turns, and the
     order matters (question 4). The accent is the tools/call from the client to the server. */
  function talk(phone) {
    var s = K.size(phone), C = s.C, d = phone ? 80 : 160, xs = [C - 1.5 * d, C - 0.5 * d, C + 0.5 * d, C + 1.5 * d], kids = [], y0 = 22, dy = 42;
    var names = ['Model', 'Host', 'Client', 'Server'];
    var m = [[2, 3, 'tools/list', 1, false, 'list'], [1, 0, 'tool list', 1, false, 'tools'], [0, 1, 'call late_fee', 2, false, 'call'], [2, 3, 'tools/call', 3, true, 'call'], [3, 2, 'Late fee: $25.00', 0, false, '$25.00'], [1, 0, 'result in context', 4, false, 'result']];
    var yb = y0 + 30 + m.length * dy;
    names.forEach(function (t, i) { kids.push(O.el('path', { d: 'M' + xs[i] + ' ' + (y0 + 12) + 'V' + yb, stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4', fill: 'none' }), O.tag(xs[i], y0, t)); });
    m.forEach(function (r, i) {
      var y = y0 + 44 + i * dy, a = xs[r[0]], b = xs[r[1]], k = b > a ? 1 : -1, on = !!r[4];
      kids.push(O.link([[a + k * 5, y + 4], [b - k * 8, y + 4]], r[3] ? 'call' : 'reply', !on), K.mid((a + b) / 2, y - 5, phone ? r[5] : r[2], { strong: on }));
      if (r[3] && !phone) kids.push(O.step(a - k * 18, y + 4, r[3], !on));
    });
    return { svg: O.svg(s.W, yb + 8, 'Four parties: the model, the host, the client and the server. 1: the client asks the server for tools/list, and the host gives the tool list to the model. 2: the model asks the host to call late_fee. 3: the client sends tools/call to the server, which replies Late fee: $25.00. 4: the host puts the result in the context of the model. The model never talks to the server.', kids), legend: null };
  }

  window.LESSON_FIGS = { talk: talk };
})();

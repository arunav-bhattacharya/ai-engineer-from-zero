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

  /* glue · compare. Claim: three apps and three tools need nine pieces of glue, or one server. Reason: the same apps and tools in
     two versions, without and with a standard (question 3). The three apps and the three tools come from part 1. The accent is the
     MCP server. */
  function glue(phone) {
    var apps = ['Claude Desktop', 'IDE assistant', 'teammate agent'], tools = ['tool A', 'tool B', 'tool C'];
    function side(mcp) {
      return function (cx, top, w, kids) {
        var cw = phone ? 136 : 140, tw = 84, rh = 30, g = 22, xa = cx - (phone ? 88 : 90), xt = cx + 108;
        var ys = [0, 1, 2].map(function (i) { return top + 10 + rh / 2 + i * (rh + g); });
        apps.forEach(function (a, i) { kids.push(K.cell(xa, ys[i], cw, rh, 'peach', a, { r: 5 })); });
        if (!mcp) {
          tools.forEach(function (t, i) { kids.push(K.cell(xt, ys[i], tw, rh, 'stone', t, { r: 5 })); });
          ys.forEach(function (ya) { ys.forEach(function (yt) { kids.push(O.link([[xa + cw / 2 + 4, ya], [xt - tw / 2 - 7, yt]], 'call', true)); }); });
        } else {
          kids.push(K.rect(xt - tw / 2 - 6, ys[0] - rh / 2 - 6, tw + 12, ys[2] - ys[0] + rh + 12, 'accent', 7));
          tools.forEach(function (t, i) { kids.push(K.cell(xt, ys[i], tw - 6, rh - 6, 'stone', t, { r: 4 })); });
          ys.forEach(function (ya) { kids.push(O.link([[xa + cw / 2 + 4, ya], [xt - tw / 2 - 13, ys[1]]], 'call', true)); });
        }
        var yt2 = ys[2] + rh / 2 + 28;
        kids.push(O.tag(cx, yt2, mcp ? 'one MCP server' : '9 pieces of glue', { tone: mcp ? 'accent' : 'bad' }));
      };
    }
    return K.panels(phone, [{ cap: 'WITHOUT A STANDARD', h: 190, draw: side(false) }, { cap: 'WITH MCP', h: 190, draw: side(true) }],
      'Three apps and three tools, two times. Without a standard, each app needs its own glue code for each tool: nine lines, nine pieces of glue. With MCP, the three tools sit in one server, and each app connects to that one server.');
  }

  window.LESSON_FIGS = { talk: talk, glue: glue };
})();

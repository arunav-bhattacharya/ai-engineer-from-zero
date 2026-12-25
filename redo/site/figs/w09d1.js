/* w09d1 · What MCP is: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The four steps and the late_fee call come from part 3, the places of the servers from part 2, and the three questions from part 7. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* talk · sequence. Claim: the model asks the host, and only the client talks to the server. Reason: four parties talk in turns, and the
     order matters (question 4). The accent is the tools/call from the client to the server. */
  function talk(phone) {
    var s = K.size(phone), C = s.C, d = phone ? 80 : 160, xs = [C - 1.5 * d, C - 0.5 * d, C + 0.5 * d, C + 1.5 * d], kids = [], y0 = 22, dy = 42;
    var names = ['Model', 'Host', 'Client', 'Server'];
    var m = [[2, 3, 'tools/list', 1, false, 'list'], [1, 0, 'tool list', 1, false, 'tools'], [0, 1, 'call late_fee', 2, false, 'call'], [2, 3, 'tools/call', 3, true, 'call'], [3, 2, 'the reply: 25.0', 0, false, '25.0'], [1, 0, 'result in context', 4, false, 'result']];
    var yb = y0 + 30 + m.length * dy;
    names.forEach(function (t, i) { kids.push(O.el('path', { d: 'M' + xs[i] + ' ' + (y0 + 12) + 'V' + yb, stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4', fill: 'none' }), O.tag(xs[i], y0, t)); });
    m.forEach(function (r, i) {
      var y = y0 + 44 + i * dy, a = xs[r[0]], b = xs[r[1]], k = b > a ? 1 : -1, on = !!r[4];
      kids.push(O.link([[a + k * 5, y + 4], [b - k * 8, y + 4]], r[3] ? 'call' : 'reply', !on), K.mid((a + b) / 2, y - 5, phone ? r[5] : r[2], { strong: on }));
      if (r[3] && !phone) kids.push(O.step(a - k * 18, y + 4, r[3], !on));
    });
    return { svg: O.svg(s.W, yb + 8, 'Four parties: the model, the host, the client and the server. 1: the client asks the server for tools/list, and the host gives the tool list to the model. 2: the model asks the host to call late_fee. 3: the client sends tools/call to the server, which replies 25.0. 4: the host puts the result in the context of the model. The model never talks to the server.', kids), legend: null };
  }

  /* glue · compare. Claim: three apps and three systems need nine pieces of code, or six with one standard. Reason: the same
     apps and systems in two versions, without and with a standard (question 3). They come from part 1 and from the lesson video.
     The accent is the standard, MCP. */
  function glue(phone) {
    var apps = ['Claude Code', 'code editor', 'review bot'], tools = ['GitHub', 'database', 'browser'];
    function side(mcp) {
      return function (cx, top, w, kids) {
        var cw = 108, tw = 80, rh = 30, g = 22, xa = cx - 90, xt = cx + 104;
        var ys = [0, 1, 2].map(function (i) { return top + 10 + rh / 2 + i * (rh + g); });
        apps.forEach(function (a, i) { kids.push(K.cell(xa, ys[i], cw, rh, 'peach', a, { r: 5 })); });
        if (!mcp) {
          tools.forEach(function (t, i) { kids.push(K.cell(xt, ys[i], tw, rh, 'stone', t, { r: 5 })); });
          ys.forEach(function (ya) { ys.forEach(function (yt) { kids.push(O.link([[xa + cw / 2 + 4, ya], [xt - tw / 2 - 7, yt]], 'call', true)); }); });
        } else {
          var xm = (xa + cw / 2 + xt - tw / 2) / 2, mw = 44;
          tools.forEach(function (t, i) { kids.push(K.cell(xt, ys[i], tw, rh, 'stone', t, { r: 5 })); });
          kids.push(K.cell(xm, ys[1], mw, ys[2] - ys[0] + rh, 'accent', 'MCP', { r: 6, strong: true }));
          ys.forEach(function (y) {
            kids.push(O.link([[xa + cw / 2 + 3, y], [xm - mw / 2 - 6, y]], 'call', true), O.link([[xt - tw / 2 - 3, y], [xm + mw / 2 + 6, y]], 'call', true));
          });
        }
        var yt2 = ys[2] + rh / 2 + 28;
        kids.push(O.tag(cx, yt2, mcp ? '3 + 3 = 6 pieces' : '3 x 3 = 9 pieces', { tone: mcp ? 'accent' : 'bad' }));
      };
    }
    return K.panels(phone, [{ cap: 'WITHOUT A STANDARD', h: 190, draw: side(false) }, { cap: 'WITH MCP', h: 190, draw: side(true) }],
      'Three apps and three systems, two times: Claude Code, a code editor and a review bot; GitHub, a database and a browser. Without a standard, each app needs its own code for each system: nine lines. With MCP, each app and each system connects to the standard one time: six lines.');
  }

  /* where · map. Claim: two servers run on the laptop of Nina, and one runs on the internet. Reason: the place of each program is the idea,
     so each place is a zone and each program is a box in it (question 1). The accent is the client of the remote server and its road. */
  function where(phone) {
    var s = K.size(phone), kids = [], m = 10, g = 16, zone = function (x, y, w, h, cap) { kids.push(O.el('rect', { x: x, y: y, width: w, height: h, rx: 10, fill: 'var(--sheet)', stroke: 'var(--d-quiet)', 'stroke-width': O.SW }), K.caps(x + w / 2, y + 22, cap)); };
    var hw = phone ? 142 : 176, hx = m + (phone ? 10 : 18), hy = m + 38, cw = hw - 20, ch = 32, cy = phone ? [hy + 118, hy + 171, hy + 222] : [hy + 122, hy + 170, hy + 218], cx = hx + hw / 2, sw = phone ? 104 : 142, lw = phone ? s.W - 2 * m : 470, lh = 300;
    var sx = m + lw - (phone ? 10 : 18) - sw / 2;
    zone(m, m, lw, lh, 'NINA’S LAPTOP');
    kids.push(K.rect(hx, hy, hw, 250, 'sky', 8), K.ink(K.mid(cx, hy + 22, 'Claude Code (host)', { strong: true })), K.cell(cx, hy + 58, cw, ch, 'lilac', 'Model', { r: 6 }));
    cy.forEach(function (y, i) { kids.push(K.cell(cx, y, cw, ch, 'stone', 'Client ' + (i + 1), { r: 6 })); });
    ['Database server', 'Browser server'].forEach(function (t, i) {
      kids.push(K.cell(sx, cy[i], sw, phone ? 44 : ch, 'mint', phone ? t.split(' ')[0] : t, phone ? { r: 6, s: 'server' } : { r: 6 }), O.link([[cx + cw / 2 + 4, cy[i]], [sx - sw / 2 - 8, cy[i]]], 'call', true));
      kids.push(K.mid((hx + hw + sx - sw / 2) / 2, cy[i] - 8, 'stdio'));
    });
    kids.push(O.tag(sx, hy + 58, 'Local servers'));
    if (phone) {
      var y2 = m + lh + 44, yg = y2 + 74; zone(m, y2, lw, 108, 'THE INTERNET');
      kids.push(K.cell(sx - 6, yg, sw + 12, 44, 'accent', 'GitHub', { r: 6, s: 'server', strong: true }), O.tag(cx, yg, 'Remote server'));
      kids.push(O.link([[cx + cw / 2 + 4, cy[2]], [sx, cy[2]], [sx, yg - 30]], 'call', false), O.note(sx - 12, m + lh + 27, 'Streamable HTTP', { anchor: 'end', strong: true }));
      return { svg: O.svg(s.W, y2 + 118, ARIA, kids), legend: null };
    }
    var x2 = m + lw + g, w2 = s.W - m - x2, gx = x2 + w2 / 2; zone(x2, m, w2, lh, 'THE INTERNET');
    kids.push(K.cell(gx, cy[2], 142, ch, 'accent', 'GitHub server', { r: 6, strong: true }), O.tag(gx, hy + 58, 'Remote server'));
    kids.push(O.link([[cx + cw / 2 + 4, cy[2]], [gx - 71 - 8, cy[2]]], 'call', false), K.mid((hx + hw + m + lw) / 2, cy[2] - 9, 'Streamable HTTP', { strong: true }));
    return { svg: O.svg(s.W, m + lh + m, ARIA, kids), legend: null };
  }
  var ARIA = 'Two zones. On Nina’s laptop: Claude Code, the host, with the model and three clients. Client 1 talks to the database server and client 2 to the browser server, two local servers, over stdio. On the internet: the GitHub server, a remote server. Client 3 talks to it with Streamable HTTP. The model has no arrow to a server.';

  /* when · decision path. Claim: many jobs end before you need a server. Reason: three questions in one order, and each one has its own way
     out (question 5). The accent is the last box, the MCP server. */
  function when(phone) {
    var s = K.size(phone), kids = [], q = [['Is it in another', 'system?', 'no', 'No server', 'yes'], ['Does a command', 'line tool do it?', 'yes', 'That tool', 'no'], ['Several apps,', 'people, a login?', 'no', 'A small script', 'yes']];
    var bh = 56, oh = 36;
    if (phone) {
      var x = 96, w = 156, ox = 276, ow = 116, y = 40, dy = 104;
      q.forEach(function (r, i) {
        var cy = y + i * dy;
        kids.push(K.cell(x, cy, w, bh, 'sky', r[0], { s: r[1], r: 7, strong: false }), O.link([[x + w / 2 + 4, cy], [ox - ow / 2 - 7, cy]], 'call', true), K.mid((x + w / 2 + ox - ow / 2) / 2 - 1, cy - 9, r[2]), K.cell(ox, cy, ow, oh, 'stone', r[3], { r: 6 }));
        kids.push(O.link([[x, cy + bh / 2 + 4], [x, cy + dy - (i === 2 ? 22 : bh / 2) - 7]], 'call', i !== 2), O.note(x + 12, cy + dy / 2 + 5, r[4], { strong: i === 2 }));
      });
      kids.push(K.cell(x, y + 3 * dy, w, 44, 'accent', 'An MCP server', { r: 7, strong: true }));
      return { svg: O.svg(s.W, y + 3 * dy + 34, WHEN, kids), legend: null };
    }
    var bw = 142, g = 32, x0 = s.C - (4 * bw + 3 * g) / 2 + bw / 2, y1 = 42, y2 = 150;
    q.forEach(function (r, i) {
      var cx = x0 + i * (bw + g);
      kids.push(K.cell(cx, y1, bw, bh, 'sky', r[0], { s: r[1], r: 7, strong: false }), O.link([[cx + bw / 2 + 4, y1], [cx + bw / 2 + g - 7, y1]], 'call', i !== 2), K.mid(cx + bw / 2 + g / 2 - 1, y1 - 10, r[4], { strong: i === 2 }));
      kids.push(O.link([[cx, y1 + bh / 2 + 4], [cx, y2 - oh / 2 - 7]], 'call', true), O.note(cx + 12, (y1 + y2) / 2 + 9, r[2]), K.cell(cx, y2, bw, oh, 'stone', r[3], { r: 6 }));
    });
    kids.push(K.cell(x0 + 3 * (bw + g), y1, bw, bh, 'accent', 'An MCP server', { r: 7, strong: true }));
    return { svg: O.svg(s.W, y2 + oh / 2 + 12, WHEN, kids), legend: null };
  }
  var WHEN = 'Three questions in a row. 1: is it in another system? No: no server. Yes: go on. 2: does a command line tool do it? Yes: use that tool. No: go on. 3: do several apps or people need it, or does it need a login? No: a small script. Yes: an MCP server.';

  window.LESSON_FIGS = { talk: talk, glue: glue, where: where, when: when };
})();

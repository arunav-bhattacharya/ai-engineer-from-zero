/* w09d11 · A2A: agents talking to agents (with Google ADK): the flat figures of the lesson page. The kind comes from the text
   (figs/kinds.js). The states come from the list of part 3. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* states · flow. Claim: a task can wait for you, or stop in one of four end states. Reason: one task moves through states (question 5).
     The accent is INPUT_REQUIRED, where the task waits for your answer. */
  function states(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 40, ww = phone ? 146 : 160;
    function card(x, y, w, h) { kids.push(O.el('rect', { x: x - w / 2, y: y, width: w, height: h, rx: 7, fill: 'none', stroke: O.INK, 'stroke-width': O.SW })); }
    var ends = ['COMPLETED', 'FAILED', 'CANCELED', 'REJECTED'];
    if (!phone) {
      var ys = 60, xs = 110, xw = 300, xe = 570, yw = 178;
      kids.push(K.cell(xs, ys, 150, bh, 'peach', 'SUBMITTED', { r: 6 }), K.cell(xw, ys, 140, bh, 'sky', 'WORKING', { r: 6 }));
      kids.push(O.link([[xs + 80, ys], [xw - 78, ys]], 'call', false), O.link([[xw + 75, ys], [xe - 93, ys]], 'call', false));
      card(xe, 10, 170, 130); kids.push(K.caps(xe, 32, 'END STATES'));
      ends.forEach(function (t, i) { kids.push(K.mid(xe, 58 + i * 22, t)); });
      [[xw - 88, 'INPUT_REQUIRED', 'accent'], [xw + 88, 'AUTH_REQUIRED', 'lilac']].forEach(function (w) {
        kids.push(O.link([[xw, ys + bh / 2 + 5], [xw, 130], [w[0], 130], [w[0], yw - bh / 2 - 8]], 'call', false), K.cell(w[0], yw, ww, bh, w[2], w[1], { r: 6, strong: w[2] === 'accent' }));
      });
      kids.push(K.mid(xw, yw + 44, 'it waits for you, then works again'));
      return { svg: O.svg(s.W, yw + 58, 'The states of an A2A task. SUBMITTED, then WORKING. From WORKING, the task can wait for you: INPUT_REQUIRED when the agent needs more from you, AUTH_REQUIRED when it needs a credential or an approval. Then it works again. It stops in one of four end states: COMPLETED, FAILED, CANCELED or REJECTED.', kids), legend: null };
    }
    var y1 = 26, y2 = 92, yw2 = 176, ye = 250;
    kids.push(K.cell(C, y1, 150, bh, 'peach', 'SUBMITTED', { r: 6 }), O.link([[C, y1 + bh / 2 + 5], [C, y2 - bh / 2 - 8]], 'call', false), K.cell(C, y2, 150, bh, 'sky', 'WORKING', { r: 6 }));
    [[C - 82, 'INPUT_REQUIRED', 'accent'], [C + 82, 'AUTH_REQUIRED', 'lilac']].forEach(function (w) {
      kids.push(O.link([[C + (w[0] < C ? -30 : 30), y2 + bh / 2 + 5], [C + (w[0] < C ? -30 : 30), 134], [w[0], 134], [w[0], yw2 - bh / 2 - 8]], 'call', false), K.cell(w[0], yw2, ww, bh, w[2], w[1], { r: 6, strong: w[2] === 'accent' }));
    });
    kids.push(O.link([[C, y2 + bh / 2 + 5], [C, ye - 8]], 'call', false));
    card(C, ye, 170, 118); kids.push(K.caps(C, ye + 22, 'END STATES'));
    ends.forEach(function (t, i) { kids.push(K.mid(C, ye + 48 + i * 20, t)); });
    return { svg: O.svg(s.W, ye + 128, 'The states of an A2A task. SUBMITTED, then WORKING. From WORKING, the task can wait for you: INPUT_REQUIRED or AUTH_REQUIRED. It stops in one of four end states: COMPLETED, FAILED, CANCELED or REJECTED.', kids), legend: null };
  }

  window.LESSON_FIGS = { states: states };
})();

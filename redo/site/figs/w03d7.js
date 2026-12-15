/* w03d7 · Build: CLI chat app: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the first four parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts
   each one in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal
   left and right margins and one accent. The numbers come from the test Mac of the course (see redo/RETROFIT.md,
   section 12, item 22). */
(function () {
  var O = window.Origin;
  function bar(x, y, w, h, m) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: O.mat(m, 1), stroke: O.INK, 'stroke-width': O.SW }); }
  function accentBar(x, y, w, h) { return O.el('rect', { x: x, y: y, width: Math.max(2, w), height: h, rx: 4, fill: 'var(--accent)', stroke: O.INK, 'stroke-width': O.SW }); }

  /* Rows of bars on one scale. rws: [label, value text, part of the full width (0 to 1), accent, material]. */
  function rows(phone, capText, rws, aria) {
    var W = phone ? 340 : 700, C = W / 2, BW = phone ? 300 : 440, x0 = Math.round(C - BW / 2), x1 = x0 + BW, kids = [];
    var dy = 58, y0 = capText ? 50 : 24;
    if (capText) kids.push(O.note(C, 18, capText, { anchor: 'middle', caps: true }));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, w = Math.max(4, Math.round(r[2] * BW));
      kids.push(O.note(x0, y, r[0], { strong: !!r[3] }));
      kids.push(O.note(x1, y, r[1], { anchor: 'end', strong: !!r[3] }));
      kids.push(bar(x0, y + 8, BW, 16, 'stone'));
      kids.push(r[3] ? accentBar(x0, y + 8, w, 16) : bar(x0, y + 8, w, 16, r[4] || 'mint'));
    });
    return { svg: O.svg(W, y0 + (rws.length - 1) * dy + 38, aria, kids), legend: null };
  }

  /* cached: the cached input tokens of the cost line in three turns of one chat. The accent is the last turn. */
  function cached(phone) {
    return rows(phone, phone ? 'CACHED INPUT TOKENS' : 'CACHED INPUT TOKENS IN THE COST LINE', [
      ['Turn 1 · 49 input tokens', '4', 4 / 121], ['Turn 2 · 86 input tokens', '45', 45 / 121], ['Turn 3 · 121 input tokens', '82', 82 / 121, true]
    ], 'Three turns of one chat on the test Mac. In turn 1, 4 of 49 input tokens came from the cache. In turn 2, 45 of 86. In turn 3, 82 of 121.');
  }

  /* pieces: one reply, counted as pieces from the generator and as output tokens. The accent is the pieces. */
  function pieces(phone) {
    return rows(phone, 'ONE REPLY, COUNTED TWO TIMES', [
      ['Pieces from the generator', '19', 1, true], ['Output tokens in usage', '19', 1]
    ], 'On the test Mac, the generator gave one reply as 19 pieces of text. The usage of the same reply reported 19 output tokens.');
  }

  /* trim: the messages in the history after each turn, with a limit of 4. The accent is the turn with the first trim. */
  function trim(phone) {
    return rows(phone, phone ? 'MESSAGES IN THE HISTORY' : 'MESSAGES IN THE HISTORY · LIMIT 4', [
      ['After turn 1', '2', 0.5], ['After turn 2', '4', 1], ['After turn 3', '4', 1, true], ['After turn 4', '4', 1], ['After turn 5', '4', 1]
    ], 'With a limit of 4 messages, the history had 2 messages after turn 1 and 4 messages after each later turn. From turn 3, each turn dropped the oldest question and its answer.');
  }

  /* requests: the requests that reached the server for one turn, by the moment of the failure. The accent is the cut after text. */
  function requests(phone) {
    return rows(phone, phone ? 'REQUESTS FOR ONE TURN' : 'REQUESTS THAT THE SERVER GOT FOR ONE TURN', [
      ['Cut after two pieces of text', '1', 1 / 3, true], ['HTTP 529 before the stream', '3', 1]
    ], 'With a fake server on the test Mac, a stream that was cut after two pieces of text got 1 request and no retry. An HTTP 529 before the stream got 3 requests, because the SDK retried.');
  }

  window.LESSON_FIGS = { cached: cached, pieces: pieces, trim: trim, requests: requests };
})();

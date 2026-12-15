/* w03d3 · Streaming: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the five parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
   in its sheet (.o-sheet[data-fig]). A wide drawing is 700 units, a phone drawing 340. Each drawing has equal left and
   right margins and one accent. The numbers come from the test Mac of the course (see redo/RETROFIT.md, section 12, item 22). */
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

  /* first: the seconds until the first text, for a blocking call and for a stream. The accent is the long wait. */
  function first(phone) {
    return rows(phone, 'SECONDS UNTIL THE FIRST TEXT', [
      ['Blocking call', '3.1 s', 1, true], ['Stream', '0.05 s', 0.05 / 3.1]
    ], 'On the test Mac, a blocking call showed its first text after 3.1 seconds. A stream of the same request showed its first text after 0.05 seconds.');
  }

  /* wire: the events of one short reply of the Messages API, in their order on the wire. The accent is the event that has the text. */
  function wire(phone) {
    return rows(phone, 'EVENTS OF ONE SHORT REPLY', [
      ['1 · message_start', '1', 0.1], ['2 · content_block_start', '1', 0.1], ['3 · content_block_delta', '10', 1, true],
      ['4 · content_block_stop', '1', 0.1], ['5 · message_delta', '1', 0.1], ['6 · message_stop', '1', 0.1]
    ], 'One short reply of the Messages API had 15 events, in this order: 1 message_start, 1 content_block_start, 10 content_block_delta, 1 content_block_stop, 1 message_delta and 1 message_stop.');
  }

  /* flush: the seconds until the first text is on the screen, with and without flush. The accent is the run without flush. */
  function flush(phone) {
    return rows(phone, 'SECONDS UNTIL THE FIRST TEXT', [
      ['With flush · about 170 writes', '0.7 s', 0.7 / 3.5], ['Without flush · 1 or 2 writes', '3.5 s', 1, true]
    ], 'On the test Mac, with flush, the first text was on the screen after 0.7 seconds, and the script made about 170 writes. Without flush, the first text was on the screen after 3.5 seconds, in 1 or 2 writes.');
  }

  /* retry: the requests that the SDK sent for one call, for an error before the stream and for an error in it. The accent is the error in the stream. */
  function retry(phone) {
    return rows(phone, 'REQUESTS THAT THE SDK SENT', [
      [phone ? 'Before the stream · HTTP 529' : 'Error before the stream · HTTP 529', '3', 1],
      [phone ? 'In the stream · after HTTP 200' : 'Error in the stream · after HTTP 200', '1', 1 / 3, true]
    ], 'With a fake server on the test Mac, the SDK sent 3 requests when the server answered HTTP 529 before the stream. It sent 1 request when the error came in the stream, after HTTP 200.');
  }

  /* silent: the seconds until the first piece of a stream with thinking on, by the kind of piece. The accent is the first text. */
  function silent(phone) {
    return rows(phone, 'SECONDS UNTIL THE FIRST PIECE', [
      ['Thinking piece', '0.1 s', 0.1 / 46], ['Text piece', '46 s', 1, true]
    ], 'On the test Mac, with thinking on, the first thinking piece of a stream came after 0.1 seconds. The first text piece came after 46 seconds.');
  }

  window.LESSON_FIGS = { first: first, wire: wire, flush: flush, retry: retry, silent: silent };
})();

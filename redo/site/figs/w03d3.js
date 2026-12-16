/* w03d3 · Streaming: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* lanes: what is on the screen during one call. list: { t, v, parts: [[share, material or null]], l, r (words under the two ends) }. */
  function lanes(phone, capText, list, aria) {
    var s = K.size(phone), BW = phone ? 300 : 480, x0 = s.C - BW / 2, kids = [K.caps(s.C, 18, capText)], y = 50;
    list.forEach(function (r) {
      var x = x0; kids.push(O.note(x0, y, r.t, { strong: true })); if (r.v) kids.push(O.note(x0 + BW, y, r.v, { anchor: 'end' }));
      r.parts.forEach(function (p) { kids.push(K.rect(x, y + 10, BW * p[0], 22, p[1] || 'gone')); x += BW * p[0]; });
      if (r.l) kids.push(O.note(x0, y + 49, r.l)); if (r.r) kids.push(O.note(x0 + BW, y + 49, r.r, { anchor: 'end' }));
      y += r.l || r.r ? 84 : 66;
    });
    return { svg: O.svg(s.W, y - 18, aria, kids), legend: null };
  }

  /* first · compare. Claim: the stream showed its first text after 0.05 seconds, and the blocking call after 3. Reason: question 3, one call in two versions, blocking and streamed. The screen during a blocking call and during a stream. The accent is the empty wait. */
  function first(phone) {
    return lanes(phone, 'THE SCREEN DURING ONE CALL', [
      { t: 'Blocking call', v: 'first text: 3.1 s', parts: [[0.95, 'accent'], [0.05, 'mint']], l: 'blank', r: 'all the text' },
      { t: 'Stream', v: 'first text: 0.05 s', parts: [[0.016, 'accent'], [0.984, 'mint']], r: 'the text grows, word by word' }
    ], 'The screen during one call, in two versions. With a blocking call, the screen is blank for 3.1 seconds, and then all the text comes. With a stream, the first text comes after 0.05 seconds, and the text grows until the end. The total time is about the same.');
  }

  /* wire · anatomy. Claim: ten of the 15 events carried the text. Reason: question 2, one stream and its events. The events of one stream, in their order. The block sits inside the message. The accent is the event that has the text. */
  function wire(phone) {
    return K.anatomy(phone, [
      { t: 'message_start', s: 'opens the message', m: 'lilac' }, { t: 'content_block_start', s: 'opens one block', m: 'stone', 'in': 1 },
      { t: 'content_block_delta × 10', s: 'the text, one token in each', m: 'accent', 'in': 1 }, { t: 'content_block_stop', s: 'closes the block', m: 'stone', 'in': 1 },
      { t: 'message_delta', s: 'the stop reason and the usage', m: 'lilac' }, { t: 'message_stop', s: 'closes the stream', m: 'lilac' }
    ], 'The 15 events of one short reply, in order. message_start opens the message. Inside it, content_block_start opens a block, 10 content_block_delta events carry the text, and content_block_stop closes the block. Then message_delta gives the stop reason and the usage, and message_stop closes the stream.');
  }

  /* flush · compare. Claim: without flush, a buffer holds the text until the end. Reason: question 3, the way to the screen in two versions, with and without flush. The way of the pieces from print() to the screen. The accent is the buffer that holds them. */
  function flush(phone) {
    function one(cap, held) {
      return { cap: cap, h: 130, draw: function (cx, top, w, kids) {
        var d = w / 2 - 50;
        kids.push(K.cell(cx - d, top + 42, 70, 36, 'sky', 'print()', { r: 7 }), K.cell(cx + d, top + 42, 70, 36, 'lilac', 'screen', { r: 7 }));
        kids.push(K.cell(cx, top + 42, 76, 36, held ? 'accent' : 'gone', held ? 'buffer' : 'buffer', { r: 7, strong: held }));
        if (held) kids.push(O.link([[cx - d + 40, top + 42], [cx - 46, top + 42]], 'call', false), O.link([[cx + 43, top + 42], [cx + d - 43, top + 42]], 'ref', true));
        else kids.push(O.link([[cx - d, top + 18], [cx - d, top + 2], [cx + d, top + 2], [cx + d, top + 17]], 'call', false));
        kids.push(K.mid(cx, top + 88, held ? '1 or 2 writes, at the end' : 'about 170 small writes'), O.tag(cx, top + 114, held ? 'first text: 3.5 s' : 'first text: 0.7 s', { tone: held ? 'bad' : 'good' }));
      } };
    }
    return K.panels(phone, [one('WITH FLUSH', false), one('WITHOUT FLUSH', true)], 'The way of the text from print to the screen. With flush, each piece goes past the buffer to the screen: about 170 small writes, and the first text after 0.7 seconds. Without flush, the buffer holds the pieces until the end: 1 or 2 writes, and the first text after 3.5 seconds.');
  }

  /* retry · sequence. Claim: the SDK retries an error before the stream, and not an error in the stream. Reason: question 4, your code and the server talk in turns, and the moment of the error decides the retry. An error before the stream, and an error in it. The accent is the error event after HTTP 200. */
  function retry(phone) {
    function one(cap, ms) { return { cap: cap, h: K.seqH(ms) + 6, draw: function (cx, top, w, kids) { K.seqIn(cx, top, w, ['SDK', 'server'], ms.slice(0, -1), kids); kids.push(O.tag(cx, top + K.seqH(ms) - 20, ms[ms.length - 1], { tone: 'bad' })); } }; }
    return K.panels(phone, [one('ERROR BEFORE THE STREAM', [{ from: 0, t: 'request' }, { from: 1, t: 'HTTP 529' }, { from: 0, t: 'retry 1, then 529' }, { from: 0, t: 'retry 2, then 529' }, 'OverloadedError']), one('ERROR IN THE STREAM', [{ from: 0, t: 'request' }, { from: 1, t: 'HTTP 200' }, { from: 1, t: 'two pieces of text' }, { from: 1, t: 'error event', on: true }, 'APIStatusError, no retry'])],
      'Two failures of one call. Before the stream: the SDK sends the request, the server answers HTTP 529, the SDK retries two times, and then it raises OverloadedError. In the stream: the server answers HTTP 200, sends two pieces of text and then an error event. The SDK does not retry, and it raises APIStatusError.');
  }

  /* silent · compare. Claim: with thinking on, the server sends pieces, and the user sees nothing for 46 seconds. Reason: question 3, the same seconds in two versions, what the server sends and what the user sees. What the server sends, and what the user sees. The accent is the empty screen. */
  function silent(phone) {
    return lanes(phone, 'ONE STREAM WITH THINKING ON', [
      { t: 'The server sends', parts: [[0.94, 'mint'], [0.06, 'lilac']], l: 'thinking pieces, from 0.1 s', r: 'text' },
      { t: 'The user sees', parts: [[0.94, 'accent'], [0.06, 'lilac']], l: 'nothing, for 46 s', r: 'text' }
    ], 'One stream with thinking on. The server sends thinking pieces from 0.1 seconds on, and then the text. The user sees nothing for 46 seconds, and then the text.');
  }

  window.LESSON_FIGS = { first: first, wire: wire, flush: flush, retry: retry, silent: silent };
})();

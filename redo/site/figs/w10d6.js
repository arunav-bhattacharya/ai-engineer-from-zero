/* w10d6 · Serving behind an API (FastAPI, Quarkus): the flat figures of the lesson page. One figure for each part; the kind
   comes from the text (figs/kinds.js). The numbers come from the labs of the lesson on our test Mac (see redo/RETROFIT.md,
   section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* wait · chart. Claim: the stream shows the first word in 57 ms, and the JSON endpoint waits for the whole answer. Reason:
     question 1, three times on one scale. The accent is the first word of the stream, the wait that a person feels. */
  function wait(phone) {
    var s = function (ms) { return ms / 2500; };
    return K.rows(phone, 'WAIT FOR WORDS · QWEN3.5:4B', [
      ['stream: the first word', '0.06 s', s(57), true],
      ['stream: the last word', '1.0 s', s(1024)],
      ['JSON: the whole answer', '2.1 s', s(2124)]
    ], 'One question, three runs on each endpoint, medians on one scale. The stream showed the first word after 0.06 seconds and the last word after 1.0 second. The JSON endpoint gave the whole answer after 2.1 seconds, and the user saw nothing before it.');
  }

  /* wire · anatomy. Claim: one stream is a 200, three headers and named events. Reason: question 2, one response and its
     parts. The accent is the token event, the part that carries the answer. */
  function wire(phone) {
    return K.anatomy(phone, [
      { g: 'Status and headers', t: 'HTTP/1.1 200 OK', s: 'sent before the first event', m: 'stone' },
      { t: 'content-type: text/event-stream', s: 'marks the response as SSE', m: 'lilac' },
      { t: 'cache-control: no-cache', s: 'no cache keeps a copy', m: 'lilac' },
      { t: 'x-accel-buffering: no', s: 'Nginx sends each event at once', m: 'lilac' },
      { g: 'Events', t: 'event: start · request_id', s: 'the id for the log', m: 'sky' },
      { t: 'event: token · "Auto" × 23', s: 'one piece of the answer each', m: 'accent' },
      { t: 'event: done · [DONE]', s: 'the stream ended well', m: 'mint' }
    ], 'The real response to one question, from the top. The status line HTTP 200 OK goes out before the first event. Three headers follow: content-type text/event-stream, cache-control no-cache, and x-accel-buffering no. Then the events: start with the request id, 23 token events with one piece of the answer each, and done with the text DONE.');
  }

  /* cut · compare of two sequences. Claim: the client gets 200 in both failures, and only the error event tells it. Reason:
     question 3, one request in two versions. The accent is the error event, in each version. */
  function cut(phone) {
    function one(cap, ms, end) {
      return { cap: cap, h: K.seqH(ms) + 26, draw: function (cx, top, w, kids) {
        K.seqIn(cx, top, w, ['client', 'server'], ms, kids);
        kids.push(O.tag(cx, top + K.seqH(ms) + 4, end, { tone: 'bad' }));
      } };
    }
    return K.panels(phone, [
      one('NO MODEL AT THE ADDRESS', [{ from: 0, t: 'POST /ask/stream' }, { from: 1, t: '200 and start' }, { from: 1, t: 'error event', on: true }], 'client: exit 1, after 0.5 s'),
      one('CUT AFTER 8 CHUNKS', [{ from: 0, t: 'POST /ask/stream' }, { from: 1, t: '200 and start' }, { from: 1, t: '8 token events' }, { from: 1, t: 'error event', on: true }], 'client: exit 1')
    ], 'Two failures of one request, as the client saw them. With no model at the address, the client sent the request and got 200 with a start event, then an error event, after 0.5 seconds. With the stream cut after 8 chunks, the client got 200, a start event and 8 token events, then an error event. Both times the client exited with code 1.');
  }

  /* retries · chart. Claim: two retry layers multiply, so 5 outer attempts of 3 SDK tries make 15 calls. Reason: question 1,
     four counts on one scale. The accent is the 15, the two layers together. */
  function retries(phone) {
    var s = function (v) { return v / 15; };
    return K.rows(phone, 'MODEL CALLS · THE API SAYS 529', [
      ['SDK with max_retries=0', '1', s(1)],
      ['SDK default: 1 call, 2 retries', '3 · 1.2 s', s(3)],
      ['max_retries=0, 5 outer attempts', '5', s(5)],
      ['SDK default, 5 outer attempts', '15 · 7.0 s', s(15), true]
    ], 'Model calls for one request when a fake API answers each call with 529. The SDK with max_retries 0 made 1 call. The SDK default made 3 calls in 1.2 seconds. Five outer attempts with max_retries 0 made 5 calls. Five outer attempts with the SDK default made 15 calls in 7.0 seconds.');
  }

  /* mapper · compare. Claim: on a Quarkus stream only the Multi speaks, so recover inside it. Reason: question 3, the same
     failure in two versions. The accent is the error item that recoverWithItem sends. */
  function mapper(phone) {
    function one(cap, items, end, tone) {
      return { cap: cap, h: 96, draw: function (cx, top, w, kids) {
        var r = K.strip(cx, top + 14, items, { min: 54 });
        r.kids.forEach(function (k) { kids.push(k); });
        kids.push(O.tag(cx, top + 72, end, { tone: tone }));
      } };
    }
    var t = function (x) { return { t: x, m: 'sky' }; };
    return K.panels(phone, [
      one('NO RECOVERY', [t('token 0'), t('token 1'), t('token 2')], 'the Multi fails · no mapper runs', 'bad'),
      one('WITH recoverWithItem', [t('token 0'), t('token 1'), t('token 2'), { t: 'error item', m: 'accent' }], 'then the stream ends', 'good')
    ], 'The same failure after token 2, in two versions. With no recovery, the Multi fails after token 2, and no exception mapper runs, so nothing tells the client why. With recoverWithItem, the client gets token 0 to token 2 and one error item, and then the stream ends. From the Quarkus REST guide and the Mutiny docs; not run in this lesson.');
  }

  window.LESSON_FIGS = { wait: wait, wire: wire, cut: cut, retries: retries, mapper: mapper };
})();

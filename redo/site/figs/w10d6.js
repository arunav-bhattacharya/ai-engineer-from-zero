/* w10d6 · Serving behind an API (FastAPI, Quarkus): the flat figures of the lesson page. One figure for each part; the kind
   comes from the text (figs/kinds.js). The numbers come from the labs of the lesson on our test Mac (see redo/RETROFIT.md,
   section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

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

  window.LESSON_FIGS = { cut: cut, mapper: mapper };
})();

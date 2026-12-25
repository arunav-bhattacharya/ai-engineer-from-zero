/* w14d3 · System design: agent platform: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The calls and PAY-0001 come from w14/pay_step.py in the lesson (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* retry · sequence. Claim: the same key gives the same payment. Reason: two parties talk in turns, and the order matters. The accent is the one payment that the API stores. */
  function retry(phone) {
    var s = K.size(phone), kids = [], msgs = [
      { from: 0, t: 'pay, with the key' }, { from: 1, t: 'PAY-0001, then a crash', lost: true },
      { from: 0, t: phone ? 'pay again, same key' : 'pay again, with the same key', on: true }, { from: 1, t: 'PAY-0001, the first result', on: true }];
    K.seqIn(s.C, 8, s.W - 16, ['the worker', phone ? 'the API' : 'payments API'], msgs, kids);
    var y = K.seqH(msgs) + 44;
    kids.push(K.cell(s.C, y, 230, 34, 'accent', 'one payment is stored', { r: 7, strong: true }));
    return { svg: O.svg(s.W, y + 28, 'A sequence with two parties, the worker and the payments API. The worker sends a payment with a key. The API answers with PAY-0001, but the worker crashes before it saves the result. After the restart, the worker sends the payment again with the same key. The API answers with PAY-0001, the first result. One payment is stored.', kids), legend: null };
  }

  /* stream · flow. Claim: one stream of steps feeds three readers. Reason: one event moves from the run to the topic, and then to each reader. The accent is the topic. */
  function stream(phone) {
    return K.fan(phone, { t: 'each step of a run', m: 'sky' }, { t: 'a Kafka topic', m: 'accent' }, [
      { t: 'alerts', m: 'stone', tag: 'find loops' },
      { t: 'billing', m: 'stone', tag: 'add the cost' },
      { t: 'traces in S3', m: 'stone', tag: 'replay a run' }
    ], 'Each step of a run goes to one Kafka topic. Three readers take the same events. Alerts find loops. Billing adds the cost. Traces in S3 let you replay a run.');
  }

  window.LESSON_FIGS = { retry: retry, stream: stream };
})();

/* w10d8 · A chat UI with sources and streaming: the flat figures of the lesson page. One figure for each part; the kind comes
   from the text (figs/kinds.js). The runs come from the labs of the lesson on our test Mac, qwen3.5:4b (see redo/RETROFIT.md,
   section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* Three boxes and a tag in one panel: what was searched, what was found, what the answer said. */
  function chain(cap, a, b, bm, end, tone) {
    return { cap: cap, h: 112, draw: function (cx, top, w, kids) {
      var bw = Math.min(w - 28, 290);
      kids.push(K.cell(cx, top + 22, bw, 32, 'stone', a, { r: 6 }));
      kids.push(K.cell(cx, top + 62, bw, 32, bm, b, { r: 6, strong: bm === 'accent' }));
      kids.push(O.tag(cx, top + 96, end, { tone: tone }));
    } };
  }

  /* thread · compare. Claim: the same follow-up finds the AutoPay doc only inside its thread. Reason: question 3, one request
     in two versions (with and without the earlier turns). The accent is the doc that the thread lets search find. */
  function thread(phone) {
    return K.panels(phone, [
      chain('SAME THREAD · t-demo-1', 'searched: an AutoPay question', 'autopay.md · When AutoPay runs', 'accent', 'the business day before', 'good'),
      chain('NEW THREAD · t-demo-2', 'searched: and on weekends?', 'cutoff-times.md · After the cutoff', 'stone', 'when payments post', 'warn')
    ], 'The question and on weekends, sent twice to the same server. In the thread of an AutoPay question, the rewrite made an AutoPay question, search found autopay.md When AutoPay runs, and the answer said that AutoPay runs the business day before. In a new thread there was no rewrite, search found cutoff-times.md After the cutoff, and the answer told when payments post.');
  }

  /* stop · compare. Claim: the stop note comes on the next run, because the stop ends the script. Reason: question 3, one
     stopped answer at two times. The accent is the note, which only the next run of the script can draw. */
  function stop(phone) {
    return K.panels(phone, [
      chain('RIGHT AFTER STOP', 'the words so far stay', 'status: Writing from 4 sources', 'stone', 'no note yet', 'warn'),
      chain('AFTER THE NEXT MESSAGE', 'the words so far stay', 'the note: Stopped …', 'accent', 'a stop event goes to the server', 'good')
    ], 'One stopped answer at two times. Right after the stop, the words so far stayed on the page, and the status box still said Writing from 4 sources, with no note. After the next message, the script ran again, found the turn still marked running, showed Stopped. The answer above is incomplete., and sent a stop event to the server.');
  }

  /* rewrite · compare. Claim: with no check, the rewrite answered an AutoPay question that Mia did not ask. Reason: question 3,
     the same question in two versions of the server. The accent is the rewritten search, the step that went wrong. */
  function rewrite(phone) {
    return K.panels(phone, [
      chain('REWRITE USED AS IT IS', 'searched: AutoPay, weekends', 'an AutoPay answer · chip [1]', 'accent', 'a question she did not ask', 'bad'),
      chain('WITH keeps_words()', 'searched: her own question', 'best match 0.434, gate 0.5', 'stone', 'a calm refusal', 'good')
    ], 'Who won the 1998 football World Cup, asked after two AutoPay turns in one thread. With the rewrite used as it is, the server searched an AutoPay question about weekends, and the page showed an AutoPay answer with source chip 1, an answer to a question that she did not ask. With keeps_words, the server searched her own question, the best match was 0.434 under the gate of 0.5, and the page showed a calm refusal. Three runs each.');
  }

  /* vote · flow. Claim: one trace id leads from a thumbs down to the chunks, the answer and a new eval case. Reason: question 5,
     one vote goes through stages in order. The accent is the vote line that carries the trace id. */
  function vote(phone) {
    return K.flow(phone, [
      { t: 'thumbs down', s: 'score 0', m: 'peach' },
      { t: 'feedback.jsonl', s: 'the trace id', m: 'accent' },
      { t: 'traces.jsonl', s: 'chunk + answer', m: 'sky' },
      { t: 'eval case', s: 'type refuse', m: 'mint' }
    ], [], 'One vote, file by file. A thumbs down with score 0 goes to feedback.jsonl with trace id 0ea6f2864189. The same id finds the span in traces.jsonl, with chunk 4 and the answer. The question becomes an eval case of type refuse.');
  }

  /* clients · fan. Claim: three clients read one event stream, and the old client still exits with 0. Reason: one API on top
     and the clients under it. The accent is the old client, the one that proves the contract. */
  function clients(phone) {
    return K.fan(phone, { t: 'POST /ask/stream', s: 'named events', m: 'sky' }, null, [
      { t: 'Streamlit', tag: 'ran', tone: 'good' },
      { t: 'HTML', tag: 'fetch', tone: 'plain' },
      { t: 'client.py', m: 'accent', tag: 'exit 0', tone: 'good' }
    ], 'One SSE API, POST /ask/stream with named events, and three clients under it. The Streamlit page ran on our test Mac. A plain HTML page reads the stream with fetch, from the MDN docs. The old client.py ran with no change and exited with 0.');
  }

  window.LESSON_FIGS = { thread: thread, stop: stop, rewrite: rewrite, vote: vote, clients: clients };
})();

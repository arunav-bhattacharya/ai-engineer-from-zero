/* w06d11 · Ingest documents with a queue: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac with Postgres 18 and nomic-embed-text. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: the upload ends before the slow work starts. Reason: one file moves forward through four stages, and nobody answers it (question 5). The accent is the queue, which separates the user from the model. */
  function path(phone) {
    return K.flow(phone, [
      { t: 'Upload', s: 'save and answer', m: 'peach' }, { t: 'Queue', s: 'keep the job', m: 'accent' },
      { t: 'Worker', s: 'chunk and embed', m: 'mint' }, { t: 'pgvector', s: 'save the chunks', m: 'lilac' }
    ], [], 'One file moves through four stages. The upload saves the file and answers the user. The queue keeps the job. A worker cuts the file into chunks and embeds them. The chunks go into pgvector.');
  }

  /* claim · compare. Claim: SKIP LOCKED sends the second worker to the next job. Reason: the same two workers and the same queue, without and with the lock (question 3). The text has the two counts. The accent is the job that the second worker gets. */
  function claim(phone) {
    function panel(cap, second) {
      return { cap: cap, h: 176, draw: function (cx, top, w, kids) {
        var d = 72, xs = [cx - d, cx + d], b = xs[second];
        ['worker 1', 'worker 2'].forEach(function (t, i) { kids.push(K.cell(xs[i], top + 22, 110, 34, 'mint', t, { r: 7 })); });
        kids.push(O.link([[xs[0], top + 43], [xs[0], top + 88]], 'call', false), O.link([[xs[1], top + 43], [second ? b : b + 34, top + 88]], 'call', false));
        kids.push(K.cell(xs[0], top + 112, 110, 36, second ? 'lilac' : 'accent', 'job 1', { r: 7, strong: !second }), K.cell(xs[1], top + 112, 110, 36, second ? 'accent' : 'lilac', 'job 2', { r: 7, strong: !!second }));
        kids.push(O.tag(cx, top + 158, second ? 'each job runs one time' : 'job 1 runs two times', { tone: second ? 'good' : 'bad' }));
      } };
    }
    return K.panels(phone, [panel('READ, THEN MARK', 0), panel('FOR UPDATE SKIP LOCKED', 1)],
      'Two workers ask for a job at the same moment, in two versions. When a worker reads and then marks, the two workers get job 1, and job 1 runs two times. With FOR UPDATE SKIP LOCKED, worker 1 gets job 1 and worker 2 gets job 2, so each job runs one time.');
  }

  /* twice · compare. Claim: a second run puts the same chunk into the results two times. Reason: the same three places, after two kinds of write (question 3). The accent is the repeated chunk. */
  function twice(phone) {
    function panel(cap, rows, foot, tone) {
      return { cap: cap, h: 176, draw: function (cx, top, w, kids) {
        rows.forEach(function (r, i) { kids.push(K.cell(cx, top + 18 + i * 44, 250, 36, r[1], (i + 1) + '. ' + r[0], { r: 7, strong: r[1] === 'accent' })); });
        kids.push(O.tag(cx, top + 158, foot, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      panel('PLAIN INSERT', [['the fee is $30', 'lilac'], ['the fee is $30', 'accent'], ['one waiver a year', 'lilac']], 'one place is lost', 'bad'),
      panel('FIXED ID AND UPSERT', [['the fee is $30', 'lilac'], ['one waiver a year', 'lilac'], ['credit reporting', 'lilac']], 'three different chunks', 'good')
    ], 'The top three results after a job ran two times. With a plain insert, the fee chunk has the first and the second place, and the waiver has the third. With a fixed ID and an upsert, the three places hold the fee, the waiver and the credit reporting.');
  }

  /* dead · flow. Claim: after three tries, the job leaves the queue. Reason: one job changes its state, try after try (question 5). The accent is the dead-letter queue. */
  function dead(phone) {
    return K.flow(phone, [
      { t: 'Try 1', s: 'it fails', m: 'peach' }, { t: 'Try 2', s: 'it fails', m: 'peach' }, { t: 'Try 3', s: 'it fails', m: 'peach' },
      { t: 'Dead letters', s: 'a person looks', m: 'accent' }
    ], phone ? ['wait 2 seconds', 'wait 4 seconds', ''] : [], 'One job changes its state. Try 1 fails, and the job waits 2 seconds. Try 2 fails, and it waits 4 seconds. Try 3 fails, and the job goes to the dead letters, where a person looks at it. After the repair, a redrive puts the job back.', 'redrive after the repair');
  }

  /* copies · chart. Claim: one word changes the rule, and MinHash still says near copy. Reason: the reader compares four numbers with one limit (question 1). The accent is the pair with the opposite rules. */
  function copies(phone) {
    return K.rows(phone, 'MINHASH NUMBERS THAT AGREE', [['the same page, "Thank you."', '0.94', 0.94], ['the same page, a longer thanks', '0.94', 0.94], ['$30 and $25', '0.80', 0.80, false, 'peach'], ['"can" and "cannot"', '0.78', 0.78, true]],
      'Four bars with the share of the MinHash numbers that agree. The same page with Thank you: 0.94. The same page with a longer thanks: 0.94. A page with 30 dollars and one with 25 dollars: 0.80. A rule with can and one with cannot: 0.78. All four are above the limit of 0.70.');
  }

  /* bad · compare. Claim: a queue takes out one bad job, and a partition waits behind it. Reason: the same five records in two services (question 3). The accent is the bad record. */
  function bad(phone) {
    function panel(cap, states, under, foot, tone) {
      return { cap: cap, h: 138, draw: function (cx, top, w, kids) {
        kids.push.apply(kids, K.strip(cx, top + 14, [1, 2, 3, 4, 5].map(function (n, i) { return { t: String(n), w: 44, m: states[i] }; }), { h: 36, gap: 8 }).kids);
        under.forEach(function (t, i) { if (t) kids.push(K.mid(cx + (i - 1) * 104, top + 74, t, { strong: i === 1 })); });
        kids.push(O.tag(cx, top + 110, foot, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      panel('QUEUE', ['mint', 'mint', 'accent', 'mint', 'mint'], ['done', 'dead letter', 'done'], 'the rest goes on', 'good'),
      panel('KAFKA PARTITION', ['mint', 'mint', 'accent', 'stone', 'stone'], ['done', 'bad record', 'waiting'], 'the offset stays at 3', 'bad')
    ], 'Five records, and the third is bad. In a queue, records 1, 2, 4 and 5 are done, and record 3 is a dead letter. In a Kafka partition, records 1 and 2 are done, the offset stays at record 3, and records 4 and 5 wait until your code moves the bad record away.');
  }

  window.LESSON_FIGS = { path: path, claim: claim, twice: twice, dead: dead, copies: copies, bad: bad };
})();

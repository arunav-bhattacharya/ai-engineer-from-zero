/* w14d2 · System design: RAG chatbot at scale: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The parts come from the lesson and from the AWS and Kafka docs that it links (see redo/RETROFIT.md, section 12, item 23). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* lanes · flow. Claim: two paths meet at the index, and the filter is inside the search. Reason: a message and a doc each move forward through stages. Wide: a path is a row. Phone: a path is a column. The accent is the search with the filter. */
  function lanes(phone) {
    var s = K.size(phone), kids = [], H = phone ? 342 : 224, bw = phone ? 138 : 170, h = 50;
    var A = [['sign-in', 'who is the user?', 'peach'], ['search', phone ? 'filters by tenant' : 'tenant filter inside', 'accent'], ['the model', 'cites its sources', 'mint']];
    var B = [['docs in S3', 'the originals', 'lilac'], ['the index', 'all the chunks', 'lilac'], ['evals', phone ? 'read answers' : 'read each answer', 'sky']];
    function at(row, i) { return phone ? [s.C + (row ? 1 : -1) * 88, 72 + i * 104] : [s.C + (i - 1) * 232, row ? 162 : 62]; }
    [A, B].forEach(function (list, row) { list.forEach(function (b, i) { var p = at(row, i); kids.push(K.cell(p[0], p[1], bw, h, b[2], b[0], { s: b[1], r: 7, strong: true })); }); });
    function go(p, q, word) {
      var v = p[0] === q[0], k = v ? (q[1] > p[1] ? 1 : -1) : (q[0] > p[0] ? 1 : -1), a = v ? h / 2 : bw / 2;
      kids.push(v ? O.link([[p[0], p[1] + k * (a + 5)], [q[0], q[1] - k * (a + 8)]], 'call', false) : O.link([[p[0] + k * (a + 5), p[1]], [q[0] - k * (a + 8), q[1]]], 'call', false));
      if (word) kids.push(v ? O.note(p[0] + 10, (p[1] + q[1]) / 2 + 4, word, { strong: true }) : K.mid((p[0] + q[0]) / 2, p[1] - 10, word, { strong: true }));
    }
    go(at(0, 0), at(0, 1)); go(at(0, 1), at(0, 2)); go(at(1, 0), at(1, 1), 'SQS'); go(at(1, 1), at(0, 1)); go(at(0, 2), at(1, 2), phone ? '' : 'Kafka');
    if (phone) { kids.push(K.caps(at(0, 0)[0], 24, 'A MESSAGE'), K.caps(at(1, 0)[0], 24, 'OFFLINE'), K.mid(s.C, at(0, 2)[1] + 46, 'Kafka', { strong: true })); }
    else kids.push(K.caps(s.C, 20, 'THE PATH OF A MESSAGE'), K.caps(s.C, 212, 'THE PATHS OFFLINE'));
    return { svg: O.svg(s.W, H, 'Two paths that meet. A message goes through sign-in, then to the search with the tenant filter inside, then to the model, which cites its sources. Offline, the docs are in S3, and SQS carries one job for each changed doc to the index. The search reads the index. Kafka carries an event for each answer from the model to the evals.', kids), legend: null };
  }

  window.LESSON_FIGS = { lanes: lanes };
})();

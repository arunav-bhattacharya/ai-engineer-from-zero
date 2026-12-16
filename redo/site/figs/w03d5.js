/* w03d5 · Errors, retries, rate limits: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* groups · map. Claim: the status 429 is in two groups. Reason: question 7, the status codes are sorted into three kinds by who acts, and one code belongs to two kinds. The status codes in three groups, by who acts. The accent is the status 429, which is in two groups. */
  function groups(phone) {
    var W = phone ? 340 : 700, C = W / 2, step = phone ? 62 : 92, span = 4 * step, kids = [];
    var rws = [['You fix the request', ['400', '401', '403', '404', '413']], ['Wait, then retry', ['429', '500', '504', '529']], ['A person acts', ['429', '402']]];
    var y0 = 20, dy = 78;
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, x0 = C - (r[1].length - 1) * step / 2;
      kids.push(O.note(C, y, r[0], { anchor: 'middle', strong: true }));
      r[1].forEach(function (v, j) { kids.push(O.tag(x0 + j * step, y + 24, v, { tone: v === '429' ? 'accent' : 'plain' })); });
    });
    // the drawing is the full width of the longest row, so the two margins are equal
    kids.push(O.el('rect', { x: C - span / 2 - 30, y: y0, width: span + 60, height: 2, fill: 'none' }));
    return { svg: O.svg(W, y0 + 2 * dy + 52, 'Status codes in three groups. You fix the request: 400, 401, 403, 404 and 413. Wait, then retry: 429, 500, 504 and 529. A person acts: 429 with a spend cap, and 402. The status 429 is in two groups.', kids), legend: null };
  }

  /* sdk · chart. Claim: the SDK sent a spend-cap 429 three times. Reason: question 1, the reader compares the requests for three errors. The requests that the SDK sent for one call, with its default settings. The accent is the spend-cap 429. */
  function sdk(phone) {
    return K.rows(phone, phone ? 'REQUESTS FOR ONE CALL' : 'REQUESTS THAT THE SDK SENT FOR ONE CALL', [
      ['400 · you fix the request', '1', 1 / 3], ['529 · overloaded', '3', 1], ['429 · spend cap', '3', 1, true]
    ], 'With a fake server on the test Mac, the SDK sent 1 request for a status 400. It sent 3 requests for a status 529, and 3 requests for a 429 with a spend cap, which no retry clears.');
  }

  /* bucket · compare. Claim: a burst empties the bucket, and 24 of 30 requests fail. Reason: question 3, the same bucket in two versions, steady requests and a burst. The same bucket with steady requests and with a burst. The accent is the tokens that are left. */
  function bucket(phone) {
    function one(cap, full, out, ok) { return { cap: cap, h: 174, draw: function (cx, top, w, kids) {
      kids.push(K.mid(cx, top + 8, '+1 each second'), O.link([[cx, top + 15], [cx, top + 34]], 'call', true), K.rect(cx - 112, top + 42, 224, 44, 'butter', 9));
      for (var i = 0; i < 5; i++) kids.push(K.rect(cx - 92 + i * 38, top + 52, 32, 24, i < full ? 'accent' : 'gone', 12));
      kids.push(O.link([[cx, top + 92], [cx, top + 112]], 'call', false), K.mid(cx, top + 130, 'each request takes 1'), O.tag(cx, top + 156, out, { tone: ok ? 'good' : 'bad' }));
    } }; }
    return K.panels(phone, [one('1 REQUEST EACH 2 SECONDS', 4, '30 of 30 get through', true), one('30 REQUESTS IN 2 SECONDS', 0, '6 of 30 get through', false)],
      'A bucket that holds 5 tokens and gets 1 back each second. Each request takes 1. With 1 request each 2 seconds, the bucket stays almost full, and 30 of 30 requests get through. With 30 requests in 2 seconds, the bucket is empty, and 6 of 30 get through.');
  }

  /* twice · sequence. Claim: with the same key, the retry gets the saved result. Reason: question 4, your code and the receiver talk in turns, and the order of the retry matters. A retry with the same key. The accent is the saved result. */
  function twice(phone) {
    return K.seq(phone, ['your code', 'receiver'], [
      { from: 0, t: phone ? 'open case, key wf-8812' : 'open the case, with the key wf-8812' }, { from: 1, t: 'the result does not arrive', lost: true },
      { from: 0, t: phone ? 'retry, same key' : 'retry: open the case, with the same key' }, { from: 1, t: phone ? 'the saved result' : 'the saved result, and no second case', on: true }
    ], 'Your code asks the receiver to open a case and sends the key wf-8812. The receiver opens the case, but the result does not arrive. Your code sends the same action again with the same key. The receiver sends the saved result and opens no second case.');
  }

  /* stack · flow. Claim: three layers of 3 tries sent 27 requests for one user request. Reason: question 5, one request goes through three layers and grows at each one. One user request gets larger at each layer that makes 3 tries. The accent is the count at the server. */
  function stack(phone) {
    return K.flow(phone, [{ t: '1 request', s: 'of the user', m: 'peach' }, { t: '3 tries', s: 'outer loop', m: 'sky' }, { t: '9 tries', s: 'inner loop', m: 'sky' }, { t: '27 requests', s: 'sent by the SDK', m: 'accent' }], ['× 3', '× 3', '× 3'],
      'One request of the user goes through three layers, and each layer makes 3 tries. The outer loop makes 3 tries, the inner loop makes 9, and the SDK sends 27 requests to the server.');
  }

  /* loop · flow. Claim: the loop stops at once for a spend cap. Reason: question 5, the tries of the loop go forward to an end for each kind of error. The tries of the loop for each kind of error. The accent is the spend cap, which gets no retry. */
  function loop(phone) {
    var s = K.size(phone), tw = phone ? 44 : 62, g = phone ? 6 : 10, kids = [], y = 12;
    [['Overload that clears', ['529', '529', 'ok'], 'the reply', 'good'], ['Overload that does not clear', ['529', '529', '529', '529'], phone ? 'fallback' : 'the fallback model', 'plain'], ['Wrong key', ['401'], 'stop', 'bad'], ['Spend cap', ['429'], 'stop', 'bad']].forEach(function (r, i) {
      var tag = O.textW(r[2], '600 12.5px Inter') + 18, n = r[1].length, total = n * (tw + g) - g + 34 + tag, x = s.C - total / 2;
      kids.push(K.mid(s.C, y + 10, r[0], { strong: i === 3 }));
      r[1].forEach(function (t, k) { kids.push(K.cell(x + tw / 2 + k * (tw + g), y + 34, tw, 26, i === 3 ? 'accent' : t === 'ok' ? 'mint' : 'stone', t)); });
      x += n * (tw + g) - g;
      kids.push(O.link([[x + 5, y + 34], [x + 25, y + 34]], 'call', i !== 3), O.tag(x + 34, y + 34, r[2], { anchor: 'start', tone: r[3] })); y += 66;
    });
    return { svg: O.svg(s.W, y - 2, 'The tries of the loop for four errors. An overload that clears: two 529 answers, then the reply. An overload that does not clear: four 529 answers, then the fallback model. A wrong key: one 401, then stop. A spend cap: one 429, then stop.', kids), legend: null };
  }

  window.LESSON_FIGS = { groups: groups, sdk: sdk, bucket: bucket, twice: twice, stack: stack, loop: loop };
})();

/* w03d5 · Errors, retries, rate limits: the flat figures of the lesson page (Origin diagram kit).
   One figure for each of the six parts. Each function gets `phone` and returns { svg, legend }; figs/mount.js puts each one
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

  /* groups: the status codes in three groups, by who acts. The accent is the status 429, which is in two groups. */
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

  /* sdk: the requests that the SDK sent for one call, with its default settings. The accent is the spend-cap 429. */
  function sdk(phone) {
    return rows(phone, phone ? 'REQUESTS FOR ONE CALL' : 'REQUESTS THAT THE SDK SENT FOR ONE CALL', [
      ['400 · you fix the request', '1', 1 / 3], ['529 · overloaded', '3', 1], ['429 · spend cap', '3', 1, true]
    ], 'With a fake server on the test Mac, the SDK sent 1 request for a status 400. It sent 3 requests for a status 529, and 3 requests for a 429 with a spend cap, which no retry clears.');
  }

  /* bucket: 30 requests in one simulated minute, as a burst and at a steady rate. The accent is the burst. */
  function bucket(phone) {
    return rows(phone, 'REQUESTS ALLOWED, OF 30', [
      ['Steady · 1 each 2 seconds', '30', 1], ['Burst · 30 in 2 seconds', '6', 6 / 30, true]
    ], 'A simulation of a token bucket that holds 5 requests and gets 1 back each second. Of 30 requests at a steady rate, 30 got through. Of 30 requests in a burst of 2 seconds, 6 got through.');
  }

  /* twice: ten pairs of tries of one request. The accent is the pairs with different text. */
  function twice(phone) {
    return rows(phone, 'PAIRS OF TRIES, OF 10', [
      ['Different text', '10', 1, true], ['Same text', '0', 0]
    ], 'On the test Mac, two tries of one request gave different text in 10 of 10 pairs. No pair had the same text.');
  }

  /* stack: the requests that one user request caused, with one layer of retries and with three. The accent is the three layers. */
  function stack(phone) {
    return rows(phone, phone ? 'REQUESTS FOR ONE USER REQUEST' : 'REQUESTS TO THE SERVER FOR ONE USER REQUEST', [
      ['One layer retries', '3', 3 / 27], ['Three layers retry', '27', 1, true]
    ], 'With an overloaded fake server on the test Mac, one user request caused 3 requests when only the SDK retried. It caused 27 requests when three layers each made 3 tries.');
  }

  /* loop: the requests that the loop of retry.py sent, by the kind of error. The accent is the spend cap. */
  function loop(phone) {
    return rows(phone, 'REQUESTS THAT THE LOOP SENT', [
      ['Overload each time · then the fallback', '4', 1], ['Overload 2 times · then a reply', '3', 3 / 4],
      ['Status 401', '1', 1 / 4], ['Spend cap', '1', 1 / 4, true]
    ], 'With a fake server on the test Mac, the loop of retry.py sent 4 requests for an overload that did not clear, and then used the fallback. It sent 3 requests when the overload cleared after 2 tries. It sent 1 request for a status 401 and 1 request for a spend cap.');
  }

  window.LESSON_FIGS = { groups: groups, sdk: sdk, bucket: bucket, twice: twice, stack: stack, loop: loop };
})();

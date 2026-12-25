/* w15d5 · Break it on purpose: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js) with
   choose-a-figure.md. The numbers come from the runs of labs/w15/d5_faults.py: 6 cases, 2 runs each, qwen3.5:4b. */
(function () {
  var K = window.OriginKinds;

  /* read · flow. Claim: the run ends before the first model call. Reason: one run moves through stages and stops at the third
     one. The accent is the end of the run. */
  function read(phone) {
    return K.flow(phone, [
      { t: 'first read', s: 'no answer in 5 s', m: 'sky' },
      { t: 'second read', s: 'no answer in 5 s', m: 'sky' },
      { t: 'stopped', s: '0 model calls', m: 'accent' }
    ], [], 'The path of a run when the bill service does not answer. The first read waits 5 seconds. The second read waits 5 seconds. Then the run stops with a reason, after 0 model calls.');
  }

  /* kept · matrix. Claim: a crash at call 3 costs one call. Reason: three calls in two starts. The accent runs after the crash. */
  function kept(phone) {
    var s = K.size(phone), O = window.Origin, kids = [], lw = phone ? 62 : 130, cw = phone ? 84 : 142, rh = 40, gap = 6;
    var x0 = Math.round(s.C - (lw + 3 * (cw + gap)) / 2), y0 = 40;
    ['1: question', '2: plan', '3: letter'].forEach(function (t, c) { kids.push(K.mid(x0 + lw + c * (cw + gap) + cw / 2, 24, t, { strong: true })); });
    [[phone ? 'start' : 'first start', ['finished', 'mint'], ['finished', 'mint'], ['crash', 'butter']], ['resume', ['saved', 'stone'], ['saved', 'stone'], ['runs', 'accent']]].forEach(function (r, i) {
      var y = y0 + i * (rh + gap) + rh / 2;
      kids.push(O.note(x0, y + 4.5, r[0], { strong: true }));
      r.slice(1).forEach(function (m, c) { kids.push(K.cell(x0 + lw + c * (cw + gap) + cw / 2, y, cw, rh, m[1], m[0], { strong: m[1] === 'accent' })); });
    });
    return { svg: O.svg(s.W, y0 + 2 * (rh + gap) + 8, 'The three calls of case C-02 in two starts. First start: the question about the customer and the plan are finished, and the process dies in the letter. Resume: the first two calls are saved, and only the letter runs.', kids), legend: null };
  }

  /* pin · panels. Claim: the pin makes the old text visible. Reason: one thing in two versions, 12 runs in each. */
  function runs(solved, word, note, strong) {
    return function (cx, top, w, kids) {
      var n = 6, c = phoneCell(w), g = 5, x0 = cx - (n * c + (n - 1) * g) / 2;
      for (var i = 0; i < 12; i++) kids.push(K.rect(x0 + (i % n) * (c + g), top + 4 + Math.floor(i / n) * (c + g), c, c, i < solved ? 'mint' : strong ? 'accent' : 'stone', 4));
      kids.push(K.mid(cx, top + 2 * c + 36, word, { strong: true }), K.mid(cx, top + 2 * c + 61, note));
    };
  }
  function phoneCell(w) { return Math.min(34, (w - 60) / 6); }
  function pin(phone) {
    return K.panels(phone, [
      { cap: 'WITHOUT A PIN', h: 142, draw: runs(9, '9 solved, 3 stopped', 'looks normal, and nobody knows') },
      { cap: 'WITH A PIN', h: 142, draw: runs(0, '12 stopped', 'reason: not the approved policy', true) }
    ], 'Two setups with the same old policy text, 12 runs each. Without a pin: 9 runs are solved and 3 stop, so it looks normal and nobody knows. With a pin: all 12 runs stop, and the reason says that this is not the approved policy.');
  }

  /* price · split. Claim: the solved runs also pay for the runs that stopped. Reason: a whole and its two parts. */
  function price(phone) {
    return K.split(phone, 'TOKENS OF 12 RUNS, NO FAULT', [
      { t: 'all runs', v: '22,718', parts: [[17238, 'mint', phone ? '10 solved: 17,238' : '10 solved runs: 17,238'], [5480, 'accent', phone ? '2 stopped: 5,480' : '2 stopped runs: 5,480']] }
    ], 'The tokens of the 12 runs with no fault: 22,718. The 10 solved runs used 17,238 and the 2 stopped runs used 5,480.');
  }

  window.LESSON_FIGS = { read: read, kept: kept, pin: pin, price: price };
})();

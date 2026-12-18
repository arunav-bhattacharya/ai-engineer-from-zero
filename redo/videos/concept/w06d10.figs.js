/* The flat figures of the w06d10 concept video (Origin kinds, redo/site/figs/kinds.js). st.beat moves the accent to the
   thing that the voice names.
   checks · flow. Claim: a cached answer goes out only when three checks pass. Reason: one question moves through stages,
     and each check can send it to search (choose-a-figure question 5). The gates helper is the one of the lesson figures
     (redo/site/figs/w06d10.js); here the accent follows the check that the voice names (beats 2, 3, 4 of its step).
   sweep · chart. Claim: hits rise as the threshold falls, and the first wrong hit comes at 0.75. Reason: numbers to compare
     (question 1). The counts come from w06/threshold_sweep.py (the lesson's expect box). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  function gates(phone, boxes, bar, aria) {
    var s = K.size(phone), n = boxes.length, kids = [], bh = 54, ex = [];
    boxes.forEach(function (b, i) { if (b[3]) ex.push(i); });
    var bw = n > 4 ? 100 : 130, g = n > 4 ? 28 : 40, x0 = s.C - (n * bw + (n - 1) * g) / 2 + bw / 2, y = 42;
    function px(i) { return x0 + i * (bw + g); }
    boxes.forEach(function (b, i) {
      kids.push(K.cell(px(i), y, bw, bh, b[2], b[0], { s: b[1], r: 7 }));
      if (i) kids.push(O.link([[px(i - 1) + bw / 2 + 4, y], [px(i) - bw / 2 - 7, y]], 'call', false));
      if (b[3]) kids.push(O.link([[px(i), y + bh / 2 + 5], [px(i), y + 92]], 'reply', true), O.note(px(i) + 10, y + 60, b[3]));
    });
    var a = ex[0], z = ex[ex.length - 1];
    kids.push(K.cell((px(a) + px(z)) / 2, y + 118, px(z) - px(a) + bw, 36, bar[1], bar[0], { strong: true, r: 7 }));
    return { svg: O.svg(s.W, y + 148, aria, kids), legend: null };
  }

  function checks(phone, st) {
    var on = st ? st.beat - 1 : 3;   // beat 2 names check 1, beat 3 check 2, beat 4 check 3
    var m = function (i) { return i === on ? 'accent' : 'stone'; };
    return gates(phone, [
      ['question', 'embed it', 'peach', null], ['check 1', 'close?', m(1), 'no'], ['check 2', 'same user?', m(2), 'no'],
      ['check 3', 'still live?', m(3), 'no'], ['cached', 'answer', 'mint', null]
    ], ['search', 'sky'], 'A question at the answer cache. Check 1: is a stored question close enough? Check 2: does the entry belong to the same user and roles? Check 3: is every cited chunk still live, at the same version, and readable by this user? If all three pass, the cached answer goes out. If any check fails, the question goes to search.');
  }

  function sweep(phone) {
    var R = [['1.0', 1, 0], ['0.9', 1, 0], ['0.8', 2, 0], ['0.75', 4, 1], ['0.6', 4, 1], ['0.5', 5, 1]];
    return K.rows(phone, null, R.map(function (r) {
      return ['threshold ' + r[0], r[1] + (r[1] === 1 ? ' hit' : ' hits') + ', ' + r[2] + ' wrong', r[1] / 5, r[2] > 0 && r[0] === '0.75', r[2] ? 'peach' : 'mint'];
    }), 'Hits at six thresholds from the threshold sweep: 1.0 and 0.9 give 1 hit and 0 wrong hits, 0.8 gives 2 hits, 0.75 and 0.6 give 4 hits with 1 wrong hit, and 0.5 gives 5 hits with 1 wrong hit. Leaks are 0 in every row.');
  }

  window.CONCEPT_FIGS = { checks: checks, sweep: sweep };
})();

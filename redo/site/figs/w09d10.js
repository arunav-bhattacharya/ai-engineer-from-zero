/* w09d10 · Evaluating and debugging multi-agent systems: the flat figures of the lesson page. The kind comes from the text
   (figs/kinds.js). The times come from labs/mas/stall_drill.py: a limit of 2.5 seconds, and a first answer after 4 seconds. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* twice · sequence. Claim: the time limit stops the wait, not the work, so the retry pays twice. Reason: three parties in turns, and the order matters. The accent is the second payment. */
  function twice(phone) {
    var s = K.size(phone), C = s.C, d = phone ? 112 : 236, xs = [C - d, C, C + d], kids = [];
    ['coordinator', 'billing worker', 'payments'].forEach(function (t, i) {
      kids.push(O.el('path', { d: 'M' + xs[i] + ' 32V246', stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4', fill: 'none' }), O.tag(xs[i], 20, t));
    });
    function msg(a, y, t, on) { kids.push(O.link([[xs[a] + 5, y], [xs[a + 1] - 8, y]], 'call', !on), K.mid((xs[a] + xs[a + 1]) / 2, y - 8, t, { strong: on })); }
    msg(0, 66, 'pay bill B-7', false); msg(1, 92, 'payment 1', false);
    kids.push(K.cell(xs[0], 128, phone ? 104 : 150, 42, 'peach', 'limit: 2.5 s', { s: phone ? 'wait ends' : 'the wait stops', r: 6 }));
    msg(0, 182, 'pay again', false); msg(1, 208, 'payment 2', true);
    kids.push(K.cell(xs[2], 240, phone ? 104 : 150, 30, 'accent', 'paid twice', { strong: true, r: 6 }));
    return { svg: O.svg(s.W, 268, 'The coordinator tells the billing worker to pay bill B-7. The worker writes payment 1. At 2.5 seconds, the time limit stops the wait of the coordinator, but the payment stays. The coordinator sends the task again. The worker writes payment 2, so the user pays twice.', kids), legend: null };
  }

  window.LESSON_FIGS = { twice: twice };
})();

/* w11d5 · Build: small fine-tune: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The two prompt ends come from part 4 and from the comment in labs/w11/eval_adapter.py.
   The losses come from one run of w11/intent_lora.yaml on the second test Mac (mlx-lm 0.32.2, seed 7). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* ends · compare. Claim: the eval prompt must end the same way as each training row. Reason: one prompt in two versions (question 3).
     The accent is the open think tag, the shape that the model never trained on. */
  function ends(phone) {
    var w = phone ? 220 : 250;
    function side(open) {
      return function (cx, top, w0, kids) {
        kids.push(K.cell(cx, top + 20, w, 30, 'stone', 'system line + message', { r: 5 }), K.cell(cx, top + 58, w, 30, 'stone', 'assistant', { r: 5, code: true }));
        kids.push(K.cell(cx, top + 96, w, 30, open ? 'accent' : 'mint', open ? '<think>' : '<think></think>', { r: 5, code: true, strong: open }));
        kids.push(K.cell(cx, top + 134, w, 30, open ? 'gone' : 'lilac', open ? 'reasoning, not a label' : 'label', { r: 5 }));
        kids.push(O.tag(cx, top + 176, open ? 'a shape it never saw' : 'the same as training', { tone: open ? 'bad' : 'good' }));
      };
    }
    return K.panels(phone, [{ cap: 'TRAINING ROW, THINKING OFF', h: 192, draw: side(false) }, { cap: 'THINKING ON', h: 192, draw: side(true) }],
      'Two prompt ends. Each training row and the eval prompt with enable_thinking=False end with an empty, closed think block, and then the label comes. With thinking on, the prompt ends with an open think tag, a shape that the model never trained on, and it can write reasoning instead of a label.');
  }

  /* curve · chart. Claim: training loss falls to zero, and validation loss is lowest at step 25. Reason: a trend of two losses over the steps (question 1).
     The accent is the validation point at step 25, the lowest. Steps 1 and 10 are far above the scale, so a note gives them. */
  function curve(phone) {
    var s = K.size(phone), BW = phone ? 240 : 480, x0 = s.C - BW / 2 + (phone ? 14 : 10), T = 70, H = 180, kids = [K.caps(s.C, 18, phone ? 'ONE RUN, 100 STEPS' : 'ONE RUN, 100 STEPS AT A BATCH OF 4')];
    function X(n) { return x0 + n / 100 * BW; } function Y(v) { return T + (1 - v / 0.4) * H; }
    var train = [[20, 0.330], [30, 0.092], [40, 0.018], [50, 0.003], [60, 0], [70, 0], [80, 0], [90, 0], [100, 0]], val = [[25, 0.101], [50, 0.243], [75, 0.164], [100, 0.158]];
    kids.push(K.mid(s.C, 44, phone ? 'above the chart: 5.96 and 1.82' : 'Above the chart: validation 5.96 at step 1, train 1.82 at step 10'));
    [0.2, 0.4].forEach(function (v) { kids.push(O.el('path', { d: 'M' + (x0 - 14) + ' ' + Y(v) + 'H' + (x0 + BW + 14), stroke: 'var(--d-quiet)', 'stroke-width': 1, 'stroke-dasharray': '3 5' })); });
    kids.push(O.el('path', { d: 'M' + (x0 - 14) + ' ' + Y(0) + 'H' + (x0 + BW + 14), stroke: 'var(--d-quiet)', 'stroke-width': O.SW }));
    [[train, 'mint'], [val, 'lilac']].forEach(function (l) {
      kids.push(O.el('path', { d: 'M' + l[0].map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L'), fill: 'none', stroke: 'var(--d-ink)', 'stroke-width': O.SW }));
      l[0].forEach(function (p) { var hot = l[1] === 'lilac' && p[0] === 25; kids.push(O.el('circle', { cx: X(p[0]), cy: Y(p[1]), r: hot ? 6 : 5, fill: hot ? 'var(--accent)' : O.mat(l[1], 1), stroke: O.INK, 'stroke-width': O.SW })); });
    });
    kids.push(O.note(X(25) - 12, Y(0.101) - 10, phone ? 'lowest 0.101' : 'lowest: 0.101 at step 25', { anchor: 'end', strong: true }));
    kids.push(K.mid(X(50), Y(0.243) - 14, '0.243'), O.note(X(100), Y(0.158) + 26, phone ? 'validation' : 'validation loss', { anchor: 'end' }));
    kids.push(O.note(X(20) - 12, Y(0.330) + 4.5, '0.330', { anchor: 'end' }), K.mid(X(80), Y(0) - 14, phone ? 'train 0.000' : 'train loss: 0.000'));
    [[0, '0'], [0.2, '0.2'], [0.4, '0.4']].forEach(function (t) { kids.push(O.note(x0 - 20, Y(t[0]) + 4.5, t[1], { anchor: 'end' })); });
    [25, 50, 75, 100].forEach(function (n) { kids.push(K.mid(X(n), Y(0) + 22, String(n))); });
    kids.push(K.mid(X(50), Y(0) + 44, 'training step'));
    return { svg: O.svg(s.W, Y(0) + 56, 'Two loss lines over 100 training steps of one run. The train loss falls from 1.82 at step 10 and 0.33 at step 20 to 0.000 from step 60 on. The validation loss falls from 5.96 at step 1 to its lowest, 0.101, at step 25, then rises to 0.243 at step 50 and ends at 0.158.', kids), legend: null };
  }

  window.LESSON_FIGS = { ends: ends, curve: curve };
})();

/* w01d9 · Open models and fine-tuning in one picture: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The sizes come from labs/w01/model_memory.py: weights = billions x bytes per weight; cache = 2 x 32 x 8 x 128 x 2 bytes per token. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* memory · chart. Claim: a long context can need more memory than the weights, and the GPU gets about 25 GiB. Reason: five sizes on
     one scale against one limit (question 1). The accent is the cache at 131,072 tokens. */
  function memory(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, G = BW / 36, kids = [K.caps(s.C, 18, 'WEIGHTS + KV CACHE, IN GB')], xg = x0 + 26.8 * G;
    function kv(t) { return t * 2 * 32 * 8 * 128 * 2 / 1e9; }
    var rws = [['8B in bf16', 16, 0], ['70B at 4-bit', 35, 0], ['8B at 4-bit, 4k context', 4, kv(4096)], ['8B at 4-bit, 32k context', 4, kv(32768)], ['8B at 4-bit, 131k context', 4, kv(131072)]];
    rws.forEach(function (r, i) {
      var y = 50 + i * 56, on = i === 4, tot = r[1] + r[2];
      kids.push(O.note(x0, y, r[0], { strong: on }), O.note(x0 + BW, y, r[2] ? r[1] + ' + ' + r[2].toFixed(1) + ' = ' + tot.toFixed(1) : tot.toFixed(1), { anchor: 'end', strong: on }));
      kids.push(K.rect(x0, y + 9, r[1] * G, 18, 'lilac'));
      if (r[2]) kids.push(K.rect(x0 + r[1] * G, y + 9, Math.max(3, r[2] * G), 18, on ? 'accent' : 'butter'));
      kids.push(O.el('path', { d: 'M' + xg + ' ' + (y + 5) + 'v26', stroke: on ? 'var(--on-accent)' : 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '3 3' }));
    });
    var yb = 50 + 5 * 56 - 6;
    kids.push(K.mid(xg, yb, 'limit: 25 GiB, or 26.8 GB'));
    return { svg: O.svg(s.W, yb + 14, 'Memory against a limit of 25 GiB, or 26.8 GB, on the 32 GB test Mac. An 8B model in bf16 needs 16 GB, so it fits. A 70B model at 4-bit needs 35 GB, so it does not. An 8B model at 4-bit needs 4 GB of weights, plus a KV cache of 0.5 GB at 4k tokens, 4.3 GB at 32k and 17.2 GB at 131k. At 131k, the total is 21.2 GB, and the cache is four times the weights.', kids), legend: null };
  }

  window.LESSON_FIGS = { memory: memory };
})();

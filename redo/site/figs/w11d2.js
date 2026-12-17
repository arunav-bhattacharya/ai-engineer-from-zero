/* w11d2 · Running models locally: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The numbers come from labs/w11/mem_math.py: an 8B shape, q4_K_M weights of 4.9 GB, and 131 KB of cache for each token. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* cache · chart. Claim: the cache grows with the context and passes the weights. Reason: sizes on one scale. The accent is the cache at 131,072 tokens. */
  function cache(phone) {
    var s = K.size(phone), BW = phone ? 300 : 440, x0 = s.C - BW / 2, G = BW / 28, kids = [K.caps(s.C, 18, 'WEIGHTS AND KV CACHE')], xg = x0 + 26.8 * G;
    [['4,096 tokens', '5.4 GB', 0.54], ['32,768 tokens', '9.2 GB', 4.29], ['131,072 tokens', '22.1 GB', 17.18]].forEach(function (r, i) {
      var y = 50 + i * 58, on = i === 2;
      kids.push(O.note(x0, y, r[0], { strong: on }), O.note(x0 + BW, y, r[1], { anchor: 'end', strong: on }));
      kids.push(K.rect(x0, y + 9, 4.89 * G, 20, 'lilac'), K.rect(x0 + 4.89 * G, y + 9, r[2] * G, 20, on ? 'accent' : 'butter'));
      kids.push(O.el('path', { d: 'M' + xg + ' ' + (y + 9) + 'v26', stroke: on ? 'var(--on-accent)' : 'var(--d-ink)', 'stroke-width': O.SW, 'stroke-dasharray': '3 3' }));
    });
    kids.push(O.note(x0, 214, 'weights: 4.9 GB'), O.note(x0 + BW, 214, 'limit: 25 GiB', { anchor: 'end' }), K.mid(x0 + 14.5 * G, 214, 'cache', { strong: true }));
    return { svg: O.svg(s.W, 228, 'Three stacked bars for an 8B model with 4-bit weights of 4.9 GB. At 4,096 tokens, the cache adds 0.5 GB, and the total is 5.4 GB. At 32,768 tokens, it adds 4.3 GB, and the total is 9.2 GB. At 131,072 tokens, it adds 17.2 GB, and the total is 22.1 GB. The limit on the 32 GB test Mac is 25 GiB, or 26.8 GB.', kids), legend: null };
  }

  /* quant · chart. Claim: the smaller file is also the faster one. Reason: two numbers for each of three formats (question 1). The
     numbers are the llama.cpp table of part 2 for an 8B Llama model. Size bars go left from the centre, speed bars go right. The
     accent is Q4_K_M, the smallest and fastest. */
  function quant(phone) {
    var s = K.size(phone), C = s.C, cw = phone ? 84 : 100, L = phone ? 70 : 180, dy = 46, y0 = 52, kids = [];
    var rws = [['Q4_K_M', 4.58, 72], ['Q8_0', 7.95, 51], ['F16', 14.96, 29]];
    kids.push(O.note(C - cw / 2 - 6, 20, phone ? 'GiB' : 'FILE SIZE (GiB)', { anchor: 'end', caps: true }), O.note(C + cw / 2 + 6, 20, phone ? 'TOKENS/S' : 'TOKENS PER SECOND', { caps: true }));
    rws.forEach(function (r, i) {
      var y = y0 + i * dy, on = i === 0, a = r[1] / 14.96 * L, b = r[2] / 72 * L;
      kids.push(K.cell(C, y, cw, 30, on ? 'accent' : 'stone', r[0], { r: 5, strong: on }));
      kids.push(K.rect(C - cw / 2 - 6 - a, y - 8, a, 16, 'lilac'), K.rect(C + cw / 2 + 6, y - 8, b, 16, 'mint'));
      kids.push(O.note(C - cw / 2 - 12 - a, y + 4.5, String(r[1]), { anchor: 'end', strong: on }), O.note(C + cw / 2 + 12 + b, y + 4.5, String(r[2]), { strong: on }));
    });
    [-1, 1].forEach(function (k) { kids.push(O.el('rect', { x: C + k * (cw / 2 + L + 54) - 1, y: y0, width: 2, height: 2, fill: 'none' })); });   // the same room on both sides
    return { svg: O.svg(s.W, y0 + 2 * dy + 26, 'Three formats of an 8B Llama model. Q4_K_M is 4.58 GiB and writes about 72 tokens per second. Q8_0 is 7.95 GiB and writes about 51. F16 is 14.96 GiB and writes about 29. The smaller the file, the faster each token.', kids), legend: null };
  }

  window.LESSON_FIGS = { cache: cache, quant: quant };
})();

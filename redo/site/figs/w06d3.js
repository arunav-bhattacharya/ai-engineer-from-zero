/* w06d3 · Query rewriting: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The paths come from search() in rag/ (part 4). The plan of part 5 is in the picture of the lesson video. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* hyde · flow. Claim: the fake answer goes only to vector search, and BM25 gets the real question. Reason: one question moves through
     stages on two paths (question 5). The accent is the fake answer. */
  function hyde(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 50;
    if (!phone) {
      var bw = 140, xs = [C - 255, C - 85, C + 85, C + 255], yt = 48, yb = 140, ym = (yt + yb) / 2;
      kids.push(K.cell(xs[0], ym, bw, bh, 'peach', 'the question', { s: '"Fees?"', r: 7 }), K.cell(xs[1], yt, bw, bh, 'accent', 'fake answer', { s: 'the LLM writes it', r: 7 }));
      kids.push(K.cell(xs[2], yt, bw, bh, 'stone', 'vector search', { s: 'fake answer', r: 7 }), K.cell(xs[2], yb, bw, bh, 'stone', 'BM25', { s: 'real question', r: 7 }), K.cell(xs[3], ym, bw, bh, 'mint', 'fused list', { s: 'real chunks', r: 7 }));
      kids.push(O.link([[xs[0] + 20, ym - bh / 2 - 5], [xs[0] + 20, yt], [xs[1] - bw / 2 - 8, yt]], 'call', false), O.link([[xs[0] + 20, ym + bh / 2 + 5], [xs[0] + 20, yb], [xs[2] - bw / 2 - 8, yb]], 'call', false));
      kids.push(O.link([[xs[1] + bw / 2 + 5, yt], [xs[2] - bw / 2 - 8, yt]], 'call', false));
      kids.push(O.link([[xs[2] + bw / 2 + 5, yt], [xs[3] - 20, yt], [xs[3] - 20, ym - bh / 2 - 8]], 'call', false), O.link([[xs[2] + bw / 2 + 5, yb], [xs[3] - 20, yb], [xs[3] - 20, ym + bh / 2 + 8]], 'call', false));
      kids.push(K.mid(C, yb + bh / 2 + 24, 'the fake answer never reaches BM25, the user or the final prompt'));
      return { svg: O.svg(s.W, yb + bh / 2 + 36, 'HyDE in search. The question goes two ways. On one path, the LLM writes a fake answer, and vector search uses the fake answer. On the other path, BM25 uses the real question. The two lists are fused into a list of real chunks. The fake answer never reaches BM25, the user or the final prompt.', kids), legend: null };
    }
    var w = 140, xl = C - 80, xr = C + 80, y0 = 38, gy = 76;
    kids.push(K.cell(C, y0, 200, bh, 'peach', 'the question', { s: '"Fees?"', r: 7 }));
    kids.push(K.cell(xl, y0 + gy, w, bh, 'accent', 'fake answer', { s: 'the LLM writes', r: 7 }), K.cell(xl, y0 + 2 * gy, w, bh, 'stone', 'vector search', { s: 'fake answer', r: 7 }), K.cell(xr, y0 + 2 * gy, w, bh, 'stone', 'BM25', { s: 'real question', r: 7 }));
    kids.push(K.cell(C, y0 + 3 * gy, 200, bh, 'mint', 'fused list', { s: 'real chunks', r: 7 }));
    kids.push(O.link([[xl, y0 + bh / 2 + 5], [xl, y0 + gy - bh / 2 - 8]], 'call', false), O.link([[xr, y0 + bh / 2 + 5], [xr, y0 + 2 * gy - bh / 2 - 8]], 'call', false));
    kids.push(O.link([[xl, y0 + gy + bh / 2 + 5], [xl, y0 + 2 * gy - bh / 2 - 8]], 'call', false), O.link([[xl, y0 + 2 * gy + bh / 2 + 5], [xl, y0 + 3 * gy - bh / 2 - 8]], 'call', false), O.link([[xr, y0 + 2 * gy + bh / 2 + 5], [xr, y0 + 3 * gy - bh / 2 - 8]], 'call', false));
    return { svg: O.svg(s.W, y0 + 3 * gy + bh / 2 + 12, 'HyDE in search. The LLM writes a fake answer, and only vector search uses it. BM25 uses the real question. The two lists are fused into a list of real chunks.', kids), legend: null };
  }

  window.LESSON_FIGS = { hyde: hyde };
})();

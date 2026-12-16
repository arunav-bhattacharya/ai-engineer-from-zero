/* w06d3 · Query rewriting: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The paths come from search() in rag/ (part 4); the plan comes from w06/self_query.py (part 6). */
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

  /* plan · anatomy. Claim: each part of the request becomes one field of the plan. Reason: one piece of text and its parts (question 2).
     The accent is the date range, the field that needs the date of today. */
  function plan(phone) {
    var s = K.size(phone), C = s.C, kids = [], parts = [['bills', 'lilac', 'query: "bills"'], ['from last March', 'accent', 'date_from, date_to'], ['over $200', 'peach', 'min_amount: 200']];
    if (phone) {
      var F = [['query', '"bills"'], ['date_from', 'date_to'], ['min_amount', '200']];
      kids.push(K.caps(C - 85, 16, 'REQUEST'), K.caps(C + 82, 16, 'PLAN'));
      parts.forEach(function (p, i) {
        var y = 52 + i * 62;
        kids.push(K.cell(C - 85, y, 142, 32, p[1], p[0], { r: 5, strong: p[1] === 'accent' }), O.link([[C - 10, y], [C + 6, y]], 'call', true), K.cell(C + 82, y, 136, 46, 'stone', F[i][0], { s: F[i][1], r: 5 }));
      });
      kids.push(K.mid(C, 52 + 2 * 62 + 46, 'code checks each value'));
      return { svg: O.svg(s.W, 52 + 2 * 62 + 58, 'The request bills from last March over $200 in three parts. Bills becomes the query. From last March becomes date_from and date_to. Over $200 becomes min_amount 200. Code checks each value.', kids), legend: null };
    }
    var cw = 190, g = 24, y1 = 40, y2 = 132, xs = parts.map(function (p, i) { return C + (i - 1) * (cw + g); });
    kids.push(K.caps(C, 16, 'THE REQUEST'), K.caps(C, y2 + 38, 'THE PLAN'));
    parts.forEach(function (p, i) {
      kids.push(K.cell(xs[i], y1, cw, 32, p[1], p[0], { r: 5, strong: p[1] === 'accent' }));
      kids.push(O.link([[xs[i], y1 + 21], [xs[i], y2 - 26]], 'call', true));
      kids.push(K.cell(xs[i], y2, cw, 34, 'stone', p[2], { r: 5 }));
    });
    kids.push(K.mid(C, y2 + 62, 'code checks each value, then filters before the ranking'));
    return { svg: O.svg(s.W, y2 + 74, 'The request bills from last March over $200 in three parts. Bills becomes the query. From last March becomes date_from and date_to, which needs the date of today. Over $200 becomes min_amount 200. Code checks each value and filters before the ranking.', kids), legend: null };
  }

  window.LESSON_FIGS = { hyde: hyde, plan: plan };
})();

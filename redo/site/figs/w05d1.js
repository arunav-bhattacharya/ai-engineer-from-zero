/* w05d1 · Why RAG: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The four questions come from part 6; the two halves come from part 4. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* order · flow. Claim: four questions, in this order, choose the method. Reason: one choice moves through ordered steps (question 5).
     The accent is the first question, the size, because it comes first. */
  function order(phone) {
    return K.flow(phone, [
      { t: 'how much text?', s: 'under 200k?', m: 'accent', under: 'long context + cache' },
      { t: 'how often new?', s: 'weekly changes', m: 'stone', under: 'RAG: a re-index' },
      { t: 'sources, rules?', s: 'citing, access', m: 'stone', under: 'RAG: you pick text' },
      { t: 'style, format?', s: 'not facts', m: 'stone', under: 'prompt, then tune' }
    ], [], 'Four questions in order. First, how much text is there? Under about 200,000 tokens, try long context with caching. Second, how often does it change? Weekly changes favor RAG, because a change is a re-index. Third, do users need sources, or do access rules apply? Then RAG, because it controls what enters each prompt. Fourth, is the problem style or format? Try a better prompt first, then fine-tuning.');
  }

  /* halves · flow. Claim: ingest runs when the docs change, query runs on each question, and both use one embedding model. Reason: two
     things move through stages (question 5). The accent is the store, where the two halves meet. */
  function halves(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 50;
    var top = [['load', 'the docs', 'lilac'], ['split', 'into chunks', 'stone'], ['embed', 'one model', 'stone']];
    var low = [['embed question', 'the same model', 'stone'], ['find closest', 'chunks', 'stone'], ['prompt + model', 'the answer', 'mint']];
    if (!phone) {
      var bw = 144, g = 28, col = function (i) { return C + (i - 1.5) * (bw + g); }, y1 = 66, y2 = y1 + 92, y3 = y1 + 184;
      kids.push(O.note(col(0) - bw / 2, 26, 'INGEST: WHEN DOCS CHANGE', { caps: true }), O.note(col(3) + bw / 2, y3 + bh / 2 + 26, 'QUERY: ON EVERY QUESTION', { caps: true, anchor: 'end' }));
      top.forEach(function (b, i) { kids.push(K.cell(col(i), y1, bw, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[col(i) - bw / 2 - g + 5, y1], [col(i) - bw / 2 - 8, y1]], 'call', false)); });
      kids.push(K.cell(col(2), y2, bw, bh, 'accent', 'store', { s: 'vectors + text', r: 7 }), O.link([[col(2), y1 + bh / 2 + 5], [col(2), y2 - bh / 2 - 8]], 'call', false));
      low.forEach(function (b, i) { var x = col(i + 1); kids.push(K.cell(x, y3, bw, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[x - bw / 2 - g + 5, y3], [x - bw / 2 - 8, y3]], 'call', false)); });
      kids.push(O.link([[col(2), y2 + bh / 2 + 5], [col(2), y3 - bh / 2 - 8]], 'call', false));
      return { svg: O.svg(s.W, y3 + bh / 2 + 40, 'The two halves of RAG. Ingest runs when the docs change: load the docs, split them into chunks, embed each chunk, and store the vectors with their text. Query runs on every question: embed the question with the same model, find the closest chunks in the store, then build the prompt and call the model.', kids), legend: null };
    }
    var w = 144, xl = C - 86, xr = C + 86, gy = 72, ys = 50 + 3 * gy;
    kids.push(K.caps(xl, 18, 'INGEST'), K.caps(xr, 50 + 2 * gy - bh / 2 - 14, 'QUERY'));
    top.concat([['store', 'vectors + text', 'accent']]).forEach(function (b, i) { var y = 50 + i * gy; kids.push(K.cell(xl, y, w, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[xl, y - gy + bh / 2 + 5], [xl, y - bh / 2 - 8]], 'call', false)); });
    low.forEach(function (b, i) { var y = 50 + (i + 2) * gy; kids.push(K.cell(xr, y, w, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[xr, y - gy + bh / 2 + 5], [xr, y - bh / 2 - 8]], 'call', false)); });
    kids.push(O.link([[xl + w / 2 + 4, ys], [xr - w / 2 - 6, ys]], 'call', false));
    return { svg: O.svg(s.W, 50 + 4 * gy + bh / 2 + 12, 'The two halves of RAG. Ingest: load, split, embed, store. Query: embed the question with the same model, find the closest chunks in the store, then prompt the model.', kids), legend: null };
  }

  window.LESSON_FIGS = { order: order, halves: halves };
})();

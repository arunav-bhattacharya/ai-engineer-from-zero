/* w01d4 · RAG in one picture: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The steps come from parts 2 and 3 of the lesson. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* lanes · flow. Claim: indexing runs before anyone asks, search runs on each question, and the two meet in the store. Reason: two
     things move through stages (question 5); the steps have no place. The accent is the store, where the two lanes meet. */
  function lanes(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 50;
    var top = [['load and split', 'into chunks', 'lilac'], ['embed chunks', 'one model', 'stone']];
    var low = [['embed question', 'the same model', 'stone'], ['find top-k', 'closest chunks', 'stone'], ['prompt + model', 'the answer', 'mint']];
    if (!phone) {
      var bw = 144, g = 28, col = function (i) { return C + (i - 1.5) * (bw + g); }, y1 = 66, y2 = 66 + 92, y3 = 66 + 184;
      kids.push(O.note(col(0) - bw / 2, 26, 'BEFORE ANYONE ASKS', { caps: true }), O.note(col(3) + bw / 2, y3 + bh / 2 + 26, 'ON EVERY QUESTION', { caps: true, anchor: 'end' }));
      top.forEach(function (b, i) { kids.push(K.cell(col(i), y1, bw, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[col(i) - bw / 2 - g + 5, y1], [col(i) - bw / 2 - 8, y1]], 'call', false)); });
      kids.push(K.cell(col(2), y2, bw, bh, 'accent', 'vector store', { s: 'chunks + vectors', r: 7 }));
      kids.push(O.link([[col(1) + bw / 2 + 5, y1], [col(2), y1], [col(2), y2 - bh / 2 - 8]], 'call', false));
      low.forEach(function (b, i) { var x = col(i + 1); kids.push(K.cell(x, y3, bw, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[x - bw / 2 - g + 5, y3], [x - bw / 2 - 8, y3]], 'call', false)); });
      kids.push(O.link([[col(2), y2 + bh / 2 + 5], [col(2), y3 - bh / 2 - 8]], 'call', false), O.note(col(2) + 10, (y2 + y3) / 2 + 4.5, 'reads'));
      return { svg: O.svg(s.W, y3 + bh / 2 + 40, 'Two lanes of RAG. Before anyone asks, your code loads and splits the docs and embeds the chunks, and it puts chunks and vectors in a vector store. On every question, your code embeds the question with the same model, finds the closest chunks in the store, and sends them with the question to the model.', kids), legend: null };
    }
    var w = 140, xl = C - 84, xr = C + 84, gy = 72, yb = 50 + 2 * gy;
    kids.push(K.caps(xl, 18, 'BEFORE'), K.caps(xr, 50 + gy - bh / 2 - 14, 'ON EACH QUESTION'));
    top.concat([['vector store', 'chunks + vectors', 'accent']]).forEach(function (b, i) { var y = 50 + i * gy; kids.push(K.cell(xl, y, w, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[xl, y - gy + bh / 2 + 5], [xl, y - bh / 2 - 8]], 'call', false)); });
    low.forEach(function (b, i) { var y = 50 + (i + 1) * gy; kids.push(K.cell(xr, y, w, bh, b[2], b[0], { s: b[1], r: 7 })); if (i) kids.push(O.link([[xr, y - gy + bh / 2 + 5], [xr, y - bh / 2 - 8]], 'call', false)); });
    kids.push(O.link([[xl + w / 2 + 4, yb], [xr - w / 2 - 6, yb]], 'call', false));
    yb = 50 + 3 * gy;
    return { svg: O.svg(s.W, yb + bh / 2 + 12, 'Two lanes of RAG. Before anyone asks, your code loads and splits the docs, embeds the chunks, and puts them in a vector store. On each question, your code embeds the question with the same model, finds the top chunks in the store, and sends them with the question to the model.', kids), legend: null };
  }

  window.LESSON_FIGS = { lanes: lanes };
})();

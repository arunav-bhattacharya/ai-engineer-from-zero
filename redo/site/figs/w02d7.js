/* w02d7 · Review: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The five steps are the list of part 1, one lesson of the section for each step. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: each step from prompt to reply is one lesson, and the last step goes back to the layers. Reason: one request moves
     through stages, with a loop (question 5). The accent is the sampling step, where the loop starts. */
  function path(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 50;
    var b = [['tokenize', 'text to IDs', 'lilac'], ['fit the window', 'leave room', 'stone'], ['attention', 'many layers', 'mint'], ['score', 'next tokens', 'stone'], ['sample', 'pick one', 'accent']];
    if (!phone) {
      var bw = 118, g = 20, x = function (i) { return C + (i - 2) * (bw + g); }, y = 52;
      b.forEach(function (c, i) { kids.push(K.cell(x(i), y, bw, bh, c[2], c[0], { s: c[1], r: 7 })); if (i) kids.push(O.link([[x(i) - bw / 2 - g + 4, y], [x(i) - bw / 2 - 7, y]], 'call', false)); });
      var yl = y + bh / 2 + 30;
      kids.push(O.link([[x(4), y + bh / 2 + 5], [x(4), yl], [x(2), yl], [x(2), y + bh / 2 + 8]], 'call', false), K.mid(x(3), yl + 20, 'the new token goes around again'));
      kids.push(K.mid(x(0) - bw / 2 + 24, y - bh / 2 - 12, 'prompt'), K.mid(x(4) + bw / 2 - 24, y - bh / 2 - 12, 'reply'));
      return { svg: O.svg(s.W, yl + 32, 'The path of one request. Tokenize the text to IDs, fit all tokens in the window with room for the reply, run attention in a stack of layers, score every next token, and sample one. The sampled token is appended, and it goes around again through the layers.', kids), legend: null };
    }
    var w = 210, gy = 74, xs = C - 14, xr = xs + w / 2 + 28;
    b.forEach(function (c, i) { var y = 16 + bh / 2 + i * gy; kids.push(K.cell(xs, y, w, bh, c[2], c[0], { s: c[1], r: 7 })); if (i) kids.push(O.link([[xs, y - gy + bh / 2 + 5], [xs, y - bh / 2 - 8]], 'call', false)); });
    var y2 = 16 + bh / 2 + 2 * gy, y4 = 16 + bh / 2 + 4 * gy;
    kids.push(O.link([[xs + w / 2 + 5, y4], [xr, y4], [xr, y2], [xs + w / 2 + 8, y2]], 'call', false), K.mid(C, y4 + bh / 2 + 22, 'the new token goes around again'));
    return { svg: O.svg(s.W, y4 + bh / 2 + 34, 'The path of one request. Tokenize, fit the window, attention in a stack of layers, score every next token, sample one. The new token goes around again through the layers.', kids), legend: null };
  }

  window.LESSON_FIGS = { path: path };
})();

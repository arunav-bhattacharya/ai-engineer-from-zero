/* w02d9 · One decoder block, with shapes: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The shapes come from labs/w02/decoder_block.py. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: a block takes (3, 8) and returns (3, 8), so blocks can stack. Reason: one thing goes through stages and changes its shape. The accent is the block. */
  function path(phone) {
    var s = K.size(phone), C = s.C, kids = [], bw = phone ? 190 : 96, bh = 52, g = phone ? 38 : 56;
    var shapes = ['(3,)', '(3, 8)', '(3, 8)', '(3, 10)', '(10,)'];
    var boxes = [['embedding', 'lookup', 'lilac'], ['block', 'same shape', 'accent'], ['output head', '10 scores', 'stone'], ['softmax', 'last row', 'stone']];
    var x0 = C - (4 * bw + 5 * g) / 2, y = 78;
    shapes.forEach(function (t, i) {
      var on = i === 1 || i === 2;
      if (phone) { var a = 12 + i * (bh + g); kids.push(O.link([[C, a + 4], [C, a + g - 7]], 'call', false), O.note(C + 14, a + g / 2 + 4, t, { strong: on })); }
      else { var x = x0 + i * (bw + g); kids.push(O.link([[x + 5, y], [x + g - 7, y]], 'call', false), K.mid(x + g / 2, y - 12, t, { strong: on })); }
    });
    boxes.forEach(function (b, i) {
      var cx = phone ? C : x0 + g + i * (bw + g) + bw / 2, cy = phone ? 12 + g + i * (bh + g) + bh / 2 : y;
      if (i === 1 && !phone) [14, 7].forEach(function (d) { kids.push(K.rect(cx - bw / 2 + d, cy - bh / 2 - d, bw - 2 * d, bh, 'stone', 7)); });
      kids.push(K.cell(cx, cy, bw, bh, b[2], b[0], { s: b[1], r: 7 }));
      if (i === 1) kids.push(phone ? null : K.mid(cx, cy + bh / 2 + 20, 'many in a stack', { strong: true }));
    });
    return { svg: O.svg(s.W, phone ? 12 + 5 * g + 4 * bh + 8 : 138, 'The path of 3 tokens through a tiny model, with the shape on each link. The token ids have the shape (3,). The embedding lookup gives (3, 8). The block takes (3, 8) and returns (3, 8), so many blocks can stack. The output head gives (3, 10). The softmax on the last row gives (10,).', kids), legend: null };
  }

  window.LESSON_FIGS = { path: path };
})();

/* w02d9 · One decoder block, with shapes: the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The shapes come from labs/w02/decoder_block.py. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* path · flow. Claim: a block takes (3, 8) and returns (3, 8), so blocks can stack. Reason: one thing goes through stages and changes its shape. The accent is the block. */
  function path(phone) {
    var s = K.size(phone), C = s.C, kids = [], bw = phone ? 190 : 120, bh = 52, g = phone ? 38 : 40;   // wide: the shapes sit above the links, so the boxes have room for labels at 115%
    var shapes = ['(3,)', '(3, 8)', '(3, 8)', '(3, 10)', '(10,)'];
    var boxes = [['embedding', 'lookup', 'lilac'], ['block', 'same shape', 'accent'], ['output head', '10 scores', 'stone'], ['softmax', 'last row', 'stone']];
    var x0 = C - (4 * bw + 5 * g) / 2, y = 78;
    shapes.forEach(function (t, i) {
      var on = i === 1 || i === 2;
      if (phone) { var a = 12 + i * (bh + g); kids.push(O.link([[C, a + 4], [C, a + g - 7]], 'call', false), O.note(C + 14, a + g / 2 + 4, t, { strong: on })); }
      else { var x = x0 + i * (bw + g); kids.push(O.link([[x + 5, y], [x + g - 7, y]], 'call', false), K.mid(x + g / 2, y - bh / 2 - 12, t, { strong: on })); }
    });
    boxes.forEach(function (b, i) {
      var cx = phone ? C : x0 + g + i * (bw + g) + bw / 2, cy = phone ? 12 + g + i * (bh + g) + bh / 2 : y;
      if (i === 1 && !phone) [14, 7].forEach(function (d) { kids.push(K.rect(cx - bw / 2 + d, cy - bh / 2 - d, bw - 2 * d, bh, 'stone', 7)); });
      kids.push(K.cell(cx, cy, bw, bh, b[2], b[0], { s: b[1], r: 7 }));
      if (i === 1) kids.push(phone ? null : K.mid(cx, cy + bh / 2 + 20, 'many in a stack', { strong: true }));
    });
    return { svg: O.svg(s.W, phone ? 12 + 5 * g + 4 * bh + 8 : 138, 'The path of 3 tokens through a tiny model, with the shape on each link. The token ids have the shape (3,). The embedding lookup gives (3, 8). The block takes (3, 8) and returns (3, 8), so many blocks can stack. The output head gives (3, 10). The softmax on the last row gives (10,).', kids), legend: null };
  }

  /* split · compare. Claim: a direct reshape keeps the shape (2, 3, 4) and gives each head the wrong numbers. Reason: the same split in
     two versions (question 3); no numbers to compare. The accent is the half of token 1 that takes the place of token 2 in head 1. */
  function split(phone) {
    var M = ['peach', 'lilac', 'sky'];
    function side(cap, heads, note, tone) {
      return { cap: cap, h: 132, draw: function (cx, top, w, kids) {
        var cw = phone ? 58 : 54, g = 6, x0 = cx + 30;
        heads.forEach(function (row, h) {
          var y = top + 14 + h * 44;
          kids.push(O.note(x0 - 10 - 3 * cw / 2 - g, y + 4.5, 'head ' + (h + 1), { anchor: 'end', strong: true }));
          row.forEach(function (c, i) { kids.push(K.cell(x0 - cw - g + i * (cw + g), y, cw, 30, c[1] ? 'accent' : M[+c[0][0] - 1], c[0], { r: 5, strong: !!c[1] })); });
        });
        kids.push(O.tag(cx, top + 104, note, { tone: tone }));
      } };
    }
    return K.panels(phone, [
      side('RESHAPE, THEN SWAP', [[['1a'], ['2a'], ['3a']], [['1b'], ['2b'], ['3b']]], 'each head sees 3 tokens', 'good'),
      side('DIRECT RESHAPE', [[['1a'], ['1b', 1], ['2a']], [['2b'], ['3a'], ['3b']]], 'head 1 never sees token 3', 'bad')
    ], 'Three tokens of 8 numbers split into 2 heads of 4 numbers. 1a is the first half of token 1 and 1b is the second half. With a reshape to (3, 2, 4) and then a swap, head 1 gets 1a, 2a and 3a, and head 2 gets 1b, 2b and 3b. With a direct reshape to (2, 3, 4), head 1 gets 1a, 1b and 2a, and head 2 gets 2b, 3a and 3b. The shape is the same, but head 1 never sees token 3.');
  }

  /* residual · flow. Claim: each half adds its change to x, and x itself goes past the change. Reason: one vector goes through stages,
     with a by-pass (question 5). The accent is the add, where the two paths meet. */
  function residual(phone) {
    var s = K.size(phone), C = s.C, kids = [], bh = 50;
    var boxes = [['x', '(3, 8)', 'lilac'], ['RMSNorm', 'stable range', 'stone'], ['attention or FFN', 'the change', 'mint'], ['add', 'x + change', 'accent']];
    if (!phone) {
      var bw = 142, g = 30, x0 = C - (4 * bw + 3 * g) / 2, y = 96, top = 40;
      boxes.forEach(function (b, i) {
        var cx = x0 + bw / 2 + i * (bw + g);
        kids.push(K.cell(cx, y, bw, bh, b[2], b[0], { s: b[1], r: 7 }));
        if (i) kids.push(O.link([[cx - bw / 2 - g + 5, y], [cx - bw / 2 - 8, y]], 'call', false));
      });
      var xa = x0 + bw / 2, xb = x0 + bw / 2 + 3 * (bw + g);
      kids.push(O.link([[xa, y - bh / 2 - 5], [xa, top], [xb, top], [xb, y - bh / 2 - 8]], 'call', false), K.mid(C, top - 9, 'x goes past, unchanged'));
      kids.push(K.mid(C, y + bh / 2 + 22, 'the same line runs twice in a block: once for attention, once for the FFN'));
      return { svg: O.svg(s.W, y + bh / 2 + 34, 'One half of a decoder block. The vector x of shape (3, 8) goes to RMSNorm, then to attention or the feed-forward network, which makes a change. The add then gives x plus the change. A second line takes x past the norm and the change, unchanged, to the add. A block runs this line twice.', kids), legend: null };
    }
    var w = 200, gg = 34, yy = 14 + bh / 2, xs = C - 13, xr = xs + w / 2 + 26;
    boxes.forEach(function (b, i) {
      kids.push(K.cell(xs, yy + i * (bh + gg), w, bh, b[2], b[0], { s: b[1], r: 7 }));
      if (i) kids.push(O.link([[xs, yy + i * (bh + gg) - bh / 2 - gg + 5], [xs, yy + i * (bh + gg) - bh / 2 - 8]], 'call', false));
    });
    var yl = yy + 3 * (bh + gg);
    kids.push(O.link([[xs + w / 2 + 5, yy], [xr, yy], [xr, yl], [xs + w / 2 + 8, yl]], 'call', false));
    kids.push(K.mid(C, yl + bh / 2 + 22, 'right line: x goes past, unchanged'));
    return { svg: O.svg(s.W, yl + bh / 2 + 34, 'One half of a decoder block. The vector x of shape (3, 8) goes to RMSNorm, then to attention or the feed-forward network, which makes a change. The add then gives x plus the change. A second line takes x past the norm and the change, unchanged, to the add.', kids), legend: null };
  }

  /* turn · compare. Claim: the score depends only on the distance, so 5 and 3 score the same as 105 and 103. Reason: the same pair of
     tokens in two places (question 3); the three equal scores of the lab are one number, so no chart. The accent is the shared result.
     The angles are those of pair 0 of labs/w02/rope_check.py: the frequency is 1, so the angle is the position in radians. */
  function turn(phone) {
    var s = K.size(phone), C = s.C, R = phone ? 50 : 62, d = phone ? 82 : 150, cy = (phone ? 50 : 54) + R, kids = [];
    [[5, 3], [105, 103]].forEach(function (p, j) {
      var cx = C + (j ? d : -d);
      kids.push(K.caps(cx, 22, 'QUERY ' + p[0] + ', KEY ' + p[1]));
      kids.push(O.el('circle', { cx: cx, cy: cy, r: R, fill: 'none', stroke: 'var(--d-quiet)', 'stroke-width': O.SW, 'stroke-dasharray': '2 4' }));
      var a = p.map(function (n) { return n % (2 * Math.PI); }), pt = function (t, r) { return [cx + r * Math.cos(t), cy - r * Math.sin(t)]; };
      var w0 = pt(a[1], R * 0.5), w1 = pt(a[0], R * 0.5);
      kids.push(O.el('path', { d: 'M' + cx + ' ' + cy + 'L' + w0.join(' ') + 'A' + R * 0.5 + ' ' + R * 0.5 + ' 0 0 0 ' + w1.join(' ') + 'Z', fill: O.mat('butter', 1), stroke: O.INK, 'stroke-width': 1 }));
      ['q', 'k'].forEach(function (t, i) { kids.push(O.link([[cx, cy], pt(a[i], R - 3)], 'call', false), K.mid(pt(a[i], R + 17)[0], pt(a[i], R + 17)[1] + 4.5, t, { strong: true })); });
      kids.push(K.mid(cx, cy + R + 42, 'gap of 2 radians'));
    });
    kids.push(O.tag(C, cy + R + 76, 'same gap, score 2.8867', { tone: 'accent' }));
    return { svg: O.svg(s.W, cy + R + 94, 'Two dials for the fastest pair of RoPE, which turns 1 radian for each position. On the left, the query at 5 and the key at 3. On the right, the query at 105 and the key at 103. The arrows point in other directions, but the gap between them is 2 radians in both. So the score is 2.8867 in both.', kids), legend: null };
  }

  window.LESSON_FIGS = { path: path, split: split, residual: residual, turn: turn };
})();

/* w11d10 · KV cache blocks and FlashAttention by hand: the flat figures of the lesson page. The kind comes from the text
   (figs/kinds.js). The places come from the Pool and Request classes of labs/w11/block_table.py: requests A and B take
   one block in turns, so A gets the physical blocks 0, 2 and 4. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* table · anatomy. Claim: the block table maps blocks in order to places anywhere in memory. Reason: one cache and its parts. The accent is the way of token 37. */
  function table(phone) {
    var s = K.size(phone), C = s.C, p = phone ? 106 : 190, w = phone ? 96 : 160, q = phone ? 54 : 100, v = phone ? 46 : 88, kids = [K.caps(C, 18, 'REQUEST A SEES ITS BLOCKS IN ORDER')];
    [['block 0', '0 to 15', 0], ['block 1', '16 to 31', 2], ['block 2', '32 to 47', 4]].forEach(function (b, i) {
      var x = C + (i - 1) * p, xp = C + (b[2] - 2.5) * q, on = i === 2;
      kids.push(K.cell(x, 54, w, 46, on ? 'accent' : 'mint', b[0], { s: (phone ? '' : 'tokens ') + b[1], r: 6 }));
      kids.push(O.link([[x, 82], [x, 112]], 'call', !on), K.cell(x, 142, w, 44, 'lilac', i + ' → ' + b[2], { s: 'block table', r: 6 }));
      kids.push(O.link([[x + (xp - x) * 0.14, 170], [x + (xp - x) * 0.92, 214]], 'call', !on));
    });
    for (var j = 0; j < 6; j++) kids.push(K.cell(C + (j - 2.5) * q, 242, v, 42, j % 2 ? 'stone' : 'mint', String(j), { s: j % 2 ? 'B' : 'A', r: 6 }));
    kids.push(K.caps(C, 286, 'GPU MEMORY: THE PHYSICAL BLOCKS'));
    return { svg: O.svg(s.W, 298, 'Three rows. On top, request A sees its blocks in order: block 0 with tokens 0 to 15, block 1 with tokens 16 to 31, and block 2 with tokens 32 to 47. In the middle, the block table maps 0 to 0, 1 to 2, and 2 to 4. Below, the GPU memory has six physical blocks. Blocks 0, 2 and 4 belong to request A, and blocks 1, 3 and 5 belong to request B. Token 37 is in block 2 of request A, so it is in the physical block 4.', kids), legend: null };
  }

  window.LESSON_FIGS = { table: table };
})();

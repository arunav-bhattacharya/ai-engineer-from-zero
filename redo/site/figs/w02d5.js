/* w02d5 · Attention (intuition only): the flat figures of the lesson page. The kind comes from the text (figs/kinds.js). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* soft · compare. Claim: HashMap.get returns one value, and attention returns a mix of all values. Reason: one lookup in two
     versions (question 3); the difference is a path, not a number. The accent is the mix. */
  function soft(phone) {
    var keys = ['card', 'was', 'declined', 'it'];
    function side(cap, q, hard, out, sub) {
      return { cap: cap, h: 214, draw: function (cx, top, w, kids) {
        var cws = [70, 66, 82, 60], g = 6, yk = top + 104, x = cx - (282 + 3 * g) / 2, xs = cws.map(function (c) { x += c + g; return x - g - c / 2; });
        kids.push(K.cell(cx, top + 20, 190, 34, 'sky', q, { r: 5 }));
        xs.forEach(function (x, i) {
          var on = !hard || i === 0;
          kids.push(O.link([[cx + (x - cx) * 0.25, top + 42], [x, yk - 21]], on ? 'call' : 'ref', !on || !hard), K.cell(x, yk, cws[i], 28, on ? 'lilac' : 'gone', keys[i], { r: 5 }));
          kids.push(O.link([[x, yk + 19], [cx + (x - cx) * 0.25, top + 158]], on ? 'call' : 'ref', !on || !hard));
        });
        kids.push(K.cell(cx, top + 184, 190, 46, hard ? 'mint' : 'accent', out, { s: sub, r: 7 }));
      } };
    }
    return K.panels(phone, [side('HASHMAP.GET', 'get("card")', true, 'one value', 'share 1, others 0'), side('ATTENTION', 'query of "it"', false, 'a mix of values', 'shares add up to 1')],
      'One lookup in two versions. HashMap.get with the key card matches one key and returns one value: share 1 for card and 0 for the others. Attention with the query of it reads every key, card, was, declined and it, and returns a mix of all values, with shares that add up to 1.');
  }

  /* map · flow in three fields. Claim: a token asks, gets shares, and takes a mix. Reason: one token moves through stages (question 5);
     the same fields as step 25 of the film: Ask, Share, Give. The accent is the new numbers. */
  function map(phone) {
    var W = phone ? 340 : 700, C = W / 2, kids = [], lk = function (pts) { kids.push(O.link(pts, 'call', false)); };
    function field(x, y, w, h, cap) { kids.push(O.el('rect', { x: x, y: y, width: w, height: h, rx: 10, fill: 'var(--sheet)' }), phone ? O.note(x + 26, y + 22, cap, { caps: true }) : K.caps(x + w / 2, y + 22, cap)); }
    function box(x, y, w, m, t, s) { kids.push(K.cell(x, y, w, s ? 50 : 32, m, t, { s: s, r: 7 })); }
    var aria = 'The way of one token through one round, in three fields. Ask: from its own numbers, the token makes a query, a key and a value. Share: the query times each key gives the scores, and softmax turns them into shares. ' +
      'Give: the shares times the values give the mix, and the mix plus its own numbers gives the new numbers. Many heads do this side by side, and many layers do it one after the other.';
    if (!phone) {
      [['ASK', 14], ['SHARE', 243], ['GIVE', 472]].forEach(function (f) { field(f[1], 14, 214, 300, f[0]); });
      lk([[66, 140], [66, 52], [579, 52], [579, 82]]); kids.push(K.mid(C, 72, 'its own numbers stay'));
      box(66, 170, 88, 'sky', 'Its own', 'numbers');
      [['Query', 114], ['Key', 170], ['Value', 284]].forEach(function (q) { box(182, q[1], 72, 'lilac', q[0]); });
      lk([[114, 160], [138, 122]]); lk([[114, 170], [138, 170]]); lk([[114, 182], [138, 268]]);
      box(C, 142, 170, 'mint', 'Scores', 'query × each key'); lk([[222, 114], [257, 130]]); lk([[222, 170], [257, 154]]);
      lk([[C, 171], [C, 198]]); kids.push(O.note(C + 12, 189, 'softmax'));
      box(C, 230, 170, 'mint', 'Shares', 'together 100%');
      box(579, 230, 170, 'peach', 'Mix', 'shares × values'); lk([[440, 230], [486, 230]]);
      lk([[222, 284], [579, 284], [579, 263]]);
      box(579, 114, 170, 'accent', 'New numbers', 'own numbers + mix'); lk([[579, 201], [579, 147]]);
      box(178, 340, 328, 'stone', 'Many heads do this side by side'); box(522, 340, 328, 'stone', 'Many layers, one after the other');
      return { svg: O.svg(W, 370, aria, kids), legend: null };
    }
    field(10, 10, 320, 154, 'ASK'); field(10, 176, 320, 176, 'SHARE'); field(10, 364, 320, 168, 'GIVE');
    lk([[90, 62], [26, 62], [26, 500], [80, 500]]);
    box(C, 62, 150, 'sky', 'Its own numbers');
    [['Query', 84], ['Key', C], ['Value', 256]].forEach(function (q) { box(q[1], 130, 70, 'lilac', q[0]); lk([[C + (q[1] - C) * 0.5, 83], [C + (q[1] - C) * 0.9, 106]]); });
    lk([[90, 151], [128, 201]]); lk([[C, 151], [C, 201]]);
    box(C, 234, 200, 'mint', 'Scores', 'query × each key'); lk([[C, 263], [C, 287]]); kids.push(O.note(C + 12, 279, 'softmax'));
    box(C, 320, 200, 'mint', 'Shares', 'together 100%'); lk([[C, 349], [C, 385]]);
    lk([[296, 130], [314, 130], [314, 418], [278, 418]]);
    box(C, 418, 200, 'peach', 'Mix', 'shares × values'); lk([[C, 447], [C, 467]]);
    box(C, 500, 164, 'accent', 'New numbers', 'own numbers + mix');
    box(C, 560, 320, 'stone', 'Many heads do this side by side'); box(C, 598, 320, 'stone', 'Many layers, one after the other');
    return { svg: O.svg(W, 624, aria, kids), legend: null };
  }

  window.LESSON_FIGS = { soft: soft, map: map };
})();

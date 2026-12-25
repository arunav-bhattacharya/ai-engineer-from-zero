/* w02d5 · Attention (intuition only): the flat figures of the lesson page. The kind comes from the text (figs/kinds.js).
   The weights come from labs/w02/toy_attention.py: card 47.6%, it 20.0%, declined 15.0%, because 8.8%, was 8.6%. */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* soft · compare. Claim: HashMap.get returns one value, and attention returns a blend of all values. Reason: one lookup in two
     versions (question 3); the difference is a path, not a number. The accent is the blend. */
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
        kids.push(K.cell(cx, top + 182, 190, 40, hard ? 'mint' : 'accent', out, { s: sub, r: 7 }));
      } };
    }
    return K.panels(phone, [side('HASHMAP.GET', 'get("card")', true, 'one value', 'weight 1, others 0'), side('ATTENTION', 'query of "it"', false, 'a blend of values', 'weights add up to 1')],
      'One lookup in two versions. HashMap.get with the key card matches one key and returns one value: weight 1 for card and 0 for the others. Attention with the query of it reads every key, card, was, declined and it, and returns a blend of all values, with weights that add up to 1.');
  }

  /* weights · chart. Claim: "it" puts most of its weight on "card". Reason: five weights to compare (question 1). The accent is card. */
  function weights(phone) {
    return K.rows(phone, 'WHERE "IT" PUTS ITS WEIGHT', [['card', '47.6%', 0.476 / 0.5, true], ['it (its own key)', '20.0%', 0.2 / 0.5], ['declined', '15.0%', 0.15 / 0.5], ['because', '8.8%', 0.088 / 0.5], ['was', '8.6%', 0.086 / 0.5]],
      'The weights of the query of it over five keys. Card gets 47.6%, its own key 20.0%, declined 15.0%, because 8.8% and was 8.6%. They add up to 100%.');
  }

  window.LESSON_FIGS = { soft: soft, weights: weights };
})();

/* w02d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d5 · Attention: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w02d5.tour.json).
   Steps 1 to 4: the token "it" stands in the middle, and the four tokens before it stand around it, as the guests of a party
   (card -V-side- it, and so on; the links run along U and V). Step 5: three heads (PairGrid, causal mask) and the next layers.
   Step 6: the pairs of a text and of a text with double length. The scores and shares are the output of labs/w02/toy_attention.py. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // it: the middle token, hub: [dx, dy] to a neighbor. heads, next: the tiles of step 5, with their cell size. small, big: the tiles of step 6.
  var FORM = {
    wide: { viewBox: [-266, -188, 492, 360], grace: [-206, -40], it: [32, 0], hub: [138, 69], ask: [-94, -148, 262, 'bl'],
      heads: [[-146, -46], [-46, 4], [54, 54]], next: [94, -102], cell: 11, small: [-152, 58], big: [70, 10], cell6: 14, g6: [-190, -70], bot: [-66, -146, 190, 'bl'] },
    phone: { viewBox: [-180, -190, 360, 400], grace: [-128, -130], it: [0, 44], hub: [126, 63], ask: [18, -150, 190, 'bl'],
      heads: [[-100, -28], [-18, 13], [64, 54]], next: [92, -78], cell: 9, small: [-104, 2], big: [52, 78], cell6: 11, g6: [-128, -128], bot: [16, -150, 180, 'bl'] }
  };
  var STEPS = ['One word, two meanings', 'Ask the tokens before', 'Query, key and value', 'Scores become a mix', 'Mask, heads and layers', 'The cost of long text']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [3, 3, 3, 3, 3, 3];
  var NEAR = [['card', -1, -1], ['was', 1, -1], ['declined', 1, 1], ['because', -1, 1]];
  var SCORE = { card: '1.73', was: '0.02', declined: '0.58', because: '0.05', it: '0.87' }, SHARE = { card: '47.6%', was: '8.6%', declined: '15.0%', because: '8.8%', it: '20.0%' };
  var LABEL = ['Grace writes a sentence. The token it stands in the middle, and the tokens card, was, declined and because stand around it.', 'The token it looks at the four tokens before it, and takes most from card.',
    'The token it has a query. The token card has a key and a value.', 'Each token gets a score and then a share. Card gets the largest share, 47.6%.',
    'Three heads side by side, each one a grid of token pairs. The cells of later tokens are empty. The next layers follow.', 'A small grid of pairs for 1,000 tokens, and a grid with four times the area for 2,000 tokens.'];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var links = '', ents = '', over = '', pk = '', anims = [];
    var name = function (o, text, hot) { over += P({ x: o.x, y: G.under(o), text: text, tone: hot ? 'mint' : 'plain' }); };
    var note = function (o, text, tone, from, row) { over += '<g class="' + (now(from) ? 'ido-enter' : '') + '">' + P({ x: o.x, y: G.under(o) + 23 * (row || 1), text: text, tone: tone }) + '</g>'; };
    var say = function (w, text, tone, from) { over += S({ x: w[0], y: w[1], text: text, tone: tone, tail: w[3], max: w[2], hold: phone, enter: now(from) }); };
    var go = function (id, pid, kind, o) { pk += K({ id: pid, kind: kind }); anims.push([id, pid, Object.assign({ duration: 1200 }, o || {})]); };
    var person = function (w, hot) { var o = G.person(w[0], w[1]); ents += D.Person({ x: o.x, y: o.y, role: 'customer', cut: 'long', hair: '#241D1B', shirt: '#B0757C', skin: '#8A5F47', face: 'right', highlight: hot }); name(o, 'Grace', hot); };
    var out = function () { return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + LABEL[s] }; };

    if (s === 4) {
      var c = F.cell, H = F.heads.map(function (p) { return G.pairGrid(p[0], p[1], 5, c); }), N = G.pairGrid(F.next[0], F.next[1], 5, c);
      links += D.Connect(H[1], G.pairGrid(N.x, N.y + 36, 5, c), { id: 'hn', variant: at(2) ? 'solid' : 'dashed' }).svg;
      [2, 1, 0].forEach(function (i) { ents += D.PairGrid({ x: N.x, y: N.y + i * 18, n: 5, c: c, mask: true, dim: b < 2, highlight: at(2) && i === 2 }); });
      H.forEach(function (o, i) { ents += D.PairGrid({ x: o.x, y: o.y, n: 5, c: c, mask: true, row: i ? null : 4, dim: i > 0 && b < 1, highlight: now(0) && i === 0 }); name(o, 'Head ' + (i + 1), now(0) ? i === 0 : now(1)); });
      over += P({ x: N.x, y: N.y - (phone ? 48 : 54), text: 'Next layers', tone: at(2) ? 'mint' : 'plain' });
      note(H[0], 'looks only back', 'violet', 0);
      if (at(1)) note(H[2], 'many at the same time', 'sand', 1);
      if (now(2)) go('hn', 'v', 'mine');
      return out();
    }
    if (s === 5) {
      var A = G.pairGrid(F.small[0], F.small[1], 4, F.cell6), B = G.pairGrid(F.big[0], F.big[1], 8, F.cell6);
      person(F.g6, now(2));
      ents += D.PairGrid({ x: A.x, y: A.y, n: 4, c: F.cell6, mask: true, highlight: now(0) || now(2) }) + D.PairGrid({ x: B.x, y: B.y, n: 8, c: F.cell6, mask: true, highlight: now(1), dim: b < 1 });
      name(A, '1,000 tokens', now(0) || now(2)); name(B, '2,000 tokens', now(1));
      note(A, 'about 500,000', 'violet', 0);
      if (at(1)) note(B, 'about 2 million', 'danger', 1);
      if (at(2)) say(F.bot, 'Your card has expired. Do you want a new one?', 'good', 2);
      return out();
    }
    // steps 1 to 4: the token it, and the tokens before it
    var it = G.brick(F.it[0], F.it[1], 2), T = {}, back = NEAR.slice().sort(function (a, z) { return a[2] - z[2]; });
    NEAR.forEach(function (n) { T[n[0]] = G.brick(F.it[0] + n[1] * F.hub[0], F.it[1] + n[2] * F.hub[1], 2); });
    var hiCard = s === 0 && now(1) || s === 1 && now(2) || s === 2 && at(1) || s === 3 && b < 2, hiIt = s === 0 || s === 1 && now(1) || s === 2 && now(0) || s === 3 && now(2), all = s === 1 && now(1);
    if (s === 0) hiIt = at(1);
    if (s > 0) NEAR.forEach(function (n) { links += D.Connect(it, T[n[0]], { id: 'l' + n[0], heads: 'both', variant: all || n[0] === 'card' && !(s === 1 && b === 0) || s === 3 && b === 0 ? 'solid' : 'dashed' }).svg; });
    var brick = function (o, id) { return D.Brick({ x: o.x, y: o.y, n: 2, mat: id === 'it' ? (s === 3 && at(2) ? 'green' : 'orange') : id === 'card' ? 'green' : 'purple', highlight: id === 'it' ? hiIt : id === 'card' ? hiCard : false }); };
    back.slice(0, 2).forEach(function (n) { ents += brick(T[n[0]], n[0]); }); ents += brick(it, 'it'); back.slice(2).forEach(function (n) { ents += brick(T[n[0]], n[0]); });
    person(F.grace, s < 2 && b === 0);
    Object.keys(T).forEach(function (k) { name(T[k], k, k === 'card' && hiCard); }); name(it, 'it', hiIt);
    if (s === 0) {
      say(F.ask, 'The card was declined because it expired.', 'ask', 0);
      if (now(1)) note(it, 'means the card', 'mint', 1);
      if (at(2)) note(it, 'the same numbers', 'danger', 2);
    }
    if (s === 1) {
      if (now(1)) NEAR.forEach(function (n, i) { go('l' + n[0], 'q' + i, 'req'); });
      if (at(2)) { NEAR.forEach(function (n) { note(T[n[0]], n[0] === 'card' ? 'most' : 'a little', n[0] === 'card' ? 'mint' : 'sand', 2); }); go('lcard', 'm', 'heavy', { back: true }); }
    }
    if (s === 2) {
      note(it, 'query: which thing?', 'sand', 0);
      if (at(1)) note(T.card, 'key: I am a thing', 'violet', 1);
      if (at(2)) note(T.card, 'value: a thing', 'mint', 2, 2);
      if (now(0)) go('lcard', 'q', 'req');
      if (now(2)) go('lcard', 'v', 'msg', { back: true });
    }
    if (s === 3) {
      Object.keys(SCORE).forEach(function (k) { if (k === 'it' && at(2)) return; note(k === 'it' ? it : T[k], b === 0 ? 'score ' + SCORE[k] : SHARE[k], k === 'card' ? 'mint' : 'sand', b === 0 ? 0 : 1); });
      if (at(2)) note(it, 'mostly the card', 'mint', 2);
      if (now(0)) NEAR.forEach(function (n, i) { go('l' + n[0], 'q' + i, 'req'); });
      if (now(2)) NEAR.forEach(function (n, i) { go('l' + n[0], 'v' + i, n[0] === 'card' ? 'heavy' : 'msg', { back: true }); });
    }
    return out();
  }
  window.LESSON_STAGE = { id: 'w02d5', title: 'Attention (intuition only)', level: 'Beginner',
    legend: [['query', '#f3b47f'], ['value', '#efb041', 1], ['new numbers', '#b79ce6']],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 13.044, "beats": [{"t": 0.5, "d": 3.707, "text": "Grace writes to her bank: the card was declined because it expired."}, {"t": 4.957, "d": 2.924, "text": "You know at once that the word it means the card."}, {"t": 8.631, "d": 3.113, "text": "But a model gives this word the same start numbers in every sentence."}], "rule": ["warn", "The trap", "Chat models handle such sentences so well that the problem stays hidden."]}, {"dur": 15.391, "beats": [{"t": 0.5, "d": 5.423, "text": "At a party, Grace greets every guest, and talks longest with the one who can help."}, {"t": 6.673, "d": 3.434, "text": "The word it does the same: it looks at every word before it."}, {"t": 10.857, "d": 3.234, "text": "It takes most from the word card, and only a little from the others."}], "rule": ["insight", "Key idea", "Attention lets each token look straight at every earlier token, also at one that is far away."]}, {"dur": 13.416, "beats": [{"t": 0.5, "d": 3.153, "text": "The word it brings a question, and this is its query."}, {"t": 4.403, "d": 3.523, "text": "The word card says what it is, and this is its key."}, {"t": 8.675, "d": 3.441, "text": "It also has something to give, and this is its value."}], "rule": ["tip", "Analogy", "The query is the question of Grace. The key is the job of a guest, and the value is the advice."]}, {"dur": 15.982, "beats": [{"t": 0.5, "d": 4.569, "text": "The query meets each key, and card gets the highest score."}, {"t": 5.819, "d": 4.191, "text": "The scores become shares, and card gets 47.6% of them."}, {"t": 10.76, "d": 3.922, "text": "The shares mix the values, and now the word it means mostly the card."}], "rule": ["next", "Rule", "Scale the scores before softmax. Without it, one token takes all the weight."]}, {"dur": 15.969, "beats": [{"t": 0.5, "d": 4.379, "text": "A word can look only back, because the later words do not exist yet."}, {"t": 5.629, "d": 4.47, "text": "One such round is a head, and a model runs many heads side by side."}, {"t": 10.849, "d": 3.82, "text": "The next layer starts with the new numbers, and does it all again."}], "rule": ["insight", "Key idea", "Every token in every layer runs the same loop, all at once."]}, {"dur": 15.261, "beats": [{"t": 0.5, "d": 4.179, "text": "A text of 1,000 tokens needs about 500,000 comparisons."}, {"t": 5.429, "d": 3.531, "text": "Twice the text needs about 2 million, four times the work."}, {"t": 9.71, "d": 4.251, "text": "So the bank sends only the text that helps, and Grace gets a clear answer."}], "rule": ["warn", "Watch out", "A rule in the middle of a long, noisy prompt can get almost no weight."]}]} };
  window.LESSON_STAGE = keep;
})();

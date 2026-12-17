/* w02d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d5 · Attention (intuition only): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The tokens of "The card was declined because it had expired" stand in a row of bricks along V. Weight bars on the
   bricks show how much 'it' attends to each earlier token (toy_attention.py: card 47.6%, it 20.0%, declined 15.0%,
   because 8.8%, was 8.6%). A Budget tray U 8 cells from 'it' holds the blend of values, and its link runs along U into 'it'.
   A PairGrid (one cell per pair of tokens, the causal mask) and a KV cache cylinder take the right side in steps 4 and 5.
   Each step is a run of beats (content/w02d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var TOK = [{ w: 'card', x: -308, y: 84 }, { w: 'was', x: -252, y: 56 }, { w: 'declined', x: -196, y: 28 }, { w: 'because', x: -140, y: 0 },
    { w: 'it', x: -84, y: -28 }, { w: 'had', x: -28, y: -56 }, { w: 'expired', x: 28, y: -84 }];
  var IT = 4, LATER = 5;
  var SCORE = ['1.73', '0.02', '0.58', '0.05', '0.87'], WT = [47.6, 8.6, 15.0, 8.8, 20.0];
  // the tray: a Budget of 10 cells; its outline for a link along U is its short side, so Connect gets a narrow box
  var TRAY = { x: 28, y: 28 }, TRAY_U = { x: 28, y: 28, a: 30, t: 8 }, GRID = { x: 112, y: -28 }, KV = { x: 224, y: 42 };
  var RIGHT = [{ x: 316, y: -150 }, { x: 316, y: -114 }, { x: 316, y: -78 }, { x: 316, y: -42 }];
  var SAY_AT = { x: -250, y: -150 };
  var STEPS = [
    { t: 'One word needs its neighbors', short: 'Q, K, V', sec: 0 },
    { t: 'Query, key and value', short: 'The loop', sec: 1 },
    { t: 'Score, scale, softmax, mix', short: 'Mask and heads', sec: 2 },
    { t: 'The mask, heads and layers', short: 'The cost', sec: 3 },
    { t: 'What attention costs', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var BLEND = [{ n: 4.76, label: 'card', mat: 'purple' }, { n: 0.86, label: '', mat: 'yellow' }, { n: 1.5, label: '', mat: 'blue' },
    { n: 0.88, label: '', mat: 'green' }, { n: 2.0, label: 'it', mat: 'orange' }];
  // grid weights: the row of 'it' from the toy (scaled so card = 1), the other rows plain
  var W = []; for (var i = 0; i < 7; i++) { W.push([]); for (var j = 0; j < 7; j++) W[i].push(i === IT && j <= IT ? WT[j] / 47.6 : .45); }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var pk = '', anims = [], links = '', over = '', ents = '';
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };

    // what the row shows: which bricks light up, which dim, and the bars on top
    var hiTok = function (k) { return (k === IT && (s > 0 || b >= 1)) || (s === 0 && b === 3 && k < IT) || (s === 2 && b === 2 && k === 0); };
    var dimTok = function (k) { return k >= LATER && (s === 3 || (s === 0 && b === 3) || s === 1 || s === 2); };
    var bars = s === 2 && b >= 1;
    for (var k = TOK.length - 1; k >= 0; k--) {
      var t = TOK[k];
      ents += D.Brick({ x: t.x, y: t.y, n: 2, label: t.w, mat: k === IT && (s > 0 || b >= 1) ? 'orange' : 'purple', highlight: hiTok(k), dim: dimTok(k) });
      if (bars && k <= IT) {
        var h = WT[k] * 2;
        ents += D.prism(t.x, t.y - 2 - h, 6, 6, h, k === 0 ? { top: '#b79ce6', side: '#9c7fd6' } : 'purple', { sw: 1.1 });
      }
    }
    // pills over the bricks: scores in beat 0 of step 3, weights after
    if (s === 2) {
      for (var m = 0; m <= IT; m++) {
        var tk = TOK[m], hb = b >= 1 ? WT[m] * 2 : 0;
        over += pill(b >= 1 ? { x: tk.x, y: tk.y - 22 - hb } : { x: tk.x - 18, y: tk.y - 30 }, b >= 1 ? WT[m].toFixed(1) + '%' : 'score ' + SCORE[m], m === 0 && b >= 2 ? 'mint' : 'plain', b === 0 ? 0 : 1);
      }
    }

    if (s === 0) {
      over += S({ x: SAY_AT.x, y: SAY_AT.y, text: 'The card was declined because it had expired.', from: 'person', tail: 'bl', max: 230, enter: now(0) });
      over += pill(RIGHT[0], 'a sentence: 7 tokens', 'plain', 0);
      if (at(1)) over += pill({ x: TOK[IT].x, y: TOK[IT].y - 46 }, 'it = ?', 'danger', 1);
      if (at(1)) over += pill(RIGHT[1], 'a person sees: it = the card', 'mint', 1);
      if (at(2)) over += pill(RIGHT[2], 'each token: one fixed start vector', 'violet', 2);
      if (at(3)) over += pill(RIGHT[3], 'it looks at every earlier token', 'sand', 3);
    }
    if (s === 1) {
      over += pill(RIGHT[0], 'each token: query, key, value', 'plain', 0);
      if (at(1)) over += pill({ x: TOK[IT].x + 6, y: TOK[IT].y - 62 }, 'query: a thing I can refer to', 'sand', 1);
      if (at(2)) over += pill({ x: TOK[0].x, y: TOK[0].y - 50 }, 'key: I am a thing', 'violet', 2) + pill({ x: TOK[0].x + 6, y: TOK[0].y - 84 }, 'value: what it passes on', 'mint', 2);
      if (at(3)) over += pill(RIGHT[1], 'HashMap.get: one value', 'plain', 3) + pill(RIGHT[2], 'attention: a blend of all values', 'mint', 3);
    }
    if (s === 2) {
      over += pill(RIGHT[0], 'score = query · key', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], 'divide by √3, then softmax', 'violet', 1);
      if (at(2)) over += pill(RIGHT[2], 'card 47.6%, it 20%', 'mint', 2);
      if (at(3)) {
        var ln = D.Connect(TRAY_U, G.brick(TOK[IT].x, TOK[IT].y, 2), { id: 'mx', variant: 'solid' });
        links += ln.svg;
        ents = D.Budget({ x: TRAY.x, y: TRAY.y, cap: 10, parts: BLEND, enter: now(3) }) + ents;
        over += pill({ x: TRAY.x + 52, y: TRAY.y + 46 }, 'the blend: update for it', 'sand', 3);
        over += pill(RIGHT[3], 'update for it: [0.57, 0.18]', 'sand', 3);
        if (now(3)) go('mx', 'u', 'mine', { duration: 1300, delay: 400 });
      }
    }
    if (s === 3) {
      ents += D.PairGrid({ x: GRID.x, y: GRID.y, n: 7, c: 10, mask: true, row: IT, w: W, highlight: b === 1, enter: now(0) });
      over += P({ x: GRID.x + 20, y: GRID.y + 58, text: 'pairs: rows look, columns are looked at', tone: b === 1 ? 'mint' : 'plain' });
      over += pill(RIGHT[0], 'causal mask: later tokens hidden', 'danger', 0);
      if (at(1)) over += pill(RIGHT[1], 'on or below the diagonal only', 'violet', 1);
      if (at(2)) over += pill(RIGHT[2], 'one lookup = one head; GPT-3: 96', 'sand', 2);
      if (at(3)) over += pill(RIGHT[3], 'a layer = attention + a network', 'plain', 3);
    }
    if (s === 4) {
      var big = b >= 1;
      ents += D.PairGrid({ x: GRID.x, y: GRID.y, n: big ? 8 : 4, c: big ? 10 : 16, mask: true, enter: now(0) || now(1) });
      over += P({ x: GRID.x + 20, y: GRID.y + 62, text: big ? '8 tokens: 36 pairs' : '4 tokens: 10 pairs', tone: big ? 'danger' : 'plain' });
      over += pill(RIGHT[0], 'every token × every earlier token', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], '2x the tokens: about 4x the work', 'danger', 1);
      if (at(2)) {
        ents += D.Cylinder({ x: KV.x, y: KV.y, rx: 28, h: b === 2 ? 26 : 38, mat: 'store', icon: false, enter: now(2) });
        over += P({ x: KV.x, y: KV.y + 70, text: 'KV cache: grows per token', tone: 'sand' });
        over += pill(RIGHT[2], 'saved keys and values: less work', 'mint', 2);
      }
      if (at(3)) over += pill(RIGHT[3], 'long, noisy prompt: thin weight', 'danger', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric row of token bricks for the sentence "The card was declined because it had expired". Weight bars show how much the token "it" attends to each earlier token; the card gets the most. A grid of token pairs shows the causal mask and the square growth of the work.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var mean = s === 0 ? (b < 1 ? ['Not read yet', 'warn'] : ['Unknown: a fixed vector', 'bad']) : s === 1 ? ['Its query asks: a thing?', 'warn']
      : s === 2 ? (b < 2 ? ['Scores come first', 'warn'] : ['The card: 47.6%', 'good']) : ['The card', 'good'];
    var see = s === 0 && b < 3 ? ['Not decided yet', 'warn'] : s >= 3 ? ['Itself and earlier tokens', 'good'] : ['Every earlier token', 'good'];
    var cost = s < 3 ? ['One loop per token', 'good'] : s === 3 ? ['Many heads, many layers', 'warn']
      : (b === 0 ? ['Pairs fill a triangle', 'warn'] : b === 1 ? ['2x tokens: about 4x work', 'bad'] : b === 2 ? ['KV cache grows', 'warn'] : ['Long prompts: thin weight', 'bad']);
    return [['What does "it" mean?', mean[0], mean[1]], ['Which tokens can it see?', see[0], see[1]], ['What does it cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d5', title: 'Attention (intuition only)', level: 'Beginner',
    legend: [['token', '#cbbae6'], ['the token "it"', '#f3b47f'], ['attention weight', '#9c7fd6'], ['blend of values', '#b79ce6', 1]],
    viewBox: [-392, -199, 830, 345],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 27.548, "beats": [{"t": 0.5, "d": 4.718, "text": "A support bot reads a short sentence: the card was declined because it expired."}, {"t": 5.968, "d": 5.403, "text": "Any person knows at once that it means the card. But the model reads tokens."}, {"t": 12.122, "d": 8.06, "text": "Every token starts as a fixed vector, the same wherever it appears. So bank starts the same in river bank and bank account."}, {"t": 20.931, "d": 5.317, "text": "Attention lets every token look straight at every earlier token, and decide which ones matter."}], "rule": ["insight", "Key idea", "Every token starts as one fixed vector. Attention adjusts it with its neighbors."]}, {"dur": 27.293, "beats": [{"t": 0.5, "d": 5.64, "text": "Each token makes three smaller vectors from its own vector: a query, a key and a value."}, {"t": 6.89, "d": 4.943, "text": "The query of it says what it looks for. Roughly: a thing that I can refer to."}, {"t": 12.583, "d": 5.874, "text": "The key of card says what it offers: I am a thing. The value is what it passes on."}, {"t": 19.207, "d": 6.786, "text": "A hash map returns one value. Attention gives every key a weight, and returns a blend of all the values."}], "rule": ["tip", "Analogy", "A soft HashMap.get: every key gets a weight, and you get a blend of the values."]}, {"dur": 30.726, "beats": [{"t": 0.5, "d": 6.013, "text": "Score: take the dot product of the query of it with every earlier key, and with its own key."}, {"t": 7.263, "d": 6.948, "text": "Scale: divide by the square root of the vector size. Then softmax turns the scores into weights that add up to 1."}, {"t": 14.961, "d": 7.835, "text": "The token it puts 47.6% of its weight on card, the most of any token. Its own key comes second, at 20%."}, {"t": 23.546, "d": 5.88, "text": "Mix: blend the values by those weights. The update for it is mostly the thing-ness of card."}], "rule": ["next", "Rule", "Scale the scores before softmax. Without it, one token takes all the weight."]}, {"dur": 30.831, "beats": [{"t": 0.5, "d": 7.173, "text": "A causal mask hides later tokens. While the model writes token 50, token 51 does not exist yet."}, {"t": 8.423, "d": 6.366, "text": "In this grid, each row is a token that looks. Only the cells on or below the diagonal fill."}, {"t": 15.539, "d": 7.619, "text": "One lookup is one head. Models run many heads side by side, and GPT-3 has 96 in each layer."}, {"t": 23.908, "d": 5.623, "text": "A layer is attention plus a feed-forward network. Models stack dozens of layers."}], "rule": ["insight", "Key idea", "Every token in every layer runs the same loop, all at once."]}, {"dur": 30.599, "beats": [{"t": 0.5, "d": 5.074, "text": "Every token compares itself with every earlier token, so the pairs fill a triangle."}, {"t": 6.324, "d": 7.316, "text": "Double the tokens, and the pairs roughly quadruple. 1,000 tokens need about 500,000 comparisons."}, {"t": 14.39, "d": 8.036, "text": "A KV cache keeps earlier keys and values, so each new token computes only its own. Its memory grows with every token."}, {"t": 23.176, "d": 6.123, "text": "In a long, noisy prompt, attention spreads thin. So a rule in the middle can get little weight."}], "rule": ["warn", "Watch out", "A rule buried in a long, noisy prompt can get almost no weight."]}]} };
  window.LESSON_STAGE = keep;
})();

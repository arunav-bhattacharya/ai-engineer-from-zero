/* w02d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d9 · One decoder block, with shapes: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One forward pass as a level zigzag: the token ids (a brick with 3 studs) -(U, 8)-> the embedding table (a shelf, one
   row per vocabulary token) -(V, 7)-> the decoder block -(U, 8)-> the output head -(V, 9)-> the next-token odds.
   The shape pills sit in one row above the links; the first one sits under its link, clear of the brick. Each step adds its own parts above the path:
   step 2 the score tables of 2 heads (3 x 3, masked); step 3 a chart of parameters per layer (Llama 3 8B);
   step 4 one score table (softmax 1) against the odds (softmax 2); step 5 a RoPE clock that feeds the block
   and a 5 x 5 table whose weights fade with distance. The RoPE clock is 10 cells along V from the block, and its link runs back along -V.
   The odds bars, the token ids and the faded weights are illustrative: the tiny model has random weights.
   Each step is a run of beats (content/w02d9.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var T = { x: -336, y: 0 }, E = { x: -224, y: 56 }, B = { x: -126, y: 7 }, H = { x: -14, y: 63 }, OD = { x: 112, y: 0 };
  var BOX = function (p, a, t) { return { x: p.x, y: p.y, a: a, t: t }; };
  var O = { ids: G.brick(T.x, T.y, 3), emb: G.shelf(E.x, E.y), blk: BOX(B, 36, 30), head: BOX(H, 30, 24), odds: G.odds(OD.x, OD.y, 3, 3),
    rope: BOX({ x: 14, y: -63 }, 26, 20) };
  var HEADS = [{ x: -182, y: -91 }, { x: -98, y: -133 }];  // the two score tables of step 2, 6 cells apart along V
  var PARAMS = { x: -168, y: -112 }, DECAY = { x: 42, y: -119 };
  var RIGHT = [{ x: 300, y: -150 }, { x: 300, y: -114 }, { x: 300, y: -78 }, { x: 300, y: -42 }, { x: 300, y: -6 }];
  var STEPS = [
    { t: 'From token ids to odds', short: 'Attention', sec: 0 },
    { t: 'Attention, one head at a time', short: 'Residuals', sec: 1 },
    { t: 'Add, normalize, then widen', short: 'Softmaxes', sec: 2 },
    { t: 'Two softmaxes', short: 'RoPE', sec: 3 },
    { t: 'Order, by rotation', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var BARS = [{ label: 'id 7', p: 0.41, t: '' }, { label: 'id 2', p: 0.22, t: '' }, { label: 'id 4', p: 0.12, t: '' }];
  // a 5 x 5 table of attention weights that fade with distance (illustrative, after the decay in the RoPE paper)
  var FADE = [0, 1, 2, 3, 4].map(function (i) { return [0, 1, 2, 3, 4].map(function (j) { return j > i ? 0 : Math.pow(0.55, i - j); }); });

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var pk = '', anims = [], links = '', ents = '', over = '';
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

    // the forward pass, in every step; in step 1 each link turns solid on the beat that names it
    var on = s > 0 ? [1, 1, 1, 1] : [b >= 0, b >= 1, b >= 2, b >= 3];
    var L = { te: D.Connect(O.ids, O.emb, { id: 'te', variant: on[0] ? 'solid' : 'dashed' }), eb: D.Connect(O.emb, O.blk, { id: 'eb', variant: on[1] ? 'solid' : 'dashed' }),
      bh: D.Connect(O.blk, O.head, { id: 'bh', variant: on[2] ? 'solid' : 'dashed' }), ho: D.Connect(O.head, O.odds, { id: 'ho', variant: on[3] ? 'solid' : 'dashed' }) };
    links += L.te.svg + L.eb.svg + L.bh.svg + L.ho.svg;
    var shape = function (l, text, k, tone, below) { var m = G.pathMid(l.pts); return s === 0 && b < k ? '' : pill(below ? { x: m[0] - 8, y: m[1] + 30 } : { x: m[0], y: 2 }, text, tone || 'plain', s === 0 ? k : -1); };
    // in step 5 the RoPE link ends where the pill of the block output sits, so that pill steps aside
    over += shape(L.te, '(3,)', 0, 'sand', true) + shape(L.eb, '(3, 8)', 1, 'sand') + (s === 4 && at(1) ? '' : shape(L.bh, '(3, 8)', 2, 'sand')) + shape(L.ho, '(3, 10)', 3, 'sand');
    if (s === 0) {
      if (now(0)) go('te', 'p0', 'req', { duration: 1000, delay: 300 });
      if (now(1)) go('eb', 'p1', 'write', { duration: 1200, delay: 300 });
      if (now(2)) go('bh', 'p2', 'write', { duration: 1200, delay: 300 });
      if (now(3)) go('ho', 'p3', 'write', { duration: 1100, delay: 300 });
    }
    var hi = { ids: s === 0 && b === 0, emb: s === 0 && b === 1, blk: (s === 0 && b === 2) || (s === 1) || (s === 2 && b < 2) || (s === 4 && b === 1),
      head: s === 0 && b === 3, odds: (s === 0 && b === 3) || (s === 3 && b >= 1) };
    var bars = BARS;
    ents += D.Odds({ x: OD.x, y: OD.y, gap: 3, max: 56, pct: true, bars: bars, pick: s === 3 && b === 3 ? 0 : null, highlight: hi.odds });
    if (s === 4 && at(1)) {
      var lr = D.Connect(O.rope, O.blk, { id: 'rp', variant: 'solid' });
      links += lr.svg;
      ents += D.Block({ x: O.rope.x, y: O.rope.y, a: 26, t: 20, mat: 'yellow', icon: 'clock', highlight: now(1), enter: now(1) });
      over += P({ x: O.rope.x - 86, y: O.rope.y - 10, text: 'RoPE: rotate q and k', tone: now(1) ? 'mint' : 'plain' });
      if (now(1)) go('rp', 'r', 'msg', { duration: 1100, delay: 300 });
    }
    ents += D.Block({ x: H.x, y: H.y, a: 30, t: 24, mat: 'purple', icon: 'eye', highlight: hi.head }) +
      D.Block({ x: B.x, y: B.y, a: 36, t: 30, mat: 'blue', icon: 'zap', highlight: hi.blk }) +
      D.Shelf({ x: E.x, y: E.y, highlight: hi.emb }) +
      D.Brick({ x: T.x, y: T.y, n: 3, label: 'ids', mat: 'purple' });  // no floor ring: it would cross the left edge; the pill turns mint
    over += P({ x: T.x, y: T.y - 36, text: 'Token ids', tone: hi.ids ? 'mint' : 'plain' }) +
      P({ x: E.x + 86, y: E.y + 56, text: 'Embedding table', tone: hi.emb ? 'mint' : 'plain' }) +
      P({ x: B.x, y: G.under(O.blk), text: s === 0 && b === 2 ? 'Decoder block ×32' : 'Decoder block', tone: hi.blk ? 'mint' : 'plain' }) +
      P({ x: H.x, y: G.under(O.head), text: 'Output head', tone: hi.head ? 'mint' : 'plain' }) +
      P({ x: OD.x + 70, y: OD.y + 48, text: s === 3 ? 'softmax 2: over the vocabulary' : 'Next-token odds (10,)', tone: hi.odds ? 'mint' : 'plain' });

    if (s === 0) {
      over += pill(RIGHT[0], '3 tokens, 8 numbers each', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], 'one row per vocabulary token', 'plain', 1);
      if (at(2)) over += pill(RIGHT[2], 'same shape in and out: blocks stack', 'mint', 2);
      if (at(3)) over += pill(RIGHT[3], 'softmax on the last row: (10,)', 'violet', 3);
    }
    if (s === 1) {
      HEADS.forEach(function (h, k) {
        if (at(1)) ents = D.PairGrid({ x: h.x, y: h.y, n: 3, c: 16, mask: at(2), row: now(2) ? 2 : null, enter: now(1), dim: now(3) }) + ents;
        if (at(1)) over += P({ x: h.x, y: h.y + 40, text: 'head ' + (k + 1), tone: now(3) ? 'danger' : 'violet' });
      });
      over += pill(RIGHT[0], '1  project: q, k, v (3, 8)', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], '2  split: (3, 2, 4), swap → (2, 3, 4)', 'violet', 1);
      if (at(2)) over += pill(RIGHT[2], '3  score: (2, 3, 3)', 'plain', 2) + pill(RIGHT[3], '4  mask, then softmax per row', 'plain', 2);
      if (at(2)) over += pill(RIGHT[4], '5  mix and join: (3, 8)', 'plain', 2);
      if (now(3)) over += S({ x: -290, y: -160, text: 'reshape(2, 3, 4): same shape, head 1 holds both halves of token 1', from: 'none', max: 190, enter: true });
    }
    if (s === 2) {
      over += pill(RIGHT[0], 'x = x + f(norm(x))', 'violet', 0) + pill(RIGHT[1], 'RMSNorm before each half', 'plain', 0);
      if (at(1)) over += pill(RIGHT[2], 'residual: the input stays', 'mint', 1);
      if (at(2)) over += pill(RIGHT[3], 'widen: 4,096 → 14,336 → 4,096', 'sand', 2);
      if (at(3)) {
        ents = D.Odds({ x: PARAMS.x, y: PARAMS.y, gap: 4, max: 60, pct: true, enter: now(3),
          bars: [{ label: 'attention', p: 0.19, t: '42M' }, { label: 'feed-forward', p: 0.81, t: '176M' }] }) + ents;
        over += pill({ x: PARAMS.x - 32, y: PARAMS.y + 54 }, 'one Llama 3 8B layer', 'plain', 3);
        over += pill(RIGHT[4], 'feed-forward: about 80%', 'danger', 3);
      }
      if (now(1)) go('eb', 'x1', 'write', { duration: 1200, delay: 300 }), go('bh', 'x2', 'write', { duration: 1200, delay: 1500 });
    }
    if (s === 3) {
      ents = D.PairGrid({ x: HEADS[0].x, y: HEADS[0].y, n: 3, c: 16, mask: true, row: 2, highlight: now(0) }) + ents;
      over += P({ x: HEADS[0].x, y: HEADS[0].y - 44, text: 'softmax 1: over the keys', tone: now(0) ? 'mint' : 'plain' });
      over += pill(RIGHT[0], 'softmax 1: 6 rows of 3 weights', 'plain', 0);
      if (at(1)) over += pill(RIGHT[1], 'softmax 2: next-token odds', 'plain', 1);
      if (at(2)) over += pill(RIGHT[2], 'temperature: softmax 2 only', 'sand', 2) + pill(RIGHT[3], 'attention weights: the same', 'mint', 2);
      if (at(3)) over += pill(RIGHT[4], 'generation: the last row only', 'violet', 3);
      if (now(1)) go('ho', 'o', 'write', { duration: 1100, delay: 300 });
    }
    if (s === 4) {
      if (now(0)) over += S({ x: -300, y: -150, text: 'Dog bites man.', from: 'none', max: 200, enter: true }) + S({ x: -150, y: -150, text: 'Man bites dog.', from: 'none', max: 200, enter: true });
      over += pill(RIGHT[0], 'no order: the same scores', 'danger', 0);
      if (at(1)) over += pill(RIGHT[1], 'angle = position × frequency', 'violet', 1);
      if (at(2)) {
        ents = D.PairGrid({ x: DECAY.x, y: DECAY.y, n: 5, c: 11, mask: true, w: FADE, enter: now(2) }) + ents;
        over += P({ x: DECAY.x, y: DECAY.y - 44, text: 'scores follow the distance', tone: now(2) ? 'mint' : 'plain' });
        over += pill(RIGHT[2], '(5, 3) = (105, 103): 2.8867', 'mint', 2);
      }
      if (at(3)) over += pill(RIGHT[3], 'base: 10,000 → 500,000 (Llama 3)', 'sand', 3) + pill(RIGHT[4], 'far tokens: weaker scores', 'danger', 3);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric forward pass: a brick of 3 token ids, an embedding table shelf, a decoder block, an output head and a chart of next-token odds, with the shape on each link. Later steps add the score tables of 2 attention heads, a chart of parameters per layer, the two softmaxes, and a RoPE clock that feeds the block.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var SH = [['(3,): 3 token ids', '(3, 8): 8 numbers each', '(3, 8): same as the input', '(10,): odds for 10 tokens'],
      ['(3, 8) for q, k and v', '(2, 3, 4): 2 heads', '(2, 3, 3): 2 score tables', '(2, 3, 4): wrong data'],
      ['(3, 8) in and out', '(3, 8) in and out', '(3, 16) inside, (3, 8) out', '(3, 8) in and out'],
      ['(2, 3, 3) weights', '(10,) odds', '(10,) odds', '(10,): last row only'],
      ['(2, 3, 3) scores', '(2, 3, 4) for q and k', '(2, 3, 4) for q and k', '(2, 3, 4) for q and k']];
    var PART = [['Tokenizer', 'Embedding table', 'Decoder block', 'Output head'], ['Attention', 'Attention', 'Attention', 'Attention'],
      ['Norm and residual', 'Residual', 'Feed-forward', 'Feed-forward'], ['Attention', 'Output head', 'Sampling', 'Sampling'], ['Attention', 'RoPE', 'RoPE', 'RoPE']];
    var bug = s === 1 && b === 3 ? ['No: it runs and learns nothing', 'bad'] : s === 3 ? ['Only 1 of 4 shape bugs crashes', 'warn']
      : s === 4 && b === 0 ? ['No: order gets lost quietly', 'bad'] : ['Shapes and data match', 'good'];
    return [['What shape is it?', SH[s][b], 'good'], ['Which part works?', PART[s][b], 'good'], ['Does a bug crash?', bug[0], bug[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d9', title: 'One decoder block, with shapes', level: 'Intermediate',
    legend: [['token ids', '#f3b47f'], ['token vectors', '#5d5466', 1], ['rotation', '#efb041', 1]],
    viewBox: [-400, -206, 830, 351],   // 6 more on top: the odds with a pick reach y -198
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 37.044, "beats": [{"t": 0.5, "d": 5.096, "text": "Three token ids go in. Their shape is (3,): one axis with 3 numbers."}, {"t": 6.346, "d": 8.238, "text": "The embedding table has one row per vocabulary token. A lookup gives each token a vector of 8 numbers: (3, 8)."}, {"t": 15.334, "d": 10.959, "text": "The block takes (3, 8) and returns (3, 8). So blocks stack, like train cars with the same coupler. Llama 3 8B stacks 32."}, {"t": 27.042, "d": 8.701, "text": "A final norm and the output head give 10 scores per token: (3, 10). A softmax on the last row gives the odds."}], "rule": ["insight", "Key idea", "A block keeps the shape, so blocks stack like train cars."]}, {"dur": 36.604, "beats": [{"t": 0.5, "d": 6.135, "text": "Three learned matrices project the vectors into q, k and v. Each is (3, 8)."}, {"t": 7.385, "d": 7.661, "text": "They split into 2 heads of 4 numbers: reshape to (3, 2, 4), then swap two axes, for (2, 3, 4)."}, {"t": 15.796, "d": 8.837, "text": "Each head scores q against k: one 3 × 3 table. The mask hides later tokens, and a softmax turns each row into weights."}, {"t": 25.383, "d": 9.921, "text": "A direct reshape to (2, 3, 4) gives the same shape, but head 1 gets both halves of token 1. Nothing crashes, and the model learns nothing useful."}], "rule": ["warn", "Rule", "A right shape does not prove right data. Test the values too."]}, {"dur": 33.302, "beats": [{"t": 0.5, "d": 5.922, "text": "Each half of the block normalizes its input, does its work, and adds the result back: x = x + f(norm(x))."}, {"t": 7.172, "d": 7.86, "text": "The input stays. Like 32 reviewers who edit one document in turn, each layer adds a small change."}, {"t": 15.781, "d": 7.48, "text": "The feed-forward network widens each vector from 4,096 to 14,336 numbers, then brings it back to 4,096."}, {"t": 24.011, "d": 7.99, "text": "In Llama 3 8B, it holds about 176 million parameters per layer. Attention holds about 42 million."}], "rule": ["insight", "Key idea", "Each layer adds a small change, and the input stays."]}, {"dur": 29.497, "beats": [{"t": 0.5, "d": 8.34, "text": "Softmax 1 sits inside attention. It runs over the keys, once per head and per query: 6 rows of 3 weights."}, {"t": 9.59, "d": 6.182, "text": "Softmax 2 sits at the end. It runs over the vocabulary and gives the next-token odds."}, {"t": 16.522, "d": 5.287, "text": "Temperature divides the scores of softmax 2 only. The attention weights stay the same."}, {"t": 22.558, "d": 5.639, "text": "In generation, only the last row of scores matters, because only the last token has no next token yet."}], "rule": ["tip", "Tip", "Temperature changes softmax 2 only. Attention stays the same."]}, {"dur": 33.838, "beats": [{"t": 0.5, "d": 6.628, "text": "Attention alone has no sense of order. \"Dog bites man\" and \"man bites dog\" give the same scores."}, {"t": 7.878, "d": 6.15, "text": "RoPE rotates pairs of numbers in q and k by an angle: the position times a frequency."}, {"t": 14.778, "d": 8.574, "text": "The score of two rotated vectors depends on the angle difference. So positions 5 and 3 score the same as 105 and 103."}, {"t": 24.102, "d": 8.436, "text": "The base sets the slowest turn. The RoPE paper uses 10,000, and Llama 3 uses 500,000, which helps with long context."}], "rule": ["next", "Next", "In the next attention code that you read, check the order of the reshape and the swap."]}]} };
  window.LESSON_STAGE = keep;
})();

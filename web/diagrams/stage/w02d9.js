/* w02d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d9 · One decoder block, with shapes: the stage is the map of the page. Five steps, with the names and the order of the five
   parts (content/w02d9.tour.json). Wide: token ids -(U)-> embedding table -(U)-> block -(V)-> output head -(V)-> next token.
   One place on the U line of the block shows what is inside it in that step: 2 heads, a chart of parameters, softmax 1 or a clock (RoPE).
   The bars of the next token are illustrative: the tiny model has random weights. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var BOX = function (x, y, a, t) { return { x: x, y: y, a: a, t: t }; };
  var ROW = function (x, y, hu, hv) { return { x: x, y: y, a: hu + hv, t: 12, hu: hu, hv: hv }; };   // a chart, as its base stands on the floor
  // at: a free place next to the object that the note or bubble explains, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -208, 492, 352],
      O: { ids: G.brick(-200, -139, 3), emb: G.shelf(-112, -95), blk: BOX(-20, -49, 36, 30), head: BOX(72, -95, 30, 24), odds: ROW(146, -132, 45, 14), jack: G.person(-208, 58) },
      h1: [78, 0], h2: [134, 28], par: [112, 17], grid: [92, 7], clock: [84, 3],
      at: { ask: [-120, 34, 140, 'bl'], next: [152, -72], odds: [168, -49], s1: [-134, -134], s2: [-46, -104], s3: [6, -104], s4: [58, -134], top: [-20, -119], top2: [-20, -94], in: [160, 80], par: [146, 78], grid: [92, 76], clock: [84, 62] } },
    phone: { viewBox: [-180, -206, 360, 400],
      O: { ids: G.brick(-98, -158, 3), emb: G.shelf(-8, -113), blk: BOX(96, -61, 36, 30), head: BOX(-8, -9, 30, 24), odds: ROW(-92, 33, 45, 14), jack: G.person(-122, 124) },
      h1: [62, 72], h2: [112, 97], par: [100, 100], grid: [96, 78], clock: [92, 62],
      at: { ask: [-34, 108, 110, 'bl'], next: [-104, -38], odds: [-102, -61], s1: [-32, -164], s2: [62, -110], s3: [42, -58], s4: [-104, -61], top: [120, -140], top2: [120, -116], in: [96, 170], par: [96, 174], grid: [96, 146], clock: [92, 126] } }
  };
  var STEPS = ['A block keeps the shape', 'Same shape, wrong numbers', 'Add, normalize, then widen', 'Two softmaxes', 'Order, by rotation']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var NB = [4, 3, 3, 3, 3];
  var HOT = [[[], ['te', 'eb'], ['eb', 'bh'], ['bh', 'ho']], [['in'], ['in'], ['in']], [['eb', 'bh'], ['eb'], ['in']], [['in'], ['ho'], ['ho']], [[], ['in'], ['in']]];
  var HI = [[['blk'], ['emb'], ['blk'], ['head']], [['blk'], [], []], [['blk'], ['blk'], ['ex']], [['ex'], ['odds'], ['odds']], [['blk'], ['ex'], ['ex']]];
  var BARS = [{ label: 'id 7', p: .41, t: '' }, { label: 'id 2', p: .22, t: '' }, { label: 'id 4', p: .12, t: '' }];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var F = FORM[phone ? 'phone' : 'wide'], O = F.O, T = F.at, hi = {}, at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    HI[s][b].forEach(function (k) { hi[k] = true; });
    var showEx = s === 1 || s === 2 && at(2) || s === 3 || s === 4 && at(1);
    var ex = s === 1 ? G.brick(F.h1[0], F.h1[1], 3) : s === 2 ? ROW(F.par[0], F.par[1], 14, 45) : s === 3 ? G.pairGrid(F.grid[0], F.grid[1], 3, 16) : BOX(F.clock[0], F.clock[1], 28, 22);
    var v = function (id) { return HOT[s][b].indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { te: D.Connect(O.ids, O.emb, { id: 'te', variant: v('te') }), eb: D.Connect(O.emb, O.blk, { id: 'eb', variant: v('eb') }),
      bh: D.Connect(O.blk, O.head, { id: 'bh', variant: v('bh') }), ho: D.Connect(O.head, O.odds, { id: 'ho', variant: v('ho') }) };
    if (showEx && !phone) L['in'] = D.Connect(s === 4 ? ex : O.blk, s === 4 ? O.blk : ex, { id: 'in', variant: v('in') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join(''), bad = s === 1 && b === 1, good = s === 1 && b === 2;
    var mat = bad ? 'orange' : good ? 'green' : 'purple';
    var ents = D.Brick({ x: O.ids.x, y: O.ids.y, n: 3, label: 'ids', mat: 'purple' }) + D.Shelf({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) +
      D.Odds({ x: O.odds.x, y: O.odds.y, gap: 2, max: 90, bars: BARS, axis: 'U', highlight: hi.odds && !phone }) +
      D.Block({ x: O.head.x, y: O.head.y, a: 30, t: 24, mat: 'purple', icon: 'eye', highlight: hi.head }) +
      D.Block({ x: O.blk.x, y: O.blk.y, a: 36, t: 30, mat: 'blue', icon: 'zap', highlight: hi.blk }) +
      (s === 1 ? D.Brick({ x: F.h1[0], y: F.h1[1], n: 3, label: bad ? '1a 1b 2a' : '1a 2a 3a', mat: mat, enter: now(0) }) + D.Brick({ x: F.h2[0], y: F.h2[1], n: 3, label: bad ? '2b 3a 3b' : '1b 2b 3b', mat: mat, enter: now(0) }) : '') +
      (s === 2 && at(2) ? D.Odds({ x: F.par[0], y: F.par[1], gap: 3, max: phone ? 48 : 54, pct: true, enter: true, highlight: hi.ex, bars: [{ label: 'attention', p: .19, t: '42M' }, { label: 'feed-fwd', p: .81, t: '176M' }] }) : '') +
      (s === 3 ? D.PairGrid({ x: F.grid[0], y: F.grid[1], n: 3, c: 16, mask: true, row: 2, highlight: hi.ex, enter: now(0) }) : '') +
      (s === 4 && at(1) ? D.Block({ x: F.clock[0], y: F.clock[1], a: 28, t: 22, mat: 'yellow', icon: 'clock', highlight: hi.ex, enter: now(1) }) : '') +
      D.Person({ x: O.jack.x, y: O.jack.y, role: 'student', hat: 'none', cut: 'crop', wears: 'hoodie', hair: '#D0B17A', shirt: '#A9744F', legs: '#4A5568', skin: 'light', face: 'right', hold: 'laptop' });
    var nm = function (x, y, text, on) { return P({ x: x, y: y, text: text, tone: on ? 'mint' : 'plain' }); };
    var over = nm(O.ids.x, O.ids.y + 56, 'Token ids', s === 0 && now(1)) + (phone ? nm(O.emb.x + 54, O.emb.y - 34, 'Table', hi.emb) : nm(O.emb.x - 8, G.under(O.emb), 'Embedding table', hi.emb)) +
      nm(O.blk.x, G.under(O.blk), 'Block', hi.blk) + nm(O.head.x + (phone ? 22 : 0), G.under(O.head), 'Output head', hi.head) + nm(T.next[0], T.next[1], s === 3 ? 'Softmax 2' : 'Next token', hi.odds) + nm(O.jack.x, G.under(O.jack), 'Jack', false);
    var pk = '', anims = [];
    var say = function (text, k) { return S({ x: T.ask[0], y: T.ask[1], text: text, tone: 'ask', tail: T.ask[3], max: T.ask[2], hold: phone, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where[0], y: where[1], text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { if (!L[link]) return; pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      over += say('It runs, but it learns nothing.', 0);
      if (at(1)) over += note(T.s1, '(3,)', 'sand', 1) + note(T.s2, '(3, 8)', 'sand', 1);
      if (at(2)) over += note(T.s3, '(3, 8)', 'mint', 2);
      if (at(3)) over += note(T.s4, '(3, 10)', 'violet', 3);
      if (now(1)) { go('te', 'a', 'req'); go('eb', 'b', 'msg', { delay: 1000 }); }
      if (now(2)) { go('eb', 'a', 'msg'); go('bh', 'b', 'msg', { delay: 1000 }); }
      if (now(3)) { go('bh', 'a', 'msg'); go('ho', 'b', 'msg', { delay: 1000 }); }
    }
    if (s === 1) {
      over += nm(F.h1[0] - 58, F.h1[1] + 50, 'Head 1', false) + nm(F.h2[0] - 58, F.h2[1] + 50, 'Head 2', false);
      if (b < 2) over += b ? note(T['in'], 'wrong halves', 'danger', 1) : '';
      else over += note(T['in'], 'reshape, then swap', 'mint', 2);
      go('in', 'a', 'msg');
    }
    if (s === 2) {
      over += note(T.top, 'input + change', 'mint', 0);
      if (at(1)) over += note(T.top2, 'norm first', 'sand', 1);
      if (at(2)) over += note(T.par, 'one layer of Llama 3 8B', 'violet', 2);
      if (now(0)) { go('eb', 'a', 'msg'); go('bh', 'b', 'msg', { delay: 1000 }); }
      if (now(1)) go('eb', 'a', 'msg');
      if (now(2)) go('in', 'a', 'msg');
    }
    if (s === 3) {
      over += nm(T.grid[0], T.grid[1], 'Softmax 1', hi.ex) + note([T.grid[0], T.grid[1] + 23], 'over the earlier tokens', 'violet', 0);
      if (b === 1) over += note(T.odds, 'the vocabulary', 'violet', 1);
      if (at(2)) over += note(T.odds, 'temperature', 'sand', 2);
      if (now(0)) go('in', 'a', 'msg');
      if (now(1)) go('ho', 'a', 'msg');
    }
    if (s === 4) {
      over += say('Dog bites man, or man bites dog?', 0);
      if (b < 1) over += note(T.top2, 'the same scores', 'danger', 0);
      if (at(1)) over += nm(T.clock[0], T.clock[1], 'RoPE', hi.ex) + (b < 2 ? note([T.clock[0], T.clock[1] + 23], 'position gives the angle', 'violet', 1) : note([T.clock[0], T.clock[1] + 23], '(5, 3) = (105, 103)', 'mint', 2));
      if (at(1)) go('in', 'a', 'msg');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The map of the lesson. ' + STEPS[s].t + '. Three token ids go through an embedding table, a decoder block and an output head to the odds of the next token. ' +
        ['The shape is (3,), then (3, 8) before and after the block, then (3, 10).', 'Inside the block, a wrong reshape gives head 1 both halves of token 1. The right one gives each head half of each token.', 'The block adds its result to its input. The feed-forward network holds 176 million numbers, and attention 42 million.', 'Softmax 1 is inside the block, over the earlier tokens. Softmax 2 is at the end, over the vocabulary.', 'A clock, RoPE, turns the queries and keys, so the score depends only on the distance.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d9', title: 'One decoder block, with shapes', level: 'Intermediate',
    legend: [['token ids', '#f3b47f'], ['token vectors', '#5d5466', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 21.956, "beats": [{"t": 0.5, "d": 4.218, "text": "Jack writes one block of a model, and it runs, but it learns nothing."}, {"t": 5.468, "d": 4.655, "text": "So he follows 3 tokens: a table gives each token a vector of 8 numbers."}, {"t": 10.873, "d": 4.187, "text": "The block returns the same shape that it takes, so blocks can stack."}, {"t": 15.81, "d": 4.846, "text": "The output head gives 10 scores for each token, one for each token in its vocabulary."}], "rule": ["insight", "Key idea", "A block keeps the shape, so blocks stack like train cars."]}, {"dur": 19.998, "beats": [{"t": 0.5, "d": 6.121, "text": "Inside the block, attention splits each token into 2 halves, one for each head."}, {"t": 7.371, "d": 5.712, "text": "The reshape of Jack gives head 1 both halves of token 1, and nothing crashes."}, {"t": 13.834, "d": 4.864, "text": "So reshape first, and then swap the axes: each head gets half of each token."}], "rule": ["warn", "Rule", "A right shape does not prove right data. Test the values too."]}, {"dur": 17.642, "beats": [{"t": 0.5, "d": 4.634, "text": "Then the block adds its result to its input, so the input stays."}, {"t": 5.884, "d": 3.473, "text": "Before each half, a norm keeps the numbers in a stable range."}, {"t": 10.106, "d": 6.236, "text": "The feed-forward network holds 176 million numbers per layer, and attention only 42 million."}], "rule": ["insight", "Key idea", "Each layer adds a small change, and the input stays."]}, {"dur": 15.435, "beats": [{"t": 0.5, "d": 4.82, "text": "The first softmax sits inside attention, and it weighs the earlier tokens."}, {"t": 6.07, "d": 4.013, "text": "The second one stands at the end, and it gives the odds of the next token."}, {"t": 10.833, "d": 3.303, "text": "Temperature changes only the second one, and attention stays the same."}], "rule": ["tip", "Tip", "Temperature changes softmax 2 only. Attention stays the same."]}, {"dur": 18.53, "beats": [{"t": 0.5, "d": 4.289, "text": "One problem is left: attention alone does not see the order of the words."}, {"t": 5.539, "d": 4.584, "text": "RoPE turns each query and key by an angle that grows with the position."}, {"t": 10.874, "d": 6.357, "text": "So positions 5 and 3 score the same as 105 and 103: only the distance counts."}], "rule": ["next", "Next", "In the next attention code that you read, check the order of the reshape and the swap."]}]} };
  window.LESSON_STAGE = keep;
})();

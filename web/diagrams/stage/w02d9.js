/* w02d9: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d9 · One decoder block, with shapes: the stage is the map of the page. Eight steps, with the names and the order of the eight
   parts (content/w02d9.tour.json). Wide: token ids -(U)-> embedding table -(U)-> block -(V)-> output head -(V)-> next token.
   One place on the U line of the block shows what is inside it in that step: 2 heads, a chart of parameters, softmax 1 or a clock (RoPE).
   MAP gives each beat its drawing: [kind, state]. The bars of the next token are illustrative: the tiny model has random weights. */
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
  var STEPS = ['The code runs, and learns nothing', 'Same shape, wrong numbers', 'Scores that add up to one', 'Add, normalize, then widen', 'Two softmaxes', 'Order, by rotation', 'Four tests for one block', 'When do you need this?']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var MAP = [[[0, 0], [0, 1], [0, 2], [0, 3]], [[1, 0], [1, 1], [1, 2]], [[3, 0], [3, 0]], [[2, 0], [2, 1], [2, 2]], [[3, 1], [3, 2]], [[4, 0], [4, 1], [4, 2]], [[1, 1], [1, 2], [3, 0]], [[0, 1], [2, 2], [1, 2]]];
  var NB = MAP.map(function (m) { return m.length; });
  var HOT = [[[], ['te', 'eb'], ['eb', 'bh'], ['bh', 'ho']], [['in'], ['in'], ['in']], [['eb', 'bh'], ['eb'], ['in']], [['in'], ['ho'], ['ho']], [[], ['in'], ['in']]];
  var HI = [[['blk'], ['emb'], ['blk'], ['head']], [['blk'], [], []], [['blk'], ['blk'], ['ex']], [['ex'], ['odds'], ['odds']], [['blk'], ['ex'], ['ex']]];
  var BARS = [{ label: 'id 7', p: .41, t: '' }, { label: 'id 2', p: .22, t: '' }, { label: 'id 4', p: .12, t: '' }];

  function scene(s, b, phone) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var step = s, name = STEPS[s].t, beat = b, q = MAP[s][b]; s = q[0]; b = q[1];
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
      (s === 3 ? D.PairGrid({ x: F.grid[0], y: F.grid[1], n: 3, c: 16, mask: true, row: 2, highlight: hi.ex, enter: now(0) && !(step === 2 && beat) }) : '') +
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
      over += say(step ? 'Do I need this?' : 'It runs, but it learns nothing.', 0);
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
      label: 'The map of the lesson. ' + name + '. Three token ids go through an embedding table, a decoder block and an output head to the odds of the next token. ' +
        ['The shape is (3,), then (3, 8) before and after the block, then (3, 10).', 'Inside the block, a wrong reshape gives head 1 both halves of token 1. The right one gives each head half of each token.', 'The block adds its result to its input. The feed-forward network holds 176 million numbers, and attention 42 million.', 'Softmax 1 is inside the block, over the earlier tokens. Softmax 2 is at the end, over the vocabulary.', 'A clock, RoPE, turns the queries and keys, so the score depends only on the distance.'][s] };
  }
  window.LESSON_STAGE = { id: 'w02d9', title: 'One decoder block, with shapes', level: 'Intermediate',
    legend: [['token ids', '#f3b47f'], ['token vectors', '#5d5466', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: NB, scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d9"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.105, "beats": [{"t": 0.5, "d": 3.307, "text": "Jack follows 3 token ids from the start to the end."}, {"t": 4.557, "d": 3.247, "text": "A lookup in the embedding table gives each token 8 numbers."}, {"t": 8.554, "d": 3.323, "text": "The block takes this table, and a table of the same size leaves it."}, {"t": 12.627, "d": 3.178, "text": "The output head makes 10 scores from each row."}], "rule": ["insight", "Key idea", "A block keeps the shape, so blocks stack like train cars."]}, {"dur": 14.81, "beats": [{"t": 0.5, "d": 3.013, "text": "The table moves into the block and splits into 2 heads."}, {"t": 4.263, "d": 5.226, "text": "With a direct reshape, head 1 holds 1a, 1b and 2a."}, {"t": 10.239, "d": 3.27, "text": "With a reshape and a swap, it holds 1a, 2a and 3a."}], "rule": ["warn", "Rule", "A right shape does not prove right data. Test the values too."]}, {"dur": 12.465, "beats": [{"t": 0.5, "d": 5.116, "text": "In the block, each head fills a small grid: one cell for each pair of tokens."}, {"t": 6.366, "d": 4.799, "text": "The cells of later tokens stay closed, and softmax 1 works along each row."}], "rule": ["insight", "Key idea", "One row is one token. Its parts say how much it takes from each earlier token."]}, {"dur": 13.571, "beats": [{"t": 0.5, "d": 4.112, "text": "The input goes past attention, and the add brings both together."}, {"t": 5.362, "d": 2.451, "text": "A norm stands in front of each half of the block."}, {"t": 8.563, "d": 3.708, "text": "Two bars show one layer of Llama: attention is the short one."}], "rule": ["insight", "Key idea", "Each layer adds a small change, and the input stays."]}, {"dur": 10.823, "beats": [{"t": 0.5, "d": 4.906, "text": "At the end, softmax 2 turns the scores into the odds of the next token."}, {"t": 6.156, "d": 3.366, "text": "Temperature sits here, far away from the grid in the block."}], "rule": ["tip", "Tip", "Temperature changes softmax 2 only. Attention stays the same."]}, {"dur": 14.409, "beats": [{"t": 0.5, "d": 2.963, "text": "Two sentences with the same three words arrive at the block."}, {"t": 4.213, "d": 3.537, "text": "RoPE turns the queries and the keys like the hand of a clock."}, {"t": 8.5, "d": 4.609, "text": "Tokens at 105 and 103 now score like tokens at 5 and 3."}], "rule": ["next", "Rule", "Only the distance between two tokens counts, not their places."]}, {"dur": 14.476, "beats": [{"t": 0.5, "d": 4.178, "text": "One known half goes into the block, and the first test looks for it in head 1."}, {"t": 5.428, "d": 2.764, "text": "After the repair, the half is at its place."}, {"t": 8.942, "d": 4.234, "text": "Then two more tests check the grid: the sum of a row, and the closed cells."}], "rule": ["tip", "Rule", "Test on three tokens before you train on millions."]}, {"dur": 14.776, "beats": [{"t": 0.5, "d": 4.367, "text": "With an API, you see only the two ends: tokens in, tokens out."}, {"t": 5.617, "d": 3.23, "text": "On your own server, the size of each layer decides the memory."}, {"t": 9.597, "d": 3.879, "text": "When you change the code, open the block and test each head."}], "rule": ["next", "Next", "In the next attention code that you read, check the reshape and the swap."]}]} };
  window.LESSON_STAGE = keep;
})();

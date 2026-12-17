/* w07d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w07d6 · Evaluating RAG: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   One zigzag chain: Customer -(U, 10 cells)-> Search (a vector store) -(V, 14)-> LLM -(U, 10)-> Answer (a form).
   Each half gets its own score below it, on the U line: Search -(U, 8)-> the top 4 chunks (a table), and
   Answer -(U, 8)-> a pair of scales (faithfulness). In step 4 a gate (MIN_SCORE) sits halfway along the V link (7 cells a side).
   In step 5 an LLM that writes questions stands where the customer stood, fed by your chunks on the U line.
   Step 4 ("Read the two scores") is the one flat step: a Flowchart (grid: false). Two questions in a row give
   four outcomes (3 or more branches), which iso pills cannot show as clearly.
   The search and the answer mirror each other about x = 0. The column on the right lists numbers and rules (x 300), and
   the customer's bubble mirrors it top left (x -300); the notes stand on the centre line, one over the chain, one below.
   The viewBox sits 4 px left of that line, so the name of your chunks (step 6) stays 6 px inside the stage.
   Each step is a run of beats (content/w07d6.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    cust: G.person(-308, -56), wr: G.model(-308, -56), docs: G.docs(-392, -98), vdb: G.vdb(-168, 14), gate: G.gate(-70, -35),
    model: G.model(28, -84), form: G.form(168, -14), tab: G.table(-56, 70, 4, 2), scal: G.scales(280, 42)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var TOP2 = { x: 0, y: -126 }, LOW = { x: 0, y: 155 }, COL = 300, BUB = { x: -COL, y: -150 };
  var STEPS = [
    { t: 'Two halves, two scores', short: 'Four numbers', sec: 0 },
    { t: 'Four retrieval numbers', short: 'Faithful', sec: 1 },
    { t: 'Faithful and correct', short: 'Two scores', sec: 2 },
    { t: 'Read the two scores', short: 'Threshold', sec: 3 },
    { t: 'The score threshold', short: 'Your chunks', sec: 4 },
    { t: 'A bigger set from your chunks', short: '', sec: 5 }
  ];
  var NB = [3, 3, 3, 4, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['cv', 'vm', 'mf'], ['cv', 'vm'], ['vt', 'fs']], [['cv'], ['vt'], ['vt']], [['mf'], ['fs'], []], [['vt', 'fs'], ['fs'], ['vt'], ['fs']],
    [['vg'], ['cv', 'vg'], []], [['dw'], ['wv'], ['vt']]];
  var HI = [[[], ['vdb', 'model'], ['tab', 'scal']], [['vdb'], ['tab'], ['tab']], [['form'], ['scal'], ['form']], [['tab', 'scal'], ['model'], ['vdb'], ['model']],
    [['gate'], ['gate'], []], [['wr'], ['wr'], ['tab']]];

  // Step 4, flat: read the two scores of a case. Retrieval first, then the answer: four outcomes.
  var FLOW = {
    idp: 'fe',
    nodes: [
      { id: 'r', kind: 'ask', x: -4, y: -122, text: 'Retrieval good?' },
      { id: 'a1', kind: 'ask', x: -224, y: -14, text: 'Answer good?' },
      { id: 'a2', kind: 'ask', x: 216, y: -14, text: 'Answer good?' },
      { id: 'k', kind: 'end', x: -340, y: 104, text: 'Keep it as a regression guard', mat: 'green', maxW: 130 },
      { id: 'p', kind: 'end', x: -108, y: 104, text: 'Fix the prompt\nor the model', mat: 'purple', maxW: 130 },
      { id: 'h', kind: 'end', x: 100, y: 104, text: 'Hidden failure:\nfrom memory', mat: 'red', maxW: 130 },
      { id: 's', kind: 'end', x: 332, y: 104, text: 'Fix search first', mat: 'red', maxW: 130 }
    ],
    edges: [
      { from: 'r', to: 'a1', label: 'yes' }, { from: 'a1', to: 'k', label: 'yes' }, { from: 'a1', to: 'p', label: 'no' },
      { from: 'r', to: 'a2', label: 'no' }, { from: 'a2', to: 's', label: 'no' }, { from: 'a2', to: 'h', label: 'yes' }
    ]
  };
  var FLOW_UPTO = [1, 2, 4, 5], FLOW_HOT = [['k'], ['p'], ['s'], ['h']];
  var FLOW_DIM = [['p', 'a2', 'h', 's'], ['a2', 'h', 's'], ['h'], []];
  var FLOW_RUN = [[0, 1], [0, 2], [3, 4], [3, 5]];  // the edges a score packet runs in each beat
  function flow(b) {
    var o = Object.assign({ upto: FLOW_UPTO[b], hot: FLOW_HOT[b], dim: FLOW_DIM[b] }, FLOW);
    var over = '<g class="' + (b === 0 ? 'ido-enter' : '') + '">' + P({ x: -274, y: -166, text: 'each case: a retrieval score and an answer score', tone: 'sand' }) + '</g>';
    if (b === 3) over += '<g class="ido-enter">' + P({ x: -4, y: 160, text: 'unsure? start with retrieval: cheaper, often the real cause', tone: 'mint' }) + '</g>';
    var pk = '', anims = [];
    FLOW_RUN[b].forEach(function (e, i) { pk += K({ id: 'f' + i, kind: 'mine' }); anims.push(['fe' + e, 'f' + i, { duration: 1100, delay: i * 1100 }]); });
    return { grid: false, links: '', ents: D.Flowchart(o), packets: pk, over: over, anims: anims,
      label: 'A flowchart for one case. First question: is retrieval good? Then: is the answer good? Both good: keep the case as a regression guard. Retrieval good and answer bad: fix the prompt or the model. Retrieval bad and answer bad: fix search first. Retrieval bad and answer good: a hidden failure, the model answered from memory.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 3) return flow(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var syn = s === 5, thr = s === 4, src = syn ? O.wr : O.cust;
    var hasScores = s > 0 || at(2), dimAns = syn, dimRet = thr;
    var L = {};
    L.cv = D.Connect(src, O.vdb, { id: syn ? 'wv' : 'cv', variant: v(syn ? 'wv' : 'cv') });
    if (thr) {
      L.vg = D.Connect(O.vdb, O.gate, { id: 'vg', variant: v('vg') });
      L.gm = D.Connect(O.gate, O.model, { id: 'gm', variant: at(1) && b < 2 ? 'cut' : v('gm') });
    } else L.vm = D.Connect(O.vdb, O.model, { id: 'vm', variant: syn ? 'off' : v('vm') });
    L.mf = D.Connect(O.model, O.form, { id: 'mf', variant: syn ? 'off' : v('mf') });
    if (syn) L.dw = D.Connect(O.docs, O.wr, { id: 'dw', variant: v('dw') });
    if (hasScores) {
      L.vt = D.Connect(O.vdb, O.tab, { id: 'vt', variant: dimRet ? 'off' : v('vt') });
      L.fs = D.Connect(O.form, O.scal, { id: 'fs', variant: dimAns || dimRet ? 'off' : v('fs') });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the answer form: grey lines, then two claims with their marks
    var claims = s === 2 || s === 3;
    var rows = claims ? [{ label: '$10,000', mark: s === 3 || at(1) ? 'ok' : null }, { label: '30 days', mark: s === 3 || at(1) ? 'bad' : null }] : [{}, {}, { short: true }];
    // the top 4 chunks: green = a right chunk, red = a wrong one
    var status = s === 1 ? (at(1) ? ['bad', 'ok', 'bad', 'bad'] : ['', '', '', '']) : s === 2 || s === 3 ? ['ok', 'bad', 'bad', 'bad']
      : syn ? (at(2) ? ['ok', 'ok', 'bad', 'ok'] : ['', '', '', '']) : ['', '', '', ''];
    var ents =
      (syn ? D.Docs({ x: O.docs.x, y: O.docs.y, count: 4, highlight: hi.docs }) : '') +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb }) +
      (thr ? D.Gate({ x: O.gate.x, y: O.gate.y, state: at(1) && b < 2 ? 'closed' : 'open', enter: now(0) }) : '') +
      D.Model({ x: O.model.x, y: O.model.y, mat: 'purple', highlight: hi.model, dim: dimAns }) +
      D.Form({ x: O.form.x, y: O.form.y, title: claims ? 'claims' : 'answer', rows: rows, highlight: hi.form, dim: dimAns }) +
      (hasScores ? D.Table({ x: O.tab.x, y: O.tab.y, rows: 4, cols: 2, status: status, highlight: hi.tab, dim: dimRet, enter: s === 0 && now(2) }) +
        D.Scales({ x: O.scal.x, y: O.scal.y, tilt: s === 2 && at(1) ? 1 : 0, left: 'green', right: 'orange', highlight: hi.scal, dim: dimAns || dimRet, enter: s === 0 && now(2) }) : '') +
      (syn ? D.Model({ x: O.wr.x, y: O.wr.y, mat: 'blue', highlight: hi.wr, enter: now(0) }) : D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }));
    // name pills
    var pill = function (o, text, key, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || (hi[key] ? 'mint' : 'plain') }); };
    var over = (syn ? P({ x: O.wr.x + 88, y: O.wr.y - 36, text: 'LLM: writes questions', tone: 'violet' }) + pill(O.docs, 'your chunks', 'docs') : pill(O.cust, 'Customer', 'cust')) +
      // the VectorDB drawing reaches about 10 px lower than geo.under allows for: its name goes 10 px lower
      P({ x: O.vdb.x, y: G.under(O.vdb), text: 'search', tone: hi.vdb ? 'mint' : 'plain' }) + pill(O.model, dimAns ? 'not needed here' : 'LLM', 'model', dimAns ? 'plain' : null) + pill(O.form, claims ? 'claims in the answer' : 'answer', 'form');
    if (hasScores) {
      over += pill(O.tab, syn ? 'recall@4 on your set' : 'retrieval: top 4 chunks', 'tab');
      over += pill(O.scal, 'answer: faithfulness', 'scal');
    }
    if (thr) over += P({ x: -122, y: -78, text: 'MIN_SCORE', tone: 'violet' });
    var pk = '', anims = [];
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var col = function (items, k, from) {
      var out = '';
      items.forEach(function (t, i) { out += P({ x: COL, y: -150 + ((from || 0) + i) * 30, text: t[0], tone: t[1] }); });
      return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + out + '</g>';
    };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += S({ x: BUB.x, y: BUB.y, text: 'I paid at 9 pm. Is it late?', from: 'person', tail: 'bl', max: 180, enter: now(0) });
      if (at(1)) over += col([['search: misses the right chunk', 'danger'], ['the LLM: misuses a good chunk', 'danger']], 1);
      if (at(2)) over += note(LOW, 'retrieval: scored on the chunks · answers: on the final text', 'mint', 2);
      if (now(0)) { go('cv', 'q', 'req', { duration: 1200 }); go('vm', 'c', 'msg', { duration: 1200, delay: 1200 }); go('mf', 'a', 'back', { duration: 1200, delay: 2400 }); }
      if (now(1)) { go('cv', 'q', 'req', { duration: 1200 }); go('vm', 'c', 'msg', { duration: 1200, delay: 1200 }); }
      if (now(2)) { go('vt', 'r', 'mine'); go('fs', 'f', 'mine'); }
    }
    if (s === 1) {
      over += S({ x: BUB.x, y: BUB.y, text: 'I paid at 9 pm. Is it late?', from: 'person', tail: 'bl', max: 180 });
      over += note(TOP2, 'needs 2 chunks: After the cutoff · On-time rule', 'sand', 0);
      if (at(1)) over += col([['hit@4 = 1', 'mint'], ['recall@4 = 1/2', 'sand']], 1);
      if (at(2)) {
        over += col([['precision@4 = 1/4', 'sand'], ['reciprocal rank = 1/2', 'sand']], 2, 2);
        over += note(LOW, 'no chat model, no judge: exact and the same every time', 'mint', 2);
      }
      if (now(0)) go('cv', 'q', 'req');
      if (now(1) || now(2)) go('vt', 'r', 'mine');
    }
    if (s === 2) {
      over += S({ x: BUB.x, y: BUB.y, text: 'How far ahead can I schedule, and how much at once?', from: 'person', tail: 'bl', max: 190, enter: now(0) });
      over += note(TOP2, 'split the answer into claims · check each against the chunks', 'sand', 0);
      if (at(1)) over += col([['$10,000 per payment: in Limits', 'mint'], ['30 days ahead: in no chunk', 'danger'], ['faithfulness = 1/2', 'sand']], 1);
      if (at(2)) over += note(LOW, 'correctness: includes_facts, a code check with no model call', 'violet', 2);
      if (now(0)) go('mf', 'a', 'back');
      if (now(1)) go('fs', 'f', 'mine');
    }
    if (thr) {
      over += note(TOP2, 'MIN_SCORE: the lowest score that still counts', 'violet', 0);
      if (at(1)) over += S({ x: BUB.x, y: BUB.y + 30, text: 'What is the weather tomorrow?', from: 'person', tail: 'bl', max: 180, enter: now(1) });
      if (at(1)) over += col([['too high: real questions refused', 'danger'], ['too low: off-topic answered', 'danger']], 1);
      if (at(2)) {
        over += col([['pick where both counts are fine', 'mint']], 2, 2);
        over += note(LOW, 'one search per case · each threshold tried on the saved scores', 'mint', 2);
      }
      if (now(0)) go('vg', 'c', 'msg');
      if (now(1)) { go('cv', 'q', 'req', { duration: 1200 }); go('vg', 'c', 'msg', { duration: 1100, delay: 1200 }); }
    }
    if (syn) {
      over += note(TOP2, 'the label: the chunk that your code picked', 'violet', 0);
      if (at(1)) over += col([['dropped: copies 4 words in a row', 'danger'], ['dropped: duplicates', 'danger'], ['dropped: broken replies', 'danger']], 1);
      if (at(2)) over += note(LOW, 'split by chunk: tune on one half, report on the other', 'mint', 2);
      if (now(0)) { go('dw', 'c', 'msg', { duration: 1100 }); go('wv', 'q', 'req', { duration: 1200, delay: 1100 }); }
      if (now(1)) go('wv', 'q', 'req');
      if (now(2)) go('vt', 'r', 'mine');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A RAG bot on an isometric floor. A customer question goes to search, search sends the top chunks to the LLM, and the LLM writes the answer. Under search, a table of the top 4 chunks scores retrieval. Under the answer, a pair of scales scores faithfulness. In step 4 a gate for MIN_SCORE sits between search and the LLM. In step 5 an LLM writes questions from your chunks.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ret = s === 0 ? (b < 2 ? ['Not measured yet', 'warn'] : ['Its own score', 'good']) : s === 1 ? (b < 1 ? ['2 chunks needed', 'warn'] : ['1 of 2 needed chunks', 'warn'])
      : s === 2 ? ['Limits only: 1 of 2', 'bad'] : s === 3 ? ['Scored per case', 'good'] : s === 4 ? (b < 1 ? ['Depends on MIN_SCORE', 'warn'] : b < 2 ? ['No chunk clears it', 'bad'] : ['Swept on saved scores', 'good'])
      : (b < 2 ? ['Questions from your chunks', 'good'] : ['Recall@4 on the new set', 'good']);
    var ans = s === 0 ? (b < 2 ? ['Not measured yet', 'warn'] : ['Its own score', 'good']) : s === 1 ? ['No model call needed', 'good']
      : s === 2 ? (b < 1 ? ['Checking each claim', 'warn'] : ['1 of 2 claims backed', 'bad']) : s === 3 ? ['Scored per case', 'good']
      : s === 4 ? (b < 1 ? ['Gets only what passes', 'warn'] : b < 2 ? ['A refusal, no model call', 'warn'] : ['Answer hits counted', 'good']) : ['Not needed for this set', 'good'];
    var fix = s === 0 ? (b < 1 ? ['Unknown', 'warn'] : b < 2 ? ['Search or the LLM?', 'warn'] : ['The two scores tell', 'good']) : s === 1 ? ['Search, if recall is low', 'warn']
      : s === 2 ? ['Search first: a chunk is missing', 'bad'] : s === 3 ? [['Neither: keep it', 'good'], ['The prompt or the LLM', 'warn'], ['Search, first', 'bad'], ['Hidden: from memory', 'bad']][b]
      : s === 4 ? (b < 2 ? ['A threshold set by guess', 'bad'] : ['The value from the sweep', 'good']) : (b < 1 ? ['A wide margin', 'warn'] : b < 2 ? ['Copies dropped', 'good'] : ['Split by chunk', 'good']);
    return [['Did search find the chunks?', ret[0], ret[1]], ['Is the answer backed?', ans[0], ans[1]], ['Which half to fix?', fix[0], fix[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w07d6', title: 'Evaluating RAG', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['chunk', '#efb041', 1], ['answer', '#9fd28f'], ['score', '#b79ce6']],
    viewBox: [-444, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w07d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.457, "beats": [{"t": 0.5, "d": 6.413, "text": "A question goes to search, and search returns the top chunks. Then the model writes the answer from them."}, {"t": 7.663, "d": 7.014, "text": "A RAG bot can fail in two places. Search can miss the right chunk, or the model can misuse a good one."}, {"t": 15.427, "d": 5.73, "text": "So score each half on its own: retrieval on the chunks, and answers on the final text."}], "rule": ["insight", "Key idea", "Score retrieval first. If search misses the right chunk, the answer scores mean little."]}, {"dur": 25.06, "beats": [{"t": 0.5, "d": 5.592, "text": "The 9 pm question needs two chunks: After the cutoff, and On-time rule."}, {"t": 6.842, "d": 8.779, "text": "The top 4 hold only On-time rule, at rank 2. So hit@4 is 1, and recall@4 is 1/2."}, {"t": 16.371, "d": 7.389, "text": "Precision@4 is 1/4, and the reciprocal rank is 1/2. No chat model ran for any of it."}], "rule": ["tip", "Tip", "Name chunks by file and heading. Chunk numbers change when you re-chunk."]}, {"dur": 21.365, "beats": [{"t": 0.5, "d": 4.852, "text": "Faithfulness splits the answer into claims, and it checks each claim against the chunks."}, {"t": 6.102, "d": 8.124, "text": "$10,000 per payment is in the Limits chunk. 30 days ahead is in no chunk. So faithfulness is 1/2."}, {"t": 14.976, "d": 5.088, "text": "Correctness is a separate check. Your code looks for each expected fact in the answer."}], "rule": ["warn", "Watch out", "A $25 fee quoted for the $30 late fee passes faithfulness, because both numbers are in the docs."]}, {"dur": 25.267, "beats": [{"t": 0.5, "d": 6.793, "text": "Put the two scores of each case side by side. When both are good, keep the case as a regression guard."}, {"t": 8.043, "d": 2.969, "text": "Retrieval good, answer bad: fix the prompt or the model."}, {"t": 11.762, "d": 6.472, "text": "Retrieval bad, answer bad: fix search first. No prompt can use a chunk that the model never saw."}, {"t": 18.984, "d": 4.983, "text": "Retrieval bad, answer good: the model answered from memory. This is a hidden failure."}], "rule": ["insight", "Key idea", "When you are unsure, start with retrieval. It is cheaper to measure, and it is often the real cause."]}, {"dur": 21.133, "beats": [{"t": 0.5, "d": 4.648, "text": "MIN_SCORE is the lowest similarity score that a chunk can have and still count."}, {"t": 5.898, "d": 7.675, "text": "Set it too high, and real questions get no chunks. Set it too low, and off-topic questions get weak chunks."}, {"t": 14.323, "d": 5.51, "text": "A sweep tries many values on the saved scores. Pick the value where both counts are acceptable."}], "rule": ["tip", "Tip", "Run the sweep again after every change to retrieval."]}, {"dur": 18.377, "beats": [{"t": 0.5, "d": 6.448, "text": "An LLM writes a few questions for each chunk. Your code knows the label, because it picked the chunk."}, {"t": 7.698, "d": 4.125, "text": "Filters drop broken replies, duplicates and questions that copy the chunk."}, {"t": 12.573, "d": 4.504, "text": "Split the set by chunk. Tune on one half, and report on the other."}], "rule": ["next", "Next", "Lesson 60: Build: eval suite for your bot puts every piece of the Evals section into one eval suite for your bot."]}]} };
  window.LESSON_STAGE = keep;
})();

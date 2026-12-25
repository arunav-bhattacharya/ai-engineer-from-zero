/* The concept video of w06d2: one beat of the story as an isometric scene.
   The story continues the lesson stage, so this file holds a copy of the stage scene (redo/site/scenes/w06d2.js,
   copied as it is) and a small wrapper. "parts" of a beat names the stage picture: {"s": step, "b": beat}. The
   wrapper adds the notes of the story in free places under the stage parts, and the chat bubbles.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py) and returns a scene for IsoDiagram.Stage. */
/* w06d2 · Reranking: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub: Customer -(-V, 8 cells)-> App, App -(U, 8)-> LLM.
   The search runs up the -U line: App -(-U, 7)-> Reranker (a funnel) -(-U, 8)-> Hybrid search.
   The reranker appears in step 2; before it, App -> Hybrid search is one straight link through its node.
   In steps 4 and 5 a side object hangs off the reranker on the -V line (8 cells): a hosted API, then the chat model.
   The objects sit 2 cells left of the first pass, so that the span from the search to the customer is centred.
   The two bubbles are a mirror pair about the centre, and the notes stand in two columns at the same distance
   either side (an odd note goes to the right, the side with fewer objects, or on the centre line at the bottom).
   Each step is a run of beats (content/w06d2.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(56, 0), cust: G.person(168, -56), llm: G.model(168, 56),
    rr: G.funnel(-42, -49), vdb: G.vdb(-154, -105), api: G.globe(-154, 7), judge: G.model(-154, 7)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 300, y: -144 }, BOT_SAY = { x: -300, y: -144, tail: 'br' }, ASIDE = { x: 324, y: -50 }, VEC = { x: -126, y: -160 }, SIDE = { x: -154, y: 90 },
    TOP = { x: 40, y: -125 }, LEFT_U = { x: -310, y: -80 }, LEFT_D = { x: -310, y: 30 }, LOW = { x: 40, y: 132 },
    TR = { x: 290, y: -150 }, LOW_L = { x: -250, y: 132 };
  var NL0 = { x: -300, y: -150 }, NR0 = { x: 300, y: -150 }, NL1 = { x: -310, y: -94 }, NR1 = { x: 310, y: -94 }, BC = { x: 0, y: 124 },
    WL = { x: -280, y: -150 }, WR = { x: 280, y: -150 };  // mirror columns (row 1 under the bubbles), the centre line, and a pair for wide notes
  var NAMES = { app: 'Your app', cust: 'Customer', llm: 'LLM', rr: 'Reranker', vdb: 'Hybrid search', api: 'Hosted reranker', judge: 'Chat model as judge' };
  var STEPS = [
    { t: 'Rank 6 is as bad as not found', short: 'Two stages', sec: 0 },
    { t: 'Retrieve wide, then rerank', short: 'Cross-encoder', sec: 0 },
    { t: 'A cross-encoder reads both together', short: 'Rent one', sec: 1 },
    { t: 'Rent one, or run one', short: 'Chat model', sec: 2 },
    { t: 'The chat model can judge too', short: 'The pool', sec: 3 },
    { t: 'The reranker sees only the pool', short: '', sec: 4 }
  ];
  var NB = [4, 3, 4, 3, 4, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['av'], ['al'], ['ca']], [['rv'], [], ['ar', 'al']], [[], [], [], []], [['rs'], ['rs'], []],
    [['rs'], ['rs'], ['rs'], ['ar', 'al', 'ca']], [['rv'], [], []]];
  var HI = [[['cust'], ['vdb'], ['llm'], ['cust']], [['rr'], ['rr'], ['rr', 'llm']], [['vdb'], ['rr'], ['rr'], ['rr']], [['api'], ['api'], ['api']],
    [['judge'], ['judge'], ['judge'], ['llm']], [['vdb'], ['rr'], ['vdb']]];

  // Step 3 is about when each model runs: a sequence (flat, no floor). Ahead of time, then at question time.
  function encSeq(b) {
    var Q = { x: 0, y: -172, w: 600, row: 34, idp: 'eq', upto: [1, 2, 5, 5][b], hot: [0, 2, 3, 2][b],
      hiActors: b === 0 ? ['bi'] : ['cross'],
      actors: [{ id: 'app', name: 'Your app', mat: 'blue' }, { id: 'bi', name: 'Bi-encoder', mat: 'purple' }, { id: 'cross', name: 'Cross-encoder', mat: 'green' }],
      phases: [{ at: 0, label: 'ahead of time' }, { at: 1, label: 'at question time' }],
      msgs: [{ from: 'app', to: 'bi', text: 'each chunk, apart: a vector' },
        { from: 'app', to: 'bi', text: 'the question: a vector' },
        { from: 'app', to: 'cross', text: 'question + R02 chunk, together' },
        { from: 'cross', to: 'app', text: 'one score: 9.4 (made up)', reply: true },
        { from: 'app', to: 'cross', text: 'question + R01 chunk, together' },
        { from: 'cross', to: 'app', text: 'one score: 1.2 (made up)', reply: true }] };
    var over = b >= 3 ? '<g class="' + (b === 3 ? 'ido-enter' : '') + '">' + P({ x: 0, y: 152, text: 'one model run per pair: 10,000 sentences, 65 hours vs 5 seconds', tone: 'danger' }) + '</g>' : '';
    var pk = '', anims = [], go = function (k, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push(['eq' + k, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (b === 0) { go(0, 'c', 'msg'); go(1, 'q', 'req', { delay: 1100 }); }
    if (b === 1) go(2, 'p', 'req');
    if (b === 2) { go(3, 's', 'back'); go(4, 'p2', 'req', { delay: 1100 }); go(5, 's2', 'back', { delay: 2200 }); }
    return { grid: false, links: '', ents: D.Sequence(Q), packets: pk, over: over, anims: anims,
      label: 'A sequence diagram. Ahead of time, the bi-encoder turns each chunk into a vector. At question time it turns the question into a vector. The cross-encoder reads the question and one chunk together and gives one score: 9.4 for R02 and 1.2 for R01 (made-up numbers). One model run per pair: 10,000 sentences take about 65 hours, against 5 seconds.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 2) return encSeq(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasRr = s >= 1, side = s === 3 ? 'api' : s === 4 ? 'judge' : null;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (hasRr) {
      L.ar = D.Connect(O.app, O.rr, { id: 'ar', heads: 'both', variant: v('ar') });
      L.rv = D.Connect(O.rr, O.vdb, { id: 'rv', heads: 'both', variant: v('rv') });
    } else {
      L.av = D.Connect(O.app, O.vdb, { id: 'av', heads: 'both', variant: v('av') });
    }
    if (side) L.rs = D.Connect(O.rr, O[side], { id: 'rs', heads: 'both', variant: v('rs') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var vague = s === 0 && b >= 2, fallback = s === 4 && b >= 2;
    var out = !hasRr ? 0 : (s === 1 && b < 2) ? 0 : 4;
    var ents =
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: (s === 0 && b >= 1) || s === 5 ? ['#f3b47f'] : null }) +
      (hasRr ? D.Funnel({ x: O.rr.x, y: O.rr.y, in: 7, out: out, highlight: hi.rr, enter: s === 1 && b === 0 }) : '') +
      (side === 'api' ? D.Globe({ x: O.api.x, y: O.api.y, highlight: hi.api, enter: b === 0 }) : '') +
      (side === 'judge' ? D.Model({ x: O.judge.x, y: O.judge.y, mat: fallback && b === 2 ? 'orange' : 'violet', highlight: hi.judge, enter: b === 0 }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: vague ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      if ((k === 'rr' && !hasRr) || ((k === 'api' || k === 'judge') && side !== k)) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: where.tail || 'bl', max: where.max || 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    var Q = 'Can I get my money back if a payment fails?';
    if (s === 0) {
      over += say(CUST_SAY, Q, 'ask', 0);
      if (at(1)) over += note(NL1, 'failed-payments.md: rank 6', 'violet', 1);
      if (at(2)) over += note(NR1, 'the LLM gets only the top 4', 'danger', 2);
      if (at(3)) over += say(BOT_SAY, 'A vague reply about refunds.', 'bad', 3);
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('av', 'q', 'req', { duration: 1200 }); go('av', 'r', 'msg', { duration: 1200, back: true, delay: 1200 }); }
      if (now(2)) go('al', 'p', 'msg');
      if (now(3)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 1) {
      over += say(CUST_SAY, Q, 'ask', -1);
      over += note(NL1, 'pool: top 20 from search', 'violet', 0);
      if (at(1)) over += note(NR1, 'score each chunk again, carefully', 'sand', 1);
      if (at(2)) over += note(BC, 'best 4: failed-payments.md is 1st', 'mint', 2);
      if (at(2)) over += say(BOT_SAY, 'Here is what happens when a payment fails.', 'good', 2);
      if (now(0)) go('rv', 'pool', 'heavy', { back: true });
      if (now(2)) { go('ar', 'b4', 'msg', { duration: 1000, back: true }); go('al', 'p', 'msg', { duration: 1000, delay: 1000 }); }
    }
    if (s === 2) {
      over += note(VEC, 'bi-encoder: apart, ahead of time', 'violet', 0);
      if (at(1)) over += note(LEFT_D, 'cross-encoder: question + chunk, together', 'sand', 1);
      if (at(2)) over += note(TOP, 'R02 question: R02 9.4 · R01 1.2 (made up)', 'mint', 2);
      if (at(3)) over += note(LOW, '10,000 sentences: 65 hours vs 5 seconds', 'danger', 3);
    }
    if (s === 3) {
      over += note(SIDE, 'Cohere · Voyage AI', 'plain', 0);
      if (at(1)) over += note(WL, 'rerank-3: $0.86 per 1,000 questions (example)', 'sand', 1);
      if (at(2)) over += note(WR, 'a score of 0.8 is not 80 percent', 'danger', 2);
      if (now(0)) { go('rs', 'p', 'msg', { duration: 1100 }); go('rs', 's', 'back', { duration: 1100, back: true, delay: 1100 }); }
      if (now(1)) go('rs', 'c', 'msg', { duration: 1100 });
    }
    if (s === 4) {
      over += note(NL0, 'score each passage from 0 to 10', 'sand', 0);
      if (at(1)) over += note(SIDE, '{"p0": 7, "p1": 0}', 'mint', 1);
      if (at(2)) over += S({ x: -306, y: -25, text: 'Sure! Passage p2 looks best to me.', tone: 'bad', tail: 'br', max: 190, enter: now(2) });
      if (at(3)) over += note(NR0, 'no JSON: keep the hybrid order', 'mint', 3);
      if (now(0)) go('rs', 'p', 'msg');
      if (now(1)) go('rs', 'j', 'back', { back: true });
      if (now(2)) go('rs', 'x', 'poison', { back: true });
      if (now(3)) { go('ar', 'b4', 'msg', { duration: 1000, back: true }); go('al', 'p2', 'msg', { duration: 1000, delay: 1000 }); go('ca', 'a', 'back', { duration: 1000, back: true, delay: 2000 }); }
    }
    if (s === 5) {
      over += note(NL0, 'right chunk: rank 35', 'danger', 0);
      if (at(1)) over += note(NR0, 'a pool of 20 never holds rank 35', 'danger', 1);
      if (at(2)) over += note(BC, 'print the pool first, then widen it', 'mint', 2);
      if (now(0)) go('rv', 'pool', 'heavy', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Reranking on an isometric floor. A customer asks your app. From step 2, hybrid search hands a pool of 20 chunks to a reranker, and only the best 4 go to the LLM. Steps 4 and 5 add a hosted reranker and the chat model as a judge.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var where = s === 0 ? (b < 1 ? ['Not searched yet', 'warn'] : ['Rank 6 of the search', 'bad'])
      : s === 1 ? (b < 2 ? ['Rank 6, in the pool of 20', 'warn'] : ['1st after the rerank', 'good'])
      : s === 5 ? ['Rank 35: outside the pool', 'bad'] : ['1st after the rerank', 'good'];
    var gets = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['Top 4, without the answer', 'bad'])
      : s === 1 && b < 2 ? ['Waiting for the rerank', 'warn'] : s === 4 && b >= 2 ? ['Hybrid top 4 (fallback)', 'warn']
      : s === 5 ? ['Top 4, without the answer', 'bad'] : ['Best 4, with the answer', 'good'];
    var who = s === 0 ? ['Nobody yet', 'warn'] : s === 1 ? ['A reranker', 'good'] : s === 2 ? ['A cross-encoder', 'good'] : s === 3 ? ['A hosted API', 'good']
      : s === 4 ? (b < 2 ? ['The chat model', 'good'] : ['Nobody: fallback', 'warn']) : ['A cross-encoder', 'good'];
    return [['Where is the right chunk?', where[0], where[1]], ['What reaches the LLM?', gets[0], gets[1]], ['Who reranks?', who[0], who[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d2', title: 'Reranking', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['chunk list', '#e8834d', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

(function () {
  var D = window.IsoDiagram, P = D.Pill, ST = window.LESSON_STAGE;
  var SLOT = { l: [-300, 132], r: [300, 132], say: [300, -144] };
  window.CONCEPT_VIEWBOX = [-440, -190, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var x = st.parts || {}, sc = ST.scene(x.s || 0, x.b || 0), over = sc.over;
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SLOT[bb[4] || 'say'];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: bb[0] === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 240, enter: st.bubbleNew });
    }
    // a stage beat that is the same as the beat before keeps still: its packets run only when the picture is new
    var same = prev && prev.parts && prev.parts.s === x.s && prev.parts.b === x.b;
    return { links: sc.links, ents: sc.ents, packets: same ? '' : sc.packets, over: over, anims: same ? [] : sc.anims, label: sc.label };
  };
})();

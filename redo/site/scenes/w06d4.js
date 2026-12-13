/* w06d4 · Citations and grounding: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your app is the hub, on the centre line. The two gates are a mirror pair about it, each halfway along a straight
   18-cell chain (9 cells a side, so every arrow draws about 4 cells long and no gate stands against the app):
   the search runs up the -U line: App -(-U, 9)-> Gate 1 -(-U, 9)-> Hybrid search. Chunks come back through gate 1.
   The model runs up the V line: App -(V, 9)-> Gate 2 -(V, 9)-> LLM. The reply comes back through gate 2.
   The customer stands below, on the U line: Customer -(-U, 8 cells)-> App.
   The two bubbles are a mirror pair either side of the app, and the notes stand in pairs on the top row, in the
   bubbles' row when no bubble is up, or alone on the centre line above the app.
   Each step is a run of beats (content/w06d4.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    app: G.app(0, 0), cust: G.person(112, 56), vdb: G.vdb(-252, -126),
    g1: G.gate(-126, -63), g2: G.gate(126, -63), llm: G.model(252, -126)
  };
  // free cells for notes and bubbles (checked against every object's outline)
  var CUST_SAY = { x: 310, y: 0 }, BOT_SAY = { x: -310, y: 0, tail: 'br' },  // a mirror pair either side of the app
    NL = { x: -266, y: -178 }, NR = { x: 266, y: -178 }, TC = { x: 0, y: -120 },  // the top row, and the centre line above the app
    ML = { x: -310, y: 0 }, MR = { x: 310, y: 0 };  // the bubbles' row, for notes when no bubble is up
  var NAMES = { app: 'Your app', cust: 'Customer', vdb: 'Hybrid search', g1: 'Gate 1: score', g2: 'Gate 2: ids', llm: 'LLM' };
  var STEPS = [
    { t: 'The answer needs a pointer', short: 'Chunk ids', sec: 0 },
    { t: 'Every chunk carries a stable id', short: 'Gate 1', sec: 1 },
    { t: 'Gate 1 refuses before the call', short: 'Gate 2', sec: 2 },
    { t: 'Gate 2 checks every cited id', short: 'Laundering', sec: 3 },
    { t: 'A real id can launder a claim', short: 'Claude', sec: 3 },
    { t: 'Claude can cite for you', short: '', sec: 4 }
  ];
  var NB = [3, 3, 4, 3, 3, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca', 'a1', '1v'], ['a2', '2l', 'ca'], ['ca']], [['ca', 'a1', '1v'], ['a2', '2l'], ['2l', 'a2', 'ca']],
    [['ca', 'a1', '1v'], ['1v'], ['1v'], ['ca']], [['a2', '2l'], ['2l'], ['ca']], [['2l'], ['a2', 'ca'], ['ca']],
    [['a2', '2l'], ['2l', 'a2'], ['ca'], []]];
  var HI = [[['cust'], ['llm'], ['cust']], [['vdb'], ['app'], ['llm']], [['cust'], ['vdb'], ['g1'], ['app']],
    [['app'], ['g2'], ['g2']], [['llm'], ['g2'], ['g2']], [['llm'], ['llm'], ['g1'], ['llm']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      a1: D.Connect(O.app, O.g1, { id: 'a1', heads: 'both', variant: v('a1') }),
      '1v': D.Connect(O.g1, O.vdb, { id: '1v', heads: 'both', variant: v('1v') }),
      a2: D.Connect(O.app, O.g2, { id: 'a2', heads: 'both', variant: v('a2') }),
      '2l': D.Connect(O.g2, O.llm, { id: '2l', heads: 'both', variant: v('2l') })
    };
    // a highlighted Gate's ring is wider than its outline, so links into a gate are drawn right after it, over the ring
    var GL = { a1: 1, '1v': 1, a2: 1, '2l': 1 };
    var links = Object.keys(L).map(function (k) { return GL[k] ? '' : L[k].svg; }).join('');
    var shut1 = s === 2 && b >= 2, shut2 = s === 3 && b >= 1;
    var claude = s === 5, laundered = s === 4 && b >= 2;
    var ents =
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: (s === 2 && b >= 1) ? ['#e8a39a'] : (hi.vdb ? ['#9fd28f'] : null) }) +
      D.Gate({ x: O.g1.x, y: O.g1.y, state: shut1 ? 'closed' : 'open', highlight: hi.g1 }) + L.a1.svg + L['1v'].svg +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Gate({ x: O.g2.x, y: O.g2.y, state: shut2 ? 'closed' : 'open', highlight: hi.g2, mat: claude ? 'slab' : null }) + L.a2.svg + L['2l'].svg +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: claude ? 'orange' : (laundered ? 'orange' : 'blue'), highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var over = Object.keys(NAMES).map(function (k) {
      var o = O[k], tone = hi[k] ? 'mint' : 'plain', text = NAMES[k];
      if (k === 'llm' && claude) text = 'Claude';
      if (k === 'g2' && claude) text = 'Gate 2: the API';
      if ((k === 'g1' && shut1) || (k === 'g2' && shut2)) tone = 'danger';
      return P({ x: o.x, y: G.under(o) + (k === 'vdb' ? 8 : 0), text: text, tone: tone });  // the drum's name clears its side
    }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: where.tail || 'bl', max: 190, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, b < 2 ? 'How much is the late fee?' : 'Where does it say that?', 'ask', b < 2 ? 0 : 2);
      if (at(1)) over += say(BOT_SAY, 'The late fee is $30.', 'bot', 1);
      if (at(2)) over += note(TC, 'no citation: nobody can check the answer', 'danger', 2);
      if (now(0)) { go('ca', 'q', 'req', { duration: 900 }); go('a1', 'q2', 'req', { duration: 700, delay: 900 }); go('1v', 'q3', 'req', { duration: 700, delay: 1600 }); }
      if (now(1)) { go('a2', 'p', 'msg', { duration: 800 }); go('2l', 'p2', 'msg', { duration: 800, delay: 800 }); go('ca', 'a', 'back', { duration: 900, back: true, delay: 1700 }); }
      if (now(2)) go('ca', 'q4', 'req');
    }
    if (s === 1) {
      over += say(CUST_SAY, 'Can I turn AutoPay off the day before it runs?', 'ask', 0);
      over += note(NL, '[autopay.md#2] [autopay.md#3] [cutoff-times.md#1]', 'sand', 0);
      if (at(1)) over += note(NR, 'rules · sources with ids · the question last', 'violet', 1);
      if (at(2)) over += say(BOT_SAY, 'AutoPay runs 2 days before the due date [autopay.md#2].', 'good', 2);
      if (now(0)) { go('ca', 'q', 'req', { duration: 800 }); go('1v', 'r', 'heavy', { duration: 1000, back: true, delay: 800 }); go('a1', 'r2', 'heavy', { duration: 800, back: true, delay: 1800 }); }
      if (now(1)) { go('a2', 'p', 'msg', { duration: 900 }); go('2l', 'p2', 'msg', { duration: 900, delay: 900 }); }
      if (now(2)) { go('2l', 'r', 'back', { duration: 800, back: true }); go('a2', 'r2', 'back', { duration: 800, back: true, delay: 800 }); go('ca', 'a', 'back', { duration: 800, back: true, delay: 1600 }); }
    }
    if (s === 2) {
      over += say(CUST_SAY, 'What is the capital of France?', 'ask', 0);
      if (at(1)) over += note(NL, 'search still returns 4 chunks', 'sand', 1);
      if (at(2)) over += note(TC, 'best cosine below MIN_SCORE: refuse', 'danger', 2);
      if (at(3)) over += say(BOT_SAY, 'The exact refusal sentence', 'bot', 3);
      if (at(3)) over += note(NR, 'no LLM call: the model never sees it', 'mint', 3);
      if (now(0)) { go('ca', 'q', 'req', { duration: 900 }); go('a1', 'q2', 'req', { duration: 700, delay: 900 }); go('1v', 'q3', 'req', { duration: 700, delay: 1600 }); }
      if (now(1)) go('1v', 'r', 'heavy', { back: true });
      if (now(3)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 3) {
      over += note(NL, 'sent: autopay.md#2, #3, cutoff-times.md#1', 'sand', 0);
      if (at(1)) over += note(NR, 'cited: autopay.md#4, never sent', 'danger', 1);
      if (at(2)) over += note(TC, 'log the raw reply, then refuse', 'violet', 2);
      if (at(2)) over += say(BOT_SAY, 'The exact refusal sentence', 'bot', 2);
      if (now(0)) { go('a2', 'p', 'msg', { duration: 900 }); go('2l', 'p2', 'msg', { duration: 900, delay: 900 }); }
      if (now(1)) go('2l', 'r', 'poison', { back: true });
      if (now(2)) go('ca', 'a', 'back', { back: true });
    }
    if (s === 4) {
      if (now(0)) over += note(TC, 'reply: Debit card payments are free [fees.md#1]', 'sand', 0);
      if (at(1)) over += say(BOT_SAY, 'Debit card payments are free [fees.md#1].', 'bot', 1);
      if (at(2)) over += note(NL, 'fees.md#1 lists a $3 debit card fee', 'danger', 2);
      if (at(2)) over += note(NR, 'only a support check catches it: Evals', 'violet', 2);
      if (now(0)) go('2l', 'r', 'back', { back: true });
      if (now(1)) { go('a2', 'r2', 'back', { duration: 900, back: true }); go('ca', 'a', 'back', { duration: 900, back: true, delay: 900 }); }
    }
    if (s === 5) {
      over += note(NL, 'search_result blocks: source = your chunk id', 'sand', 0);
      if (at(1)) over += note(MR, 'each citation: source + cited_text', 'mint', 1);
      if (at(2)) over += note(ML, 'gate 1 stays in your code', 'violet', 2);
      if (at(3)) over += note(NR, 'citations + structured output: a 400 error', 'danger', 3);
      if (now(0)) { go('a2', 'p', 'heavy', { duration: 900 }); go('2l', 'p2', 'heavy', { duration: 900, delay: 900 }); }
      if (now(1)) { go('2l', 'r', 'back', { duration: 900, back: true }); go('a2', 'r2', 'back', { duration: 900, back: true, delay: 900 }); }
      if (now(2)) go('ca', 'a', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Citations and grounding on an isometric floor. A customer asks your app. Chunks from hybrid search come back through gate 1, which refuses when the best match is too weak. The reply of the model comes back through gate 2, which checks every cited chunk id. In the last step, Claude cites by itself.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ids = s === 0 ? ['None', 'bad'] : s === 1 ? (b < 1 ? ['3 stable ids', 'good'] : ['3 ids in the prompt', 'good'])
      : s === 2 ? (b < 1 ? ['Nothing yet', 'warn'] : ['4 weak chunks', 'bad'])
      : s === 3 ? ['3 ids sent', 'good'] : s === 4 ? ['fees.md#1, sent', 'good'] : ['Ids as the source', 'good'];
    var gates = s === 0 ? ['No gates yet', 'warn'] : s === 1 ? ['Both open', 'good']
      : s === 2 ? (b < 2 ? ['Gate 1 checks', 'warn'] : ['Gate 1 closed', 'bad'])
      : s === 3 ? (b < 1 ? ['Gate 2 checks', 'warn'] : ['Gate 2 closed', 'bad'])
      : s === 4 ? (b < 1 ? ['Gate 2 checks', 'warn'] : ['Gate 2 passed it', 'warn']) : (b < 2 ? ['The API checks ids', 'good'] : ['Gate 1 in code, gate 2 by the API', 'good']);
    var gets = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : ['$30, with no source', 'bad'])
      : s === 1 ? (b < 2 ? ['Nothing yet', 'warn'] : ['An answer with ids', 'good'])
      : s === 2 ? (b < 3 ? ['Nothing yet', 'warn'] : ['The exact refusal', 'good'])
      : s === 3 ? (b < 2 ? ['Nothing yet', 'warn'] : ['The exact refusal', 'good'])
      : s === 4 ? (b < 1 ? ['Nothing yet', 'warn'] : ['A wrong claim, with a real id', 'bad'])
      : (b < 2 ? ['Nothing yet', 'warn'] : ['Quotes from the chunks', 'good']);
    return [['Which ids did search send?', ids[0], ids[1]], ['What do the gates say?', gates[0], gates[1]], ['What does the customer get?', gets[0], gets[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d4', title: 'Citations and grounding', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['prompt', '#efb041', 1], ['chunk list', '#e8834d', 1], ['bad id', '#e5534b']],
    viewBox: [-440, -204, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

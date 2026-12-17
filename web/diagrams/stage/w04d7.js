/* w04d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d7 · Build: ticket classifier: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   classify.py is the hub: Test tickets -(U, 10 cells)-> classify.py, Example pool -(V, 10)-> classify.py,
   classify.py -(U, 10)-> The model, classify.py -(V, 10)-> Scorer -(U, 10)-> Human queue.
   Each step is a run of beats (content/w04d7.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { tix: G.docs(-112, -70), pool: G.docs(-112, 70), app: G.app(28, 0), llm: G.model(168, 70), gate: G.gate(168, -70), human: G.person(308, 0) };
  // the left list and the right notes stand 300 px either side of classify.py; the model's bubble mirrors the ticket's
  var TICKET = { x: -210, y: -150 }, RT = { x: 328, y: -150 }, R1 = { x: 266, y: -146 };
  var COLX = -272, ROW0 = -10, GAP = 26;
  var STEPS = [
    { t: 'Seven labels and a priority', short: 'Three prompts', sec: 0 },
    { t: 'Three prompts, one change', short: 'Tricky tickets', sec: 0 },
    { t: 'Rules decide the tricky tickets', short: 'Scoring', sec: 1 },
    { t: 'Parse, then score', short: 'The misses', sec: 2 },
    { t: 'Read the misses', short: 'The service', sec: 3 },
    { t: 'From experiment to service', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ta'], ['al'], ['al'], []], [['al'], ['pa'], ['pa'], ['ta']], [['ta'], ['ta'], ['ta'], []], [['ag'], ['ag'], ['ag'], ['ag']],
    [[], [], [], []], [['al'], ['gh'], [], ['al']]];
  var HI = [[['tix'], ['app'], ['llm'], ['app']], [['app'], ['pool'], ['pool'], ['tix']], [['tix'], ['tix'], ['tix'], ['app']],
    [['gate'], ['gate'], ['gate'], ['gate']], [['gate'], ['gate'], ['tix'], ['pool']], [['gate'], ['human'], ['tix'], ['llm']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var pool = s >= 1, gate = s >= 3, human = s === 5 && b >= 1;
    var L = {
      ta: D.Connect(O.tix, O.app, { id: 'ta', variant: v('ta') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (pool) L.pa = D.Connect(O.pool, O.app, { id: 'pa', variant: s === 1 && b === 0 ? 'off' : v('pa') });
    if (gate) L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
    if (human) L.gh = D.Connect(O.gate, O.human, { id: 'gh', variant: v('gh') });
    var links = Object.keys(L).filter(function (k) { return k !== 'ag'; }).map(function (k) { return L[k].svg; }).join('');  // the link into the gate is drawn over the gate's highlight (below)
    var closed = s === 3 && b === 1 || s === 5 && b === 1;
    var ents =
      D.Docs({ x: O.tix.x, y: O.tix.y, count: 20, highlight: hi.tix }) +
      (pool ? D.Docs({ x: O.pool.x, y: O.pool.y, count: 14, highlight: hi.pool, enter: s === 1 && now(1), dim: s === 1 && b === 0 }) : '') +
      (gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: closed ? 'closed' : 'open', highlight: hi.gate, enter: s === 3 && now(0) }) + L.ag.svg : '') +
      (human ? D.Person({ x: O.human.x, y: O.human.y, role: 'agent', face: 'left', highlight: hi.human, enter: now(1) }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm });
    var names = [['tix', 'Test tickets'], ['app', 'classify.py'], ['llm', 'The model']];
    if (pool) names.push(['pool', 'Example pool']);
    if (gate) names.push(['gate', 'Scorer']);
    if (human) names.push(['human', 'Human queue']);
    var over = names.map(function (r) {
      var o = O[r[0]];
      return P({ x: o.x, y: G.under(o), text: r[1], tone: hi[r[0]] ? 'mint' : 'plain' });
    }).join('');
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var top = s === 0;  // the labels step: the list stands above classify.py, centred
    var row = function (i, text, tone, k, dim) { var p = pill(top ? { x: 28, y: -180 + i * GAP } : { x: COLX, y: ROW0 + i * GAP }, text, tone, k); return dim ? '<g opacity=".4">' + p + '</g>' : p; };
    var say = function (where, text, tone, k, o) { return S(Object.assign({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 260, enter: now(k) }, o || {})); };
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      if (b < 3) over += say(TICKET, '#1: My payment to the electric company failed with error E102 and the bill is due tomorrow.', 'ask', 0);
      if (at(1)) over += row(0, 'rules + <ticket> … </ticket>', 'violet', 1);
      if (b === 2) over += say(R1, '{"category": "payment_failed", "priority": "high"}', 'good', 2, { max: 210 });
      if (b === 3) over += row(1, 'payment_failed · duplicate_charge', 'mint', 3) + row(2, 'autopay · account_access', 'mint', 3) +
        row(3, 'fees · fraud · general', 'mint', 3) + row(4, 'priority: high · medium · low', 'sand', 3);
      if (now(0)) go('ta', 't', 'req', { duration: 1100 });
      if (now(1)) go('al', 'q', 'req', { duration: 1100 });
      if (now(2)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 1) {
      over += row(0, 'zero-v1: rules only', 'mint', 0, b === 3);
      if (at(1)) over += row(1, 'fixed-v1: rules + 7 examples', 'sand', 1, b === 3);
      if (at(2)) over += row(2, 'retrieved-v1: the 4 nearest examples', 'violet', 2, b === 3);
      if (b === 2) over += pill(RT, 'nearest by embeddings', 'ink', 2);
      if (b === 3) { over += row(3, 'same 20 tickets, model, rules', 'ink', 3); over += pill(RT, 'only the examples change', 'mint', 3); }
      if (now(0)) go('al', 'q', 'req', { duration: 1100 });
      if (now(1) || now(2)) go('pa', 'e', 'msg', { duration: 1100 });
      if (now(3)) go('ta', 't', 'req', { duration: 1100 });
    }
    if (s === 2) {
      var TK = ['#7: Autopay did not run for my internet bill and it is due today.',
        '#19: The late fee shows up two times on my statement for the same bill. Please remove the extra one.',
        '#20: I got an email saying my payment failed, asking me to confirm my card number on a link. Is this you?'];
      if (b < 3) over += say(TICKET, TK[b], 'ask', b);
      over += row(0, '#7 → autopay / high: due today', 'mint', 0, b !== 0 && b !== 3);
      if (at(1)) over += row(1, '#19 → fees / medium: a doubled fee', 'mint', 1, b !== 1 && b !== 3);
      if (at(2)) over += row(2, '#20 → fraud / high: a scam email', 'danger', 2, b !== 2 && b !== 3);
      if (b === 3) { over += row(3, 'tie-break: fraud wins', 'ink', 3); over += pill(RT, 'one category per ticket', 'ink', 3); }
      if (b < 3) go('ta', 't' + b, 'req', { duration: 1100 });
    }
    if (s === 3) {
      if (b === 0) { over += say(R1, '<think>…</think> {"category": "fees", "priority": "low"}', 'bot', 0, { max: 210 }); over += row(0, 'drop <think>, find the JSON', 'violet', 0); }
      if (b === 1) over += row(0, 'category "billing": not allowed', 'danger', 1) + row(1, 'prose, no JSON: wrong', 'danger', 1) + row(2, 'cut off: wrong', 'danger', 1);
      if (b === 2) over += row(0, 'category: 3 of 5', 'mint', 2) + row(1, 'priority: 4 of 5', 'mint', 2) + row(2, 'both labels: 2 of 5', 'sand', 2);
      if (b === 3) { over += row(0, 'fraud caught: 1 of 2 = 50%', 'danger', 3); over += pill(RT, 'ticket 11 went to the login queue', 'danger', 3); }
      if (now(0) || now(2) || now(3)) go('ag', 'r', 'back', { duration: 1100 });
      if (now(1)) go('ag', 'x', 'poison', { duration: 1100 });
    }
    if (s === 4) {
      if (b === 0) over += row(0, '#7 got autopay / low', 'danger', 0) + row(1, '#19 got duplicate_charge', 'danger', 0) + row(2, '#11 got account_access', 'danger', 0);
      if (b === 1) { over += row(0, '20 tickets: 1 ticket = 5 points', 'sand', 1) + row(1, '80% means about 62% to 98%', 'sand', 1); }
      if (b === 2) over += row(0, 'gold label wrong? fix it', 'violet', 2) + row(1, 'rule unclear? fix it', 'violet', 2);
      if (b === 3) { over += row(0, 'simple prompt: 0.74', 'sand', 3) + row(1, 'retrieved examples: 0.94', 'mint', 3); over += pill(RT, '10 categories, 68 test tickets', 'ink', 3); }
    }
    if (s === 5) {
      if (b === 0) over += row(0, 'response_format: json_schema', 'violet', 0) + row(1, 'labels: an enum', 'violet', 0);
      if (b === 1) over += row(0, 'bad reply: 1 retry, then a human', 'sand', 1) + row(1, 'general: to a human', 'sand', 1);
      if (b === 2) over += row(0, 'accuracy per category', 'mint', 2) + row(1, 'a few hundred test tickets', 'mint', 2) + row(2, 'target: 95% over 100 tests', 'ink', 2);
      if (b === 3) { over += say(R1, '#19: {"category": "duplicate_charge", "priority": "medium"}', 'bad', 3, { max: 210 }); over += pill({ x: 2 * O.app.x - R1.x, y: R1.y }, 'right shape, wrong label', 'danger', 3); }
      if (now(0) || now(3)) { go('al', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, delay: 1000, back: true }); }
      if (now(1)) { go('ag', 'x', 'poison', { duration: 1000 }); go('gh', 'h', 'req', { duration: 1000, delay: 1000 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A ticket classifier on an isometric floor. Test tickets and an example pool feed classify.py, which calls the model. A scorer gate checks each reply against the gold labels, and a human queue takes bad replies. A column on the left shows the labels, prompts and scores of each beat.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var ret = s === 0 ? (b < 2 ? ['Nothing yet', 'warn'] : ['JSON: category, priority', 'good']) : s === 1 ? ['The same JSON', 'good']
      : s === 2 ? ['One label per ticket', 'good'] : s === 3 ? (b === 0 ? ['A think block, then JSON', 'warn'] : b === 1 ? ['A label outside the set', 'bad'] : ['Parsed JSON', 'good'])
      : s === 4 ? ['Labels, and some misses', 'warn'] : (b === 3 ? ['Valid JSON, wrong label', 'bad'] : ['JSON the schema allows', 'good']);
    var chg = s === 0 ? ['Nothing yet', 'warn'] : s === 1 ? (b === 0 ? ['Rules only', 'good'] : b === 1 ? ['+ 7 fixed examples', 'good'] : b === 2 ? ['+ 4 nearest examples', 'good'] : ['Only the examples', 'good'])
      : s === 4 && b === 1 ? ['1 ticket = 5 points', 'warn'] : s === 5 ? ['One version at a time', 'good'] : ['Only the examples', 'good'];
    var fraud = s < 2 ? ['Not scored yet', 'warn'] : s === 2 ? (b >= 2 ? ['Fraud wins the tie', 'good'] : ['Not in play yet', 'warn'])
      : s === 3 ? (b === 3 ? ['1 of 2: 50%', 'bad'] : ['Counted on its own', 'good']) : s === 4 ? ['Fix fraud misses first', 'warn'] : ['Tracked per category', 'good'];
    return [['What does the model return?', ret[0], ret[1]], ['What changes between runs?', chg[0], chg[1]], ['Is fraud caught?', fraud[0], fraud[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w04d7', title: 'Build: ticket classifier', level: 'Beginner',
    legend: [['ticket', '#f3b47f'], ['label', '#9fd28f'], ['example', '#efb041', 1], ['bad reply', '#e5534b', 1]],
    viewBox: [-412, -197, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 26.499, "beats": [{"t": 0.5, "d": 4.759, "text": "Ticket 1 arrives: a payment to the electric company failed, and the bill is due tomorrow."}, {"t": 6.009, "d": 4.181, "text": "Your code wraps the ticket in tags, and sends it to the model with the rules."}, {"t": 10.941, "d": 6.75, "text": "The model returns JSON: the category payment_failed, the priority high, and a short reason."}, {"t": 18.44, "d": 6.759, "text": "There are seven categories and three priorities. The rules give each category a one-line definition."}], "rule": ["insight", "Key idea", "Well-defined labels make a good classifier."]}, {"dur": 24.181, "beats": [{"t": 0.5, "d": 2.242, "text": "Zero-shot sends the rules only."}, {"t": 3.492, "d": 6.488, "text": "Fixed few-shot adds 7 hand-picked examples, one per category, from a pool of 14."}, {"t": 10.729, "d": 5.167, "text": "Retrieved few-shot picks the 4 pool examples most similar to each ticket, with embeddings."}, {"t": 16.646, "d": 6.235, "text": "All three run on the same 20 tickets, with the same model and rules. Only the examples change."}], "rule": ["tip", "Tip", "Change one thing per run, and hold the rest still."]}, {"dur": 31.565, "beats": [{"t": 0.5, "d": 6.448, "text": "Ticket 7 is about autopay, but the bill is due today. So its priority is high."}, {"t": 7.698, "d": 7.446, "text": "Ticket 19 says two times, yet a fee was doubled, and no payment was. So it is about fees."}, {"t": 15.894, "d": 7.262, "text": "Ticket 20 mentions a failed payment, but it describes a scam email. So it is fraud."}, {"t": 23.906, "d": 6.359, "text": "When a ticket fits fraud and another category, fraud wins. A missed fraud case costs the customer money."}], "rule": ["warn", "Watch out", "When a ticket fits fraud and another category, fraud wins."]}, {"dur": 24.012, "beats": [{"t": 0.5, "d": 3.835, "text": "The scorer drops any think block, and finds the JSON."}, {"t": 5.085, "d": 5.801, "text": "A label outside the allowed set, or a reply with no JSON, counts as wrong."}, {"t": 11.636, "d": 4.901, "text": "Each label gets an accuracy score against the gold label, and both labels get one together."}, {"t": 17.287, "d": 5.426, "text": "Fraud caught gets its own count. Two fraud tickets with one caught is 50 percent."}], "rule": ["next", "Rule", "A missed fraud ticket costs far more than a wrong label on a how-to question. Count fraud on its own."]}, {"dur": 29.684, "beats": [{"t": 0.5, "d": 5.649, "text": "Read the misses first. Usually a flipped ticket sits on a boundary that an example covers."}, {"t": 6.899, "d": 7.157, "text": "With 20 tickets, one ticket is 5 points. A score of 80% really means about 62% to 98%."}, {"t": 14.806, "d": 5.193, "text": "If you disagree with a gold label, fix the label or the rule. Labels have bugs too."}, {"t": 20.748, "d": 7.636, "text": "In the guide of Anthropic, retrieved examples raised accuracy from 0.74 to 0.94 on 68 tickets."}], "rule": ["next", "Rule", "Read the misses before you read the score."]}, {"dur": 25.367, "beats": [{"t": 0.5, "d": 5.165, "text": "A JSON schema with the allowed labels makes the server enforce the label set."}, {"t": 6.415, "d": 6.709, "text": "A bad reply gets one retry. Then the ticket goes to a human queue, with any ticket labeled general."}, {"t": 13.874, "d": 4.619, "text": "Track accuracy per category, and grow the test set to a few hundred tickets."}, {"t": 19.243, "d": 4.824, "text": "A schema guarantees the shape and the label set. The label can still be wrong."}], "rule": ["insight", "Key idea", "A schema guarantees the shape. It cannot guarantee the right label."]}]} };
  window.LESSON_STAGE = keep;
})();

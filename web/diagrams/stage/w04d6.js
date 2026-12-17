/* w04d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d6 · Cutting hallucination: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub: Customer -(U, 10 cells)-> Your code, Sources -(V, 10)-> Your code, Your code -(U, 10)-> The model,
   Your code -(V, 10)-> Check -(U, 10)-> Human agent. In step 5 a tool takes the place of the sources, and in step 6 a test set.
   Each step is a run of beats (content/w04d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { cust: G.person(-112, -70), app: G.app(28, 0), llm: G.model(168, 70), docs: G.docs(-112, 70), tool: G.tool(-112, 70),
    gate: G.gate(168, -70), human: G.person(308, 0) };
  // the stage centres on your code; the left list and the right notes stand 300 px either side, and the bot's bubble mirrors the customer's
  var CUST_SAY = { x: -190, y: -150 }, R1 = { x: 246, y: -156 }, NOTE_R = { x: 328, y: -96 }, NOTE_M = { x: 328, y: 150 }, NOTE_T = { x: 328, y: -150 };
  var COLX = -272, ROW0 = -10, GAP = 26;
  var STEPS = [
    { t: 'Why models make things up', short: 'What it costs', sec: 0 },
    { t: 'It costs real money', short: 'Sources', sec: 1 },
    { t: 'Sources in, and a safe way out', short: 'Quote check', sec: 2 },
    { t: 'Quotes first, then the answer', short: 'Facts from systems', sec: 3 },
    { t: 'Facts come from systems', short: 'Count', sec: 4 },
    { t: 'Count the outcomes', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['al'], [], []], [[], [], [], ['ca']], [['da'], ['al'], ['al'], ['gh']], [['al'], ['ag'], ['ca'], ['gh']],
    [['al'], ['da'], ['ag'], ['al']], [['da'], ['al'], [], []]];
  var HI = [[['cust'], ['llm'], ['llm'], ['llm']], [['cust'], ['cust'], [], ['llm']], [['docs'], ['llm'], ['llm'], ['human']],
    [['llm'], ['gate'], ['gate'], ['gate']], [['llm'], ['tool'], ['gate'], ['llm']], [['docs'], ['app'], [], ['app']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var src = s >= 2, tool = s === 4 && b === 1, gate = (s === 2 && b === 3) || s === 3 || (s === 4 && b === 2), human = (s === 2 && b === 3) || (s === 3 && b === 3);
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') })
    };
    if (src) L.da = D.Connect(tool ? O.tool : O.docs, O.app, { id: 'da', variant: v('da') });
    if (gate) L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
    if (human) L.gh = D.Connect(O.gate, O.human, { id: 'gh', variant: v('gh') });
    var links = Object.keys(L).filter(function (k) { return k !== 'ag'; }).map(function (k) { return L[k].svg; }).join('');  // the link into the gate is drawn over the gate's highlight (below)
    var guess = s === 0 && b >= 1 || s === 1 && b === 3 || s === 4 && (b === 0 || b === 3);
    var closed = s === 3 && b === 3 || s === 4 && b === 2;
    var ents =
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust, dim: s === 5 }) +
      (src ? (tool ? D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool, enter: now(1) })
        : D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 5 ? 5 : 2, highlight: hi.docs, enter: s === 2 && now(0) })) : '') +
      (gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: closed ? 'closed' : 'open', highlight: hi.gate, enter: (s === 2 && now(3)) || (s === 4 && now(2)) }) + L.ag.svg : '') +
      (human ? D.Person({ x: O.human.x, y: O.human.y, role: 'agent', face: 'left', highlight: hi.human, enter: now(3) }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    var gateName = s === 2 ? 'Fallback check' : s === 3 ? 'Quote check' : 'Schema check';
    var srcName = tool ? 'Fee lookup tool' : s === 5 ? 'Test set' : 'Sources';
    var names = [['cust', 'Customer'], ['app', 'Your code'], ['llm', 'The model']];
    if (src) names.push([tool ? 'tool' : 'docs', srcName]);
    if (gate) names.push(['gate', gateName]);
    if (human) names.push(['human', 'Human agent']);
    var over = names.map(function (r) {
      var o = O[r[0]];
      return P({ x: o.x, y: G.under(o), text: r[1], tone: hi[r[0]] ? 'mint' : 'plain' });
    }).join('');
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var top = s === 4 || s === 5;  // the facts and count steps: the list stands above your code, centred, where the check stands in other steps
    var row = function (i, text, tone, k, dim) { var p = pill(top ? { x: 28, y: -170 + i * GAP } : { x: COLX, y: ROW0 + i * GAP }, text, tone, k); return dim ? '<g opacity=".4">' + p + '</g>' : p; };
    var say = function (where, text, tone, k, o) { return S(Object.assign({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 260, enter: now(k) }, o || {})); };
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, 'What is your late fee?', 'ask', 0);
      over += pill({ x: O.app.x, y: -100 }, 'prompt: no fee policy', 'sand', 0);  // centred above the hub; the exam notes are a mirror pair
      if (at(1)) over += say(R1, 'The late fee is $29.', b >= 2 ? 'bad' : 'bot', 1);
      if (b === 2) over += pill({ x: NOTE_R.x, y: 16 }, '$29: in no source', 'danger', 2);
      if (b === 3) { over += pill({ x: COLX, y: 16 }, 'exam: a blank scores 0', 'violet', 3); over += pill({ x: NOTE_R.x, y: 16 }, 'a guess scores more on average', 'violet', 3); }
      if (now(0)) go('ca', 'q', 'req', { duration: 1000 });
      if (now(1)) { go('al', 'q2', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, delay: 1000, back: true }); }
    }
    if (s === 1) {
      over += row(0, 'Air Canada: an invented discount', 'danger', 0, b >= 2);
      if (at(1)) over += row(1, 'about 650 CAD + interest, fees', 'ink', 1, b >= 2);
      if (at(2)) over += row(2, 'Cursor: an invented policy', 'danger', 2, b === 3) + row(3, 'Deloitte: repaid almost 98,000', 'danger', 2, b === 3);
      if (b === 1) over += pill(NOTE_M, 'the company owns what its bot says', 'ink', 1);
      if (b === 3) { over += say(R1, 'Your late fee is waived this time.', 'bad', 3); over += pill(NOTE_M, 'a promise you may have to keep', 'danger', 3); }
      if (now(3)) go('ca', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 2) {
      over += pill({ x: COLX, y: 100 }, 'source: late-fees ($30)', 'mint', 0) + pill({ x: COLX, y: 126 }, 'source: autopay', 'mint', 0) + pill({ x: NOTE_R.x, y: 100 }, 'rule: answer only from them', 'sand', 0);
      if (b === 1) over += say(R1, 'The late fee is $30.', 'good', 1);
      if (at(2)) over += say(CUST_SAY, 'Can I pay my bill in euros?', 'ask', 2);
      if (b === 2) over += say(R1, "I don't have that information.", 'bot', 2);
      if (b === 3) { over += pill({ x: NOTE_R.x, y: 126 }, 'log: fallback on euros', 'ink', 3); }
      if (now(0)) go('da', 'p', 'msg', { duration: 1100 });
      if (now(1) || now(2)) { go('al', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, delay: 1000, back: true }); }
      if (now(3)) { go('ag', 'f', 'back', { duration: 1000 }); go('gh', 'h', 'back', { duration: 1000, delay: 1000 }); }
    }
    if (s === 3) {
      over += row(0, '{"quotes": [...], "answer": ...}', 'violet', 0);
      if (at(1)) over += row(1, 'each quote in the sources?', 'sand', 1);
      if (b === 2) { over += row(2, 'real quote: verified', 'mint', 2); over += say(R1, 'The late fee is $30.', 'good', 2); }
      if (b === 3) { over += row(2, 'reworded quote: blocked', 'danger', 3); over += pill(NOTE_T, 'fallback, then a human', 'ink', 3); }
      if (now(0)) { go('al', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, delay: 1000, back: true }); }
      if (now(1)) go('ag', 'c', 'msg', { duration: 1100 });
      if (now(2)) go('ca', 'a', 'back', { duration: 1100, back: true });
      if (now(3)) { go('ag', 'x', 'poison', { duration: 1000 }); go('gh', 'h', 'back', { duration: 1000, delay: 1000 }); }
    }
    if (s === 4) {
      if (b === 0) over += row(0, 'temperature 0: $29', 'danger', 0) + row(1, 'again: $29', 'danger', 0) + row(2, 'again: $29', 'danger', 0);
      if (b === 1) { over += row(0, 'fee from your system: $30', 'mint', 1); over += pill(NOTE_M, 'the model only phrases the reply', 'ink', 1); }
      if (b === 2) over += row(0, 'fee_type: loyalty_waiver', 'danger', 2) + row(1, 'not in the list: blocked', 'danger', 2);
      if (b === 3) over += row(0, 'run 1: $30', 'mint', 3) + row(1, 'run 2: $30', 'mint', 3) + row(2, 'run 3: $35', 'danger', 3) + row(3, 'they disagree: unsure', 'sand', 3);
      if (now(0) || now(3)) { go('al', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, delay: 1000, back: true }); }
      if (now(1)) go('da', 'v', 'msg', { duration: 1100 });
      if (now(2)) go('ag', 'x', 'poison', { duration: 1100 });
    }
    if (s === 5) {
      if (b === 0) over += row(0, 'answerable: the late fee?', 'mint', 0) + row(1, 'no source: euros?', 'sand', 0) + row(2, 'near miss: a $35 fee?', 'danger', 0);
      if (at(1)) over += row(0, 'correct: 4', 'mint', 1, b === 2) + row(1, 'abstained: 0', 'sand', 1, b === 2) + row(2, 'wrong: 1', 'danger', 1, b === 2);
      if (b === 2) { over += pill(NOTE_R, 'abstains 52%: 26% wrong', 'mint', 2); over += pill(NOTE_M, 'abstains 1%: 75% wrong', 'danger', 2); }
      if (b === 3) over += pill({ x: O.app.x, y: 156 }, 'drive wrong down, watch abstained', 'violet', 3);
      if (now(0)) go('da', 't', 'msg', { duration: 1100 });
      if (now(1)) { go('al', 'q', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, delay: 1000, back: true }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A bill-pay bot on an isometric floor. A customer asks your code, and your code calls the model. Sources feed your code, a check gate tests the reply, and a human agent takes the questions that the sources do not answer. A column on the left shows the facts of each beat.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var from = s === 0 ? (b === 0 ? ['Nothing yet', 'warn'] : ['A guess', 'bad']) : s === 1 ? ['A guess', 'bad']
      : s === 2 ? (b === 0 ? ['Two sources', 'good'] : b === 1 ? ['The source', 'good'] : ['No source: fallback', 'warn'])
      : s === 3 ? ['Quotes from the sources', 'good']
      : s === 4 ? (b === 0 ? ['A guess, repeated', 'bad'] : b === 1 ? ['Your billing system', 'good'] : b === 2 ? ['A fixed list', 'good'] : ['Three runs', 'warn'])
      : ['A test set', 'good'];
    var checked = s === 0 || s === 1 ? ['No', 'bad'] : s === 2 ? (b === 3 ? ['Fallback spotted', 'good'] : ['Not yet', 'warn'])
      : s === 3 ? (b === 0 ? ['Not yet', 'warn'] : b === 1 ? ['Quotes under check', 'warn'] : b === 2 ? ['Quote verified', 'good'] : ['Blocked', 'good'])
      : s === 4 ? (b === 0 ? ['No', 'bad'] : b === 2 ? ['Schema blocks it', 'good'] : b === 3 ? ['Answers disagree', 'warn'] : ['From the system', 'good'])
      : (b === 0 ? ['Not yet', 'warn'] : ['Counted', 'good']);
    var cost = s === 0 ? (b < 2 ? ['Unknown', 'warn'] : ['An invented fee', 'bad'])
      : s === 1 ? (b === 0 ? ['A broken promise', 'bad'] : b === 1 ? ['About 650 CAD', 'bad'] : b === 2 ? ['Almost 98,000', 'bad'] : ['A promise to keep', 'bad'])
      : s === 2 ? (b < 2 ? ['Nothing: a true fee', 'good'] : ['Nothing: a human answers', 'good'])
      : s === 3 ? (b === 3 ? ['Nothing: blocked', 'good'] : ['Nothing: a true fee', 'good'])
      : s === 4 ? (b === 0 ? ['An invented fee', 'bad'] : ['Nothing: a true fee', 'good'])
      : (b === 2 ? ['75% wrong: a big bill', 'bad'] : ['One wrong answer', 'warn']);
    return [['Where does the answer come from?', from[0], from[1]], ['Is the answer checked?', checked[0], checked[1]], ['What can it cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w04d6', title: 'Cutting hallucination', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['source', '#efb041', 1], ['blocked', '#e5534b', 1]],
    viewBox: [-412, -189, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 25.365, "beats": [{"t": 0.5, "d": 5.642, "text": "A customer asks the bill-pay bot about the late fee. The prompt holds no fee policy."}, {"t": 6.892, "d": 5.231, "text": "The model writes the most likely next words. It replies: the late fee is $29."}, {"t": 12.873, "d": 5.772, "text": "It sounds sure, and the model made it up. Nothing in the prompt says $29."}, {"t": 19.395, "d": 4.671, "text": "Training rewards a guess over an honest doubt, like an exam where a blank scores zero."}], "rule": ["warn", "The trap", "A fluent answer is not a checked answer."]}, {"dur": 33.078, "beats": [{"t": 0.5, "d": 6.847, "text": "Air Canada, 2024: its chatbot promised a bereavement discount that the real policy did not allow."}, {"t": 8.097, "d": 8.604, "text": "A tribunal ordered the airline to pay about 650 Canadian dollars, plus interest and fees. The company owns what its bot says."}, {"t": 17.451, "d": 8.17, "text": "The support bot of Cursor invented a policy. Deloitte Australia repaid almost 98,000 dollars for made-up citations."}, {"t": 26.371, "d": 5.407, "text": "For a bill-pay bot, an invented late-fee waiver is a promise that your company may have to keep."}], "rule": ["insight", "Key idea", "A check is cheap next to a promise that you must keep."]}, {"dur": 26.399, "beats": [{"t": 0.5, "d": 7.472, "text": "Your code puts the fee policy in tagged source blocks, and adds one rule: answer only from the sources above."}, {"t": 8.722, "d": 4.005, "text": "Now the answer comes from the source: the late fee is $30."}, {"t": 13.477, "d": 5.095, "text": "A question about euros gets the exact fallback phrase, because no source covers it."}, {"t": 19.322, "d": 5.776, "text": "Your code spots the phrase and sends the customer to a human. It also logs every fallback."}], "rule": ["tip", "Tip", "Log every fallback. The questions show which docs to write next."]}, {"dur": 25.208, "beats": [{"t": 0.5, "d": 6.394, "text": "The model copies exact quotes first, then answers only from them, in one JSON reply."}, {"t": 7.644, "d": 5.475, "text": "Your code checks each quote against the sources, after it lowercases both and fixes the spaces."}, {"t": 13.868, "d": 3.255, "text": "A real quote passes the check, and the customer sees the answer."}, {"t": 17.873, "d": 6.035, "text": "A reworded quote fails. Your code blocks the answer, and the customer gets the fallback and a human."}], "rule": ["next", "Rule", "Check every quote in code before anyone sees the answer."]}, {"dur": 25.697, "beats": [{"t": 0.5, "d": 6.311, "text": "Temperature 0 does not help. A wrong answer at temperature 0 just repeats more reliably."}, {"t": 7.561, "d": 5.701, "text": "A tool fetches the real fee from your systems. The model only phrases the reply."}, {"t": 14.012, "d": 4.686, "text": "A schema with fixed values rejects an invented label, such as loyalty_waiver."}, {"t": 19.448, "d": 4.949, "text": "Ask the same question several times. If the answers disagree, the model is unsure."}], "rule": ["next", "Rule", "Exact values come from your systems, never from the model."]}, {"dur": 31.456, "beats": [{"t": 0.5, "d": 8.053, "text": "A small test set mixes answerable questions, questions that no source covers, and near misses such as a $35 fee."}, {"t": 9.303, "d": 4.024, "text": "Count three outcomes separately: correct, abstained and wrong."}, {"t": 14.077, "d": 9.204, "text": "In tests by OpenAI, a model that abstained often got 26 percent wrong. A model that almost never abstained got 75 percent wrong."}, {"t": 24.032, "d": 6.124, "text": "Drive the wrong count down, and watch the abstain count. A bot that refuses everything is useless."}], "rule": ["insight", "Key idea", "A bot that refuses everything is safe and useless."]}]} };
  window.LESSON_STAGE = keep;
})();

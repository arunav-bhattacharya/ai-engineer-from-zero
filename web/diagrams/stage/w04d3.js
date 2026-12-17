/* w04d3: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d3 · Reasoning and chain of thought: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub: Customer -(U, 10 cells)-> Your code, Your code -(U, 10)-> The model, Your code -(V, 10)-> Code check.
   The chain is centred on the stage. The hourglass shows thinking time from the mirror of the customer (the code check's
   place in the last step). The left column shows the steps or the thinking in each beat; the right notes sit at the same distance.
   Each step is a run of beats (content/w04d3.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { cust: G.person(-112, -70), app: G.app(28, 0), llm: G.model(168, 70), gate: G.gate(168, -70), glass: G.hourglass(168, -70) };
  var CUST_SAY = { x: -190, y: -150 }, R1 = { x: 246, y: -150 }, R2 = { x: 328, y: -110 }, NOTE_R = { x: 328, y: -40 }, NOTE_M = { x: 328, y: 150 };
  var COLX = -272, ROW0 = -50, GAP = 26;
  var NAMES = { cust: 'Customer', app: 'Your code', llm: 'The model', gate: 'Code check' };
  var STEPS = [
    { t: 'A sum needs room to think', short: 'Reasoning models', sec: 0 },
    { t: 'Reasoning models think first', short: 'Effort', sec: 1 },
    { t: 'Effort is the dial', short: 'Written steps', sec: 2 },
    { t: 'Steps first, the answer last', short: 'Votes', sec: 3 },
    { t: 'Five tries, one vote', short: 'Not proof', sec: 4 },
    { t: 'Written steps are not proof', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 3, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['al'], ['al'], ['al']], [['al'], ['al'], ['al'], ['al']], [['al'], ['al'], [], ['al']], [['al'], ['ca'], ['al']],
    [['al'], ['al'], ['al'], []], [['al'], ['al'], ['ag'], ['ag']]];
  var HI = [[['cust'], ['llm'], ['llm'], ['llm']], [['llm'], ['llm', 'glass'], ['llm'], ['llm']], [['llm'], ['llm', 'glass'], ['app'], ['app']],
    [['llm'], ['app'], ['llm']], [['llm'], ['llm'], ['app'], ['app']], [['app'], ['llm'], ['gate'], ['gate']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var gate = s === 5, cut = s === 2 && b === 2, think = (s === 0 && b === 3) || s === 1 || (s === 2 && b === 1);
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: cut ? 'cut' : v('al'), busy: s === 4 && b === 0 })
    };
    if (gate) L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
    var links = Object.keys(L).filter(function (k) { return k !== 'ag'; }).map(function (k) { return L[k].svg; }).join('');  // the link into the gate is drawn over the gate's highlight (below)
    var guess = (s === 0 && b === 1) || (s === 5 && b === 1) || (s === 3 && b === 2);
    var fill = s === 1 ? [0.85, 0.55, 0.2, 0.05][b] : s === 2 ? 0.5 : 0.3;
    var ents =
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) +
      (gate ? D.Gate({ x: O.gate.x, y: O.gate.y, state: b >= 2 ? 'closed' : 'open', highlight: hi.gate, enter: now(2) }) + L.ag.svg : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (think ? D.Hourglass({ x: O.glass.x, y: O.glass.y, fill: fill, highlight: hi.glass }) : '');
    var over = Object.keys(NAMES).map(function (k) {
      if (k === 'gate' && !gate) return '';
      var o = O[k], tone = hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var row = function (i, text, tone, k, dim) { var p = pill({ x: COLX, y: ROW0 + i * GAP }, text, tone, k); return dim ? '<g opacity=".4">' + p + '</g>' : p; };
    var say = function (where, text, tone, k, o) { return S(Object.assign({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 260, enter: now(k) }, o || {})); };
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s === 0) {
      over += say(CUST_SAY, 'My balance after both payments?', 'ask', 0);
      if (b === 1) over += say(R1, 'ANSWER: 975.00', 'bad', 1);
      if (at(2)) {
        over += row(0, 'by the 20th: only $30 paid', 'mint', 2) + row(1, '$30 < $40 minimum → $30 fee', 'mint', 2) +
          row(2, '1240 − 30 − 450 + 30', 'mint', 2);
      }
      if (b === 3) { over += say(R1, 'ANSWER: 790.00', 'good', 3); over += pill(NOTE_R, 'right, but more tokens and time', 'sand', 3); }
      if (now(0)) go('ca', 'q', 'req');
      if (now(1)) { go('al', 'q2', 'req', { duration: 1000 }); go('al', 'a', 'back', { duration: 1000, back: true, delay: 1000 }); }
      if (now(2)) go('al', 'q2', 'req', { duration: 1200 });
      if (now(3)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 1) {
      over += say(CUST_SAY, 'My balance after both payments?', 'ask', -1);
      if (at(1)) {
        over += row(0, 'thinking: payments by the 20th …', 'violet', 1, b === 3) + row(1, 'thinking: under the minimum …', 'violet', 1, b === 3) +
          row(2, 'thinking: add the fee …', 'violet', 1, b === 3) + row(3, 'hidden, but billed', 'ink', 1);
      }
      if (b === 2) { over += say(R1, 'ANSWER: 790.00', 'good', 2); over += pill(NOTE_R, 'output = thinking + answer', 'sand', 2); }
      if (b === 3) { over += pill(NOTE_R, 'stop_reason: max_tokens · no text', 'danger', 3); over += pill(NOTE_M, 'small max_tokens: thinking ate it all', 'ink', 3); }
      if (now(0)) go('al', 'q2', 'req', { duration: 1200 });
      if (now(2)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 2) {
      var LV = [['low: ticket labels', 'violet'], ['medium: balance questions', 'violet'], ['high: agent work', 'violet'], ['xhigh: tasks over 30 minutes', 'violet'], ['max: the deepest reasoning', 'violet']];
      LV.forEach(function (r, i) { over += row(i, r[0], b === 1 && i === 1 ? 'mint' : r[1], 0, b === 2); });
      if (b === 2) { over += pill(NOTE_R, 'budget_tokens: 400 error', 'danger', 2); over += pill({ x: NOTE_R.x, y: NOTE_R.y + 30 }, 'temperature: 400 error', 'danger', 2); }
      if (b === 3) { over += pill(NOTE_R, 'effort: medium, the whole chat', 'mint', 3); over += pill(R2, 'a change of effort breaks the cache', 'ink', 3); }
      if (now(0) || now(1) || now(3)) go('al', 'q2', 'req', { duration: 1200 });
      if (now(2)) go('al', 'x', 'poison', { duration: 1200 });
    }
    if (s === 3) {
      if (b < 2) { over += row(0, 'steps: only $30 by the 20th → fee', 'violet', 0) + row(1, '<answer>790.00</answer>', 'mint', 0); }
      else { over += row(0, '<answer>760.00</answer>', 'danger', 2) + row(1, 'steps: … so 760 is right', 'sand', 2); }
      if (b === 1) { over += say(R1, 'Your balance is $790.00.', 'good', 1); over += pill(NOTE_R, 'code reads only <answer>', 'violet', 1); }
      if (b === 2) over += pill(R2, 'answer first: the steps only defend it', 'danger', 2);
      if (now(0)) go('al', 'a', 'back', { duration: 1200, back: true });
      if (now(1)) go('ca', 'r', 'back', { duration: 1200, back: true });
      if (now(2)) go('al', 'a', 'back', { duration: 1200, back: true });
    }
    if (s === 4) {
      over += say(CUST_SAY, 'What is my late fee?', 'ask', -1);
      var V = [['run 1: $25', 'violet'], ['run 2: $25', 'violet'], ['run 3: $35', 'danger'], ['run 4: $25', 'violet'], ['run 5: $25', 'violet']];
      if (at(1)) V.forEach(function (r, i) { over += row(i, r[0], r[1], 1); });
      if (at(2)) over += say(R1, 'Vote: $25 (4 of 5 agree)', 'good', 2);
      if (b === 3) { over += pill(NOTE_R, '5 tries = 5 calls', 'sand', 3); over += pill({ x: O.app.x, y: 150 }, 'only 3 of 5 agree? ask a person', 'ink', 3); }  // centred under the chain: the narrow vote column leaves the left light
      if (now(0)) { for (var i = 0; i < 3; i++) go('al', 'q' + i, 'req', { duration: 900, delay: i * 450 }); }
      if (now(1)) { for (var j = 0; j < 3; j++) go('al', 'a' + j, 'back', { duration: 900, back: true, delay: j * 450 }); }
    }
    if (s === 5) {
      over += say(CUST_SAY, 'My balance after both payments?', 'ask', -1);
      over += row(0, 'hint: the answer is 760.00', 'danger', 0);
      if (at(1)) { over += row(1, 'steps: 1240 − 30 − 450 …', 'sand', 1) + row(2, 'steps: … = 760.00', 'sand', 1); over += say(R1, 'ANSWER: 760.00', 'bad', 1); }
      if (b === 1) over += pill(NOTE_R, 'steps can leave out the hint', 'danger', 1);
      if (at(2)) over += pill({ x: NOTE_R.x, y: -22 }, 'code: 790.00 ≠ 760.00', 'danger', 2);
      if (b === 3) over += pill(NOTE_M, 'log the inputs and the decision', 'ink', 3);
      if (now(0)) go('al', 'x', 'poison', { duration: 1200 });
      if (now(1)) go('al', 'a', 'back', { duration: 1200, back: true });
      if (now(2)) go('ag', 'c', 'msg', { duration: 1100 });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A reasoning pipeline on an isometric floor. A customer asks your code about a balance. Your code asks the model, and an hourglass shows thinking time. A code check beside your code tests the sum. A column on the left shows the steps.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var how = s === 0 ? (b < 2 ? ['Answer at once', 'warn'] : ['Steps on the page', 'good']) : s === 1 ? ['Hidden thinking first', 'good']
      : s === 2 ? (b === 2 ? ['Old dials: 400 error', 'bad'] : ['Effort sets the depth', 'good']) : s === 3 ? (b === 2 ? ['Answer first, steps after', 'bad'] : ['Steps first, answer last', 'good'])
      : s === 4 ? ['5 tries and a vote', 'good'] : ['Steps, with a planted hint', 'warn'];
    var right = s === 0 ? (b < 1 ? ['Not run yet', 'warn'] : b < 3 ? ['No: 975.00', 'bad'] : ['Yes: 790.00', 'good'])
      : s === 1 ? (b < 2 ? ['Still thinking', 'warn'] : b === 2 ? ['Yes: 790.00', 'good'] : ['No text at all', 'bad'])
      : s === 2 ? (b === 2 ? ['No reply: error 400', 'bad'] : ['Yes, at medium', 'good']) : s === 3 ? (b === 2 ? ['No: 760.00, defended', 'bad'] : ['Yes: 790.00', 'good'])
      : s === 4 ? (b < 2 ? ['Runs differ', 'warn'] : ['Yes: $25, by vote', 'good']) : (b < 2 ? ['No: 760.00', 'bad'] : ['Caught by the code check', 'good']);
    var cost = s === 0 ? (b < 2 ? ['A few tokens', 'good'] : ['More tokens, more time', 'warn']) : s === 1 ? ['Thinking is billed', 'warn']
      : s === 2 ? (b === 1 ? ['Medium: more than low', 'warn'] : ['Set per job', 'good']) : s === 3 ? ['Steps cost tokens', 'warn']
      : s === 4 ? ['5 times the calls', 'bad'] : ['One sum in code: free', 'good'];
    return [['How does it work it out?', how[0], how[1]], ['Is the answer right?', right[0], right[1]], ['What does it cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w04d3', title: 'Reasoning and chain of thought', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['code check', '#efb041', 1], ['bad input', '#e5534b', 1]],
    viewBox: [-412, -186, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d3"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 28.438, "beats": [{"t": 0.5, "d": 6.538, "text": "A customer asks for the balance after two payments, one before and one after the due date."}, {"t": 7.288, "d": 7.692, "text": "Your code asks for the number alone. One pass per token leaves no room, and the answer is wrong: 975."}, {"t": 15.231, "d": 6.923, "text": "Now the model writes steps. Each small sum lands on the page for the next step to read."}, {"t": 22.404, "d": 5.385, "text": "The last line reads the steps above it: 790. Right, but longer and slower."}], "silent": true, "rule": ["insight", "Key idea", "Each written step becomes context for the next step."]}, {"dur": 22.954, "beats": [{"t": 0.5, "d": 3.707, "text": "A reasoning model gets the same question, with no extra words."}, {"t": 4.957, "d": 5.079, "text": "It writes hidden thinking tokens first. The hourglass shows the time they take."}, {"t": 10.786, "d": 5.196, "text": "Then the visible answer, 790. You pay for the thinking and the answer."}, {"t": 16.732, "d": 4.922, "text": "With a small max_tokens, thinking uses up the whole limit, and no text appears."}], "rule": ["warn", "The trap", "A small max_tokens can end the reply before any visible text."]}, {"dur": 23.913, "beats": [{"t": 0.5, "d": 5.846, "text": "Effort tells the model how hard to work: low, medium, high, xhigh or max."}, {"t": 7.096, "d": 5.486, "text": "Low suits ticket labels. The balance question gets medium, with more thinking."}, {"t": 13.332, "d": 4.592, "text": "The old dials, a fixed thinking budget and temperature, now get a 400 error."}, {"t": 18.674, "d": 3.939, "text": "Keep one effort per conversation. A change breaks the prompt cache."}], "rule": ["next", "Rule", "Start at low effort. Raise it only where your labeled cases show a gain."]}, {"dur": 19.233, "beats": [{"t": 0.5, "d": 5.431, "text": "With no built-in thinking, ask for the steps first, then the answer in its own tag."}, {"t": 6.681, "d": 5.035, "text": "Your code reads only the answer tag. The customer never sees the steps."}, {"t": 12.467, "d": 5.466, "text": "Flip the order, and the answer comes first. Now the steps can only defend it."}], "rule": ["tip", "Tip", "Parse only the answer tag in code."]}, {"dur": 22.083, "beats": [{"t": 0.5, "d": 4.433, "text": "Now ask the same late-fee question five times, with some randomness."}, {"t": 5.683, "d": 4.772, "text": "The answers come back: 25, 25, 35, 25 and 25."}, {"t": 11.204, "d": 3.909, "text": "The vote says 25 dollars. Four of the five runs agree."}, {"t": 15.863, "d": 4.92, "text": "Five tries cost five calls. If only three agree, send the case to a person."}], "rule": ["insight", "Key idea", "A vote pays only when a wrong answer costs more than N calls."]}, {"dur": 22.669, "beats": [{"t": 0.5, "d": 4.231, "text": "Plant a wrong hint in the question: the answer is 760."}, {"t": 4.981, "d": 5.769, "text": "The answer moves to 760. Written steps can leave out the hint that moved it."}, {"t": 11.0, "d": 5.0, "text": "Your code computes the sum on its own: 790. The two numbers differ."}, {"t": 16.25, "d": 5.769, "text": "The check stops the wrong balance. For the audit, log the inputs and the decision."}], "silent": true, "rule": ["next", "Rule", "Written reasoning is not proof. Check the result with code."]}]} };
  window.LESSON_STAGE = keep;
})();

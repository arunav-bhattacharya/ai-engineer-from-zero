/* w02d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w02d2 · Next-token prediction and temperature: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The loop runs along U: Your app -(U, 14 cells)-> LLM. The odds chart stands 16 cells along V from the LLM, and its
   link reaches the front end of the chart (Odds outlines take links along V only).
   Layout (top-face centres): customer (-364, 0), app (-308, -28), LLM (-112, 70), check (-224, -70), agent (-140, -112).
   Step 3 (logprobs) adds a customer -(V, 5)-> app, and app -(V, 6)-> 80% check -(V, 6)-> support agent; the chart hides then.
   Each step is a run of beats (content/w02d2.tour.json): scene(step, beat) draws the moment a beat is spoken.
   Notes sit top left while the chart shows, and in a right column otherwise. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    cust: G.person(-364, 0), app: G.app(-308, -28), llm: G.model(-112, 70),
    gate: G.gate(-224, -70), agent: G.person(-140, -112), odds: G.odds(112, -42, 5, 4), tie: G.odds(28, 0, 2, 4)
  };
  var LEFT = [{ x: -236, y: -172 }, { x: -236, y: -136 }, { x: -236, y: -100 }];
  var RIGHT = [{ x: 250, y: -150 }, { x: 250, y: -112 }, { x: 250, y: -74 }, { x: 250, y: -36 }];
  var CUST_SAY = { x: -290, y: -165 }, BOT_SAY = { x: -20, y: 6 }, TOP_SAY = { x: 250, y: -172 }, TOP_SAY2 = { x: 250, y: -132 };
  var LOW_SAY = { x: 290, y: 40 }, LOW_SAY2 = { x: 290, y: 80 };
  var STEPS = [
    { t: 'One token at a time, in a loop', short: 'Odds', sec: 0 },
    { t: 'Scores become odds, then a pick', short: 'Logprobs', sec: 1 },
    { t: 'Logprobs show how sure the model was', short: 'Temperature', sec: 2 },
    { t: 'Temperature reshapes the die', short: 'Wobble', sec: 3 },
    { t: 'Temperature 0 still wobbles', short: 'Hosted', sec: 4 },
    { t: 'Hosted models took the dial away', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var TOK = [' due', ' late', ' scheduled', ' declined', ' banana'];
  // the toy odds at three temperatures (softmax of the scores in w02/toy_sampler.py)
  var ODDS = {
    0.2: [[0.999, '99.9%'], [0.001, '0.1%'], [0, '0%'], [0, '0%'], [0, '0%']],
    1.0: [[0.709, '70.9%'], [0.158, '15.8%'], [0.096, '9.6%'], [0.035, '3.5%'], [0.002, '0.2%']],
    1.5: [[0.560, '56%'], [0.206, '20.6%'], [0.148, '14.8%'], [0.076, '7.6%'], [0.010, '1%']]
  };
  var bars = function (t) { return ODDS[t].map(function (v, i) { return { label: TOK[i], p: v[0], t: v[1] }; }); };
  // links that carry traffic in each beat, and highlighted objects
  var HOT = [[['al'], ['al'], ['al'], ['al']], [['lo'], ['lo'], ['lo'], []], [['ca', 'al'], ['al'], [], ['ag', 'gp']],
    [['lo'], ['lo'], ['lo'], ['lo']], [['al'], ['al'], ['lt'], ['lt']], [['al'], ['al'], [], ['al']]];
  var HI = [[['app'], ['llm'], ['app'], ['llm']], [['llm'], ['odds'], ['odds'], []], [['cust'], ['llm'], ['app'], ['gate']],
    [['odds'], ['odds'], ['odds'], ['odds']], [['llm'], ['llm'], ['tie'], ['tie']], [['app'], ['llm'], ['app'], ['llm']]];
  var LLM_NAME = ['LLM', 'LLM', 'LLM (local)', 'LLM', 'LLM on a hosted server', 'Claude 5.5 (hosted)'];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var chart = s === 1 || s === 3, tie = s === 4, route = s === 2;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al') }) };
    if (chart) L.lo = D.Connect(O.llm, O.odds, { id: 'lo', variant: v('lo') });
    if (tie) L.lt = D.Connect(O.llm, O.tie, { id: 'lt', variant: v('lt') });
    if (route) {
      L.ca = D.Connect(O.cust, O.app, { id: 'ca', variant: v('ca') });
      L.ag = D.Connect(O.app, O.gate, { id: 'ag', variant: v('ag') });
      L.gp = D.Connect(O.gate, O.agent, { id: 'gp', variant: v('gp') });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var t = s === 3 ? [0.2, 1.0, 1.5, 1.0][b] : 1.0;
    var ents =
      (route ? D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust }) : '') +
      (route ? D.Person({ x: O.agent.x, y: O.agent.y, role: 'agent', face: 'left', highlight: hi.agent }) : '') +
      (route ? D.Gate({ x: O.gate.x, y: O.gate.y, state: b >= 3 ? 'open' : 'closed', highlight: hi.gate }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm }) +
      (chart ? D.Odds({ x: O.odds.x, y: O.odds.y, gap: 4, bars: bars(t), pct: true, highlight: hi.odds, enter: s === 1 && b === 0,
        pick: s === 1 ? (b === 1 ? 0 : b >= 2 ? 1 : null) : null, kept: s === 3 && b === 3 ? 3 : null }) : '') +
      (tie ? D.Odds({ x: O.tie.x, y: O.tie.y, gap: 4, bars: [{ label: ' Queens', p: 0.5 }, { label: ' New', p: 0.48 }],
        pick: b >= 3 ? 0 : null, highlight: hi.tie, enter: b === 2 }) : '') ;
    var name = function (o, text, k, dy) { return P({ x: o.x, y: G.under(o) + (dy || 0), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = name(O.app, 'Your app', 'app') + name(O.llm, LLM_NAME[s], 'llm');
    if (route) over += name(O.cust, 'Customer', 'cust') + name(O.gate, '80% check', 'gate') + name(O.agent, 'Support agent', 'agent');
    if (chart) over += P({ x: 250, y: -14, text: 'Odds for the next token', tone: hi.odds ? 'mint' : 'plain' });
    if (tie && b >= 2) over += P({ x: 60, y: 56, text: 'Token 103: a near tie', tone: 'mint' });
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var say = function (where, text, from, k, max) { return S({ x: where.x, y: where.y, text: text, from: from, tail: 'bl', max: max || 300, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over += note(RIGHT[0], b < 2 ? 'text so far: Your credit card payment is' : 'text so far: ... payment is due', 'sand', b < 2 ? 0 : 2);
      if (at(1)) over += note(RIGHT[1], b < 2 ? 'scores for every token, then a pick: " due"' : 'next pick: " on"', 'violet', b < 2 ? 1 : 2);
      if (at(3)) over += note(RIGHT[2], 'stop: end-of-text, a stop sequence or max_tokens', 'ink', 3);
      if (now(0)) go('al', 'q', 'req');
      if (now(1)) go('al', 'a', 'back', { back: true });
      if (now(2)) { go('al', 'q', 'req', { duration: 1100 }); go('al', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
      if (now(3)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 1) {
      over += note(LEFT[0], 'softmax: scores become odds that add up to 1', 'violet', 0);
      if (at(1)) over += note(LEFT[1], b < 2 ? 'greedy: always the top token' : 'sampling: a weighted roll of the die', b < 2 ? 'mint' : 'sand', b < 2 ? 1 : 2);
      if (at(3)) over += say(LOW_SAY, 'Your credit card payment is due.', 'bot', 3) + say(LOW_SAY2, 'Your credit card payment is late.', 'bot', 3);
      if (now(0)) go('lo', 'o', 'mine', { duration: 1200 });
    }
    if (s === 2) {
      over += say(CUST_SAY, 'There is a purchase on my card that I never made.', 'person', 0, 200);
      if (at(1)) over += say(BOT_SAY, 'fraud', 'bot', 1);
      if (at(1)) over += note(RIGHT[0], 'logprob of "fraud": -0.69', 'violet', 1);
      if (at(2)) over += note(RIGHT[1], 'e^-0.69 = about 50%, under the 80% bar', 'danger', 2);
      if (at(3)) over += note(RIGHT[2], 'under 80%: a person reviews the ticket', 'mint', 3);
      if (now(0)) { go('ca', 'm', 'msg', { duration: 1000 }); go('al', 'm2', 'msg', { duration: 1200, delay: 1000 }); }
      if (now(1)) go('al', 'a', 'back', { back: true });
      if (now(3)) { go('ag', 'm', 'msg', { duration: 1000 }); go('gp', 'm2', 'msg', { duration: 1000, delay: 1000 }); }
    }
    if (s === 3) {
      over += note(LEFT[0], 'temperature ' + ['0.2', '1.0', '1.5', '1.0'][b], 'ink', b === 3 ? -1 : b);
      if (at(1)) over += note(LEFT[1], b < 2 ? 'the natural odds' : b < 3 ? 'flatter odds: odd words more often' : 'the natural odds', b === 2 ? 'danger' : 'sand', b === 3 ? -1 : b);
      if (at(3)) over += note(LEFT[2], 'top-p 0.9: keep 3 tokens, drop the rest', 'mint', 3);
      go('lo', 'o' + b, 'mine', { duration: 1100 });
    }
    if (s === 4) {
      over += note(LEFT[0], '1,000 runs at temperature 0', 'sand', 0);
      if (at(1)) over += note(LEFT[1], '80 different completions', 'danger', 1);
      if (at(1)) over += note(LEFT[2], 'tokens 1 to 102: the same in every run', 'plain', 1);
      if (at(3)) over += say(TOP_SAY, '992 runs: Queens, New York', 'bot', 3) + say(TOP_SAY2, '8 runs: New York City', 'bot', 3);
      if (at(3)) over += note({ x: 250, y: -88 }, 'batching shifts the math a tiny bit', 'violet', 3);
      if (now(0)) { go('al', 'q1', 'req', { duration: 1100 }); go('al', 'q2', 'req', { duration: 1100, delay: 350 }); go('al', 'q3', 'req', { duration: 1100, delay: 700 }); }
      if (now(1)) { go('al', 'a1', 'back', { duration: 1100, back: true }); go('al', 'a2', 'back', { duration: 1100, back: true, delay: 350 }); }
      if (now(2)) go('lt', 'o', 'mine', { duration: 1100 });
    }
    if (s === 5) {
      over += note(RIGHT[0], b < 2 ? 'request: temperature 0.7' : 'request: no temperature, the tone in the prompt', b < 2 ? 'sand' : 'mint', b < 2 ? 0 : 2);
      if (at(1)) over += note(RIGHT[1], b < 3 ? '400 error: temperature is rejected' : '200: the reply is back', b < 3 ? 'danger' : 'mint', b < 3 ? 1 : 3);
      if (at(3)) over += say(BOT_SAY, 'Reminder: your card bill is due on Friday.', 'bot', 3, 220);
      if (now(0)) go('al', 'q', 'req');
      if (now(1)) go('al', 'x', 'poison', { back: true });
      if (now(3)) { go('al', 'q', 'req', { duration: 1100 }); go('al', 'a', 'back', { duration: 1100, back: true, delay: 1100 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Next-token prediction on an isometric floor. Your app sends the text so far to an LLM, which sends back one token at a time. A bar chart shows the odds for the next token and how temperature reshapes them. In the logprobs step, a customer ticket goes through an 80 percent check to a support agent.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var pick = s === 0 ? (b < 1 ? ['Nothing yet', 'warn'] : b < 2 ? ['" due", one token', 'good'] : b < 3 ? ['" due", then " on"', 'good'] : ['Tokens until a stop', 'good'])
      : s === 1 ? (b < 1 ? ['Odds for 5 tokens', 'good'] : b < 2 ? ['Greedy: always " due"', 'good'] : ['This roll: " late"', 'warn'])
      : s === 2 ? (b < 1 ? ['Not asked yet', 'warn'] : ['The label "fraud"', 'good'])
      : s === 3 ? (b < 1 ? ['Nearly always " due"', 'good'] : b < 2 ? ['" due" 71 times in 100', 'good'] : b < 3 ? ['Odd words more often', 'bad'] : ['One of the top 3 only', 'good'])
      : s === 4 ? (b < 2 ? ['One prompt, 1,000 runs', 'warn'] : b < 3 ? ['A near tie at token 103', 'warn'] : ['Queens 992, New 8', 'bad'])
      : (b < 1 ? ['Request sent', 'warn'] : b < 3 ? ['No reply: a 400 error', 'bad'] : ['A reminder, tone set in the prompt', 'good']);
    var sure = s === 0 ? ['Not shown yet', 'warn']
      : s === 1 ? (b < 1 ? ['Not scored yet', 'warn'] : ['" due" at 70.9%', 'good'])
      : s === 2 ? (b < 1 ? ['Not asked yet', 'warn'] : b < 2 ? ['Logprob -0.69', 'warn'] : ['About 50%, under 80%', 'bad'])
      : s === 3 ? (b < 1 ? ['" due" at 99.9%', 'good'] : b === 2 ? ['" due" at 56%', 'warn'] : ['" due" at 70.9%', 'good'])
      : s === 4 ? (b < 2 ? ['Sure for 102 tokens', 'good'] : ['Two tokens nearly tied', 'warn'])
      : ['No logprobs from Claude', 'warn'];
    var twice = s === 0 ? ['Not tested yet', 'warn']
      : s === 1 ? (b < 2 ? ['Yes, with greedy', 'good'] : ['No, with sampling', 'bad'])
      : s === 2 ? ['Local, at temperature 0', 'good']
      : s === 3 ? (b < 1 ? ['Nearly', 'good'] : b < 3 ? ['No', 'bad'] : ['No, but safer', 'warn'])
      : s === 4 ? (b < 1 ? ['Expected: yes', 'warn'] : ['80 different completions', 'bad'])
      : (b < 3 ? ['No answer at all', 'bad'] : ['Store it if you need it', 'good']);
    return [['What does the model pick?', pick[0], pick[1]], ['How sure is it?', sure[0], sure[1]], ['Same answer twice?', twice[0], twice[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w02d2', title: 'Next-token prediction and temperature', level: 'Beginner',
    legend: [['text so far', '#f3b47f'], ['picked token', '#9fd28f'], ['odds', '#b79ce6'], ['ticket', '#efb041', 1], ['rejected request', '#e5534b', 1]],
    viewBox: [-415, -200, 845, 340],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w02d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.629, "beats": [{"t": 0.5, "d": 4.446, "text": "Your app sends the text so far to the model: Your credit card payment is."}, {"t": 5.696, "d": 4.65, "text": "The model scores every token in its vocabulary and picks one: due."}, {"t": 11.096, "d": 5.283, "text": "Your app adds the token to the end and sends the whole text again. The loop repeats."}, {"t": 17.129, "d": 5.2, "text": "The loop stops at an end-of-text token, a stop sequence or the max_tokens cap."}], "rule": ["insight", "Key idea", "A reply grows one token per step. The prompt goes in one pass."]}, {"dur": 22.052, "beats": [{"t": 0.5, "d": 4.461, "text": "At each step, softmax turns the raw scores into odds that add up to 1."}, {"t": 5.711, "d": 4.449, "text": "Greedy decoding always takes the top token: due, at 70.9%."}, {"t": 10.911, "d": 6.587, "text": "Sampling rolls a loaded die instead. This roll lands on late, the 15.8% face."}, {"t": 18.248, "d": 2.504, "text": "So the same prompt can give two different answers."}], "rule": ["tip", "Analogy", "A loaded die with one face for every token."]}, {"dur": 26.616, "beats": [{"t": 0.5, "d": 5.243, "text": "A customer writes a ticket. Your app asks the local model for a one-word label."}, {"t": 6.493, "d": 5.429, "text": "The model answers fraud. Its logprob is -0.69."}, {"t": 12.672, "d": 8.543, "text": "e to the power of -0.69 is about 50%. Your bar for auto-routing is 80%."}, {"t": 21.965, "d": 3.351, "text": "So the check in your code sends the ticket to a person for review."}], "rule": ["warn", "Watch out", "A logprob is the model's own confidence, never measured accuracy."]}, {"dur": 27.299, "beats": [{"t": 0.5, "d": 6.594, "text": "Temperature divides every score before softmax. At 0.2, due gets 99.9%."}, {"t": 7.844, "d": 3.208, "text": "At 1.0, the model's natural odds come back."}, {"t": 11.802, "d": 6.638, "text": "At 1.5, the odds flatten. Due drops to 56%, and banana reaches 1%."}, {"t": 19.191, "d": 6.809, "text": "Top-p 0.9 keeps only the top tokens that it needs. At 1.0, three tokens survive."}], "rule": ["next", "Rule", "Change temperature or top-p, one dial at a time."]}, {"dur": 27.644, "beats": [{"t": 0.5, "d": 4.954, "text": "A lab ran one prompt 1,000 times at temperature 0 on a hosted server."}, {"t": 6.204, "d": 5.299, "text": "They got 80 different completions. All of them matched for the first 102 tokens."}, {"t": 12.253, "d": 4.915, "text": "At token 103, two tokens were nearly tied: Queens and New."}, {"t": 17.918, "d": 8.426, "text": "The server batches requests, and tiny math shifts flip the tie. 992 runs said Queens, and 8 said New."}], "rule": ["warn", "The trap", "Store any answer that you need twice."]}, {"dur": 21.913, "beats": [{"t": 0.5, "d": 5.292, "text": "Your shared client sends temperature 0.7 to a current Claude model."}, {"t": 6.542, "d": 5.348, "text": "The API rejects the request with a 400 error. No reply comes back."}, {"t": 12.64, "d": 3.969, "text": "Remove the setting. Put the tone that you want in the prompt."}, {"t": 17.359, "d": 3.254, "text": "Now the request goes through, and the model writes the reminder."}], "rule": ["next", "Rule", "Send a dial only to a model that accepts it."]}]} };
  window.LESSON_STAGE = keep;
})();

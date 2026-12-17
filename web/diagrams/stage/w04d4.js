/* w04d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w04d4 · Context engineering: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Your code is the hub: Customer -(U, 10 cells)-> Your code, Policy docs -(V, 10)-> Your code, Your code -(U, 10)-> The model,
   and in step 5 Your code -(V, 10)-> Notes. The stage centres on your code. The hourglass of step 2 stands at the notes'
   place, the mirror of the customer. The left column shows the parts of the context in each beat; the right notes sit at the same distance.
   Each step is a run of beats (content/w04d4.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { cust: G.person(-112, -70), app: G.app(28, 0), llm: G.model(168, 70), docs: G.docs(-112, 70), shelf: G.shelf(-112, 70),
    notes: G.docs(168, -70), glass: G.hourglass(168, -70) };
  var CUST_SAY = { x: -190, y: -150 }, R1 = { x: 246, y: -150 }, NOTE_R = { x: 328, y: -40 }, NOTE_M = { x: 328, y: 150 }, NOTE_T = { x: 328, y: -150 };
  var COLX = -272, ROW0 = -40, GAP = 26;
  var STEPS = [
    { t: 'The model knows what you send', short: 'More can hurt', sec: 0 },
    { t: 'More context can hurt', short: 'Order', sec: 1 },
    { t: 'Stable first, the question last', short: 'Trim', sec: 2 },
    { t: 'Trim and summarize', short: 'Long tasks', sec: 3 },
    { t: 'Long tasks outgrow the window', short: 'Measure', sec: 4 },
    { t: 'Measure what you send', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['ca'], ['da'], ['da'], ['al']], [['da'], ['al'], ['al'], []], [[], [], ['al'], ['al']], [['al'], [], ['al'], []],
    [['al'], ['al'], ['an'], ['al']], [[], [], ['al'], ['al']]];
  var HI = [[['cust'], ['app'], ['app'], ['llm']], [['shelf'], ['llm'], ['llm'], []], [['app'], ['app'], ['app'], ['app']],
    [['app'], ['app'], ['llm'], ['app']], [['llm', 'glass'], ['llm'], ['notes'], ['app']], [['app'], ['app'], ['llm'], ['llm']]];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var big = s === 1, notes = s === 4 && b >= 2, slow = (s === 1 && b >= 1) || (s === 4 && b === 0);
    var src = big ? O.shelf : O.docs;
    var L = {
      ca: D.Connect(O.cust, O.app, { id: 'ca', heads: 'both', variant: v('ca') }),
      da: D.Connect(src, O.app, { id: 'da', variant: v('da') }),
      al: D.Connect(O.app, O.llm, { id: 'al', heads: 'both', variant: v('al'), busy: (s === 1 && b === 0) || (s === 4 && b === 0) })
    };
    if (notes) L.an = D.Connect(O.app, O.notes, { id: 'an', heads: 'both', variant: v('an') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var guess = (s === 1 && b >= 2) || (s === 5 && b === 2);
    var ents =
      D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust, dim: s === 4 || s === 5 }) +
      (big ? D.Shelf({ x: O.shelf.x, y: O.shelf.y, highlight: hi.shelf, enter: now(0) })
        : D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 0 ? 3 : null, highlight: hi.docs })) +
      (notes ? D.Docs({ x: O.notes.x, y: O.notes.y, count: null, highlight: hi.notes, enter: now(2) }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: guess ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      (slow ? D.Hourglass({ x: O.glass.x, y: O.glass.y, fill: s === 1 ? 0.25 : 0.5, highlight: hi.glass }) : '');
    var names = [['cust', 'Customer'], ['app', 'Your code'], ['llm', 'The model'], [big ? 'shelf' : 'docs', big ? 'Whole manual' : 'Policy docs']];
    if (notes) names.push(['notes', 'NOTES.md']);
    var over = names.map(function (r) {
      var o = O[r[0]];
      return P({ x: o.x, y: G.under(o), text: r[1], tone: hi[r[0]] ? 'mint' : 'plain' });
    }).join('');
    var pill = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var row = function (i, text, tone, k, dim) { var p = pill({ x: COLX, y: ROW0 + i * GAP }, text, tone, k); return dim ? '<g opacity=".4">' + p + '</g>' : p; };
    var say = function (where, text, tone, k, o) { return S(Object.assign({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 260, enter: now(k) }, o || {})); };
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1200 }, o || {})]); };
    if (s < 4) over += say(CUST_SAY, 'Why was I charged a late fee?', 'ask', s === 0 ? 0 : -1);
    if (s === 0) {
      if (at(1)) over += row(0, 'rules: 600 tokens', 'violet', 1) + row(1, '3 policy sections: 1,500', 'violet', 1);
      if (at(2)) over += row(2, 'summary of old chat: 200', 'sand', 2) + row(3, 'last 4 turns: 400', 'sand', 2);
      if (at(3)) { over += row(4, 'question: about 10', 'mint', 3); over += pill(NOTE_R, 'the question: under 1% of the call', 'sand', 3); }
      if (now(0)) go('ca', 'q', 'req');
      if (now(1) || now(2)) go('da', 'd', 'msg', { duration: 1100 });
      if (now(3)) go('al', 'c', 'req', { duration: 1200 });
    }
    if (s === 1) {
      over += row(0, 'whole manual: 41,000 tokens', 'danger', 0) + row(1, 'full history: 6,200 tokens', 'sand', 0) + row(2, 'question: 25 tokens', 'mint', 0, b === 3);
      if (b === 1) over += pill(NOTE_R, 'the fee rule: 1 line in 47,405 tokens', 'sand', 1);
      if (at(2)) over += say(R1, 'Your late fee is $35.', 'bad', 2);
      if (b === 2) over += pill(NOTE_R, 'clash: the old table says $35', 'danger', 2);
      if (b === 3) {
        over += row(4, 'poisoning: a made-up fact', 'violet', 3) + row(5, 'distraction: far too long', 'violet', 3) +
          row(6, 'confusion: too many tools', 'violet', 3) + row(7, 'clash: two rules disagree', 'danger', 3);
        over += pill(NOTE_M, 'context is not free', 'ink', 3);
      }
      if (now(0)) go('da', 'm', 'heavy', { duration: 1400 });
      if (now(1)) go('al', 'c', 'heavy', { duration: 1400 });
      if (now(2)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    if (s === 2) {
      var ts = b === 2;
      if (ts) over += row(-1, 'timestamp 10:42:07', 'danger', 2);
      over += row(0, '1 rules + output format', 'violet', 0) + row(1, '2 tool definitions', 'violet', 0) + row(2, '3 fixed examples', 'violet', 0) + row(3, '4 documents, tagged', 'violet', 0);
      if (at(1)) over += row(4, '5 summary of older chat', 'sand', 1) + row(5, '6 recent turns', 'sand', 1) + row(6, '7 the question, last', 'mint', 1);
      if (b === 3) over += row(7, 'timestamp 10:42:07', 'sand', 3);
      if (b === 2) over += pill(NOTE_R, 'cache: 21 of 148 characters match', 'danger', 2);
      if (b === 3) over += pill(NOTE_R, 'cache: 147 of 148 characters match', 'mint', 3);
      if (now(2)) go('al', 'x', 'poison', { duration: 1200 });
      if (now(3)) go('al', 'c', 'req', { duration: 1200 });
    }
    if (s === 3) {
      if (b === 0) { over += row(0, 'turns 1 to 31: 6,200 tokens', 'sand', 0); over += pill(NOTE_R, 'mostly small talk', 'sand', 0); }
      if (at(1)) {
        over += (b < 2 ? row(0, 'turns 1 to 27: old', 'sand', -1, true) : row(0, 'summary: 90 tokens', 'violet', 2)) +
          row(1, 'last 4 turns: 160 tokens', 'mint', 1);
      }
      if (b === 1) over += pill(NOTE_R, 'a trim rule in code', 'mint', 1);
      if (b === 2) over += pill(NOTE_R, 'a second call writes the summary', 'violet', 2);
      if (b === 3) { over += pill(NOTE_R, 'kept exact: $25, 3 Oct, BP-48213', 'mint', 3); over += pill(NOTE_M, 'never trim the rules or the question', 'ink', 3); }
      if (now(0)) go('al', 'h', 'heavy', { duration: 1400 });
      if (now(2)) { go('al', 'q', 'req', { duration: 1000 }); go('al', 's', 'back', { duration: 1000, back: true, delay: 1000 }); }
    }
    if (s === 4) {
      if (b === 0) over += pill(NOTE_R, 'an hour of tool calls: near the limit', 'danger', 0);
      if (at(1)) over += row(0, 'compaction: summarize, carry on', 'violet', 1, b === 3);
      if (at(2)) over += row(1, 'notes: written outside the window', 'violet', 2, b === 3);
      if (b === 3) {
        over += row(2, 'sub-agents: clean windows', 'violet', 3) + row(3, 'just in time: pointers + a tool', 'violet', 3);
        over += pill(NOTE_T, 'fewer than 30 tools per task', 'ink', 3);
      }
      if (now(0)) go('al', 't', 'heavy', { duration: 1400 });
      if (now(1)) go('al', 's', 'back', { duration: 1100, back: true });
      if (now(2)) go('an', 'w', 'write', { duration: 1100 });
      if (now(3)) go('al', 'c', 'req', { duration: 1100 });
    }
    if (s === 5) {
      if (b < 2) {
        var R = [['rules: 180', 'violet'], ['docs: 420', 'violet'], ['summary: 90', 'sand'], ['recent: 160', 'sand'], ['question: 25', 'mint'], ['total: 875 tokens', 'ink']];
        R.forEach(function (r, i) { over += row(i, r[0], r[1], 0); });
        over += pill(NOTE_R, b === 0 ? 'about 4 characters = 1 token' : 'a budget per part, an alert near the limit', b === 0 ? 'sand' : 'mint', b);
      } else {
        over += say(CUST_SAY, 'What is the code on line 1?', 'ask', 2);
        over += row(0, 'prompt: about 8,000 tokens', 'sand', 2);
        if (b === 2) { over += say(R1, 'I see no code.', 'bad', 2); over += pill(NOTE_R, 'llamacpp: cut at 4,096, no error', 'danger', 2); }
        if (b === 3) { over += say(R1, 'The code is ZEBRA-42.', 'good', 3); over += pill(NOTE_R, 'context length: 32,768', 'mint', 3); }
      }
      if (now(2)) go('al', 'x', 'heavy', { duration: 1300 });
      if (now(3)) go('al', 'a', 'back', { duration: 1100, back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A context pipeline on an isometric floor. A customer asks your code about a late fee. Policy documents feed your code, and your code sends the context to the model. A column on the left lists the parts of the context and their token counts.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var see = s === 0 ? (b < 1 ? ['Only its training', 'warn'] : ['Rules, docs, chat, question', 'good']) : s === 1 ? ['The whole manual', 'bad']
      : s === 2 ? (b === 2 ? ['A timestamp first', 'bad'] : ['Stable first, question last', 'good']) : s === 3 ? (b === 0 ? ['All 31 turns', 'warn'] : ['4 turns and a summary', 'good'])
      : s === 4 ? (b === 0 ? ['Near the limit', 'bad'] : ['What fits, plus pointers', 'good']) : (b === 2 ? ['The first part is cut', 'bad'] : ['Every part, counted', 'good']);
    var right = s === 0 ? (b < 3 ? ['Not sent yet', 'warn'] : ['One fee rule in view', 'good'])
      : s === 1 ? (b < 2 ? ['Hard to say', 'warn'] : ['No: $35, an old rule', 'bad'])
      : s === 2 ? ['Same answer, any order', 'good'] : s === 3 ? (b === 3 ? ['Yes: exact facts kept', 'good'] : ['Yes, if facts stay exact', 'warn'])
      : s === 4 ? (b === 0 ? ['At risk near the limit', 'warn'] : ['Yes: facts kept outside', 'good']) : (b === 2 ? ['No: code not seen', 'bad'] : b === 3 ? ['Yes: ZEBRA-42', 'good'] : ['Yes, and measured', 'good']);
    var cost = s === 0 ? (b < 3 ? ['Tokens per part', 'good'] : ['About 2,700 tokens', 'good']) : s === 1 ? ['47,405 tokens a call', 'bad']
      : s === 2 ? (b === 2 ? ['Full price: no cache', 'bad'] : ['Cached start: cheaper', 'good'])
      : s === 3 ? (b === 0 ? ['6,200 tokens of history', 'bad'] : b === 2 ? ['One more call to summarize', 'warn'] : ['Recent turns: 160 tokens', 'good'])
      : s === 4 ? (b === 0 ? ['Grows with every call', 'bad'] : ['Stays inside the budget', 'good']) : (b < 2 ? ['875 tokens, 50 times less', 'good'] : b === 2 ? ['Cheap, but cut', 'bad'] : ['A slower reload', 'warn']);
    return [['What does the model see?', see[0], see[1]], ['Is the answer right?', right[0], right[1]], ['What does it cost?', cost[0], cost[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w04d4', title: 'Context engineering', level: 'Beginner',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['documents', '#efb041', 1], ['too much', '#e8834d', 1], ['notes', '#5d5466', 1]],
    viewBox: [-412, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w04d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 27.112, "beats": [{"t": 0.5, "d": 4.036, "text": "A customer asks the bill-pay bot: why was I charged a late fee?"}, {"t": 5.286, "d": 6.289, "text": "The model knows only its training and what your code sends. Your code builds the context from parts."}, {"t": 12.326, "d": 8.049, "text": "The rules take 600 tokens, three policy sections 1,500, a summary 200, and the last four turns 400."}, {"t": 21.125, "d": 4.687, "text": "The question takes about 10 tokens. That is under 1 percent of the call."}], "rule": ["insight", "Key idea", "Context engineering picks what the model sees, and in what order."]}, {"dur": 28.48, "beats": [{"t": 0.5, "d": 6.526, "text": "Now your code sends the whole manual and the full history: 41,000 and 6,200 tokens."}, {"t": 7.776, "d": 5.007, "text": "Attention is shared. The one line with the fee rule competes with everything else."}, {"t": 13.533, "d": 6.495, "text": "The manual still holds the fee table of last year. The two rules clash, and the bot says $35."}, {"t": 20.778, "d": 6.402, "text": "Drew Breunig names four failures: poisoning, distraction, confusion and clash. Context is not free."}], "rule": ["warn", "The trap", "Context is not free: more tokens cost money, time and accuracy."]}, {"dur": 32.52, "beats": [{"t": 0.5, "d": 6.258, "text": "Stable parts go first: the rules, the tool definitions, the fixed examples, then the documents."}, {"t": 7.508, "d": 5.448, "text": "The parts that change go last: the summary, the recent turns, and the question at the very end."}, {"t": 13.706, "d": 9.116, "text": "A timestamp at the top changes the start on every call. Only 21 of 148 characters match, so the cache misses."}, {"t": 23.572, "d": 7.648, "text": "Move the timestamp to the end. Now 147 of 148 characters match, and the cache hits."}], "rule": ["next", "Rule", "Put the stable parts first and the question last."]}, {"dur": 25.29, "beats": [{"t": 0.5, "d": 5.223, "text": "The chat now has 31 turns and 6,200 tokens, and most of it is small talk."}, {"t": 6.473, "d": 4.875, "text": "Your code keeps the last four turns word for word, with a rule that you can unit test."}, {"t": 12.098, "d": 4.528, "text": "A second call turns the older 27 turns into a short summary of 90 tokens."}, {"t": 17.375, "d": 6.614, "text": "The summary keeps the exact facts: the $25 fee, 3 October and reference BP-48213."}], "rule": ["tip", "Tip", "Tell the summarizer to keep amounts, dates and references word for word."]}, {"dur": 26.054, "beats": [{"t": 0.5, "d": 5.706, "text": "An agent works through failed payments for an hour. Its context grows with every tool call."}, {"t": 6.956, "d": 5.242, "text": "Compaction: near the limit, the model summarizes the work so far and carries on from the summary."}, {"t": 12.949, "d": 4.889, "text": "Structured notes: the model writes NOTES.md outside the window, and reads it back later."}, {"t": 18.587, "d": 6.167, "text": "Sub-agents work in clean windows. Just-in-time retrieval keeps pointers and loads the data with a tool."}], "rule": ["insight", "Key idea", "Keep pointers in the context, and load the data when the task needs it."]}, {"dur": 27.669, "beats": [{"t": 0.5, "d": 5.769, "text": "Count tokens per part, and log them. The fixed bot sends 875 tokens in all."}, {"t": 6.519, "d": 5.769, "text": "Give each part a budget, and alert when a call gets close to the limit."}, {"t": 12.538, "d": 8.462, "text": "On the llamacpp runner, Ollama cuts long input to fit 4,096 tokens, with no error. The code on line 1 is gone."}, {"t": 21.25, "d": 5.769, "text": "Raise the context length to 32,768. The model reads the whole prompt and answers ZEBRA-42."}], "silent": true, "rule": ["next", "Rule", "Give each part a budget, and log what you send."]}]} };
  window.LESSON_STAGE = keep;
})();

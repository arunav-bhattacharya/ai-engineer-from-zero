/* w13d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w13d1 · Tracing (capstone): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The helper (an app) sits where two axis lines cross, at the centre of an X of 8-cell spokes: Ana up the -U line, the
   local model along V (it serves the router call and the answer call), the policy docs along -V and the trace file (a
   ledger) along U. Step 2 adds a stack of open spans (the ContextVar); step 3 adds a card; step 4 adds Phoenix and Langfuse
   on the ledger's own axis lines, 8 cells each, a mirror pair; step 5 adds a lens. The viewBox is centred on the helper
   (x = CX); notes stand in two columns at CX ± 270.
   The story, in seven lines:
   1. The place: the Acme BillPay helper on your Mac, with its trace file.
   2. The people: Ana, a customer, and you, who read the traces.
   3. The stake: Ana asks if she can schedule a payment for next year and gets the refusal, though the docs say 60 days.
   4. The search: Ana's turn as a tree of spans: the router, retrieval and the answer call, each with its own line.
   5. The first fix: record the full prompt and reply of every turn; it fills the file with the words of every user.
   6. The turn: numbers by default, then read the tree from the top: retrieval kept the 60-day rule, the answer refused.
   7. The return: Ana's question again; a 90-day question gets a correct no, so the fix goes to the answer step, and in
      your code each reply carries its trace id.
   Each step is a run of beats (content/w13d1.tour.json). New steps play silent until they are voiced. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { user: G.person(-196, -98), app: G.app(-84, -42), model: G.model(28, -98), docs: G.shelf(-196, 14), led: G.ledger(28, 14),
    phx: G.server(140, -42), team: G.server(140, 70), lens: G.lens(-84, 84), card: G.card(-84, 84) };
  var USER_SAY = { x: -194, y: -150 };
  var CX = -84, ROWS = [-47, -13, 21, 55], TOPS = [-160, -132];   // the helper's x (the stage centre line); note rows
  var LN = function (i) { return { x: CX - 270, y: ROWS[i] }; }, RN = function (i) { return { x: CX + 270, y: ROWS[i] }; };   // the two columns of notes
  var LT = function (i) { return { x: CX - 270, y: TOPS[i] }; }, RT = function (i) { return { x: CX + 270, y: TOPS[i] }; };   // step 4: the columns move up, clear of Phoenix; its first note stands on the centre line (MID)
  var MID = { x: CX, y: TOPS[0] };
  var STK = { x: CX, y: 84, hu: 34, hv: 34, t: 10, gap: 24 };   // step 2: the open spans, top first, on the centre line below the helper
  var LOW = { x: CX, y: -150 };   // step 2: its note, on the centre line above the helper
  var STEPS = [
    { t: 'Ana gets no answer, and one line cannot say why', short: 'Open and close', sec: 0 },
    { t: 'Each step opens a span, finds its parent and writes one line', short: 'Numbers and text', sec: 1 },
    { t: 'Full text in each trace keeps the words of every user', short: 'Where traces go', sec: 2 },
    { t: 'The viewer finds Ana\'s tree, and a pay request costs 8 units', short: 'Read the tree', sec: 3 },
    { t: 'The search kept the 60-day rule, so the answer step is at fault', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user'], ['model', 'docs'], ['led'], ['led']], [['app'], ['docs'], ['led'], ['model']], [['user'], ['led'], ['model'], ['led']],
    [['led'], ['phx'], ['team'], ['team']], [['led'], ['docs'], ['model'], ['user']]];
  var HOT = [[['ua'], ['am', 'ad'], ['al'], ['al']], [['ua'], ['ad'], ['al'], ['am']], [['ua'], ['al'], ['am'], ['al']],
    [['al'], [], ['lt'], ['lt']], [[], ['ad'], ['am'], ['ua']]];
  // what the trace file holds: its name, then the filled rows for each beat
  var LED = [['traces.jsonl', 0, 0, 1, 4], ['traces.jsonl', 0, 2, 3, 4], ['traces.jsonl', 4, 6, 6, 6],
    ['traces.jsonl', 6, 6, 6, 6], ['trace 684a982c', 4, 4, 4, 4]];
  // step 2: the stack of open spans for each beat (top first)
  var OPEN = [[['root span', 'violet']], [['retrieval', 'mint'], ['root span', 'plain']],
    [['root span', 'violet']], [['answer: error', 'danger'], ['root span', 'plain']]];
  var OPEN_NOTE = [['opens: it puts itself in the ContextVar', 'violet'], ['the child reads its parent there', 'violet'],
    ['closes: time · status · one line', 'mint'], ['demo: tool 120.3 ms · answer: error', 'danger']];

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var L = {
      ua: D.Connect(O.user, O.app, { id: 'ua', heads: 'both', variant: v('ua') }),
      am: D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') }),
      ad: D.Connect(O.app, O.docs, { id: 'ad', heads: 'both', variant: v('ad') }),
      al: D.Connect(O.app, O.led, { id: 'al', heads: 'end', variant: v('al') })
    };
    if (s === 3) {
      if (at(1)) L.lp = D.Connect(O.led, O.phx, { id: 'lp', heads: 'end', variant: 'dashed' });   // not run in this lesson
      if (at(2)) L.lt = D.Connect(O.led, O.team, { id: 'lt', heads: 'end', variant: v('lt') });
    }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = LED[s][b + 1];
    var ents = D.Ledger({ x: O.led.x, y: O.led.y, rows: rows, fresh: (s === 0 && now(2)) || (s === 1 && now(2)), highlight: hi.led }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    if (s === 3 && at(1)) ents += D.Server({ x: O.phx.x, y: O.phx.y, units: 2, mat: 'green', highlight: hi.phx, enter: now(1) });
    if (s === 3) ents +=
      (at(2) ? D.Server({ x: O.team.x, y: O.team.y, units: 2, mat: 'purple', highlight: hi.team, enter: now(2) }) : '');
    if (s === 2 && at(3)) ents += D.Card({ x: O.card.x, y: O.card.y, mask: true, highlight: now(3), enter: now(3) });
    if (s === 4) ents += D.Lens({ x: O.lens.x, y: O.lens.y, highlight: now(0) });
    if (s === 1) ents += D.Stack({ x: STK.x, y: STK.y, hu: STK.hu, hv: STK.hv, t: STK.t, gap: STK.gap, side: 'right', hot: 0,
      layers: OPEN[b].map(function (l) { return { name: l[0], mat: l[1] === 'danger' ? 'slab' : 'purple', tone: l[1] }; }) });
    var ledTone = s === 0 && now(2) ? 'danger' : (s === 2 && now(1) ? 'danger' : (s === 2 && now(3) ? 'mint' : tone('led')));
    var ledName = s === 2 && now(1) ? 'every user\'s words' : (s === 2 && now(3) ? 'ids: never masked' : LED[s][0]);
    var over = P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Ana', tone: tone('user') }) +
      P({ x: O.app.x, y: G.under(O.app), text: 'The helper', tone: tone('app') }) +
      P({ x: O.model.x + 76, y: O.model.y - 4, text: 'qwen3.5:4b', tone: tone('model') }) +
      P({ x: O.docs.x - (s === 1 ? 20 : 0), y: G.under(O.docs), text: 'policy docs', tone: tone('docs') }) +
      P({ x: O.led.x - (ledName.length > 14 ? 36 : (s === 3 ? 20 : 0)), y: G.under(O.led), text: ledName, tone: ledTone });
    if (s === 3) {
      if (at(1)) over += P({ x: O.phx.x + 4, y: G.under(O.phx) + 6, text: 'Phoenix :6006', tone: tone('phx') });
      if (at(2)) over += P({ x: O.team.x + 4, y: G.under(O.team) + 6, text: 'Langfuse Cloud Hobby', tone: tone('team') });
    }
    if (s === 2 && at(3)) over += P({ x: O.card.x, y: O.card.y + 34, text: 'a card number: [CARD]', tone: 'mint' });
    if (s === 1) over += P({ x: STK.x - 140, y: 150, text: 'open spans (the ContextVar)', tone: 'sand' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, 'Can I schedule a payment for next year?', 'ask', 0);
      over += note(LN(0), 'the docs: up to 60 days ahead', 'sand', 0);
      if (at(1)) over += note(RN(0), 'the reply: the refusal sentence', 'danger', 1);
      if (at(2)) { over += note(RN(1), 'one line: policy · about 1 s · refused', 'sand', 2); over += note(RN(2), 'which step refused?', 'danger', 2); }
      if (at(3)) { over += note(LN(1), 'spans: router · retrieval · answer', 'mint', 3); over += note(LN(2), 'one root span for the turn', 'violet', 3); }
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); go('ad', 'd', 'msg', { delay: 2000 }); go('ad', 'd2', 'back', { back: true, delay: 3000 }); go('ua', 'r', 'poison', { back: true, delay: 4000 }); }
      if (now(2)) go('al', 'l', 'mine');
      if (now(3)) { go('al', 'l', 'mine'); go('al', 'l2', 'mine', { delay: 500 }); go('al', 'l3', 'mine', { delay: 1000 }); go('al', 'l4', 'mine', { delay: 1500 }); }
    }
    if (s === 1) {
      over += '<g class="' + 'ido-enter' + '">' + P({ x: LOW.x, y: LOW.y, text: OPEN_NOTE[b][0], tone: OPEN_NOTE[b][1] }) + '</g>';
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('ad', 'd', 'msg'); go('ad', 'd2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) go('al', 'l', 'mine');
      if (now(3)) go('am', 'm', 'poison');
    }
    if (s === 2) {
      over += note(RN(0), 'idea: record every prompt and reply', 'sand', 0);
      if (at(1)) over += note(RN(1), 'OTel default: no prompt text', 'violet', 1);
      if (at(2)) {
        over += note(LN(0), 'gen_ai.request.model', 'mint', 2);
        over += note(LN(1), 'gen_ai.usage: tokens in and out', 'mint', 2);
        over += note(LN(2), 'gen_ai.response.finish_reasons', 'mint', 2);
        over += note(RN(2), 'text: only with HELPER_TRACE_CONTENT=1', 'sand', 2);
      }
      if (at(3)) over += note(RN(3), 'clean(): masks text, never ids', 'mint', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) go('al', 'l', 'poison');
      if (now(2)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); }
      if (now(3)) go('al', 'l', 'mine');
    }
    if (s === 3) {
      over += note(MID, 'trace_view --problems: Ana\'s turn', 'violet', 0);
      if (at(1)) over += note(LT(0), 'Phoenix: make up · not run here', 'sand', 1);
      if (at(2)) over += note(LT(1), 'Langfuse Hobby: 50k units a month', 'sand', 2);
      if (at(3)) { over += note(RT(0), 'policy: 5 units · pay request: 8', 'sand', 3); over += note(RT(1), '50k units: about 6,250 pay requests', 'violet', 3); }
      if (now(0)) go('al', 'l', 'mine', { back: true });
      if (now(2) || now(3)) go('lt', 't', 'mine');
    }
    if (s === 4) {
      over += note(LN(0), 'root: route=policy · model refused', 'violet', 0);
      over += note(LN(1), 'router: policy · right', 'mint', 0);
      if (at(1)) over += note(LN(2), 'retrieval: 60-day rule kept first', 'mint', 1);
      if (at(2)) { over += note(RN(0), 'answer: refused in 26 of 26', 'danger', 2); over += note(RN(1), '90 days ahead: a correct No, 20 of 20', 'mint', 2); }
      if (at(3)) { over += note(RN(2), 'fix the answer step, not the search', 'violet', 3); over += note(RN(3), 'each reply carries its trace id', 'sand', 3); }
      if (now(1)) { go('ad', 'd', 'msg'); go('ad', 'd2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('am', 'm', 'msg'); go('am', 'm2', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) go('ua', 'r', 'back', { back: true });
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The capstone helper on an isometric floor. Ana, a customer, asks the helper; the helper calls the local model for the router and the answer, and searches the policy docs. Each step becomes a span in the trace file, which can also feed Phoenix and Langfuse.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [[b < 2 ? 'Not yet' : 'Unknown', 'warn'], ['No', 'good'], [b < 3 ? 'One flat line' : 'A tree of spans', b < 3 ? 'warn' : 'good']],
      [[b < 3 ? 'Visible in each span' : 'The error span', b < 3 ? 'good' : 'warn'], ['No', 'good'], ['One line for each span', 'good']],
      [['Visible in each span', 'good'], [b < 1 ? 'No' : b < 2 ? 'Yes, for every user' : b < 3 ? 'Only with capture on' : 'Masked first', b === 1 ? 'warn' : 'good'], ['A tree of spans', 'good']],
      [['Visible in each span', 'good'], ['No', 'good'], [b < 1 ? 'trace_view' : b < 2 ? 'Phoenix as a choice' : 'Phoenix or Langfuse', 'good']],
      [[b < 2 ? 'Reading from the top' : 'The answer step', 'warn'], ['No', 'good'], ['trace_view, problems only', 'good']]
    ][s];
    return [['Which step failed?', C[0][0], C[0][1]], ['Is Ana\'s text kept?', C[1][0], C[1][1]], ['Where do you read it?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w13d1', title: 'Tracing', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['model call', '#efb041', 1], ['span', '#b79ce6'], ['wrong or sensitive', '#e5534b', 1]],
    viewBox: [-524, -183, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w13d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 34.977, "beats": [{"t": 0.5, "d": 8.462, "text": "Ana asks the Acme BillPay helper: can I schedule a payment for next year? The docs say up to 60 days ahead."}, {"t": 9.212, "d": 7.308, "text": "The helper gives its refusal sentence: it does not know, based on the docs. Ana leaves with no answer."}, {"t": 16.769, "d": 8.462, "text": "You open the trace file. Its one line says: policy, about 1 s, model refused. The line cannot say which step refused."}, {"t": 25.481, "d": 8.846, "text": "So you give each step its own span: the router, retrieval and the answer call. One root span holds them for the turn."}], "silent": true, "rule": ["warn", "Problem", "One line per turn cannot name the step that failed."]}, {"dur": 33.054, "beats": [{"t": 0.5, "d": 7.692, "text": "Ana asks again. The root span opens first and puts itself in a ContextVar: the span that you are inside."}, {"t": 8.442, "d": 7.692, "text": "Retrieval opens a child span. The child reads the ContextVar and finds its parent, with no id passed by hand."}, {"t": 16.385, "d": 6.154, "text": "Each child closes and writes one line with its time and status. The root closes last."}, {"t": 22.788, "d": 9.615, "text": "In the demo, the tool child took 120.3 ms, and the answer child closed with an error. You see each step, but not Ana's words."}], "silent": true, "rule": ["insight", "Key idea", "The span you are inside becomes the parent."]}, {"dur": 32.285, "beats": [{"t": 0.5, "d": 6.923, "text": "You want to read Ana's words. The first idea: record the full prompt and reply of every turn."}, {"t": 7.673, "d": 7.308, "text": "Then the file holds the words of every user. OpenTelemetry leaves prompt text out by default for this reason."}, {"t": 15.231, "d": 8.077, "text": "So the spans keep the model, the tokens and the stop reason. Text goes in only with HELPER_TRACE_CONTENT=1, on fake data."}, {"t": 23.558, "d": 8.077, "text": "Even then, clean() masks a card number and never touches the ids. Now you need a place to read the numbers."}], "silent": true, "rule": ["warn", "Rule", "Record the numbers. Opt in to the text."]}, {"dur": 30.746, "beats": [{"t": 0.5, "d": 5.0, "text": "You run trace_view with --problems. Only Ana's turn comes back, with note=model refused."}, {"t": 5.75, "d": 8.077, "text": "Your team wants a web view. Phoenix runs on your Mac after make up, and this lesson does not run it."}, {"t": 14.077, "d": 6.923, "text": "Langfuse Cloud Hobby gives 50k units a month. The trace and each of its spans count as units."}, {"t": 21.25, "d": 8.846, "text": "Ana's policy turn makes 5 units, and a pay request makes 8. So the free plan covers about 6,250 pay requests a month."}], "silent": true, "rule": ["tip", "Rule", "Count the units before you pick a backend."]}, {"dur": 32.669, "beats": [{"t": 0.5, "d": 6.154, "text": "Back at Ana's tree, you read from the top. The router said policy, which is right."}, {"t": 6.904, "d": 6.923, "text": "Retrieval kept scheduled-payments.md#0 first. That chunk says that you can schedule a payment up to 60 days ahead."}, {"t": 14.077, "d": 9.615, "text": "The answer call had the rule and still refused, in 26 of 26 runs. A 90-day question got a correct no in 20 of 20."}, {"t": 23.942, "d": 8.077, "text": "So the fix goes to the answer step, not the search. In your code, return the trace id with each reply."}], "silent": true, "rule": ["insight", "Key idea", "Stop at the first step that looks wrong."]}]} };
  window.LESSON_STAGE = keep;
})();

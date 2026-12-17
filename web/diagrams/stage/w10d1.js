/* w10d1: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d1 · Tracing: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The bill-pay bot (an app) sits where two axis lines cross, with 4 spokes of 8 cells (of 14 px) in two mirror pairs:
   the customer up the -U line and the model along V, the docs shelf along -V and the trace ledger along U. From the ledger, the backends (step 3:
   Phoenix 10 cells along V, the team backend 6 cells along U) and the dashboard gauge (step 6) sit on the ledger's own axis lines. Each step is a run of beats (content/w10d1.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the bot (the hub) stands on the stage centre line (x 69; 70 on the grid)
  var O = { user: G.person(-42, -35), app: G.app(70, 21), model: G.model(182, -35), docs: G.shelf(-42, 77), led: G.ledger(182, 77),
    phx: G.server(322, 7), team: G.server(266, 119), gauge: G.gauge(294, 21), lens: G.lens(252, 42), card: G.card(-154, 35) };
  var USER_SAY = { x: -40, y: -97 }, BOT_SAY = { x: -40, y: -89 };   // the two bubbles never show at once
  // notes in two columns 290 px either side of the stage centre, from y -138: the first NL[s] on the left. An odd note goes
  // to the side with fewer objects (the left in steps 3 and 6, the right in step 4, where the card stands on the left).
  var NL = [2, 3, 3, 2, 2, 3];
  var R = function (s, i) { var nl = NL[s]; return i < nl ? { x: -221, y: -138 + 34 * i } : { x: 359, y: -138 + 34 * (i - nl) }; };
  var STEPS = [
    { t: 'A wrong answer looks like a success', short: 'Spans', sec: 0 },
    { t: 'A trace is a tree of spans', short: 'Shared names', sec: 0 },
    { t: 'Shared names, and one wire format', short: 'Prompt text', sec: 1 },
    { t: 'Prompt text: opt in, then mask', short: 'Read a trace', sec: 2 },
    { t: 'Read the trace top-down', short: 'Watch and alert', sec: 4 },
    { t: 'Watch a few numbers, and alert on change', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user'], ['app'], ['docs'], ['led']], [['led'], ['led'], ['led'], ['led']], [['model'], ['model'], ['phx', 'team'], ['team']],
    [['user'], ['led'], ['led'], ['led']], [['led'], ['lens'], ['docs'], ['docs']], [['gauge'], ['gauge'], ['gauge'], ['gauge']]];
  var HOT = [[['ua'], ['ad', 'am'], ['ad'], ['al']], [['al'], ['ad', 'am'], ['al'], ['al']], [['am'], ['am'], ['lp', 'lt'], ['lt']],
    [['ua'], ['ua', 'am', 'al'], ['al'], ['al']], [['al'], [], ['ad'], ['ad']], [['lg'], ['lg'], ['lg'], ['lg']]];
  // what the ledger holds: rows, and its name under it
  var LED = [['HTTP log: 200 OK', 1, 1, 1, 1], ['trace: 4 spans', 1, 2, 4, 4], ['traces.jsonl', 4, 4, 4, 4],
    ['trace: card number inside', 3, 3, 3, 3], ['trace: 4 spans, all ok', 4, 4, 4, 4], ['a week of traces', 6, 6, 6, 6]];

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
    if (s === 2) {
      L.lp = D.Connect(O.led, O.phx, { id: 'lp', heads: 'end', variant: v('lp') });
      L.lt = D.Connect(O.led, O.team, { id: 'lt', heads: 'end', variant: b === 3 ? 'cut' : v('lt') });
    }
    if (s === 5) L.lg = D.Connect(O.led, O.gauge, { id: 'lg', heads: 'end', variant: v('lg') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = LED[s][b + 1];
    var ents = D.Ledger({ x: O.led.x, y: O.led.y, rows: rows, fresh: (s === 1 && now(1)) || (s === 3 && now(1)), highlight: hi.led }) +
      D.Shelf({ x: O.docs.x, y: O.docs.y, highlight: hi.docs }) +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    if (s === 2) ents += D.Server({ x: O.phx.x, y: O.phx.y, units: 2, mat: 'green', highlight: hi.phx }) +
      D.Server({ x: O.team.x, y: O.team.y, units: 2, mat: 'purple', highlight: hi.team });
    if (s === 3) ents += D.Card({ x: O.card.x, y: O.card.y, mask: false, highlight: now(0) });
    if (s === 4 && at(1)) ents += D.Lens({ x: O.lens.x, y: O.lens.y, highlight: hi.lens });
    if (s === 5) ents += D.Gauge({ x: O.gauge.x, y: O.gauge.y, value: b < 3 ? .3 : .85, highlight: hi.gauge });
    var over = P({ x: O.user.x - 64, y: O.user.y + 20, text: 'Customer', tone: tone('user') }) +
      P({ x: O.app.x, y: G.under(O.app), text: 'Bill-pay bot', tone: tone('app') }) +
      P({ x: O.model.x + 76, y: O.model.y - 4, text: 'The model', tone: tone('model') }) +
      P({ x: O.docs.x, y: G.under(O.docs), text: s === 4 && at(2) ? 'docs: an old fee page inside' : 'The docs', tone: s === 4 && at(2) ? 'danger' : tone('docs') }) +
      P({ x: O.led.x - (s === 2 ? 12 : 0), y: G.under(O.led), text: LED[s][0], tone: s === 3 && at(1) ? 'danger' : tone('led') });
    if (s === 2) over += P({ x: O.phx.x + 4, y: G.under(O.phx) + 6, text: 'Phoenix :6006', tone: tone('phx') }) +
      P({ x: O.team.x + 4, y: G.under(O.team) + 6, text: 'team: Langfuse or LangSmith', tone: b === 3 ? 'danger' : tone('team') });
    if (s === 3) over += P({ x: O.card.x, y: O.card.y + 34, text: 'a card number', tone: now(0) ? 'danger' : 'plain' });
    if (s === 5) over += P({ x: O.gauge.x + 4, y: G.under(O.gauge) + 4, text: b < 3 ? 'judge pass rate' : 'judge pass rate: alert', tone: b < 3 ? 'mint' : 'danger' });
    var pk = '', anims = [];
    var say = function (where, text, tone, k) { return S({ x: where.x, y: where.y, text: text, tone: tone, tail: 'bl', max: 250, enter: now(k) }); };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += say(USER_SAY, 'How much is the late fee now?', 'ask', 0);
      over += note(R(s, 0), 'the docs: the late fee is $30', 'mint', 0);
      if (at(1)) { over += note(R(s, 1), 'the bot: the late fee is $25', 'danger', 1); if (b < 3) over += say(BOT_SAY, 'The late fee is $25.', 'bad', 1); }
      if (at(2)) over += note(R(s, 2), 'so the answer is wrong', 'danger', 2);
      if (at(3)) over += note(R(s, 3), 'the log: 200 OK in 2.0 s', 'sand', 3);
      if (now(0)) go('ua', 'q', 'req');
      if (now(1)) { go('ad', 'd', 'msg'); go('ad', 'd2', 'back', { back: true, delay: 1000 }); go('am', 'm', 'msg', { delay: 2000 }); go('am', 'm2', 'back', { back: true, delay: 3000 }); go('ua', 'r', 'back', { back: true, delay: 4000 }); }
      if (now(3)) go('al', 'l', 'mine');
    }
    if (s === 1) {
      over += note(R(s, 0), 'answer · 2.1 s · the parent', 'violet', 0);
      if (at(1)) { over += note(R(s, 1), '  rewrite · 0.3 s · a model call', 'mint', 1); over += note(R(s, 2), '  search · 0.1 s · the chunks', 'mint', 1); over += note(R(s, 3), '  chat qwen3.5:4b · 1.7 s', 'mint', 1); }
      if (at(2)) over += note(R(s, 4), 'name · parent · start · duration · status', 'sand', 2);
      if (at(3)) over += note(R(s, 5), 'one trace id for all four', 'violet', 3);
      if (now(0)) go('al', 'l', 'mine');
      if (now(1)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); go('ad', 'd', 'msg', { delay: 2000 }); go('ad', 'd2', 'back', { back: true, delay: 3000 }); go('am', 'm3', 'msg', { delay: 4000 }); }
      if (now(3)) { go('al', 'l', 'mine'); go('al', 'l2', 'mine', { delay: 500 }); go('al', 'l3', 'mine', { delay: 1000 }); go('al', 'l4', 'mine', { delay: 1500 }); }
    }
    if (s === 2) {
      over += note(R(s, 0), 'chat qwen3.5:4b · execute_tool', 'violet', 0);
      if (at(1)) { over += note(R(s, 1), 'must: operation · provider', 'mint', 1); over += note(R(s, 2), 'gen_ai.*: Development status', 'danger', 1); }
      if (at(2)) over += note(R(s, 3), 'OTLP: one format, 3 backends', 'violet', 2);
      if (at(3)) over += note(R(s, 4), 'Langfuse: HTTP only, no gRPC', 'danger', 3);
      if (now(0)) { go('am', 'm', 'msg'); go('am', 'm2', 'back', { back: true, delay: 1000 }); }
      if (now(2)) { go('lp', 'p', 'mine'); go('lt', 't', 'mine', { delay: 600 }); }
      if (now(3)) go('lt', 't', 'poison');
    }
    if (s === 3) {
      if (now(0)) over += say(USER_SAY, 'Was card 4111 1111 1111 1111 charged twice?', 'ask', 0);
      over += note(R(s, 0), 'capture on: prompts and replies kept', 'sand', 0);
      if (at(1)) over += note(R(s, 1), 'the card number: in 2 spans', 'danger', 1);
      if (at(2)) { over += note(R(s, 2), 'Spring AI: capture off', 'mint', 2); over += note(R(s, 3), 'Quarkus Langfuse: capture on', 'danger', 2); }
      if (at(3)) over += note(R(s, 4), 'always: token counts and ids · text: masked', 'mint', 3);
      if (now(0)) go('ua', 'q', 'poison');
      if (now(1)) { go('am', 'm', 'poison'); go('al', 'l', 'poison', { delay: 1000 }); }
    }
    if (s === 4) {
      over += note(R(s, 0), 'answer · rewrite · retrieval · chat: all ok', 'mint', 0);
      if (at(1)) over += note(R(s, 1), 'read top-down: retrieval first', 'violet', 1);
      if (at(2)) over += note(R(s, 2), 'top chunk: late-fees-2025.md', 'danger', 2);
      if (at(3)) { over += note(R(s, 3), 'archive the old file · add a test case', 'mint', 3); over += say(BOT_SAY, 'The late fee is $30.', 'good', 3); }
      if (now(0)) go('al', 'l', 'mine');
      if (now(2)) { go('ad', 'd', 'msg'); go('ad', 'd2', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) { go('ad', 'd', 'msg'); go('ad', 'd2', 'back', { back: true, delay: 1000 }); go('ua', 'r', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 5) {
      over += note(R(s, 0), 'a trace: one request · a dashboard: all', 'violet', 0);
      if (at(1)) { over += note(R(s, 1), 'judge pass rate · refusals · errors', 'mint', 1); over += note(R(s, 2), 'p95 latency · cost · feedback', 'mint', 1); }
      if (at(2)) over += note(R(s, 3), 'compare with a baseline week', 'sand', 2);
      if (at(3)) over += note(R(s, 4), 'day 8: judge -13 points · cost +82%', 'danger', 3);
      if (now(0) || now(3)) { go('lg', 'g', 'mine'); go('lg', 'g2', 'mine', { delay: 700 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot on an isometric floor. The customer asks the bot, the bot searches the docs shelf and calls the model, and it writes a span for each step into a trace ledger. The ledger sends spans to backends and feeds a dashboard gauge.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [b < 3 ? ['Not yet', 'warn'] : ['200 OK, 2 s', 'warn'], ['Unknown', 'warn'], ['No', 'good']],
      [['4 spans, one tree', 'good'], ['Not yet', 'warn'], ['No', 'good']],
      [['Shared gen_ai names', 'good'], ['Not yet', 'warn'], ['No', 'good']],
      [['The trace', 'good'], ['Not yet', 'warn'], b < 3 ? ['Yes: a card number', 'warn'] : ['Only after masking', 'good']],
      [['The trace', 'good'], b < 2 ? ['Read top-down', 'good'] : ['Retrieval: an old file', 'warn'], ['No', 'good']],
      [['A week of traces', 'good'], ['Retrieval', 'good'], ['No', 'good']]
    ][s];
    return [['What explains the answer?', C[0][0], C[0][1]], ['Which step went wrong?', C[1][0], C[1][1]], ['Is the prompt text kept?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d1', title: 'Tracing', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['model call', '#efb041', 1], ['span', '#b79ce6'], ['wrong or sensitive', '#e5534b', 1]],
    viewBox: [-371, -156, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d1"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 23.161, "beats": [{"t": 0.5, "d": 4.251, "text": "A customer asks your bill-pay bot how much the late fee is now."}, {"t": 5.501, "d": 5.076, "text": "The bot searches the docs, calls the model and answers: the late fee is $25."}, {"t": 11.327, "d": 3.379, "text": "The docs say $30. So the answer is wrong."}, {"t": 15.456, "d": 6.406, "text": "The HTTP log says 200 OK in 2 seconds. A wrong answer looks just like a right one."}], "rule": ["warn", "Problem", "A wrong answer looks just like a right one."]}, {"dur": 27.861, "beats": [{"t": 0.5, "d": 5.15, "text": "A trace is the record of one request. Each step of the request is a span."}, {"t": 6.4, "d": 7.186, "text": "The answer span is the parent. Rewrite, search and chat run inside it, as its children."}, {"t": 14.335, "d": 5.294, "text": "Each span records a name, a parent, a start time, a duration and a status."}, {"t": 20.379, "d": 6.181, "text": "All the spans of one request share one trace id. So they stay together, as a tree."}], "rule": ["insight", "Key idea", "One trace per request. One span per step."]}, {"dur": 36.209, "beats": [{"t": 0.5, "d": 7.255, "text": "OpenTelemetry gives AI spans shared names. A model call is named chat, then the model."}, {"t": 8.505, "d": 8.003, "text": "A model span must carry the operation name and the provider name. Every gen_ai name is still at Development status."}, {"t": 17.258, "d": 8.154, "text": "OTLP carries the spans to a backend: Phoenix on your laptop, or Langfuse or LangSmith in a team."}, {"t": 26.163, "d": 8.746, "text": "Langfuse takes OTLP over HTTP only. A gRPC exporter sends nothing that Langfuse can read."}], "rule": ["tip", "Rule", "Link the conventions repo. Do not pin a version."]}, {"dur": 22.888, "beats": [{"t": 0.5, "d": 2.898, "text": "Now a customer types a card number into the chat."}, {"t": 4.148, "d": 3.938, "text": "With capture on, the card number lands in two spans of the trace."}, {"t": 8.836, "d": 5.819, "text": "Spring AI keeps capture off. The Quarkus Langfuse extension turns it on for you."}, {"t": 15.406, "d": 6.182, "text": "So decide on purpose. Record token counts and ids, and record the text only after you mask it."}], "rule": ["warn", "Rule", "Record token counts and ids. Record text only after masking."]}, {"dur": 25.645, "beats": [{"t": 0.5, "d": 6.123, "text": "Back to the wrong late fee. Every span in its trace says ok. Nothing crashed."}, {"t": 7.373, "d": 5.3, "text": "Read the trace top-down, and start with retrieval. An answer is only as good as its chunks."}, {"t": 13.422, "d": 4.035, "text": "The top chunk comes from late-fees-2025.md, an old copy of the fee page in the docs folder."}, {"t": 18.207, "d": 6.138, "text": "The model quoted the chunk that it got. Archive the old file, and add the question to your test set."}], "rule": ["insight", "Key idea", "Metrics notice a change. Traces explain it."]}, {"dur": 25.741, "beats": [{"t": 0.5, "d": 4.268, "text": "A trace explains one request. A small dashboard watches all of them."}, {"t": 5.518, "d": 5.175, "text": "Watch the judge pass rate, refusals and errors, latency, cost, and user feedback."}, {"t": 11.442, "d": 5.207, "text": "Compare each number with a baseline week. A provider can change the model behind the same name."}, {"t": 17.399, "d": 7.042, "text": "On the eighth day, the judge pass rate drops 13 points and cost rises 82%. Both alerts fire."}], "rule": ["next", "Rule", "Alert on what users feel."]}]} };
  window.LESSON_STAGE = keep;
})();

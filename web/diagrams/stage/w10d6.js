/* w10d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w10d6 · Serving behind an API (FastAPI, Quarkus): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Mia, 8 cells along U the input check (a gate), 8 along V the FastAPI app. The model sits 14 cells along V from the app,
   with the Temporal activity halfway when it owns the retries. The log is 8 cells along -U from the app, and the billing
   service calls the JSON endpoint from 8 cells along U.
   The story, in seven lines:
   1. The place: the Acme BillPay help chat, now served over HTTP by your FastAPI app.
   2. The people: Mia, a customer, and you, who read the log.
   3. The stake: an answer can stop in the middle while the status says 200, and nobody sees it.
   4. The search: one answer on the wire: start, 23 token events, done, the request id, a client that leaves.
   5. The first fix: retry in each layer; one tap of Mia becomes 15 model calls.
   6. The turn: an error event with the request id inside the stream, a done event at the end, one retry owner.
   7. The return: Mia sees the part that arrived and a retry button; in your code, find where each stream ends.
   Each step is a run of beats (content/w10d6.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the drawing 3 cells right of where it was: as far right as the model can go and stay clear of the right notes
  var O = { user: G.person(-224, 14), gate: G.gate(-112, 70), app: G.app(0, 14), log: G.ledger(-112, -42), svc: G.server(112, 70, 40),
    model: G.model(196, -84), tmp: G.server(98, -35, 40) };
  var USER_SAY = { x: -196, y: -92 };
  // notes in two columns 300 px either side of the stage centre (x 50), from y -142: left, right, right, left. A bubble
  // shows on beats 0 to 2 only, when the left column holds one note, so the bubble stays clear of the second. The last
  // step puts its fourth note on the right, so its bubble can stay.
  var MAP = [[0, 0], [1, 0], [1, 1], [0, 1]], MAPS = { 4: [[0, 0], [1, 0], [1, 1], [1, 2]] };
  var R = function (s, i) { var m = (MAPS[s] || MAP)[i]; return { x: m[0] ? 350 : -250, y: -142 + 34 * m[1] }; };
  var STEPS = [
    { t: 'Mia sees the first word in 57 ms, and the service waits for JSON', short: 'The wire', sec: 0 },
    { t: 'The wire carries start, 23 tokens and done', short: 'After the 200', sec: 1 },
    { t: 'The answer stops after 8 words, and the status still says 200', short: 'Retries', sec: 2 },
    { t: 'Two retry layers turn one tap into 15 model calls', short: 'Quarkus', sec: 3 },
    { t: 'On Quarkus only the Multi speaks, so it sends the error item', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ASK = 'When does AutoPay run?', PART = 'AutoPay runs automatically at the end of';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], cut = {}, st = 'open';
    var tmp = s === 3, quarkus = s === 4;
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    // what each beat lights up
    if (s === 0) [function () { on('user', 'app'); heat('ug', 'ga'); }, function () { on('user'); heat('ga', 'ug', 'am'); }, function () { on('svc', 'app'); heat('sa'); }, function () { on('gate'); heat('ug'); st = 'closed'; }][b]();
    if (s === 1) [function () { on('app'); heat('ga', 'ug'); }, function () { on('app'); heat('ga', 'ug', 'am'); }, function () { on('app'); heat('ga', 'ug'); }, function () { on('model'); cut.ug = 1; }][b]();
    if (s === 2) [function () { on('model'); heat('am'); }, function () { on('user'); heat('ga', 'ug'); cut.am = 1; }, function () { on('app'); heat('ga', 'ug'); cut.am = 1; }, function () { on('log'); heat('al'); cut.am = 1; }][b]();
    if (s === 3) [function () { on('tmp'); heat('at', 'tm'); }, function () { on('model'); heat('tm'); }, function () { on('tmp'); heat('at', 'tm'); }, function () { on('tmp'); heat('at'); }][b]();
    if (s === 4) [function () { on('app'); heat('ga', 'ug', 'am'); }, function () { on('model'); cut.am = 1; }, function () { on('app'); heat('ga', 'ug'); cut.am = 1; }, function () { on('user'); heat('ga', 'ug'); }][b]();

    var v = function (id) { return cut[id] ? 'cut' : hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = { ug: D.Connect(O.user, O.gate, { id: 'ug', heads: 'both', variant: v('ug') }), ga: D.Connect(O.gate, O.app, { id: 'ga', heads: 'both', variant: v('ga') }),
      sa: D.Connect(O.svc, O.app, { id: 'sa', heads: 'both', variant: v('sa') }), al: D.Connect(O.app, O.log, { id: 'al', heads: 'end', variant: v('al') }) };
    if (!tmp) L.am = D.Connect(O.app, O.model, { id: 'am', heads: 'both', variant: v('am') });
    else { L.at = D.Connect(O.app, O.tmp, { id: 'at', heads: 'both', variant: v('at') }); L.tm = D.Connect(O.tmp, O.model, { id: 'tm', heads: 'both', variant: v('tm') }); }
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');

    var ents = D.Ledger({ x: O.log.x, y: O.log.y, rows: s === 3 && at(3) ? 4 : 3, highlight: hi.log }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      (tmp ? D.Server({ x: O.tmp.x, y: O.tmp.y, units: 2, mat: 'green', highlight: hi.tmp }) : '') +
      D.App({ x: O.app.x, y: O.app.y, highlight: hi.app }) +
      D.Server({ x: O.svc.x, y: O.svc.y, units: 2, mat: 'blue', highlight: hi.svc }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: st, highlight: hi.gate }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user, dim: s === 2 && at(2) });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var name = function (k, text, dx) { return P({ x: O[k].x + (dx || 0), y: G.under(O[k]), text: text, tone: tone(k) }); };
    var over = name('user', 'Mia') + name('gate', 'input check') +
      name('app', quarkus ? 'Quarkus REST' : 'FastAPI app') + name('log', 'log') + name('svc', 'billing service') +
      P({ x: O.model.x, y: O.model.y - 48, text: 'the model', tone: tone('model') });
    if (tmp) over += name('tmp', 'Temporal activity');

    var pk = '', anims = [];
    var say = function (text, tone, k, max) { return S({ x: USER_SAY.x, y: USER_SAY.y, text: text, tone: tone, tail: 'bl', max: max || 150, enter: now(k) }); };
    var note = function (i, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(s, i).x, y: R(s, i).y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 900 }, o || {})]); };
    var ask = function (kind, d) { go('ug', 'q' + (d || 0), kind || 'req', { delay: d || 0 }); go('ga', 'r' + (d || 0), kind || 'req', { delay: (d || 0) + 900 }); };
    var tokens = function (n, d0, kind) { for (var k = 0; k < n; k++) { go('ga', 'g' + k, kind || 'back', { back: true, delay: d0 + k * 500, duration: 600 }); go('ug', 'u' + k, kind || 'back', { back: true, delay: d0 + 600 + k * 500, duration: 600 }); } };
    if (s === 0) {
      if (now(0)) over += say(ASK, 'ask', 0);
      over += note(0, 'POST /ask/stream: first word in 57 ms', 'mint', 0);
      if (at(1)) over += note(1, 'tokens go out as events', 'mint', 1);
      if (at(2)) over += note(2, 'POST /ask: whole JSON after 2.1 s', 'sand', 2);
      if (at(3)) over += note(3, 'empty question: 422, no model call', 'violet', 3);
      if (now(0)) ask();
      if (now(1)) { go('am', 'm', 'req'); tokens(4, 900); }
      if (now(2)) { go('sa', 's', 'req'); go('sa', 's2', 'back', { back: true, delay: 1600 }); }
      if (now(3)) { go('ug', 'q', 'req'); go('ug', 'n', 'poison', { back: true, delay: 1000 }); }
    }
    if (s === 1) {
      over += note(0, 'one response: text/event-stream', 'mint', 0);
      if (at(1)) over += note(1, 'start · 23 token events · done', 'mint', 1);
      if (at(2)) over += note(2, 'no-cache · a ping after 15 quiet s', 'sand', 2);
      if (at(3)) over += note(3, 'Mia leaves: Ollama stops at 0.47 s', 'violet', 3);
      if (now(0)) tokens(2, 0);
      if (now(1)) { go('am', 'm', 'back', { back: true }); tokens(3, 900); }
      if (now(2)) tokens(1, 0, 'mine');
    }
    if (s === 2) {
      if (now(1)) over += say(PART, 'bad', 1, 200);
      over += note(0, 'the proxy cuts after 8 chunks', 'danger', 0);
      if (at(1)) over += note(1, 'access log: 200', 'danger', 1);
      if (at(2)) over += note(2, 'event: error, the same request id', 'mint', 2);
      if (at(3)) over += note(3, 'log: request failed mid-stream', 'violet', 3);
      if (now(0)) { go('am', 'm', 'back', { back: true }); go('am', 'e', 'poison', { back: true, delay: 1200 }); }
      if (now(1)) tokens(3, 0);
      if (now(2)) tokens(1, 0, 'poison');
      if (now(3)) go('al', 'l', 'mine');
    }
    if (s === 3) {
      over += note(0, 'the model call runs in an activity', 'mint', 0);
      if (at(1)) over += note(1, 'the SDK: 1 call + 2 retries', 'sand', 1);
      if (at(2)) over += note(2, '5 attempts × 3 tries = 15 calls', 'danger', 2);
      if (at(3)) over += note(3, 'max_retries = 0: Temporal owns it', 'mint', 3);
      if (now(0)) { go('at', 'a', 'req'); go('tm', 't', 'req', { delay: 900 }); }
      if (now(1)) for (var k = 0; k < 3; k++) go('tm', 'x' + k, 'poison', { delay: k * 700, duration: 600 });
      if (now(2)) for (var j = 0; j < 5; j++) { go('at', 'y' + j, 'req', { delay: j * 700, duration: 400 }); go('tm', 'z' + j, 'poison', { delay: j * 700 + 400, duration: 300 }); }
      if (now(3)) { go('at', 'a', 'req'); go('tm', 't', 'req', { delay: 900 }); }
    }
    if (s === 4) {
      if (now(2)) over += say('token 0 token 1 token 2 · error item', 'bot', 2);
      over += note(0, 'a REST method returns a Multi', 'mint', 0);
      if (at(1)) over += note(1, 'no exception mapper on a stream', 'danger', 1);
      if (at(2)) over += note(2, 'recoverWithItem: one error item', 'mint', 2);
      if (at(3)) over += note(3, 'each stream ends: done or error', 'violet', 3);
      if (now(0)) { go('am', 'm', 'back', { back: true }); tokens(3, 900); }
      if (now(1)) go('am', 'e', 'poison', { back: true });
      if (now(2)) tokens(1, 0, 'poison');
      if (now(3)) tokens(2, 0);
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot behind a web endpoint on an isometric floor. Mia reaches the FastAPI app through an input check, a billing service calls its JSON endpoint, the app streams the model reply back as events and writes each request to a log, and a Temporal activity can own the retries.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [[b < 2 ? 'Tokens as events' : b < 3 ? 'One JSON answer' : 'A 422', 'good'], [b < 3 ? '200, with the headers' : '422, before any event', 'good'], ['Nothing yet', 'warn']],
      [['Named events', 'good'], ['200, then events', 'good'], [b < 3 ? 'Nothing yet' : 'No one: the model stops', 'good']],
      [[b < 1 ? 'Tokens' : b < 2 ? 'Eight words' : 'An error event', b < 2 ? 'good' : 'warn'], ['Still 200', 'warn'], [b < 3 ? 'Nothing yet' : 'Mia taps retry', 'warn']],
      [['An error event', 'warn'], ['200', 'good'], [b < 3 ? 'Two layers at once' : 'Temporal, alone', b < 3 ? 'warn' : 'good']],
      [[b < 2 ? 'Items from a Multi' : 'One error item', 'good'], ['200, then items', 'good'], ['Temporal, alone', 'good']]
    ][s];
    return [['What reaches the client?', C[0][0], C[0][1]], ['Which status went out?', C[1][0], C[1][1]], ['Who retries?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d6', title: 'Serving behind an API (FastAPI, Quarkus)', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['token event', '#9fd28f'], ['error or refusal', '#e5534b'], ['log record or ping', '#b79ce6']],
    viewBox: [-390, -181, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w10d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 34.592, "beats": [{"t": 0.5, "d": 8.077, "text": "Mia opens the Acme BillPay help chat and asks: when does AutoPay run? The question reaches your FastAPI app over HTTP."}, {"t": 8.827, "d": 7.308, "text": "The streaming endpoint sends the answer as events. On our test Mac, her first word came after 57 ms."}, {"t": 16.385, "d": 7.308, "text": "A billing service calls POST /ask instead. It gets the whole answer as one JSON object, after 2.1 s."}, {"t": 23.942, "d": 10.0, "text": "An empty question gets a 422 at the input check, before any model call. But a 200 on a stream says only that the stream started."}], "silent": true, "rule": ["insight", "Key idea", "Stream for people, JSON for services."]}, {"dur": 32.669, "beats": [{"t": 0.5, "d": 6.154, "text": "You watch one answer on the wire. It is one HTTP response with the type text/event-stream."}, {"t": 6.904, "d": 8.077, "text": "A start event carries the request id. Then 23 token events carry the words, and a done event ends the stream."}, {"t": 15.231, "d": 6.923, "text": "FastAPI tells caches and Nginx not to hold the stream. After 15 quiet seconds, it sends a ping."}, {"t": 22.404, "d": 9.615, "text": "Mia closes the chat after 20 events. Ollama ends the request at 0.47 s, not after 19.7 s. Then one evening, the model connection drops."}], "silent": true, "rule": ["tip", "Rule", "Stop the model when the caller leaves."]}, {"dur": 28.438, "beats": [{"t": 0.5, "d": 5.385, "text": "Mia asks again. This time a proxy cuts the model connection after 8 chunks."}, {"t": 6.135, "d": 6.154, "text": "Mia sees eight words: AutoPay runs automatically at the end of. Your access log says 200."}, {"t": 12.538, "d": 8.077, "text": "The except branch sends an error event with the request id. The client prints the error and exits with code 1."}, {"t": 20.865, "d": 6.923, "text": "You find the same id in the server log: failed mid-stream. Mia taps retry. Which layer retries now?"}], "silent": true, "rule": ["warn", "Trap", "A 200 on a stream proves nothing."]}, {"dur": 32.285, "beats": [{"t": 0.5, "d": 6.923, "text": "The model call runs in a Temporal activity. The SDK keeps its own retries, so two layers retry."}, {"t": 7.673, "d": 6.923, "text": "The API answers 529 to each call. In each attempt, the SDK makes 1 call and 2 retries."}, {"t": 14.846, "d": 6.538, "text": "Temporal makes 5 attempts, so the one tap of Mia becomes 15 model calls in 7.0 s."}, {"t": 21.635, "d": 10.0, "text": "You set max_retries=0 inside the activity. Now Temporal owns the retries, and 5 attempts are 5 calls. Then the Java team asks for the same endpoint."}], "silent": true, "rule": ["warn", "Trap", "Two retry layers multiply."]}, {"dur": 30.746, "beats": [{"t": 0.5, "d": 8.462, "text": "On Quarkus, the endpoint returns a Multi of chunks. These names come from the docs, and we did not run this code."}, {"t": 9.212, "d": 6.154, "text": "The model fails after token 2. The exception mapper does not run on a streamed response."}, {"t": 15.615, "d": 5.0, "text": "So the Multi recovers with one error item, and then the stream ends."}, {"t": 20.865, "d": 9.231, "text": "Back to Mia: she sees the part that arrived and a retry button. In your code, find where each stream says done or error."}], "silent": true, "rule": ["next", "Rule", "Recover inside the stream."]}]} };
  window.LESSON_STAGE = keep;
})();

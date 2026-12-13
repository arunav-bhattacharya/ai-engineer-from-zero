/* w10d6 · Serving behind an API (FastAPI, Quarkus): the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The customer, 8 cells along U the input check (a gate), 8 along V the FastAPI app. The model sits 14 cells along V from
   the app, with the Temporal worker halfway when it owns the retries. The log is 8 cells along -U from the app, and
   another service calls the JSON endpoint from 8 cells along U. Each step is a run of beats (content/w10d6.tour.json). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // the drawing 3 cells right of where it was: as far right as the model can go and stay clear of the right notes
  var O = { user: G.person(-224, 14), gate: G.gate(-112, 70), app: G.app(0, 14), log: G.ledger(-112, -42), svc: G.server(112, 70, 40),
    model: G.model(196, -84), tmp: G.server(98, -35, 40) };
  var USER_SAY = { x: -196, y: -92 };
  // notes in two columns 300 px either side of the stage centre (x 50), from y -142: left, right, right, left, right. A
  // bubble shows on beat 0 or 2 only, when the left column holds one note, so the bubble stays clear of the second.
  // Steps 5 and 7 put their widest note on the left, clear of the model.
  var MAP = [[0, 0], [1, 0], [1, 1], [0, 1], [1, 2]], MAPS = { 4: [[1, 0], [0, 0], [1, 1], [0, 1], [1, 2]], 6: [[0, 0], [1, 0], [0, 1], [1, 1]] };
  var R = function (s, i) { var m = (MAPS[s] || MAP)[i]; return { x: m[0] ? 350 : -250, y: -142 + 34 * m[1] }; };
  var STEPS = [
    { t: 'Two endpoints: JSON and a stream', short: 'Validate first', sec: 0 },
    { t: 'Validate before the response starts', short: 'Named events', sec: 0 },
    { t: 'SSE: named events on one response', short: 'Errors after the 200', sec: 1 },
    { t: 'Errors after the 200 travel as events', short: 'The done event', sec: 2 },
    { t: 'End good streams with done', short: 'One retry owner', sec: 2 },
    { t: 'Pick one retry owner', short: 'Quarkus', sec: 3 },
    { t: 'The Quarkus version', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var ASK = 'When does AutoPay run?', CARD = 'Is card 4111 1111 1111 1111 on AutoPay?';

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = {}, hot = [], cut = {}, st = 'open';
    var tmp = s === 5, quarkus = s === 6;
    var on = function () { for (var i = 0; i < arguments.length; i++) hi[arguments[i]] = true; };
    var heat = function () { for (var i = 0; i < arguments.length; i++) hot.push(arguments[i]); };
    // what each beat lights up
    if (s === 0) [function () { on('user', 'app'); heat('ug', 'ga'); }, function () { on('user'); heat('ga', 'ug', 'am'); }, function () { on('svc', 'app'); heat('sa'); }, function () { on('svc'); }][b]();
    if (s === 1) [function () { on('gate'); heat('ug'); st = 'closed'; }, function () { on('gate'); st = 'closed'; }, function () { on('gate'); heat('ug'); st = 'closed'; }, function () { on('app'); heat('ug', 'ga'); }][b]();
    if (s === 2) [function () { on('app'); heat('ga', 'ug'); }, function () { on('app'); heat('ga', 'ug'); }, function () { on('user'); cut.ug = 1; }, function () { on('model'); cut.ug = 1; cut.am = 1; }][b]();
    if (s === 3) [function () { on('app'); heat('ga', 'ug', 'am'); }, function () { on('model'); heat('am'); }, function () { on('user'); heat('ga', 'ug'); }, function () { on('log'); heat('al'); }][b]();
    if (s === 4) [function () { on('user'); heat('ga', 'ug'); }, function () { on('user'); cut.ga = 1; }, function () { on('user'); }, function () { on('app'); heat('am'); }][b]();
    if (s === 5) [function () { on('tmp'); heat('at', 'tm'); }, function () { on('tmp', 'model'); heat('tm'); }, function () { on('tmp'); heat('at', 'tm'); }, function () { on('tmp'); heat('at'); }][b]();
    if (s === 6) [function () { on('app'); heat('ga', 'ug'); }, function () { on('app'); }, function () { on('app'); heat('am'); }, function () { on('app', 'user'); heat('ga', 'ug'); }][b]();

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
    var over = name('user', 'Customer') + name('gate', 'input check') +
      name('app', quarkus ? 'Quarkus REST' : 'FastAPI app') + name('log', 'log') + name('svc', 'another service') +
      P({ x: O.model.x, y: O.model.y - 48, text: 'the model', tone: tone('model') });
    if (tmp) over += name('tmp', 'Temporal activity');

    var pk = '', anims = [];
    var say = function (text, tone, k) { return S({ x: USER_SAY.x, y: USER_SAY.y, text: text, tone: tone, tail: 'bl', max: 150, enter: now(k) }); };
    var note = function (i, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: R(s, i).x, y: R(s, i).y, text: text, tone: tone }) + '</g>'; };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 900 }, o || {})]); };
    var ask = function (kind, d) { go('ug', 'q' + (d || 0), kind || 'req', { delay: d || 0 }); go('ga', 'r' + (d || 0), kind || 'req', { delay: (d || 0) + 900 }); };
    var tokens = function (n, d0, kind) { for (var k = 0; k < n; k++) { go('ga', 'g' + k, kind || 'back', { back: true, delay: d0 + k * 500, duration: 600 }); go('ug', 'u' + k, kind || 'back', { back: true, delay: d0 + 600 + k * 500, duration: 600 }); } };
    if (s === 0) {
      if (now(0)) over += say(ASK, 'ask', 0);
      over += note(0, 'POST /ask/stream: tokens as SSE', 'mint', 0);
      if (at(1)) over += note(1, 'the first words after 300 ms', 'mint', 1);
      if (at(2)) over += note(2, 'POST /ask: one JSON answer', 'sand', 2);
      if (at(3)) over += note(3, 'JSON: services, tests, guarded replies', 'violet', 3);
      if (now(0)) ask();
      if (now(1)) { go('am', 'm', 'req'); tokens(4, 900); }
      if (now(2)) { go('sa', 's', 'req'); go('sa', 's2', 'back', { back: true, delay: 1600 }); }
    }
    if (s === 1) {
      if (now(0)) over += say('(an empty question)', 'ask', 0);
      if (now(2)) over += say(CARD, 'ask', 2);
      over += note(0, 'Pydantic: empty or too long → 422', 'sand', 0);
      if (at(1)) over += note(1, 'checks run in a dependency, first', 'mint', 1);
      if (at(2)) over += note(2, 'check_input: a card number → 400', 'sand', 2);
      if (at(3)) over += note(3, 'inside the stream, a 400 is too late', 'danger', 3);
      if (now(0)) { go('ug', 'q', 'req'); go('ug', 'n', 'poison', { back: true, delay: 1000 }); }
      if (now(2)) { go('ug', 'q', 'poison'); go('ug', 'n', 'poison', { back: true, delay: 1000 }); }
      if (now(3)) ask();
    }
    if (s === 2) {
      over += note(0, 'event: token, data: "AutoPay"', 'mint', 0);
      if (at(1)) over += note(1, 'a ping every 15 s keeps proxies open', 'sand', 1);
      if (at(2)) over += note(2, 'the client leaves: close the model stream', 'violet', 2);
      if (at(3)) over += note(3, 'generation stops, and so does the bill', 'mint', 3);
      if (now(0)) tokens(3, 0);
      if (now(1)) tokens(1, 0, 'mine');
    }
    if (s === 3) {
      if (now(2)) over += say('The answer stopped early. Please retry.', 'bad', 2);
      over += note(0, 'the 200 went out with the first byte', 'sand', 0);
      if (at(1)) over += note(1, 'mid-stream: overloaded_error', 'danger', 1);
      if (at(2)) over += note(2, 'event: error, with the request id', 'mint', 2);
      if (at(3)) over += note(3, 'log it next to the provider request-id', 'violet', 3);
      if (now(0)) { go('am', 'm', 'back', { back: true }); tokens(2, 900); }
      if (now(1)) go('am', 'e', 'poison', { back: true });
      if (now(2)) tokens(1, 0, 'poison');
      if (now(3)) go('al', 'l', 'mine');
    }
    if (s === 4) {
      if (now(2)) over += say('AutoPay runs … [Retry]', 'bot', 2);
      over += note(0, 'event: done ends a good stream', 'mint', 0);
      if (at(1)) over += note(1, 'neither done nor error: the link dropped', 'danger', 1);
      if (at(2)) over += note(2, 'keep the partial text, offer a retry', 'sand', 2);
      if (at(3)) { over += note(3, 'plain text: ask the model to continue', 'mint', 3); over += note(4, 'a tool call in flight: retry it all', 'sand', 3); }
      if (now(0)) { tokens(2, 0); tokens(1, 1200, 'mine'); }
      if (now(3)) { go('am', 'c', 'req'); go('am', 'c2', 'back', { back: true, delay: 1000 }); }
    }
    if (s === 5) {
      over += note(0, 'Temporal: the model call is an activity', 'mint', 0);
      if (at(1)) over += note(1, 'the SDK: 1 call + 2 retries per attempt', 'sand', 1);
      if (at(2)) over += note(2, '5 attempts × 3 calls = 15 model calls', 'danger', 2);
      if (at(3)) over += note(3, 'max_retries = 0 inside activities', 'mint', 3);
      if (now(0)) { go('at', 'a', 'req'); go('tm', 't', 'req', { delay: 900 }); }
      if (now(1)) for (var k = 0; k < 3; k++) go('tm', 'x' + k, k < 2 ? 'poison' : 'req', { delay: k * 700, duration: 600 });
      if (now(2)) for (var j = 0; j < 4; j++) { go('at', 'y' + j, 'req', { delay: j * 800, duration: 500 }); go('tm', 'z' + j, 'poison', { delay: j * 800 + 500, duration: 300 }); }
      if (now(3)) { go('at', 'a', 'req'); go('tm', 't', 'req', { delay: 900 }); }
    }
    if (s === 6) {
      over += note(0, 'a REST resource returns a Multi', 'mint', 0);
      if (at(1)) over += note(1, '@Produces(SERVER_SENT_EVENTS)', 'sand', 1);
      if (at(2)) over += note(2, 'exception mappers do not run on streams', 'danger', 2);
      if (at(3)) over += note(3, 'recover inside the Multi: an error item', 'mint', 3);
      if (now(0)) tokens(3, 0);
      if (now(2)) go('am', 'e', 'poison', { back: true });
      if (now(3)) tokens(1, 0, 'poison');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay bot behind a web endpoint on an isometric floor. The customer reaches the FastAPI app through an input check, another service calls its JSON endpoint, the app streams the model reply back as events and writes each request to a log, and a Temporal activity can own the retries.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var C = [
      [['Tokens as they come', 'good'], ['200, with the first byte', 'good'], ['Nothing yet', 'warn']],
      [['A 422 or a 400', 'good'], ['422, before any event', 'good'], ['Nothing yet', 'warn']],
      [['Named events', 'good'], ['200, then pings', 'good'], ['Nothing yet', 'warn']],
      [['An error event', 'warn'], ['Still 200', 'warn'], ['Nothing yet', 'warn']],
      [['done, or a clear error', 'good'], ['200', 'good'], ['The client, once', 'good']],
      [['done, or a clear error', 'good'], ['200', 'good'], [b < 3 ? 'Two layers at once' : 'Temporal, alone', b < 3 ? 'warn' : 'good']],
      [['Items from a Multi', 'good'], ['200, then items', 'good'], ['Temporal, alone', 'good']]
    ][s];
    return [['What reaches the client?', C[0][0], C[0][1]], ['Which status went out?', C[1][0], C[1][1]], ['Who retries?', C[2][0], C[2][1]]];
  }
  window.LESSON_STAGE = {
    id: 'w10d6', title: 'Serving behind an API (FastAPI, Quarkus)', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['token event', '#9fd28f'], ['error event', '#e5534b'], ['log record', '#b79ce6']],
    viewBox: [-390, -181, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

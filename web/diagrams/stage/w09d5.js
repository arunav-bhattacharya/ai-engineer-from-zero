/* w09d5: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d5 · Durable agents with Temporal: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   Four objects form a diamond: the agent loop or the worker (top), the payment tool (right, U), the Temporal server (left, -V)
   and its event history (bottom, the U of the server). The model hangs off the worker on -U and Ana on V, 8 cells each, as a
   mirror pair. billpay.db stands off the tool on V, and its mirror, the timer of the wait, off the server on -U. Raj, who
   deploys, stands down and left of the server, clear of each link.
   Notes stand in a column top left (x -300) and its mirror top right (x 300).
   The story, in seven lines:
   1. The place: the support server of Acme BillPay, where the bill-pay agent pays bills for customers.
   2. The people: Ana, a customer, and Raj, the engineer on call.
   3. The stake: Ana asks to pay her power bill, $84.20, and the loop waits for her yes. Raj deploys, and the loop in one
      process is gone with its messages.
   4. The search: Raj moves the loop onto Temporal and reads the history of one run: 42 events, 3 of them model replies.
   5. The first fix: Raj adds a new first activity under a waiting run, and the new worker stops with a nondeterminism
      error. He puts the old code back. Then the model server stops: one retry layer waits 2 to 30 seconds, a 404 fails
      at once. The yes comes as an Update, and the validator refuses an old id.
   6. The turn: Raj kills worker A at the stop. The run shows Running with no worker, worker B replays it after 10 seconds,
      asks the model 0 times, and one payment runs (no double payment in 28 tries).
   7. The return: Raj deploys again while the next payment waits, and nothing is lost. With no durable run a crash repeats
      12 model calls in the agent; a call in flight still runs again, so the key stays. Then the learner's own agent:
      which call runs twice after a crash?
   Each step is a run of beats (content/w09d5.tour.json). New steps play silent until they are voiced. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    bot: G.person(0, -14), llm: G.model(-112, -70), tool: G.tool(112, 42), db: { x: 224, y: -14, a: 34, t: 30 },
    user: G.person(112, -70), srv: { x: -112, y: 42, a: 40, t: 30 }, hist: G.ledger(0, 98), timer: G.hourglass(-224, -14),
    raj: G.person(-224, 98)
  };
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166]].map(function (p) { return { x: p[0], y: p[1] }; });
  var ASK = { x: 40, y: -172 };
  var STEPS = [
    { t: 'A deploy ends the loop while the payment waits', short: 'Activities', sec: 0 },
    { t: 'Activities act, and the history keeps each reply', short: 'Retries', sec: 1 },
    { t: 'The model server stops, and Temporal waits longer each try', short: 'The Update', sec: 2 },
    { t: 'The validator refuses an old id, and the yes gets an answer', short: 'Kill the worker', sec: 3 },
    { t: 'A killed worker loses nothing, and no model call runs again', short: 'Each design', sec: 4 },
    { t: 'The next deploy keeps the run, and the key guards each write', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  var HI = [[['user'], ['bot'], ['raj'], ['srv']], [['bot'], ['hist'], ['bot'], ['hist']], [['llm'], ['llm'], ['llm'], ['user']],
    [['user'], ['bot'], ['user'], ['timer']], [['bot'], ['srv'], ['bot'], ['db']], [['raj'], ['hist'], ['db'], ['bot']]];
  var HOT = [[['bu', 'lb', 'bt'], ['bu'], [], ['bs', 'sh']], [['lb', 'bt'], ['bs', 'sh'], ['bs'], ['bs', 'sh']], [['lb'], ['lb'], ['lb', 'bs'], ['lb', 'bu']],
    [['bu'], ['bu'], ['bu', 'bs', 'sh'], ['st']], [['bu'], ['sh', 'st'], ['bs', 'sh'], ['bu', 'bt', 'td']], [['bs', 'sh'], ['sh'], ['bt', 'td'], []]];
  var ROWS = [[0, 0, 0, 1], [2, 4, 4, 4], [4, 4, 4, 4], [4, 4, 5, 5], [5, 5, 5, 6], [6, 6, 6, 6]];   // entries that the history shows

  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var temporal = s > 0 || b === 3;                                   // the server and its history from step 0, beat 3
    var down = (s === 0 && b === 2) || (s === 4 && b < 2);              // the process or the worker is gone
    var closed = s === 2 && (b === 1 || b === 2);                       // the model server is not reachable
    var show = { srv: temporal, hist: temporal, timer: s >= 3 };
    var botName = s === 0 ? ['Agent loop', 'Agent loop: waits', 'Agent loop: gone', 'Worker'][b]
      : s === 1 ? ['Workflow on worker A', 'Workflow on worker A', 'Worker: new code', 'Worker: old code'][b]
      : s === 4 ? ['Worker A: killed', 'No worker', 'Worker B: replay', 'Worker B'][b]
      : s === 5 ? (b === 3 ? 'Your agent' : 'Worker C') : 'Workflow on a worker';
    var NAMES = { bot: botName, llm: closed ? 'Model: port closed' : 'Model', tool: 'billpay tools', db: 'billpay.db', user: 'Ana',
      srv: 'Temporal server', hist: 'Event history', timer: s === 3 && b === 3 ? 'Wait: 30 s' : 'Wait for a yes', raj: 'Raj' };
    var hi = {}, hot = {};
    HI[s][b].forEach(function (k) { hi[k] = true; }); HOT[s][b].forEach(function (k) { hot[k] = true; });
    var v = function (id) { return down && (id === 'lb' || id === 'bu' || id === 'bt' || id === 'bs') ? 'cut' : hot[id] ? 'solid' : 'dashed'; };
    var L = {
      lb: D.Connect(O.llm, O.bot, { id: 'lb', heads: 'both', variant: (s === 4 && b === 2) ? 'off' : v('lb') }),
      bu: D.Connect(O.bot, O.user, { id: 'bu', heads: 'both', variant: v('bu') }),
      bt: D.Connect(O.bot, O.tool, { id: 'bt', heads: 'both', variant: s === 4 && b === 2 ? 'off' : v('bt') }),
      td: D.Connect(O.tool, O.db, { id: 'td', variant: v('td') })
    };
    if (show.srv) {
      L.bs = D.Connect(O.bot, O.srv, { id: 'bs', heads: 'both', variant: v('bs') });
      L.sh = D.Connect(O.srv, O.hist, { id: 'sh', heads: 'both', variant: v('sh') });
    }
    if (show.timer) L.st = D.Connect(O.srv, O.timer, { id: 'st', heads: 'none', variant: v('st') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = ROWS[s][b];
    var ents =
      D.Model({ x: O.llm.x, y: O.llm.y, mat: closed ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm && !closed, dim: closed }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user }) +
      (show.srv ? D.Server({ x: O.srv.x, y: O.srv.y + 17, units: 2, mat: 'purple', highlight: hi.srv }) : '') +
      (show.timer ? D.Hourglass({ x: O.timer.x, y: O.timer.y, fill: s === 3 ? [.15, .2, .3, .9][b] : s === 4 ? [.25, .35, .45, .5][b] : .2, highlight: hi.timer, enter: s === 3 && now(0) }) : '') +
      D.Person({ x: O.raj.x, y: O.raj.y, role: 'engineer', face: 'right', highlight: hi.raj }) +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot, dim: down }) +
      (show.hist ? D.Ledger({ x: O.hist.x, y: O.hist.y, rows: rows, highlight: hi.hist, enter: s === 0 && now(3) }) : '') +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) +
      D.Cylinder({ x: O.db.x, y: O.db.y, rx: 34, h: 30, icon: 'database', highlight: hi.db });
    var over = Object.keys(NAMES).map(function (k) {
      if (show[k] === false) return '';
      var o = O[k], bad = (k === 'bot' && (down || (s === 1 && b === 2))) || (k === 'llm' && closed);
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: bad ? 'danger' : hi[k] ? 'mint' : 'plain' });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var say = function (text, from, tail, k) { return S({ x: ASK.x, y: ASK.y, text: text, from: from, tail: tail, max: 240, enter: now(k) }); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'the loop: one Python process', 'sand');
      if (now(0)) over += say('Pay my power bill in full on its due date.', 'person', 'br', 0);
      if (at(1)) over += note(b, 1, ROW[1], 'BILL-1001 · $84.20 · waits for a yes', 'sand');
      if (now(1)) over += say('Pay $84.20 to City Power?', 'bot', 'bl', 1);
      if (at(2)) over += note(b, 2, ROW[2], 'Raj deploys · the process stops', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], 'gone: the loop and its messages', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'a history for each run, on the server', 'mint');
      if (now(0)) { go('bu', 'q', 'req', { back: true }); go('lb', 'm', 'req', { back: true, delay: 1100 }); go('bt', 'f', 'mine', { delay: 2200 }); go('bt', 'f2', 'back', { back: true, delay: 3300 }); }
      if (now(1)) go('bu', 'p', 'msg');
      if (now(3)) { go('bs', 'h', 'msg'); go('sh', 'h2', 'msg', { delay: 1100 }); }
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'decides: the workflow', 'violet');
      over += note(b, 0, ROW[1], 'acts: call_llm and run_tool', 'violet');
      if (at(1)) over += note(b, 1, ROW[2], '42 events · 3 model replies', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'new first step: nondeterminism error', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'old code back · same request id', 'mint');
      if (now(0)) { go('lb', 'q', 'req', { back: true }); go('lb', 'a', 'back', { delay: 1100 }); go('bt', 't', 'mine', { delay: 2200 }); }
      if (now(1)) { go('bs', 'e', 'msg'); go('sh', 'e2', 'msg', { delay: 1100 }); }
      if (now(2)) go('bs', 'x', 'poison');
      if (now(3)) { go('sh', 'r', 'back', { back: true }); go('bs', 'r2', 'back', { back: true, delay: 1100 }); }
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'client: max_retries=0', 'violet');
      over += note(b, 0, ROW[1], 'retries: Temporal only', 'mint');
      if (at(1)) over += note(b, 1, ROW[2], 'waits: 2, 4, 8, 16, 30 s', 'sand');
      if (at(2)) over += note(b, 2, ROW[3], 'wrong model: 404, no retry', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'the next try reaches the model', 'mint');
      if (now(1)) for (var i = 0; i < 4; i++) go('lb', 'r' + i, 'poison', { back: true, delay: i * 900, duration: 800 });
      if (now(2)) { go('lb', 'p', 'poison', { back: true }); go('bs', 'p2', 'poison', { delay: 1100 }); }
      if (now(3)) { go('lb', 'q', 'req', { back: true }); go('lb', 'a', 'back', { delay: 1100 }); go('bu', 'y', 'msg', { delay: 2200 }); }
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'Query: BILL-1001 · $84.20 · an id', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'old id: refused, no event', 'danger');
      if (at(2)) over += note(b, 2, ROW[2], 'right id: approved', 'mint');
      if (at(3)) over += note(b, 3, ROW[3], 'no answer in 30 s: no payment', 'sand');
      if (now(1)) over += say('decide: an old request id', 'person', 'br', 1);
      if (now(2)) over += say('decide: the right id, yes', 'person', 'br', 2);
      if (now(0)) { go('bu', 'q', 'req', { back: true }); go('bu', 'a', 'back', { delay: 1100 }); }
      if (now(1)) go('bu', 'o', 'poison', { back: true });
      if (now(2)) { go('bu', 'y', 'mine', { back: true }); go('bu', 'y2', 'back', { delay: 1100 }); go('bs', 'e', 'msg', { delay: 2200 }); go('sh', 'e2', 'msg', { delay: 3300 }); }
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'kill -9 at the stop', 'danger');
      if (at(1)) over += note(b, 1, ROW[1], 'no worker · status: Running', 'mint');
      if (at(1)) over += note(b, 1, ROW[2], 'the server keeps history and timer', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Update waits 10 s, then replay', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], '0 model calls · 1 payment · 0 double', 'mint');
      if (now(2)) { over += say('Yes, pay it.', 'person', 'br', 2); go('sh', 'r', 'back', { back: true }); go('bs', 'r2', 'back', { back: true, delay: 1100 }); }
      if (now(3)) { go('bt', 't', 'mine'); go('td', 'w', 'write', { delay: 1100 }); go('bt', 't2', 'back', { back: true, delay: 2000 }); }
    }
    if (s === 5) {
      over += note(b, 0, ROW[0], 'deploy again · the run waits on the server', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'no durable run: 12 calls again', 'sand');
      if (at(1)) over += note(b, 1, ROW[2], 'Temporal: 0 finished calls again', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'in flight: runs again · the key holds', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'your agent: which call runs twice?', 'sand');
      if (now(0)) { go('bs', 'h', 'msg'); go('sh', 'h2', 'msg', { delay: 1100 }); }
      if (now(2)) { go('bt', 't', 'mine'); go('td', 'w', 'write', { delay: 1000 }); go('td', 'w2', 'write', { delay: 2200 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'The bill-pay agent on an isometric floor: the worker at the top, the model and Ana as a mirror pair, the billpay tools and billpay.db on the right. From step 1, beat 4, a Temporal server and its event history stand on the left and below, with the timer of the wait. Raj, the engineer on call, stands beside the server.' };
  }
  // Readouts: questions a newcomer asks, answered in a few words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var where = s === 0 && b < 3 ? ['In one process', b < 2 ? 'warn' : 'bad'] : s === 4 && b < 2 ? ['On the server, no worker', 'good'] : ['In the Temporal history', 'good'];
    var again = [
      b < 3 ? ['Not tested yet', 'warn'] : ['Nothing finished', 'good'],
      b < 2 ? ['Nothing finished', 'good'] : b === 2 ? ['New code: an error', 'bad'] : ['Nothing finished', 'good'],
      b === 2 ? ['A 404: never', 'good'] : ['The failed try', 'warn'],
      ['Nothing finished', 'good'],
      b < 3 ? ['Not yet', 'warn'] : ['0 model calls', 'good'],
      b === 2 ? ['A call in flight', 'warn'] : ['Nothing finished', 'good']
    ][s];
    var risk = [
      ['Loss of the run', b < 2 ? 'warn' : 'bad'],
      ['A code change under a run', b === 2 ? 'bad' : 'warn'],
      ['Two retry layers', b === 0 ? 'warn' : 'good'],
      ['An old or wrong yes', b === 1 ? 'bad' : 'good'],
      ['A wrong choice of the model', 'warn'],
      ['A write that runs twice', 'warn']
    ][s];
    return [['Where does the run live?', where[0], where[1]], ['What runs again after a crash?', again[0], again[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w09d5', title: 'Durable agents with Temporal', level: 'Intermediate',
    legend: [['request', '#f3b47f'], ['result', '#9fd28f'], ['tool call', '#b79ce6'], ['history entry', '#efb041', 1], ['payment', '#5d5466', 1], ['failed or refused', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d5"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 33.438, "beats": [{"t": 0.5, "d": 7.692, "text": "Ana asks the bill-pay agent: pay my power bill in full on its due date. The model finds BILL-1001, $84.20."}, {"t": 8.442, "d": 7.308, "text": "The model asks for the payment tool. So the loop stops, and it waits for Ana to say yes."}, {"t": 16.0, "d": 7.308, "text": "Raj, the engineer on call, deploys a fix. The process stops, and the loop and its messages are gone."}, {"t": 23.558, "d": 9.231, "text": "On Temporal, the server keeps a history of each run. A worker can die, and the run stays. But what goes in the history?"}], "silent": true, "rule": ["warn", "Problem", "A loop in one process dies with the process."]}, {"dur": 30.362, "beats": [{"t": 0.5, "d": 5.0, "text": "Raj splits the code. The workflow decides, and call_llm and run_tool are activities."}, {"t": 5.75, "d": 8.077, "text": "Each result goes into the history. One run of the request has 42 events, and 3 of them hold model replies."}, {"t": 14.077, "d": 6.923, "text": "Raj adds a new first activity while a run waits. The new worker stops with a nondeterminism error."}, {"t": 21.25, "d": 8.462, "text": "He puts the old code back, and the run continues with the same request id. But what if the model server stops?"}], "silent": true, "rule": ["insight", "Key idea", "Workflow code decides. Everything that touches the outside world goes in an activity."]}, {"dur": 31.9, "beats": [{"t": 0.5, "d": 6.154, "text": "Raj turns off the retries of the model client: max_retries is 0. Only Temporal retries now."}, {"t": 6.904, "d": 7.692, "text": "He points the worker at a closed port. Temporal waits 2, 4, 8, 16 and then 30 seconds between tries."}, {"t": 14.846, "d": 6.538, "text": "A wrong model name gets a 404. That fails at once, because a retry cannot fix it."}, {"t": 21.635, "d": 9.615, "text": "Raj starts a normal worker. The next try reaches the model, and the run asks Ana for her yes. How does her yes get in?"}], "silent": true, "rule": ["next", "Rule", "Keep one retry layer, and give it to Temporal."]}, {"dur": 28.054, "beats": [{"t": 0.5, "d": 5.385, "text": "The app reads the wait with a Query: BILL-1001, $84.20 and one request id."}, {"t": 6.135, "d": 8.077, "text": "An old tab sends the Update decide with an old id. The validator refuses it, and the history gets no event."}, {"t": 14.462, "d": 4.231, "text": "Ana sends decide with the right id. The workflow answers: approved."}, {"t": 18.942, "d": 8.462, "text": "With no answer in 30 seconds, a run ends with no payment. Silence means no. Now Raj kills the worker on purpose."}], "silent": true, "rule": ["tip", "Tip", "Send the yes as an Update. It checks, records and answers."]}, {"dur": 28.823, "beats": [{"t": 0.5, "d": 6.538, "text": "Ana asks again, and the run waits for her yes. Raj kills worker A with kill -9."}, {"t": 7.288, "d": 6.154, "text": "With no worker, the run still shows Running. The server holds the history and the timer."}, {"t": 13.692, "d": 7.692, "text": "Raj starts worker B, and Ana says yes. The Update waits 10 seconds, and then worker B replays the run."}, {"t": 21.635, "d": 6.538, "text": "Replay asks the model 0 times, and one payment runs. In 28 tries, no payment ran twice."}], "silent": true, "rule": ["warn", "Watch out", "A call in flight runs again after its timeout."]}, {"dur": 32.669, "beats": [{"t": 0.5, "d": 7.692, "text": "Raj deploys again while the next payment of Ana waits. The run waits on the server, and nothing is lost."}, {"t": 8.442, "d": 8.846, "text": "Without a durable run, a crash on 8 emails repeats 12 model calls in the agent. On Temporal, no finished call runs again."}, {"t": 17.538, "d": 9.231, "text": "A call in flight runs again after its timeout. So the payment tool keeps its key, and a second write finds the first payment."}, {"t": 27.019, "d": 5.0, "text": "Now look at your own agent. Which call runs twice after a crash?"}], "silent": true, "rule": ["next", "Key idea", "Temporal for the run, the key for each write."]}]} };
  window.LESSON_STAGE = keep;
})();

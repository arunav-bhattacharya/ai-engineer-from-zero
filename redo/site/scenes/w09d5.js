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

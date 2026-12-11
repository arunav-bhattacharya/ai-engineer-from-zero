/* w09d5 · Durable agents with Temporal: the lesson stage. Iso first, with one flat step:
   - Iso (steps 1 to 4 and 6), on the floor grid (x = 14i, y = 7j, i + j even). Four objects form a diamond:
     the agent loop or workflow (top), the payment tool (right, U), the Temporal server (left, -V) and its event
     history (bottom, the server's U). The model hangs off the agent on -U and the user on V, 4 cells each, as a
     mirror pair. billpay.db stands off the tool on V, and its mirror, the 24-hour timer, off the server on -U.
     In step 3 a clock stands there instead, with a die beside it.
   - Sequence (step 5): the wait, the Query and the Update with its validator: 7 messages, more than iso can
     show clearly.
   Each step is a run of beats (content/w09d5.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = {
    bot: G.person(0, -14), llm: G.model(-112, -70), tool: G.tool(112, 42), db: { x: 224, y: -14, a: 34, t: 30 },
    user: G.person(112, -70), srv: { x: -112, y: 42, a: 40, t: 30 }, hist: G.ledger(0, 98), timer: G.hourglass(-224, -14),
    clock: G.stopwatch(-224, -14), dice: G.dice(-280, 56)
  };
  // a mirror about the agent: model and user, server and tools, timer and database. Notes: three on the left, two on the right
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166]].map(function (p) { return { x: p[0], y: p[1] }; });
  var ASK = { x: 40, y: -172 };
  var STEPS = [
    { t: 'A restart forgets the run', short: 'Activities', sec: 0 },
    { t: 'Activities act, history remembers', short: 'Where code goes', sec: 1 },
    { t: 'Where each line goes', short: 'Retries', sec: 1 },
    { t: 'One retry layer', short: 'The Update', sec: 2 },
    { t: 'The yes arrives as an Update', short: 'Kill the worker', sec: 3 },
    { t: 'Kill the worker', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script

  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  // ---- Iso steps (0 to 3, 5) ----
  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var temporal = s > 0 || b === 3;                       // the server and its history exist from step 0, beat 3
    var down = (s === 0 && b === 1) || (s === 5 && b < 2);  // the agent process is gone
    var show = { srv: temporal, hist: temporal, timer: (s === 3 && b === 3) || s === 5, clock: s === 2 && b === 3, dice: s === 2 && b === 3 };
    var botName = s === 0 ? ['Agent loop', 'Agent loop: gone', 'Agent loop: fresh start', 'Worker'][b]
      : s === 1 ? (b === 3 ? 'New worker: replay' : 'Workflow on a worker')
      : s === 5 ? ['Worker: stopped', 'Worker: stopped', 'Worker: restarted', 'Workflow on a worker'][b] : s === 2 ? 'Workflow: decides' : 'Workflow on a worker';
    var NAMES = { bot: botName, llm: 'Model', tool: 'billpay tools', db: 'billpay.db', user: 'User (u-100)',
      srv: 'Temporal server', hist: 'Event history', timer: s === 3 ? 'All tries: 10 minutes' : '24-hour timer',
      clock: 'datetime.now(): no', dice: 'uuid.uuid4(): no' };
    var HI = [[['user'], [], ['db'], ['srv']], [['llm'], ['hist'], ['tool'], ['hist']], [['bot', 'hist'], ['llm', 'tool'], ['bot'], ['srv']],
      [['llm'], ['llm'], ['bot'], ['timer']], null, [['srv'], ['timer'], ['bot'], ['db']]][s][b];
    var HOT = [[['bt', 'bu'], [], ['lb', 'bt', 'td'], ['bs', 'sh']], [['lb'], ['lb', 'bs', 'sh'], ['bt', 'bs', 'sh'], ['sh', 'bs']], [['sh', 'bs'], ['lb', 'bt'], [], ['bs']],
      [['lb'], ['lb'], ['lb', 'bs'], ['lb', 'bs']], null, [['bs'], ['bs', 'sh'], ['sh', 'bs'], ['bu', 'bt', 'td']]][s][b];
    var hi = {}, hot = {};
    HI.forEach(function (k) { hi[k] = true; }); HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) { return down && (id === 'lb' || id === 'bu' || id === 'bt' || id === 'bs') ? 'cut' : hot[id] ? 'solid' : 'dashed'; };
    var L = {
      lb: D.Connect(O.llm, O.bot, { id: 'lb', heads: 'both', variant: (s === 1 && b === 3) || (s === 5 && b === 2) ? 'off' : v('lb') }),
      bu: D.Connect(O.bot, O.user, { id: 'bu', heads: 'both', variant: v('bu') }),
      bt: D.Connect(O.bot, O.tool, { id: 'bt', heads: 'both', variant: s === 1 && b === 3 ? 'off' : v('bt') }),
      td: D.Connect(O.tool, O.db, { id: 'td', variant: v('td') })
    };
    if (show.srv) {
      L.bs = D.Connect(O.bot, O.srv, { id: 'bs', heads: 'both', variant: v('bs') });
      L.sh = D.Connect(O.srv, O.hist, { id: 'sh', heads: 'both', variant: v('sh') });
    }
    if (show.timer) L.st = D.Connect(O.srv, O.timer, { id: 'st', heads: 'none', variant: hi.timer ? 'solid' : 'dashed' });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = s === 0 ? 0 : s === 1 ? [0, 1, 2, 2][b] : s === 3 ? 2 : 5;
    var ents =
      D.Model({ x: O.llm.x, y: O.llm.y, mat: s === 0 && b === 2 ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user }) +
      (show.srv ? D.Server({ x: O.srv.x, y: O.srv.y + 17, units: 2, mat: 'purple', highlight: hi.srv }) : '') +
      (show.dice ? D.Dice({ x: O.dice.x, y: O.dice.y, value: 4, enter: true }) : '') +
      (show.clock ? D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: .6, enter: true }) : '') +
      (show.timer ? D.Hourglass({ x: O.timer.x, y: O.timer.y, fill: s === 3 ? .3 : [.15, .2, .35, .45][b], highlight: hi.timer, enter: (s === 3 && now(3)) || (s === 5 && now(0)) }) : '') +
      D.Person({ x: O.bot.x, y: O.bot.y, role: 'bot', face: 'right', highlight: hi.bot, dim: down }) +
      (show.hist ? D.Ledger({ x: O.hist.x, y: O.hist.y, rows: rows, highlight: hi.hist, enter: s === 0 && now(3) }) : '') +
      D.Tool({ x: O.tool.x, y: O.tool.y, highlight: hi.tool }) +
      D.Cylinder({ x: O.db.x, y: O.db.y, rx: 34, h: 30, icon: 'database', highlight: hi.db });
    var over = Object.keys(NAMES).map(function (k) {
      if (show[k] === false) return '';
      var o = O[k], tone = k === 'bot' && down ? 'danger' : k === 'clock' || k === 'dice' ? 'danger' : hi[k] ? 'mint' : 'plain';
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    var say = function (where, text, from, tail, k) { return S({ x: where.x, y: where.y, text: text, from: from, tail: tail, max: 240, enter: now(k) }); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Your loop: all state in memory', 'sand');
      if (now(0)) over += say(ASK, 'Pay $84.20 to City Power?', 'bot', 'bl', 0);
      if (at(1)) over += note(b, 1, ROW[1], 'A deploy restarts the process', 'danger');
      if (at(1)) over += note(b, 1, ROW[2], 'Gone: messages, the wait', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], 'Run again: a second payment', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'History: outlives the worker', 'mint');
      if (now(0)) { go('bt', 'f', 'mine', { duration: 1000 }); go('bt', 'f2', 'back', { back: true, delay: 1000, duration: 1000 }); go('bu', 'q', 'req', { delay: 2100 }); }
      if (now(2)) { go('lb', 'g', 'req', { duration: 900 }); go('bt', 'g2', 'mine', { delay: 1000, duration: 900 }); go('td', 'w1', 'write', { delay: 1900, duration: 800 }); go('td', 'w2', 'write', { delay: 3000, duration: 800 }); }
      if (now(3)) { go('bs', 'h', 'msg', { duration: 1000 }); go('sh', 'h2', 'msg', { delay: 1000, duration: 900 }); }
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'call_llm: an activity', 'violet');
      if (at(1)) over += note(b, 1, ROW[1], 'Model reply: entry 1', 'violet');
      if (at(2)) over += note(b, 2, ROW[2], 'run_tool: an activity', 'violet');
      if (at(2)) over += note(b, 2, ROW[3], 'Tool result: entry 2', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'Replay: no new model call', 'mint');
      if (now(0)) { go('lb', 'q', 'req', { back: true }); }
      if (now(1)) { go('lb', 'a', 'back', { duration: 1000 }); go('bs', 'e', 'msg', { delay: 1000, duration: 1000 }); go('sh', 'e2', 'msg', { delay: 2000, duration: 900 }); }
      if (now(2)) { go('bt', 't', 'mine', { duration: 1000 }); go('bt', 't2', 'back', { back: true, delay: 1000, duration: 1000 }); go('bs', 'e', 'msg', { delay: 2000, duration: 1000 }); go('sh', 'e2', 'msg', { delay: 3000, duration: 900 }); }
      if (now(3)) { go('sh', 'r', 'back', { back: true, duration: 1000 }); go('bs', 'r2', 'back', { back: true, delay: 1000, duration: 1000 }); }
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'Replay runs the code again', 'violet');
      over += note(b, 0, ROW[1], 'Same history, same decisions', 'mint');
      if (at(1)) over += note(b, 1, ROW[2], 'Touches the world: an activity', 'violet');
      if (at(2)) over += note(b, 2, ROW[3], 'Loop, cap, wait: the workflow', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'Time and ids: ask Temporal', 'mint');
      if (now(0)) { go('sh', 'r', 'back', { back: true, duration: 1000 }); go('bs', 'r2', 'back', { back: true, delay: 1000, duration: 1000 }); }
      if (now(1)) { go('lb', 'q', 'req', { back: true }); go('bt', 't', 'mine', { delay: 1200 }); }
      if (now(3)) { go('bs', 'a', 'req', { duration: 1000 }); go('bs', 'a2', 'back', { back: true, delay: 1100, duration: 1000 }); }
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'SDK: 3 tries', 'sand');
      over += note(b, 0, ROW[1], 'Temporal: 10 tries', 'sand');
      if (b === 1 || b === 2) over += note(b, 1, ROW[2], '3 × 10 = 30 calls', 'danger');
      if (b === 3) over += note(b, 3, ROW[2], '429, 5xx: Temporal backs off', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Client: max_retries=0', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], '400 to 422: non_retryable', 'violet');
      if (now(0)) { go('lb', 'a', 'req', { back: true, duration: 800 }); go('lb', 'b', 'req', { back: true, delay: 900, duration: 800 }); go('lb', 'c', 'req', { back: true, delay: 1800, duration: 800 }); }
      if (now(1)) for (var i = 0; i < 6; i++) go('lb', 'r' + i, 'req', { back: true, delay: i * 450, duration: 800 });
      if (now(2)) { go('lb', 'p', 'poison', { duration: 900 }); go('bs', 'p2', 'poison', { delay: 900, duration: 900 }); }
      if (now(3)) { go('lb', 'a', 'req', { back: true, duration: 800 }); go('lb', 'b', 'req', { back: true, delay: 1600, duration: 800 }); go('lb', 'c', 'back', { delay: 3600, duration: 900 }); }
    }
    if (s === 5) {
      over += note(b, 0, ROW[0], 'Ctrl+C during the wait', 'danger');
      over += note(b, 0, ROW[1], 'The UI still shows Running', 'mint');
      if (at(1)) over += note(b, 1, ROW[2], 'The server holds the timer', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'No new call_llm', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'One new SCHEDULED row', 'mint');
      if (now(3)) over += say({ x: 48, y: -132 }, 'Approve.', 'person', 'br', 3);
      if (now(2)) { go('sh', 'r', 'back', { back: true, duration: 1000 }); go('bs', 'r2', 'back', { back: true, delay: 1000, duration: 1000 }); }
      if (now(3)) { go('bu', 'y', 'back', { back: true, duration: 1000 }); go('bt', 't', 'mine', { delay: 1100, duration: 900 }); go('td', 'w', 'write', { delay: 2000, duration: 800 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An agent loop on an isometric floor, with the model, the user and the billpay tools. From step 1, beat 4, a Temporal server and its event history stand beside it; per step, a timer joins them.' };
  }

  // ---- Sequence (step 4): the wait, the Query and the Update ----
  function seqUpdate(b) {
    var o = { idp: 'up', x: -70, y: -220, w: 540, row: 34,
      actors: [{ id: 'user', name: 'User (u-100)', mat: 'green' }, { id: 'wf', name: 'Workflow', mat: 'blue' }, { id: 'hist', name: 'Event history', mat: 'purple' }],
      msgs: [
        { from: 'wf', to: 'hist', text: 'pending + 24 h timer', tone: 'sand' },
        { from: 'user', to: 'wf', text: 'Query: pending_payment' },
        { from: 'wf', to: 'user', text: 'BILL-1001, $84.20', reply: true },
        { from: 'user', to: 'wf', text: 'decide: wrong request id' },
        { from: 'wf', to: 'user', text: 'rejected: nothing written', reply: true, tone: 'danger' },
        { from: 'user', to: 'wf', text: 'decide: approve, right id' },
        { from: 'wf', to: 'user', text: 'approved', reply: true }
      ],
      phases: [{ at: 0, label: 'Wait' }, { at: 1, label: 'Query' }, { at: 3, label: 'Update' }],
      upto: [0, 2, 4, 6][b], hot: [0, 2, 4, 6][b], hiActors: [['wf'], ['user'], ['wf'], ['user']][b] };
    var R = [-200, -166, -132, -98, -64].map(function (y) { return { x: 330, y: y }; }), over = '';
    over += note(b, 0, R[0], 'No compute while it waits', 'mint');
    if (b >= 1) over += note(b, 1, R[1], 'A Query only reads', 'violet');
    if (b >= 2) over += note(b, 2, R[2], 'The validator runs first', 'violet');
    if (b >= 3) over += note(b, 3, R[3], 'An Update returns a value', 'mint');
    if (b >= 3) over += note(b, 3, R[4], 'A Signal returns nothing', 'sand');
    var pk = '', anims = [];
    var go = function (k, id, kind, delay) { pk += K({ id: id, kind: kind }); anims.push(['up' + k, id, { duration: 1000, delay: delay || 0 }]); };
    if (b === 0) go(0, 'p', 'msg');
    if (b === 1) { go(1, 'p', 'req'); go(2, 'p2', 'back', 1100); }
    if (b === 2) { go(3, 'p', 'req'); go(4, 'p2', 'poison', 1100); }
    if (b === 3) { go(5, 'p', 'mine'); go(6, 'p2', 'back', 1100); }
    return { grid: false, links: '', ents: D.Sequence(o), packets: pk, over: over, anims: anims,
      label: 'A sequence diagram: the workflow stores the pending payment with a 24-hour timer; the user reads it with a Query; an Update with a wrong id is rejected before history records it; the right Update returns approved.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return s === 4 ? seqUpdate(b) : iso(s, b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var where = s === 0 && b < 3 ? ['Only in memory', b === 0 ? 'warn' : 'bad'] : s === 5 && b < 2 ? ['On the server, with no worker', 'good'] : ['In the Temporal history', 'good'];
    var who = s === 0 ? ['The loop itself', 'warn'] : ['Only activities', 'good'];
    var third = [
      ['What does a restart cost?', ['Nothing yet', 'The whole run', 'A second payment', 'Nothing: replay resumes'][b], ['warn', 'bad', 'bad', 'good'][b]],
      ['Does replay call the model?', b < 3 ? 'Not yet: first run' : 'No: the reply is in history', b < 3 ? 'warn' : 'good'],
      ['Where does the time come from?', b < 3 ? 'Not decided yet' : 'From Temporal: workflow.now()', b < 3 ? 'warn' : 'good'],
      ['Calls in one bad minute?', ['SDK and Temporal both retry', '3 × 10 = 30 calls', 'One layer: Temporal', 'One layer, 10-minute cap'][b], ['warn', 'bad', 'good', 'good'][b]],
      ['Can a wrong id get through?', b < 2 ? 'Not tried yet' : 'No: the validator rejects it', b < 2 ? 'warn' : 'good'],
      ['What survives the crash?', ['The run, on the server', 'History and the timer', 'The pending payment', 'One payment, not two'][b], 'good']
    ][s];
    return [['Where does the run live?', where[0], where[1]], ['Who touches the outside world?', who[0], who[1]], third];
  }
  window.LESSON_STAGE = {
    id: 'w09d5', title: 'Durable agents with Temporal', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['history entry', '#efb041', 1], ['payment', '#5d5466', 1], ['failed or blocked', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

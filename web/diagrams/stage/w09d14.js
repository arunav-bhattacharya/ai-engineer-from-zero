/* w09d14: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d14 · Check a plan before it runs: the lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 4 cells along an axis.
   - The four workers form a diamond about propose (the hub): find on -U, balance on -V, notify on U, and the
     payment requests on V, as two mirror pairs about the line through propose.
   - The checker (a Gate) is the left vertex of the plan diamond: Gate, find, propose, balance. It takes the plan from
     the planner model (on its -U) and from the saved plan (on its -V), a mirror pair about the same line.
   - The user is the right vertex, off notify on V, in the mirror place of the gate.
   - Step 3 adds a stopwatch on the centre line under propose.
   Each step is a run of beats (content/w09d14.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    llm: G.model(-280, -56), saved: G.docs(-280, 56), gate: G.gate(-168, 0),
    find: G.person(-56, -56), bal: { x: -56, y: 56, a: 34, t: 30 }, prop: G.tool(56, 0),
    reqs: G.ledger(168, -56), note: G.person(168, 56), user: G.person(280, 0), clock: G.stopwatch(56, 112)
  };
  // notes: three on the left and three on the right, at the same distance from the centre
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'A plan that fails late', short: 'The graph', sec: 0 },
    { t: 'References draw the graph', short: 'Four problems', sec: 1 },
    { t: 'Four problems stop a plan', short: 'The clock', sec: 2 },
    { t: 'A handover with a clock', short: 'Replay', sec: 3 },
    { t: 'Replay the saved plan', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script

  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    // who is on the stage, who is lit, who is grey
    var show = { clock: s === 3 && at(1) };
    var HI = [[['llm'], ['gate'], ['note'], ['reqs']], [['find', 'bal'], ['prop'], ['note'], ['prop']], [['gate'], ['gate'], ['gate'], ['gate', 'llm']],
      [['bal'], ['bal'], ['clock'], ['bal']], [['saved'], ['saved'], ['gate'], ['user']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var dim = {
      llm: s === 4 && at(1),
      find: s === 2, bal: s === 2, prop: s === 2 || (s === 3 && at(2)), reqs: s === 2 || (s === 3 && at(2)), note: s === 2 || (s === 3 && at(2)) || (s === 0 && b === 3),
      user: s === 2 || (s === 0 && b === 3) || (s === 3 && at(2))
    };
    var gateOpen = s !== 2;
    // links that carry traffic in this beat are solid; the rest are dashed; a stopped link is cut
    var HOT = [[['mg'], ['gf', 'gb'], ['pn'], ['fp', 'bp', 'pr']], [['fp', 'bp', 'pn'], ['fp', 'bp'], ['pn'], ['fp', 'bp', 'pn', 'nu']],
      [['mg'], ['mg'], ['mg'], ['mg']], [['gf', 'fp', 'gb'], ['gb'], [], []], [['sg'], ['sg'], ['sg'], ['fp', 'bp', 'pr', 'pn', 'nu']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var CUT = { nu: s === 0 && b === 3, gb: s === 3 && at(2), mg: s === 4 && at(1) };
    var v = function (id) { return CUT[id] ? 'cut' : hot[id] ? 'solid' : 'dashed'; };
    var L = {
      mg: D.Connect(O.llm, O.gate, { id: 'mg', heads: 'end', variant: s === 4 && at(1) ? 'off' : v('mg') }),
      sg: D.Connect(O.saved, O.gate, { id: 'sg', heads: 'both', variant: v('sg') }),
      gf: D.Connect(O.gate, O.find, { id: 'gf', variant: v('gf') }),
      gb: D.Connect(O.gate, O.bal, { id: 'gb', variant: v('gb') }),
      fp: D.Connect(O.find, O.prop, { id: 'fp', variant: v('fp') }),
      bp: D.Connect(O.bal, O.prop, { id: 'bp', variant: v('bp') }),
      pr: D.Connect(O.prop, O.reqs, { id: 'pr', variant: v('pr') }),
      pn: D.Connect(O.prop, O.note, { id: 'pn', variant: v('pn') }),
      nu: D.Connect(O.note, O.user, { id: 'nu', variant: v('nu') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var rows = (s === 0 && b === 3) || (s === 4 && b === 3) ? 1 : 0;
    var ents =
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm && s !== 4, dim: dim.llm }) +
      D.Docs({ x: O.saved.x, y: O.saved.y, highlight: hi.saved }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: gateOpen ? 'open' : 'closed', highlight: hi.gate, mat: s === 0 ? 'orange' : 'blue' }) +
      D.Person({ x: O.find.x, y: O.find.y, role: 'bot', face: 'right', highlight: hi.find, dim: dim.find }) +
      D.Ledger({ x: O.reqs.x, y: O.reqs.y, rows: rows, highlight: hi.reqs, dim: dim.reqs }) +
      D.Tool({ x: O.prop.x, y: O.prop.y, highlight: hi.prop, dim: dim.prop }) +
      D.Cylinder({ x: O.bal.x, y: O.bal.y, rx: 34, h: 30, icon: 'database', highlight: hi.bal, dim: dim.bal }) +
      D.Person({ x: O.note.x, y: O.note.y, role: 'bot', face: 'left', highlight: hi.note, dim: dim.note }) +
      D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'left', highlight: hi.user, dim: dim.user }) +
      (show.clock ? D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: b === 1 ? .55 : .95, highlight: hi.clock, enter: now(1) }) : '');
    var NAMES = {
      llm: s === 4 && at(1) ? 'Planner model: no call' : 'Planner model', saved: 'Saved plan',
      gate: s === 0 ? 'Starter check: none' : s === 2 ? 'Checker: rejected' : 'Checker',
      find: s === 1 && b === 3 ? '1 find' : 'find', bal: s === 3 && at(2) ? 'balance: cancelled' : s === 1 && b === 3 ? '2 balance' : 'balance',
      prop: s === 1 && b === 3 ? '3 propose' : 'propose', reqs: 'Payment requests',
      note: s === 0 && at(2) ? 'notify: reads approve' : s === 1 && b === 3 ? '4 notify' : 'notify', user: 'User (u-100)',
      clock: b === 1 ? 'No limit' : 'Limit: 0.5 s'
    };
    var TONE = { gate: s === 0 || s === 2 ? 'danger' : 'plain', note: s === 0 && at(2) ? 'danger' : null, bal: s === 3 && at(2) ? 'danger' : null,
      clock: b === 1 ? 'danger' : 'mint' };
    var over = Object.keys(NAMES).map(function (k) {
      if (show[k] === false) return '';
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      // the ledger is flat, and its link from propose arrives under it: its name goes above it
      return P({ x: o.x, y: k === 'reqs' ? o.y - 28 : G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Plan: 4 steps from a model', 'sand');
      if (at(1)) over += note(b, 1, ROW[1], 'Starter: the written order', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], 'No step called approve', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'REQ-1 written anyway', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'The user hears nothing', 'danger');
      if (now(0)) go('mg', 'p', 'msg', { duration: 1200 });
      if (now(1)) { go('gf', 'a', 'mine', { duration: 1000 }); go('gb', 'b', 'mine', { delay: 300, duration: 1000 }); }
      if (now(3)) { go('fp', 'f', 'back', { duration: 1000 }); go('bp', 'g', 'back', { duration: 1000 }); go('pr', 'w', 'write', { delay: 1100, duration: 900 }); }
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], '$input: from the plan', 'violet');
      over += note(b, 0, ROW[1], '$step.field: from a step', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'propose reads find, balance', 'violet');
      if (at(2)) over += note(b, 2, ROW[4], 'notify written first: valid', 'mint');
      if (at(3)) over += note(b, 3, ROW[2], 'Order from the references', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'The written order: ignored', 'sand');
      if (now(1)) { go('fp', 'f', 'back', { duration: 1000 }); go('bp', 'g', 'back', { duration: 1000 }); }
      if (now(2)) go('pn', 'n', 'back', { duration: 1000 });
      if (now(3)) { go('fp', 'f', 'back', { duration: 900 }); go('bp', 'g', 'back', { duration: 900 }); go('pn', 'n', 'back', { delay: 1000, duration: 900 }); go('nu', 'u', 'back', { delay: 2000, duration: 900 }); }
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'Cycle: balance, notify, propose', 'danger');
      if (at(1)) over += note(b, 1, ROW[1], 'Unknown step: approve', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], 'Unbound input: phone', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Excess cost: $0.06 of $0.05', 'danger');
      if (at(3)) over += note(b, 3, ROW[2], 'One rejection, every problem', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Workers that ran: none', 'mint');
      if (now(0)) go('mg', 'p', 'msg', { duration: 1200 });
      if (now(3)) go('mg', 'r', 'poison', { back: true, duration: 1200 });
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], 'find: answered', 'mint');
      over += note(b, 0, ROW[3], 'balance: no answer', 'danger');
      if (at(1)) over += note(b, 1, ROW[1], 'No limit: waits with no end', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Cancelled at 0.5 s', 'mint');
      if (at(3)) over += note(b, 3, ROW[2], 'propose, notify: not run', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'The error names balance', 'mint');
      if (now(0)) { go('gf', 'a', 'mine', { duration: 900 }); go('fp', 'f', 'back', { delay: 1000, duration: 900 }); go('gb', 'b', 'mine', { delay: 2000, duration: 900 }); }
      if (now(1)) go('gb', 'b', 'mine', { duration: 1400 });
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'Passed: saved as a file', 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'Replay: no model call', 'mint');
      if (at(2)) over += note(b, 2, ROW[3], 'Checked again before it runs', 'violet');
      if (at(3)) over += note(b, 3, ROW[4], 'Same order, same result', 'mint');
      if (now(0)) go('sg', 's', 'msg', { back: true, duration: 1200 });
      if (now(1)) go('sg', 'l', 'msg', { duration: 1200 });
      if (now(3)) { go('fp', 'f', 'back', { duration: 900 }); go('bp', 'g', 'back', { duration: 900 }); go('pr', 'w', 'write', { delay: 1000, duration: 800 }); go('pn', 'n', 'back', { delay: 1000, duration: 900 }); go('nu', 'u', 'back', { delay: 2000, duration: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. On the left, a planner model and a saved plan feed a checker gate. On the right, four workers form a diamond: find and balance feed propose, propose writes a payment request and hands the request id to notify, and notify tells the user.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var when = s === 0 ? (b < 3 ? ['Not yet', 'warn'] : ['At step four: too late', 'bad']) : s === 2 ? ['Before any worker runs', 'good'] : ['Before any worker runs', 'good'];
    var ran = [
      ['None yet', 'None yet', 'None yet', 'find, balance, propose'],
      ['None yet', 'None yet', 'None yet', 'All four, in order'],
      ['None', 'None', 'None', 'None'],
      ['find, then balance', 'find, then balance', 'find; balance cancelled', 'find; balance cancelled'],
      ['None yet', 'None yet', 'None yet', 'All four, in order']][s][b];
    var ranTone = (s === 0 && b === 3) ? 'bad' : (s === 3 && b === 1) ? 'warn' : 'good';
    var third = [
      ['What changed in the data?', b < 3 ? 'Nothing yet' : 'REQ-1, for a broken plan', b < 3 ? 'warn' : 'bad'],
      ['What sets the order?', b < 3 ? 'The references' : 'find, balance, propose, notify', 'good'],
      ['Problems in one reply?', ['1: the cycle', '2 problems', '4 problems', '4, and no worker runs'][b], b < 3 ? 'warn' : 'good'],
      ['What does the clock do?', ['Not set yet', 'Nothing: no limit', 'Cancels balance at 0.5 s', 'Names balance in the error'][b], ['warn', 'bad', 'good', 'good'][b]],
      ['Does the replay call the model?', ['Not yet: first save', 'No: it loads the file', 'No, and it checks again', 'No: the same result'][b], b === 0 ? 'warn' : 'good']
    ][s];
    return [['When is a bad plan found?', when[0], when[1]], ['Which workers ran?', ran, ranTone], third];
  }
  window.LESSON_STAGE = {
    id: 'w09d14', title: 'Check a plan before it runs', level: 'Intermediate',
    legend: [['plan', '#efb041', 1], ['handover', '#b79ce6'], ['step result', '#9fd28f'], ['payment request', '#5d5466', 1], ['rejected', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d14"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 30.571, "beats": [{"t": 0.5, "d": 8.463, "text": "A planner model writes a plan for the bill-pay helper. Find the bill, read the balance, propose the payment, and tell the user."}, {"t": 9.713, "d": 5.485, "text": "The starter check trusts the plan. It runs the steps in the order that the model wrote them."}, {"t": 15.948, "d": 6.16, "text": "But in this plan, the notify step reads from a step called approve. No such step exists."}, {"t": 22.858, "d": 6.413, "text": "So the run fails at notify. By then, propose already wrote a payment request, and the user hears nothing."}], "rule": ["warn", "The trap", "A problem found at the last step comes after the earlier steps change data."]}, {"dur": 30.74, "beats": [{"t": 0.5, "d": 7.231, "text": "Each argument that starts with a dollar sign reads a value. It reads from the plan inputs, or from another step."}, {"t": 8.481, "d": 6.586, "text": "Propose reads the bill from find and the balance from balance. So find and balance run first."}, {"t": 15.817, "d": 6.654, "text": "Notify reads the request id from propose. The model wrote notify first, and the plan is still valid."}, {"t": 23.222, "d": 6.218, "text": "The checker puts each step after the steps that it reads from. Find, balance, propose, notify."}], "rule": ["next", "Rule", "Order the steps by what each one reads. The written order does not count."]}, {"dur": 32.218, "beats": [{"t": 0.5, "d": 9.402, "text": "A cycle. Balance waits for notify, notify waits for propose, and propose waits for balance. No order can work."}, {"t": 10.652, "d": 5.118, "text": "An unknown step or worker. The plan names a step or a worker that does not exist."}, {"t": 16.52, "d": 7.856, "text": "An unbound input, which nobody gives. And excess cost: six cents of top cost against a budget of five."}, {"t": 25.125, "d": 5.793, "text": "The checker collects every problem and rejects the plan. No worker runs, and the planner gets the whole list."}], "rule": ["insight", "Key idea", "Reject the whole plan before the first worker runs."]}, {"dur": 29.762, "beats": [{"t": 0.5, "d": 6.51, "text": "Find answers. Then the run hands the user id to balance, and balance gives no answer."}, {"t": 7.76, "d": 6.603, "text": "With no time limit, the run waits with no end. The logs show nothing, because nothing failed."}, {"t": 15.113, "d": 6.131, "text": "So the runner gives each handover a time limit. At half a second, it cancels the call to balance."}, {"t": 21.994, "d": 6.468, "text": "Propose and notify never run, so no payment request exists. The error names the step that stalled."}], "rule": ["next", "Rule", "Give each handover its own time limit, so the error names the stalled step."]}, {"dur": 24.633, "beats": [{"t": 0.5, "d": 3.624, "text": "The plan passes the checker, so the runner saves it as a file."}, {"t": 4.874, "d": 5.508, "text": "The next time, the same question loads the saved plan. The model gets no call."}, {"t": 11.132, "d": 5.056, "text": "The checker still checks the saved plan, because a worker can change after the save."}, {"t": 16.938, "d": 6.395, "text": "Then the run takes the same order as before. Same plan, same result, and a test can use it."}], "rule": ["insight", "Key idea", "A saved plan is data. Replay it with no model call, and check it each time."]}]} };
  window.LESSON_STAGE = keep;
})();

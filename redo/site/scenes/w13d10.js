/* w13d10 · Roll back a bad release: the lesson stage. All five steps are iso, on the floor grid
   (x = 14i, y = 7j, i + j even), and every link is 4 cells along an axis.
   - The path is a diamond about the centre: the router (a signpost) on the left vertex, version 1.0.0 on top,
     version 1.1.0 below, and the kill switch (a gate) on the right vertex.
   - The users come in on the router from -U, and the payment requests leave the gate on U: a pair that is
     symmetric about the centre.
   - The saved inventory (docs) and the checks (a form) sit in the two free corners, the same pair turned the
     other way. A stopwatch above the router shows the traffic change and the recovery time.
   Each step is a run of beats (content/w13d10.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    users: G.person(-224, -56), router: G.signpost(-112, 0), v1: G.container(0, -56), v2: G.container(0, 56),
    gate: G.gate(112, 0), reqs: G.ledger(224, 56), inv: G.docs(-224, 56), tests: G.form(224, -56), clock: G.stopwatch(-112, -84)
  };
  // notes: three on the left and three on the right, at the same distance from the centre
  var ROW = [[-300, -200], [-300, -166], [-300, -132], [300, -200], [300, -166], [300, -132]].map(function (p) { return { x: p[0], y: p[1] }; });
  var STEPS = [
    { t: 'A release that goes wrong', short: 'Stop the harm', sec: 0 },
    { t: 'Stop the harm first', short: 'Go back', sec: 1 },
    { t: 'Go back to the last good version', short: 'Clean up', sec: 2 },
    { t: 'Clean up and repair', short: 'Test and record', sec: 3 },
    { t: 'Test, resume, record', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4];  // beats per step, as in the tour script

  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };

  function iso(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var restored = s > 2 || (s === 2 && at(1));           // all traffic on version 1.0.0
    var paused = (s === 1 && at(2)) || s === 2 || s === 3 || (s === 4 && b === 0);
    var showClock = (s === 1) || (s === 2 && at(1)) || (s === 4 && at(2));
    var HI = [[['users', 'router'], ['v2'], ['reqs'], ['tests']], [['clock'], ['reqs'], ['gate'], ['gate']], [['v1'], ['router'], ['v2'], ['router']],
      [['v2'], ['v2'], ['reqs'], ['inv']], [['tests'], ['gate'], ['clock'], ['clock']]][s][b];
    var hi = {}; HI.forEach(function (k) { hi[k] = true; });
    var dim = { v2: restored };
    var rows = s === 1 && b === 1 ? 4 : s === 0 && b < 2 ? 0 : 1;
    // links that carry traffic in this beat are solid; the rest are dashed; a link the kill switch stops is cut
    var HOT = [[['ur', 'r1', 'r2'], ['r2'], ['r2', 'g2', 'gq'], ['r2', 'g2']], [['ur', 'r1', 'r2'], ['r2', 'g2', 'gq'], ['r1', 'r2'], ['ur', 'r1', 'r2']],
      [['ur', 'r1'], ['ur', 'r1'], ['ur', 'r1'], ['ur', 'r1']], [['ur', 'r1'], ['ur', 'r1'], ['ur', 'r1'], ['ur', 'r1']],
      [['ur', 'r1'], ['ur', 'r1', 'g1', 'gq'], ['ur', 'r1', 'g1', 'gq'], ['ur', 'r1', 'g1', 'gq']]][s][b];
    var hot = {}; HOT.forEach(function (k) { hot[k] = true; });
    var v = function (id) {
      if (restored && (id === 'r2' || id === 'g2')) return 'off';
      if (paused && (id === 'g1' || id === 'g2')) return 'cut';
      return hot[id] ? 'solid' : 'dashed';
    };
    var L = {
      ur: D.Connect(O.users, O.router, { id: 'ur', variant: v('ur') }),
      r1: D.Connect(O.router, O.v1, { id: 'r1', variant: v('r1') }),
      r2: D.Connect(O.router, O.v2, { id: 'r2', variant: v('r2') }),
      g1: D.Connect(O.v1, O.gate, { id: 'g1', variant: v('g1') }),
      g2: D.Connect(O.v2, O.gate, { id: 'g2', variant: v('g2') }),
      gq: D.Connect(O.gate, O.reqs, { id: 'gq', variant: v('gq') })
    };
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var split = restored ? ['100%', '0%'] : ['75%', '25%'];
    var testRows = s === 0 && b === 3 ? [{ label: 'amount', mark: 'bad' }] :
      s === 4 ? [{ label: 'amount', mark: 'ok' }, { label: 'proposal', mark: 'ok' }] : [{ label: 'amount' }, { label: 'proposal' }];
    var ents =
      D.Docs({ x: O.inv.x, y: O.inv.y, highlight: hi.inv }) +
      D.Person({ x: O.users.x, y: O.users.y, role: 'customer', face: 'right', highlight: hi.users }) +
      D.Signpost({ x: O.router.x, y: O.router.y, arms: [{ dir: 'V', label: split[0], on: true }, { dir: 'U', label: split[1], on: !restored }], highlight: hi.router }) +
      D.Container({ x: O.v1.x, y: O.v1.y, mat: 'blue', label: '1.0.0', highlight: hi.v1 }) +
      D.Form({ x: O.tests.x, y: O.tests.y, title: 'Checks', rows: testRows, highlight: hi.tests }) +
      D.Gate({ x: O.gate.x, y: O.gate.y, state: paused ? 'closed' : 'open', highlight: hi.gate, mat: paused ? 'orange' : 'blue' }) +
      D.Container({ x: O.v2.x, y: O.v2.y, mat: 'orange', label: '1.1.0', highlight: hi.v2, dim: dim.v2 }) +
      D.Ledger({ x: O.reqs.x, y: O.reqs.y, rows: rows, highlight: hi.reqs }) +
      (showClock ? D.Stopwatch({ x: O.clock.x, y: O.clock.y, value: s === 4 ? .7 : s === 2 ? 1 : (b === 0 ? .3 : .6), highlight: hi.clock, enter: (s === 1 && now(0)) || (s === 4 && now(2)) }) : '');
    var NAMES = {
      users: 'Users', router: 'Router', inv: s === 3 && b === 3 ? 'Inventory: matches' : 'Saved inventory',
      v1: 'helper-00001', v2: restored ? 'helper-00002: kept, 0%' : 'helper-00002',
      gate: paused ? 'Kill switch: on' : 'Kill switch: off', reqs: 'Payment requests',
      tests: s === 0 ? 'Result check' : 'Repeat tests',
      clock: s === 1 ? 'Traffic change: 30 s' : s === 2 ? 'Done after 30 s' : 'Recovery: 41 s'
    };
    var TONE = { gate: paused ? 'danger' : 'plain', tests: s === 0 && b === 3 ? 'danger' : null, v2: s === 0 && at(1) ? 'danger' : null,
      clock: s === 4 ? 'mint' : 'sand' };
    var over = Object.keys(NAMES).map(function (k) {
      if (k === 'clock' && !showClock) return '';
      var o = O[k], tone = TONE[k] || (hi[k] ? 'mint' : 'plain');
      return P({ x: o.x, y: G.under(o), text: NAMES[k], tone: tone });
    }).join('');
    var pk = '', anims = [];
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); };
    if (s === 0) {
      over += note(b, 0, ROW[0], 'Release 1.1.0 to 25%', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], '$84.20 read as $8,420.00', 'danger');
      if (at(2)) over += note(b, 2, ROW[4], 'Under the $10,000 limit', 'danger');
      if (at(3)) over += note(b, 3, ROW[1], 'Alert at +10 s', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Recovery clock starts', 'sand');
      if (now(0)) { go('ur', 'q', 'msg', { duration: 900 }); go('r1', 'a', 'msg', { delay: 900, duration: 900 }); go('r2', 'b', 'msg', { delay: 1300, duration: 900 }); }
      if (now(1)) go('r2', 'b', 'msg', { duration: 1000 });
      if (now(2)) { go('g2', 'w', 'poison', { duration: 900 }); go('gq', 'x', 'poison', { delay: 900, duration: 900 }); }
    }
    if (s === 1) {
      over += note(b, 0, ROW[0], 'Traffic change: 30 s', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], 'Starter: 3 more wrong requests', 'danger');
      if (at(2)) over += note(b, 2, ROW[1], 'Kill switch first: 1 s', 'mint');
      if (at(3)) over += note(b, 3, ROW[4], 'No version proposes a payment', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Questions still get answers', 'mint');
      if (now(0)) { go('ur', 'q', 'msg', { duration: 900 }); go('r2', 'b', 'msg', { delay: 900, duration: 900 }); }
      if (now(1)) { go('g2', 'w', 'poison', { duration: 800 }); go('gq', 'x', 'poison', { delay: 800, duration: 800 }); }
      if (now(3)) { go('r2', 'b', 'back', { back: true, duration: 900 }); go('ur', 'c', 'back', { back: true, delay: 900, duration: 900 }); }
    }
    if (s === 2) {
      over += note(b, 0, ROW[0], 'A revision never changes', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'helper-00001 gets 100%', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'Bad revision kept, no traffic', 'sand');
      if (at(3)) over += note(b, 3, ROW[1], 'Traffic now pinned', 'violet');
      if (at(3)) over += note(b, 3, ROW[5], 'Next release: --to-latest', 'violet');
      if (now(1)) { go('ur', 'q', 'msg', { duration: 900 }); go('r1', 'a', 'msg', { delay: 900, duration: 900 }); }
    }
    if (s === 3) {
      over += note(b, 0, ROW[0], b === 0 ? 'Tag canary: points at 1.1.0' : 'Tag canary: removed', b === 0 ? 'danger' : 'mint');
      over += note(b, 0, ROW[3], b === 0 ? 'Job reminder-sweep: 1.1.0' : 'Job reminder-sweep: deleted', b === 0 ? 'danger' : 'mint');
      if (at(1)) over += note(b, 1, ROW[1], 'No way in to the bad revision', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'REQ-9 cancelled', 'mint');
      if (at(3)) over += note(b, 3, ROW[2], 'Saved before the release', 'violet');
      if (at(3)) over += note(b, 3, ROW[5], 'Only the kept revision differs', 'mint');
    }
    if (s === 4) {
      over += note(b, 0, ROW[0], 'Test calls write nothing', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'Tests pass: payments resume', 'mint');
      if (at(2)) over += note(b, 2, ROW[1], 'From the alert to the resume', 'sand');
      if (at(3)) over += note(b, 3, ROW[4], 'Drill log: recovery 41 s', 'mint');
      if (now(1)) { go('r1', 'a', 'msg', { duration: 900 }); go('g1', 'g', 'back', { delay: 900, duration: 900 }); go('gq', 'w', 'write', { delay: 1800, duration: 900 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric floor. Users reach a router, which splits the traffic between version 1.0.0 and version 1.1.0. Both versions reach a kill switch gate in front of the payment requests. A saved inventory and a check form sit in the corners.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return iso(s, b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var restored = s > 2 || (s === 2 && b >= 1);
    var paused = (s === 1 && b >= 2) || s === 2 || s === 3 || (s === 4 && b === 0);
    var third = [
      ['Wrong payment requests?', ['None yet', 'None yet', '1: REQ-9', '1, and an alert'][b], ['good', 'warn', 'bad', 'bad'][b]],
      ['Wrong requests after the alert?', ['Traffic still split', 'Starter: 3 more', 'Kill switch: none', 'None'][b], ['warn', 'bad', 'good', 'good'][b]],
      ['Where is the bad revision?', ['25% of the traffic', '0%, after 30 s', 'Kept, with no traffic', 'Kept, with no traffic'][b], b === 0 ? 'warn' : 'good'],
      ['What did the release leave?', ['A tag and a job', 'Nothing: removed', 'REQ-9 cancelled', 'Inventory matches'][b], b === 0 ? 'bad' : 'good'],
      ['Recovery time?', ['Clock still running', 'Clock still running', '41 s', '41 s, in the log'][b], b < 2 ? 'warn' : 'good']
    ][s];
    return [
      ['Which version serves users?', restored ? '1.0.0 gets all of it' : '1.0.0 75%, 1.1.0 25%', restored ? 'good' : s === 0 ? 'warn' : 'bad'],
      ['Can the helper propose payments?', paused ? 'No: kill switch on' : s === 4 ? 'Yes, after the tests' : 'Yes', paused ? 'warn' : s === 4 ? 'good' : (s === 0 && b >= 2) || s === 1 ? 'bad' : 'warn'],
      third];
  }
  window.LESSON_STAGE = {
    id: 'w13d10', title: 'Roll back a bad release', level: 'Intermediate',
    legend: [['request', '#efb041', 1], ['answer', '#9fd28f'], ['wrong result', '#e5534b', 1], ['payment request', '#5d5466', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

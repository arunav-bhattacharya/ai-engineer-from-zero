/* w09d10: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d10 · Evaluating and debugging multi-agent systems: the stage is the map of the page. Six steps, with the names and the order
   of the six parts (content/w09d10.tour.json). The coordinator is the hub: Olivia -(-V)-> coordinator; the place `in` (help agent, test case,
   code checks, traces, routing gate) -(-U)-> coordinator -(-U)-> billing agent -(-U)-> payments table; `low` (judge, idempotency key, nightly gate) hangs off billing. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -210, 492, 384], hub: [34, 0], who: [146, -56], in: [146, 56], near: [-64, -49], far: [-176, -105], low: [-176, 7],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -210, 360, 424], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -83], far: [-112, -139], low: [112, -139],
      ask: [-104, 6, 112, 'bl'], bot: [-6, 172, 120, 'tl'] }
  };
  var STEPS = ['The right words, the wrong bill', 'Twelve test cases', 'Code reads the path', 'The first bad event', 'The usual failures', 'A gate on every change']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var LINKS = [['wh', 'who', 'hub'], ['hi', 'hub', 'in'], ['hn', 'hub', 'near'], ['nf', 'near', 'far'], ['nl', 'near', 'low']], ORDER = ['far', 'low', 'near', 'hub', 'who', 'in'];
  var ABOVE = { bot: 44, table: 34, model: 36, gate: 48, key: 34 };   // from the middle of an object to the note above it
  var GEO = Object.assign({}, G, { bot: G.person, olivia: G.person, table: function (x, y) { return { x: x, y: y, a: 34, t: 30 }; } });
  var DRAW = {
    app: D.App, model: D.Model, form: D.Form, ledger: D.Ledger, gate: D.Gate, vdb: D.VectorDB, card: D.Card, key: D.Key,
    bot: function (o, ph) { return D.Person(Object.assign(o, { role: 'bot', face: 'right' })); },
    olivia: function (o, ph) { return D.Person(Object.assign(o, { role: 'customer', cut: 'bob', hair: '#7C3F2A', shirt: '#3F6B7A', skin: 'light', wears: 'cardigan', face: ph ? 'right' : 'left' })); },
    table: function (o) { return D.Cylinder(Object.assign(o, { rx: 34, h: 30, icon: 'database' })); }
  };
  var r = function (label, mark) { return { label: label, mark: mark }; }, form = function (name, rows) { return { kind: 'form', name: name, rows: rows }; };
  var TEAM = { hub: { kind: 'app', name: 'Coordinator' }, who: { kind: 'olivia', name: 'Olivia' }, near: { kind: 'bot', name: 'Billing agent' }, far: { kind: 'table', name: 'Payments table' } };
  var team = function (more) { return Object.assign({}, TEAM, more); };
  var ASK = 'Did PAY-0043 go through? If not, pay that bill again.';
  var BEATS = [
    [{ obj: team({ in: { kind: 'bot', name: 'Help agent' } }), hi: ['who'], hot: ['wh'], say: { ask: [ASK, 'ask'] }, go: [['wh', 'req']] },
      { hi: ['far'], hot: ['hn', 'nf', 'wh'], say: { bot: ['Done. I paid that bill again.', 'bad'] }, notes: { far: ['paid: the wrong bill', 'danger'] }, go: [['hn', 'msg'], ['nf', 'poison', 1000], ['wh', 'back', 2000, 1]] },
      { hi: ['far'], notes: { hub: ['right ticket?', 'violet'], near: ['right tools?', 'violet'] } }],
    [{ obj: team({ in: form('Test case', [r('route'), r('ID'), r('bill')]) }), hi: ['in'], hot: ['wh', 'hi'], say: { ask: [ASK, 'ask'] }, notes: { in: ['1 of 12', 'sand'] }, go: [['wh', 'req'], ['hi', 'req', 1000]] },
      { obj: { in: form('Test case', [r('route', 'ok'), r('ID', 'ok'), r('bill')]) }, hi: ['near'], hot: ['hn'], notes: { near: ['the right worker', 'violet'], hub: ['ticket: PAY-0043', 'violet'] }, go: [['hn', 'msg']] },
      { obj: { in: form('Test case', [r('route', 'ok'), r('ID', 'ok'), r('bill', 'ok')]) }, hi: ['far'], hot: ['nf'], notes: { far: ['must be: BILL-1002', 'mint'] }, go: [['nf', 'msg']] }],
    [{ obj: team({ in: form('Code checks', [r('route'), r('tools'), r('bill')]) }), hi: ['in'], hot: ['hi', 'hn'], notes: { in: ['7 checks', 'violet'] }, go: [['hn', 'mine', 0, 1], ['hi', 'mine', 1000]] },
      { obj: { in: form('Code checks', [r('route'), r('tools'), r('bill', 'bad')]) }, hi: ['far'], hot: ['nf', 'hn', 'hi'], notes: { far: ['found: BILL-1001', 'danger'] }, go: [['nf', 'poison', 0, 1], ['hn', 'poison', 1000, 1], ['hi', 'poison', 2000]] },
      { obj: { low: { kind: 'model', name: 'Judge', mat: 'purple' } }, hi: ['low'], hot: ['nl'], notes: { low: ['only the words', 'sand'] }, go: [['nl', 'msg']] }],
    [{ obj: team({ in: form('Code checks', [r('ticket', 'bad'), r('tools', 'bad'), r('bill', 'bad')]) }), hi: ['in'], hot: ['hi'], notes: { in: ['3 of 7 fail', 'danger'] }, go: [['hi', 'poison']] },
      { hi: ['hub'], hot: ['hn'], notes: { hub: ['1. the ID is gone', 'danger'] }, go: [['hn', 'poison']] },
      { hi: ['near'], hot: ['nf'], notes: { near: ['2. lists all bills', 'sand'], far: ['3. the next one due', 'sand'] }, go: [['nf', 'poison']] },
      { hi: ['hub'], hot: ['hi'], notes: { hub: ['fix this agent', 'violet'] }, go: [['hi', 'req', 0, 1]] }],
    [{ obj: team({ in: { kind: 'ledger', name: 'Traces', rows: 12 } }), hi: ['in'], notes: { in: ['14 ways to fail', 'violet'] } },
      { hi: ['hub'], hot: ['hn'], notes: { hub: ['the same ticket twice', 'danger'] }, go: [['hn', 'msg'], ['hn', 'poison', 700]] },
      { hi: ['near'], hot: ['nf'], notes: { near: ['answers too late', 'danger'], far: ['paid twice', 'danger'] }, go: [['nf', 'msg'], ['nf', 'poison', 700]] },
      { obj: { low: { kind: 'key', name: 'Idempotency key' } }, hi: ['low'], hot: ['nl', 'nf'], notes: { far: ['paid once', 'mint'] }, go: [['nl', 'back', 0, 1], ['nf', 'back', 1000]] }],
    [{ obj: team({ in: form('Test cases', [r('route', 'ok'), r('ID', 'ok'), r('bill', 'ok')]) }), hi: ['hub'], hot: ['hn'], notes: { hub: ['copies each ID', 'mint'], in: ['the case stays in', 'sand'] }, go: [['hn', 'back']] },
      { obj: { in: { kind: 'gate', name: 'Routing gate', state: 'open' } }, hi: ['in'], hot: ['hi'], notes: { in: ['each pull request', 'violet'] }, go: [['hi', 'req', 0, 1]] },
      { obj: { low: { kind: 'gate', name: 'Full suite', state: 'open' } }, hi: ['low'], hot: ['nl', 'nf', 'hn'], notes: { low: ['every night, 3 tries', 'violet'], far: ['the right bill', 'mint'] }, go: [['hn', 'req'], ['nf', 'back', 1000]] },
      { obj: { in: { kind: 'gate', name: 'Routing gate', state: 'closed' }, low: { kind: 'gate', name: 'Full suite', state: 'closed' } }, hi: ['in', 'low'], notes: { in: ['blocks under 80%', 'danger'] } }]
  ];
  var SEEN = ['Olivia asks the coordinator of a team of agents. The answer says done, but the payments table shows a payment for the wrong bill.',
    'A test case for the question of Olivia names the worker, the ID in the ticket and the bill that must get the money.',
    'A form of code checks reads the trace and the payments table and finds the wrong bill. A judge, a second model, reads only the words.',
    'The trace in order: the ticket of the coordinator lost the ID, billing listed all bills, and the next bill due got the money. The coordinator gets the fix.',
    'The same ticket goes out twice, and a late answer makes a retry pay twice. An idempotency key stops the second payment.',
    'A routing gate checks each pull request, and the full suite runs every night. Both can block a change.'];

  // One beat: hi (blue highlight), hot (solid links), notes {place: [text, tone] or two of them}, ask and bot (bubbles), go (dots on links).
  // Notes and bubbles stay until the step ends or until a later beat gives the same place a new one.
  function state(s, b, key) { var r = {}; for (var i = 0; i <= b; i++) { var m = BEATS[s][i][key] || {}; Object.keys(m).forEach(function (k) { r[k] = { v: m[k], from: i }; }); } return r; }

  function scene(s, b, phone) {
    var NBS = BEATS[s].length; if (b == null || b >= NBS) b = NBS - 1;
    var F = FORM[phone ? 'phone' : 'wide'], T = BEATS[s][b], obj = state(s, b, 'obj'), notes = state(s, b, 'notes'), says = state(s, b, 'say'), O = {}, N = {}, pk = '', anims = [];
    var hi = function (k) { return (T.hi || []).indexOf(k) >= 0; };
    Object.keys(obj).forEach(function (k) { if (obj[k].v) { var v = obj[k].v, p = F[k]; N[k] = v; O[k] = GEO[v.kind](p[0], p[1]); } });
    var links = LINKS.map(function (l) { return O[l[1]] && O[l[2]] ? D.Connect(O[l[1]], O[l[2]], { id: l[0], heads: 'both', variant: (T.hot || []).indexOf(l[0]) >= 0 ? 'solid' : 'dashed', prefer: phone ? 'V' : 'U' }).svg : ''; }).join('');
    var draw = function (k) { var v = N[k], first = obj[k].from; return DRAW[v.kind](Object.assign({}, v, { x: O[k].x, y: O[k].y, highlight: hi(k), enter: first > 0 && first === b && !(state(s, b - 1, 'obj')[k] || {}).v }), phone); };
    var ents = ORDER.filter(function (k) { return O[k]; }).map(draw).join('');
    var over = Object.keys(O).map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: N[k].name, tone: hi(k) ? 'mint' : 'plain' }); }).join('');
    var wide = function (t) { return D.measure(t) * 11.5 * .9 / 10.5 + 16; };
    Object.keys(notes).forEach(function (k) {
      if (!notes[k].v || !O[k]) return;
      (typeof notes[k].v[0] === 'string' ? [notes[k].v] : notes[k].v).forEach(function (t, i) {
        var o = O[k], w = wide(t[0]), x = o.x, y = G.under(o) + 23 * (1 + i), kind = N[k].kind;
        if (k === 'far' || phone && (k === 'near' || k === 'low')) y = o.y - (ABOVE[kind] || 40) - 23 * i;   // the note of an upper object stands above it
        over += '<g class="' + (notes[k].from === b ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: t[0], tone: t[1] }) + '</g>';
      });
    });
    Object.keys(says).forEach(function (k) { var v = says[k].v, w = F[k]; if (v) over += S({ x: w[0], y: w[1], text: v[0], tone: v[1], tail: w[3], max: w[2], hold: phone, enter: says[k].from === b }); });
    (T.go || []).forEach(function (g, i) { pk += K({ id: 'p' + i, kind: g[1] }); anims.push([g[0], 'p' + i, { duration: 1000, delay: g[2] || 0, back: !!g[3] }]); });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims, label: 'The map of the lesson. ' + STEPS[s].t + '. ' + SEEN[s] };
  }

  window.LESSON_STAGE = { id: 'w09d10', title: 'Evaluating and debugging multi-agent systems', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['ticket or call', '#efb041', 1], ['trace', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: BEATS.map(function (b) { return b.length; }), scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d10"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 17.905, "beats": [{"t": 0.5, "d": 5.344, "text": "Olivia asks a team of agents to check a failed payment, and to pay that bill again."}, {"t": 6.594, "d": 4.973, "text": "The coordinator says done, but the payments table shows money for the wrong bill."}, {"t": 12.317, "d": 4.288, "text": "So score the end state first, and then each place where the team can fail."}], "rule": ["insight", "Key idea", "Check the end state first. The other measures tell you which agent to fix."]}, {"dur": 15.228, "beats": [{"t": 0.5, "d": 4.247, "text": "The question of Olivia becomes one of 12 test cases."}, {"t": 5.497, "d": 4.697, "text": "The case names the right worker, and the payment ID that the ticket must carry."}, {"t": 10.944, "d": 2.983, "text": "It also names the bill that must get the money at the end."}], "rule": ["tip", "Tip", "Start with about 20 real questions, and add a case for each real failure."]}, {"dur": 15.907, "beats": [{"t": 0.5, "d": 4.129, "text": "Each agent writes its steps to a trace, and seven code checks read the run."}, {"t": 5.379, "d": 4.297, "text": "One check reads the payments table, so the wrong bill cannot hide."}, {"t": 10.425, "d": 4.181, "text": "A judge reads only the words, and compares them with the notes of the workers."}], "rule": ["warn", "Rule", "Check paths and end states in code, and let a judge score only the wording."]}, {"dur": 19.177, "beats": [{"t": 0.5, "d": 3.97, "text": "Three checks fail on the run of Olivia, so read its trace from the start."}, {"t": 5.22, "d": 3.745, "text": "The coordinator wrote a ticket for billing, and the payment ID is gone."}, {"t": 9.715, "d": 3.989, "text": "Billing got no ID, so it listed every bill, and paid the next one due."}, {"t": 14.454, "d": 3.423, "text": "The ticket check failed first, so the coordinator gets the fix."}], "rule": ["warn", "Rule", "Fix the agent behind the first check that fails. Later failures often only follow it."]}, {"dur": 21.655, "beats": [{"t": 0.5, "d": 5.016, "text": "A study read over 1,600 traces of agent teams, and it found 14 ways to fail."}, {"t": 6.266, "d": 4.026, "text": "The most common one is a repeated step, for example the same ticket twice."}, {"t": 11.042, "d": 4.66, "text": "A slow worker is another trap: a retry can pay the same bill twice."}, {"t": 16.452, "d": 3.903, "text": "With an idempotency key on each try, the second payment does nothing."}], "rule": ["insight", "Key idea", "Pair each prompt fix with a code check."]}, {"dur": 23.933, "beats": [{"t": 0.5, "d": 5.282, "text": "Now code copies each ID into the ticket, and the failed case stays in the set."}, {"t": 6.532, "d": 4.599, "text": "On each pull request, a cheap gate checks the first decision of the coordinator."}, {"t": 11.881, "d": 4.736, "text": "Every night, the full suite runs each case three times, down to the payments table."}, {"t": 17.367, "d": 5.266, "text": "Under 80%, or after one failed safety case, a gate blocks the change."}], "rule": ["tip", "Tip", "Keep both layers. The routing gate sees only the first decision."]}]} };
  window.LESSON_STAGE = keep;
})();

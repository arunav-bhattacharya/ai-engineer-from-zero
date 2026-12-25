/* w09d7: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d7 · Review: the stage is the map of the page. Six steps, with the names and the order of the six parts (content/w09d7.tour.json).
   The agent is the hub: Victor -(-V)-> agent; the place `in` (tools, help agent, test case, tokens) -(-U)-> agent -(-U)-> `near` (the gate or
   the workers) -(-U)-> `far` (payments table, checker, framework); `low` (log, gate) hangs off `near`. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  // ask, bot: bubbles, [x, y, wrap width, tail]
  var FORM = {
    wide: { viewBox: [-266, -210, 492, 384], hub: [34, 0], who: [146, -56], in: [146, 56], near: [-64, -49], far: [-176, -105], low: [-176, 7],
      ask: [92, -178, 190, 'bl'], bot: [78, -122, 190, 'none'] },
    phone: { viewBox: [-180, -210, 360, 424], hub: [0, 29], who: [-126, 92], in: [126, 92], near: [0, -83], far: [-112, -139], low: [112, -139],
      ask: [-104, 6, 112, 'bl'], bot: [-2, 172, 104, 'tl'] }
  };
  var STEPS = ['One path for one agent', 'The same rules for a team', 'The old tests still work', 'Numbers with a source', 'Both sides of a debate', 'Mix the questions']
    .map(function (t, i, a) { return { t: t, short: a[i + 1] || '', sec: i }; });
  var LINKS = [['wh', 'who', 'hub'], ['hi', 'hub', 'in'], ['hn', 'hub', 'near'], ['nf', 'near', 'far'], ['nl', 'near', 'low']], ORDER = ['far', 'low', 'near', 'hub', 'who', 'in'];
  var ABOVE = { bot: 44, table: 34, gate: 36, ledger: 32, container: 40 };   // from the middle of an object to the note above it
  var GEO = Object.assign({}, G, { bot: G.person, victor: G.person, table: function (x, y) { return { x: x, y: y, a: 34, t: 30 }; } });
  var DRAW = {
    app: D.App, form: D.Form, ledger: D.Ledger, tool: D.Tool, gate: D.Gate, coins: D.Coins, container: D.Container,
    bot: function (o, ph) { return D.Person(Object.assign(o, { role: 'bot', face: 'right' })); },
    table: function (o) { return D.Cylinder(Object.assign(o, { rx: 34, h: 30, icon: 'database' })); },
    victor: function (o, ph) { return D.Person(Object.assign(o, { role: 'customer', cut: 'curly', hair: '#2B2523', shirt: '#7C5468', legs: '#465069', skin: '#B98A68', wears: 'jumper', face: ph ? 'right' : 'left' })); }
  };
  var r = function (label, mark) { return { label: label, mark: mark }; }, form = function (name, rows) { return { kind: 'form', name: name, rows: rows }; };
  var VICTOR = { kind: 'victor', name: 'Victor' }, TABLE = { kind: 'table', name: 'Payments table' }, TOOLS = { kind: 'tool', name: 'MCP tools' };
  var gate = function (open) { return { kind: 'gate', name: 'Your gate', state: open ? 'open' : 'closed' }; };
  var ONE = { hub: { kind: 'app', name: 'Bill-pay agent' }, who: VICTOR, near: gate(false), far: TABLE, in: TOOLS }, one = function (more) { return Object.assign({}, ONE, more); };
  var BEATS = [
    [{ obj: one(), hi: ['who'], hot: ['wh'], say: { ask: ['How do you make this agent ready for production?', 'ask'] }, go: [['wh', 'req']] },
      { hi: ['in'], hot: ['hi'], notes: { in: ['three tools', 'violet'] }, go: [['hi', 'msg'], ['hi', 'back', 1000, 1]] },
      { hi: ['near'], hot: ['hn'], notes: { near: ['waits for a yes', 'violet'] }, go: [['hn', 'msg']] },
      { obj: { low: { kind: 'ledger', name: 'Log', rows: 5 } }, hi: ['low'], hot: ['nl'], notes: { hub: ['Temporal saves it', 'mint'], low: ['links all steps', 'mint'] }, go: [['nl', 'mine']] }],
    [{ obj: { hub: { kind: 'app', name: 'Coordinator' }, who: VICTOR, near: { kind: 'bot', name: 'Billing agent' }, far: TABLE, in: { kind: 'bot', name: 'Help agent' } }, hi: ['hub'], hot: ['hn', 'hi'], notes: { hub: ['one job, one worker', 'violet'] }, go: [['hn', 'msg'], ['hi', 'msg', 600]] },
      { obj: { low: gate(false) }, hi: ['low'], hot: ['nl'], notes: { near: ['only this one pays', 'sand'], low: ['waits for a yes', 'violet'] }, go: [['nl', 'msg']] },
      { hi: ['in'], hot: ['hi'], notes: { in: ['over A2A', 'violet'] }, go: [['hi', 'req'], ['hi', 'back', 1000, 1]] },
      { hi: ['hub'], hot: ['hn'], notes: { hub: ['fails first: fix it', 'danger'] }, go: [['hn', 'poison']] }],
    [{ obj: one({ in: form('Test case', [r('try 1'), r('try 2'), r('try 3')]), near: gate(true) }), hi: ['far'], hot: ['hn', 'nf'], notes: { far: ['one payment?', 'violet'] }, go: [['hn', 'msg'], ['nf', 'back', 1000]] },
      { hi: ['far'], hot: ['hn', 'nf'], notes: { hub: ['same key, sent twice', 'sand'], far: ['one payment', 'mint'] }, go: [['hn', 'msg'], ['hn', 'msg', 600], ['nf', 'back', 1000]] },
      { obj: { in: form('Test case', [r('try 1', 'ok'), r('try 2', 'ok'), r('try 3', 'bad')]) }, hi: ['in'], hot: ['hi'], notes: { in: ['2 of 3: a fail', 'danger'] }, go: [['hi', 'req', 0, 1]] }],
    [{ obj: { hub: { kind: 'app', name: 'Coordinator' }, who: VICTOR, near: { kind: 'bot', name: 'Workers' }, far: { kind: 'gate', name: 'Checker', state: 'closed' }, in: { kind: 'coins', name: 'Tokens' } }, hi: ['in'], hot: ['hi'], notes: { in: ['15 times a chat', 'danger'] }, go: [['hi', 'msg']] },
      { hi: ['near'], hot: ['hn'], notes: { near: [['parallel: +81%', 'mint'], ['in steps: to -70%', 'danger']] }, go: [['hn', 'msg'], ['hn', 'back', 1000, 1]] },
      { hi: ['far'], hot: ['nf'], notes: { far: ['errors: 17.2 to 4.4', 'mint'] }, go: [['nf', 'poison'], ['nf', 'back', 1000, 1]] },
      { hi: ['who'], hot: ['wh'], say: { ask: ['Which study says that?', 'ask'] }, go: [['wh', 'req']] }],
    [{ obj: { hub: { kind: 'app', name: 'Bill-pay agent' }, who: VICTOR, near: { kind: 'bot', name: 'More agents' }, far: { kind: 'container', name: 'Framework' }, in: TOOLS }, hi: ['in'], hot: ['hi'], notes: { in: ['when shared', 'violet'] }, go: [['hi', 'msg'], ['hi', 'back', 1000, 1]] },
      { hi: ['near'], hot: ['hn'], notes: { near: ['for research', 'violet'] }, go: [['hn', 'msg'], ['hn', 'back', 1000, 1]] },
      { hi: ['far'], hot: ['nf'], notes: { far: ['for one feature', 'violet'], hub: ['approval stays here', 'mint'] }, go: [['nf', 'msg']] }],
    [{ obj: one(), hi: ['who'], hot: ['wh'], say: { ask: ['The yes was for $84.20. The agent asks for $842.', 'ask'] }, go: [['wh', 'req']] },
      { hi: ['near'], hot: ['hn'], notes: { near: ['not the same: stop', 'danger'] }, go: [['hn', 'poison']] },
      { hi: ['hub'], hot: ['wh'], say: { ask: ['The worker crashes. What happens to the run?', 'ask'] }, notes: { near: null, hub: ['the run goes on', 'mint'] }, go: [['wh', 'req']] },
      { hi: ['who'], hot: ['wh'], say: { ask: ['A tool shows a stack trace. What do you raise in its place?', 'ask'] }, notes: { hub: null, in: ['a ToolError', 'mint'] }, go: [['wh', 'req'], ['wh', 'back', 1000, 1]] }]
  ];
  var SEEN = ['Victor asks how to make the bill-pay agent ready for production. The agent has MCP tools, a gate in your code before the payments table, and a log.',
    'A coordinator sends jobs to a billing agent and a help agent. Only the billing agent can pay, after the gate gets a yes.',
    'After each test run, the payments table shows one payment, also when a retry sends it twice. A test case with one bad try of three fails.',
    'A team of agents with its numbers: the tokens, the gain and the loss of the workers, and the errors with a checker.',
    'Three choices around the bill-pay agent: MCP tools, more agents, and a framework. The approval stays in the agent code.',
    'Victor mixes the questions. The gate stops a changed amount, and the run goes on after a crash.'];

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

  window.LESSON_STAGE = { id: 'w09d7', title: 'Review', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['good result', '#9fd28f'], ['call', '#efb041', 1], ['card or task', '#b79ce6'], ['wrong', '#e5534b', 1]],
    viewBox: FORM.wide.viewBox, phone: FORM.phone.viewBox, labels: .9, steps: STEPS, beats: BEATS.map(function (b) { return b.length; }), scene: scene };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d7"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 22.27, "beats": [{"t": 0.5, "d": 4.487, "text": "Victor interviews you, and asks how to make the bill-pay agent ready for production."}, {"t": 5.737, "d": 5.139, "text": "First, an MCP server offers the tools, and one agent runs the full flow."}, {"t": 11.626, "d": 3.613, "text": "Then a gate in your code holds each payment until a person says yes."}, {"t": 15.988, "d": 4.981, "text": "Temporal saves each step, so a crash loses nothing, and a log links all the steps."}], "rule": ["insight", "Key idea", "Each control sits outside the model, in code that you own."]}, {"dur": 21.688, "beats": [{"t": 0.5, "d": 4.714, "text": "Now the agent becomes a team, and a coordinator sends each job to one worker."}, {"t": 5.964, "d": 3.963, "text": "Only the billing agent can pay, and the gate still waits for a yes."}, {"t": 10.677, "d": 4.963, "text": "The help agent can belong to another team, and then you call it over A2A."}, {"t": 16.389, "d": 3.999, "text": "If a run fails, the first check that fails names the agent to fix."}], "rule": ["next", "Rule", "Approval and the money move stay in your code, for a team too."]}, {"dur": 15.841, "beats": [{"t": 0.5, "d": 4.098, "text": "To prove that it works, read the payments table after each test run."}, {"t": 5.348, "d": 4.179, "text": "A retry sends the payment again, but the same key finds the first one."}, {"t": 10.277, "d": 4.264, "text": "Run each case three times, and count it only when all three tries pass."}], "rule": ["tip", "Tip", "Count a case as passed only when every try passes."]}, {"dur": 23.107, "beats": [{"t": 0.5, "d": 4.07, "text": "Victor wants numbers: a team uses about 15 times the tokens of a chat."}, {"t": 5.32, "d": 4.923, "text": "Parallel work gained 81%, but work in steps did up to 70% worse."}, {"t": 10.993, "d": 6.205, "text": "With no checker, errors grew up to 17.2 times, and with one, 4.4 times."}, {"t": 17.947, "d": 3.86, "text": "For each number, Victor can ask for the source, so keep it ready."}], "rule": ["warn", "Watch out", "Each number comes from one study or one doc page. Check the source before you quote it."]}, {"dur": 16.274, "beats": [{"t": 0.5, "d": 5.173, "text": "Local tools can skip MCP and save tokens, but shared tools with a login suit it."}, {"t": 6.423, "d": 3.72, "text": "Research gains from many agents, but a payment flow needs only one."}, {"t": 10.893, "d": 4.081, "text": "A framework helps with some features, but the approval stays in your own code."}], "rule": ["next", "Rule", "Answer each debate with one number and one failure story."]}, {"dur": 21.147, "beats": [{"t": 0.5, "d": 5.388, "text": "Now Victor mixes the questions: the yes was for one amount, and the agent asks for more."}, {"t": 6.638, "d": 3.663, "text": "You think of the gate: it compares the exact request, so the payment stops."}, {"t": 11.05, "d": 4.434, "text": "Next, the worker crashes while a payment waits, and Temporal continues the run."}, {"t": 16.234, "d": 3.613, "text": "Practice like this, out loud and with no notes, one question after the other."}], "rule": ["tip", "Tip", "First name the lesson behind the question. Then half the answer is there."]}]} };
  window.LESSON_STAGE = keep;
})();

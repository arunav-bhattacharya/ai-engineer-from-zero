/* w12d4: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w12d4 · Add RAG: the lesson stage. All six steps are iso, on the floor grid (x = 14i, y = 7j, i + j even),
   with links only along U and V:
   - Step 1: cite or refuse. The customer (U) asks the search funnel; staff docs have a cut link (V) to it; the funnel
     (V) passes to gate 1; gate 1 (U) passes to the model, which answers with a chunk id.
   - Step 2: one feature per request. Citations (U) and a schema (V) meet in one request; the request (U) goes to
     Claude and gets a 400.
   - Step 3: ids checked in code. The model (U) writes an answer with ids; the answer (V) goes to the id check in code;
     a judge (U, dashed) checks support later.
   - Step 4: was it retrieved? The retrieved docs (U) and the reply that cites #9 (V) meet at gate 2; gate 2 has a cut
     link (V) to the customer; a schema form (U, dashed) checks only shape.
   - Step 5: measure recall@k. The test set (U) goes to the search; the search (V) feeds the recall gauge.
   - Step 6: one seam, one line. The router (V) sends policy to the stub, then to the RAG bot; the path (U) writes the
     trace.
   Each step is a run of beats (content/w12d4.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'Cite or refuse', short: 'The gates', sec: 0 },
    { t: 'One feature per request', short: 'One feature', sec: 1 },
    { t: 'Ids checked in code', short: 'Design B', sec: 1 },
    { t: 'Was it retrieved?', short: 'Gate 2', sec: 2 },
    { t: 'Measure recall@k', short: 'Recall', sec: 3 },
    { t: 'One seam, one line', short: 'The seam', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes stand in two columns at the same distance left and right of the stage centre line x = 0; an odd note out sits on the centre line (MID)
  var LROW = [-200, -170].map(function (y) { return { x: -280, y: y }; }), RROW = [-200, -170].map(function (y) { return { x: 280, y: y }; }), MID = { x: 0, y: -200 };
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  var blkAt = function (x, y) { return { x: x, y: y, a: 30, t: 24 }; };
  var stub = function (o, h, dim) { return D.Block({ x: o.x, y: o.y, a: 30, t: 24, mat: 'slab', icon: 'file', highlight: h, dim: dim }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Step 1: cite or refuse ----
  var A = { user: G.person(-210, -63), staff: G.docs(-210, 77), find: G.funnel(-70, 7), g1: G.gate(70, -63), llm: G.model(210, 7) };
  function cite(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { uf: D.Connect(A.user, A.find, { id: 'uf' }) };
    if (at(1)) L.sf = D.Connect(A.staff, A.find, { id: 'sf', variant: 'cut' });
    if (at(2)) L.fg = D.Connect(A.find, A.g1, { id: 'fg' });
    if (at(3)) L.gm = D.Connect(A.g1, A.llm, { id: 'gm' });
    var ents = D.Person({ x: A.user.x, y: A.user.y, role: 'customer', face: 'right', highlight: now(0) }) +
      D.Funnel({ x: A.find.x, y: A.find.y, in: 7, out: at(2) ? 4 : 0, highlight: now(1) }) +
      (at(1) ? D.Docs({ x: A.staff.x, y: A.staff.y, count: 2, dim: true, enter: now(1) }) : '') +
      (at(2) ? D.Gate({ x: A.g1.x, y: A.g1.y, state: 'open', highlight: now(2), enter: now(2) }) : '') +
      (at(3) ? D.Model({ x: A.llm.x, y: A.llm.y, highlight: true, enter: true }) : '');
    var over = name(A.user, 'Customer') + name(A.find, 'Search: this user only', now(1) ? 'mint' : 'plain');
    if (at(1)) over += name(A.staff, 'Staff docs', 'danger');
    if (at(2)) over += name(A.g1, 'Gate 1: close enough?', now(2) ? 'mint' : 'plain');
    if (at(3)) over += name(A.llm, 'Model: cites ids', 'mint');
    over += S({ x: -208, y: -158, text: 'How much is the late fee?', from: 'person', tail: 'bl', max: 200 });
    if (at(3)) over += S({ x: 78, y: -171, text: 'The late fee is $30. [late-fees.md#1]', from: 'bot', tail: 'bl', max: 230 });
    if (at(1)) over += note(b, 1, LROW[0], 'Staff docs: never in the prompt', 'danger');
    if (at(2)) over += note(b, 2, RROW[0], 'Nothing close: refuse at once', 'sand');
    var k = kit();
    if (now(0)) k.go('uf', 'q', 'req', { duration: 1200 });
    if (now(2)) k.go('fg', 'c', 'mine', { duration: 1100 });
    if (now(3)) k.go('gm', 'm', 'mine', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A customer asks about the late fee. The search keeps only the docs this user can read, and cuts the staff docs. Gate 1 lets four close chunks through, and the model answers with a chunk id.' }, k.out());
  }

  // ---- Step 2: one feature per request ----
  var B = { cites: G.docs(-140, -70), schema: G.form(-140, 70), req: G.app(0, 0), llm: G.model(140, 70) };
  function onefeat(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { cr: D.Connect(B.cites, B.req, { id: 'cr' }) };
    if (at(1)) L.sr = D.Connect(B.schema, B.req, { id: 'sr' });
    if (at(2)) L.rm = D.Connect(B.req, B.llm, { id: 'rm', variant: at(2) ? 'cut' : 'solid' });
    var ents = D.Docs({ x: B.cites.x, y: B.cites.y, count: 3, highlight: now(0) }) + D.App({ x: B.req.x, y: B.req.y, highlight: now(2) }) +
      (at(1) ? D.Form({ x: B.schema.x, y: B.schema.y, title: 'schema', rows: [{ label: 'answer' }, { label: 'sources' }], highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Model({ x: B.llm.x, y: B.llm.y, enter: now(2) }) : '');
    var over = name(B.cites, 'Citations: on', now(0) ? 'mint' : 'plain') + name(B.req, 'One request');
    if (at(1)) over += name(B.schema, 'Structured output: on', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(B.llm, 'Claude: 400 error', 'danger');
    if (at(2)) over += note(b, 2, LROW[0], 'Incompatible in one request', 'danger');
    if (at(3)) over += note(b, 3, RROW[0], 'Pick one design: ADR 0003', 'violet');
    var k = kit();
    if (now(0)) k.go('cr', 'a', 'msg', { duration: 1100 });
    if (now(1)) k.go('sr', 'b', 'msg', { duration: 1100 });
    if (now(2)) k.go('rm', 'r', 'poison', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. Citations and a structured output schema go into one request to Claude. The link to Claude is cut: the request returns a 400 error, so the capstone picks one design.' }, k.out());
  }

  // ---- Step 3: ids checked in code ----
  var C = { llm: G.model(-210, -35), ans: G.receipt(-70, 35), chk: G.app(70, -35), judge: G.scales(210, 35) };
  function design(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { la: D.Connect(C.llm, C.ans, { id: 'la' }) };
    if (at(1)) L.ac = D.Connect(C.ans, C.chk, { id: 'ac' });
    if (at(3)) L.cj = D.Connect(C.chk, C.judge, { id: 'cj', variant: 'dashed' });
    var ents = D.Model({ x: C.llm.x, y: C.llm.y, highlight: now(0) || now(2) }) + D.Receipt({ x: C.ans.x, y: C.ans.y, lines: 3, total: '[#1]', highlight: now(0) }) +
      (at(1) ? D.App({ x: C.chk.x, y: C.chk.y, highlight: now(1), enter: now(1) }) : '') +
      (at(3) ? D.Scales({ x: C.judge.x, y: C.judge.y, highlight: true, enter: true }) : '');
    var over = name(C.llm, at(2) ? 'Any model, local too' : 'Model', now(2) ? 'mint' : 'plain') + name(C.ans, 'Answer + chunk ids');
    if (at(1)) over += name(C.chk, 'Code: check the ids', now(1) ? 'mint' : 'plain');
    if (at(3)) over += name(C.judge, 'Judge: support?', 'violet');
    if (at(1)) over += note(b, 1, LROW[0], 'Claude, OpenAI or Ollama', 'mint');
    if (at(2)) over += note(b, 2, LROW[1], 'Free on your Mac', 'mint');
    if (at(3)) over += note(b, 3, RROW[0], 'Ids prove retrieval only', 'danger');
    var k = kit();
    if (now(0)) k.go('la', 'w', 'write', { duration: 1100 });
    if (now(1)) k.go('ac', 'i', 'req', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. In design B, the model writes an answer with chunk ids, and code checks the ids. It runs on any provider. A judge, later, checks that the chunks support the answer.' }, k.out());
  }

  // ---- Step 4: was it retrieved? ----
  var F = { got: G.docs(-140, -70), reply: G.receipt(-140, 70), g2: G.gate(0, 0), user: G.person(140, -70), schema: G.form(140, 70) };
  function gate2(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = { rg: D.Connect(F.reply, F.g2, { id: 'rg' }) };
    if (at(1)) L.dg = D.Connect(F.got, F.g2, { id: 'dg' });
    if (at(2)) L.gu = D.Connect(F.g2, F.user, { id: 'gu', variant: 'cut' });
    if (at(3)) L.gs = D.Connect(F.g2, F.schema, { id: 'gs', variant: 'dashed' });
    var ents = D.Receipt({ x: F.reply.x, y: F.reply.y, lines: 2, total: '[#9]', highlight: now(0) }) +
      D.Gate({ x: F.g2.x, y: F.g2.y, state: 'closed', highlight: now(2) }) +
      (at(1) ? D.Docs({ x: F.got.x, y: F.got.y, count: 4, highlight: now(1), enter: now(1) }) : '') +
      (at(2) ? D.Person({ x: F.user.x, y: F.user.y, role: 'customer', face: 'left', enter: now(2) }) : '') +
      (at(3) ? D.Form({ x: F.schema.x, y: F.schema.y, title: 'schema', rows: [{ label: 'answer', mark: 'ok' }, { label: 'sources', mark: 'ok' }], enter: true }) : '');
    var over = name(F.reply, 'Reply cites #9', 'danger') + name(F.g2, 'Gate 2', now(2) ? 'mint' : 'plain');
    if (at(1)) over += name(F.got, 'Retrieved: #0 to #3', now(1) ? 'mint' : 'plain');
    if (at(2)) over += name(F.user, 'Customer');
    if (at(3)) over += name(F.schema, 'Schema: shape ok', 'sand');
    if (at(2)) over += S({ x: 90, y: -165, text: 'I do not know, based on the docs.', from: 'bot', tail: 'bl', max: 220 });
    if (at(1)) over += note(b, 1, LROW[0], '#9 does not exist', 'danger');
    if (at(3)) over += note(b, 3, RROW[0], 'Only code knows the ids', 'violet');
    var k = kit();
    if (now(0)) k.go('rg', 'r', 'poison', { duration: 1100 });
    if (now(1)) k.go('dg', 'd', 'mine', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. A reply cites chunk #9, but the search retrieved only #0 to #3. Gate 2 compares the two, stays closed and sends a refusal. A schema form checks only the shape, and finds it fine.' }, k.out());
  }

  // ---- Step 5: measure recall@k ----
  var R = { set: G.table(-140, -14, 4, 2), find: G.funnel(0, 56), gauge: G.gauge(140, -14) };
  function recall(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var L = {};
    if (at(1)) { L.sf = D.Connect(R.set, R.find, { id: 'sf' }); L.fg = D.Connect(R.find, R.gauge, { id: 'fg' }); }
    var ents = (at(1) ? D.Table({ x: R.set.x, y: R.set.y, rows: 4, cols: 2, highlight: now(1), enter: now(1) }) : '') +
      D.Funnel({ x: R.find.x, y: R.find.y, in: 7, out: at(2) ? 1 : 4, highlight: now(0) }) +
      (at(1) ? D.Gauge({ x: R.gauge.x, y: R.gauge.y, value: at(2) ? .5 : .1, highlight: now(2), enter: now(1) }) : '');
    var over = name(R.find, now(0) ? 'Search: misses a chunk' : 'Search: top 4', now(0) ? 'danger' : 'plain');
    if (at(1)) over += name(R.set, 'Test set') + name(R.gauge, at(2) ? 'Recall@4: 50%' : 'Recall@4', at(2) ? 'sand' : 'plain');
    over += note(b, 0, LROW[0], 'No prompt saves a missed chunk', 'danger');
    if (at(1)) over += note(b, 1, LROW[1], 'No chat call: seconds', 'mint');
    if (at(2)) over += note(b, 2, MID, 'Needs 2, gets 1', 'sand');
    if (at(3)) over += note(b, 3, RROW[0], 'Fix: threshold, chunk text', 'violet') + note(b, 3, RROW[1], 'Then a reranker', 'violet');
    var k = kit();
    if (now(1)) k.go('sf', 'q', 'req', { duration: 1100 });
    if (now(2)) k.go('fg', 'c', 'mine', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The eval script sends the test set through the search, with no chat call. A question needs two chunks and gets one in the top 4, so the recall gauge reads 50%.' }, k.out());
  }

  // ---- Step 6: one seam, one line ----
  var T = { route: G.signpost(-140, 0), pol: blkAt(0, -70), acc: G.person(0, 70), log: G.ledger(140, 0) };
  function seam(b) {
    var now = function (k) { return b === k; }, at = function (k) { return b >= k; };
    var real = at(1);
    var L = { rp: D.Connect(T.route, T.pol, { id: 'rp' }), ra: D.Connect(T.route, T.acc, { id: 'ra', variant: 'dashed' }) };
    if (at(2)) L.pl = D.Connect(T.pol, T.log, { id: 'pl' });
    var ents = D.Signpost({ x: T.route.x, y: T.route.y, highlight: now(1), arms: [{ dir: 'V', label: 'policy', on: true }, { dir: 'U', label: 'account' }] }) +
      (real ? D.Shelf({ x: T.pol.x, y: T.pol.y, highlight: now(1), enter: now(1) }) : stub(T.pol, now(0))) +
      D.Person({ x: T.acc.x, y: T.acc.y, role: 'bot', face: 'right', dim: true }) +
      (at(2) ? D.Ledger({ x: T.log.x, y: T.log.y, rows: at(3) ? 3 : 1, highlight: at(3), enter: now(2) }) : '');
    var over = name(T.route, 'Route table') + name(T.pol, real ? 'policy.answer' : 'Policy stub', real ? 'mint' : 'plain') + name(T.acc, 'Account: a stub for now');
    if (at(2)) over += name(T.log, 'Trace line', at(3) ? 'mint' : 'plain');
    if (at(1)) over += note(b, 1, LROW[0], 'One line changes', 'mint');
    if (at(2)) over += note(b, 2, MID, 'Same shape: text, meta', 'violet');
    if (at(3)) over += note(b, 3, RROW[0], 'retrieved, sources, note', 'mint');
    var k = kit();
    if (now(1)) k.go('rp', 'p', 'req', { duration: 1100 });
    if (now(2)) k.go('pl', 'm', 'write', { duration: 1100 });
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'An isometric floor. The route table sends policy questions to a stub. One changed line points them at policy.answer, the RAG bot. Its meta goes into the trace line: the retrieved ids, the cited ids and a note.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [cite, onefeat, design, gate2, recall, seam][s](b);
  }
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return [
      [['Docs this user can read?', b < 1 ? 'Not filtered yet' : 'Customer docs only', b < 1 ? 'warn' : 'good'],
        ['Close enough?', b < 2 ? 'Not checked yet' : '4 chunks pass gate 1', b < 2 ? 'warn' : 'good'], ['Answer cites?', b < 3 ? 'Not yet' : 'late-fees.md#1', b < 3 ? 'warn' : 'good']],
      [['Citations?', 'On', 'good'], ['Structured output?', b < 1 ? 'Off' : 'On', b < 1 ? 'good' : 'warn'], ['Result?', b < 2 ? 'Not sent yet' : 'A 400 error', b < 2 ? 'warn' : 'bad']],
      [['Who checks the ids?', b < 1 ? 'Not checked yet' : 'Code', b < 1 ? 'warn' : 'good'], ['Runs on?', b < 1 ? 'Not sure yet' : 'Any provider', b < 1 ? 'warn' : 'good'],
        ['Proves support?', b < 3 ? 'Not asked yet' : 'No: a judge checks that', b < 3 ? 'warn' : 'bad']],
      [['Cited id?', '#9', 'bad'], ['Retrieved?', b < 1 ? 'Not compared yet' : 'No: only #0 to #3', b < 1 ? 'warn' : 'bad'],
        ['What the user gets?', b < 2 ? 'Not decided yet' : 'A refusal', b < 2 ? 'warn' : 'good']],
      [['Chat calls?', b < 1 ? 'Not run yet' : 'None', b < 1 ? 'warn' : 'good'], ['Recall@4?', b < 2 ? 'Not measured yet' : '50%', b < 2 ? 'warn' : 'bad'],
        ['First fix?', b < 3 ? 'Not picked yet' : 'The threshold', b < 3 ? 'warn' : 'good']],
      [['Policy path?', b < 1 ? 'A stub' : 'The RAG bot', b < 1 ? 'warn' : 'good'], ['Lines changed?', b < 1 ? 'None yet' : 'One', b < 1 ? 'warn' : 'good'],
        ['In the trace?', b < 3 ? 'Route and time' : 'Ids and a note', b < 3 ? 'warn' : 'good']]
    ][s];
  }
  window.LESSON_STAGE = {
    id: 'w12d4', title: 'Add RAG', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['chunk', '#9fd28f'], ['message', '#efb041', 1], ['write', '#5d5466', 1]],
    viewBox: [-440, -228, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w12d4"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 24.341, "beats": [{"t": 0.5, "d": 2.424, "text": "A customer asks how much the late fee is."}, {"t": 3.674, "d": 5.78, "text": "The search keeps only the chunks that a customer can read. Staff docs never reach the prompt."}, {"t": 10.205, "d": 6.122, "text": "Gate 1 checks the best score. If no chunk is close enough, the helper refuses at once."}, {"t": 17.077, "d": 5.964, "text": "Here, four chunks pass. The model answers and cites late-fees.md#1."}], "rule": ["next", "Rule", "Cite the chunks, or refuse."]}, {"dur": 20.614, "beats": [{"t": 0.5, "d": 3.529, "text": "Claude offers citations, which tie each claim to quoted text."}, {"t": 4.779, "d": 3.925, "text": "Claude also offers structured outputs, which force a JSON shape."}, {"t": 9.454, "d": 4.33, "text": "Turn on both in one request, and the API returns a 400 error."}, {"t": 14.534, "d": 4.78, "text": "So the capstone picks one design, and writes the choice down as ADR 0003."}], "rule": ["warn", "Watch out", "Pick one design, and write it down as ADR 0003."]}, {"dur": 23.156, "beats": [{"t": 0.5, "d": 4.162, "text": "Design B asks the model to write chunk ids after each sentence."}, {"t": 5.412, "d": 5.94, "text": "Code then checks the ids, so the path works on Claude, OpenAI and a local model."}, {"t": 12.102, "d": 2.373, "text": "The policy path runs free on your Mac."}, {"t": 15.225, "d": 6.631, "text": "But the ids prove only that the search retrieved the chunks. A judge in the evals checks support."}], "rule": ["insight", "Key idea", "The ids prove retrieval, not support."]}, {"dur": 22.872, "beats": [{"t": 0.5, "d": 3.562, "text": "Now the model cites late-fees.md#9."}, {"t": 4.812, "d": 5.655, "text": "The search retrieved only chunks zero to three. Chunk nine does not even exist."}, {"t": 11.217, "d": 4.986, "text": "Gate 2 compares the cited ids with the retrieved ids, and refuses."}, {"t": 16.953, "d": 4.619, "text": "No schema can make this check. Only your code knows what it retrieved."}], "rule": ["warn", "The trap", "A schema checks shape. Only your code knows what it retrieved."]}, {"dur": 21.749, "beats": [{"t": 0.5, "d": 3.643, "text": "If retrieval misses the right chunk, no prompt can save the answer."}, {"t": 4.893, "d": 3.848, "text": "The eval script runs the search over your test set, with no chat call."}, {"t": 9.492, "d": 6.263, "text": "A question needs two chunks, and one comes back in the top 4. Recall@4 is 50%."}, {"t": 16.505, "d": 3.944, "text": "A low number points at the threshold, the chunk text or a reranker."}], "rule": ["tip", "Tip", "Measure retrieval before you judge answers."]}, {"dur": 19.905, "beats": [{"t": 0.5, "d": 3.051, "text": "The skeleton still sends policy questions to the stub."}, {"t": 4.301, "d": 4.104, "text": "One line in the route table points the policy label at policy.answer."}, {"t": 9.155, "d": 4.598, "text": "The new path returns text and a meta dict, the same shape as the stub."}, {"t": 14.504, "d": 4.102, "text": "The trace line now holds the retrieved ids, the cited ids and a note."}], "rule": ["next", "Rule", "Fix retrieval behind the seam."]}]} };
  window.LESSON_STAGE = keep;
})();

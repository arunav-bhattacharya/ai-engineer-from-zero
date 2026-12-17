/* w09d6: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w09d6 · Frameworks tour: the lesson stage. Iso first, with one flat step:
   - Iso (steps 1 to 5 and 7), on the floor grid (x = 14i, y = 7j, i + j even), links only along U and V.
     Steps 1 and 7: a mirror about the agent loop. The model on -U and, on V, the refunds agent (step 1) or evals
     (step 7), 5 cells each; the state or Temporal on -V and the gate on U, 4 cells each. A request log hangs off the
     model on -V, and its mirror, the billpay tools, off the gate on V.
     Steps 2 and 3: the LangGraph graph, three nodes on U (propose, approve, pay), the checkpointer on the -V of
     approve and the user (step 2) or pending.log (step 3) on its V.
     Step 4: two clusters, the OpenAI Agents SDK on the left and the Claude Agent SDK on the right, gates 6 cells out.
     Notes stand in two columns, three on each side.
     Step 5: a Quarkus service with its model, its tools, Google ADK and, last, a Temporal server.
   - Flowchart (step 6): five questions, six stacks. Three or more branches, more than iso can show clearly.
   Each step is a run of beats (content/w09d6.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var STEPS = [
    { t: 'What a framework packages', short: 'LangGraph', sec: 0 },
    { t: 'LangGraph pauses on a thread', short: 'The trap', sec: 1 },
    { t: 'The node runs twice', short: 'Vendor SDKs', sec: 1 },
    { t: 'Two vendor SDKs', short: 'The JVM', sec: 2 },
    { t: 'On the JVM', short: 'Choose', sec: 3 },
    { t: 'Match the stack to the job', short: 'What stays yours', sec: 4 },
    { t: 'Three things stay yours', short: '', sec: 4 }
  ];
  var NB = [4, 4, 4, 4, 4, 4, 4];  // beats per step, as in the tour script
  // notes in a column on the right (x 218 to 418 is free in every iso step but step 4)
  var ROW = [[-300, -200], [-300, -170], [-300, -140], [300, -200], [300, -170], [300, -140]].map(function (p) { return { x: p[0], y: p[1] }; });
  var note = function (b, k, where, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
  var name = function (o, text, tone) { return P({ x: o.x, y: G.under(o), text: text, tone: tone || 'plain' }); };
  function kit() {
    var pk = '', anims = [];
    return {
      go: function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1100 }, o || {})]); },
      out: function () { return { packets: pk, anims: anims }; }
    };
  }
  function links(L) { return Object.keys(L).map(function (k) { return L[k].svg; }).join(''); }

  // ---- Steps 0 and 6: the loop in the middle ----
  var W = { bot: G.person(0, -14), llm: G.model(-140, -84), gate: G.gate(112, 42), tool: G.tool(252, -28), rcpt: G.receipt(-252, -28),
    state: G.ledger(-112, 42), mate: G.person(140, -84), srv: { x: -112, y: 42, a: 40, t: 30 }, eval: G.scales(140, -84) };
  function middle(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, last = s === 6;
    var parts = last || at(1);
    var hi = last ? [{ bot: 1 }, { gate: 1 }, { srv: 1, eval: 1 }, { rcpt: 1 }][b] : [{ bot: 1 }, { state: 1, mate: 1 }, { llm: 1 }, { rcpt: 1 }][b];
    var L = {
      lb: D.Connect(W.llm, W.bot, { id: 'lb', heads: 'both', variant: hi.llm || hi.rcpt || hi.bot ? 'solid' : 'dashed' }),
      bg: D.Connect(W.bot, W.gate, { id: 'bg', variant: hi.gate || (!last && b === 0) ? 'solid' : 'dashed' }),
      gt: D.Connect(W.gate, W.tool, { id: 'gt', variant: hi.gate || (!last && b === 0) ? 'solid' : 'dashed' })
    };
    if (parts) L.lr = D.Connect(W.llm, W.rcpt, { id: 'lr', variant: hi.rcpt ? 'solid' : 'dashed' });
    if (!last && parts) {
      L.bs = D.Connect(W.bot, W.state, { id: 'bs', heads: 'both', variant: hi.state ? 'solid' : 'dashed' });
      L.bm = D.Connect(W.bot, W.mate, { id: 'bm', variant: hi.mate || hi.llm ? 'solid' : 'dashed' });
    }
    if (last) {
      L.bs = D.Connect(W.bot, W.srv, { id: 'bs', heads: 'both', variant: hi.srv ? 'solid' : 'dashed' });
      L.be = D.Connect(W.bot, W.eval, { id: 'be', variant: hi.eval ? 'solid' : 'dashed' });
    }
    var ents =
      D.Model({ x: W.llm.x, y: W.llm.y, highlight: hi.llm, glow: hi.llm }) +
      (parts ? D.Receipt({ x: W.rcpt.x, y: W.rcpt.y, lines: !last && b < 3 ? 2 : 4, highlight: hi.rcpt, enter: !last && now(1) }) : '') +
      (last ? D.Scales({ x: W.eval.x, y: W.eval.y, tilt: b >= 2 ? 1 : 0, highlight: hi.eval }) : parts ? D.Person({ x: W.mate.x, y: W.mate.y, role: 'bot', face: 'left', highlight: hi.mate, enter: now(1) }) : '') +
      (last ? D.Server({ x: W.srv.x, y: W.srv.y + 17, units: 2, mat: 'purple', highlight: hi.srv }) : parts ? D.Ledger({ x: W.state.x, y: W.state.y, rows: 3, highlight: hi.state, enter: now(1) }) : '') +
      D.Person({ x: W.bot.x, y: W.bot.y, role: 'bot', face: 'right', highlight: hi.bot }) +
      D.Gate({ x: W.gate.x, y: W.gate.y, state: last && b >= 1 ? 'closed' : 'open', highlight: hi.gate }) +
      D.Tool({ x: W.tool.x, y: W.tool.y });
    var over = name(W.llm, 'Model', hi.llm ? 'mint' : 'plain') + name(W.tool, 'billpay tools') +
      name(W.bot, last ? 'Any loop' : b === 0 ? 'Your agent loop' : 'Framework: agent loop', hi.bot ? 'mint' : 'plain') +
      name(W.gate, last ? 'Approvals: your gate' : 'Approval pause', hi.gate ? 'mint' : 'plain');
    if (parts) over += name(W.rcpt, last ? 'Prompt log' : b === 3 ? 'Request log' : 'Tracing', hi.rcpt ? 'mint' : 'plain');
    if (!last && parts) over += name(W.state, 'State and memory', hi.state ? 'mint' : 'plain') + name(W.mate, 'Refunds agent', hi.mate ? 'mint' : 'plain');
    if (last) over += name(W.srv, 'Durability: Temporal', hi.srv ? 'mint' : 'plain') + name(W.eval, 'Evals: your suite', hi.eval ? 'mint' : 'plain');
    var k = kit();
    if (!last) {
      over += note(b, 0, ROW[0], 'Loop: by hand', 'sand');
      over += note(b, 0, ROW[1], 'Gate: a human says yes', 'sand');
      over += note(b, 0, ROW[2], 'Durable run: Temporal', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], 'One import: five parts', 'violet');
      if (at(2)) over += note(b, 2, ROW[4], 'A tool you never wrote', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'The log shows it', 'mint');
      if (b === 2) over += P({ x: -112, y: -134, text: 'transfer_to_refunds_agent', tone: 'danger' });
      if (now(0)) { k.go('lb', 'q', 'req', { back: true }); k.go('lb', 'a', 'back', { delay: 1100 }); k.go('bg', 't', 'mine', { delay: 2200, duration: 700 }); k.go('gt', 't2', 'mine', { delay: 2900, duration: 800 }); }
      if (now(1)) { k.go('bs', 's', 'msg', { duration: 1000 }); k.go('bm', 'h', 'msg', { delay: 1100, duration: 1000 }); }
      if (now(2)) { k.go('lb', 'q', 'req', { back: true, duration: 1000 }); k.go('lb', 'h', 'poison', { back: true, delay: 400, duration: 1000 }); }
      if (now(3)) { k.go('lb', 'q', 'req', { back: true, duration: 1000 }); k.go('lr', 'w', 'write', { delay: 1000, duration: 900 }); }
    } else {
      over += note(b, 0, ROW[0], 'Your own loop', 'sand');
      over += note(b, 0, ROW[1], 'LangGraph', 'sand');
      over += note(b, 0, ROW[2], 'An agent SDK', 'sand');
      if (at(1)) over += note(b, 1, ROW[3], 'Approvals: a human says yes', 'mint');
      if (at(2)) over += note(b, 2, ROW[4], 'Durability: Temporal, evals', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Every prompt: logged', 'mint');
      if (now(0)) { k.go('lb', 'q', 'req', { back: true }); k.go('lb', 'a', 'back', { delay: 1100 }); }
      if (now(1)) { k.go('bg', 't', 'poison', { duration: 900 }); }
      if (now(2)) { k.go('bs', 'h', 'msg', { duration: 1000 }); k.go('be', 'e', 'back', { delay: 1100, duration: 1000 }); }
      if (now(3)) { k.go('lb', 'q', 'req', { back: true, duration: 1000 }); k.go('lr', 'w', 'write', { delay: 1000, duration: 900 }); }
    }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: last ? 'An agent loop in the middle of an isometric floor. A gate before the billpay tools, a Temporal server, scales for evals and a prompt log stand around it.'
        : 'An agent loop on an isometric floor with the model and a gate before the billpay tools. From beat 2, state, a second agent and a trace log join it.' }, k.out());
  }

  // ---- Steps 1 and 2: the LangGraph graph ----
  var GR = { pro: { x: -112, y: -70, a: 40, t: 30 }, apr: { x: 0, y: -14, a: 40, t: 30 }, pay: { x: 112, y: 42, a: 40, t: 30 },
    ckpt: G.ledger(-112, 42), user: G.person(112, -70), log: G.docs(112, -70) };
  function graph(s, b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; }, trap = s === 2;
    var hi = trap ? [{ apr: 1 }, { apr: 1, log: 1 }, { ckpt: 1 }, { ckpt: 1, apr: 1 }][b] : [{ pro: 1 }, { ckpt: 1 }, { apr: 1 }, { pay: 1, user: 1 }][b];
    var lost = trap && b === 2, paused = !trap && b === 2;
    var L = {
      pa: D.Connect(GR.pro, GR.apr, { id: 'pa', variant: !trap && b < 2 ? 'solid' : 'dashed' }),
      ay: D.Connect(GR.apr, GR.pay, { id: 'ay', variant: (!trap && b === 3) || (trap && b === 3) ? 'solid' : paused ? 'off' : 'dashed' }),
      ac: D.Connect(GR.apr, GR.ckpt, { id: 'ac', heads: 'both', variant: lost ? 'cut' : hi.ckpt ? 'solid' : 'dashed' })
    };
    if (!trap) L.au = D.Connect(GR.apr, GR.user, { id: 'au', heads: 'both', variant: b >= 2 ? 'solid' : 'dashed' });
    if (trap && at(1)) L.al = D.Connect(GR.apr, GR.log, { id: 'al', variant: hi.log || b === 3 ? 'solid' : 'dashed' });
    var blk = function (o, label, mat, h) { return D.Block({ x: o.x, y: o.y, a: o.a, t: o.t, mat: mat, icon: false, label: label, highlight: h }); };
    var ents =
      blk(GR.pro, 'propose', 'blue', hi.pro) +
      (trap ? (at(1) ? D.Docs({ x: GR.log.x, y: GR.log.y, count: b === 3 ? 1 : 2, highlight: hi.log, enter: now(1) }) : '') : D.Person({ x: GR.user.x, y: GR.user.y, role: 'customer', face: 'left', highlight: hi.user })) +
      D.Ledger({ x: GR.ckpt.x, y: GR.ckpt.y, rows: trap ? 4 : [1, 2, 3, 5][b], highlight: hi.ckpt, dim: lost }) +
      blk(GR.apr, 'approve', paused ? 'orange' : 'blue', hi.apr) +
      blk(GR.pay, 'pay', 'green', hi.pay);
    var ckName = trap ? ['Checkpointer', 'Checkpointer', 'InMemorySaver: lost', 'Database checkpointer'][b] : 'Checkpointer';
    var over = name(GR.pro, 'Node 1', 'plain') + name(GR.apr, 'Node 2', hi.apr ? 'mint' : 'plain') + name(GR.pay, 'Node 3', hi.pay ? 'mint' : 'plain') +
      name(GR.ckpt, ckName, lost ? 'danger' : hi.ckpt ? 'mint' : 'plain');
    if (!trap) over += name(GR.user, 'User (u-100)', hi.user ? 'mint' : 'plain');
    if (trap && at(1)) over += name(GR.log, b === 3 ? 'pending.log: 1 line' : 'pending.log: 2 lines', b === 3 ? 'mint' : 'danger');
    var k = kit();
    if (!trap) {
      over += note(b, 0, ROW[0], 'Nodes: steps', 'violet');
      over += note(b, 0, ROW[1], 'Edges: what runs next', 'violet');
      if (at(1)) over += note(b, 1, ROW[2], 'Saved after each step', 'violet');
      if (at(1)) over += note(b, 1, ROW[3], 'thread_id: bill-review-1', 'sand');
      if (at(2)) over += note(b, 2, ROW[4], 'interrupt(): the run stops', 'danger');
      if (at(3)) over += note(b, 3, ROW[5], 'Command(resume="yes")', 'mint');
      if (now(2)) over += S({ x: -70, y: -128, text: 'Pay $84.20 for BILL-1001?', from: 'bot', tail: 'br', max: 220, enter: true });
      if (now(3)) over += S({ x: 176, y: -136, text: 'Yes.', from: 'person', tail: 'bl', max: 120, enter: true });
      if (now(0)) { k.go('pa', 's', 'msg', { duration: 1000 }); k.go('ay', 's2', 'msg', { delay: 1100, duration: 1000 }); }
      if (now(1)) { k.go('ac', 'c', 'write', { duration: 1000 }); k.go('ac', 'c2', 'write', { delay: 1300, duration: 1000 }); }
      if (now(2)) { k.go('au', 'q', 'req', { duration: 1000 }); k.go('ac', 'c', 'write', { delay: 1100, duration: 1000 }); }
      if (now(3)) { k.go('au', 'y', 'back', { back: true, duration: 1000 }); k.go('ay', 'p', 'mine', { delay: 1100, duration: 1000 }); }
    } else {
      over += note(b, 0, ROW[0], 'approve node starts (run 1)', 'sand');
      over += note(b, 0, ROW[1], 'approve node starts (run 2)', 'danger');
      if (at(1)) over += note(b, 1, ROW[2], 'A write above interrupt(): x2', 'danger');
      if (at(2)) over += note(b, 2, ROW[3], 'A bare except: no pause', 'danger');
      if (at(3)) over += note(b, 3, ROW[4], 'Write below interrupt()', 'mint');
      if (at(3)) over += note(b, 3, ROW[5], 'Or a key: idempotent', 'mint');
      if (now(0)) { k.go('ac', 'r', 'back', { back: true, duration: 1000 }); k.go('ac', 'r2', 'back', { back: true, delay: 1500, duration: 1000 }); }
      if (now(1)) { k.go('al', 'w', 'write', { duration: 900 }); k.go('al', 'w2', 'write', { delay: 1300, duration: 900 }); }
      if (now(3)) { k.go('al', 'w', 'write', { duration: 900 }); k.go('ac', 'c', 'write', { delay: 1000, duration: 1000 }); k.go('ay', 'p', 'mine', { delay: 2100, duration: 1000 }); }
    }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: trap ? 'The LangGraph graph again: on resume the approve node runs twice, a log file gets two lines, and an in-memory checkpointer is lost.'
        : 'A LangGraph graph of three nodes on an isometric floor: propose, approve and pay, with a checkpointer and the user beside the approve node.' }, k.out());
  }

  // ---- Step 3: two vendor SDKs ----
  var V = { user: G.person(-364, -112), guard: G.gate(-280, -70), tri: G.person(-196, -28), ref: G.person(-84, 28), tool: G.tool(-84, -84),
    cl: G.person(112, 0), g1: G.gate(224, 56), files: G.docs(308, 98), g2: G.gate(224, -56), sh: G.app(308, -98) };
  function sdks(b) {
    var now = function (k) { return b === k; }, right = b >= 2;
    var hi = [{ tri: 1, ref: 1 }, { guard: 1, tool: 1 }, { cl: 1 }, { g1: 1, g2: 1 }][b];
    var L = {
      ug: D.Connect(V.user, V.guard, { id: 'ug', variant: b < 2 ? 'solid' : 'dashed' }),
      gt: D.Connect(V.guard, V.tri, { id: 'gt', variant: b === 0 ? 'solid' : 'dashed' }),
      tr: D.Connect(V.tri, V.ref, { id: 'tr', variant: b === 0 ? 'solid' : 'dashed' }),
      tt: D.Connect(V.tri, V.tool, { id: 'tt', variant: b === 1 ? 'solid' : 'dashed' }),
      c1: D.Connect(V.cl, V.g1, { id: 'c1', variant: right ? 'solid' : 'dashed' }),
      f1: D.Connect(V.g1, V.files, { id: 'f1', variant: right ? 'solid' : 'dashed' }),
      c2: D.Connect(V.cl, V.g2, { id: 'c2', variant: right ? 'solid' : 'dashed' }),
      s2: D.Connect(V.g2, V.sh, { id: 's2', variant: right ? 'solid' : 'dashed' })
    };
    var dl = !right ? 0 : 1, dr = right ? 0 : 1;
    var wrap = function (svg, dim) { return dim ? '<g opacity=".4">' + svg + '</g>' : svg; };
    var ents = wrap(
      D.Person({ x: V.user.x, y: V.user.y, role: 'customer', face: 'right' }) +
      D.Tool({ x: V.tool.x, y: V.tool.y, highlight: hi.tool }) +
      D.Gate({ x: V.guard.x, y: V.guard.y, state: b === 1 ? 'closed' : 'open', highlight: hi.guard }) +
      D.Person({ x: V.tri.x, y: V.tri.y, role: 'bot', face: 'right', highlight: hi.tri }) +
      D.Person({ x: V.ref.x, y: V.ref.y, role: 'bot', face: 'right', highlight: hi.ref }), dl && b > 1) +
      wrap(
      D.App({ x: V.sh.x, y: V.sh.y }) +
      D.Gate({ x: V.g2.x, y: V.g2.y, state: b === 3 ? 'closed' : 'open', highlight: hi.g2 }) +
      D.Person({ x: V.cl.x, y: V.cl.y, role: 'bot', face: 'right', highlight: hi.cl }) +
      D.Gate({ x: V.g1.x, y: V.g1.y, state: 'open', highlight: hi.g1 }) +
      D.Docs({ x: V.files.x, y: V.files.y, count: 3 }), dr);
    var over = '<g opacity="' + (right ? .55 : 1) + '">' + P({ x: -224, y: -198, text: 'OpenAI Agents SDK', tone: 'ink' }) +
      name(V.user, 'User') + name(V.guard, 'Guardrail', hi.guard ? 'mint' : 'plain') + name(V.tri, 'Triage agent', hi.tri ? 'mint' : 'plain') +
      name(V.ref, 'Refunds agent', hi.ref ? 'mint' : 'plain') + name(V.tool, 'needs_approval', hi.tool ? 'mint' : 'plain') + '</g>' +
      '<g opacity="' + (right ? 1 : .55) + '">' + P({ x: 150, y: -198, text: 'Claude Agent SDK', tone: 'ink' }) +
      name(V.cl, 'Claude Code loop', hi.cl ? 'mint' : 'plain') + name(V.g1, 'Permission', hi.g1 ? 'mint' : 'plain') +
      name(V.g2, 'Hook', hi.g2 ? 'mint' : 'plain') + name(V.files, 'Repo files') + name(V.sh, 'Shell') + '</g>';
    var NL = [[-224, -164], [-224, -134]], NR = [[150, -164], [150, -134]];
    over += note(b, 0, { x: NL[0][0], y: NL[0][1] }, 'Handoff: a tool for the model', 'violet');
    if (b >= 1) over += note(b, 1, { x: NL[1][0], y: NL[1][1] }, 'Guardrails fail fast', 'violet');
    if (b >= 2) over += note(b, 2, { x: NR[0][0], y: NR[0][1] }, 'Reads, edits, shell commands', 'violet');
    if (b >= 3) over += note(b, 3, { x: NR[1][0], y: NR[1][1] }, 'Hooks check each call', 'mint');
    var k = kit();
    if (now(0)) { k.go('ug', 'q', 'req', { duration: 900 }); k.go('gt', 'q2', 'req', { delay: 900, duration: 900 }); k.go('tr', 'h', 'msg', { delay: 1900, duration: 1000 }); }
    if (now(1)) { k.go('ug', 'x', 'poison', { duration: 1000 }); k.go('tt', 't', 'mine', { delay: 1200, duration: 1000 }); }
    if (now(2)) { k.go('c1', 'r', 'mine', { duration: 800 }); k.go('f1', 'r2', 'mine', { delay: 800, duration: 800 }); k.go('c2', 'e', 'mine', { delay: 1700, duration: 800 }); k.go('s2', 'e2', 'mine', { delay: 2500, duration: 800 }); }
    if (now(3)) { k.go('c2', 'x', 'poison', { duration: 1000 }); k.go('c1', 'r', 'mine', { delay: 1200, duration: 800 }); k.go('f1', 'r2', 'mine', { delay: 2000, duration: 800 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'Two clusters on an isometric floor. Left, the OpenAI Agents SDK: a guardrail gate, a triage agent that hands off to a refunds agent, and a tool that needs approval. Right, the Claude Agent SDK: a bot with permission gates before repo files and a shell.' }, k.out());
  }

  // ---- Step 4: on the JVM ----
  var J = { app: G.app(0, -14), llm: G.model(-112, -70), tool: G.tool(112, 42), srv: { x: -112, y: 42, a: 40, t: 30 }, adk: { x: 112, y: -70, a: 40, t: 30 } };
  function jvm(b) {
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var hi = [{ adk: 1 }, { app: 1, tool: 1 }, { app: 1 }, { srv: 1 }][b];
    var L = {
      al: D.Connect(J.llm, J.app, { id: 'al', heads: 'both', variant: b === 1 || b === 3 ? 'solid' : 'dashed' }),
      at: D.Connect(J.app, J.tool, { id: 'at', heads: 'both', variant: b === 1 ? 'solid' : 'dashed' })
    };
    if (b === 0) L.ad = D.Connect(J.app, J.adk, { id: 'ad', variant: 'dashed', heads: 'none' });
    if (at(3)) L.as = D.Connect(J.app, J.srv, { id: 'as', heads: 'both' });
    var ents = D.Model({ x: J.llm.x, y: J.llm.y }) +
      (at(3) ? D.Server({ x: J.srv.x, y: J.srv.y + 17, units: 2, mat: 'purple', highlight: hi.srv, enter: now(3) }) : '') +
      D.App({ x: J.app.x, y: J.app.y, highlight: hi.app }) +
      D.Tool({ x: J.tool.x, y: J.tool.y, highlight: hi.tool }) +
      '<g opacity="' + (b === 0 ? 1 : .4) + '">' + D.Block({ x: J.adk.x, y: J.adk.y, a: 40, t: 30, mat: 'yellow', icon: false, label: 'ADK', highlight: hi.adk }) + '</g>';
    var over = name(J.llm, 'Model') + name(J.app, 'Quarkus service', hi.app ? 'mint' : 'plain') + name(J.tool, '@Tool bean methods', hi.tool ? 'mint' : 'plain') +
      '<g opacity="' + (b === 0 ? 1 : .55) + '">' + name(J.adk, 'Google ADK', hi.adk ? 'mint' : 'plain') + '</g>';
    if (at(3)) over += name(J.srv, 'Temporal: durability', 'mint');
    over += note(b, 0, ROW[0], 'ADK: 5 languages, graphs, MCP', 'sand');
    if (at(1)) over += note(b, 1, ROW[1], '@RegisterAiService: a model call', 'violet');
    if (at(1)) over += note(b, 1, ROW[2], 'Agentic module: experimental', 'danger');
    if (at(2)) over += note(b, 2, ROW[3], 'Koog: Kotlin-first graphs', 'sand');
    if (at(2)) over += note(b, 2, ROW[4], 'Spring AI 2.0: Spring shops', 'sand');
    if (at(3)) over += note(b, 3, ROW[5], 'Your loop in a workflow', 'mint');
    var k = kit();
    if (now(1)) { k.go('al', 'q', 'req', { back: true }); k.go('al', 'a', 'back', { delay: 1100 }); k.go('at', 't', 'mine', { delay: 2200 }); }
    if (now(3)) { k.go('as', 'h', 'msg', { duration: 1000 }); k.go('al', 'q', 'req', { back: true, delay: 1100 }); }
    return Object.assign({ links: links(L), ents: ents, over: over,
      label: 'A Quarkus service on an isometric floor, with its model and its tool beans. Google ADK stands beside it, and a Temporal server joins in the last beat.' }, k.out());
  }

  // ---- Step 5 (flat): match the stack to the job ----
  function choose(b) {
    var FX = -200, EX = 20, NX = 250, Y = [-192, -108, -24, 60, 144];
    var o = { idp: 'fc', upto: [1, 5, 8, 9][b], hot: [['a1', 'e1'], ['a2', 'e2', 'a3', 'e3'], ['a4', 'e4', 'a5', 'e5'], ['e6']][b],
      nodes: [
        { id: 'a1', kind: 'ask', x: FX, y: Y[0], text: 'Money moves?' },
        { id: 'a2', kind: 'ask', x: FX, y: Y[1], text: 'On Quarkus?' },
        { id: 'a3', kind: 'ask', x: FX, y: Y[2], text: 'Files and code?' },
        { id: 'a4', kind: 'ask', x: FX, y: Y[3], text: 'Handoffs?' },
        { id: 'a5', kind: 'ask', x: FX, y: Y[4], text: 'Python flow?' },
        { id: 'e1', kind: 'end', x: EX, y: Y[0], text: 'Own loop in Temporal' },
        { id: 'e2', kind: 'end', x: EX, y: Y[1], text: 'Quarkus LangChain4j' },
        { id: 'e3', kind: 'end', x: EX, y: Y[2], text: 'Claude Agent SDK' },
        { id: 'e4', kind: 'end', x: EX, y: Y[3], text: 'OpenAI Agents SDK' },
        { id: 'e5', kind: 'end', x: EX, y: Y[4], text: 'LangGraph' },
        { id: 'e6', kind: 'end', x: -376, y: Y[4], text: 'Your own loop', mat: 'yellow' }],
      edges: [{ from: 'a1', to: 'e1', label: 'yes' }, { from: 'a1', to: 'a2', label: 'no' }, { from: 'a2', to: 'e2', label: 'yes' }, { from: 'a2', to: 'a3', label: 'no' },
        { from: 'a3', to: 'e3', label: 'yes' }, { from: 'a3', to: 'a4', label: 'no' }, { from: 'a4', to: 'e4', label: 'yes' }, { from: 'a4', to: 'a5', label: 'no' },
        { from: 'a5', to: 'e5', label: 'yes' }, { from: 'a5', to: 'e6', label: 'no' }] };
    var why = ['Audit trail on every step', 'Fits injection, config, tests', 'Brings Claude Code tools', 'Handoffs, built-in tracing', 'Graph, checkpoints, interrupts'];
    var shown = [1, 3, 5, 5][b], over = '';
    for (var i = 0; i < shown; i++) over += note(b, i < 1 ? 0 : i < 3 ? 1 : 2, { x: NX, y: Y[i] }, why[i], 'violet');
    if (b === 3) over += note(b, 3, { x: -368, y: Y[4] - 46 }, 'See every message', 'mint');
    var k = kit();
    var edge = [[0], [2, 4], [6, 8], [9]][b];
    edge.forEach(function (e, j) { k.go('fc' + e, 'p' + j, 'mine', { delay: j * 1300, duration: 1000 }); });
    return Object.assign({ grid: false, links: '', ents: D.Flowchart(o), over: over,
      label: 'A flowchart of five questions down the left: money moves, on Quarkus, files and code, handoffs, a Python flow. Each yes leads right to one stack; the last no leads to your own loop.' }, k.out());
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    return s === 0 || s === 6 ? middle(s, b) : s === 1 || s === 2 ? graph(s, b) : s === 3 ? sdks(b) : s === 4 ? jvm(b) : choose(b);
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var who = [
      [['You, by hand', 'good'], ['The framework', 'warn'], ['The framework', 'warn'], ['The framework', 'warn']],
      null, null,
      [['The OpenAI SDK', 'warn'], ['The OpenAI SDK', 'warn'], ['The Claude Agent SDK', 'warn'], ['The Claude Agent SDK', 'warn']],
      [['Google ADK', 'warn'], ['Quarkus LangChain4j', 'warn'], ['Koog or Spring AI', 'warn'], ['You, in Temporal', 'good']],
      [['You, in Temporal', 'good'], ['LangChain4j or Claude SDK', 'warn'], ['OpenAI SDK or LangGraph', 'warn'], ['You', 'good']],
      [['Any of them', 'good'], ['Any of them', 'good'], ['Any of them', 'good'], ['Any of them', 'good']]
    ][s];
    who = who ? who[b] : ['LangGraph', 'warn'];
    var see = s === 0 ? [['Yes: you wrote them', 'good'], ['Not all of them', 'warn'], ['No: a hidden tool', 'bad'], ['Yes: it is in the log', 'good']][b]
      : s === 1 || s === 2 ? ['No model in this demo', 'good'] : s === 5 ? ['Log it, whatever you pick', 'good'] : s === 6 ? ['Yes: you log them', 'good'] : ['Only if you log it', 'warn'];
    var third = [
      ['Parts in one import?', b === 0 ? 'None yet: you built them' : 'Five, ready to use', b === 0 ? 'warn' : 'good'],
      ['Where does the pause live?', ['Not paused yet', 'In the checkpointer', 'At approve, on the thread', 'Resumed: pay runs'][b], ['warn', 'good', 'warn', 'good'][b]],
      ['How often does approve start?', ['Twice: once per run', 'Twice, and so does the write', 'Paused runs lost on restart', 'Once: write below, or a key'][b], ['warn', 'bad', 'bad', 'good'][b]],
      ['What checks a tool call?', ['Nothing yet', 'Guardrails, needs_approval', 'Not shown yet', 'Hooks and permissions'][b], ['warn', 'good', 'warn', 'good'][b]],
      ['Where does durability live?', b < 3 ? 'Not chosen yet' : 'In Temporal', b < 3 ? 'warn' : 'good'],
      ['Which stack fits?', ['Money: own loop in Temporal', 'Quarkus or files: two picks', 'Handoffs or Python: two picks', 'Learning: your own loop'][b], 'good'],
      ['What stays yours?', ['Three checks, named next', 'Approvals', 'Approvals, durability, evals', 'Plus the prompt log'][b], b === 0 ? 'warn' : 'good']
    ][s];
    return [['Who owns the loop?', who[0], who[1]], ['Can you see every prompt?', see[0], see[1]], third];
  }
  window.LESSON_STAGE = {
    id: 'w09d6', title: 'Frameworks tour (LangGraph, LangChain4j, agent SDKs)', level: 'Intermediate',
    legend: [['question', '#f3b47f'], ['answer', '#9fd28f'], ['tool call', '#b79ce6'], ['state or handoff', '#efb041', 1], ['log write', '#5d5466', 1], ['blocked', '#e5534b', 1]],
    viewBox: [-440, -232, 880, 412],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w09d6"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.99, "beats": [{"t": 0.5, "d": 5.0, "text": "You built each part of an agent by hand: the loop in Lesson 63: The agent loop, the approval gate in Lesson 73: Human approval steps and the durable run in Lesson 74: Durable agents with Temporal."}, {"t": 6.25, "d": 7.016, "text": "A framework packages the same parts in one import: a loop, state, approval pauses, tracing and ready patterns."}, {"t": 14.017, "d": 8.142, "text": "A handoff reaches the model as an extra tool, transfer_to_refunds_agent. You never wrote its description, and the model reads it on every call."}, {"t": 22.909, "d": 5.782, "text": "So log the exact request that the framework sends. The hidden tool shows up in the log."}], "rule": ["insight", "Key idea", "Know what a framework sends to the model. Log the exact request."]}, {"dur": 30.661, "beats": [{"t": 0.5, "d": 9.97, "text": "LangGraph models the approval as a graph with three nodes: propose, approve and pay. Edges say what runs next, and the state flows along them."}, {"t": 11.22, "d": 6.341, "text": "A checkpointer saves the state after each step, under a thread_id, the name of one saved run."}, {"t": 18.311, "d": 5.405, "text": "The approve node calls interrupt(). The run stops, and the question waits for the user."}, {"t": 24.465, "d": 4.896, "text": "Command(resume=\"yes\") continues the run on the same thread, and the pay node runs."}], "rule": ["next", "Rule", "Pause with an interrupt, and resume on the same thread."]}, {"dur": 30.423, "beats": [{"t": 0.5, "d": 6.853, "text": "On resume, LangGraph runs the approve node again from its first line. Its start line prints twice."}, {"t": 8.103, "d": 5.977, "text": "So a write above interrupt() happens twice. The log file gets two lines for one request."}, {"t": 14.83, "d": 7.357, "text": "Two more traps. A bare except swallows the pause, and InMemorySaver loses every paused run on restart."}, {"t": 22.937, "d": 6.186, "text": "The fix: put the write after interrupt(), or give it a key. In production, use a database checkpointer."}], "rule": ["warn", "The trap", "On resume, the interrupted node runs again from its first line."]}, {"dur": 34.598, "beats": [{"t": 0.5, "d": 10.138, "text": "The OpenAI Agents SDK keeps to a few building blocks: agents, tools and handoffs. A triage agent hands the chat to a refunds agent."}, {"t": 11.388, "d": 6.085, "text": "Guardrails check the input and stop the run fast. A tool with needs_approval waits for a yes."}, {"t": 18.223, "d": 7.499, "text": "The Claude Agent SDK packages the loop and tools of Claude Code: file reads, file edits and shell commands."}, {"t": 26.472, "d": 6.826, "text": "Its hooks and permissions check each tool call before it runs. So it suits agents that work on files and code."}], "rule": ["tip", "Tip", "Agents that work on files and code fit the Claude Agent SDK."]}, {"dur": 33.376, "beats": [{"t": 0.5, "d": 6.921, "text": "Google ADK covers Python, TypeScript, Go, Java and Kotlin, with graph workflows and MCP tools."}, {"t": 8.171, "d": 7.202, "text": "On Quarkus, LangChain4j turns an interface into a model call, and bean methods marked @Tool become tools."}, {"t": 16.123, "d": 7.611, "text": "Koog from JetBrains and Spring AI 2.0 are the other JVM picks. Both move fast, so check the docs before you pin a version."}, {"t": 24.484, "d": 7.592, "text": "Or run your own loop in a Temporal workflow. For your team: LangChain4j for the AI service, and Temporal for durability."}], "rule": ["next", "Rule", "On Quarkus, keep the AI service in LangChain4j and durability in Temporal."]}, {"dur": 32.824, "beats": [{"t": 0.5, "d": 7.525, "text": "Start with what you must control. If money moves and every step needs an audit trail, run your own loop in Temporal."}, {"t": 8.775, "d": 9.349, "text": "If not: on Quarkus, use Quarkus LangChain4j. For an agent that works on files and code, the Claude Agent SDK fits best."}, {"t": 18.874, "d": 8.14, "text": "For several agents with handoffs, the OpenAI Agents SDK fits best. For a mostly fixed workflow in Python, use LangGraph."}, {"t": 27.764, "d": 3.76, "text": "For learning or a prototype, write your own loop, so you see every message."}], "rule": ["tip", "Tip", "Name the factors before you say it depends."]}, {"dur": 22.524, "beats": [{"t": 0.5, "d": 4.812, "text": "Any loop can sit in the middle: your own, LangGraph or an agent SDK."}, {"t": 6.062, "d": 6.409, "text": "Approvals stay in your code, as in Lesson 73: Human approval steps. The gate checks each risky call before it runs."}, {"t": 13.221, "d": 3.693, "text": "Durability stays with Temporal, and your evals check the results."}, {"t": 17.664, "d": 3.56, "text": "And you log every prompt that the loop sends, whichever loop it is."}], "rule": ["insight", "Key idea", "Whatever you pick, keep approvals, durability and evals under your control."]}]} };
  window.LESSON_STAGE = keep;
})();

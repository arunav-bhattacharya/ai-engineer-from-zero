/* House 3D frames for "Why A2A, and the Agent Card" (w09d11-card).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The far agent (ask): you ask the coordinator; the help agent of another team stands far down its U, with its docs on V.
   - A tool call (one): the coordinator calls its tool on V; it calls the help agent the same way on U, the help agent asks
     back, an hourglass shows the minutes, and the stopwatch cuts the call.
   - The analogy (review): a diamond. You read the business card on the top path and give the job on the bottom path, the
     contractor works it and hands over the finished work; the drill sits on your -U.
   - The card (card): the help agent serves its card on -V, the coordinator reads it on -U, the key is the bearer token.
   - The guess (guess): coordinator, gate, help agent and docs in a zigzag; the gate opens for a call with no token.
   - Name it (name): the coordinator with its tool (MCP), the help agent with its docs (MCP), and A2A between the two.
   - The guardrail (guard): one process (a function call on V, a workflow on U) on the right, a partner over A2A on the left;
     its notes sit a little further right, clear of the billing agent.
   - The moral (moral): a diamond. The card on the top path, the token check on the bottom path, the artifact past the agent.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist.
   A short object (a tool or the gate) gets no ring while an arrow lands on it, so the arrowhead shows. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', one: 'A tool call', review: 'A drill and a contractor', card: 'The Agent Card',
    guess: 'Make a guess', name: 'Name it', guard: 'When A2A pays', moral: 'The moral' };
  var FLAT = {};
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  var dim = function (lt, t) { return .3 + .7 * inA(lt, t); };
  function rail(text, tone, a, row) { return fade(P({ x: 10, y: row ? -166 : -196, text: text, tone: tone }), a); }
  var X = 290, ROW = [-130, -100, -70, -40, -10];                                        // notes on the right
  function note(text, tone, a, r, x) { return fade(P({ x: x || X, y: ROW[r], text: text, tone: tone }), a); }
  function onLink(L, text, tone, a, dy, dx) { var m = G.pathMid(L.pts); return fade(P({ x: m[0] + (dx || 0), y: m[1] + (dy || -30), text: text, tone: tone }), a); }
  var bot = function (o, h, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: h }); };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }
  var botSay = function (text, a, x, y, tail) { return fade(Say({ x: x, y: y, text: text, from: 'bot', tail: tail || 'bl', max: 250 }), a); };

  // ---- the far agent
  var A = { you: G.person(-308, -42), coord: G.person(-196, 14), help: G.person(-28, 98), docs: G.shelf(84, 42) };
  // ---- a tool call
  var B = { coord: G.person(-252, -28), tool: G.tool(-140, -84), help: G.person(-84, 56), slow: G.hourglass(28, 84), watch: G.stopwatch(-280, 84) };
  // ---- the analogy: a diamond
  var R = { you: G.person(-196, 0), drill: G.tool(-308, -56), card: G.form(-84, -56), pro: G.person(28, 0), job: G.form(-84, 56), work: G.docs(140, 56) };
  // ---- the card
  var C = { coord: G.person(-252, 0), card: G.form(-140, 56), help: G.person(84, -56), key: G.key(-252, 112) };
  // ---- the guess: a zigzag
  var Q = { coord: G.person(-252, -28), gate: G.gate(-140, 28), help: G.person(-28, -28), docs: G.shelf(84, 28), key: G.key(-140, -84) };
  // ---- name it
  var N = { coord: G.person(-252, -42), tool: G.tool(-140, -98), help: G.person(-28, 70), docs: G.shelf(84, 14) };
  // ---- the guardrail: two clusters
  var W = { c1: G.person(-308, -42), part: G.person(-196, 14), globe: G.globe(-84, -42), slow: G.hourglass(-84, 70),
    c2: G.person(28, 28), bill: G.person(168, -42), flow: G.ledger(140, 84) };
  // ---- the moral: a diamond
  var M = { coord: G.person(-252, -28), card: G.form(-140, -84), help: G.person(-28, -28), gate: G.gate(-140, 28), art: G.docs(84, 28) };

  var S = {
    ask: function (lt, L) {
      var Lk = { yc: D.Connect(A.you, A.coord, { heads: 'both' }), ch: D.Connect(A.coord, A.help, { heads: 'both', variant: 'dashed' }),
        hd: D.Connect(A.help, A.docs, { heads: 'both', variant: 'dashed' }) };
      var far = inA(lt, L[1]);
      var ents = D.Person({ x: A.you.x, y: A.you.y, role: 'customer', face: 'right', highlight: lt < L[1] }) + bot(A.coord, lt < L[1] || lt >= L[2]) +
        fade(bot(A.help, lt >= L[1] && lt < L[2], 'left') + D.Shelf({ x: A.docs.x, y: A.docs.y }), dim(lt, L[1]));
      var over = name(A.you, 'You', 'user') + name(A.coord, 'Coordinator', 'zap', lt >= L[2] ? 'mint' : 'plain') +
        fade(name(A.help, 'Help agent: another team', 'zap', lt >= L[1] && lt < L[2] ? 'mint' : 'plain') + name(A.docs, 'Its own server', null, 'sand'), far) +
        onLink(Lk.ch, 'How do we call it?', 'ink', inA(lt, L[1] + 1.2), -46, 40);
      over += fade(Say({ x: -200, y: -128, text: 'Is there a fee if I pay by debit card?', from: 'person', tail: 'bl', max: 300 }), span(lt, L[0] + .2, L[2]));
      over += rail('Why does an agent need a new protocol?', 'ink', inA(lt, L[2]));
      over += rail('How does the caller learn what it can do?', 'ink', inA(lt, L[2] + 2.6), 1);
      over += note('We answer both at the end', 'sand', inA(lt, L[3]), 0);
      var pk = ride(Lk.yc.pts, lt, L[0] + .6, 1.0, 'req') + ride(Lk.ch.pts, lt, L[1] + 1.6, 1.2, 'msg');
      return { links: joined(Lk, { ch: far, hd: far }), ents: ents, packets: pk, over: over };
    },
    one: function (lt, L) {
      var cut = lt >= L[2];
      var Lk = { ct: D.Connect(B.coord, B.tool, { heads: 'both' }), ch: D.Connect(B.coord, B.help, { variant: cut ? 'cut' : 'solid' }) };
      var ents = bot(B.coord, lt < L[1]) + D.Tool({ x: B.tool.x, y: B.tool.y, highlight: false }) + fade(bot(B.help, lt >= L[1] && lt < L[2], 'left'), dim(lt, L[1])) +
        fade(D.Hourglass({ x: B.slow.x, y: B.slow.y, highlight: lt >= L[2] && lt < L[3] }), inA(lt, L[1] + 2.0)) +
        D.Stopwatch({ x: B.watch.x, y: B.watch.y, highlight: cut && lt < L[3] });
      var over = name(B.coord, 'Coordinator', 'zap') + name(B.tool, 'Late-fee tool', 'server', lt < L[1] ? 'mint' : 'plain') +
        fade(name(B.help, 'Help agent', 'zap'), dim(lt, L[1])) + fade(name(B.slow, 'Minutes, not seconds', null, 'sand'), inA(lt, L[1] + 2.0)) +
        name(B.watch, cut ? 'Timeout: the call ends' : 'Timeout', null, cut ? 'danger' : 'sand') + onLink(Lk.ct, 'MCP', 'violet', 1, -26);
      over += botSay('Which card network do you mean?', span(lt, L[1] + 2.6, L[3]), 70, 4);
      over += note('MCP: one request, one reply', 'violet', inA(lt, L[0] + .3), 0);
      over += note('No place for a question back', 'danger', inA(lt, L[2] + .3), 1);
      over += rail('This agent does not fit in a tool call', 'danger', span(lt, L[3], L[4]));
      over += rail('Find the agent, give it a job, follow the job', 'mint', inA(lt, L[4]));
      var pk = ride(Lk.ct.pts, lt, L[0] + .5, .8, 'req') + ride(Lk.ct.pts, lt, L[0] + 1.4, .8, 'back', true) + ride(Lk.ch.pts, lt, L[1] + .3, 1.2, 'req');
      return { links: joined(Lk, { ch: dim(lt, L[1]) }), ents: ents, packets: pk, over: over };
    },
    review: function (lt, L) {
      var Lk = { yd: D.Connect(R.you, R.drill, { heads: 'both' }), cy: D.Connect(R.card, R.you, {}), kc: D.Connect(R.pro, R.card, { variant: 'dashed' }),
        yj: D.Connect(R.you, R.job, {}), jk: D.Connect(R.job, R.pro, { heads: 'both' }), kw: D.Connect(R.pro, R.work, {}) };
      var al = { yd: inA(lt, L[1]), cy: inA(lt, L[2]), kc: inA(lt, L[2]), yj: inA(lt, L[3]), jk: inA(lt, L[3]), kw: inA(lt, L[4] + 2.2) };
      var tick = function (t) { return lt >= t ? 'ok' : null; };
      var ents = D.Person({ x: R.you.x, y: R.you.y, role: 'customer', face: 'right', highlight: lt < L[1] }) +
        D.Tool({ x: R.drill.x, y: R.drill.y, highlight: false }) +
        fade(D.Form({ x: R.card.x, y: R.card.y, title: 'card', rows: [{ label: 'name', mark: tick(L[2] + 1.6) }, { label: 'trade', mark: tick(L[2] + 2.2) }, { label: 'license', mark: tick(L[2] + 2.8) }],
          highlight: lt >= L[2] && lt < L[3] }), dim(lt, L[2])) +
        D.Person({ x: R.pro.x, y: R.pro.y, role: 'engineer', face: 'left', highlight: lt >= L[4] && lt < L[4] + 2.2 }) +
        fade(D.Form({ x: R.job.x, y: R.job.y, title: 'job 81', rows: [{ label: 'state', mark: tick(L[4] + 2.2) }, {}, { short: true }], highlight: lt >= L[3] && lt < L[4] }), dim(lt, L[3])) +
        fade(D.Docs({ x: R.work.x, y: R.work.y, count: 2 }), dim(lt, L[4] + 2.2));
      var over = name(R.you, 'You', 'user') + name(R.pro, 'Contractor = agent', 'user', lt >= L[2] ? 'violet' : 'plain') +
        name(R.drill, lt >= L[1] ? 'Drill = MCP tool' : 'Power drill', null, lt >= L[1] ? 'violet' : 'plain') +
        fade(P({ x: R.card.x, y: R.card.y - 30, text: 'Business card = Agent Card', tone: 'violet' }), inA(lt, L[2])) +
        fade(name(R.job, 'Job number = task', null, 'violet'), inA(lt, L[3])) +
        fade(name(R.work, 'Finished work = artifact', null, 'violet'), inA(lt, L[4] + 2.2));
      over += fade(Say({ x: 110, y: -84, text: 'Which tiles do you want?', from: 'person', tail: 'bl', max: 220 }), span(lt, L[4] + .2, L[4] + 2.6));
      over += rail('A power drill and a contractor', 'sand', inA(lt, L[0]));
      over += note('Press: one thing, right away', 'sand', inA(lt, L[1] + .3), 0);
      over += note('Read the card first', 'sand', inA(lt, L[2] + .3), 1);
      over += note('Call: how is it going?', 'sand', inA(lt, L[3] + 1.4), 2);
      over += note('Calls back with a question', 'sand', inA(lt, L[4] + .3), 3);
      var pk = ride(Lk.yd.pts, lt, L[1] + 1.2, .7, 'req') + ride(Lk.yd.pts, lt, L[1] + 2.0, .7, 'back', true) +
        ride(Lk.kc.pts, lt, L[2] + .3, .9, 'msg') + ride(Lk.cy.pts, lt, L[2] + 1.2, .9, 'msg') +
        ride(Lk.yj.pts, lt, L[3] + .3, .9, 'req') + ride(Lk.jk.pts, lt, L[3] + 1.2, .9, 'req') + ride(Lk.jk.pts, lt, L[3] + 2.6, .9, 'back', true) +
        ride(Lk.jk.pts, lt, L[4] + .3, .9, 'mine', true) + ride(Lk.kw.pts, lt, L[4] + 2.4, 1.0, 'back');
      return { links: joined(Lk, al), ents: ents, packets: pk, over: over };
    },
    card: function (lt, L) {
      var Lk = { hc: D.Connect(C.help, C.card, { variant: 'dashed' }), cc: D.Connect(C.card, C.coord, {}), kc: D.Connect(C.key, C.card, { heads: 'none', variant: 'dashed' }) };
      var tick = function (t) { return lt >= t ? 'ok' : null; };
      var ents = bot(C.coord, lt >= L[1] && lt < L[2]) + D.Form({ x: C.card.x, y: C.card.y, title: 'card',
          rows: [{ label: 'name', mark: tick(L[2] + .4) }, { label: 'skills', mark: tick(L[2] + 3.0) }, { label: 'auth', mark: tick(L[3] + .6) }], highlight: lt < L[1] || lt >= L[2] }) +
        bot(C.help, false, 'left') + fade(D.Key({ x: C.key.x, y: C.key.y, highlight: lt >= L[3] }), inA(lt, L[3]));
      var over = name(C.coord, 'Coordinator', 'zap', lt >= L[1] && lt < L[2] ? 'mint' : 'plain') + name(C.card, 'Agent Card', null, 'mint') + name(C.help, 'Help agent', 'zap') +
        onLink(Lk.hc, '/.well-known/agent-card.json', 'ink', 1, -50, -28) + fade(name(C.key, 'Bearer token', null, 'sand'), inA(lt, L[3]));
      over += rail('A small JSON file at a fixed path', 'sand', span(lt, L[0], L[1]));
      over += note('Fetch it once, before the first call', 'sand', inA(lt, L[1] + .3), 0);
      over += note('name: billpay-help', 'ink', inA(lt, L[2] + .4), 1);
      over += note('url: help.example.com/a2a', 'ink', inA(lt, L[2] + 1.6), 2);
      over += note('skill: bill-pay policy questions', 'ink', inA(lt, L[2] + 3.0), 3);
      over += note('auth: a bearer token, on each request', 'sand', inA(lt, L[3] + .6), 4);
      var pk = ride(Lk.hc.pts, lt, L[0] + .8, 1.1, 'msg') + ride(Lk.cc.pts, lt, L[1] + .2, 1.0, 'msg') + ride(Lk.kc.pts, lt, L[3] + 1.2, 1.0, 'mine');
      return { links: joined(Lk, { kc: inA(lt, L[3]) }), ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L) {
      var open = lt >= L[2] && lt < L[4], fixed = lt >= L[4];
      var Lk = { cg: D.Connect(Q.coord, Q.gate, {}), gh: D.Connect(Q.gate, Q.help, { variant: open ? 'solid' : 'dashed' }),
        hd: D.Connect(Q.help, Q.docs, { heads: 'both', variant: open ? 'solid' : 'dashed' }), kc: D.Connect(Q.key, Q.coord, { heads: 'none', variant: 'dashed' }) };
      var ents = fade(D.Key({ x: Q.key.x, y: Q.key.y, highlight: fixed }), inA(lt, L[4])) + bot(Q.coord, lt < L[1]) +
        D.Gate({ x: Q.gate.x, y: Q.gate.y, state: open ? 'open' : 'closed', highlight: (lt >= L[1] && lt < L[2]) || fixed }) +
        bot(Q.help, open && lt < L[3]) + D.Shelf({ x: Q.docs.x, y: Q.docs.y, highlight: false });
      var gname = fixed ? 'Your code: checks every token' : open ? 'Nobody checks' : lt >= L[1] ? 'Rejected?' : 'Token check';
      var gtone = fixed ? 'mint' : open ? 'danger' : lt >= L[1] ? 'violet' : 'plain';
      var over = name(Q.coord, lt < L[4] ? 'Coordinator: no token' : 'Coordinator', 'zap', lt < L[4] ? 'sand' : 'plain') + name(Q.gate, gname, null, gtone) +
        name(Q.help, 'Help agent', 'zap') + name(Q.docs, 'Help docs') + fade(name(Q.key, 'Bearer token', null, 'sand'), inA(lt, L[4]));
      over += rail('Pause and guess: what happens?', 'ink', span(lt, L[0] + 2.6, L[2]));
      over += note('The card: a bearer token', 'sand', inA(lt, L[0] + .3), 0);
      over += note('The call: no token', 'danger', inA(lt, L[0] + 1.4), 1);
      over += note('A full answer, no token', 'danger', inA(lt, L[2] + 2.6), 2);
      over += botSay('Debit card payments are free.', span(lt, L[2] + 2.4, L[4]), 40, -100);
      over += rail('Only a picture of a lock', 'danger', span(lt, L[3], L[4]));
      over += rail('The card only describes the login', 'mint', inA(lt, L[4] + .3));
      var pk = ride(Lk.cg.pts, lt, L[0] + 1.4, 1.0, 'req') + ride(Lk.cg.pts, lt, L[2] + .2, .8, 'req') + ride(Lk.gh.pts, lt, L[2] + 1.0, .8, 'req') +
        ride(Lk.hd.pts, lt, L[2] + 1.8, .6, 'req') + ride(Lk.gh.pts, lt, L[2] + 2.5, .8, 'back', true) + ride(Lk.cg.pts, lt, L[2] + 3.3, .8, 'back', true) +
        ride(Lk.cg.pts, lt, L[4] + .8, 1.0, 'poison');
      return { links: joined(Lk, { kc: inA(lt, L[4]) }), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var Lk = { ct: D.Connect(N.coord, N.tool, { heads: 'both' }), ch: D.Connect(N.coord, N.help, { heads: 'both' }), hd: D.Connect(N.help, N.docs, { heads: 'both' }) };
      var ents = bot(N.coord, lt < L[1]) + D.Tool({ x: N.tool.x, y: N.tool.y, highlight: false }) + bot(N.help, lt < L[1], 'left') +
        D.Shelf({ x: N.docs.x, y: N.docs.y, highlight: false });
      var over = name(N.coord, 'Coordinator', 'zap') + name(N.tool, 'Late-fee tool', 'server') + name(N.help, 'Help agent', 'zap') + name(N.docs, 'Help docs') +
        onLink(Lk.ch, 'A2A', 'ink', 1, -36) + onLink(Lk.ct, 'MCP', 'violet', inA(lt, L[1]), -26) + onLink(Lk.hd, 'MCP', 'violet', inA(lt, L[1]), -26);
      over += rail('A2A: the Agent2Agent protocol, an open standard', 'ink', inA(lt, L[0]));
      over += note('MCP: vertical, agent to tools', 'violet', inA(lt, L[1] + .3), 0);
      over += note('A2A: horizontal, agent to agent', 'mint', inA(lt, L[1] + 2.4), 1);
      over += note('Agent Card: who, and how to log in', 'sand', inA(lt, L[2] + .3), 2);
      over += note('Task: the job and its state', 'sand', inA(lt, L[2] + 2.6), 3);
      over += note('Parts: text, data. Artifact: the result', 'sand', inA(lt, L[3] + .3), 4);
      var pk = ride(Lk.ch.pts, lt, L[0] + .6, 1.3, 'msg') + ride(Lk.ct.pts, lt, L[1] + .4, .8, 'req') + ride(Lk.hd.pts, lt, L[1] + .4, .8, 'req') +
        ride(Lk.ch.pts, lt, L[1] + 2.6, 1.3, 'msg') + ride(Lk.ch.pts, lt, L[3] + .4, 1.3, 'back', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var Lk = { cp: D.Connect(W.c1, W.part, { heads: 'both' }), pg: D.Connect(W.part, W.globe, { heads: 'none', variant: 'dashed' }),
        ph: D.Connect(W.part, W.slow, { heads: 'none', variant: 'dashed' }), cb: D.Connect(W.c2, W.bill, { heads: 'both' }), cf: D.Connect(W.c2, W.flow, {}) };
      var left = dim(lt, L[3]), right = dim(lt, L[1]), flow = dim(lt, L[2]);
      var ents = fade(bot(W.c1, lt >= L[3] && lt < L[4]) + D.Globe({ x: W.globe.x, y: W.globe.y }) + bot(W.part, lt >= L[3] && lt < L[4], 'left') +
          D.Hourglass({ x: W.slow.x, y: W.slow.y }), left) +
        fade(bot(W.c2, lt >= L[1] && lt < L[3]) + bot(W.bill, lt >= L[1] && lt < L[2], 'left'), right) +
        fade(D.Ledger({ x: W.flow.x, y: W.flow.y, rows: 6, highlight: lt >= L[2] && lt < L[3] }), flow);
      var over = fade(name(W.c1, 'Coordinator', 'zap') + name(W.part, 'Partner agent', 'zap') + name(W.globe, 'Another company', null, 'sand') +
          name(W.slow, 'Long work, questions back', null, 'sand'), left) + onLink(Lk.cp, 'A2A', 'ink', inA(lt, L[3]), -30) +
        fade(name(W.c2, 'Coordinator', 'zap') + name(W.bill, 'Billing agent', 'zap'), right) + onLink(Lk.cb, 'a function call', 'violet', inA(lt, L[1]), -30, -20) +
        fade(name(W.flow, 'Temporal workflow', null, lt >= L[2] && lt < L[3] ? 'mint' : 'plain'), flow);
      over += rail('Does every call need A2A? Ask three questions', 'sand', inA(lt, L[0]));
      over += note('Same process: a function call', 'violet', inA(lt, L[1] + .3), 0, 300);
      over += note('Must survive a restart: a workflow', 'violet', inA(lt, L[2] + .3), 1, 300);
      over += note('Another team, or long work: A2A', 'mint', inA(lt, L[3] + .3), 2, 300);
      over += note('Price: one more hop', 'sand', inA(lt, L[4] + .3), 3, 300);
      over += note('One more card, a token to check', 'sand', inA(lt, L[4] + 1.6), 4, 300);
      var pk = ride(Lk.cb.pts, lt, L[1] + 1.2, .7, 'req') + ride(Lk.cb.pts, lt, L[1] + 2.0, .7, 'back', true) + ride(Lk.cf.pts, lt, L[2] + .6, 1.0, 'write') +
        ride(Lk.cp.pts, lt, L[3] + .6, 1.3, 'msg') + ride(Lk.cp.pts, lt, L[3] + 2.2, 1.3, 'back', true);
      return { links: joined(Lk, { cp: left, pg: left, ph: left, cb: right, cf: flow }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var Lk = { hk: D.Connect(M.help, M.card, { variant: 'dashed' }), kc: D.Connect(M.card, M.coord, {}), cg: D.Connect(M.coord, M.gate, {}),
        gh: D.Connect(M.gate, M.help, {}), ha: D.Connect(M.help, M.art, {}) };
      var chk = lt >= L[3];
      var ents = bot(M.coord, lt >= L[2] && lt < L[3]) + D.Form({ x: M.card.x, y: M.card.y, title: 'card', rows: [{ label: 'name', mark: 'ok' }, { label: 'skills', mark: 'ok' }, { label: 'auth', mark: 'ok' }],
          highlight: lt >= L[2] && lt < L[3] }) + D.Gate({ x: M.gate.x, y: M.gate.y, state: chk ? 'open' : 'closed', highlight: chk && lt < L[4] }) +
        bot(M.help, lt < L[1], 'left') + D.Docs({ x: M.art.x, y: M.art.y, count: 2 });
      var over = name(M.coord, 'Coordinator', 'zap') + P({ x: M.card.x, y: M.card.y - 30, text: 'Agent Card: read it first', tone: lt >= L[2] && lt < L[3] ? 'mint' : 'plain' }) +
        name(M.help, 'Help agent', 'zap') + name(M.gate, chk ? 'Your code: checks the token' : 'Token check', null, chk ? 'mint' : 'plain') +
        name(M.art, 'Artifact: the answer');
      over += rail('An agent is a contractor. A tool is a drill.', 'sand', span(lt, L[0], L[4]));
      over += note('Takes time, asks back', 'violet', inA(lt, L[1] + .3), 0);
      over += note('Another team owns it', 'violet', inA(lt, L[1] + 1.6), 1);
      over += note('A2A: a card, a task, an artifact', 'mint', inA(lt, L[1] + 3.2), 2);
      over += note('The card only describes the login', 'mint', inA(lt, L[3] + .3), 3);
      over += rail('Next: the life of a task', 'sand', inA(lt, L[4]));
      var pk = ride(Lk.hk.pts, lt, L[2] + .3, 1.0, 'msg') + ride(Lk.kc.pts, lt, L[2] + 1.3, 1.0, 'msg') +
        ride(Lk.cg.pts, lt, L[3] + .4, .9, 'req') + ride(Lk.gh.pts, lt, L[3] + 1.3, .9, 'req') + ride(Lk.ha.pts, lt, L[3] + 2.2, .9, 'back');
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = !FLAT[s.id]; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

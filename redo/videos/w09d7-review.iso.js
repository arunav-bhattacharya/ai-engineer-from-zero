/* House 3D frames for "One path to production: the recap" (w09d7-review).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso:
   - The question (ask): the interviewer asks you on U; the five pieces of the section appear on one U line, then join.
   - The analogy (demo): your laptop service in the middle; MCP (V), the gate (U), Temporal (-U) and the agent (-V)
     join it one by one as the parts of production.
   - One pass (path): the customer asks one agent (U); the agent reaches its MCP tools (V) and the gate (U); the gate
     pays into the table (V) and logs (U); the Temporal server sits far on the -V of the agent.
   - The guess (crash): Temporal retries the payment tool (U) with the same key (-V of the tool); the table (V) keeps
     one row. Then the agent and its dice show why the controls sit outside the model.
   - The team (team): the coordinator routes to billing (U) and help (V); only billing reaches the gate and the table;
     the scorecard sits on the -V of the coordinator.
   - Name it (name): Temporal with its event history (U); the payments table with the end-state check (U).
   - The guardrail (guard): a lead and two workers in a diamond with a checker, and coins for the tokens.
   - The moral (moral): the one-pass picture again, every part named.
   Every iso object sits on a grid node (x = 14i, y = 7j, i + j even), and links come from Connect along U and V.
   Every link that a packet rides is built on every frame and faded, so its points always exist.
   A short object (a tool or the gate) gets no ring while an arrow lands on it, so the arrowhead shows. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-390, -226, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', demo: 'From demo to production', path: 'One pass', crash: 'Make a guess',
    team: 'The same rules, for a team', name: 'Name it', guard: 'Is a team always better?', moral: 'The moral' };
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
  var dbAt = function (x, y) { return { x: x, y: y, a: 34, t: 30 }; };
  var db = function (o, h) { return D.Cylinder({ x: o.x, y: o.y, rx: 34, h: 30, icon: 'database', highlight: h }); };
  var srvAt = function (x, y) { return { x: x, y: y, a: 40, t: 30 }; };
  function joined(L, al) { return Object.keys(L).map(function (k) { return al && al[k] != null ? fade(L[k].svg, al[k]) : L[k].svg; }).join(''); }

  // ---- the question: you, the interviewer, and the five pieces on one U line
  var A = { boss: G.person(-308, -42), you: G.person(-196, 14), mcp: G.tool(-112, -112), gate: G.gate(0, -56), srv: srvAt(112, 0),
    team: G.person(224, 56), far: G.globe(336, 112) };
  // ---- the analogy: a laptop service and the four parts of production
  var B = { app: G.app(-84, 0), sock: G.socket(28, -56, 4), gate: G.gate(28, 56), srv: srvAt(-196, -56), agent: G.person(-224, 70) };
  // ---- one pass (and the moral): the path of one agent
  var C = { you: G.person(-280, -70), agent: G.person(-168, -14), tools: G.tool(-56, -70), gate: G.gate(-56, 42), pay: dbAt(56, -14),
    srv: srvAt(-336, 70), log: G.ledger(56, 98) };
  // ---- the guess: a retry with the same key
  var Q = { srv: srvAt(-280, -14), tool: G.tool(-168, 42), key: G.key(-280, 98), pay: dbAt(-56, -14), agent: G.person(140, -14), dice: G.dice(252, 42) };
  // ---- the team
  var T = { coord: G.person(-224, -28), bill: G.person(-84, 42), help: G.person(-84, -98), gate: G.gate(28, 98), pay: dbAt(140, 42), card: G.form(-336, 28) };
  // ---- name it: two clusters
  var N = { srv: srvAt(-252, -28), hist: G.ledger(-140, 28), pay: dbAt(28, -28), check: G.form(140, 28) };
  // ---- the guardrail: a lead, two workers and a checker
  var W = { lead: G.person(-280, -14), w1: G.person(-140, -84), w2: G.person(-140, 56), check: G.scales(0, -14), coins: G.coins(-280, 98, 3) };

  function onePath(lt, L, o) {      // the path of one agent; o.at = the times the parts arrive, o.all = everything lit
    var at = function (k) { return o.all || lt >= o.at[k]; };
    var Lk = { ya: D.Connect(C.you, C.agent, { heads: 'both' }), at: D.Connect(C.agent, C.tools, { heads: 'both' }),
      ag: D.Connect(C.agent, C.gate, {}), gp: D.Connect(C.gate, C.pay, {}), sa: D.Connect(C.srv, C.agent, { heads: 'both' }), gl: D.Connect(C.gate, C.log, {}) };
    var al = { ya: 1, at: o.all ? 1 : inA(lt, o.at[1]), ag: o.all ? 1 : inA(lt, o.at[2]), gp: o.all ? 1 : inA(lt, o.at[3]),
      sa: o.all ? 1 : inA(lt, o.at[4]), gl: o.all ? 1 : inA(lt, o.at[4]) };
    var hi = o.hi || {};
    var ents = D.Person({ x: C.you.x, y: C.you.y, role: 'customer', face: 'right', highlight: hi.you }) + bot(C.agent, hi.agent) +
      fade(D.Tool({ x: C.tools.x, y: C.tools.y }), al.at) + fade(D.Gate({ x: C.gate.x, y: C.gate.y, state: o.open ? 'open' : 'closed' }), al.ag) +
      fade(db(C.pay, hi.pay), al.gp) + fade(D.Server({ x: C.srv.x, y: C.srv.y, units: 2, highlight: hi.srv }), al.sa) +
      fade(D.Ledger({ x: C.log.x, y: C.log.y, rows: 3, highlight: hi.log }), al.gl);
    var over = name(C.you, 'Account holder', 'user', hi.you ? 'mint' : 'plain') + name(C.agent, 'One agent', 'zap', hi.agent ? 'mint' : 'plain') +
      fade(name(C.tools, '3 bill-pay tools') + onLink(Lk.at, 'MCP', 'violet', 1, -26), al.at) +
      fade(name(C.gate, o.open ? 'Gate: approved' : 'Approval gate: in code', null, hi.gate ? 'mint' : 'plain'), al.ag) +
      fade(name(C.pay, 'Payments table', null, hi.pay ? 'mint' : 'plain'), al.gp) + fade(name(C.srv, 'Temporal', null, hi.srv ? 'mint' : 'plain'), al.sa) +
      fade(name(C.log, 'Audit log', null, hi.log ? 'mint' : 'plain'), al.gl);
    return { Lk: Lk, links: joined(Lk, al), ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L) {
      var Lk = { by: D.Connect(A.boss, A.you, { heads: 'both' }), p1: D.Connect(A.mcp, A.gate, { heads: 'none', variant: 'dashed' }),
        p2: D.Connect(A.gate, A.srv, { heads: 'none', variant: 'dashed' }), p3: D.Connect(A.srv, A.team, { heads: 'none', variant: 'dashed' }),
        p4: D.Connect(A.team, A.far, { heads: 'none', variant: 'dashed' }) };
      var ap = function (k) { return inA(lt, L[1] + .9 * k); }, join = inA(lt, L[3]);
      var ents = D.Person({ x: A.boss.x, y: A.boss.y, role: 'teacher', face: 'right', highlight: lt < L[1] }) +
        D.Person({ x: A.you.x, y: A.you.y, role: 'engineer', face: 'left', highlight: lt >= L[2] }) +
        fade(D.Tool({ x: A.mcp.x, y: A.mcp.y }), ap(0)) + fade(D.Gate({ x: A.gate.x, y: A.gate.y, state: 'closed' }), ap(1)) +
        fade(D.Server({ x: A.srv.x, y: A.srv.y, units: 2 }), ap(2)) + fade(bot(A.team, false, 'left'), ap(3)) + fade(D.Globe({ x: A.far.x, y: A.far.y }), ap(4));
      var over = name(A.boss, 'Interviewer', 'user') + name(A.you, 'You', 'user', lt >= L[2] ? 'mint' : 'plain') +
        fade(name(A.mcp, 'MCP'), ap(0)) + fade(name(A.gate, 'Approvals'), ap(1)) + fade(name(A.srv, 'Temporal'), ap(2)) +
        fade(name(A.team, 'Teams', 'zap'), ap(3)) + fade(name(A.far, 'A2A'), ap(4));
      over += fade(Say({ x: -248, y: -126, text: 'How do you make the bill-pay agent ready for production?', from: 'person', tail: 'bl', max: 230 }), span(lt, L[0] + .2, L[2]));
      over += rail('One path, in order, in two minutes?', 'ink', inA(lt, L[2]));
      over += rail('Try it with me now', 'sand', inA(lt, L[3]), 1);
      var pk = ride(Lk.by.pts, lt, L[0] + .5, 1.1, 'req');
      return { links: joined(Lk, { by: 1, p1: join, p2: join, p3: join, p4: join }), ents: ents, packets: pk, over: over };
    },
    demo: function (lt, L) {
      var Lk = { s: D.Connect(B.app, B.sock, { heads: 'both' }), g: D.Connect(B.app, B.gate, {}), r: D.Connect(B.srv, B.app, { heads: 'both' }),
        a: D.Connect(B.agent, B.app, { heads: 'both' }) };
      var p = [inA(lt, L[1] + .3), inA(lt, L[1] + 1.6), inA(lt, L[1] + 2.9), inA(lt, L[1] + 4.2)], m = [inA(lt, L[2]), inA(lt, L[2] + 2.4), inA(lt, L[3]), inA(lt, L[3] + 2)];
      var ents = D.App({ x: B.app.x, y: B.app.y, highlight: lt < L[1] }) + fade(D.Socket({ x: B.sock.x, y: B.sock.y, ports: 4 }), p[0]) +
        fade(bot(B.agent, false), p[1]) + fade(D.Gate({ x: B.gate.x, y: B.gate.y, state: 'closed' }), p[2]) + fade(D.Server({ x: B.srv.x, y: B.srv.y, units: 2 }), p[3]);
      var over = name(B.app, 'Your laptop demo', null, lt < L[1] ? 'mint' : 'plain') +
        fade(name(B.sock, lt >= L[2] ? 'Interface = MCP' : 'A standard interface', null, lt >= L[2] ? 'violet' : 'plain'), p[0]) +
        fade(name(B.agent, lt >= L[2] + 2.4 ? 'Scale = one agent or a team' : 'A choice of scale', 'zap', lt >= L[2] + 2.4 ? 'violet' : 'plain'), p[1]) +
        fade(name(B.gate, lt >= L[3] ? 'Access control = the gate' : 'Access control', null, lt >= L[3] ? 'violet' : 'plain'), p[2]) +
        fade(name(B.srv, lt >= L[3] + 2 ? 'Runtime = Temporal' : 'A runtime', null, lt >= L[3] + 2 ? 'violet' : 'plain'), p[3]);
      over += note('A laptop demo: it works', 'sand', inA(lt, L[0] + .4), 0);
      over += note('Production: four more parts', 'mint', inA(lt, L[1] + .3), 1);
      over += rail('The picture breaks in one place', 'ink', inA(lt, L[4]));
      return { links: joined(Lk, { s: p[0], a: p[1], g: p[2], r: p[3] }), ents: ents, packets: '', over: over };
    },
    path: function (lt, L) {
      var cur = lt < L[1] ? 0 : lt < L[2] ? 1 : lt < L[3] ? 2 : lt < L[4] ? 3 : 4;
      var g = onePath(lt, L, { at: [0, L[1], L[2], L[3], L[4]], open: lt >= L[3] + .8,
        hi: { you: cur === 0 || cur === 3, agent: cur === 1 || cur === 2, pay: cur === 3, srv: cur === 4, log: cur === 4 } });
      var over = g.over + rail('BILL-1001, $84.20', 'sand', inA(lt, L[0] + .3));
      over += note('User id: from the token, not the model', 'mint', inA(lt, L[1] + 1.4), 0);
      over += note('The gate shows the exact request', 'sand', inA(lt, L[2] + .6), 1);
      over += note('Yes: this request, before the deadline', 'mint', inA(lt, L[3] + .4), 2);
      over += note('Each step: an activity', 'violet', inA(lt, L[4] + .3), 3);
      over += note('Log: proposal, yes, payment', 'ink', inA(lt, L[4] + 2), 4);
      over += fade(Say({ x: -212, y: -160, text: 'Yes: BILL-1001, $84.20', from: 'person', tail: 'bl', max: 200 }), span(lt, L[3] + .2, L[4]));
      var pk = ride(g.Lk.ya.pts, lt, L[0] + .8, 1.0, 'req') + ride(g.Lk.at.pts, lt, L[1] + .3, .9, 'req') + ride(g.Lk.at.pts, lt, L[1] + 1.3, .9, 'back', true) +
        ride(g.Lk.ag.pts, lt, L[2] + .3, 1.0, 'req') + ride(g.Lk.gp.pts, lt, L[3] + 1.0, 1.0, 'write') +
        ride(g.Lk.sa.pts, lt, L[4] + .3, 1.1, 'msg') + ride(g.Lk.gl.pts, lt, L[4] + 1.4, 1.0, 'write');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
    },
    crash: function (lt, L) {
      var brk = lt >= L[3], Lk = { st: D.Connect(Q.srv, Q.tool, {}), kt: D.Connect(Q.key, Q.tool, { heads: 'none', variant: 'dashed' }), tp: D.Connect(Q.tool, Q.pay, {}) };
      var keyOn = inA(lt, L[1]), one = lt >= L[2] + 1.6, left = brk ? .35 : 1;
      var ents = fade(D.Server({ x: Q.srv.x, y: Q.srv.y, units: 2, highlight: lt >= L[0] + 2 && lt < L[1] }) + D.Tool({ x: Q.tool.x, y: Q.tool.y }) +
          db(Q.pay, lt >= L[2] && !brk) + fade(D.Key({ x: Q.key.x, y: Q.key.y, highlight: lt >= L[1] && !brk }), keyOn), left) +
        fade(bot(Q.agent, brk) + D.Dice({ x: Q.dice.x, y: Q.dice.y, value: lt < L[4] ? 3 : 5, highlight: lt >= L[4] }), inA(lt, L[3]));
      var over = fade(name(Q.srv, 'Temporal: retries') + name(Q.tool, lt >= L[0] + 1.4 && lt < L[1] ? 'Worker: crashed' : 'Payment tool', null, lt >= L[0] + 1.4 && lt < L[1] ? 'danger' : 'plain') +
          name(Q.pay, one ? 'Payments: 1 row' : 'Payments table', null, one ? 'mint' : 'plain') + fade(name(Q.key, 'Idempotency key', null, 'sand'), keyOn), left) +
        fade(name(Q.agent, 'An agent', 'zap') + name(Q.dice, 'A new choice each run', null, 'sand'), inA(lt, L[3]));
      over += rail('Pause and guess: how many payments?', 'ink', span(lt, L[0] + 2.6, L[1]));
      over += note('Same key: the first payment wins', 'mint', inA(lt, L[2] + .4), 0);
      over += note('A service: same input, same output', 'sand', inA(lt, L[3] + 1.6), 1);
      over += note('An agent: it can choose differently', 'danger', inA(lt, L[4]), 2);
      over += rail('So every control sits outside the model', 'ink', inA(lt, L[4] + 2.2));
      var pk = ride(Lk.st.pts, lt, L[0] + .2, 1.0, 'req') + ride(Lk.st.pts, lt, L[2] + .1, 1.0, 'req') + ride(Lk.tp.pts, lt, L[2] + 1.1, 1.0, 'write');
      return { links: joined(Lk, { st: left, kt: keyOn * left, tp: left }), ents: ents, packets: pk, over: over };
    },
    team: function (lt, L) {
      var Lk = { cb: D.Connect(T.coord, T.bill, {}), ch: D.Connect(T.coord, T.help, { heads: 'both' }), bg: D.Connect(T.bill, T.gate, {}), gp: D.Connect(T.gate, T.pay, {}) };
      var sc = lt >= L[2], ok = lt >= L[2] + 1.2, far = lt >= L[3];
      var rows = [{ label: 'route', mark: ok ? 'ok' : null }, { label: 'handoff', mark: ok ? 'ok' : null }, { label: 'end state', mark: ok ? 'ok' : null }];
      var ents = fade(D.Form({ x: T.card.x, y: T.card.y, title: 'checks', rows: rows, highlight: sc && !far }), dim(lt, L[2])) + bot(T.coord, lt < L[1]) +
        bot(T.help, far, 'left') + bot(T.bill, lt >= L[1] && lt < L[2]) + D.Gate({ x: T.gate.x, y: T.gate.y, state: lt >= L[1] + 1.4 ? 'open' : 'closed' }) + db(T.pay, false);
      var over = name(T.coord, 'Coordinator', 'zap', lt < L[1] ? 'mint' : 'plain') + name(T.bill, 'Billing agent: can pay', 'zap', lt >= L[1] && lt < L[2] ? 'mint' : 'plain') +
        name(T.help, 'Help agent', 'zap', far ? 'mint' : 'plain') + name(T.gate, 'Approval gate') + name(T.pay, 'Payments table') +
        fade(name(T.card, 'Scorecard', null, sc && !far ? 'mint' : 'plain'), dim(lt, L[2])) + onLink(Lk.ch, 'A2A', 'ink', inA(lt, L[3] + .3), -30, -16);
      over += rail('The same rules hold for a team', 'ink', inA(lt, L[0]));
      over += note('Only billing reaches the gate', 'mint', inA(lt, L[1] + .5), 0);
      over += note('First failing check: the agent to blame', 'sand', inA(lt, L[2] + 2.2), 1);
      over += note('Another team: A2A', 'violet', inA(lt, L[3] + .3), 2);
      over += note('Your code checks every token', 'danger', inA(lt, L[3] + 2.4), 3);
      var pk = ride(Lk.cb.pts, lt, L[0] + .9, 1.0, 'req') + ride(Lk.ch.pts, lt, L[0] + 1.4, 1.0, 'req') +
        ride(Lk.bg.pts, lt, L[1] + .4, 1.0, 'req') + ride(Lk.gp.pts, lt, L[1] + 1.6, 1.0, 'write') +
        ride(Lk.ch.pts, lt, L[3] + .4, 1.1, 'msg') + ride(Lk.ch.pts, lt, L[3] + 1.6, 1.1, 'back', true);
      return { links: joined(Lk), ents: ents, packets: pk, over: over };
    },
    name: function (lt, L) {
      var Lk = { sh: D.Connect(N.srv, N.hist, { heads: 'both' }), pc: D.Connect(N.pay, N.check, {}) };
      var one = inA(lt, L[1]), two = inA(lt, L[2]);
      var ents = fade(D.Server({ x: N.srv.x, y: N.srv.y, units: 2, highlight: lt >= L[1] && lt < L[2] }) + D.Ledger({ x: N.hist.x, y: N.hist.y, rows: 6, highlight: lt >= L[1] && lt < L[2] }), dim(lt, L[1])) +
        fade(db(N.pay, lt >= L[2] && lt < L[3]) + D.Form({ x: N.check.x, y: N.check.y, title: 'end state', rows: [{ label: 'payment row', mark: 'ok' }, { label: 'approval row', mark: 'ok' }],
          highlight: lt >= L[2] && lt < L[3] }), dim(lt, L[2]));
      var over = fade(name(N.srv, 'Temporal') + name(N.hist, 'Every step saved'), dim(lt, L[1])) + fade(name(N.pay, 'Payments table') + name(N.check, 'Reads the table'), dim(lt, L[2]));
      over += rail('Two names tie it all together', 'ink', inA(lt, L[0]));
      over += fade(P({ x: -196, y: -110, text: 'Durable execution', tone: 'violet' }), one);
      over += fade(P({ x: 84, y: -110, text: 'End-state check', tone: 'violet' }), two);
      over += note('A crash loses no work', 'mint', inA(lt, L[1] + 2), 2);
      over += note('Never the words of the reply', 'mint', inA(lt, L[2] + 2), 3);
      over += rail('Rarely asked: raise it yourself', 'sand', inA(lt, L[3]), 1);
      var pk = ride(Lk.sh.pts, lt, L[1] + .6, 1.0, 'write') + ride(Lk.pc.pts, lt, L[2] + .6, 1.0, 'back');
      return { links: joined(Lk, { sh: dim(lt, L[1]), pc: dim(lt, L[2]) }), ents: ents, packets: pk, over: over };
    },
    guard: function (lt, L) {
      var chk = lt >= L[2] + 2.4;
      var Lk = { l1: D.Connect(W.lead, W.w1, { heads: 'both' }), l2: D.Connect(W.lead, W.w2, { heads: 'both' }), c1: D.Connect(W.w1, W.check, {}), c2: D.Connect(W.w2, W.check, {}) };
      var ents = bot(W.lead, lt >= L[4]) + bot(W.w1, false, 'left') + bot(W.w2, false) + D.Coins({ x: W.coins.x, y: W.coins.y, stacks: [3, 6, 9], highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Scales({ x: W.check.x, y: W.check.y, highlight: chk && lt < L[3] }), inA(lt, L[2] + 2.4));
      var over = name(W.lead, lt >= L[4] ? 'Start with one agent' : 'Lead', 'zap', lt >= L[4] ? 'mint' : 'plain') + name(W.w1, 'Worker', 'zap') + name(W.w2, 'Worker', 'zap') +
        name(W.coins, 'About 15x the tokens', null, lt >= L[1] && lt < L[2] ? 'mint' : 'sand') + fade(name(W.check, 'Checker'), inA(lt, L[2] + 2.4));
      over += rail('Is a team always better? No.', 'ink', inA(lt, L[0]));
      over += note('Tokens: about 15x a chat', 'sand', inA(lt, L[1] + .3), 0);
      over += note('No checker: errors up to 17.2x', 'danger', inA(lt, L[2] + .3), 1);
      over += note('With a checker: 4.4x', 'mint', inA(lt, L[2] + 2.6), 2);
      over += note('Step-by-step work: one agent wins', 'violet', inA(lt, L[3] + .3), 3);
      over += rail('Add a team only for parallel work, with a checker', 'sand', inA(lt, L[4] + 1.2), 1);
      var pk = ride(Lk.l1.pts, lt, L[2] + .2, 1.0, 'poison', true) + ride(Lk.l2.pts, lt, L[2] + .5, 1.0, 'poison', true) +
        ride(Lk.c1.pts, lt, L[2] + 2.8, 1.0, 'poison') + ride(Lk.c2.pts, lt, L[2] + 3.1, 1.0, 'back');
      return { links: joined(Lk, { c1: inA(lt, L[2] + 2.4), c2: inA(lt, L[2] + 2.4) }), ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var g = onePath(lt, L, { all: true, open: true, hi: { agent: lt < L[1], pay: lt >= L[1] && lt < L[2], srv: lt >= L[1] && lt < L[2], log: lt >= L[1] && lt < L[2] } });
      var over = g.over;
      over += note('MCP serves the tools', 'violet', inA(lt, L[0] + 1.2), 0);
      over += note('One agent runs the flow', 'violet', inA(lt, L[0] + 2.6), 1);
      over += note('The gate waits for the yes', 'mint', inA(lt, L[1] + .3), 2);
      over += note('Temporal keeps the run alive', 'mint', inA(lt, L[1] + 2), 3);
      over += note('The log proves what happened', 'mint', inA(lt, L[1] + 3.6), 4);
      over += rail('A team adds parts, not trust in the model', 'sand', inA(lt, L[2]));
      over += rail('Next: Tracing, every step', 'ink', inA(lt, L[3]), 1);
      var pk = ride(g.Lk.ag.pts, lt, L[1] + .3, .9, 'req') + ride(g.Lk.gp.pts, lt, L[1] + 1.2, .9, 'write') + ride(g.Lk.gl.pts, lt, L[1] + 2.1, .9, 'write');
      return { links: g.links, ents: g.ents, packets: pk, over: over };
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

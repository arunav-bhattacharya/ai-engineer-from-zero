/* House 3D frames for "Beyond one agent" (w00-beyond).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. Every scene is iso.
   The agent: a bot with three tools, one on -U(6), one on -V(6), one on +V(6). The chat app mirrors it on the right.
   MCP: the server in the middle; your agent -U(12), a chat app +V(12), any MCP app -V(8), your tools +U(12).
   The framework: your app -V(14)-> the model, the log on that line, and the four parts round your app.
   The team: a lead with three workers on +V(8), +U(8) and -V(8), each with a brief beside it. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', glue: 'The same tools, in every app', mcp: 'One plug: MCP', limit: 'What MCP does not do',
    frame: 'The framework', team: 'A team of new hires', evidence: 'Does a team win?', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function loop(pts, lt, t0, t1, dur, kind, back) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -152 : -184), text: text, tone: tone }), a); }
  function chat(x, y, text, from, a, o) { return fade(Say(Object.assign({ x: x, y: y, text: text, from: from, tail: from === 'bot' ? 'tl' : 'bl', max: 150 }, o || {})), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  var at = function (L, k, f) { return L[k] + (L[k + 1] - L[k]) * f; };
  var RX = 262, RY = [-14, 20, 54, 88];

  // the agent and its three tools (left), and the chat app with copies of them (right)
  var Q = { bot: G.person(-224, 28), t: [G.tool(-308, -14), G.tool(-308, 70), G.tool(-140, -14)],
    app: G.app(196, 28), c: [G.tool(280, -14), G.tool(280, 70), G.tool(112, -14)] };
  var TOOLS = ['Payments', 'Refunds', 'Receipts'];
  // the three requests
  var R = { app: G.app(84, -112), mate: G.person(196, 0), boss: G.person(308, 112) };
  // MCP: the server in the middle
  var M = { srv: G.socket(0, 42, 3), bot: G.person(-168, -42), chat: G.app(168, -42), any: G.app(-112, 98), tools: G.tool(168, 126),
    gate: G.gate(84, 84), llm: G.model(-280, 14) };
  // the framework round your app
  var F = { app: G.app(-112, 42), llm: G.model(98, -63), log: G.docs(14, -21),
    tool: G.tool(-210, -7), state: G.ledger(-210, 91), gate: G.gate(-14, 91), trace: G.receipt(-308, -42) };
  // the team
  var T = { lead: G.person(-84, 14), w: [G.person(28, -42), G.person(28, 70), G.person(-196, 70)], b: [G.docs(84, -42), G.docs(84, 70), G.docs(-252, 70)] };
  // the evidence: a research team on the left, a planning chain on the right, the token cost under the team
  var E = { lead: G.person(-252, -42), w: [G.person(-168, -84), G.person(-168, 0), G.person(-336, 0)],
    chain: [G.person(84, -56), G.person(168, -14), G.person(252, 28)], chat: G.coins(-308, 112, 1), team: G.coins(-196, 112, 2) };
  // the moral: three steps up, side by side
  var O = { srv: G.socket(-224, -28, 3), app: G.app(0, -28), lead: G.person(210, -49), w: [G.person(280, -14), G.person(140, -14)] };

  // the agent with its tools; o: hi (light the tools), mat (tool colour), names (tool names), glue (0..6 glue pills shown)
  function cluster(lt, host, tools, o) {
    o = o || {};
    var ks = tools.map(function (t) { return D.Connect(host, t, { variant: 'solid' }); });
    var ents = tools.map(function (t) { return D.Tool({ x: t.x, y: t.y, mat: o.mat, highlight: o.hi }); }).join('');
    var over = o.names ? tools.map(function (t, i) { return name(t, TOOLS[i], null, o.hi ? 'mint' : 'plain'); }).join('') : '';
    if (o.glue) ks.forEach(function (k, i) { var m = G.pathMid(k.pts); over += pill(m[0], m[1] - 2, 'glue', 'sand', o.glue[i]); });
    return { links: ks.map(function (k) { return k.svg; }).join(''), ents: ents, over: over, ks: ks };
  }
  function agent(o, hi, face) { return D.Person({ x: o.x, y: o.y, role: 'bot', face: face || 'right', highlight: hi }); }

  var S = {
    ask: function (lt, L) {
      var c = cluster(lt, Q.bot, Q.t, { names: true, hi: lt < L[1] });
      var ents = c.ents + agent(Q.bot, lt < L[1]);
      var a1 = inA(lt, at(L, 1, .18)), a2 = inA(lt, at(L, 1, .45)), a3 = inA(lt, at(L, 1, .64));
      ents += fade(D.App({ x: R.app.x, y: R.app.y, highlight: lt >= at(L, 1, .18) && lt < at(L, 1, .45) }), a1) +
        fade(D.Person({ x: R.mate.x, y: R.mate.y, role: 'engineer', face: 'left', highlight: lt >= at(L, 1, .45) && lt < at(L, 1, .64) }), a2) +
        fade(D.Person({ x: R.boss.x, y: R.boss.y, role: 'person', face: 'left', highlight: lt >= at(L, 1, .64) && lt < L[2] }), a3);
      var over = c.over + name(Q.bot, 'Your agent', 'user', lt < L[1] ? 'mint' : 'plain') +
        fade(name(R.app, 'Another app: the same tools?', null, 'sand'), a1) + fade(name(R.mate, 'A teammate: a framework?', 'user', 'sand'), a2) +
        fade(name(R.boss, 'Your manager: a team?', 'user', 'sand'), a3);
      over += rail('your agent: payment questions, three tools', 'mint', inA(lt, L[0] + .3), 0);
      over += rail('Each one: the next step up?', 'ink', inA(lt, L[2]), 2);
      var pk = c.ks.map(function (k, i) { return loop(k.pts, lt, L[0] + .6 + i * .5, L[1], 1, 'msg'); }).join('');
      return { links: c.links, ents: ents, packets: pk, over: over };
    },
    glue: function (lt, L) {
      var g0 = at(L, 1, .5), gs = function (i) { return inA(lt, g0 + i * (L[2] - g0) / 6); };
      var left = cluster(lt, Q.bot, Q.t, { hi: lt < L[1], glue: [gs(0), gs(1), gs(2)] });
      var right = cluster(lt, Q.app, Q.c, { mat: 'orange', hi: lt >= L[1] && lt < L[2], glue: [gs(3), gs(4), gs(5)] });
      var ra = inA(lt, L[1]), wish = lt >= L[3];
      var ents = left.ents + agent(Q.bot, false) + fade(right.ents + D.App({ x: Q.app.x, y: Q.app.y, highlight: lt >= L[1] && lt < L[2] }), ra);
      var over = left.over + name(Q.bot, 'Your agent', 'user') + fade(right.over + name(Q.app, 'Chat app', null, lt >= L[1] && lt < L[2] ? 'mint' : 'plain'), ra);
      over += rail('the tool code lives inside your agent', 'violet', span(lt, L[0] + .4, L[1]), 0);
      over += rail('copy the code, and write glue for each tool', 'sand', span(lt, L[1] + .4, L[3]), 0);
      over += rail('2 apps × 3 tools = 6 pieces of glue', 'danger', inA(lt, L[2]), 1);
      over += pill(0, 154, 'each new app: 3 more', 'danger', inA(lt, at(L, 2, .55)));
      over += rail('the wish: write the tools once, plug them into any app', 'mint', inA(lt, L[3]), 2);
      var pk = wish ? '' : right.ks.map(function (k, i) { return loop(k.pts, lt, L[1] + .8 + i * .4, L[3], 1, 'write'); }).join('');
      return { links: left.links + (lt >= L[1] ? right.links : ''), ents: ents, packets: pk, over: over };
    },
    mcp: function (lt, L) { return mcpScene(lt, L, false); },
    limit: function (lt, L) { return mcpScene(lt, L, true); },
    frame: function (lt, L) {
      var parts = [{ o: F.tool, n: 'Tool loop', f: .44 }, { o: F.state, n: 'State between turns', f: .61 }, { o: F.gate, n: 'Approval pauses', f: .78 }, { o: F.trace, n: 'Tracing', f: .94 }];
      var hide = lt >= L[2] && lt < L[3], log = lt >= L[3];
      var k = log ? { a: D.Connect(F.app, F.log, { variant: 'solid' }), b: D.Connect(F.log, F.llm, { variant: 'solid', heads: 'both' }) } : { a: D.Connect(F.app, F.llm, { variant: hide ? 'dashed' : 'solid', heads: 'both' }) };
      var ents = D.App({ x: F.app.x, y: F.app.y, highlight: lt < L[1] }) + D.Model({ x: F.llm.x, y: F.llm.y, mat: 'blue' });
      var over = name(F.app, 'Your app', null, lt < L[1] ? 'mint' : 'plain') + name(F.llm, 'The model');
      parts.forEach(function (p, i) {
        var a = inA(lt, at(L, 1, p.f) - .2), on = lt >= at(L, 1, p.f) - .2 && lt < L[2];
        var o = p.o, e = i === 0 ? D.Tool({ x: o.x, y: o.y, highlight: on }) : i === 1 ? D.Ledger({ x: o.x, y: o.y, rows: 5, highlight: on }) :
          i === 2 ? D.Gate({ x: o.x, y: o.y, state: 'open', highlight: on }) : D.Receipt({ x: o.x, y: o.y, highlight: on });
        ents += fade(e, a); over += fade(name(o, p.n, null, on ? 'violet' : 'plain'), a);
      });
      if (log) { ents += fade(D.Docs({ x: F.log.x, y: F.log.y, count: 3, highlight: true }), inA(lt, L[3] + .2)); over += pill(F.log.x + 76, F.log.y + 46, 'The exact request, logged', 'mint', inA(lt, L[3] + .2)); }
      over += chat(-262, -118, 'Why write our own loop? A library has it all.', 'person', span(lt, L[0] + .8, L[1] + 1));
      over += rail('an agent framework packages these parts', 'violet', inA(lt, L[1]), 0);
      over += rail('the catch: it can hide the prompts and the responses', 'danger', span(lt, L[2], L[3]), 1);
      over += rail('before you depend on it, log the exact request', 'mint', inA(lt, at(L, 3, .4)), 1);
      over += rail('Anthropic: start with direct calls to the model API', 'sand', inA(lt, L[3] + .3), 2);
      var pk = '';
      if (!log) pk = hide ? '' : loop(k.a.pts, lt, L[0] + .5, L[2], 1.2, 'msg');
      else pk = loop(k.a.pts, lt, L[3] + .5, 1e9, 1, 'msg') + loop(k.b.pts, lt, L[3] + 1.2, 1e9, 1, 'msg');
      if (hide) pk += fade(loop(k.a.pts, lt, L[2] + .3, L[3], 1.2, 'msg'), .25);
      return { links: k.a.svg + (k.b ? k.b.svg : ''), ents: ents, packets: pk, over: over };
    },
    team: function (lt, L) {
      var map = lt >= L[3], role = map ? 'bot' : null;
      var ks = T.w.map(function (w) { return D.Connect(T.lead, w, { variant: 'solid', heads: 'both' }); });
      var wa = inA(lt, at(L, 0, .45)), ba = inA(lt, at(L, 1, .45));
      var ents = D.Person({ x: T.lead.x, y: T.lead.y, role: role || 'person', face: 'right', highlight: lt >= L[1] && lt < L[2] || map });
      T.w.forEach(function (w, i) {
        ents += fade(D.Person({ x: w.x, y: w.y, role: role || 'student', face: i === 2 ? 'left' : 'right', highlight: lt >= L[2] && lt < L[3] }), wa);
        ents += fade(D.Docs({ x: T.b[i].x, y: T.b[i].y, count: 1, highlight: lt >= L[2] && lt < L[3] }), ba);
      });
      var over = name(T.lead, map ? 'Lead agent' : 'Manager', 'user', map ? 'violet' : 'plain');
      T.w.forEach(function (w) { over += fade(name(w, map ? 'Worker agent' : 'New hire', 'user', map ? 'violet' : 'plain'), wa); });
      over += rail('the new hire again, with three more', 'sand', inA(lt, L[0] + .3), 0);
      over += rail('split the work · a short brief each · combine the results', 'sand', inA(lt, L[1] + .3), 1);
      over += pill(RX, RY[0], 'each sees only its own brief', 'mint', inA(lt, L[2] + .3));
      over += pill(RX, RY[1], 'a clean desk: a small context', 'mint', inA(lt, at(L, 2, .4)));
      over += pill(RX, RY[2], 'nobody sees what the others decided', 'danger', inA(lt, at(L, 2, .65)));
      over += rail('manager = lead agent · new hire = worker agent', 'violet', inA(lt, at(L, 3, .2)), 2);
      over += pill(RX, RY[3] + 34, 'own brief = own context', 'violet', inA(lt, at(L, 3, .6)));
      var pk = ks.map(function (k, i) { return ride(k.pts, lt, L[1] + .4 + i * .3, 1, 'msg'); }).join('') +
        ks.map(function (k, i) { return ride(k.pts, lt, at(L, 1, .75) + i * .3, 1, 'back', true); }).join('');
      return { links: lt >= L[1] ? ks.map(function (k) { return k.svg; }).join('') : '', ents: ents, packets: pk, over: over };
    },
    evidence: function (lt, L) {
      var res = lt >= L[1] && lt < L[2], cost = lt >= L[2], plan = lt >= L[3];
      var ks = E.w.map(function (w) { return D.Connect(E.lead, w, { variant: 'solid', heads: 'both' }); });
      var cs = [D.Connect(E.chain[0], E.chain[1], { variant: 'solid' }), D.Connect(E.chain[1], E.chain[2], { variant: 'solid' })];
      var ents = agent(E.lead, res, 'right') + E.w.map(function (w, i) { return D.Person({ x: w.x, y: w.y, role: 'bot', face: i === 2 ? 'left' : 'right', highlight: res }); }).join('');
      ents += E.chain.map(function (w) { return D.Person({ x: w.x, y: w.y, role: 'bot', face: 'right', highlight: plan }); }).join('');
      ents += fade(D.Coins({ x: E.chat.x, y: E.chat.y, stacks: [1] }) + D.Coins({ x: E.team.x, y: E.team.y, stacks: [8, 7], highlight: cost && !plan }), inA(lt, L[2]));
      var over = pill(-252, 70, 'Research: the parts run in parallel', res ? 'mint' : 'plain', 1);
      over += pill(168, 112, 'Planning: each step needs the last', plan ? 'danger' : 'plain', 1);
      over += fade(pill(-308, 166, 'a chat: 1×', 'plain', 1) + pill(-196, 166, 'the team: about 15×', 'danger', 1), inA(lt, L[2] + .3));
      over += rail('Does a team beat one agent?', 'ink', inA(lt, L[0] + .2), 0);
      over += rail('Anthropic: a research team beat one agent by about 90%', 'mint', span(lt, L[1] + .4, L[3]), 1);
      over += rail('Google: on planning, every team did worse than one agent', 'danger', inA(lt, L[3] + .4), 1);
      var pk = ks.map(function (k) { return loop(k.pts, lt, L[1] + .3, L[2] + .5, 1, 'msg'); }).join('') +
        (plan ? loop(cs[0].pts, lt, L[3] + .3, 1e9, 1.1, 'msg') + loop(cs[1].pts, lt, L[3] + 1.5, 1e9, 1.1, 'msg') : '');
      return { links: ks.map(function (k) { return k.svg; }).join('') + cs[0].svg + cs[1].svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var m1 = lt >= L[1] && lt < L[2], m2 = lt >= L[2] && lt < L[3];
      var ks = O.w.map(function (w) { return D.Connect(O.lead, w, { variant: 'solid', heads: 'both' }); });
      var ents = D.Socket({ x: O.srv.x, y: O.srv.y, ports: 3, plugged: [0, 1, 2], highlight: m1 && lt < at(L, 1, .5) }) +
        D.App({ x: O.app.x, y: O.app.y, highlight: m1 && lt >= at(L, 1, .5) }) +
        agent(O.lead, m2, 'right') + O.w.map(function (w, i) { return D.Person({ x: w.x, y: w.y, role: 'bot', face: i ? 'left' : 'right', highlight: m2 }); }).join('');
      var y0 = G.under(O.srv), y1 = G.under(O.app), y2 = G.under(O.w[0]);
      var over = pill(O.srv.x, y0, 'MCP: share your tools', 'plain', 1) + pill(O.app.x, y1, 'Framework: less code', 'plain', 1) + pill(O.lead.x, y2, 'Agent team: parallel work', 'plain', 1);
      over += pill(O.srv.x, y0 + 28, 'price: your code still checks', 'danger', inA(lt, L[1] + .4));
      over += pill(O.app.x, y1 + 28, 'price: log what it sends', 'danger', inA(lt, at(L, 1, .55)));
      over += pill(O.lead.x, y2 + 28, 'only when the parts stand alone', 'danger', inA(lt, L[2] + .3));
      over += rail('each step up has a price', 'ink', inA(lt, L[0] + .3), 0);
      over += rail('later: What MCP is · Frameworks tour · Multi-agent setups', 'sand', inA(lt, L[3] + .3), 1);
      over += rail('next: production, when real users arrive', 'sand', inA(lt, L[4]), 2);
      var pk = m2 ? ks.map(function (k, i) { return loop(k.pts, lt, L[2] + .3 + i * .3, L[3], 1, 'msg'); }).join('') : '';
      return { links: ks.map(function (k) { return k.svg; }).join(''), ents: ents, packets: pk, over: over };
    }
  };

  // MCP and its limit share one picture; lim adds the check in your code and the model that reads the tool descriptions
  function mcpScene(lt, L, lim) {
    var any = lim ? 1 : inA(lt, L[1]), gate = lim && lt >= L[1], llm = lim && lt >= L[2];
    var k = { bot: D.Connect(M.bot, M.srv, { variant: 'solid', heads: 'both' }), chat: D.Connect(M.chat, M.srv, { variant: 'solid', heads: 'both' }),
      any: D.Connect(M.any, M.srv, { variant: 'solid', heads: 'both' }) };
    if (gate) { k.sg = D.Connect(M.srv, M.gate, { variant: 'solid' }); k.gt = D.Connect(M.gate, M.tools, { variant: 'solid' }); }
    else k.st = D.Connect(M.srv, M.tools, { variant: 'solid', heads: 'both' });
    if (llm) k.lm = D.Connect(M.bot, M.llm, { variant: 'solid' });
    var hiS = !lim ? lt < L[1] : lt < L[1];
    var ents = D.Socket({ x: M.srv.x, y: M.srv.y, ports: 3, plugged: lt >= L[1] || lim ? [0, 1, 2] : [0, 1], highlight: hiS }) +
      D.Tool({ x: M.tools.x, y: M.tools.y, highlight: !lim && lt >= L[1] && lt < L[2] }) +
      agent(M.bot, llm, 'right') + D.App({ x: M.chat.x, y: M.chat.y }) + fade(D.App({ x: M.any.x, y: M.any.y }), any);
    if (gate) ents += D.Gate({ x: M.gate.x, y: M.gate.y, state: lt >= at(L, 1, .55) ? 'open' : 'closed', highlight: lt < L[2] });
    if (llm) ents += fade(D.Model({ x: M.llm.x, y: M.llm.y, mat: 'blue', highlight: true, glow: true }), inA(lt, L[2]));
    var over = name(M.srv, 'MCP server', null, hiS ? 'mint' : 'plain') + name(M.tools, 'Your tools') + name(M.bot, 'Your agent', 'user') +
      name(M.chat, 'Chat app') + fade(name(M.any, 'Any MCP app'), any);
    if (gate) over += P({ x: M.gate.x - 36, y: G.under(M.gate), text: 'Your check, in code', tone: lt < L[2] ? 'mint' : 'plain' });
    if (llm) over += fade(name(M.llm, 'The model'), inA(lt, L[2]));
    if (!lim) {
      over += rail('MCP: the Model Context Protocol', 'ink', inA(lt, L[0] + .3), 0);
      over += rail('one server: any MCP app can find the tools and call them', 'mint', inA(lt, at(L, 1, .35)), 1);
      over += rail('its docs: a USB-C port for AI apps', 'sand', inA(lt, L[2] + .3), 2);
    } else {
      over += rail('MCP only moves messages', 'ink', span(lt, L[0] + .2, L[2]), 0);
      over += rail('its spec: no security at the protocol level', 'danger', span(lt, at(L, 0, .4), L[1]), 1);
      over += rail('the permission checks: still in your code', 'mint', span(lt, L[1] + .3, L[2]), 1);
      over += rail('tool descriptions go into the context of your model', 'danger', inA(lt, L[2] + .2), 0);
      over += rail('check who publishes a server before you connect it', 'mint', inA(lt, at(L, 2, .55)), 1);
    }
    var pk = '';
    if (!lim) {
      if (lt >= L[1]) pk = loop(k.chat.pts, lt, at(L, 1, .3), 1e9, 1.1, 'msg') + loop(k.bot.pts, lt, at(L, 1, .3) + .6, 1e9, 1.1, 'msg') +
        loop(k.any.pts, lt, at(L, 1, .3) + 1.2, 1e9, 1.1, 'msg') + loop(k.st.pts, lt, at(L, 1, .3) + 1.1, 1e9, 1.1, 'mine');
    } else {
      if (gate && !llm) pk = loop(k.sg.pts, lt, L[1] + .3, L[2], 1, 'msg') + (lt >= at(L, 1, .55) ? loop(k.gt.pts, lt, at(L, 1, .55) + .3, L[2], 1, 'msg') : '');
      if (!gate) pk = loop(k.bot.pts, lt, L[0] + .3, L[1], 1.1, 'msg') + loop(k.st.pts, lt, L[0] + .9, L[1], 1.1, 'msg');
      if (llm) pk = loop(k.bot.pts, lt, L[2] + .3, 1e9, 1.4, 'poison', true) + loop(k.lm.pts, lt, L[2] + 1.6, 1e9, 1.1, 'poison');
    }
    var links = k.bot.svg + k.chat.svg + (any ? k.any.svg : '') + (gate ? k.sg.svg + k.gt.svg : k.st.svg) + (llm ? k.lm.svg : '');
    return { links: links, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    L.push(s.end - s.start);
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big'); if (big) big.innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

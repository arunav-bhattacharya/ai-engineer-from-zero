/* House 3D frames for "Your agent as a LangGraph graph" (w08d9-graph).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', file: 'The case file', graph: 'The graph', pause: 'Make a guess',
    guard: 'The guardrails', hidden: 'What it hides', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var span = function (lt, t0, t1) { return inA(lt, t0) * (t1 == null || lt < t1 ? 1 : 0); };
  function chat(text, tone, a) { return fade(Say({ x: -200, y: -150, text: text, tone: tone, tail: 'bl', max: 240 }), a); }
  function pill(at, text, tone, a) { return fade(P({ x: at.x, y: at.y, text: text, tone: tone }), a); }

  // the agent node where two axis lines cross: the customer 12 cells up -U with route halfway (6), tools 7 along V,
  // approve 7 along U (it reaches tools with one bend), check 7 along -V; the checkpointer stands below the graph
  var Sy = { user: G.person(-224, -84), route: G.signpost(-140, -42), agent: G.model(-56, 0), tools: G.tool(42, -49),
    approve: G.gate(42, 49), check: G.funnel(-154, 49), ck: G.ledger(-56, 112) };
  // the analogy on the same nodes: three desks, the supervisor's tray, and the archive of photocopies
  var Ds = { d1: G.person(-140, -42), d2: G.person(-56, 0), d3: G.person(42, -49), tray: G.trays(42, 49), arch: G.vault(-56, 112) };
  var USER_NAME = { x: -288, y: -64 }, ROUTE_NAME = { x: -212, y: -4 };
  var TOP = { x: 60, y: -188 }, RX = 272, RY = -60, LOW = { x: 40, y: 206 };
  var R = function (i) { return { x: RX, y: RY + i * 32 }; };
  var PAY = 'Pay my power bill in full today.';

  // the graph floor; o: old (hand-written loop, no checkpointer), lost (all dim), rows (checkpoints), gate ('closed' | 'open'), hi {...}
  function floor(lt, o) {
    o = o || {}; var hi = o.hi || {}, dim = !!o.lost;
    var ur = D.Connect(Sy.user, Sy.route, { heads: 'end' }), ra = D.Connect(Sy.route, Sy.agent, { heads: 'end' }),
      at = D.Connect(Sy.agent, Sy.tools, { heads: 'both' }), ap = D.Connect(Sy.agent, Sy.approve, { heads: 'end' }),
      pt = D.Connect(Sy.approve, Sy.tools, { heads: 'end', prefer: 'V' }), ac = D.Connect(Sy.agent, Sy.check, { heads: 'end' });
    var links = fade(ur.svg + ra.svg + at.svg + ap.svg + pt.svg + ac.svg, dim ? .35 : 1);
    var rows = o.rows || 0;
    var ents = (!o.old && rows ? D.Ledger({ x: Sy.ck.x, y: Sy.ck.y, rows: Math.min(rows, 6), fresh: !!o.fresh, highlight: hi.ck }) : '') +
      D.Gate({ x: Sy.approve.x, y: Sy.approve.y, state: o.gate || 'closed', highlight: hi.approve, dim: dim }) +
      D.Tool({ x: Sy.tools.x, y: Sy.tools.y, highlight: hi.tools, dim: dim }) +
      D.Funnel({ x: Sy.check.x, y: Sy.check.y, in: 3, out: 1, highlight: hi.check, dim: dim }) +
      D.Signpost({ x: Sy.route.x, y: Sy.route.y, highlight: hi.route, dim: dim, arms: [{ dir: 'V', label: 'direct' }, { dir: '-V', label: 'docs' }, { dir: 'U', label: 'account', on: !!o.account }] }) +
      D.Model({ x: Sy.agent.x, y: Sy.agent.y, highlight: hi.agent, glow: hi.agent, dim: dim }) +
      D.Person({ x: Sy.user.x, y: Sy.user.y, role: 'customer', face: 'right', highlight: hi.user });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = P({ x: USER_NAME.x, y: USER_NAME.y, text: 'Customer', icon: 'user', tone: tone('user') }) +
      P({ x: ROUTE_NAME.x, y: ROUTE_NAME.y, text: 'route', tone: hi.route ? 'violet' : 'plain' }) +
      name(Sy.agent, o.old ? 'Your own loop' : 'agent', 'zap', tone('agent')) + name(Sy.tools, 'tools', null, tone('tools')) +
      name(Sy.approve, 'approve', null, hi.approve ? (o.gate === 'open' ? 'mint' : 'danger') : 'plain') + name(Sy.check, 'check', null, tone('check'));
    if (!o.old && rows) over += name(Sy.ck, 'Checkpointer: thread t7', 'database', tone('ck'));
    return { links: links, ents: ents, over: over, ur: ur, ra: ra, at: at, ap: ap, pt: pt, ac: ac };
  }
  function out(F, pk, over) { return { links: F.links, ents: F.ents, packets: pk || '', over: F.over + (over || '') }; }
  function inbound(F, lt, t0, kind) { return ride(F.ur.pts, lt, t0, .8, kind || 'req') + ride(F.ra.pts, lt, t0 + .8, .8, kind || 'req'); }

  var S = {
    ask: function (lt, L) {
      var lost = lt >= L[1];
      var F = floor(lt, { old: true, lost: lost, account: !lost, hi: { approve: lt >= L[0] + 2.2 && lt < L[1], user: lt >= L[2] } });
      var over = chat(PAY, 'ask', span(lt, L[0] + .2, L[1]));
      over += pill(R(0), 'the agent waits for a yes', 'sand', inA(lt, L[0] + 2.2));
      over += pill(R(1), 'a deploy restarts the server', 'danger', inA(lt, L[0] + 5.0));
      over += pill(R(2), 'the chat was a Python list', 'sand', inA(lt, L[1] + .4));
      over += pill(R(3), 'the list is gone · the request too', 'danger', inA(lt, L[1] + 3.0));
      over += pill(LOW, 'how does an agent wait for a person, across a restart?', 'ink', inA(lt, L[2]));
      var pk = inbound(F, lt, L[0] + .4) + ride(F.ap.pts, lt, L[0] + 2.0, .9, 'msg');
      return out(F, pk, over);
    },
    file: function (lt, L) {
      var a12 = D.Connect(Ds.d1, Ds.d2, { heads: 'end' }), a23 = D.Connect(Ds.d2, Ds.d3, { heads: 'end' }), a2t = D.Connect(Ds.d2, Ds.tray, { heads: 'end' });
      var aE = inA(lt, L[1]), aC = inA(lt, L[2]), aT = inA(lt, L[3]);
      var links = fade(a12.svg + a23.svg, .35 + .65 * aE) + fade(a2t.svg, aT);
      var copies = lt < L[2] + 1.0 ? 0 : lt < L[2] + 2.4 ? 1 : lt < L[2] + 3.8 ? 2 : 3;
      var ents = fade(D.Vault({ x: Ds.arch.x, y: Ds.arch.y, highlight: lt >= L[2] && lt < L[3] }), aC) +
        fade(D.Trays({ x: Ds.tray.x, y: Ds.tray.y, bins: [{ n: lt >= L[3] + 1.6 ? 1 : 0, hit: lt >= L[3] + 1.6 }, { n: 0 }, { n: 0 }], highlight: lt >= L[3] + 1.6 }), aT) +
        D.Person({ x: Ds.d3.x, y: Ds.d3.y, role: 'agent', face: 'left' }) +
        D.Person({ x: Ds.d2.x, y: Ds.d2.y, role: 'agent', face: 'right', highlight: lt >= L[0] + 2.0 && lt < L[1] }) +
        D.Person({ x: Ds.d1.x, y: Ds.d1.y, role: 'agent', face: 'right' });
      var over = name(Ds.d1, 'Desk 1', 'user') + name(Ds.d2, 'Desk 2', 'user', lt >= L[0] + 2.0 && lt < L[1] ? 'mint' : 'plain') + name(Ds.d3, 'Desk 3', 'user') +
        fade(name(Ds.arch, copies ? 'Copies: case 7 · ' + copies : 'Copies, by case number', 'database', lt >= L[2] && lt < L[3] ? 'mint' : 'plain'), aC) +
        fade(name(Ds.tray, 'Supervisor’s tray', null, lt >= L[3] + 1.6 ? 'danger' : 'plain'), aT);
      over += pill(TOP, 'a case file moves between desks', 'sand', inA(lt, L[0]));
      over += pill(R(0), 'the file = the state', 'violet', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'each desk = a node', 'violet', inA(lt, L[0] + 4.4));
      over += pill(R(2), 'routing slips = the edges', 'violet', inA(lt, L[1]));
      over += pill(R(3), 'photocopies = the checkpointer', 'violet', inA(lt, L[2] + 3.6));
      over += pill(R(4), 'case number = the thread ID', 'violet', inA(lt, L[2] + 5.4));
      over += pill(LOW, 'the tray = an interrupt', 'ink', inA(lt, L[3] + 3.0));
      var pk = ride(a12.pts, lt, L[0] + .8, .9, 'mine') + ride(a23.pts, lt, L[0] + 2.6, .9, 'mine') + ride(a12.pts, lt, L[1] + .6, .9, 'mine') +
        ride(a23.pts, lt, L[2] + .3, .9, 'mine') + ride(a2t.pts, lt, L[3] + .6, 1.0, 'mine');
      return { links: links, ents: ents, packets: pk, over: over };
    },
    graph: function (lt, L) {
      var hiAt = function (t0, t1) { return lt >= t0 && lt < t1; };
      var F = floor(lt, { rows: 2, hi: { route: hiAt(L[1], L[1] + 1.8), agent: hiAt(L[1] + 1.8, L[1] + 3.6), tools: hiAt(L[1] + 3.6, L[2]),
        approve: hiAt(L[2], L[2] + 2.4), check: lt >= L[2] + 2.4 } });
      var over = pill(TOP, 'your agent as a LangGraph graph', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), '5 nodes, from your own code', 'mint', inA(lt, L[0] + 3.0));
      over += pill(R(1), 'route: labels the message', 'violet', inA(lt, L[1]));
      over += pill(R(2), 'agent: calls the model', 'violet', inA(lt, L[1] + 1.8));
      over += pill(R(3), 'tools: runs each tool call', 'violet', inA(lt, L[1] + 3.6));
      over += pill(R(4), 'approve: waits for a person', 'violet', inA(lt, L[2]));
      over += pill(LOW, 'check: the sufficiency check and gate 2, before a reply leaves', 'violet', inA(lt, L[2] + 2.4));
      var pk = inbound(F, lt, L[1] + .2) + ride(F.at.pts, lt, L[1] + 3.6, .8, 'msg') + ride(F.at.pts, lt, L[1] + 4.4, .8, 'back', true) +
        ride(F.ap.pts, lt, L[2] + .3, .9, 'msg') + ride(F.ac.pts, lt, L[2] + 2.6, .9, 'msg');
      return out(F, pk, over);
    },
    pause: function (lt, L) {
      var open = lt >= L[3] + 2.4, rows = lt < L[0] + 3.0 ? 3 : lt < L[1] + .6 ? 4 : 5;
      var F = floor(lt, { rows: rows, fresh: lt >= L[1] && lt < L[1] + 2.0, gate: open ? 'open' : 'closed', account: true,
        hi: { approve: lt >= L[0] + 2.0 && lt < L[1] || lt >= L[3], ck: lt >= L[1] && lt < L[2] } });
      var over = chat(PAY, 'ask', span(lt, L[0] + .2, L[1] + 4.0));
      over += chat('y', 'ask', span(lt, L[1] + 4.0, L[2]));
      over += pill(R(0), 'interrupt(): the graph stops', 'danger', inA(lt, L[0] + 2.4));
      over += pill(R(1), 'the state is saved', 'mint', inA(lt, L[1] + .2));
      over += pill(R(2), 'the server restarts', 'sand', inA(lt, L[1] + 2.0));
      over += pill(TOP, 'where does approve carry on from?', 'ink', inA(lt, L[2]));
      over += pill(R(3), 'the line after interrupt()?', 'sand', span(lt, L[2] + 2.4, L[3]));
      over += pill(R(3), 'from its first line', 'mint', inA(lt, L[3]));
      over += pill(LOW, 'LangGraph saves only between nodes, so approve runs again', 'violet', inA(lt, L[3] + 1.6));
      var pk = inbound(F, lt, L[0] + .2) + ride(F.ap.pts, lt, L[0] + 1.8, .9, 'msg') + ride(F.ur.pts, lt, L[1] + 4.2, .8, 'req') + ride(F.ra.pts, lt, L[1] + 5.0, .8, 'req') +
        ride(F.ap.pts, lt, L[3] + 1.2, .9, 'msg');
      return out(F, pk, over);
    },
    guard: function (lt, L) {
      var F = floor(lt, { rows: 6, gate: 'open', account: lt < L[1], hi: { approve: lt < L[0] + 2.4, tools: lt >= L[0] + 2.4 && lt < L[1], check: lt >= L[1] && lt < L[2], agent: lt >= L[2] } });
      var over = pill(R(0), 'change nothing before the pause', 'violet', inA(lt, L[0] + .4));
      over += pill(R(1), 'the payment: later, in tools', 'mint', inA(lt, L[0] + 2.4));
      over += pill(R(2), 'stream drafts as drafts', 'sand', inA(lt, L[1] + 1.0));
      over += pill(R(3), 'set your own step limit', 'mint', inA(lt, L[2]));
      over += pill(R(4), 'the default: 10,007 steps', 'danger', inA(lt, L[2] + 2.4));
      var pk = ride(F.pt.pts, lt, L[0] + 2.4, 1.3, 'mine') + ride(F.at.pts, lt, L[1] + .4, .8, 'msg') + ride(F.ac.pts, lt, L[1] + 1.4, .9, 'msg') +
        ride(F.ac.pts, lt, L[1] + 3.2, .9, 'poison') +
        [0, 1, 2].map(function (k) { return ride(F.at.pts, lt, L[2] + .4 + k * 1.4, .7, 'msg') + ride(F.at.pts, lt, L[2] + 1.1 + k * 1.4, .7, 'back', true); }).join('');
      return out(F, pk, over);
    },
    hidden: function (lt, L) {
      var F = floor(lt, { rows: 6, hi: { agent: lt < L[1], ck: lt >= L[1] } });
      var over = pill(R(0), 'hidden: the exact request', 'danger', inA(lt, L[0] + 1.6));
      over += pill(R(1), 'hidden: the history grows', 'danger', inA(lt, L[1]));
      over += pill(R(2), 'turn on tracing to see it', 'violet', inA(lt, L[1] + 2.6));
      var pk = ride(F.at.pts, lt, L[0] + .4, .8, 'msg') + ride(F.at.pts, lt, L[0] + 1.2, .8, 'back', true) + inbound(F, lt, L[1] + .4, 'msg');
      return out(F, pk, over);
    },
    moral: function (lt, L) {
      var F = floor(lt, { rows: 6, gate: lt >= L[1] + 3.0 ? 'open' : 'closed', hi: { ck: lt < L[0] + 4.4, approve: lt >= L[0] + 4.4 && lt < L[2], tools: lt >= L[1] + 3.0 && lt < L[2] } });
      var over = pill(TOP, 'how does an agent wait for a person, across a restart?', 'ink', inA(lt, L[0] + .2));
      over += pill(R(0), 'a checkpointer saves each thread', 'mint', inA(lt, L[0] + 3.0));
      over += pill(R(1), 'interrupt() pauses the graph', 'violet', inA(lt, L[0] + 4.4));
      over += pill(R(2), 'resume: the node starts again', 'sand', inA(lt, L[1]));
      over += pill(R(3), 'the pause first, then the payment', 'mint', inA(lt, L[1] + 2.6));
      over += pill(LOW, 'Next: state, nodes and edges, up close', 'sand', inA(lt, L[2]));
      var pk = ride(F.ap.pts, lt, L[0] + 4.4, .9, 'msg') + ride(F.pt.pts, lt, L[1] + 3.0, 1.3, 'mine');
      return out(F, pk, over);
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 6.2); };
})();

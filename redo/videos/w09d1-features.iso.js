/* House 3D frames for "Tools, resources, prompts, and two transports" (w09d1-features).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of What MCP is: the host as an app, the MCP server as a power strip (socket), the model, the user as a person. The power strip comes back: stdio is the strip under your desk, Streamable HTTP the charging station in the lobby, behind a badge reader. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'What can a server offer?', tools: 'The model controls tools', resources: 'The app controls resources', prompts: 'The user controls prompts', button: 'Who presses the button', host: 'The host offers features too', roads: 'Two transports', strip: 'A strip, or a lobby station', stdout: 'On stdio, stdout is the protocol', pick: 'Pick by audience', moral: 'The moral' };
  var BLUE = '#a9c5e8', GREEN = '#b3d79f', ORANGE = '#f3b47f', VIOLET = '#cbbae6', RED = '#f2a7a0';
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone, dx) { return P({ x: o.x + (dx || 0), y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -150 : -184, text: text, tone: tone }), a); }
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  function say(x, y, text, a, tone, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone || 'ask', tail: tail || 'bl', max: 300 }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (1 - inA(lt, t1)); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
  function obj(s, i) {
    var p = s.at || POS[i], o = s.o || {}, out = OBJ[s.k][0](p[0], p[1], o), a = {};
    for (var q in o) a[q] = o[q]; a.x = p[0]; a.y = p[1]; if (s.hi) a.highlight = true;
    if (s.k === 'person' && !a.role) { a.role = 'person'; a.face = 'right'; }
    return { out: out, ent: OBJ[s.k][1](a), name: name(out, s.n, s.icon, s.tone, s.dx != null ? s.dx : (i === 1 ? -24 : 0)) };
  }
  function trio(lt, A, B, C, opt) {
    opt = opt || {}; var r = [A, B, C].map(obj);
    var l1 = D.Connect(r[0].out, r[1].out, {}), l2 = D.Connect(r[1].out, r[2].out, {});
    var pk = loop(l1.pts, lt, .3, 99, 1.3, opt.p1 || 'msg', false, 'rect') + loop(l2.pts, lt, 1, 99, 1.3, opt.p2 || 'mine', false, 'rect');
    return { links: l1.svg + l2.svg, ents: r[0].ent + r[1].ent + r[2].ent, packets: pk, over: r[0].name + r[1].name + r[2].name };
  }
  // bars(lt, T, bars, cap): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Host' }, { k: 'socket', n: 'MCP server', hi: true, o: { ports: 3 } }, { k: 'trays', n: 'Three kinds of things' });
      r.over += col(0, 'tools, resources, prompts', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(1, 'they look alike in a list', 'sand', inA(lt, f(0, 0.9)));
      r.over += col(3, 'who decides when?', 'violet', inA(lt, f(1, 0.6)));
      return r;
    },

    tools: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model', hi: true }, { k: 'app', n: 'Host' }, { k: 'tool', n: 'Tool: schedule a payment' });
      r.over += col(0, 'the model controls tools', 'violet', inA(lt, f(0, 0.15)));
      r.over += col(1, 'a tool is an action', 'plain', inA(lt, f(0, 0.45)));
      r.over += col(2, 'the model asks the host', 'mint', inA(lt, f(0, 0.85)));
      return r;
    },

    resources: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Host', hi: true }, { k: 'docs', n: 'Resource: refund policy' }, { k: 'model', n: 'The model' });
      r.over += col(0, 'the app controls resources', 'violet', inA(lt, f(0, 0.15)));
      r.over += col(1, 'a resource is data', 'plain', inA(lt, f(0, 0.45)));
      r.over += col(2, 'attached for a refunds chat', 'mint', inA(lt, f(0, 0.85)));
      return r;
    },

    prompts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'The user', hi: true }, { k: 'card', n: 'Prompt: a template' }, { k: 'app', n: 'Host' });
      r.over += col(0, 'the user controls prompts', 'violet', inA(lt, f(0, 0.15)));
      r.over += col(1, 'picked from a slash menu', 'plain', inA(lt, f(0, 0.55)));
      r.over += col(2, 'type / in the chat box', 'mint', inA(lt, f(0, 0.85)));
      return r;
    },

    button: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Model: tools' }, { k: 'app', n: 'App: resources', hi: true }, { k: 'person', n: 'User: prompts' });
      r.over += col(0, 'a resource is a read tool?', 'danger', inA(lt, f(0, 0.3)));
      r.over += col(1, 'who presses the button', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(3, 'tools: like POST', 'plain', inA(lt, f(1, 0.35)));
      r.over += col(4, 'resources: like GET', 'plain', inA(lt, f(1, 0.6)));
      r.over += col(5, 'prompts: request templates', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    host: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'socket', n: 'MCP server', o: { ports: 3 } }, { k: 'app', n: 'Host', hi: true }, { k: 'person', n: 'The user' });
      r.over += col(0, 'elicitation: ask the user', 'violet', inA(lt, f(0, 0.4)));
      r.over += col(1, 'Pay $84.20?', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(3, 'roots, sampling, logging: old', 'sand', inA(lt, f(1, 0.3)));
      r.over += col(4, 'paths now go in arguments', 'plain', inA(lt, f(1, 0.55)));
      r.over += col(5, 'logs go to stderr', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    roads: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Host' }, { k: 'form', n: 'JSON-RPC message', hi: true, o: { lines: 2 } }, { k: 'socket', n: 'MCP server', o: { ports: 3 } });
      r.over += col(0, 'two transports', 'violet', inA(lt, f(0, 0.7)));
      r.over += col(1, 'stdio: a child process', 'plain', inA(lt, f(1, 0.3)));
      r.over += col(2, 'one message per line', 'plain', inA(lt, f(1, 0.7)));
      r.over += col(3, 'Streamable HTTP: one URL', 'plain', inA(lt, f(2, 0.3)));
      r.over += col(4, 'each message: an HTTP POST', 'plain', inA(lt, f(2, 0.65)));
      r.over += col(5, 'reply: whole or a stream', 'mint', inA(lt, f(2, 0.9)));
      return r;
    },

    strip: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'person', n: 'The whole team' } : { k: 'person', n: 'One user' }), (lt >= f(1, 0) ? { k: 'socket', n: 'Lobby charging station', hi: true, o: { ports: 3 } } : { k: 'socket', n: 'Strip under your desk', hi: true, o: { ports: 2 } }), (lt >= f(1, 0.5) ? { k: 'gate', n: 'Badge reader', o: { state: 'closed' } } : { k: 'gate', n: 'No door needed', o: { state: 'open' } }));
      r.over += col(0, 'stdio: one cord, one user', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'nobody else can reach it', 'mint', inA(lt, f(0, 0.9)));
      r.over += col(3, 'HTTP: the whole team', 'plain', inA(lt, f(1, 0.3)));
      r.over += col(4, 'badge = an OAuth login', 'violet', inA(lt, f(1, 0.85)));
      return r;
    },

    stdout: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'print("got here")', tone: 'sand' }, { k: 'form', n: 'stdout: the protocol', hi: true, o: { lines: 3 } }, { k: 'app', n: 'Host: unclear error' });
      r.over += col(0, 'stdout = the protocol', 'violet', inA(lt, f(0, 0.7)));
      r.over += col(2, 'debug text joins the stream', 'danger', inA(lt, f(1, 0.45)));
      r.over += col(3, 'the host fails', 'danger', inA(lt, f(1, 0.7)));
      r.over += col(4, 'log to stderr', 'mint', inA(lt, f(1, 0.95)), 'check');
      return r;
    },

    pick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your laptop' }, { k: 'scales', n: 'Pick by audience', hi: true }, { k: 'socket', n: 'Team server', o: { ports: 3 } });
      r.over += col(0, 'your laptop: stdio', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'a team shares it: HTTP', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(3, 'stdio: no network port', 'mint', inA(lt, f(1, 0.5)));
      r.over += col(4, 'local HTTP: needs a token', 'sand', inA(lt, f(1, 0.9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Model: a tool' }, { k: 'app', n: 'App: a resource', hi: true }, { k: 'person', n: 'User: a prompt' });
      r.over += col(0, 'the model picks a tool', 'mint', inA(lt, f(0, 0.2)), 'check');
      r.over += col(1, 'the app attaches a resource', 'mint', inA(lt, f(0, 0.35)), 'check');
      r.over += col(2, 'the user picks a prompt', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(3, 'two roads: stdio and HTTP', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(5, 'next: no sessions', 'plain', inA(lt, f(1, 0.5)));
      return r;
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

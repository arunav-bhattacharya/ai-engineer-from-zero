/* House 3D frames for "Test it, connect it, take it remote" (w09d2-connect).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build an MCP server: the host as an app, the bill-pay MCP server as a socket, the Week 8 tools as a tool, billpay.db as a table. The analogy is a taxi: take me home fails, a full street address works; the address maps to an absolute path. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'A failed connection', alone: 'Test the server alone', inspector: 'The MCP Inspector', guess: 'Works in your terminal', taxi: 'Take me home', fix: 'Absolute paths, then restart', code: 'Claude Code', list: 'The usual failures', remote: 'Take it remote', handle: 'A handle is not a password', moral: 'The moral' };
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
      var r = trio(lt, { k: 'app', n: 'Claude Desktop', hi: true }, { k: 'socket', n: 'billpay MCP server', o: { ports: 2 } }, { k: 'tool', n: 'Bill-pay tools' });
      r.over += col(0, 'the connection failed', 'danger', inA(lt, f(0, 0.75)));
      r.over += col(1, 'no details', 'sand', inA(lt, f(0, 0.95)));
      r.over += col(3, 'where do you look first?', 'violet', inA(lt, f(1, 0.7)));
      return r;
    },

    alone: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'mcp_check.py', hi: true }, { k: 'socket', n: 'billpay MCP server', o: { ports: 2 } }, { k: 'tool', n: 'Bill-pay tools' });
      r.over += col(0, 'a chat app: slow to debug', 'sand', inA(lt, f(0, 0.4)));
      r.over += col(1, 'test the server alone', 'mint', inA(lt, f(0, 0.85)));
      r.over += col(3, 'starts it over stdio', 'plain', inA(lt, f(1, 0.4)));
      r.over += col(4, 'lists the tools, calls one', 'mint', inA(lt, f(1, 0.85)), 'check');
      return r;
    },

    inspector: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'MCP Inspector', hi: true }, { k: 'socket', n: 'billpay MCP server', o: { ports: 2 } }, { k: 'tool', n: 'Bill-pay tools' });
      r.over += col(0, 'list and call by hand', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(2, 'keep it up to date', 'violet', inA(lt, f(1, 0.25)));
      r.over += col(3, 'an old version: a flaw', 'danger', inA(lt, f(1, 0.7)));
      return r;
    },

    guess: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'app', n: 'Claude Desktop', tone: 'sand' } : { k: 'app', n: 'Your terminal' }), { k: 'form', n: 'The start command', hi: true, o: { lines: 2 } }, { k: 'socket', n: 'billpay MCP server', o: { ports: 2 } });
      r.over += col(0, 'the command works here', 'mint', inA(lt, f(0, 0.45)));
      r.over += col(1, 'does it work in the app?', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(3, 'started from the Finder', 'sand', inA(lt, f(1, 0.35)));
      r.over += col(4, 'no path list, no repo folder', 'danger', inA(lt, f(1, 0.85)));
      return r;
    },

    taxi: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'app', n: 'Your shell' } : { k: 'person', n: 'You' }), (lt >= f(1, 0) ? { k: 'app', n: 'Claude Desktop', hi: true } : { k: 'person', n: 'A taxi driver', hi: true }), (lt >= f(0, 0.8) ? { k: 'signpost', n: 'Full street address' } : { k: 'signpost', n: 'Home?' }));
      r.over += col(0, 'take me home: where?', 'sand', inA(lt, f(0, 0.45)));
      r.over += col(1, 'give the full address', 'mint', inA(lt, f(0, 0.9)));
      r.over += col(3, 'address = absolute path', 'violet', inA(lt, f(1, 0.8)));
      r.over += col(4, 'a driver asks; the app fails', 'sand', inA(lt, f(2, 0.7)));
      return r;
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Absolute paths', o: { lines: 2 } }, { k: 'app', n: 'Claude Desktop', hi: true }, { k: 'socket', n: 'billpay MCP server', o: { ports: 2 } });
      r.over += col(0, 'the full path of uv', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'the folder of the repo', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(2, 'quit fully, open again', 'violet', inA(lt, f(0, 0.75)));
      r.over += col(3, 'config: read at launch', 'mint', inA(lt, f(0, 0.95)));
      return r;
    },

    code: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Claude Code', hi: true }, { k: 'form', n: 'claude mcp add', o: { lines: 2 } }, { k: 'socket', n: 'billpay MCP server', o: { ports: 2 } });
      r.over += col(0, 'after --: the start command', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(2, 'scope: local, project, user', 'violet', inA(lt, f(1, 0.35)));
      r.over += col(3, 'local is the default', 'plain', inA(lt, f(1, 0.6)));
      r.over += col(4, 'project: one shared file', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    list: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Start command', o: { lines: 3 } }, { k: 'lens', n: 'The usual failures', hi: true }, { k: 'ledger', n: 'The server log' });
      r.over += col(0, '1. a relative path', 'sand', inA(lt, f(0, 0.4)));
      r.over += col(1, '2. a print to stdout', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(2, '3. a crash at start', 'sand', inA(lt, f(1, 0.25)));
      r.over += col(3, '4. no restart', 'sand', inA(lt, f(1, 0.55)));
      r.over += col(4, 'after a restart: the log', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    remote: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A teammate' }, { k: 'socket', n: 'Team server: HTTP', hi: true, o: { ports: 3 } }, { k: 'tool', n: 'Bill-pay tools' });
      r.over += col(0, 'stdio: one machine', 'sand', inA(lt, f(0, 0.6)));
      r.over += col(1, 'a team needs HTTP', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(3, 'one option: the transport', 'plain', inA(lt, f(1, 0.4)));
      r.over += col(4, 'one URL ending in /mcp', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    handle: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'key', n: 'Handle: PAY-0042' }, { k: 'gate', n: 'Status tool checks', hi: true, o: { state: 'closed' } }, { k: 'table', n: 'Payments', o: { rows: 3 } });
      r.over += col(0, 'state travels in handles', 'plain', inA(lt, f(0, 0.35)));
      r.over += col(1, 'the handle proves who?', 'danger', inA(lt, f(0, 0.9)));
      r.over += col(2, 'a handle is not a login', 'violet', inA(lt, f(1, 0.5)));
      r.over += col(3, 'also filter on the user ID', 'mint', inA(lt, f(1, 0.9)));
      r.over += col(4, 'the tool checks both', 'mint', inA(lt, f(2, 0.7)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'mcp_check.py' }, { k: 'socket', n: 'billpay MCP server', hi: true, o: { ports: 3 } }, { k: 'app', n: 'Claude Desktop' });
      r.over += col(0, 'test the server alone', 'mint', inA(lt, f(0, 0.15)), 'check');
      r.over += col(1, 'absolute paths, restart', 'mint', inA(lt, f(0, 0.35)), 'check');
      r.over += col(2, 'read the log', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(3, 'HTTP: check every handle', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(5, 'next: human approval steps', 'plain', inA(lt, f(1, 0.5)));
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

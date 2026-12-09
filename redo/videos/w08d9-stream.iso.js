/* House 3D frames for "Streaming, step limits, and what is hidden" (w08d9-stream).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of LangGraph hands-on: the graph as a model, events as forms, the trace file as a ledger, the check node as a gate, the customer as a person. The case office comes back: it sends a status line at each desk, and never the draft letter before the supervisor signs. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two kinds of events', trace: 'What the runner prints', catch: 'Drafts can be replaced', office: 'Status lines, not drafts', progress: 'Stream progress', limit: 'recursion_limit', polite: 'Stop politely', gained: 'What you gained', hidden: 'What is now hidden', local: 'Local context runs out', tracing: 'Trace what is hidden', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'The graph' }, { k: 'form', n: 'graph.stream()', o: { lines: 3 }, hi: true }, { k: 'app', n: 'Your runner' });
      r.over += col(0, 'events while it runs', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'updates: what a node returned', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'messages: tokens, live', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    trace: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your runner' }, { k: 'ledger', n: 'lg/trace.jsonl', hi: true }, { k: 'person', n: 'The screen' });
      r.over += col(0, 'each node name: printed', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'each update: to the trace', 'mint', inA(lt, f(0, .55)));
      r.over += col(2, 'tokens: agent node only', 'violet', inA(lt, f(0, .9)));
      return r;
    },

    catch: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Draft tokens' }, { k: 'gate', n: 'The check node', o: { state: 'closed' }, hi: true }, { k: 'receipt', n: 'The refusal', tone: 'sand' });
      r.over += col(0, 'a draft can be replaced', 'sand', inA(lt, f(0, .7)));
      r.over += col(2, 'streamed drafts: read early', 'danger', inA(lt, f(1, .4)));
      r.over += col(3, 'never passed the gates', 'danger', inA(lt, f(1, .7)));
      r.over += col(4, 'labeled: draft>', 'plain', inA(lt, f(1, .92)));
      return r;
    },

    office: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'form', n: map ? 'Draft tokens' : 'The draft letter', o: { lines: 2 } }, { k: 'person', n: map ? 'The check node' : 'The supervisor', hi: true }, { k: 'person', n: map ? 'The customer' : 'The client', o: { role: 'person', face: 'left' } });
      r.over += col(0, 'received, checked, approved', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'no draft before the sign-off', 'mint', inA(lt, f(0, .9)));
      r.over += col(3, 'status line = progress', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'draft letter = draft tokens', 'violet', inA(lt, f(1, .6)));
      r.over += col(5, 'supervisor = check node', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    progress: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The graph' }, { k: 'gate', n: 'The check node', o: { state: 'open' } }, { k: 'person', n: 'The customer', hi: true });
      r.over += col(0, '"searching the docs..."', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'final text after the check', 'mint', inA(lt, f(0, .85)), 'check');
      return r;
    },

    limit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .35) ? 0 : 2;
      var B = [{ label: 'your limit', p: .05, t: '14 steps' }, { label: 'default', p: 1, t: '10,007 steps' }];
      var r = bars(lt, { n: 'recursion_limit', rows: 3 }, B.slice(0, n), n ? 'one step = one node run' : '', lt < L[1]);
      r.over += col(0, '14 steps: about 6 calls', 'plain', inA(lt, f(0, .8)));
      r.over += col(2, 'far too many when you pay', 'danger', inA(lt, f(1, .7)));
      r.over += col(3, 'set it on every run', 'mint', inA(lt, f(1, .92)), 'check');
      return r;
    },

    polite: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ok = lt >= f(0, .55);
      var r = trio(lt, { k: 'model', n: 'The agent node' }, { k: 'form', n: ok ? 'remaining_steps: 3' : 'Out of steps', o: { lines: 1 }, tone: ok ? 'mint' : 'danger', hi: true }, { k: 'receipt', n: ok ? 'The sorry message' : 'GraphRecursionError', tone: ok ? null : 'danger' });
      r.over += col(0, 'the limit: an exception', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'stop politely instead', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'at 3: the sorry message', 'mint', inA(lt, f(1, .6)), 'check');
      return r;
    },

    gained: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your old loop' }, { k: 'scales', n: 'Side by side', hi: true }, { k: 'model', n: 'The graph' });
      r.over += col(0, 'threads survive a restart', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(1, 'a pause that can wait', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(2, 'streamed steps and tokens', 'mint', inA(lt, f(0, .92)), 'check');
      return r;
    },

    hidden: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The graph' }, { k: 'form', n: 'Hidden work', o: { lines: 3 }, tone: 'sand', hi: true }, { k: 'model', n: 'The provider' });
      r.over += col(0, 'the request: wrapped', 'sand', inA(lt, f(0, .5)));
      r.over += col(2, 'node runs, not model calls', 'sand', inA(lt, f(1, .25)));
      r.over += col(3, 'no search budget', 'danger', inA(lt, f(1, .5)));
      r.over += col(4, 'the whole thread, each turn', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    local: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A long thread', o: { lines: 4 } }, { k: 'funnel', n: 'About 4,000 tokens', tone: 'danger', hi: true }, { k: 'model', n: 'Ollama' });
      r.over += col(0, 'a 32 GB Mac: small default', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'cut, with no error', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'raise the context length', 'mint', inA(lt, f(1, .6)), 'check');
      return r;
    },

    tracing: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The graph' }, { k: 'lens', n: 'LangSmith', hi: true }, { k: 'ledger', n: 'Every node, every call' });
      r.over += col(0, 'turn on tracing', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'a hosted service', 'plain', inA(lt, f(0, .8)));
      r.over += col(3, 'fake data, or an anonymizer', 'sand', inA(lt, f(1, .4)));
      r.over += col(4, 'offline: trace + history', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The graph' }, { k: 'gate', n: 'Your step limit', o: { state: 'closed' }, hi: true }, { k: 'lens', n: 'Tracing' });
      r.over += col(0, 'stream progress, not drafts', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'your own step limit', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'know what is hidden, trace it', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'next: What MCP is', 'plain', inA(lt, f(1, .5)));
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

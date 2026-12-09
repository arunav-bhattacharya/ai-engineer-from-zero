/* House 3D frames for "Tasks, messages, parts and artifacts" (w09d11-tasks).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same analogy as the first video of the A2A lesson: an MCP tool is a power drill, an A2A agent is a contractor. The coordinator as a model, the remote help agent as a model, the task as a form, the artifact as a receipt. The job: fix the leak under the sink. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The call itself', call: 'One call, start to end', nouns: 'The four nouns', contractor: 'A job for a contractor', states: 'The states of a task', guess: 'The agent asks back', ways: 'Three ways to get results', adk: 'A2A in Google ADK', wrap: 'Wrap your own agent', surprise: 'Three surprises', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'Coordinator' }, { k: 'card', n: 'Agent Card: read', hi: true }, { k: 'model', n: 'Help agent: remote' });
      r.over += col(0, 'the card: read first', 'mint', inA(lt, f(0, 0.3)), 'check');
      r.over += col(1, 'what comes back?', 'violet', inA(lt, f(0, 0.7)));
      r.over += col(2, 'a job that takes minutes', 'plain', inA(lt, f(0, 0.95)));
      return r;
    },

    call: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Coordinator' }, (lt >= f(1, 0) ? { k: 'form', n: 'Task t-81: WORKING', hi: true, o: { lines: 2 } } : { k: 'form', n: 'Message: one text part', hi: true, o: { lines: 2 } }), { k: 'model', n: 'Help agent: remote' });
      r.over += col(0, 'a fee for a debit card?', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(1, 'a task, WORKING', 'violet', inA(lt, f(1, 0.25)));
      r.over += col(2, 'at the end: COMPLETED', 'mint', inA(lt, f(1, 0.5)), 'check');
      r.over += col(3, 'artifact: text + data parts', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    nouns: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Message: one turn', o: { lines: 2 } }, { k: 'ledger', n: 'Task: unit of work', hi: true }, { k: 'receipt', n: 'Artifact: the output' });
      r.over += col(0, 'message: role, ID, parts', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'task: ID, state, history', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'part: text, bytes, file, data', 'plain', inA(lt, f(1, 0.5)));
      r.over += col(3, 'artifact: made of parts', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    contractor: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'form', n: 'A message', o: { lines: 2 } } : { k: 'form', n: 'Note: fix the leak', o: { lines: 2 } }), (lt >= f(1, 0) ? { k: 'ledger', n: 'A task', hi: true } : { k: 'person', n: 'Contractor: job number', hi: true }), (lt >= f(1, 0) ? { k: 'receipt', n: 'An artifact' } : { k: 'receipt', n: 'Work + receipt + photos' }));
      r.over += col(0, 'a job number', 'plain', inA(lt, f(0, 0.55)));
      r.over += col(1, 'the work, a receipt, photos', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'note = message', 'violet', inA(lt, f(1, 0.25)));
      r.over += col(3, 'job number = task', 'violet', inA(lt, f(1, 0.45)));
      r.over += col(4, 'receipt, photos = parts', 'violet', inA(lt, f(1, 0.7)));
      r.over += col(5, 'the work = the artifact', 'violet', inA(lt, f(1, 0.92)));
      return r;
    },

    states: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'SUBMITTED, WORKING' }, { k: 'signpost', n: 'INPUT or AUTH REQUIRED', hi: true }, { k: 'trays', n: 'Four end states' });
      r.over += col(0, 'submitted, then working', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'input required: ask back', 'violet', inA(lt, f(0, 0.55)));
      r.over += col(2, 'auth required: credential', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(3, 'failed, completed', 'plain', inA(lt, f(1, 0.45)));
      r.over += col(4, 'rejected, canceled', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    guess: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Help agent asks back' }, { k: 'ledger', n: 'Task: which state?', hi: true }, { k: 'model', n: 'Coordinator' });
      r.over += col(0, 'which card network?', 'plain', inA(lt, f(0, 0.35)));
      r.over += col(1, 'which state?', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(2, 'INPUT_REQUIRED', 'mint', inA(lt, f(1, 0.25)));
      r.over += col(3, 'reply on the same task ID', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    ways: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'stopwatch', n: 'Wait: SendMessage' }, { k: 'ledger', n: 'Stream: SSE events', hi: true }, { k: 'app', n: 'Push: your webhook' });
      r.over += col(0, 'wait: until done or input', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'stream: each change', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(2, 'push: a POST to you', 'plain', inA(lt, f(1, 0.5)));
      r.over += col(3, 'polling: GetTask', 'mint', inA(lt, f(1, 0.9)));
      return r;
    },

    adk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'An ADK agent' }, { k: 'app', n: 'to_a2a(): a web app', hi: true }, { k: 'model', n: 'RemoteA2aAgent' });
      r.over += col(0, 'A2A: built in', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'serves its card + tasks', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(2, 'remote agent: a sub-agent', 'plain', inA(lt, f(0, 0.95)));
      return r;
    },

    wrap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'AgentExecutor', hi: true }, { k: 'model', n: 'Help agent: plain Python' }, { k: 'form', n: 'TaskUpdater', o: { lines: 3 } });
      r.over += col(0, 'the A2A Python SDK', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'the executor calls it', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'started, artifact, complete', 'violet', inA(lt, f(1, 0.5)));
      r.over += col(3, 'coordinator: one import', 'mint', inA(lt, f(1, 0.9)), 'check');
      return r;
    },

    surprise: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Task before status' }, { k: 'lens', n: 'Read one full reply', hi: true }, { k: 'form', n: 'Data part: 4 -> 4.0', o: { lines: 1 } });
      r.over += col(0, 'task first, or an error', 'sand', inA(lt, f(0, 0.7)));
      r.over += col(1, 'tool calls in the history', 'sand', inA(lt, f(1, 0.45)));
      r.over += col(2, 'numbers come back as floats', 'sand', inA(lt, f(1, 0.9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Message: a turn', o: { lines: 2 } }, { k: 'ledger', n: 'Task: job + state', hi: true }, { k: 'receipt', n: 'Artifact: the result' });
      r.over += col(0, 'message: one turn', 'mint', inA(lt, f(0, 0.25)), 'check');
      r.over += col(1, 'task: the job and its state', 'mint', inA(lt, f(0, 0.5)), 'check');
      r.over += col(2, 'parts: content', 'mint', inA(lt, f(0, 0.7)), 'check');
      r.over += col(3, 'artifact: the result', 'mint', inA(lt, f(0, 0.95)), 'check');
      r.over += col(5, 'next: across a network', 'plain', inA(lt, f(1, 0.5)));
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

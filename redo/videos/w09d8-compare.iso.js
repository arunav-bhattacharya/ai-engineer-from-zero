/* House 3D frames for "Same helper, four ways, and when one agent is better" (w09d8-compare).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same analogy as the first video of the team frameworks lesson: work that runs through a meeting. One request goes through four builds in turn (your loop, a graph, a crew, a group chat). The meeting comes back at the end: some work needs one person with the right tools and no transcript. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One request, four builds', loop: 'Your own loop', graph: 'LangGraph', crew: 'A crew, then a group chat', guess: 'Count the prompt text', control: 'Pick by control', study: 'Most agents stay small', one: 'When one agent wins', manager: 'A manager that did not route', meeting: 'No meeting needed', helps: 'When a team helps', moral: 'The moral' };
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
      var r = trio(lt, { k: 'person', n: 'You' }, { k: 'form', n: 'Pay my power bill', hi: true, o: { lines: 2 } }, { k: 'trays', n: 'Four builds' });
      r.over += col(0, 'in full, on its due date', 'plain', inA(lt, f(0, 0.8)));
      r.over += col(2, 'least text?', 'violet', inA(lt, f(1, 0.4)));
      r.over += col(3, 'which can you read?', 'violet', inA(lt, f(1, 0.8)));
      return r;
    },

    loop: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'One agent', hi: true }, { k: 'tool', n: 'Bill-pay tools' }, { k: 'docs', n: 'Prompts: all yours' });
      r.over += col(0, 'one agent, three calls', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, 'find, schedule, reply', 'plain', inA(lt, f(0, 0.55)));
      r.over += col(2, 'every prompt: readable', 'mint', inA(lt, f(0, 0.9)), 'check');
      return r;
    },

    graph: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Graph steps' }, { k: 'gate', n: 'interrupt()', hi: true, o: { state: 'closed' } }, { k: 'ledger', n: 'Checkpointer' });
      r.over += col(0, 'steps as a graph', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, 'pause for approval', 'violet', inA(lt, f(0, 0.6)));
      r.over += col(2, 'resume after the pause', 'mint', inA(lt, f(0, 0.9)));
      return r;
    },

    crew: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Clerk' }, (lt >= f(1, 0) ? { k: 'docs', n: 'Group chat: text only', hi: true } : { k: 'docs', n: 'CrewAI: its own words', hi: true }), { k: 'model', n: 'Planner' });
      r.over += col(0, 'crew: two agents, 3 calls', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'extra words in your prompts', 'sand', inA(lt, f(0, 0.85)));
      r.over += col(2, 'chat: two agents, 3 calls', 'plain', inA(lt, f(1, 0.4)));
      r.over += col(3, 'planner: no raw tool data', 'sand', inA(lt, f(1, 0.85)));
      return r;
    },

    guess: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Crew prompts', hi: true, tone: 'sand' }, { k: 'scales', n: 'Prompt text, offline' }, { k: 'docs', n: 'Group chat prompts' });
      r.over += col(0, 'a fake model server', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'how much more text?', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(2, 'a little over twice', 'danger', inA(lt, f(1, 0.25)));
      r.over += col(3, 'task wording + schema', 'plain', inA(lt, f(1, 0.6)));
      r.over += col(4, 'this job: no gain', 'sand', inA(lt, f(1, 0.9)));
      return r;
    },

    control: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'signpost', n: 'What must you control?', hi: true }, { k: 'model', n: 'Graph, crew or chat' }, { k: 'model', n: 'Handoffs' });
      r.over += col(0, 'the steps: LangGraph', 'plain', inA(lt, f(0, 0.35)));
      r.over += col(1, 'roles and tasks: CrewAI', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(2, 'turns: Agent Framework', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(3, 'handoffs: OpenAI Agents SDK', 'plain', inA(lt, f(1, 0.5)));
      return r;
    },

    study: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Agents in production', o: { rows: 3 } }, { k: 'lens', n: 'A field study', hi: true }, { k: 'person', n: 'A person steps in' });
      r.over += col(0, 'a team at all?', 'violet', inA(lt, f(0, 0.4)));
      r.over += col(1, '17 of 20 teams: own code', 'plain', inA(lt, f(1, 0.45)));
      r.over += col(2, '68%: at most 10 steps', 'plain', inA(lt, f(1, 0.9)));
      return r;
    },

    one: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'One agent + tools', hi: true }, { k: 'lens', n: 'Four checks' }, { k: 'tool', n: 'Bill-pay tools' });
      r.over += col(0, 'steps depend on each other', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'cost: each agent rereads', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'debug: hidden prompts', 'plain', inA(lt, f(1, 0.4)));
      r.over += col(3, 'loops: more ways to repeat', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    manager: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Built-in manager', hi: true, tone: 'sand' }, { k: 'trays', n: 'Tasks, in order' }, { k: 'coins', n: 'Tokens', o: { stacks: [6, 6] } });
      r.over += col(0, 'ran the tasks in order', 'sand', inA(lt, f(0, 0.65)));
      r.over += col(1, 'no routing at all', 'danger', inA(lt, f(0, 0.9)));
      r.over += col(2, '~16,000 tokens for ~200', 'danger', inA(lt, f(1, 0.3)));
      r.over += col(3, 'custom routing rules: fixed', 'mint', inA(lt, f(1, 0.9)), 'check');
      return r;
    },

    meeting: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'model', n: 'One agent', hi: true } : { k: 'person', n: 'One person', hi: true }), { k: 'tool', n: 'The right tools' }, (lt >= f(1, 0) ? { k: 'docs', n: 'Context: read once' } : { k: 'docs', n: 'No transcript' }));
      r.over += col(0, 'some work needs no meeting', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'no transcript to reread', 'mint', inA(lt, f(0, 0.9)));
      r.over += col(2, 'person = one agent', 'violet', inA(lt, f(1, 0.35)));
      r.over += col(3, 'transcript = context', 'violet', inA(lt, f(1, 0.8)));
      return r;
    },

    helps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Parallel workers' }, { k: 'gate', n: 'A checker', hi: true, o: { state: 'closed' } }, { k: 'ledger', n: 'Tracing, checkpoints' });
      r.over += col(0, 'parallel parts + a checker', 'mint', inA(lt, f(0, 0.4)), 'check');
      r.over += col(1, 'a team already runs one', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(2, 'a built-in feature you need', 'plain', inA(lt, f(0, 0.95)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'One agent' }, { k: 'gate', n: 'Money: your code', hi: true, o: { state: 'closed' } }, { k: 'docs', n: 'Less to read' });
      r.over += col(0, 'built it twice', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, 'money stays in your code', 'mint', inA(lt, f(0, 0.6)), 'check');
      r.over += col(2, 'one agent: less to read', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(4, 'next: a split that pays', 'plain', inA(lt, f(1, 0.5)));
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

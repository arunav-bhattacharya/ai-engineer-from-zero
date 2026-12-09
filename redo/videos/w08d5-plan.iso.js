/* House 3D frames for "Plan first, check the plan, then run" (w08d5-plan).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Agent patterns: the planner as a model, the plan as a ledger of steps, check_plan as a gate, tools on a shelf. A flight plan checked by the tower before take-off maps to check_plan before the first tool call. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Plan first, then run', gains: 'What planning buys', flight: 'A flight plan', kamb: 'An outside checker', checks: 'Four checks in code', reject: 'A plan that fails the check', reflect: 'When a step fails', fails: 'How one agent fails', tools: 'Fewer wrong tools', eval: 'Score the agent', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'The planner', hi: true }, { k: 'ledger', n: 'The whole plan' }, { k: 'app', n: 'Plain code runs it' });
      r.over += col(0, 'the loop: one step at a time', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'plan-then-execute: two parts', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'the plan: a list of calls', 'mint', inA(lt, f(1, .4)));
      r.over += col(4, 'code runs the steps', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    gains: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The big model' }, { k: 'ledger', n: 'The plan' }, { k: 'tool', n: 'Executors', hi: lt >= L[1] });
      r.over += col(0, 'fewer big-model calls', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'cheaper executors', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'better plans', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(4, 'executor: code or small model', 'plain', inA(lt, f(1, .5)));
      return r;
    },

    flight: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'The plan' : 'The route' }, { k: 'gate', n: map ? 'Your checker' : 'The tower', o: { state: 'closed' }, hi: true }, { k: 'tool', n: map ? 'The first tool call' : 'Take-off' });
      r.over += col(0, 'the pilot files the route', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'checked before take-off', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'route = the plan', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'tower = your checker', 'violet', inA(lt, f(1, .6)));
      r.over += col(5, 'take-off = the first call', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    kamb: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The planner' }, { k: 'ledger', n: 'The plan' }, { k: 'gate', n: 'check_plan()', o: { state: 'closed' }, hi: true });
      r.over += col(0, 'check before anything runs', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, 'LLMs cannot self-check plans', 'sand', inA(lt, f(0, .85)));
      r.over += col(3, 'an outside checker', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'plan_check.py: plain code', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    checks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'The plan' }, { k: 'gate', n: 'check_plan()', o: { state: 'closed' }, hi: true }, { k: 'shelf', n: 'The tools' });
      r.over += col(0, 'every tool name exists', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'exact args, right types', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(2, 'amounts under the limit', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(3, 'steps under the step limit', 'mint', inA(lt, f(1, .6)), 'check');
      r.over += col(4, 'no repeated step', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    reject: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Step 2: pay $900' }, { k: 'gate', n: 'check_plan()', o: { state: 'closed' }, tone: 'danger', hi: true }, { k: 'tool', n: 'propose_payment' });
      r.over += col(0, 'amount 900: over the limit', 'danger', inA(lt, f(0, .65)));
      r.over += col(1, 'the limit: 500.0', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'nothing runs', 'mint', inA(lt, f(1, .3)), 'check');
      return r;
    },

    reflect: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'tool', n: 'A failed step', tone: 'danger' }, { k: 'form', n: 'Error + results so far', o: { lines: 2 }, hi: true }, { k: 'model', n: 'The planner' });
      r.over += col(0, 'reflect, then change course', 'violet', inA(lt, f(0, .6)));
      r.over += col(1, 'Reflexion: a note per failure', 'plain', inA(lt, f(1, .5)));
      r.over += col(2, 'a new plan, checked too', 'mint', inA(lt, f(2, .45)));
      r.over += col(3, 'after 3 plans: a person', 'sand', inA(lt, f(2, .9)));
      return r;
    },

    fails: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'One agent' }, { k: 'lens', n: 'One check per failure', hi: true }, { k: 'ledger', n: 'Its run' });
      r.over += col(0, 'a bad plan', 'danger', inA(lt, f(0, .45)));
      r.over += col(1, 'a wrong tool', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, 'bad arguments', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'wasted steps', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'no stop, or a false "done"', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    tools: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'shelf', n: 'Many tools' }, { k: 'model', n: 'The agent', hi: true }, { k: 'tool', n: 'The wrong tool', tone: 'danger' });
      r.over += col(0, 'merge overlapping tools', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'a shared prefix', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'dozens: tool search', 'mint', inA(lt, f(0, .9)), 'check');
      return r;
    },

    eval: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'A task set' }, { k: 'model', n: 'The agent, many runs', hi: true }, { k: 'table', n: 'Scores', o: { rows: 3 } });
      r.over += col(0, 'each task, several runs', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'outcome: right end state?', 'violet', inA(lt, f(1, .2)));
      r.over += col(3, 'errors: rejected plans', 'violet', inA(lt, f(1, .5)));
      r.over += col(4, 'cost: steps, tokens, time', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The planner' }, { k: 'gate', n: 'check_plan()', o: { state: 'closed' }, hi: true }, { k: 'app', n: 'Plain code runs it' });
      r.over += col(0, 'plan first', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'check the plan in code', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(2, 'run it with plain code', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(3, 'a failed step: plan again', 'violet', inA(lt, f(0, .7)));
      r.over += col(4, 'stop after 3 plans', 'sand', inA(lt, f(0, .9)));
      r.over += col(5, 'next: Memory', 'plain', inA(lt, f(1, .5)));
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

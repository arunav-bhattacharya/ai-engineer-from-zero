/* House 3D frames for "Test it like a payment feature" (w08d7-test).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build: 3-tool agent: providers as models, tools as tools, the payments table as a ledger, the approval stop as a gate. The returns-desk store comes back: at closing time the manager counts the drawer, which maps to asserting on the payments table. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One agent, three providers', local: 'The local agent', stumble: 'Where small models stumble', openai: 'The OpenAI port', done: '"Done" proves little', count: 'Count the drawer', tau: 'Grade the database', three: 'A test in three steps', incidents: 'Two public incidents', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'Claude Sonnet 5.5', hi: true }, { k: 'app', n: 'billpay_agent.py' }, { k: 'tool', n: 'Three tools' });
      r.over += col(0, 'the same agent, 3 providers', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'hosted: more reliable calls', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'strict tools', 'violet', inA(lt, f(1, .45)));
      r.over += col(4, 'tool_choice: auto', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    local: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'qwen3.5:9b', hi: true }, { k: 'app', n: 'billpay_agent_local.py' }, { k: 'tool', n: 'Three tools' });
      r.over += col(0, 'arguments: an object', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'each result: role "tool"', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'about 7 GB', 'plain', inA(lt, f(1, .5)));
      r.over += col(4, 'step cap: 6', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    stumble: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, g = lt >= L[1];
      var r = trio(lt, { k: 'model', n: 'A small model' }, { k: 'form', n: g ? 'Your guards' : 'Its mistakes', o: { lines: 3 }, tone: g ? 'mint' : 'danger', hi: true }, { k: 'tool', n: 'The tools' });
      r.over += col(0, 'an invented bill ID', 'danger', inA(lt, f(0, .4)));
      r.over += col(1, 'the same tool twice', 'danger', inA(lt, f(0, .65)));
      r.over += col(2, 'the call as text', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'ID: an instructive error', 'mint', inA(lt, f(1, .35)), 'check');
      r.over += col(4, 'repeat: the first payment', 'mint', inA(lt, f(1, .65)), 'check');
      r.over += col(5, 'text call: runs nothing', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    openai: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'OpenAI', hi: true }, { k: 'app', n: 'Your port' }, { k: 'tool', n: 'Three tools' });
      r.over += col(0, 'your task', 'violet', inA(lt, f(0, .1)));
      r.over += col(1, 'the Responses API', 'plain', inA(lt, f(0, .3)));
      r.over += col(2, 'json.loads(arguments)', 'plain', inA(lt, f(0, .55)));
      r.over += col(3, 'function_call_output', 'plain', inA(lt, f(0, .8)));
      r.over += col(4, 'keyed by call_id', 'plain', inA(lt, f(0, .95)));
      return r;
    },

    done: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The agent' }, { k: 'form', n: '"Done, payment scheduled"', o: { lines: 2 }, hi: true }, { k: 'ledger', n: 'The real table', tone: 'sand' });
      r.over += col(0, 'proves little', 'danger', inA(lt, f(0, .8)));
      r.over += col(2, 'after a failed call?', 'sand', inA(lt, f(1, .45)));
      r.over += col(3, 'after two calls?', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    count: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'The chat' : 'The cashier' }, { k: 'person', n: map ? 'Your test' : 'The manager', o: { role: 'person', face: 'right' }, hi: true }, { k: 'ledger', n: map ? 'The payments table' : 'The drawer' });
      r.over += col(0, 'no "how did it go?"', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'count the drawer', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(3, 'drawer = payments table', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'the report = the chat', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    tau: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .3) ? 0 : 1;
      var B = [{ label: 'all 8 tries', p: .25, t: 'about 25%' }];
      var r = bars(lt, { n: 'Final database state', rows: 4 }, B.slice(0, n), n ? 'best GPT-4o agent, retail' : '', lt < L[1]);
      r.over += col(0, 'tau-bench: the end state', 'violet', inA(lt, f(0, .4)));
      r.over += col(1, 'compared with the expected', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'one run proves little', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'A scripted request' }, { k: 'model', n: 'The agent' }, { k: 'ledger', n: 'payments', hi: true });
      r.over += col(0, '1: reset, approval: always y', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, '2: one SCHEDULED row', 'violet', inA(lt, f(1, .4)));
      r.over += col(3, 'BILL-1001, full amount', 'plain', inA(lt, f(1, .85)));
      r.over += col(4, '3: 5 tries, report pass^k', 'violet', inA(lt, f(2, .45)));
      r.over += col(5, 'every try must pass', 'mint', inA(lt, f(2, .85)), 'check');
      return r;
    },

    incidents: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, eggs = lt >= L[1];
      var r = trio(lt, { k: 'model', n: eggs ? 'Operator' : 'A coding agent', tone: 'danger' }, { k: 'gate', n: 'No confirmation', o: { state: 'open' }, tone: 'danger', hi: true }, { k: eggs ? 'receipt' : 'table', n: eggs ? 'Eggs, bought' : 'Production database', o: { rows: 3 } });
      r.over += col(0, 'deleted in one API call', 'danger', inA(lt, f(0, .6)));
      r.over += col(1, 'a token with too much power', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, '"find cheap eggs": bought', 'danger', inA(lt, f(1, .35)));
      r.over += col(4, 'fix: the approval stop', 'mint', inA(lt, f(1, .75)), 'check');
      r.over += col(5, 'fix: one-user queries', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The agent' }, { k: 'lens', n: 'Your test', hi: true }, { k: 'ledger', n: 'The payments table' });
      r.over += col(0, 'check the data, not the chat', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'over several runs', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'a confident reply can lie', 'sand', inA(lt, f(0, .9)));
      r.over += col(4, 'next: Agentic RAG', 'plain', inA(lt, f(1, .5)));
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

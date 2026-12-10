/* House 3D frames for "Three requests, three decisions" (w08d4-choose).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Workflow or agent?: your code as an app, the model as a model, steps as forms, a person approves at a gate. The track analogy of the first video comes back as a train on a track and a search party; three requests each get a verdict pill. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'When does a workflow win?', test: 'The workflow test', rule: 'Steps known: a workflow', r1: 'Request one: a reminder', r2: 'Request two: a fee question', r3: 'Request three: a failed AutoPay', party: 'A track or a search party', signs: 'Signs of an agent task', bound: 'Bound the agent', razorpay: 'Real systems mix both', tau: 'Cost and reliability', moral: 'The moral' };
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
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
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
  // bars(lt, T, bars, cap, hiT, ax): a source table at (-252, -14) -(U)-> an Odds chart at (-84, 70), caption pill below the chart.
  // ax 'U' runs the chart base down-right, for a falling series; the default 'V' runs it up-right.
  function bars(lt, T, B, cap, hiT, ax) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax || 'V'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, axis: ax || 'V', gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: ax === 'U' ? od.x - 28 : od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A request', o: { lines: 2 } }, { k: 'scales', n: 'Workflow or agent?', hi: true }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'start simple', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(2, 'agents: better results', 'plain', inA(lt, f(1, .25)));
      r.over += col(3, 'for latency and cost', 'sand', inA(lt, f(1, .45)));
      r.over += col(4, 'only when the gain is worth it', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    test: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A request', o: { lines: 2 } }, { k: 'docs', n: 'The workflow test', hi: true }, { k: 'app', n: 'A workflow' });
      r.over += col(0, 'steps known in advance', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'a rule decides', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(2, 'same input, same path', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(3, 'cost and time matter', 'mint', inA(lt, f(1, .55)), 'check');
      r.over += col(4, 'test each step alone', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    rule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Known steps' }, { k: 'app', n: 'A workflow', hi: true }, { k: 'receipt', n: 'Bill-pay features' });
      r.over += col(0, 'steps known: a workflow', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'most bill-pay features', 'mint', inA(lt, f(0, .85)));
      return r;
    },

    r1: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Bills', o: { rows: 3 } }, { k: 'app', n: 'Compare the dates', hi: true }, { k: 'receipt', n: 'A reminder' });
      r.over += col(0, '1: a reminder, 3 days out', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'query, compare, send', 'mint', inA(lt, f(1, .4)));
      r.over += col(3, 'a template is enough', 'mint', inA(lt, f(1, .75)));
      r.over += col(4, 'verdict: plain code', 'violet', inA(lt, f(1, .95)), 'check');
      return r;
    },

    r2: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'vdb', n: 'Policy docs' }, { k: 'model', n: 'Your RAG bot', hi: true }, { k: 'form', n: 'Answer + citations', o: { lines: 2 } });
      r.over += col(0, '2: a question about fees', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'search, then answer', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'the model writes the answer', 'plain', inA(lt, f(1, .55)));
      r.over += col(4, 'verdict: a workflow', 'violet', inA(lt, f(1, .9)), 'check');
      return r;
    },

    r3: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'card', n: 'AutoPay: failed x3', o: { last4: '4410', mat: 'orange' }, hi: true }, { k: 'lens', n: 'Which cause?' }, { k: 'signpost', n: 'Next lookup?' });
      r.over += col(0, '3: why did AutoPay fail?', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'a closed bank account', 'sand', inA(lt, f(1, .2)));
      r.over += col(2, 'a new due date', 'sand', inA(lt, f(1, .35)));
      r.over += col(3, 'a card limit', 'sand', inA(lt, f(1, .5)));
      r.over += col(4, 'each: a new lookup', 'violet', inA(lt, f(1, .85)));
      r.over += col(5, 'by hand: slow and fragile', 'danger', inA(lt, f(2, .5)));
      return r;
    },

    party: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'A workflow' : 'A track' }, { k: 'signpost', n: map ? 'Each tool result' : 'Each clue' }, { k: 'person', n: map ? 'An agent' : 'A search party', hi: true });
      r.over += col(0, 'a track laid in advance', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'a party follows each clue', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'track = a workflow', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'search party = an agent', 'violet', inA(lt, f(1, .55)));
      r.over += col(5, 'request 3: a search party', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    signs: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'The OpenAI guide' }, { k: 'scales', n: 'An agent task?', hi: true }, { k: 'model', n: 'An agent' });
      r.over += col(0, 'decisions that need judgment', 'violet', inA(lt, f(0, .45)));
      r.over += col(1, 'rules too tangled to keep', 'violet', inA(lt, f(0, .7)));
      r.over += col(2, 'lots of unstructured data', 'violet', inA(lt, f(0, .92)));
      return r;
    },

    bound: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The agent' }, { k: 'gate', n: 'A person approves', o: { state: 'closed' }, hi: true }, { k: 'app', n: 'The workflow around it' });
      r.over += col(0, 'read tools only', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'a tool to reach a person', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'a cap of 8 steps', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(3, 'a person approves the fix', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'timeouts: the support queue', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    razorpay: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, st = lt < f(1, .1) ? 0 : 1;
      var r = trio(lt, { k: 'app', n: st ? 'Fixed rules first' : 'A workflow' }, { k: 'model', n: st ? 'A planner' : 'Up to 40 nodes', hi: true, tone: st ? null : 'danger' }, { k: 'trays', n: st ? 'Parallel fetchers' : 'Branch explosion' });
      r.over += col(0, 'Razorpay: merchant risk', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'branch explosion: 40 nodes', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'one agent, then a planner', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'rules in code run first', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    tau: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .3) ? 0 : (lt < f(1, .75) ? 1 : 2);
      var B = [{ label: 'one try', p: .48, t: '< 50%' }, { label: 'all 8 tries', p: .25, t: '~25%' }];
      var r = bars(lt, { n: 'tau-bench: tasks passed', rows: 3 }, B.slice(0, n), n ? 'best GPT-4o agent' : '', false, 'U');
      r.over += col(0, 'about 4x the tokens of chat', 'sand', inA(lt, f(0, .25)));
      r.over += col(1, 'paths change per run', 'sand', inA(lt, f(0, .55)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'A workflow' }, { k: 'model', n: 'A bounded agent', hi: true }, { k: 'gate', n: 'A person approves', o: { state: 'closed' } });
      r.over += col(0, 'steps known: a workflow', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'path unknown: an agent', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'the agent inside a workflow', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'next: Agent patterns', 'plain', inA(lt, f(1, .5)));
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

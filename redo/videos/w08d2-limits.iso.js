/* House 3D frames for "How many tools, and safe writes" (w08d2-limits).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Writing good tools: the model as a model, tools as a shelf, the definitions as docs. A parts counter with a catalog maps to tool search; a payment key maps to an idempotency key; a person at a gate approves money moves. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'How many tools?', counts: 'It depends on the model', cost: 'Definitions cost tokens', counter: 'A parts counter', search: 'Tool search', idem: 'Rule one: safe to repeat', stripe: 'Idempotency keys', person: 'Rule two: a person approves', confirm: 'What needs a yes', moral: 'The moral' };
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
      var r = trio(lt, { k: 'shelf', n: 'The tool set', hi: true }, { k: 'model', n: 'The model' }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'each call: small and clear', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'now: the whole set', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'how many tools?', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, 'it depends on the model', 'sand', inA(lt, f(1, .5)));
      return r;
    },

    counts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .4) ? 0 : (lt < f(1, .35) ? 1 : (lt < f(1, .8) ? 2 : 3));
      var B = [{ label: 'OpenAI', p: .4, t: 'under 20' }, { label: 'Claude', p: .8, t: '30 to 50' }, { label: 'small local', p: .1, t: '3 to 5' }];
      var r = bars(lt, { n: 'Tools per agent', rows: 3 }, B.slice(0, n), n ? 'guidance, not hard limits' : '', false);
      r.over += col(0, 'a soft suggestion', 'plain', inA(lt, f(0, .85)));
      return r;
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Every definition', hi: true }, { k: 'model', n: 'Every call' }, { k: 'coins', n: 'Tokens', o: { stacks: [3, 6] } });
      r.over += col(0, 'definitions ride every call', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, '5 MCP servers', 'plain', inA(lt, f(0, .65)));
      r.over += col(2, 'about 55,000 tokens', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, 'MCP: ready-made tool sets', 'violet', inA(lt, f(1, .5)));
      return r;
    },

    counter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'shelf', n: map ? 'Tool definitions' : 'Every part' }, { k: 'docs', n: map ? 'A search tool' : 'A catalog', hi: true }, { k: 'person', n: map ? 'The model' : 'The clerk' });
      r.over += col(0, 'not every part on the counter', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'look it up, bring out one', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'catalog = a search tool', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'parts = definitions', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    search: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Claude' }, { k: 'lens', n: 'Tool search', hi: true }, { k: 'docs', n: 'Needed tools only' });
      r.over += col(0, 'at first: one search tool', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'looks up what it needs', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, 'only those load in full', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(4, 'suggested from 10 tools', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    idem: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'form', n: 'pay_bill, twice', o: { lines: 2 }, hi: true }, { k: 'ledger', n: 'One payment' });
      r.over += col(0, 'two rules from payments', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'rule one: safe to repeat', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'a resend after an error', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'idempotent: 2 runs = 1 run', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    stripe: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'key', n: 'Idempotency key', hi: true }, { k: 'app', n: 'Stripe' }, { k: 'ledger', n: 'One charge' });
      r.over += col(0, 'same key: same result', 'mint', inA(lt, f(0, .2)));
      r.over += col(1, 'same key, new params: error', 'danger', inA(lt, f(0, .8)));
      r.over += col(3, 'no sensitive data in keys', 'sand', inA(lt, f(1, .6)));
      return r;
    },

    person: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The agent' }, { k: 'gate', n: 'Human confirmation', o: { state: lt < f(1, .7) ? 'closed' : 'open' }, hi: true }, { k: 'person', n: 'A person' });
      r.over += col(0, 'rule two: a person approves', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'refunds, outbound payments', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'the agent returns a link', 'plain', inA(lt, f(1, .35)));
      r.over += col(4, 'approved within 24 hours', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    confirm: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The agent' }, { k: 'gate', n: 'Confirm first', o: { state: 'closed' }, hi: true }, { k: 'tool', n: 'Risky tools' });
      r.over += col(0, 'external writes', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'destructive actions', 'sand', inA(lt, f(0, .45)));
      r.over += col(2, 'purchases', 'sand', inA(lt, f(0, .6)));
      r.over += col(3, 'a material expansion of scope', 'sand', inA(lt, f(0, .85)));
      r.over += col(5, 'risky tools: per call only', 'mint', inA(lt, f(1, .6)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'shelf', n: 'A small tool set' }, { k: 'model', n: 'The agent' }, { k: 'gate', n: 'A person approves', o: { state: 'closed' }, hi: true });
      r.over += col(0, 'a small set, or search it', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'writes: safe to repeat', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'money moves: a person', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'next: The agent loop', 'plain', inA(lt, f(1, .5)));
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

/* House 3D frames for "Guards, and what long loops cost" (w08d3-guards).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of The agent loop: your code as an app, the model as a model, guards as gates, tokens as coins. A company card with a per-purchase limit and a daily limit maps to max_tokens and the run budget. The stack-up and framework-default scenes use bar charts. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Guards the model cannot pass', three: 'Three guards in the file', why: 'Why max_tokens is not enough', card: 'Two limits on a card', defaults: 'Framework step caps', setcap: 'Set the cap yourself', story: 'A loop that ran for days', cost: 'Tokens and time', stack: 'Errors stack up', help: 'What helps', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'gate', n: 'Your guards', o: { state: 'closed' }, hi: true }, { k: 'app', n: 'agent_loop.py' });
      r.over += col(0, 'the model controls the loop', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'guards it cannot talk past', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'three guards', 'mint', inA(lt, f(1, .5)));
      r.over += col(4, 'before every model call', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your loop' }, { k: 'gate', n: 'Before each call', o: { state: 'closed' }, hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'step cap: MAX_STEPS = 6', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'run budget: 20,000 tokens', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'repeat check: same tool', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'and same arguments: skipped', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: '50 calls' }, { k: 'gate', n: 'max_tokens', o: { state: 'open' }, tone: 'sand', hi: true }, { k: 'coins', n: 'The run', o: { stacks: [3, 6] } });
      r.over += col(0, 'one response, not the run', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, 'each call under the limit', 'danger', inA(lt, f(0, .85)));
      r.over += col(3, 'cap the run in your code', 'mint', inA(lt, f(1, .2)), 'check');
      r.over += col(4, 'a wall-clock timeout', 'mint', inA(lt, f(1, .55)), 'check');
      r.over += col(5, 'a kill switch', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    card: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'card', n: map ? 'The loop' : 'A company card', o: { last4: '4410' } }, { k: 'gate', n: map ? 'max_tokens' : 'Per purchase', o: { state: 'closed' } }, { k: 'gate', n: map ? 'Run budget' : 'Per day', o: { state: 'closed' }, hi: true });
      r.over += col(0, 'stops one big charge', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, '50 small charges: no', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, 'so: a daily limit too', 'mint', inA(lt, f(0, .9)));
      r.over += col(4, 'per purchase = max_tokens', 'violet', inA(lt, f(1, .4)));
      r.over += col(5, 'per day = run budget', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    defaults: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var n = lt < f(1, .2) ? 0 : (lt < f(1, .4) ? 1 : (lt < f(1, .65) ? 2 : (lt < f(1, .9) ? 3 : 4)));
      var B = [{ label: 'OpenAI SDK', p: .07, t: '10 turns' }, { label: 'Quarkus', p: .07, t: '10' }, { label: 'LangChain4j', p: .67, t: '100' }, { label: 'Spring AI', p: 1, t: '150 total' }];
      var r = bars(lt, { n: 'Default step caps', rows: 4 }, B.slice(0, n), n ? 'very different defaults' : '', false);
      r.over += col(0, 'every framework has one', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'Claude tool runner: none', 'sand', inA(lt, f(2, .6)));
      return r;
    },

    setcap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your service' }, { k: 'gate', n: 'Your own cap', o: { state: 'closed' }, tone: 'mint', hi: true }, { k: 'model', n: 'Any framework' });
      r.over += col(0, 'set the cap yourself', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'Quarkus: 10', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'plain LangChain4j: 100', 'plain', inA(lt, f(0, .75)));
      return r;
    },

    story: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Agent A' }, { k: 'coins', n: '$47K?', o: { stacks: [4, 6] }, hi: true }, { k: 'model', n: 'Agent B' });
      r.over += col(0, 'two agents, 11 days', 'danger', inA(lt, f(0, .5)));
      r.over += col(2, 'a vendor retelling', 'sand', inA(lt, f(1, .1)));
      r.over += col(3, 'no named company', 'sand', inA(lt, f(1, .25)));
      r.over += col(4, 'an anecdote', 'plain', inA(lt, f(1, .45)));
      r.over += col(5, 'logs record it, not stop it', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .45) ? 0 : (lt < f(0, .8) ? 2 : 3);
      var B = [{ label: 'chat', p: .067, t: '1x' }, { label: 'one agent', p: .27, t: 'about 4x' }, { label: 'multi-agent', p: 1, t: 'about 15x' }];
      var r = bars(lt, { n: 'Tokens per task', rows: 3 }, B.slice(0, n), n ? 'from the Anthropic post' : '', false);
      r.over += col(0, 'cost 1: tokens', 'violet', inA(lt, f(0, .25)));
      r.over += col(2, 'cost 2: time', 'violet', inA(lt, f(1, .2)));
      r.over += col(3, 'the context grows each time', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    stack: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .45) ? 0 : (lt < f(0, .8) ? 1 : 2);
      var B = [{ label: 'one step', p: .95, t: '95%' }, { label: 'ten steps', p: .6, t: 'about 60%' }];
      var r = bars(lt, { n: 'All steps right', rows: 2 }, B.slice(0, n), n ? '0.95 to the 10th power' : '', false, 'U');
      r.over += col(0, 'cost 3: errors stack up', 'violet', inA(lt, f(0, .2)));
      r.over += col(2, 'arithmetic, not measured', 'sand', inA(lt, f(1, .35)));
      r.over += col(3, 'short loops: easier to trust', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    help: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'The model' }, { k: 'form', n: 'Three reads, one reply', o: { lines: 3 }, hi: true }, { k: 'app', n: 'Your code' });
      r.over += col(0, 'parallel calls save time', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, '3 reads: 1 round trip', 'plain', inA(lt, f(0, .35)));
      r.over += col(3, 'small models: about 5 steps', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'the same tool, again', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Your code' }, { k: 'gate', n: 'Run caps', o: { state: 'closed' }, hi: true }, { k: 'model', n: 'The model' });
      r.over += col(0, 'steps', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'tokens', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(2, 'repeats', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(3, 'time', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(4, 'short loops', 'violet', inA(lt, f(0, .8)));
      r.over += col(5, 'next: Workflow or agent?', 'plain', inA(lt, f(1, .5)));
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

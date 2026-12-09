/* House 3D frames for "A rule you can use: checkers, briefs and cost" (w09d3-rule).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same analogy as the first video of Multi-agent setups: friends who cook one dinner, a head cook as the lead, the friends as workers, each board as one context. The brief is a recipe card (objective, output format, tools, boundary); the taste of each bowl is the checker. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'When a split works', rule: 'The rule', sort: 'Sort two jobs', vague: 'A vague brief', card: 'A card from the head cook', format: 'A format that code can check', checker: 'The taste is the checker', judge: 'A judge, calibrated', cost: 'The cost math', guard: 'Measure it, and survive errors', moral: 'The moral' };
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
      var r = trio(lt, { k: 'model', n: 'Planner' }, { k: 'model', n: 'Payer' }, { k: 'model', n: 'Notifier' });
      r.over += col(0, 'each step needs the last', 'sand', inA(lt, f(0, 0.45)));
      r.over += col(1, 'payment flow: one agent', 'mint', inA(lt, f(0, 0.75)));
      r.over += col(3, 'what makes a split work?', 'violet', inA(lt, f(1, 0.6)));
      return r;
    },

    rule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'A lead' }, { k: 'scales', n: 'Independent parts?', hi: true }, { k: 'model', n: 'Or one agent' });
      r.over += col(0, 'split only independent parts', 'violet', inA(lt, f(0, 0.6)));
      r.over += col(2, 'parallel: lead + workers', 'plain', inA(lt, f(1, 0.25)));
      r.over += col(3, 'a checker on every result', 'mint', inA(lt, f(1, 0.45)));
      r.over += col(4, 'linked steps: one agent', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    sort: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'form', n: 'Statement review', o: { lines: 3 } } : { k: 'form', n: 'Payment flow', o: { lines: 4 } }), (lt >= f(1, 0) ? { k: 'model', n: 'Workers, one per payee', hi: true } : { k: 'model', n: 'One agent', hi: true }), (lt >= f(1, 0) ? { k: 'docs', n: 'A summary at the end' } : { k: 'docs', n: 'Confirmed' }));
      r.over += col(0, 'find, check, schedule, confirm', 'plain', inA(lt, f(0, 0.6)));
      r.over += col(1, 'each step needs the last', 'sand', inA(lt, f(0, 0.9)));
      r.over += col(3, 'each payee: alone', 'plain', inA(lt, f(1, 0.5)));
      r.over += col(4, 'this job splits', 'mint', inA(lt, f(1, 0.9)), 'check');
      return r;
    },

    vague: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Lead' }, { k: 'form', n: 'Look at these bills', hi: true, tone: 'sand', o: { lines: 1 } }, { k: 'model', n: 'Workers' });
      r.over += col(0, 'one line for each worker', 'sand', inA(lt, f(0, 0.6)));
      r.over += col(2, 'early research system: same', 'plain', inA(lt, f(1, 0.2)));
      r.over += col(3, 'fifty subagents, simple query', 'danger', inA(lt, f(1, 0.55)));
      r.over += col(4, 'the same work, twice', 'danger', inA(lt, f(1, 0.9)));
      return r;
    },

    card: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0) ? { k: 'model', n: 'The lead' } : { k: 'person', n: 'Head cook' }), (lt >= f(1, 0) ? { k: 'card', n: 'A brief', hi: true } : { k: 'card', n: 'A recipe card', hi: true }), (lt >= f(1, 0) ? { k: 'model', n: 'A worker' } : { k: 'person', n: 'A friend' }));
      r.over += col(0, 'cut carrots, small cubes', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(1, 'big knife, blue bowl, stop', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'the job = objective', 'violet', inA(lt, f(1, 0.2)));
      r.over += col(3, 'cubes, bowl = output format', 'violet', inA(lt, f(1, 0.4)));
      r.over += col(4, 'knife = tool guidance', 'violet', inA(lt, f(1, 0.65)));
      r.over += col(5, 'stop there = boundary', 'violet', inA(lt, f(1, 0.9)));
      return r;
    },

    format: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'A worker' }, { k: 'form', n: 'payee, amount_usd', hi: true, o: { lines: 2 } }, { k: 'lens', n: 'Code can check it' });
      r.over += col(0, 'four parts: a good brief', 'plain', inA(lt, f(0, 0.2)));
      r.over += col(1, 'the format matters most', 'violet', inA(lt, f(0, 0.5)));
      r.over += col(2, 'a set format: checkable', 'mint', inA(lt, f(0, 0.9)), 'check');
      return r;
    },

    checker: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Worker notes' }, { k: 'gate', n: 'Checker: amounts match?', hi: true, o: { state: 'closed' } }, { k: 'model', n: 'The lead' });
      r.over += col(0, 'taste each bowl first', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'the taste = the checker', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(3, 'every amount: a real bill', 'plain', inA(lt, f(1, 0.5)));
      r.over += col(4, 'a failed note stops here', 'mint', inA(lt, f(1, 0.9)), 'check');
      return r;
    },

    judge: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A worker note', o: { lines: 2 } }, { k: 'scales', n: 'A model judge', hi: true }, { k: 'table', n: 'Your hand labels', o: { rows: 3 } });
      r.over += col(0, 'no code rule? a judge', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'grades against one rule', 'plain', inA(lt, f(0, 0.85)));
      r.over += col(3, 'calibrate it first', 'violet', inA(lt, f(1, 0.3)));
      r.over += col(4, 'grades match your labels', 'mint', inA(lt, f(1, 0.85)), 'check');
      return r;
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'One agent' }, { k: 'coins', n: 'Example prices', hi: true, o: { stacks: [3, 6] } }, { k: 'model', n: 'Five workers + lead' });
      r.over += col(0, '$3 in, $15 out per million', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, 'one agent: about $0.07', 'plain', inA(lt, f(0, 0.9)));
      r.over += col(2, 'the team: what cost?', 'violet', inA(lt, f(1, 0.85)));
      r.over += col(3, 'about $0.13', 'sand', inA(lt, f(2, 0.3)));
      r.over += col(4, 'nearly twice as much', 'danger', inA(lt, f(2, 0.8)));
      return r;
    },

    guard: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Your eval set', o: { rows: 3 } }, { k: 'scales', n: 'Quality against cost', hi: true }, { k: 'ledger', n: 'A checkpoint' });
      r.over += col(0, 'buy speed or quality', 'violet', inA(lt, f(0, 0.3)));
      r.over += col(1, 'run both on your eval set', 'plain', inA(lt, f(0, 0.8)));
      r.over += col(3, 'errors compound', 'sand', inA(lt, f(1, 0.3)));
      r.over += col(4, 'resume from a checkpoint', 'mint', inA(lt, f(1, 0.8)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Payment flow: one agent' }, { k: 'card', n: 'A brief, four parts', hi: true }, { k: 'gate', n: 'Code checks every note', o: { state: 'closed' } });
      r.over += col(0, 'payment flow: one agent', 'mint', inA(lt, f(0, 0.15)), 'check');
      r.over += col(1, 'statement review: fans out', 'mint', inA(lt, f(0, 0.35)), 'check');
      r.over += col(2, 'a brief with four parts', 'mint', inA(lt, f(0, 0.6)), 'check');
      r.over += col(3, 'code checks every note', 'mint', inA(lt, f(0, 0.9)), 'check');
      r.over += col(5, 'next: team frameworks', 'plain', inA(lt, f(1, 0.5)));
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

/* House 3D frames for "How many traces, and who reads them" (w07d2-cadence).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Error analysis: traces in a ledger, you reading with a lens, groups as trays, and the outage tickets. Trace counts are bars. Picking traces is a funnel. tally.py's running share is two bars, 38% and 69%. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'How many traces?', numbers: 'Numbers to start from', cadence: 'How often', pick: 'Which traces', random: 'Keep some random', who: 'Who owns the labels', never: 'Never for a model', tools: 'Simple tools', tally: 'review.py and tally.py', moral: 'The moral' };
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
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 } }, { k: 'lens', n: 'You read', hi: true }, { k: 'form', n: 'How many? How often?' });
      r.over += col(0, 'FAQ: numbers to start from', 'violet', inA(lt, f(0, .5)), 'file');
      return r;
    },

    numbers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .3) ? 0 : lt < f(0, .7) ? 1 : lt < f(1, .3) ? 2 : 3;
      var B = [{ label: 'first', p: .3, t: '30' }, { label: 'each change', p: .5, t: '20 to 50' }, { label: 'full round', p: 1, t: '~100' }];
      var r = bars(lt, { n: 'Traces to read', rows: 4 }, B.slice(0, n), n ? 'traces, from the FAQ' : '', false);
      r.over += col(0, 'first session: 30, by you', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'each big change: 20 to 50', 'plain', inA(lt, f(0, .7)));
      r.over += col(2, 'in about 30 minutes', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, 'full round: about 100', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, 'until no new failure types', 'plain', inA(lt, f(1, .6)));
      r.over += col(6, 'theoretical saturation', 'mint', inA(lt, f(1, .9)));
      return r;
    },

    cadence: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A major change' }, { k: 'ledger', n: '100 fresh traces', o: { rows: 6 } }, { k: 'lens', n: 'A full round', hi: lt < L[1] });
      r.over += col(0, 'full round: after big changes', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'often every 2 to 4 weeks', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'at least 100 fresh traces', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, 'weekly: 10 to 20 odd traces', 'mint', inA(lt, f(1, .5)));
      return r;
    },

    pick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'All traces', o: { rows: 6 } }, { k: 'funnel', n: 'Pick', hi: true }, { k: 'lens', n: 'You read' });
      r.over += col(0, 'random first, then targeted', 'mint', inA(lt, f(0, .5)));
      r.over += col(3, 'clusters of similar questions', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'outliers: long, slow', 'violet', inA(lt, f(1, .75)));
      r.over += col(5, 'flags from a classifier', 'violet', inA(lt, f(2, .3)));
      r.over += col(6, 'flag: "mentions a fee"', 'plain', inA(lt, f(2, .55)));
      r.over += col(7, 'negative user feedback', 'violet', inA(lt, f(2, .85)));
      return r;
    },

    random: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'Targeted traces' : 'Flagged tickets', o: { rows: 5 } }, { k: 'lens', n: 'You read' }, { k: 'form', n: map ? 'Random traces' : 'A few random ones', hi: true });
      r.over += col(0, 'flagged tickets first', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'a few random ones too', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'some failures raise no alarm', 'sand', inA(lt, f(0, .85)));
      r.over += col(4, 'flagged: targeted traces', 'violet', inA(lt, f(1, .2)));
      r.over += col(5, 'random: the unpredicted ones', 'violet', inA(lt, f(1, .5)));
      r.over += col(6, 'random in every batch', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    who: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 } }, { k: 'person', n: 'The domain expert', icon: 'user', hi: true }, { k: 'form', n: 'Final labels' });
      r.over += col(0, 'who knows right owns labels', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'the benevolent dictator', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'one expert, the final call', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'for this bot: you', 'mint', inA(lt, f(1, .4)));
      return r;
    },

    never: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 } }, { k: 'person', n: 'You', icon: 'user', hi: true }, { k: 'model', n: 'Not the model', tone: 'danger' });
      r.over += col(0, 'kept from the model', 'danger', inA(lt, f(0, .2)));
      r.over += col(1, '1. the first open coding', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, '2. the check of the groups', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, '3. hand labels for a judge', 'plain', inA(lt, f(1, .4)));
      r.over += col(4, '4. the root-cause search', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    tools: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'A CSV file', icon: 'file', o: { rows: 5 } }, { k: 'app', n: 'A small viewer', hi: lt >= f(0, .7) }, { k: 'lens', n: 'You read' });
      r.over += col(0, 'CSV + spreadsheet: enough', 'mint', inA(lt, f(0, .4)));
      r.over += col(1, 'long traces: a viewer', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'conversation first', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, 'chunks hidden until asked', 'violet', inA(lt, f(1, .5)));
      r.over += col(5, 'progressive disclosure', 'mint', inA(lt, f(1, .85)));
      r.over += col(7, 'one-key labels', 'violet', inA(lt, f(2, .3)));
      r.over += col(8, 'progress: 45 of 100', 'violet', inA(lt, f(2, .75)));
      return r;
    },

    tally: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .55) ? 0 : lt < f(1, .8) ? 1 : 2;
      var B = [{ label: 'top group', p: .38, t: '38%' }, { label: 'top two', p: .69, t: '69%' }];
      var r = bars(lt, { n: 'tally.py', rows: 5, icon: 'file' }, B.slice(0, n), n ? 'running share of 13 fails' : '', lt >= L[1] && lt < f(1, .5));
      r.over += col(0, 'review.py: all three', 'plain', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'tally.py: counts + a share', 'plain', inA(lt, f(0, .75)), 'file');
      r.over += col(3, 'top group: 5 of 13', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'next group: 4 of 13', 'violet', inA(lt, f(1, .45)));
      r.over += col(5, 'running share: 38%, then 69%', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 } }, { k: 'lens', n: 'You: 30 first', hi: true }, { k: 'trays', n: 'Groups' });
      r.over += col(0, 'read 30 yourself first', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'random in every batch', 'mint', inA(lt, f(0, .5)), 'check');
      r.over += col(2, 'you own the labels', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'a spreadsheet to start', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: Building a test set', 'plain', inA(lt, f(1, .4)));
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

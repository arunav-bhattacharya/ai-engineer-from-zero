/* House 3D frames for "Where test cases come from" (w07d3-sources).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Building a test set: test accounts as payment cards (the QA team's accounts), the case file testset.jsonl as a table, the Acme docs, and you. Sources are a ranked shelf; privacy is a gate. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Where cases come from', order: 'Sources, in order', accounts: 'Why an account exists', privacy: 'Sources, by privacy', fake: 'Fake docs only', verdict: 'A clear verdict', suspect: 'Suspect the case', moral: 'The moral' };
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
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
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
      var r = trio(lt, { k: 'ledger', n: 'Real use', o: { rows: 5 }, hi: lt < L[1] }, { k: 'form', n: 'A task' }, { k: 'table', n: 'testset.jsonl', icon: 'file', o: { rows: 4, cols: 2 }, hi: lt >= L[1] });
      r.over += col(0, 'code checks need cases', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'best: from real use', 'mint', inA(lt, f(0, .8)));
      r.over += col(3, 'bug reports become tasks', 'violet', inA(lt, f(1, .4)));
      r.over += col(4, 'tickets become tasks', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'shelf', n: 'Sources, ranked' }, { k: 'form', n: 'Cases', hi: true }, { k: 'table', n: 'testset.jsonl', icon: 'file', o: { rows: 4, cols: 2 } });
      r.over += col(0, '1. error analysis fails', 'mint', inA(lt, f(0, .35)));
      r.over += col(1, '2. bug reports, tickets', 'mint', inA(lt, f(0, .75)));
      r.over += col(2, '3. common log questions', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'common ones: golden cases', 'violet', inA(lt, f(1, .5)));
      r.over += col(4, '4. edge, synthetic: gaps', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    accounts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'A real failure' : 'A real customer', icon: 'user' }, { k: 'receipt', n: map ? 'A bug report' : 'A real bug', tone: 'danger', o: { lines: 3 } },
        { k: 'card', n: map ? 'A case' : 'Past-due account', o: { last4: '4410', mat: 'orange' }, hi: true });
      r.over += col(0, 'a real customer hit a bug', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'the bug made the account', 'sand', inA(lt, f(0, .85)));
      r.over += col(3, 'real failure: a case', 'violet', inA(lt, f(1, .35)));
      r.over += col(4, 'invented ones come last', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    privacy: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Payment data', o: { rows: 5 } }, { k: 'gate', n: 'Privacy first', o: { state: 'closed' }, hi: true }, { k: 'table', n: 'Cases', o: { rows: 4, cols: 2 } });
      r.over += col(0, 'payment data: sensitive', 'danger', inA(lt, f(0, .2)));
      r.over += col(1, '1. data you may inspect', 'mint', inA(lt, f(0, .55)));
      r.over += col(2, '2. experts who may see it', 'mint', inA(lt, f(0, .85)));
      r.over += col(3, '3. redacted traces', 'plain', inA(lt, f(1, .2)));
      r.over += col(4, 'names, numbers removed', 'plain', inA(lt, f(1, .55)));
      r.over += col(5, '4. synthetic data, last', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    fake: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Acme docs (fake)', hi: true }, { k: 'form', n: 'Practice cases' }, { k: 'table', n: 'testset.jsonl', icon: 'file', o: { rows: 4, cols: 2 } });
      r.over += col(0, 'fake Acme BillPay docs only', 'violet', inA(lt, f(0, .3)), 'file');
      r.over += col(1, 'no real customer messages', 'danger', inA(lt, f(0, .75)));
      return r;
    },

    verdict: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, split = lt >= L[1];
      var r = trio(lt, { k: 'form', n: 'One case' }, { k: 'person', n: 'Two experts', icon: 'user' }, { k: 'receipt', n: split ? 'Pass? Fail?' : 'The same verdict', tone: split ? 'danger' : 'mint', o: { lines: 2 }, hi: true });
      r.over += col(0, 'two experts, one verdict', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'they disagree: unclear case', 'sand', inA(lt, f(1, .3)));
      r.over += col(3, 'unclear: it measures nothing', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    suspect: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Case: one wrong fact', tone: 'danger', hi: true }, { k: 'app', n: 'Bill-pay bot' }, { k: 'dice', n: 'Fails every run', o: { value: 1 } });
      r.over += col(0, 'fails every run?', 'sand', inA(lt, f(0, .2)));
      r.over += col(1, 'suspect the case first', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'wrong fact: right answers fail', 'danger', inA(lt, f(0, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'shelf', n: 'Real failures first' }, { k: 'gate', n: 'No real data', o: { state: 'closed' } }, { k: 'table', n: 'Clear cases', o: { rows: 4, cols: 2 }, hi: true });
      r.over += col(0, 'real failures first', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'tickets and logs next', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'no real customer data', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(3, 'every verdict clear', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'next: odd messages', 'plain', inA(lt, f(1, .4)));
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

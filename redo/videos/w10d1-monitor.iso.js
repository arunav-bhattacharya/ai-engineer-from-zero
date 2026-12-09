/* House 3D frames for "Watch a few numbers, and alert on change" (w10d1-monitor).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A depot manager watches late, lost and sent-back parcels: your latency, errors and thumbs down. Bars show the drift study. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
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
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins],
    // Week 10: backends, deploys, budgets and secrets.
    server: [function (x, y) { return G.server(x, y); }, D.Server], container: [G.container, D.Container], gauge: [G.gauge, D.Gauge],
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'One trace, or all of them', quality: 'Quality, refusals, errors', speed: 'Latency, cost, feedback', depot: 'The depot manager', metrics: 'Metrics notice, traces explain', drift: 'Drift', shapes: 'Simple shapes', alert: 'Alerts a person can act on', moral: 'A few numbers, a baseline' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Bill-pay bot' }, { k: 'ledger', n: 'Every trace' }, { k: 'gauge', n: 'Monitoring', o: { value: .45 }, hi: true });
      r.over += col(0, 'a trace: one request', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'monitoring: every request', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'keep the dashboard small', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    quality: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Live traffic' }, { k: 'scales', n: 'Judges on a sample', hi: lt < L[1] }, { k: 'gauge', n: 'Pass rate', o: { value: .7 }, hi: lt >= L[1] });
      r.over += col(0, 'quality: judge pass rate', 'mint', inA(lt, f(0, .4)));
      r.over += col(1, 'live traffic: an online eval', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'replies that refuse', 'sand', inA(lt, f(1, .45)));
      r.over += col(4, 'requests that fail', 'sand', inA(lt, f(1, .7)));
      r.over += col(5, 'guardrail trips', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    speed: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Bill-pay bot' }, { k: 'stopwatch', n: 'p95 and TTFT', o: { value: .6 }, hi: lt < L[1] }, { k: 'coins', n: 'Cost per request', hi: lt >= L[1] });
      r.over += col(0, 'p95: 95% finish faster', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'TTFT: the first token', 'plain', inA(lt, f(0, .85)));
      r.over += col(3, 'tokens in and out', 'plain', inA(lt, f(1, .25)));
      r.over += col(4, 'thumbs down per rated reply', 'sand', inA(lt, f(1, .6)));
      return r;
    },

    depot: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'You' : 'Depot manager' }, { k: 'gauge', n: map ? 'Your few numbers' : 'Late, lost, sent back', o: { value: .55 }, hi: lt < L[2] }, { k: 'ledger', n: map ? 'Ten traces' : 'Ten parcels', hi: lt >= L[2] });
      r.over += col(0, 'late = latency', 'violet', inA(lt, f(1, .35)));
      r.over += col(1, 'lost = errors', 'violet', inA(lt, f(1, .6)));
      r.over += col(2, 'sent back = thumbs down', 'violet', inA(lt, f(1, .85)));
      r.over += col(4, 'a jump: read ten', 'mint', inA(lt, f(2, .6)));
      return r;
    },

    metrics: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gauge', n: 'Token metric', o: { value: .85 }, hi: lt < L[1] }, { k: 'lens', n: 'Ten traces, that day', hi: lt >= L[1] }, { k: 'ledger', n: 'The step that grew' });
      r.over += col(0, 'gen_ai.client.token.usage', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'gen_ai.client.operation.duration', 'plain', inA(lt, f(0, .7)));
      r.over += col(2, 'operation.time_to_first_chunk', 'plain', inA(lt, f(0, .92)));
      r.over += col(4, 'metrics notice, traces explain', 'mint', inA(lt, f(1, .45)));
      r.over += col(5, 'error analysis on live traffic', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    drift: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, r;
      if (lt < L[1]) {
        r = trio(lt, { k: 'person', n: 'What users ask', o: { role: 'customer', face: 'right' } }, { k: 'model', n: 'Same model name', tone: lt >= f(0, .6) ? 'danger' : 'plain', hi: true }, { k: 'receipt', n: 'What it answers' });
      } else {
        var n = lt < f(1, .4) ? 0 : (lt < f(1, .62) ? 1 : 2);
        var B = [{ label: 'March 2023', p: .84, t: '84%' }, { label: 'June 2023', p: .51, t: '51%' }];
        r = bars(lt, { n: 'GPT-4, one task', rows: 3 }, B.slice(0, n), n ? 'accuracy' : '', true);
      }
      r.over += col(0, 'drift: a slow change', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'same name, new model', 'danger', inA(lt, f(0, .85)));
      return r;
    },

    shapes: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'A baseline week', o: { rows: 4 } }, { k: 'scales', n: 'Compare', hi: true }, { k: 'gauge', n: 'This week', o: { value: .6 } });
      r.over += col(0, 'question length', 'plain', inA(lt, f(0, .65)));
      r.over += col(1, 'router label mix', 'plain', inA(lt, f(0, .9)));
      r.over += col(2, 'answer length', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'refusal rate', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    alert: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gauge', n: 'Judge pass rate', o: { value: .4 } }, { k: 'gate', n: 'monitor.py', o: { state: 'closed' }, hi: true }, { k: 'person', n: 'A person acts' });
      r.over += col(0, 'alert on what users feel', 'mint', inA(lt, f(0, .3)));
      r.over += col(1, 'a person can act on it', 'mint', inA(lt, f(0, .75)));
      r.over += col(2, '12 answers: noise', 'danger', inA(lt, f(1, .75)));
      r.over += col(3, 'pass rate: 5 points below', 'sand', inA(lt, f(2, .2)));
      r.over += col(4, 'cost: 25% above', 'sand', inA(lt, f(2, .45)));
      r.over += col(5, 'tune: rare and real', 'violet', inA(lt, f(2, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'gauge', n: 'Metrics: notice', o: { value: .45 }, hi: true }, { k: 'lens', n: 'Traces: explain' }, { k: 'ledger', n: 'The cause' });
      r.over += col(0, 'a few numbers', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'against a baseline', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(3, 'next: Guardrails', 'plain', inA(lt, f(1, .3)));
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

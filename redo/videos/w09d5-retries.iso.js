/* House 3D frames for "One retry layer, and the right errors" (w09d5-retries).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Durable agents with Temporal: the workflow and its activities, the model provider, the Temporal server as a ledger (the history). The analogy is a busy phone line: an intern who redials three times (the SDK), sent again ten times by an assistant (Temporal). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One bad minute', both: 'Two layers retry', guess: 'The layers multiply', phone: 'A busy phone line', zero: 'Retries belong to Temporal', let: 'What Temporal retries', timeouts: 'Timeouts on purpose', idem: 'Idempotent activities', live: 'Watch it live', moral: 'The moral' };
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
      var r = trio(lt, { k: 'app', n: 'Activity: call_llm' }, { k: 'model', n: 'Model provider: overloaded', tone: 'sand', hi: true }, { k: 'ledger', n: 'Temporal history' });
      r.over += col(0, 'overload errors for a minute', 'sand', inA(lt, f(0, 0.8)));
      r.over += col(2, 'two layers want to retry', 'violet', inA(lt, f(1, 0.45)));
      r.over += col(3, 'which one gets the job?', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    both: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Temporal: retries', hi: true }, { k: 'tool', n: 'SDK: retries too' }, { k: 'model', n: 'Model provider', tone: 'sand' });
      r.over += col(0, 'the SDK retries on its own', 'plain', inA(lt, f(0, 0.25)));
      r.over += col(1, 'Temporal retries too', 'plain', inA(lt, f(0, 0.45)));
      r.over += col(2, 'neither knows the other', 'sand', inA(lt, f(0, 0.75)));
      return r;
    },

    guess: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Temporal: 10 tries' }, { k: 'tool', n: 'SDK: 3 tries', hi: true }, { k: 'model', n: 'Model provider', tone: 'sand' });
      r.over += col(0, '3 attempts x 10 attempts', 'plain', inA(lt, f(0, 0.4)));
      r.over += col(1, 'how many calls?', 'violet', inA(lt, f(0, 0.9)));
      r.over += col(2, '30 calls', 'danger', inA(lt, f(1, 0.2)));
      r.over += col(3, 'the layers multiply', 'sand', inA(lt, f(1, 0.7)));
      return r;
    },

    phone: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(1, 0.5) ? { k: 'app', n: 'Temporal' } : { k: 'person', n: 'An assistant' }), (lt >= f(1, 0.5) ? { k: 'tool', n: 'The SDK', hi: true } : { k: 'person', n: 'An intern: 3 redials', hi: true }), (lt >= f(1, 0.5) ? { k: 'model', n: 'Model provider', tone: 'sand' } : { k: 'app', n: 'The bank: busy', tone: 'sand' }));
      r.over += col(0, 'the intern redials 3 times', 'plain', inA(lt, f(0, 0.7)));
      r.over += col(1, 'sent again, 10 times', 'sand', inA(lt, f(1, 0.3)));
      r.over += col(2, 'intern = SDK', 'violet', inA(lt, f(1, 0.75)));
      r.over += col(3, 'assistant = Temporal', 'violet', inA(lt, f(1, 0.9)));
      r.over += col(4, 'report the first failure', 'mint', inA(lt, f(2, 0.7)));
      return r;
    },

    zero: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Temporal: retries', hi: true }, { k: 'tool', n: 'Client: max_retries=0' }, { k: 'model', n: 'Model provider' });
      r.over += col(0, 'two rules from the recipe', 'plain', inA(lt, f(0, 0.2)));
      r.over += col(1, 'max_retries=0', 'violet', inA(lt, f(0, 0.6)));
      r.over += col(2, '"retries belong to Temporal"', 'mint', inA(lt, f(0, 0.95)));
      r.over += col(3, '400, 401, 403, 404, 422', 'sand', inA(lt, f(1, 0.45)));
      r.over += col(4, 'non-retryable: fail fast', 'danger', inA(lt, f(1, 0.85)));
      return r;
    },

    let: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Model provider: 429, 5xx', tone: 'sand' }, { k: 'app', n: 'Temporal: backoff', hi: true }, { k: 'stopwatch', n: 'Longer waits' });
      r.over += col(0, '429: rate limited', 'plain', inA(lt, f(0, 0.3)));
      r.over += col(1, '5xx: the provider side', 'plain', inA(lt, f(0, 0.55)));
      r.over += col(2, 'overloads: in this group', 'sand', inA(lt, f(0, 0.9)));
      r.over += col(3, 'backoff: the wait grows', 'mint', inA(lt, f(1, 0.6)));
      return r;
    },

    timeouts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'stopwatch', n: 'start_to_close: 60 s' }, { k: 'app', n: 'Activity attempts', hi: true }, { k: 'stopwatch', n: 'schedule_to_close: 10 min' });
      r.over += col(0, 'default: 1 s, doubles to 100 s', 'plain', inA(lt, f(0, 0.5)));
      r.over += col(1, 'it never stops', 'danger', inA(lt, f(0, 0.9)));
      r.over += col(2, 'one attempt: 60 seconds', 'violet', inA(lt, f(1, 0.35)));
      r.over += col(3, 'all attempts: 10 minutes', 'violet', inA(lt, f(1, 0.75)));
      r.over += col(4, 'no outage holds a run', 'mint', inA(lt, f(1, 0.95)), 'check');
      return r;
    },

    idem: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Activity: runs twice?' }, { k: 'key', n: 'Idempotency key', hi: true }, { k: 'table', n: 'One payment', o: { rows: 2 } });
      r.over += col(0, 'an activity can run again', 'sand', inA(lt, f(0, 0.4)));
      r.over += col(1, 'two runs = one effect', 'violet', inA(lt, f(0, 0.85)));
      r.over += col(3, 'the payment tool: a key', 'mint', inA(lt, f(1, 0.4)), 'check');
      r.over += col(4, 'workflow ID + request ID', 'plain', inA(lt, f(1, 0.85)));
      return r;
    },

    live: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, (lt >= f(2, 0) ? { k: 'app', n: 'Worker: normal address', tone: 'mint' } : { k: 'app', n: 'Worker: wrong address', tone: 'sand' }), { k: 'ledger', n: 'Temporal UI', hi: true }, { k: 'person', n: 'Approval: asked' });
      r.over += col(0, 'nothing listens there', 'sand', inA(lt, f(0, 0.7)));
      r.over += col(1, 'attempts 1, 2, 3, 4', 'plain', inA(lt, f(1, 0.3)));
      r.over += col(2, 'gaps: 2, 4, 8 seconds', 'plain', inA(lt, f(1, 0.5)));
      r.over += col(3, 'same run carries on', 'mint', inA(lt, f(2, 0.5)), 'check');
      r.over += col(4, 'fixed under a live workflow', 'violet', inA(lt, f(2, 0.9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Temporal: one layer', hi: true }, { k: 'stopwatch', n: 'Timeouts' }, { k: 'key', n: 'Idempotency key' });
      r.over += col(0, 'one retry layer: Temporal', 'mint', inA(lt, f(0, 0.2)), 'check');
      r.over += col(1, 'client errors fail fast', 'mint', inA(lt, f(0, 0.45)), 'check');
      r.over += col(2, 'timeouts cap the run', 'mint', inA(lt, f(0, 0.7)), 'check');
      r.over += col(3, 'every write: idempotent', 'mint', inA(lt, f(0, 0.95)), 'check');
      r.over += col(5, 'next: a yes reaches the run', 'plain', inA(lt, f(1, 0.5)));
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

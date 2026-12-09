/* House 3D frames for "One retry owner, and the Quarkus version" (w10d6-retries).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The radio again: the engineer and the presenter both restart the broadcast. Two retry layers multiply into fifteen calls, then the Quarkus Multi and its recovery. */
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
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], mic: [G.mic, D.Mic], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'How many calls?', temporal: 'Two retry layers', multiply: 'The layers multiply', radio: 'Two people restart', owner: 'One retry owner', quarkus: 'The Quarkus version', mapper: 'No mapper on a stream', guards: 'Guardrails and long work', moral: 'One owner, one recovery' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'Workflow engine', o: { units: 2 } }, { k: 'tool', n: 'Claude SDK' }, { k: 'model', n: 'The model', hi: true });
      r.over += col(0, 'the SDK retries', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'the engine retries too', 'plain', inA(lt, f(0, .65)));
      r.over += col(2, 'how many calls?', 'sand', inA(lt, f(0, .9)));
      return r;
    },

    temporal: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'Temporal', o: { units: 2 }, hi: lt < L[1] }, { k: 'tool', n: 'Claude SDK', hi: lt >= L[1] }, { k: 'model', n: 'The model' });
      r.over += col(0, 'Temporal retries the activity', 'plain', inA(lt, f(0, .6)));
      r.over += col(1, 'SDK: 1 call + 2 retries', 'plain', inA(lt, f(1, .5)));
      r.over += col(2, '3 tries per attempt', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    multiply: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var B = [{ label: 'SDK only', p: .2, t: '3' }, { label: 'Temporal only', p: .333, t: '5' }, { label: 'both', p: 1, t: '15' }];
      var r = bars(lt, { n: 'One failing call', rows: 3 }, out ? B : B.slice(0, 2), 'model calls', out);
      r.over += col(0, '5 attempts by Temporal', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'Make a guess', 'sand', win(lt, f(0, .8), L[1]));
      r.over += col(1, '5 x 3 = 15 calls', 'danger', inA(lt, f(1, .15)));
      r.over += col(2, 'default policy: no limit', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    radio: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'person', n: map ? 'Engineer = Temporal' : 'The engineer', o: { role: 'engineer', face: 'right' }, tone: map ? 'violet' : 'plain' }, { k: 'mic', n: 'Restart, twice', tone: 'danger', hi: true }, { k: 'person', n: map ? 'Presenter = the SDK' : 'The presenter', o: { role: 'agent', face: 'left' }, tone: map ? 'violet' : 'plain' });
      r.over += col(0, 'both restart after a cut', 'sand', inA(lt, f(0, .5)));
      r.over += col(1, 'listeners hear it twice', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'one owner for the restart', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    owner: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'Temporal: the owner', o: { units: 2 }, hi: lt < L[1] }, { k: 'tool', n: 'SDK: max_retries=0' }, { k: 'model', n: 'The model' });
      r.over += col(0, 'one retry owner', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'SDK in activities: 0 retries', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'the Claude loop recipe', 'violet', inA(lt, f(0, .9)));
      r.over += col(4, 'ramp traffic up slowly', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'near 10 min: stream or Batch', 'sand', inA(lt, f(1, .85)));
      return r;
    },

    quarkus: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'AI service' }, { k: 'app', n: 'REST resource', hi: true }, { k: 'person', n: 'Client', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'returns a Mutiny Multi', 'violet', inA(lt, f(0, .6)));
      r.over += col(1, '@Produces(SERVER_SENT_EVENTS)', 'plain', inA(lt, f(1, .15)));
      r.over += col(2, '@RestStreamElementType(JSON)', 'plain', inA(lt, f(1, .3)));
      r.over += col(3, 'Multi<String>: token by token', 'plain', inA(lt, f(1, .65)));
      r.over += col(4, 'tokens become events', 'mint', inA(lt, f(1, .92)), 'check');
      return r;
    },

    mapper: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var r = trio(lt, { k: 'app', n: fix ? 'Recover in the Multi' : 'REST resource', tone: fix ? 'mint' : 'plain', hi: fix }, { k: 'gate', n: 'ExceptionMapper: idle', o: { state: 'open' }, tone: 'danger' }, { k: 'person', n: 'Client', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'mappers: not on a stream', 'danger', inA(lt, f(0, .4)));
      r.over += col(1, 'tidy JSON: never sent', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'emit an error item', 'mint', inA(lt, f(1, .5)), 'check');
      r.over += col(4, 'same as the error event', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    guards: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Multi method' }, { k: 'gate', n: 'Output guardrail', o: { state: 'closed' }, hi: lt < L[1] }, { k: 'hourglass', n: 'The whole reply, held', tone: 'danger' });
      r.over += col(0, 'holds the whole reply', 'danger', inA(lt, f(0, .55)));
      r.over += col(1, 'no longer a stream', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'long work: a workflow', 'violet', inA(lt, f(1, .55)));
      r.over += col(4, 'it streams its progress', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'One retry owner', o: { units: 2 } }, { k: 'app', n: 'Recover in the Multi', hi: true }, { k: 'person', n: 'Client', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'one owner, capped attempts', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(1, 'recover inside the Multi', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(3, 'next: A chat UI', 'plain', inA(lt, f(1, .4)));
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

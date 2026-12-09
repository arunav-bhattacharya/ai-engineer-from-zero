/* House 3D frames for "Routing, caching and batching: the $197 month" (w10d5-route).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The courier of Cost control: the dispatcher sends a letter by bike and a crate by truck. Router rules, caching and batching, then bars for the 80/20 mix and the cache. */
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


  var BEAT = { ask: 'Why pay full price?', courier: 'Bike or truck', router: 'Three cheap ideas', quiet: 'Quality drops quietly', cache: 'Prompt caching', batch: 'Batch what can wait', mix: 'Price the mix', cachemix: 'Add the cache', moral: 'Route, cache, batch' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'Easy questions' }, { k: 'model', n: 'The strong model', hi: true }, { k: 'coins', n: 'Full price, every time', tone: 'danger' });
      r.over += col(0, 'most questions: easy', 'mint', inA(lt, f(0, .45)));
      r.over += col(1, 'why pay full price?', 'sand', inA(lt, f(0, .85)));
      return r;
    },

    courier: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, brk = lt >= L[1];
      var r = trio(lt, { k: 'container', n: 'A parcel', o: { label: 'parcel' } }, { k: 'person', n: 'The dispatcher', o: { role: 'person', face: 'right' }, hi: true }, { k: 'signpost', n: 'Bike or truck', tone: brk ? 'danger' : 'plain' });
      r.over += col(0, 'dispatcher = the router', 'violet', inA(lt, f(0, .62)));
      r.over += col(1, 'bike = the cheap model', 'violet', inA(lt, f(0, .8)));
      r.over += col(2, 'truck = the strong model', 'violet', inA(lt, f(0, .95)));
      r.over += col(4, 'a router cannot weigh a question', 'danger', inA(lt, f(1, .55)));
      r.over += col(5, 'cheap model: sure, and wrong', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    router: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, esc = lt >= L[1] && lt < L[2];
      var r = trio(lt, { k: 'form', n: 'A question' }, { k: 'model', n: 'Cheap model', hi: esc }, { k: 'model', n: 'Strong model', hi: lt < L[1] || esc });
      r.over += col(0, '1: long, or why? strong model', 'plain', inA(lt, f(0, .6)));
      r.over += col(1, '2: "NOT SURE"? one strong try', 'plain', inA(lt, f(1, .45)));
      r.over += col(2, 'escalation pays for both calls', 'sand', inA(lt, f(1, .9)));
      r.over += col(3, '3: budget spent? stay cheap', 'plain', inA(lt, f(2, .6)));
      return r;
    },

    quiet: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Cheap model' }, { k: 'app', n: 'No error', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'a worse answer', 'danger', inA(lt, f(0, .55)));
      r.over += col(1, 'and nothing errors', 'danger', inA(lt, f(0, .9)));
      r.over += col(2, 'gateway fallback: still a 200', 'sand', inA(lt, f(1, .4)));
      r.over += col(4, 'evals with the router on', 'mint', inA(lt, f(1, .8)), 'check');
      r.over += col(5, 'pass rate per tier', 'mint', inA(lt, f(1, .95)), 'check');
      return r;
    },

    cache: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, end = lt >= L[2];
      var r = trio(lt, { k: 'docs', n: 'Stable start', hi: lt < L[1] }, { k: 'form', n: end ? 'Question last' : 'The question' }, { k: 'model', n: 'The model' });
      r.over += col(0, 'write: 1.25x input', 'plain', inA(lt, f(1, .3)));
      r.over += col(1, 'read: 0.1x', 'mint', inA(lt, f(1, .6)));
      r.over += col(2, 'Sonnet, Opus read: 0.05x', 'mint', inA(lt, f(1, .9)));
      r.over += col(3, 'an exact start only', 'sand', inA(lt, f(2, .25)));
      r.over += col(4, 'timestamp on top: no hits', 'danger', inA(lt, f(2, .85)));
      return r;
    },

    batch: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Nightly evals' }, { k: 'hourglass', n: 'Batch API', hi: true }, { k: 'coins', n: 'Half price', tone: 'mint' });
      r.over += col(0, '50% off, if it can wait', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'evals, summaries: a fit', 'plain', inA(lt, f(0, .7)));
      r.over += col(2, 'live chat: no fit', 'danger', inA(lt, f(0, .95)));
      r.over += col(4, 'Batch: no ZDR', 'sand', inA(lt, f(1, .7)));
      return r;
    },

    mix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var B = [{ label: 'all Sonnet', p: 1, t: '$1,500' }, { label: '80/20 mix', p: .24, t: '$360' }];
      var r = bars(lt, { n: '10,000 a day', rows: 3 }, out ? B : B.slice(0, 1), 'per month', out);
      r.over += col(0, 'Haiku: the easy 80%', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'Sonnet: the hard 20%', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, 'Make a guess', 'sand', win(lt, f(0, .85), L[1]));
      r.over += col(2, '$0.0012 a question', 'plain', inA(lt, f(1, .2)));
      r.over += col(3, '76% less', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    cachemix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var B = [{ label: 'all Sonnet', p: 1, t: '$1,500' }, { label: '80/20 mix', p: .24, t: '$360' }, { label: 'mix + cache', p: .1315, t: '$197' }];
      var r = bars(lt, { n: '10,000 a day', rows: 3 }, out ? B : B.slice(0, 2), 'per month', out);
      r.over += col(0, '1,200 of 1,500 tokens: cached', 'violet', inA(lt, f(0, .55)));
      r.over += col(1, 'only 300 at full price', 'plain', inA(lt, f(0, .9)));
      r.over += col(2, 'about $6.60 a day', 'plain', inA(lt, f(1, .45)));
      r.over += col(3, 'about $197 a month', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Cheap first' }, { k: 'docs', n: 'Cache the start' }, { k: 'hourglass', n: 'Batch what waits', hi: true });
      r.over += col(0, 'cache writes cost extra', 'sand', inA(lt, f(0, .35)));
      r.over += col(1, '80/20: only if evals agree', 'sand', inA(lt, f(0, .85)));
      r.over += col(2, 'route easy to cheap', 'mint', inA(lt, f(1, .2)), 'check');
      r.over += col(3, 'escalate when unsure', 'mint', inA(lt, f(1, .35)), 'check');
      r.over += col(4, 'cache, then batch', 'mint', inA(lt, f(1, .6)), 'check');
      r.over += col(5, 'next: budgets and caps', 'plain', inA(lt, f(1, .85)));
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

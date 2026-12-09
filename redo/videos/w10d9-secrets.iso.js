/* House 3D frames for "Cost limits and secrets in CI" (w10d9-secrets).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The car again: a fuel card with a monthly limit and keys in a key safe. Free checks on pull requests, the paid judge at night, a capped workspace, GitHub secrets and OIDC. */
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
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], mic: [G.mic, D.Mic], car: [function (x, y) { return G.box(x, y, 44, 26); }, function (a) { a.a = 44; a.t = 26; a.icon = false; a.label = a.label || 'car'; return D.Block(a); }], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { ask: 'Where do limits and keys go?', limits: 'Limits in more than one place', car: 'A fuel card and a key safe', workspace: 'A workspace for CI', judge: 'Why not the local judge?', secrets: 'Three rules for secrets', oidc: 'No key at all', moral: 'Free, capped, encrypted' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Every push' }, { k: 'coins', n: 'Eval spend', o: { stacks: [3, 6] }, hi: true }, { k: 'vault', n: 'The keys' });
      r.over += col(0, 'quiet spend on every push', 'danger', inA(lt, f(0, .45)));
      r.over += col(1, 'where do the limits go?', 'sand', inA(lt, f(0, .75)));
      r.over += col(2, 'where do the keys live?', 'sand', inA(lt, f(0, .92)));
      return r;
    },

    limits: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Pull request' }, { k: 'model', n: 'Small local model', tone: 'mint', hi: lt < L[1] }, { k: 'scales', n: 'Paid judge: nightly', hi: lt >= L[1] });
      r.over += col(0, 'PRs: code checks only', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'local model: free', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(2, 'the judge: only at night', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, 'timeout: a stuck job stops', 'plain', inA(lt, f(1, .6)));
      r.over += col(4, 'concurrency: old run cancels', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    car: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'car', n: map ? 'Car = your CI' : 'Company car', tone: map ? 'violet' : 'plain' }, { k: 'card', n: map ? 'Card = capped workspace' : 'Fuel card', tone: map ? 'violet' : 'plain', hi: lt < f(0, .55) }, { k: 'vault', n: map ? 'Safe = GitHub secrets' : 'Key safe', tone: map ? 'violet' : 'plain', hi: lt >= f(0, .55) && !map });
      r.over += col(0, 'a monthly limit', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'keys: never in the glove box', 'danger', inA(lt, f(0, .9)));
      r.over += col(3, 'glove box = your repo', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    workspace: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'key', n: 'Nightly key' }, { k: 'gauge', n: 'CI workspace', o: { value: .55 }, hi: true }, { k: 'coins', n: 'Monthly cap', o: { stacks: [2, 4] } });
      r.over += col(0, 'a workspace: keys + limits', 'plain', inA(lt, f(0, .7)));
      r.over += col(1, 'cap the monthly spend', 'mint', inA(lt, f(1, .25)), 'check');
      r.over += col(2, 'scope the key to it', 'mint', inA(lt, f(1, .45)), 'check');
      r.over += col(3, 'Default Workspace: no cap', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    judge: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'scales', n: 'Local judge model', tone: out ? 'danger' : 'plain' }, { k: 'server', n: 'GitHub runner', o: { units: 2 }, hi: true }, { k: 'model', n: 'Bot models: fit', tone: lt >= L[2] ? 'mint' : 'plain' });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, 'judge: 16 to 19 GB', 'danger', inA(lt, f(1, .3)));
      r.over += col(1, 'runner: 14 GB of disk', 'plain', inA(lt, f(1, .55)));
      r.over += col(2, 'at most 16 GB of memory', 'plain', inA(lt, f(1, .75)));
      r.over += col(3, 'no GPU', 'danger', inA(lt, f(1, .92)));
      r.over += col(4, 'the small models fit', 'mint', inA(lt, f(2, .5)), 'check');
      return r;
    },

    secrets: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fork = lt >= L[1];
      var r = trio(lt, { k: 'person', n: fork ? 'A fork' : 'Workflow', o: { role: 'person', face: 'right' } }, { k: 'gate', n: fork ? 'No secrets' : 'Secrets', o: { state: fork ? 'closed' : 'open' }, tone: fork ? 'danger' : 'plain' }, { k: 'vault', n: 'GitHub secrets', hi: true });
      r.over += col(0, 'never in the repo', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(1, 'GitHub encrypts them', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, '1: forks get no secrets', 'violet', inA(lt, f(1, .4)));
      r.over += col(3, '2: reusable? the caller passes', 'violet', inA(lt, f(2, .4)));
      r.over += col(4, '3: no secret in an if', 'violet', inA(lt, f(2, .85)));
      return r;
    },

    oidc: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'server', n: 'GitHub job', o: { units: 2 } }, { k: 'receipt', n: 'OIDC token', hi: lt < L[1] }, { k: 'globe', n: 'Google credentials', hi: lt >= L[1] });
      r.over += col(0, 'Google Cloud: no key at all', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'signed: repo + branch', 'plain', inA(lt, f(0, .8)));
      r.over += col(2, 'Workload Identity Federation', 'violet', inA(lt, f(1, .2)));
      r.over += col(3, 'both expire soon', 'plain', inA(lt, f(1, .45)));
      r.over += col(4, 'permission: id-token: write', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'PRs: free checks', dx: -24 }, { k: 'scales', n: 'Paid judge: nightly' }, { k: 'vault', n: 'GitHub secrets', hi: true });
      r.over += col(0, 'free checks on pull requests', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'the paid judge at night', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'a cap on the workspace', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(3, 'keys never in the repo', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: deploy, prove, roll back', 'plain', inA(lt, f(1, .4)));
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

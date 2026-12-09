/* House 3D frames for "Deploy with no traffic, prove it, roll back" (w10d9-deploy).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The car again: a test drive on a private track before the customer gets the keys. A candidate revision with no traffic, smoke.py, traffic moves, rollback, pins and a slow rollout. */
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


  var BEAT = { ask: 'Before users see it', car: 'A test drive on a private track', build: 'Index and image', candidate: 'No traffic, then all traffic', caution: 'Two cautions', mac: 'One Mac trap', pin: 'Pin every layer', rollout: 'Roll out new models slowly', moral: 'Deploy, prove, roll back' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Merge to main' }, { k: 'container', n: 'New version', o: { label: 'image' }, hi: true }, { k: 'person', n: 'Users', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'a merge releases the bot', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'does it work before users see it?', 'sand', inA(lt, f(0, .9)));
      return r;
    },

    car: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'car', n: map ? 'New car = new revision' : 'New car', tone: map ? 'violet' : 'plain' }, { k: 'person', n: map ? 'Test drive = smoke.py' : 'Test drive', o: { role: 'engineer', face: 'right' }, tone: map ? 'violet' : 'plain', hi: true }, { k: 'person', n: 'Customer', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'a private track first', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'then the keys', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'the old car: in the garage', 'sand', inA(lt, f(0, .9)));
      r.over += col(4, 'track = no traffic', 'violet', inA(lt, f(1, .35)));
      r.over += col(5, 'old car = old revision', 'violet', inA(lt, f(1, .9)));
      return r;
    },

    build: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Help docs' }, { k: 'vdb', n: 'Index: OpenAI vectors', hi: lt < L[1] }, { k: 'container', n: 'Image: commit ID', o: { label: 'image' }, hi: lt >= L[1] });
      r.over += col(0, 'no Ollama in the service', 'sand', inA(lt, f(0, .6)));
      r.over += col(1, 'the index matches its model', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(2, 'build once, tag: commit ID', 'plain', inA(lt, f(1, .5)));
      r.over += col(3, 'push: GHCR + Artifact Registry', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    candidate: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, live = lt >= f(1, .6), back = lt >= L[2];
      var r = trio(lt, { k: 'form', n: 'smoke.py' }, { k: 'container', n: back ? 'If it fails: old one' : live ? 'Live: all traffic' : 'Candidate: no traffic', o: { label: 'candidate' }, tone: back ? 'sand' : live ? 'mint' : 'plain', hi: true }, { k: 'person', n: live && !back ? 'Users: new revision' : 'Users: old revision', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'its own URL', 'plain', inA(lt, f(0, .6)));
      r.over += col(1, 'a known fact, an off-topic one', 'plain', inA(lt, f(1, .3)));
      r.over += col(2, 'pass: all traffic moves', 'mint', inA(lt, f(1, .6)), 'check');
      r.over += col(3, 'smoke again: the live URL', 'plain', inA(lt, f(1, .9)));
      r.over += col(4, 'fail: back to the old revision', 'sand', inA(lt, f(2, .5)));
      return r;
    },

    caution: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'container', n: 'New revision', o: { label: 'new' } }, { k: 'scales', n: 'Traffic split', hi: lt >= f(1, .5) }, { k: 'container', n: 'Old revision', o: { label: 'old' } });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, 'rollback: no new health checks', 'danger', inA(lt, f(1, .3)));
      r.over += col(1, 'a split stays a split', 'sand', inA(lt, f(1, .65)));
      r.over += col(2, 'until all traffic: to latest', 'plain', inA(lt, f(1, .92)));
      r.over += col(3, 'create the service by hand', 'mint', inA(lt, f(2, .6)), 'check');
      return r;
    },

    mac: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var r = trio(lt, { k: 'docs', n: 'docker build' }, { k: 'container', n: fix ? 'linux/amd64 image' : 'arm64 image', o: { label: fix ? 'amd64' : 'arm64' }, tone: fix ? 'mint' : 'danger', hi: true }, { k: 'server', n: 'Cloud Run', o: { units: 2 } });
      r.over += col(0, 'Cloud Run: linux/amd64 only', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'an M2 Mac: arm64', 'danger', inA(lt, f(0, .75)));
      r.over += col(2, 'Cloud Run rejects it', 'danger', inA(lt, f(0, .92)));
      r.over += col(3, 'workflow: platforms amd64', 'mint', inA(lt, f(1, .4)), 'check');
      r.over += col(4, 'by hand: buildx, same platform', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    pin: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'uv.lock', hi: lt < f(0, .55) }, { k: 'container', n: 'Tag to digest', o: { label: 'digest' }, hi: lt >= f(0, .55) && lt < L[1] }, { k: 'model', n: 'Model ID in code', hi: lt >= L[1] });
      r.over += col(0, 'test what you ship', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'lock file: every package', 'plain', inA(lt, f(0, .45)));
      r.over += col(2, 'digest: the exact image', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, '4.6 on: one snapshot', 'mint', inA(lt, f(1, .45)), 'check');
      r.over += col(4, 'drift? the nightly run sees it', 'sand', inA(lt, f(1, .9)));
      return r;
    },

    rollout: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: '1 Offline', o: { rows: 3 }, hi: lt < L[1] }, { k: 'lens', n: '2 Shadow', hi: lt >= L[1] && lt < f(1, .55) }, { k: 'gauge', n: '3 Canary: 10%', o: { value: .1 }, hi: lt >= f(1, .55) });
      r.over += col(0, 'full suite + holdout set', 'plain', inA(lt, f(0, .8)));
      r.over += col(1, 'shadow: users see old answers', 'plain', inA(lt, f(1, .4)));
      r.over += col(2, 'canary: a small share', 'plain', inA(lt, f(1, .85)));
      r.over += col(3, 'watch thumbs, stops, errors, cost', 'violet', inA(lt, f(2, .45)));
      r.over += col(4, 'then all traffic, or roll back', 'mint', inA(lt, f(2, .9)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'container', n: 'No traffic first', o: { label: 'candidate' } }, { k: 'form', n: 'Smoke test', hi: true }, { k: 'person', n: 'Users', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'deploy with no traffic', 'mint', inA(lt, f(0, .15)), 'check');
      r.over += col(1, 'prove it, then move traffic', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(2, 'keep the old revision', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(3, 'pin every layer', 'mint', inA(lt, f(0, .75)), 'check');
      r.over += col(4, 'new models: roll out slowly', 'mint', inA(lt, f(0, .95)), 'check');
      r.over += col(6, 'next: User feedback', 'plain', inA(lt, f(1, .4)));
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

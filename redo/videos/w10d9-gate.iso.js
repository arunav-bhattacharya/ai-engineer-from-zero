/* House 3D frames for "The eval gate: compare with main" (w10d9-gate).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The car again: compare the alignment with the last reading. Each pull request runs the smoke set against main's saved results, allows one flip, and keeps the must-pass cases strict. */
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


  var BEAT = { ask: 'Is a fixed bar enough?', fixedbar: 'A drop above the bar', car: 'Compare with the last reading', steps: 'Compare with main', why: 'Why allow one case?', smoke: 'The smoke set', walk: 'Follow one pull request', read: 'Read why', moral: 'Compare with main' };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Pull request' }, { k: 'gate', n: 'Eval gate', o: { state: 'open' }, hi: true }, { k: 'app', n: 'Main' });
      r.over += col(0, 'under 80%: blocked', 'danger', inA(lt, f(0, .55)));
      r.over += col(1, 'is that bar enough?', 'sand', inA(lt, f(0, .9)));
      return r;
    },

    fixedbar: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, two = lt >= f(0, .35);
      var B = [{ label: 'main', p: .95, t: '95%' }, { label: 'pull request', p: .85, t: '85%' }];
      var r = bars(lt, { n: 'Smoke set', rows: 3 }, two ? B : B.slice(0, 1), 'the bar: 80%', two);
      r.over += col(0, '10 points lower', 'danger', inA(lt, f(0, .55)));
      r.over += col(1, 'still above 80%: it passes', 'sand', inA(lt, f(0, .7)));
      r.over += col(2, 'the bar never moves', 'plain', inA(lt, f(0, .9)));
      return r;
    },

    car: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'car', n: map ? 'Last reading = main' : 'Last reading', tone: map ? 'violet' : 'plain' }, { k: 'tool', n: 'Alignment', hi: true }, { k: 'gauge', n: map ? 'New reading = your PR' : 'New reading', o: { value: .62 }, tone: map ? 'violet' : 'plain' });
      r.over += col(0, 'compare with the last reading', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'a tiny wobble: normal', 'mint', inA(lt, f(0, .65)));
      r.over += col(2, 'a big change: trouble', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, 'the wobble = run noise', 'violet', inA(lt, f(1, .85)));
      return r;
    },

    steps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'Push to main', hi: lt < L[1] }, { k: 'ledger', n: 'smoke-results', hi: lt >= L[1] && lt < L[2] }, { k: 'gate', n: 'gate.py', o: { state: lt >= f(2, .6) ? 'closed' : 'open' }, hi: lt >= L[2] });
      r.over += col(0, 'main: run, save an artifact', 'plain', inA(lt, f(0, .6)));
      r.over += col(1, 'PR: download, run the same set', 'plain', inA(lt, f(1, .4)));
      r.over += col(2, 'FLIP lines: what changed', 'violet', inA(lt, f(1, .85)));
      r.over += col(3, '2 or more fewer pass: blocked', 'danger', inA(lt, f(2, .6)));
      return r;
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: '10 cases', o: { rows: 3 } }, { k: 'dice', n: 'Run noise', hi: lt >= L[1] }, { k: 'gate', n: 'Allow one flip', o: { state: 'open' } });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .6), L[1]));
      r.over += col(0, 'one case = 10 points', 'plain', inA(lt, f(1, .3)));
      r.over += col(1, '21 cases: margin about 17', 'sand', inA(lt, f(1, .85)));
      r.over += col(2, 'one flip: often noise', 'plain', inA(lt, f(2, .2)));
      r.over += col(3, 'two flips: take a look', 'sand', inA(lt, f(2, .45)));
      r.over += col(4, 'PII, attacks: strict', 'mint', inA(lt, f(2, .85)), 'check');
      return r;
    },

    smoke: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Test set', o: { rows: 3 } }, { k: 'funnel', n: 'One grep' }, { k: 'form', n: 'Smoke set: 10', hi: true });
      r.over += col(0, 'golden cases', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'PII + adversarial cases', 'plain', inA(lt, f(0, .55)));
      r.over += col(2, 'same set, same model', 'mint', inA(lt, f(1, .45)), 'check');
      r.over += col(3, 'one trial on both sides', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    walk: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, out = lt >= L[1];
      var r = trio(lt, { k: 'docs', n: 'MIN_SCORE: 0.6', dx: -24 }, { k: 'form', n: 'Unit tests: pass', tone: 'mint' }, { k: 'gate', n: out ? 'Smoke: 7 of 10' : 'Smoke eval', o: { state: out ? 'closed' : 'open' }, tone: out ? 'danger' : 'plain', hi: out });
      r.over += col(0, 'from 0.5 to 0.6, a rag file', 'plain', inA(lt, f(0, .4)));
      r.over += col(1, 'fakes: blind to the change', 'sand', inA(lt, f(0, .85)));
      r.over += col(2, 'main: 9 of 10', 'plain', inA(lt, f(1, .25)));
      r.over += col(3, 'two flips, one allowed', 'danger', inA(lt, f(1, .55)));
      r.over += col(4, '80% bar: fails too', 'danger', inA(lt, f(1, .85)));
      return r;
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'Real question', o: { role: 'customer', face: 'right' } }, { k: 'vdb', n: 'Best match: under 0.6', tone: 'sand' }, { k: 'gate', n: 'Gate 1 refuses', o: { state: 'closed' }, tone: 'danger', hi: true });
      r.over += col(0, 'both questions: real', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'the docs cover them', 'plain', inA(lt, f(0, .4)));
      r.over += col(2, 'higher bar: fewer off-topic', 'sand', inA(lt, f(1, .35)));
      r.over += col(3, 'and fewer real answers', 'danger', inA(lt, f(1, .55)));
      r.over += col(4, 'put it back, push again', 'mint', inA(lt, f(1, .9)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Pull request' }, { k: 'scales', n: 'Compare with main', hi: true }, { k: 'gate', n: 'Merge or block', o: { state: 'open' } });
      r.over += col(0, 'compare with main', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'the same set', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'allow one flip', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(3, 'must-pass cases: strict', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: cost limits and secrets', 'plain', inA(lt, f(1, .4)));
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

/* House 3D frames for "One canvas, then a scope with numbers" (w12d1-canvas).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Pick and scope the project: the team and the reviewer as people, the canvas and the
   scope as forms, the helper as an app. A one-page change request at work maps to the canvas.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "One month in", "need": "Does it need AI?", "request": "One page first", "fields": "Nine fields", "scope": "The scope", "predict": "Did the demo fail?", "levels": "Three levels", "guardrails": "Guardrail metrics", "limits": "Two limits", "moral": "The moral"};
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
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain', icon: icon }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var COL = function (k) { return { x: 260, y: -110 + 34 * k }; };
  function col(k, text, tone, a, icon) { return pill(COL(k).x, COL(k).y, text, tone, a, icon); }
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], stopwatch: [G.stopwatch, D.Stopwatch], signpost: [G.signpost, D.Signpost],
    card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf],
    socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], vault: [G.vault, D.Vault], hourglass: [G.hourglass, D.Hourglass],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
  function obj(s, i) {
    var p = s.at || POS[i], o = s.o || {}, out = OBJ[s.k][0](p[0], p[1], o), a = {};
    for (var q in o) a[q] = o[q]; a.x = p[0]; a.y = p[1];
    if (s.hi && !(s.k === 'gate' && i === 2)) a.highlight = true;   // a gate's ring at C covers the arrowhead that comes in along V
    if (s.k === 'table' && a.cols == null) a.cols = 1;
    if (s.k === 'person' && !a.role) { a.role = 'person'; a.face = 'right'; }
    if (s.k === 'signpost' && !a.arms) a.arms = i === 0 ? [{ dir: 'U', on: true }, { dir: 'V' }] : i === 1 ? [{ dir: 'V', on: true }, { dir: '-U' }] : [{ dir: '-U', on: true }, { dir: 'V' }];   // the lit arm points along the outgoing link
    return { out: out, ent: OBJ[s.k][1](a), name: name(out, s.n, s.icon, s.tone, s.dx != null ? s.dx : (i === 1 ? -24 : i === 2 ? 18 : 0)) };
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
  // mk(spec) turns one SPEC entry into a scene function. Times are [line, fraction of that line]; hi: a line index
  // lights an object during that line; alt: the fields that change at spec.swap; an Odds bar with at shows '?' until then.
  function mk(sp) {
    return function (lt, L, E) {
      var f = function (w) { var i = Math.min(w[0], L.length - 1); return L[i] + (w[1] || 0) * (E[i] - L[i]); };
      var sw = sp.swap ? lt >= f(sp.swap) : false;
      var seg = function (i) { return lt >= L[i] && (i + 1 >= L.length || lt < L[i + 1]); };
      var pick = function (o) {
        var r = {}, k; for (k in o) if (k !== 'alt') r[k] = o[k];
        if (sw && o.alt) for (k in o.alt) r[k] = o.alt[k];
        if (typeof r.hi === 'number') r.hi = seg(r.hi);
        return r;
      };
      var r;
      if (sp.bars) {
        var B = sp.bars.B.map(function (b) { return !b.at || lt >= f(b.at) ? { label: b.label, p: b.p, t: b.t } : { label: b.label, p: .06, t: '?' }; });
        r = bars(lt, sp.bars.T, B, sp.bars.cap || '', sp.bars.hiT);
      } else r = trio(lt, pick(sp.a), pick(sp.b), pick(sp.c), { p1: sp.p1, p2: sp.p2 });
      (sp.cols || []).forEach(function (c) { r.over += col(c[0], c[1], c[2] || 'plain', inA(lt, f(c[3])), c[4]); });
      return r;
    };
  }

  var SPEC = {
    "pickup": {"a": {"k": "person", "n": "A team"}, "b": {"k": "app", "n": "One month of code", "hi": true}, "c": {"k": "person", "n": "A reviewer"}, "cols": [[0, "one month into a build", "plain", [0, 0.55]], [1, "Can SQL do this?", "sand", [1, 0.45]], [2, "no good answer", "danger", [1, 0.85]]]},
    "need": {"a": {"k": "form", "n": "The first question"}, "b": {"k": "signpost", "n": "Does it need AI?", "hi": true}, "c": {"k": "table", "n": "A rule or SQL", "o": {"rows": 3}}, "cols": [[0, "the question teams skip", "sand", [0, 0.45]], [1, "a rule or SQL? write that", "mint", [1, 0.35], "check"], [2, "code: cheaper", "mint", [1, 0.7]], [3, "code: faster", "mint", [1, 0.8]], [4, "code: easier to test", "mint", [1, 0.9]]]},
    "request": {"a": {"k": "person", "n": "The team"}, "b": {"k": "form", "n": "One page", "hi": true, "alt": {"n": "The canvas"}}, "c": {"k": "app", "n": "The code", "alt": {"n": "Your helper"}}, "cols": [[0, "page: what changes", "plain", [0, 0.55]], [1, "page: for whom", "plain", [0, 0.7]], [2, "page: what can go wrong", "plain", [0, 0.85]], [3, "the page = the canvas", "violet", [1, 0.2]], [4, "filled in before any code", "violet", [1, 0.45]], [5, "from the AI Canvas, in HBR", "plain", [1, 0.85]]], "swap": [1, 0]},
    "fields": {"a": {"k": "form", "n": "The canvas", "hi": true, "o": {"title": "canvas", "rows": [{"label": "problem"}, {"label": "users"}, {"label": "job"}, {"label": "data"}]}}, "b": {"k": "model", "n": "Model approach"}, "c": {"k": "person", "n": "Human in the loop"}, "cols": [[0, "fields 1 to 3: problem, users, job", "plain", [0, 0.4]], [1, "fields 4, 5: data, model", "plain", [0, 0.8]], [2, "field 6: risks", "sand", [1, 0.12]], [3, "field 7: human in the loop", "sand", [1, 0.22]], [4, "fields 8, 9: cost, upkeep", "sand", [1, 0.32]], [5, "most care: fields 6 to 9", "violet", [1, 0.75]]]},
    "scope": {"a": {"k": "form", "n": "The canvas"}, "b": {"k": "form", "n": "SCOPE.md", "hi": true, "o": {"title": "scope", "rows": [{"label": "problem"}, {"label": "data"}, {"label": "metrics", "mark": "ok"}, {"label": "out of scope", "mark": "ok"}]}}, "c": {"k": "app", "n": "You build against it"}, "cols": [[0, "keeps 4 canvas fields", "plain", [0, 0.55]], [1, "adds: success metrics", "mint", [0, 0.8]], [2, "adds: out of scope", "mint", [0, 0.95]], [3, "defend what you left out", "violet", [1, 0.3]], [4, "a cut on a page: 1 minute", "mint", [1, 0.6]], [5, "a cut in a repo: days", "danger", [1, 0.9]]]},
    "predict": {"a": {"k": "person", "n": "The demo"}, "b": {"k": "stopwatch", "n": "Nine seconds", "hi": true, "o": {"value": 0.75}}, "c": {"k": "form", "n": "Scope: fast answers", "tone": "danger", "alt": {"n": "p95 under 4 s", "tone": "mint"}}, "cols": [[0, "scope: fast answers", "sand", [0, 0.35]], [1, "demo: 9 seconds", "plain", [0, 0.6]], [2, "did it fail? nobody knows", "danger", [1, 0.1]], [3, "p95 under 4 s per turn", "mint", [1, 0.45]], [4, "a target can fail a test", "mint", [1, 0.7]], [5, "no number: a wish", "violet", [1, 0.92]]], "swap": [1, 0.4]},
    "levels": {"a": {"k": "person", "n": "Outcome", "hi": 0}, "b": {"k": "app", "n": "Product", "hi": 1}, "c": {"k": "model", "n": "Model and system", "hi": 2}, "cols": [[0, "outcome: fewer due date tickets", "plain", [0, 0.6]], [1, "product: solved, no hand-off", "plain", [1, 0.5]], [2, "model: eval accuracy", "plain", [2, 0.3]], [3, "faithfulness, p95, cost", "plain", [2, 0.6]], [4, "each serves the one above", "violet", [2, 0.9]]]},
    "guardrails": {"a": {"k": "app", "n": "A change"}, "b": {"k": "gate", "n": "Guardrails", "hi": true, "o": {"state": "open"}}, "c": {"k": "table", "n": "Metrics", "o": {"rows": 3, "status": ["ok", "ok", "ok"]}}, "cols": [[0, "one up, another down?", "sand", [0, 0.3]], [1, "keep steady: no worse", "violet", [0, 0.85]], [2, "payments without approval: 0", "mint", [1, 0.35]], [3, "full card numbers: 0", "mint", [1, 0.6]], [4, "in-scope refusals: under 5%", "mint", [1, 0.9]]]},
    "limits": {"bars": {"T": {"n": "The LinkedIn team", "rows": 3}, "B": [{"label": "month 1", "p": 0.8, "t": "80%"}, {"label": "4 more months", "p": 0.95, "t": "near 95%", "at": [1, 0.7]}], "cap": "share of the planned experience", "hiT": false}, "cols": [[0, "no real users", "sand", [0, 0.3]], [1, "outcome: a written guess", "sand", [0, 0.55]], [2, "test: product and model", "mint", [0, 0.85]], [3, "the last stretch is slow", "danger", [1, 0.15]]]},
    "moral": {"a": {"k": "signpost", "n": "Need AI?"}, "b": {"k": "form", "n": "One canvas"}, "c": {"k": "form", "n": "A scope with numbers", "hi": true}, "cols": [[0, "first: does it need AI?", "plain", [0, 0.3]], [1, "one canvas", "mint", [0, 0.6], "check"], [2, "every metric: a number", "mint", [0, 0.85], "check"], [3, "next: layers, a router, a price", "plain", [1, 0.45]]]}
  };
  var S = {}; ORDER.forEach(function (id) { S[id] = mk(SPEC[id]); });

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

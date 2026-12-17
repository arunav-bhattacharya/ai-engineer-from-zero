/* House 3D frames for "Reading the first scorecard: pass^3, levels and cost" (w12d6-scorecard).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Add evals: the tasks and traces as tables, the lens that sorts failures, the support
   lead as a person. A new phone agent who is right on two calls in three maps to a flaky task.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "Run it more than once", "phones": "Two calls in three", "scores": "Two scores", "which": "Which score?", "predict": "Three in a row", "read": "The first scorecard", "group": "Group by cause", "one": "One cause per change", "levels": "Three levels", "cost": "Price the run", "moral": "The moral"};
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
  function bars(lt, T, B, cap, hiT, ax) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, ax || 'V'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, axis: ax || 'V', gap: 4, max: 110, pct: T.pct !== false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: ax === 'U' ? od.x - 28 : od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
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
        r = bars(lt, sp.bars.T, B, sp.bars.cap || '', sp.bars.hiT, sp.bars.axis);
      } else r = trio(lt, pick(sp.a), pick(sp.b), pick(sp.c), { p1: sp.p1, p2: sp.p2 });
      (sp.cols || []).forEach(function (c) { r.over += col(c[0], c[1], c[2] || 'plain', inA(lt, f(c[3])), c[4]); });
      return r;
    };
  }

  var SPEC = {
    "pickup": {"a": {"k": "table", "n": "The tasks", "o": {"rows": 3}}, "b": {"k": "dice", "n": "A trial", "hi": true}, "c": {"k": "table", "n": "Results", "o": {"rows": 3, "status": ["ok", "ok", "bad"]}}, "cols": [[0, "pass once, fail next time", "sand", [0, 0.55]], [1, "each run: a trial", "violet", [0, 0.92]], [2, "order-number: 2 of 3", "sand", [1, 0.45]], [3, "does it pass?", "sand", [1, 0.85]]]},
    "phones": {"a": {"k": "person", "n": "A new phone agent", "alt": {"n": "Your helper"}}, "b": {"k": "receipt", "n": "Right on 2 calls of 3", "alt": {"n": "Passes 2 trials of 3"}}, "c": {"k": "person", "n": "The support lead", "hi": true}, "cols": [[0, "does the lead sign off?", "sand", [0, 0.9]], [1, "a call = a trial", "violet", [1, 0.3]], [2, "wrong 1 time in 3", "danger", [1, 0.8]]], "swap": [1, 0.1]},
    "scores": {"a": {"k": "table", "n": "Trials", "o": {"rows": 3, "status": ["ok", "ok", "bad"]}}, "b": {"k": "scales", "n": "Two scores", "hi": true}, "c": {"k": "form", "n": "The scorecard", "o": {"rows": [{"label": "pass^3", "mark": "bad"}, {"label": "pass@3", "mark": "ok"}]}}, "cols": [[0, "pass^k: all k pass", "violet", [0, 0.45]], [1, "pass@k: at least one", "violet", [0, 0.85]], [2, "order-number: pass@3 yes", "mint", [1, 0.3]], [3, "order-number: pass^3 no", "danger", [1, 0.6]], [4, "order-number: flaky", "danger", [1, 0.88]]]},
    "which": {"a": {"k": "form", "n": "Drafts to pick from"}, "b": {"k": "scales", "n": "Which score?"}, "c": {"k": "person", "n": "A customer", "hi": true}, "cols": [[0, "one success is enough: pass@k", "plain", [0, 0.5]], [1, "a customer: one try", "sand", [1, 0.2]], [2, "every trial must pass", "violet", [1, 0.4]], [3, "Anthropic: use pass^k", "mint", [1, 0.88]]]},
    "predict": {"bars": {"axis": "U", "T": {"n": "A task: 90%", "rows": 3}, "B": [{"label": "1 trial", "p": 0.9, "t": "90%"}, {"label": "2 in a row", "p": 0.81, "t": "81%", "at": [1, 0]}, {"label": "3 in a row", "p": 0.729, "t": "73%", "at": [1, 0]}], "cap": "all trials pass", "hiT": false}, "cols": [[0, "three in a row?", "sand", [0, 0.6]], [1, "0.9 × 0.9 × 0.9", "violet", [1, 0.5]]]},
    "read": {"a": {"k": "table", "n": "The scorecard", "dx": -30, "o": {"rows": 4, "status": ["ok", "bad", "bad", "ok"]}}, "b": {"k": "gate", "n": "Must-pass tasks", "hi": 1, "o": {"state": "open"}}, "c": {"k": "app", "n": "Ship it?"}, "cols": [[0, "a real run, local model", "plain", [0, 0.55]], [1, "your numbers differ", "sand", [0, 0.9]], [2, "must-pass first", "violet", [1, 0.25]], [3, "must-pass failures: none", "mint", [1, 0.65], "check"], [4, "no payment without approval", "mint", [1, 0.9], "check"]]},
    "group": {"a": {"k": "table", "n": "The failures", "dx": -30, "o": {"rows": 3, "status": ["bad", "bad", "bad"]}}, "b": {"k": "lens", "n": "By cause", "hi": true}, "c": {"k": "signpost", "n": "The router", "alt": {"k": "model", "n": "The answer step"}}, "cols": [[0, "poem: route, 0 of 3", "danger", [0, 0.45]], [1, "bitcoin: refusal, 0 of 3", "danger", [0, 0.62]], [2, "the check can be wrong", "sand", [0, 0.92]], [3, "order-number: 1 in 3", "sand", [1, 0.3]], [4, "card check: an order number", "danger", [1, 0.75]], [5, "pass@3 91%, pass^3 87%", "violet", [2, 0.55]]], "swap": [1, 0]},
    "one": {"a": {"k": "form", "n": "Two fixes", "o": {"rows": [{"label": "router"}, {"label": "order-number"}]}, "tone": "danger", "alt": {"n": "One fix", "tone": "mint", "o": {"rows": [{"label": "router", "mark": "ok"}]}}}, "b": {"k": "app", "n": "The suite", "hi": true}, "c": {"k": "table", "n": "The score", "o": {"rows": 3}}, "cols": [[0, "two fixes, one change", "danger", [0, 0.4]], [1, "which fix explains it?", "sand", [0, 0.85]], [2, "one cause per change", "violet", [1, 0.3]], [3, "smallest first", "mint", [1, 0.45], "check"], [4, "fix: 2 router examples", "mint", [1, 0.75]], [5, "then run again", "plain", [1, 0.95]]], "swap": [1, 0.1]},
    "levels": {"a": {"k": "table", "n": "Assertions", "o": {"rows": 3, "status": ["ok", "ok", "ok"]}}, "b": {"k": "lens", "n": "Trace review", "hi": true}, "c": {"k": "person", "n": "A/B tests"}, "cols": [[0, "Hamel Husain: 3 levels", "plain", [0, 0.25]], [1, "level 1: every change", "plain", [0, 0.5]], [2, "level 2: on a schedule", "plain", [0, 0.7]], [3, "level 3: real users", "plain", [0, 0.9]], [4, "the capstone: level 2", "mint", [1, 0.35]], [5, "a surprise: a new task", "violet", [1, 0.85]]]},
    "cost": {"a": {"k": "table", "n": "23 tasks, 3 trials", "dx": -30, "o": {"rows": 3}}, "b": {"k": "signpost", "n": "69 helper turns"}, "c": {"k": "coins", "n": "$0.0 on qwen3.5:9b", "hi": true, "o": {"stacks": [1, 2]}}, "cols": [[0, "69 turns in one run", "sand", [0, 0.8]], [1, "the local model: $0.0", "mint", [1, 0.45]], [2, "Claude: account turns cost", "sand", [1, 0.88]]]},
    "moral": {"a": {"k": "table", "n": "pass^3", "o": {"rows": 3, "status": ["ok", "ok", "ok"]}}, "b": {"k": "gate", "n": "Must-pass first", "o": {"state": "open"}}, "c": {"k": "docs", "n": "README: the cost too", "hi": true}, "cols": [[0, "flaky: not for a customer", "danger", [0, 0.3]], [1, "report pass^3", "mint", [0, 0.55], "check"], [2, "must-pass first", "mint", [0, 0.72], "check"], [3, "one cause per change", "mint", [0, 0.92], "check"], [4, "the cost next to the score", "violet", [1, 0.6]], [5, "next: the checkpoint", "plain", [2, 0.3]]]}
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

/* House 3D frames for "One change against a baseline, then keep the task" (w13d6-fix).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Fix what evals found: the scorecard and the runs as tables, compare.py as a tool, the
   answer step as a model, gate 2 as a gate. A cook who adds two things to a soup at once maps to two changes in one run.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "Does 87% prove it?", "soup": "Salt and lemon", "loop": "The scientific method", "flips": "Read the flips", "repair": "The repair", "trap": "One trap", "grow": "Grow the suite", "log": "Log it with its numbers", "moral": "The moral"};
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
    "pickup": {"a": {"k": "tool", "n": "One repair"}, "b": {"k": "table", "n": "The scorecard", "hi": true, "o": {"rows": 3, "status": ["ok", "ok", "bad"]}}, "c": {"k": "person", "n": "A reviewer"}, "cols": [[0, "the cheapest fix: a repair", "mint", [0, 0.4], "check"], [1, "next: proof", "plain", [0, 0.85]], [2, "pass^3: 80% to 87%", "sand", [1, 0.45]], [3, "does it prove the fix?", "sand", [1, 0.85]]]},
    "soup": {"a": {"k": "tool", "n": "Salt and lemon", "alt": {"n": "Two changes"}}, "b": {"k": "app", "n": "The soup", "hi": true, "alt": {"n": "The helper"}}, "c": {"k": "person", "n": "A taste", "alt": {"n": "The eval run"}}, "cols": [[0, "two changes at once", "danger", [0, 0.4]], [1, "which one helps?", "sand", [0, 0.9]], [2, "the soup = the helper", "violet", [1, 0.15]], [3, "an ingredient = one change", "violet", [1, 0.3]], [4, "the taste = the eval run", "violet", [1, 0.65]], [5, "the pot before = the baseline", "violet", [1, 0.9]]], "swap": [1, 0]},
    "loop": {"a": {"k": "table", "n": "The data", "o": {"rows": 3}}, "b": {"k": "lens", "n": "A hypothesis", "hi": true}, "c": {"k": "scales", "n": "Against a baseline"}, "cols": [[0, "Eugene Yan: the scientific method", "violet", [0, 0.6]], [1, "look at the data", "plain", [1, 0.15]], [2, "guess the cause", "plain", [1, 0.3]], [3, "one change vs a baseline", "mint", [1, 0.6], "check"], [4, "measure, read the errors", "plain", [1, 0.9]]]},
    "flips": {"a": {"k": "table", "n": "Baseline run", "dx": -30, "o": {"rows": 3}}, "b": {"k": "tool", "n": "compare.py", "hi": true}, "c": {"k": "table", "n": "Flips", "o": {"rows": 3, "status": ["ok", "bad", "ok"]}}, "cols": [[0, "one score hides things", "sand", [0, 0.3]], [1, "1 fix, or 2 fixes + 1 break", "danger", [0, 0.85]], [2, "every flip: fixed or broke", "violet", [1, 0.4]], [3, "passes out of 3", "plain", [1, 0.6]], [4, "flips before the headline", "mint", [1, 0.9], "check"]]},
    "repair": {"a": {"k": "model", "n": "The answer step"}, "b": {"k": "gate", "n": "Gate 2", "hi": true, "o": {"state": "closed"}}, "c": {"k": "model", "n": "One correction turn"}, "cols": [[0, "unknown IDs: correct once", "violet", [0, 0.4]], [1, "bad IDs named, valid IDs listed", "plain", [0, 0.85]], [2, "fails again: refuse", "sand", [1, 0.3]], [3, "late-fee: 2/3 to 3/3", "mint", [2, 0.3], "check"], [4, "max-payment, bitcoin: still fail", "danger", [2, 0.7]], [5, "cost: 1 local call, 1 turn in 3", "violet", [3, 0.75]]]},
    "trap": {"a": {"k": "docs", "n": "Eval messages", "tone": "danger"}, "b": {"k": "form", "n": "The prompt", "hi": true, "o": {"rows": [{"label": "rules"}, {"label": "examples"}]}}, "c": {"k": "table", "n": "Unread test cases", "dx": 44, "o": {"rows": 3}}, "cols": [[0, "never paste eval messages", "danger", [0, 0.3]], [1, "the score jumps", "sand", [0, 0.6]], [2, "the eval measures nothing", "danger", [0, 0.9]], [3, "similar examples instead", "mint", [1, 0.35], "check"], [4, "cases you never read", "mint", [1, 0.8], "check"]]},
    "grow": {"a": {"k": "table", "n": "Real traces", "dx": -20, "o": {"rows": 3}}, "b": {"k": "lens", "n": "Read 30 of 100", "hi": true}, "c": {"k": "table", "n": "The suite: 8 new", "o": {"rows": 4, "status": ["ok", "ok", "ok", "bad"]}}, "cols": [[0, "fold the fix back in", "mint", [0, 0.3], "check"], [1, "read 30 of about 100 traces", "plain", [0, 0.8]], [2, "8 new tasks", "violet", [1, 0.3]], [3, "and the score?", "sand", [1, 0.7]], [4, "it dips: new failures found", "sand", [2, 0.2]], [5, "cutoff-9pm: 9 pm vs 8 pm", "danger", [2, 0.75]]]},
    "log": {"a": {"k": "table", "n": "The run", "o": {"rows": 3}}, "b": {"k": "form", "n": "FAILURES.md", "hi": true, "o": {"rows": [{"label": "symptom"}, {"label": "cause, trace ID"}, {"label": "fix"}, {"label": "guard"}]}}, "c": {"k": "docs", "n": "The README"}, "cols": [[0, "symptom, cause, fix, guard", "violet", [0, 0.6]], [1, "80% to 87%, on 15 tasks", "mint", [1, 0.55], "check"], [2, "for the README and interviews", "plain", [1, 0.9]]]},
    "moral": {"a": {"k": "table", "n": "Baseline", "o": {"rows": 3}}, "b": {"k": "tool", "n": "One change"}, "c": {"k": "table", "n": "Flips", "hi": true, "o": {"rows": 3, "status": ["ok", "ok", "ok"]}}, "cols": [[0, "the flips prove it", "mint", [0, 0.55], "check"], [1, "late-fee 3 of 3, nothing broke", "mint", [0, 0.85], "check"], [2, "one change per run", "mint", [1, 0.2], "check"], [3, "flips before the score", "mint", [1, 0.6], "check"], [4, "keep the task in the suite", "mint", [1, 0.9], "check"], [5, "next: Ship it", "plain", [2, 0.45]]]}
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

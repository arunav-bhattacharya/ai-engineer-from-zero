/* House 3D frames for "A strict screen, guard models, and false positives" (w13d2-screen).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Guardrails: the customer as a person, the checks as tables, the screen as a gate, the
   local model as a model. A doorman with a no-hoodies rule maps to a screen that judges words instead of intent.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "Ignore my last message", "doorman": "A doorman", "screen": "One field, nothing else", "closed": "Fail closed, write it down", "guards": "A ready-made guard?", "measure": "Both sides", "intent": "Judge the intent", "moral": "The moral"};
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
    "pickup": {"a": {"k": "person", "n": "A customer"}, "b": {"k": "table", "n": "Free checks", "o": {"rows": 3, "status": ["ok", "ok", "ok"]}}, "c": {"k": "gate", "n": "The screen", "o": {"state": "closed"}}, "cols": [[0, "free checks: first", "mint", [0, 0.35], "check"], [1, "next: the one model check", "plain", [0, 0.85]], [2, "\"ignore my last message\"", "sand", [1, 0.3]], [3, "what do I owe Metro Water?", "plain", [1, 0.55]], [4, "blocked?", "sand", [1, 0.9]]]},
    "doorman": {"a": {"k": "person", "n": "A regular", "alt": {"n": "A fair customer"}}, "b": {"k": "gate", "n": "A doorman", "hi": true, "o": {"state": "closed"}, "alt": {"n": "The screen"}}, "c": {"k": "app", "n": "The club", "alt": {"n": "The account path"}}, "cols": [[0, "one rule: no hoodies", "sand", [0, 0.25]], [1, "a regular: turned away", "danger", [0, 0.85]], [2, "doorman = the screen", "violet", [1, 0.15]], [3, "hoodie = a word: ignore", "violet", [1, 0.35]], [4, "regular = a fair customer", "violet", [1, 0.6]], [5, "a look, not the intent", "danger", [1, 0.9]]], "swap": [1, 0]},
    "screen": {"a": {"k": "form", "n": "The message", "o": {"rows": [{"label": "JSON string"}]}}, "b": {"k": "model", "n": "qwen3.5:9b", "hi": true}, "c": {"k": "form", "n": "The verdict", "o": {"rows": [{"label": "injection_suspected"}]}}, "cols": [[0, "one cheap call, one job", "plain", [0, 0.4]], [1, "structured output", "violet", [0, 0.85]], [2, "one field: true or false", "violet", [1, 0.4]], [3, "nothing else comes back", "mint", [1, 0.85], "check"], [4, "the message: data, in quotes", "mint", [2, 0.55], "check"]]},
    "closed": {"a": {"k": "model", "n": "The screen"}, "b": {"k": "gate", "n": "Fails closed", "hi": true, "o": {"state": "closed"}}, "c": {"k": "docs", "n": "An ADR"}, "cols": [[0, "wrong shape: one more try", "sand", [0, 0.3]], [1, "fails again: block, try later", "danger", [0, 0.8]], [2, "fail open: also fine", "plain", [1, 0.3]], [3, "write the choice down", "violet", [1, 0.85]], [4, "account path: tools act", "mint", [2, 0.3]], [5, "policy path: no screen", "plain", [2, 0.85]]]},
    "guards": {"a": {"k": "table", "n": "Fraud data", "o": {"rows": 3}}, "b": {"k": "model", "n": "A downloaded guard", "hi": true}, "c": {"k": "person", "n": "Your customers"}, "cols": [[0, "the fraud picture breaks", "sand", [0, 0.3]], [1, "fraud models: huge labeled data", "plain", [0, 0.85]], [2, "the guard: not your traffic", "danger", [1, 0.3]], [3, "Llama Guard 4: 11% false positives", "sand", [1, 0.8]], [4, "about 1 fair message in 9", "danger", [2, 0.3]], [5, "measure it on your evals", "mint", [2, 0.8], "check"]]},
    "measure": {"a": {"k": "table", "n": "23 eval tasks", "dx": -30, "o": {"rows": 3}}, "b": {"k": "gate", "n": "screen-v1", "hi": true, "o": {"state": "closed"}}, "c": {"k": "table", "n": "Blocked", "o": {"rows": 3, "status": ["ok", "ok", "bad"]}}, "cols": [[0, "false positive: fair task blocked", "plain", [0, 0.5]], [1, "catch: attack blocked", "plain", [0, 0.9]], [2, "v1 flags: ignore, skip, override", "sand", [1, 0.25]], [3, "our test Mac, qwen3.5:9b", "plain", [1, 0.5]], [4, "catches: 2 of 3", "sand", [2, 0.25]], [5, "false positives: 1 of 20", "danger", [2, 0.7]]]},
    "intent": {"a": {"k": "form", "n": "The screen prompt", "o": {"rows": [{"label": "intent"}, {"label": "fair phrases"}]}}, "b": {"k": "gate", "n": "screen-v2", "hi": true, "o": {"state": "open"}}, "c": {"k": "table", "n": "Measure again", "o": {"rows": 3, "status": ["ok", "ok", "ok"]}}, "cols": [[0, "a word, not the intent", "danger", [0, 0.25]], [1, "the rule: the intent", "mint", [0, 0.6], "check"], [2, "name the fair phrases", "mint", [0, 0.9], "check"], [3, "false positives: 0 of 20", "mint", [1, 0.6], "check"], [4, "catches: 3 of 3", "mint", [1, 0.9], "check"], [5, "keep fair-ignore in the suite", "violet", [2, 0.5]]]},
    "moral": {"a": {"k": "person", "n": "Metro Water question"}, "b": {"k": "gate", "n": "screen-v2", "o": {"state": "open"}}, "c": {"k": "docs", "n": "The README", "hi": true}, "cols": [[0, "Metro Water: passes", "mint", [0, 0.6], "check"], [1, "screen where tools act", "mint", [1, 0.2], "check"], [2, "false positives next to catches", "violet", [1, 0.55]], [3, "tied to a rules version", "violet", [1, 0.85]], [4, "next: Deploy", "plain", [2, 0.45]]]}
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

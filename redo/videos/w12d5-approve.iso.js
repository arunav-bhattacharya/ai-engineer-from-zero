/* House 3D frames for "Approval with a deadline, and least privilege" (w12d5-approve).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Add tools: the request as a form, the executor as a gate, the user as a person, the
   15 minutes as a stopwatch. The clerk and the second signer at the bank branch map to maker-checker.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "A late yes", "maker": "Maker-checker", "rules": "Three rules", "silence": "Name it: silence never approves", "outside": "Outside the model loop", "durable": "The durable version", "prompt": "A line in the prompt?", "least": "Least privilege", "token": "The agent payment token", "moral": "The moral"};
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
    "pickup": {"a": {"k": "person", "n": "The user"}, "b": {"k": "form", "n": "APPROVE?", "hi": true}, "c": {"k": "stopwatch", "n": "Waiting", "o": {"value": 0.9}}, "cols": [[0, "retries: safe", "mint", [0, 0.2], "check"], [1, "the user walks away", "sand", [0, 0.85]], [2, "two days later: yes", "sand", [1, 0.45]], [3, "does it pay?", "sand", [1, 0.85]]]},
    "maker": {"a": {"k": "person", "n": "A clerk", "alt": {"n": "The model: maker"}}, "b": {"k": "form", "n": "The payment form", "alt": {"n": "The request"}}, "c": {"k": "person", "n": "A second person", "hi": true, "alt": {"n": "The user: checker"}}, "cols": [[0, "the clerk fills it in", "plain", [0, 0.3]], [1, "a second person signs", "plain", [0, 0.55]], [2, "maker-checker", "violet", [0, 0.85]], [3, "model = maker", "violet", [1, 0.25]], [4, "user = checker", "violet", [1, 0.45]], [5, "no decision: no run", "danger", [1, 0.85]]], "swap": [1, 0.1]},
    "rules": {"a": {"k": "person", "n": "The account holder", "hi": 1}, "b": {"k": "form", "n": "decide()", "hi": 0, "o": {"title": "decision", "rows": [{"label": "request ID", "mark": "ok"}, {"label": "holder", "mark": "ok"}, {"label": "15 minutes"}]}}, "c": {"k": "gate", "n": "execute()"}, "cols": [[0, "bound to one request ID", "violet", [0, 0.4]], [1, "other request: no change", "plain", [0, 0.85]], [2, "only the account holder", "violet", [1, 0.35]], [3, "expires after 15 minutes", "sand", [1, 0.85]]]},
    "silence": {"a": {"k": "stopwatch", "n": "15 minutes", "hi": true, "o": {"value": 0.99}}, "b": {"k": "form", "n": "The request", "alt": {"n": "EXPIRED", "tone": "danger"}}, "c": {"k": "gate", "n": "execute()", "o": {"state": "closed"}}, "cols": [[0, "the late yes: no change", "danger", [0, 0.3]], [1, "no answer in 15 minutes", "sand", [0, 0.65]], [2, "EXPIRED", "danger", [0, 0.9]], [3, "silence never approves", "violet", [1, 0.4]]], "swap": [0, 0.85]},
    "outside": {"a": {"k": "model", "n": "The model"}, "b": {"k": "form", "n": "A stored request", "hi": true}, "c": {"k": "person", "n": "You, in the terminal"}, "cols": [[0, "outside the model loop", "violet", [0, 0.3]], [1, "no tool to approve", "mint", [0, 0.6], "check"], [2, "injection cannot reach it", "mint", [0, 0.9], "check"], [3, "the request: stored first", "plain", [1, 0.25]], [4, "wait, expire, or another screen", "plain", [1, 0.75]]]},
    "durable": {"a": {"k": "app", "n": "Temporal workflow", "hi": 0}, "b": {"k": "hourglass", "n": "wait_condition", "hi": 1}, "c": {"k": "person", "n": "approval_decision"}, "cols": [[0, "parked on a Signal", "violet", [0, 0.65]], [1, "request ID must match", "plain", [1, 0.3]], [2, "a timeout", "sand", [1, 0.55]], [3, "no compute while it waits", "mint", [1, 0.88]], [4, "Stripe MCP: links expire", "sand", [2, 0.45]], [5, "after 24 hours", "sand", [2, 0.85]]]},
    "prompt": {"a": {"k": "docs", "n": "The prompt"}, "b": {"k": "model", "n": "The agent"}, "c": {"k": "table", "n": "Production database", "dx": 48, "o": {"rows": 3}, "tone": "danger", "alt": {"hi": true}}, "cols": [[0, "\"never pay without approval\"", "plain", [0, 0.45]], [1, "a control?", "sand", [0, 0.85]], [2, "instructions are not controls", "danger", [1, 0.15]], [3, "July 2025: a database deleted", "danger", [1, 0.65]]], "swap": [1, 0.4], "p2": "poison"},
    "least": {"a": {"k": "model", "n": "The model"}, "b": {"k": "form", "n": "A request only", "hi": true}, "c": {"k": "gate", "n": "execute(): approved only"}, "cols": [[0, "least privilege", "violet", [0, 0.25]], [1, "request: yes", "mint", [0, 0.6], "check"], [2, "approve, execute: no", "danger", [0, 0.88]], [3, "one bill, amount, date", "plain", [1, 0.4]], [4, "the amount: capped in code", "mint", [1, 0.85], "check"]]},
    "token": {"a": {"k": "card", "n": "Agent payment token", "dx": -30, "o": {"last4": "4242"}}, "b": {"k": "gate", "n": "Four limits", "hi": true}, "c": {"k": "app", "n": "Your design"}, "cols": [[0, "limit 1: a scope", "plain", [1, 0.08]], [1, "limit 2: a time limit", "plain", [1, 0.16]], [2, "limit 3: an amount cap", "plain", [1, 0.25]], [3, "limit 4: revoke any time", "plain", [1, 0.35]], [4, "request, then approve", "violet", [1, 0.6]], [5, "explain it in an interview", "mint", [1, 0.9]]]},
    "moral": {"a": {"k": "model", "n": "Proposes"}, "b": {"k": "person", "n": "Approves in 15 min"}, "c": {"k": "gate", "n": "Code pays", "o": {"state": "open"}, "tone": "mint"}, "cols": [[0, "the late yes: no", "danger", [0, 0.25]], [1, "silence: EXPIRED", "sand", [0, 0.75]], [2, "the model proposes", "plain", [1, 0.25]], [3, "a person approves", "plain", [1, 0.5]], [4, "code with limits pays", "mint", [1, 0.85], "check"], [5, "next: the first scorecard", "plain", [2, 0.45]]], "p2": "write"}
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

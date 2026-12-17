/* House 3D frames for "Models, evals and shipping, mixed together: the recap" (w13d7-review).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Ship it: the release and the helper as apps, the post and the resume line as forms,
   the interviewer as a person. The review pairs two questions per scene; each answer follows a make-a-guess pause.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  // Symmetry (owner): the frame centre sits on CEN[scene] (world units, the middle of the drawing, fitted with
  // symfit.js), so the drawing is centred; rails sit on that centre line. The notes of a scene form two columns at the
  // same distance NL[scene][0] from the centre line, under the drawing from y = NL[scene][1]: col(k) goes left for
  // k < SPL[scene] (the first line of the scene), right for the rest.
  // CENX: scenes with a hub between a mirror pair keep the hub on the centre line (symfit fits only y there).
  window.CENX = { pickup: -112, pin: -112, post: -112, tune: -112, pay: -112, ship: -112, moral: -112 };
  window.CEN = { pickup: [-112, 90], pin: [-112, 106], post: [-112, 105], tune: [-112, 93], pay: [-112, 113], ship: [-112, 87], moral: [-112, 115] };
  var CX = 0, CY = 11, NS = '';
  var NL = { pickup: [190, 174], pin: [190, 172], post: [190, 145], tune: [190, 147], pay: [190, 156], ship: [190, 165], moral: [190, 164] };
  var SPL = {pickup: 2,  pin: 3,  post: 4,  tune: 3,  pay: 4,  ship: 2,  moral: 4};
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 10.5px Inter'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "Who sees it?", "pin": "Pin it, one line", "post": "Post it", "tune": "Review: models", "pay": "Review: payments and evals", "ship": "Review: screen and deploy", "moral": "The moral"};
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
  var COL = function (k) { var sp = SPL[NS] || 0, m = NL[NS] || [190, 150], R = k >= sp; return { x: CX + (R ? m[0] : -m[0]), y: m[1] + 30 * (R ? k - sp : k) }; };
  function col(k, text, tone, a, icon) { return fade('<g class="sym-note">' + P({ x: COL(k).x, y: COL(k).y, text: text, tone: tone || 'plain', icon: icon }) + '</g>', a); }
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
    "pickup": {"a": {"k": "app", "n": "The release"}, "b": {"k": "signpost", "n": "Who sees it?", "hi": true}, "c": {"k": "person", "n": "A hiring manager"}, "cols": [[0, "the tag: with evidence", "mint", [0, 0.4], "check"], [1, "next: people find it", "plain", [0, 0.85]], [2, "nobody sees it: no help", "danger", [1, 0.45]], [3, "which steps finish it?", "sand", [1, 0.85]]]},
    "pin": {"a": {"k": "docs", "n": "Your profile"}, "b": {"k": "form", "n": "The resume line", "hi": true, "o": {"rows": [{"label": "achieve"}, {"label": "measure"}, {"label": "do"}]}}, "c": {"k": "table", "n": "Your own runs", "o": {"rows": 3}}, "cols": [[0, "pin up to 6 repos", "plain", [0, 0.45]], [1, "the capstone first", "mint", [0, 0.85], "check"], [2, "Bock: X, measured by Y, by Z", "violet", [1, 0.5]], [3, "pass^3: 87% to 91%, 23 tasks", "mint", [2, 0.45], "check"], [4, "only your own numbers", "sand", [2, 0.9]]]},
    "post": {"a": {"k": "form", "n": "The post", "hi": true, "o": {"rows": [{"label": "problem, GIF"}, {"label": "one number"}, {"label": "one failure"}, {"label": "README link"}]}}, "b": {"k": "docs", "n": "The README"}, "c": {"k": "person", "n": "An interviewer"}, "cols": [[0, "the problem in one line", "plain", [0, 0.4]], [1, "GIF: the approval scene", "plain", [0, 0.85]], [2, "one number, with its size", "plain", [1, 0.3]], [3, "one failure, with its fix", "plain", [1, 0.6]], [4, "lead with what broke", "violet", [2, 0.2]], [5, "answers before they ask", "mint", [2, 0.9], "check"]]},
    "tune": {"a": {"k": "signpost", "n": "The router", "hi": 1}, "b": {"k": "tool", "n": "Fine-tune?"}, "c": {"k": "model", "n": "A 4B model, 4-bit", "hi": 3}, "cols": [[0, "answer out loud first", "sand", [0, 0.2]], [1, "a spec gap: a rule never written", "violet", [1, 0.3]], [2, "one sentence + examples", "mint", [1, 0.6], "check"], [3, "4B at 4-bit: about 2 GB", "violet", [3, 0.25]], [4, "plus the KV cache", "plain", [3, 0.7]]]},
    "pay": {"a": {"k": "model", "n": "The model", "hi": 1}, "b": {"k": "gate", "n": "Code and a person", "o": {"state": "closed"}}, "c": {"k": "table", "n": "pass^3", "hi": 3, "o": {"rows": 3, "status": ["ok", "ok", "ok"]}}, "cols": [[0, "the model only proposes", "violet", [1, 0.15]], [1, "code: the money rules", "mint", [1, 0.5], "check"], [2, "a person approves", "mint", [1, 0.7], "check"], [3, "pays once: idempotency key", "mint", [1, 0.92], "check"], [4, "pass^3 leads: one try each", "violet", [3, 0.5]]]},
    "ship": {"a": {"k": "gate", "n": "The screen", "hi": 1, "o": {"state": "closed"}}, "b": {"k": "app", "n": "A container"}, "c": {"k": "model", "n": "A model online", "hi": 3}, "cols": [[0, "no verdict: block the turn", "danger", [1, 0.3]], [1, "fail closed: try again later", "violet", [1, 0.75]], [2, "localhost = the container", "violet", [3, 0.35]], [3, "evaluate the live setup", "mint", [3, 0.85], "check"]]},
    "moral": {"a": {"k": "table", "n": "The recaps", "o": {"rows": 3}}, "b": {"k": "app", "n": "One helper", "hi": true}, "c": {"k": "person", "n": "An interviewer"}, "cols": [[0, "over a minute? read the recap", "sand", [0, 0.6]], [1, "right model, honest numbers", "mint", [1, 0.3], "check"], [2, "traces, guardrails, a deploy", "mint", [1, 0.6], "check"], [3, "a release with evidence", "mint", [1, 0.9], "check"], [4, "next: How AI interviews run", "plain", [2, 0.45]]]}
  };
  var S = {}; ORDER.forEach(function (id) { S[id] = mk(SPEC[id]); });

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E = s.lines.map(function (l) { return l.end - s.start; });
    var c = window.CEN[s.id] || [0, 11]; CX = c[0]; CY = c[1]; NS = s.id;
    var spec = S[s.id](lt, L, E);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = [CX - 400, CY - 225, 800, 450]; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    document.getElementById('big').innerHTML = '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

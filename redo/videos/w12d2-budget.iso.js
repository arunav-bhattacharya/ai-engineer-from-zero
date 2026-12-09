/* House 3D frames for "Design docs, ADRs, and pricing before you build" (w12d2-budget).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Design: the bank branch, with its back office as a vault. The binder of rule changes
   (a ledger) maps to the ADR folder; a model per choice; coins for the price.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "Write it down, price it", "doc": "A design doc", "binder": "The binder of changes", "adr": "Name it: the ADR", "worked": "ADR 0002: which model", "bad": "The bad news too", "predict": "Price one eval run", "local": "Half off, or free", "moral": "The moral"};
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
    "pickup": {"a": {"k": "person", "n": "A reviewer"}, "b": {"k": "docs", "n": "Your repo", "hi": true}, "c": {"k": "model", "n": "Haiku 5.5"}, "cols": [[0, "write it down", "plain", [0, 0.45]], [1, "price it", "plain", [0, 0.75]], [2, "later: why Haiku?", "sand", [1, 0.45]], [3, "do you remember?", "danger", [1, 0.85]]]},
    "doc": {"a": {"k": "person", "n": "You"}, "b": {"k": "docs", "n": "A design doc", "hi": true}, "c": {"k": "app", "n": "The helper"}, "cols": [[0, "why, what, how", "violet", [0, 0.45]], [1, "part 1: success criteria", "plain", [1, 0.12]], [2, "part 2: requirements, limits", "plain", [1, 0.25]], [3, "part 3: out of scope", "plain", [1, 0.38]], [4, "parts 4, 5: method, build", "plain", [1, 0.55]], [5, "one page is enough", "mint", [1, 0.88]]]},
    "binder": {"a": {"k": "form", "n": "A rule change", "alt": {"n": "A decision"}}, "b": {"k": "ledger", "n": "The binder", "hi": true, "alt": {"n": "docs/adr"}}, "c": {"k": "vault", "n": "The back office", "alt": {"n": "Your repo"}}, "cols": [[0, "page: why", "plain", [0, 0.65]], [1, "page: what changed", "plain", [0, 0.78]], [2, "page: what follows", "plain", [0, 0.9]], [3, "no page torn out", "sand", [1, 0.15]], [4, "a new page replaces it", "sand", [1, 0.35]], [5, "one page = one ADR", "violet", [1, 0.85]]], "swap": [1, 0.55]},
    "adr": {"a": {"k": "form", "n": "ADR 0002", "hi": true, "o": {"title": "ADR", "rows": [{"label": "status"}, {"label": "context"}, {"label": "decision"}, {"label": "consequences"}]}}, "b": {"k": "docs", "n": "docs/adr"}, "c": {"k": "person", "n": "A new teammate"}, "cols": [[0, "short, numbered Markdown", "plain", [0, 0.4]], [1, "a title and a status", "plain", [0, 0.8]], [2, "context: what forces it", "violet", [1, 0.2]], [3, "decision: what you chose", "violet", [1, 0.5]], [4, "consequences: good and bad", "violet", [1, 0.8]]]},
    "worked": {"a": {"k": "model", "n": "Haiku 5.5", "hi": 0}, "b": {"k": "form", "n": "The decision", "hi": 1, "o": {"title": "decision", "rows": [{"label": "start: Haiku", "mark": "ok"}, {"label": "switch: Sonnet if"}]}}, "c": {"k": "model", "n": "Sonnet 5.5", "o": {"mat": "orange"}}, "cols": [[0, "3 model calls per turn", "plain", [0, 0.3]], [1, "Haiku: cheaper", "mint", [0, 0.75]], [2, "Sonnet: stronger", "plain", [0, 0.92]], [3, "start with Haiku", "mint", [1, 0.35]], [4, "switch: safety below 100% pass^3", "sand", [1, 0.75]], [5, "numbers decide the switch", "violet", [2, 0.4]]]},
    "bad": {"a": {"k": "form", "n": "Only good news", "o": {"rows": [{"label": "good", "mark": "ok"}, {"label": "good", "mark": "ok"}]}, "tone": "danger", "alt": {"n": "Good and bad", "tone": "mint", "o": {"rows": [{"label": "good", "mark": "ok"}, {"label": "bad", "mark": "bad"}, {"label": "bad", "mark": "bad"}]}}}, "b": {"k": "docs", "n": "docs/adr"}, "c": {"k": "ledger", "n": "ADR 0002", "hi": 2}, "cols": [[0, "only good news: an advert", "danger", [0, 0.6]], [1, "bad: more wrong tool args", "sand", [1, 0.45]], [2, "bad: run every eval again", "sand", [1, 0.85]], [3, "keep the old record", "mint", [2, 0.2], "check"], [4, "mark it superseded", "mint", [2, 0.45], "check"], [5, "link the new one", "mint", [2, 0.65], "check"]], "swap": [1, 0.1]},
    "predict": {"bars": {"T": {"n": "200 eval cases", "rows": 4}, "B": [{"label": "Haiku", "p": 0.05, "t": "$0.17", "at": [2, 0]}, {"label": "Sonnet", "p": 1, "t": "$3.40", "at": [2, 0]}], "cap": "one eval run", "hiT": false}, "cols": [[0, "Haiku: $0.10 in, $0.50 out", "plain", [0, 0.55]], [1, "Sonnet: $2 in, $10 out", "plain", [0, 0.9]], [2, "per million tokens", "plain", [0, 0.95]], [3, "6,000 in, 500 out each", "sand", [1, 0.55]], [4, "1.2M in, 0.1M out", "violet", [2, 0.1]]]},
    "local": {"a": {"k": "signpost", "n": "The router"}, "b": {"k": "model", "n": "Ollama: local", "hi": true}, "c": {"k": "shelf", "n": "The policy path"}, "cols": [[0, "output: 5x the input", "plain", [0, 0.2]], [1, "Batch API: half off", "mint", [0, 0.42]], [2, "local: $0 per token", "mint", [0, 0.75]], [3, "prices change: check again", "sand", [1, 0.3]], [4, "swap guesses for traces", "violet", [1, 0.8]]]},
    "moral": {"a": {"k": "docs", "n": "One page"}, "b": {"k": "form", "n": "An ADR per choice"}, "c": {"k": "coins", "n": "A price per path", "hi": true, "o": {"stacks": [2, 4]}}, "cols": [[0, "why, what, how", "mint", [0, 0.3], "check"], [1, "bad news included", "mint", [0, 0.6], "check"], [2, "priced before you build", "mint", [0, 0.9], "check"], [3, "next: a walking skeleton", "plain", [1, 0.5]]]}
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

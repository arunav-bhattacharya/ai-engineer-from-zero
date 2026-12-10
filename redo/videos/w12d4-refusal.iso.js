/* House 3D frames for "Measure retrieval, wire it in, read a refusal" (w12d4-refusal).
   draw(t) renders the frame at time t from window.TL alone. Every scene is iso: three objects on the usual nodes
   (A at (-252, -14) -(U)-> B at (-112, 56) -(V)-> C at (28, -14)), or a source table -(U)-> an Odds chart, with
   timed pills in the right column. SPEC holds one entry per scene: a, b, c (or bars), cols, and swap (the moment the
   analogy names map to the helper).
   Cast as in the first video of Add RAG: the reply as a receipt, gate 2 as a gate, the docs on a shelf. The folder of
   invoices that accounts payable gets for each bill maps to the retrieved chunks.
   Every object sits on a grid node (x = 14i, y = 7j, i + j even), links come from Connect along the U and V axes,
   and packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = {"pickup": "Search or model?", "folder": "The folder of invoices", "recall": "Name it: recall@k", "seam": "Fix it through the seam", "scale": "How much fixes help", "wire": "Wire it in", "refusal": "Read a refusal", "fault": "Where is the fault?", "moral": "The moral"};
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
    "pickup": {"a": {"k": "person", "n": "A customer"}, "b": {"k": "app", "n": "The helper"}, "c": {"k": "receipt", "n": "I do not know", "hi": true, "tone": "danger"}, "cols": [[0, "make the policy path good", "plain", [0, 0.5]], [1, "an easy question", "plain", [1, 0.25]], [2, "the search at fault?", "sand", [1, 0.6]], [3, "the model at fault?", "sand", [1, 0.8]]]},
    "folder": {"a": {"k": "docs", "n": "A folder of invoices", "dx": -30, "alt": {"n": "Retrieved chunks"}}, "b": {"k": "person", "n": "The clerk", "alt": {"n": "The model"}}, "c": {"k": "receipt", "n": "A match", "hi": true, "alt": {"n": "The answer"}}, "cols": [[0, "the right invoice: missing", "danger", [0, 0.7]], [1, "no clerk can match it", "danger", [0, 0.9]], [2, "folder = the chunks", "violet", [1, 0.3]], [3, "a missed chunk: no save", "danger", [1, 0.8]]], "swap": [1, 0.1]},
    "recall": {"bars": {"axis": "U", "T": {"n": "Your test set", "rows": 4}, "B": [{"label": "needed", "p": 1, "t": "2"}, {"label": "in the top 4", "p": 0.5, "t": "1", "at": [1, 0.7]}], "cap": "recall@4 = 1 of 2", "hiT": false}, "cols": [[0, "retrieval on its own", "violet", [0, 0.3]], [1, "no chat call", "mint", [0, 0.85]], [2, "recall@k: needed, came back", "violet", [1, 0.25]], [3, "recall@4 = 50%", "mint", [2, 0.1]], [4, "hit@4, MRR, a sweep", "plain", [2, 0.6]]]},
    "seam": {"a": {"k": "app", "n": "helper/main.py"}, "b": {"k": "socket", "n": "policy.answer()", "hi": true}, "c": {"k": "shelf", "n": "The RAG bot", "alt": {"n": "The RAG agent"}}, "cols": [[0, "a seam: swap one function", "violet", [0, 0.55]], [1, "fix 1: the title in front", "plain", [1, 0.25]], [2, "fix 2: MIN_SCORE, swept", "plain", [1, 0.42]], [3, "fix 3: the reranker", "plain", [1, 0.55]], [4, "fix 4: another bot", "plain", [1, 0.8]]], "swap": [1, 0.86]},
    "scale": {"bars": {"T": {"n": "Top-20 retrieval", "rows": 3}, "B": [{"label": "ctx emb", "p": 0.35, "t": "35%"}, {"label": "+ BM25", "p": 0.49, "t": "49%", "at": [1, 0]}, {"label": "+ rerank", "p": 0.67, "t": "67%", "at": [1, 0.55]}], "cap": "failures cut", "hiT": false}, "cols": [[0, "Anthropic: contextual retrieval", "plain", [0, 0.3]], [1, "contextual embeddings: 35%", "mint", [0, 0.8]], [2, "with BM25: 49%", "mint", [1, 0.3]], [3, "with reranking: 67%", "mint", [1, 0.8]]]},
    "wire": {"a": {"k": "signpost", "n": "The route table"}, "b": {"k": "socket", "n": "policy.answer()", "hi": true}, "c": {"k": "ledger", "n": "The trace line"}, "cols": [[0, "one line: policy.answer", "mint", [0, 0.6], "check"], [1, "retrieved: ids that came back", "plain", [1, 0.45]], [2, "sources: ids it cites", "plain", [1, 0.65]], [3, "note: why it refused", "violet", [1, 0.88]]]},
    "refusal": {"a": {"k": "shelf", "n": "Retrieved: #0 to #3"}, "b": {"k": "receipt", "n": "Cites #9", "hi": true, "tone": "danger"}, "c": {"k": "gate", "n": "Gate 2", "o": {"state": "closed"}, "alt": {"tone": "mint"}}, "cols": [[0, "the same question, 3 times", "plain", [0, 0.45]], [1, "2 fine, 1 refusal", "sand", [0, 0.85]], [2, "retrieved 4, cited 0", "danger", [1, 0.25]], [3, "#9: never retrieved", "danger", [1, 0.8]], [4, "a made-up id: caught", "mint", [2, 0.5], "check"]], "swap": [2, 0], "p2": "poison"},
    "fault": {"a": {"k": "shelf", "n": "Retrieval: fine", "tone": "mint"}, "b": {"k": "model", "n": "The answer step", "hi": true, "tone": "danger"}, "c": {"k": "person", "n": "The user"}, "cols": [[0, "made-up source: blocked", "mint", [0, 0.3]], [1, "no answer: a failure", "danger", [0, 0.8]], [2, "the right chunk came first", "mint", [1, 0.35]], [3, "fault: the answer step", "danger", [1, 0.8]], [4, "fix 1: repeat the valid ids", "mint", [2, 0.5], "check"], [5, "fix 2: a stronger model", "mint", [2, 0.85], "check"]]},
    "moral": {"a": {"k": "table", "n": "Recall first", "o": {"rows": 3}}, "b": {"k": "socket", "n": "Fix through the seam"}, "c": {"k": "ledger", "n": "The note points", "hi": true}, "cols": [[0, "measure recall first", "mint", [0, 0.35], "check"], [1, "fix through the seam", "mint", [0, 0.6], "check"], [2, "the note finds the fault", "mint", [0, 0.9], "check"], [3, "the refusal: an eval case", "violet", [1, 0.35]], [4, "3 trials show 1 in 3", "plain", [1, 0.8]]]}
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

/* House 3D frames for "Reading one trace: the wrong late fee" (w10d1-latefee).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The worked example of Tracing: four spans all ok, a lens on the retrieval span, the stale fee page as docs. Parcel scans: read them in order for the first wrong one. */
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
  // trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
  var POS = [[-252, -14], [-112, 56], [28, -14]];
  var OBJ = { form: [G.form, D.Form], model: [G.model, D.Model], tool: [G.tool, D.Tool], receipt: [G.receipt, D.Receipt], dice: [G.dice, D.Dice],
    person: [G.person, D.Person], gate: [G.gate, D.Gate], ledger: [G.ledger, D.Ledger], app: [G.app, D.App], lens: [G.lens, D.Lens],
    scales: [G.scales, D.Scales], docs: [G.docs, D.Docs], podium: [G.podium, D.Podium], stopwatch: [G.stopwatch, D.Stopwatch],
    signpost: [G.signpost, D.Signpost], card: [function (x, y) { return G.card(x, y, true); }, D.Card], key: [function (x, y) { return G.key(x, y, true); }, D.Key], shelf: [G.shelf, D.Shelf], vdb: [G.vdb, D.VectorDB], socket: [function (x, y, o) { return G.socket(x, y, o.ports || 2); }, D.Socket], funnel: [G.funnel, D.Funnel], trays: [G.trays, D.Trays],
    table: [function (x, y, o) { return G.table(x, y, o.rows || 3, o.cols || 1); }, D.Table],
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins],
    // Production: backends, deploys, budgets and secrets.
    server: [function (x, y) { return G.server(x, y); }, D.Server], container: [G.container, D.Container], gauge: [G.gauge, D.Gauge],
    vault: [G.vault, D.Vault], bucket: [G.bucket, D.Bucket], globe: [G.globe, D.Globe], photo: [G.photo, D.Photo], hourglass: [G.hourglass, D.Hourglass] };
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


  var BEAT = { complaint: 'A wrong late fee', tree: 'Print the trace as a tree', parcel: 'The first wrong scan', three: 'Three questions', guess: 'Which span first?', cause: 'Chunks or prompt?', fix: 'Fix the cause, lock it in', after: 'The new trace', mistake: 'One span hides the cause', moral: 'Find the first wrong step' };

  var S = {
    complaint: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'person', n: 'A user', o: { role: 'customer', face: 'right' } }, { k: 'app', n: 'Bill-pay bot' }, { k: 'receipt', n: 'Late fee: $25', tone: 'danger', hi: true });
      r.over += col(0, 'your docs say: $30', 'mint', inA(lt, f(0, .75)));
      r.over += col(2, 'HTTP log: 200 OK', 'plain', inA(lt, f(1, .25)));
      r.over += col(3, 'averages: no why', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    tree: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'app', n: 'One parent span' }, { k: 'ledger', n: 'Child spans', hi: true }, { k: 'receipt', n: 'All ok', tone: 'mint' });
      r.over += col(0, 'invoke_agent answer: ok', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(1, 'chat standalone: ok', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(2, 'retrieval gate1: ok', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'chat generate: ok', 'mint', inA(lt, f(0, .95)), 'check');
      r.over += col(5, 'nothing crashed', 'sand', inA(lt, f(1, .35)));
      return r;
    },

    parcel: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'The scans, in order' }, { k: 'lens', n: 'The first wrong scan', hi: true }, { k: 'person', n: 'The wrong door', o: { role: 'customer', face: 'left' } });
      r.over += col(0, 'scan = span', 'violet', inA(lt, f(1, .2)));
      r.over += col(1, 'later scans carry the mistake', 'violet', inA(lt, f(1, .7)));
      r.over += col(3, 'a parcel: one straight line', 'sand', inA(lt, f(2, .35)));
      r.over += col(4, 'a trace: a tree', 'danger', inA(lt, f(2, .75)));
      return r;
    },

    three: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'The trace' }, { k: 'lens', n: 'Read top down', hi: true }, { k: 'receipt', n: 'Three questions' });
      r.over += col(0, '1: which span went wrong first?', 'violet', inA(lt, f(0, .6)));
      r.over += col(1, 'later spans inherit it', 'plain', inA(lt, f(0, .9)));
      r.over += col(2, '2: what did that span receive?', 'violet', inA(lt, f(1, .3)));
      r.over += col(3, '3: where did time and tokens go?', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    guess: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, open = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: 'traces.jsonl' }, { k: 'lens', n: open ? 'retrieval gate1' : 'Which span?', hi: true }, { k: 'docs', n: 'late-fees-2025.md', tone: lt >= L[2] ? 'danger' : 'plain' });
      r.over += col(0, 'Make a guess', 'sand', win(lt, f(0, .3), L[1]));
      r.over += col(0, 'retrieval: chunks first', 'mint', inA(lt, f(1, .1)));
      r.over += col(1, 'an answer: only as good as chunks', 'plain', inA(lt, f(1, .45)));
      r.over += col(3, 'top chunk: an old fee page', 'danger', inA(lt, f(2, .3)));
      r.over += col(4, '"The late fee is $25 ..."', 'plain', inA(lt, f(2, .7)));
      return r;
    },

    cause: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'A stale chunk', tone: 'danger' }, { k: 'model', n: 'The model' }, { k: 'receipt', n: 'Quoted: $25', hi: true });
      r.over += col(0, 'good chunks, bad answer: prompt', 'plain', inA(lt, f(0, .45)));
      r.over += col(1, 'bad chunks: search', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'the model did its job', 'mint', inA(lt, f(1, .2)));
      r.over += col(4, 'a data problem', 'danger', inA(lt, f(1, .6)));
      r.over += col(5, 'a prompt change: no fix', 'danger', inA(lt, f(1, .9)));
      return r;
    },

    fix: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Stale file: archived', tone: 'sand', dx: -20 }, { k: 'app', n: 'Ingest again', hi: lt < L[1] }, { k: 'table', n: 'Your test set', o: { rows: 4 }, hi: lt >= L[1] });
      r.over += col(0, 'archive the stale file', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(1, 'run ingest again', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'late-fee-stale: must include $30', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'a stale doc fails a test', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    after: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'lens', n: 'retrieval gate1' }, { k: 'docs', n: 'late-fees.md', tone: 'mint', hi: true }, { k: 'receipt', n: 'Answer: $30', tone: 'mint' });
      r.over += col(0, 'new trace: the current page', 'mint', inA(lt, f(0, .55)), 'check');
      r.over += col(1, 'answer: $30', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(3, 'cause found in a minute', 'violet', inA(lt, f(1, .5)));
      return r;
    },

    mistake: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= f(1, .55);
      var r = trio(lt, { k: 'app', n: 'Bill-pay bot' }, { k: 'model', n: fix ? 'A span per step' : 'One span: the model', tone: fix ? 'mint' : 'danger', hi: true }, { k: 'receipt', n: fix ? 'The first wrong step' : 'The symptom only' });
      r.over += col(0, 'most bugs start earlier', 'sand', inA(lt, f(0, .6)));
      r.over += col(1, 'for example: a stale chunk', 'plain', inA(lt, f(0, .9)));
      r.over += col(3, 'one span: hides the cause', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'each step: its own span', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'The trace' }, { k: 'lens', n: 'Read top down', hi: true }, { k: 'receipt', n: 'The first wrong step' });
      r.over += col(0, 'every span said ok', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'read top down', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(2, 'find the first wrong step', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(4, 'next: numbers to watch', 'plain', inA(lt, f(1, .4)));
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

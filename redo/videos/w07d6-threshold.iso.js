/* House 3D frames for "A bigger retrieval set from your own chunks" (w07d6-threshold).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Evaluating RAG: the chunks as docs, search as the vector database, the retrieval set as a table. synth_retrieval.py is a tool between a model and the set. The open-book exam: a textbook (docs), a copied question (form), a student (person). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Grow the retrieval set', steps: 'synth_retrieval.py', label: 'Code knows the label', scale: 'A thousand questions', use: 'Compare, do not replace', copied: 'Trap one: copied words', exam: 'An open-book exam', leak: 'Trap two: leakage', split: 'Two halves', moral: 'The moral' };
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
    coins: [function (x, y, o) { return G.coins(x, y, (o.stacks || [3, 6]).length); }, D.Coins] };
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
  // The one series here falls (synthetic, then real), so the row runs down-right (axis U).
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4, 'U'), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: true, axis: 'U', bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Your chunks', hi: lt >= L[1] }, { k: 'model', n: 'A model' }, { k: 'table', n: 'Retrieval set', o: { rows: 4, cols: 2 }, hi: lt < L[1] });
      r.over += col(0, '20 hand-written: a start', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'a wide margin of error', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'a case: the right chunk only', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'no expected answer', 'violet', inA(lt, f(1, .5)));
      r.over += col(5, 'grow it from your chunks', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    steps: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'One chunk' }, { k: 'tool', n: 'synth_retrieval.py', icon: 'file', hi: true }, { k: 'table', n: 'Question + chunk ID', o: { rows: 4, cols: 2 } });
      r.over += col(0, '1. questions only it answers', 'violet', inA(lt, f(0, .5)));
      r.over += col(1, '2. save with its chunk ID', 'violet', inA(lt, f(1, .5)));
      r.over += col(2, '3. drop broken, dupes, copies', 'violet', inA(lt, f(2, .3)));
      r.over += col(3, '4. read a sample, every miss', 'violet', inA(lt, f(2, .6)));
      r.over += col(4, 'score recall@k and MRR', 'mint', inA(lt, f(2, .9)));
      return r;
    },

    label: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'model', n: 'Writes the input' }, { k: 'form', n: 'A question' }, { k: 'tool', n: 'Code: the label', icon: 'file', hi: lt >= L[1] });
      r.over += col(0, 'the test set rule holds', 'plain', inA(lt, f(0, .35)));
      r.over += col(1, 'the model: input only', 'violet', inA(lt, f(0, .8)));
      r.over += col(3, 'the code picked the chunk', 'mint', inA(lt, f(1, .5)), 'check');
      return r;
    },

    scale: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: '1,000 questions', o: { rows: 6 } }, { k: 'funnel', n: 'Filters first', hi: true }, { k: 'lens', n: 'You read a sample' });
      r.over += col(0, 'too many drafts to read', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'filters: the first pass', 'plain', inA(lt, f(0, .6)));
      r.over += col(2, 'you: a sample', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'recall margin: 2 or 3 points', 'mint', inA(lt, f(1, .55)));
      return r;
    },

    use: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Synthetic set', o: { rows: 4, cols: 2 } }, { k: 'scales', n: 'Setting A vs B', o: { tilt: 0 }, hi: true }, { k: 'table', n: 'Hand-written: main', o: { rows: 2, cols: 2 } });
      r.over += col(0, 'synthetic: compare settings', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'hand-written: the main score', 'mint', inA(lt, f(0, .8)), 'check');
      return r;
    },

    copied: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(1, .4) ? 0 : 2;
      var B = [{ label: 'synthetic', p: .9, t: 'higher' }, { label: 'real', p: .6, t: 'lower' }];
      var r = bars(lt, { n: 'Chroma study', rows: 4 }, B.slice(0, n), n ? 'retrieval scores' : '', false);
      r.over += col(0, 'trap 1: copied wording', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'copied words: too easy', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'Chroma: synthetic is easier', 'plain', inA(lt, f(1, .4)));
      r.over += col(4, 'drop: 4 copied words in a row', 'mint', inA(lt, f(1, .85)), 'check');
      return r;
    },

    exam: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'docs', n: map ? 'Your docs' : 'The textbook' }, { k: 'form', n: map ? 'Easy synthetic question' : 'A copied sentence', hi: true }, { k: 'person', n: map ? 'Search' : 'A student', icon: map ? null : 'user' });
      r.over += col(0, 'find the page by its words', 'sand', inA(lt, f(0, .6)));
      r.over += col(1, 'no need to understand it', 'sand', inA(lt, f(0, .9)));
      r.over += col(3, 'textbook: your docs', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, 'copied: the easy question', 'violet', inA(lt, f(1, .5)));
      r.over += col(5, 'users: their own words', 'mint', inA(lt, f(1, .85)));
      return r;
    },

    leak: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Tune on these', o: { rows: 3, cols: 2 }, tone: 'danger' }, { k: 'tool', n: 'Settings' }, { k: 'table', n: 'Report on these', o: { rows: 3, cols: 2 }, tone: 'danger', hi: lt < L[1] });
      r.over += col(0, 'trap 2: leakage', 'danger', inA(lt, f(0, .2)));
      r.over += col(1, 'tune and report: same set', 'sand', inA(lt, f(0, .55)));
      r.over += col(2, 'you fit them', 'danger', inA(lt, f(0, .9)));
      r.over += col(4, 'split by chunk', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(5, 'no chunk in both halves', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    split: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'table', n: 'Half A: tune', o: { rows: 3, cols: 2 }, hi: lt < f(0, .4) }, { k: 'table', n: 'Half B: report', o: { rows: 3, cols: 2 }, hi: lt >= f(0, .4) && lt < f(0, .75) }, { k: 'gate', n: 'Holdout: at the end', o: { state: 'closed' }, hi: lt >= f(0, .75) });
      r.over += col(0, 'tune on one half', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'report on the other', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, 'the holdout: last', 'mint', inA(lt, f(0, .85)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'docs', n: 'Your chunks' }, { k: 'tool', n: 'synth_retrieval.py' }, { k: 'table', n: 'Split by chunk', o: { rows: 4, cols: 2 }, hi: true });
      r.over += col(0, 'grow it from your chunks', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'drop the copies', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'split by chunk', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(3, 'hand-written: the main score', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'next: the eval suite build', 'plain', inA(lt, f(1, .4)));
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

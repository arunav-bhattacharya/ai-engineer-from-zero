/* House 3D frames for "One good note per trace" (w07d2-coding).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Error analysis: traces in a ledger, you reading with a lens, a note on each as a form, and the failed transaction tickets of a payment outage. One trace becomes one plain note, on the first failure, with a pass or a fail. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'One note per trace', happened: 'Write what happened', tickets: 'The first failure', binary: 'Pass or fail', chunks: 'Look at the chunks', rubric: 'A rubric first?', drift: 'Criteria drift', repeat: 'After ten notes', moral: 'The moral' };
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
  // Week 7: trio(lt, A, B, C) puts three objects on the usual nodes, A -(U)-> B -(V)-> C. Each is { k: kind, n: name, o: opts, hi, icon, tone, dx, at }.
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
  function bars(lt, T, B, cap, hiT) {
    var tab = G.table(-252, -14, T.rows || 3, 1), od = G.odds(-84, 70, Math.max(1, B.length), 4), a = D.Connect(tab, od, {});
    var ents = D.Table({ x: tab.x, y: tab.y, rows: T.rows || 3, cols: 1, highlight: hiT }) + D.Odds({ x: od.x, y: od.y, gap: 4, max: 110, pct: false, bars: B });
    var over = name(tab, T.n, T.icon, null, -44) + (cap ? P({ x: od.x + 70, y: od.y + 62, text: cap, tone: 'plain' }) : '');
    return { links: a.svg, ents: ents, packets: loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'), over: over };
  }


  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 }, hi: lt < L[1] }, { k: 'lens', n: 'You read' }, { k: 'form', n: 'A note on each', hi: lt >= L[1] });
      r.over += col(0, 'a trace: one full request', 'violet', inA(lt, f(0, .35)));
      r.over += col(1, 'question, chunks, answer', 'plain', inA(lt, f(0, .75)));
      r.over += col(3, 'a short note: what went wrong', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'no list yet: your own words', 'sand', inA(lt, f(1, .75)));
      return r;
    },

    happened: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 } }, { k: 'lens', n: 'You read' }, { k: 'form', n: 'Note: what happened', hi: true });
      r.over += col(0, '1. write what happened', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'said: on the due date', 'danger', inA(lt, f(0, .6)));
      r.over += col(2, 'the doc: 2 days before', 'mint', inA(lt, f(0, .85)));
      r.over += col(4, '2. only the first failure', 'violet', inA(lt, f(1, .25)));
      r.over += col(5, 'it starts at the chunk', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    tickets: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var r = trio(lt, { k: 'ledger', n: map ? 'A trace' : 'A failed ticket', o: { rows: 4 } }, { k: 'lens', n: 'You read' }, { k: 'form', n: map ? 'Note: the chunk' : 'Note: issuer timeout', hi: true });
      r.over += col(0, 'the issuer timed out', 'danger', inA(lt, f(0, .2)));
      r.over += col(1, 'the retry failed', 'sand', inA(lt, f(0, .35)));
      r.over += col(2, 'the customer saw an error', 'sand', inA(lt, f(0, .5)));
      r.over += col(3, 'one note: timeout at issuer', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'a trace: often the chunk first', 'violet', inA(lt, f(1, .3)));
      r.over += col(6, 'the answer follows from it', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    binary: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bin = lt >= L[1];
      var r = trio(lt, { k: 'person', n: 'Two reviewers', icon: 'user' }, { k: 'form', n: bin ? 'Pass or fail' : 'A 3 or a 4?', tone: bin ? 'mint' : 'danger', hi: true }, { k: 'receipt', n: 'The note', o: { lines: 3 }, hi: bin });
      r.over += col(0, '3. mark pass or fail', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, '3 or 4? a 10-minute argument', 'sand', inA(lt, f(0, .7)));
      r.over += col(3, 'binary: two choices only', 'mint', inA(lt, f(1, .3)));
      r.over += col(4, 'the note carries the detail', 'mint', inA(lt, f(1, .75)));
      return r;
    },

    chunks: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fix = lt >= L[1];
      var r = trio(lt, { k: 'form', n: 'A bad answer' }, { k: 'docs', n: 'Its chunks', hi: lt >= f(0, .6) }, { k: 'tool', n: fix ? 'The fix: search' : 'Search', tone: fix ? 'mint' : 'plain', hi: fix });
      r.over += col(0, '4. problems outside the model', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'a doc that lacks a fact', 'plain', inA(lt, f(0, .5)));
      r.over += col(2, '5. look at the chunks', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, 'bad answer, bad retrieval', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'the fix lives in search', 'mint', inA(lt, f(1, .7)), 'check');
      return r;
    },

    rubric: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'form', n: 'A rubric, first', hi: lt < L[1] }, { k: 'lens', n: 'A narrow view', hi: lt >= L[1] }, { k: 'ledger', n: 'Traces', o: { rows: 6 } });
      r.over += col(0, 'rubric: what good must have', 'plain', inA(lt, f(0, .5)));
      r.over += col(1, 'it feels organized', 'sand', inA(lt, f(0, .85)));
      r.over += col(3, 'it narrows what you notice', 'danger', inA(lt, f(1, .3)));
      r.over += col(4, 'your idea of good changes', 'danger', inA(lt, f(1, .75)));
      return r;
    },

    drift: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Outputs', o: { rows: 6 } }, { k: 'lens', n: 'You grade', hi: true }, { k: 'form', n: 'Criteria, found late' });
      r.over += col(0, 'criteria drift', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'Shankar and colleagues', 'plain', inA(lt, f(0, .35)), 'file');
      r.over += col(3, 'grading needs criteria', 'plain', inA(lt, f(0, .6)));
      r.over += col(4, 'criteria come from grading', 'mint', inA(lt, f(0, .85)));
      return r;
    },

    repeat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 } }, { k: 'form', n: 'About ten notes' }, { k: 'trays', n: 'The same kinds again', hi: lt >= f(0, .6) });
      r.over += col(0, 'keep reading, keep noting', 'plain', inA(lt, f(0, .3)));
      r.over += col(2, 'after about 10 notes', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, 'the same failures return', 'violet', inA(lt, f(1, .3)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = trio(lt, { k: 'ledger', n: 'Traces', o: { rows: 6 } }, { k: 'lens', n: 'You read' }, { k: 'form', n: 'One plain note', hi: true });
      r.over += col(0, 'one note per trace', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'the first failure only', 'mint', inA(lt, f(0, .4)), 'check');
      r.over += col(2, 'pass or fail, plus the note', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(3, 'look at the chunks', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(5, 'next: group and count', 'plain', inA(lt, f(1, .4)));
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

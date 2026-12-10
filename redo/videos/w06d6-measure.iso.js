/* House 3D frames for "Measure the change, then read the log" (w06d6-measure).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Build: improve your bot: the stations are chunkers on a line, and the counter at the exit is a gauge. compare.py is a table of versions. The worked MRR example shows each question's share as a bar (1, 0.5, 0). The drawers analogy is a person, a shelf of four drawers and a key. The log scenes read one line of log.jsonl, field by field. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Two numbers, one log', versions: 'Three versions', numbers: 'Hit rate and MRR', worked: 'Worked by hand', drawers: 'Keys in four drawers', one: 'One feature at a time', log: 'One line per turn', read: 'Read it field by field', cost: 'The cost field', moral: 'The moral' };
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


  // station -(U)-> station -(V)-> the counter
  var Ln = { s1: G.chunker(-252, -14), s2: G.chunker(-112, 56), meter: G.gauge(28, -14) };
  // the questions -(U)-> compare.py -(V)-> the versions
  var Cp = { q: G.table(-252, -14, 6, 1), tool: G.tool(-112, 56), tab: G.table(28, -14, 3, 2), g: G.gauge(28, -14) };
  // three questions -(U)-> their shares
  var Wk = { tab: G.table(-252, -14, 3, 1), odds: G.odds(-84, 70, 3, 3) };
  // you -(U)-> four drawers -(V)-> the keys
  var Dr = { you: G.person(-252, -14), shelf: G.shelf(-112, 56), key: G.key(28, -14) };
  // the bot -(U)-> log.jsonl -(V)-> one turn
  var Lg = { app: G.app(-252, -14), led: G.ledger(-112, 56), rec: G.receipt(28, -14) };
  // one turn -(U)-> you, reading -(V)-> the fields
  var Rd = { rec: G.receipt(-252, -14), lens: G.lens(-112, 56), tab: G.table(28, -14, 4, 2) };
  // the bot -(U)-> two model calls -(V)-> the seconds
  var Cs = { app: G.app(-252, -14), m: G.model(-112, 56), sw: G.stopwatch(28, -14), led: G.ledger(28, -14) };

  function line(lt, o) {
    var a = D.Connect(Ln.s1, Ln.s2, {}), b = D.Connect(Ln.s2, Ln.meter, {});
    var ents = D.Chunker({ x: Ln.s1.x, y: Ln.s1.y, highlight: o.hi === 1 }) + D.Chunker({ x: Ln.s2.x, y: Ln.s2.y, highlight: o.hi === 2 }) +
      D.Gauge({ x: Ln.meter.x, y: Ln.meter.y, value: o.val == null ? .6 : o.val, highlight: o.hi === 3 });
    var over = name(Ln.s1, o.n1 || 'Station') + name(Ln.s2, o.n2 || 'Station') + name(Ln.meter, 'Counter at the exit');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function compare(lt, o) {
    var a = D.Connect(Cp.q, Cp.tool, {}), b = D.Connect(Cp.tool, o.gauge ? Cp.g : Cp.tab, {});
    var ents = D.Table({ x: Cp.q.x, y: Cp.q.y, rows: 6, cols: 1, highlight: o.hiQ }) + D.Tool({ x: Cp.tool.x, y: Cp.tool.y, highlight: o.hiT }) +
      (o.gauge ? D.Gauge({ x: Cp.g.x, y: Cp.g.y, value: o.val, highlight: true }) : D.Table({ x: Cp.tab.x, y: Cp.tab.y, rows: o.rows || 3, cols: 2, hl: o.hl || [], highlight: o.hiR }));
    var over = name(Cp.q, 'Same questions', null, null, -30) + name(Cp.tool, 'compare.py', null, 'plain', -24) + name(o.gauge ? Cp.g : Cp.tab, o.out || 'Three versions', null, null, 30);
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = line(lt, { hi: 3 });
      r.over += col(0, 'the counter: two numbers', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'the log: why they moved', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'numbers first', 'plain', inA(lt, f(0, .85)));
      r.over += col(4, 'a feeling is not proof', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'one bad answer ends it', 'sand', inA(lt, f(1, .5)));
      return r;
    },

    versions: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .55) ? 0 : lt < L[1] ? 1 : lt < f(1, .4) ? 2 : 3;
      var r = compare(lt, { hiT: lt < f(0, .5), hiR: n > 0, rows: Math.max(1, n), hl: n ? [n - 1] : [] });
      r.over += col(0, 'same questions, 3 versions', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, '1. v1 vector: your first bot', 'plain', inA(lt, f(0, .65)));
      r.over += col(2, 'no threshold', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, '2. v2 hybrid', 'plain', inA(lt, f(1, .2)));
      r.over += col(5, '3. v2 rerank: --rerank', 'plain', inA(lt, f(1, .6)), 'file');
      return r;
    },

    numbers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, mrr = lt >= L[1];
      var r = compare(lt, { gauge: true, val: mrr ? .5 : .67, out: mrr ? 'MRR' : 'Hit rate at 4' });
      r.over += col(0, 'two numbers per version', 'plain', inA(lt, f(0, .25)));
      r.over += col(1, 'hit@4: right doc in top 4?', 'violet', inA(lt, f(0, .6)));
      r.over += col(2, 'the share of questions', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, 'MRR: 1 / first right rank', 'violet', inA(lt, f(1, .35)));
      r.over += col(5, 'rank 1: 1, rank 2: 0.5', 'mint', inA(lt, f(1, .8)));
      return r;
    },

    worked: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .4) ? 0 : lt < f(0, .65) ? 1 : lt < f(0, .85) ? 2 : 3;
      var BARS = [{ label: 'q1', p: 1, t: '1' }, { label: 'q2', p: .5, t: '0.5' }, { label: 'q3', p: .02, t: '0' }];
      var a = D.Connect(Wk.tab, Wk.odds, {});
      var ents = D.Table({ x: Wk.tab.x, y: Wk.tab.y, rows: 3, cols: 1, highlight: lt < f(0, .4) }) +
        D.Odds({ x: Wk.odds.x, y: Wk.odds.y, gap: 4, max: 110, pct: false, bars: BARS.slice(0, n), highlight: lt >= L[1] });
      var over = name(Wk.tab, '3 made-up questions', null, null, -30) + P({ x: Wk.odds.x + 70, y: Wk.odds.y + 62, text: '1 / first right rank', tone: 'plain' });
      over += col(0, 'q1: rank 1', 'plain', inA(lt, f(0, .4)));
      over += col(1, 'q2: rank 2', 'plain', inA(lt, f(0, .65)));
      over += col(2, 'q3: not in the list', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'hit@4: 2 of 3, about 0.67', 'violet', inA(lt, f(1, .25)));
      over += col(5, 'MRR: (1 + 0.5 + 0) / 3', 'violet', inA(lt, f(1, .6)));
      over += col(6, '= 0.5', 'mint', inA(lt, f(1, .9)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    drawers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1];
      var a = D.Connect(Dr.you, Dr.shelf, {}), b = D.Connect(Dr.shelf, Dr.key, {});
      var ents = D.Person({ x: Dr.you.x, y: Dr.you.y, role: 'person', face: 'right' }) + D.Shelf({ x: Dr.shelf.x, y: Dr.shelf.y, highlight: lt < f(0, .5) || (map && lt < f(1, .3)) }) +
        D.Key({ x: Dr.key.x, y: Dr.key.y, highlight: lt >= f(0, .5) && lt < L[1] });
      var over = name(Dr.you, map ? 'Search' : 'You', 'user') + name(Dr.shelf, map ? 'The top four ranks' : 'Four drawers') + name(Dr.key, map ? 'The right chunk' : 'Your keys');
      over += col(0, 'hit rate: in any drawer?', 'violet', inA(lt, f(0, .35)));
      over += col(1, 'MRR: how many you open', 'violet', inA(lt, f(0, .8)));
      over += col(3, 'drawers: the top 4 ranks', 'plain', inA(lt, f(1, .2)));
      over += col(4, 'keys: the right chunk', 'plain', inA(lt, f(1, .4)));
      over += col(5, 'hit rate: found at all?', 'mint', inA(lt, f(1, .65)), 'check');
      over += col(6, 'MRR: how high?', 'mint', inA(lt, f(1, .9)), 'check');
      var pk = ride(a.pts, lt % 2, 0, 1, 'req') + loop(b.pts, lt, 1, 99, 1.6, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    one: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < L[1] ? (Math.floor(lt / 1.6) % 2) + 1 : 3;
      var r = line(lt, { hi: k, n1: 'Feature 1, measured', n2: 'Feature 2, measured', val: .45 + .1 * (k - 1) });
      r.over += col(0, 'one feature at a time', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'measure after each', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, 'keep what improves the numbers', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'numbers in the commit', 'plain', inA(lt, f(0, .92)));
      r.over += col(5, 'read every miss', 'violet', inA(lt, f(1, .15)));
      r.over += col(6, '6 questions: a smoke test', 'sand', inA(lt, f(1, .4)));
      r.over += col(7, '1 question: maybe noise', 'sand', inA(lt, f(1, .65)));
      r.over += col(8, 'real evals: later lessons', 'plain', inA(lt, f(1, .9)));
      return r;
    },

    log: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Lg.app, Lg.led, {}), b = D.Connect(Lg.led, Lg.rec, {});
      var ents = D.App({ x: Lg.app.x, y: Lg.app.y }) + D.Ledger({ x: Lg.led.x, y: Lg.led.y, rows: 6, highlight: lt < L[1] }) + D.Receipt({ x: Lg.rec.x, y: Lg.rec.y, lines: 4, highlight: lt >= L[1] });
      var over = name(Lg.app, 'Your bot', 'user') + name(Lg.led, 'rag/log.jsonl', 'file') + name(Lg.rec, 'One turn, shortened', 'file');
      over += col(0, 'one line per turn', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'each field: one question', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'question: "and on weekends?"', 'plain', inA(lt, f(1, .45)));
      over += col(4, 'search: weekend payments?', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    read: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(0, .45) ? 0 : lt < L[1] ? 1 : lt < f(1, .6) ? 2 : 3;
      var a = D.Connect(Rd.rec, Rd.lens, {}), b = D.Connect(Rd.lens, Rd.tab, {});
      var ents = D.Receipt({ x: Rd.rec.x, y: Rd.rec.y, lines: 4 }) + D.Lens({ x: Rd.lens.x, y: Rd.lens.y, highlight: true }) + D.Table({ x: Rd.tab.x, y: Rd.tab.y, rows: 4, cols: 2, hl: [k], highlight: true });
      var over = name(Rd.rec, 'One turn', 'file') + name(Rd.lens, 'Field by field') + name(Rd.tab, ['search', 'best_cos: 0.71', 'cited', 'note: ok'][k]);
      over += col(0, 'rewrite first: search', 'violet', inA(lt, f(0, .15)));
      over += col(1, 'topic kept, subject added', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(2, 'best_cos 0.71: MIN_SCORE ok?', 'plain', inA(lt, f(0, .8)));
      over += col(4, 'cited: cutoff-times.md#1', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(5, 'note: ok, both gates passed', 'mint', inA(lt, f(1, .55)), 'check');
      over += col(6, 'cites AutoPay? check retrieval', 'sand', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, keep = lt >= L[1];
      var a = D.Connect(Cs.app, Cs.m, {}), b = D.Connect(Cs.m, keep ? Cs.led : Cs.sw, {});
      var ents = D.App({ x: Cs.app.x, y: Cs.app.y }) + D.Model({ x: Cs.m.x, y: Cs.m.y, highlight: !keep && lt < f(0, .5) }) +
        (keep ? D.Ledger({ x: Cs.led.x, y: Cs.led.y, rows: 6, highlight: true }) : D.Stopwatch({ x: Cs.sw.x, y: Cs.sw.y, value: .6, highlight: lt >= f(0, .5) }));
      var over = name(Cs.app, 'Your bot', 'user') + name(Cs.m, 'Rewrite + answer', null, 'plain', -24) + name(keep ? Cs.led : Cs.sw, keep ? 'Keep log.jsonl' : 'seconds: 2.4', null, null, keep ? 30 : 0);
      over += col(0, 'last: the cost', 'plain', inA(lt, f(0, .15)));
      over += col(1, 'mostly 2 model calls', 'violet', inA(lt, f(0, .45)));
      over += col(2, 'RERANK=1: compare seconds', 'sand', inA(lt, f(0, .85)), 'file');
      over += col(4, 'evals: real questions as tests', 'plain', inA(lt, f(1, .4)));
      over += col(5, 'later: tracing', 'plain', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = line(lt, { hi: 3, n1: 'Six pieces', n2: 'One bot, in order', val: .7 });
      r.over += col(0, 'a number: did it help?', 'violet', inA(lt, f(0, .55)));
      r.over += col(1, 'a log line: why?', 'violet', inA(lt, f(0, .85)));
      r.over += col(3, 'hit rate and MRR', 'mint', inA(lt, f(1, .2)), 'check');
      r.over += col(4, 'one feature at a time', 'mint', inA(lt, f(1, .45)), 'check');
      r.over += col(5, 'then read the log', 'mint', inA(lt, f(1, .8)), 'check');
      r.over += col(7, 'next: LangChain and LlamaIndex', 'plain', inA(lt, f(2, .4)));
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

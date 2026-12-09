/* House 3D frames for "HNSW, IVFFlat, and proof the index is used" (w05d4-index).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a postal sorting office: city bins for IVF, and a road map for HNSW. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'An index, and no error', exact: 'Without an index', post: 'A sorting office', ivf: 'IVFFlat: city bins', hnsw: 'HNSW: a road map', rule: 'When the planner skips it', explain: 'Read the plan', moral: 'The moral' };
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


  var BINS = function (hit) { return [{ n: 2 }, { n: 1, hit: hit === 1 }, { n: 3 }, { n: 1 }, { n: 2, hit: hit === 4 }, { n: 1 }]; };
  // your query -(U)-> the chunks table -(V)-> the result; the index -(V)-> the table
  var Ak = { app: G.app(-252, -14), tab: G.table(-112, 56, 5, 3), out: G.form(28, -14), idx: G.funnel(-252, 126) };
  // a question -(U)-> the table -(V)-> a stopwatch; the index -(V)-> the table
  var Ex = { app: G.app(-252, -14), tab: G.table(-112, 56, 5, 3), sw: G.stopwatch(28, -14), idx: G.funnel(-252, 126) };
  // letters -(U)-> city bins -(V)-> the address; letters -(V)-> a road map -(U)-> the address
  var Po = { mail: G.docs(-252, -14), bins: G.trays(-112, 56), road: G.signpost(-112, -84), dest: G.person(28, -14) };
  // a query -(U)-> the lists -(V)-> the result; the loaded rows -(V)-> the lists
  var Iv = { app: G.app(-252, -14), bins: G.trays(-112, 56), out: G.table(28, -14, 4, 2), rows: G.docs(-252, 126) };
  // a query -(U)-> the planner -(V)-> the index; the planner -(U)-> a scan and a sort
  var Ru = { app: G.app(-252, -14), plan: G.gate(-112, 56), idx: G.funnel(28, -14), scan: G.table(28, 126, 4, 3) };
  // the plan; the index top five -(V)-> the scales; the exact top five -(-U)-> the scales
  var Xp = { plan: G.form(-252, -14), a: G.table(-252, 126, 5, 2), sc: G.scales(-112, 56), b: G.table(28, 126, 5, 2) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, q = lt >= L[1];
      var a = D.Connect(Ak.app, Ak.tab, {}), b = D.Connect(Ak.tab, Ak.out, {}), c = D.Connect(Ak.idx, Ak.tab, { variant: 'dashed' });
      var ents = D.App({ x: Ak.app.x, y: Ak.app.y, highlight: lt < f(0, .5) }) + D.Table({ x: Ak.tab.x, y: Ak.tab.y, rows: 5, cols: 3 }) + D.Funnel({ x: Ak.idx.x, y: Ak.idx.y, in: 7, out: 2, highlight: q }) +
        D.Form({ x: Ak.out.x, y: Ak.out.y, title: 'Result', rows: [{ label: 'right rows', mark: 'ok' }, { label: 'no error', mark: 'ok' }], mat: 'green' });
      var over = name(Ak.app, 'A search query') + name(Ak.tab, 'The chunks table') + name(Ak.idx, 'An index') + name(Ak.out, 'Looks fine', 'file', 'mint');
      over += col(0, 'an index on the vector column', 'plain', inA(lt, f(0, .6)));
      over += col(1, 'the right rows, no error', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(3, 'is the index used?', 'sand', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    exact: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ix = inA(lt, L[2]), fast = lt >= L[2];
      var a = D.Connect(Ex.app, Ex.tab, { busy: !fast }), b = D.Connect(Ex.tab, Ex.sw, {}), c = D.Connect(Ex.idx, Ex.tab, {});
      var ents = D.App({ x: Ex.app.x, y: Ex.app.y }) + D.Table({ x: Ex.tab.x, y: Ex.tab.y, rows: 5, cols: 3, hl: fast ? [1] : [0, 1, 2, 3, 4], highlight: lt < L[2] }) +
        D.Stopwatch({ x: Ex.sw.x, y: Ex.sw.y, value: fast ? .12 : .85, highlight: lt >= f(1, .5) }) + fade(D.Funnel({ x: Ex.idx.x, y: Ex.idx.y, in: 7, out: 2, highlight: lt >= L[2] && lt < L[3] }), ix);
      var over = name(Ex.app, 'A question') + name(Ex.tab, fast ? 'Likely rows only' : 'Every row') + name(Ex.sw, fast ? 'Fast' : 'Slow', null, fast ? 'mint' : 'danger') + fade(name(Ex.idx, 'An ANN index'), ix);
      over += col(0, 'no index: an exact search', 'plain', inA(lt, f(0, .4)));
      over += col(2, '1M rows × 768 numbers', 'sand', inA(lt, f(1, .3)));
      over += col(3, '768 million multiplications', 'danger', inA(lt, f(1, .75)));
      over += col(5, 'visit only likely rows', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(6, 'approximate nearest neighbor', 'violet', inA(lt, f(2, .75)));
      over += col(8, 'it can skip a true match', 'danger', inA(lt, f(3, .5)));
      var pk = loop(a.pts, lt, .3, 99, fast ? .9 : 2.2, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + (ix >= 1 ? loop(c.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + fade(c.svg, ix), ents: ents, packets: pk, over: over };
    },

    post: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bn = inA(lt, L[1]), rd = inA(lt, L[2]), miss = lt >= f(1, .6) && lt < L[2];
      var a = D.Connect(Po.mail, Po.bins, {}), b = D.Connect(Po.bins, Po.dest, {}), c = D.Connect(Po.mail, Po.road, {}), d = D.Connect(Po.road, Po.dest, {});
      var ents = D.Docs({ x: Po.mail.x, y: Po.mail.y, count: '1M', highlight: lt < L[1] }) + fade(D.Trays({ x: Po.bins.x, y: Po.bins.y, bins: BINS(1), highlight: lt >= L[1] && lt < L[2] }), .35 + .65 * bn) +
        fade(D.Signpost({ x: Po.road.x, y: Po.road.y, arms: [{ dir: 'U', label: 'highway', on: lt >= f(2, .2) }, { dir: '-U', label: 'side' }], highlight: lt >= L[2] && lt < L[3] }), .35 + .65 * rd) +
        D.Person({ x: Po.dest.x, y: Po.dest.y, role: 'customer', face: 'left', highlight: lt >= L[4] });
      var over = name(Po.mail, 'Letters', 'file') + fade(name(Po.bins, 'City bins'), .35 + .65 * bn) + fade(name(Po.road, 'A road map'), .35 + .65 * rd) + name(Po.dest, 'The address', 'user');
      over += col(0, 'exact: read every address', 'plain', win(lt, f(0, .4), L[3]));
      over += col(1, 'one probe: check one bin', 'sand', win(lt, f(1, .45), L[3]));
      over += col(2, 'and miss the letter', 'danger', win(lt, f(1, .75), L[3]));
      over += col(3, 'highway, then side streets', 'plain', win(lt, f(2, .4), L[3]));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3]));
      over += col(0, 'the letters = vectors', 'violet', inA(lt, f(3, .25)));
      over += col(1, 'the city bins = IVF lists', 'violet', inA(lt, f(3, .55)));
      over += col(2, 'the road map = HNSW', 'violet', inA(lt, f(3, .85)));
      over += col(4, 'can stop on the wrong street', 'danger', inA(lt, f(4, .6)));
      var pk = (bn >= 1 && lt < L[2] ? loop(a.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + 1, 99, 1.3, miss ? 'poison' : 'mine') : '') +
        (rd >= 1 ? loop(c.pts, lt, L[2] + .3, 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, L[2] + 1, 99, 1.3, 'mine') : '');
      return { links: fade(a.svg + b.svg, .35 + .65 * bn) + fade(c.svg + d.svg, .35 + .65 * rd), ents: ents, packets: pk, over: over };
    },

    ivf: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ld = inA(lt, L[3]);
      var a = D.Connect(Iv.app, Iv.bins, {}), b = D.Connect(Iv.bins, Iv.out, {}), c = D.Connect(Iv.rows, Iv.bins, {});
      var ents = D.App({ x: Iv.app.x, y: Iv.app.y }) + D.Trays({ x: Iv.bins.x, y: Iv.bins.y, bins: BINS(lt >= f(0, .5) ? 4 : -1), highlight: lt < L[3] }) +
        D.Table({ x: Iv.out.x, y: Iv.out.y, rows: 4, cols: 2 }) + fade(D.Docs({ x: Iv.rows.x, y: Iv.rows.y, count: '1M', highlight: lt >= L[3] }), .35 + .65 * ld);
      var over = name(Iv.app, 'A query') + name(Iv.bins, 'Lists, around centers') + name(Iv.out, 'Nearby rows') + fade(name(Iv.rows, 'The loaded rows', 'file'), .35 + .65 * ld);
      over += col(0, 'IVFFlat: groups, called lists', 'plain', inA(lt, f(0, .25)));
      over += col(1, 'nearest centers, those lists', 'plain', inA(lt, f(0, .7)));
      over += col(3, 'lists = rows ÷ 1,000', 'violet', inA(lt, f(1, .45)));
      over += col(4, 'up to a million rows', 'violet', inA(lt, f(1, .8)));
      over += col(6, 'probes: 1 by default', 'sand', inA(lt, f(2, .3)));
      over += col(7, 'start at √lists', 'mint', inA(lt, f(2, .7)), 'check');
      over += col(9, 'build it after you load data', 'mint', inA(lt, f(3, .4)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'mine') + (ld >= 1 ? loop(c.pts, lt, L[3] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + fade(c.svg, .35 + .65 * ld), ents: ents, packets: pk, over: over };
    },

    hnsw: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hot = lt < L[1] ? -1 : (lt < L[2] ? Math.min(2, Math.floor(cl((lt - L[1]) / (E[1] - L[1])) * 3)) : 2);
      var st = { x: -168, y: -84, hu: 42, hv: 42, t: 10, gap: 32, hot: hot, layers: [{ name: 'Top: few, long links', mat: 'blue' }, { name: 'Middle layer', mat: 'green' }, { name: 'Bottom: every vector', mat: 'purple' }] };
      var ents = D.Stack(st), pk = '';
      if (lt >= L[1] && lt < L[2]) { var k = cl((lt - L[1]) / (E[1] - L[1])); pk = K({ x: st.x, y: G.stackY(st, 0) - 8 + k * (G.stackY(st, 2) - G.stackY(st, 0)), kind: 'req' }); }
      var over = col(0, 'links to near neighbors', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'in layers', 'plain', inA(lt, f(0, .6)));
      over += col(3, 'start at the top', 'violet', inA(lt, f(1, .15)));
      over += col(4, 'step to a closer neighbor', 'violet', inA(lt, f(1, .45)));
      over += col(5, 'no step helps: drop a layer', 'violet', inA(lt, f(1, .8)));
      over += col(7, 'ef_search: 40 candidates', 'plain', inA(lt, f(2, .35)));
      over += col(8, 'higher: more matches, slower', 'sand', inA(lt, f(2, .8)));
      over += col(9, 'builds on an empty table', 'mint', inA(lt, f(3, .3)), 'check');
      return { links: '', ents: ents, packets: pk, over: over };
    },

    rule: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bad = lt >= L[2];
      var a = D.Connect(Ru.app, Ru.plan, {}), b = D.Connect(Ru.plan, Ru.idx, { variant: bad ? 'off' : 'solid' }), c = D.Connect(Ru.plan, Ru.scan, { variant: bad ? 'solid' : 'off', busy: lt >= L[4] });
      var ents = D.App({ x: Ru.app.x, y: Ru.app.y }) + D.Gate({ x: Ru.plan.x, y: Ru.plan.y, state: 'open', highlight: lt < L[2] }) + D.Funnel({ x: Ru.idx.x, y: Ru.idx.y, in: 7, out: 2, dim: bad }) +
        D.Table({ x: Ru.scan.x, y: Ru.scan.y, rows: 4, cols: 3, hl: bad ? [0, 1, 2, 3] : [], dim: !bad, highlight: lt >= L[4] });
      var over = name(Ru.app, bad ? 'A wrong query' : 'A good query', null, bad ? 'danger' : 'plain') + name(Ru.plan, 'The planner') + name(Ru.idx, 'The index') + name(Ru.scan, 'A scan and a sort');
      over += col(0, 'it picks how a query runs', 'plain', win(lt, f(0, .6), L[2]));
      over += col(1, 'order by distance, ascending', 'mint', win(lt, f(1, .2), L[4]), 'check');
      over += col(2, 'a limit', 'mint', win(lt, f(1, .45), L[4]), 'check');
      over += col(3, 'the matching operator', 'mint', win(lt, f(1, .75), L[4]), 'check');
      over += col(5, 'Euclidean on a cosine index', 'danger', inA(lt, f(2, .45)));
      over += col(6, '1 − cosine distance, DESC', 'danger', inA(lt, f(3, .4)));
      over += col(8, 'no error, only slower', 'danger', inA(lt, f(4, .3)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, bad ? 'poison' : 'req') + (bad ? loop(c.pts, lt, L[2] + .5, 99, 2.2, 'poison') : loop(b.pts, lt, 1, 99, 1.1, 'mine'));
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    explain: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, cmp = inA(lt, L[1]), badPlan = lt >= f(0, .55) && lt < L[1];
      var a = D.Connect(Xp.a, Xp.sc, {}), b = D.Connect(Xp.b, Xp.sc, {});
      var ents = D.Form({ x: Xp.plan.x, y: Xp.plan.y, title: 'EXPLAIN', rows: badPlan ? [{ label: 'Sort', mark: 'bad' }, { label: 'Seq Scan', mark: 'bad' }] : [{ label: 'Index Scan', mark: 'ok' }, { label: 'Limit', mark: 'ok' }], mat: badPlan ? 'orange' : 'green', highlight: lt < L[1] }) +
        fade(D.Table({ x: Xp.a.x, y: Xp.a.y, rows: 5, cols: 2, status: lt >= L[3] ? ['ok', 'ok', 'ok', 'bad', 'ok'] : [], highlight: lt >= L[3] }) + D.Scales({ x: Xp.sc.x, y: Xp.sc.y, tilt: lt >= L[3] ? -1 : 0, left: 'blue', right: 'green' }) +
          D.Table({ x: Xp.b.x, y: Xp.b.y, rows: 5, cols: 2, status: lt >= L[3] ? ['ok', 'ok', 'ok', 'ok', 'ok'] : [], highlight: lt >= L[2] && lt < L[3] }), .3 + .7 * cmp);
      var over = name(Xp.plan, 'The plan', 'file', badPlan ? 'danger' : 'mint') + fade(name(Xp.a, 'Index: top 5', 'file') + name(Xp.sc, 'Compare') + name(Xp.b, 'Exact: top 5', 'file'), .3 + .7 * cmp);
      over += col(0, 'good: an index scan', 'mint', inA(lt, f(0, .3)), 'check');
      over += col(1, 'bad: a sort over a seq scan', 'danger', inA(lt, f(0, .6)));
      over += col(3, 'recall: true top results found', 'violet', inA(lt, f(1, .5)));
      over += col(5, 'index scans off: run it exact', 'plain', inA(lt, f(2, .4)));
      over += col(7, 'four of the exact top five', 'sand', inA(lt, f(3, .3)));
      over += col(8, 'good enough? measure it', 'violet', inA(lt, f(3, .75)));
      var pk = cmp >= 1 ? loop(a.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, L[1] + .8, 99, 1.3, 'msg', false, 'rect') : '';
      return { links: fade(a.svg + b.svg, .3 + .7 * cmp), ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ru.app, Ru.plan, {}), b = D.Connect(Ru.plan, Ru.idx, {}), c = D.Connect(Ru.plan, Ru.scan, { variant: 'off' });
      var ents = D.App({ x: Ru.app.x, y: Ru.app.y }) + D.Gate({ x: Ru.plan.x, y: Ru.plan.y, state: 'open', highlight: lt < L[1] }) + D.Funnel({ x: Ru.idx.x, y: Ru.idx.y, in: 7, out: 2, highlight: lt >= L[1] && lt < L[2] }) +
        D.Table({ x: Ru.scan.x, y: Ru.scan.y, rows: 4, cols: 3, dim: true });
      var over = name(Ru.app, 'Your query') + name(Ru.plan, 'The plan tells you', null, 'mint') + name(Ru.idx, 'The index') + name(Ru.scan, 'No scan, no sort');
      over += col(0, 'no error proves nothing', 'sand', inA(lt, f(0, .4)));
      over += col(2, 'the matching operator, ASC', 'violet', inA(lt, f(1, .15)));
      over += col(3, 'with a limit', 'violet', inA(lt, f(1, .35)));
      over += col(4, 'read the plan', 'violet', inA(lt, f(1, .6)));
      over += col(5, 'compare with exact search', 'violet', inA(lt, f(1, .85)));
      over += rail('Next: a filter that quietly loses rows', 'violet', inA(lt, L[2] + .2), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.1, 'mine');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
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

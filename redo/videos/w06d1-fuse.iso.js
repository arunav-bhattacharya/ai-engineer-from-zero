/* House 3D frames for "Fusing two ranked lists by hand" (w06d1-fuse).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The question fans out to keyword search (the lens) and vector search (the vector store), and both lists meet at a podium, the fused ranking. The analogy is a talent show with two judges on different scales: the show compares places, not points. The flat curve of 1/(60 + rank) is a bar chart (Odds) on the same grid. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { lists: 'Two ranked lists', add: 'Add the scores?', judges: 'Two judges, two scales', rrf: 'Places, not points', sixty: 'Why sixty', score: 'Score each chunk', agree: 'Agreement wins', more: 'Any number of lists', moral: 'The moral' };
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


  // the question -(V)-> keyword list, -(U)-> vector list; both -> the fused list
  var Dm = { q: G.person(-252, 56), kw: G.lens(-112, -14), vec: G.vdb(-112, 126), out: G.podium(28, 56) };
  // two judges -> the scoreboard
  var Jd = { act: G.person(-252, 56), j1: G.person(-112, -14), j2: G.person(-112, 126), board: G.podium(28, 56) };
  // the ranks -(U)-> the shares
  var Cv = { tab: G.table(-280, -28, 4, 1), odds: G.odds(-84, 70, 4, 3, 'U') };

  function diamond(lt, o) {
    var a = D.Connect(Dm.q, Dm.kw, {}), b = D.Connect(Dm.q, Dm.vec, {}), c = D.Connect(Dm.kw, Dm.out, {}), d = D.Connect(Dm.vec, Dm.out, {});
    var ents = D.Person({ x: Dm.q.x, y: Dm.q.y, role: 'customer', face: 'right' }) + D.Lens({ x: Dm.kw.x, y: Dm.kw.y, highlight: o.hi === 'kw' }) +
      D.VectorDB({ x: Dm.vec.x, y: Dm.vec.y, highlight: o.hi === 'vec' }) + D.Podium({ x: Dm.out.x, y: Dm.out.y, highlight: o.hi === 'out', dim: o.dimOut });
    var over = name(Dm.q, 'What does R03 mean?', 'user') + P({ x: Dm.kw.x, y: Dm.kw.y - 44, text: o.kwText || 'Keyword list', tone: 'plain' }) +
      name(Dm.vec, o.vecText || 'Vector list', 'database') + name(Dm.out, o.out || 'One fused list');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    lists: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: lt < L[1] ? 'kw' : 'vec', dimOut: true, out: 'Not merged yet' });
      r.over += col(0, 'keyword list: one entry', 'violet', inA(lt, f(0, .45)));
      r.over += col(1, 'R03, BM25 score 3.01', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'vector list, in order:', 'plain', inA(lt, f(1, .1)));
      r.over += col(4, 'R01, R02, R03, late fee', 'sand', inA(lt, f(1, .45)));
      r.over += col(5, 'vector ranks: made up', 'plain', inA(lt, f(1, .8)));
      return r;
    },

    add: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sum = lt >= L[2];
      var r = diamond(lt, { hi: sum ? 'kw' : null, out: sum ? 'BM25 decides' : 'Add the scores?' });
      r.over += col(0, 'one list: add the scores?', 'plain', inA(lt, f(0, .4)));
      r.over += col(2, 'cosine: -1 to 1', 'plain', inA(lt, f(1, .2)));
      r.over += col(3, 'BM25: no fixed range', 'sand', inA(lt, f(1, .5)));
      r.over += col(4, 'R03 got 3.01', 'sand', inA(lt, f(1, .85)));
      r.over += col(6, 'add: BM25 decides it all', 'danger', inA(lt, f(2, .3)));
      r.over += col(7, 'vectors barely count', 'danger', inA(lt, f(2, .7)));
      return r;
    },

    judges: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .3), places = lt >= L[1];
      var a = D.Connect(Jd.act, Jd.j1, {}), b = D.Connect(Jd.act, Jd.j2, {}), c = D.Connect(Jd.j1, Jd.board, {}), d = D.Connect(Jd.j2, Jd.board, {});
      var ents = D.Person({ x: Jd.act.x, y: Jd.act.y, role: 'student', face: 'right' }) + D.Person({ x: Jd.j1.x, y: Jd.j1.y, role: 'teacher', face: 'right', highlight: lt < f(0, .5) }) +
        D.Person({ x: Jd.j2.x, y: Jd.j2.y, role: 'teacher', face: 'right', highlight: lt >= f(0, .5) && !places }) + D.Podium({ x: Jd.board.x, y: Jd.board.y, highlight: places });
      var over = name(Jd.act, map ? 'A chunk' : 'An act', 'user') + P({ x: Jd.j1.x, y: Jd.j1.y - 52, text: map ? 'Judge 1: keyword search' : 'Judge 1: out of 10', tone: 'plain' }) +
        name(Jd.j2, map ? 'Judge 2: vector search' : 'Judge 2: out of 100', 'user') + name(Jd.board, places ? 'Places, not points' : 'Add the points?');
      over += col(0, 'two judges, two scales', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'add points: judge 2 decides', 'danger', inA(lt, f(0, .8)));
      over += col(3, 'compare places, not points', 'mint', inA(lt, f(1, .15)), 'check');
      over += col(5, 'a judge: one search', 'violet', inA(lt, f(1, .45)));
      over += col(6, 'the points: raw scores', 'violet', inA(lt, f(1, .65)));
      over += col(7, 'the places: the ranks', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    rrf: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: 'out', out: 'Sum of shares' });
      r.over += col(0, 'RRF: places only', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'rank r: 1 / (60 + r)', 'mint', inA(lt, f(0, .6)), 'check');
      r.over += col(2, 'rank starts at 1', 'plain', inA(lt, f(0, .9)));
      r.over += col(4, 'sum over every list', 'sand', inA(lt, f(1, .3)));
      r.over += col(5, 'sort: highest first', 'plain', inA(lt, f(1, .75)));
      return r;
    },

    sixty: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < L[1] ? 0 : Math.min(4, 1 + Math.floor((lt - L[1]) / 1.2));
      var BARS = [{ label: 'rank 1', p: .97 }, { label: 'rank 2', p: .95 }, { label: 'rank 3', p: .94 }, { label: 'rank 4', p: .92 }];
      var a = D.Connect(Cv.tab, Cv.odds, {});
      var ents = D.Table({ x: Cv.tab.x, y: Cv.tab.y, rows: 4, cols: 1, hl: n ? [n - 1] : [], highlight: lt < L[1] }) +
        D.Odds({ x: Cv.odds.x, y: Cv.odds.y, gap: 3, axis: 'U', max: 110, pct: false, bars: BARS.slice(0, n), highlight: lt >= L[1] });
      var over = name(Cv.tab, 'Ranks in one list', null, null, -50) + P({ x: Cv.odds.x - 10, y: Cv.odds.y + 84, text: 'Share: 1 / (60 + rank)', tone: 'plain' });
      over += col(0, '60: from the RRF paper', 'violet', inA(lt, f(0, .25)), 'file');
      over += col(1, 'set in a pilot study', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'near the best, not critical', 'sand', inA(lt, f(0, .85)));
      over += col(4, 'rank 1: 0.0164', 'mint', inA(lt, f(1, .25)));
      over += col(5, 'rank 2: 0.0161', 'mint', inA(lt, f(1, .45)));
      over += col(6, 'under 2% apart', 'violet', inA(lt, f(1, .7)));
      over += col(7, 'no list can dominate', 'mint', inA(lt, f(1, .9)), 'check');
      var pk = loop(a.pts, lt, .4, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    score: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: lt < L[2] ? null : 'out', out: lt >= L[2] ? 'R03 first' : 'One fused list' });
      r.over += col(0, 'R03: 1st and 3rd', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'R03: 1/61 + 1/63 = 0.0323', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'R01: 1/61 = 0.0164', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'R02: 1/62 = 0.0161', 'plain', inA(lt, f(1, .6)));
      r.over += col(5, 'late fee: 1/64 = 0.0156', 'plain', inA(lt, f(1, .85)));
      r.over += col(7, 'R03 wins, from 3rd', 'mint', inA(lt, f(2, .4)), 'check');
      return r;
    },

    agree: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: 'out', out: 'Agreement wins' });
      r.over += col(0, '3rd in both: 2/63 = 0.0317', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(1, '1st in one: 1/61 = 0.0164', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, 'good in both > great in one', 'violet', inA(lt, f(1, .25)));
      r.over += col(4, '3.01 no longer matters', 'plain', inA(lt, f(1, .6)));
      r.over += col(5, '1st anywhere: same share', 'plain', inA(lt, f(1, .85)));
      return r;
    },

    more: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: 'out', out: 'Any number of lists' });
      r.over += col(0, 'RRF: no tuning', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'merges any number of lists', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(2, 'again in Query rewriting', 'violet', inA(lt, f(0, .8)));
      r.over += col(4, 'same numbers in Postgres', 'plain', inA(lt, f(1, .5)), 'file');
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: 'out', out: 'R03 first' });
      r.over += col(0, 'never add raw scores', 'danger', inA(lt, f(0, .3)));
      r.over += col(1, 'sum 1 / (60 + rank)', 'mint', inA(lt, f(0, .65)), 'check');
      r.over += col(2, 'agreement wins', 'violet', inA(lt, f(0, .9)));
      r.over += col(4, 'next: inside Postgres', 'plain', inA(lt, f(1, .4)));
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

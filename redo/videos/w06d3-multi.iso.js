/* House 3D frames for "Multi-query, step by step" (w06d3-multi).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Query rewriting: the customer in the help chat, the model that rewrites, and the reference librarian. The rewrite chain is a zigzag: the question goes to the model, and the queries come back as a table. The two searches and the fusion reuse the diamond from the fusion video: the queries fan out to keyword search (the lens) and vector search (the vector store), and the fused list is the podium. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The wrong words', tokens: 'A word with no weight', idea: 'Several phrasings', ask: 'Ask for three', clean: 'Clean the reply', search: 'Eight ranked lists', fuse: 'Fuse them all', librarian: 'Three headings', cost: 'The price of one call', moral: 'The moral' };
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


  // the question -(U)-> the model -(V)-> the queries
  var Rw = { q: G.person(-252, -14), m: G.model(-112, 56), out: G.table(28, -14, 4, 1), rec: G.receipt(28, -14), sw: G.stopwatch(28, -14) };
  // the question -(U)-> the tokenizer -(V)-> the IDF weights
  var Tk = { q: G.person(-252, -14), ck: G.chunker(-112, 56), odds: G.odds(28, -14, 3, 3) };
  // the reply -(U)-> the cleaner -(V)-> the clean list
  var Cl = { rec: G.receipt(-252, -14), tool: G.tool(-112, 56), tab: G.table(28, -14, 4, 1) };
  // the queries -(V)-> keyword search, -(U)-> vector search; both -> one fused list
  var Dm = { q: G.table(-252, 56, 4, 1), kw: G.lens(-112, -14), vec: G.vdb(-112, 126), out: G.podium(28, 56) };
  // the customer -(U)-> the librarian -(V)-> the catalog
  var Lb = { c: G.person(-252, -14), lib: G.person(-112, 56), cat: G.shelf(28, -14) };

  function rewrite(lt, o) {
    var right = o.right || 'out';
    var a = D.Connect(Rw.q, Rw.m, {}), b = D.Connect(Rw.m, Rw[right], {});
    var ents = D.Person({ x: Rw.q.x, y: Rw.q.y, role: 'customer', face: 'right' }) + D.Model({ x: Rw.m.x, y: Rw.m.y, highlight: o.hiM }) +
      (right === 'rec' ? D.Receipt({ x: Rw.rec.x, y: Rw.rec.y, lines: 4, total: o.total, highlight: o.hiOut }) :
       right === 'sw' ? D.Stopwatch({ x: Rw.sw.x, y: Rw.sw.y, value: o.val || .6, highlight: o.hiOut }) :
       D.Table({ x: Rw.out.x, y: Rw.out.y, rows: o.rows == null ? 4 : o.rows, cols: 1, hl: o.hl || [], highlight: o.hiOut }));
    var over = name(Rw.q, 'My payment bounced', 'user') + name(Rw.m, 'The model', null, 'plain', -24) + name(Rw[right], o.out || 'Four queries');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }
  function diamond(lt, o) {
    var a = D.Connect(Dm.q, Dm.kw, {}), b = D.Connect(Dm.q, Dm.vec, {}), c = D.Connect(Dm.kw, Dm.out, {}), d = D.Connect(Dm.vec, Dm.out, {});
    var ents = D.Table({ x: Dm.q.x, y: Dm.q.y, rows: 4, cols: 1, hl: o.hlQ || [], highlight: o.hi === 'q' }) + D.Lens({ x: Dm.kw.x, y: Dm.kw.y, highlight: o.hi === 'kw' }) +
      D.VectorDB({ x: Dm.vec.x, y: Dm.vec.y, highlight: o.hi === 'vec' }) + D.Podium({ x: Dm.out.x, y: Dm.out.y, highlight: o.hi === 'out', dim: o.dimOut });
    var over = name(Dm.q, 'Four queries') + P({ x: Dm.kw.x, y: Dm.kw.y - 44, text: 'BM25, four times', tone: 'plain' }) +
      name(Dm.vec, 'Vectors, four times', 'database') + name(Dm.out, o.out || 'One fused list');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rewrite(lt, { rows: 0, out: 'Search', hiM: false });
      r.over += col(0, 'standalone: adds the subject', 'mint', inA(lt, f(0, .25)), 'check');
      r.over += col(1, 'the words can still miss', 'danger', inA(lt, f(0, .7)));
      r.over += col(3, '"My payment bounced."', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, '"Will you try it again?"', 'violet', inA(lt, f(1, .6)));
      return r;
    },

    tokens: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < L[1] ? 0 : lt < f(1, .55) ? 1 : lt < L[2] ? 2 : 3;
      var BARS = [{ label: 'payment', p: .3, t: '0.69' }, { label: 'bounced', p: .02, t: 'none' }, { label: 'returned', p: 1, t: '2.30' }];
      var a = D.Connect(Tk.q, Tk.ck, {}), b = D.Connect(Tk.ck, Tk.odds, {});
      var ents = D.Person({ x: Tk.q.x, y: Tk.q.y, role: 'customer', face: 'right' }) + D.Chunker({ x: Tk.ck.x, y: Tk.ck.y, highlight: lt < L[1] }) +
        D.Odds({ x: Tk.odds.x, y: Tk.odds.y, gap: 3, max: 100, pct: false, bars: BARS.slice(0, n), pick: n === 3 ? 2 : -1, highlight: lt >= L[1] });
      var over = name(Tk.q, 'My payment bounced', 'user') + name(Tk.ck, 'BM25 tokens', null, 'plain', -24) + P({ x: Tk.odds.x + 24, y: Tk.odds.y + 68, text: 'IDF from the course docs', tone: 'plain' });
      over += col(0, 'payment, bounced, try, again', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'payment: half the chunks, 0.69', 'sand', inA(lt, f(1, .3)));
      over += col(3, 'bounced: in no doc', 'danger', inA(lt, f(1, .75)));
      over += col(5, 'the docs say: returned, 2.30', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(6, 'the question never says it', 'danger', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    idea: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rewrite(lt, { hiM: lt < f(0, .4), hiOut: lt >= f(0, .4), out: 'A few rephrasings' });
      r.over += col(0, '1. ask for rephrasings', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, '2. search each one', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, '3. fuse the lists with RRF', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, 'the name: query expansion', 'mint', inA(lt, f(1, .3)), 'check');
      return r;
    },

    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rewrite(lt, { right: 'rec', hiM: lt < f(0, .45), hiOut: lt >= f(0, .45), total: '1. 2. 3.', out: 'An example reply' });
      r.over += col(0, '3 queries, in help-doc words', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'example reply: yours differs', 'sand', inA(lt, f(0, .5)));
      r.over += col(2, '"1. returned payment retry"', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, '"- failed payment"', 'plain', inA(lt, f(0, .9)));
      r.over += col(5, 'small models add numbers', 'danger', inA(lt, f(1, .4)));
      return r;
    },

    clean: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, done = lt >= L[1];
      var a = D.Connect(Cl.rec, Cl.tool, {}), b = D.Connect(Cl.tool, Cl.tab, {});
      var ents = D.Receipt({ x: Cl.rec.x, y: Cl.rec.y, lines: 4, total: '1. 2. 3.' }) + D.Tool({ x: Cl.tool.x, y: Cl.tool.y, highlight: !done }) +
        D.Table({ x: Cl.tab.x, y: Cl.tab.y, rows: done ? 4 : 3, cols: 1, hl: done && lt >= f(1, .2) ? [0] : [], highlight: done });
      var over = name(Cl.rec, 'The raw reply', 'file') + name(Cl.tool, 'A regex', null, 'plain', -24) + name(Cl.tab, done ? 'Original first' : 'Three clean queries');
      over += col(0, 'strip the numbers, dashes', 'violet', inA(lt, f(0, .35)));
      over += col(1, 'drop the empty lines', 'plain', inA(lt, f(0, .8)));
      over += col(3, 'original question first', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(4, 'a safety net for drift', 'mint', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    search: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: lt < f(0, .5) ? 'q' : lt < L[1] ? 'vec' : 'kw', hlQ: lt >= L[1] ? [1, 2, 3] : [], dimOut: true, out: 'Not fused yet' });
      r.over += col(0, 'four queries', 'plain', inA(lt, f(0, .2)));
      r.over += col(1, 'each one: BM25 and vectors', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, '8 ranked lists', 'violet', inA(lt, f(0, .85)));
      r.over += col(4, '"returned": in 3 of 4', 'mint', inA(lt, f(1, .3)), 'check');
      r.over += col(5, 'keyword lists: failed payments', 'mint', inA(lt, f(1, .75)), 'check');
      return r;
    },

    fuse: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: 'out', out: 'Failed payments first' });
      r.over += col(0, 'RRF over all 8 lists', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'good in many lists: wins', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'one odd phrasing: 2 of 8', 'sand', inA(lt, f(1, .35)));
      r.over += col(4, 'it cannot take over', 'mint', inA(lt, f(1, .8)), 'check');
      return r;
    },

    librarian: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .3);
      var a = D.Connect(Lb.c, Lb.lib, {}), b = D.Connect(Lb.lib, Lb.cat, {});
      var ents = D.Person({ x: Lb.c.x, y: Lb.c.y, role: 'customer', face: 'right' }) + D.Person({ x: Lb.lib.x, y: Lb.lib.y, role: 'librarian', face: 'right', highlight: lt < L[1] }) +
        D.Shelf({ x: Lb.cat.x, y: Lb.cat.y, highlight: lt >= f(0, .5) });
      var over = name(Lb.c, 'A mumble: bounced', 'user') + name(Lb.lib, 'The librarian', 'user') + name(Lb.cat, map ? 'Search, per query' : 'The catalog');
      over += col(0, 'heading 1: returned payments', 'plain', inA(lt, f(0, .45)));
      over += col(1, 'heading 2: failed payments', 'plain', inA(lt, f(0, .65)));
      over += col(2, 'heading 3: payment retries', 'plain', inA(lt, f(0, .85)));
      over += col(4, 'the headings: rephrasings', 'violet', inA(lt, f(1, .45)));
      over += col(5, 'each lookup: a search', 'violet', inA(lt, f(1, .65)));
      over += col(6, 'many headings: fused winner', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + ride(b.pts, lt % 1.8, 0, .9, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = rewrite(lt, { right: 'sw', hiM: true, hiOut: lt < L[2], val: .7, out: 'One extra call' });
      r.over += col(0, 'one extra model call', 'sand', inA(lt, f(0, .2)));
      r.over += col(1, 'the slow part', 'danger', inA(lt, f(0, .45)));
      r.over += col(2, 'LangChain4j: 3 variants', 'plain', inA(lt, f(0, .85)), 'file');
      r.over += col(3, 'Spring AI: keeps the original', 'plain', inA(lt, f(1, .5)), 'file');
      r.over += col(5, 'worth it: user words differ', 'mint', inA(lt, f(2, .35)), 'check');
      r.over += col(6, 'docs by lawyers, for customers', 'violet', inA(lt, f(2, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: 'out', hlQ: [0], out: 'Failed payments first' });
      r.over += col(0, 'several phrasings', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'both searches, then RRF', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, 'keep the original question', 'mint', inA(lt, f(0, .85)), 'check');
      r.over += col(4, 'next: a made-up answer', 'plain', inA(lt, f(1, .4)));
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

/* House 3D frames for "A graph that lives on disk" (w05d9-disk).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   RAM is a tray (a budget) and the SSD is a shelf, as in the videos of Shrinking vectors. The analogy is a treasure hunt: each clue (a page stack) sits in a different town, and each drive is a random disk read. A DiskANN node is one small table: one 4 KB sector with the neighbor list and the full vector. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The links still need RAM', hops: 'Random hops, slow reads', hunt: 'A treasure hunt across towns', diskann: 'One read, two answers', page: 'A good row layout', result: 'A billion on one workstation', budget: 'Size 100 million', mmap: 'A middle way', moral: 'The moral' };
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


  // the full vectors on SSD -(V)-> the RAM bill
  var Ak = { disk: G.shelf(-266, 119), ram: G.budget(-98, 35, 12) };
  // a question -(U)-> the graph -(V)-> the time
  var Hp = { q: G.person(-252, -14), vdb: G.vdb(-112, 56), clock: G.stopwatch(28, -14) };
  // you -(V)-> clue 1 -(U)-> clue 2 -(V)-> clue 3, nine cells a hop
  var Hn = { you: G.person(-280, 28), c1: G.docs(-154, -35), c2: G.docs(-28, 28), c3: G.docs(98, -35) };
  // RAM with PQ codes only -(V)-> one node sector on the SSD -(U)-> one read
  var Dk = { ram: G.budget(-224, 98, 8), node: G.table(-56, 14, 2, 4), clock: G.stopwatch(84, 84) };
  // the SSD -(U)-> one page
  var Pg = { disk: G.shelf(-252, -14), page: G.table(-112, 56, 4, 3) };
  // the SSD -(V)-> 64 GB of RAM -(V)-> the latency
  var Rs = { disk: G.shelf(-266, 119), ram: G.budget(-98, 35, 10), clock: G.stopwatch(70, -49) };
  // the index -(U)-> the RAM bill -(V)-> the latency to measure
  var Bd = { vdb: G.vdb(-252, -14), bill: G.receipt(-112, 56), clock: G.stopwatch(28, -14) };
  // the SSD -(V)-> the operating system -(V)-> the hot pages in RAM
  var Mm = { disk: G.shelf(-266, 119), os: G.model(-126, 49), ram: G.budget(14, -21, 8) };

  function disk(lt, hot) {
    var a = D.Connect(Dk.ram, Dk.node, {}), b = D.Connect(Dk.node, Dk.clock, {});
    var ents = D.Budget({ x: Dk.ram.x, y: Dk.ram.y, cap: 8, parts: [{ n: 2, label: 'PQ', mat: 'green' }], highlight: hot === 0 }) +
      D.Table({ x: Dk.node.x, y: Dk.node.y, rows: 2, cols: 4, hl: [0], highlight: hot === 1 }) + D.Stopwatch({ x: Dk.clock.x, y: Dk.clock.y, value: .2, highlight: hot === 2 });
    var over = P({ x: Dk.ram.x + 34, y: Dk.ram.y + 46, text: 'RAM: PQ codes only', tone: 'plain' }) + P({ x: Dk.node.x, y: Dk.node.y - 40, text: 'One node: one 4 KB sector', tone: 'plain' }) + name(Dk.clock, 'One read');
    var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.4, 'mine', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.disk, Ak.ram, {});
      var ents = D.Shelf({ x: Ak.disk.x, y: Ak.disk.y }) + D.Budget({ x: Ak.ram.x, y: Ak.ram.y, cap: 12, parts: [{ n: 3, label: 'codes', mat: 'green' }, { n: 8, label: 'links', mat: 'orange' }], highlight: lt >= f(0, .6) });
      var over = name(Ak.disk, 'Full vectors, SSD', 'file') + P({ x: Ak.ram.x + 34, y: Ak.ram.y + 46, text: 'RAM', tone: 'plain' });
      over += col(0, 'compaction: memory back', 'mint', inA(lt, f(0, .15)), 'check');
      over += col(1, 'codes in RAM', 'mint', inA(lt, f(0, .55)), 'check');
      over += col(2, 'full vectors on disk', 'mint', inA(lt, f(0, .8)), 'check');
      over += col(4, 'the links: still in RAM', 'danger', inA(lt, f(1, .15)));
      over += col(5, 'a billion: about 256 GB', 'danger', inA(lt, f(1, .4)));
      over += col(6, 'next: the graph on the SSD', 'violet', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .4, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    hops: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ssd = lt >= L[1];
      var a = D.Connect(Hp.q, Hp.vdb, {}), b = D.Connect(Hp.vdb, Hp.clock, {});
      var ents = D.Person({ x: Hp.q.x, y: Hp.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Hp.vdb.x, y: Hp.vdb.y, highlight: lt < L[1] }) +
        D.Stopwatch({ x: Hp.clock.x, y: Hp.clock.y, value: ssd ? .85 : .15, highlight: ssd });
      var over = name(Hp.q, 'A question', 'user') + name(Hp.vdb, ssd ? 'HNSW graph on an SSD' : 'HNSW graph in RAM', 'database') + name(Hp.clock, ssd ? 'Slow' : 'Fast');
      over += col(0, 'a hop: list and vector', 'plain', inA(lt, f(0, .25)));
      over += col(1, 'from RAM: fast', 'mint', inA(lt, f(0, .45)), 'check');
      over += col(2, 'many hops, random places', 'sand', inA(lt, f(0, .8)));
      over += col(4, 'SSD: random reads are slow', 'danger', inA(lt, f(1, .25)));
      over += col(5, 'plain HNSW on disk: slow', 'danger', inA(lt, f(1, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .8, 99, ssd ? 2.4 : 1, ssd ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    hunt: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .25), env = lt >= L[2];
      var a = D.Connect(Hn.you, Hn.c1, {}), b = D.Connect(Hn.c1, Hn.c2, {}), c = D.Connect(Hn.c2, Hn.c3, {});
      var ents = D.Person({ x: Hn.you.x, y: Hn.you.y, role: 'person', face: 'right', highlight: lt < L[1] }) + D.Docs({ x: Hn.c1.x, y: Hn.c1.y, highlight: env }) +
        D.Docs({ x: Hn.c2.x, y: Hn.c2.y, highlight: env }) + D.Docs({ x: Hn.c3.x, y: Hn.c3.y, highlight: env });
      var lab = function (k) { return map ? 'Clue ' + k + ': a node' : 'A clue, town ' + k; };
      var over = name(Hn.you, map ? 'You: the search' : 'You', 'user') + P({ x: Hn.c1.x, y: Hn.c1.y - 40, text: lab(1), tone: 'plain' }) + name(Hn.c2, lab(2)) + name(Hn.c3, lab(3));
      over += col(0, 'each clue: a new town', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'read, then drive on', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'a clue: a graph node', 'violet', inA(lt, f(1, .3)));
      over += col(4, 'a drive: a random disk read', 'violet', inA(lt, f(1, .7)));
      over += col(6, 'next towns and answer', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(7, 'in the same envelope', 'mint', inA(lt, f(2, .6)));
      var pk = loop(a.pts, lt, .3, 99, 1.5, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.5, 'msg', false, 'rect') + loop(c.pts, lt, 1.3, 99, 1.5, env ? 'mine' : 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    diskann: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = disk(lt, lt < L[1] ? 0 : lt < L[2] ? 1 : 2);
      r.over += col(0, 'DiskANN: graph on the SSD', 'violet', inA(lt, f(0, .15)), 'file');
      r.over += col(1, 'RAM: only PQ codes', 'sand', inA(lt, f(0, .4)));
      r.over += col(2, 'codes pick nodes to read', 'sand', inA(lt, f(0, .75)));
      r.over += col(4, 'one sector: list + vector', 'violet', inA(lt, f(1, .4)));
      r.over += col(6, 'next hops, exact distance', 'mint', inA(lt, f(2, .3)), 'check');
      r.over += col(7, 'rescore: no extra reads', 'mint', inA(lt, f(2, .7)), 'check');
      return r;
    },

    page: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pg.disk, Pg.page, {});
      var ents = D.Shelf({ x: Pg.disk.x, y: Pg.disk.y }) + D.Table({ x: Pg.page.x, y: Pg.page.y, rows: 4, cols: 3, hl: [1], highlight: true });
      var over = name(Pg.disk, 'The SSD', 'file') + name(Pg.page, 'One page');
      over += col(0, 'a good row layout', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'one step: one page', 'mint', inA(lt, f(0, .7)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    result: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Rs.disk, Rs.ram, {}), b = D.Connect(Rs.ram, Rs.clock, {});
      var ents = D.Shelf({ x: Rs.disk.x, y: Rs.disk.y, highlight: lt < L[1] }) + D.Budget({ x: Rs.ram.x, y: Rs.ram.y, cap: 10, parts: [{ n: 3, label: 'PQ', mat: 'green' }], highlight: lt < L[1] }) +
        D.Stopwatch({ x: Rs.clock.x, y: Rs.clock.y, value: .1, highlight: lt >= L[1] });
      var over = name(Rs.disk, 'One SSD', 'file') + P({ x: Rs.ram.x + 34, y: Rs.ram.y + 46, text: '64 GB of RAM', tone: 'plain' }) + name(Rs.clock, 'Under 3 ms');
      over += col(0, '1 billion vectors', 'sand', inA(lt, f(0, .25)));
      over += col(1, 'one workstation', 'sand', inA(lt, f(0, .55)));
      over += col(3, '16 cores: 5,000+ queries/s', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(4, 'mean latency under 3 ms', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(5, '95% recall, top match', 'plain', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.4, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    budget: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Bd.vdb, Bd.bill, {}), b = D.Connect(Bd.bill, Bd.clock, { variant: lt >= f(2, .5) ? undefined : 'dashed' });
      var ents = D.VectorDB({ x: Bd.vdb.x, y: Bd.vdb.y, highlight: lt < L[1] }) + D.Receipt({ x: Bd.bill.x, y: Bd.bill.y, lines: 4, total: 'RAM per format', highlight: lt >= L[1] && lt < L[2] }) +
        fade(D.Stopwatch({ x: Bd.clock.x, y: Bd.clock.y, value: .5, highlight: lt >= f(2, .5) }), .3 + .7 * inA(lt, f(2, .5)));
      var over = name(Bd.vdb, '100 million, 32 links', 'database') + name(Bd.bill, 'The RAM bill') + fade(name(Bd.clock, 'Measure p95'), .3 + .7 * inA(lt, f(2, .5)));
      over += col(0, 'float32: 332.8 GB', 'danger', inA(lt, f(1, .3)));
      over += col(1, 'int8: 102.4 GB', 'sand', inA(lt, f(1, .6)));
      over += col(2, 'binary: 35.2 GB', 'sand', inA(lt, f(1, .85)));
      over += col(3, 'on-disk graph: 9.6 GB', 'mint', inA(lt, f(2, .2)), 'check');
      over += col(5, 'each hop reads the SSD', 'danger', inA(lt, f(2, .5)));
      over += col(6, 'measure p95 first', 'violet', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + (lt >= f(2, .5) ? loop(b.pts, lt, f(2, .5), 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    mmap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Mm.disk, Mm.os, {}), b = D.Connect(Mm.os, Mm.ram, {});
      var ents = D.Shelf({ x: Mm.disk.x, y: Mm.disk.y }) + D.Model({ x: Mm.os.x, y: Mm.os.y, label: 'OS', highlight: lt >= L[1] }) +
        D.Budget({ x: Mm.ram.x, y: Mm.ram.y, cap: 8, parts: [{ n: 5, label: 'hot', mat: 'yellow' }], highlight: lt >= f(1, .3) });
      var over = name(Mm.disk, 'Vector files on disk', 'file') + name(Mm.os, 'The operating system', null, 'plain', 34) + P({ x: Mm.ram.x + 34, y: Mm.ram.y + 46, text: 'RAM: hot pages', tone: 'plain' });
      over += col(0, 'Qdrant: memory-mapped files', 'violet', inA(lt, f(0, .3)), 'file');
      over += col(2, 'hot pages stay in RAM', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(3, 'the rest: read on demand', 'sand', inA(lt, f(1, .55)));
      over += col(5, 'one node still has a limit', 'danger', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, r = disk(lt, lt < L[1] ? 1 : 0);
      r.over += col(0, '256 GB of links: to SSD', 'mint', inA(lt, f(0, .35)), 'check');
      r.over += col(1, 'RAM: small codes only', 'mint', inA(lt, f(0, .7)), 'check');
      r.over += col(3, 'a few disk reads a query', 'sand', inA(lt, f(1, .2)));
      r.over += col(5, 'next: shards, then a store', 'plain', inA(lt, f(1, .65)));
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

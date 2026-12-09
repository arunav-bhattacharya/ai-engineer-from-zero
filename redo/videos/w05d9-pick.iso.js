/* House 3D frames for "More nodes, harder filters, and how to pick a store" (w05d9-pick).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   A router at a hub fans a question out to three shards (vector stores) along the axes, and the results ride back. The five workload questions are the one flat scene (Tiles). The layouts sit on the same hub: one spoke per layout. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'More nodes', shards: 'Shards and replicas', merge: 'Every shard, every query', filters: 'Filters at scale', tenants: 'Tenants are a filter', five: 'Five questions first', layouts: 'Answers to layouts', sync: 'The sync cost', moral: 'The moral' };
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


  // the hub at (-112, 56); spokes: -U (-252, -14), V (28, -14), U (28, 126), -V (-252, 126)
  var H = { q: G.person(-252, -14), hub: G.app(-112, 56), s1: G.vdb(28, -14), s2: G.vdb(28, 126), s3: G.vdb(-252, 126) };
  // pgvector -(U)-> a filter after the scan -(V)-> the few rows left
  var Fl = { vdb: G.vdb(-252, -14), fun: G.funnel(-112, 56), rows: G.table(28, -14, 4, 3) };
  // one shared index -(U)-> recall that leaks -(V)-> one partition per tenant
  var Tn = { vdb: G.vdb(-252, -14), mix: G.trays(-112, 56), part: G.table(28, -14, 6, 3) };
  // the workload at the hub; one layout per spoke
  var Ly = { w: G.form(-112, 56), pg: G.vdb(-252, -14), sh: G.vdb(28, -14), disk: G.shelf(28, 126), ten: G.trays(-252, 126) };
  // your service writes to the main database (-U) and to the vector store (V)
  var Sy = { main: G.vdb(-252, -14), app: G.app(-112, 56), vec: G.vdb(28, -14) };

  function fan(lt, L, E, o) {
    var a = D.Connect(H.q, H.hub, {}), b1 = D.Connect(H.hub, H.s1, {}), b2 = D.Connect(H.hub, H.s2, {}), b3 = D.Connect(H.hub, H.s3, {});
    var on = o.shards;
    var ents = D.Person({ x: H.q.x, y: H.q.y, role: 'customer', face: 'right' }) + D.App({ x: H.hub.x, y: H.hub.y, highlight: o.hub }) +
      fade(D.VectorDB({ x: H.s1.x, y: H.s1.y, highlight: o.slow }) + D.VectorDB({ x: H.s2.x, y: H.s2.y }) + D.VectorDB({ x: H.s3.x, y: H.s3.y }), on);
    var over = name(H.q, 'A question', 'user') + P({ x: H.hub.x, y: 116, text: o.hubText || 'Router', tone: 'plain' }) +
      fade(name(H.s1, o.slow ? 'Shard 1: the slowest' : 'Shard 1', 'database') + name(H.s2, 'Shard 2', 'database') + name(H.s3, 'Shard 3', 'database'), on);
    var links = a.svg + (on > 0 ? fade(b1.svg + b2.svg + b3.svg, on) : '');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req');
    if (on >= 1) {
      var back = !!o.back;
      pk += loop(b1.pts, lt, .9, 99, o.slow ? 2.4 : 1.3, 'msg', back, 'rect') + loop(b2.pts, lt, .9, 99, 1.3, 'msg', back, 'rect') + loop(b3.pts, lt, .9, 99, 1.3, 'msg', back, 'rect');
    }
    return { links: links, ents: ents, packets: pk, over: over };
  }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = fan(lt, L, E, { shards: .3 + .7 * inA(lt, f(0, .45)), hub: false });
      r.over += col(0, 'one node is not enough', 'danger', inA(lt, f(0, .55)));
      r.over += col(1, 'so you add nodes', 'sand', inA(lt, f(0, .85)));
      r.over += col(2, 'each: part of the collection', 'plain', inA(lt, f(1, .3)));
      r.over += col(4, 'every query: a new cost', 'violet', inA(lt, f(1, .7)));
      return r;
    },

    shards: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = fan(lt, L, E, { shards: 1, hub: false });
      r.over += col(0, 'shard: part of the points', 'violet', inA(lt, f(0, .3)));
      r.over += col(1, 'replica: a copy, other node', 'violet', inA(lt, f(0, .75)));
      r.over += col(3, 'shards spread data, writes', 'sand', inA(lt, f(1, .3)));
      r.over += col(4, 'replicas: reads, failover', 'mint', inA(lt, f(1, .7)), 'check');
      return r;
    },

    merge: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = fan(lt, L, E, { shards: 1, hub: lt >= f(0, .5), back: lt >= f(0, .5), slow: lt >= f(1, .6), hubText: lt >= f(0, .5) ? 'Router: merge' : 'Router' });
      r.over += col(0, 'every query, every shard', 'sand', inA(lt, f(0, .25)));
      r.over += col(1, 'then merge all results', 'sand', inA(lt, f(0, .7)));
      r.over += col(3, 'segment merge, a level up', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'more shards: more work', 'danger', inA(lt, f(1, .5)));
      r.over += col(5, 'slowest shard sets latency', 'danger', inA(lt, f(1, .8)));
      return r;
    },

    filters: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, q = lt >= L[2];
      var a = D.Connect(Fl.vdb, Fl.fun, {}), b = D.Connect(Fl.fun, Fl.rows, {});
      var ents = D.VectorDB({ x: Fl.vdb.x, y: Fl.vdb.y, highlight: q }) + D.Funnel({ x: Fl.fun.x, y: Fl.fun.y, in: 9, out: 2, highlight: lt < L[2] }) +
        D.Table({ x: Fl.rows.x, y: Fl.rows.y, rows: 4, cols: 3, status: ['ok', 'ok', 'ok', 'ok'], highlight: lt >= L[1] && lt < L[2] });
      var over = name(Fl.vdb, q ? 'Qdrant: payload index' : 'pgvector', 'database') + name(Fl.fun, 'Filter after the scan') + name(Fl.rows, 'About 4 rows');
      over += col(0, 'filters: harder at scale', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'pgvector: filter after scan', 'sand', inA(lt, f(0, .7)));
      over += col(2, '10% match, ef_search 40', 'danger', inA(lt, f(1, .2)));
      over += col(3, 'about 4 rows come back', 'danger', inA(lt, f(1, .4)));
      over += col(4, '0.8: iterative index scans', 'mint', inA(lt, f(1, .75)), 'file');
      over += col(6, 'Qdrant: edges per value', 'violet', inA(lt, f(2, .5)), 'file');
      over += col(7, 'payload index, then load', 'violet', inA(lt, f(3, .3)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    tenants: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, split = lt >= L[1];
      var a = D.Connect(Tn.vdb, Tn.mix, {}), b = D.Connect(Tn.mix, Tn.part, { variant: split ? undefined : 'dashed' });
      var ents = D.VectorDB({ x: Tn.vdb.x, y: Tn.vdb.y, highlight: lt < L[1] }) + D.Trays({ x: Tn.mix.x, y: Tn.mix.y, bins: [{ n: 3 }, { n: 2 }, { n: 4 }, { n: 1 }, { n: 2, hit: split }, { n: 3 }], highlight: split }) +
        fade(D.Table({ x: Tn.part.x, y: Tn.part.y, rows: 6, cols: 3, hl: [2] }), .3 + .7 * inA(lt, L[1]));
      var over = name(Tn.vdb, 'One shared index', 'database') + name(Tn.mix, 'Tenants') + fade(name(Tn.part, 'A partition per tenant'), .3 + .7 * inA(lt, L[1]));
      over += col(0, 'tenants: a special filter', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'shared index: recall leaks', 'danger', inA(lt, f(0, .65)), 'file');
      over += col(3, 'pgvector: list partitions', 'mint', inA(lt, f(1, .2)));
      over += col(4, 'or separate tables', 'mint', inA(lt, f(1, .4)));
      over += col(5, 'Qdrant: a tenant index', 'plain', inA(lt, f(1, .75)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (split ? loop(b.pts, lt, L[1] + .2, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    five: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var act = lt < L[1] ? -1 : lt < f(1, .4) ? 0 : lt < f(1, .7) ? 1 : lt < L[2] ? 2 : lt < f(2, .55) ? 3 : 4;
      var steps = [{ title: 'How many vectors?', text: 'and bytes each: the RAM', mat: 'blue' }, { title: 'How often do rows change?', text: 'the compaction load', mat: 'orange' },
        { title: 'Which filters?', text: 'tenants, strict filters', mat: 'yellow' }, { title: 'Latency at p95?', text: 'what you need', mat: 'green' },
        { title: 'Which database today?', text: 'the one your team runs', mat: 'blue' }];
      var ents = D.Tiles({ x: 0, y: -132, w: 172, h: 88, gap: 46, cols: 3, steps: steps, active: act, fade: false });
      var over = rail('Size from the workload, never a product name', 'violet', inA(lt, f(0, .2)));
      over += pill(0, 160, 'five questions, then a product', 'sand', inA(lt, f(0, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    layouts: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var k = lt < L[1] ? 0 : lt < L[2] ? 1 : lt < f(2, .5) ? 2 : 3, all = !!this.all;
      var sp = [Ly.pg, Ly.sh, Ly.disk, Ly.ten], ls = sp.map(function (o) { return D.Connect(Ly.w, o, {}); });
      var lit = function (i) { return all || i === k; };
      var ents = D.Form({ x: Ly.w.x, y: Ly.w.y, title: 'Workload', rows: [{ label: 'rows, bytes' }, { label: 'filters, p95' }], mat: 'blue' }) +
        fade(D.VectorDB({ x: Ly.pg.x, y: Ly.pg.y, highlight: lit(0) }), lit(0) || k > 0 ? 1 : .3) + fade(D.VectorDB({ x: Ly.sh.x, y: Ly.sh.y, highlight: lit(1) }), k >= 1 || all ? 1 : .3) +
        fade(D.Shelf({ x: Ly.disk.x, y: Ly.disk.y, highlight: lit(2) }), k >= 2 || all ? 1 : .3) + fade(D.Trays({ x: Ly.ten.x, y: Ly.ten.y, highlight: lit(3) }), k >= 3 || all ? 1 : .3);
      var over = P({ x: Ly.w.x, y: 116, text: 'Your workload', tone: 'plain' }) + name(Ly.pg, 'Up to 10M: next to rows', 'database') +
        fade(name(Ly.sh, 'Shards, codes in RAM', 'database'), k >= 1 || all ? 1 : .3) + fade(name(Ly.disk, 'Huge, tight RAM: on disk', 'file'), k >= 2 || all ? 1 : .3) +
        fade(name(Ly.ten, 'Many tenants: isolate'), k >= 3 || all ? 1 : .3);
      var links = '', pk = '';
      ls.forEach(function (l, i) { links += fade(l.svg, i <= k || all ? 1 : .3); if (lit(i)) pk += loop(l.pts, lt, .3, 99, 1.3, 'msg', false, 'rect'); });
      if (!all) {
        over += col(0, 'Postgres or Oracle shop', 'sand', inA(lt, f(0, .5)));
        over += col(2, '10M to hundreds of millions', 'sand', inA(lt, f(1, .2)));
        over += col(3, 'rescore from disk', 'plain', inA(lt, f(1, .7)));
        over += col(5, 'tight RAM: on-disk graph', 'sand', inA(lt, f(2, .25)));
        over += col(6, 'tenants: watch dead share', 'danger', inA(lt, f(2, .75)));
      }
      return { links: links, ents: ents, packets: pk, over: over };
    },

    sync: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Sy.app, Sy.main, {}), b = D.Connect(Sy.app, Sy.vec, {});
      var ents = D.VectorDB({ x: Sy.main.x, y: Sy.main.y, highlight: lt >= f(0, .5) }) + D.App({ x: Sy.app.x, y: Sy.app.y, highlight: lt < f(0, .5) }) +
        D.VectorDB({ x: Sy.vec.x, y: Sy.vec.y, highlight: lt >= f(0, .5) });
      var over = name(Sy.main, 'Main database', 'database') + name(Sy.app, 'Your service') + name(Sy.vec, 'Vector store', 'database');
      over += col(0, 'every choice: a sync cost', 'violet', inA(lt, f(0, .15)));
      over += col(1, 'vectors outside the main DB?', 'plain', inA(lt, f(0, .4)));
      over += col(3, 'insert, update, delete', 'sand', inA(lt, f(0, .65)));
      over += col(4, 'must reach both stores', 'danger', inA(lt, f(0, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = S.layouts.call({ all: true }, lt, L, E);
      r.over += col(0, 'rows and bytes: the RAM', 'sand', inA(lt, f(0, .3)));
      r.over += col(1, 'change rate: compaction', 'sand', inA(lt, f(0, .55)));
      r.over += col(2, 'filters, latency: layout', 'sand', inA(lt, f(0, .8)));
      r.over += col(4, 'write down: RAM per node', 'violet', inA(lt, f(1, .3)));
      r.over += col(5, 'recall@10, load-test latency', 'violet', inA(lt, f(1, .45)));
      r.over += col(7, 'next: hybrid search', 'plain', inA(lt, f(1, .8)));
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

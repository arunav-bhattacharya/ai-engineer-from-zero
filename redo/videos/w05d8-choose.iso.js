/* House 3D frames for "Codes that learn, fewer numbers, and the order to choose" (w05d8-choose).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   PQ: a vector cut into coloured pieces, a sorting rack of learned centers (the codebook), one byte per piece. Search: one distance table per piece, summed on a receipt. Top tens are 10-row tables with a green or red mark per row. The order to choose is the one flat scene (Tiles). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Codes that learn', pieces: 'Pieces and a codebook', table: 'A lookup table and keys', search: 'Search without decoding', result: 'PQ against binary', cut: 'Fewer numbers', trap: 'More rows, the same short list', order: 'The order to choose in', moral: 'The moral' };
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


  var TOP4 = ['ok', 'bad', 'bad', 'ok', 'bad', 'ok', 'bad', 'bad', 'ok', 'bad'], TOP5 = ['ok', 'ok', 'bad', 'ok', 'bad', 'ok', 'bad', 'ok', 'bad', 'bad'];
  var TOP9 = ['ok', 'ok', 'ok', 'bad', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok'], TOP10 = ['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok'];
  // a chunk row's outline is as long as the row; a link across the row (along U) aims at its narrow middle
  function across(o) { return { x: o.x, y: o.y, a: 40, t: 3 }; }
  // one vector -(U)-> one fixed rule -(V)-> bits
  var Ak = { vec: G.table(-252, -14, 1, 8), gate: G.gate(-112, 56), bits: G.table(28, -14, 1, 8) };
  // the pieces -(U)-> the codebook -(V)-> one byte per piece
  var Pc = { pcs: G.chunks(-266, -21, 4), book: G.trays(-126, 49), codes: G.table(14, -21, 1, 8) };
  // the codes -(-U)-> the codebook: a foreign key into a lookup table
  var Tb = { codes: G.table(-84, 70, 4, 2), book: G.table(-252, -14, 6, 3) };
  // a question -(U)-> one distance table per piece -(V)-> the sum
  var Sr = { q: G.person(-252, -14), dist: G.table(-112, 56, 6, 4), sum: G.receipt(28, -14) };
  // three top tens side by side along V (each is long along U)
  var Rt = { bin: G.table(-266, 49, 10, 2), pq: G.table(-126, -21, 10, 2), pqr: G.table(14, -91, 10, 2) };
  // a full vector -(U)-> the cut -(V)-> a short vector
  var Ct = { vec: G.table(-252, -14, 1, 8), cut: G.chunker(-112, 56), short: G.table(28, -14, 1, 4) };
  // the index -(U)-> the short list -(V)-> the top ten
  var Tp = { vdb: G.vdb(-252, -14), fun: G.funnel(-112, 56), top: G.table(28, -14, 10, 2) };
  // the full vectors on SSD -(V)-> the RAM bill (a tray: links reach its ends along V)
  var Mo = { disk: G.shelf(-266, 119), ram: G.budget(-98, 35, 12) };

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.vec, Ak.gate, {}), b = D.Connect(Ak.gate, Ak.bits, {});
      var ents = D.Table({ x: Ak.vec.x, y: Ak.vec.y, rows: 1, cols: 8, header: false, hl: [0] }) + D.Gate({ x: Ak.gate.x, y: Ak.gate.y, state: 'open', highlight: lt < L[1] }) +
        D.Table({ x: Ak.bits.x, y: Ak.bits.y, rows: 1, cols: 8, header: false });
      var over = name(Ak.vec, 'Your vector') + name(Ak.gate, 'One fixed rule') + name(Ak.bits, 'Bits: 96 bytes');
      over += col(0, 'rescore: most neighbors back', 'mint', inA(lt, f(0, .15)), 'check');
      over += col(1, 'binary: one bit a number', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'never looks at your data', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'same 96 bytes, learned codes', 'violet', inA(lt, f(1, .35)));
      over += col(5, 'more of the top 10?', 'plain', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    pieces: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, coded = lt >= L[2];
      var a = D.Connect(across(Pc.pcs), Pc.book, {}), b = D.Connect(Pc.book, Pc.codes, { variant: coded ? undefined : 'dashed' });
      var ents = D.Chunks({ x: Pc.pcs.x, y: Pc.pcs.y, cards: [{ c: BLUE }, { c: GREEN }, { c: ORANGE }, { c: VIOLET }], highlight: lt < L[1] }) +
        fade(D.Trays({ x: Pc.book.x, y: Pc.book.y, bins: [{ n: 3 }, { n: 2, hit: coded }, { n: 4 }, { n: 1 }, { n: 3 }, { n: 2 }], highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * inA(lt, L[1])) +
        fade(D.Table({ x: Pc.codes.x, y: Pc.codes.y, rows: 1, cols: 8, header: false, highlight: coded }), .3 + .7 * inA(lt, L[2]));
      var over = P({ x: Pc.pcs.x - 44, y: Pc.pcs.y - 30, text: 'Pieces of a vector', tone: 'plain' }) + fade(name(Pc.book, 'The codebook'), .3 + .7 * inA(lt, L[1])) +
        fade(name(Pc.codes, 'One byte a piece'), .3 + .7 * inA(lt, L[2]));
      over += col(0, 'PQ: a code per piece', 'violet', inA(lt, f(0, .3)));
      over += col(1, '96 pieces of 8 numbers', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'k-means: 256 centers', 'sand', inA(lt, f(1, .3)));
      over += col(4, 'the centers: the codebook', 'violet', inA(lt, f(1, .7)));
      over += col(6, 'nearest center: one byte', 'plain', inA(lt, f(2, .3)));
      over += col(7, '96 bytes; one shared book', 'mint', inA(lt, f(2, .7)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (coded ? loop(b.pts, lt, L[2] + .2, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    table: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Tb.codes, Tb.book, {});
      var ents = D.Table({ x: Tb.book.x, y: Tb.book.y, rows: 6, cols: 3, hl: lt >= f(0, .6) ? [2] : [], highlight: lt < f(0, .6) }) +
        D.Table({ x: Tb.codes.x, y: Tb.codes.y, rows: 4, cols: 2, hl: lt >= f(0, .6) ? [1] : [], highlight: lt >= f(0, .6) });
      var over = name(Tb.book, 'Codebook: a lookup table') + name(Tb.codes, 'Codes: foreign keys');
      over += col(0, 'you know this shape', 'plain', inA(lt, f(0, .1)));
      over += col(2, 'codebook: a lookup table', 'violet', inA(lt, f(0, .4)));
      over += col(3, 'each code: a foreign key', 'violet', inA(lt, f(0, .7)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    search: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Sr.q, Sr.dist, {}), b = D.Connect(Sr.dist, Sr.sum, {});
      var ents = D.Person({ x: Sr.q.x, y: Sr.q.y, role: 'customer', face: 'right' }) + D.Table({ x: Sr.dist.x, y: Sr.dist.y, rows: 6, cols: 4, highlight: lt < L[1] }) +
        D.Receipt({ x: Sr.sum.x, y: Sr.sum.y, lines: 4, total: 'sum of 96', highlight: lt >= L[1] });
      var over = name(Sr.q, 'A question', 'user') + name(Sr.dist, 'One table per piece') + name(Sr.sum, 'The distance');
      over += col(0, 'no decoding', 'mint', inA(lt, f(0, .2)), 'check');
      over += col(1, 'piece to each center', 'sand', inA(lt, f(0, .7)));
      over += col(3, 'sum of 96 table values', 'sand', inA(lt, f(1, .3)));
      over += col(4, 'the question: full precision', 'plain', inA(lt, f(1, .6)));
      over += col(5, 'asymmetric distance', 'violet', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    result: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, r3 = .3 + .7 * inA(lt, L[1]);
      var ents = D.Table({ x: Rt.bin.x, y: Rt.bin.y, rows: 10, cols: 2, status: TOP4 }) + D.Table({ x: Rt.pq.x, y: Rt.pq.y, rows: 10, cols: 2, status: TOP5, highlight: lt < L[1] }) +
        fade(D.Table({ x: Rt.pqr.x, y: Rt.pqr.y, rows: 10, cols: 2, status: TOP9.map(function () { return 'ok'; }), highlight: lt >= L[1] && lt < f(1, .5) }), r3);
      var over = name(Rt.bin, 'Binary: 0.422') + name(Rt.pq, 'PQ: 0.551') + fade(name(Rt.pqr, 'PQ, rescore: 0.965'), r3);
      over += col(0, 'two 96-byte formats', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'PQ alone: 0.551', 'sand', inA(lt, f(0, .55)));
      over += col(2, 'binary alone: 0.422', 'danger', inA(lt, f(0, .8)));
      over += col(4, 'PQ and a rescore: 0.965', 'mint', inA(lt, f(1, .2)), 'check');
      over += col(5, 'Qdrant: up to 64×', 'plain', inA(lt, f(1, .5)), 'file');
      over += col(6, 'slower math than int8', 'danger', inA(lt, f(1, .8)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    cut: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, done = lt >= L[1];
      var a = D.Connect(Ct.vec, Ct.cut, {}), b = D.Connect(Ct.cut, Ct.short, { variant: done ? undefined : 'dashed' });
      var ents = D.Table({ x: Ct.vec.x, y: Ct.vec.y, rows: 1, cols: 8, header: false, hl: [0] }) + D.Chunker({ x: Ct.cut.x, y: Ct.cut.y, highlight: lt < L[1] }) +
        fade(D.Table({ x: Ct.short.x, y: Ct.short.y, rows: 1, cols: 4, header: false, hl: [0], highlight: done }), .3 + .7 * inA(lt, L[1]));
      var over = name(Ct.vec, 'Best meaning first') + name(Ct.cut, 'Cut') + fade(name(Ct.short, 'Normalize again'), .3 + .7 * inA(lt, L[1]));
      over += col(0, 'Matryoshka: fewer numbers', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'like a story\'s first line', 'plain', inA(lt, f(0, .7)));
      over += col(3, 'cut, then normalize', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'nomic: 95.8% at 3×', 'mint', inA(lt, f(1, .65)), 'file');
      over += col(6, 'test vectors: 0.770 at 256', 'danger', inA(lt, f(2, .45)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + (done ? loop(b.pts, lt, L[1] + .2, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    trap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, big = lt >= f(0, .4), fell = lt >= f(1, .3), wide = lt >= f(2, .25);
      var a = D.Connect(Tp.vdb, Tp.fun, {}), b = D.Connect(Tp.fun, Tp.top, {});
      var ents = D.VectorDB({ x: Tp.vdb.x, y: Tp.vdb.y, highlight: big && lt < L[1] }) + D.Funnel({ x: Tp.fun.x, y: Tp.fun.y, in: 9, out: wide ? 6 : 3, highlight: wide && lt < f(2, .7) }) +
        D.Table({ x: Tp.top.x, y: Tp.top.y, rows: 10, cols: 2, status: wide ? TOP10 : fell ? TOP5 : TOP9, highlight: fell && lt < L[2] });
      var over = name(Tp.vdb, big ? 'Test index: 50,000 rows' : 'Test index: 20,000 rows', 'database') + name(Tp.fun, wide ? 'Short list: 10 × k' : 'Short list: 3 × k') +
        name(Tp.top, 'Binary and rescore', null, 'plain', 34);
      over += col(0, '20,000 → 50,000 rows', 'sand', inA(lt, f(0, .35)));
      over += col(1, 'short list still 3 × k', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'recall: 0.881 → 0.549', 'danger', inA(lt, f(1, .3)));
      over += col(4, 'more neighbors compete', 'plain', inA(lt, f(1, .7)));
      over += col(6, 'oversample 10: 0.994', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(7, 'recall moves: measure it', 'violet', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, wide ? 'mine' : fell ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    order: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var act = lt < L[1] ? 0 : lt < f(1, .45) ? 1 : lt < L[2] ? 2 : lt < f(2, .5) ? 3 : 4;
      var steps = [{ title: 'Small: keep float32', text: 'or halfvec; it fits in RAM', mat: 'blue' }, { title: 'RAM short: int8 first', text: '4× smaller, little loss', mat: 'green' },
        { title: '32×: binary or PQ', text: 'and always rescore', mat: 'orange' }, { title: 'Codes in RAM', text: 'full vectors on disk', mat: 'yellow' },
        { title: 'Measure recall@10', text: 'against exact search', mat: 'green' }];
      var ents = D.Tiles({ x: 0, y: -132, w: 172, h: 88, gap: 46, cols: 3, steps: steps, active: act, fade: false });
      var over = rail('The order to choose in', 'violet', inA(lt, f(0, .1)));
      over += pill(-150, 150, 'below a few million vectors', 'plain', inA(lt, f(0, .5)));
      over += pill(150, 150, 'on your own vectors', 'plain', inA(lt, f(2, .7)));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, links = lt >= L[1];
      var a = D.Connect(Mo.disk, Mo.ram, {});
      var parts = [{ n: 3, label: 'codes', mat: 'green' }].concat(links ? [{ n: 8, label: 'links', mat: 'orange' }] : []);
      var ents = D.Shelf({ x: Mo.disk.x, y: Mo.disk.y }) + D.Budget({ x: Mo.ram.x, y: Mo.ram.y, cap: 12, parts: parts, highlight: links });
      var over = name(Mo.disk, 'Full vectors, SSD', 'file') + P({ x: Mo.ram.x + 34, y: Mo.ram.y + 46, text: 'RAM', tone: 'plain' });
      over += col(0, 'a billion tickets', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'binary codes: about 96 GB', 'mint', inA(lt, f(0, .55)), 'check');
      over += col(2, 'not 3 TB', 'mint', inA(lt, f(0, .85)));
      over += col(4, 'HNSW links: about 256 GB', 'danger', inA(lt, f(1, .2)));
      over += col(5, 'more than the codes', 'danger', inA(lt, f(1, .45)));
      over += col(7, 'next: insert to delete', 'plain', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .4, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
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

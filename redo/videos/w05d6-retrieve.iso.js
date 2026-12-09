/* House 3D frames for "Inside retrieve: a dot product and the top 4" (w05d6-retrieve).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is the index at the back of a book: ingest writes it once, slowly, and retrieve is the reader who looks up a word. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Can you waive my late fee?', load: 'Load once, check each question', reader: 'The reader and the book index', score: 'One line scores every chunk', cut: 'Drop the weak hits', speed: 'How much work was it?', snapshot: 'A snapshot, behind one function', moral: 'The moral' };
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


  // a customer -(U)-> the help bot -(V)-> the index
  var Ak = { cust: G.person(-252, -14), bot: G.app(-112, 56), vdb: G.vdb(28, -14) };
  // the meta file -(U)-> the index model; the question -(V)-> the index model -(V)-> the size check; the vectors -(U)-> the size check
  var Ld = { meta: G.form(-252, -14), q: G.person(-252, 126), emb: G.embedder(-112, 56), idx: G.table(-112, -84, 4, 3), gate: G.gate(28, -14) };
  // ingest -(U)-> the book index -(V)-> the pages; the reader -(V)-> the book index
  var Rd = { ing: G.person(-252, -14), book: G.ledger(-112, 56), rdr: G.person(-252, 126), pg: { x: 28, y: -14 } };
  // the vectors -(U)-> the scores -(V)-> the top 4; the question vector -(V)-> the scores
  var Sr = { vec: G.table(-252, -14, 5, 3), q: G.embedder(-252, 126), sc: G.table(-112, 56, 7, 2), top: { x: 28, y: -14 } };
  // the hits -(U)-> the minimum score -(V)-> one dict per hit; the tuning gauge -(V)-> the minimum score
  var Ct = { hits: G.table(-252, -14, 4, 2), gate: G.gate(-112, 56), g: G.gauge(-252, 126), out: G.form(28, -14) };
  // the question vector -(U)-> the matrix -(V)-> the top 4; a stopwatch beside the question
  var Sp = { q: G.embedder(-252, -14), mat: G.table(-112, 56, 6, 3), top: { x: 28, y: -14 }, sw: G.stopwatch(-252, 126) };
  // the docs -(V)-> ingest -(U)-> the index -(V)-> retrieve, nine cells a hop
  var Sn = { docs: G.docs(-280, 28), ing: G.chunker(-154, -35), idx: G.vdb(-28, 28), ret: G.app(98, -35) };
  // the customer -(V)-> the index model -(U)-> the matrix -(V)-> the top 4, nine cells a hop
  var Mo = { cust: G.person(-280, 28), emb: G.embedder(-154, -35), mat: G.table(-28, 28, 5, 3), top: { x: 98, y: -35 } };
  var TOP4 = [{ c: GREEN }, { c: GREEN }, { c: BLUE }, { c: BLUE }];

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.cust, Ak.bot, {}), b = D.Connect(Ak.bot, Ak.vdb, {});
      var ents = D.Person({ x: Ak.cust.x, y: Ak.cust.y, role: 'customer', face: 'right', highlight: lt < f(0, .5) }) + D.App({ x: Ak.bot.x, y: Ak.bot.y, highlight: lt >= f(0, .5) && lt < L[1] }) +
        D.VectorDB({ x: Ak.vdb.x, y: Ak.vdb.y, highlight: lt >= L[1] });
      var over = name(Ak.cust, 'A customer', 'user') + name(Ak.bot, 'The help bot') + name(Ak.vdb, 'The index', 'database');
      over += say(-170, -96, 'Can you waive my late fee?', inA(lt, f(0, .6)));
      over += col(1, 'ingest built the index', 'plain', inA(lt, f(0, .15)));
      over += col(2, '27 chunks, ready', 'violet', inA(lt, f(0, .4)));
      over += col(4, 'how many steps to the page?', 'sand', inA(lt, f(1, .3)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'req') + loop(b.pts, lt, f(0, .6), 99, 1.3, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    load: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, open = lt >= f(3, .55);
      var a = D.Connect(Ld.meta, Ld.emb, {}), b = D.Connect(Ld.q, Ld.emb, {}), c = D.Connect(Ld.emb, Ld.gate, {}), d = D.Connect(Ld.idx, Ld.gate, {});
      var ents = D.Form({ x: Ld.meta.x, y: Ld.meta.y, title: 'meta', rows: [{ label: 'prefix' }, { label: 'model' }, { label: 'size' }], mat: 'purple', highlight: lt < L[0] + 1.2 || (lt >= L[1] && lt < L[2]) }) +
        D.Table({ x: Ld.idx.x, y: Ld.idx.y, rows: 4, cols: 3, highlight: lt < f(0, .6) }) +
        D.Person({ x: Ld.q.x, y: Ld.q.y, role: 'customer', face: 'right', highlight: lt >= L[2] && lt < f(2, .4) }) +
        D.Embedder({ x: Ld.emb.x, y: Ld.emb.y, highlight: lt >= L[1] && lt < L[3] }) +
        D.Gate({ x: Ld.gate.x, y: Ld.gate.y, state: open ? 'open' : 'closed', highlight: lt >= f(2, .5) });
      var over = name(Ld.meta, 'The meta file', 'file') + name(Ld.idx, 'Vectors and chunks', 'database', 'plain', -56) + name(Ld.q, 'The question', 'user') +
        name(Ld.emb, 'The index model') + name(Ld.gate, 'Size check');
      over += col(0, 'load once, at import', 'plain', inA(lt, f(0, .15)));
      over += col(1, 'vectors, chunks, meta file', 'violet', inA(lt, f(0, .55)), 'file');
      over += col(3, 'prefix and model: from meta', 'sand', inA(lt, f(1, .3)));
      over += col(4, 'not from your environment', 'danger', inA(lt, f(1, .7)));
      over += col(5, 'same size as the index?', 'violet', inA(lt, f(2, .6)));
      over += col(6, 'no match: stop, say rebuild', 'danger', inA(lt, f(3, .1)));
      over += col(7, 'match: normalize the question', 'mint', inA(lt, f(3, .65)), 'check');
      var pk = (lt < L[1] ? ride(d.pts, lt, f(0, .3), 1.6, 'msg', true, 'rect') + ride(a.pts, lt, f(0, .5), 1.6, 'msg', true, 'rect') : '') +
        (lt >= L[1] && lt < L[2] ? loop(a.pts, lt, L[1] + .2, L[2], 1.4, 'msg', false, 'rect') : '') +
        (lt >= L[2] ? loop(b.pts, lt, L[2] + .2, 99, 1.4, 'req') + loop(c.pts, lt, f(2, .4), 99, 1.4, 'msg', false, 'rect') + loop(d.pts, lt, f(2, .4), 99, 1.4, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    reader: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, pg = G.chunks(Rd.pg.x, Rd.pg.y, 4), odd = lt >= f(3, .55);
      var a = D.Connect(Rd.ing, Rd.book, {}), b = D.Connect(Rd.rdr, Rd.book, {}), c = D.Connect(Rd.book, pg, {});
      var cards = TOP4.slice(0, 3).concat([{ c: odd ? RED : BLUE }]);
      var ents = D.Person({ x: Rd.ing.x, y: Rd.ing.y, role: 'librarian', face: 'right', hold: 'book', highlight: lt < L[1] }) +
        D.Ledger({ x: Rd.book.x, y: Rd.book.y, rows: 9, fresh: false, highlight: lt >= f(2, .2) && lt < L[3] }) +
        fade(D.Person({ x: Rd.rdr.x, y: Rd.rdr.y, role: 'student', face: 'right', hold: 'book', highlight: lt >= L[1] && lt < L[2] }), .3 + .7 * inA(lt, L[1])) +
        D.Chunks({ x: Rd.pg.x, y: Rd.pg.y, cards: cards, highlight: lt >= f(2, .5) });
      var over = name(Rd.ing, 'Ingest writes it once', 'file') + name(Rd.book, 'The book index') + fade(name(Rd.rdr, 'Retrieve, the reader', 'user'), inA(lt, L[1])) +
        P({ x: pg.x + 42, y: pg.y + 50, text: 'The right pages', tone: 'plain' });
      over += col(0, 'written once, with care', 'plain', inA(lt, f(0, .5)));
      over += col(1, 'look up a word, turn to it', 'plain', inA(lt, f(1, .4)));
      over += col(3, 'lookup: 1 dot product a chunk', 'violet', inA(lt, f(2, .35)));
      over += col(4, 'pages: the top 4 hits', 'violet', inA(lt, f(2, .7)));
      over += col(6, 'book index: exact words', 'sand', inA(lt, f(3, .2)));
      over += col(7, 'retrieval: meaning', 'sand', inA(lt, f(3, .4)));
      over += col(8, 'also: a page that sounds close', 'danger', inA(lt, f(3, .6)));
      var pk = (lt < L[1] ? loop(a.pts, lt, L[0] + .3, L[1], 2.6, 'msg', false, 'rect') : '') +
        (lt >= L[1] ? loop(b.pts, lt, L[1] + .2, 99, .9, 'req') + loop(c.pts, lt, L[1] + .7, 99, .9, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    score: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, top = G.chunks(Sr.top.x, Sr.top.y, 4), sorted = lt >= f(2, .2);
      var a = D.Connect(Sr.vec, Sr.sc, {}), b = D.Connect(Sr.q, Sr.sc, {}), c = D.Connect(Sr.sc, top, {});
      var scan = Math.floor(Math.max(0, lt - L[0]) * 5) % 7;
      var ents = D.Table({ x: Sr.vec.x, y: Sr.vec.y, rows: 5, cols: 3, highlight: lt < L[1] }) + D.Embedder({ x: Sr.q.x, y: Sr.q.y, highlight: lt < L[1] }) +
        D.Table({ x: Sr.sc.x, y: Sr.sc.y, rows: 7, cols: 2, hl: sorted ? [0, 1, 2, 3] : (lt < L[2] ? [scan] : []), status: lt >= f(3, .3) ? ['', 'ok', '', '', '', '', ''] : null, highlight: lt >= L[1] && lt < f(2, .8) }) +
        fade(D.Chunks({ x: top.x, y: top.y, cards: TOP4, highlight: lt >= L[3] }), .3 + .7 * inA(lt, f(2, .5)));
      var over = name(Sr.vec, 'The vectors', 'database', 'plain', -28) + name(Sr.q, 'The question vector') + name(Sr.sc, sorted ? 'Scores, best first' : 'Scores') +
        fade(P({ x: top.x + 42, y: top.y + 50, text: 'The top 4', tone: 'plain' }), inA(lt, f(2, .5)));
      over += col(0, 'scores = vectors @ question', 'plain', inA(lt, f(0, .3)));
      over += col(2, '7 docs, 27 chunks', 'violet', inA(lt, f(1, .3)));
      over += col(3, '27 scores, one per row', 'violet', inA(lt, f(1, .7)));
      over += col(5, 'sort, best first', 'sand', inA(lt, f(2, .2)));
      over += col(6, 'keep the top 4', 'sand', inA(lt, f(2, .6)));
      over += col(8, 'row 14: the courtesy waiver', 'mint', inA(lt, f(3, .3)), 'check');
      var pk = loop(a.pts, lt, L[0] + .3, L[2], 1, 'msg', false, 'rect') + loop(b.pts, lt, L[0] + .5, L[2], 1, 'req') +
        (lt >= f(2, .4) ? loop(c.pts, lt, f(2, .4), 99, 1.2, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    cut: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tune = lt >= L[1] && lt < L[2];
      var a = D.Connect(Ct.hits, Ct.gate, {}), b = D.Connect(Ct.g, Ct.gate, {}), c = D.Connect(Ct.gate, Ct.out, {});
      var onT = Math.floor(Math.max(0, lt - L[1]) / 1.4) % 2 === 0;
      var ents = D.Table({ x: Ct.hits.x, y: Ct.hits.y, rows: 4, cols: 2, status: lt >= f(0, .3) ? ['ok', 'ok', 'ok', 'bad'] : null, highlight: lt < L[1] }) +
        D.Gate({ x: Ct.gate.x, y: Ct.gate.y, state: 'open', highlight: lt < L[1] || (tune && lt >= f(1, .75)) }) +
        fade(D.Gauge({ x: Ct.g.x, y: Ct.g.y, value: tune ? (onT ? .74 : .3) : .5, highlight: tune }), .3 + .7 * inA(lt, L[1])) +
        fade(D.Form({ x: Ct.out.x, y: Ct.out.y, rows: [{ label: 'id' }, { label: 'source' }, { label: 'heading' }, { label: 'text' }, { label: 'score' }], mat: 'green', highlight: lt >= L[2] }), .3 + .7 * inA(lt, L[2]));
      var over = name(Ct.hits, 'The top 4 hits') + name(Ct.gate, 'MIN_SCORE') + fade(name(Ct.g, tune ? (onT ? 'On-topic: best score' : 'Off-topic: best score') : 'Best scores'), inA(lt, L[1])) +
        fade(name(Ct.out, 'One dict per hit'), inA(lt, L[2]));
      over += col(0, 'MIN_SCORE: 0.5', 'violet', inA(lt, f(0, .25)));
      over += col(1, 'a guess, for nomic-embed-text', 'sand', inA(lt, f(0, .6)));
      over += col(3, 'ask on-topic and off-topic', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'note the best score of each', 'sand', inA(lt, f(1, .45)));
      over += col(5, 'set the cut between them', 'mint', inA(lt, f(1, .75)), 'check');
      over += col(7, 'one plain dict per hit', 'plain', inA(lt, f(2, .45)));
      over += col(8, 'the prompt step needs no more', 'mint', inA(lt, f(2, .8)), 'check');
      var pk = loop(a.pts, lt, L[0] + .3, L[1], 1.2, 'msg', false, 'rect') + (tune ? loop(b.pts, lt, L[1] + .3, L[2], 1.4, 'req') : '') +
        (lt >= L[2] ? loop(a.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect') + loop(c.pts, lt, L[2] + .5, 99, 1.2, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    speed: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, top = G.chunks(Sp.top.x, Sp.top.y, 4);
      var a = D.Connect(Sp.q, Sp.mat, {}), b = D.Connect(Sp.mat, top, {});
      var gone = lt >= f(3, .35) && lt < f(3, .7), back = lt >= f(3, .35) ? (gone ? .15 : .15 + .85 * inA(lt, f(3, .7))) : 1;
      var ents = D.Embedder({ x: Sp.q.x, y: Sp.q.y }) + fade(D.Table({ x: Sp.mat.x, y: Sp.mat.y, rows: 6, cols: 3, highlight: (lt >= L[1] && lt < L[3]) || lt >= f(3, .7) }), back) +
        D.Chunks({ x: top.x, y: top.y, cards: TOP4 }) + D.Stopwatch({ x: Sp.sw.x, y: Sp.sw.y, value: .04, mat: 'green', highlight: lt < L[1] });
      var over = name(Sp.q, 'The question vector') + name(Sp.mat, 'A numpy matrix', 'database') + name(Sp.sw, 'One search') +
        P({ x: top.x + 42, y: top.y + 50, text: 'The top 4', tone: 'plain' });
      over += col(0, 'one search: about 2 µs', 'violet', inA(lt, f(0, .4)), 'clock');
      over += col(1, 'on our test machine', 'plain', inA(lt, f(0, .75)));
      over += col(3, '27 × 768 × 4 bytes', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'about 83 KB', 'sand', inA(lt, f(1, .7)));
      over += col(6, 'numpy: exact and instant', 'mint', inA(lt, f(2, .2)), 'check');
      over += col(7, 'no server to run', 'mint', inA(lt, f(2, .45)), 'server');
      over += col(8, 'Max Woolf: the same case', 'violet', inA(lt, f(2, .75)), 'file');
      over += rail('A rebuild: delete the folder, run ingest', 'plain', inA(lt, f(3, .25)));
      var pk = gone ? '' : loop(a.pts, lt, .3, 99, .45, 'req') + loop(b.pts, lt, .5, 99, .45, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    snapshot: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, store = ['numpy file', 'pgvector', 'Oracle'][Math.floor(Math.max(0, lt - f(1, .3)) / 1.6) % 3];
      var a = D.Connect(Sn.docs, Sn.ing, {}), b = D.Connect(Sn.ing, Sn.idx, {}), c = D.Connect(Sn.idx, Sn.ret, {});
      var ents = D.Docs({ x: Sn.docs.x, y: Sn.docs.y, highlight: lt >= f(0, .55) && lt < L[1] }) + D.Chunker({ x: Sn.ing.x, y: Sn.ing.y, highlight: lt >= f(0, .7) && lt < L[1] }) +
        D.VectorDB({ x: Sn.idx.x, y: Sn.idx.y, highlight: lt < f(0, .4) || lt >= f(1, .3) }) + D.App({ x: Sn.ret.x, y: Sn.ret.y, highlight: lt >= L[1] && lt < f(1, .3) });
      var over = name(Sn.docs, 'The docs', 'file') + name(Sn.ing, 'Ingest') + name(Sn.idx, lt >= f(1, .3) ? store : 'The index', 'database') + name(Sn.ret, 'retrieve()');
      over += col(0, 'the index: a snapshot', 'violet', inA(lt, f(0, .15)));
      over += col(1, 'retrieve never reads the docs', 'sand', inA(lt, f(0, .35)));
      over += col(2, 'doc edit: run ingest again', 'danger', inA(lt, f(0, .65)));
      over += col(4, 'retrieve hides the storage', 'violet', inA(lt, f(1, .15)));
      over += col(5, 'pgvector or Oracle: one file', 'sand', inA(lt, f(1, .4)));
      over += col(6, 'the callers: no change', 'mint', inA(lt, f(1, .7)), 'check');
      var pk = (lt >= f(0, .6) && lt < L[1] ? loop(a.pts, lt, f(0, .6), L[1], 1.2, 'msg', false, 'rect') + loop(b.pts, lt, f(0, .75), L[1], 1.2, 'msg', false, 'rect') : '') +
        loop(c.pts, lt, .3, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, top = G.chunks(Mo.top.x, Mo.top.y, 4);
      var a = D.Connect(Mo.cust, Mo.emb, {}), b = D.Connect(Mo.emb, Mo.mat, {}), c = D.Connect(Mo.mat, top, {});
      var ents = D.Person({ x: Mo.cust.x, y: Mo.cust.y, role: 'customer', face: 'right' }) + D.Embedder({ x: Mo.emb.x, y: Mo.emb.y, highlight: lt < f(0, .5) }) +
        D.Table({ x: Mo.mat.x, y: Mo.mat.y, rows: 5, cols: 3, hl: lt >= f(0, .6) ? [0, 1, 2, 3] : [], highlight: lt >= f(0, .5) && lt < L[2] }) +
        D.Chunks({ x: top.x, y: top.y, cards: TOP4, highlight: lt >= L[2] });
      var over = name(Mo.cust, 'A customer', 'user') + name(Mo.emb, 'The index model') + name(Mo.mat, 'The matrix', 'database') + P({ x: top.x + 42, y: top.y + 50, text: 'The top 4', tone: 'plain' });
      over += say(-262, -100, 'Can you waive my late fee?', inA(lt, f(0, .05)));
      ['prefix, then embed', 'check the size', 'normalize', 'one dot product', 'keep the top 4', 'then the threshold'].forEach(function (t, k) {
        over += col(k, t, k < 3 ? 'plain' : 'violet', inA(lt, f(0, .2 + .12 * k)));
      });
      over += col(7, 'one line of math, a small file', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(8, 'next: part 2, a cited answer', 'violet', inA(lt, f(2, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.2, 'req') + loop(b.pts, lt, .8, 99, 1.2, 'msg', false, 'rect') + loop(c.pts, lt, 1.3, 99, 1.2, 'msg', false, 'rect');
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

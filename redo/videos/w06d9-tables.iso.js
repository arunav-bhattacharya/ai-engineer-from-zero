/* House 3D frames for "Tables and images in documents" (w06d9-tables).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Tables and images in documents. A fee schedule PDF (docs) holds a table; plain extraction (a tool) turns it into loose strips (chunk cards). Docling keeps the shape. Long tables split by rows, each piece with its header (cards with head: true). Images: a vision model captions a photo; a multimodal embedder takes a photo and a text question into one space; ColPali turns a page image into many patch vectors, and late interaction scores the page with a gauge. The costs are a GPU and a model that reads images. The close looks back on the whole lesson. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'An answer inside a table', flat: 'Flattened into a stream', shape: 'Keep the shape', long: 'Long tables, short summaries', format: 'Markdown, HTML or SQL', caption: 'Images: caption them', multi: 'One space for both', pages: 'Pages as pictures', cost: 'What it costs', moral: 'The moral' };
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


  // the PDF -(U)-> the table -(V)-> the answer
  var Pk = { pdf: G.docs(-252, -14), tab: G.table(-112, 56, 3, 2), app: G.app(28, -14) };
  // the PDF -(U)-> the extractor -(V)-> what the chunker gets
  var Fl = { pdf: G.docs(-252, -14), tool: G.tool(-112, 56), out: G.chunks(28, -14, 5, .33), tab: G.table(28, -14, 3, 2) };
  // a long table -(U)-> split by rows -(V)-> pieces, each with a header
  var Lo = { tab: G.table(-252, -14, 6, 2), cut: G.chunker(-112, 56), out: G.chunks(28, -14, 3, .33) };
  // the table -(V)-> markdown, -(U)-> HTML; transactions -(U)-> a database -(V)-> text-to-SQL
  var Fm = { tab: G.table(-252, 56, 3, 2), md: G.form(-112, -14), html: G.form(-112, 126), rows: G.table(-252, -14, 4, 3), db: G.vdb(-112, 56), m: G.model(28, -14) };
  // an image -(U)-> a vision model -(V)-> a caption
  var Cp = { img: G.photo(-252, -14), m: G.model(-112, 56), out: G.docs(28, -14) };
  // an image -(U)-> the embedder <-(V)- a text question; the embedder -(V)-> one space
  var Mu = { img: G.photo(-252, -14), q: G.docs(-252, 126), emb: G.embedder(-112, 56), vdb: G.vdb(28, -14) };
  // a page image -(U)-> ColPali -(V)-> patch vectors; the query -(U)-> best patches -(V)-> the page score
  var Pg = { img: G.photo(-252, -14), emb: G.embedder(-112, 56), out: G.chunks(28, -14, 6, .33), q: G.app(-252, -14), best: { x: -112, y: 56, a: 46, t: 3 }, g: G.gauge(28, -14) };
  // many vectors -(U)-> a GPU -(V)-> a model that reads images
  var Co = { many: { x: -252, y: -14, a: 40, t: 3 }, gpu: G.gpu(-112, 56), m: G.model(28, -14) };
  // your docs -(V)-> tables, -(U)-> images; both -> your index
  var Mo = { pdf: G.docs(-252, 56), tab: G.table(-112, -14, 3, 2), img: G.photo(-112, 126), vdb: G.vdb(28, 56) };

  var STRIPS = [{ c: BLUE }, { c: GREEN }, { c: ORANGE }, { c: VIOLET }, { c: BLUE }];
  var PIECES = [{ c: BLUE, head: true, n: 1 }, { c: GREEN, head: true, n: 2 }, { c: ORANGE, head: true, n: 3 }];
  var PATCH = [{ c: BLUE }, { c: GREEN }, { c: ORANGE }, { c: VIOLET }, { c: BLUE }, { c: GREEN }];
  function zig(o, lt, a0, b0) {
    var a = D.Connect(o[0], o[1], {}), b = D.Connect(o[1], o[2], {});
    return { links: a.svg + b.svg, pk: loop(a.pts, lt, .3, 99, 1.3, a0 || 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, b0 || 'mine', false, 'rect') };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Pk.pdf, Pk.tab, Pk.app], lt);
      var ents = D.Docs({ x: Pk.pdf.x, y: Pk.pdf.y, highlight: lt >= f(0, .55) && lt < f(0, .8) }) + D.Table({ x: Pk.tab.x, y: Pk.tab.y, rows: 3, cols: 2, highlight: lt >= f(0, .8) }) + D.App({ x: Pk.app.x, y: Pk.app.y });
      var over = name(Pk.pdf, 'A fee schedule PDF', 'file', null, -30) + name(Pk.tab, 'A table inside', null, 'plain', -24) + name(Pk.app, 'The answer', 'user');
      over += col(0, 'so far: a database, or text', 'plain', inA(lt, f(0, .25)));
      over += col(1, 'now: a table in a document', 'violet', inA(lt, f(0, .7)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    flat: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= L[1], z = zig([Fl.pdf, Fl.tool, Fl.out], lt, 'msg', 'poison');
      var ents = D.Docs({ x: Fl.pdf.x, y: Fl.pdf.y }) + D.Tool({ x: Fl.tool.x, y: Fl.tool.y, highlight: !map && lt < f(0, .5) }) + D.Chunks({ x: Fl.out.x, y: Fl.out.y, cards: STRIPS, over: .33, highlight: lt >= f(0, .5) });
      var over = name(Fl.pdf, map ? 'A spreadsheet' : 'The fee table', 'file', null, -30) + name(Fl.tool, map ? 'Grid lines erased' : 'Plain text extraction', null, 'plain', -24) + name(Fl.out, map ? 'Cut into strips' : 'Words and numbers', null, 'danger');
      over += col(0, 'flattened into a stream', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'rows and columns disappear', 'danger', inA(lt, f(0, .6)));
      over += col(2, '2.9%: which row?', 'danger', inA(lt, f(0, .85)));
      over += col(3, 'not lined up with "Debit card"', 'danger', inA(lt, f(0, .9)));
      over += col(5, 'that is what your chunker gets', 'violet', inA(lt, f(1, .8)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    shape: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, one = lt >= L[1], z = zig([Fl.pdf, Fl.tool, Fl.tab], lt);
      var ents = D.Docs({ x: Fl.pdf.x, y: Fl.pdf.y }) + D.Tool({ x: Fl.tool.x, y: Fl.tool.y, mat: 'green', highlight: !one && lt >= f(0, .5) }) + D.Table({ x: Fl.tab.x, y: Fl.tab.y, rows: 3, cols: 2, hl: one ? [0, 1, 2] : [], highlight: one || lt < f(0, .5) });
      var over = name(Fl.pdf, 'The fee table', 'file') + name(Fl.tool, 'Docling', null, 'plain', -24) + P({ x: Fl.tab.x, y: Fl.tab.y - 46, text: one ? 'One chunk, heading on top' : 'Markdown or HTML', icon: 'check', tone: 'plain' });
      over += col(0, 'keep the shape', 'violet', inA(lt, f(0, .15)));
      over += col(1, 'extract: markdown or HTML', 'mint', inA(lt, f(0, .35)), 'check');
      over += col(2, 'Docling: open-source parser', 'plain', inA(lt, f(0, .65)), 'file');
      over += col(3, 'it detects tables in PDFs', 'plain', inA(lt, f(0, .9)));
      over += col(5, 'never split a table', 'danger', inA(lt, f(1, .3)));
      over += col(6, 'whole table: one chunk', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(7, 'its heading above it', 'mint', inA(lt, f(1, .9)), 'check');
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    long: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Lo.tab, Lo.cut, Lo.out], lt);
      var ents = D.Table({ x: Lo.tab.x, y: Lo.tab.y, rows: 6, cols: 2, hl: [0] }) + D.Chunker({ x: Lo.cut.x, y: Lo.cut.y, highlight: lt < f(0, .5) }) + D.Chunks({ x: Lo.out.x, y: Lo.out.y, cards: PIECES, over: .33, highlight: lt >= f(0, .5) && lt < L[1] });
      var over = name(Lo.tab, 'A long table') + name(Lo.cut, 'Split by rows', null, 'plain', -24) + name(Lo.out, 'Each piece: the header');
      over += col(0, 'too long? split by rows', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'repeat the header row', 'mint', inA(lt, f(0, .85)), 'check');
      over += col(3, 'a one-line summary on top', 'mint', inA(lt, f(1, .35)), 'check');
      over += col(4, 'numbers alone: weak vectors', 'sand', inA(lt, f(1, .85)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    format: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1]) {
        var z = zig([Fm.rows, Fm.db, Fm.m], lt);
        var en = D.Table({ x: Fm.rows.x, y: Fm.rows.y, rows: 4, cols: 3 }) + D.VectorDB({ x: Fm.db.x, y: Fm.db.y, highlight: lt < f(1, .7) }) + D.Model({ x: Fm.m.x, y: Fm.m.y, highlight: lt >= f(1, .7) });
        var ov = name(Fm.rows, 'Transactions', 'file') + name(Fm.db, 'A database table', 'database', 'plain', -24) + name(Fm.m, 'Text-to-SQL');
        ov += col(0, 'markdown: simple grids', 'plain', 1);
        ov += col(1, 'HTML: merged cells', 'plain', 1);
        ov += col(3, 'data you must add up?', 'violet', inA(lt, f(1, .3)));
        ov += col(4, 'load it into a database', 'mint', inA(lt, f(1, .6)), 'check');
        ov += col(5, 'then text-to-SQL', 'mint', inA(lt, f(1, .9)), 'check');
        return { links: z.links, ents: en, packets: z.pk, over: ov };
      }
      var a = D.Connect(Fm.tab, Fm.md, {}), b = D.Connect(Fm.tab, Fm.html, {});
      var ents = D.Table({ x: Fm.tab.x, y: Fm.tab.y, rows: 3, cols: 2 }) + D.Form({ x: Fm.md.x, y: Fm.md.y, title: 'md', rows: [{}, {}], highlight: lt < f(0, .5) }) +
        D.Form({ x: Fm.html.x, y: Fm.html.y, title: 'html', rows: [{}, { short: true }, {}], mat: 'purple', highlight: lt >= f(0, .5) });
      var over = name(Fm.tab, 'The table') + name(Fm.md, 'Markdown', 'file') + name(Fm.html, 'HTML', 'file');
      over += col(0, 'markdown: simple grids', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'few tokens', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(2, 'HTML: merged cells', 'plain', inA(lt, f(0, .7)));
      over += col(3, 'headers over two rows', 'plain', inA(lt, f(0, .9)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    caption: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Cp.img, Cp.m, Cp.out], lt);
      var ents = D.Photo({ x: Cp.img.x, y: Cp.img.y, highlight: lt < L[1] }) + D.Model({ x: Cp.m.x, y: Cp.m.y, highlight: lt >= L[1] && lt < f(1, .5) }) + D.Docs({ x: Cp.out.x, y: Cp.out.y, count: 1, highlight: lt >= f(1, .5) });
      var over = name(Cp.img, 'A chart, a scan', 'file') + name(Cp.m, 'A vision model', null, 'plain', -24) + name(Cp.out, 'A caption, embedded', 'file', null, 30);
      over += col(0, 'charts, scans, screenshots', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'text extraction misses them', 'danger', inA(lt, f(0, .6)));
      over += col(2, 'three ways to search them', 'violet', inA(lt, f(0, .9)));
      over += col(4, '1. caption them', 'violet', inA(lt, f(1, .15)));
      over += col(5, 'embed it as a text chunk', 'mint', inA(lt, f(1, .55)), 'check');
      over += col(6, 'fits the bot you have', 'mint', inA(lt, f(1, .85)), 'check');
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    multi: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Mu.img, Mu.emb, {}), b = D.Connect(Mu.q, Mu.emb, {}), c = D.Connect(Mu.emb, Mu.vdb, {});
      var ents = D.Photo({ x: Mu.img.x, y: Mu.img.y }) + D.Docs({ x: Mu.q.x, y: Mu.q.y, count: 1 }) + D.Embedder({ x: Mu.emb.x, y: Mu.emb.y, highlight: lt < L[1] }) + D.VectorDB({ x: Mu.vdb.x, y: Mu.vdb.y, highlight: lt >= f(0, .6) });
      var over = name(Mu.img, 'An image', 'file') + name(Mu.q, 'A text question', 'user') + name(Mu.emb, 'Multimodal embedder', null, 'plain', 24) + name(Mu.vdb, 'One vector space', 'database');
      over += col(0, '2. a multimodal embedder', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'images and text, one space', 'plain', inA(lt, f(0, .55)));
      over += col(2, 'text finds an image', 'mint', inA(lt, f(0, .9)), 'check');
      over += col(4, 'CLIP started this', 'plain', inA(lt, f(1, .2)), 'file');
      over += col(5, 'voyage-multimodal-3.5', 'plain', inA(lt, f(1, .55)), 'file');
      over += col(6, 'Cohere Embed v4', 'plain', inA(lt, f(1, .85)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .6, 99, 1.3, 'req') + loop(c.pts, lt, 1.2, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    pages: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1]) {
        var z = zig([Pg.q, Pg.best, Pg.g], lt, 'req', 'mine');
        var en = D.App({ x: Pg.q.x, y: Pg.q.y }) + D.Chunks({ x: Pg.best.x, y: Pg.best.y, cards: [{ c: ORANGE }, { c: BLUE }], over: .33, highlight: lt < f(1, .75) }) + D.Gauge({ x: Pg.g.x, y: Pg.g.y, value: .75, highlight: lt >= f(1, .75) });
        var ov = name(Pg.q, '"late fee debit card"', 'user') + name(Pg.best, 'Best patch per word', null, 'plain', -24) + name(Pg.g, 'The page score');
        ov += col(0, '3. retrieve page images', 'violet', 1);
        ov += col(2, 'late interaction', 'violet', inA(lt, f(1, .15)));
        ov += col(3, '"late": the late fee patch', 'plain', inA(lt, f(1, .4)));
        ov += col(4, '"debit": the debit card patch', 'plain', inA(lt, f(1, .6)));
        ov += col(5, 'best matches add up', 'mint', inA(lt, f(1, .9)), 'check');
        return { links: z.links, ents: en, packets: z.pk, over: ov };
      }
      var y = zig([Pg.img, Pg.emb, Pg.out], lt);
      var ents = D.Photo({ x: Pg.img.x, y: Pg.img.y, highlight: lt < f(0, .4) }) + D.Embedder({ x: Pg.emb.x, y: Pg.emb.y, highlight: lt >= f(0, .4) && lt < f(0, .7) }) + D.Chunks({ x: Pg.out.x, y: Pg.out.y, cards: PATCH, over: .33, highlight: lt >= f(0, .7) });
      var over = name(Pg.img, 'A page, as a picture', 'file') + name(Pg.emb, 'ColPali', null, 'plain', -24) + name(Pg.out, 'One vector per patch');
      over += col(0, '3. retrieve page images', 'violet', inA(lt, f(0, .15)));
      over += col(1, 'skip the parser', 'plain', inA(lt, f(0, .35)));
      over += col(2, 'many small vectors a page', 'sand', inA(lt, f(0, .75)));
      over += col(3, 'patch: a small square', 'plain', inA(lt, f(0, .92)));
      return { links: y.links, ents: ents, packets: y.pk, over: over };
    },

    cost: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Co.many, Co.gpu, Co.m], lt, 'mine', 'msg');
      var ents = D.Chunks({ x: Co.many.x, y: Co.many.y, cards: PATCH, over: .33, highlight: lt >= L[1] && lt < f(1, .35) }) + D.Gpu({ x: Co.gpu.x, y: Co.gpu.y, memory: [{ f: .7, mat: 'purple' }], highlight: lt >= f(1, .35) && lt < f(1, .7) }) +
        D.Model({ x: Co.m.x, y: Co.m.y, highlight: lt >= f(1, .7) });
      var over = P({ x: Co.many.x - 56, y: G.under(Co.many) + 14, text: 'Many vectors a page', tone: 'plain' }) + name(Co.gpu, 'A GPU, or a paid API', null, 'plain', -24) + name(Co.m, 'Reads images: more tokens', null, null, 30);
      over += col(0, 'ViDoRe V3: 26,000 pages', 'plain', inA(lt, f(0, .3)), 'file');
      over += col(1, 'visual retrievers win', 'mint', inA(lt, f(0, .65)), 'check');
      over += col(2, 'the costs are real', 'danger', inA(lt, f(0, .92)));
      over += col(4, 'much more storage', 'sand', inA(lt, f(1, .2)));
      over += col(5, 'embed every page: compute', 'sand', inA(lt, f(1, .55)));
      over += col(6, 'images cost more tokens', 'sand', inA(lt, f(1, .85)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Mo.pdf, Mo.tab, {}), b = D.Connect(Mo.pdf, Mo.img, {}), c = D.Connect(Mo.tab, Mo.vdb, {}), d = D.Connect(Mo.img, Mo.vdb, {});
      var ents = D.Docs({ x: Mo.pdf.x, y: Mo.pdf.y }) + D.Table({ x: Mo.tab.x, y: Mo.tab.y, rows: 3, cols: 2, highlight: lt < f(0, .3) }) + D.Photo({ x: Mo.img.x, y: Mo.img.y, highlight: lt >= f(0, .3) && lt < L[1] }) +
        D.VectorDB({ x: Mo.vdb.x, y: Mo.vdb.y, highlight: lt >= L[1] });
      var over = name(Mo.pdf, 'Your documents', 'file', null, -24) + name(Mo.tab, 'Tables: whole') + name(Mo.img, 'Images: captions first') + name(Mo.vdb, 'Your index', 'database');
      over += col(0, 'tables: markdown or HTML', 'mint', inA(lt, f(0, .2)), 'check');
      over += col(1, 'caption images first', 'mint', inA(lt, f(0, .35)), 'check');
      over += col(2, 'page images: when evals say', 'violet', inA(lt, f(0, .85)));
      over += col(4, 'SQL counts every row', 'plain', inA(lt, f(1, .5)));
      over += col(5, 'four walls on each query', 'plain', inA(lt, f(1, .7)));
      over += col(6, 'tables, pictures: shape kept', 'plain', inA(lt, f(1, .9)));
      over += col(8, 'next: the Review lesson', 'plain', inA(lt, f(2, .3)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, 1, 99, 1.3, 'mine', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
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

/* House 3D frames for "Trace one doc through ingest" (w05d6-ingest).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', book: 'The book index', files: 'Three files', cut: 'Cut at headings', chunk: 'One chunk', prefix: 'The prefix', embed: 'Embed and save', guess: 'Make a guess', bug: 'The mix-up', meta: 'Name it', moral: 'The moral' };
  var SEC = ['#b79ce6', '#a9c5e8', '#9fd28f', '#f3b47f'];
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back, shape) {  // one packet along a link, from time alone
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind, shape: shape });
  }
  function loop(pts, lt, t0, t1, dur, kind, back, shape) {  // repeat a trip while a line is spoken
    if (lt < t0 || lt > t1) return ''; var k = (lt - t0) % (dur + 0.5); return k > dur ? '' : ride(pts, k, 0, dur, kind, back, shape);
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row ? -118 : -152, text: text, tone: tone }), a); }  // statements on a rail at the top
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var win = function (lt, t0, t1) { return inA(lt, t0) * (lt < t1 ? 1 : 0); };
  function chat(x, y, text, tone, a, tail) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: tail || 'bl', max: 300 }), a); }
  function note(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone }), a); }
  function cards(n, o) { var c = []; for (var i = 0; i < n; i++) c.push(Object.assign({ c: SEC[i % 4] }, o ? o(i) : {})); return c; }

  // layouts (top-face centres on grid nodes)
  var A = { you: G.person(-224, 56), bot: G.app(-84, -14), d: G.docs(56, 56), sw: G.stopwatch(196, -14) };      // you -(V)-> bot -(U)-> docs
  var B = { w: G.person(-196, 28), i: G.ledger(-56, -42), r: G.person(84, 28), p: G.docs(224, -42) };            // writer -(V)-> index <-(U)- reader -(V)-> page
  var F = { m: G.app(-252, -28), d: G.docs(-126, 35), ing: G.app(0, -28), t: G.table(126, 35, 4, 3), r: G.app(252, -28) };  // a zigzag, 9 cells a hop
  var C = { lf: G.docs(-266, -21), ch: G.chunker(-140, 42), k: G.chunks(28, -42, 4) };                           // doc -(U)-> chunker -(V)-> cards
  var H = { k: G.chunks(-168, 0, 4) };
  var X = { k: G.chunks(-196, 14, 1), e: G.embedder(-56, -56), f: G.form(-56, 84) };                              // card -(V)-> model, -(U)-> chunks.json
  var E = { b: G.conveyor(-266, 21, 6, 'V'), e: G.embedder(-98, -63), t: G.table(42, 7, 6, 3), f: G.form(182, -63) };  // belt -(V)-> embedder -(U)-> vectors
  var Q = { you: G.person(-294, 35), r: G.app(-168, -28), h: G.model(-42, 35), t: G.table(84, -28, 4, 3), d: G.docs(210, 35) };  // a zigzag, 9 cells a hop
  var M = { t: G.table(-280, 28, 4, 3), m: G.form(-154, -35), r: G.app(-28, 28), e: G.embedder(98, -35), h: G.model(98, 91) };   // meta -(U)-> retrieve -(V/U)-> models
  var Z = { d: G.docs(-322, 35), ch: G.chunker(-196, -28), e: G.embedder(-70, 35), t: G.table(56, -28, 4, 3), m: G.form(56, 98), k: G.chunks(196, 42, 3) };

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.you, A.bot, { variant: 'solid' }), b = D.Connect(A.bot, A.d, { variant: on(3) ? 'off' : 'dashed' });
      var ents = D.Person({ x: A.you.x, y: A.you.y, highlight: !on(1) }) + D.App({ x: A.bot.x, y: A.bot.y, highlight: on(2) }) +
        D.Docs({ x: A.d.x, y: A.d.y, count: 7, highlight: on(1) && !on(3), dim: on(3) }) + fade(D.Stopwatch({ x: A.sw.x, y: A.sw.y, value: .04, highlight: true }), inA(lt, L[2]));
      var over = name(A.you, 'Customer', 'user') + name(A.bot, 'Help bot') + name(A.d, 'Help docs', 'file');
      over += chat(-300, -60, 'Can you waive my late fee?', 'ask', win(lt, L[0], L[3]));
      over += note(A.d.x + 60, A.d.y - 56, 'one sentence · one section · one doc', 'violet', win(lt, L[1], L[3]));
      over += fade(name(A.sw, 'a few µs'), inA(lt, L[2])) + rail('How?', 'ink', win(lt, L[2], L[3]));
      over += rail('no docs read at question time · the work happens earlier', 'mint', inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1.2, 'req') + (on(3) ? '' : loop(b.pts, lt, L[1], L[3], 1.2, 'mine'));
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    book: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(B.w, B.i, { variant: on(1) ? 'solid' : 'dashed' }), b = D.Connect(B.r, B.i, { variant: on(2) ? 'solid' : 'dashed' }), c = D.Connect(B.r, B.p, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.Person({ x: B.w.x, y: B.w.y, highlight: on(1) && !on(2) }) + D.Ledger({ x: B.i.x, y: B.i.y, rows: on(1) ? 10 : 2, highlight: !on(1) }) +
        D.Person({ x: B.r.x, y: B.r.y, highlight: on(2) && !on(3) }) + D.Docs({ x: B.p.x, y: B.p.y, highlight: on(4) });
      var map = on(3);
      var over = name(B.w, map ? 'Writer = ingest' : 'Writer', 'user', map ? 'mint' : 'plain') + P({ x: B.i.x, y: B.i.y - 30, text: 'The index of the book', tone: 'plain' }) +
        name(B.r, map ? 'Reader = retrieve' : 'Reader', 'user', map ? 'mint' : 'plain') + name(B.p, on(4) ? 'Page = chunk' : 'The right page', 'file', on(4) ? 'mint' : 'plain');
      over += rail('written once, slowly, before anyone reads', 'violet', win(lt, L[1], L[2]));
      over += rail('look up a word · turn straight to the page', 'sand', win(lt, L[2], L[3]));
      over += rail('ingest writes the index · retrieve reads it', 'mint', inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[1], L[2], 1.3, 'mine') + loop(b.pts, lt, L[2], 99, 1.2, 'req') + loop(c.pts, lt, L[2] + .7, 99, 1.2, 'req');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    files: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(F.m, F.d, { variant: on(1) ? 'solid' : 'dashed' }), b = D.Connect(F.d, F.ing, { variant: on(2) ? 'solid' : 'dashed' });
      var c = D.Connect(F.ing, F.t, { variant: on(2) ? 'solid' : 'dashed' }), d = D.Connect(F.r, F.t, { variant: on(3) ? 'solid' : 'dashed' });
      var hot = function (i) { return on(i) && !on(i + 1) || !on(1) && on(0); };
      var ents = D.App({ x: F.m.x, y: F.m.y, highlight: hot(1) }) + D.Docs({ x: F.d.x, y: F.d.y, count: on(1) ? 7 : null, highlight: on(4) }) +
        D.App({ x: F.ing.x, y: F.ing.y, mat: 'green', highlight: hot(2) }) + D.Table({ x: F.t.x, y: F.t.y, rows: 4, cols: 3, header: false, dim: !on(2) }) +
        D.App({ x: F.r.x, y: F.r.y, highlight: hot(3) });
      var over = name(F.m, 'make_docs.py') + name(F.d, on(4) ? 'late-fees.md' : 'rag/docs/', 'file', on(4) ? 'sand' : 'plain') + name(F.ing, 'ingest.py', null, on(2) ? 'mint' : 'plain') +
        name(F.t, 'rag/index/', 'database') + name(F.r, 'retrieve.py');
      over += rail('three files', 'ink', win(lt, L[0], L[1]));
      over += rail('7 short help docs for Acme BillPay, a fake product', 'violet', win(lt, L[1], L[2]));
      over += rail('ingest: docs in, a saved index out', 'mint', win(lt, L[2], L[3]));
      over += rail('retrieve: one question against the index', 'sand', win(lt, L[3], L[4]));
      over += rail('follow one doc: late-fees.md', 'ink', inA(lt, L[4]));
      var pk = loop(a.pts, lt, L[1], L[2], 1.2, 'mine') + loop(b.pts, lt, L[2], L[3], 1.2, 'mine') + loop(c.pts, lt, L[2] + .6, L[3], 1.2, 'mine') + loop(d.pts, lt, L[3], L[4], 1.2, 'req');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },
    cut: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(C.lf, C.ch, { variant: on(1) ? 'solid' : 'dashed' }), b = D.Connect(C.ch, C.k, { variant: on(1) ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: C.lf.x, y: C.lf.y, highlight: !on(1) }) + D.Chunker({ x: C.ch.x, y: C.ch.y, highlight: on(1) && !on(2) }) +
        (on(1) ? fade(D.Chunks({ x: C.k.x, y: C.k.y, cards: cards(4, function (i) { return { mark: on(3) ? 'ok' : null, n: i }; }) }), inA(lt, L[1] + .6)) : '');
      var over = name(C.lf, 'late-fees.md', 'file', 'sand') + name(C.ch, 'Cut at ## headings');
      over += note(C.lf.x - 6, C.lf.y - 52, '1 title · 4 sections', 'violet', inA(lt, L[0]));
      ['When a late fee applies', 'Fee amount', 'Courtesy waiver', 'Credit reporting'].forEach(function (h, i) {
        over += note(260, -60 + i * 34, i + ' · ' + h, 'plain', inA(lt, L[1] + .8 + i * .25));
      });
      over += rail('one chunk per section', 'mint', win(lt, L[1], L[2]));
      over += rail('over 800 characters: pieces with 100 characters of overlap', 'sand', win(lt, L[2], L[3]));
      over += rail('all four are short: no split', 'mint', inA(lt, L[3]));
      var pk = loop(a.pts, lt, L[0] + .4, L[2], 1.2, 'mine') + loop(b.pts, lt, L[1], L[2], 1.2, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    chunk: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var ents = D.Chunks({ x: H.k.x, y: H.k.y, cards: cards(4, function (i) { return { head: on(1), lit: i === 2, dim: i !== 2 && on(1), n: i }; }), highlight: false });
      var over = name(H.k, 'chunks.json', 'file', 'violet');
      var x0 = 150, rows = [['id: "late-fees.md#2"', on(3) ? 'sand' : 'plain'], ['source: "late-fees.md"', 'plain'], ['heading: "Courtesy waiver"', 'plain'],
        ['text: "Late fees > Courtesy waiver', on(1) ? 'violet' : 'plain'], ['You can ask us to waive one late fee every 12 months. ..."', 'plain']];
      over += note(x0, -78, '{ the third chunk }', 'ink', inA(lt, L[0]));
      rows.forEach(function (r, i) { over += note(x0, -40 + i * 32, r[0], r[1], inA(lt, L[0] + .3 + i * .2)); });
      over += rail('header line: the doc title, then the heading', 'violet', win(lt, L[1], L[2]));
      over += rail('the chunk makes sense alone', 'mint', win(lt, L[2], L[3]));
      over += rail('the id: file name + position · replace this doc later', 'sand', inA(lt, L[3]));
      return { links: '', ents: ents, packets: '', over: over };
    },
    prefix: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(X.k, X.e, { variant: 'solid' }), b = D.Connect(X.k, X.f, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.Chunks({ x: X.k.x, y: X.k.y, cards: [{ c: SEC[2], head: true, lit: true }] }) + D.Embedder({ x: X.e.x, y: X.e.y, highlight: on(0) && !on(2) }) +
        D.Form({ x: X.f.x, y: X.f.y, title: 'chunks', highlight: on(2) });
      var over = name(X.k, 'Courtesy waiver', 'file') + name(X.e, 'nomic-embed-text') + name(X.f, 'chunks.json', 'file', on(2) ? 'mint' : 'plain');
      over += note(150, -84, 'search_document: Late fees > Courtesy waiver ...', 'violet', inA(lt, L[0]));
      over += note(150, -50, 'only in the text for the model', 'sand', inA(lt, L[1]));
      over += note(150, 84, 'Late fees > Courtesy waiver ...', 'mint', inA(lt, L[2]));
      over += note(150, 118, 'saved clean, for the prompt', 'mint', inA(lt, L[2] + .3));
      var pk = loop(a.pts, lt, L[0] + .3, 99, 1.2, 'mine') + loop(b.pts, lt, L[2], 99, 1.2, 'back');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },
    embed: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(E.b, E.e, { variant: 'solid' }), b = D.Connect(E.e, E.t, { variant: on(3) ? 'solid' : 'dashed' }), c = D.Connect(E.t, E.f, { variant: on(5) ? 'dashed' : 'off', heads: 'none' });
      var ents = D.Conveyor({ x: E.b.x, y: E.b.y, cells: 6, axis: 'V', items: ['purple', 'purple', 'purple'], highlight: !on(2) }) + D.Embedder({ x: E.e.x, y: E.e.y, highlight: on(2) && !on(4) }) +
        D.Table({ x: E.t.x, y: E.t.y, rows: 6, cols: 3, header: false, hl: on(4) ? 3 : null, highlight: on(4) && !on(5), dim: !on(3) }) +
        D.Form({ x: E.f.x, y: E.f.y, title: 'chunks', rows: [{}, {}, { label: 'item 14' }, {}], dim: !on(5), highlight: on(5) });
      var over = P({ x: E.b.x + 10, y: E.b.y + 56, text: on(1) ? '27 chunks · 1 request' : 'batches of 32', tone: on(1) ? 'mint' : 'plain' }) + name(E.e, 'Embed') +
        P({ x: E.t.x + 40, y: E.t.y + 66, text: on(4) ? 'vectors.npy · row 14' : 'vectors.npy', tone: on(4) ? 'sand' : 'plain' }) + name(E.f, 'chunks.json · item 14', 'file', on(5) ? 'sand' : 'plain');
      over += rail('768 numbers per chunk', 'violet', win(lt, L[2], L[3]));
      over += rail('divide by the length: every vector has length 1', 'mint', win(lt, L[3], L[4]));
      over += rail('row 14 = item 14 · the docs are read in sorted order', 'sand', inA(lt, L[5]));
      var pk = loop(a.pts, lt, L[0] + .3, L[2], 1.1, 'mine') + loop(b.pts, lt, L[2], 99, 1.2, 'back');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    guess: function (lt, L, dur) { return mixup(lt, L, dur, false); },
    bug: function (lt, L, dur) { return mixup(lt, L, dur, true); },
    meta: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(M.m, M.r, { variant: on(3) ? 'solid' : 'dashed' }), b = D.Connect(M.r, M.e, { variant: on(3) ? 'solid' : 'dashed' }), c = D.Connect(M.r, M.h, { variant: 'off' });
      var ents = D.Table({ x: M.t.x, y: M.t.y, rows: 4, cols: 3, header: false }) +
        D.Form({ x: M.m.x, y: M.m.y, rows: [{ label: 'model', mark: on(4) ? 'ok' : '' }, { label: '768', mark: on(4) ? 'ok' : '' }, { label: 'prefixes', mark: on(4) ? 'ok' : '' }, { label: '27' }], highlight: on(0) && !on(3) }) +
        D.App({ x: M.r.x, y: M.r.y, highlight: on(4) }) + D.Embedder({ x: M.e.x, y: M.e.y, highlight: on(3) && !on(4) }) + D.Model({ x: M.h.x, y: M.h.y, mat: 'orange', dim: true });
      var over = name(M.t, 'vectors.npy', 'database') + name(M.m, 'meta.json', 'file', on(0) ? 'mint' : 'plain') + name(M.r, on(4) ? 'retrieve.py · size check' : 'retrieve.py', null, on(4) ? 'mint' : 'plain') +
        P({ x: M.e.x, y: M.e.y - 40, text: 'nomic-embed-text · 768', tone: on(3) ? 'mint' : 'plain' }) + name(M.h, 'not from the environment', null, 'plain');
      var facts = ['provider and model name', 'vector size: 768', 'both prefixes', 'number of chunks: 27'];
      facts.forEach(function (f, i) { over += note(280, -64 + i * 32, f, 'violet', inA(lt, L[2] + i * .3) * (on(3) ? .45 : 1)); });
      over += rail('a third file records what built the index', 'ink', win(lt, L[0], L[3]));
      over += rail('Read the model and the prefixes from the index, never from the environment.', 'mint', inA(lt, L[3]));
      over += rail('a mismatch stops with a clear error: rebuild', 'sand', win(lt, L[4], L[5]), 1);
      over += rail('a loud stop is better than quiet nonsense', 'ink', inA(lt, L[5]), 1);
      var pk = loop(a.pts, lt, L[3], 99, 1.2, 'msg') + loop(b.pts, lt, L[3] + .6, 99, 1.2, 'req');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },
    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var l1 = D.Connect(Z.d, Z.ch, { variant: on(1) ? 'solid' : 'dashed' }), l2 = D.Connect(Z.ch, Z.e, { variant: on(2) ? 'solid' : 'dashed' });
      var l3 = D.Connect(Z.e, Z.t, { variant: on(2) ? 'solid' : 'dashed' }), l4 = D.Connect(Z.e, Z.m, { variant: on(2) ? 'solid' : 'dashed' });
      var ents = D.Docs({ x: Z.d.x, y: Z.d.y, count: 7, highlight: on(1) && !on(2) }) + D.Chunker({ x: Z.ch.x, y: Z.ch.y, highlight: on(1) && !on(2) }) +
        D.Embedder({ x: Z.e.x, y: Z.e.y, highlight: on(2) && !on(3) }) + D.Table({ x: Z.t.x, y: Z.t.y, rows: 4, cols: 3, header: false, highlight: on(3) }) +
        D.Form({ x: Z.m.x, y: Z.m.y, highlight: on(3) }) + D.Chunks({ x: Z.k.x, y: Z.k.y, cards: cards(3, function () { return { head: true }; }), highlight: on(3) });
      var over = name(Z.d, 'Load', 'file', on(1) ? 'mint' : 'plain') + name(Z.ch, 'Cut · header · prefix', null, on(1) ? 'mint' : 'plain') + name(Z.e, 'Embed · normalize', null, on(2) ? 'mint' : 'plain') +
        P({ x: Z.t.x, y: Z.t.y - 34, text: 'vectors.npy', tone: on(2) ? 'mint' : 'plain' }) + name(Z.m, 'meta.json', 'file', on(2) ? 'mint' : 'plain') + name(Z.k, 'chunks.json', 'file', on(2) ? 'mint' : 'plain');
      over += rail('the index at the back of the book', 'violet', win(lt, L[0], L[3]));
      over += rail('three files, built once · and again after every doc edit', 'mint', inA(lt, L[3]));
      var pk = loop(l1.pts, lt, L[1], 99, 1.2, 'mine') + loop(l2.pts, lt, L[1] + .5, 99, 1.2, 'mine') + loop(l3.pts, lt, L[2], 99, 1.2, 'back') + loop(l4.pts, lt, L[2] + .4, 99, 1.2, 'msg');
      return { links: l1.svg + l2.svg + l3.svg + l4.svg, ents: ents, packets: pk, over: over };
    }
  };

  // guess and bug: the question goes through another model than the one that built the index
  function mixup(lt, L, dur, bug) {
    var on = function (i) { return lt >= L[i]; };
    var stop = bug && on(1) && !on(2), noise = bug && on(2);
    var a = D.Connect(Q.you, Q.r, { variant: 'solid' }), b = D.Connect(Q.r, Q.h, { variant: 'solid' }), c = D.Connect(Q.h, Q.t, { variant: stop ? 'off' : 'solid' });
    var d = D.Connect(Q.t, Q.d, { variant: bug && on(4) ? 'solid' : 'off' });
    var ents = D.Person({ x: Q.you.x, y: Q.you.y }) + D.App({ x: Q.r.x, y: Q.r.y }) + D.Model({ x: Q.h.x, y: Q.h.y, mat: 'orange', highlight: !bug && on(1) || noise && !on(3) }) +
      D.Table({ x: Q.t.x, y: Q.t.y, rows: 4, cols: 3, header: false, status: noise && on(3) ? ['bad', 'ok', 'bad', 'bad'] : null, highlight: stop }) +
      (bug && on(4) ? fade(D.Docs({ x: Q.d.x, y: Q.d.y, highlight: true }), inA(lt, L[4])) : '');
    var over = name(Q.you, 'Question', 'user') + name(Q.r, 'retrieve.py') + P({ x: Q.t.x, y: Q.t.y - 34, text: 'index · 768', icon: 'database', tone: 'plain' });
    var pk = loop(a.pts, lt, .3, 99, 1.2, 'req') + loop(b.pts, lt, .9, 99, 1.2, 'req');
    if (!bug) {
      over += name(Q.h, on(1) ? 'Hosted model' : 'Model', null, on(1) ? 'sand' : 'plain');
      over += rail('one setting changes', 'ink', win(lt, L[1], L[2]));
      over += rail('the index stays · questions use the hosted model', 'sand', win(lt, L[2], L[3]));
      over += rail('What happens?', 'ink', inA(lt, L[3]));
      if (lt >= L[4] - .2) { var left = Math.max(0, Math.ceil(dur - 1.2 - lt)); over += P({ x: Q.t.x, y: Q.t.y - 68, text: '?', tone: 'sand' }); if (left > 0) over += P({ x: 300, y: -118, text: 'pause and guess · ' + left, tone: 'sand' }); }
      pk += loop(c.pts, lt, L[2], 99, 1.2, 'req');
    } else {
      over += name(Q.h, noise ? 'Another model · 768' : 'Hosted model · 1,536', null, 'danger');
      over += rail('1,536 numbers against 768', 'danger', win(lt, L[0], L[1]));
      if (stop) over += note(Q.t.x, Q.t.y - 68, 'ValueError: rebuild the index', 'danger', inA(lt, L[1]));
      over += rail('an error: the lucky case', 'sand', win(lt, L[1], L[2]));
      over += rail('the same size: nothing crashes', 'sand', win(lt, L[2], L[3]));
      over += rail('each model lays out meaning its own way: the scores are noise', 'danger', win(lt, L[3], L[4]));
      if (on(4)) over += fade(name(Q.d, 'the wrong page', 'file', 'danger'), inA(lt, L[4])) + rail('the wrong page, and it sounds sure', 'danger', inA(lt, L[4]));
      if (!stop) pk += loop(c.pts, lt, bug && on(2) ? L[2] : 0, 99, 1.2, noise ? 'poison' : 'req');
      if (on(4)) pk += loop(d.pts, lt, L[4], 99, 1.2, 'poison');
    }
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L, s.end - s.start);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'meta' ? '<div class="big" style="top:22px;font-size:30px"><span style="padding:2px 8px;border-radius:8px;' + (lt >= L[0] + .3 ? 'background:var(--green)' : 'opacity:.45') + '">meta.json</span></div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

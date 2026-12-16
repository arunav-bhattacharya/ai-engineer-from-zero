/* House 3D frames for "Inside retrieval: closeness and top-k" (w01d4-retrieval).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a music app and its list of songs like this one: each song gets a few scores, and songs with close
   scores sit close on a map. The map is the library's MeaningMap; the scores are an Odds chart with no percents. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Inside the librarian', words: 'Keywords', songs: 'Songs like this one', index: 'Before anyone asks', arrows: 'Arrows', guess: 'Make a guess', topk: 'Top-k', limits: 'Where it breaks', moral: 'The moral' };
  var cl = function (x) { return Math.max(0, Math.min(1, x)); };
  var ease = function (x) { x = cl(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  function fade(svg, a) { return a <= 0 ? '' : (a >= 1 ? svg : '<g opacity="' + a.toFixed(3) + '">' + svg + '</g>'); }
  function ride(pts, lt, t0, dur, kind, back) {
    var f = (lt - t0) / dur; if (f < 0 || f > 1) return '';
    var p = G.pathAt(pts, back ? 1 - ease(f) : ease(f)); return K({ x: p[0], y: p[1], kind: kind });
  }
  function name(o, text, icon, tone) { return P({ x: o.x, y: G.under(o), text: text, icon: icon, tone: tone || 'plain' }); }
  function rail(text, tone, a) { return fade(P({ x: 0, y: -184, text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  function pill(x, y, text, tone, a, icon) { return fade(P({ x: x, y: y, text: text, tone: tone, icon: icon }), a); }
  function chat(x, y, text, tone, a) { return fade(Say({ x: x, y: y, text: text, tone: tone, tail: 'bl', max: 300 }), a); }
  var ORANGE = '#f08a3c', GREEN = '#5fae58', BLUE = '#4b8fd6', GREY = '#9a948a', RED = '#d9534f';

  // layouts (top-face centres on grid nodes)
  var A = { cust: G.person(-252, -14), lib: G.person(-112, 56), shelf: G.shelf(28, -14) };          // customer -U(10)-> librarian -V(10)-> the docs
  var Kw = { cust: G.person(-308, -56), lens: G.lens(-168, 14), cards: G.chunks(28, -84, 3) };       // customer -U(10)-> keyword search -V(14)-> the docs
  var Sg = { you: G.person(-294, -21), odds: G.odds(-126, 49, 3, 3), map: G.meaningMap(140, 14, 56) };
  var Ix = { docs: G.docs(-308, -28), cut: G.chunker(-168, 42), emb: G.embedder(-28, -28), db: G.vdb(112, 42) };  // U, V, U
  var Ar = { emb: G.embedder(-280, -56), map: G.meaningMap(56, 28, 84) };
  var Gs = { cards: G.chunks(-196, 56, 4), pod: G.podium(56, -70) };                                // the chunks -V(18)-> the ranking
  var Tk = { fun: G.funnel(-238, -7), form: G.form(-98, 63), llm: G.model(42, -7) };                 // top-k -U(10)-> one prompt -V(10)-> the model
  var Lm = { map: G.meaningMap(-154, 21, 56), win: G.budget(140, -7, 8) };
  var Mo = { emb: G.embedder(-280, -28), db: G.vdb(-140, 42), fun: G.funnel(0, -28), llm: G.model(140, 42) };  // U, V, U

  var S = {
    ask: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(A.cust, A.lib, {}), b = D.Connect(A.lib, A.shelf, {});
      var ents = D.Person({ x: A.cust.x, y: A.cust.y, role: 'customer', face: 'right' }) +
        D.Person({ x: A.lib.x, y: A.lib.y, role: 'librarian', face: 'right', highlight: on(0) && !on(1) }) +
        D.Shelf({ x: A.shelf.x, y: A.shelf.y, highlight: on(2) && !on(3) });
      var over = name(A.cust, 'A customer', 'user') + name(A.lib, 'The librarian = the search', 'user', 'violet') + name(A.shelf, 'Your docs', 'file');
      over += chat(-210, -112, 'I was charged twice. When do I get my money back?', 'ask', inA(lt, L[1] + .3));
      over += pill(190, -120, 'Refund doc: “a duplicate payment is refunded”', 'plain', inA(lt, L[2] + .4), 'file');
      over += pill(190, -88, 'no “charged twice” in it', 'danger', inA(lt, L[2] + 3), 'x');
      over += rail('So how does a search find that doc?', 'ink', inA(lt, L[3]));
      var pk = ride(a.pts, lt, L[1] + 1.2, 1.2, 'req') + ride(b.pts, lt, L[3] + .4, 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    words: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Kw.cust, Kw.lens, {}), b = D.Connect(Kw.lens, Kw.cards, {});
      var miss = lt >= L[1] + 1.6;
      var cards = [{ c: 'green', n: 1, mark: miss ? 'bad' : undefined }, { c: 'blue', n: 2, mark: miss ? 'bad' : undefined }, { c: 'orange', n: 3, mark: miss ? 'bad' : undefined }];
      var ents = D.Person({ x: Kw.cust.x, y: Kw.cust.y, role: 'customer', face: 'right' }) + D.Lens({ x: Kw.lens.x, y: Kw.lens.y, highlight: on(0) && !on(2) }) +
        D.Chunks({ x: Kw.cards.x, y: Kw.cards.y, cards: cards });
      var over = name(Kw.cust, 'A customer', 'user') + name(Kw.lens, 'Keyword search', 'eye') + name(Kw.cards, 'Refund · late fee · cutoff', 'file');
      over += chat(-310, -150, 'charged twice', 'ask', inA(lt, L[0] + .8));
      over += pill(200, 40, 'the refund doc: no word in common', 'danger', inA(lt, L[1] + 1.8), 'x');
      over += pill(200, 72, 'so it does not match', 'danger', inA(lt, L[1] + 3.2));
      over += pill(200, 120, 'customers rarely use your words', 'sand', inA(lt, L[2] + .3));
      over += rail('The wish: a search that matches what the words mean', 'mint', inA(lt, L[2] + 2.8));
      var pk = ride(a.pts, lt, L[0] + 1.2, 1.1, 'req') + ride(b.pts, lt, L[1] + .3, 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    songs: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var pts = [{ u: 24, v: 28, color: ORANGE, label: 'this song', tx: 40, ty: -6, hi: on(0) && !on(2) }];
      if (lt >= L[1] + 1.5) pts.push({ u: 44, v: 10, color: GREEN, label: 'song A', tx: 36, ty: 10 }, { u: 8, v: 40, color: GREEN, label: 'song B', tx: -30 });
      if (lt >= L[1] + 3.5) pts.push({ u: -34, v: -30, color: GREY, label: 'song C', tx: -10, dim: true });
      var ents = D.Person({ x: Sg.you.x, y: Sg.you.y, role: 'person', hold: 'phone', face: 'right' }) +
        fade(D.Odds({ x: Sg.odds.x, y: Sg.odds.y, gap: 3, max: 70, pct: false, bars: [{ label: 'energy', p: .8, t: '' }, { label: 'mood', p: .55, t: '' }, { label: 'tempo', p: .7, t: '' }], highlight: on(1) && !on(2) }), inA(lt, L[1])) +
        D.MeaningMap({ x: Sg.map.x, y: Sg.map.y, s: 56, points: pts, highlight: on(2) && !on(3) });
      var over = name(Sg.you, 'You', 'user') + fade(name(Sg.odds, 'One song: a few scores'), inA(lt, L[1])) + name(Sg.map, 'Close scores sit close');
      over += chat(-280, -150, 'More songs like this one', 'ask', inA(lt, L[0] + .6));
      over += pill(200, -150, 'a song = a chunk of your docs', 'violet', inA(lt, L[2] + .6));
      over += pill(200, -118, 'its scores = its embedding', 'violet', inA(lt, L[2] + 2.6));
      over += pill(200, -86, 'songs like this one = the closest chunks', 'violet', inA(lt, L[2] + 4.4));
      over += pill(170, 160, 'a real embedding: 768 scores', 'mint', inA(lt, L[3] + .3));
      over += pill(170, 192, 'from a model such as nomic-embed-text', 'plain', inA(lt, L[3] + 2.2));
      return { links: '', ents: ents, packets: '', over: over };
    },

    index: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Ix.docs, Ix.cut, {}), b = D.Connect(Ix.cut, Ix.emb, {}), c = D.Connect(Ix.emb, Ix.db, {});
      var ents = D.Docs({ x: Ix.docs.x, y: Ix.docs.y, count: 3, highlight: on(1) && lt < L[1] + 2 }) + D.Chunker({ x: Ix.cut.x, y: Ix.cut.y, highlight: lt >= L[1] + 2 && !on(2) }) +
        D.Embedder({ x: Ix.emb.x, y: Ix.emb.y, highlight: on(2) && lt < L[2] + 2.5 }) + D.VectorDB({ x: Ix.db.x, y: Ix.db.y, highlight: lt >= L[2] + 2.5 && !on(3) });
      var over = name(Ix.docs, 'Your docs', 'file') + name(Ix.cut, 'Split') + name(Ix.emb, 'Embed') + name(Ix.db, 'Vector database', 'server');
      over += rail('Before anyone asks: the preparation', 'ink', inA(lt, L[0]));
      over += pill(-224, -150, 'load the docs: markdown, PDFs', 'plain', inA(lt, L[1] + .3));
      over += pill(-224, -118, 'chunks: a few hundred tokens, one idea each', 'sand', inA(lt, L[1] + 2.4));
      over += pill(214, -150, 'each chunk → 768 numbers', 'violet', inA(lt, L[2] + .6));
      over += pill(214, -118, 'store both: Postgres + pgvector', 'violet', inA(lt, L[2] + 3.4));
      over += pill(-14, 176, 'one set of scores for 30 pages blurs every topic', 'danger', inA(lt, L[3] + 1.2), 'x');
      var pk = ride(a.pts, lt, L[1] + .6, 1.3, 'msg') + ride(b.pts, lt, L[1] + 2.6, 1.3, 'msg') + ride(b.pts, lt, L[2] + .2, 1.1, 'msg') + ride(c.pts, lt, L[2] + 2.2, 1.3, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    arrows: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var pts = [{ u: 50, v: 13, color: GREEN, label: 'refund chunk', tx: -44, ty: 6 }, { u: 9, v: 76, color: BLUE, label: 'fee chunk', tx: -10 }];
      if (lt >= L[0] + 1.6) pts.push({ u: 76, v: 8, color: ORANGE, label: 'question', tx: 34, hi: !on(2) });
      var q = pts.length - 1, ang = null;
      if (on(2) && !on(3)) ang = [q, 0]; else if (on(3)) ang = [q, 1];
      var ents = D.Embedder({ x: Ar.emb.x, y: Ar.emb.y, highlight: on(0) && !on(1) }) +
        D.MeaningMap({ x: Ar.map.x, y: Ar.map.y, s: 84, points: pts, arrows: lt >= L[1] ? pts.map(function (p, i) { return i; }) : [], angle: ang });
      var over = name(Ar.emb, 'The same model') + name(Ar.map, 'Each list of scores as an arrow');
      over += chat(-200, -150, 'I was charged twice. When do I get my money back?', 'ask', inA(lt, L[0] + .3) * (on(1) ? 0 : 1));
      over += pill(-250, 60, 'cosine similarity: compares direction', 'violet', inA(lt, L[1] + 2.5));
      over += pill(-250, 92, 'a small angle: a high score', 'plain', inA(lt, L[1] + 4.5));
      over += pill(250, -150, 'question · refund chunk ≈ 0.99', 'mint', inA(lt, L[2] + 3), 'check');
      over += pill(250, -118, 'question · fee chunk ≈ 0.22', 'sand', inA(lt, L[3] + 1.2));
      over += pill(250, 180, 'example: two numbers per arrow', 'plain', inA(lt, L[2] + .6));
      return { links: '', ents: ents, packets: '', over: over };
    },

    guess: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Gs.cards, Gs.pod, {});
      var cards = [{ c: 'blue', n: 1 }, { c: 'orange', n: 2 }, { c: 'green', n: 3, lit: on(2), mark: on(2) ? 'ok' : undefined }, { c: 'blue', n: 4 }];
      var ents = D.Chunks({ x: Gs.cards.x, y: Gs.cards.y, cards: cards, highlight: on(0) && !on(1) }) + D.Podium({ x: Gs.pod.x, y: Gs.pod.y, highlight: on(2) && !on(3) });
      var over = name(Gs.cards, 'Every chunk, scored', 'file') + name(Gs.pod, 'Sorted by score');
      over += rail('Does the refund doc still win? Pause, and make a guess.', 'ink', inA(lt, L[1] + .3) * (on(2) ? 0 : 1));
      over += pill(240, 0, '1st: the refund doc, 0.71', 'mint', inA(lt, L[2] + .3), 'check');
      over += pill(240, 32, 'no “charged twice” in it', 'plain', inA(lt, L[2] + 2));
      over += pill(240, 80, 'search by meaning', 'violet', inA(lt, L[3] + .2));
      var pk = ride(a.pts, lt, L[0] + .6, 1.4, 'msg');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    topk: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Tk.fun, Tk.form, {}), b = D.Connect(Tk.form, Tk.llm, {});
      var ents = D.Funnel({ x: Tk.fun.x, y: Tk.fun.y, in: 7, out: 3, highlight: on(0) && !on(1) }) +
        D.Form({ x: Tk.form.x, y: Tk.form.y, title: 'prompt', rows: [{ label: 'rules' }, { label: 'chunk' }, { label: 'chunk' }, { label: 'question' }], highlight: on(1) && !on(2) }) +
        D.Model({ x: Tk.llm.x, y: Tk.llm.y, highlight: on(2) });
      var over = name(Tk.fun, 'Keep the top few') + name(Tk.form, 'One prompt', 'file') + name(Tk.llm, 'The model', 'zap');
      over += pill(220, -150, 'top-k: how many chunks you keep', 'violet', inA(lt, L[0] + 1.6));
      over += pill(220, -118, '3 to 5: a common start', 'sand', inA(lt, L[0] + 3.2));
      over += pill(-200, 176, 'the chunks and the question, below your instructions', 'plain', inA(lt, L[1] + .4));
      over += pill(200, 110, 'answer only from the chunks,', 'mint', inA(lt, L[2] + .6));
      over += pill(200, 142, 'or say “I do not know”', 'mint', inA(lt, L[2] + 1.8));
      var pk = ride(a.pts, lt, L[1] + .3, 1.2, 'msg') + ride(b.pts, lt, L[2] + .3, 1.2, 'req');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    limits: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var pts = [{ u: 40, v: 14, color: GREEN, label: 'good', tx: 26, hi: on(1) && !on(2) }, { u: 34, v: 24, color: RED, label: 'bad', tx: -22, hi: on(1) && !on(2) }, { u: -30, v: 30, color: GREY, label: 'refund', dim: true }];
      var parts = [{ n: 2, label: 'rules', mat: 'purple' }, { n: 2, label: 'chunk', mat: 'blue' }, { n: 2, label: 'chunk', mat: 'blue' }, { n: 2, label: 'chunk', mat: 'blue' }, { n: 2, label: 'chunk', mat: 'blue' }, { n: 2, label: 'chunk', mat: 'blue' }];
      var ents = D.MeaningMap({ x: Lm.map.x, y: Lm.map.y, s: 56, points: pts, arrows: on(1) ? [0, 1] : [], angle: on(1) && !on(2) ? [0, 1] : null }) +
        fade(D.Budget({ x: Lm.win.x, y: Lm.win.y, cap: 8, parts: parts, highlight: on(4) }), inA(lt, L[4]));
      var over = name(Lm.map, 'How people use words') + fade(name(Lm.win, '4k default: Calling a model from code', 'file', 'sand'), inA(lt, L[4]));
      over += pill(-170, -150, 'embeddings: how people use words', 'violet', inA(lt, L[0] + .8));
      over += pill(-170, -118, 'close to meaning, still a different thing', 'sand', inA(lt, L[0] + 3.4));
      over += pill(-170, 150, '“good” and “bad”: close arrows', 'danger', inA(lt, L[1] + 1.4), 'x');
      over += pill(214, -150, 'big chunk: noise, more tokens', 'sand', inA(lt, L[2] + 2.2));
      over += pill(214, -118, 'small chunk: loses the sentence with its rule', 'sand', inA(lt, L[2] + 4.2));
      over += pill(214, -86, 'never mix embedding models', 'danger', inA(lt, L[3] + 1.2), 'x');
      over += pill(200, 160, 'under 24 GB, llamacpp: the overflow is cut, no warning', 'danger', inA(lt, L[4] + 3.4));
      return { links: '', ents: ents, packets: '', over: over };
    },

    moral: function (lt, L) {
      var on = function (i) { return lt >= L[i]; };
      var a = D.Connect(Mo.emb, Mo.db, {}), b = D.Connect(Mo.db, Mo.fun, {}), c = D.Connect(Mo.fun, Mo.llm, {});
      var ents = D.Embedder({ x: Mo.emb.x, y: Mo.emb.y, highlight: on(1) && lt < L[1] + 1.6 }) + D.VectorDB({ x: Mo.db.x, y: Mo.db.y, highlight: lt >= L[1] + 1.6 && lt < L[1] + 3.2 }) +
        D.Funnel({ x: Mo.fun.x, y: Mo.fun.y, in: 7, out: 3, highlight: lt >= L[1] + 3.2 && !on(2) }) + D.Model({ x: Mo.llm.x, y: Mo.llm.y });
      var over = name(Mo.emb, '1 · embed the question') + name(Mo.db, '2 · score every chunk') + name(Mo.fun, '3 · keep the top few') + name(Mo.llm, 'The model', 'zap');
      over += rail('How does it find a doc that never says “charged twice”?', 'ink', inA(lt, L[0]));
      over += pill(0, 176, 'the librarian: a sort by closeness, then a top-k cut', 'violet', inA(lt, L[2] + .4));
      over += pill(0, 208, 'next: when the right page never arrives', 'sand', inA(lt, L[3] + .3));
      var pk = ride(a.pts, lt, L[1] + .3, 1.2, 'req') + ride(b.pts, lt, L[1] + 1.8, 1.2, 'msg') + ride(c.pts, lt, L[1] + 3.4, 1.2, 'msg');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; });
    var spec = S[s.id](lt, L);
    var a = cl(lt / .5) * cl((s.end - t) / .45);
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = '';
    if (s.id === 'arrows' && lt >= L[1] + .6 && lt < L[2]) big = 'Cosine similarity';
    if (s.id === 'topk' && lt >= L[0] + .4 && lt < L[1]) big = 'Top-k';
    var ba = big ? cl((lt - (s.id === 'arrows' ? L[1] + .6 : L[0] + .4)) / .4) : 0;
    document.getElementById('big').innerHTML = big ? '<div class="big" style="top:30px;font-size:34px;opacity:' + ba.toFixed(2) + '">' + big + '</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

/* House 3D frames for "BM25: exact words, rare words weigh more" (w06d1-bm25).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   Same cast as the first video of Hybrid search: clerk 1 (a librarian) is keyword search, the lens reads exact words, the vector store is clerk 2. The analogies are a phone book (a rare surname matches once) and a postcard against a thick manual (one mention means more in a short chunk). The blind spots use one diamond: the question fans out to both searches. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The first clerk', tokens: 'Split, then match', phone: 'A phone book', idf: 'Rare words weigh more', repeats: 'Repeats help less', length: 'A postcard and a manual', cheap: 'Cheap, if you tokenize', blind: 'Opposite mistakes', moral: 'The moral' };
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


  // clerk 1 -(U)-> the lens -(V)-> the chunks
  var Ck = { clerk: G.person(-252, -14), lens: G.lens(-112, 56), docs: G.docs(28, -14) };
  // the question -(U)-> the splitter -(V)-> the chunks as rows
  var Tk = { q: G.person(-252, -14), tok: G.chunker(-112, 56), tab: G.table(28, -14, 5, 2) };
  // a caller -(U)-> the phone book -(V)-> the matches
  var Ph = { caller: G.person(-252, -14), book: G.ledger(-112, 56), hit: G.docs(28, -14) };
  // the chunks -(U)-> the weights
  var Wt = { docs: G.docs(-252, -14), odds: G.odds(-84, 70, 3, 3) };
  // a chunk -(U)-> knob k1 -(V)-> the score
  var Rp = { doc: G.docs(-252, -14), knob: G.gauge(-112, 56), coins: G.coins(28, -14, 2) };
  // a postcard -(U)-> the scales <-(V)- a thick manual; the scales -(V)-> knob b
  var Ln = { post: G.photo(-252, -14), book: G.docs(-252, 126), sc: G.scales(-112, 56), knob: G.gauge(28, -14) };
  // the question -(V)-> keyword search, -(U)-> vector search; both -> the answer
  var Dm = { q: G.person(-252, 56), kw: G.lens(-112, -14), vec: G.vdb(-112, 126), out: G.docs(28, 56) };

  function diamond(lt, o) {
    var a = D.Connect(Dm.q, Dm.kw, {}), b = D.Connect(Dm.q, Dm.vec, {}), c = D.Connect(Dm.kw, Dm.out, { variant: o.kwOff ? 'dashed' : undefined }),
      d = D.Connect(Dm.vec, Dm.out, { variant: o.vecOff ? 'dashed' : undefined });
    var ents = D.Person({ x: Dm.q.x, y: Dm.q.y, role: 'customer', face: 'right' }) + D.Lens({ x: Dm.kw.x, y: Dm.kw.y, highlight: o.hi === 'kw' }) +
      D.VectorDB({ x: Dm.vec.x, y: Dm.vec.y, highlight: o.hi === 'vec' }) + D.Docs({ x: Dm.out.x, y: Dm.out.y, highlight: o.hi === 'out' });
    var over = name(Dm.q, o.q || 'A question', 'user') + P({ x: Dm.kw.x, y: Dm.kw.y - 44, text: 'Keyword search', tone: 'plain' }) + name(Dm.vec, 'Vector search', 'database') + name(Dm.out, o.out || 'The chunks');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, .3, 99, 1.3, 'req') + (o.kwOff ? '' : loop(c.pts, lt, 1, 99, 1.3, 'msg', false, 'rect')) +
      (o.vecOff ? '' : loop(d.pts, lt, 1, 99, 1.3, 'msg', false, 'rect'));
    return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ck.clerk, Ck.lens, {}), b = D.Connect(Ck.lens, Ck.docs, {});
      var ents = D.Person({ x: Ck.clerk.x, y: Ck.clerk.y, role: 'librarian', face: 'right', highlight: lt < L[1] }) + D.Lens({ x: Ck.lens.x, y: Ck.lens.y, highlight: lt >= L[1] }) +
        D.Docs({ x: Ck.docs.x, y: Ck.docs.y });
      var over = name(Ck.clerk, 'Clerk 1', 'user') + name(Ck.lens, 'Keyword search') + name(Ck.docs, 'The chunks');
      over += col(0, 'before we merge the lists', 'plain', inA(lt, f(0, .15)));
      over += col(1, 'clerk 1: letter by letter', 'violet', inA(lt, f(0, .5)));
      over += col(2, 'clerk 1: keyword search', 'violet', inA(lt, f(0, .85)));
      over += col(4, 'question words, chunk words', 'sand', inA(lt, f(1, .3)));
      over += col(5, 'the classic formula: BM25', 'mint', inA(lt, f(1, .75)), 'check');
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    tokens: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, match = lt >= L[1];
      var a = D.Connect(Tk.q, Tk.tok, {}), b = D.Connect(Tk.tok, Tk.tab, {});
      var ents = D.Person({ x: Tk.q.x, y: Tk.q.y, role: 'customer', face: 'right' }) + D.Chunker({ x: Tk.tok.x, y: Tk.tok.y, highlight: !match }) +
        D.Table({ x: Tk.tab.x, y: Tk.tab.y, rows: 5, cols: 2, hl: match ? [2] : [], highlight: match });
      var over = name(Tk.q, 'What does R03 mean?', 'user') + name(Tk.tok, 'Split, drop common words') + name(Tk.tab, 'Chunks');
      over += col(0, 'split into words', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'drop the common ones', 'sand', inA(lt, f(0, .45)));
      over += col(2, 'left: r03, mean', 'violet', inA(lt, f(0, .8)));
      over += col(4, 'check each chunk', 'plain', inA(lt, f(1, .1)));
      over += col(5, 'one chunk has r03', 'mint', inA(lt, f(1, .4)), 'check');
      over += col(6, 'the rest: nothing for it', 'sand', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'req') + (match ? loop(b.pts, lt, L[1], 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    phone: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, rare = lt >= f(0, .45), map = lt >= f(1, .25);
      var a = D.Connect(Ph.caller, Ph.book, {}), b = D.Connect(Ph.book, Ph.hit, {});
      var ents = D.Person({ x: Ph.caller.x, y: Ph.caller.y, role: 'person', face: 'right' }) + D.Ledger({ x: Ph.book.x, y: Ph.book.y, rows: 8, highlight: map }) +
        D.Docs({ x: Ph.hit.x, y: Ph.hit.y, count: rare ? 1 : 312, highlight: rare && !map });
      var over = name(Ph.caller, map ? 'A question word' : (rare ? 'A rare surname' : 'Smith'), 'user') + name(Ph.book, map ? 'The chunks' : 'The phone book') +
        name(Ph.hit, rare ? 'One entry' : 'Hundreds of entries');
      over += col(0, 'Smith: hundreds match', 'sand', inA(lt, f(0, .2)));
      over += col(1, 'a rare name: one match', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(2, 'one match says a lot', 'mint', inA(lt, f(0, .85)));
      over += col(4, 'phone book: your chunks', 'violet', inA(lt, f(1, .3)));
      over += col(5, 'a name: a question word', 'violet', inA(lt, f(1, .55)));
      over += col(6, 'rare name: high weight', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    idf: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, k = lt < f(1, .3) ? 0 : lt < f(1, .6) ? 1 : 3;
      var BARS = [{ label: 'payment', p: .22 }, { label: 'returned', p: .73 }, { label: 'r03', p: 1 }];
      var a = D.Connect(Wt.docs, Wt.odds, {});
      var ents = D.Docs({ x: Wt.docs.x, y: Wt.docs.y, highlight: lt < L[1] }) +
        D.Odds({ x: Wt.odds.x, y: Wt.odds.y, gap: 3, max: 120, pct: false, bars: BARS.slice(0, k), pick: k === 3 ? 2 : null, highlight: lt >= L[1] });
      var over = name(Wt.docs, 'Help center docs', 'file') + P({ x: Wt.odds.x + 70, y: Wt.odds.y + 62, text: 'IDF weight per word', tone: 'plain' });
      over += col(0, 'IDF: inverse document freq.', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'few chunks: high weight', 'mint', inA(lt, f(0, .7)), 'check');
      over += col(3, 'payment: 0.69', 'sand', inA(lt, f(1, .15)));
      over += col(4, 'returned: 2.30', 'plain', inA(lt, f(1, .45)));
      over += col(5, 'r03: 3.15', 'mint', inA(lt, f(1, .75)), 'check');
      var pk = loop(a.pts, lt, .4, 99, 1.4, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    repeats: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var n = Math.max(0, Math.min(8, Math.floor((lt - L[0]) / 1.1))), h = [0, 2, 3.4, 4.2, 4.7, 5, 5.2, 5.3, 5.4][n];
      var a = D.Connect(Rp.doc, Rp.knob, {}), b = D.Connect(Rp.knob, Rp.coins, {});
      var ents = D.Docs({ x: Rp.doc.x, y: Rp.doc.y, count: Math.max(1, n) }) + D.Gauge({ x: Rp.knob.x, y: Rp.knob.y, value: .45, highlight: lt >= f(1, .7) }) +
        D.Coins({ x: Rp.coins.x, y: Rp.coins.y, stacks: [Math.round(h), Math.max(0, Math.round(h) - 2)], highlight: lt >= L[1] && lt < f(1, .7) });
      var over = name(Rp.doc, 'Mentions in a chunk', 'file') + name(Rp.knob, 'Knob k1') + name(Rp.coins, 'The score');
      over += col(0, 'each mention adds less', 'sand', inA(lt, f(0, .4)));
      over += col(2, 'the first few: a lot', 'mint', inA(lt, f(1, .1)), 'check');
      over += col(3, 'later ones: a little', 'plain', inA(lt, f(1, .3)));
      over += col(4, '10 mentions: just above 3', 'violet', inA(lt, f(1, .5)));
      over += col(6, 'k1: how fast it flattens', 'violet', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    length: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, tip = lt >= L[1], knob = lt >= f(1, .6);
      var a = D.Connect(Ln.post, Ln.sc, {}), b = D.Connect(Ln.book, Ln.sc, {}), c = D.Connect(Ln.sc, Ln.knob, { variant: knob ? undefined : 'dashed' });
      var ents = D.Photo({ x: Ln.post.x, y: Ln.post.y, mat: 'blue', highlight: lt < L[1] }) + D.Docs({ x: Ln.book.x, y: Ln.book.y, count: 40 }) +
        D.Scales({ x: Ln.sc.x, y: Ln.sc.y, tilt: tip ? -1 : 0, left: 'blue', right: 'blue', highlight: tip && !knob }) + D.Gauge({ x: Ln.knob.x, y: Ln.knob.y, value: .75, highlight: knob });
      var over = name(Ln.post, 'A postcard: AutoPay once', 'file') + name(Ln.book, 'A thick manual: once', 'file') + name(Ln.sc, 'The score') + name(Ln.knob, 'Knob b');
      over += col(0, 'one mention each', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'the postcard: about it', 'mint', inA(lt, f(0, .6)), 'check');
      over += col(2, 'the manual: passes by', 'sand', inA(lt, f(0, .85)));
      over += col(4, 'long chunk: scaled down', 'violet', inA(lt, f(1, .3)));
      over += col(5, 'b: how much length counts', 'violet', inA(lt, f(1, .75)));
      over += col(7, 'k1 = 1.2, b = 0.75', 'plain', inA(lt, f(2, .3)));
      over += col(8, 'leave them alone at first', 'mint', inA(lt, f(2, .75)), 'check');
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.6, 'msg', false, 'rect') + (knob ? loop(c.pts, lt, f(1, .6), 99, 1.3, 'mine', false, 'rect') : '');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    cheap: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Tk.q, Tk.tok, {}), b = D.Connect(Tk.tok, Tk.tab, {});
      var ents = D.Person({ x: Tk.q.x, y: Tk.q.y, role: 'engineer', face: 'right' }) + D.Chunker({ x: Tk.tok.x, y: Tk.tok.y, highlight: lt < L[1] }) +
        D.Table({ x: Tk.tab.x, y: Tk.tab.y, rows: 5, cols: 2, hl: [2], highlight: lt >= L[1] });
      var over = name(Tk.q, 'Your code', 'user') + name(Tk.tok, 'One tokenizer') + name(Tk.tab, 'BM25 in memory');
      over += col(0, 'lowercase, strip punctuation', 'violet', inA(lt, f(0, .3)));
      over += col(1, '"AutoPay," = "autopay"', 'mint', inA(lt, f(0, .6)), 'check');
      over += col(2, 'same for chunks, questions', 'sand', inA(lt, f(0, .85)));
      over += col(4, 'no model, no GPU, no training', 'mint', inA(lt, f(1, .3)), 'check');
      over += col(5, 'about 20 lines of Python', 'plain', inA(lt, f(1, .75)));
      over += col(7, 'real corpus: bm25s', 'violet', inA(lt, f(2, .3)), 'file');
      over += col(8, 'rank-bm25: far slower', 'sand', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, .4, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    blind: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, bounced = lt >= L[1] && lt < L[2];
      var r = diamond(lt, { hi: lt < L[1] ? 'kw' : bounced ? 'vec' : 'out', kwOff: bounced, q: bounced ? 'My payment bounced' : 'What does R03 mean?' });
      r.over += col(0, 'R03: keyword finds it', 'mint', inA(lt, f(0, .45)), 'check');
      r.over += col(1, 'vectors: rank 3', 'sand', inA(lt, f(0, .8)));
      r.over += col(3, '"bounced": no shared word', 'danger', inA(lt, f(1, .25)));
      r.over += col(4, 'vectors: the meaning', 'mint', inA(lt, f(1, .45)), 'check');
      r.over += col(5, 'a typo breaks BM25 too', 'danger', inA(lt, f(1, .8)));
      r.over += col(7, 'both: cheap next to the LLM', 'plain', inA(lt, f(2, .3)));
      r.over += col(8, 'run both: each covers one', 'violet', inA(lt, f(2, .75)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = diamond(lt, { hi: lt < L[1] ? 'kw' : 'out', out: lt >= L[1] ? 'Two lists to merge' : null });
      r.over += col(0, 'BM25: exact words', 'mint', inA(lt, f(0, .2)), 'check');
      r.over += col(1, 'rare words weigh more', 'violet', inA(lt, f(0, .45)));
      r.over += col(2, 'repeats: less and less', 'plain', inA(lt, f(0, .7)));
      r.over += col(3, 'long chunks count less', 'plain', inA(lt, f(0, .9)));
      r.over += col(5, 'next: merge two lists', 'violet', inA(lt, f(1, .3)));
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

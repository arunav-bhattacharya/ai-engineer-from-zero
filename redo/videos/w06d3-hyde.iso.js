/* House 3D frames for "HyDE, and what the evidence says" (w06d3-hyde).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The customer types one word, and the model writes a fake answer (a receipt) that goes to vector search. The sketch-artist analogy is a witness, an artist and a photo (the sketch). The rules scene is a diamond: the fake answer reaches vector search only; keyword search keeps the real question. The evidence scene puts the studies on scales, as in the hosted-reranker video. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Search with an answer', fees: 'One word: fees', why: 'Why it works', sketch: 'A police sketch', paper: 'What the paper found', rules: 'Three rules', evidence: 'The evidence disagrees', yours: 'Treat it as an experiment', standalone: 'The default rewrite', moral: 'The moral' };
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


  // the question -(U)-> the model -(V)-> a fake answer
  var Hy = { q: G.person(-252, -14), m: G.model(-112, 56), fake: G.receipt(28, -14) };
  // the question -(U)-> vector space <-(V)- the fake answer; vector space -(V)-> the real chunk
  var Vs = { q: G.person(-252, -14), fake: G.receipt(-252, 126), vdb: G.vdb(-112, 56), out: G.docs(28, -14) };
  // the witness -(U)-> the artist -(V)-> the sketch
  var Sk = { w: G.person(-252, -14), art: G.person(-112, 56), ph: G.photo(28, -14) };
  // the fake answer -(U)-> the embedder -(V)-> the general meaning
  var Em = { fake: G.receipt(-252, -14), emb: G.embedder(-112, 56), vdb: G.vdb(28, -14) };
  // fake answer -(V)-> vector search only; the real question -(U)-> keyword search; both -> the fused list
  var Ru = { q: G.person(-252, 56), vec: G.vdb(-112, -14), kw: G.lens(-112, 126), out: G.podium(28, 56) };
  // study 1 -(U)-> the scales <-(V)- study 2; the scales -(V)-> your questions
  var Ev = { a: G.podium(-252, -14), b: G.podium(-252, 126), sc: G.scales(-112, 56), you: G.docs(28, -14) };
  // your questions -(U)-> your embedding model -(V)-> before and after
  var Yr = { tab: G.table(-252, -14, 4, 2), emb: G.embedder(-112, 56), sc: G.scales(28, -14) };

  function hyde(lt, o) {
    var a = D.Connect(Hy.q, Hy.m, {}), b = D.Connect(Hy.m, Hy.fake, {});
    var ents = D.Person({ x: Hy.q.x, y: Hy.q.y, role: 'customer', face: 'right' }) + D.Model({ x: Hy.m.x, y: Hy.m.y, highlight: o.hiM }) +
      D.Receipt({ x: Hy.fake.x, y: Hy.fake.y, lines: o.lines == null ? 4 : o.lines, total: 'fake', highlight: o.hiF });
    var over = name(Hy.q, o.q || 'Fees?', 'user') + name(Hy.m, o.mName || 'The model', null, 'plain', -24) + name(Hy.fake, o.out || 'A made-up answer', 'file');
    var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
    return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = hyde(lt, { q: 'A question', hiM: lt >= L[1], hiF: lt >= f(1, .5), lines: lt >= f(1, .3) ? 4 : 0 });
      r.over += col(0, 'multi-query: rephrase', 'plain', inA(lt, f(0, .3)));
      r.over += col(1, 'HyDE: sounds backwards', 'sand', inA(lt, f(0, .75)));
      r.over += col(3, 'the model makes up an answer', 'violet', inA(lt, f(1, .3)));
      r.over += col(4, 'search with that answer', 'violet', inA(lt, f(1, .75)));
      return r;
    },

    fees: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = hyde(lt, { hiM: lt >= f(0, .25) && lt < f(0, .5), hiF: lt >= f(0, .5), lines: lt >= f(0, .45) ? 4 : 0 });
      r.over += col(0, 'one word: "fees"', 'plain', inA(lt, f(0, .15)));
      r.over += col(1, 'a paragraph in doc words', 'violet', inA(lt, f(0, .5)));
      r.over += col(2, '"debit card"', 'mint', inA(lt, f(0, .75)));
      r.over += col(3, '"returned payment fee"', 'mint', inA(lt, f(0, .9)));
      return r;
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, fake = lt >= L[1];
      var a = D.Connect(Vs.q, Vs.vdb, { variant: fake ? 'off' : undefined }), b = D.Connect(Vs.fake, Vs.vdb, { variant: fake ? undefined : 'off' }), c = D.Connect(Vs.vdb, Vs.out, { variant: fake ? undefined : 'dashed' });
      var ents = D.Person({ x: Vs.q.x, y: Vs.q.y, role: 'customer', face: 'right', highlight: !fake }) + D.Receipt({ x: Vs.fake.x, y: Vs.fake.y, lines: 4, total: 'fake', highlight: fake, dim: !fake }) +
        D.VectorDB({ x: Vs.vdb.x, y: Vs.vdb.y }) + D.Docs({ x: Vs.out.x, y: Vs.out.y, highlight: fake && lt >= f(1, .5) });
      var over = name(Vs.q, 'Fees?', 'user') + name(Vs.fake, 'A fake answer', 'file') + name(Vs.vdb, 'Vector search', 'database') + name(Vs.out, fake ? 'Lands near the chunk' : 'Far from the chunks');
      over += col(0, 'a question: short, bare', 'plain', inA(lt, f(0, .25)));
      over += col(1, 'a help doc: long, formal', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'its vector lands far away', 'danger', inA(lt, f(0, .85)));
      over += col(4, 'fake answer: like a paragraph', 'violet', inA(lt, f(1, .3)));
      over += col(5, 'its vector lands near', 'mint', inA(lt, f(1, .75)), 'check');
      var pk = (fake ? loop(b.pts, lt, L[1], 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, L[1] + .7, 99, 1.3, 'mine', false, 'rect') : loop(a.pts, lt, .3, 99, 1.3, 'req'));
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    sketch: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, map = lt >= f(1, .1);
      var a = D.Connect(Sk.w, Sk.art, {}), b = D.Connect(Sk.art, Sk.ph, {});
      var ents = D.Person({ x: Sk.w.x, y: Sk.w.y, role: 'person', face: 'right', highlight: lt < f(0, .3) }) + D.Person({ x: Sk.art.x, y: Sk.art.y, role: 'staff', face: 'right', highlight: lt >= f(0, .3) && lt < f(0, .65) }) +
        D.Photo({ x: Sk.ph.x, y: Sk.ph.y, highlight: lt >= f(0, .65) });
      var over = name(Sk.w, map ? 'The question' : 'The witness', 'user') + name(Sk.art, map ? 'The model' : 'The sketch artist', 'user') + name(Sk.ph, map ? 'The fake answer' : 'The sketch');
      over += col(0, 'no photo to point to', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'the artist draws a face', 'violet', inA(lt, f(0, .5)));
      over += col(2, 'compare with photos on file', 'violet', inA(lt, f(0, .85)));
      over += col(4, 'the words: the question', 'violet', inA(lt, f(1, .25)));
      over += col(5, 'the sketch: the fake answer', 'violet', inA(lt, f(1, .45)));
      over += col(6, 'photos on file: your chunks', 'violet', inA(lt, f(1, .65)));
      over += col(7, 'a scar that is not real', 'danger', inA(lt, f(1, .88)));
      var pk = loop(a.pts, lt, .3, 99, 1.4, 'msg', false, 'rect') + loop(b.pts, lt, 1.2, 99, 1.4, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    paper: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Em.fake, Em.emb, {}), b = D.Connect(Em.emb, Em.vdb, {});
      var ents = D.Receipt({ x: Em.fake.x, y: Em.fake.y, lines: 4, total: 'fake', highlight: lt >= L[1] && lt < f(1, .5) }) + D.Embedder({ x: Em.emb.x, y: Em.emb.y, highlight: lt < L[1] || lt >= f(1, .5) }) +
        D.VectorDB({ x: Em.vdb.x, y: Em.vdb.y });
      var over = name(Em.fake, 'The fake answer', 'file') + name(Em.emb, 'No labeled data', null, 'plain', -24) + name(Em.vdb, 'The general meaning', 'database');
      over += col(0, 'HyDE paper: no-label model', 'plain', inA(lt, f(0, .25)), 'file');
      over += col(1, 'HyDE beat it alone', 'mint', inA(lt, f(0, .6)), 'check');
      over += col(2, 'near models with labels', 'mint', inA(lt, f(0, .88)));
      over += col(4, '"may contain false details"', 'danger', inA(lt, f(1, .3)));
      over += col(5, 'the vector keeps the meaning', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(6, 'and loses most false bits', 'violet', inA(lt, f(1, .88)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    rules: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ru.q, Ru.vec, {}), b = D.Connect(Ru.q, Ru.kw, {}), c = D.Connect(Ru.vec, Ru.out, {}), d = D.Connect(Ru.kw, Ru.out, {});
      var ents = D.Person({ x: Ru.q.x, y: Ru.q.y, role: 'customer', face: 'right' }) + D.VectorDB({ x: Ru.vec.x, y: Ru.vec.y, highlight: lt < f(0, .5) }) +
        D.Lens({ x: Ru.kw.x, y: Ru.kw.y, highlight: lt >= f(0, .5) && lt < L[1] }) + D.Podium({ x: Ru.out.x, y: Ru.out.y, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Ru.q, 'Fees?', 'user') + P({ x: Ru.vec.x, y: Ru.vec.y - 50, text: 'Vectors: the fake answer', tone: 'plain' }) + name(Ru.kw, 'BM25: the real question') + name(Ru.out, 'The final prompt');
      over += col(0, 'fake answer: vectors only', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'BM25: the real question', 'mint', inA(lt, f(0, .6)), 'check');
      over += col(2, 'never show it to the user', 'danger', inA(lt, f(0, .9)));
      over += col(4, 'never a source in the prompt', 'danger', inA(lt, f(1, .25)));
      over += col(6, 'best: short questions', 'mint', inA(lt, f(2, .3)));
      over += col(7, 'and long, formal docs', 'mint', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .3, 99, 1.3, 'req') + loop(c.pts, lt, 1, 99, 1.3, 'mine', false, 'rect') + loop(d.pts, lt, 1, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg + c.svg + d.svg, ents: ents, packets: pk, over: over };
    },

    evidence: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, abe = lt >= L[2];
      var a = D.Connect(Ev.a, Ev.sc, {}), b = D.Connect(Ev.b, Ev.sc, {}), c = D.Connect(Ev.sc, Ev.you, { variant: 'dashed' });
      var ents = D.Podium({ x: Ev.a.x, y: Ev.a.y, highlight: lt < L[1] }) + D.Podium({ x: Ev.b.x, y: Ev.b.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Scales({ x: Ev.sc.x, y: Ev.sc.y, tilt: lt < L[1] ? 1 : -1, left: 'blue', right: 'blue' }) + D.Docs({ x: Ev.you.x, y: Ev.you.y, highlight: abe && lt >= f(2, .6) });
      var over = name(Ev.a, 'HyDE paper', 'file') + name(Ev.b, abe ? 'Abe and others' : 'Weller and others', 'file') + name(Ev.sc, 'It depends') + name(Ev.you, 'Strongest models: no data');
      over += col(0, 'large gains, weak model', 'sand', inA(lt, f(0, .6)));
      over += col(2, '11 methods, 24 retrievers', 'plain', inA(lt, f(1, .35)));
      over += col(3, 'weak retrievers: it helps', 'mint', inA(lt, f(1, .65)), 'check');
      over += col(4, 'strong retrievers: it hurts', 'danger', inA(lt, f(1, .85)));
      over += col(6, 'unknown topic: much worse', 'danger', inA(lt, f(2, .25)));
      over += col(7, 'ambiguous question: worse', 'danger', inA(lt, f(2, .45)));
      over += col(8, 'no test on the strongest', 'sand', inA(lt, f(2, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .9, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    yours: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Yr.tab, Yr.emb, {}), b = D.Connect(Yr.emb, Yr.sc, {});
      var ents = D.Table({ x: Yr.tab.x, y: Yr.tab.y, rows: 4, cols: 2, highlight: lt < f(0, .4) }) + D.Embedder({ x: Yr.emb.x, y: Yr.emb.y, highlight: lt >= f(0, .5) && lt < L[1] }) +
        D.Scales({ x: Yr.sc.x, y: Yr.sc.y, tilt: Math.floor(lt / 1.6) % 2 ? 1 : -1, left: 'blue', right: 'blue', highlight: lt < f(0, .4) });
      var over = name(Yr.tab, 'The same questions') + name(Yr.emb, 'Your small local model', null, 'plain', -24) + name(Yr.sc, 'Before and after');
      over += col(0, 'treat it as an experiment', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'measure before and after', 'mint', inA(lt, f(0, .45)), 'check');
      over += col(2, 'small model: a weak retriever?', 'plain', inA(lt, f(0, .75)));
      over += col(3, 'then expansion can help', 'mint', inA(lt, f(0, .95)));
      over += col(5, 'the model: no product facts', 'danger', inA(lt, f(1, .4)));
      over += col(6, 'its guesses can be wrong', 'danger', inA(lt, f(1, .8)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    standalone: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = hyde(lt, { q: 'And on weekends?', mName: 'Temperature 0', out: 'A standalone question', hiM: lt >= L[1] && lt < f(1, .6), hiF: lt < L[1] });
      r.over += col(0, 'standalone: a real gap', 'mint', inA(lt, f(0, .3)), 'check');
      r.over += col(1, 'the default for any chat bot', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'rewrites: temperature 0', 'violet', inA(lt, f(1, .2)));
      r.over += col(4, 'Spring AI: defaults too high', 'plain', inA(lt, f(1, .45)), 'file');
      r.over += col(5, 'ambiguous? ask the user', 'violet', inA(lt, f(1, .8)));
      return r;
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = hyde(lt, { hiF: true });
      r.over += col(0, 'search with a fake answer', 'violet', inA(lt, f(0, .2)));
      r.over += col(1, 'never show it', 'danger', inA(lt, f(0, .4)));
      r.over += col(2, 'helps some, hurts others', 'sand', inA(lt, f(0, .65)));
      r.over += col(3, 'measure on your questions', 'mint', inA(lt, f(0, .9)), 'check');
      r.over += col(5, 'next: hidden filters', 'plain', inA(lt, f(1, .4)));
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

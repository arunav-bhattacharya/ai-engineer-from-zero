/* House 3D frames for "Why chunk, and fixed size with overlap" (w05d2-overlap).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy is a recipe book cut into index cards; the worked example is the disputes page, seventy-four words in two sections. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'One vector for twenty pages?', blur: 'A blurry average', cards: 'A recipe book, cut into cards', size: 'Size pulls two ways', fixed: 'A cutter that counts', blend: 'Chunk three', numbers: 'What overlap buys', start: 'Where to start', moral: 'The moral' };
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


  // the policy -(U)-> the embedder -(V)-> a meaning map
  var Ak = { docs: G.docs(-252, -14), emb: G.embedder(-112, 56), map: G.meaningMap(56, -28, 52) };
  // the book -(U)-> the cutter -(V)-> the cards
  var Cd = { docs: G.docs(-252, -14), cut: G.chunker(-112, 56), ch: { x: 56, y: -28 } };
  // the chunks -(V)-> the embedder; a balance beside them
  var Sz = { ch: { x: -252, y: 98 }, emb: G.embedder(-112, 28), sc: G.scales(70, 7) };
  // the disputes page -(U)-> the cutter -(V)-> four chunks
  var Fx = { docs: G.docs(-252, -14), cut: G.chunker(-112, 56), ch: { x: 56, y: -28 } };
  // four chunks -(V)-> the embedder -(V)-> a meaning map
  var Bl = { ch: { x: -224, y: 84 }, emb: G.embedder(-84, 14), map: G.meaningMap(56, -56, 48) };
  // the index -(V)-> the retrieved chunks -(V)-> the model
  var Nm = { vdb: G.vdb(-252, 126), ch: { x: -112, y: 56 }, llm: G.model(28, -14) };
  // the docs -(U)-> the cutter -(V)-> the chunks; the settings -(V)-> the cutter
  var St = { docs: G.docs(-252, -14), cut: G.chunker(-112, 56), ch: { x: 56, y: -28 }, set: G.form(-252, 126) };
  var PAGE = [{ c: BLUE, n: 1 }, { c: [BLUE, BLUE, BLUE, GREEN], n: 2 }, { c: [BLUE, GREEN, GREEN, GREEN], n: 3 }, { c: GREEN, n: 4 }];
  function cards(list, f) { return list.map(function (c, i) { var o = Object.assign({}, c); f && f(o, i); return o; }); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ak.docs, Ak.emb, {}), b = D.Connect(Ak.emb, Ak.map, {});
      var ents = D.Docs({ x: Ak.docs.x, y: Ak.docs.y, count: 20, highlight: lt < L[1] }) + D.Embedder({ x: Ak.emb.x, y: Ak.emb.y }) +
        D.MeaningMap({ x: Ak.map.x, y: Ak.map.y, s: 52, points: [{ u: 0, v: 0, color: VIOLET, label: 'the whole policy', hi: lt >= L[1] }], arrows: [0], highlight: lt >= L[1] });
      var over = name(Ak.docs, 'A 20-page policy', 'file', 'plain', -14) + name(Ak.emb, 'The embedder') + name(Ak.map, 'One vector');
      over += col(0, 'the folder is clean', 'mint', inA(lt, f(0, .15)), 'check');
      over += col(1, 'many topics, one policy', 'plain', inA(lt, f(0, .7)));
      over += col(3, 'one vector: simpler?', 'sand', inA(lt, f(1, .2)));
      over += col(4, 'one search finds it all', 'mint', inA(lt, f(1, .45)), 'check');
      over += col(6, 'first: why cut at all', 'violet', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    blur: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, q = lt >= L[2], cut = lt >= L[3];
      var a = D.Connect(Ak.docs, Ak.emb, {}), b = D.Connect(Ak.emb, Ak.map, {});
      var pts = cut ? [{ u: 32, v: 18, color: ORANGE, label: 'fee chunk', hi: true }, { u: -26, v: 28, color: BLUE, label: 'disputes' }, { u: -34, v: -30, color: GREEN, label: 'autopay' },
        { u: 44, v: 20, color: RED, label: 'fee question', tx: 14, ty: 34 }]
        : [{ u: 0, v: 0, color: VIOLET, label: 'a blurry average', hi: lt >= L[1] }].concat(q ? [{ u: 44, v: 20, color: RED, label: 'fee question', tx: 14, ty: 34 }] : []);
      var ents = D.Docs({ x: Ak.docs.x, y: Ak.docs.y, count: cut ? 4 : 20 }) + D.Embedder({ x: Ak.emb.x, y: Ak.emb.y, highlight: lt < L[1] }) +
        D.MeaningMap({ x: Ak.map.x, y: Ak.map.y, s: 52, points: pts, arrows: cut ? [0, 3] : (q ? [0, 1] : [0]), highlight: lt >= L[1] });
      var over = name(Ak.docs, cut ? 'Pieces' : 'The policy', 'file') + name(Ak.emb, '768 numbers out') + name(Ak.map, cut ? 'Sharp vectors' : 'One vector', null, cut ? 'mint' : 'plain');
      over += col(0, 'one line or 20 pages', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'the same 768 numbers', 'plain', inA(lt, f(0, .7)));
      over += col(3, 'each topic: a faint trace', 'danger', inA(lt, f(1, .4)));
      over += col(4, 'a fee question: a weak match', 'danger', inA(lt, f(2, .4)));
      over += col(6, 'cut it: one sharp vector each', 'mint', inA(lt, f(3, .3)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cards: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, brk = lt >= L[4], ch = G.chunks(Cd.ch.x, Cd.ch.y, 4);
      var a = D.Connect(Cd.docs, Cd.cut, {}), b = D.Connect(Cd.cut, ch, {});
      var cs = [{ c: BLUE }, { c: [BLUE, BLUE, GREEN, GREEN], mark: lt >= f(1, .4) ? 'bad' : null }, { c: GREEN }, { c: ORANGE, mark: lt >= f(2, .4) ? 'bad' : null }];
      if (brk) cs = cs.map(function (c, i) { return Object.assign({}, c, { dim: i !== 1, lit: i === 1 }); });
      var ents = D.Docs({ x: Cd.docs.x, y: Cd.docs.y, count: 3, highlight: lt < L[1] }) + D.Chunker({ x: Cd.cut.x, y: Cd.cut.y, highlight: lt >= L[1] && lt < f(1, .4) }) +
        fade(D.Chunks({ x: Cd.ch.x, y: Cd.ch.y, cards: cs, highlight: lt >= L[3] && lt < L[4] }), inA(lt, f(0, .5)));
      var over = name(Cd.docs, 'A recipe book', 'file') + name(Cd.cut, 'Every 300 words') + fade(P({ x: Cd.ch.x + 42, y: Cd.ch.y + 50, text: 'Index cards', tone: 'plain' }), inA(lt, f(0, .5)));
      over += col(0, 'one card, two recipes', 'danger', inA(lt, f(1, .45)));
      over += col(1, 'only: bake for 20 minutes', 'danger', inA(lt, f(2, .4)));
      over += rail('Map it, part by part', 'violet', inA(lt, L[3]));
      over += col(3, 'the book = the doc', 'violet', inA(lt, f(3, .25)));
      over += col(4, 'a card = a chunk', 'violet', inA(lt, f(3, .5)));
      over += col(5, 'every 300 words = fixed size', 'violet', inA(lt, f(3, .8)));
      over += col(7, 'each chunk is read alone', 'danger', inA(lt, f(4, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    size: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, big = lt >= L[2] && lt < L[3], lim = lt >= L[4];
      var n = big ? 1 : 4, ch = G.chunks(Sz.ch.x, Sz.ch.y, n);
      var cs = big ? [{ c: [BLUE, GREEN, ORANGE, VIOLET], mark: 'bad' }] : [{ c: BLUE }, { c: GREEN, mark: lt >= f(1, .3) && lt < L[2] ? 'bad' : null }, { c: ORANGE }, { c: VIOLET }];
      var a = D.Connect(ch, Sz.emb, { busy: lim });
      var tilt = lt < L[1] ? 1 : (lt < L[2] ? -1 : (big ? 1 : 0));   // tilt 1 lowers the front-left pan
      var ents = D.Chunks({ x: Sz.ch.x, y: Sz.ch.y, cards: cs, highlight: lt < L[3] }) + D.Embedder({ x: Sz.emb.x, y: Sz.emb.y, highlight: lim }) +
        D.Scales({ x: Sz.sc.x, y: Sz.sc.y, tilt: tilt, left: 'green', right: 'orange', highlight: lt >= L[3] && lt < L[4] });
      var over = P({ x: Sz.ch.x - 30, y: Sz.ch.y + 62, text: big ? 'One large chunk' : 'Small chunks', tone: 'plain' }) + name(Sz.emb, lim ? 'nomic-embed-text' : 'The embedder') + name(Sz.sc, 'Small or large?');
      over += col(0, 'small: sharp, short prompt', 'mint', win(lt, f(0, .4), L[4]), 'check');
      over += col(1, 'too small: loses its subject', 'danger', win(lt, f(1, .25), L[4]));
      over += say(-170, -10, 'It costs three dollars.', win(lt, f(1, .35), L[2]), 'note');
      over += col(2, 'too large: a blur of topics', 'danger', win(lt, L[2] + .3, L[4]));
      over += rail('The smallest piece that answers one question', 'mint', inA(lt, L[3] + .2));
      over += col(4, 'Ollama page: 2,000 tokens', 'plain', inA(lt, f(4, .4)), 'file');
      over += col(5, 'Hugging Face: 8,192 tokens', 'plain', inA(lt, f(4, .75)), 'file');
      over += col(7, 'keep chunks well under 2,000', 'mint', inA(lt, f(5, .3)), 'check');
      over += col(8, 'past the limit: cut off', 'danger', inA(lt, f(5, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, big ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    fixed: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ov = lt >= L[2], ex = lt >= L[3], k = lt < f(4, .3) ? 4 : Math.min(4, 1 + Math.floor((lt - f(4, .3)) / .7));
      var ch = G.chunks(Fx.ch.x, Fx.ch.y, 4, ov ? .33 : 0);
      var a = D.Connect(Fx.docs, Fx.cut, {}), b = D.Connect(Fx.cut, ch, {});
      var cs = ex ? cards(PAGE, function (o, i) { if (lt >= L[4]) o.dim = i >= k; }) : [{ c: BLUE }, { c: [BLUE, BLUE, GREEN, GREEN] }, { c: GREEN }, { c: GREEN }];
      var ents = D.Docs({ x: Fx.docs.x, y: Fx.docs.y, count: ex ? 1 : 5, highlight: ex && lt < L[4] }) + D.Chunker({ x: Fx.cut.x, y: Fx.cut.y, highlight: lt < L[1] }) +
        D.Chunks({ x: Fx.ch.x, y: Fx.ch.y, cards: cs, over: ov ? .33 : 0, highlight: ov && lt < L[3] });
      var over = name(Fx.docs, ex ? 'Disputes page: 74 words' : 'Any text', 'file', 'plain', -14) + name(Fx.cut, lt >= L[1] ? 'A blind cutter' : 'Every N words') + P({ x: Fx.ch.x + 42, y: Fx.ch.y + 50, text: ov ? 'Chunks with overlap' : 'Chunks', tone: 'plain' });
      over += col(0, 'every N words, or N tokens', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'no idea where a topic ends', 'danger', inA(lt, f(1, .3)));
      over += col(2, 'overlap: repeat the last words', 'mint', inA(lt, f(2, .4)), 'check');
      over += col(4, '30 words, 10 of overlap', 'violet', inA(lt, f(3, .6)));
      over += col(5, 'step: 30 − 10 = 20', 'violet', inA(lt, f(4, .2)));
      over += col(6, 'starts: 0, 20, 40, 60', 'violet', inA(lt, f(4, .55)));
      over += col(7, 'four chunks', 'mint', inA(lt, f(4, .85)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    blend: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, three = lt >= L[1], mix = lt >= L[2];
      var ch = G.chunks(Bl.ch.x, Bl.ch.y, 4, .33);
      var a = D.Connect(ch, Bl.emb, {}), b = D.Connect(Bl.emb, Bl.map, {});
      var cs = cards(PAGE, function (o, i) { if (three) { o.dim = i !== 2; o.lit = i === 2; if (i === 2) o.mark = 'bad'; } else if (i === 1) o.mark = 'ok'; });
      var pts = [{ u: -30, v: -30, color: BLUE, label: 'disputes question' }, { u: 30, v: 30, color: GREEN, label: 'review question' }];
      if (mix) pts.push({ u: 0, v: 0, color: ORANGE, label: 'chunk 3', hi: true, tx: 0, ty: 32 });
      var ents = D.Chunks({ x: Bl.ch.x, y: Bl.ch.y, cards: cs, over: .33, highlight: lt < L[1] }) + D.Embedder({ x: Bl.emb.x, y: Bl.emb.y }) +
        fade(D.MeaningMap({ x: Bl.map.x, y: Bl.map.y, s: 48, points: pts, arrows: mix ? [2] : [], highlight: mix }), .35 + .65 * inA(lt, L[1]));
      var over = P({ x: Bl.ch.x - 30, y: Bl.ch.y + 46, text: three ? 'Chunk 3: two sections' : 'Four chunks', tone: three ? 'danger' : 'plain' }) + name(Bl.emb, 'The embedder') + fade(name(Bl.map, 'Two questions'), inA(lt, L[1]));
      over += col(0, 'a cut sentence: whole once', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(2, 'starts mid-section one', 'danger', inA(lt, f(1, .3)));
      over += col(3, 'runs into section two', 'danger', inA(lt, f(1, .7)));
      over += col(5, 'a blend: matches neither', 'danger', inA(lt, f(2, .3)));
      over += col(6, 'overlap cannot fix a blind cut', 'sand', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, three ? 'poison' : 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, three ? 'poison' : 'mine');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    numbers: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, big = lt >= L[3] && lt < L[5];
      var ch = G.chunks(Nm.ch.x, Nm.ch.y, big ? 2 : 4, big ? .4 : 0);
      var a = D.Connect(Nm.vdb, ch, {}), b = D.Connect(ch, Nm.llm, { busy: big && lt >= L[4] });
      var cs = big ? [{ c: [GREEN, BLUE, BLUE, BLUE], dim: lt >= L[4] }, { c: BLUE, dim: lt >= L[4] }] : [{ c: GREEN, lit: lt >= L[1] }, { c: BLUE, dim: lt >= L[1] }, { c: ORANGE, dim: lt >= L[1] }, { c: BLUE, dim: lt >= L[1] }];
      var ents = D.VectorDB({ x: Nm.vdb.x, y: Nm.vdb.y, hit: ['#9fd28f'] }) + D.Chunks({ x: Nm.ch.x, y: Nm.ch.y, cards: cs, over: big ? .4 : 0, highlight: lt >= L[2] && lt < L[5] }) +
        D.Model({ x: Nm.llm.x, y: Nm.llm.y, glow: true, highlight: big && lt >= L[4] });
      var over = name(Nm.vdb, 'The index', 'database') + P({ x: Nm.ch.x + 42, y: Nm.ch.y + 50, text: big ? '800, with 400 of overlap' : (lt >= L[2] ? '200, no overlap' : 'Retrieved chunks'), tone: 'plain' }) + name(Nm.llm, 'The prompt');
      over += rail('How much does overlap help? A study by Chroma', 'plain', inA(lt, f(0, .3)));
      over += col(0, 'recall: needed text found', 'violet', inA(lt, f(1, .2)));
      over += col(1, 'precision: found text needed', 'violet', inA(lt, f(1, .6)));
      over += col(3, '200: recall 88.1%', 'mint', inA(lt, f(2, .4)));
      over += col(4, '200: precision 7%', 'mint', inA(lt, f(2, .75)));
      over += col(5, 'an old OpenAI default', 'plain', inA(lt, f(3, .3)), 'file');
      over += col(6, '800 + 400: recall 85.4%', 'sand', inA(lt, f(3, .6)));
      over += col(7, '800 + 400: precision 1.5%', 'danger', inA(lt, f(3, .85)));
      over += col(8, 'small model: overlap helps', 'mint', inA(lt, f(5, .5)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, big ? 'poison' : 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    start: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ch = G.chunks(St.ch.x, St.ch.y, 4, .2);
      var a = D.Connect(St.docs, St.cut, {}), b = D.Connect(St.cut, ch, {}), c = D.Connect(St.set, St.cut, {});
      var ents = D.Docs({ x: St.docs.x, y: St.docs.y, count: 5 }) + D.Chunker({ x: St.cut.x, y: St.cut.y, highlight: lt < L[1] }) +
        D.Chunks({ x: St.ch.x, y: St.ch.y, cards: [{ c: BLUE }, { c: BLUE }, { c: GREEN }, { c: ORANGE }], over: .2 }) +
        D.Form({ x: St.set.x, y: St.set.y, title: 'Settings', rows: [{ label: 'size', mark: 'ok' }, { label: 'overlap', mark: 'ok' }], mat: 'orange', highlight: lt >= L[2] });
      var over = name(St.docs, 'Your docs', 'file') + name(St.cut, 'The cutter') + P({ x: St.ch.x + 42, y: St.ch.y + 50, text: 'Chunks', tone: 'plain' }) + name(St.set, 'First guesses', 'file');
      over += col(0, 'question answering: 256 to 512', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(1, 'overlap: about 50 tokens', 'mint', inA(lt, f(0, .8)), 'check');
      over += col(3, 'Quarkus Easy RAG: 300, 30', 'plain', inA(lt, f(1, .3)), 'file');
      over += col(4, 'LangChain4j pgvector: 300, 50', 'plain', inA(lt, f(1, .75)), 'file');
      over += col(6, 'then tune with test questions', 'violet', inA(lt, f(2, .5)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, .7, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1.3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg + c.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, blind = lt >= L[2], ch = G.chunks(Fx.ch.x, Fx.ch.y, 4, .33);
      var a = D.Connect(Fx.docs, Fx.cut, {}), b = D.Connect(Fx.cut, ch, {});
      var cs = cards(PAGE, function (o, i) { if (blind) { o.dim = i !== 2; o.lit = i === 2; if (i === 2) o.mark = 'bad'; } });
      var ents = D.Docs({ x: Fx.docs.x, y: Fx.docs.y, count: 20, highlight: lt < L[1] }) + D.Chunker({ x: Fx.cut.x, y: Fx.cut.y }) + D.Chunks({ x: Fx.ch.x, y: Fx.ch.y, cards: cs, over: .33, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Fx.docs, 'The policy', 'file') + name(Fx.cut, 'Fixed size') + P({ x: Fx.ch.x + 42, y: Fx.ch.y + 50, text: 'Chunks', tone: 'plain' });
      over += col(0, 'one vector for all: a blur', 'danger', inA(lt, f(0, .5)));
      over += col(2, 'each vector: about one thing', 'mint', inA(lt, f(1, .25)), 'check');
      over += col(3, 'overlap saves the edges', 'mint', inA(lt, f(1, .7)), 'check');
      over += col(5, 'a blind cut still mixes topics', 'danger', inA(lt, f(2, .2)));
      over += rail('Next: cut at headings, add a header', 'violet', inA(lt, f(2, .6)), 1);
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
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

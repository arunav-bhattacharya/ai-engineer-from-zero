/* House 3D frames for "What a framework replaces" (w06d8-parts).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'The question', stages: 'Five stages', kit: 'A meal kit', parts: 'Ready parts', 'break': 'Where the recipe hides',
    name: 'Ready parts, your choices', guard: 'Shorter is not better', moral: 'The moral' };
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
  function pill(x, y, text, tone, a) { return fade(P({ x: x, y: y, text: text, tone: tone || 'plain' }), a); }
  function rail(text, tone, a, row) { return fade(P({ x: 0, y: row === 2 ? 196 : (row ? -118 : -152), text: text, tone: tone }), a); }
  var inA = function (lt, t) { return cl((lt - t) / .4); };
  var outA = function (lt, t) { return 1 - cl((lt - t) / .3); };

  // layouts (top-face centres on grid nodes)
  // C: the five stages of your bot, a zigzag U, V, U, V of 8 cells each.
  var C = { docs: G.docs(-224, -28), chunk: G.chunker(-112, 28), emb: G.embedder(0, -28), vdb: G.vdb(112, 28), llm: G.model(224, -28), lens: G.lens(336, -84) };
  var KEYS = ['docs', 'chunk', 'emb', 'vdb', 'llm'], STAGE = ['Load', 'Chunk', 'Embed', 'Search', 'Answer'];
  var MINE = ['glob loop', 'chunk_markdown()', 'embed()', 'numpy dot product', 'build_prompt() + chat()'];
  var LC = ['document loaders', 'text splitters', 'embeddings', 'vector stores', 'chat models'];
  var LI = ['readers', 'node parsers', 'embeddings', 'retrievers', 'query engines'];
  // M: the meal kit. Ingredients -(U, 8)-> Meal kit -(V, 8)-> the cook; the recipe card stands behind the kit.
  var M = { shelf: G.shelf(-140, -14), kit: G.container(-28, 42), cook: G.person(84, -14), card: G.form(-28, -98) };

  function chain(lt, o) {
    o = o || {}; var h = o.hi || {};
    var k = [D.Connect(C.docs, C.chunk, { variant: o.solid ? 'solid' : 'dashed' }), D.Connect(C.chunk, C.emb, { variant: o.solid ? 'solid' : 'dashed' }),
      D.Connect(C.emb, C.vdb, { variant: o.solid ? 'solid' : 'dashed' }), D.Connect(C.vdb, C.llm, { variant: o.solid ? 'solid' : 'dashed' })];
    var ents = D.Docs({ x: C.docs.x, y: C.docs.y, count: 9, highlight: h.docs }) + D.Chunker({ x: C.chunk.x, y: C.chunk.y, highlight: h.chunk }) +
      D.Embedder({ x: C.emb.x, y: C.emb.y, highlight: h.emb }) + D.VectorDB({ x: C.vdb.x, y: C.vdb.y, highlight: h.vdb, hit: o.hit ? [o.hit, o.hit] : null }) +
      D.Model({ x: C.llm.x, y: C.llm.y, highlight: h.llm, glow: h.llm, mat: o.mat || 'blue' });
    var over = KEYS.map(function (key, i) { return name(C[key], STAGE[i], i === 4 ? 'zap' : i === 3 ? 'database' : 'file', h[key] ? 'mint' : 'plain'); }).join('');
    return { k: k, links: k.map(function (x) { return x.svg; }).join(''), ents: ents, over: over };
  }
  function row(i, r) { var o = C[KEYS[i]]; return G.under(o) + 40 + r * 36; }  // note rows under a stage's name pill
  function rx(i) { return C[KEYS[i]].x + (i === 4 ? 34 : 0); }  // the last stage has free room on its right
  function kit(lt, o) {
    o = o || {};
    var a = D.Connect(M.shelf, M.kit, { variant: 'solid' }), b = D.Connect(M.kit, M.cook, { variant: 'solid' });
    var ents = D.Shelf({ x: M.shelf.x, y: M.shelf.y, highlight: o.hiS }) + D.Container({ x: M.kit.x, y: M.kit.y, mat: 'orange', highlight: o.hiK }) +
      D.Person({ x: M.cook.x, y: M.cook.y, role: 'person', face: 'left', highlight: o.hiC }) +
      fade(D.Form({ x: M.card.x, y: M.card.y, title: 'Recipe', rows: [{ mark: 'ok' }, { mark: 'ok' }, {}], highlight: o.hiR, dim: o.dimR }), o.card == null ? 1 : o.card);
    var over = name(M.shelf, 'Ingredients', 'file') + name(M.kit, 'Meal kit', 'file') + name(M.cook, 'You, the cook', 'user', o.hiC ? 'mint' : 'plain');
    return { a: a, b: b, links: a.svg + b.svg, ents: ents, over: over };
  }

  var S = {
    ask: function (lt, L, E2) {
      var c = chain(lt, {});
      var over = c.over;
      over += rail('about half the code', 'sand', inA(lt, L[0]) * outA(lt, L[1]), 0);
      over += rail('your three files: 127 lines', 'violet', inA(lt, L[1]), 0);
      over += rail('LangChain: 70 lines · LlamaIndex: 71 lines', 'sand', inA(lt, L[1] + 1.6), 1);
      over += rail('If the code is half, is the bot better?', 'ink', inA(lt, L[2]), 2);
      var pk = loop(c.k[0].pts, lt, 0, 99, 1.2, 'write') + loop(c.k[1].pts, lt, .4, 99, 1.2, 'write') + loop(c.k[2].pts, lt, .8, 99, 1.2, 'write') +
        loop(c.k[3].pts, lt, 1.2, 99, 1.2, 'heavy');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    stages: function (lt, L, E2) {
      var st = function (i) { return lt >= (i < 3 ? L[1] + i * 1.1 : L[2] + (i - 3) * 1.4); };
      var h = {}; KEYS.forEach(function (k, i) { h[k] = st(i) && !st(i + 1); });
      var c = chain(lt, { hi: h, solid: lt >= L[1] });
      var over = c.over + rail('your bot: five stages, written by hand', 'violet', inA(lt, L[0]), 0);
      KEYS.forEach(function (k, i) { over += pill(rx(i), row(i, 0), MINE[i], 'violet', inA(lt, L[0] + .3 + i * .3)); });
      var pk = loop(c.k[0].pts, lt, L[1], 99, 1.1, 'write') + loop(c.k[1].pts, lt, L[1] + 1.1, 99, 1.1, 'write') +
        loop(c.k[2].pts, lt, L[1] + 2.2, 99, 1.1, 'write') + loop(c.k[3].pts, lt, L[2], 99, 1.1, 'heavy');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    kit: function (lt, L, E2) {
      var k = kit(lt, { hiK: lt >= L[1] && lt < L[2], hiC: lt >= L[2], card: inA(lt, L[1] + .8) });
      var over = k.over + rail('A meal kit', 'ink', inA(lt, L[0]), 0);
      over += pill(-250, 110, 'chopped and measured', 'sand', inA(lt, L[1]));
      over += pill(M.card.x + 120, M.card.y + 10, 'recipe card', 'sand', inA(lt, L[1] + .8));
      over += pill(250, 40, 'you cooked it from scratch', 'mint', inA(lt, L[2]));
      over += pill(250, 90, 'skips a step?', 'violet', inA(lt, L[3]));
      over += pill(250, 124, 'too much salt?', 'violet', inA(lt, L[3] + 1.2));
      var pk = loop(k.a.pts, lt, L[1], 99, 1.2, 'msg', false, 'rect') + loop(k.b.pts, lt, L[1] + .6, 99, 1.2, 'msg', false, 'rect');
      return { links: k.links, ents: k.ents, packets: pk, over: over };
    },
    parts: function (lt, L, E2) {
      var at = function (i) { return L[i + 1]; };
      var h = {}; KEYS.forEach(function (k, i) { h[k] = lt >= at(i) && (i === 4 || lt < at(i + 1)); });
      var c = chain(lt, { hi: h, solid: true });
      var over = c.over;
      over += pill(-300, -152, 'LangChain', 'sand', inA(lt, L[0])) + pill(-300, -118, 'LlamaIndex', 'mint', inA(lt, L[0] + .4));
      over += rail('a ready part for each stage', 'ink', inA(lt, L[0]), 0);
      KEYS.forEach(function (k, i) {
        over += pill(rx(i), row(i, 0), LC[i], 'sand', inA(lt, at(i) + .4));
        over += pill(rx(i), row(i, 1), LI[i], 'mint', inA(lt, at(i) + 1.2));
      });
      return { links: c.links, ents: c.ents, packets: '', over: over };
    },
    'break': function (lt, L, E2) {
      if (lt < L[3]) {
        var k = kit(lt, { hiR: lt >= L[1] });
        var over = k.over + rail('Where the picture breaks', 'ink', inA(lt, L[0]) * outA(lt, L[2]), 0);
        over += pill(M.card.x + 140, M.card.y + 10, 'printed on the box', 'mint', inA(lt, L[1]));
        over += rail('Where does a framework print its recipe?', 'ink', inA(lt, L[2]), 2);
        return { links: k.links, ents: k.ents, packets: '', over: over };
      }
      var two = lt >= L[4];
      var c = chain(lt, { solid: true, hi: { vdb: two }, hit: two ? '#e8a39a' : null });
      var over2 = c.over + rail('Nowhere, until you look. The defaults stay hidden.', 'danger', inA(lt, L[3]), 0);
      over2 += pill(C.vdb.x, row(3, 0), 'top k: 2, by default', 'danger', inA(lt, L[4]));
      over2 += pill(C.vdb.x + 190, row(3, 0) - 20, 'nobody asked for 2', 'violet', inA(lt, L[4] + 1.4));
      var pk = two ? loop(c.k[3].pts, lt, L[4], 99, 1.2, 'heavy') + loop(c.k[3].pts, lt, L[4] + .4, 99, 1.2, 'heavy') : '';
      return { links: c.links, ents: c.ents, packets: pk, over: over2 };
    },
    name: function (lt, L, E2) {
      var c = chain(lt, { solid: true, hi: { chunk: lt >= L[2], vdb: lt >= L[2], llm: lt >= L[2] } });
      var over = c.over;
      over += rail('the framework: less glue code', 'mint', inA(lt, L[1]), 0);
      over += pill(C.chunk.x, row(1, 0), 'chunk size', 'violet', inA(lt, L[2]));
      over += pill(C.vdb.x, row(3, 0), 'top k', 'violet', inA(lt, L[2] + .6));
      over += pill(rx(4), row(4, 0), 'the prompt', 'violet', inA(lt, L[2] + 1.2));
      over += pill(rx(4), row(4, 1), 'the refusal gate', 'violet', inA(lt, L[2] + 1.8));
      over += rail('Swap the parts. Keep the choices.', 'ink', inA(lt, L[3]), 2);
      var pk = loop(c.k[0].pts, lt, L[1], 99, 1.2, 'write') + loop(c.k[2].pts, lt, L[1] + .6, 99, 1.2, 'write');
      return { links: c.links, ents: c.ents, packets: pk, over: over };
    },
    guard: function (lt, L, E2) {
      var lens = lt >= L[3], bad = lt >= L[2];
      var c = chain(lt, { solid: true, mat: bad && !lens ? 'orange' : 'blue', hi: { llm: bad } });
      var ents = c.ents + (lens ? D.Lens({ x: C.lens.x, y: C.lens.y, highlight: true }) : '');
      var over = c.over + (lens ? fade(P({ x: C.lens.x - 40, y: C.lens.y - 46, text: 'Print the prompt', icon: 'eye', tone: 'mint' }), inA(lt, L[3])) : '');
      over += rail('Shorter code, same answers?', 'ink', inA(lt, L[0]), 0);
      over += rail('no framework makes answers better on its own', 'sand', inA(lt, L[1]) * outA(lt, L[2]), 1);
      over += rail('a default prompt: never reference the context', 'danger', inA(lt, L[2]), 1);
      over += rail('Print one real prompt and its chunks before you ship.', 'mint', inA(lt, L[3] + .6), 2);
      return { links: c.links, ents: ents, packets: '', over: over };
    },
    moral: function (lt, L, E2) {
      if (lt < L[2]) {
        var c = chain(lt, { solid: true });
        var over = c.over + rail('If the code is half, is the bot better?', 'ink', inA(lt, L[0]) * outA(lt, L[1]), 0);
        over += rail('Not by itself. Quality comes from your choices.', 'mint', inA(lt, L[1]), 2);
        return { links: c.links, ents: c.ents, packets: loop(c.k[3].pts, lt, 0, 99, 1.3, 'heavy'), over: over };
      }
      var k = kit(lt, { hiC: true, hiR: lt >= L[3] });
      var over2 = k.over + rail('a faster dinner, and the same cook', 'mint', inA(lt, L[2]), 0);
      over2 += pill(M.card.x + 150, M.card.y + 10, 'read the recipe first', 'violet', inA(lt, L[3]));
      over2 += pill(M.card.x + 150, M.card.y + 44, 'next: the words on each box', 'plain', inA(lt, L[4]));
      var pk = loop(k.a.pts, lt, L[2], 99, 1.2, 'msg', false, 'rect') + loop(k.b.pts, lt, L[2] + .6, 99, 1.2, 'msg', false, 'rect');
      return { links: k.links, ents: k.ents, packets: pk, over: over2 };
    }
  };

  function sceneAt(t) { var s = TL.scenes[0]; TL.scenes.forEach(function (x) { if (t >= x.start) s = x; }); return s; }
  window.draw = function (t) {
    var s = sceneAt(t), lt = t - s.start, L = s.lines.map(function (l) { return l.start - s.start; }), E2 = s.lines.map(function (l) { return l.end - s.start; });
    var spec = S[s.id](lt, L, E2);
    var a = cl(lt / .5) * cl((s.end - t) / .45);  // fade between scenes
    spec.viewBox = VB; spec.grid = true; spec.label = BEAT[s.id];
    D.Stage(document.getElementById('c'), spec);
    document.getElementById('c').style.opacity = (0.15 + 0.85 * a).toFixed(3);
    document.getElementById('beat').innerHTML = '<i>' + (s.i + 1) + '</i>' + BEAT[s.id];
    var big = document.getElementById('big');
    big.innerHTML = s.id === 'name' && lt >= L[0] ? '<div class="big" style="top:22px;font-size:30px;opacity:' + cl((lt - L[0]) / .4).toFixed(3) + '">Ready parts, your choices</div>' : '';
  };
  window.busiest = function (id) { var s = SC[id], l = s.lines[s.lines.length - 1]; return Math.min(s.end - .6, l.start + 1.6); };
})();

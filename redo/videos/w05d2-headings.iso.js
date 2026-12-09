/* House 3D frames for "Cut by headings, then add a header" (w05d2-headings).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The analogy returns to the recipe cards: cut at each title, then write the dish name at the top of each card. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { ask: 'Which amount?', headings: 'Cut at the headings', recursive: 'A recursive splitter', clever: 'A smarter cutter?', cards: 'The recipe cards again', header: 'Add a header line', rich: 'A rich header', pick: 'How to pick', moral: 'The moral' };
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


  // four fixed-size chunks -(V)-> the model, which reads one chunk alone
  var Ak = { ch: { x: -196, y: 84 }, llm: G.model(-56, 14) };
  // the docs -(U)-> the cutter -(V)-> the chunks
  var Hd = { docs: G.docs(-252, -14), cut: G.chunker(-112, 56), ch: { x: 56, y: -28 } };
  // a stack of three levels: paragraphs, sentences, words
  var Rc = { x: -168, y: -70 };
  // a semantic chunker -(U)-> the ranking; a recursive splitter -(V)-> the ranking
  var Cv = { sem: G.chunker(-112, -84), rec: G.chunker(-112, 56), pod: G.podium(28, -14) };
  // the page -(U)-> the cutter -(V)-> two chunks; the header -(V)-> the cutter
  var Hh = { docs: G.docs(-252, -14), cut: G.chunker(-112, 56), ch: { x: 28, y: -14 }, hdr: G.form(-252, 126) };
  // the whole document -(U)-> the LLM -(V)-> the chunks with a rich header; one chunk -(V)-> the LLM
  var Ri = { docs: G.docs(-252, -14), one: { x: -252, y: 126 }, llm: G.model(-112, 56), ch: { x: 56, y: -28 } };
  // help docs -(U)-> the choice; chat logs -(V)-> the choice; the choice -(V)-> the chunks
  var Pk = { help: G.docs(-252, -14), chat: G.docs(-252, 126), sign: G.signpost(-112, 56), ch: { x: 56, y: -28 }, lens: G.lens(-112, -84) };
  var FIX = [{ c: BLUE, n: 1 }, { c: [BLUE, BLUE, BLUE, GREEN], n: 2 }, { c: [BLUE, GREEN, GREEN, GREEN], n: 3 }, { c: GREEN, n: 4 }];
  function cards(list, f) { return list.map(function (c, i) { var o = Object.assign({}, c); f && f(o, i); return o; }); }

  var S = {
    ask: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, alone = lt >= L[1];
      var ch = G.chunks(Ak.ch.x, Ak.ch.y, 4, .33), a = D.Connect(ch, Ak.llm, {});
      var cs = cards(FIX, function (o, i) { o.dim = i !== 3; if (i === 3) { o.lit = true; o.mark = lt >= f(0, .6) ? 'bad' : null; } });
      var ents = D.Chunks({ x: Ak.ch.x, y: Ak.ch.y, cards: cs, over: .33, highlight: lt < L[1] }) + D.Model({ x: Ak.llm.x, y: Ak.llm.y, glow: true, highlight: alone });
      var over = P({ x: Ak.ch.x - 30, y: Ak.ch.y + 52, text: 'The last chunk', tone: 'plain' }) + name(Ak.llm, 'Reads it alone');
      over += say(-60, -96, '… review it. Interest on that amount is paused.', inA(lt, f(0, .6)), 'note');
      over += col(1, 'which amount?', 'danger', inA(lt, L[1] + .1));
      over += col(2, 'the retriever: alone', 'plain', inA(lt, f(1, .45)));
      over += col(3, 'the model: alone', 'plain', inA(lt, f(1, .8)));
      over += col(5, 'cut at headings, add a header', 'violet', inA(lt, L[2] + .2));
      var pk = loop(a.pts, lt, .5, 99, 1.3, 'poison', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    headings: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, var4 = lt >= L[3], ch = G.chunks(Hd.ch.x, Hd.ch.y, var4 ? 4 : 3);
      var a = D.Connect(Hd.docs, Hd.cut, {}), b = D.Connect(Hd.cut, ch, {});
      var cs = var4 ? [{ c: BLUE, head: true }, { c: ORANGE, head: true, lit: true }, { c: ORANGE, lit: true }, { c: GREEN, head: true }] : [{ c: BLUE, head: true, mark: lt >= L[1] ? 'ok' : null }, { c: GREEN, head: true, mark: lt >= L[1] ? 'ok' : null }, { c: ORANGE, head: true, mark: lt >= L[1] ? 'ok' : null }];
      var ents = D.Docs({ x: Hd.docs.x, y: Hd.docs.y, count: 5, highlight: lt < L[1] }) + D.Chunker({ x: Hd.cut.x, y: Hd.cut.y, highlight: lt >= L[1] && lt < L[2] }) +
        D.Chunks({ x: Hd.ch.x, y: Hd.ch.y, cards: cs, highlight: lt >= L[2] && lt < L[3] });
      var over = name(Hd.docs, 'Markdown docs', 'file') + name(Hd.cut, 'Cut at each ## heading') + P({ x: Hd.ch.x + 42, y: Hd.ch.y + 50, text: 'One topic each', tone: 'plain' });
      over += col(0, 'a ## section: one topic', 'plain', inA(lt, f(0, .5)));
      over += col(1, 'heading-based chunking', 'violet', inA(lt, f(1, .2)));
      over += col(2, 'one idea: a sharp vector', 'mint', inA(lt, f(1, .6)), 'check');
      over += col(3, 'headings hold user words', 'mint', inA(lt, f(2, .3)), 'check');
      over += col(5, 'a long section: split it', 'sand', inA(lt, f(3, .3)));
      over += col(6, 'a tiny section: merge it', 'sand', inA(lt, f(3, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    recursive: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var hot = lt < L[1] ? 0 : (lt < f(1, .5) ? 1 : (lt < L[2] ? 2 : -1));
      var st = { x: Rc.x, y: Rc.y, hu: 42, hv: 42, t: 10, gap: 30, hot: hot, layers: [{ name: 'Paragraphs', mat: 'blue' }, { name: 'Sentences', mat: 'green' }, { name: 'Words', mat: 'orange' }] };
      var ents = D.Stack(st), pk = '';
      if (lt >= L[1] && lt < L[2]) { var k = cl((lt - L[1]) / (E[1] - L[1])); pk = K({ x: Rc.x, y: G.stackY(st, 0) - 8 + k * (G.stackY(st, 2) - G.stackY(st, 0)), kind: 'msg', shape: 'rect' }); }
      var over = col(0, 'any text', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'keeps whole paragraphs', 'mint', inA(lt, f(0, .7)), 'check');
      over += col(3, 'too big: use sentences', 'sand', inA(lt, f(1, .3)));
      over += col(4, 'still too long: words', 'sand', inA(lt, f(1, .65)));
      over += col(5, 'until each piece fits', 'mint', inA(lt, f(1, .9)), 'check');
      over += col(7, 'LangChain4j works this way', 'plain', inA(lt, f(2, .4)), 'file');
      return { links: '', ents: ents, packets: pk, over: over };
    },

    clever: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, sem = lt >= L[1], res = lt >= L[2];
      var a = D.Connect(Cv.sem, Cv.pod, { variant: sem ? 'solid' : 'dashed' }), b = D.Connect(Cv.rec, Cv.pod, { variant: lt >= L[3] ? 'solid' : 'dashed' });
      var ents = D.Chunker({ x: Cv.sem.x, y: Cv.sem.y, mat: 'purple', highlight: sem && lt < L[3] }) + D.Chunker({ x: Cv.rec.x, y: Cv.rec.y, highlight: lt >= L[3] && lt < L[4] }) +
        fade(D.Podium({ x: Cv.pod.x, y: Cv.pod.y, highlight: res && lt < L[4] }), .4 + .6 * inA(lt, L[2]));
      var over = name(Cv.sem, 'A semantic chunker') + name(Cv.rec, 'Recursive, 200 tokens') + fade(name(Cv.pod, 'Chroma: the ranking', 'file'), .4 + .6 * inA(lt, L[2]));
      over += col(0, 'smarter must be better?', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'cuts where the topic shifts', 'plain', inA(lt, f(1, .3)));
      over += col(2, 'compares sentence vectors', 'plain', inA(lt, f(1, .7)));
      over += col(4, 'default: recall 83.6%', 'danger', inA(lt, f(2, .55)));
      over += col(5, 'below average', 'danger', inA(lt, f(2, .8)));
      over += col(6, 'recursive 200: high', 'mint', inA(lt, f(3, .5)), 'check');
      over += col(8, 'no study: heading vs fixed', 'sand', inA(lt, f(4, .5)));
      var pk = (sem ? loop(a.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') : '') + (lt >= L[3] ? loop(b.pts, lt, L[3] + .3, 99, 1.3, 'mine') : '');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    cards: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, hd = lt >= f(1, .3), ch = G.chunks(Hd.ch.x, Hd.ch.y, 3);
      var a = D.Connect(Hd.docs, Hd.cut, {}), b = D.Connect(Hd.cut, ch, {});
      var cs = [{ c: BLUE, head: hd }, { c: GREEN, head: hd, mark: hd ? 'ok' : null, lit: lt >= L[1] && lt < L[2] }, { c: ORANGE, head: hd }];
      var ents = D.Docs({ x: Hd.docs.x, y: Hd.docs.y, count: 3 }) + D.Chunker({ x: Hd.cut.x, y: Hd.cut.y, highlight: lt < L[1] }) + D.Chunks({ x: Hd.ch.x, y: Hd.ch.y, cards: cs, highlight: hd && lt < L[2] });
      var over = name(Hd.docs, 'A recipe book', 'file') + name(Hd.cut, 'Cut at each title') + P({ x: Hd.ch.x + 42, y: Hd.ch.y + 50, text: hd ? 'A name on each card' : 'One dish per card', tone: 'plain' });
      over += col(0, 'every card: one dish', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(1, 'bake 20 minutes: which dish?', 'sand', win(lt, L[1], f(1, .55)));
      over += col(1, 'the name says which dish', 'mint', inA(lt, f(1, .6)), 'check');
      over += rail('Map it', 'violet', inA(lt, L[2]));
      over += col(3, 'cut at a title = heading chunk', 'violet', inA(lt, f(2, .3)));
      over += col(4, 'the name on top = a header', 'violet', inA(lt, f(2, .7)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    header: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, hd = lt >= L[1], ch = G.chunks(Hh.ch.x, Hh.ch.y, 2);
      var a = D.Connect(Hh.docs, Hh.cut, {}), b = D.Connect(Hh.cut, ch, {}), c = D.Connect(Hh.hdr, Hh.cut, {});
      var cs = [{ c: BLUE, head: hd, n: 1 }, { c: GREEN, head: hd, n: 2, lit: lt >= L[2] && lt < L[3], mark: lt >= L[2] ? 'ok' : null }];
      var ents = D.Docs({ x: Hh.docs.x, y: Hh.docs.y, count: 1, highlight: lt < L[1] }) + D.Chunker({ x: Hh.cut.x, y: Hh.cut.y }) + D.Chunks({ x: Hh.ch.x, y: Hh.ch.y, cards: cs }) +
        fade(D.Form({ x: Hh.hdr.x, y: Hh.hdr.y, title: 'Header', rows: [{ label: 'doc title', mark: 'ok' }, { label: 'heading', mark: 'ok' }], mat: 'orange', highlight: hd && lt < L[2] }), inA(lt, L[1]));
      var over = name(Hh.docs, 'The disputes page', 'file', 'plain', -14) + name(Hh.cut, 'Cut by headings') + P({ x: Hh.ch.x + 30, y: Hh.ch.y + 46, text: 'Two chunks', tone: 'plain' }) + fade(name(Hh.hdr, 'A header line', 'file'), inA(lt, L[1]));
      over += col(0, 'two chunks, one topic each', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(1, 'both short: no split inside', 'plain', inA(lt, f(0, .8)));
      over += col(3, 'doc title, then the heading', 'violet', inA(lt, f(1, .5)));
      over += col(5, 'that amount: in disputes', 'mint', inA(lt, f(2, .5)), 'check');
      over += col(7, 'cheap: it costs nothing', 'mint', inA(lt, f(3, .4)), 'check');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'msg', false, 'rect') + (hd ? loop(c.pts, lt, L[1] + .3, 99, 1.3, 'msg', false, 'rect') : '');
      return { links: a.svg + b.svg + fade(c.svg, inA(lt, L[1])), ents: ents, packets: pk, over: over };
    },

    rich: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, one = G.chunks(Ri.one.x, Ri.one.y, 1), ch = G.chunks(Ri.ch.x, Ri.ch.y, 3);
      var a = D.Connect(Ri.docs, Ri.llm, { busy: lt >= L[2] && lt < L[3] }), c = D.Connect(one, Ri.llm, {}), b = D.Connect(Ri.llm, ch, {});
      var cs = [{ c: [ORANGE, BLUE, BLUE, BLUE], head: true }, { c: [ORANGE, GREEN, GREEN, GREEN], head: true, lit: lt >= L[3] }, { c: [ORANGE, BLUE, BLUE, BLUE], head: true }];
      var ents = D.Docs({ x: Ri.docs.x, y: Ri.docs.y, count: 1, highlight: lt >= L[2] && lt < L[3] }) + D.Chunks({ x: Ri.one.x, y: Ri.one.y, cards: [{ c: GREEN }] }) +
        D.Model({ x: Ri.llm.x, y: Ri.llm.y, glow: true, highlight: lt < L[1] }) + D.Chunks({ x: Ri.ch.x, y: Ri.ch.y, cards: cs, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Ri.docs, 'The whole document', 'file', 'plain', -14) + P({ x: Ri.one.x - 26, y: Ri.one.y + 34, text: 'One chunk', tone: 'plain' }) + name(Ri.llm, 'An LLM') +
        P({ x: Ri.ch.x + 42, y: Ri.ch.y + 50, text: 'With a rich header', tone: 'plain' });
      over += col(0, '50 to 100 tokens of context', 'plain', inA(lt, f(0, .35)));
      over += col(1, 'contextual retrieval', 'violet', inA(lt, f(0, .8)), 'file');
      over += col(3, 'failed: 5.7% → 3.7%', 'mint', inA(lt, f(1, .45)), 'check');
      over += col(4, 'a drop of 35%', 'mint', inA(lt, f(1, .85)), 'check');
      over += col(6, 'once, at ingest', 'sand', inA(lt, f(2, .2)));
      over += col(7, 'prompt caching keeps it low', 'mint', inA(lt, f(2, .75)), 'check');
      over += col(9, 'embed it, and show it', 'violet', inA(lt, f(3, .4)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(c.pts, lt, .7, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1.4, 99, 1.3, 'mine');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    pick: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, chat = lt >= L[1] && lt < L[2], ch = G.chunks(Pk.ch.x, Pk.ch.y, 3, chat ? .2 : 0), rd = inA(lt, L[4]);
      var a = D.Connect(Pk.help, Pk.sign, { variant: chat ? 'dashed' : 'solid' }), c = D.Connect(Pk.chat, Pk.sign, { variant: chat ? 'solid' : 'dashed' }), b = D.Connect(Pk.sign, ch, {});
      var cs = chat ? [{ c: VIOLET }, { c: VIOLET }, { c: VIOLET }] : [{ c: BLUE, head: true, n: lt >= L[2] ? 1 : null }, { c: GREEN, head: true, n: lt >= L[2] ? 2 : null }, { c: ORANGE, head: true, n: lt >= L[2] ? 3 : null }];
      var ents = D.Docs({ x: Pk.help.x, y: Pk.help.y, count: 5, highlight: lt < L[1] }) + D.Docs({ x: Pk.chat.x, y: Pk.chat.y, count: 9, highlight: chat }) +
        D.Signpost({ x: Pk.sign.x, y: Pk.sign.y, arms: [{ dir: 'V', label: chat ? 'fixed' : 'heading', on: true }] }) + D.Chunks({ x: Pk.ch.x, y: Pk.ch.y, cards: cs, over: chat ? .2 : 0, highlight: lt >= L[2] && lt < L[4] }) +
        fade(D.Lens({ x: Pk.lens.x, y: Pk.lens.y, highlight: true }), rd);
      var over = name(Pk.help, 'Help center, runbooks', 'file', 'plain', -14) + name(Pk.chat, 'Chat logs', 'file') + name(Pk.sign, 'Which cutter?') + P({ x: Pk.ch.x + 42, y: Pk.ch.y + 50, text: 'Chunks', tone: 'plain' }) +
        fade(name(Pk.lens, 'Read twenty chunks'), rd);
      over += col(0, 'headings: heading chunks', 'mint', inA(lt, f(0, .4)), 'check');
      over += col(1, 'no structure: fixed + overlap', 'sand', inA(lt, f(1, .4)));
      over += col(3, 'keep source and heading', 'mint', inA(lt, f(2, .25)), 'check');
      over += col(4, 'an id on every chunk', 'mint', inA(lt, f(2, .6)), 'check');
      over += col(5, 'new chunking: embed it all', 'sand', inA(lt, f(3, .3)));
      over += col(6, 'ingest: a script you rerun', 'plain', inA(lt, f(3, .7)));
      over += col(8, 'does each one make sense?', 'violet', inA(lt, f(4, .55)));
      var pk = loop(chat ? c.pts : a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, 'mine');
      return { links: a.svg + c.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, ch = G.chunks(Hd.ch.x, Hd.ch.y, 4);
      var a = D.Connect(Hd.docs, Hd.cut, {}), b = D.Connect(Hd.cut, ch, {});
      var cs = [{ c: BLUE, head: true }, { c: GREEN, head: true, mark: 'ok', lit: lt < L[1] }, { c: ORANGE, head: true }, { c: ORANGE, head: true }];
      var ents = D.Docs({ x: Hd.docs.x, y: Hd.docs.y, count: 5 }) + D.Chunker({ x: Hd.cut.x, y: Hd.cut.y }) + D.Chunks({ x: Hd.ch.x, y: Hd.ch.y, cards: cs, highlight: lt >= L[1] && lt < L[2] });
      var over = name(Hd.docs, 'Your docs', 'file') + name(Hd.cut, 'Heading cuts') + P({ x: Hd.ch.x + 42, y: Hd.ch.y + 50, text: 'Each with a header', tone: 'plain' });
      over += col(0, 'one topic, its subject back', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(2, 'split by heading', 'violet', inA(lt, f(1, .15)));
      over += col(3, 'split long sections', 'violet', inA(lt, f(1, .4)));
      over += col(4, 'a header on every chunk', 'violet', inA(lt, f(1, .7)));
      over += rail('Next: turn each chunk into a vector', 'violet', inA(lt, L[2] + .2), 1);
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

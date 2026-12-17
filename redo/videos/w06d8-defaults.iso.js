/* House 3D frames for "What the defaults hide" (w06d8-defaults).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   What the defaults hide. compare.py (a tool) asks three bots the same questions; the line counts are bars (129, 70, 72, real counts from the test of the lesson). The LlamaIndex starter shows 2 sources from 9 nodes; the splitter (chunker) and the query engine (funnel) explain it. The default system prompt is a purple form; one node's metadata goes into the prompt and the embedding. LangChain scenes show the prefix subclass trap and the refusal gate that you add yourself. Meal kit cast returns for the salt line and the moral. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'Same questions, three bots', lines: 'About half the code', starter: 'The starter, no settings', why: 'Two defaults', prompt: 'The prompt it sent', meta: 'Metadata in the prompt', own: 'Each finding, one setting', lc: 'The LangChain traps', tracing: 'Tracing differs', moral: 'The moral' };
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


  // the questions -(U)-> compare.py -(V)-> three bots
  var Cp = { q: G.table(-252, -14, 6, 1), tool: G.tool(-112, 56), bots: G.table(28, -14, 3, 2) };
  // three files -(U)-> line counts
  var Ln = { tab: G.table(-252, -14, 3, 1), odds: G.odds(-84, 70, 3, 3) };
  // read the folder -(U)-> from_documents -(V)-> ask
  var Sr = { docs: G.docs(-252, -14), vdb: G.vdb(-112, 56), app: G.app(28, -14) };
  // the docs -(U)-> the splitter -(V)-> the query engine
  var Wy = { docs: G.docs(-252, -14), cut: G.chunker(-112, 56), fun: G.funnel(28, -14) };
  // the system prompt -(U)-> the model -(V)-> the answer
  var Pr = { form: G.form(-252, -14), m: G.model(-112, 56), rec: G.receipt(28, -14) };
  // one node -(V)-> the prompt, -(U)-> the embedding
  var Me = { node: G.docs(-252, 56), m: G.model(-112, -14), emb: G.embedder(-112, 126) };
  // the kit -(U)-> the recipe -(V)-> the cook
  var Kt = { kit: G.container(-252, -14), card: G.form(-112, 56), cook: G.person(28, -14) };
  // each finding -(U)-> li_rag.py -(V)-> your bot
  var Ow = { lens: G.lens(-252, -14), form: G.form(-112, 56), app: G.app(28, -14) };
  // the question -(U)-> the embeddings subclass -(V)-> search
  var Lc = { app: G.app(-252, -14), emb: G.embedder(-112, 56), vdb: G.vdb(28, -14) };
  // search -(U)-> the gate -(V)-> the model
  var Gt = { vdb: G.vdb(-252, -14), gate: G.gate(-112, 56), m: G.model(28, -14) };
  // your bot -(V)-> printed calls, -(U)-> traces
  var Tr = { app: G.app(-252, 56), lens: G.lens(-112, -14), led: G.ledger(-112, 126) };

  function zig(o, lt, a0, b0) {
    var a = D.Connect(o[0], o[1], {}), b = D.Connect(o[1], o[2], {});
    return { links: a.svg + b.svg, pk: loop(a.pts, lt, .3, 99, 1.3, a0 || 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, b0 || 'mine', false, 'rect') };
  }
  function kit(lt, o) {
    var z = zig([Kt.kit, Kt.card, Kt.cook], lt);
    var ents = D.Container({ x: Kt.kit.x, y: Kt.kit.y, mat: 'orange', label: 'kit', highlight: o.hiK }) + D.Form({ x: Kt.card.x, y: Kt.card.y, title: 'recipe', rows: [{}, {}, { short: true }], highlight: o.hiC }) +
      D.Person({ x: Kt.cook.x, y: Kt.cook.y, role: 'person', face: 'left', highlight: o.hiP });
    var over = name(Kt.kit, 'Meal kit') + name(Kt.card, o.card || 'Recipe card', 'file', 'plain', -24) + name(Kt.cook, 'You, the cook', 'user');
    return { links: z.links, ents: ents, packets: z.pk, over: over };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Cp.q, Cp.tool, Cp.bots], lt);
      var ents = D.Table({ x: Cp.q.x, y: Cp.q.y, rows: 6, cols: 1 }) + D.Tool({ x: Cp.tool.x, y: Cp.tool.y, highlight: lt < f(0, .6) }) + D.Table({ x: Cp.bots.x, y: Cp.bots.y, rows: 3, cols: 2, highlight: lt >= f(0, .6) });
      var over = name(Cp.q, 'Same questions') + name(Cp.tool, 'fw/compare.py', null, 'plain', -24) + name(Cp.bots, 'Three bots');
      over += col(0, 'yours, LangChain, LlamaIndex', 'violet', inA(lt, f(0, .35)));
      over += col(1, 'it counts code lines too', 'plain', inA(lt, f(0, .8)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    lines: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, n = lt < f(0, .3) ? 1 : lt < f(0, .55) ? 2 : 3;
      var BARS = [{ label: 'yours', p: 1, t: '129' }, { label: 'LangChain', p: 70 / 129, t: '70' }, { label: 'LlamaIndex', p: 72 / 129, t: '72' }];
      var a = D.Connect(Ln.tab, Ln.odds, {});
      var ents = D.Table({ x: Ln.tab.x, y: Ln.tab.y, rows: 3, cols: 1 }) + D.Odds({ x: Ln.odds.x, y: Ln.odds.y, gap: 4, max: 110, bars: BARS.slice(0, n), highlight: lt < L[1] });
      var over = name(Ln.tab, 'Three versions', null, 'plain', -40) + P({ x: Ln.odds.x + 70, y: Ln.odds.y + 62, text: 'code lines', tone: 'plain' });
      over += col(0, 'yours: 129 lines', 'plain', inA(lt, f(0, .15)));
      over += col(1, 'LangChain: 70, LlamaIndex: 72', 'violet', inA(lt, f(0, .5)));
      over += col(2, 'a little over half', 'mint', inA(lt, f(0, .85)));
      over += col(4, 'index rebuilt on every start', 'sand', inA(lt, f(1, .3)));
      over += col(5, 'no saved index', 'danger', inA(lt, f(1, .6)));
      over += col(6, 'no dimension check', 'danger', inA(lt, f(1, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg, ents: ents, packets: pk, over: over };
    },

    starter: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Sr.docs, Sr.vdb, Sr.app], lt);
      var ents = D.Docs({ x: Sr.docs.x, y: Sr.docs.y, highlight: lt < f(0, .3) }) + D.VectorDB({ x: Sr.vdb.x, y: Sr.vdb.y, highlight: lt >= f(0, .3) && lt < f(0, .65) }) + D.App({ x: Sr.app.x, y: Sr.app.y, highlight: lt >= L[1] });
      var over = name(Sr.docs, 'Read the folder', 'file') + name(Sr.vdb, 'from_documents', 'database') + name(Sr.app, lt >= L[1] ? '2 sources back' : 'Ask, no settings', 'user');
      over += col(0, 'as the LlamaIndex starter', 'plain', inA(lt, f(0, .15)));
      over += col(1, 'no settings at all', 'sand', inA(lt, f(0, .85)));
      over += col(3, '2 sources, out of 9 nodes', 'danger', inA(lt, f(1, .25)));
      over += col(4, 'one node per file', 'sand', inA(lt, f(1, .5)));
      over += col(5, 'your index: 34 chunks', 'violet', inA(lt, f(1, .85)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    why: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Wy.docs, Wy.cut, Wy.fun], lt);
      var ents = D.Docs({ x: Wy.docs.x, y: Wy.docs.y }) + D.Chunker({ x: Wy.cut.x, y: Wy.cut.y, highlight: lt >= f(0, .15) && lt < f(0, .7) }) + D.Funnel({ x: Wy.fun.x, y: Wy.fun.y, in: 9, out: 2, highlight: lt >= f(0, .7) });
      var over = name(Wy.docs, 'Short docs', 'file') + name(Wy.cut, 'The splitter', null, 'plain', -24) + name(Wy.fun, 'The query engine');
      over += col(0, 'two defaults', 'violet', inA(lt, f(0, .1)));
      over += col(1, 'chunk size: 1,024 tokens', 'plain', inA(lt, f(0, .3)), 'file');
      over += col(2, 'each short doc: one node', 'sand', inA(lt, f(0, .55)));
      over += col(3, 'query engine keeps top 2', 'danger', inA(lt, f(0, .85)), 'file');
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    prompt: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Pr.form, Pr.m, Pr.rec], lt, 'msg', 'poison');
      var ents = D.Form({ x: Pr.form.x, y: Pr.form.y, title: 'system', rows: [{ label: 'rule 1' }, {}], mat: 'purple', highlight: lt >= L[1] && lt < f(1, .7) }) + D.Model({ x: Pr.m.x, y: Pr.m.y }) +
        D.Receipt({ x: Pr.rec.x, y: Pr.rec.y, lines: 3, highlight: lt >= f(1, .7) });
      var over = name(Pr.form, lt < L[1] ? 'The prompt it sent' : 'A system message, added', 'file') + name(Pr.m, 'The model', null, 'plain', -24) + name(Pr.rec, 'The answer');
      over += col(0, 'print the prompt:', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'set_global_handler("simple")', 'violet', inA(lt, f(0, .5)), 'file');
      over += col(3, 'a chat model: own system msg', 'sand', inA(lt, f(1, .15)));
      over += col(4, 'rule 1: never cite the context', 'danger', inA(lt, f(1, .4)));
      over += col(5, 'fights your citation rule', 'danger', inA(lt, f(1, .85)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    meta: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1]) {
        var r = kit(lt, { hiC: true, card: 'No salt on the card' });
        r.over += col(0, 'metadata comes first', 'plain', 1);
        r.over += col(1, 'full path on your laptop', 'danger', 1);
        r.over += col(2, 'also in the embedding', 'danger', 1);
        r.over += col(4, 'the kit adds salt', 'sand', inA(lt, f(1, .4)));
        r.over += col(5, 'the card never says so', 'sand', inA(lt, f(1, .8)));
        return r;
      }
      var a = D.Connect(Me.node, Me.m, {}), b = D.Connect(Me.node, Me.emb, {});
      var ents = D.Docs({ x: Me.node.x, y: Me.node.y, count: 1, highlight: lt < f(0, .5) }) + D.Model({ x: Me.m.x, y: Me.m.y, highlight: lt >= f(0, .3) && lt < f(0, .7) }) +
        D.Embedder({ x: Me.emb.x, y: Me.emb.y, highlight: lt >= f(0, .7) });
      var over = name(Me.node, 'One node', 'file') + name(Me.m, 'As the LLM sees it') + name(Me.emb, 'The embedding');
      over += col(0, 'metadata comes first', 'plain', inA(lt, f(0, .3)));
      over += col(1, 'full path on your laptop', 'danger', inA(lt, f(0, .55)));
      over += col(2, 'also in the embedding', 'danger', inA(lt, f(0, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    own: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Ow.lens, Ow.form, Ow.app], lt);
      var ents = D.Lens({ x: Ow.lens.x, y: Ow.lens.y }) + D.Form({ x: Ow.form.x, y: Ow.form.y, title: 'li_rag.py', rows: [{ label: 'parser' }, { label: 'top k' }, { label: 'prompt' }], highlight: true }) + D.App({ x: Ow.app.x, y: Ow.app.y });
      var over = name(Ow.lens, 'Each finding') + name(Ow.form, 'One setting each', 'file', 'plain', -24) + name(Ow.app, 'Your choices', 'check');
      over += col(0, 'you choose the parser', 'mint', inA(lt, f(0, .3)), 'check');
      over += col(1, 'the top k', 'mint', inA(lt, f(0, .5)), 'check');
      over += col(2, 'the prompt', 'mint', inA(lt, f(0, .65)), 'check');
      over += col(3, 'the metadata the model sees', 'mint', inA(lt, f(0, .85)), 'check');
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    lc: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[2]) {
        var g = zig([Gt.vdb, Gt.gate, Gt.m], lt);
        var en = D.VectorDB({ x: Gt.vdb.x, y: Gt.vdb.y }) + D.Gate({ x: Gt.gate.x, y: Gt.gate.y, state: 'closed', highlight: true }) + D.Model({ x: Gt.m.x, y: Gt.m.y });
        var ov = name(Gt.vdb, 'Scores back', 'database') + name(Gt.gate, 'MIN_SCORE, your code', null, 'plain', -24) + name(Gt.m, 'The model');
        ov += col(0, 'no prefix option', 'plain', 1);
        ov += col(1, 'both prefixes, every question', 'danger', 1);
        ov += col(3, 'no refusal gate, either one', 'danger', inA(lt, f(2, .3)));
        ov += col(4, 'LangChain returns scores', 'plain', inA(lt, f(2, .6)));
        ov += col(5, 'lc_rag.py filters on them', 'mint', inA(lt, f(2, .85)), 'check');
        return { links: g.links, ents: en, packets: g.pk, over: ov };
      }
      var z = zig([Lc.app, Lc.emb, Lc.vdb], lt, 'req', 'mine'), bad = lt >= L[1];
      var ents = D.App({ x: Lc.app.x, y: Lc.app.y }) + D.Embedder({ x: Lc.emb.x, y: Lc.emb.y, highlight: true }) + D.VectorDB({ x: Lc.vdb.x, y: Lc.vdb.y });
      var over = name(Lc.app, 'A question', 'user') + name(Lc.emb, bad ? 'embed_query' : 'OllamaEmbeddings', null, bad ? 'danger' : 'plain', -24) + name(Lc.vdb, 'Search', 'database');
      over += col(0, 'no prefix option for nomic', 'sand', inA(lt, f(0, .3)));
      over += col(1, 'lc_rag.py: a tiny subclass', 'violet', inA(lt, f(0, .8)), 'file');
      over += col(3, 'look inside embed_query', 'plain', inA(lt, f(1, .2)));
      over += col(4, 'it calls embed_documents', 'plain', inA(lt, f(1, .35)));
      over += col(5, 'both prefixes, every question', 'danger', inA(lt, f(1, .8)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    tracing: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, li = lt >= L[1];
      var a = D.Connect(Tr.app, Tr.lens, {}), b = D.Connect(Tr.app, Tr.led, {});
      var ents = D.App({ x: Tr.app.x, y: Tr.app.y }) + D.Lens({ x: Tr.lens.x, y: Tr.lens.y, highlight: li ? lt < f(1, .5) : lt < f(0, .5) }) +
        D.Ledger({ x: Tr.led.x, y: Tr.led.y, rows: 5, highlight: li ? lt >= f(1, .5) : lt >= f(0, .5) });
      var over = name(Tr.app, li ? 'LlamaIndex' : 'LangChain', 'user') + name(Tr.lens, li ? 'The simple handler' : 'set_debug(True)', null, 'plain', li ? 0 : 40) + name(Tr.led, li ? 'OpenTelemetry, Langfuse' : 'LangSmith traces', 'file');
      over += col(0, 'set_debug: every model call', 'plain', inA(lt, f(0, .35)));
      over += col(1, 'LangSmith: variable + key', 'plain', inA(lt, f(0, .85)));
      over += col(3, 'simple handler: each prompt', 'plain', inA(lt, f(1, .35)));
      over += col(4, 'many tools plug in', 'violet', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var r = kit(lt, { hiC: lt < L[1], hiP: lt >= L[1], card: 'Read the recipe' });
      r.over += col(0, 'print one real prompt', 'violet', inA(lt, f(0, .25)));
      r.over += col(1, 'and the retrieved chunks', 'violet', inA(lt, f(0, .55)));
      r.over += col(2, 'set the chunking yourself', 'mint', inA(lt, f(0, .8)), 'check');
      r.over += col(3, 'the top k, the prompt', 'mint', inA(lt, f(0, .95)), 'check');
      r.over += col(5, 'next: the version trap', 'plain', inA(lt, f(1, .4)));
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

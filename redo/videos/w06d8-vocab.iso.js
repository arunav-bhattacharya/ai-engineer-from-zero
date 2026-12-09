/* House 3D frames for "LangChain and LlamaIndex, side by side" (w06d8-vocab).
   draw(t) renders the frame at time t from window.TL alone. Every object sits on a grid node (x = 14i, y = 7j, i + j even),
   links come from Connect along the U and V axes, packets ride the pts that Connect returns.
   The words on each box. Meal kit cast from the first video of Frameworks: LangChain and LlamaIndex: the kit is an orange container, the recipe card is a form, the cook is a person. LangChain scenes show create_agent (a model in a tool loop), the packages (containers that depend on langchain-core), LCEL (a pipe chain) and the siblings. LlamaIndex scenes show Document to Node, the index, retriever and synthesizer, and the global Settings. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, Say = D.Say;
  var VB = [-400, -214, 800, 450];
  window.setupMeasure = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '700 10.5px Comfortaa'; D.measure = function (t) { return c.measureText(t).width; }; };
  var SC = {}, ORDER = TL.scenes.map(function (s, i) { SC[s.id] = s; s.i = i; return s.id; });
  var BEAT = { pickup: 'The words on the box', lc1: 'LangChain one', packages: 'Several packages', lcel: 'The pipe style', siblings: 'Two siblings, two-step RAG', li: 'Documents and Nodes', index: 'Index, retriever, synthesizer', kit: 'In meal kit words', settings: 'Settings and LlamaParse', moral: 'The moral' };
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


  // the bag -(U)-> the kit -(V)-> you, the cook
  var Mk = { bag: G.container(-252, -14), kit: G.container(-112, 56), cook: G.person(28, -14) };
  // create_agent -(U)-> tools, in a loop -(V)-> task done
  var Ag = { m: G.model(-252, -14), tool: G.tool(-112, 56), app: G.app(28, -14) };
  // langchain -(U)-> langchain-core <-(V)- one package per provider
  var Pk = { lc: G.container(-252, -14), core: G.container(-112, 56), prov: G.container(28, -14) };
  // prompt -(U)-> model -(V)-> output
  var Pp = { form: G.form(-252, -14), m: G.model(-112, 56), rec: G.receipt(28, -14) };
  // create_agent -(V)-> LangGraph, -(U)-> LangSmith
  var Sb = { m: G.model(-252, 56), graph: G.container(-112, -14), smith: G.ledger(-112, 126) };
  // search -(U)-> the model -(V)-> the answer
  var Tw = { vdb: G.vdb(-252, -14), m: G.model(-112, 56), app: G.app(28, -14) };
  // a Document -(U)-> the parser -(V)-> Nodes
  var Dn = { docs: G.docs(-252, -14), cut: G.chunker(-112, 56), nodes: G.chunks(28, -14, 4, .33) };
  // VectorStoreIndex -(U)-> retriever -(V)-> synthesizer
  var Ix = { vdb: G.vdb(-252, -14), lens: G.lens(-112, 56), m: G.model(28, -14) };
  // the bag -(U)-> the fridge -(V)-> the recipe card
  var Kt = { bag: G.container(-252, -14), fridge: G.shelf(-112, 56), card: G.form(28, -14) };
  // Settings -(V)-> the LLM, -(U)-> the embedding model
  var St = { set: G.form(-252, 56), m: G.model(-112, -14), emb: G.embedder(-112, 126) };
  // PDFs -(U)-> LlamaParse -(V)-> parsed text
  var Lp = { pdf: G.docs(-252, -14), tool: G.tool(-112, 56), out: G.docs(28, -14) };
  // the kit -(V)-> LangChain, -(U)-> LlamaIndex; both -> you, the cook
  var Mo = { kit: G.container(-252, 56), lc: G.container(-112, -14), li: G.container(-112, 126), cook: G.person(28, 56) };
  var CARDS = [{ c: BLUE }, { c: GREEN }, { c: ORANGE }, { c: VIOLET }];

  function zig(o, lt, a0, b0) {
    var a = D.Connect(o[0], o[1], {}), b = D.Connect(o[1], o[2], {});
    return { links: a.svg + b.svg, pk: loop(a.pts, lt, .3, 99, 1.3, a0 || 'msg', false, 'rect') + loop(b.pts, lt, 1, 99, 1.3, b0 || 'mine', false, 'rect') };
  }

  var S = {
    pickup: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Mk.bag, Mk.kit, Mk.cook], lt);
      var ents = D.Container({ x: Mk.bag.x, y: Mk.bag.y, label: 'LangChain', highlight: lt >= f(0, .3) && lt < f(0, .6) }) +
        D.Container({ x: Mk.kit.x, y: Mk.kit.y, mat: 'orange', label: 'LlamaIndex', highlight: lt >= f(0, .6) }) + D.Person({ x: Mk.cook.x, y: Mk.cook.y, role: 'person', face: 'left' });
      var over = name(Mk.bag, 'One box of words') + name(Mk.kit, 'Another box', null, 'plain', -24) + name(Mk.cook, 'You, the cook', 'user');
      over += col(0, 'read the box first', 'violet', inA(lt, f(0, .2)));
      over += col(1, 'five stages, new names', 'plain', inA(lt, f(0, .6)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    lc1: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Ag.m, Ag.tool, {}), b = D.Connect(Ag.tool, Ag.app, {});
      var ents = D.Model({ x: Ag.m.x, y: Ag.m.y, highlight: lt < L[1] }) + D.Tool({ x: Ag.tool.x, y: Ag.tool.y, highlight: lt >= L[1] && lt < f(1, .5) }) + D.App({ x: Ag.app.x, y: Ag.app.y });
      var over = name(Ag.m, 'create_agent') + name(Ag.tool, 'Tools, in a loop', null, 'plain', -24) + name(Ag.app, 'Task done', 'check');
      over += col(0, 'langchain 1.4.7', 'plain', inA(lt, f(0, .3)), 'file');
      over += col(1, 'rewrite for version 1.0', 'plain', inA(lt, f(0, .1)));
      over += col(2, 'create_agent: the standard', 'violet', inA(lt, f(0, .75)));
      over += col(4, 'agent: tools in a loop', 'plain', inA(lt, f(1, .2)));
      over += col(5, 'a later lesson builds one', 'plain', inA(lt, f(1, .4)));
      over += col(6, 'middleware: hooks per call', 'violet', inA(lt, f(1, .75)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'req', true) + loop(b.pts, lt, 1.2, 99, 1.6, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    packages: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Pk.lc, Pk.core, {}), b = D.Connect(Pk.prov, Pk.core, {});
      var ents = D.Container({ x: Pk.lc.x, y: Pk.lc.y, label: 'langchain', highlight: lt < f(0, .45) }) + D.Container({ x: Pk.core.x, y: Pk.core.y, mat: 'blue', label: 'core', highlight: lt >= f(0, .45) && lt < L[1] }) +
        D.Container({ x: Pk.prov.x, y: Pk.prov.y, mat: 'green', label: 'provider', highlight: lt >= L[1] && lt < f(1, .6) });
      var over = name(Pk.lc, 'Agents and models') + name(Pk.core, 'Base types', null, 'plain', -24) + name(Pk.prov, 'One per provider');
      over += col(0, 'langchain: agents, models', 'plain', inA(lt, f(0, .3)), 'file');
      over += col(1, 'langchain-core: base types', 'plain', inA(lt, f(0, .7)), 'file');
      over += col(3, 'text splitters: own package', 'plain', inA(lt, f(1, .2)), 'file');
      over += col(4, 'one package per provider', 'plain', inA(lt, f(1, .45)), 'file');
      over += col(5, 'old chains: langchain-classic', 'sand', inA(lt, f(1, .8)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents, packets: pk, over: over };
    },

    lcel: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, old = lt >= L[1], z = zig([Pp.form, Pp.m, Pp.rec], lt);
      var ents = D.Form({ x: Pp.form.x, y: Pp.form.y, title: 'prompt', rows: [{}, { short: true }], highlight: !old }) + D.Model({ x: Pp.m.x, y: Pp.m.y }) + D.Receipt({ x: Pp.rec.x, y: Pp.rec.y, lines: 3, highlight: old });
      var over = name(Pp.form, old ? 'An older tutorial' : 'prompt |', 'file') + name(Pp.m, old ? 'Pipe after pipe' : 'model', null, 'plain', -24) + name(Pp.rec, 'Output');
      over += col(0, 'prompt | model', 'violet', inA(lt, f(0, .3)), 'file');
      over += col(1, 'that style: LCEL', 'plain', inA(lt, f(0, .6)));
      over += col(2, 'still in langchain-core', 'plain', inA(lt, f(0, .9)));
      over += col(4, 'v1 docs: create_agent', 'violet', inA(lt, f(1, .3)));
      over += col(5, 'many pipes: an older post', 'sand', inA(lt, f(1, .75)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    siblings: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1]) {
        var z = zig([Tw.vdb, Tw.m, Tw.app], lt);
        var ents = D.VectorDB({ x: Tw.vdb.x, y: Tw.vdb.y, highlight: lt < f(1, .5) }) + D.Model({ x: Tw.m.x, y: Tw.m.y }) + D.App({ x: Tw.app.x, y: Tw.app.y });
        var over = name(Tw.vdb, '1. Retrieve', 'database') + name(Tw.m, '2. Generate', null, 'plain', -24) + name(Tw.app, 'The answer', 'user');
        over += col(0, 'LangGraph: orchestration', 'plain', 1);
        over += col(1, 'LangSmith: traces and evals', 'plain', 1);
        over += col(3, 'two-step RAG: your design', 'violet', inA(lt, f(1, .2)));
        over += col(4, 'retrieval always comes first', 'mint', inA(lt, f(1, .4)), 'check');
        over += col(5, 'agentic RAG: agent decides', 'plain', inA(lt, f(1, .7)));
        over += col(6, 'agents: a later lesson', 'plain', inA(lt, f(1, .9)));
        return { links: z.links, ents: ents, packets: z.pk, over: over };
      }
      var a = D.Connect(Sb.m, Sb.graph, {}), b = D.Connect(Sb.m, Sb.smith, {});
      var ents2 = D.Model({ x: Sb.m.x, y: Sb.m.y }) + D.Container({ x: Sb.graph.x, y: Sb.graph.y, mat: 'blue', label: 'graph', highlight: lt >= f(0, .2) && lt < f(0, .6) }) +
        D.Ledger({ x: Sb.smith.x, y: Sb.smith.y, rows: 5, highlight: lt >= f(0, .6) });
      var over2 = name(Sb.m, 'create_agent') + name(Sb.graph, 'LangGraph') + name(Sb.smith, 'LangSmith, hosted', 'file');
      over2 += col(0, 'LangGraph: orchestration', 'violet', inA(lt, f(0, .3)));
      over2 += col(1, 'create_agent runs on it', 'plain', inA(lt, f(0, .5)));
      over2 += col(2, 'LangSmith: traces and evals', 'violet', inA(lt, f(0, .85)));
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'mine', false, 'rect');
      return { links: a.svg + b.svg, ents: ents2, packets: pk, over: over2 };
    },

    li: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Dn.docs, Dn.cut, Dn.nodes], lt);
      var ents = D.Docs({ x: Dn.docs.x, y: Dn.docs.y, count: 1, highlight: lt >= L[1] && lt < f(1, .45) }) + D.Chunker({ x: Dn.cut.x, y: Dn.cut.y }) +
        D.Chunks({ x: Dn.nodes.x, y: Dn.nodes.y, cards: CARDS, over: .33, highlight: lt >= f(1, .45) });
      var over = name(Dn.docs, 'A Document', 'file') + name(Dn.cut, 'Parser', null, 'plain', -24) + name(Dn.nodes, 'Nodes');
      over += col(0, 'focus: your data, in an LLM', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'llama-index-core 0.14.25', 'plain', inA(lt, f(0, .55)), 'file');
      over += col(2, 'still before 1.0', 'sand', inA(lt, f(0, .85)));
      over += col(4, 'Document: any data source', 'violet', inA(lt, f(1, .2)));
      over += col(5, 'here: one markdown file', 'plain', inA(lt, f(1, .35)));
      over += col(6, 'Node: a chunk of a Document', 'violet', inA(lt, f(1, .6)));
      over += col(7, 'the atomic unit of data', 'mint', inA(lt, f(1, .9)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    index: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, qe = lt >= L[1], z = zig([Ix.vdb, Ix.lens, Ix.m], lt);
      var ents = D.VectorDB({ x: Ix.vdb.x, y: Ix.vdb.y, highlight: lt < f(0, .35) }) + D.Lens({ x: Ix.lens.x, y: Ix.lens.y, highlight: qe || (lt >= f(0, .35) && lt < f(0, .65)) }) +
        D.Model({ x: Ix.m.x, y: Ix.m.y, highlight: qe || lt >= f(0, .65) });
      var over = name(Ix.vdb, 'VectorStoreIndex', 'database') + name(Ix.lens, 'Retriever') + name(Ix.m, 'Response synthesizer');
      over += col(0, 'embeds nodes, stores vectors', 'plain', inA(lt, f(0, .2)));
      over += col(1, 'retriever: closest nodes', 'plain', inA(lt, f(0, .5)));
      over += col(2, 'synthesizer: prompt, model', 'plain', inA(lt, f(0, .85)));
      over += col(4, 'query engine: two parts', 'violet', inA(lt, f(1, .2)));
      over += col(5, 'retriever + synthesizer', 'violet', inA(lt, f(1, .45)));
      over += col(6, 'question in, answer out', 'mint', inA(lt, f(1, .8)), 'check');
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    kit: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); }, z = zig([Kt.bag, Kt.fridge, Kt.card], lt, 'mine', 'mine');
      var ents = D.Container({ x: Kt.bag.x, y: Kt.bag.y, mat: 'orange', label: 'bag', highlight: lt < f(0, .3) }) + D.Shelf({ x: Kt.fridge.x, y: Kt.fridge.y, highlight: lt >= f(0, .5) && lt < f(0, .75) }) +
        D.Form({ x: Kt.card.x, y: Kt.card.y, title: 'recipe', rows: [{}, {}, { short: true }], highlight: lt >= f(0, .75) });
      var over = name(Kt.bag, 'Grocery bag') + name(Kt.fridge, 'The fridge', null, 'plain', -24) + name(Kt.card, 'Recipe card', 'file');
      over += col(0, 'grocery bag: a Document', 'violet', inA(lt, f(0, .15)));
      over += col(1, 'one chopped item: a Node', 'violet', inA(lt, f(0, .35)));
      over += col(2, 'fridge: the index', 'violet', inA(lt, f(0, .6)));
      over += col(3, 'recipe card: query engine', 'violet', inA(lt, f(0, .85)));
      return { links: z.links, ents: ents, packets: z.pk, over: over };
    },

    settings: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      if (lt >= L[1]) {
        var z = zig([Lp.pdf, Lp.tool, Lp.out], lt);
        var ents = D.Docs({ x: Lp.pdf.x, y: Lp.pdf.y }) + D.Tool({ x: Lp.tool.x, y: Lp.tool.y, highlight: lt < f(1, .55) }) + D.Docs({ x: Lp.out.x, y: Lp.out.y, count: 2 });
        var over = name(Lp.pdf, 'PDFs', 'file') + name(Lp.tool, 'LlamaParse, hosted', null, 'plain', -24) + name(Lp.out, 'Parsed text', 'file');
        over += col(0, 'Settings: shared defaults', 'plain', 1);
        over += col(3, 'LlamaParse: parses PDFs', 'violet', inA(lt, f(1, .3)));
        over += col(4, 'a hosted service', 'plain', inA(lt, f(1, .5)));
        over += col(5, 'markdown files: not needed', 'mint', inA(lt, f(1, .85)), 'check');
        return { links: z.links, ents: ents, packets: z.pk, over: over };
      }
      var a = D.Connect(St.set, St.m, {}), b = D.Connect(St.set, St.emb, {});
      var ents2 = D.Form({ x: St.set.x, y: St.set.y, title: 'Settings', rows: [{ label: 'llm' }, { label: 'embed' }], mat: 'purple', highlight: lt < f(0, .55) }) +
        D.Model({ x: St.m.x, y: St.m.y }) + D.Embedder({ x: St.emb.x, y: St.emb.y });
      var over2 = name(St.set, 'Global Settings', 'file') + name(St.m, 'The LLM') + name(St.emb, 'The embedding model');
      over2 += col(0, 'Settings: shared defaults', 'violet', inA(lt, f(0, .25)));
      over2 += col(1, 'every part reads them', 'plain', inA(lt, f(0, .5)));
      over2 += col(2, 'Workflows: steps on events', 'plain', inA(lt, f(0, .75)));
      over2 += col(3, 'marked with @step', 'plain', inA(lt, f(0, .92)), 'file');
      var pk = loop(a.pts, lt, .3, 99, 1.3, 'msg', false, 'rect') + loop(b.pts, lt, .8, 99, 1.3, 'msg', false, 'rect');
      return { links: a.svg + b.svg, ents: ents2, packets: pk, over: over2 };
    },

    moral: function (lt, L, E) {
      var f = function (i, x) { return L[i] + x * (E[i] - L[i]); };
      var a = D.Connect(Mo.kit, Mo.lc, {}), b = D.Connect(Mo.kit, Mo.li, {}), c = D.Connect(Mo.lc, Mo.cook, {}), d = D.Connect(Mo.li, Mo.cook, {});
      var ents = D.Container({ x: Mo.kit.x, y: Mo.kit.y, mat: 'orange', label: 'kit' }) + D.Container({ x: Mo.lc.x, y: Mo.lc.y, label: 'LangChain', highlight: lt < L[1] }) +
        D.Container({ x: Mo.li.x, y: Mo.li.y, mat: 'blue', label: 'LlamaIndex', highlight: lt >= L[1] && lt < f(1, .9) }) + D.Person({ x: Mo.cook.x, y: Mo.cook.y, role: 'person', face: 'left', highlight: lt >= f(1, .9) });
      var over = name(Mo.kit, 'Two kits') + name(Mo.lc, 'LangChain 1') + name(Mo.li, 'LlamaIndex') + name(Mo.cook, 'You, the cook', 'user');
      over += col(0, 'create_agent + middleware', 'violet', inA(lt, f(0, .3)));
      over += col(1, 'old chains: langchain-classic', 'plain', inA(lt, f(0, .6)));
      over += col(2, 'Documents to Nodes', 'violet', inA(lt, f(0, .75)));
      over += col(3, 'index, then a query engine', 'violet', inA(lt, f(0, .9)));
      over += col(5, 'next: what defaults hide', 'plain', inA(lt, f(1, .3)));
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

/* w06d8: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w06d8 · Frameworks: LangChain and LlamaIndex: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The five stages of your bot run as a zigzag: Docs -(U, 8 cells)-> Chunker -(V, 8)-> Embedder -(U, 8)-> Search -(V, 8)-> LLM.
   Under each stage, a second pill names its part: your code, LangChain or LlamaIndex, by step.
   The viewBox centres the chain (x = -28). In step 5 the main uv project stands left of the chain, and the two
   framework projects stand on the right at its mirror (x 308), 16 cells apart and centred on the chain's axis.
   Notes stand in two rows over the chain: a pair at x -288 and 232 (-28 ± 260), an odd one centred. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = {
    docs: G.docs(-252, -28), chunk: G.chunker(-140, 28), emb: G.embedder(-28, -28), vdb: G.vdb(84, 28), llm: G.model(196, -28),
    main: G.container(-364, 0), lc: G.container(308, -56), li: G.container(308, 56)
  };
  // free cells for notes (checked against every object's outline)
  // c = -1, 0, 1; d: the distance of a pair from the centre, closer in for a pair of very unequal width (default 260)
  var T = function (r, c, d) { return { x: -28 + (d || 260) * c, y: -152 + 28 * r }; };
  var STAGE = ['docs', 'chunk', 'emb', 'vdb', 'llm'];
  var NAMES = { docs: 'Load', chunk: 'Chunk', emb: 'Embed', vdb: 'Search', llm: 'Answer', main: 'main project', lc: 'envs/langchain', li: 'envs/llamaindex' };
  var PARTS = {
    mine: ['glob loop', 'chunk_markdown()', 'embed()', 'numpy dot product', 'build_prompt() + chat()'],
    lc: ['document loaders', 'text splitters', 'embeddings', 'vector stores', 'chat models'],
    li: ['readers', 'node parsers', 'embeddings', 'retrievers', 'query engines'],
    lcPkg: ['langchain-core: Document', 'langchain-text-splitters', 'langchain-ollama', 'langchain-core', 'init_chat_model'],
    liWord: ['Document', 'Nodes', 'VectorStoreIndex', 'retriever', 'response synthesizer']
  };
  var STEPS = [
    { t: 'Five stages, five ready parts', short: 'LangChain', sec: 0 },
    { t: 'LangChain 1.x: parts to wire', short: 'LlamaIndex', sec: 1 },
    { t: 'LlamaIndex: documents become nodes', short: 'Defaults', sec: 2 },
    { t: 'Half the code, and hidden choices', short: 'Pins', sec: 3 },
    { t: 'Pins fight the SDKs', short: 'When', sec: 4 },
    { t: 'Framework or plain code', short: '', sec: 5 }
  ];
  var NB = [4, 3, 3, 4, 3, 3];  // beats per step, as in the tour script
  // links that carry traffic in each beat
  var HOT = [[['dc', 'ce', 'ev', 'vl'], [], [], []], [[], ['dc', 'ce'], ['ev', 'vl']], [['dc'], ['ce', 'ev'], ['vl']],
    [[], ['vl'], ['ce'], []], [[], [], []], [[], [], ['dc']]];
  var HI = [[[], [], [], ['chunk', 'vdb']], [['llm'], ['chunk'], ['llm']], [['chunk'], ['emb', 'vdb'], ['llm']],
    [[], ['vdb'], ['emb'], ['llm']], [['main'], ['main'], ['lc', 'li']], [['docs'], ['llm'], ['chunk']]];

  // Step 6 is a choice with three answers: a flowchart (flat, no floor). One answer per beat.
  function whenFlow(b) {
    var F = { idp: 'wf', upto: b, hot: ['q', ['f', 'p', 'm'][b]],
      nodes: [{ id: 'q', kind: 'ask', x: -28, y: -100, text: 'What does your project need?', maxW: 130 },
        { id: 'f', kind: 'step', x: -300, y: 30, text: 'A framework pays off: many sources, a team standard, ready agent features, or a prototype', mat: 'green', maxW: 168 },
        { id: 'p', kind: 'step', x: -28, y: 30, text: 'Plain SDK code wins: a small fixed flow, prompts that someone reviews, exact control of retries', mat: 'blue', maxW: 168 },
        { id: 'm', kind: 'step', x: 244, y: 30, text: 'A middle path: one part, such as a splitter, inside your own code', mat: 'yellow', maxW: 168 }],
      edges: [{ from: 'q', to: 'f', via: 'h' }, { from: 'q', to: 'p' }, { from: 'q', to: 'm', via: 'h' }] };
    var pk = K({ id: 'd', kind: 'msg' }), anims = [['wf' + b, 'd', { duration: 1000 }]];
    var over = b >= 1 ? '<g class="' + (b === 1 ? 'ido-enter' : '') + '">' + P({ x: -28, y: 140, text: 'start with the API directly', tone: 'violet' }) + '</g>' : '';
    return { grid: false, links: '', ents: D.Flowchart(F), packets: pk, over: over, anims: anims,
      label: 'A flowchart with three answers. A framework pays off for many sources, a team standard, ready agent features or a prototype. Plain SDK code wins for a small fixed flow, reviewed prompts and exact control of retries. A middle path uses one part, such as a splitter, inside your own code.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 5) return whenFlow(b);
    var hot = HOT[s][b], hi = {}; HI[s][b].forEach(function (k) { hi[k] = true; });
    var hasEnvs = s === 4;
    var v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {
      dc: D.Connect(O.docs, O.chunk, { id: 'dc', variant: v('dc') }),
      ce: D.Connect(O.chunk, O.emb, { id: 'ce', variant: v('ce') }),
      ev: D.Connect(O.emb, O.vdb, { id: 'ev', variant: v('ev') })
    };
    L.vl = D.Connect(O.vdb, O.llm, { id: 'vl', variant: v('vl') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 5 && b === 0 ? 120 : 9, highlight: hi.docs }) +
      D.Chunker({ x: O.chunk.x, y: O.chunk.y, highlight: hi.chunk }) +
      D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb }) +
      D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, hit: s === 3 && b === 1 ? ['#9fd28f', '#9fd28f'] : null }) +
      D.Model({ x: O.llm.x, y: O.llm.y, mat: 'blue', highlight: hi.llm, glow: hi.llm }) +
      (hasEnvs ? D.Container({ x: O.main.x, y: O.main.y, mat: 'blue', highlight: hi.main }) +
        D.Container({ x: O.lc.x, y: O.lc.y, mat: 'green', highlight: hi.lc, enter: b === 2, dim: b < 2 }) +
        D.Container({ x: O.li.x, y: O.li.y, mat: 'purple', highlight: hi.li, enter: b === 2, dim: b < 2 }) : '');
    // the VectorDB drawing reaches about 10 px lower than geo.under allows for: the Search name and the pill under it go
    // 10 px lower; the pills under the two end stages stand 10 px outward, clear of the chunker and the search
    var nameY = function (k) { return G.under(O[k]); }, partX = function (k) { return O[k].x + (k === 'docs' ? -10 : k === 'llm' ? 10 : 0); };
    var over = STAGE.map(function (k) { var o = O[k]; return P({ x: o.x, y: nameY(k), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    if (hasEnvs) over += ['main', 'lc', 'li'].map(function (k) { return P({ x: O[k].x, y: G.under(O[k]), text: NAMES[k], tone: hi[k] ? 'mint' : 'plain' }); }).join('');
    var pk = '', anims = [], at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    var note = function (where, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: where.x, y: where.y, text: text, tone: tone }) + '</g>'; };
    var parts = function (row, tone, k) {
      return STAGE.map(function (key, i) { return note({ x: partX(key), y: nameY(key) + 30 }, row[i], tone, k); }).join('');
    };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      if (now(0)) over += parts(PARTS.mine, 'violet', 0);
      if (now(1)) over += parts(PARTS.lc, 'sand', 1);
      if (now(2)) over += parts(PARTS.li, 'mint', 2);
      if (now(0)) over += note(T(0, 0), 'your bot: five stages, written by hand', 'violet', 0);
      if (now(1)) over += note(T(0, 0), 'LangChain: a ready part for each stage', 'sand', 1);
      if (now(2)) over += note(T(0, 0), 'LlamaIndex: a ready part for each stage', 'mint', 2);
      if (now(3)) over += note(T(0, -1, 134), 'quality: chunk size, top k, the prompt, the refusal gate', 'sand', 3);
      if (now(3)) over += note(T(0, 1, 134), 'a framework saves glue code', 'mint', 3);
      if (now(0)) { go('dc', 'a', 'write', { duration: 900 }); go('ce', 'b', 'write', { duration: 900, delay: 500 }); go('ev', 'c', 'write', { duration: 900, delay: 1000 }); go('vl', 'd', 'heavy', { duration: 900, delay: 1500 }); }
    }
    if (s === 1) {
      over += note(T(0, -1, 200), 'langchain 1.4.7 (October 2026): create_agent and middleware', 'sand', 0);
      if (at(1)) over += parts(PARTS.lcPkg, 'sand', 1);
      if (at(1)) over += note(T(1, -1, 200), 'old chains: langchain-classic', 'violet', 1);
      if (at(2)) over += note(T(0, 1, 200), 'LangGraph runs create_agent · LangSmith traces', 'violet', 2);
      if (at(2)) over += note(T(1, 1, 200), '"2-step RAG"', 'mint', 2);
      if (now(1)) { go('dc', 'a', 'write', { duration: 900 }); go('ce', 'b', 'write', { duration: 900, delay: 700 }); }
      if (now(2)) { go('ev', 'c', 'write', { duration: 900 }); go('vl', 'd', 'heavy', { duration: 900, delay: 700 }); }
    }
    if (s === 2) {
      over += note(T(0, -1), 'llama-index-core 0.14.25 (September 2026)', 'mint', 0);
      STAGE.forEach(function (key, i) {
        var first = i <= 1 ? 0 : i <= 3 ? 1 : 2;   // Document and Nodes, then the index and retriever, then the synthesizer
        if (at(first)) over += note({ x: partX(key), y: nameY(key) + 30 }, PARTS.liWord[i], 'mint', first);
      });
      if (at(2)) over += note(T(0, 1), 'query engine = retriever + response synthesizer', 'violet', 2);
      if (at(2)) over += note(T(1, 0), 'Settings: the global defaults', 'sand', 2);
      if (now(0)) go('dc', 'a', 'write');
      if (now(1)) { go('ce', 'b', 'write', { duration: 900 }); go('ev', 'c', 'write', { duration: 900, delay: 700 }); }
      if (now(2)) go('vl', 'd', 'heavy');
    }
    if (s === 3) {
      over += note(T(0, -1), 'code lines: 129 by hand · 70 LangChain · 72 LlamaIndex', 'sand', 0);
      if (at(1)) over += note({ x: partX('vdb'), y: nameY('vdb') + 30 }, 'LlamaIndex: top k 2', 'danger', 1);
      if (at(2)) over += note(T(1, 0), 'LlamaIndex: the full file path goes into the prompt and the embedding', 'danger', 2);
      if (at(3)) over += note(T(0, 1), 'neither framework adds your refusal gate', 'danger', 3);
      if (now(1)) go('vl', 'd', 'heavy');
      if (now(2)) go('ce', 'b', 'write');
    }
    if (s === 4) {
      over += note(T(0, 1), 'langchain-anthropic 1.7.6 needs anthropic below 2.0', 'danger', 0);
      over += note(T(0, -1), 'main project: anthropic>=2.3 · uv: No solution found', 'sand', 0);
      if (at(1)) over += note(T(1, -1), 'langchain-anthropic 1.9.1: no conflict', 'mint', 1);
      if (at(2)) over += note(T(1, 1), 'pin tested versions · give new libraries a lower bound', 'mint', 2);
    }
    if (s === 5) {
      over += note(T(0, -1), 'a framework pays off: many sources, a team standard, agent features', 'mint', 0);
      if (at(1)) over += note(T(0, 1), 'plain code wins: a small fixed flow, reviewed prompts', 'violet', 1);
      if (at(2)) over += note({ x: partX('chunk'), y: nameY('chunk') + 30 }, 'one part, inside your own code', 'sand', 2);
      if (now(2)) go('dc', 'a', 'write');
    }
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Frameworks on an isometric floor. The five stages of your bot run in a chain: load, chunk, embed, search and answer. Pills under each stage name its part in your code, in LangChain and in LlamaIndex. Later steps show the defaults that the frameworks hide, and a separate uv project for each framework.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var gives = s === 0 ? (b === 0 ? ['Nothing yet', 'warn'] : b < 3 ? ['Ready parts', 'good'] : ['Less glue code', 'good'])
      : s === 1 ? ['create_agent, splitters', 'good'] : s === 2 ? ['Nodes and a query engine', 'good']
      : s === 3 ? ['Half the code', 'good'] : s === 4 ? ['Integrations', 'warn'] : ['Many loaders, fast', 'good'];
    var who = s === 0 ? (b < 3 ? ['You', 'good'] : ['You, or the defaults', 'warn']) : s === 3 ? (b < 1 ? ['Hard to see', 'warn'] : ['The defaults', 'bad'])
      : s === 4 ? (b < 2 ? ['The package pins', 'bad'] : ['Your pins', 'good']) : s === 5 ? ['You', 'good'] : ['The defaults, unless you set them', 'warn'];
    var see = s === 3 ? ['Only with tracing', 'warn'] : s === 5 ? ['Yes: print it', 'good'] : s === 4 ? ['In uv.lock', 'good'] : ['If you look', 'warn'];
    return [['What does a framework give?', gives[0], gives[1]], ['Who sets the choices?', who[0], who[1]], ['Can you see the prompt?', see[0], see[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w06d8', title: 'Frameworks: LangChain and LlamaIndex', level: 'Intermediate',
    legend: [['chunk', '#5d5466', 1], ['chunk list', '#e8834d', 1]],
    viewBox: [-468, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w06d8"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 29.766, "beats": [{"t": 0.5, "d": 7.47, "text": "Your bot has five stages: load, chunk, embed, search and answer. You wrote each one by hand."}, {"t": 8.72, "d": 6.312, "text": "LangChain has a ready part for each stage: loaders, splitters, embeddings, vector stores and chat models."}, {"t": 15.782, "d": 5.259, "text": "LlamaIndex has its own names: readers, node parsers, embeddings, retrievers and query engines."}, {"t": 21.791, "d": 6.675, "text": "A framework saves glue code. Quality still comes from chunk size, top k, the prompt and the refusal gate."}], "rule": ["tip", "Analogy", "A framework is a meal kit. You cooked this meal from scratch, so you can taste the shortcuts."]}, {"dur": 22.697, "beats": [{"t": 0.5, "d": 4.546, "text": "LangChain 1.4.7 centers on create_agent and middleware."}, {"t": 5.796, "d": 8.221, "text": "The code lives in several packages: the core, the splitters, and one integration package per provider. Old chains moved to langchain-classic."}, {"t": 14.767, "d": 6.63, "text": "LangGraph runs create_agent, and LangSmith records traces. The docs call your design 2-step RAG."}], "rule": ["insight", "Key idea", "Treat tutorials with many pipes as older. The v1 docs build around create_agent."]}, {"dur": 21.906, "beats": [{"t": 0.5, "d": 5.992, "text": "In LlamaIndex, a Document is one markdown file. A node parser cuts it into Nodes."}, {"t": 7.242, "d": 6.193, "text": "A VectorStoreIndex embeds the nodes and stores the vectors. A retriever finds the closest nodes."}, {"t": 14.185, "d": 6.421, "text": "A query engine is a retriever plus a response synthesizer. A global Settings object holds the defaults."}], "rule": ["warn", "The trap", "The defaults live in Settings. Print them before you trust them."]}, {"dur": 24.592, "beats": [{"t": 0.5, "d": 5.385, "text": "Your three files: 129 lines. LangChain: 70. LlamaIndex: 72. The frameworks also do less."}, {"t": 6.135, "d": 5.385, "text": "The LlamaIndex query engine keeps only the top 2 nodes unless you set similarity_top_k."}, {"t": 11.769, "d": 6.154, "text": "LlamaIndex also puts the full file path of each node into the prompt and the embedding."}, {"t": 18.173, "d": 5.769, "text": "Neither framework adds your refusal gate. LangChain returns scores, so you can filter on MIN_SCORE."}], "silent": true, "rule": ["next", "Rule", "Before you ship, print one real prompt and the retrieved chunks. Then set the chunking, the top k and the prompt yourself."]}, {"dur": 24.342, "beats": [{"t": 0.5, "d": 6.923, "text": "langchain-anthropic 1.7.6 requires anthropic below 2.0. Your project asks for 2.3 or newer, so uv finds no solution."}, {"t": 7.673, "d": 7.692, "text": "Version 1.9.1 has no such limit. But the conflict comes back each time an SDK moves faster than the framework."}, {"t": 15.615, "d": 8.077, "text": "The fix: give each framework its own uv project in envs/. Pin tested versions, and give new libraries a lower bound."}], "silent": true, "rule": ["warn", "The trap", "A project can hold only one version of each library."]}, {"dur": 21.451, "beats": [{"t": 0.5, "d": 5.815, "text": "A framework pays off for many sources, a team standard, ready agent features, or a prototype."}, {"t": 7.065, "d": 7.153, "text": "Plain SDK code wins for a small fixed flow, prompts that someone reviews, and exact control of retries."}, {"t": 14.968, "d": 5.183, "text": "A middle path works too: use one part, such as a splitter, inside your own code."}], "rule": ["insight", "Key idea", "Start with the API directly. If you use a framework, understand the code under it."]}]} };
  window.LESSON_STAGE = keep;
})();

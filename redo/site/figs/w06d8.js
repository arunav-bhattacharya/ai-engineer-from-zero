/* w06d8 · Frameworks: the flat figures of the lesson page. One figure for each part; the kind comes from the text (figs/kinds.js).
   The numbers come from the labs of the lesson, on the test Mac (see redo/RETROFIT.md, section 12, item 22). */
(function () {
  var O = window.Origin, K = window.OriginKinds;

  /* parts · map (a table). Claim: each stage has a ready part. Reason: five stages with the same two properties. The accent is the line of choices that stay yours. */
  function parts(phone) {
    var s = K.size(phone), kids = [], w = phone ? 108 : 200, g = phone ? 4 : 16, xs = [s.C - w - g, s.C, s.C + w + g];
    ['LANGCHAIN', 'YOUR STAGE', 'LLAMAINDEX'].forEach(function (t, i) { kids.push(K.caps(xs[i], 20, t)); });
    [['loader', 'load', 'reader'], ['text splitter', 'chunk', 'node parser'], ['embedder', 'embed', 'embedder'], ['vector store', 'search', 'retriever'], ['chat model', 'answer', 'engine']].forEach(function (r, k) {
      var y = 50 + k * 42;
      r.forEach(function (t, i) { kids.push(K.cell(xs[i], y, w, 32, i === 1 ? 'sky' : 'mint', t, { strong: i === 1 })); });
    });
    kids.push(K.cell(s.C, 276, 3 * w + 2 * g, 48, 'accent', 'still your choice', { s: 'chunk size, top k, prompt, refusal', strong: true }));
    return { svg: O.svg(s.W, 312, 'A table with your five stages in the middle and the part of each framework at the sides. Load: a loader in LangChain, a reader in LlamaIndex. Chunk: a text splitter, a node parser. Embed: an embedder in both. Search: a vector store, a retriever. Answer: a chat model, an engine. Under the table: chunk size, top k, the prompt and the refusal stay your choice.', kids), legend: null };
  }

  /* packages · anatomy. Claim: the bot needs four packages and no agent. Reason: one program and the parts that it takes. The accent is the part that needs help. */
  function packages(phone) {
    return K.anatomy(phone, [
      { g: 'YOUR BOT TAKES', t: 'langchain-text-splitters', s: 'cuts at each heading', m: 'mint' },
      { t: 'langchain-ollama', s: 'embeds, but adds no prefix', m: 'accent' },
      { t: 'langchain-core', s: 'keeps the vectors in memory', m: 'mint' },
      { t: 'langchain', s: 'connects the chat model', m: 'mint' },
      { g: 'YOUR BOT DOES NOT USE', t: 'langgraph', s: 'runs agents', m: 'stone' },
      { t: 'langsmith', s: 'records traces', m: 'stone' }
    ], 'The packages of LangChain. The bot takes four: the text splitters cut at each heading, langchain-ollama embeds but adds no prefix, langchain-core keeps the vectors in memory, and langchain connects the chat model. It does not use langgraph, which runs agents, or langsmith, which records traces.');
  }

  /* nodes · compare. Claim: the defaults read two whole files, your settings read four sections. Reason: the same files in two versions. The accent is the number of nodes that you get when you cut at headings. */
  function nodes(phone) {
    function side(cap, n, sub, keep, words, on) {
      return { cap: cap, h: 232, draw: function (cx, top, w, kids) {
        [['lilac', '9 files', 'the docs of the course'], [on ? 'accent' : 'stone', n, sub], ['mint', keep, words]].forEach(function (c, i) {
          var y = top + 28 + i * 80;
          kids.push(K.cell(cx, y, 230, 46, c[0], c[1], { s: c[2], strong: true, r: 7 }));
          if (i) kids.push(O.link([[cx, y - 52], [cx, y - 31]], 'call', false));
        });
      } };
    }
    return K.panels(phone, [side('DEFAULTS', '9 nodes', 'one for each file', '2 go to the model', '163 words', false), side('YOUR SETTINGS', '34 nodes', 'one for each heading', '4 go to the model', '83 words', true)],
      'The same 9 files in two versions. With the defaults, they give 9 nodes, one for each file, and 2 nodes with 163 words go to the model. With your settings, they give 34 nodes, one for each heading, and 4 nodes with 83 words go to the model.');
  }

  /* scores · chart. Claim: same model and docs, almost the same score. Reason: four numbers to compare. The accent is the bot with only defaults. */
  function scores(phone) {
    return K.rows(phone, 'CORRECT ANSWERS OF 18', [['your own code', '16', 16 / 18], ['LangChain', '15', 15 / 18], ['LlamaIndex, your settings', '15', 15 / 18], ['LlamaIndex, defaults', '17, with no source', 17 / 18, true]],
      'Four bars with the correct answers of 18. Your own code has 16, LangChain has 15, LlamaIndex with your settings has 15, and LlamaIndex with its defaults has 17, but it gives no source.');
  }

  /* versions · compare. Claim: two needs, and no version fits both. Reason: the same two packages in one project and in two. The accent is the conflict. */
  function versions(phone) {
    return K.panels(phone, [
      { cap: 'ONE PROJECT', h: 196, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 28, 250, 46, 'sky', 'llm.py', { s: 'needs anthropic 2.3 or newer', r: 7 }), K.cell(cx, top + 92, 250, 46, 'accent', 'no version fits', { s: 'uv stops', r: 7 }), K.cell(cx, top + 156, 250, 46, 'mint', 'langchain-anthropic 1.7.6', { s: 'needs anthropic below 2', r: 7 }));
      } },
      { cap: 'TWO PROJECTS', h: 196, draw: function (cx, top, w, kids) {
        kids.push(K.cell(cx, top + 28, 250, 46, 'sky', 'llm.py', { s: 'the main project', r: 7 }), O.tag(cx, top + 66, 'anthropic 2.3', { tone: 'good' }), K.cell(cx, top + 118, 250, 46, 'mint', 'langchain-anthropic 1.7.6', { s: 'envs/langchain', r: 7 }), O.tag(cx, top + 156, 'anthropic 1.17', { tone: 'good' }));
      } }
    ], 'Two ways to install. In one project, llm.py needs anthropic 2.3 or newer, and langchain-anthropic 1.7.6 needs a version below 2. No version fits, so uv stops. In two projects, the main project has anthropic 2.3, and envs/langchain has anthropic 1.17.');
  }

  /* prompt · anatomy. Claim: the framework writes a part of your prompt. Reason: one text and its parts. The accent is the rule that forbids a source. */
  function prompt(phone) {
    return K.anatomy(phone, [
      { g: 'THE FRAMEWORK WROTE', t: '"You are an expert Q&A system"', s: 'a role', m: 'stone' },
      { t: '"Never directly reference ..."', s: 'a rule: no answer has a source', m: 'accent' },
      { t: 'file_path: /Users/you/...', s: 'a path on your computer', m: 'stone' },
      { g: 'YOU WROTE', t: '"The late fee is $30."', s: 'your docs', m: 'lilac' },
      { t: '"How much is the late fee?"', s: 'the question', m: 'peach' }
    ], 'One prompt with its parts. The framework wrote a role, you are an expert Q and A system, a rule, never directly reference the given context, and a file path on your computer. You wrote the docs, the late fee is 30 dollars, and the question, how much is the late fee.');
  }

  window.LESSON_FIGS = { parts: parts, packages: packages, nodes: nodes, scores: scores, versions: versions, prompt: prompt };
})();

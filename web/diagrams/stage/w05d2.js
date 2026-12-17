/* w05d2: the lesson diagram for the diagram playlist (diagramspage.py): the scene and the tour data. */
(function () {
  var keep = window.LESSON_STAGE;
/* w05d2 · Loading and chunking docs: the lesson stage, on the floor grid (x = 14i, y = 7j, i + j even).
   The ingest line: Docs -(U, 7 cells)-> Chunker -(V, 11)-> Chunks -(V, 11)-> Embedder -(U, 9)-> Vector DB.
   The Chunks row lies along V, so links reach its two ends along V.
   Step 1 swaps the vector DB for a meaning map at the same spot, to show where each vector lands.
   Step 0 checks the folder first: Docs -(V, 6)-> Lens.
   Step 4 is flat (no floor): a Flowchart, because the heading rules have three endings (split, merge, one chunk).
   The positions below are before each step's shift: every object of a step moves by DX[s] (whole cells) so that the
   step's own chain is centred on the stage, and its notes stand in two columns at the same distance from the centre.
   Each step is a run of beats (content/w05d2.tour.json): scene(step, beat) draws the moment a beat is spoken. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var BLUE = '#a9c5e8', ORANGE = '#f3b47f', GREEN = '#b3d79f', VIOLET = '#cbbae6', GREY = '#cfc5b8';
  var O0 = {
    docs: G.docs(-378, -21), lens: G.lens(-294, -63), chunker: G.chunker(-280, 28),
    emb: G.embedder(28, -126), vdb: G.vdb(154, -63), map: G.meaningMap(154, -63, 56)
  };
  var CH0 = { x: -126, y: -49 };
  var DX = [336, 56, 224, 0, 168, 112];  // per step: the chain's middle onto the stage centre
  var STEPS = [
    { t: 'Look at the folder before you cut', short: 'Blur', sec: 0 },
    { t: 'One vector per page is a blur', short: 'Fixed size', sec: 1 },
    { t: 'A fixed-size cut is blind', short: 'Headings', sec: 2 },
    { t: 'Headings make natural chunks', short: 'Header', sec: 3 },
    { t: 'A header lets a chunk stand alone', short: 'Pick', sec: 4 },
    { t: 'Read the chunks before you trust them', short: '', sec: 5 }
  ];
  var NB = [4, 4, 4, 4, 4, 4];
  // the late fee page: four sections, one colour each (the same colours as the pins on the meaning map)
  var FEE = [BLUE, ORANGE, GREEN, VIOLET];

  // Step 4 is if-then rules, so it uses a flat kind (grid: false): a Flowchart. Step 6 (four steps in order)
  // stays iso: packets that run one link after the other show the order.
  var flatNote = function (b, k, x, y, text, tone) { return '<g class="' + (b === k ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
  function flatGo(pk, anims, link, id, kind, o) { pk.s += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1000 }, o || {})]); }
  var FLOW = { idp: 'fc',
    nodes: [{ id: 'cut', kind: 'end', x: -150, y: -156, text: 'Disputes page: cut at each ## heading', mat: 'paper', maxW: 170 },
      { id: 'long', kind: 'ask', x: -150, y: -80, text: 'Section too long?' },
      { id: 'tiny', kind: 'ask', x: -150, y: 10, text: 'Section tiny?' },
      { id: 'one', kind: 'end', x: -150, y: 100, text: 'One chunk, one topic', mat: 'green' },
      { id: 'split', kind: 'end', x: 160, y: -80, text: 'Split inside: paragraphs, then sentences, then words', mat: 'blue', maxW: 170 },
      { id: 'merge', kind: 'end', x: 160, y: 10, text: 'Merge with a neighbor', mat: 'yellow' }],
    edges: [{ from: 'cut', to: 'long' }, { from: 'long', to: 'tiny', label: 'no' }, { from: 'tiny', to: 'one', label: 'no' },
      { from: 'long', to: 'split', label: 'yes' }, { from: 'tiny', to: 'merge', label: 'yes' }] };
  function flowScene(b) {
    var o = Object.assign({}, FLOW, { upto: [2, 4, 4, 4][b], hot: [['cut', 'one'], ['split', 'merge'], ['split'], []][b],
      dim: [['split', 'merge'], [], ['merge'], []][b] });   // dim the endings the narration has not reached, or has left
    var pk = { s: '' }, anims = [], over = '';
    over += flatNote(b, 0, 115, 100, '2 sections → 2 chunks, one topic each', 'mint');
    if (b >= 2) over += flatNote(b, 2, 160, -150, 'recursive splitter: it works on any text', 'violet');
    if (b >= 3) over += flatNote(b, 3, 160, 62, 'semantic chunker, default: below average', 'danger');
    if (b === 0) { flatGo(pk, anims, 'fc0', 'p0', 'msg', { duration: 600 }); flatGo(pk, anims, 'fc1', 'p1', 'msg', { duration: 700, delay: 600 }); flatGo(pk, anims, 'fc2', 'p2', 'msg', { duration: 700, delay: 1300 }); }
    if (b === 1) { flatGo(pk, anims, 'fc3', 'p3', 'msg', { duration: 1000 }); flatGo(pk, anims, 'fc4', 'p4', 'msg', { duration: 1000, delay: 1000 }); }
    if (b === 2) flatGo(pk, anims, 'fc3', 'p3', 'msg', { duration: 1100 });
    return { grid: false, links: '', ents: D.Flowchart(o), packets: pk.s, over: over, anims: anims,
      label: 'A flowchart for cutting the disputes page at each heading. Is a section too long? Then split it inside: paragraphs, then sentences, then words, as a recursive splitter does for any text. Is it tiny? Then merge it with a neighbor. Otherwise one section is one chunk with one topic: 2 sections give 2 chunks. A semantic chunker on its default settings scored below average.' };
  }

  function scene(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    if (s === 3) return flowScene(b);
    var O = {}, CH = { x: CH0.x + DX[s], y: CH0.y };
    Object.keys(O0).forEach(function (k) { O[k] = Object.assign({}, O0[k], { x: O0[k].x + DX[s] }); });
    var at = function (k) { return b >= k; }, now = function (k) { return b === k; };
    // the chunks in this beat
    var cards, over = 0;
    if (s === 1) cards = b < 2 ? [{ c: FEE }] : FEE.map(function (c, i) { return { c: c, lit: b === 3 && i === 3 }; });
    if (s === 2) {
      over = 1 / 3;
      cards = [{ c: BLUE }, { c: [BLUE, BLUE, BLUE, GREEN] }, { c: [BLUE, GREEN, GREEN, GREEN], mark: at(2) ? 'bad' : null, lit: at(2) }, { c: GREEN }];
      cards.forEach(function (cd, i) { cd.n = i + 1; });
    }
    if (s === 3) cards = [{ c: BLUE, mark: 'ok', lit: now(0) }, { c: GREEN, mark: 'ok', lit: now(0) }];
    if (s === 4) cards = FEE.map(function (c, i) { return { c: c, head: at(1), lit: i === 2 && b < 3, mark: i === 2 ? (at(1) ? 'ok' : 'bad') : null }; });
    if (s === 5) cards = FEE.map(function (c, i) { return { c: c, head: true, n: '#' + (i + 1), lit: b === 1 && i === 1 }; });
    var chunks = cards ? G.chunks(CH.x, CH.y, cards.length, over) : null;
    var useEmb = s === 1 || s >= 4, useVdb = s === 5, useMap = s === 1;
    // links: solid while they carry traffic in this beat
    var HOT = {
      0: [['dl'], ['dl'], [], []], 1: [['ce', 'em'], ['em'], ['dc', 'kc', 'ce', 'em'], ['em']], 2: [['dc', 'kc'], [], [], []],
      3: [['dc', 'kc'], [], [], []], 4: [[], [], [], ['ce']], 5: [[], [], ['ce', 'ev'], []]
    };
    var hot = HOT[s][b], v = function (id) { return hot.indexOf(id) >= 0 ? 'solid' : 'dashed'; };
    var L = {};
    if (s === 0) L.dl = D.Connect(O.docs, O.lens, { id: 'dl', variant: v('dl') });
    if (s > 0) {
      L.dc = D.Connect(O.docs, O.chunker, { id: 'dc', variant: v('dc') });
      L.kc = D.Connect(O.chunker, chunks, { id: 'kc', variant: v('kc') });
    }
    if (useEmb) L.ce = D.Connect(chunks, O.emb, { id: 'ce', variant: v('ce') });
    if (useMap) L.em = D.Connect(O.emb, O.map, { id: 'em', variant: v('em') });
    if (useVdb) L.ev = D.Connect(O.emb, O.vdb, { id: 'ev', variant: v('ev') });
    var links = Object.keys(L).map(function (k) { return L[k].svg; }).join('');
    // the meaning map in step 1: the whole-page pin, the four section pins, the question
    var pts = [];
    if (useMap) {
      pts.push({ u: 0, v: 0, color: GREY, label: 'whole page', dim: at(2) });
      if (at(1)) pts.push({ u: 44, v: 36, color: '#f6cd82', label: 'question', hi: now(3) });
      if (at(2)) pts.push({ u: -38, v: -18, color: BLUE }, { u: -18, v: 36, color: ORANGE }, { u: 22, v: -36, color: GREEN }, { u: 32, v: 18, color: VIOLET, hi: now(3) });
    }
    var hiDocs = (s === 0 && b < 2) || (s >= 2 && s <= 3 && now(0)) || (s === 1 && now(2));
    var ents =
      D.Docs({ x: O.docs.x, y: O.docs.y, count: s === 0 || s === 5 ? 5 : null, highlight: hiDocs }) +
      (s === 0 ? D.Lens({ x: O.lens.x, y: O.lens.y, highlight: b >= 1 }) : '') +
      (s > 0 ? D.Chunker({ x: O.chunker.x, y: O.chunker.y, highlight: (s === 2 || s === 3) && now(0), dim: s === 1 && b < 2 }) : '') +
      (useMap ? D.MeaningMap({ x: O.map.x, y: O.map.y, s: 56, points: pts, highlight: now(3) }) : '') +
      (useVdb ? D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: now(2) }) : '') +
      (useEmb ? D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: (s === 1 && (now(0) || now(2))) || (s === 4 && now(3)) || (s === 5 && now(2)) }) : '') +
      (cards ? D.Chunks({ x: CH.x, y: CH.y, cards: cards, over: over }) : '') +
      (s === 5 && at(3) ? D.Lens({ x: CH.x, y: 37, highlight: true }) : '');
    // name pills
    var docName = s === 0 || s === 5 ? 'Help docs' : s === 2 || s === 3 ? 'Disputes page' : 'Late fee page';
    var over_ = P({ x: O.docs.x, y: G.under(O.docs), text: docName, tone: hiDocs ? 'mint' : 'plain' });
    if (s === 0) over_ += P({ x: O.lens.x + 20, y: O.lens.y + 70, text: 'corpus_stats.py', tone: b >= 1 ? 'mint' : 'plain' });
    if (s > 0) over_ += P({ x: O.chunker.x, y: G.under(O.chunker), text: s === 2 ? 'Fixed size: 30 words' : s === 3 ? 'By headings' : 'Chunker', tone: 'plain' });
    if (cards) over_ += P({ x: CH.x + (cards.length === 1 ? 56 : 28), y: CH.y + 40,  // the long one-chunk name clears the link in
      text: cards.length === 1 ? '1 chunk: the whole page' : cards.length + ' chunks', tone: 'plain' });
    if (useEmb) over_ += P({ x: O.emb.x - (useMap ? 40 : 0), y: G.under(O.emb),  // left of the meaning map's corner
      text: 'Embedder', tone: 'plain' });
    if (useMap) over_ += P({ x: O.map.x + 70, y: O.map.y + 76, text: 'Meaning map', tone: 'plain' });
    if (useVdb) over_ += P({ x: O.vdb.x, y: G.under(O.vdb),  // clear of the drum
      text: 'Vector DB', tone: 'plain' });
    var pk = '', anims = [];
    var note = function (x, y, text, tone, k) { return '<g class="' + (now(k) ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: text, tone: tone }) + '</g>'; };
    var say = function (x, y, text, tone, tail, k) { return S({ x: x, y: y, text: text, tone: tone, tail: tail, max: 300, enter: now(k) }); };
    var go = function (link, id, kind, o) { pk += K({ id: id, kind: kind }); anims.push([link, id, Object.assign({ duration: 1300 }, o || {})]); };
    if (s === 0) {
      over_ += note(0, -150, 'a PDF needs a parser: read what it gives you', 'sand', 0);
      if (at(2)) over_ += note(-250, -40, '89%: autopay-faq.md ~ autopay.md', 'danger', 2);
      if (at(2)) over_ += note(-250, 0, '2 days or 3 days? Keep one copy.', 'ink', 2);
      if (at(3)) over_ += note(250, -40, 'a footer in 4 docs: strip it', 'sand', 3) + note(250, 0, 'fees-2024.md: an old version', 'danger', 3) + note(0, 120, 'fees.md: a table, one line per row', 'sand', 3);
      if (now(1)) { go('dl', 'd1', 'msg', { duration: 1100 }); go('dl', 'd2', 'msg', { duration: 1100, delay: 500 }); }
    }
    if (s === 1) {
      if (b < 2) over_ += note(-290, -150, 'one vector: a blur of four topics', 'danger', 0);
      if (at(1)) over_ += say(290, -150, 'Will one late payment hurt my credit report?', 'ask', 'bl', 1);
      if (at(2)) over_ += note(-290, -150, 'four sections: four sharp vectors', 'mint', 2);
      if (now(3)) over_ += note(0, 140, 'the question lands next to its section', 'mint', 3);
      if (now(0)) { go('ce', 'c1', 'msg', { duration: 1000 }); go('em', 'v1', 'mine', { duration: 1000, delay: 1000 }); }
      if (now(1)) go('em', 'q1', 'req', { duration: 1100 });
      if (now(2)) { go('dc', 'p', 'msg', { duration: 800 }); go('kc', 'p2', 'msg', { duration: 800, delay: 800 }); go('ce', 'c1', 'msg', { duration: 800, delay: 1600 }); go('em', 'v1', 'mine', { duration: 800, delay: 2400 }); }
    }
    if (s === 2) {
      over_ += note(0, -150, '74 words · starts at 0, 20, 40, 60', 'sand', 0);
      if (at(1)) over_ += note(-270, 120, 'amber: 10 words repeated from the chunk before', 'sand', 1);
      if (at(2)) over_ += note(-270, 150, 'chunk 3: two sections in one vector', 'danger', 2);
      if (at(3)) over_ += note(270, 120, '200 tokens, no overlap: precision 7.0%', 'mint', 3) + note(270, 150, '800 tokens, 400 overlap: precision 1.5%', 'danger', 3);
      if (now(0)) { go('dc', 'p', 'msg', { duration: 1000 }); go('kc', 'p2', 'msg', { duration: 1000, delay: 1000 }); }
    }
    if (s === 3) {
      over_ += note(-30, -150, 'one ## section = one chunk = one topic', 'mint', 0);
      if (at(1)) over_ += note(40, -100, 'long section: split inside · tiny: merge', 'sand', 1);
      if (at(2)) over_ += note(180, 30, 'recursive: paragraphs, then sentences, then words', 'violet', 2);
      if (at(3)) over_ += note(180, 70, 'semantic chunker, default: below average', 'danger', 3);
      if (now(0)) { go('dc', 'p', 'msg', { duration: 1000 }); go('kc', 'p2', 'msg', { duration: 1000, delay: 1000 }); }
    }
    if (s === 4) {
      over_ += say(0, -160, 'It is waived once every 12 months.', 'bot', 'bl', 0);
      if (now(0)) over_ += note(270, -30, 'what is it?', 'danger', 0);
      if (at(1)) over_ += note(270, -30, 'header: Late fees > Courtesy waiver', 'violet', 1);
      if (at(2)) over_ += note(270, 130, 'rich header: failed retrievals 5.7% → 3.7%', 'mint', 2);
      if (at(3)) over_ += note(-270, 130, 'embed the header with the chunk', 'ink', 3);
      if (now(3)) { go('ce', 'c1', 'msg', { duration: 1100 }); }
    }
    if (s === 5) {
      over_ += note(270, -165, 'headings: cut by heading · chat logs: fixed size', 'sand', 0);
      if (at(1)) over_ += note(-270, -165, 'source + heading + id: late-fees.md#2', 'violet', 1);
      if (at(2)) over_ += note(270, 130, 'new chunking: embed everything again', 'danger', 2);
      if (at(3)) over_ += note(-270, 130, 'print twenty: does each make sense alone?', 'ink', 3);
      if (now(2)) { go('ce', 'c1', 'msg', { duration: 900 }); go('ce', 'c2', 'msg', { duration: 900, delay: 450 }); go('ev', 'v1', 'mine', { duration: 900, delay: 900 }); go('ev', 'v2', 'mine', { duration: 900, delay: 1350 }); }
    }
    return { links: links, ents: ents, packets: pk, over: over_, anims: anims,
      label: 'Ingest on an isometric floor: help docs go into a chunker, which cuts them into a row of index cards, the chunks. An embedder turns each chunk into a vector for the vector database. Card colours show the section that each line came from.' };
  }
  // Readouts: questions a newcomer would ask, answered in plain words.
  function chips(s, b) {
    if (b == null || b >= NB[s]) b = NB[s] - 1;
    var cut = s === 0 ? ['Nothing yet: look first', 'warn'] : s === 1 ? (b < 2 ? ['Nothing: one whole page', 'bad'] : ['At each section', 'good'])
      : s === 2 ? ['Every 30 words', 'warn'] : s === 3 ? ['At each heading', 'good'] : s === 4 ? ['At each heading', 'good'] : ['By heading, or by size', 'good'];
    var each = s === 0 ? ['Not cut yet', 'warn'] : s === 1 ? (b < 2 ? ['A blur of four topics', 'bad'] : ['One topic', 'good'])
      : s === 2 ? (b >= 2 ? ['Chunk 3 mixes two topics', 'bad'] : ['30 words, 10 repeated', 'warn']) : s === 3 ? ['One topic', 'good']
      : s === 4 ? (b >= 1 ? ['One topic, with a header', 'good'] : ['One topic, no subject', 'bad']) : ['One topic, header, id', 'good'];
    var risk = s === 0 ? (b >= 2 ? ['Copies, footers, old pages', 'bad'] : ['Messy PDF text', 'warn']) : s === 1 ? ['A weak match', b < 2 ? 'bad' : 'good']
      : s === 2 ? ['A cut across sections', 'bad'] : s === 3 ? ['Long or tiny sections', 'warn'] : s === 4 ? (b >= 1 ? ['Low', 'good'] : ['It has no subject', 'bad']) : ['Settings you never read', 'warn'];
    return [['Where does the cut fall?', cut[0], cut[1]], ['What does one chunk hold?', each[0], each[1]], ['What can go wrong?', risk[0], risk[1]]];
  }
  window.LESSON_STAGE = {
    id: 'w05d2', title: 'Loading and chunking docs', level: 'Beginner',
    legend: [['chunk', '#efb041', 1], ['vector', '#b79ce6'], ['question', '#f3b47f'], ['overlap', '#f6cd82', 1]],
    viewBox: [-440, -190, 880, 365],
    steps: STEPS, beats: NB, chips: chips, scene: scene
  };
})();

  (window.AFZ_DIAG = window.AFZ_DIAG || {})["w05d2"] = { stage: window.LESSON_STAGE, tour: {"voices": ["algieba"], "steps": [{"dur": 34.718, "beats": [{"t": 0.5, "d": 8.475, "text": "Before you cut, you need plain text. Markdown is easy. A PDF needs a parser, and its output is often messy."}, {"t": 9.725, "d": 6.315, "text": "So look at the whole folder first. A small script, corpus_stats.py, prints its checks with no model."}, {"t": 16.789, "d": 8.288, "text": "It finds a near-copy: two AutoPay pages share 89% of their text, and they differ in one word. 2 days against 3 days."}, {"t": 25.828, "d": 7.59, "text": "It also finds a footer in 4 docs, an old fees page and a table. Strip, drop or rewrite each one before you cut."}], "rule": ["warn", "The trap", "Copies and old versions hurt search. Look before you cut."]}, {"dur": 27.98, "beats": [{"t": 0.5, "d": 7.527, "text": "Now embed the whole late fee page as one vector. The page has four topics, so its pin lands in the middle of them."}, {"t": 8.777, "d": 5.295, "text": "A question about credit reporting lands far from that pin. The whole page matches it weakly."}, {"t": 14.822, "d": 4.948, "text": "Cut the page into its four sections. Each section gets a sharp vector of its own."}, {"t": 20.52, "d": 6.16, "text": "Now the question lands right next to the credit reporting section. Aim for the smallest piece that answers one question."}], "rule": ["insight", "Key idea", "Chunk so that each vector is about one thing."]}, {"dur": 35.609, "beats": [{"t": 0.5, "d": 10.74, "text": "The simplest cutter only counts words. Here: 74 words, 30 per chunk, 10 of overlap. The chunks start at words 0, 20, 40 and 60."}, {"t": 11.99, "d": 5.422, "text": "The amber part is the overlap. Each chunk repeats the last 10 words of the chunk before it."}, {"t": 18.162, "d": 6.644, "text": "Read chunk 3. It starts in one section and runs into the next, so its vector mixes two topics."}, {"t": 25.555, "d": 8.754, "text": "In the study by Chroma, 200 tokens with no overlap gave 7% precision. 800 tokens with 400 of overlap gave 1.5%."}], "rule": ["warn", "Watch for", "Fixed size cuts across sections. Overlap saves only the sentences at the edges."]}, {"dur": 28.99, "beats": [{"t": 0.5, "d": 6.84, "text": "Now cut at each heading. The disputes page has two sections, so you get two chunks, one topic each."}, {"t": 8.09, "d": 5.878, "text": "A long section still gets a fixed-size split inside it. A tiny section merges with a neighbor."}, {"t": 14.717, "d": 5.818, "text": "A recursive splitter does this for any text: whole paragraphs first, then sentences, then words."}, {"t": 21.285, "d": 6.406, "text": "Smarter is not always better. A semantic chunker on its default settings scored below average in the same study."}], "rule": ["tip", "Tip", "Cut at headings first. Split long sections, and merge tiny ones."]}, {"dur": 31.555, "beats": [{"t": 0.5, "d": 7.825, "text": "The retriever reads each chunk alone. This one says: It is waived once every 12 months. What is it?"}, {"t": 9.075, "d": 8.57, "text": "Add a header: the doc title and the heading. Late fees, Courtesy waiver. Now the chunk says what it is about."}, {"t": 18.395, "d": 7.343, "text": "In tests by Anthropic, a richer header from an LLM cut failed retrievals from 5.7% to 3.7%."}, {"t": 26.488, "d": 3.767, "text": "Embed the header with the chunk, and keep it in the text that the model reads."}], "rule": ["next", "Rule", "Embed the header with the chunk, and show it to the model."]}, {"dur": 29.686, "beats": [{"t": 0.5, "d": 8.918, "text": "Pick the method by the docs. Docs with headings: cut by heading. Chat logs with no structure: fixed size, with a little overlap."}, {"t": 10.168, "d": 5.584, "text": "Every chunk keeps its source file, its heading and an id, such as late-fees.md#2."}, {"t": 16.502, "d": 5.797, "text": "A new chunking means that you embed everything again. So keep ingest a script that you can run again."}, {"t": 23.049, "d": 5.337, "text": "And read your chunks. Print twenty, and ask of each one: does it make sense on its own?"}], "rule": ["next", "Rule", "Read your chunks before you trust the settings."]}]} };
  window.LESSON_STAGE = keep;
})();

/* The concept video of w01d4 (RAG in one picture): one beat of the story as an isometric scene.
   The floor of the lesson stage (redo/site/scenes/w01d4.js): indexing runs down one U line, Policy docs -> Chunker ->
   Embedding model -> Vector DB; your app is the hub, Sam -(-V, 10)-> Your app, Your app -(-V, 8)-> Vector DB,
   Your app -(U, 10)-> LLM. In the first steps only the docs show, with a direct link to the app (the open book).
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move). Here win holds the colours of the hits in the Vector DB, llm the model name, and the step base an idle list
   (objects drawn faint: not built yet). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { docs: G.docs(-336, -112), chunk: G.chunker(-224, -56), embed: G.embedder(-112, 0),
    vdb: G.vdb(0, 56), app: G.app(112, 0), llm: G.model(252, 70), cust: G.person(252, -70) };
  var SLOT = { l1: [-180, -150], l2: [-180, -118], r1: [-200, 148], r2: [140, 148] };
  var SAY_AT = { cust: [270, -130], bot: [98, -110] };
  var NAME = { docs: 'Policy docs', chunk: 'Chunker', embed: 'Embedding model', vdb: 'Vector DB', app: 'Your app', cust: 'Sam' };
  var LINKS = { dc: ['docs', 'chunk'], ce: ['chunk', 'embed'], ev: ['embed', 'vdb'], av: ['app', 'vdb'], ca: ['cust', 'app'], al: ['app', 'llm'] };
  window.CONCEPT_VIEWBOX = [-470, -190, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, was = {}, hot = {}, idle = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (st.idle || []).forEach(function (k) { idle[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return prev && !was[k]; };
    var links = '', L = {}, ids = Object.keys(LINKS);
    if (!on.chunk) { LINKS.da = ['docs', 'app']; ids.push('da'); }
    ids.forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      L[id] = D.Connect(O[a], O[b], { id: id, variant: hot[id] ? 'solid' : (idle[a] || idle[b]) ? 'off' : 'dashed' }); links += L[id].svg;
    });
    delete LINKS.da;
    var ents = '';
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 5, highlight: hi.docs });
    if (on.chunk) ents += D.Chunker({ x: O.chunk.x, y: O.chunk.y, highlight: hi.chunk, dim: idle.chunk, enter: enter('chunk') });
    if (on.embed) ents += D.Embedder({ x: O.embed.x, y: O.embed.y, highlight: hi.embed, dim: idle.embed, enter: enter('embed') });
    if (on.vdb) ents += D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, dim: idle.vdb, hit: st.win && st.win.length ? st.win : null, enter: enter('vdb') });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust });
    var nm = function (k, text) { return P({ x: O[k].x, y: G.under(O[k]), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = '';
    Object.keys(NAME).forEach(function (k) { if (on[k]) over += nm(k, NAME[k]); });
    if (on.llm) over += nm('llm', st.llm);
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tone = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tone }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, who = bb[0], at2 = SAY_AT[who === 'bot' ? 'bot' : 'cust'];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: who === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 200, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A RAG pipeline on an isometric floor: policy docs, a chunker, an embedding model and a vector database on one line; Sam, your app and the LLM on the other.' };
  };
})();

/* The concept video of w05d1 (Why RAG): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w05d1.js): the customer, your app, the LLM, the help center and
   the retriever, the context window tray on the left, and the training run on the right.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move). "parts" fills the tray; "win" colours the hits of the retriever ('good' or 'bad'); "llm" is 'guess' when the
   model answers from memory (an orange chip). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { app: G.app(28, -14), cust: G.person(168, -84), llm: G.model(168, 56), docs: G.docs(-168, -112), vdb: G.vdb(-70, -63),
    train: G.hourglass(280, 0), ex: G.docs(364, 42) };
  var BUD = { x: -280, y: 56 }, CAP = 12;
  var NAME = { docs: 'Help center', vdb: 'Retriever', app: 'Your app', llm: 'LLM', cust: 'Nina', train: 'Training run', ex: 'Training examples' };
  // free places for notes (the lesson stage checked them against every object's outline)
  var SLOT = { t1: [0, -150], t2: [0, -118], tr: [246, -150], bl: [-246, 148], bm: [0, 140], br: [246, 148] };
  var SAY_AT = { cust: [300, -162], bot: [312, -114] };
  var LINKS = { ca: ['cust', 'app'], al: ['app', 'llm'], dv: ['docs', 'vdb'], av: ['vdb', 'app'], da: ['docs', 'app'], et: ['ex', 'train'], tl: ['train', 'llm'] };
  window.CONCEPT_VIEWBOX = [-440, -190, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return !!(prev && !was[k]); };
    var links = '', L = {};
    Object.keys(LINKS).forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      if (id === 'da' && on.vdb) return;
      L[id] = D.Connect(O[a], O[b], { id: id, heads: id === 'ca' || id === 'al' ? 'both' : undefined, variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    var parts = st.parts && st.parts.length ? st.parts : null;
    var ents = '';
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: st.docs || 5, highlight: hi.docs, enter: enter('docs') });
    if (on.vdb) ents += D.VectorDB({ x: O.vdb.x, y: O.vdb.y, highlight: hi.vdb, enter: enter('vdb'), hit: st.win === 'good' ? ['#9fd28f'] : st.win === 'bad' ? ['#f3b47f'] : null });
    if (on.win) ents += D.Budget({ x: BUD.x, y: BUD.y, cap: CAP, parts: parts || [], highlight: hi.win, dim: !parts });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.ex) ents += D.Docs({ x: O.ex.x, y: O.ex.y, count: 3, enter: enter('ex'), highlight: hi.ex });
    if (on.train) ents += D.Hourglass({ x: O.train.x, y: O.train.y, highlight: hi.train, enter: enter('train') });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, mat: st.llm === 'guess' ? 'orange' : 'blue', highlight: hi.llm, glow: hi.llm });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', highlight: hi.cust, enter: enter('cust') });
    var over = '';
    Object.keys(NAME).forEach(function (k) {
      if (!on[k]) return;
      over += P({ x: O[k].x, y: G.under(O[k]), text: NAME[k], tone: hi[k] ? 'mint' : 'plain' });
    });
    if (on.win) over += P({ x: -340, y: 14, text: 'Context window', tone: hi.win ? 'mint' : 'plain' });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, who = bb[0], at2 = SAY_AT[who === 'bot' ? 'bot' : 'cust'];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: who === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 240, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Three ways to give a model your facts, on an isometric floor. A customer asks your app, and your app asks the LLM. A retriever between the help center and your app fetches chunks, a context window tray shows what the prompt holds, and a training run on the right changes the model itself.' };
  };
})();

/* The concept video of w02d4 (Embeddings): one beat of the story as an isometric scene.
   The floor of the lesson stage (redo/site/scenes/w02d4.js): Mia -(U, 7)-> the embedding model <-(V, 6)- the help pages,
   then the embedding model -(V, 13)-> the map of meaning (a MeaningMap tile, half size 80). On the map, a point at local
   (u, v) sits right by u + v and down by (u - v) / 2: payments to the right, passwords at the back, recipes at the front,
   refunds on the left.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move). Here win holds the map: {points, arrows, angle}. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { cust: G.person(-280, -14), docs: G.docs(-266, 77), emb: G.embedder(-182, 35), map: G.meaningMap(0, -56, 80) };
  var SLOT = { l1: [-280, -100], l2: [-280, -70], r1: [282, -86], r2: [282, -54] };
  var SAY_AT = { cust: [-280, -138], bot: [282, -134] };
  var LINKS = { ce: ['cust', 'emb'], de: ['docs', 'emb'], em: ['emb', 'map'] };
  window.CONCEPT_VIEWBOX = [-415, -180, 830, 345];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var links = '', L = {};
    Object.keys(LINKS).forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      L[id] = D.Connect(O[a], O[b], { id: id, variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    var m = st.win || {}, ents = '';
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 3, highlight: hi.docs });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust });
    if (on.emb) ents += D.Embedder({ x: O.emb.x, y: O.emb.y, highlight: hi.emb });
    if (on.map) ents += D.MeaningMap({ x: O.map.x, y: O.map.y, s: 80, points: m.points || [], arrows: m.arrows, angle: m.angle, highlight: hi.map });
    var nm = function (k, text, dx, dy) { return P({ x: O[k].x + (dx || 0), y: G.under(O[k]) + (dy || 0), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = '';
    if (on.cust) over += nm('cust', 'Mia', 0, -6);
    if (on.docs) over += nm('docs', 'Help pages');
    if (on.emb) over += nm('emb', 'Embedding model', 16);
    if (on.map) over += P({ x: O.map.x + 10, y: O.map.y + 102, text: 'Map of meaning (squashed to 2D)', tone: hi.map ? 'mint' : 'plain' });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tone = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tone }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, who = bb[0], at2 = SAY_AT[who === 'bot' ? 'bot' : 'cust'];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: who === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'bl', max: 220, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (mv, i) {
      if (!L[mv[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: mv[1] }); anims.push([mv[0], id, { duration: 1100, delay: mv[2] || 0, back: mv[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric map of meaning. An embedding model turns a question from Mia and the help pages into arrows on a floor tile. Similar meanings point the same way.' };
  };
})();

/* The concept video of w08d6 (Memory): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w08d6.js): the user, Your code, the prompt of this call (a Budget
   tray of 12 cells), the model; under your code a store (a ledger of threads or a memory folder), a filter gate on the
   way to the store, and on the left a tool or a PDF that a tool reads.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: show, mark, parts, win, llm, notes,
   bubble, move, and the step keys of the base: store, storeName, rows, gate, side, sideName, llmMat) and the state of
   the beat before it. A step key that is a list has one value for each beat. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { user: G.person(-266, -21), app: G.app(-154, 35), win: G.budget(0, -42, 12), llm: G.model(182, -133),
    store: G.docs(0, 112), gate: G.gate(-84, 70), side: G.tool(-266, 91) };
  var SLOT = { l1: [-284, -150], l2: [-284, -118], r1: [284, -40], r2: [284, -6], r3: [284, 28], t: [-10, -168] };
  var SAY_AT = { user: [-284, -150], bot: [-284, -104] };
  var WIN_NAME = [98, 4], GATE_NAME = [-30, 57], STORE_NAME = [122, 119];
  var LINKS = { ua: ['user', 'app', 'both'], aw: ['app', 'win', 'end'], wm: ['win', 'llm', 'both'], as: ['app', 'store', 'both'],
    ag: ['app', 'gate', 'end'], gs: ['gate', 'store', 'both'], at: ['app', 'side', 'both'] };
  window.CONCEPT_VIEWBOX = [-430, -196, 860, 360];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return Array.isArray(x) ? x[Math.min(st.beat, x.length - 1)] : x; };
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return prev && !was[k]; };
    var gated = on.gate && on.store;
    var links = '', L = {};
    Object.keys(LINKS).forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      if (id === 'as' && gated) return;
      L[id] = D.Connect(O[a], O[b], { id: id, heads: LINKS[id][2], variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    var ents = '';
    if (on.store) ents += v('store') === 'ledger' ? D.Ledger({ x: O.store.x, y: O.store.y, rows: v('rows') || 0, fresh: !!v('fresh'), highlight: hi.store, enter: enter('store') })
      : D.Docs({ x: O.store.x, y: O.store.y, highlight: hi.store, enter: enter('store') });
    if (on.gate) ents += D.Gate({ x: O.gate.x, y: O.gate.y, state: v('gate') || 'open', highlight: hi.gate, enter: enter('gate') });
    if (on.side) ents += v('side') === 'pdf' ? D.Docs({ x: O.side.x, y: O.side.y, highlight: hi.side, enter: enter('side') })
      : D.Tool({ x: O.side.x, y: O.side.y, highlight: hi.side, enter: enter('side') });
    if (on.user) ents += D.Person({ x: O.user.x, y: O.user.y, role: 'customer', face: 'right', highlight: hi.user });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.win) ents += D.Budget({ x: O.win.x, y: O.win.y, cap: 12, parts: st.parts, highlight: hi.win });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, mat: v('llmMat') || 'blue', highlight: hi.llm, glow: hi.llm });
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    var over = '';
    if (on.user) over += P({ x: O.user.x, y: G.under(O.user), text: 'Anna', tone: tone('user') });
    if (on.app) over += P({ x: O.app.x, y: G.under(O.app), text: 'Your code', tone: tone('app') });
    if (on.win) over += P({ x: WIN_NAME[0], y: WIN_NAME[1], text: st.win || 'The prompt of this call', tone: tone('win') });
    if (on.llm) over += P({ x: O.llm.x, y: G.under(O.llm), text: st.llm || 'The model', tone: tone('llm') });
    if (on.store) over += P({ x: STORE_NAME[0], y: STORE_NAME[1], text: v('storeName'), tone: tone('store') });
    if (on.gate) over += P({ x: GATE_NAME[0], y: GATE_NAME[1], text: 'Filter', tone: v('gate') === 'closed' ? 'danger' : tone('gate') });
    if (on.side) over += P({ x: O.side.x, y: G.under(O.side), text: v('sideName'), tone: hi.side ? (v('side') === 'pdf' ? 'danger' : 'mint') : 'plain' });
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, at2 = SAY_AT[bb[0]];
      over += D.Say({ x: at2[0], y: at2[1], text: bb[2], tone: bb[3] || (bb[0] === 'user' ? 'ask' : 'bot'), tail: 'bl', max: 150, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1000, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'Agent memory on an isometric floor: Anna, your code, the prompt of one call in a tray, and the model; under your code a store of threads or notes behind a filter, and a tool or a PDF on the left.' };
  };
})();

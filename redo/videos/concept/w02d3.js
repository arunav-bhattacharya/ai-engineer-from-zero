/* The concept video of w02d3 (Context window): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w02d3.js): the customer or the 12 case notes, Your app, the tray
   (a Budget of 16 cells, one cell about 256 tokens), the model; plus a graphics card for the step on the default window.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptdeck.py: show, mark, parts, win, llm, notes, bubble,
   move) and the state of the beat before it, and returns a scene for IsoDiagram.Stage, with the packet moves. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { cust: G.person(-308, 0), docs: G.docs(-308, 0), app: G.app(-210, 49), win: G.budget(-28, -42, 16), llm: G.model(196, -154), gpu: G.gpu(224, 28) };
  // notes: two on the left over the free top-left corner, two on the right in the free lower-right part
  var SLOT = { l1: [-262, -168], l2: [-262, -136], r1: [236, -52], r2: [236, -20] };
  var SAY_AT = { cust: [-300, -96], bot: [-6, -172] };
  var NAME = { cust: 'Omar', docs: '12 case notes', app: 'Your app', gpu: 'GPU memory' };
  var LINKS = { ca: ['cust', 'app'], da: ['docs', 'app'], aw: ['app', 'win'], wm: ['win', 'llm'] };
  window.CONCEPT_VIEWBOX = [-422, -204, 830, 345];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return prev && !was[k]; };
    var links = '', L = {};
    Object.keys(LINKS).forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      L[id] = D.Connect(O[a], O[b], { id: id, variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    var ents = '';
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust, enter: enter('cust') });
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 12, highlight: hi.docs, enter: enter('docs') });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.win) ents += D.Budget({ x: O.win.x, y: O.win.y, cap: 16, parts: st.parts, highlight: hi.win });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    if (on.gpu) ents += D.Gpu({ x: O.gpu.x, y: O.gpu.y, memory: [{ f: .78, mat: 'yellow' }], highlight: hi.gpu, enter: enter('gpu') });
    // names: the named object of the beat has its name card in the accent (mint), as on the lesson stage
    var nm = function (k, text, x) { return P({ x: x == null ? O[k].x : x, y: G.under(O[k]), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = '';
    ['cust', 'docs', 'app', 'gpu'].forEach(function (k) { if (on[k]) over += nm(k, NAME[k]); });
    if (on.llm) over += nm('llm', st.llm);
    if (on.win) over += P({ x: -200, y: -60, text: st.win, tone: hi.win ? 'mint' : 'plain' });
    // the notes of the step; a note added in this beat pops in and keeps its tone, an older plain note goes back to plain
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tone = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tone }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, who = bb[0], at2 = SAY_AT[who === 'bot' ? 'bot' : 'cust'];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: who === 'bot' ? 'bot' : (bb[3] === 'note' ? 'none' : 'person'), verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined,
        tail: 'bl', max: who === 'bot' ? 190 : 200, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A support tool on an isometric floor: the customer or the case notes, your app, a tray that is the context window, and the model.' };
  };
})();

/* The concept video of w02d1 (Tokens): one beat of the story as an isometric scene.
   The floor of the lesson stage (redo/site/scenes/w02d1.js): Nina -(U, 7)-> Your app -(V, 16)-> Tokenizer -(U, 8)-> LLM;
   the training text -(U, 7)-> Tokenizer; the card mask halfway on the app -> tokenizer line, in the last steps.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move). Here parts holds rows of token pills, drawn on the floor in the lower half of the frame. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { cust: G.person(-322, -7), app: G.app(-224, 42), gate: G.gate(-112, -14), tok: G.chunker(0, -70),
    llm: G.model(112, -14), docs: G.docs(-98, -119) };
  var SLOT = { r1: [262, -150], r2: [262, -116], r3: [262, -82], r4: [262, -48] };
  var SAY_AT = { cust: [-190, -146], bot: [150, -100] };
  var NAME = { cust: 'Nina', app: 'Your app', gate: 'Card mask', tok: 'Tokenizer', llm: 'LLM', docs: 'Training text' };
  var LINKS = { ca: ['cust', 'app'], tl: ['tok', 'llm'], dt: ['docs', 'tok'] };
  window.CONCEPT_VIEWBOX = [-416, -190, 820, 340];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, was = {}, hot = {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return prev && !was[k]; };
    var LK = Object.assign({}, LINKS);
    if (on.gate) { LK.ag = ['app', 'gate']; LK.gt = ['gate', 'tok']; } else LK.at = ['app', 'tok'];
    var links = '', L = {};
    Object.keys(LK).forEach(function (id) {
      var a = LK[id][0], b = LK[id][1]; if (!on[a] || !on[b]) return;
      L[id] = D.Connect(O[a], O[b], { id: id, variant: hot[id] ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    var ents = '';
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 9, highlight: hi.docs, enter: enter('docs') });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust, enter: enter('cust') });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.gate) ents += D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi.gate, enter: enter('gate') });
    if (on.tok) ents += D.Chunker({ x: O.tok.x, y: O.tok.y, highlight: hi.tok });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    var over = '';
    Object.keys(NAME).forEach(function (k) { if (on[k]) over += P({ x: O[k].x, y: G.under(O[k]), text: NAME[k], tone: hi[k] ? 'mint' : 'plain' }); });
    // token rows: pills side by side, each row centred under the stage
    (st.parts || []).forEach(function (row, r) {
      var w = row.map(function (t) { return (D.measure ? D.measure(t) : t.length * 6) + 22; }), tot = w.reduce(function (a, b) { return a + b + 8; }, -8), x = 20 - tot / 2;
      row.forEach(function (t, i) {
        over += '<g class="ido-enter">' + P({ x: x + w[i] / 2, y: 80 + r * 28, text: JSON.stringify(t), tone: r % 2 ? 'violet' : 'sand' }) + '</g>';
        x += w[i] + 8;
      });
    });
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
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A support bot on an isometric floor: Nina, your app, a tokenizer that cuts text into tokens, and the LLM; training text for the tokenizer, and a card mask in the last steps.' };
  };
})();

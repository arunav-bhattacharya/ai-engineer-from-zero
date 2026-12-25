/* The concept video of w02d2 (Next-token prediction and temperature): one beat of the story as an isometric scene.
   The floor of the lesson stage (redo/site/scenes/w02d2.js): Omar -> Your app -(U, 14)-> LLM; the odds chart of the next
   token to the right; for logprobs, Your app -(V, 6)-> 80% check -(V, 6)-> Lily, the support agent; a hosted server on
   the V line of the LLM (8 cells) for the batch step.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move). Here win holds the odds chart ({bars: [[label, p, printed]], pick, kept}), llm the model name. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { cust: G.person(-364, 0), app: G.app(-308, -28), llm: G.model(-112, 70), gate: G.gate(-224, -70),
    agent: G.person(-140, -112), srv: G.server(0, 14, 40) };
  var ODDS_AT = [154, 42];
  var SLOT = { l1: [-236, -172], l2: [-236, -140], l3: [-236, -108], r1: [262, -176], r2: [262, -146], r3: [262, -116], r4: [262, -86] };
  var SAY_AT = { cust: [-290, -165], bot: [-6, -10] };
  var NAME = { cust: 'Omar', app: 'Your app', gate: '80% check', agent: 'Lily (support)', srv: 'Hosted server' };
  var LINKS = { ca: ['cust', 'app'], al: ['app', 'llm'], ag: ['app', 'gate'], gp: ['gate', 'agent'], ls: ['llm', 'srv'] };
  window.CONCEPT_VIEWBOX = [-415, -200, 845, 350];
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
    if (on.srv) ents += D.Server({ x: O.srv.x, y: O.srv.y, units: 2, mat: 'blue', highlight: hi.srv, enter: enter('srv') });
    if (on.agent) ents += D.Person({ x: O.agent.x, y: O.agent.y, role: 'agent', face: 'left', highlight: hi.agent, enter: enter('agent') });
    if (on.gate) ents += D.Gate({ x: O.gate.x, y: O.gate.y, state: 'open', highlight: hi.gate, enter: enter('gate') });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    var w = st.win || {}, bars = w.bars || [];
    if (on.odds && bars.length) ents += D.Odds({ x: ODDS_AT[0], y: ODDS_AT[1], gap: 4, max: 92, pct: true, pick: w.pick, kept: w.kept,
      bars: bars.map(function (b) { return { label: b[0], p: b[1], t: b[2] }; }), highlight: hi.odds, enter: enter('odds') });
    var over = '';
    Object.keys(NAME).forEach(function (k) { if (on[k]) over += P({ x: O[k].x, y: G.under(O[k]) + (k === 'srv' ? -3 : 0), text: NAME[k], tone: hi[k] ? 'mint' : 'plain' }); });
    if (on.llm) over += P({ x: O.llm.x, y: G.under(O.llm), text: st.llm || 'LLM', tone: hi.llm ? 'mint' : 'plain' });
    if (on.odds && bars.length) over += P({ x: ODDS_AT[0] + 70, y: ODDS_AT[1] + 66, text: 'Odds of the next token', tone: hi.odds ? 'mint' : 'plain' });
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
      label: 'A support tool on an isometric floor: Omar, your app and the LLM, with a chart of the odds of the next token; an 80% check that sends unsure labels to Lily; a hosted server for the batch step.' };
  };
})();

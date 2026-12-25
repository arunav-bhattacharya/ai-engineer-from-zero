/* The concept video of w01d2 (How an LLM writes text): one beat of the story as an isometric scene.
   The floor of the lesson stage (redo/site/scenes/w01d2.js), drawn again for the wider video frame:
   Mia -(U, 7 cells)-> Your app -(V, 13)-> LLM; the odds chart (an Odds row) to the right of the LLM; a hosted server on the
   U line of the LLM (6 cells); training text -(-V, 12)-> hourglass -(-U, 6)-> LLM; the fee policy -(-U, 7)-> Your app.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, llm, notes, bubble,
   move) and the state of the beat before it. Here parts holds the token rows (row 0: tokens, row 1: token IDs; a token
   that starts with "+" is the new one), win holds the odds chart ({bars: [[label, p, printed]], pick}), llm the model name. */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var O = { cust: G.person(-308, 0), app: G.app(-210, 49), llm: G.model(-28, -42), srv: G.server(84, 14, 40),
    hour: G.hourglass(56, 0), globe: G.globe(224, -84), docs: G.docs(-84, 77) };
  var ODDS_AT = [210, 35];
  var SLOT = { a: [-196, -8], t0: [-318, -188], l1: [-300, -86], l2: [-300, -58], r1: [252, -160], r2: [252, -130] };
  var SAY_AT = { cust: [-300, -92], bot: [16, -114] };
  var NAME = { cust: 'Mia', app: 'Your app', srv: 'Hosted server', hour: 'Training', globe: 'Training text', docs: 'Fee policy' };
  var LINKS = { ca: ['cust', 'app'], al: ['app', 'llm'], ls: ['llm', 'srv'], gh: ['globe', 'hour'], hl: ['hour', 'llm'], da: ['docs', 'app'] };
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
    if (on.globe) ents += D.Globe({ x: O.globe.x, y: O.globe.y, highlight: hi.globe, enter: enter('globe') });
    if (on.hour) ents += D.Hourglass({ x: O.hour.x, y: O.hour.y, fill: 1, highlight: hi.hour, enter: enter('hour') });
    if (on.srv) ents += D.Server({ x: O.srv.x, y: O.srv.y, units: 2, mat: 'blue', highlight: hi.srv, enter: enter('srv') });
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 1, highlight: hi.docs, enter: enter('docs') });
    if (on.app) ents += D.App({ x: O.app.x, y: O.app.y, highlight: hi.app });
    if (on.llm) ents += D.Model({ x: O.llm.x, y: O.llm.y, highlight: hi.llm, glow: hi.llm });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'right', highlight: hi.cust });
    var w = st.win || {}, bars = (w.bars || []);
    if (on.odds && bars.length) {
      ents += D.Odds({ x: ODDS_AT[0], y: ODDS_AT[1], gap: 4, max: 96, pct: true, pick: w.pick,
        bars: bars.map(function (b) { return { label: b[0], p: b[1], t: b[2] }; }), highlight: hi.odds, enter: enter('odds') });
    }
    var nm = function (k, text) { return P({ x: O[k].x + (k === 'llm' && text.length > 12 ? 40 : 0), y: G.under(O[k]) + (k === 'srv' ? -3 : k === 'hour' ? -4 : 0), text: text, tone: hi[k] ? 'mint' : 'plain' }); };
    var over = '';
    Object.keys(NAME).forEach(function (k) { if (on[k]) over += nm(k, NAME[k]); });
    if (on.llm) over += nm('llm', st.llm);
    if (on.odds && bars.length) over += P({ x: ODDS_AT[0] + 56, y: ODDS_AT[1] + 62, text: 'Chances of the next token', tone: hi.odds ? 'mint' : 'plain' });
    // the token rows: row 0 the tokens (sand, the new one mint), row 1 their IDs (violet)
    (st.parts || []).forEach(function (row, r) {
      row.forEach(function (t, i) {
        var neu = t.charAt(0) === '+', x = -390 + i * 66, y = -160 + r * 30;
        over += '<g class="' + (neu ? 'ido-enter' : '') + '">' + P({ x: x, y: y, text: neu ? t.slice(1) : t, tone: neu ? 'mint' : r ? 'violet' : 'sand' }) + '</g>';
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
      label: 'A support bot on an isometric floor: Mia, your app and the LLM, with a chart of the chances of the next token, a hosted server, training text and the fee policy.' };
  };
})();

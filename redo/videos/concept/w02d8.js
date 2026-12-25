/* The concept video of w02d8 (How models are trained): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w02d8.js): a library of text -> the data mix tray -> the model,
   plus the parts that the steps add: the next-token odds, the experts and the router, the chart of training tokens,
   the three post-training stations (example answers, a rater, a checker) and the customer.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py: show, mark, parts, win, notes, bubble, move)
   and returns a scene for IsoDiagram.Stage. "parts" holds the state of this lesson: mix (the tray is full), odds,
   experts ('dense' or 'moe'), chart, chat (the model is an assistant). */
(function () {
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet;
  var SH = { x: -350, y: 63 }, MIX = { x: -196, y: -14 }, M = { x: -70, y: -77 };
  var O = { shelf: G.shelf(SH.x, SH.y), mix: G.budget(MIX.x, MIX.y, 10), llm: G.model(M.x, M.y), odds: G.odds(42, -133, 1, 3),
    docs: G.docs(14, -35), rater: G.person(28, -126), check: G.gate(-182, -133), cust: G.person(28, -28) };
  var EX = [[14, -35], [56, -56], [98, -77], [140, -98], [56, -14], [98, -35], [140, -56], [182, -77]];
  var PICK = [1, 5];
  var SIZE = { x: 84, y: 56 };
  var MIXP = [{ n: 5, label: 'general', mat: 'purple' }, { n: 2.5, label: 'math', mat: 'blue' }, { n: 1.7, label: 'code', mat: 'green' }, { n: 0.8, mat: 'yellow' }];
  // notes: a column on the right (r1 to r5, top) and a lower column (b1 to b4) for the steps with parts on the right
  var SLOT = { r1: [290, -150], r2: [290, -114], r3: [290, -78], r4: [290, -42], r5: [290, -6],
    b1: [290, 6], b2: [290, 42], b3: [290, 78], b4: [290, 114] };
  var SAY_AT = { cust: [150, -36], bot: [-272, -150] };
  var LINKS = { sm: ['shelf', 'mix'], mm: ['mix', 'llm'], mo: ['llm', 'odds'], sft: ['docs', 'llm'], pref: ['rater', 'llm'], rl: ['check', 'llm'], cu: ['cust', 'llm'] };
  window.CONCEPT_VIEWBOX = [-400, -200, 830, 345];
  window.CONCEPT_SCENE = function (st, prev) {
    var on = {}, hi = {}, was = {}, hot = {}, x = st.parts || {};
    st.show.forEach(function (k) { on[k] = true; });
    st.mark.forEach(function (k) { hi[k] = true; });
    (prev ? prev.show : st.show).forEach(function (k) { was[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var enter = function (k) { return !!(prev && !was[k]); };
    if (x.odds) on.odds = true;
    var links = '', L = {};
    Object.keys(LINKS).forEach(function (id) {
      var a = LINKS[id][0], b = LINKS[id][1]; if (!on[a] || !on[b]) return;
      L[id] = D.Connect(O[a], O[b], { id: id, variant: hot[id] || (id === 'sm' || id === 'mm') && x.line ? 'solid' : 'dashed' }); links += L[id].svg;
    });
    if (x.experts) { L.rt = D.Connect(O.llm, G.brick(EX[0][0], EX[0][1], 1), { id: 'rt', variant: 'solid' }); links += L.rt.svg; }
    var ents = '', back = '';
    if (on.shelf) ents += D.Shelf({ x: SH.x, y: SH.y, highlight: hi.shelf });
    if (on.mix) ents += D.Budget({ x: MIX.x, y: MIX.y, cap: 10, parts: x.mix ? MIXP : [], highlight: hi.mix });
    if (on.odds) ents += D.Odds({ x: O.odds.x, y: O.odds.y, gap: 3, max: 60, pct: true, bars: [{ label: ' due', p: 0.1, t: '10%' }], enter: enter('odds') || !!(prev && !(prev.parts || {}).odds), highlight: hi.odds });
    if (x.experts) {
      var order = EX.map(function (e, i) { return i; }).sort(function (p, q) { return EX[p][1] - EX[q][1]; });
      order.forEach(function (i) {
        var lit = x.experts === 'dense' || PICK.indexOf(i) >= 0;
        ents += D.Brick({ x: EX[i][0], y: EX[i][1], n: 1, mat: 'green', dim: !lit, highlight: hi.experts && lit });
      });
    }
    if (x.chart) ents += D.Odds({ x: SIZE.x, y: SIZE.y, gap: 4, max: 60, pct: true, highlight: hi.chart,
      bars: [{ label: 'Chinchilla', p: 0.0133, t: '200B' }, { label: 'Llama 3 8B', p: 1, t: '15T' }] });
    if (on.docs) ents += D.Docs({ x: O.docs.x, y: O.docs.y, count: 12, enter: enter('docs'), highlight: hi.docs });
    if (on.rater) back += D.Person({ x: O.rater.x, y: O.rater.y, role: 'person', face: 'left', enter: enter('rater'), highlight: hi.rater });
    if (on.check) back += D.Gate({ x: O.check.x, y: O.check.y, state: 'open', enter: enter('check'), highlight: hi.check });
    if (on.cust) ents += D.Person({ x: O.cust.x, y: O.cust.y, role: 'customer', face: 'left', enter: enter('cust'), highlight: hi.cust });
    ents = back + ents + D.Model({ x: M.x, y: M.y, label: x.chat ? 'chat' : 'base', mat: x.chat ? 'blue' : 'orange', highlight: hi.llm, glow: hi.llm });
    // names: the named object of the beat has its name card in the accent (mint)
    var over = '';
    var tone = function (k) { return hi[k] ? 'mint' : 'plain'; };
    if (on.shelf) over += P({ x: SH.x + 88, y: SH.y + 28, text: 'Trillions of tokens', tone: tone('shelf') });
    if (on.mix) over += P({ x: -250, y: -50, text: x.mix ? 'Data mix (Llama 3)' : 'Data mix', tone: tone('mix') });
    over += P({ x: M.x, y: M.y - 54, text: st.win || (x.chat ? 'Assistant' : 'Base model'), tone: tone('llm') });
    if (x.experts) {
      over += P({ x: 112, y: -140, text: x.experts === 'dense' ? 'one dense block' : 'experts: 2 of 8 on', tone: tone('experts') });
      if (x.experts === 'moe') over += P({ x: -2, y: -8, text: 'router', tone: hi.router ? 'mint' : 'plain' });
    }
    if (on.docs) over += P({ x: O.docs.x + 12, y: G.under(O.docs), text: '1  SFT: example answers', tone: hi.docs ? 'mint' : 'plain' });
    if (on.rater) over += P({ x: O.rater.x + 82, y: O.rater.y + 14, text: '2  preference: A or B?', tone: hi.rater ? 'mint' : 'plain' });
    if (on.check) over += P({ x: O.check.x - 6, y: O.check.y - 40, text: '3  checker: tests pass?', tone: hi.check ? 'mint' : 'plain' });
    if (on.cust) over += P({ x: O.cust.x, y: G.under(O.cust), text: st.llm || 'Mia', tone: tone('cust') });
    // the notes of the step; a note added in this beat pops in and keeps its tone, an older mint note goes back to plain
    st.notes.forEach(function (n) {
      var now = n[3] === st.beat, tn = n[2] === 'mint' && !now ? 'plain' : n[2], at = SLOT[n[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: n[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble, who = bb[0], at2 = SAY_AT[who === 'bot' ? 'bot' : 'cust'];
      over += D.Say({ x: at2[0], y: at2[1], who: bb[1], text: bb[2], from: who === 'bot' ? 'bot' : 'person',
        verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined,
        tail: who === 'bot' ? 'br' : 'bl', max: 220, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1100, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'An isometric training line: a library of text feeds a data-mix tray, which feeds a model chip. Other parts come and go: the next-token odds, a grid of experts with a router, a chart of training tokens, three post-training stations and a customer.' };
  };
})();

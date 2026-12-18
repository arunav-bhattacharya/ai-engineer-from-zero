/* The concept video of w11d11 (Long context without quadratic cost): one beat of the story as an isometric scene.
   The same floor as the lesson stage (redo/site/scenes/w11d11.js): the contract -(U)-> the model -(V)-> the attention
   mask, a PairGrid floor tile (row i: the token that reads, column j: the key it reads; violet: read, green: read for
   another reason, a sink; dashed: skipped). The model is the reader: it reads the new pages closely and skims the old.
   window.CONCEPT_SCENE(st, prev) gets the state of a beat (conceptvideo.py deck: mark, notes, bubble, move, and the step
   keys of the base: n (tokens in the mask), pat (full, win, sink), w (the window), row (a row to light), grid (the name
   under the mask), doc (the name under the contract), card (the name over the model)). A step key {by: [...]} has one
   value for each beat. */
(function () {
  'use strict';
  var D = window.IsoDiagram, G = D.geo, P = D.Pill, K = D.Packet, S = D.Say;
  var O = { doc: G.docs(-238, -35), model: G.model(-98, 35) };
  var GX = 70, GY = -49;
  var SLOT = { l1: [-298, -150], l2: [-298, -120], l3: [-298, -90], r1: [290, -150], r2: [290, -120], r3: [290, -90] };
  function mask(n, f) { var m = []; for (var q = 0; q < n; q++) { m.push([]); for (var k = 0; k < n; k++) m[q].push(k > q ? 0 : f(q, k)); } return m; }
  var PAT = {
    full: function (n) { return mask(n, function () { return 1; }); },
    win: function (n, w) { return mask(n, function (q, k) { return q - k < w ? 1 : 0; }); },
    sink: function (n, w) { return mask(n, function (q, k) { return q - k < w ? 1 : (k < 2 ? 2 : 0); }); }
  };
  window.CONCEPT_VIEWBOX = [-444, -183, 880, 365];
  window.CONCEPT_SCENE = function (st, prev) {
    var v = function (k) { var x = st[k]; return x && x.by ? x.by[Math.min(st.beat, x.by.length - 1)] : x; };   // {by: [...]}: one value for each beat
    var hi = {}, hot = {};
    st.mark.forEach(function (k) { hi[k] = true; });
    st.move.forEach(function (m) { hot[m[0]] = true; });
    var n = v("n") || 12, c = n > 12 ? 5.5 : n > 8 ? 8 : 11, grid = G.pairGrid(GX, GY, n, c), pat = PAT[v('pat') || 'full'](n, v('w') || 3);
    var L = {
      dm: D.Connect(O.doc, O.model, { id: 'dm', variant: hot.dm ? 'solid' : 'dashed' }),
      mg: D.Connect(O.model, grid, { id: 'mg', variant: hot.mg ? 'solid' : 'dashed' })
    };
    var links = L.dm.svg + L.mg.svg;
    var row = v('row');
    var ents = D.Docs({ x: O.doc.x, y: O.doc.y, highlight: hi.doc }) +
      D.Model({ x: O.model.x, y: O.model.y, highlight: hi.model, glow: hi.model }) +
      D.PairGrid({ x: grid.x, y: grid.y, n: n, c: c, pat: pat, row: row == null ? null : row, highlight: hi.grid });
    var over = P({ x: O.doc.x - 36, y: G.under(O.doc), text: v('doc') || 'a 30,000-token contract', tone: hi.doc ? 'mint' : 'plain' }) +
      P({ x: O.model.x, y: O.model.y - 40, text: v('card') || 'card: 32k context', tone: hi.model ? 'mint' : 'plain' }) +
      P({ x: grid.x, y: G.under(grid, 8), text: v('grid') || 'the mask', tone: v('gridTone') || (hi.grid ? 'violet' : 'plain') });
    st.notes.forEach(function (nt) {
      var now = nt[3] === st.beat, tn = nt[2] === 'mint' && !now ? 'plain' : nt[2], at = SLOT[nt[0]];
      over += '<g class="' + (now ? 'ido-enter' : '') + '">' + P({ x: at[0], y: at[1], text: nt[1], tone: tn }) + '</g>';
    });
    if (st.bubble) {
      var bb = st.bubble;
      over += S({ x: O.model.x + 114, y: 138, text: bb[2], from: 'bot', verdict: bb[3] === 'bad' ? 'wrong' : bb[3] === 'good' ? 'right' : undefined, tail: 'tl', max: 260, enter: st.bubbleNew });
    }
    var pk = '', anims = [];
    st.move.forEach(function (m, i) {
      if (!L[m[0]]) return; var id = 'pk' + i;
      pk += K({ id: id, kind: m[1] }); anims.push([m[0], id, { duration: 1200, delay: m[2] || 0, back: m[3] === 'back', loop: false }]);
    });
    return { links: links, ents: ents, packets: pk, over: over, anims: anims,
      label: 'A long contract goes into a model on an isometric floor. Beside the model lies the attention mask as a floor tile: each row is a token, and each filled cell is an earlier token that it reads.' };
  };
})();
